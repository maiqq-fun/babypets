// 毛很多｜一般的家的毛孩互動與表情
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= v7.72：一般的家也有毛孩互動＋表情（跟豪宅一樣：打招呼、追逐、一起玩玩具、鬧脾氣、好朋友、點玩具、長按拖、討摸、小臉貼紙） =================
const hpick=a=>a[Math.floor(Math.random()*a.length)],hPfN=(a,b)=>window.MH&&MH.pfN?MH.pfN(a,b):0,hPfAdd=(a,b,n)=>{try{window.MH&&MH.pfAdd&&MH.pfAdd(a,b,n)}catch(e){}},H_OK=()=>window.MH&&MH.PF_OK||10;
function hfz(r,nm){if(!r||!r.el||r.sleep)return;const o=r.el.querySelector('.hface');if(o)o.remove();const im=document.createElement('img');im.className='hface';im.src='assets/mh/emo_'+nm+'_s.webp';im.alt='';r.el.appendChild(im);setTimeout(()=>im.remove(),1900)}
const hFree=r=>r&&r.el&&!r.sleep&&!r.bathing&&!r.hdrag&&!r.ask&&r.state==='idle'&&!r.goal&&!((r.soc||0)>Date.now());
function hLock(o,ms){o.state='idle';o.goal=null;o.gfn=null;o.anim=null;o.until=performance.now()+ms;o.soc=Date.now()+ms}
function hGo(r,x,y,fast,fn){if(r.nap)facWake(r);r.tx=clamp(x,FLOOR.x0,FLOOR.x1);r.ty=clamp(y,FLOOR.y0,FLOOR.y1);r.state='walk';r.goal='fn';r.gfn=fn||null;r.fast=!!fast;r.legs=1;r.anim=null}
const hFace=(a,b)=>{a.facing=b.x>a.x?1:-1;b.facing=-a.facing},hTop=r=>r.y-190*petScale(r.y);
function hMeet(r,o,ms,fn){const T=Math.hypot(o.x-r.x,o.y-r.y)/110*1000+2500;hLock(o,T+ms);r.soc=Date.now()+T+ms;const side=r.x<o.x?-1:1;hGo(r,o.x+side*170*petScale(o.y),o.y,false,now=>{if(!home||o.sleep||!o.el)return;hFace(r,o);r.until=now+ms;o.until=now+ms;fn(now)})}
function hFarPt(o){const d={x:o.x,y:o.y};for(let i=0;i<8;i++){xtPt(d);if(Math.abs(d.tx-o.x)>200)break}return [d.tx,d.ty]}
function hSocial(r,p,now){if(placing||Math.random()<.3)return false;const O=home.pets.filter(o=>o!==r&&hFree(o));if(!O.length)return false;
  const W=O.map(o=>hPfN(r.id,o.id)>=H_OK()?3:1);let x0=Math.random()*W.reduce((a,b)=>a+b,0),o=O[0];for(let i=0;i<O.length;i++){x0-=W[i];if(x0<=0){o=O[i];break}}
  const fr=hPfN(r.id,o.id)>=H_OK(),T=hToys(),x=Math.random();
  if(T.length&&x<.25){const t=hpick(T);hLock(o,12000);r.soc=Date.now()+12000;hGo(o,t.x+60,t.y,false,()=>{o.facing=-1});
    hGo(r,t.x-60,t.y,false,()=>{r.facing=1;startAnim(r,Math.random()<.5?'roll':'wiggle');startAnim(o,'jump');const te=hTpEl(t);try{if(te)toyPlay(te,t.item)}catch(e){}fx('🎵',t.x,t.y-80);hfz(r,'tease');petSay(r,null,hpick(['一起玩！','換我換我！','好好玩～']));hPfAdd(r.id,o.id,1)});return true}
  if(x<.6){hMeet(r,o,2600,()=>{startAnim(r,'jump');if(hPfN(r.id,o.id)<3&&Math.random()<.5){startAnim(o,'pop');hfz(o,'shy');petSay(o,null,'你是誰？')}else{startAnim(o,'jump');const f2=hPfN(r.id,o.id)>=H_OK();fx(f2?'💞':'💕',(r.x+o.x)/2,Math.min(hTop(r),hTop(o)));if(f2)hfz(r,'love');petSay(r,null,f2?hpick(['好朋友～','最喜歡你了！','一起玩！']):hpick(['嗨～','你好呀！','一起玩嘛','聞聞～']))}hPfAdd(r.id,o.id,1)});return true}
  if(x<(fr?.97:.88)){hMeet(r,o,600,()=>{const [tx,ty]=hFarPt(o),d=tx>o.x?1:-1;startAnim(o,'pop');fx('❗',o.x,hTop(o));petSay(r,null,hpick(['抓到你囉！','來追我呀～','嘿嘿！']));setTimeout(()=>{hfz(o,'tease');petSay(o,null,'抓不到～')},900);o.soc=Date.now()+15000;
      hGo(o,tx,ty,true,()=>{fx('💦',o.x+30,hTop(o));hfz(o,'sigh');petSay(o,null,'跑不動了～')});setTimeout(()=>{if(!home||r.sleep)return;hGo(r,tx-d*110,ty,true,()=>{hFace(r,o);startAnim(r,'jump');hfz(r,'smug');fx('💦',r.x+30,hTop(r));hPfAdd(r.id,o.id,1)})},350)});return true}
  hMeet(r,o,3000,()=>{startAnim(r,'stomp');fx('💢',r.x+30,hTop(r));hfz(r,'angry');petSay(r,null,hpick(['哼！','不要碰我！','走開啦']));startAnim(o,'dodge');fx('💦',o.x+30,hTop(o));setTimeout(()=>{if(!home)return;startAnim(r,'droop');const [tx,ty]=hFarPt(o);o.soc=Date.now()+8000;hGo(o,tx,ty,true,()=>{startAnim(o,'droop');hfz(o,'cry');petSay(o,null,'嗚…')})},900)});return true}
// v7.77：貓咪去抓貓抓板（走到板子上，伸懶腰姿勢抓抓再趴一下）
const isScrK=k=>/^scr_|^scratch$|^c_post$/.test(k)||/貓抓/.test((ITEMS[k]||{}).name||'');
function hScr(r,p,now,tt){if(placing||!/^(貓|cat)$/.test(p.species)||!tt&&r.guest&&!home.fac)return false;const n=Date.now();if(!tt&&(n-(r.scrT||0)<40000||Math.random()>.45))return false;
  const T=hToys().filter(t=>isScrK(t.item));if(!T.length&&!tt)return false;const t=tt||hpick(T);r.scrT=n;r.soc=n+16000;
  hGo(r,t.x,t.y+6,false,nw=>{r.facing=Math.random()<.5?1:-1;r.pz={k:'stretch',u:performance.now()+4400};startAnim(r,'scr');r.until=performance.now()+7200;fx('✨',r.x,hTop(r));petSay(r,null,hpick(['抓抓抓～','好舒服的貓抓板','嘿咻嘿咻','磨爪子囉']));try{if(SVOL.scratch)sfx('scratch')}catch(e){}
    setTimeout(()=>{if(r.pz&&r.pz.k==='stretch')r.pz={k:'lie',u:performance.now()+2600}},4400)});return true}
// 平常的小心情、偶爾來討摸
function hIdle(r,p,now){if(placing||r.guest&&!DB.me)return false;const n=Date.now();
  if(DB.me&&!r.ask&&Math.random()<.04&&n-(r.askT||0)>240000){r.askT=n;hGo(r,(home.fac?facMid():430)+(Math.random()-.5)*160,(home.fac?FLOOR.y0+60:1000)+(Math.random()-.5)*80,false,nw=>{r.ask=Date.now();r.until=nw+8500;startAnim(r,'jump');hfz(r,'love');fx('💗',r.x,hTop(r));petSay(r,null,'摸摸我～');setTimeout(()=>{if(r.ask&&Date.now()-r.ask>=8000){r.ask=0;startAnim(r,'droop');hfz(r,'sigh');petSay(r,null,'哼，都不理我…')}},8600)});return true}
  if(n>(r.mdT||0)){const first=!r.mdT;r.mdT=n+40000+Math.random()*50000;if(first)return false;
    if(isHungry(p)&&!r.guest&&Math.random()<.7){startAnim(r,'droop');hfz(r,'sigh');petSay(r,null,hpick(['肚子餓了…','好想吃飯…','咕嚕咕嚕…']));r.until=now+2200;return true}
    if(Math.random()<.4){const m=hpick([['love','🎵','啦啦啦～'],['smug','✨','今天也很可愛'],['tease',null,'嘿嘿～'],['shy',null,'…有人在看我嗎？'],['love','💗','好幸福～']]);startAnim(r,'jump');hfz(r,m[0]);if(m[1])fx(m[1],r.x+30,hTop(r));petSay(r,null,m[2]);r.until=now+2200;return true}}
  return false}
function hPatted(r,p){const n=Date.now(),c=typeof poseOf==='function'?poseOf(p):null;r.pc=n-(r.pt||0)<1200?(r.pc||0)+1:1;r.pt=n;   // v7.95：有 12 格的跟豪宅一樣隨機（舒服臉／坐下舒服臉；躺著的可能繼續躺、站起來、翹屁屁；連摸有時翻肚肚）
  if(c){if(r.pc===1){const ly=r._pk2==='lie'||r._pk2==='belly',q=Math.random();r.bf=0;r.tk=ly?(q<.35?r._pk2:q<.55?'stand':q<.8?'happy':'play'):(q<.78?'happy':'pet')}if(r.pc>=6&&!r.bf&&r.tk!=='play'){r.bf=1;if(Math.random()<.35)r.tk='belly'}if(!c.x)r.tk={happy:'stand',belly:'lie'}[r.tk]||r.tk;const L=r.tk==='lie'||r.tk==='belly';r.rk=L?r.tk:'stand';r.pz={k:r.tk,u:performance.now()+(L?4500:1800)}}else r.pz={k:'pet',u:performance.now()+1800};if(r.pc===4)hfz(r,'love');
  if(r.ask&&n-r.ask<9000){r.ask=0;if(typeof plAdd==='function')plAdd(p,2);hfz(r,'love');setTimeout(()=>fx('💞',r.x+30,hTop(r)),300);setTimeout(()=>petSay(r,null,'最喜歡你了！'),200)}}
// 點玩具：最近、有空的毛孩跑過來玩（+1 感情）
function hToyCall(t){if(!home||placing)return null;if(isScrK(t.item)){const n0=Date.now(),c=home.pets.filter(r=>r.el&&!r.sleep&&!r.bathing&&!r.hdrag&&r.state!=='bath'&&/^(貓|cat)$/.test((pet(r.id)||{}).species)).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];if(c){c.ask=0;c.toyT=n0;fx('❗',c.x,hTop(c));petSay(c,null,'貓抓板！');hScr(c,pet(c.id),performance.now(),t);return c}}   // v7.81：點貓抓板＝叫最近的貓咪來抓
  const n=Date.now(),L=home.pets.filter(r=>r.el&&!r.sleep&&!r.bathing&&!r.hdrag&&r.state!=='bath'&&n-(r.toyT||0)>15000).sort((a,b)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y));const r=L[0];if(!r)return null;
  r.toyT=n;r.ask=0;r.soc=n+12000;fx('❗',r.x,hTop(r));petSay(r,null,'玩具！');const side=r.x<t.x?-1:1;
  hGo(r,t.x+side*60,t.y,true,()=>{r.facing=-side;startAnim(r,Math.random()<.5?'roll':'wiggle');fx((ITEMS[t.item]||{}).emo||'🎵',t.x,t.y-60);hfz(r,'love');petSay(r,null,hpick(['好好玩！','再一次！','抓到了～']));const p=pet(r.id);if(p&&typeof plAdd==='function')plAdd(p,1)});return r}
// v8.08：一般的家也玩玩具（跟豪宅 tp* 一樣的玩法；座標是 848×1264 的房間單位，toy 元素用 translate 移動）
const hTpEl=t=>home&&home.fac?home.fl.querySelector(`:scope>[data-tid="${t.id}"]`):document.querySelector(`#floor .toy[data-tid="${t.id}"]`),hTpU=v=>v/(homeK()||1);
function hTpKind(t){const it=ITEMS[t&&t.item]||{};if(!t||!it.name||t.w!=null)return '';if(it.flat)return /毯|墊/.test(it.name)&&!/貓砂|尿|瑜珈/.test(it.name)?'rug':'';return playKind(t.item)}
const hTpAlive=(r,tok)=>!!home&&r.tp===tok&&!!r.el&&r.el.isConnected&&!r.sleep&&!r.bathing&&!r.hdrag&&!placing;
function hTpHold(r,ms){r.state='idle';r.goal=null;r.gfn=null;r.anim=null;r.until=performance.now()+(ms||30000)}
function hTpLater(r,tok,ms,f){setTimeout(()=>{if(hTpAlive(r,tok))f();else if(r.tp===tok)hTpEnd(r)},ms)}
function hTpEnd(r){const e=r.tpE;r.tpE=null;r.tp=null;if(e)try{e()}catch(x){}}
function hTpBegin(r,t,el,max){hTpEnd(r);const tok={},fc=el&&el.firstElementChild,bd=r.el.querySelector('.body');r.tp=tok;t._tp=tok;r.soc=Date.now()+max*1000;r.ask=0;const T=setTimeout(()=>{if(r.tp===tok)hTpEnd(r)},max*1000);
  r.tpE=()=>{clearTimeout(T);if(t._tp===tok)t._tp=null;if(r.tpI){clearInterval(r.tpI);r.tpI=0}if(el){Object.assign(el.style,{visibility:'',translate:'',transition:''});el.querySelectorAll('img').forEach(i=>{i.style.animation=''})}if(fc)Object.assign(fc.style,{rotate:'',transition:''});if(bd){carryOff(bd);bd.classList.remove('troll','tchew','tshk')}if(r.bx){r.bx=null;bxOff(r.el)}r.ride=null;r.yo=0;r.fast=false;if(r.state==='idle')r.until=Math.min(r.until,performance.now()+1500)};return tok}
const hTpPose=(r,k,ms)=>{r.pz={k,u:performance.now()+ms}},hTpQ=r=>pet(r.id),hTpX=x=>clamp(x,FLOOR.x0,FLOOR.x1),hTpY=y=>clamp(y,FLOOR.y0,FLOOR.y1);
const hTpSrc=el=>{const i=el&&el.querySelector('img');return i?i.currentSrc||i.src:''},hTpWp=(r,el,f)=>(el?el.offsetWidth:50)*(f||.6)/((r.el&&r.el.offsetWidth)||90)*100;
function hTpBall(r,t,el){const w=hTpU(el.offsetWidth),dist=150+Math.random()*110,ok=d=>{const x=t.x+d*dist;return x>FLOOR.x0+20&&x<FLOOR.x1-20};let d=Math.random()<.5?1:-1;if(!ok(d))d=-d;if(!ok(d))return false;
  const tok=hTpBegin(r,t,el,26),fc=el.firstElementChild;let off=0;
  const roll=(dd,cb)=>{off+=dd*dist;const k=homeK();el.style.transition='translate 1.1s cubic-bezier(.2,.7,.3,1)';el.style.translate=(off*k).toFixed(1)+'px 0';if(fc){fc.style.transition='rotate 1.1s cubic-bezier(.2,.7,.3,1)';fc.style.rotate=(off/(Math.PI*w)*360).toFixed(0)+'deg'}tsfx('roll',r.el);hTpLater(r,tok,1100,cb)};
  hGo(r,hTpX(t.x-d*(w*.5+45)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=d;hTpHold(r);hTpPose(r,'play',600);petSay(r,null,hpick(['球球！','嘿！','推～']));
    hTpLater(r,tok,600,()=>{startAnim(r,'pop');roll(d,()=>{hTpPose(r,'play',800);hfz(r,'tease');hTpLater(r,tok,800,()=>{hGo(r,hTpX(t.x+off+d*(w*.5+45)),t.y,true,()=>{if(!hTpAlive(r,tok))return;r.facing=-d;hTpHold(r);hTpPose(r,'play',500);
      hTpLater(r,tok,550,()=>{startAnim(r,'pop');roll(-d,()=>{startAnim(r,'jump');hfz(r,'love');petSay(r,null,hpick(['好好玩！','再一次！','滾回去囉～']));hTpEnd(r);hTpHold(r,1800)})})})})})})});return true}
function hTpWand(r,t,el){const tok=hTpBegin(r,t,el,22),side=r.x<t.x?-1:1,fc=el.firstElementChild,w=hTpU(el.offsetWidth),sx=hTpX(t.x+side*(w*.5+70));let n=2+Math.floor(Math.random()*2);
  const wig=()=>{if(fc&&fc.animate)fc.animate([{rotate:'0deg'},{rotate:'-18deg'},{rotate:'14deg'},{rotate:'0deg'}],{duration:500})};
  const round=()=>{hTpPose(r,'play',900);if(Math.random()<.5)fx('❗',r.x,hTop(r));hTpLater(r,tok,900,()=>{tsfx('pounce',r.el);hTpPose(r,'jump',700);startAnim(r,'pop');hGo(r,hTpX(t.x+side*w*.15),t.y,true,()=>{if(!hTpAlive(r,tok))return;hTpHold(r);wig();fx('✨',t.x,t.y-60);
    hTpLater(r,tok,450,()=>{hGo(r,sx,t.y,true,()=>{if(!hTpAlive(r,tok))return;hTpHold(r);r.facing=-side;if(--n>0)hTpLater(r,tok,450,round);else{startAnim(r,'jump');hfz(r,'love');petSay(r,null,hpick(['抓到了！','喵嗚～','再來！']));hTpEnd(r);hTpHold(r,1800)}})})})})};
  hGo(r,sx,t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpHold(r);wig();hTpLater(r,tok,300,round)});return true}
function hTpDoll(r,t,el){const tok=hTpBegin(r,t,el,34),side=r.x<t.x?-1:1,bd=r.el.querySelector('.body'),q=hTpQ(r),c=poseOf(q),w=hTpU(el.offsetWidth),src=hTpSrc(el),ox=t.x,oy=t.y;
  hGo(r,hTpX(t.x+side*(w*.5+30)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpHold(r);
    if(!canCarry(q)){hTpPose(r,c&&c.x?'belly':'lie',6000);hfz(r,'love');petSay(r,null,hpick(['抱抱～','最喜歡你了','軟軟的～']));hTpLater(r,tok,6000,()=>{hTpEnd(r);hTpHold(r,1000)});return}
    tsfx('pick',r.el);el.style.visibility='hidden';carryOn(bd,src,hTpWp(r,el,.62));petSay(r,null,hpick(['我的！','叼走囉～','帶你去玩']));
    const back=()=>hGo(r,hTpX(ox+side*(w*.5+22)),oy,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;tsfx('doll',r.el);hTpEnd(r);hTpHold(r,1200);petSay(r,null,'放回去～')});
    const T=hToys().filter(x=>(ITEMS[x.item]||{}).cat==='pbed'&&x.w==null).sort((a,b)=>Math.abs(a.x-r.x)-Math.abs(b.x-r.x))[0];
    if(T&&Math.random()<.5){hGo(r,T.x,T.y+2,false,()=>{if(!hTpAlive(r,tok))return;const s=8000+Math.random()*5000;hTpHold(r);hTpPose(r,c?'sleep':'lie',s);fx('💤',r.x,hTop(r));petSay(r,null,'抱著睡～');hTpLater(r,tok,s,back)});return}
    const gx=hTpX(r.x+(Math.random()<.5?-1:1)*(120+Math.random()*160)),gy=hTpY(r.y+(Math.random()-.5)*80);
    hGo(r,gx,gy,false,()=>{if(!hTpAlive(r,tok))return;const s=5000+Math.random()*3000;hTpHold(r);hTpPose(r,c&&c.x?'belly':'lie',s);bd.classList.add('troll');tsfx('rug',r.el);hfz(r,'love');petSay(r,null,hpick(['抱著滾滾～','翻肚肚！','好軟喔～']));hTpLater(r,tok,s,()=>{bd.classList.remove('troll');back()})})});return true}
function hTpSqk(r,t,el){const tok=hTpBegin(r,t,el,20),side=r.x<t.x?-1:1,fc=el.firstElementChild,q=hTpQ(r),bd=r.el.querySelector('.body'),w=hTpU(el.offsetWidth),src=hTpSrc(el);let n=3;
  const sq=()=>{if(fc&&fc.animate)fc.animate([{scale:'1 1'},{scale:'1.15 .72'},{scale:'1 1'}],{duration:280});fx('啾！',t.x,t.y-80);tsfx('squeak',r.el)};
  const bite=()=>{if(bd.animate)bd.animate([{translate:'0 0'},{translate:'0 7%'},{translate:'0 0'}],{duration:280});sq();if(--n>0)hTpLater(r,tok,650,bite);else hTpLater(r,tok,500,fin)};
  const fin=()=>{if(tpIsDog(q)){el.style.visibility='hidden';const im=carryOn(bd,src,hTpWp(r,el,.6));if(im)im.classList.add('shk');bd.classList.add('tshk');petSay(r,null,'甩甩甩！');tsfx('shake',r.el);hTpLater(r,tok,2200,()=>{hTpEnd(r);hTpHold(r,1200);sq()})}else{startAnim(r,'jump');petSay(r,null,hpick(['啾啾！','好好玩','再咬一下']));hTpEnd(r);hTpHold(r,1400)}};
  hGo(r,hTpX(t.x+side*(w*.5+26)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpHold(r);bite()});return true}
function hTpBox(r,t,el){const tok=hTpBegin(r,t,el,28),fc=el.firstElementChild,side=r.x<t.x?-1:1,w=hTpU(el.offsetWidth);
  const shake=()=>{if(fc&&fc.animate)fc.animate([{rotate:'0deg'},{rotate:'-4deg'},{rotate:'4deg'},{rotate:'0deg'}],{duration:420})};
  hGo(r,hTpX(t.x+side*w*.35),t.y+6,false,()=>{if(!hTpAlive(r,tok))return;hTpHold(r);petSay(r,null,hpick(['躲起來！','鑽進去～','嘿咻']));tsfx('box',r.el);r.x=t.x;r.bx={t,el,k:0,tk:0,tail:0};hTpPose(r,'sit',30000);shake();
    const S=[[1300,()=>{r.bx.tk=1;hTpPose(r,'stand',30000);petSay(r,null,hpick(['在這裡！','躲貓貓～','你看不到我']))}],[1800,()=>{r.facing=-r.facing}],[1500,()=>{r.bx.tk=0;shake()}],[1400,()=>{r.bx.tail=1;hTpPose(r,'play',30000);petSay(r,null,hpick(['屁屁露出來了','嘿嘿～']))}],[2000,()=>{r.bx.tail=0;r.bx.tk=0;hTpPose(r,'sit',30000);shake()}],[1200,()=>{r.bx.tk=1;hTpPose(r,'stand',30000)}],[1300,()=>{r.bx=null;bxOff(r.el);r.y=hTpY(t.y+14);tsfx('pounce',r.el);r.pz=null;startAnim(r,'pop');hGo(r,hTpX(t.x+(Math.random()<.5?-1:1)*(w*.5+60)),r.y,true,()=>{if(!hTpAlive(r,tok))return;startAnim(r,'jump');hTpEnd(r);hTpHold(r,1200)})}]];
    let i=0;const nx=()=>{if(i>=S.length)return;const s=S[i++];hTpLater(r,tok,s[0],()=>{s[1]();nx()})};nx()});return true}
function hBxY(r,H2){const B=r.bx,bh=hTpU(B.el.offsetHeight||60);B.k+=((B.tail?1:B.tk)-B.k)*.22;const top=B.t.y-bh*.88,vis=H2*(B.tail?.4:.05+.42*B.k);return Math.min(B.t.y+H2*.5,top+H2-vis)}
function hTpBone(r,t,el){const tok=hTpBegin(r,t,el,22),side=r.x<t.x?-1:1,bd=r.el.querySelector('.body'),w=hTpU(el.offsetWidth),src=hTpSrc(el);
  hGo(r,hTpX(t.x+side*(w*.3+40)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;tsfx('pick',r.el);el.style.visibility='hidden';carryOn(bd,src,hTpWp(r,el,.55));const s=6000+Math.random()*3000;hTpHold(r);hTpPose(r,'lie',s);bd.classList.add('tchew');petSay(r,null,hpick(['喀喀喀～','好香的骨頭','咬咬咬']));
    r.tpI=setInterval(()=>{if(!hTpAlive(r,tok))return;fx('喀',r.x+r.facing*30,hTop(r)+40);tsfx('chew',r.el)},1800);hTpLater(r,tok,s,()=>{hTpEnd(r);hTpHold(r,1200);petSay(r,null,'咬好了～')})});return true}
function hTpRobot(r,t,el){const P=[];for(let i=0;i<14&&P.length<3;i++){const x=(Math.random()-.5)*440,y=(Math.random()-.5)*140,X=t.x+x,Y=t.y+y;if(X>FLOOR.x0+30&&X<FLOOR.x1-30&&Y>FLOOR.y0&&Y<FLOOR.y1)P.push([x,y])}if(!P.length)return false;P.push([0,0]);
  const tok=hTpBegin(r,t,el,30),ride=Math.random()<.35,w=hTpU(el.offsetWidth),h=hTpU(el.offsetHeight);el.querySelectorAll('img').forEach(i=>{i.style.animation='none'});let rx=0,ry=0,i=0,last=performance.now(),nc=0;
  const tick=now=>{if(!hTpAlive(r,tok))return;const dt=Math.min(.1,(now-last)/1000);last=now;const T=P[i],dx=T[0]-rx,dy=T[1]-ry,d=Math.hypot(dx,dy),sp=75*dt;if(d<=sp){rx=T[0];ry=T[1];if(++i>=P.length)return done()}else{rx+=dx/d*sp;ry+=dy/d*sp}const k=homeK();el.style.translate=(rx*k).toFixed(1)+'px '+(ry*k).toFixed(1)+'px';if(Math.random()<.004)tsfx('robot',r.el);
    if(r.ride){r.x=t.x+rx;r.y=t.y+ry+1;r.yo=h*.6;if(Math.abs(dx)>1)r.facing=dx>0?1:-1;hTpHold(r)}else if(now>nc&&r.state!=='walk'){nc=now+450;const s=dx>=0?-1:1;hGo(r,hTpX(t.x+rx+s*(w*.5+50)),hTpY(t.y+ry),true,()=>{if(hTpAlive(r,tok))hTpHold(r)})}requestAnimationFrame(tick)};
  const done=()=>{const rd=r.ride;r.ride=null;r.yo=0;if(rd){r.pz=null;startAnim(r,'pop');r.x=hTpX(t.x+(Math.random()<.5?-1:1)*(w*.5+50));petSay(r,null,'好好玩！再坐一次！')}else{hfz(r,'smug');petSay(r,null,hpick(['追到了！','嘿嘿～','跑好快！']))}startAnim(r,'jump');hTpEnd(r);hTpHold(r,1500)};
  const side=r.x<t.x?-1:1;hGo(r,hTpX(t.x+side*(w*.5+45)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpHold(r);fx('❗',r.x,hTop(r));
    if(ride){petSay(r,null,'我要坐！');startAnim(r,'pop');r.x=t.x;r.y=t.y+1;r.ride=1;r.yo=h*.6;hTpPose(r,'sit',40000)}else petSay(r,null,hpick(['等等我！','你要去哪？','追！']));last=performance.now();requestAnimationFrame(tick)});return true}
function hTpRug(r,t,el){const tok=hTpBegin(r,t,el,16),q=hTpQ(r),bd=r.el.querySelector('.body'),c=poseOf(q),w=hTpU(el.offsetWidth),h=hTpU(el.offsetHeight);
  hGo(r,hTpX(t.x+(Math.random()-.5)*w*.3),hTpY(t.y-h*.15),false,()=>{if(!hTpAlive(r,tok))return;const s=5000+Math.random()*2000;hTpHold(r);bd.classList.add('troll');tsfx('rug',r.el);hfz(r,'love');petSay(r,null,hpick(['滾來滾去～','地毯好舒服','翻過來～']));let i=0;
    const fl=()=>{if(!hTpAlive(r,tok)||!bd.classList.contains('troll'))return;hTpPose(r,c&&c.x?(i++%2?'lie':'belly'):'lie',1100);setTimeout(fl,900)};fl();hTpLater(r,tok,s,()=>{hTpEnd(r);hTpHold(r,1000);startAnim(r,'jump')})});return true}
// v8.09：點小玩具＝叼著跑一圈放回去；大玩具＝來聞聞撲撲
function hTpPoke(r,t,el,tok){tok=tok||hTpBegin(r,t,el,14);const side=r.x<t.x?-1:1,fc=el.firstElementChild,w=hTpU(el.offsetWidth),big=hTpKindT(t)==='poke';
  hGo(r,hTpX(t.x+side*(w*.5+30)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpHold(r);hTpPose(r,'play',900);petSay(r,null,hpick(['這是什麼？','聞聞～','好好玩的樣子']));
    hTpLater(r,tok,900,()=>{startAnim(r,'pop');tpHop(fc,big);tsfx('pounce',r.el);fx(Math.random()<.5?'✨':'❗',t.x,t.y-70);hTpLater(r,tok,900,()=>{tpHop(fc,big);startAnim(r,'jump');hfz(r,'love');hTpEnd(r);hTpHold(r,1500)})})});return true}
function hTpCarry(r,t,el){const tok=hTpBegin(r,t,el,26),q=hTpQ(r);if(!canCarry(q))return hTpPoke(r,t,el,tok);const side=r.x<t.x?-1:1,bd=r.el.querySelector('.body'),w=hTpU(el.offsetWidth),src=hTpSrc(el),ox=t.x,oy=t.y;
  hGo(r,hTpX(t.x+side*(w*.5+26)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;tsfx('pick',r.el);el.style.visibility='hidden';carryOn(bd,src,hTpWp(r,el,.6));petSay(r,null,hpick(['我的！','叼走囉～','嘿嘿抓到了']));let n=2+Math.floor(Math.random()*2);
    const run=()=>{if(n--<=0)return hGo(r,hTpX(ox+side*(w*.5+22)),oy,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-side;hTpEnd(r);tpHop(el.firstElementChild);tsfx('doll',r.el);hTpHold(r,1500);petSay(r,null,hpick(['放回去～','還給你','好好玩！']))});
      hGo(r,hTpX(r.x+(Math.random()<.5?-1:1)*(90+Math.random()*170)),hTpY(r.y+(Math.random()-.5)*120),true,()=>{if(!hTpAlive(r,tok))return;hTpHold(r);if(Math.random()<.5){startAnim(r,'pop');tsfx('shake',r.el)}hTpLater(r,tok,350,run)})};
    hTpLater(r,tok,500,run)});return true}
// v8.43：飛盤、迴力鏢（島主 12/17）：點了往天上飛、一邊轉圈；飛盤飛一條拋物線落地，迴力鏢飛出去再繞回來。狗狗優先去接（貓咪也會），接到叼回原位
const isBoom=id=>/迴力/.test((ITEMS[id]||{}).name||'');
function flyToy(el,dx,k,boom,alive,done){const fc=el.firstElementChild,H=boom?300:380,N=28,K=[],land=boom?dx*.3:dx,ms=boom?1900:1500,z0=el.style.zIndex;
  for(let i=0;i<=N;i++){const s=i/N,x=boom?dx*Math.sin(Math.PI*s)+land*s:dx*s,y=boom?-H*Math.sin(Math.PI*s):-H*4*s*(1-s);K.push({translate:`${(x*k).toFixed(1)}px ${(y*k).toFixed(1)}px`})}
  el.style.zIndex=9000;const a=el.animate(K,{duration:ms,easing:'linear',fill:'forwards'});
  if(fc&&fc.animate)fc.animate(boom?[{rotate:'0deg'},{rotate:(dx>0?1440:-1440)+'deg'}]:[{rotate:'0deg',scale:'1 1'},{rotate:(dx>0?720:-720)+'deg',scale:'1 .55'},{rotate:(dx>0?900:-900)+'deg',scale:'1 1'}],{duration:ms,easing:'ease-out'});
  tsfx('fly',el);a.onfinish=()=>{el.style.zIndex=z0;if(alive())el.style.translate=`${(land*k).toFixed(1)}px 0px`;a.cancel();if(fc&&fc.animate)fc.animate([{translate:'0 0'},{translate:'0 -12%'},{translate:'0 0'}],{duration:260});tsfx('drop',el);done&&done()};return land}
function hTpFly(r,t,el){const boom=isBoom(t.item),w=hTpU(el.offsetWidth),q=hTpQ(r),dog=tpIsDog(q),lf=boom?.3:1,room=d=>(d>0?FLOOR.x1-40-t.x:t.x-FLOOR.x0-40)/lf;let d=room(1)>=room(-1)?1:-1;if(Math.random()<.4&&room(-d)>140)d=-d;const dist=Math.min((boom?300:340)+Math.random()*120,room(d));if(dist<90)return false;
  const tok=hTpBegin(r,t,el,26),bd=r.el.querySelector('.body'),src=hTpSrc(el);let landed=false,here=false,lx=t.x+d*dist*lf;
  const grab=()=>{if(!landed||!here||!hTpAlive(r,tok))return;startAnim(r,'jump');tsfx('pick',r.el);el.style.visibility='hidden';carryOn(bd,src,hTpWp(r,el,.6));fx('✨',lx,t.y-60);petSay(r,null,dog?hpick(['接到了！','汪！叼回來囉～','我最會接了！']):hpick(['抓到了！','喵～是我的','嘿嘿']));
    hTpLater(r,tok,700,()=>{const s2=r.x<t.x?-1:1;hGo(r,hTpX(t.x+s2*(w*.5+24)),t.y,false,()=>{if(!hTpAlive(r,tok))return;r.facing=-s2;hTpEnd(r);tpHop(el.firstElementChild);hfz(r,'love');hTpHold(r,1800);petSay(r,null,dog?hpick(['再丟一次！','汪汪！還要玩','放好囉～']):hpick(['還你','好好玩～']))})})};
  flyToy(el,d*dist,homeK(),boom,()=>hTpAlive(r,tok),()=>{landed=true;grab()});
  fx('❗',r.x,hTop(r));petSay(r,null,dog?hpick(['飛盤！','我來接！','等我～']):hpick(['喵？！','那是什麼！','追！']));const s1=r.x<lx?-1:1;
  hGo(r,hTpX(lx+s1*(w*.5+18)),t.y,true,()=>{if(!hTpAlive(r,tok))return;r.facing=-s1;hTpHold(r);hTpPose(r,'play',2500);here=true;grab()});return true}
// v8.44：點睡窩（島主 12/17）：毛孩跑過去趴一下，或躺著翻滾；只有點了才會
const isNapK=id=>{const it=ITEMS[id]||{};return !!it.name&&!it.off&&(it.cat==='pbed'||(it.cat==='xmas'&&/窩|狗屋/.test(it.name)))};
function hTpNap(r,t,el){const tok=hTpBegin(r,t,el,16),q=hTpQ(r),bd=r.el.querySelector('.body'),c=poseOf(q),w=hTpU(el.offsetWidth),h=hTpU(el.offsetHeight),roll=Math.random()<.5;
  hGo(r,hTpX(t.x+(Math.random()-.5)*w*.15),hTpY(t.y-h*.12),false,()=>{if(!hTpAlive(r,tok))return;hTpHold(r);const s=4500+Math.random()*2000;
    if(roll){bd.classList.add('troll');tsfx('rug',r.el);hfz(r,'love');petSay(r,null,hpick(['翻滾～','睡窩好軟','滾來滾去～']));let i=0;const fl=()=>{if(!hTpAlive(r,tok)||!bd.classList.contains('troll'))return;hTpPose(r,c&&c.x?(i++%2?'lie':'belly'):'lie',1100);setTimeout(fl,900)};fl()}
    else{hTpPose(r,'lie',s);hfz(r,'love');petSay(r,null,hpick(['趴一下～','好舒服喔','呼～']));fx('💤',r.x,hTop(r))}
    hTpLater(r,tok,s,()=>{hTpEnd(r);hTpHold(r,1000);startAnim(r,'jump')})});return true}
function hTpKindT(t){const k=hTpKind(t);if(k)return k;const it=ITEMS[t&&t.item]||{};return !t||it.flat||t.w!=null?'':tapKind(t.item)}
const HTPF={nap:hTpNap,fly:hTpFly,carry:hTpCarry,poke:hTpPoke,ball:hTpBall,wand:hTpWand,doll:hTpDoll,squeak:hTpSqk,box:hTpBox,bone:hTpBone,robot:hTpRobot,rug:hTpRug};
function hTpGo(r,t,k){k=k||hTpKind(t);const f=HTPF[k],el=hTpEl(t);if(!f||!el||t._tp||!tpFits(hTpQ(r),k))return false;return f(r,t,el)!==false}
function hToyThink(r,p,now){if(placing||r.tp)return false;const n=Date.now();if(n<(r.tpN||0))return false;r.tpN=n+25000+Math.random()*30000;if(Math.random()>.45)return false;
  const L=hToys().filter(t=>{const k=hTpKind(t);return k&&k!=='fly'&&!t._tp&&tpFits(p,k)&&hTpEl(t)});if(!L.length)return false;const T=L.filter(t=>hTpKind(t)!=='rug'),R=L.filter(t=>hTpKind(t)==='rug'),pool=T.length&&(!R.length||Math.random()<.75)?T:R;
  pool.sort((a,b)=>Math.hypot(a.x-r.x,a.y-r.y)-Math.hypot(b.x-r.x,b.y-r.y));return hTpGo(r,pool[Math.floor(Math.random()*Math.min(3,pool.length))])}
function hTpCall(t,k){if(!home||placing)return false;k=k||hTpKind(t);if(!k||t._tp)return false;const n=Date.now(),r=home.pets.filter(r=>r.el&&!r.sleep&&!r.bathing&&!r.hdrag&&!r.tp&&r.state!=='bath'&&n-(r.toyT||0)>8000&&tpFits(pet(r.id),k)).sort((a,b)=>(k==='fly'?(tpIsDog(pet(b.id))-tpIsDog(pet(a.id)))*1e5:0)+Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(b.x-t.x,b.y-t.y))[0];if(!r)return false;
  r.toyT=n;fx('❗',r.x,hTop(r));petSay(r,null,'玩具！');if(!hTpGo(r,t,k))return false;r.fast=true;const p=pet(r.id);if(p&&typeof plAdd==='function')plAdd(p,1);return true}
// 好朋友來遛遛：家裡的好朋友跑過去迎接
function hWelcome(g){if(!home||!g||!g.el||FDE)return;const o=home.pets.filter(o=>o!==g&&hFree(o)&&hPfN(o.id,g.id)>=H_OK()).sort((a,b)=>hPfN(b.id,g.id)-hPfN(a.id,g.id))[0];if(!o)return;hMeet(o,g,2800,()=>{startAnim(o,'jump');startAnim(g,'jump');fx('💞',(o.x+g.x)/2,Math.min(hTop(o),hTop(g)));hfz(o,'love');petSay(o,null,'你來啦！');hPfAdd(o.id,g.id,1)})}
// 長按毛孩 0.45 秒可以抓起來，拖到地板上別的地方放下
function hDragBind(r){let T=null,S=null;const el=r.el,can=()=>home&&!placing&&!r.sleep&&!r.bathing,stop=()=>{clearTimeout(T);S=null};
  el.addEventListener('touchstart',e=>{if(!can()||e.touches.length>1)return stop();const t=e.touches[0];S={x:t.clientX,y:t.clientY};clearTimeout(T);T=setTimeout(()=>{if(S&&can())hDragGo(r,S.x,S.y)},450)},{passive:true});
  el.addEventListener('touchmove',e=>{if(!S||r.hdrag)return;const t=e.touches[0];if(Math.hypot(t.clientX-S.x,t.clientY-S.y)>10)stop()},{passive:true});
  el.addEventListener('touchend',stop);el.addEventListener('touchcancel',stop);
  el.addEventListener('mousedown',e=>{if(!can()||e.button)return;S={x:e.clientX,y:e.clientY};clearTimeout(T);T=setTimeout(()=>{if(S&&can())hDragGo(r,S.x,S.y)},450);const mv=ev=>{if(S&&!r.hdrag&&Math.hypot(ev.clientX-S.x,ev.clientY-S.y)>8)stop()},up=()=>{stop();document.removeEventListener('mousemove',mv);document.removeEventListener('mouseup',up)};document.addEventListener('mousemove',mv);document.addEventListener('mouseup',up)});
  if(!window._hDrag){window._hDrag=1;const mv=(x,y,e)=>{if(!window.HDR)return;if(e&&e.cancelable)e.preventDefault();window.HDRAG=Date.now();hDragMove(x,y)},end=()=>{if(window.HDR)hDragEnd()};
    document.addEventListener('touchmove',e=>{const t=e.touches[0];if(t)mv(t.clientX,t.clientY,e)},{passive:false});document.addEventListener('touchend',end);document.addEventListener('touchcancel',end);
    document.addEventListener('mousemove',e=>mv(e.clientX,e.clientY,e));document.addEventListener('mouseup',end)}}
function hDragGo(r,cx,cy){if(r.tp)hTpEnd(r);window.HDR=r;window.HDRAG=Date.now();document.querySelectorAll('.petmenu').forEach(m=>m.remove());r.hdrag=1;r.goal=null;r.gfn=null;r.anim=null;r.state='idle';r.ask=0;r.el.classList.add('hdrag');startAnim(r,'pop');hfz(r,'shy');petSay(r,null,hpick(['哇～','要去哪裡？','飛起來了！']));try{navigator.vibrate&&navigator.vibrate(15)}catch(e){}r.hy0=r.y;hDragMove(cx,cy)}
function hDragMove(cx,cy){const r=window.HDR,f=$('#floor');if(!r||!f)return;const rc=f.getBoundingClientRect(),x=(cx-rc.left)/rc.width*RW,y=(cy-rc.top)/rc.height*RH,h=215*petScale(r.y)*(r.ar||1);r.x=clamp(x,40,RW-40);r.y=clamp(y+h*.45,FLOOR.y0-200,FLOOR.y1+40)}
function hDragEnd(){const r=window.HDR;window.HDR=null;window.HDRAG=Date.now();if(!r)return;r.hdrag=0;r.hdragEnd=Date.now();if(r.el)r.el.classList.remove('hdrag');const gy=clamp(r.y,FLOOR.y0,FLOOR.y1),gx=clamp(r.x,FLOOR.x0,FLOOR.x1),hi=r.y<gy-40;r.x=gx;r.y=gy;r.state='idle';r.until=performance.now()+1800;
  if(hi){startAnim(r,'pop');petSay(r,null,'咚！')}else{startAnim(r,'jump');hfz(r,'love');petSay(r,null,hpick(['到了～','謝謝你！','這裡好～']))}}
function bar(v,c){return `<span class="sbar"><i style="width:${v}%;background:${c}"></i></span>`}
// v1.83：摸摸（點毛孩、選單都用這個）：毛孩會開心跳；告訴小島最多 30 秒一次、提示字 4 秒一次
const PATT={};
function doPat(r,p){if(!needMe()||r.sleep)return;
  if(p.trait==='高冷'&&Math.random()<0.3){startAnim(r,'dodge');toast(`${p.name} 閃開了（高冷）`);return}
  if(r.goal!=='bath'&&!r.bathing){r.goal=null;r.gfn=null;r.tgt=null}r.state='happy';r.until=performance.now()+3500;startAnim(r,'jump');fx('💕',r.x,r.y-180*petScale(r.y));sfx('pat');hPatted(r,p);sfxPet(p);if(jobNow(p.id))petSay(r,null,jobSay(p));else if(Math.random()<0.5)petSay(r,'pat');if(p.trait==='黏人')setTimeout(()=>fx('💖',r.x+30,r.y-200*petScale(r.y)),300);
  const now=Date.now(),t=PATT[p.id]||(PATT[p.id]={s:0,m:0});earn('pat');qAction('visit',home?.id,p.id)();
  if(now-t.m>4000){t.m=now;toast(`${p.name} 被摸得好開心`)}
  if(now-t.s>30000){t.s=now;p.pats=(Array.isArray(p.pats)?p.pats:[]).filter(x=>now-x<3*HOUR).concat(now).slice(-6);plAdd(p,1);call('pat',{playerId:DB.me.id,petId:p.id},true).catch(()=>{})}}
// v9.28 毛孩卡不要超出畫面左右（卡片變一行比較寬）
function pmFit(m){const r=m.getBoundingClientRect(),k=r.width/(m.offsetWidth||r.width)||1,dx=r.left<8?8-r.left:r.right>innerWidth-8?innerWidth-8-r.right:0;if(dx)m.style.marginLeft=dx/k+'px'}
function petMenu(r,p){
  document.querySelectorAll('.petmenu').forEach(m=>m.remove());
  const h=house(home.id),md=mood(p,h);
  const m=document.createElement('div');m.className='petmenu';Object.assign(m.style,hp(clamp(r.x,150,700),r.y-215*(r.ar||1)*petScale(r.y)-10));
  m.innerHTML=`<div class="pm-h"><b>${esc(p.name)}</b>${p.trait?`<span class="tr">${esc(p.trait)}</span>`:''}</div>
    ${`<div class="pm-s">${plLine(p)}</div>${dirtOf(p)?'<div class="pm-s dsm">身上臭臭的，該洗澡了</div>':''}`}
    <div class="pm-b">${dirtOf(p)?'<button data-a="bath">🛁 洗澡</button>':''}<button data-a="treat">🍤 零食</button>${!r.guest&&isFamily(p.houseId)?'<button data-a="closet">👗</button>':''}<button data-a="id">🪪</button></div>`;
  m.onclick=e=>{const b=e.target.closest('button');if(!b)return;m.remove();
    if(b.dataset.a==='id')return idCard(p.id);
    if(b.dataset.a==='closet')return closetSheet(p.id);
    if(b.dataset.a==='treat')return treatPicker(r,p);
    if(b.dataset.a==='feed')return feedNow(r);
    if(b.dataset.a==='bath')return bathGo(r,p);
    doPat(r,p)};
  $('#floor').appendChild(m);pmFit(m);setTimeout(()=>document.addEventListener('click',function c(ev){if(!m.contains(ev.target)){m.remove();document.removeEventListener('click',c)}}),0);
}
$('#feed').onclick=()=>feedNow();
// 餵飯：only＝只餵這一隻（點毛孩選單「🍚 餵牠」或睡覺選單「幫牠留飯」）
function feedNow(only){
  if(!needMe())return;if(!home.pets.length&&!(window.MH&&MH.cur&&MH.cur.hid===home.id&&petsOf(home.id).length))return toast('這個家還沒有毛孩');
  const h=house(home.id);
  const cand=only?[only]:home.pets.filter(r=>!r.guest),full=[],eat=[],nap=[];
  cand.forEach(r=>{const p=pet(r.id);if(!p)return;if(canEat(p))full.push(p.name);else if(r.sleep)nap.push(r);else eat.push(r)});
  // v1.83：自己家的毛孩在外面玩也可以直接餵（飯留在家裡），不會再「說肚子餓卻不能餵」
  const away=only?[]:petsOf(h.id).filter(p=>{const o=outAt(p.id);return o&&o.id!==h.id&&fullness(p)<80}),remote=isFamily(h.id)?away.splice(0):[];
  if(!only&&isFamily(h.id)&&window.MH&&MH.cur&&MH.cur.hid===h.id)petsOf(h.id).filter(p=>(!outAt(p.id)||outAt(p.id).id===h.id)&&!home.pets.some(r=>r.id===p.id)&&!canEat(p)).forEach(p=>remote.push(p));
  const gh=only?[]:home.pets.filter(r=>r.guest&&pet(r.id)&&fullness(pet(r.id))<80).map(r=>pet(r.id).name);
  const awayMsg=[away.length?`${away.map(p=>p.name).join('、')} 在外面玩，叫牠回家才能吃`:'',gh.length?`${gh.join('、')} 是來玩的，要回自己家才能吃喔`:''].filter(Boolean).join('；');
  if(eat.length&&home.bowl){if(!nap.length)return toast('碗裡還有飯喔，等牠們吃完');eat.length=0}
  if(!eat.length&&!nap.length&&!remote.length){if(!full.length)return toast(awayMsg||'現在沒有毛孩要吃飯');
    return toast((only?`${full[0]} 還飽飽的，晚點再餵`:full.length===cand.length?'大家都吃飽飽了～':`${full.join('、')} 還飽飽的`)+(awayMsg?'；'+awayMsg:''))}
  const now=Date.now(),day=todayTW(),fed=eat.concat(nap);
  if(eat.length){const bw=home.bowl={empty:false};renderFloor();
    eat.forEach((r,i)=>{const p=pet(r.id);if(r.hs<0.995||isHungry(p)){r.revive=true;r.keepS=r.hs||1}r.tx=BOWL.x+(i%2?75:-75)*(1+Math.floor(i/2));r.ty=BOWL.y-10;r.state='walk';r.goal='eat';r.fast=false;r.anim=null});
    setTimeout(()=>{bw.empty=true;if(home&&home.bowl===bw)renderFloor()},4200);
    setTimeout(()=>{if(home&&home.bowl===bw){home.bowl=null;renderFloor()}},7000)}
  nap.forEach(r=>napBowl(r));
  remote.forEach(p=>fed.push({id:p.id,remote:1}));
  fed.forEach(r=>{const p=pet(r.id);plAdd(p,2);p.lastFed=now;p.meals=(p.mealDay===day?(+p.meals||0):0)+1;p.mealDay=day;FED[p.id]={t:Date.now(),v:now,m:p.meals,d:day}});
  const names=fed.map(r=>pet(r.id).name).join('、');
  toast(`你餵了 ${names} 🍖${remote.length?`（${remote.map(p=>p.name).join('、')} 在外面玩，飯幫牠留在家裡了）`:''}${nap.length?'（睡著的幫牠留飯了 💤）':''}${full.length&&!only?'（其他毛孩還飽飽的）':''}${awayMsg?'；'+awayMsg:''}`);
  call('feedPets',{playerId:DB.me.id,houseId:h.id,petIds:fed.map(r=>r.id)},true).catch(e=>toast(e.message));
  earn('feed');if(ONLINE)feedPush(`${DB.me.nick} 餵了 ${names} 🍖`);
  const g=DB.game;g.feedAt=g.feedAt||{};if(!g.feedAt[h.id]||Date.now()-g.feedAt[h.id]>2*HOUR){g.feedAt[h.id]=Date.now()}
}
// 睡著的毛孩：帳篷旁放一碗飯，不吵醒
function napBowl(r){if(!r.tent)return;const el=document.createElement('div');el.className='bowl napb';el.innerHTML='<img src="assets/home/bowl_full.webp" alt="">';
  Object.assign(el.style,hp(r.tent.x+95,r.tent.y+12),{zIndex:Math.round(r.tent.y)+1});$('#floor').appendChild(el);
  if(r.tentEl){r.tentEl.querySelectorAll('.say').forEach(x=>x.remove());const b=document.createElement('div');b.className='say';b.textContent='💤 幫你留飯了';r.tentEl.appendChild(b);setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},3600)}
  setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.remove(),500)},6000)}
setInterval(()=>{if(home&&!$('#home').classList.contains('hidden'))renderFoot2()},60000);
function houseSettings(hid){
  const h=house(hid);
  openModal(`<h3>⚙️ ${esc(h.name)}</h3>
    ${fld('hn','家的名字',`<input id="hn" maxlength="10" value="${esc(h.name)}">`)}
    ${fld('hm','狀態列（可不填）',`<input id="hm" maxlength="20" placeholder="例如：今天也在掉毛" value="${esc(h.motto||'')}">`)}
    <div class="field"><div class="flabel">家人（${membersOf(hid).length}/${MAX_MEMBERS}）</div><div class="hint" style="font-size:14px;color:var(--ink)">${membersOf(hid).map(m=>esc(m.nick)).join('、')||'—'}</div></div>
    ${isMH(h)?'':`<div class="field"><div class="flabel">家裡的房間</div>${roomPicker('hrm',h.room||'basic1',hid)}</div>`}
    ${fld('hp1','新的家人密碼（不改就留空）',`<input id="hp1" type="password" autocomplete="new-password">`)}
    <div class="err" id="herr"></div>
    <div class="row2"><button data-close>取消</button><button class="primary" id="hok">儲存</button></div>
    <button class="btn-d" id="hleave">我要退出這個家</button>
    <button class="btn-d" id="hdel">拆掉這個家</button>`);
  let room=h.room||'basic1';if(!isMH(h))bindRoom('hrm',v=>room=v);   // v8.52：豪宅沒有舊的房間場景
  $('#hok').onclick=async()=>{const n=$('#hn').value.trim();if(!n){$('#herr').textContent='家的名字不能空白';return}
    const pw=$('#hp1').value;if(pw&&pw.length<4){$('#herr').textContent='密碼至少 4 個字';return}
    const patch={name:n,motto:$('#hm').value.trim(),room};if(pw)patch.newPw=hashPw(pw);
    try{await call('updateHouse',Object.assign(cred(),{patch}))}catch(e){$('#herr').textContent=e.message;return}
    Object.assign(h,{name:n,motto:patch.motto,room});if(pw){DB.me.pw=patch.newPw;if(!ONLINE)h.pw=patch.newPw;save()}
    closeModal();setHname(h);$('#roombg').src=roomImg(h.room);renderBoard();toast(pw?'已儲存，密碼也改好了，記得告訴家人':'已儲存');sync(true)};
  $('#hleave').onclick=async e=>{if(!armBtn(e.target,'退出後要重新輸入密碼才能回來，再按一次'))return;
    try{await call('leaveHouse',{playerId:DB.me.id})}catch(err){toast(err.message);return}
    DB.me.houseId=null;DB.me.pw='';save();closeModal();renderHome();toast('已退出這個家')};
  $('#hdel').onclick=()=>{
    openModal(`<h3>⚠️ 拆掉「${esc(h.name)}」</h3><p class="lead">家裡所有毛孩、體重、醫療、支出、便利貼都會一起刪掉，<b>沒辦法復原</b>。房子的位置和款式會空出來給別人蓋。</p>
      ${fld('hdn',`請輸入家的名字「${esc(h.name)}」確認`,`<input id="hdn" autocomplete="off">`)}
      <div class="err" id="hderr"></div><div class="row2"><button data-close>取消</button><button class="primary" id="hdok" style="background:var(--danger);border-color:var(--danger)">拆掉</button></div>`);
    $('#hdok').onclick=async()=>{if($('#hdn').value.trim()!==h.name){$('#hderr').textContent='名字不對，再確認一次';return}
      try{await call('deleteHouse',cred())}catch(e){$('#hderr').textContent=e.message;return}
      DB.me.houseId=null;DB.me.pw='';save();if(!ONLINE){}else await sync(true);closeModal();$('#back').click();toast('房子拆掉了，可以重新選地蓋房子')};
  };
}

