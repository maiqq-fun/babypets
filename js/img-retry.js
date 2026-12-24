// 毛很多｜圖片下載失敗自動再抓（v10.05 島主 12/24：家裡兩個東西變成問號框）
// 網路斷一下、或手機裡存的那份壞掉，圖就一直是問號 → 隔 1、4、10 秒各再抓一次（換個網址避開壞掉的那份，順便刪掉它）；還是不行，等網路回來或回到遊戲再試
// 有自己寫 onerror（換預設圖）的不管，展示櫃裡的例外：先重抓，真的不行才換成預設；只管 assets/ 底下的圖
(() => {
  const WAIT = [1000, 4000, 10000], BAD = new Set();
  const cab = im => im.closest('.cabv') && !im.classList.contains('cabfg');
  function again(im, base) {
    if (!im.isConnected || im._rb !== base || !im.src.startsWith(base)) return;
    im.src = base + (base.includes('?') ? '&' : '?') + 'r=' + im._rn + Date.now().toString(36);
  }
  document.addEventListener('error', e => {
    const im = e.target;
    if (!im || im.tagName !== 'IMG' || (im.onerror && !cab(im)) || !im.src.startsWith(location.origin) || !/\/assets\//.test(im.src)) return;
    const base = im.src.replace(/[?&]r=\w+$/, '');
    if (im._rb !== base) { im._rb = base; im._rn = 0; }
    if (im._rn >= WAIT.length) { BAD.add(im); return; }
    if (im.onerror) e.stopPropagation();
    const t = WAIT[im._rn++];
    if (window.caches) caches.open('mhd-v1').then(c => c.delete(base)).catch(() => {});
    setTimeout(() => again(im, base), t);
  }, true);
  const wake = () => { if (document.hidden) return; const L = [...BAD]; BAD.clear(); L.forEach(im => { im._rn = 1; again(im, im._rb); }); };
  addEventListener('online', wake); document.addEventListener('visibilitychange', wake);
})();
