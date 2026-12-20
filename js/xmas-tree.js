// 毛很多｜可佈置的大聖誕樹
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= v3.81：🎄 可佈置的大聖誕樹（公園解鎖送） =================
// 原本靠舊公園尋寶解鎖：第 1 區＝空的樹、第 2 區＝可以掛掛飾（商店多「聖誕樹」分頁）、第 3 區＝可以掛公仔。v9.64 舊公園拔掉，島主定：停在現在的等級（DB.game.pk.u 不會再變）。資料在 house.xt（後端 xtree）。
// 12/26～12/31 自己拍最後一張全家福收樹 → 紀念照擺飾 xtm26_<家>；12/31 過完還沒收的後端自動收。
const XT_YR=2026,XT_FIN=Date.UTC(2026,11,25,16),XT_END=Date.UTC(2026,11,31,16),XT_MAX=30,XT_AR=1116/700;
const xtNow=()=>window.XT_NOW||Date.now();
const XT_BASE={o:9,g:40,s:24,f:15};
const XT_FR={xf_1:[0.1942,0.1694,0.7871,0.8421,1.27],xf_2:[0.1843,0.1718,0.7903,0.8429,1.2933],xf_3:[0.1454,0.1711,0.7852,0.8454,1.36],xf_4:[0.14,0.1623,0.7856,0.8427,1.3633]};
const XT_FRN={xf_1:'原木冬青',xf_2:'原木雪人',xf_3:'紅色拐杖糖',xf_4:'奶油星星'};
// 掛飾（商店「聖誕樹」分頁）
[['red','紅色彩球',80],['gold','金色彩球',80],['pink','粉紅彩球',80],['mint','薄荷彩球',80],['blue','天藍彩球',80],['bell','金色鈴鐺',120],['bow','紅色蝴蝶結',120],['cane','拐杖糖',120],
 ['ginger','薑餅人',150],['snow','白雪花',120],['pine','松果',120],['gift','小禮物盒',150],['paw','貓掌掛飾',150],['fish','小魚掛飾',150],['bone','骨頭掛飾',150],['heart','愛心掛飾',120]]
  .forEach(([k,n,p])=>ITEMS['xo_'+k]={name:n,emo:'',kind:'xdeco',price:p,img:`assets/xmas/xo_${k}.webp`,xt:'o'});
[['warm','暖黃燈串',300],['color','彩色燈串',300],['sequin','金色亮片彩帶',300],['velvet','紅絨布彩帶',300],['pearl','珍珠串',300],['pom','白雪球串',300]]
  .forEach(([k,n,p])=>ITEMS['xg_'+k]={name:n,emo:'',kind:'xdeco',price:p,img:`assets/xmas/xg_${k}.webp`,xt:'g'});
[['star','金色大星星',600],['cat','粉紅貓咪星',600],['flake','雪花大星星',600],['moon','月亮雲朵',600],['hat','聖誕帽',600],['deer','麋鹿角',600]]
  .forEach(([k,n,p])=>ITEMS['xs_'+k]={name:'樹頂・'+n,emo:'',kind:'xdeco',price:p,img:`assets/xmas/xs_${k}.webp`,xt:'s'});
const xtIsFig=id=>{const it=ITEMS[id];return !!it&&(it.kind==='fig'||/^qfig_/.test(id))};
const xtSrc=d=>d.t==='f'?itemSrc(d.k):`assets/xmas/${d.k}.webp`;
function xtOn(h){return !!(h&&h.xt&&+h.xt.lv&&!h.xt.done&&xtNow()<XT_END)}
function xtFl(h){return (h&&h.xt&&+h.xt.f)||1}
function xtHere(h,fl){return xtOn(h)&&xtFl(h)===fl}
function xtCells(h){const x=h.xt,o=[];for(let r=0;r<2;r++)for(let c=0;c<3;c++)o.push([(+x.r0||0)+r,(+x.c0||0)+c]);return o}
function xtGeo(h){const x=h.xt,r0=+x.r0||0,c0=+x.c0||0,yb=gRowY(r0+2),ym=gRowY(r0+1),cx=gX(ym,(c0+1.5)/GC),cw=(gX(yb,1)-gX(yb,0))/GC,w=3*cw*(+x.s||1.15);return {cx,yb,w,h:w*XT_AR}}
const xtTf=d=>`translate(-50%,-50%) rotate(${d.r||0}deg) scaleX(${d.f?-1:1})`;
function xtDecoHTML(L,sel){return (L||[]).map((d,i)=>`<div class="xtd${i===sel?' sel':''}" data-i="${i}" style="left:${d.x}%;top:${d.y}%;width:${XT_BASE[d.t]*d.s}%;transform:${xtTf(d)}"><img src="${xtSrc(d)}" alt="" draggable="false">${i===sel?'<i class="xth rt" data-h="rt"></i><i class="xth sz" data-h="sz"></i>':''}</div>`).join('')}
function xtDraw(par,h,fl){if(!xtHere(h,fl))return;const g=xtG(h,fl,()=>xtGeo(h)),e=document.createElement('div');e.className='xtree';
  e.innerHTML=`<img class="xtt" src="assets/xmas/xt_tree.webp" alt="大聖誕樹" draggable="false"><div class="xtdl">${xtDecoHTML(h.xt.d)}</div><i class="xthit"></i>`;
  Object.assign(e.style,{left:(g.cx-g.w/2)/RW*100+'%',top:(g.yb-g.h+4)/RH*100+'%',width:g.w/RW*100+'%',zIndex:Math.round(g.yb)-40});
  e.onclick=ev=>{ev.stopPropagation();if(placing||(typeof F2!=='undefined'&&F2&&F2.placing)||XTMV)return;if(isFamily(h.id)&&xtPot(e.querySelector('.xtt'),ev))xtMenu(h,fl);else xtView(h)};par.appendChild(e);
  if(XTMV&&XTMV.hid===h.id&&XTMV.fl===fl)xtGrid(par,h,fl)}
function xtOccAdd(h,o,fl){if(xtHere(h,fl))xtCells(h).forEach(([r,c])=>o.add(r+','+c));return o}
// 一樓毛孩走路的目的地不要落在樹裡
function xtPt(r){const h=home&&house(home.id);for(let i=0;i<15;i++){const x=FLOOR.x0+Math.random()*(FLOOR.x1-FLOOR.x0),y=FLOOR.y0+Math.random()*(FLOOR.y1-FLOOR.y0);r.tx=x;r.ty=y;
  if(!h||!xtHere(h,1))return;const a=gCell(x,y);if(!xtCells(h).some(([rr,cc])=>rr===a.r&&cc===a.c))return}}
// ---------- 等級：舊公園解鎖次數（v9.64 起不會再增加）→ 樹的等級 ----------
const xtLvMine=()=>{const s=DB.game&&DB.game.pk;return Math.max(0,Math.min(3,((s&&+s.u)||1)-1))};
const XTP={};let XTSY=0;
function keepXt(){const nw=Date.now();for(const hid in XTP){const p=XTP[hid];if(nw-p.t>45e3){delete XTP[hid];continue}const h=house(hid);if(h)h.xt=JSON.parse(JSON.stringify(p.xt))}}
function xtSet(h,xt){h.xt=xt;XTP[h.id]={xt:JSON.parse(JSON.stringify(xt)),t:Date.now()}}
const XT_LVMSG=['','你家多了一棵大聖誕樹！到一樓看看吧','可以佈置聖誕樹了！商店多了「聖誕樹」分頁可以買掛飾','可以把公仔掛上聖誕樹了！'];
async function xtSync(){if(!DB.me||!myHouse()||xtNow()>=XT_END||Date.now()-XTSY<8000)return;const h=myHouse();if(h.xt&&h.xt.done)return;const want=xtLvMine(),cur=+(h.xt&&h.xt.lv)||0;if(want<=cur)return;XTSY=Date.now();
  try{const r=await call('xtree',Object.assign(cred(),{op:'lv',lv:want}),true);if(!r||!r.xt)return;xtSet(h,r.xt);for(let i=cur+1;i<=want;i++)setTimeout(()=>toast(XT_LVMSG[i]),(i-cur-1)*2600);
    if(!cur)await xtFixSpot(h);xtRerender()}catch(e){}}
function xtRerender(){try{if(home&&$('#floor'))renderFloor()}catch(e){}try{if(typeof F2!=='undefined'&&F2&&$('#f2v'))renderF2()}catch(e){}}
// ---------- 擺放位置 ----------
function xtOcc(h,fl){const blk=gBlocked(),occ=fl===1?gOcc(h):(()=>{const o=new Set();((fl===3?h.toys3:h.toys2)||[]).forEach(t=>{if(t.w!=null)return;gCells(t).forEach(([r,c])=>o.add(r+','+c))});return o})();blk.forEach(k=>occ.add(k));return occ}
function xtFits(h,fl,r0,c0){const o=xtOccNoTree(h,fl);for(let r=0;r<2;r++)for(let c=0;c<3;c++)if(o.has((r0+r)+','+(c0+c)))return false;return true}
function xtOccNoTree(h,fl){const x=h.xt;h.xt=null;try{return xtG(h,fl,()=>xtOcc(h,fl))}finally{h.xt=x}}
const xtG=(h,fl,fn)=>fl===1?(()=>{const o=GRID;GRID=roomGrid(h.room);try{return fn()}finally{GRID=o}})():(()=>{const o=GRID;GRID=roomGrid((fl===3?h.room3:h.room2)||'basic1');try{return fn()}finally{GRID=o}})();
function xtFind(h,fl){const pref=[[1,2],[2,2],[0,2],[1,1],[1,3],[2,1],[2,3],[0,1],[0,3],[1,0],[1,4],[2,0],[2,4],[0,0],[0,4],[3,2],[3,1],[3,3],[3,0],[3,4]];return pref.find(([r,c])=>xtFits(h,fl,r,c))||null}
async function xtFixSpot(h){const fl=xtFl(h);if(xtFits(h,fl,+h.xt.r0||0,+h.xt.c0||0))return;const p=xtFind(h,fl);if(p)await xtPlace(h,fl,p[0],p[1],true)}
async function xtPlace(h,fl,r0,c0,quiet){const old=JSON.parse(JSON.stringify(h.xt));const nx=Object.assign({},h.xt,{f:fl,r0,c0});xtSet(h,nx);xtRerender();
  try{const r=await call('xtree',Object.assign(cred(),{op:'place',f:fl,r0,c0}),quiet);if(r&&r.xt)xtSet(h,r.xt)}catch(e){xtSet(h,old);xtRerender();toast(e.message)}}
let XTMV=null;
function xtTipOff(){XTMV=null;const t=document.getElementById('xtgtip');if(t)t.remove()}
function xtTip(fl){let t=document.getElementById('xtgtip');if(!t){t=document.createElement('div');t.id='xtgtip';t.className='xtgtip';t.innerHTML='<span>點地板的格子換聖誕樹的位置</span><button class="xtgx">完成</button>';t.querySelector('.xtgx').onclick=e=>{e.stopPropagation();xtTipOff();xtRerender()};document.body.appendChild(t)}
  const bar=fl===1?document.querySelector('#homewrap .actions.hbar'):document.querySelector('#f2v .cbtns');if(bar){const r=bar.getBoundingClientRect();if(r.height>0)Object.assign(t.style,{top:(r.top+r.height/2)+'px',bottom:'auto'})}}
function xtGrid(par,h,fl){par.querySelectorAll('.xtgrid').forEach(e=>e.remove());xtG(h,fl,()=>{const occ=xtOccNoTree(h,fl),cur=new Set(xtCells(h).map(a=>a.join(',')));let p='';
  for(let r=0;r<GR;r++)for(let c=0;c<GC;c++){const k=r+','+c;p+=`<polygon data-r="${r}" data-c="${c}" points="${gPoly(r,c,1)}" class="${occ.has(k)?'occ':cur.has(k)?'cur':''}"/>`}
  const g=document.createElement('div');g.className='xtgrid f2x';g.innerHTML=`<svg viewBox="0 0 ${RW} ${RH}" preserveAspectRatio="none">${p}</svg>`;
  xtTip(fl);
  g.querySelector('svg').addEventListener('click',e=>{const q=e.target.closest('polygon');if(!q)return;e.stopPropagation();const r=+q.dataset.r,c=+q.dataset.c,r0=clamp(r-1,0,GR-2),c0=clamp(c-1,0,GC-3);
    if(!xtFits(h,fl,r0,c0))return toast('這裡有家具擋住了，換個地方，或先把玩具收起來');xtPlace(h,fl,r0,c0)});par.appendChild(g)})}
// ---------- 樹的選單 ----------
let XTSZT=0;
function xtMenu(h,fl){const fam=isFamily(h.id),x=h.xt,lv=+x.lv||0,fin=xtNow()>=XT_FIN;
  if(!fam)return xtView(h);
  const fls=[[1,'一樓']].concat(+h.floor2?[[2,innName(h,0)]]:[]).concat(h.inn2?[[3,innName(h,1)]]:[]);
  openModal(`<h3><img class="xtmi" src="assets/xmas/xs_star.webp" alt=""> 大聖誕樹</h3>
    <div class="xtlv">${[1,2,3].map(i=>`<span class="${lv>=i?'on':''}">${['','有一棵樹','可以掛掛飾','可以掛公仔'][i]}</span>`).join('')}</div>
    <p class="lead" style="font-size:12px">${lv<3?`公園再解鎖 ${3-lv} 區，樹就能完整佈置`:'樹已經可以完整佈置了！'}${fin?'<br><b>聖誕節過完囉，12/31 前記得拍最後一張全家福收樹</b>':''}</p>
    <div class="row2"><button class="primary" id="xtdeco" ${lv<2?'disabled':''}>${lv<2?'解鎖公園第 2 區才能佈置':'佈置聖誕樹'}</button></div>
    <div class="row2"><button id="xtph">拍聖誕寫真</button><button id="xtmv">移動位置</button></div>
    <label class="xtsl"><span>樹的大小</span><input type="range" id="xtsz" min="0.7" max="1.6" step="0.05" value="${+x.s||1.15}"></label>
    ${fls.length>1?`<div class="row2 xtfl">${fls.map(([f,n])=>`<button data-xf="${f}" class="${f===fl?'on':''}">放${esc(n)}</button>`).join('')}</div>`:''}
    ${fin?'<div class="row2"><button class="xtfin" id="xtpk">拍最後一張・收樹</button></div>':''}
    <div class="row2"><button data-close>關閉</button></div>`);
  $('#xtdeco').onclick=()=>{closeModal();xtDecorate(h)};$('#xtph').onclick=()=>xtShoot(h,false);
  $('#xtmv').onclick=()=>{closeModal();XTMV={hid:h.id,fl};xtRerender();toast('點地板上的格子換位置')};
  $('#xtsz').oninput=e=>{const s=+e.target.value;h.xt.s=s;xtSet(h,h.xt);xtRerender();clearTimeout(XTSZT);XTSZT=setTimeout(()=>call('xtree',Object.assign(cred(),{op:'size',s}),true).then(r=>r&&r.xt&&xtSet(h,r.xt)).catch(er=>toast(er.message)),700)};
  document.querySelectorAll('[data-xf]').forEach(b=>b.onclick=async()=>{const f=+b.dataset.xf;if(f===fl)return;const p=xtFind(h,f);if(!p)return toast('那裡已經擺滿了，先收一些玩具吧');closeModal();await xtPlace(h,f,p[0],p[1]);toast('聖誕樹搬好了')});
  if($('#xtpk'))$('#xtpk').onclick=()=>xtShoot(h,true)}
// 點到盆栽（樹圖下面中間）＝家人開選單，其他地方＝放大看
function xtPot(im,ev){if(!im||!ev||ev.clientX==null)return false;const r=im.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width,y=(ev.clientY-r.top)/r.height;return y>.76&&x>.24&&x<.76}
// 放大看：掛飾、樹頂、公仔超出樹圖的部分算進去，整個縮到框裡（不切到）
function xtFit(){const g=document.querySelector('#sheet .xtbig')||document.querySelector('.xtbig'),b=g&&g.querySelector('.xtbox');if(!b)return;b.style.width='';b.style.left='';g.style.paddingTop='10px';g.style.paddingBottom='';
  const r=b.getBoundingClientRect();if(!r.height)return;let T=r.top,B=r.bottom,L=r.left,Rr=r.right;b.querySelectorAll('.xtd').forEach(e=>{const q=e.getBoundingClientRect();if(!q.height)return;T=Math.min(T,q.top);B=Math.max(B,q.bottom);L=Math.min(L,q.left);Rr=Math.max(Rr,q.right)});
  const gw=g.clientWidth-8,k=Math.min(1,r.height/(B-T),gw/(Rr-L));b.style.width=(r.width*k)+'px';b.style.position='relative';b.style.left=(((r.left+r.right)/2-(L+Rr)/2)*k)+'px';g.style.paddingTop=(10+(r.top-T)*k)+'px';g.style.paddingBottom=((B-r.bottom)*k)+'px'}
function xtView(h){openModal(`<h3>${esc(h.name)}的聖誕樹</h3><div class="xtbig" style="overflow:hidden;max-height:58vh;padding-top:10px"><div class="xtbox" style="width:min(62vw,300px,calc(58vh * 0.6272));height:auto;max-width:none;aspect-ratio:700/1116"><img class="xtt" src="assets/xmas/xt_tree.webp" alt=""><div class="xtdl">${xtDecoHTML(h.xt.d)}</div></div></div><div class="row2"><button data-close class="primary">好漂亮</button></div>`);const ims=[...document.querySelectorAll('.xtbig img')];Promise.all(ims.map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r}))).then(()=>requestAnimationFrame(xtFit))}
// ---------- 佈置（像換裝：拖、縮放、旋轉） ----------
function xtDecorate(h){if(!isFamily(h.id))return;const me=DB.me.id,lv=+h.xt.lv||0,orig=JSON.parse(JSON.stringify(h.xt.d||[]));let D=JSON.parse(JSON.stringify(orig)),SEL=-1,TAB='o';
  const cnt=(L,k,mine)=>L.filter(d=>d.k===k&&(!mine||d.p===me)).length;
  const avail=k=>{const f=xtIsFig(k);return (bag()[k]||0)+cnt(orig,k,f)-cnt(D,k,f)};
  const ov=document.createElement('div');ov.id='xtdec';ov.innerHTML=`<div class="xttop"><b>佈置聖誕樹</b><span id="xtcnt"></span></div>
    <div class="xtwrap"><div class="xtbox" id="xtbx"><img class="xtt" src="assets/xmas/xt_tree.webp" alt="" draggable="false"><div class="xtdl" id="xtdl"></div></div></div>
    <div class="xtpal"><div class="xttabs">${[['o','掛飾'],['g','燈串彩帶'],['s','樹頂'],['f','公仔']].map(([k,n])=>`<button data-xtab="${k}">${n}</button>`).join('')}</div>
    <div class="xtitems" id="xtit"></div>
    <div class="xtbar" id="xtbar"><button id="xtfl">翻轉</button><button id="xtfw">往前</button><button id="xtbk">往後</button><button id="xtrm">拿下來</button></div>
    <div class="xtbar"><button id="xtcc">取消</button><button class="ok" id="xtok">完成</button></div>
    <div class="xtnote">點下面的東西掛到樹上，再用手指拖。選中的東西：拉右下角圓點改大小、拉上面圓點轉角度，也可以兩指捏。樹頂一次一個，最多 ${XT_MAX} 個。</div></div>`;
  document.body.appendChild(ov);document.body.classList.add('xtdecon');
  const dl=ov.querySelector('#xtdl'),bx=ov.querySelector('#xtbx');
  const draw=()=>{dl.innerHTML=xtDecoHTML(D,SEL);ov.querySelector('#xtcnt').textContent=`${D.filter(d=>d.t!=='s').length} / ${XT_MAX}`;ov.querySelector('#xtbar').classList.toggle('off',SEL<0)};
  const pal=()=>{ov.querySelectorAll('[data-xtab]').forEach(b=>b.classList.toggle('on',b.dataset.xtab===TAB));const it=ov.querySelector('#xtit');it.scrollLeft=0;
    if(TAB==='f'&&lv<3){it.innerHTML='<div class="xtempty">公園解鎖第 3 區，就能把公仔掛上樹</div>';return}
    const ids=Object.keys(ITEMS).filter(k=>TAB==='f'?xtIsFig(k):ITEMS[k].kind==='xdeco'&&ITEMS[k].xt===TAB).filter(k=>avail(k)>0);
    it.innerHTML=ids.length?ids.map(k=>`<button data-xadd="${k}" class="${TAB==='g'?'wide':''}"><img src="${itemSrc(k)}" alt=""><b>${avail(k)}</b></button>`).join(''):`<div class="xtempty">${TAB==='f'?'背包裡沒有公仔':'背包裡沒有，去商店「聖誕樹」分頁買'}${TAB!=='f'?' <button id="xtshop">去商店</button>':''}</div>`;
    const s=ov.querySelector('#xtshop');if(s)s.onclick=()=>{close(false);shopSheet('xdeco')}};
  ov.querySelectorAll('[data-xtab]').forEach(b=>b.onclick=()=>{TAB=b.dataset.xtab;pal()});
  ov.querySelector('#xtit').addEventListener('click',e=>{const b=e.target.closest('[data-xadd]');if(!b)return;const k=b.dataset.xadd;if(avail(k)<=0)return;const f=xtIsFig(k),t=f?'f':ITEMS[k].xt;
    if(t==='s'){const j=D.findIndex(d=>d.t==='s');if(j>=0)D.splice(j,1)}else if(D.filter(d=>d.t!=='s').length>=XT_MAX)return toast(`最多掛 ${XT_MAX} 個`);
    D.push({t,k,x:t==='s'?50:40+Math.random()*20,y:t==='s'?4:t==='g'?35+Math.random()*25:35+Math.random()*30,s:1,r:0,f:0,p:f?me:''});SEL=D.length-1;draw();pal()});
  const P=new Map();let G=null;const ctr=i=>{const r=bx.getBoundingClientRect(),d=D[i];return {x:r.left+d.x/100*r.width,y:r.top+d.y/100*r.height,r}};const lim=v=>Math.max(.4,Math.min(3,v));
  const paint=()=>{const d=D[SEL],el=dl.querySelector(`[data-i="${SEL}"]`);if(d&&el)Object.assign(el.style,{left:d.x+'%',top:d.y+'%',width:XT_BASE[d.t]*d.s+'%',transform:xtTf(d)})};
  bx.addEventListener('pointerdown',e=>{const hd=e.target.closest('.xth'),el=e.target.closest('.xtd');if(!el&&!hd&&P.size===0){if(SEL>=0){SEL=-1;draw()}return}
    if(el&&!hd&&+el.dataset.i!==SEL){SEL=+el.dataset.i;draw()}if(SEL<0)return;bx.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});e.preventDefault();const d=D[SEL],c=ctr(SEL);
    if(P.size===2){const [a,b]=[...P.values()];G={m:'pinch',s:d.s,r:d.r||0,dd:Math.hypot(b.x-a.x,b.y-a.y)||1,an:Math.atan2(b.y-a.y,b.x-a.x)}}
    else if(hd)G={m:hd.dataset.h,s:d.s,r:d.r||0,d0:Math.hypot(e.clientX-c.x,e.clientY-c.y)||1,a0:Math.atan2(e.clientY-c.y,e.clientX-c.x)};else G={m:'mv',x:d.x,y:d.y,px:e.clientX,py:e.clientY}});
  bx.addEventListener('pointermove',e=>{if(!P.has(e.pointerId)||!G||SEL<0)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const d=D[SEL],c=ctr(SEL);
    if(G.m==='pinch'&&P.size>=2){const [a,b]=[...P.values()];d.s=lim(G.s*Math.hypot(b.x-a.x,b.y-a.y)/G.dd);d.r=Math.round(G.r+(Math.atan2(b.y-a.y,b.x-a.x)-G.an)*180/Math.PI)}
    else if(G.m==='sz')d.s=lim(G.s*Math.hypot(e.clientX-c.x,e.clientY-c.y)/G.d0);else if(G.m==='rt')d.r=Math.round(G.r+(Math.atan2(e.clientY-c.y,e.clientX-c.x)-G.a0)*180/Math.PI);
    else if(G.m==='mv'){d.x=Math.max(-15,Math.min(115,G.x+(e.clientX-G.px)/c.r.width*100));d.y=Math.max(-25,Math.min(100,G.y+(e.clientY-G.py)/c.r.height*100))}paint()});
  const up=e=>{P.delete(e.pointerId);if(P.size===0)G=null;else if(G&&G.m==='pinch'){const [a]=[...P.values()],d=D[SEL];G={m:'mv',x:d.x,y:d.y,px:a.x,py:a.y}}};
  bx.addEventListener('pointerup',up);bx.addEventListener('pointercancel',up);
  ov.querySelector('#xtfl').onclick=()=>{if(SEL<0)return;D[SEL].f=D[SEL].f?0:1;paint()};
  ov.querySelector('#xtfw').onclick=()=>{if(SEL<0||SEL===D.length-1)return;const [d]=D.splice(SEL,1);D.push(d);SEL=D.length-1;draw()};
  ov.querySelector('#xtbk').onclick=()=>{if(SEL<=0)return;const [d]=D.splice(SEL,1);D.unshift(d);SEL=0;draw()};
  ov.querySelector('#xtrm').onclick=()=>{if(SEL<0)return;const d=D[SEL];if(d.t==='f'&&d.p&&d.p!==me){const who=(DB.players||[]).find(p=>p.id===d.p);return toast(`這是${who?who.nick:'家人'}掛的公仔，要請他自己拿下來`)}D.splice(SEL,1);SEL=-1;draw();pal()};
  const close=async save=>{ov.remove();document.body.classList.remove('xtdecon');if(!save)return;
    const keys=new Set(orig.concat(D).map(d=>d.k)),diff={};keys.forEach(k=>{const f=xtIsFig(k),n=cnt(D,k,f)-cnt(orig,k,f);if(n)diff[k]=n});if(!Object.keys(diff).length&&JSON.stringify(orig)===JSON.stringify(D))return;
    for(const k in diff)bagAdd(k,-diff[k]);const old=h.xt;xtSet(h,Object.assign({},h.xt,{d:D}));xtRerender();
    try{const r=await call('xtree',Object.assign(cred(),{op:'deco',d:D}));if(r&&r.xt)xtSet(h,r.xt);toast('聖誕樹佈置好了')}catch(e){for(const k in diff)bagAdd(k,diff[k]);xtSet(h,old);xtRerender();toast(e.message)}};
  ov.querySelector('#xtcc').onclick=()=>close(false);ov.querySelector('#xtok').onclick=()=>close(true);
  draw();pal()}
// ---------- 拍照（寫真／最後一張全家福） ----------
const xtLd=src=>new Promise(r=>{const i=new Image();if(/^https?:/.test(src)&&!src.startsWith(location.origin))i.crossOrigin='anonymous';i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src});
async function xtPhoto(o){const c=document.createElement('canvas');c.width=600;c.height=760;const x=c.getContext('2d'),W=600,H=760,F=26,CAP=92,iw=W-F*2,ih=H-F-CAP;
  x.fillStyle='#fff8ec';x.fillRect(0,0,W,H);x.save();x.beginPath();x.rect(F,F,iw,ih);x.clip();
  const room=await xtLd(o.bg?o.bg.url:roomImg(o.room||'basic1'));if(room&&o.bg){const sh=room.height,sw=Math.min(room.width,sh*iw/ih),sx=Math.max(0,Math.min(room.width-sw,room.width*o.bg.fx-sw/2));x.drawImage(room,sx,0,sw,sh,F,F,iw,ih)}else if(room){const s=iw/room.width*1.35,rw=room.width*s,rh=room.height*s;x.drawImage(room,F+(iw-rw)/2,F+ih-rh*0.93,rw,rh)}else{x.fillStyle='#f3dcc0';x.fillRect(F,F,iw,ih)}
  x.fillStyle='rgba(255,200,120,.12)';x.fillRect(F,F,iw,ih);
  const DI=[];let mt=0;for(const d of o.d||[]){const im=await xtLd(xtSrc(d));if(!im)continue;DI.push([d,im]);const w=XT_BASE[d.t]*d.s/100/XT_AR,h=w*im.height/im.width;mt=Math.min(mt,d.y/100-Math.max(w,h)/2)}
  const th=Math.min(ih*0.86,ih*0.93/(1-mt)),tr=await xtLd('assets/xmas/xt_tree.webp'),tw=th/XT_AR,tx=F+(iw-tw)/2,ty=F+ih-th-ih*0.04;if(tr)x.drawImage(tr,tx,ty,tw,th);
  for(const [d,im] of DI){const w=tw*XT_BASE[d.t]*d.s/100,h=w*im.height/im.width;x.save();x.translate(tx+tw*d.x/100,ty+th*d.y/100);x.rotate((d.r||0)*Math.PI/180);x.scale(d.f?-1:1,1);x.drawImage(im,-w/2,-h/2,w,h);x.restore()}
  const P=(o.pets||[]).slice(0,8),nf=Math.min(4,P.length),nb=P.length-nf,fs=nf>=4?.24:nf===3?.28:.34,FR={1:[.5],2:[.2,.8],3:[.17,.5,.83],4:[.13,.38,.62,.87]},BK={1:[.14],2:[.13,.87],3:[.1,.27,.9],4:[.1,.27,.73,.9]};
  const put=async(p,px,py,pw)=>{let im=await xtLd(petBody(p));if(!im)im=await xtLd(defBody(p.species));if(!im)return;const w=iw*pw*Math.sqrt(1.1/Math.min(1.8,Math.max(.6,im.height/im.width))),h=w*im.height/im.width;x.drawImage(im,F+iw*px-w/2,F+ih*py-h,w,h)};
  for(let i=0;i<nb;i++)await put(P[nf+i],BK[nb][i],.8,fs*.72);for(let i=0;i<nf;i++)await put(P[i],FR[nf][i],.995,fs);
  x.restore();x.strokeStyle='#e8d3b0';x.lineWidth=3;x.strokeRect(F,F,iw,ih);x.fillStyle='#4a2f1a';x.textAlign='center';x.font='900 30px system-ui,sans-serif';x.fillText(o.title,W/2,H-CAP+42);
  const sub=o.sub||'';x.font=`700 ${sub.length>18?14:18}px system-ui,sans-serif`;x.fillStyle='#a0602a';x.fillText(sub.length>30?sub.slice(0,29)+'…':sub,W/2,H-CAP+72);
  try{return c.toDataURL('image/jpeg',.9)}catch(e){return null}}
function xtSave(url,name){fetch(url).then(r=>r.blob()).then(async b=>{const f=new File([b],name,{type:'image/jpeg'});
  if(navigator.canShare&&navigator.canShare({files:[f]})){try{await navigator.share({files:[f],title:name});return}catch(e){if(e&&e.name==='AbortError')return}}
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000);toast('照片存好了（也可以長按照片存到相簿）')}).catch(()=>toast('存不下來，長按照片也可以存'))}
function xtRoom(h){const f=xtFl(h);return f===1?h.room:f===3?h.room3:h.room2}
// 可以入鏡：這個家的毛孩＋現在在家裡玩的別人家毛孩
function xtCand(h){const L=petsOf(h.id).slice(),ids=new Set(L.map(p=>p.id));(h.guests||[]).forEach(g=>{const p=g.petId&&pet(g.petId);if(p&&!ids.has(p.id)){ids.add(p.id);L.push(p)}});return L}
function xtShoot(h,final){const C=xtCand(h);let sel=new Set(petsOf(h.id).slice(0,8).map(p=>p.id)),fr='xf_1';
  const body=()=>`<h3>${final?'最後一張全家福・收樹':'拍聖誕寫真'}</h3><p class="lead" style="font-size:12px">選要入鏡的毛孩（最多 8 隻）${final?'，再選一個相框。拍完樹會收起來，照片變成可以擺在家裡的紀念擺飾':''}</p>
    <div class="xtpets">${C.map(p=>`<button data-xp="${p.id}" class="${sel.has(p.id)?'on':''}"><img src="${petHead(p)}" alt="" onerror="this.src='${defHead(p.species)}'"><span>${esc(p.name)}</span></button>`).join('')||'<div class="xtempty">家裡沒有毛孩</div>'}</div>
    ${final?`<div class="xtfrs">${Object.keys(XT_FR).map(k=>`<button data-xfr="${k}" class="${k===fr?'on':''}" aria-label="${XT_FRN[k]}"><img src="assets/xmas/${k}.webp" alt=""></button>`).join('')}</div>`:''}
    <div class="row2"><button data-close>取消</button><button class="primary" id="xtgo">${final?'拍照・收樹':'拍照'}</button></div>`;
  const bind=()=>{document.querySelectorAll('[data-xp]').forEach(b=>b.onclick=()=>{const id=b.dataset.xp;if(sel.has(id))sel.delete(id);else{if(sel.size>=8)return toast('最多 8 隻');sel.add(id)}b.classList.toggle('on',sel.has(id))});
    document.querySelectorAll('[data-xfr]').forEach(b=>b.onclick=()=>{fr=b.dataset.xfr;document.querySelectorAll('[data-xfr]').forEach(q=>q.classList.toggle('on',q===b))});
    $('#xtgo').onclick=async()=>{const P=C.filter(p=>sel.has(p.id));$('#xtgo').disabled=true;$('#xtgo').textContent='拍照中…';
      const url=await xtPhoto({room:xtRoom(h),bg:window.MH&&MH.on&&MH.on(h)&&MH.xtBg?MH.xtBg():null,d:h.xt.d,pets:P,title:final?`${XT_YR} 聖誕快樂`:`${XT_YR} 聖誕寫真`,sub:`${h.name}・${P.map(p=>p.name).join('、')}`});
      if(!url){toast('拍照失敗了，再試一次');$('#xtgo').disabled=false;$('#xtgo').textContent='拍照';return}
      if(!final)return xtPicView(url,`${h.name}聖誕寫真.jpg`);
      openModal(`<h3>確定要收樹嗎？</h3><div class="xtpic"><img src="${url}" alt=""></div><p class="lead" style="font-size:12px">收了就不能再佈置。掛飾會換成一個隨機盲盒公仔、公仔退回掛的人的信箱，全家每個人都會收到這張紀念照擺飾。</p><div class="row2"><button id="xtno">再想想</button><button class="primary" id="xtyes">收樹</button></div>`);
      $('#xtno').onclick=()=>xtShoot(h,true);
      $('#xtyes').onclick=async()=>{$('#xtyes').disabled=true;try{const r=await call('xtree',Object.assign(cred(),{op:'pack',pets:P.map(p=>p.id),fr:+fr.slice(3)}));if(r&&r.xt){delete XTP[h.id];h.xt=r.xt;h.xtm=r.xtm||h.xtm}xtMemoDefs();closeModal();xtRerender();toast('聖誕樹收好了！紀念照和禮物寄到信箱了');setTimeout(()=>sync&&sync(),1500)}catch(e){$('#xtyes').disabled=false;toast(e.message)}}};};
  openModal(body());bind()}
function xtPicView(url,name,more){openModal(`<div class="xtpic"><img src="${url}" alt="聖誕照片"></div><p class="lead" style="font-size:12px;text-align:center">也可以長按照片存到相簿</p><div class="row2"><button id="xtsave" class="primary">儲存照片</button>${more?'<button id="xtmore">移動／收回</button>':''}<button data-close>關閉</button></div>`);
  $('#xtsave').onclick=()=>xtSave(url,name);if(more)$('#xtmore').onclick=()=>{closeModal();more()}}
// ---------- 紀念照擺飾 xtm<yy>_<家> ----------
const XTMC={};
function xtMemoDefs(){(DB.houses||[]).forEach(h=>{const M=h.xtm&&typeof h.xtm==='object'?h.xtm:{};for(const yy in M){const m=M[yy],id='xtm'+yy+'_'+h.id;if(ITEMS[id])continue;
  ITEMS[id]={name:`${m.yr||2000+ +yy} 聖誕全家福`,emo:'',kind:'toy',price:0,limited:1,honor:1,cat:'deco',sz:.9,img:`assets/xmas/xf_${m.fr||1}.webp`,xtm:[h.id,yy]};setTimeout(()=>xtMemoMake(id),400+Math.random()*1500)}})}
async function xtMemoMake(id){if(XTMC[id]&&XTMC[id].busy)return;const it=ITEMS[id];if(!it||!it.xtm)return;const h=house(it.xtm[0]),m=h&&h.xtm&&h.xtm[it.xtm[1]];if(!m)return;XTMC[id]={busy:1};
  const P=(m.pets||[]).map(i=>pet(i)).filter(Boolean),url=await xtPhoto({room:m.room,d:m.d,pets:P,title:`${m.yr} 聖誕快樂`,sub:`${m.name||h.name}・${P.map(p=>p.name).join('、')}`});if(!url){delete XTMC[id];return}
  const fk='xf_'+(m.fr||1),f=XT_FR[fk],fi=await xtLd(`assets/xmas/${fk}.webp`),ph=await xtLd(url);if(!fi||!ph){XTMC[id]={url};return}
  const W=240,H=Math.round(W*f[4]),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),hx=(f[0]-.015)*W,hy=(f[1]-.012)*H,hw=(f[2]-f[0]+.03)*W,hh=(f[3]-f[1]+.024)*H,k=Math.max(hw/ph.width,hh/ph.height),sw=hw/k,sh=hh/k;
  x.drawImage(ph,(ph.width-sw)/2,(ph.height-sh)*.4,sw,sh,hx,hy,hw,hh);x.drawImage(fi,0,0,W,H);let th;try{th=c.toDataURL('image/png')}catch(e){}
  XTMC[id]={url,th};if(th){it.img=th;document.querySelectorAll(`img[src="assets/xmas/${fk}.webp"]`).forEach(()=>{});xtRerender()}}
async function xtMemoView(id,more){const it=ITEMS[id];if(!it)return;if(!XTMC[id]||!XTMC[id].url){toast('照片沖洗中…');await xtMemoMake(id)}const c=XTMC[id];if(!c||!c.url)return toast('照片還沒好，等一下再看');xtPicView(c.url,`${it.name}.jpg`,more)}
// ---------- 12/26～12/31 提醒收樹 ----------
function xtRemind(){const h=myHouse();if(!h||!xtOn(h)||xtNow()<XT_FIN)return;const k='mhd_xtr_'+todayTW();try{if(localStorage.getItem(k))return;localStorage.setItem(k,1)}catch(e){}
  setTimeout(()=>toast('聖誕節過完囉！12/31 前記得到聖誕樹拍最後一張全家福收樹，沒收的話 12/31 晚上會自動幫你拍'),1800)}
const xtShopOn=()=>{const h=myHouse&&myHouse();return !!(h&&xtOn(h)&&+h.xt.lv>=2)};

