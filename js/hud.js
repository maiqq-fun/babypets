// 毛很多｜狀態列（等級、經驗、金幣）
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 狀態列（等級・經驗・金幣） =================
function hudHTML(v){const lv=v.lv,xp=v.xp;return `<span class="hlv"><img src="assets/ui/lv_badge.webp" alt="" onerror="this.remove()"><b class="lvv d${String(lv).length}">${lv}</b></span><span class="xpw"><span class="xpl"><img src="assets/icon/xp.webp?v=622" alt="" onerror="this.remove()"><b class="xpv">${xp}</b> / ${xpNeed(lv)}</span><span class="xpb"><i style="width:${Math.min(100,xp/xpNeed(lv)*100)}%"></i></span></span><span class="cn"><img src="assets/icon/coin.webp?v=622" alt="" onerror="this.remove()"><b class="cnv">${v.coins}</b></span>${DB.dbl===todayTW()?'<span class="dbl">×2</span>':''}`}
let HUDV=null,hudHold=0,hudT=null;
function updHud(){if(typeof isHomeUpd==='function')setTimeout(isHomeUpd,0);const g=DB.game||{};if(typeof g.coins==='number'&&g.coins!==Math.round(g.coins))g.coins=Math.round(g.coins)||0;const T={coins:g.coins||0,xp:g.xp||0,lv:g.lv||1};
  if(!DB.me){document.querySelectorAll('.hud').forEach(h=>h.style.display='none');return}
  const F=HUDV||T;document.querySelectorAll('.hud').forEach(h=>{h.style.display='';h.innerHTML=hudHTML(F)});
  if(!HUDV||(F.coins===T.coins&&F.xp===T.xp&&F.lv===T.lv)){HUDV=T;if(HUDV!==F)document.querySelectorAll('.hud').forEach(h=>h.innerHTML=hudHTML(T));return}
  clearTimeout(hudT);hudT=setTimeout(()=>{const t0=performance.now(),D=500,from={...HUDV};HUDV=T;
    document.querySelectorAll('.hud').forEach(h=>{if(T.lv!==from.lv){h.innerHTML=hudHTML(T);h.classList.add('lvup');setTimeout(()=>h.classList.remove('lvup'),900);return}
      const bar=h.querySelector('.xpb i');if(bar)bar.style.width=Math.min(100,T.xp/xpNeed(T.lv)*100)+'%';
      if(T.coins!==from.coins){const c=h.querySelector('.cn');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}
      if(T.xp!==from.xp){const c=h.querySelector('.xpw');c.classList.remove('bump');void c.offsetWidth;c.classList.add('bump')}});
    if(T.lv!==from.lv)return;
    (function step(now){const k=Math.min(1,(now-t0)/D);document.querySelectorAll('.hud .cnv').forEach(e=>e.textContent=Math.round(from.coins+(T.coins-from.coins)*k));document.querySelectorAll('.hud .xpv').forEach(e=>e.textContent=Math.round(from.xp+(T.xp-from.xp)*k));if(k<1)requestAnimationFrame(step)})(t0)},Math.max(0,hudHold-Date.now()))}
// 經驗值和金幣飛到狀態列
let lastPt=null;document.addEventListener('pointerdown',e=>{lastPt={x:e.clientX,y:e.clientY,t:Date.now()}},true);
function hudTarget(){const h=$('#home').classList.contains('hidden')?$('#hudI'):$('#hudH');if(!h||!h.offsetParent)return null;return h}
function flyReward(x,c,from){const h=hudTarget();if(!h)return false;
  const P=from||(lastPt&&Date.now()-lastPt.t<4000?lastPt:{x:innerWidth/2,y:innerHeight/2});
  const go=(kind,n,amt)=>{const tg=h.querySelector(kind==='xp'?'.xpl img,.xpw':'.cn img,.cn');if(!tg)return;const r=tg.getBoundingClientRect(),tx=r.left+r.width/2,ty=r.top+r.height/2;
    const k=Math.min(6,Math.max(1,Math.ceil(amt/4)));
    for(let i=0;i<k;i++){const el=document.createElement('img');el.className='flyi';el.src=kind==='xp'?'assets/icon/xp.webp?v=622':'assets/icon/coin.webp?v=622';el.onerror=()=>el.remove();
      const sx=P.x+(Math.random()*50-25),sy=P.y+(Math.random()*30-15);el.style.left=sx+'px';el.style.top=sy+'px';document.body.appendChild(el);
      const mx=(sx+tx)/2+(Math.random()*80-40),my=Math.min(sy,ty)-60-Math.random()*40;
      const a=el.animate([{transform:'translate(-50%,-50%) scale(.4)',opacity:0},{transform:'translate(-50%,-50%) scale(1.15)',opacity:1,offset:.18},{transform:`translate(calc(${mx-sx}px - 50%),calc(${my-sy}px - 50%)) scale(1)`,offset:.55},{transform:`translate(calc(${tx-sx}px - 50%),calc(${ty-sy}px - 50%)) scale(.6)`,opacity:.9}],{duration:720,delay:i*70,easing:'cubic-bezier(.45,0,.55,1)',fill:'forwards'});
      a.onfinish=()=>el.remove()}};
  if(x)go('xp',1,x);if(c)go('coin',1,c);
  const t=document.createElement('div');t.className='plusx';t.innerHTML=`${x?`<span class="px">+${x}</span>`:''}${c?`<span class="pc">+${c}</span>`:''}`;t.style.left=P.x+'px';t.style.top=(P.y-20)+'px';document.body.appendChild(t);setTimeout(()=>t.remove(),1100);
  hudHold=Date.now()+700+Math.min(6,Math.ceil(Math.max(x,c)/4))*70;return true}

new MutationObserver(()=>{$('#hback').style.backgroundImage=`url(${$('#roombg').getAttribute('src')})`}).observe($('#roombg'),{attributes:true,attributeFilter:['src']});
$('#homewrap').appendChild($('#foot'));
const updTix0=updTix;updTix=function(){const g=DB.game;if(g&&typeof g.coins==='number'&&g.coins!==Math.round(g.coins)){g.coins=Math.round(g.coins)||0;save()}updTix0();updHud()};

