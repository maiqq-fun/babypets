// 毛很多｜新公園的小畫面：幸運草地（clover）、蘑菇林（mush）（第 10 批 12/20 島主：玩法照 PARK_REDESIGN.md 8.4）
// 新公園點幸運草／蘑菇才載入這個檔（js/park2.js digOpen）。素材 assets/park2/dig/（tools/park2/prep_dig.py 從 PARK_ASSETS/clover、mushroom 切）。資料、規則在 js/park2-play.js（PKP）。
// 畫面座標＝背景圖 1080×1920。
// 幸運草地：12 叢草，手指撥開翻一叢（翻過的 30 分鐘後長回來，存 DB.game.pkc）：三葉草 70%（點了不見）、垃圾 18%（進公園下面的撿垃圾框）、瓢蟲橡實 8%、四葉草 3%（全島一天 8 片）、鑰匙 1%（手上有就不會翻到）
// 蘑菇林：自己的 10 格菇田（PKP.field），點菇採進籃子（左下），點籃子看裡面、丟掉、爛掉倒掉；落葉蓋在菇上，撥開才看得到
(function(){
const A='assets/park2/dig/',REGROW=30*60e3,rnd=n=>Math.floor(Math.random()*n);
const SC={clover:{n:'幸運草地',bg:'cl_bg',cv:'cl_c',cn:12,cw:300,area:[170,330,910,1680],gap:330,seed:7,hint:'手指撥開草叢，找找四葉幸運草'},
  mush:{n:'蘑菇林',bg:'mu_bg',cv:'mu_l',cn:12,cw:230,area:[170,760,910,1620],gap:280,seed:11,hint:'撥開落葉，採蘑菇放進籃子'}};
const CSS=`#pk2d{position:fixed;inset:0;z-index:9500;background:#000;overflow:hidden;-webkit-user-select:none;user-select:none;touch-action:none}
#pk2d .dst{position:absolute;z-index:0;background-size:100% 100%}#pk2d .dst img{position:absolute;transform:translate(-50%,-50%);-webkit-user-drag:none}
#pk2d .dcv{transition:transform .38s cubic-bezier(.2,.7,.3,1),opacity .4s;filter:drop-shadow(0 6px 5px rgba(0,0,0,.22));will-change:transform}#pk2d .dcv.old{opacity:.55}
#pk2d .dit{z-index:1;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25));transition:opacity .35s,transform .35s}#pk2d .dit.dpop{animation:pk2dp .5s}@keyframes pk2dp{35%{transform:translate(-50%,-62%) scale(1.18)}70%{transform:translate(-50%,-48%) scale(.95)}}
#pk2d .dit.gone{opacity:0;transform:translate(-50%,-120%) scale(1.3)}#pk2d .dit.run{transition:left 1.2s ease-in,top 1.2s ease-in,opacity 1.2s;opacity:0}
#pk2d .dit.glow{filter:drop-shadow(0 0 14px #ffe27a) drop-shadow(0 0 6px #fff3b0)}#pk2d .dhole{z-index:1;opacity:.9}
#pk2d .dbar{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top) + 10px);display:flex;gap:8px;align-items:center;z-index:5000}
#pk2d .dbar b{flex:1;text-align:center;color:#fff;font-size:17px;text-shadow:0 1px 4px rgba(0,0,0,.6)}
#pk2d button.pb{border:0;border-radius:14px;background:#fff9ef;color:#5a3d22;font-weight:700;font-size:14px;padding:8px 12px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
#pk2d .dtip{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom) + 18px);transform:translateX(-50%);z-index:5000;background:rgba(255,249,239,.95);color:#5a3d22;font-size:14px;font-weight:700;border-radius:14px;padding:8px 14px;white-space:nowrap;transition:opacity .3s}
#pk2d .dbk{position:absolute;left:12px;bottom:calc(env(safe-area-inset-bottom) + 62px);width:96px;z-index:5000;border:0;background:none;padding:0}#pk2d .dbk img{width:100%;display:block;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))}#pk2d .dbk b{position:absolute;right:-4px;top:-4px;background:#ff8fab;color:#fff;border-radius:12px;font-size:13px;padding:1px 7px}#pk2d .dbk.bump{animation:pk2dp .45s}
#pk2d .dpan{position:absolute;left:12px;right:12px;bottom:calc(env(safe-area-inset-bottom) + 170px);z-index:5001;background:#fff9ef;border-radius:16px;padding:12px;box-shadow:0 4px 14px rgba(0,0,0,.3);color:#5a3d22;font-size:14px}
#pk2d .dpan .dg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin:8px 0}#pk2d .dpan .dg button{border:0;background:#f3e6d3;border-radius:10px;padding:4px;font-size:12px;color:#5a3d22}#pk2d .dpan .dg img{width:100%;aspect-ratio:1;object-fit:contain;display:block}
#pk2d .dpan .row{display:flex;gap:8px;justify-content:center}`;
const rng=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
let V,ST,K;
// 固定的位置（每次進來擺法一樣）：幸運草 12 叢、蘑菇 10 格
function spots(c,n){const r=rng(c.seed),[x0,y0,x1,y1]=c.area,C=[];
  for(let y=y0,row=0;y<=y1;y+=c.gap*.82,row++)for(let x=x0+(row%2?c.gap/2:0);x<=x1;x+=c.gap)C.push({x:x+(r()-.5)*c.gap*.25,y:y+(r()-.5)*c.gap*.2,k:Math.floor(r()*c.cn),w:c.cw*(.9+r()*.2),rot:(r()-.5)*30,f:r()<.5});
  return C.sort(()=>r()-.5).slice(0,n)}
function fit(){if(!V)return;const vw=innerWidth,vh=innerHeight,k=Math.max(vw/1080,vh/1920);Object.assign(ST.style,{width:1080*k+'px',height:1920*k+'px',left:(vw-1080*k)/2+'px',top:(vh-1920*k)/2+'px'})}
const pct=(v,n)=>v/n*100+'%',snd=k=>{if(typeof sfx==='function')sfx(k)};
function say(t){if(typeof toast==='function')toast(t)}
function tip(t){const e=V&&V.querySelector('.dtip');if(e){e.textContent=t;e.style.opacity=1}}
function img(src,cls,x,y,w,z){const e=document.createElement('img');e.className=cls;e.draggable=false;e.src=src;e.alt='';Object.assign(e.style,{left:pct(x,1080),top:pct(y,1920),width:pct(w,1080)});if(z!=null)e.style.zIndex=z;ST.appendChild(e);return e}
// 草叢／落葉：手指撥開（點一下也會被推開）
function cover(o,src,onOpen,old){const e=img(src,'dcv'+(old?' old':''),o.x,o.y,o.w,2+Math.round(o.y));o.dx=0;o.dy=0;o.r=o.rot;o.open=!!old;
  const put=()=>{const k=(ST.offsetWidth||1080)/1080;e.style.transform='translate(calc(-50% + '+(o.dx*k).toFixed(1)+'px),calc(-50% + '+(o.dy*k).toFixed(1)+'px)) rotate('+o.r+'deg)'+(o.f?' scaleX(-1)':'')};   // v9.74：用 transform 移動，手機比較順
  if(old){o.dx=(o.x<540?-1:1)*o.w*.55;o.dy=o.w*.15;put()}else put();
  let s=null;e.onpointerdown=ev=>{s={x:ev.clientX,y:ev.clientY}};
  e.onpointerup=ev=>{if(!s)return;let dx=ev.clientX-s.x,dy=ev.clientY-s.y;s=null;const d=Math.hypot(dx,dy);if(d<12){const a=Math.random()*Math.PI*2;dx=Math.cos(a);dy=Math.sin(a)}else{dx/=d;dy/=d}
    const m=o.w*(.75+Math.random()*.3);o.dx+=dx*m;o.dy+=dy*m;o.r+=(Math.random()-.5)*50;put();snd(K==='clover'?'pat':'tap');if(!o.open){o.open=true;onOpen&&onOpen()}};return e}
// ---------- 幸運草地 ----------
const TRASH=[['bottle','寶特瓶','rec'],['can','鋁罐','rec'],['paper','紙團','gen'],['peel','香蕉皮','gen']];
function roll(S){const r=Math.random()*100;
  if(r<3)return S.four>0?'four':'three';if(r<4)return bag().pk_key>0?'three':'key';if(r<12)return Math.random()<.5?'bug':'acorn';if(r<30)return 'trash';return 'three'}
async function clover(){const c=SC.clover,S=await PKP.state(),g=DB.game,now=Date.now();if(!V||K!=='clover')return;if(!g.pkc||typeof g.pkc!=='object')g.pkc={};
  const P=spots(c,12);let left=0;const tl=()=>tip(left?c.hint+'（還有 '+left+' 叢沒翻）':'都翻過了，30 分鐘後草會長回來');   // v9.82：每翻一叢就更新數字
  P.forEach((o,i)=>{const at=+g.pkc[i]||0,old=now-at<REGROW;if(!old)left++;
    cover(o,A+c.cv+o.k+'.webp',()=>{g.pkc[i]=Date.now();save();left--;tl();reveal(o,roll(S))},old)});
  tl();
  if(!S.four)setTimeout(()=>V&&K==='clover'&&say('今天的四葉草已經被大家找光了，明天再來'),600)}
function reveal(o,t){const x=o.x,y=o.y+o.w*.08,I=(...a)=>{const e=img(...a);e.style.zIndex=3000;return e};let e;   // v9.74：翻出來的東西放在所有草叢上面，不會被別叢草擋住點不到
 
  if(t==='three'){e=I(A+'cl_i3.webp','dit',x,y,110);e.onpointerup=ev=>{ev.stopPropagation();snd('pop');e.classList.add('gone');setTimeout(()=>e.remove(),350)};return}
  if(t==='bug'||t==='acorn'){e=I(A+(t==='bug'?'cl_i4':'cl_i5')+'.webp','dit',x,y,t==='bug'?90:80);e.onpointerup=ev=>{ev.stopPropagation();snd('pop');say(t==='bug'?'瓢蟲慢慢爬走了～':'小橡實滾走了');e.classList.add('run');e.style.left=pct(x+(Math.random()<.5?-1:1)*400,1080);e.style.top=pct(y+(Math.random()-.5)*200,1920);setTimeout(()=>e.remove(),1200)};return}
  if(t==='trash'){const T=TRASH[rnd(4)];e=I('assets/park2/'+T[0]+'.webp','dit',x,y,100);e.onpointerup=ev=>{ev.stopPropagation();snd('pop');e.classList.add('gone');setTimeout(()=>e.remove(),350);if(window.PK2)PK2.bagPush({k:T[0],n:T[1],t:T[2]});say('撿起'+T[1]+'，回公園丟到'+(T[2]==='rec'?'回收桶':'垃圾桶'))};return}
  if(t==='key'){e=I(A+'cl_i7.webp','dit dpop',x,y,100);e.onpointerup=ev=>{ev.stopPropagation();if(bag().pk_key>0)return;snd('coin');bagAdd('pk_key',1);e.classList.add('gone');setTimeout(()=>e.remove(),350);say('撿到寶箱鑰匙！公園的角落有時候會出現寶箱')};return}
  if(t==='four'){e=I(A+'cl_i'+rnd(3)+'.webp','dit dpop glow',x,y,120);let busy=0;e.onpointerup=ev=>{ev.stopPropagation();if(busy)return;busy=1;snd('levelup');e.classList.add('gone');say('找到四葉幸運草！');   // v9.74：先拿起來，後端在背後確認，不用等
    PKP.four().then(r=>{if(r.ok){say('四葉幸運草收進背包了');e.remove()}else{say(r.no||'被別人搶先了');e.src=A+'cl_i3.webp';e.classList.remove('glow','gone')}})}}}
// ---------- 蘑菇林 ----------
function mush(){const c=SC.mush,f=PKP.field(),P=spots(c,10);
  P.forEach((o,i)=>{const col=f.s[i];
    if(!col){img(A+'mu_j7.webp','dhole',o.x,o.y+40,110,1);return}
    const e=img(PKP.muImg(col),'dit'+(col==='gold'?' glow':''),o.x,o.y,col==='gold'?150:140);
    e.onpointerup=ev=>{ev.stopPropagation();const r=PKP.pick(i);if(!r)return;if(r.no){say(r.no);return}snd(col==='gold'?'levelup':'pop');e.classList.add('gone');setTimeout(()=>{e.remove();img(A+'mu_j7.webp','dhole',o.x,o.y+40,110,1)},350);say(r);bk(true)};
    if(Math.random()<.6)cover({x:o.x+(Math.random()-.5)*30,y:o.y-10,k:rnd(c.cn),w:c.cw*(.9+Math.random()*.2),rot:(Math.random()-.5)*40,f:Math.random()<.5},A+c.cv+rnd(c.cn)+'.webp')});
  // 裝飾：雜草、蝸牛殼、松果
  [[5,140,1780,130],[6,960,1760,120],[7,930,800,100],[5,120,760,110]].forEach(([n,x,y,w])=>img(A+'mu_i'+n+'.webp','dit',x,y,w,1));
  const t=PKP.nextGrow();tip(f.s.some(Boolean)?c.hint:t?'菇都採完了，'+Math.ceil(t/60e3)+' 分鐘後長新的':c.hint);bk()}
// 籃子（左下）：空的、有菇、爛掉
function bk(bump){const b=PKP.basket(),n=PKP.bTotal(b),rt=PKP.rotten(b);let e=V.querySelector('.dbk');if(!e){e=document.createElement('button');e.className='dbk';V.appendChild(e);e.onclick=bkPanel}
  e.innerHTML='<img src="'+A+(rt?'mu_rot':n?'mu_j9':'mu_j8')+'.webp" alt="籃子">'+(n?'<b>'+n+'</b>':'');if(bump){e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump')}}
function bkPanel(){const old=V.querySelector('.dpan');if(old)return old.remove();const b=PKP.basket(),n=PKP.bTotal(b),rt=PKP.rotten(b),q=PKP.hard(),p=document.createElement('div');p.className='dpan noic';
  const hl=PKP.bLeft(b),need=c=>q&&!q.done&&q.m[c]?'／要 '+q.m[c]:'';
  p.innerHTML=rt?'<b>籃子裡的菇爛掉了…</b><p>放太久（超過 3 天）沒交給菜叔。點「倒掉」再重新採吧。</p><div class="row"><button class="pb" data-d="all">倒掉</button><button class="pb" data-d="x">關閉</button></div>'
    :n?'<b>籃子裡有 '+n+' 朵菇</b>・還有 '+Math.max(1,Math.ceil(hl/36e5))+' 小時會爛掉（交給菜叔就不會）<div class="dg">'+Object.keys(b.m).map(c=>'<button data-d="'+c+'"><img src="'+PKP.muImg(c)+'" alt="">'+PKP.muName(c)+' ×'+b.m[c]+need(c)+'<br>丟一朵</button>').join('')+'</div>'+(q&&!q.done?'<p>今天菜叔有麻煩任務，去菜叔那邊交</p>':'')+qMushL().map(x=>'<p>'+esc(qG(x.g).n)+'拜託你採：'+qMushTxt(x)+'</p>').join('')+'<div class="row"><button class="pb" data-d="x">關閉</button></div>'
    :'<b>籃子是空的</b><p>點地上的菇採進來。籃子一有菇就開始算 3 天，3 天內要交給菜叔，不然會爛掉。</p><div class="row"><button class="pb" data-d="x">關閉</button></div>';
  p.querySelectorAll('[data-d]').forEach(x=>x.onclick=()=>{const d=x.dataset.d;if(d==='x')return p.remove();if(d==='all'){PKP.bDump();snd('tap');say('倒掉了，籃子乾淨了');p.remove();return bk()}PKP.bTake(d,1);snd('tap');p.remove();bk();bkPanel()});V.appendChild(p)}
function open(k){close();if(!SC[k])return;K=k;if(!document.getElementById('pk2dcss')){const s=document.createElement('style');s.id='pk2dcss';s.textContent=CSS;document.head.appendChild(s)}
  V=document.createElement('div');V.id='pk2d';V.className='noic';
  V.innerHTML='<div class="dst" style="background-image:url('+A+SC[k].bg+'.webp)"></div><div class="dbar"><button class="pb" data-a="x">回公園</button><b>'+SC[k].n+'</b><span style="width:70px"></span></div><div class="dtip"></div>';
  document.body.appendChild(V);ST=V.querySelector('.dst');V.querySelector('[data-a="x"]').onclick=close;
  fit();addEventListener('resize',fit);k==='clover'?clover():mush()}
function close(){if(V){V.remove();V=null;removeEventListener('resize',fit)}}
window.PK2DIG={open,close};
})();
