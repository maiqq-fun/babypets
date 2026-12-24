// 毛很多｜頁尾、啟動（畫小島、開始同步）、狀態列按鈕、自動更新、右滑回小島（最後載入）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 頁尾與啟動 =================
function renderFoot(){
  $('#inote').textContent=ONLINE?'':'試做版：資料只存在這支手機的瀏覽器裡，別人看不到。';
  if(ONLINE){$('#foot').innerHTML='';return}
  $('#foot').innerHTML=`試做版：資料只存在這支手機的瀏覽器裡，別人看不到，之後接上 Google 試算表才會共用。示範家庭的家人密碼都是 1234。<br><button id="reset">清除試做資料、從頭開始</button>`;
  $('#reset').onclick=e=>{if(!armBtn(e.target,'所有試做資料都會清掉，再按一次'))return;try{localStorage.removeItem(KEY)}catch(err){}DB=seed();save();renderIsland();renderFoot();onboarding()};
}
renderIsland();renderFoot();tickerShow();setInterval(()=>{if(mode==='auto'&&!$('#island').classList.contains('hidden'))renderIsland()},60000);
if(ONLINE){
  try{applyRooms()}catch(e){}
  if(DB.fromCache)renderIsland();else busy(true);if(!DB.fromCache)conBar(true);
  sync(!!DB.fromCache).finally(()=>{busy(false);updGuestBar();if(DB.synced&&!DB.me&&!isGuest())hgThen(onboarding)});
  setInterval(()=>{if(document.visibilityState==='visible'&&$('#modal').classList.contains('hidden')&&!gameBusy())sync(true)},45000);
  document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&!gameBusy())sync(true)});
}else if(!DB.me)setTimeout(()=>hgThen(onboarding),400);
else setTimeout(dailyLogin,800);
// 狀態列按鈕（hud.js）：要等小島畫好才加，排在小島按鈕列後面
(function(){const a=document.createElement('button');a.className='hud noic';a.id='hudI';a.setAttribute('aria-label','等級與金幣');$('#icol').appendChild(a);
  const b=document.createElement('button');b.className='hud hudH noic';b.id='hudH';b.setAttribute('aria-label','等級與金幣');$('#hudslot').appendChild(b);
  [a,b].forEach(x=>x.onclick=()=>{if(DB.me)missionsSheet()});updHud()})();

// ================= 自動更新：發現新版本就重新載入 =================
// v10.06（12/24 島主：展示間櫃子、公仔全部不見、家具變問號）：手機停在舊版，不認識新的櫃子和家具。以前重開一次沒拿到新版就不再試、開著彈窗時也直接放棄 → 忙完會再檢查、每 10 分鐘也看一次、沒更新成功隔 2 分鐘再試
// 忙＝填表單、島主後台、玩遊戲、正在佈置（重開會不見）
const updBusy=()=>!$('#modal').classList.contains('hidden')||$('#admv').classList.contains('on')||gameBusy()||!!document.querySelector('#mhv.edit,#home.edit,.placing,#isle5v.ed')||typeof FDE!=='undefined'&&!!FDE;
function checkUpdate(){
  if(!/^https?:/.test(location.protocol)||!API_URL)return;
  if(updBusy()){UPD_WAIT=1;return}
  fetch('./index.html?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.text():'').then(t=>{
    const m=t.match(/const APP_VER='([^']+)'/);if(!m||m[1]===APP_VER)return;
    try{const [v,at]=(sessionStorage.getItem('mhd_upd')||'').split('|');if(v===m[1]&&Date.now()-(+at||0)<12e4)return;if(updBusy()){UPD_WAIT=1;return}sessionStorage.setItem('mhd_upd',m[1]+'|'+Date.now())}catch(e){return}
    location.replace(location.pathname+'?v='+encodeURIComponent(m[1])+'&t='+Date.now().toString(36));
  }).catch(()=>{})}
setTimeout(checkUpdate,2000);
let UPD_WAIT=0;setInterval(()=>{if(document.visibilityState==='visible')checkUpdate()},6e5);setInterval(()=>{if(gameBusy())return;if(RR_WAIT)rerender();if(UPD_WAIT&&!updBusy()){UPD_WAIT=0;checkUpdate()}},4000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')checkUpdate()});
// v6.72：一般房子也能右滑回小島（手指從左往右滑，跟毛二街、豪宅一樣）。在房子裡點東西、摸毛孩、拖佈置時不觸發
(()=>{let sx=0,sy=0,st=0,on=false;
  document.addEventListener('touchstart',e=>{on=false;const cv=$('#centerv');if(cv){if(e.target.closest('button,input,textarea,select,.cbtns,.board,.note,.cstaff,.counter')||e.touches.length!==1||FDE||!$('#modal').classList.contains('hidden')||cv.classList.contains('wide')&&cv.querySelector('.cwrap').scrollLeft>2)return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();on=true;return}const hm=$('#home');if(!hm||hm.classList.contains('hidden')||hm.classList.contains('pkmode'))return;
    const mv=$('#mhv');if(mv&&mv.style.display!=='none'&&getComputedStyle(mv).display!=='none'&&mv.matches('.edit,.sh'))return;
    if(document.querySelector('.placing,#home.edit'))return;if(!$('#modal').classList.contains('hidden')||e.target.closest('input,textarea,select,.petmenu,.mpmenu,#modal'))return;
    if(e.touches.length!==1)return;const t=e.touches[0];{const bar=$('#homewrap .actions.hbar'),r=bar&&bar.getBoundingClientRect(),y0=r&&r.height?r.top-8:innerHeight*.8;if(t.clientY<y0)return}   // v7.80：只有從最下面選單那塊（餵飯那排以下）開始右滑才回小島，遊戲畫面裡滑不算（豪宅、一般家都是）
sx=t.clientX;sy=t.clientY;st=Date.now();on=true},{passive:true,capture:true});
  document.addEventListener('touchend',e=>{if(!on)return;on=false;if(window.HDRAG&&Date.now()-HDRAG<1200)return;const t=e.changedTouches[0],dx=t.clientX-sx,dy=t.clientY-sy;
    if($('#centerv')){if(dx>70&&Math.abs(dy)<60&&Date.now()-st<900){const b=$('#cback');if(b)b.click()}return}
    if(dx>70&&Math.abs(dy)<60&&Date.now()-st<900&&home&&$('#home')&&!$('#home').classList.contains('edit')){const b=$('#back');if(b)b.click()}},{passive:true,capture:true})})();
// v9.48（島主 12/20：遊戲很當）：圖片、聲音、程式存在手機裡（sw.js），換畫面不用每次重新下載
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
