"""Publish generated preview images, sharing only byte-identical production files."""
from pathlib import Path
import json
import shutil


def publish(generated, preview, production):
    local = preview / "a"
    local.mkdir(parents=True, exist_ok=True)
    shared = []
    for image in sorted(Path(generated).glob("*.webp")):
        candidate = production / image.name
        if candidate.is_file() and image.read_bytes() == candidate.read_bytes():
            shared.append(image.stem)
        else:
            shutil.copyfile(image, local / image.name)
    shutil.copyfile(Path(generated) / "items.json", local / "items.json")
    manifest = json.dumps(shared, separators=(",", ":"))
    (preview / "shared.js").write_text(f"const sharedImages = new Set({manifest});\n",encoding="utf8")
