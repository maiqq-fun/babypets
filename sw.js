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
// v9.57（島主 12/20：存新版圖時刪掉舊版）：用到的圖每 2 小時會重抓一次、蓋上新時間；14 天都沒用到的（換掉的舊版圖、很久沒看的）一天清一次
// 不能「一存新版就刪同名舊版」：有些圖同時用兩種網址（有 ?v= 和沒有），會互刪、一直重下載
const KEEP = 14 * 864e5, PK = new URL('__mhd_prune', self.registration.scope).href;let pruned = 0;
async function prune() {
  const c = await caches.open(C), m = await c.match(PK);
  if (m && Date.now() - (+(await m.text()) || 0) < 864e5) return;
  await c.put(PK, new Response(String(Date.now())));
  for (const r of await c.keys()) { if (r.url === PK) continue; const h = await c.match(r); if (Date.now() - (+(h && h.headers.get('x-mhd-at')) || 0) > KEEP) await c.delete(r); }
}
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
  if (!pruned) { pruned = 1; e.waitUntil(prune().catch(() => {})); }
  e.respondWith((async () => {
    let c, hit;
    try { c = await caches.open(C); hit = await c.match(req); } catch (x) { return fetch(req); }   // v10.05：手機的暫存壞掉或滿了，直接從網路拿
    if (hit) {
      if (Date.now() - (+hit.headers.get('x-mhd-at') || 0) > AGE) e.waitUntil(grab(req, c).catch(() => {}));
      return hit;
    }
    try { return await grab(req, c); } catch (x) { return Response.error(); }
  })());
});
