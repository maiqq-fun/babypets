"""Compare the local island preview with a pre-migration Git ref, entirely offline."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
from PIL import Image
from io import BytesIO
import numpy as np
import json, subprocess, tempfile, os, sys

root = Path(__file__).resolve().parents[2]


def check(browser, source):
    page = browser.new_page(viewport={"width":390, "height":844}, service_workers="block")
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def serve(route):
        url = urlparse(route.request.url)
        if url.netloc != "preview.test":
            return route.abort()
        rel = url.path.lstrip("/")
        base = source if rel.startswith("test/isle5/") else root
        path = (base / rel).resolve()
        if path.is_relative_to(base) and path.is_file():
            return route.fulfill(path=path)
        errors.append(rel)
        route.abort()

    page.route("**/*", serve)
    page.goto("http://preview.test/test/isle5/index.html")
    page.wait_for_selector(".land", state="attached")
    shots = []
    for _ in range(4):
        page.evaluate("Promise.all(Array.from(document.images, i=>i.decode()))")
        page.evaluate("document.fonts.ready.then(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r(true)))))")
        geometry = page.evaluate("""Array.from(document.images, i=>[
            i.src.split('/').pop(),i.naturalWidth,i.naturalHeight,i.getBoundingClientRect().toJSON()
        ])""")
        image = np.array(Image.open(BytesIO(page.screenshot(animations="disabled"))).convert("RGB"))
        shots.append((geometry,image))
        page.locator("#bTime").dispatch_event("click")
    page.locator("#bAdd").dispatch_event("click")
    count = page.evaluate("""async()=>{
      let n=0;
      for(const [key] of CATS){
        PT=key;palDraw();
        const imgs=[...document.querySelectorAll('#pal .grid img')];
        for(const img of imgs)img.loading='eager';
        await Promise.all(imgs.map(img=>img.decode()));
        n+=imgs.length;
      }
      if(n!==Object.keys(IT).length)throw Error('palette count');
      return n;
    }""")
    page.close()
    assert not errors, errors
    return shots, count


with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    data = subprocess.check_output(["git","archive",sys.argv[1],"test/isle5"],cwd=root)
    subprocess.run(["tar","-x","-C",tmp],input=data,check=True)
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"), args=["--disable-gpu","--disable-skia-runtime-opts"])
    shared = set(json.loads((root/"test/isle5/shared.js").read_text().split("new Set(")[1].split(");")[0]))
    for original in (Path(tmp)/"test/isle5/a").iterdir():
        folder = "assets/isle5" if original.stem in shared else "test/isle5/a"
        assert original.read_bytes() == (root/folder/original.name).read_bytes(), original
    before = check(browser,Path(tmp))
    control = check(browser,Path(tmp))
    after = check(browser,root)
    assert before[1] == after[1] == 149
    for i, ((old, a), (new, b)) in enumerate(zip(before[0], after[0])):
        assert old == new
        delta = np.abs(a.astype(int)-b)
        pixels = np.count_nonzero(delta.max(axis=2))
        print(i,"changed pixels",pixels,"max channel difference",delta.max())
        # Chromium can vary subpixel sampling across identical page loads.
        noise = np.abs(a.astype(int)-control[0][i][1])
        print("baseline repeat",np.count_nonzero(noise.max(axis=2)),noise.max())
        assert delta.max() <= 16 and delta.mean() < 0.01
    print("Matched geometry for four periods and decoded palette items:",after[1])
    browser.close()
