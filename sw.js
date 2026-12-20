// 毛很多｜把圖片、聲音存在玩家手機裡（v9.48 島主 12/20：遊戲很當、圖片跑不動）
// GitHub Pages 每上線一次，所有檔案都會被當成新的，手機又只記 10 分鐘 → 常常整批重新下載。
// assets/ 底下的圖片聲音：手機裡有就直接用（不用等網路），超過 2 小時的在背後再抓一次新的（換過的圖下次打開就是新的）。
// 有 ?v= 的程式、樣式（js、css）也一樣（換版號就是新網址）。index.html 和後端不經過這裡。
const C = 'mhd-v1', AGE = 2 * 3600e3;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== C && k !== 'mhd-paint') await caches.delete(k);   // mhd-paint：豪宅畫好的牆地板（mansion.js 自己管）
  await self.clients.claim();
})()));
const stamp = r => { const h = new Headers(r.headers); h.set('x-mhd-at', String(Date.now())); return r.blob().then(b => new Response(b, { status: r.status, statusText: r.statusText, headers: h })); };
async function grab(req, c) {
  const r = await fetch(req);
  if (r.ok && r.status === 200 && r.type === 'basic') { try { await c.put(req, await stamp(r.clone())); } catch (e) {} }
  return r;
}
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const u = new URL(req.url);
  if (u.origin !== location.origin) return;
  const p = u.pathname, asset = /\/assets\//.test(p) && !/\/assets\/bgm\//.test(p), code = /\.(js|css)$/.test(p) && u.searchParams.has('v');
  if (!asset && !code) return;
  e.respondWith((async () => {
    const c = await caches.open(C), hit = await c.match(req);
    if (hit) {
      if (Date.now() - (+hit.headers.get('x-mhd-at') || 0) > AGE) e.waitUntil(grab(req, c).catch(() => {}));
      return hit;
    }
    try { return await grab(req, c); } catch (x) { return Response.error(); }
  })());
});
