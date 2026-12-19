// ================= 整理毛毛櫃（v6.92）：島主的櫃子 3 欄×10 層＝30 格，每格前面站 3 個、後面還疊好幾層貨（看得到淡淡影子） =================
// 玩法（v7.18）：前面都是滿的，把商品拖到另一個商品上＝交換（拖到空位＝搬過去，只有最後一層會有空位）；同一格前面 3 個一樣就收掉，後面那層三個一起往前推；一格完全空了＝木板封起來；全部收完＝過關
// 每種商品都是 3 的倍數（一定收得完）；前面沒有任何一種湊得到 3 個、也沒辦法把一格搬空＝自動重新整理一次；連續收掉（COMBO 毫秒內）＝連鎖，分數加倍
// 兩種玩法：闖關（過關給金幣）、比賽（一局固定時間，分數＝收掉＋封板＋提早收完的秒數，每週排行，後端 danceScore mode 'tidy'）
// 設定都在 TMG
const TMG={LV_ON:0,   // v6.93：闖關練習先鎖起來（1＝打開；程式都還在）

  K:['tuna','fishdoll','yarn','cookie','ball','n_catpillow','n_mouse','meat','scratch','fish','pudding','apple','n_spikyball','c_sushi','fishbowl','n_bonepillow'],   // 商品圖＝assets/item/<代號>.webp，關卡用前面幾種
  CAB:{a:1024/1536,X:[[48,340],[364,658],[684,976]],Y0:266,DY:124,TOP:184,ROWS:10},   // 櫃子圖 assets/tidy/cab.webp：三欄左右、第一層板面高、每層間距、最上面格子頂（原圖 px）
  BASE:[0,100,250,450,700,1000],   // 同時收掉 1～5 格的基本分
  CH:4,            // 連鎖倍率最多 ×4
  COMBO:3500,      // 上一次收掉後幾毫秒內又收掉＝連鎖
  TB:10,           // 闖關：過關時剩下每 1 秒 +10 分
  EMPTY:.12,       // v7.18：最後一層少一個的格子大約幾成（每次 3 格一起算，才會是 3 的倍數）
  // 闖關：[商品種類, 用幾格（其他格一開始就封起來）, [每格最少, 最多幾層貨（含最前面）], 秒數]
  L:[[4,6,[1,2],90],[4,9,[1,2],100],[5,9,[2,2],110],[5,12,[1,2],110],[6,12,[2,2],120],[6,15,[1,2],120],[7,15,[2,2],130],[7,18,[1,3],140],[8,18,[2,3],150],[8,21,[1,3],150],[9,24,[1,3],160],[10,27,[2,3],170]],
  more(lv){const n=lv-12;return [Math.min(16,10+Math.ceil(n/2)),30,[2,3],Math.max(150,180-n*3)]},   // 第 13 關以後
  QUICK:1/3,       // 過關時剩下的時間 ≥ 全部的 1/3 → 快手獎 ×1.5
  rw(lv,sc,first,quick){let c=first?30+lv*10+Math.floor(sc/200):5+lv*2+Math.floor(sc/400);return quick?Math.round(c*1.5):c},   // 第一次過關／再過一次
  COMP:{k:10,n:30,d:[2,3],t:180,SEAL:300,TB:20,mode:'tidy',cost:100,PZ:[4000,9000]},   // v6.99：一局 🪙100，PZ＝獎品門檻（總分到第 1、2 個數字＝獎品等級 1、2）
    // 比賽：商品種類、格數、每格幾層、秒數、每塊封板加分、提早收完每秒加分、排行榜代號
  T:{mv:150,back:200,pop:380,fwd:300,seal:420}
};
function tmLv(lv){const a=lv<=TMG.L.length?TMG.L[lv-1]:TMG.more(lv);return {lv,k:Math.min(a[0],TMG.K.length),n:Math.min(a[1],TMN()),d:a[2],t:a[3]}}
const tmComp=()=>{const c=TMG.COMP;return {lv:0,comp:1,k:Math.min(c.k,TMG.K.length),n:Math.min(c.n,TMN()),d:c.d,t:c.t}};
function tmD(){const g=DB.game;if(!g.tm||typeof g.tm!=='object')g.tm={};const d=g.tm;d.u=Math.max(1,+d.u||1);if(!d.b||typeof d.b!=='object')d.b={};if(!d.cl||typeof d.cl!=='object')d.cl={};
  d.hi=+d.hi||0;d.n=+d.n||0;d.rows=+d.rows||0;d.ch=+d.ch||0;d.chi=+d.chi||0;d.cn=+d.cn||0;if(!Array.isArray(d.last))d.last=[];return d}
const tmImg=k=>'assets/item/'+k+'.webp';
const tmGoalTxt=L=>`${L.n} 格・${L.t} 秒`;
const TMN=()=>TMG.CAB.ROWS*3;   // 幾格（每格前面 3 個）
// ---- 核心邏輯（只動資料，不碰畫面）----
const tmRnd=n=>Math.floor(Math.random()*n);
function tmShuf(a){for(let i=a.length-1;i>0;i--){const j=tmRnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const tmTri=s=>!!(s&&s[0]&&s[0]===s[1]&&s[0]===s[2]);
// v7.18 島主改玩法：每格前面三個都是滿的；拖到別的商品上＝兩個交換；同一格三個一樣收掉 → 後面那層三個一起往前推出來
// 只有某些格子的最後一層會少一個（空一格）；一格完全空了才封木板
// lay＝[{r,l,c}]（第 r 格第 l 層放 c 個）；開局任何一層都不會已經三個一樣，而且前面至少有一種 ≥3 個（一定有得收）
const tmCan=Fs=>{const c={};Fs.forEach(s=>s&&s.forEach(x=>{if(x)c[x]=(c[x]||0)+1}));return Object.values(c).some(v=>v>=3)};
function tmDeal(lay,items){const F=[],Q=[];for(let r=0;r<TMN();r++){F.push([null,null,null]);Q.push([])}if(!lay.length)return {F,Q};
  lay.sort((a,b)=>a.r-b.r||a.l-b.l);let S;
  for(let t=0;t<120;t++){const it=tmShuf(items.slice());let k=0;S=lay.map(x=>{const s=[null,null,null],js=tmShuf([0,1,2]).slice(0,x.c);js.forEach(j=>{s[j]=it[k++]});return s});
    if(!S.some(tmTri)&&tmCan(S.filter((s,i)=>lay[i].l===0)))break}
  lay.forEach((x,i)=>{if(x.l===0)F[x.r]=S[i];else Q[x.r].push(S[i])});return {F,Q}}
function tmGen(L){const ks=TMG.K.slice(0,L.k),lay=[];let lt=0;
  for(let r=0;r<L.n;r++){const d=L.d[0]+tmRnd(L.d[1]-L.d[0]+1);for(let l=0;l<d;l++)lay.push({r,l,c:3});lt+=d}
  const deep=tmShuf(lay.filter(x=>x.l>0&&!lay.some(y=>y.r===x.r&&y.l>x.l)));   // 每格最後一層（有後面的才算）
  const E=3*Math.min(Math.floor(deep.length/3),Math.max(1,Math.round(lt*TMG.EMPTY/3)));deep.slice(0,E).forEach(x=>x.c=2);
  const T=lt-E/3,items=[],ko=tmShuf(ks.slice());for(let i=0;i<T;i++){const k=ko[i%ko.length];items.push(k,k,k)}
  return Object.assign(tmDeal(lay,items),{T})}
// 卡住時重新整理：剩下的商品重新排進還沒封的格子（一層一層排滿，不夠每格一層就平均分在最前面）
function tmRedeal(F,Q,open){const items=[];open.forEach(r=>{F[r].forEach(x=>x&&items.push(x));Q[r].forEach(s=>s.forEach(x=>x&&items.push(x)))});
  const I=items.length,o=tmShuf(open.slice()),lay=[];
  if(I>=o.length*3){const n=Math.floor(I/3),dep={};for(let i=0;i<n;i++){const r=o[i%o.length];lay.push({r,l:dep[r]||0,c:3});dep[r]=(dep[r]||0)+1}}else{const n=Math.min(o.length,I);for(let i=0;i<n;i++)lay.push({r:o[i],l:0,c:Math.floor(I/n)+(i<I%n?1:0)})}
  return tmDeal(lay,items)}
const tmLeft=(F,Q)=>F.reduce((n,s,r)=>n+s.filter(Boolean).length+Q[r].reduce((m,l)=>m+l.filter(Boolean).length,0),0);
// ---- 遊戲畫面 ----
function tmGame(){const {ov,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_tidy.webp" alt="">整貨王');ov.classList.add('tmov');
  TMG.K.forEach(k=>{const i=new Image();i.src=tmImg(k)});
  ov.insertAdjacentHTML('beforeend',`<div class="tmhud"><div><small class="tlvk">關卡</small><b class="tlv">1</b></div><div><small>分數</small><b class="tsc">0</b></div><div class="ttw"><small>時間</small><b class="ttm">0:00</b></div><div class="tgo"><small class="tgt">目標</small><i><s></s></i><b class="tgv">0</b></div></div>
    <div class="tmwrap"><div class="tmcab"><div class="tmfx"></div></div></div>
    <div class="tmhint">拖到別的商品上就交換</div>
    <div class="tmbtns"><button class="tmpa">暫停</button><button class="tmsn"></button><button class="tmmu"></button><button class="tmmn">主選單</button></div>
<div class="tmpanel" hidden></div>`);
  const q=s=>ov.querySelector(s),wrap=q('.tmwrap'),cab=q('.tmcab'),fxl=q('.tmfx'),hint=q('.tmhint'),_mv=wrap.appendChild(hint),pan=q('.tmpanel'),K=TMG.CAB,NC=TMN(),T=TMG.T;
  // 每一格（3 欄×10 層）：.tmbx 格子亮光，3 個 .tmc 並排站在層板上（.bk＝後面那層的影子），.tmpk 木板；位置照原圖 px 換成 %
  const C=[],BX=[],px=(v,w)=>v/(w?1024:1536)*100;for(let r=0;r<NC;r++){const col=r%3,row=Math.floor(r/3),[x0,x1]=K.X[col],yb=K.Y0+K.DY*row,yt=row?yb-K.DY+34:K.TOP,w=(x1-x0)/3;
    const bx=document.createElement('div');bx.className='tmbx';const pk=document.createElement('div');pk.className='tmpk';pk.hidden=true;Object.assign(pk.style,{left:px(x0-10,1)+'%',top:px(yt-4)+'%',width:px(x1-x0+20,1)+'%',height:px(yb-yt+22)+'%'});Object.assign(bx.style,{left:px(x0,1)+'%',top:px(yt)+'%',width:px(x1-x0,1)+'%',height:px(yb-yt+14)+'%'});cab.appendChild(bx);BX.push({el:bx,pk,x:px((x0+x1)/2,1),y:px((yt+yb)/2)});
    for(let j=0;j<3;j++){const i=r*3+j,el=document.createElement('button');el.className='tmc';el.dataset.i=i;el.setAttribute('aria-label','格子 '+(r+1));Object.assign(el.style,{left:px(x0+j*w,1)+'%',top:px(yt+8)+'%',width:px(w,1)+'%',height:px(yb+3-yt-8)+'%'});
      const bk=document.createElement('img');bk.className='bk';bk.alt='';const im=document.createElement('img');im.alt='';el.appendChild(bk);el.appendChild(im);cab.appendChild(el);if(j===2)cab.appendChild(pk);C.push({el,im,bk,r})}}
  const fit=()=>{const w=wrap.clientWidth,h=wrap.clientHeight,ar=K.a,W=Math.max(200,Math.min(w,h*ar,620));cab.style.width=W+'px';cab.style.height=(W/ar)+'px'};
  const RO=window.ResizeObserver?new ResizeObserver(fit):null;if(RO)RO.observe(wrap);fit();
  let L=tmLv(1),F=[],Q=[],sealed=[],lock=[],TT=0,sel=-1,drag=null,st='menu',score=0,rows=0,planks=0,chains=0,bestCh=0,combo=0,lastC=0,tLeft=0,last=0,TI=0,TKt={},done=false,won=false,wonT=0,run=0,pickLv=tmD().u,tab='comp',redeals=0;
  const fmt=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
  const hud=()=>{q('.tlvk').textContent=L.comp?'玩法':'關卡';q('.tlv').textContent=L.comp?'比賽':L.lv;q('.tsc').textContent=score.toLocaleString();q('.ttm').textContent=fmt(tLeft);q('.ttw').classList.toggle('low',st==='play'&&tLeft<=10&&!won);
    if(L.comp){q('.tgt').textContent='封板';q('.tgv').textContent=`${planks} / ${L.n} 格`;q('.tgo s').style.width=Math.min(100,planks/L.n*100)+'%'}
    else{q('.tgt').textContent='目標：全部收完';q('.tgv').textContent=`${rows} / ${TT} 組`;q('.tgo s').style.width=Math.min(100,rows/Math.max(1,TT)*100)+'%'}
    q('.tgo').classList.toggle('ok',won)};
  const say=t=>{hint.textContent=t};
  const idleHint=()=>say(tLeft<=10?`剩 ${Math.ceil(tLeft)} 秒！還有 ${TT-rows} 組`:'拖到別的商品上就交換，同一格三個一樣就收掉');
  const snd=()=>{q('.tmsn').innerHTML=`<img src="assets/icon/${sndOn?'sound':'mute'}.webp?v=622" alt="">音效${sndOn?'開':'關'}`;q('.tmmu').innerHTML=`<img src="assets/icon/${musOn?'music':'music_off'}.webp?v=622" alt="">音樂${musOn?'開':'關'}`};snd();q('.tmsn')._r=q('.tmmu')._r=snd;
  const rc=(r,cls)=>{for(let j=0;j<3;j++){const s=C[r*3+j],k=F[r]&&F[r][j],b=Q[r]&&Q[r][0]&&Q[r][0][j];s.im.className='';s.im.style.cssText='';
      if(k){s.im.src=tmImg(k);if(cls){void s.im.offsetWidth;s.im.className=cls}}else{s.im.removeAttribute('src');s.im.style.visibility='hidden'}
      if(b&&!sealed[r]){s.bk.src=tmImg(b);s.bk.style.visibility=''}else{s.bk.removeAttribute('src');s.bk.style.visibility='hidden'}}};
  const seal=(r,anim)=>{sealed[r]=1;BX[r].pk.className='tmpk'+(anim?' in':'');BX[r].pk.hidden=false;rc(r)};
  const unsel=()=>{if(sel>=0)C[sel].el.classList.remove('on');sel=-1};
  const open=()=>{const o=[];for(let r=0;r<NC;r++)if(!sealed[r])o.push(r);return o};
  const busyN=()=>lock.reduce((a,b)=>a+(b||0),0);
  // ---- 拖曳／點選 ----
  let HV=-1;const hov=r=>{if(r===HV)return;if(HV>=0)BX[HV].el.classList.remove('hov');HV=r;if(r>=0)BX[r].el.classList.add('hov')};
  let RC=null;const rcB=r=>RC?RC.b[r]:BX[r].el.getBoundingClientRect(),rcC=k=>RC?RC.c[k]:C[k].el.getBoundingClientRect(),rcSnap=()=>{RC={b:BX.map(x=>x.el.getBoundingClientRect()),c:C.map(x=>x.el.getBoundingClientRect())}};
  function target(x,y,i){const s=Math.floor(i/3);let best=null,bd=1e9;
    for(const r of open()){if(lock[r])continue;const R=rcB(r),pad=R.height*.25,inn=x>=R.left-8&&x<=R.right+8&&y>=R.top-pad&&y<=R.bottom+pad;
      const cx=(R.left+R.right)/2,cy=(R.top+R.bottom)/2,dd=Math.hypot((x-cx)/R.width,(y-cy)/R.height);if(!inn&&dd>.9)continue;
      if(dd<bd){bd=dd;best=r}}
    if(best==null)return null;let bj=-1,bx=1e9;for(let j=0;j<3;j++){if(best*3+j===i)continue;const R=rcC(best*3+j),d=Math.abs(x-(R.left+R.right)/2);if(d<bx){bx=d;bj=j}}
    return bj<0?null:best*3+bj}
  function ghost(i){const im=C[i].im,R=im.getBoundingClientRect(),g=document.createElement('img');g.className='tmgh';g.src=im.src;Object.assign(g.style,{left:R.left+'px',top:R.top+'px',width:R.width+'px',height:R.height+'px'});document.body.appendChild(g);im.style.visibility='hidden';return {g,R}}
  // 從 i 搬到空位 t（資料馬上改，影子飛過去才畫出來）
  function moveTo(i,t,G){const r0=run,s=Math.floor(i/3),r=Math.floor(t/3);unsel();if(!G)G=ghost(i);const TR=C[t].el.getBoundingClientRect(),R=G.R;
    F[r][t%3]=F[s][i%3];F[s][i%3]=null;lock[r]=(lock[r]||0)+1;if(s!==r)rc(s);C[t].im.style.visibility='hidden';
    G.g.style.transition=`transform ${T.mv}ms ease-out`;G.g.style.transform=`translate(${TR.left+TR.width/2-(R.left+R.width/2)}px,${TR.bottom-R.bottom-TR.height*.02}px)`;sfx('click');
    setTimeout(()=>{G.g.remove();if(r0!==run)return;lock[r]--;rc(r);const im=C[t].im;im.className='land';after(s===r?[r]:[r,s])},T.mv+10)}
  // v7.18：拖到別的商品上＝兩個交換（兩個影子交叉飛過去）
  function swapTo(i,t,G){const r0=run,s=Math.floor(i/3),r=Math.floor(t/3);unsel();if(!G)G=ghost(i);const H=ghost(t),A=C[i].el.getBoundingClientRect(),B=C[t].el.getBoundingClientRect(),R=G.R;
    const k=F[s][i%3];F[s][i%3]=F[r][t%3];F[r][t%3]=k;lock[r]=(lock[r]||0)+1;if(s!==r)lock[s]=(lock[s]||0)+1;
    G.g.style.transition=H.g.style.transition=`transform ${T.mv}ms ease-out`;G.g.style.transform=`translate(${B.left+B.width/2-(R.left+R.width/2)}px,${B.bottom-R.bottom-B.height*.02}px)`;
    H.g.style.transform=`translate(${A.left-B.left}px,${A.bottom-B.bottom}px)`;sfx('click');
    setTimeout(()=>{G.g.remove();H.g.remove();if(r0!==run)return;lock[r]--;if(s!==r)lock[s]--;rc(r);if(s!==r)rc(s);C[t].im.className='land';C[i].im.className='land';after(s===r?[r]:[r,s])},T.mv+10)}
  const place=(i,t,G)=>F[Math.floor(t/3)][t%3]?swapTo(i,t,G):moveTo(i,t,G);
  function back(d){const g=d.G.g;g.style.transition=`transform ${T.back}ms ease-out`;g.style.transform='';setTimeout(()=>{g.remove();rc(Math.floor(d.i/3))},T.back+10)}
  const canGrab=i=>{const r=Math.floor(i/3);return st==='play'&&!done&&!sealed[r]&&!lock[r]&&F[r]&&F[r][i%3]};
  cab.addEventListener('pointerdown',e=>{const el=e.target.closest('.tmc');if(!el||drag||st!=='play'||done)return;e.preventDefault();const i=+el.dataset.i,r=Math.floor(i/3);if(sealed[r]||lock[r])return;
    if(!F[r][i%3]){if(sel>=0&&canGrab(sel))moveTo(sel,i);return}
    if(sel>=0&&sel!==i&&canGrab(sel)){const a=sel;unsel();swapTo(a,i);return}
    drag={i,x0:e.clientX,y0:e.clientY,on:false,id:e.pointerId,G:null};window.addEventListener('pointermove',dmv);window.addEventListener('pointerup',dup);window.addEventListener('pointercancel',dup)});
  function dmv(e){const d=drag;if(!d||e.pointerId!==d.id)return;const dx=e.clientX-d.x0,dy=e.clientY-d.y0;
    if(!d.on){if(Math.hypot(dx,dy)<8)return;if(!canGrab(d.i)){cancelDrag();return}d.on=true;unsel();rcSnap();d.G=ghost(d.i);sfx('tap')}
    e.preventDefault();d.mx=e.clientX;d.my=e.clientY;d.dx=dx;d.dy=dy;if(d.raf)return;d.raf=requestAnimationFrame(()=>{d.raf=0;if(drag!==d)return;d.G.g.style.transform=`translate3d(${d.dx}px,${d.dy-d.G.R.height*.15}px,0) scale(1.15)`;const t=target(d.mx,d.my,d.i);hov(t==null?-1:Math.floor(t/3))})}
  function releaseDrag(){
    const d=drag;
    drag=null;
    window.removeEventListener('pointermove',dmv);
    window.removeEventListener('pointerup',dup);
    window.removeEventListener('pointercancel',dup);
    if(d?.raf)cancelAnimationFrame(d.raf);
    hov(-1);
    RC=null;
    return d;
  }
  function cancelDrag(){
    const d=releaseDrag();
    if(d?.G){
      d.G.g.remove();
      C[d.i].im.style.visibility='';
    }
  }
  function dup(e){
    if(!drag||e.pointerId!==drag.id)return;
    if(e.type==='pointercancel')return cancelDrag();
    const d=releaseDrag();
    if(!d.on){if(!canGrab(d.i))return;if(sel===d.i){unsel();idleHint();return}unsel();sel=d.i;C[d.i].el.classList.add('on');sfx('tap');say('再點另一個商品就交換，或直接拖過去');return}
    const t=e.type==='pointerup'&&st==='play'&&!done?target(e.clientX,e.clientY,d.i):null;if(t==null||!canGrab(d.i)){back(d);RC=null;return}place(d.i,t,d.G);RC=null}
  // ---- 收掉／往前補／封板 ----
  const float=(txt,y,cls,x)=>{const f=document.createElement('span');f.className='tmfl '+(cls||'');f.innerHTML=popT(txt);f.style.top=y+'%';f.style.left=(x==null?50:Math.max(16,Math.min(84,x)))+'%';fxl.appendChild(f);setTimeout(()=>f.remove(),1100)};
  function after(cells){if(done)return;cells=[...new Set(cells)].filter(r=>!sealed[r]&&!lock[r]);const M=cells.filter(r=>tmTri(F[r]));
    let sl=0;cells.filter(r=>!M.includes(r)&&F[r].every(x=>!x)).forEach(r=>{if(Q[r].length)pull(r);else{seal(r,1);planks++;sl++}});if(sl){sfx('click');hud()}if(M.length)clear(M);else check()}
  function pull(r){const r0=run;F[r]=Q[r].shift();lock[r]=(lock[r]||0)+1;rc(r,'fwd');setTimeout(()=>{if(r0!==run)return;lock[r]--;after([r])},T.fwd)}
  function clear(M){const r0=run,now=performance.now();combo=now-lastC<TMG.COMBO?combo+1:1;lastC=now;if(combo>=2)chains++;bestCh=Math.max(bestCh,combo);
    const pts=TMG.BASE[Math.min(M.length,5)]*Math.min(combo,TMG.CH);score+=pts;rows+=M.length;
    M.forEach(r=>{lock[r]=(lock[r]||0)+1;BX[r].el.classList.add('clr');for(let c=0;c<3;c++){const s=document.createElement('i');s.className='tmsp';C[r*3+c].el.appendChild(s);setTimeout(()=>s.remove(),600);C[r*3+c].im.className='pop'}});
    const each=Math.round(pts/M.length);M.forEach(r=>float('+'+each,BX[r].y,combo>1?'big':'',BX[r].x));if(combo>1)float(`COMBO ×${Math.min(combo,TMG.CH)}`,Math.max(8,BX[M[0]].y-8),'combo');if(M.length>1)say(`一次 ${M.length} 格！`);
    sfx(combo>=4?'combo2':combo>1||M.length>1?'combo1':'pop');hud();
    setTimeout(()=>{if(r0!==run)return;let sl=0;M.forEach(r=>{lock[r]--;BX[r].el.classList.remove('clr');F[r]=[null,null,null];if(Q[r].length)pull(r);else{seal(r,1);planks++;sl++}});if(sl)sfx('click');hud();check()},T.pop)}
  function check(){if(done||won||busyN())return;
    if(!tmLeft(F,Q)){won=true;wonT=tLeft;open().forEach(r=>seal(r,1));hud();setTimeout(()=>{if(!done)end(true)},T.seal);return}
    const o=open();if(o.some(r=>tmTri(F[r])))return after(o);
    if(tmCan(o.map(r=>F[r]))){if(sel<0&&!drag)idleHint();return}
    const E=o.reduce((a,r)=>a+F[r].filter(x=>!x).length,0);if(o.some(r=>{const n=F[r].filter(Boolean).length;return n&&n<=E-(3-n)})){if(sel<0&&!drag)idleHint();return}   // 還能把一格搬空
    redeals++;unsel();const D=tmRedeal(F,Q,o);o.forEach(r=>{F[r]=D.F[r];Q[r]=D.Q[r];rc(r,'drop')});say('前面沒有三個一樣的了，幫你重新整理一次');sfx('jump')}
  function tick(){if(!document.body.contains(ov)){stop();return}if(st!=='play'||won||done)return;if(document.hidden){pause();return}
    const now=performance.now();tLeft-=(now-last)/1000;last=now;arcTk(TKt,tLeft);if(tLeft<=0){tLeft=0;hud();sfx('over');end(false);return}hud();if(tLeft<=10&&sel<0&&!drag)idleHint()}
  const stop=()=>{clearInterval(TI);cancelDrag();TI=0;document.removeEventListener('visibilitychange',vis);if(RO)RO.disconnect();document.querySelectorAll('.tmgh').forEach(g=>g.remove())};
  const vis=()=>{if(document.hidden&&st==='play')pause()};document.addEventListener('visibilitychange',vis);
  function lay(Lx,cls){L=Lx;const G=tmGen(L);F=G.F;Q=G.Q;TT=G.T;sealed=[];lock=[];BX.forEach((x,r)=>{x.el.classList.remove('clr','hov');x.pk.hidden=true;x.pk.className='tmpk'});
    for(let r=0;r<NC;r++){if(r>=L.n)seal(r);else rc(r,cls)}}
  function start(lv){run++;clearInterval(TI);cancelDrag();unsel();document.querySelectorAll('.tmgh').forEach(g=>g.remove());lay(lv==='comp'?tmComp():tmLv(lv),'drop');
    score=rows=planks=chains=bestCh=combo=redeals=0;lastC=0;tLeft=L.t;won=done=false;wonT=0;cab.classList.remove('dim');pan.hidden=true;home(0);st='play';last=performance.now();TI=setInterval(tick,100);TKt={};hud();idleHint();sfx('tap')}
  function pause(){if(st!=='play'||done||won)return;st='pause';cancelDrag();unsel();cab.classList.add('dim');
    panel(`<h3>暫停中</h3><p class="tmsub">時間停住了，櫃子先蓋起來</p><button class="arcbig tmgo">繼續</button><div class="tmrow2"><button class="tmrs">重新${L.comp?'開始':'挑戰'}</button><button class="tmhm">主選單</button></div>`);
    pan.querySelector('.tmgo').onclick=()=>{st='play';last=performance.now();cab.classList.remove('dim');pan.hidden=true;sfx('tap')};
    pan.querySelector('.tmrs').onclick=()=>start(L.comp?'comp':L.lv);pan.querySelector('.tmhm').onclick=menu}
  function panel(h){pan.innerHTML=`<div class="tmcard">${h}</div>`;pan.hidden=false}
  const line=(k,v)=>`<div class="tmln"><span>${k}</span><b>${v}</b></div>`;
  function end(win){if(done&&st==='end')return;done=true;cancelDrag();st='end';clearInterval(TI);TI=0;unsel();const d=tmD(),left=win?wonT:0;
    document.querySelectorAll('.tmgh').forEach(g=>g.remove());if(L.comp)return endComp(win,d,left);const lv=L.lv;
    const tbon=win?Math.ceil(left)*TMG.TB:0;score+=tbon;const first=win&&!d.cl[lv],quick=win&&left>=L.t*TMG.QUICK,c=win?TMG.rw(lv,score,first,quick):0;
    if(c){grant(0,c)}if(win){d.cl[lv]=1;d.u=Math.max(d.u,lv+1)}
    const nb=score>(+d.b[lv]||0);if(nb)d.b[lv]=score;d.hi=Math.max(d.hi,score);d.n++;d.rows+=rows;d.ch=Math.max(d.ch,bestCh);
    d.last.unshift({lv,s:score,r:rows,w:win?1:0,at:Date.now()});d.last=d.last.slice(0,10);save();updTix&&updTix();upd();sfx(win?'levelup':'tap');hud();say(win?'過關了！':'時間到了');
    panel(`<div class="tmres ${win?'win':'lose'}">${win?'過關！':'時間到'}</div><p class="tmsub">第 ${lv} 關・${tmGoalTxt(L)}</p>
      ${line('本關得分',score.toLocaleString()+(nb&&score?' <em>新紀錄</em>':''))}${line('收好',rows+' / '+TT+' 組')}${line('封板',planks+' 格')}${line('連鎖次數',chains+' 次（最高 '+bestCh+' 連）')}${line('剩餘時間',win?fmt(left)+(tbon?'（+'+tbon+' 分）':''):'0:00')}
      <div class="tmprz">${c?`拿到 <img src="assets/icon/coin.webp" alt=""><b>${c}</b>${first?'<small>第一次過關</small>':''}${quick?'<small>快手獎 ×1.5</small>':''}`:'這次沒有獎勵，再挑戰一次！'}</div>
      ${win?`<button class="arcbig tmnx">下一關（第 ${lv+1} 關）</button>`:''}<div class="tmrow2"><button class="tmrs">重新挑戰</button><button class="tmhm">主選單</button><button class="tmout">回遊樂場</button></div>`);
    if(win)pan.querySelector('.tmnx').onclick=()=>start(lv+1);pan.querySelector('.tmrs').onclick=()=>start(lv);pan.querySelector('.tmhm').onclick=menu;pan.querySelector('.tmout').onclick=()=>ov.querySelector('.x').click()}
  // 比賽：時間到（或提早收完）結算 → 封板加分、提早收完的秒數加分 → 送到小島排行
  function endComp(fin,d,left){const P=TMG.COMP,base=score,sb=planks*P.SEAL,tb=fin?Math.ceil(left)*P.TB:0,total=base+sb+tb;score=total;
    const nb=total>d.chi;d.chi=Math.max(d.chi,total);d.cn++;d.ch=Math.max(d.ch,bestCh);d.rows+=rows;d.last.unshift({lv:0,s:total,r:rows,w:fin?1:0,at:Date.now()});d.last=d.last.slice(0,10);save();if(fin||nb)setTimeout(()=>sfx('fanfare'),fin?0:1100);hud();say(fin?'全部收完了！':'時間到！');
    panel(`<div class="tmres win">${fin?'全部收完！':'時間到！'}</div><p class="tmsub">比賽・${P.t} 秒</p>
      ${line('收掉商品',`${rows} 組・${base.toLocaleString()} 分`)}${line('封板加分',`${planks} 格 × ${P.SEAL}＝${sb.toLocaleString()}`)}${line('提早收完',fin?`剩 ${fmt(left)}＋${tb.toLocaleString()}`:'—')}${line('連鎖',`${chains} 次（最高 ${bestCh} 連）`)}
      <div class="tmtot"><small>總分</small><b>${total.toLocaleString()}</b>${nb?'<em>個人新紀錄</em>':''}</div><div class="tmrk">分數送到小島中…</div>
      <button class="arcbig tmag">再比一場（🪙${P.cost}）</button><div class="tmrow2"><button class="tmrkb">本週排行</button><button class="tmhm">主選單</button><button class="tmout">回遊樂場</button></div>`);
    pan.querySelector('.tmag').onclick=()=>{goComp()};{const t=total>=P.PZ[1]?2:total>=P.PZ[0]?1:0;arcPrizeShow('整貨王',total.toLocaleString(),arcPrize(t),t<1?P.PZ[0].toLocaleString()+' 分以上可能拿到小玩具':t<2?P.PZ[1].toLocaleString()+' 分以上一定有小玩具':'')}pan.querySelector('.tmrkb').onclick=tmRank;pan.querySelector('.tmhm').onclick=menu;pan.querySelector('.tmout').onclick=()=>ov.querySelector('.x').click();
    const r0=run,rk=pan.querySelector('.tmrk');call('danceScore',Object.assign(cred(),{mode:P.mode,score:total}),true).then(r=>{if(r0!==run||!rk.isConnected)return;
      if(r.newBest&&!nb)sfx('fanfare');rk.innerHTML=`本週最高 <b>${(+r.best).toLocaleString()}</b> 分・目前第 <b>${r.rank}</b> 名${r.newBest?'<em>本週新紀錄</em>':''}`}).catch(e=>{if(r0!==run||!rk.isConnected)return;rk.classList.add('ng');rk.textContent='分數沒送到：'+(e.message||'網路有點慢')})}
  const home=(on,ex)=>{if(on)IN.show(ex);else IN.hide();q('.tmbtns').hidden=!!on;ov.classList.toggle('tmplay',!on)};
  const goComp=()=>{const c=TMG.COMP.cost;if(!arcCoin(c))return;upd();tab='comp';pan.hidden=true;home(0);arcCount(ov,()=>start('comp'),c)};
  const ruleTxt=()=>{const P=TMG.COMP;return `<ul class="tmrule"><li>把商品<b>拖到另一個商品上，兩個就交換</b>（也可以點一個再點一個）</li><li><b>同一格三個一樣</b>就收掉，後面那層三個一起往前推出來</li><li>最後一層可能少一個，把那格<b>整個清空</b>才會封木板</li><li>一局 <b>${Math.round(P.t/60*10)/10} 分鐘</b>：收掉一組 100 分，<b>連鎖加倍</b></li><li>時間到每塊<b>封板 +${P.SEAL}</b>；提早全部收完，<b>每剩 1 秒 +${P.TB}</b></li><li>不限次數，<b>這週最高分</b>上排行榜</li><li>每週一結算：<b>第 1 名 1000、第 2 名 750、第 3 名 500</b> 金幣</li></ul>`};
  function menu(){run++;clearInterval(TI);cancelDrag();TI=0;st='menu';done=true;unsel();document.querySelectorAll('.tmgh').forEach(g=>g.remove());const d=tmD();pickLv=Math.min(pickLv,d.u);
    if(tab==='comp'){pan.hidden=true;cab.classList.remove('dim');lay(tmComp());score=rows=planks=0;tLeft=L.t;won=false;hud();say('');home(1,d.cn?`我的最高 <b>${d.chi.toLocaleString()}</b> 分・玩過 ${d.cn} 場`:'');return}
    home(0);cab.classList.add('dim');const N=Math.max(12,d.u+1);let g='';for(let lv=1;lv<=N;lv++){const Lx=tmLv(lv),lock=lv>d.u;g+=`<button class="tmlv${lock?' lock':''}${lv===pickLv?' on':''}${d.cl[lv]?' clr':''}" data-lv="${lv}" ${lock?'disabled':''}><b>${lv}</b><small>${lock?'未解鎖':tmGoalTxt(Lx)}</small>${d.b[lv]?`<em>最高 ${(+d.b[lv]).toLocaleString()}</em>`:''}</button>`}
    panel(`<h3>闖關練習</h3><p class="tmsub">不算排行，過關有金幣</p><div class="tmst"><span>最高紀錄 <b>${d.hi.toLocaleString()}</b></span><span>已解鎖 <b>第 ${d.u} 關</b></span></div><div class="tmlvs">${g}</div><button class="arcbig tmgo">開始第 <span class="tmpl">${pickLv}</span> 關</button><div class="tmrow2"><button class="tmback">回到比賽</button></div>`);
    pan.querySelectorAll('.tmlv:not(.lock)').forEach(x=>x.onclick=()=>{pickLv=+x.dataset.lv;pan.querySelectorAll('.tmlv').forEach(y=>y.classList.toggle('on',y===x));pan.querySelector('.tmpl').textContent=pickLv;sfx('tap')});
    pan.querySelector('.tmgo').onclick=()=>start(pickLv);pan.querySelector('.tmback').onclick=()=>{tab='comp';sfx('tap');menu()};const on=pan.querySelector('.tmlv.on');if(on)setTimeout(()=>on.scrollIntoView({block:'nearest'}),0);
    lay(tmLv(pickLv));score=rows=planks=0;tLeft=L.t;won=false;hud();say('選好關卡，按開始')}
  const IN=arcIntro(ov,{name:'整貨王',ic:'assets/arcade/tidy_machine.webp',cost:`一局 🪙${TMG.COMP.cost}`,how:()=>{const P=TMG.COMP;return ['<b>拖到別的商品上</b>，兩個就交換','同一格<b>三個一樣</b>就收掉','連續收掉，分數<b class="g">連鎖加倍</b>',`清空一格封木板，每塊 <b class="g">+${P.SEAL}</b>`,`提早收完，每剩 1 秒 <b class="g">+${P.TB}</b>`,`一局 <b class="t">${Math.round(P.t/60*10)/10} 分鐘</b>，每局都有獎品`]},ac:'tidy',prize:'比這週最高的一局・前三名 🪙1000／750／500',
    start:()=>goComp(),rank:tmRank,more:TMG.LV_ON?'闖關練習':'',moreFn:()=>{tab='lv';sfx('tap');menu()}});
  q('.tmpa').onclick=()=>{if(st==='play')pause();else if(st==='pause')pan.querySelector('.tmgo').click()};
  q('.tmsn').onclick=()=>{sndOn=!sndOn;avSave('snd',sndOn);updSndBtns&&updSndBtns();snd();if(sndOn)sfx('tap')};
  q('.tmmu').onclick=()=>{musOn=!musOn;bgmUnlocked=true;avSave('mus',musOn);updMusBtns();snd()};
  q('.tmmn').onclick=()=>{if(st==='play'&&!done){pause();return}menu()};
  ov.querySelector('.x').addEventListener('click',()=>{run++;stop()});   // 中途離開：這局不算、沒有獎勵、不送排行
  ov._tm={get F(){return F},get Q(){return Q},get st(){return st},get score(){return score},get rows(){return rows},get planks(){return planks},get TT(){return TT},get sealed(){return sealed},get lock(){return lock},get L(){return L},get redeals(){return redeals},get tLeft(){return tLeft},set tLeft(v){tLeft=v},moveTo:(i,t)=>moveTo(i,t),swapTo:(i,t)=>swapTo(i,t),place:(i,t)=>place(i,t),check:()=>check(),C};   // 給測試用
  menu()}
