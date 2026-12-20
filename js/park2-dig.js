// 毛很多｜新公園的小畫面：幸運草地（clover）、蘑菇林（mush）（12/20 島主：先擺好位置、可以按；玩法下一步）
// 新公園點幸運草／蘑菇才載入這個檔（js/park2.js digOpen）。素材 assets/park2/dig/（tools/park2/prep_dig.py 從 PARK_ASSETS/clover、mushroom 切）。
// 畫面座標＝背景圖 1080×1920；草叢／落葉蓋在上面，手指點或撥會推開，底下藏著東西，點了會跳一下說是什麼。
(function(){
const A='assets/park2/dig/';
// 每個場景：背景、蓋的東西（張數、寬、範圍、間距）、藏的東西（[圖編號, 名字, 說的話]）
const SC={
  clover:{n:'幸運草地',bg:'cl_bg',cv:'cl_c',cn:12,cw:250,area:[100,230,980,1800],gap:215,seed:7,hint:'手指撥開草叢，找找四葉草',
    it:[[0,'四葉草','找到四葉草了！'],[1,'四葉草','又一片四葉草！'],[2,'閃亮四葉草','是閃閃發亮的四葉草！'],[3,'三葉草','只是三葉草…'],[3,'三葉草','三片葉子，再找找'],[3,'三葉草','這片也是三葉草'],
      [4,'瓢蟲','瓢蟲慢慢爬走了～'],[5,'橡實','一顆小橡實'],[6,'肉球金幣','肉球金幣！'],[7,'小鑰匙','誰掉的鑰匙？好像能打開什麼…']],iw:150},
  mush:{n:'蘑菇林',bg:'mu_bg',cv:'mu_l',cn:12,cw:230,area:[120,680,960,1800],gap:225,seed:11,hint:'撥開落葉，找找蘑菇',
    it:[[0,'紅蘑菇','紅色蘑菇！'],[0,'紅蘑菇','又一朵紅蘑菇'],[1,'香菇','咖啡色香菇'],[1,'香菇','香菇一朵'],[2,'白蘑菇','一小叢白蘑菇'],[3,'金蘑菇','金色的稀有蘑菇！'],
      [4,'紫蘑菇','紫色的…看起來有毒，不要碰'],[5,'雜草','只是雜草'],[5,'雜草','又是雜草'],[6,'蝸牛殼','空空的蝸牛殼'],[7,'松果','小松果']],iw:150}};
const CSS=`#pk2d{position:fixed;inset:0;z-index:9500;background:#000;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:none}
#pk2d .dst{position:absolute;z-index:0;background-size:100% 100%}#pk2d .dst img{position:absolute;transform:translate(-50%,-50%);-webkit-user-drag:none}
#pk2d .dcv{transition:left .38s cubic-bezier(.2,.7,.3,1),top .38s cubic-bezier(.2,.7,.3,1),transform .38s cubic-bezier(.2,.7,.3,1);filter:drop-shadow(0 6px 5px rgba(0,0,0,.22))}
#pk2d .dit{z-index:1;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))}#pk2d .dit.dpop{animation:pk2dp .5s}@keyframes pk2dp{35%{transform:translate(-50%,-62%) scale(1.18)}70%{transform:translate(-50%,-48%) scale(.95)}}
#pk2d .dbar{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top) + 10px);display:flex;gap:8px;align-items:center;z-index:5}
#pk2d .dbar b{flex:1;text-align:center;color:#fff;font-size:17px;text-shadow:0 1px 4px rgba(0,0,0,.6)}
#pk2d button.pb{border:0;border-radius:14px;background:#fff9ef;color:#5a3d22;font-weight:700;font-size:14px;padding:8px 12px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
#pk2d .dtip{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 18px);transform:translateX(-50%);z-index:5;background:rgba(255,249,239,.95);color:#5a3d22;font-size:14px;font-weight:700;border-radius:14px;padding:8px 14px;white-space:nowrap;transition:opacity .3s}`;
// 固定的亂數（每次進來擺法一樣）
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let V,ST,K;
function layout(c){const r=rng(c.seed),[x0,y0,x1,y1]=c.area,C=[];
  for(let y=y0,row=0;y<=y1;y+=c.gap*.82,row++)for(let x=x0+(row%2?c.gap/2:0);x<=x1;x+=c.gap)C.push({x:x+(r()-.5)*c.gap*.3,y:y+(r()-.5)*c.gap*.25,k:Math.floor(r()*c.cn),w:c.cw*(.85+r()*.3),rot:(r()-.5)*40,f:r()<.5});
  const idx=C.map((_,i)=>i).sort(()=>r()-.5);return {C,I:c.it.map((t,n)=>{const o=C[idx[n]];return {t,x:o.x,y:o.y}})}}
function fit(){if(!V)return;const vw=innerWidth,vh=innerHeight,k=Math.max(vw/1080,vh/1920);Object.assign(ST.style,{width:1080*k+'px',height:1920*k+'px',left:(vw-1080*k)/2+'px',top:(vh-1920*k)/2+'px'})}
const pct=(v,n)=>v/n*100+'%';
function draw(){const c=SC[K],{C,I}=layout(c);ST.innerHTML='';
  I.forEach(o=>{const e=document.createElement('img');e.className='dit';e.draggable=false;e.src=A+c.cv.slice(0,3)+'i'+o.t[0]+'.webp';e.alt=o.t[1];Object.assign(e.style,{left:pct(o.x,1080),top:pct(o.y,1920),width:pct(c.iw,1080)});
    e.onpointerup=ev=>{ev.stopPropagation();if(typeof sfx==='function')sfx('pop');e.classList.remove('dpop');void e.offsetWidth;e.classList.add('dpop');say(o.t[2])};ST.appendChild(e)});
  C.forEach(o=>{const e=document.createElement('img');e.className='dcv';e.draggable=false;e.src=A+c.cv+o.k+'.webp';e.alt='';o.dx=0;o.dy=0;o.r=o.rot;
    const put=()=>Object.assign(e.style,{left:pct(o.x+o.dx,1080),top:pct(o.y+o.dy,1920),width:pct(o.w,1080),zIndex:2+Math.round(o.y),transform:'translate(-50%,-50%) rotate('+o.r+'deg)'+(o.f?' scaleX(-1)':'')});put();
    let s=null;e.onpointerdown=ev=>{s={x:ev.clientX,y:ev.clientY}};
    e.onpointerup=ev=>{if(!s)return;let dx=ev.clientX-s.x,dy=ev.clientY-s.y;s=null;const d=Math.hypot(dx,dy);if(d<12){const a=Math.random()*Math.PI*2;dx=Math.cos(a);dy=Math.sin(a)}else{dx/=d;dy/=d}
      const m=260+Math.random()*80;o.dx+=dx*m;o.dy+=dy*m;o.r+=(Math.random()-.5)*50;put();if(typeof sfx==='function')sfx(K==='clover'?'pat':'tap');hideTip()};ST.appendChild(e)})}
function say(t){if(typeof toast==='function')toast(t)}
function hideTip(){const t=V&&V.querySelector('.dtip');if(t)t.style.opacity=0}
function open(k){close();if(!SC[k])return;K=k;if(!document.getElementById('pk2dcss')){const s=document.createElement('style');s.id='pk2dcss';s.textContent=CSS;document.head.appendChild(s)}
  V=document.createElement('div');V.id='pk2d';V.className='noic';
  V.innerHTML='<div class="dst" style="background-image:url('+A+SC[k].bg+'.webp)"></div><div class="dbar"><button class="pb" data-a="x">回公園</button><b>'+SC[k].n+'</b><button class="pb" data-a="r">重新蓋好</button></div><div class="dtip">'+SC[k].hint+'（玩法準備中）</div>';
  document.body.appendChild(V);ST=V.querySelector('.dst');V.querySelector('[data-a="x"]').onclick=close;V.querySelector('[data-a="r"]').onclick=()=>{draw();if(typeof sfx==='function')sfx('tap')};
  fit();addEventListener('resize',fit);draw()}
function close(){if(V){V.remove();V=null;removeEventListener('resize',fit)}}
window.PK2DIG={open,close};
})();
