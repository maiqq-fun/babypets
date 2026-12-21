// 毛很多｜音效、音效開關、背景音樂
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🔊 音效 =================
// v2.77：音效、音樂開關除了存在這支手機，也存進帳號（DB.game.av），換手機、重裝、清掉暫存都會記得；預設還是開
function avPref(k){try{const v=localStorage.getItem(k==='snd'?'mhd_snd':'mhd_mus');if(v!=null)return v!=='0'}catch(e){}const a=DB&&DB.game&&DB.game.av;return !(a&&a[k]===0)}
function avSave(k,on){try{localStorage.setItem(k==='snd'?'mhd_snd':'mhd_mus',on?'1':'0')}catch(e){}if(DB&&DB.game){DB.game.av=Object.assign({},DB.game.av,{[k]:on?1:0});save()}}
let sndOn=avPref('snd'),actx=null;const SBUF={},SRAW={},SVOL={tap:.35,roll:.35,coin:.6,bag:.8,levelup:.7,eat:.6,pat:.6,gift:.6,flip:.7,ssr:.8,sweep:.7,pop:.7,poo:.75,click:.45,jump:.55,purr:.5,scratch:.65,go:.7,tick:.55,over:.7,fanfare:.75,plup:.75,power:.65,bonus:.65,ui:.5,combo1:.65,combo2:.65,gameh:.55,arcade:.55,squeak:.6,sqz:.65,phone:.55,guitar:.6,piano:.55,bell:.6,bath:.5,faucet:.55,fan:.5,wash:.55,blend:.55,pour:.6,boing:.55,switch:.6,clock:.5,robovac:.55,hum:.6,flush:.6,radio:.55,speaker:.55,vinyl:.5,tv:.5,comp:.45};   // v9.46：掃地機器人、冰箱低頻聲、馬桶沖水、收音機、音響喇叭、黑膠   // v9.45：風扇（電風扇、冷氣、空氣清淨機）、洗衣機、果汁機、飲水機、床沙發睡窩、開關燈、時鐘   // v9.44：島主 12/20 給的吉他、鋼琴、服務鈴、洗澡冒泡、水龍頭   // v7.02：島主找的遊戲音效（go 倒數、tick 最後 5 秒、over 時間到、fanfare 破紀錄、power 加時間／倍率、bonus 大獎、ui 按鈕、combo1／2 連鎖）   // v7.00：pop／poo／click／jump 是 airybrie 的音效
// v9.48（島主 12/20：遊戲很當）：一打開只先下載最常用的幾個，其他第一次用到才下載（下載過的存在手機裡，sw.js）
const SLD={};function sload(n){if(SLD[n]||!SVOL[n])return;SLD[n]=1;fetch(`assets/sfx/sfx_${n}.mp3${n==='purr'||n==='scratch'?'?v=802':''}`).then(r=>r.ok?r.arrayBuffer():null).then(b=>{if(b){SRAW[n]=b;decodeOne(n)}else SLD[n]=0}).catch(()=>{SLD[n]=0})}
['tap','coin','bag','pop','click','pat','ui','sqz','jump'].forEach(sload);
const SQ={};// 還沒準備好的音效先排隊（1.5 秒內準備好就補播）
function decodeOne(n){if(!actx||SBUF[n]||!SRAW[n])return;const b=SRAW[n];delete SRAW[n];try{actx.decodeAudioData(b,d=>{SBUF[n]=d;if(SQ[n]&&Date.now()-SQ[n]<1500){delete SQ[n];sfx(n)}},()=>{})}catch(e){}}
function sndUnlock(){
  if(!actx){try{actx=new (window.AudioContext||window.webkitAudioContext)()}catch(e){return}Object.keys(SRAW).forEach(decodeOne)}
  if(actx.state!=='running'){try{actx.resume().then(()=>{for(const k in SQ){if(Date.now()-SQ[k]<800&&SBUF[k]){delete SQ[k];sfx(k)}}},()=>{})}catch(e){}}
  try{const s=actx.createBufferSource();s.buffer=actx.createBuffer(1,1,22050);s.connect(actx.destination);s.start(0)}catch(e){}}
['touchstart','touchend','click','keydown'].forEach(ev=>document.addEventListener(ev,sndUnlock,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&actx&&actx.state!=='running'){try{actx.resume()}catch(e){}}});
// v8.44：玩具音效（尖叫雞 1.2 秒、啾啾、遊戲機）同一種一次只響一個：新的響之前先停掉上一個，不會疊聲、和聲（島主 12/17）
const SFX_SOLO=/^(squeak|sqz|gameh|arcade|phone)$/,SFX_ON={};
function sfx(n){if(!sndOn||document.hidden)return;if(n==='tap'){const t=Date.now();if(t-(window.__tapS||0)<60)return;window.__tapS=t}if(!actx||!SBUF[n]){SQ[n]=Date.now();if(actx&&SRAW[n])decodeOne(n);else sload(n);return}
  const play=()=>{try{const s=actx.createBufferSource(),g=actx.createGain();s.buffer=SBUF[n];g.gain.value=SVOL[n]||.6;s.connect(g).connect(actx.destination);if(SFX_SOLO.test(n)){const o=SFX_ON[n];if(o)try{o.stop()}catch(x){}SFX_ON[n]=s;s.onended=()=>{if(SFX_ON[n]===s)SFX_ON[n]=null}}s.start()}catch(e){}};
  if(actx.state!=='running'){const t0=Date.now();try{actx.resume().then(()=>{if(Date.now()-t0<600&&!document.hidden)play()},()=>{})}catch(e){}return}play()}
['pageshow','focus'].forEach(ev=>window.addEventListener(ev,()=>{if(actx&&actx.state!=='running'){try{actx.resume()}catch(e){}}}));
// v9.44（島主 12/20）：毛孩自己玩、洗澡這種不是你點的聲音，東西要在畫面裡才響（豪宅左右滑到別的地方就聽不到）
function onScr(el){if(!el||!el.getBoundingClientRect)return true;const r=el.getBoundingClientRect();return r.right>0&&r.left<innerWidth&&r.bottom>0&&r.top<innerHeight}
function sfxAt(n,el){if(onScr(el))sfx(n)}
let PURRT=0;function sfxPet(p){if(!p||!/^(貓|cat)$/.test(p.species))return;const n=Date.now();if(n-PURRT<4600)return;PURRT=n;sfx('purr')}   // v7.77：摸貓咪（自己摸、島民摸）呼嚕聲
let lastTapS=0;document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button,.thing,[role=button]');if(!b)return;const n=Date.now();if(n-lastTapS<60)return;lastTapS=n;sfx('tap')},true);

// ================= 🔊 音效開關（首頁、房間） =================
function updSndBtns(){document.querySelectorAll('.sndb').forEach(b=>{b.innerHTML=`<img src="assets/icon/${sndOn?'sound':'mute'}.webp?v=622" alt="" onerror="this.replaceWith('${sndOn?'🔊':'🔇'}')">`;b.classList.toggle('off',!sndOn);b.setAttribute('aria-label',sndOn?'音效：開（點一下關掉）':'音效：關（點一下打開）')})}
document.querySelectorAll('.sndb').forEach(b=>b.onclick=e=>{e.stopPropagation();sndOn=!sndOn;avSave('snd',sndOn);updSndBtns();toast(sndOn?'音效打開了 🔊':'音效關掉了 🔇');if(sndOn)sfx('tap')});
updSndBtns();


// ================= 🎵 背景音樂（v2.03）=================
// 整個 App 只有一個 <audio>，在小島、各家之間切換不會重新播放；活動開始才放活動音樂
// 瀏覽器規定要使用者先點一下畫面才能出聲，所以第一次點擊時才開始播
// 平常：三首隨機輪播（播完換下一首，不會連續同一首）；聖誕活動期間：聖誕歌一直重複
const BGM={normal:['assets/bgm/bgm_n1.mp3','assets/bgm/bgm_n2.mp3','assets/bgm/bgm_n3.mp3'],xmas:['assets/bgm/bgm_xmas.mp3'],
  arcade:['assets/bgm/bgm_ga1.mp3','assets/bgm/bgm_ga2.mp3','assets/bgm/bgm_ga3.mp3'],g_mole:['assets/bgm/bgm_gm.mp3'],g_tidy:['assets/bgm/bgm_gt.mp3'],g_pusher:['assets/bgm/bgm_gp.mp3'],g_pinball:['assets/bgm/bgm_gb.mp3'],g_catch:['assets/bgm/bgm_gc.mp3']};
// v7.01：玩個毛大廳、各遊戲有自己的音樂（arcBgm 看畫面上開著哪個遊戲 .arcov[data-bgm]／#arcv）
function arcBgm(){const o=[...document.querySelectorAll('.arcov[data-bgm]')].pop();if(o&&BGM['g_'+o.dataset.bgm])return 'g_'+o.dataset.bgm;return document.getElementById('arcv')?'arcade':''}let bgmList='',bgmCur='';
let musOn=avPref('mus');
const bgm=new Audio();bgm.loop=false;bgm.preload='none';bgm.volume=.45;let bgmUnlocked=false,bgmFade=0;
function bgmWant(){if(typeof DANCE_ON!=='undefined'&&DANCE_ON)return '';const A=arcBgm();if(A)return A;const E=typeof xmEv==='function'&&xmEv();return (E&&E.on||XMS())&&BGM.xmas.length?'xmas':BGM.normal.length?'normal':''}
function bgmNext(){const L=BGM[bgmList]||[];if(!L.length)return '';const C=L.length>1?L.filter(x=>x!==bgmCur):L;return C[Math.floor(Math.random()*C.length)]}
bgm.addEventListener('ended',()=>{bgmCur=bgmNext();bgm.src=bgmCur;bgm.play().catch(()=>{})});
function bgmSync(){const want=bgmWant();document.querySelectorAll('.musb').forEach(b=>b.classList.toggle('nobgm',!want));
  if(!want||!musOn||!bgmUnlocked||document.hidden){if(!bgm.paused)bgm.pause();return}
  if(bgmList!==want){bgmList=want;bgmCur=bgmNext();bgm.src=bgmCur}
  if(bgm.paused){bgm.volume=0;bgm.play().then(()=>{clearInterval(bgmFade);bgmFade=setInterval(()=>{bgm.volume=Math.min(.45,bgm.volume+.03);if(bgm.volume>=.45)clearInterval(bgmFade)},80)}).catch(()=>{})}}
function updMusBtns(){document.querySelectorAll('.musb').forEach(b=>{b.innerHTML=`<img src="assets/icon/${musOn?'music':'music_off'}.webp?v=622" alt="" onerror="this.replaceWith('${musOn?'🎵':'🔕'}')">`;b.classList.toggle('off',!musOn);b.setAttribute('aria-label',musOn?'音樂：開（點一下關掉）':'音樂：關（點一下打開）')});bgmSync()}
document.querySelectorAll('.musb').forEach(b=>b.onclick=e=>{e.stopPropagation();musOn=!musOn;bgmUnlocked=true;avSave('mus',musOn);updMusBtns();toast(musOn?'音樂打開了 🎵':'音樂關掉了 🔕')});
['pointerdown','keydown','touchstart'].forEach(ev=>document.addEventListener(ev,()=>{if(bgmUnlocked)return;bgmUnlocked=true;bgmSync()},{once:true,capture:true,passive:true}));
document.addEventListener('visibilitychange',bgmSync);
setInterval(bgmSync,30000);
{let bt=0;new MutationObserver(()=>{clearTimeout(bt);bt=setTimeout(()=>{if(bgmList!==bgmWant())bgmSync()},150)}).observe(document.body,{childList:true})}   // 活動開始或結束時自動換音樂
updMusBtns();

