// 🏝️ 隱藏版新小島（只有島主手機看得到，12/17）：土地 A｜豪宅區 B｜商店 B｜一般 B｜C，房子位置可以自己拖，存在這支手機（localStorage mhd_i5）
(function(){
const AR={"ha00":0.771,"ha01":1.092,"ha02":0.844,"ha03":0.883,"ha04":0.854,"ha05":0.945,"ha06":1.045,"ha07":0.913,"ha08":0.95,"ha09":0.971,"ha10":0.977,"ha11":0.911,"ha12":0.952,"ha13":0.928,"ha14":0.857,"ha15":0.945,"ha16":0.864,"ha17":0.882,"hb00":0.946,"hb01":0.861,"hb02":0.868,"hb03":1.007,"hb04":0.804,"hb05":0.854,"hb06":0.932,"hb07":0.825,"hb08":0.814,"ma00":1.912,"ma01":0.982,"ma02":0.935,"ma03":0.965,"ma04":1.85,"ma05":0.95,"ma06":1.012,"mb00":1.012,"mb01":1.071,"mb02":0.994,"mb03":1.947,"mb04":0.994,"mb05":0.924,"mb06":1.006,"mb07":0.929,"mc00":1.006,"mc01":1.991,"mc02":1.971,"mc03":0.938,"mc04":0.985,"mc05":0.962,"mc06":0.956,"md00":0.944,"md01":1.082,"md02":1.126,"md03":0.971,"md04":0.982,"md05":0.985,"md06":1.029,"md07":0.994,"md08":0.991,"me03":0.879,"me04":0.988,"me05":0.912,"me06":0.985,"me07":0.921,"me08":0.921,"sh00":1.661,"sh01":1.45,"sh02":1.55,"sh03":1.417,"sh04":1.381,"gate":0.75};
const CSS=`#isle5v{position:fixed;inset:0;z-index:4900;background:#7cc6f0;touch-action:none;-webkit-user-select:none;user-select:none}
#isle5v .i5w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:none;scrollbar-width:none;touch-action:pan-x pan-y}
#isle5v .i5w::-webkit-scrollbar{display:none}
#isle5v .i5z{pointer-events:none}
#isle5v .i5d{position:absolute;left:0;top:0;transform-origin:0 0}
#isle5v .i5l{position:absolute;top:0;width:887px;height:1774px;pointer-events:none}
#isle5v .i5i{position:absolute;transform:translate(-50%,-100%);pointer-events:none}
#isle5v .i5i img{display:block;width:100%}
#isle5v .i5i.fl img{transform:scaleX(-1)}
body:has(#isle5v) #dirtpop{display:none!important}
#isle5v.p-night .i5i.ks img,#isle5v.p-night .i5i.kg img{filter:brightness(.8)}
#isle5v.p-night .i5i:not(.ks):not(.kg) img{filter:brightness(.78) saturate(.9)}
#isle5v.p-night .i5i.kd.kd.kd img{filter:brightness(.5) saturate(.7) hue-rotate(-10deg)}
#isle5v.p-night .i5i.kd.kd.kd img[src*=d115]{filter:brightness(.8) drop-shadow(0 -8px 14px rgba(255,214,120,.95))}
#isle5v.p-dawn .i5i img{filter:brightness(.95) saturate(.92)}
#isle5v.p-sunset .i5i img{filter:brightness(.95) sepia(.12)}
#isle5v .i5i b{position:absolute;left:50%;bottom:-4px;transform:translateX(-50%);font-size:26px;background:#fff8ec;border:3px solid #b9855a;border-radius:16px;padding:0 12px;white-space:nowrap;color:#6b4a35;line-height:1.35}
#isle5v .i5i.mine b{background:#ffd9c2;border-color:#e0784a}
#isle5v.ed .i5i.sel{outline:4px dashed #ff5a7a;outline-offset:3px}
#isle5v.ed .i5w{touch-action:none}
#isle5v .i5top{position:absolute;left:0;right:0;top:0;padding:max(8px,env(safe-area-inset-top)) 10px 6px;display:flex;gap:8px;align-items:center;pointer-events:none}
#isle5v .i5top span{background:rgba(227,75,75,.9);color:#fff;font-size:12px;font-weight:700;border-radius:12px;padding:4px 10px}
#isle5v button{pointer-events:auto;border:0;border-radius:14px;background:#fff6e4;color:#6b4a35;font-weight:700;font-size:13px;padding:7px 12px;box-shadow:0 2px 0 rgba(0,0,0,.18);font-family:inherit}
#isle5v button:disabled{opacity:.4}
#isle5v .i5zm{position:absolute;left:10px;bottom:calc(60px + env(safe-area-inset-bottom));display:flex;flex-direction:column;gap:6px}
#isle5v .i5zm button{width:36px;height:36px;padding:0;font-size:20px;border-radius:50%}
#isle5v .i5bot{position:absolute;left:0;right:0;bottom:0;padding:6px 10px max(10px,env(safe-area-inset-bottom));display:flex;justify-content:space-between;align-items:flex-end;gap:6px;pointer-events:none}
#isle5v .i5per{display:flex;background:#fff6e4;border-radius:16px;padding:3px;gap:2px;pointer-events:auto;box-shadow:0 2px 0 rgba(0,0,0,.18)}
#isle5v .i5per button{box-shadow:none;padding:5px 8px;font-size:12px;background:none}
#isle5v .i5per button.on{background:#ffc9b5}
#isle5v .i5tool{display:flex;gap:6px}
#isle5v.ed .i5e{background:#ffd36b}`;
const AR2={"d108":0.653,"d109":0.763,"d110":0.598,"d111":0.583,"d112":0.535,"d115":2.576,"d116":0.662,"d119":1.084,"p_00":1.027,"p_01":1.186,"p_02":0.974,"p_03":0.996,"p_04":0.775,"p_05":0.743,"p_06":0.729,"p_07":0.628,"p_08":0.787,"p_09":0.785,"p_10":0.428,"p_11":1.143,"p_12":1.064,"p_13":0.882,"p_14":0.839,"p_15":0.564,"r_00":1.037,"r_01":1.149,"r_02":0.957,"r_03":0.966,"r_04":1.162,"r_05":1.279,"r_06":1.189,"r_07":0.845,"r_08":0.736,"r_09":0.277,"r_10":0.872,"r_11":0.354,"r_12":0.795,"r_13":0.546,"r_14":0.206,"r_15":0.56};Object.assign(AR,AR2);
// 裝飾預設位置（我先擺的）：[圖, x, y(底), 寬, 平的]；平的＝路、石頭、水池，畫在最下面
const DB_=[['p_00',70,775,190],['p_01',330,755,150],['p_02',615,770,190],['p_03',860,790,170],['p_04',40,1010,120],['p_06',455,975,85],['p_05',790,1020,115],
  ['p_10',600,1195,150],['p_08',300,1190,90],['p_07',60,1160,95],['p_13',855,1170,90],['p_14',245,1322,70],['p_15',700,1325,95],['p_09',580,1322,80],['d110',880,1318,90]];
const DS=[['r_06',445,1265,120,1],['r_06',445,1180,110,1],['r_15',445,1050,170,1],['d115',300,1010,40],['d115',590,1010,40],['p_12',30,1080,120],['p_02',870,780,170],['p_01',20,780,140],
  ['p_08',330,1320,85],['p_09',570,1320,80],['d115',90,1300,40],['d115',820,1300,40],['p_15',830,1325,80]];
const DA=[['p_00',560,760,200],['p_01',730,740,150],['p_03',430,800,160],['d112',640,1000,220,1],['d108',520,1030,110],['p_14',770,1080,70],['p_04',820,980,120],
  ['p_07',470,1180,95],['r_14',640,1230,140,1],['d119',780,1240,80],['p_15',360,1300,100],['p_11',880,1070,110]];
const DC=[['p_02',260,760,190],['p_01',420,750,150],['p_00',110,790,180],['d111',230,1020,200,1],['d109',360,1020,100],['p_13',120,1100,95],['p_05',60,960,120],
  ['p_14',320,1180,70],['d116',150,1260,140],['p_09',400,1290,80],['p_15',60,1310,95],['d115',470,1140,40]];
const tplOf=(t,i)=>t==='A'?DA:t==='C'?DC:t==='s'?DS:DB_;
const A='assets/isle5/',LW=887,LH=1774,GY0=760,GY1=1310,ZMIN=.85,ZMAX=2.2,KEY='mhd_i5';
const HW={h:200,m:250,s:250,g:360};   // 寬度（土地座標）
const NP=Object.keys(AR).filter(k=>/^h[ab]/.test(k)),MP=Object.keys(AR).filter(k=>/^m[a-e]/.test(k));
// 每張 B 的預設位置（底部中間）
const SLOT=[[170,880],[450,860],[720,890],[300,1080],[600,1070],[150,1290],[440,1300],[730,1280]];
const SHOPS=[['sh00','島民中心',150,930,()=>openCenter()],['sh01','毛毛商店',440,900,()=>openShopScene('pet')],['sh02','毛二街',730,930,()=>{const sh=house(SHOP_ID);sh?openHome(SHOP_ID):toast('毛二街還在裝潢中')}],
  ['sh03','毛宅裝潢',190,1180,()=>decoStore()],['sh04','玩個毛',700,1180,()=>openArcade()],['gate','毛毛公園',445,1300,()=>{const pk=house(PARK_ID);pk?openHome(PARK_ID):toast('公園還在整理中')}]];
const hh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
let V,Z=1,ED=false,PER=null,T=[],IT=[],SV={};
const load=()=>{try{SV=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){SV={}}},keep=()=>{try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
function build(){
  const L=DB.houses.filter(h=>!isSpecialH(h)&&!isOutH(h)&&!h.npc),M=L.filter(isMH),N=L.filter(h=>!isMH(h));
  const nm=Math.max(1,Math.ceil(M.length/SLOT.length)),nn=Math.max(1,Math.ceil(N.length/SLOT.length));
  T=['A'];for(let i=0;i<nm;i++)T.push('m'+i);T.push('s');for(let i=0;i<nn;i++)T.push('n'+i);T.push('C');
  IT=[];
  const put=(list,pre,pool,kind)=>{const used=new Set();list.slice().sort((a,b)=>hh(a.id)-hh(b.id)).forEach((h,i)=>{
      const sv=SV[h.id];let img=sv&&sv.img;if(!img||!AR[img]){let j=hh(h.id+'i')%pool.length;for(let n=0;n<pool.length&&used.has(pool[j]);n++)j=(j+1)%pool.length;img=pool[j]}used.add(img);
      const t=pre+Math.floor(i/SLOT.length),s=SLOT[i%SLOT.length],jx=(hh(h.id+'x')%61)-30,jy=(hh(h.id+'y')%41)-20;
      IT.push({id:h.id,h,img,kind,t:sv&&T.includes(sv.t)?sv.t:t,x:sv?sv.x:s[0]+jx,y:sv?sv.y:s[1]+jy,name:h.name,mine:isFamily(h.id)})})};
  put(M,'m',MP,'m');put(N,'n',NP,'h');
  T.forEach((t,ti)=>{const L=tplOf(t),fl=/^[mn]/.test(t)&&ti%2;L.forEach(([img,x,y,w,flat],j)=>{const id='d_'+t+'_'+j,sv=SV[id];if(sv&&sv.off)return;
    IT.push({id,img,kind:'d',w,flat:!!flat,fl:!!fl,t:sv&&T.includes(sv.t)?sv.t:t,x:sv?sv.x:(fl?LW-x:x),y:sv?sv.y:y,name:''})})});
  SHOPS.forEach(([img,name,x,y,go])=>{const sv=SV['f_'+img];IT.push({id:'f_'+img,img,kind:img==='gate'?'g':'s',label:img==='gate'?'':name,t:sv&&T.includes(sv.t)?sv.t:'s',x:sv?sv.x:x,y:sv?sv.y:y,name,go})})}
function lay(){const s=sc(),wd=V.querySelector('.i5d');wd.style.transform=`scale(${s})`;wd.style.top=Math.max(0,(innerHeight-LH*s)/2)+'px';V.querySelector('.i5z').style.cssText=`width:${T.length*LW*s}px;height:${LH*s}px`}
const tx=t=>T.indexOf(t)*LW,sc=()=>innerHeight/LH*Z;
function draw(){
  const p=PER||period(),w=V.querySelector('.i5w'),wd=V.querySelector('.i5d');wd.innerHTML='';const s=sc();
  wd.style.width=T.length*LW+'px';wd.style.height=LH+'px';lay();
  T.forEach((t,i)=>{const im=document.createElement('img');im.className='i5l';im.src=A+(t==='A'||t==='C'?t:'B')+'_'+p+'.webp';im.style.left=i*LW+'px';im.draggable=false;wd.appendChild(im)});
  const lit=p==='night'||p==='sunset';V.className='i5 p-'+p+(ED?' ed':'');
  IT.forEach(o=>{const el=document.createElement("div"),W=o.w||HW[o.kind],src=A+o.img+(lit&&(o.kind==='h'||o.kind==='m')?'_l':'')+'.webp';o.el=el;o.src=src;el.className='i5i k'+o.kind+(o.mine?' mine':'')+(o.fl?' fl':'');
    el.innerHTML=`<img src="${src}" alt="" draggable="false">${o.name&&!o.label?`<b>${esc(o.name)}</b>`:''}`;el.style.cssText=`left:${tx(o.t)+o.x}px;top:${o.y}px;width:${W}px;z-index:${o.flat?Math.round(o.y/10):Math.round(o.y)}`;wd.appendChild(el);if(typeof a3Load==='function')a3Load(src)});
  bg(p)}
function bg(p){const C={day:['#91d2fe','#3bc7cf'],night:['#0f1632','#1d5287'],dawn:['#f6c9c6','#5bbcc8'],sunset:['#f7a56e','#3b8fae']}[p]||['#91d2fe','#3bc7cf'];V.querySelector('.i5w').style.background=`linear-gradient(${C[0]} 0 50%,${C[1]} 50% 100%)`}
function hit(e){const wd=V.querySelector('.i5d'),r=wd.getBoundingClientRect(),s=sc(),X=(e.clientX-r.left)/s,Y=(e.clientY-r.top)/s;
  const C=IT.filter(o=>{const W=o.w||HW[o.kind],H=W*AR[o.img],x0=tx(o.t)+o.x-W/2;return X>=x0&&X<=x0+W&&Y>=o.y-H&&Y<=o.y}).map(o=>{const W=o.w||HW[o.kind],H=W*AR[o.img],x0=tx(o.t)+o.x-W/2,m=typeof A3!=='undefined'&&A3[o.src];let v=.5;
    if(m&&m.d){const px=Math.min(m.w-1,Math.floor((X-x0)/W*m.w)),py=Math.min(m.h-1,Math.floor((Y-(o.y-H))/H*m.h));v=m.d[(py*m.w+(o.fl?m.w-1-px:px))*4+3]>60?1:0}return {o,v}});
  const zz=o=>o.flat?o.y/10:o.y,s1=C.filter(c=>c.v>0&&(ED||c.o.kind!=='d')).sort((a,b)=>zz(b.o)-zz(a.o))[0];return s1?s1.o:null}
function tap(o){if(!o)return;close();if(o.go)return o.go();openHome(o.id)}
function setZ(z,cx,cy){const w=V.querySelector('.i5w'),s0=sc();cx=cx==null?innerWidth/2:cx;cy=cy==null?innerHeight/2:cy;const wx=(w.scrollLeft+cx)/s0,wy=(w.scrollTop+cy)/s0;
  Z=Math.max(ZMIN,Math.min(ZMAX,z));const s=sc();lay();
  w.scrollLeft=wx*s-cx;w.scrollTop=wy*s-cy;V.querySelector('.i5zo').disabled=Z<=ZMIN+.001;V.querySelector('.i5zi').disabled=Z>=ZMAX-.001}
function bind(){const w=V.querySelector('.i5w');let drag=null,pts=new Map(),pin=null,down=null;
  w.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pts.size===2){const [a,b]=[...pts.values()];pin={d:Math.hypot(a.x-b.x,a.y-b.y),z:Z};drag=null;return}
    down={x:e.clientX,y:e.clientY,t:Date.now()};
    if(ED){const o=hit(e);if(o){drag={o,x:e.clientX,y:e.clientY,ox:tx(o.t)+o.x,oy:o.y};o.el.classList.add('sel');w.setPointerCapture(e.pointerId);e.preventDefault()}}});
  w.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pin&&pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);setZ(pin.z*d/pin.d,(a.x+b.x)/2,(a.y+b.y)/2);return}
    if(drag){const s=sc(),o=drag.o;let X=Math.max(LW*.35,Math.min(T.length*LW-LW*.35,drag.ox+(e.clientX-drag.x)/s)),Y=Math.max(o.kind==='d'?700:GY0,Math.min(o.kind==='d'?1330:GY1,drag.oy+(e.clientY-drag.y)/s));
      o.el.style.left=X+'px';o.el.style.top=Y+'px';o.el.style.zIndex=o.flat?Math.round(Y/10):Math.round(Y);o.X=X;o.Y=Y;
      const r=w.getBoundingClientRect();if(e.clientX<r.left+40)w.scrollLeft-=12;else if(e.clientX>r.right-40)w.scrollLeft+=12}});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2)pin=null;
    if(drag){const o=drag.o;o.el.classList.remove('sel');if(o.X!=null){const i=Math.max(0,Math.min(T.length-1,Math.floor(o.X/LW)));o.t=T[i];o.x=Math.round(o.X-i*LW);o.y=Math.round(o.Y);o.X=null;SV[o.id]=Object.assign(SV[o.id]||{},{t:o.t,x:o.x,y:o.y,img:o.img});keep()}drag=null;return}
    if(down&&!ED&&e.type==='pointerup'&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10&&Date.now()-down.t<500)tap(hit(e));down=null};
  w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  w.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();setZ(Z*(e.deltaY<0?1.06:.94),e.clientX,e.clientY)}},{passive:false});
  V.querySelector('.i5zi').onclick=()=>setZ(Z*1.15);V.querySelector('.i5zo').onclick=()=>setZ(Z/1.15);
  V.querySelector('.i5x').onclick=close;
  V.querySelector('.i5e').onclick=e=>{ED=!ED;e.currentTarget.textContent=ED?'移好了':'移動房子・裝飾';V.classList.toggle('ed',ED);V.querySelector('.i5r').style.display=ED?'':'none';if(!ED)toast('位置記在這支手機了')};
  V.querySelector('.i5r').onclick=e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='再按一次確定';setTimeout(()=>{b.dataset.ok='';b.textContent='全部恢復'},2500);return}SV={};keep();build();draw();b.dataset.ok='';b.textContent='全部恢復';toast('恢復原本的位置了')};
  V.querySelectorAll('[data-p5]').forEach(b=>b.onclick=()=>{PER=b.dataset.p5||null;V.querySelectorAll('[data-p5]').forEach(x=>x.classList.toggle('on',x===b));draw()})}
function open(){load();if(!document.getElementById('i5css')){const st=document.createElement('style');st.id='i5css';st.textContent=CSS;document.head.appendChild(st)}V&&V.remove();V=document.createElement('div');V.id='isle5v';
  V.innerHTML=`<div class="i5w"><div class="i5z"></div><div class="i5d"></div></div>
  <div class="i5top"><button class="i5x">← 回小島</button><span>新小島（只有你看得到）</span></div>
  <div class="i5zm"><button class="i5zi">＋</button><button class="i5zo">－</button></div>
  <div class="i5bot"><div class="i5per"><button data-p5="" class="on">現在</button><button data-p5="dawn">清晨</button><button data-p5="day">白天</button><button data-p5="sunset">日落</button><button data-p5="night">晚上</button></div>
  <div class="i5tool"><button class="i5r" style="display:none">全部恢復</button><button class="i5e">移動房子・裝飾</button></div></div>`;
  document.body.appendChild(V);ED=false;PER=null;Z=1;build();draw();bind();setZ(1);
  const me=IT.find(o=>o.mine),w=V.querySelector('.i5w');w.scrollLeft=me?(tx(me.t)+me.x)*sc()-innerWidth/2:(tx('s')+LW/2)*sc()-innerWidth/2}
function close(){if(V){V.remove();V=null}}
window.I5={open,close};
})();
