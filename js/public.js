// 毛很多｜公共區域（島民中心、毛二街、毛毛商店、毛宅裝潢）：便便錢袋、選單、島主佈置、員工 NPC、毛二街新店裝
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ---------- 共用：全螢幕場景 ----------
// ================= 🏢 v8.17 公共區域（島民中心、毛二街、毛毛商店、毛宅裝潢；玩個毛也用這套畫面） =================
// 舊店裝＝848×1264 的直版房間；新店裝（wide:1，現在只有毛二街）＝一張滿版橫向場景圖（天花板、牆、地板都畫在一起），左右滑，可以放豪宅專區的上牆、天花板家具
// 其他店要改新店裝：畫好一張 1500×1024 的場景圖，在這裡改 w／h／wide，再把佈置座標重排
// fl＝毛孩走動的範圍（毛孩座標：高一律 1264，寬照比例）；ps＝毛孩大小；care＝有餵飯、打掃、撿錢
// 毛孩直接用一般家那套活動程式（tick、hSocial、hTp*…）：home＝{id,fac:代號,fl:那一層元素,…}，離開時 facEnd 還原
const FACS={center:{w:848,h:1264,care:1,fl:[90,758,1060,1215],ps:.8},shop:{w:1500,h:1024,wide:1,care:1,fl:[110,1742,990,1200],ps:.82},pshop:{w:848,h:1264,care:1,fl:[90,758,1060,1215],ps:.8},deco:{w:848,h:1264,care:1,fl:[90,758,1060,1215],ps:.8},arcade:{w:848,h:1264,care:0,fl:[90,758,960,1130],ps:.72}};
const facHid=pl=>pl==='shop'?SHOP_ID:'fac_'+pl,facU=pl=>RH/FACS[pl].h,facPos=(pl,x,y)=>({left:(x/FACS[pl].w*100)+'%',top:(y/FACS[pl].h*100)+'%'});
const isFacH=h=>!!(h&&(h.fac||isShopH(h)));
let FACP=null,FDE=null,FACLAY_AT=0;   // FACP＝進公共區域前的地板範圍；FDE＝島主佈置中 {pl,list,sel,ch}
function facV(pl){return [...document.querySelectorAll('.centerv.fac')].find(v=>v.dataset.fac===pl)}
// 這個畫面現在看到的正中間（毛孩座標）
function facMid(){const w=home&&home.fl&&home.fl.closest('.cwrap'),f=home&&home.fl;if(!w||!f||!f.clientWidth)return (FLOOR.x0+FLOOR.x1)/2;return clamp((w.scrollLeft+w.clientWidth/2)/f.clientWidth*HPW,FLOOR.x0+60,FLOOR.x1-60)}
function facEnd(){if(!FACP)return;clearInterval(FACP.staffTimer);clearInterval(FACP.walkTimer);Object.assign(FLOOR,FACP.f);Object.assign(BOWL,FACP.b);FACP=null;HPW=RW;HKt=0;if(home&&home.fac){
    cancelAnimationFrame(raf);
    home.pets.forEach(hTpEnd);
    if(home.fac==='shop')releaseShopStaff();
    home=null;
  }}
function facStart(v,pl){const c=FACS[pl],st=v.querySelector('.cstage');if(home&&home.fac===pl&&home.fl.isConnected&&st.contains(home.fl))return facSync();
  facEnd();FACP={f:Object.assign({},FLOOR),b:Object.assign({},BOWL)};Object.assign(FLOOR,{x0:c.fl[0],x1:c.fl[1],y0:c.fl[2],y1:c.fl[3]});HPW=Math.round(c.w*RH/c.h);HKt=0;
  const L=document.createElement('div');L.className='ffl';st.appendChild(L);home={id:facHid(pl),fac:pl,fl:L,pets:[],bowl:null,ps:c.ps,tl:[]};Object.assign(BOWL,{x:facMid(),y:c.fl[3]-25});
  if(pl!=='arcade')FACP.staffTimer=setInterval(()=>{if(!document.hidden)staffFrameTick()},166);
  if(['center','pshop','deco'].includes(pl))FACP.walkTimer=setInterval(staffWalk,4000);
  if(pl==='shop')FACP.walkTimer=setInterval(shopStaffWalk,4000);
  facLayDraw();facSync(1);cancelAnimationFrame(raf);last=performance.now();raf=requestAnimationFrame(tick)}
// 來玩的＋在這裡打工的毛孩；同步回來、有人遛來都呼叫（名單沒變就不重畫，毛孩不會跳回去）
function facSync(first){if(!home||!home.fac||!home.fl.isConnected)return;const pl=home.fac,seen=new Set(),ids=guestsOf(home.id).map(g=>g.petId).filter(id=>!jobNow(id)).concat(workersAt(home.id).map(w=>w.petId),facNpc(pl)).filter(id=>pet(id)&&!seen.has(id)&&seen.add(id));
  home.pets.forEach(r=>{if(!seen.has(r.id)){if(r.tp)hTpEnd(r);if(r.el)r.el.remove();r.el=null}});
  home.pets=ids.map((id,i)=>{const o=home.pets.find(r=>r.id===id);if(o)return o;const m=facMid(),sp=Math.min(300,(FLOOR.x1-FLOOR.x0)/2-40);return {id,guest:true,x:clamp(m+(first?(Math.random()*2-1)*sp:0),FLOOR.x0,FLOOR.x1),y:FLOOR.y0+20+Math.random()*(FLOOR.y1-FLOOR.y0-30),tx:0,ty:0,state:'idle',until:performance.now()+600+i*500,facing:Math.random()<.5?1:-1,hop:0,anim:null,sleep:null,nw:first?0:1}});
  home.pets.forEach(r=>{if(!r.el||!r.el.isConnected)facPetEl(r);if(r.nw){r.nw=0;startAnim(r,'pop');setTimeout(()=>{if(home&&r.el){if(NPET[r.id])return petSay(r,null,hpick(FAC_SAYN));petSay(r,null,hpick(FAC_SAY));hWelcome(r)}},900)}});
  const s=FDE?'':JSON.stringify(facLayList(pl));if(!FDE&&s!==home.ls)facLayDraw();
  facMess();if(pl==='shop')shopFresh()}
function facPetsNow(){facSync()}
const FAC_SAYN=['我住在這裡喔！','歡迎光臨～','要不要一起玩？','今天也要顧店！'],FAC_SAY=['這裡好好玩！','我跟家人一起來的～','好多東西喔','可以再待一下嗎？','（東聞聞西聞聞）','有沒有點心呀？'];
function facPetEl(r){const p=pet(r.id),el=document.createElement('div');el.className='pet';el.setAttribute('role','button');el.setAttribute('aria-label',p.name);el.tabIndex=0;
  el.innerHTML=`${jobTag(p.id)}<div class="body"><img src="${petBody(p)}" alt=""><div class="shadow"></div>${wearHTML(p)}</div><span class="nm">${esc(p.name)}</span>`;
  const im=el.querySelector('img');r.ar=r.ar||1;im.onload=()=>{r.ar=im.naturalHeight/im.naturalWidth;placePet(r)};im.onerror=()=>{if(!im.dataset.fb){im.dataset.fb=1;im.src=defBody(p.species)}};
  el.onclick=e=>{e.stopPropagation();if(FDE)return;const q=pet(r.id);if(!q||!needMe())return;facWake(r);if(r.tp)hTpEnd(r);doPat(r,q)};   // 公共區域：點了就是摸，不跳選單
  r.el=el;r._bd=null;r._pk2=null;r._pu=null;r.sleep=null;home.fl.appendChild(el);petLook(r);placePet(r)}
// 公共區域多的小動作：打瞌睡（原地睡一下，摸了會醒）、在地上打滾
function facIdle(r,p,now){const q=Math.random(),c=poseOf(p),bd=r.el.querySelector('.body');
  if(q<.06){const s=12000+Math.random()*10000,k=r.nap={};r.state='idle';r.until=now+s;r.soc=Date.now()+s;if(Math.random()<.5)petSay(r,null,hpick(['愛睏…','瞇一下下…','呼…']));hTpPose(r,'sleep',s);r.el.classList.add('fnap');const z=document.createElement('span');z.className='zz noic';z.innerHTML='<i>Z</i><i>Z</i><i>Z</i>';r.el.appendChild(z);setTimeout(()=>{if(r.nap===k)facWake(r)},s);return true}
  if(q<.15){const s=3000+Math.random()*1500;hTpHold(r,s+900);r.soc=Date.now()+s;hTpPose(r,c&&c.x?'belly':'lie',s);bd.classList.add('troll');if(Math.random()<.6)petSay(r,null,hpick(['滾來滾去～','地板好涼喔','翻肚肚！','嘿咻嘿咻']));setTimeout(()=>bd.classList.remove('troll'),s);return true}
  return false}
function facWake(r){if(!r.nap)return;r.nap=null;r.soc=0;if(r.el){r.el.classList.remove('fnap');const z=r.el.querySelector(':scope>.zz');if(z)z.remove()}r.pz={k:'stretch',u:performance.now()+1800};r.until=performance.now()+1800}
// ---- 便便、錢袋：跟 NPC 家一樣每個玩家自己一份（DB.game.nps 的 c／d，不經過後端、不算排行榜）----
const FPOOP=3*HOUR,FDROP=8*HOUR,facRx=id=>FLOOR.x0+50+hash01(id+'x')*(FLOOR.x1-FLOOR.x0-100),facRy=id=>FLOOR.y0+25+hash01(id+'y')*(FLOOR.y1-FLOOR.y0-25);
const facAmt=id=>30+Math.floor(hash01(id+'a')*6)*10;   // 🪙30～80
function facPoops(){const pl=home.fac;if(!FACS[pl].care||!DB.me)return [];const s=NPS(),P=Math.floor(Date.now()/FPOOP),L=[];for(let q=P-1;q<=P;q++)for(let i=0;i<2;i++){const id='fq'+pl+'_'+q+'_'+i;if(hash01(id)<.4||s.c.includes(id))continue;L.push({id,x:facRx(id),y:facRy(id)})}return L}
function facDrops(){const pl=home.fac;if(!FACS[pl].care||!DB.me)return [];const s=NPS(),P=Math.floor(Date.now()/FDROP),L=[];for(let q=P;q<=P;q++){const id='fd'+pl+'_'+q;if(hash01(id)>=.25||s.d.includes(id)||PICKED.has(id))continue;L.push({id,houseId:home.id,fl:1,x:facRx(id),y:facRy(id),amt:facAmt(id),gold:false,_st:home.fl})}return L}
function facPooped(ids){const s=NPS();s.c=s.c.concat(ids).slice(-160);save()}
function facMess(){const f=home.fl;f.querySelectorAll(':scope>.poop,:scope>.gift').forEach(x=>x.remove());
  facPoops().forEach((p,i)=>{const lp=facLitPos(i);if(lp)Object.assign(p,lp);const el=document.createElement('button');el.className='poop';el.dataset.id=p.id;el.innerHTML='<img src="assets/home/poop.webp" alt="">';el.setAttribute('aria-label','清便便');Object.assign(el.style,hp(p.x,p.y),{zIndex:3000+(p.z||Math.round(p.y))},lp?{width:`calc(${(p.w/HPW*100).toFixed(2)}% + 20px)`,marginTop:'10px'}:{});
    el.onclick=e=>{e.stopPropagation();if(FDE||!needMe())return;sfx('sweep');fx('✨',p.x,p.y-40);el.remove();facPooped([p.id]);toast('你清了便便，這裡變乾淨了');earn('poop')};f.appendChild(el)});
  facDrops().forEach(d=>{const el=document.createElement('button');el.className='gift coin';el.innerHTML='<span class="ii toyi"><img src="assets/ui/money_bag.webp" alt=""></span>';el.setAttribute('aria-label','錢袋');Object.assign(el.style,hp(d.x,d.y),{zIndex:3500+Math.round(d.y)});el.onclick=e=>{e.stopPropagation();if(!FDE)pickCoin(d,el)};f.appendChild(el)})}
function facSweep(){if(!needMe()||!home||!home.fac)return;const L=[...home.fl.querySelectorAll(':scope>.poop')];if(!L.length)return toast('地上很乾淨，沒有便便');
  const br=document.createElement('div');br.className='broom';br.textContent='🧹';Object.assign(br.style,{left:(facMid()/HPW*100-12)+'%',top:'80%'});home.fl.appendChild(br);setTimeout(()=>br.remove(),1300);sfx('sweep');facPooped(L.map(x=>x.dataset.id));
  setTimeout(()=>{L.forEach(x=>x.remove());L.forEach(()=>earn('poop'));toast(`掃乾淨了！清了 ${L.length} 坨便便`)},700)}
// 餵飯：在這裡玩的毛孩都可以吃（真的有吃飽，送到小島記在那隻毛孩身上）
function facBowl(){const f=home.fl,o=f.querySelector(':scope>.bowl');if(o)o.remove();if(!home.bowl)return;const el=document.createElement('div');el.className='bowl';el.innerHTML=`<img src="assets/home/bowl_${home.bowl.empty?'empty':'full'}.webp" alt="">`;Object.assign(el.style,hp(BOWL.x,BOWL.y),{zIndex:Math.round(BOWL.y)});f.appendChild(el)}
function facFeed(){if(!needMe()||!home||!home.fac)return;const R=home.pets.filter(r=>r.el&&pet(r.id));if(!R.length)return toast('現在沒有毛孩在這裡，先帶毛孩來遛遛吧');if(home.bowl)return toast('碗裡還有飯喔，等牠們吃完');
  const H=R.filter(r=>fullness(pet(r.id))<80);if(!H.length)return toast('大家都吃飽飽了～');const me=home,now=Date.now(),day=todayTW(),by={};
  Object.assign(BOWL,{x:facMid(),y:FLOOR.y1-25});home.bowl={empty:false};facBowl();
  H.forEach((r,i)=>{facWake(r);if(r.tp)hTpEnd(r);const p=pet(r.id);if(r.hs<.995){r.revive=true;r.keepS=r.hs}r.ask=0;r.soc=now+9000;r.tx=clamp(BOWL.x+(i%2?70:-70)*(1+Math.floor(i/2)),FLOOR.x0,FLOOR.x1);r.ty=BOWL.y-10;r.state='walk';r.goal='eat';r.fast=Math.abs(r.x-BOWL.x)>500;r.anim=null;r.pz=null;
    plAdd(p,2);p.lastFed=now;p.meals=(p.mealDay===day?(+p.meals||0):0)+1;p.mealDay=day;FED[p.id]={t:now,v:now,m:p.meals,d:day};(by[p.houseId]=by[p.houseId]||[]).push(p.id)});
  setTimeout(()=>{if(home===me&&home.bowl){home.bowl.empty=true;facBowl()}},5200);setTimeout(()=>{if(home===me){home.bowl=null;facBowl()}},8000);
  for(const hid in by)call('feedPets',{playerId:DB.me.id,houseId:hid,petIds:by[hid]},true).catch(()=>{});
  toast(`你餵了 ${H.map(r=>pet(r.id).name).join('、')} 🍖`);earn('feed')}
setInterval(()=>{if(home&&home.fac&&!document.hidden&&!FDE&&$('#modal').classList.contains('hidden'))facSync()},60000);
// ---- 右側選單、下方列（跟去島民家同一排按鈕、同樣高低大小；CSS 一起用 #homewrap 那幾條）----
function facUI(v,pl,btns){if(window.MH)MH.close();v.classList.add('fac');v.dataset.fac=pl;document.querySelectorAll('#ctools').forEach(x=>x.remove());
  if(!v.querySelector('.cam')){const c=v.querySelector('.cpad'),b=document.createElement('button');b.className='pill cam';b.setAttribute('aria-label','拍照');b.textContent='📷';b.onclick=takePhoto;c?c.replaceWith(b):v.querySelector('.chead').appendChild(b)}
  const ct=document.createElement('div');ct.className='famtools ctools';ct.id='ctools';
  btns.filter(Boolean).forEach(([k,id,html,fn])=>{const b=document.createElement('button');b.className='act '+k;b.id=id;b.innerHTML=html;b.onclick=e=>{e.stopPropagation();fn()};ct.appendChild(b)});
  if(ONLINE){const n=jobOpen(pl).length,b=document.createElement('button');b.className='act jobbtn kD';b.innerHTML=`📇 徵才${n?`<i class="jdot">${n}</i>`:''}`;b.onclick=()=>jobBoard(pl);ct.appendChild(b)}
  if(adminPw()&&NPC0[pl]){const b=document.createElement('button');b.className='act kE';b.id='facnpc';b.innerHTML='⚙️ NPC 設定';b.onclick=e=>{e.stopPropagation();npcAdmin(facHid(pl))};ct.appendChild(b)}
  v.appendChild(ct);if(FDE&&FDE.pl===pl)ct.style.display='none';
  if(!v.querySelector('.fbot')){const fb=document.createElement('div');fb.className='fbot';v.appendChild(fb)}
  facBot(v,pl);facStart(v,pl);return ct}
function facBot(v,pl){const fb=v.querySelector('.fbot');if(!fb)return;const ad=!!adminPw(),c=FACS[pl];fb.classList.toggle('ed',!!(FDE&&FDE.pl===pl));
  if(FDE&&FDE.pl===pl){fb.innerHTML='<div class="actions hbar fedb"></div>';facEdBar(fb.firstChild);return}
  fb.innerHTML=`<div class="actions hbar">${c.care?'<button class="act ffeed">🍖 餵飯</button>':''}<button class="act fwalk">🦮 遛遛</button>${c.care?'<button class="act fsweep">🧹 打掃</button>':''}${ad?'<button class="act fdec"><span class="ii ic"><img src="assets/item/z4_01.webp" alt=""></span>佈置</button>':''}</div>
    <div class="hrow hbar"><button class="circle sndb noic" aria-label="音效開關"></button><button class="circle musb noic" aria-label="音樂開關"></button><button class="hud hudH hudF noic" aria-label="等級與金幣"></button><button class="circle qquick noic fqb" aria-label="委託板"><img src="assets/icon/tasks.webp?v=622" alt=""><span class="badge"></span></button><button class="circle gohome noic fgo" aria-label="回我家"><img src="assets/icon/home.webp?v=622" alt=""></button></div>`;
  const q=s=>fb.querySelector(s);
  q('.fwalk').onclick=()=>walkForm(facHid(pl));if(q('.ffeed'))q('.ffeed').onclick=facFeed;if(q('.fsweep'))q('.fsweep').onclick=facSweep;if(q('.fdec'))q('.fdec').onclick=()=>pl==='arcade'?arcEdOn():facEdOn(pl);
  q('.sndb').onclick=e=>{e.stopPropagation();sndOn=!sndOn;avSave('snd',sndOn);updSndBtns();toast(sndOn?'音效打開了 🔊':'音效關掉了 🔇');if(sndOn)sfx('tap')};
  q('.musb').onclick=e=>{e.stopPropagation();musOn=!musOn;bgmUnlocked=true;avSave('mus',musOn);updMusBtns();toast(musOn?'音樂打開了 🎵':'音樂關掉了')};
  q('.hudF').onclick=()=>{if(DB.me)missionsSheet()};q('.fqb').onclick=()=>questBoard();
  q('.fgo').onclick=()=>{const mh=myHouse();if(!mh)return toast('要先有自己的家喔');openHome(mh.id)};
  q('.fgo').style.visibility=DB.me&&myHouse()?'':'hidden';
  updSndBtns();updMusBtns();updHud();qQuick()}
// ---- 🧸 島主佈置 ----
// v8.22：店家一定有貓砂盆（便便大在裡面）。島主佈置裡沒有的話自動放一個，佈置時可以移動、換大小；放了別款，這個就不出現
const FLIT={center:['lt_12',150,1240,1.6],shop:['lt_14',985,1000,1.4],pshop:['lt_10',150,1240,1.6],deco:['lt_15',150,1240,1.6]},isLitF=k=>/^(lt_\d+|n_litter|z3_50|z6_55|z6_56)$/.test(k);
const facLayList=pl=>{const L=(pl==='shop'?shopLayList():((DB.facLay||{})[pl]||[]).map(o=>Object.assign({},o))).map(o=>(o&&o.k&&window.MH&&(o.k=MH.cvBase(o.k)),o)),d=FLIT[pl];if(d&&ITEMS[d[0]]&&(DB.synced||!!(pl==='shop'?DB.shopLay:DB.facLay))&&!L.some(o=>isLitF(o.k))){const w=120*d[3],H=FACS[pl].w,B=L.filter(o=>!facMt(o)&&!facFlat(o.k)&&o.y>d[2]-170);let x=d[1],b=-1e9;
  for(let k=0;k<H;k+=20)for(const q of k?[d[1]+k,d[1]-k]:[d[1]]){if(q<w/2+25||q>H-w/2-25)continue;const g=Math.min(20,...B.map(o=>Math.abs(o.x-q)-(w+facBase(pl,o.k)*o.s)/2));if(g>b){b=g;x=q}}
  L.push({id:'litbox',k:d[0],x,y:d[2],s:d[3],m:0,z:0,f:0})}return L};
// 便便放進貓砂盆：好幾個盆子就輪流放；位置照每款砂子的地方（mansion.js LTS）
function facLitPos(i){const pl=home.fac,u=facU(pl),LT=facLayList(pl).filter(o=>isLitF(o.k)&&!o.m);if(!LT.length)return null;const o=LT[i%LT.length],j=Math.floor(i/LT.length),q=(window.MH&&MH.LTS&&MH.LTS[o.k])||[.5,.62,.2],w=facBase(pl,o.k)*o.s*u,h=w/((window.MH&&MH.D.AR[o.k])||1.1),cx=o.f?1-q[0]:q[0];
  return {x:o.x*u+(cx-.5+[0,-1,1,0][j%4]*q[2])*w,y:o.y*u-h*(1-q[1])-(j%4===3?h*.14:j?h*.03:0),z:facZ(pl,o)+1+(j%4===3?0:1),w:w*.27}}
const facMt=o=>o.m?'w':window.MH&&MH.mountOf&&ITEMS[o.k]?MH.mountOf(o.k)||'':'';   // w＝掛牆、c＝天花板
const facFlat=k=>!!((ITEMS[k]||{}).flat||(window.MH&&MH.D.FLAT[k]));
const facSrc=o=>SHOP_IMGS[o.k]||(window.MH&&MH.D.AR[o.k]?MH.img(o.k):/^cab_/.test(o.k)&&window.MH?MH.img(o.k):itemSrc(o.k));
const facBase=(pl,k)=>pl==='shop'?(SHOP_BASE[k]||120):120;
const facZ=(pl,o)=>{const u=facU(pl);return facFlat(o.k)?2+(o.z||0):facMt(o)==='w'?3+(o.z||0):Math.round(o.y*u)+(o.z||0)};
function facImg(o){const k=o.k,f=o.f?'scaleX(-1)':'';if(/^wn_/.test(k)){const n=isNight()?'n':'d',m=`url(assets/mh/${k}_wm.png)`;return `<span class="fwn"${f?` style="transform:${f}"`:''}><i style="background-image:url(assets/mh/v01${n}.webp);-webkit-mask-image:${m};mask-image:${m}"></i><img src="${esc(facSrc(o))}" alt=""></span>`}
  const t=(window.MH&&MH.D.FLAT[k]&&/^rug_/.test(k)?'perspective(320px) rotateX(56deg) ':'')+f;return `<img src="${esc(facSrc(o))}" alt="" onerror="imgRetry&&imgRetry(this)"${t?` style="transform:${t};transform-origin:50% 100%"`:''}>`}
function facLayDraw(){if(!home||!home.fac)return;const pl=home.fac,f=home.fl,st=f.parentElement,u=facU(pl),ed=!!(FDE&&FDE.pl===pl),L=ed?FDE.list:facLayList(pl);home.pets.forEach(r=>{if(r.tp)hTpEnd(r)});
  f.classList.toggle('ed',ed);f.querySelectorAll(':scope>.fdeco,:scope>.sv,:scope>#shopwant').forEach(x=>x.remove());if(!ed)home.ls=JSON.stringify(L);
  home.tl=L.filter(o=>ITEMS[o.k]).map(o=>{const y=o.y*u,t={id:o.id,item:o.k,x:o.x*u,y};if(facMt(o)||y<FLOOR.y0-110)t.w=0;return t});
  if(pl==='shop')shopDraw(f,L,ed);
  L.forEach(o=>{if(!ITEMS[o.k])return;const el=document.createElement('div');el.className='fdeco'+(ed?' ed':'')+(ed&&FDE.sel===o.id?' sel':'');el.dataset.id=el.dataset.tid=o.id;el.innerHTML=facImg(o);
    Object.assign(el.style,facPos(pl,o.x,o.y),{width:(facBase(pl,o.k)*o.s/FACS[pl].w*100)+'%',zIndex:facZ(pl,o)});f.appendChild(el);if(!ed)el.onclick=e=>facTapToy(e,el,o)});
  if(ed)f.querySelectorAll(':scope>.fdeco,:scope>.sv').forEach(el=>facDrag(el,L.find(o=>o.id===el.dataset.id),st,pl))}
function facTapToy(e,el,o){const t=home.tl.find(x=>x.id===o.id);if(!t)return;e.stopPropagation();const kk=hTpKindT(t),fc=el.firstElementChild,hop=big=>{tpTap(fc,t.item,big);const s=toySnd(t.item);if(s)sfx(s)};
  if(kk){const sm=kk==='carry'||kk==='poke',go=hTpCall(t,kk);if(sm||go){if(!/^(rug|fly|nap)$/.test(kk))hop(kk==='poke')}else if(!toyPlay(el,t.item)&&kk!=='rug')hop()}else{toyPlay(el,t.item);if(t.w==null&&(ITEMS[t.item].cat==='toy'||isScrK(t.item)||toyKind(t.item)==='soft'))hToyCall(t)}}
function facDrag(el,o,st,pl){if(!o)return;const c=FACS[pl];el.onpointerdown=e=>{e.preventDefault();e.stopPropagation();FDE.sel=o.id;if(ARCED)ARCED.sel=null;st.querySelectorAll('.fdeco,.sv,.arcm').forEach(x=>x.classList.toggle('sel',x===el));facBot(facV(pl),pl);
  const r=st.getBoundingClientRect(),x0=o.x,y0=o.y,sx=e.clientX,sy=e.clientY;el.setPointerCapture&&el.setPointerCapture(e.pointerId);
  el.onpointermove=ev=>{o.x=Math.round(clamp(x0+(ev.clientX-sx)/r.width*c.w,0,c.w));o.y=Math.round(clamp(y0+(ev.clientY-sy)/r.height*c.h,40,c.h));Object.assign(el.style,facPos(pl,o.x,o.y),{zIndex:facZ(pl,o)});if(Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)>3)FDE.ch=1};
  el.onpointerup=el.onpointercancel=()=>{el.onpointermove=null}}}
function facEdOn(pl){if(!adminPw())return toast('只有島主可以佈置');FDE={pl,list:facLayList(pl),sel:null,ch:0};facEdRe();toast('拖曳移動，點一下選起來可以放大縮小')}
function facEdOff(){const pl=FDE&&FDE.pl;FDE=null;ARCED=null;if(pl==='arcade'){renderArcade();return facLayDraw()}const v=facV(pl);if(!v)return;const ct=v.querySelector('#ctools');if(ct)ct.style.display='';facBot(v,pl);facLayDraw();facSync()}
function facEdRe(){if(!FDE)return;if(FDE.pl==='arcade')renderArcade();const v=facV(FDE.pl);if(!v)return;const ct=v.querySelector('#ctools');if(ct)ct.style.display='none';facLayDraw();facBot(v,FDE.pl)}
function facEdBar(bx){const ui=(k,t)=>`<img class="mic" src="assets/mh/ui_${k}.webp" alt="">${t}`,pl=FDE.pl,ms=ARCED&&ARCED.sel,ds=FDE.list.find(o=>o.id===FDE.sel),any=ms||ds,fix=ds&&!ITEMS[ds.k],npc=ds&&SHOP_STF[ds.k],n9=pl==='shop',mt=ds&&facMt(ds),old=DB.facStaff===undefined,b=(id,t,on)=>`<button class="act" id="${id}"${on===false?' disabled':''}>${t}</button>`;
  bx.innerHTML=b('fe_add','＋ 加東西')+b('fe_sm',ui('zo','縮小'),!!any)+b('fe_bg',ui('zi','放大'),!!any)+b('fe_fl','↔ 翻面',!!ds&&!npc&&!(n9&&old))+(n9?b('fe_wl',ds&&ds.m?ui('d','落地'):'🖼 掛牆',!!ds&&!npc&&(!!ds.m||!mt)):'')+b('fe_fr',ui('u','往前'),!!ds)+b('fe_bk',ui('d','往後'),!!ds)+b('fe_rm',ms?'↺ 恢復':'🧺 收起',!!ms||!!ds&&!npc)+(NPC0[pl]?b('fe_np','👔 員工'):'')+b('fe_cn','✕ 取消')+b('fe_ok','✓ 存好');
  const $b=id=>bx.querySelector('#'+id),re=()=>{FDE.ch=1;facEdRe()};
  const sz=f=>{if(ms){const p=ARCED.p[ms];p.w=Math.round(clamp(p.w*f,60,420));ARCED.ch[ms]=1;return facEdRe()}if(!ds)return;const s0=ds.s,el=home.fl.querySelector(`[data-id="${ds.id}"]`),h0=el?el.offsetHeight/homeK()/facU(pl):0;ds.s=Math.round(clamp(ds.s*f,.2,n9&&old?3:4)*100)/100;
    if(h0&&mt)ds.y=Math.round(clamp(ds.y+h0*(ds.s/s0-1)*(mt==='c'?1:.5),40,FACS[pl].h));re()};   // 天花板的從上面長、掛牆的從中間長
  $b('fe_add').onclick=facPick;$b('fe_sm').onclick=()=>sz(1/1.12);$b('fe_bg').onclick=()=>sz(1.12);
  $b('fe_fl').onclick=()=>{ds.f=ds.f?0:1;re()};if($b('fe_wl'))$b('fe_wl').onclick=()=>{ds.m=ds.m?0:1;re()};
  $b('fe_fr').onclick=()=>{ds.z=clamp((ds.z||0)+10,-50,50);re()};$b('fe_bk').onclick=()=>{ds.z=clamp((ds.z||0)-10,-50,50);re()};
  $b('fe_rm').onclick=()=>{if(ms){const m=ARCM.find(x=>x[0]===ms);ARCED.p[ms]={x:m[2],y:m[3],w:m[4]};ARCED.ch[ms]='r';return facEdRe()}FDE.list=FDE.list.filter(o=>o!==ds);FDE.sel=null;re();if(fix)toast('收起來了，要放回來在「加東西」最前面')};
  if($b('fe_np'))$b('fe_np').onclick=()=>npcSheet(pl);
  $b('fe_cn').onclick=e=>{if(FDE.ch&&!armBtn(e.currentTarget,'不存？'))return;facEdOff()};
  $b('fe_ok').onclick=async e=>{const b=e.currentTarget;b.disabled=true;
    try{if(ARCED){let res=null;for(const k of Object.keys(ARCED.ch)){const p=ARCED.p[k];res=await adminCall('adminRoomPos',ARCED.ch[k]==='r'?{room:'arcm_'+k,reset:1}:{room:'arcm_'+k,board:[Math.round(p.x),Math.round(p.y),Math.round(p.w),0]})}if(res&&res.pos)applyRoomPos(res.pos)}
      if(FDE.ch){const v=FDE.list.map(o=>({id:o.id,k:o.k,x:Math.round(o.x),y:Math.round(o.y),s:o.s,m:o.m?1:0,z:o.z||0,f:o.f?1:0}));if(pl==='shop'){await adminCall('shopLay',{v});DB.shopLay=v;SHOPLAY_AT=Date.now()}else{const r=await adminCall('facLay',{place:pl,v});DB.facLay=r.facLay;FACLAY_AT=Date.now()}}
      facEdOff();toast('佈置存好了 ✨ 大家重新整理就會看到')}catch(x){b.disabled=false;toast('存不起來：'+(x.message||'網路有點慢'))}}}
// 加東西：一般的分類；新店裝多一排「豪宅專區」（上牆、天花板、家具都可以放）
let FPC='all';
function facPick(){const pl=FDE.pl,wide=!!FACS[pl].wide&&window.MH,have=new Set(FDE.list.map(o=>o.k)),fixed=pl==='shop'?Object.keys(SHOP_NAMEOF).filter(k=>!have.has(k)):[];
  const cats=()=>toyCatBar(FPC,'data-fc',wide?'':'');
  openModal(`<h3>🧸 加裝飾</h3><p class="lead">點一下放到畫面中間，再拖到想要的位置</p><input id="fpq" placeholder="打名字找，例如：燈、貓、植物" style="width:100%"><div id="fpcat">${cats()}</div><div id="fpg" class="shopgrid"></div><div class="row2"><button data-close>關閉</button></div>`);
  let N=60;const nm=id=>SHOP_NAMEOF[id]||(ITEMS[id]||{}).name||id,draw=more=>{N=more?N+60:60;const q=$('#fpq').value.trim(),base=Object.keys(ITEMS).filter(id=>{const it=ITEMS[id];return !it.off&&!it.honor&&(it.kind==='toy'||it.kind==='care')&&(wide||!it.mho)&&(q||toyCatOk(it,FPC))});
    const all=(FPC==='all'?fixed:[]).concat(base).filter(id=>!q||String(nm(id)).includes(q));
    $('#fpg').innerHTML=all.slice(0,N).map(id=>`<button class="spk" data-k="${esc(id)}"><img src="${esc(facSrc({k:id}))}" alt="" loading="lazy"><span>${esc(nm(id))}</span></button>`).join('')+(all.length>N?`<button class="shmore" data-fm="1">看更多（共 ${all.length} 樣）</button>`:'')||'<div class="locked">找不到</div>'};
  draw();$('#fpq').oninput=()=>draw();
  $('#fpcat').onclick=e=>{const b=e.target.closest('[data-fc]');if(!b)return;FPC=b.dataset.fc;const sl=[...document.querySelectorAll('#fpcat .tcats')].map(x=>x.scrollLeft);$('#fpcat').innerHTML=cats();document.querySelectorAll('#fpcat .tcats').forEach((x,i)=>x.scrollLeft=sl[i]||0);draw()};
  $('#fpg').onclick=e=>{if(e.target.closest('[data-fm]'))return draw(true);const b=e.target.closest('[data-k]');if(!b||!FDE)return;const k=b.dataset.k,id=ITEMS[k]?'d'+Math.random().toString(36).slice(2,9):k,c=FACS[pl],o={id,k,x:Math.round(facMid()/facU(pl)),y:Math.round(c.h*.93),s:1,m:0,z:0,f:0};
    if(pl==='shop'&&ITEMS[k]&&window.MH){const w=MH.szOf(k),mt=MH.mountOf(k),h=w/MH.ar(k);o.s=Math.round(clamp(w*(mt?1:1.15)/120,.2,3)*100)/100;if(mt==='c')o.y=Math.round(h);else if(mt==='w')o.y=Math.round(330+h/2)}
    FDE.list.push(o);FDE.sel=id;if(ARCED)ARCED.sel=null;FDE.ch=1;closeModal();facEdRe()}}
// ---- 👔 員工＝NPC（v8.17：島民當店長、頭銜、授權佈置都取消）：島主可以改名字、角色圖、會說的話。存後端 v132 facStaff（meta facstaff）----
const NPC0={shop:[{id:'mgr',name:'阿蚪店長',img:'assets/shop2/npc_mgr_stand.webp',img2:'assets/shop2/npc_mgr_stand.webp',wk:'assets/shop2/npc_mgr',about:''},{id:'clerk',name:'皮炎店員',img:'assets/shop2/npc_clerk_stand.webp',img2:'assets/shop2/npc_clerk_stand.webp',wk:'assets/shop2/npc_clerk',about:''},{id:'veg',name:'菜叔',img:'assets/shop2/npc_veg_stand.webp',img2:'assets/shop2/npc_veg_stand.webp',wk:'assets/shop2/npc_veg',about:''}],
  center:CENTER_STAFF0,pshop:[{id:'miffy',name:'Miffy',img:'assets/shop2/npc_pclerk_stand.webp',img2:'assets/shop2/npc_pclerk_sitc.webp',wk:'assets/shop2/npc_pclerk',about:''}],deco:[{id:'jessica',name:'Jessica',img:'assets/shop2/npc_dclerk_stand.webp',img2:'assets/shop2/npc_dclerk_sitc.webp',wk:'assets/shop2/npc_dclerk',about:''}]};
function npcList(pl){const S=(DB.facStaff||{})[pl]||(pl==='center'&&DB.center&&DB.center.staff)||[],mk=(b,o)=>o?Object.assign({},b,{id:o.id||b.id,name:o.name||b.name,about:o.about||''},o.img&&o.img!==b.img?npcCus(o):{}):b;
  if(pl==='center')return S.length?S.slice(0,CENTER_STAFF_MAX).map(o=>mk(CENTER_STAFF0[0],o)):CENTER_STAFF0;return NPC0[pl].map(b=>mk(b,S.find(o=>o.id===b.id)))}
const npcLines=(s,def)=>{const own=String(s.about||'').split('\n').map(x=>x.trim()).filter(Boolean),L=own.length&&Math.random()<.6?own:def;return L[Math.floor(Math.random()*L.length)]};
function npcRedraw(pl){if(pl==='center'&&$('#centerv')&&$('#centerv').dataset.fac==='center')renderCenterStaff();else if(home&&home.fac===pl){if(pl==='shop')facLayDraw();else{const el=cEls[0],s=npcList(pl)[0];if(el){el.dataset.stand=s.img;s.wk?el.dataset.wk=s.wk:delete el.dataset.wk;el.querySelector('img').src=s.img;el.querySelector('.snm').textContent=s.name}}}}
function npcSheet(pl){if(!adminPw())return;const L=npcList(pl),ct=pl==='center';openModal(`<h3>👔 ${FACN[pl]}的員工</h3><p class="lead">可以改名字、角色圖、會說的話，存了大家都會看到</p>
  ${L.map((s,i)=>`<div class="frow"><span><img src="${esc(s.img)}" alt="" style="width:40px;height:48px;object-fit:contain;vertical-align:middle"> <b>${esc(s.name)}</b></span><span><button class="mini" data-np="${i}">編輯</button>${ct&&L.length>1?` <button class="mini" data-nx="${i}">移除</button>`:''}</span></div>`).join('')}
  <div class="row2">${ct&&L.length<CENTER_STAFF_MAX?'<button id="npadd">＋ 新增</button>':''}<button data-close class="primary">關閉</button></div>`);
  const S=$('#sheet');S.querySelectorAll('[data-np]').forEach(b=>b.onclick=()=>npcForm(pl,+b.dataset.np));S.querySelectorAll('[data-nx]').forEach(b=>b.onclick=async e=>{if(!armBtn(e.currentTarget,'確定移除？'))return;if(await npcSave(pl,L.filter((x,j)=>j!==+b.dataset.nx)))npcSheet(pl)});if($('#npadd'))$('#npadd').onclick=()=>npcForm(pl,-1)}
async function npcSave(pl,L){if(DB.facStaff===undefined&&ONLINE){toast('要先更新後端 v132 才能改員工');return false}try{const r=await adminCall('facStaff',{place:pl,staff:L.map(s=>({id:s.id,name:s.name,img:s.img,img2:s.raw2||s.img2,about:s.about}))});DB.facStaff=r.facStaff;npcRedraw(pl);toast('員工存好了');return true}catch(e){toast(e.message);return false}}

function npcForm(pl,i){const L=npcList(pl).map(x=>Object.assign({},x)),isNew=i<0,D0=pl==='center'?CENTER_STAFF0[0]:NPC0[pl][i],st=isNew?{id:'c'+uid().slice(0,6),name:'',img:D0.img,img2:D0.img2,about:''}:L[i];
  const pv=(k,t)=>`<div class="photo" style="margin-top:8px"><div class="pv check" id="npp${k}"><img src="${esc(k===1?st.img:st.img2||st.img)}" alt=""></div><div class="info" id="npi${k}">${t}<div class="btns"><label>⬆️ 上傳<input type="file" accept="image/*" id="npf${k}" hidden></label></div></div></div>`;
  openModal(`<h3>${isNew?'＋ 新增員工':'✏️ 編輯 '+esc(st.name)}</h3>${fld('npn','名字',`<input id="npn" maxlength="8" value="${esc(st.name)}">`)}
    ${fld('npa','會說的話',`<textarea id="npa" rows="3" maxlength="90" placeholder="一行一句，最多 3 句">${esc(st.about||'')}</textarea>`,'沒填的話會說預設的招呼語')}
    <div class="field"><div class="flabel">角色圖（一張畫 6 格：走路 4、站著、坐著打招呼）</div><details><summary>看畫圖指令（自己在［］裡補長相、穿著）</summary><div class="cpbox">${esc(PROMPT_NPC6)}</div><div class="row2"><button id="npcp">📋 複製指令</button></div></details>
      <div class="s6pv" id="np6">${(st.raw2?(stripFr(st.raw2)||[st.img]):[st.img,st.img2||st.img]).map(u=>`<img src="${esc(u)}" alt="">`).join('')}</div>
      <label class="mimg" style="display:block;text-align:center"><input type="file" accept="image/*" id="np6f" hidden><span id="np6l">⬆️ 上傳 6 格圖（透明背景，綠底也會自動去背、自動切開）</span></label><div class="row2"><button id="npdef">↺ 換回原本的圖</button></div></div>
    <div class="err" id="nperr"></div><div class="row2 sticky"><button id="npback">返回</button><button class="primary" id="npok">儲存</button></div>`);
  $('#npback').onclick=()=>npcSheet(pl);
  const up=k=>async e=>{const f=e.target.files[0];if(!f)return;const info=$('#npi'+k).firstChild;info.textContent='處理中…';try{const r=await makeBody(f);st[k===1?'img':'img2']=r.url;if(k===1&&st.img2===D0.img2){st.img2='';$('#npp2').innerHTML=`<img src="${r.url}" alt="">`}$('#npp'+k).innerHTML=`<img src="${r.url}" alt="">`;info.textContent=r.mode==='green'?'已去掉綠色背景':r.mode==='alpha'?'透明背景':'這好像不是綠底圖，會帶著一塊方框'}catch(x){info.textContent='這張圖讀不了，換一張試試'}};
  $('#npcp').onclick=()=>cpTxt(PROMPT_NPC6);
  $('#np6f').onchange=async e=>{const f=e.target.files[0];if(!f)return;$('#np6l').textContent='切圖中…';try{const r=await npc6Cut(f);st.img=r.stand;st.img2=r.strip;st.s6=1;delete st.raw2;$('#np6').innerHTML=r.pv.map(u=>`<img src="${u}" alt="">`).join('');$('#np6l').textContent='⬆️ 換一張'}catch(x){$('#np6l').textContent=(x.message||'這張圖切不出來')+'，換一張試試'}};
  $('#npdef').onclick=()=>{st.img=D0.img;st.img2=D0.img2;st.s6=0;delete st.raw2;$('#np6').innerHTML=[st.img,st.img2].map(u=>`<img src="${esc(u)}" alt="">`).join('')};
  $('#npok').onclick=async e=>{const name=$('#npn').value.trim();if(!name)return $('#nperr').textContent='幫他取個名字';const b=e.target;b.disabled=true;
    try{st.name=name;if(st.raw2)st.img2=st.raw2;st.about=$('#npa').value.split('\n').map(x=>x.trim()).filter(Boolean).slice(0,3).join('\n');if(ONLINE)for(const k of ['img','img2'])if(String(st[k]||'').startsWith('data:')){b.textContent='上傳圖片…';st[k]=(await call('upload',Object.assign(cred(),{dataUrl:st[k]}))).url+(k==='img2'&&st.s6?'#s6':'')}
      if(await npcSave(pl,isNew?L.concat([st]):L.map((x,j)=>j===i?st:x)))return npcSheet(pl)}catch(x){$('#nperr').textContent=x.message}b.disabled=false;b.textContent='儲存'}}
// ---- 🛍️ 毛二街（新店裝）：場景圖 1500×1024；櫃檯、攤位、三位員工都是佈置清單裡的東西（後端 shopLay）----
const SHOP_IMGS={counter:'assets/shop2/shop_counter.webp',bb:'assets/shop2/shop_blindbox.webp',cons:'assets/shop2/shop_consign.webp',clr:'assets/shop2/shop_clearance.webp',mao2:'assets/shop2/shop_mao2.webp',veg:'assets/shop2/shop_veg.webp'};
const SHOP_NAMEOF={counter:'櫃檯',bb:'盲盒櫃',cons:'公仔寄賣',clr:'出清區',mao2:'二手選物攤',veg:'菜叔蔬果車'};
const SHOP_BASE={counter:205,bb:84,cons:91,clr:87,mao2:91,veg:113};   // 寬（1500 寬座標）
const SHOP_STF={mgr:[265,0],clerk:[235,1],vegman:[240,2]};           // 站姿高度、第幾位員工（同 NPC0.shop）
const SHOP_DEF=[['counter',250],['bb',470],['cons',600],['clr',720],['mao2',860],['veg',1030],['mgr',360,950],['clerk',560,950],['vegman',1210,950]].map(([k,x,y])=>({id:k,k,x,y:y||930,s:1,m:0,z:0}));
let SHOPLAY_AT=0,shopEls=[];   // SHOPLAY_AT：島主剛存好的佈置，之後才開始的同步不蓋掉
function shopLayList(){return (Array.isArray(DB.shopLay)&&DB.shopLay.length?DB.shopLay:SHOP_DEF).map(o=>Object.assign({},o))}
const SHOP_SAY=['歡迎光臨毛二街！','今天有新貨喔～','用不到的玩具可以拿來賣','撿便宜要趁早！','這件超划算的啦','收購、賣出都是半價喔'],VEG_SAY=['新鮮蔬菜剛到喔！','要買種子跟肥料找我～','菜收來是半價的，記得喔','早上澆水，中午就長大！','今天的番茄超甜的！'];
function openShop2(){const s=house(SHOP_ID);if(!s)return toast('毛二街還在裝潢中');if(home&&!home.fac)$('#back').click();sfx&&sfx('tap');facEnd();let v=$('#centerv');if(v)v.remove();v=document.createElement('div');v.id='centerv';v.className='centerv wide';
  v.innerHTML=`<div class="chead"><button class="pill" id="cback"><img class="mic" src="assets/icon/island.webp?v=622" alt="">小島</button><div class="ctitle">毛二街<small>${esc(s.motto||'二手好物・撿便宜')}</small></div><span class="cpad"></span></div>
    <div class="cwrap"><div class="cstage" id="cstage"><img class="cbg" src="assets/shop2/shop2_bg.webp" alt=""></div></div>`;
  document.body.appendChild(v);cEls=[];
  const im=(u,t)=>`<img class="mic" src="${u}" alt="">${t}`;
  facUI(v,'shop',[['kA','fsbuy','🛍️ 二手選物',()=>tradeSheet('buy')],['kA','fsclr',im('assets/home/clr_basket_full.webp','特價出清'),clrSheet],['kB','fsbb','🎁 抽盲盒',bbShop],['kB','fsxc','🔄 公仔交換',()=>xcSheet()],['kB','fscons',im('assets/icon/tag.webp?v=622','公仔寄賣'),()=>consSheet()],['kC','fsveg',im('assets/icon/vegsell.webp','賣菜'),()=>vegSheet('crop')]]);
  $('#cback').onclick=closeCenter;xcSync();setTimeout(consAsk,1200);setTimeout(shopRestockMaybe,500);setTimeout(wantRollMaybe,900);
  if(DB.me){const L=s.visits&&s.visits.day===todayTW()?s.visits.list:[];s.visits={day:todayTW(),list:L.filter(x=>x.id!==DB.me.id).concat({id:DB.me.id,nick:DB.me.nick,at:Date.now()})};call('visit',{playerId:DB.me.id,houseId:SHOP_ID},true).catch(()=>{});visitReward(SHOP_ID)}
  if(ONLINE){sync(true);pingWhere()}}
function releaseShopStaff(){
  shopEls.forEach(el=>{clearTimeout(el._t);clearTimeout(el._walkTimer)});
  shopEls=[];
}
function shopDraw(f,L,ed){releaseShopStaff();const N=npcList('shop');
  L.forEach(o=>{const st=SHOP_STF[o.k];if(!st&&(!SHOP_IMGS[o.k]||ITEMS[o.k]))return;const b=document.createElement('button');b.className='sv noic'+(st?' staff':'')+(ed&&FDE.sel===o.id?' sel':'');b.dataset.id=o.id;
    if(st){const s=N[st[1]];if(s.wk)b.dataset.wk=s.wk;b.dataset.stand=s.img;b.innerHTML=`<img src="${esc(s.img)}" alt=""><span class="snm">${esc(s.name)}</span>`;b.style.height=(st[0]*o.s/1024*100)+'%';b._o=o;shopEls[st[1]]=b}
    else{b.innerHTML=`<img src="${SHOP_IMGS[o.k]}" alt=""${o.f?' style="transform:scaleX(-1)"':''}>`;b.style.width=(SHOP_BASE[o.k]*o.s/1500*100)+'%';b.setAttribute('aria-label',SHOP_NAMEOF[o.k])}
    Object.assign(b.style,facPos('shop',o.x,o.y),{zIndex:facZ('shop',o)});
    if(!ed)b.onclick=e=>{e.stopPropagation();if(st)return shopNpcTap(st[1]);({counter:()=>shopNpcTap(0),bb:bbShop,cons:()=>consSheet(),clr:clrSheet,mao2:()=>tradeSheet('buy'),veg:()=>vegSheet('crop')})[o.k]()};f.appendChild(b)});
  const w=document.createElement('div');w.id='shopwant';w.className='board wantb one';f.appendChild(w);home.ws='';shopFresh()}
function shopFresh(){const b=$('#shopwant'),s=house(SHOP_ID);if(!b||!s)return;const k=JSON.stringify(wantList(s));if(home&&home.ws===k&&b.firstChild)return;if(home)home.ws=k;wantBoard(b,s)}
function shopNpcSay(i,t){const el=shopEls[i];if(el&&el.isConnected)psBub(el,t||npcLines(npcList('shop')[i],i===2?VEG_SAY:SHOP_SAY))}
function shopNpcTap(i){const s=npcList('shop')[i],el=shopEls[i];if(el&&s.img2){const im=el.querySelector('img');el.dataset.wave='1';im.src=s.img2;clearTimeout(el._t);el._t=setTimeout(()=>{delete el.dataset.wave;if(im.isConnected)im.src=s.img},2600)}shopNpcSay(i);if(i===2)vegSheet('crop')}
// 員工在店裡走來走去、偶爾講話（第 1 位在櫃檯附近來回）
function shopStaffWalk(){if(!home||home.fac!=='shop'||FDE||document.hidden)return;shopEls.forEach((el,i)=>{if(!el||!el.isConnected||el._busy||el.dataset.wave||Math.random()<.45)return;const P=el._o,cx=el._x==null?P.x:el._x,cy=el._y==null?P.y:el._y;let tx,ty;
  if(el._away&&Math.random()<.6){tx=P.x;ty=P.y;el._away=0}else if(i===0){tx=clamp(P.x+(Math.random()*2-1)*140,60,1440);ty=P.y;el._away=1}else{tx=120+Math.random()*1260;ty=Math.min(985,P.y+Math.random()*40);el._away=1}
  const d=Math.hypot(tx-cx,ty-cy);if(d<30)return;const dur=d/110;el._busy=1;el._x=tx;el._y=ty;el.classList.toggle('flip',tx<cx);el.classList.add('walking');el.style.transition=`left ${dur}s linear,top ${dur}s linear`;Object.assign(el.style,facPos('shop',tx,ty),{zIndex:Math.round(ty*facU('shop'))});
  el._walkTimer=setTimeout(()=>{el._busy=0;el.classList.remove('walking');if(!el._away)el.classList.remove('flip')},dur*1000)})}
setInterval(()=>{if(home&&home.fac==='shop'&&!FDE&&!document.hidden&&$('#modal').classList.contains('hidden')&&Math.random()<.35)shopNpcSay(Math.floor(Math.random()*3))},8000);
// 🐾 毛孩圖鑑（島民中心）：每一家的家長名字＋每隻毛孩的全身照和名字
function petBook(){const H=DB.houses.filter(h=>!isSpecialH(h)&&petsOf(h.id).length).sort((a,b)=>petsOf(b.id).length-petsOf(a.id).length||String(a.name).localeCompare(b.name,'zh-Hant'));
  const n=H.reduce((a,h)=>a+petsOf(h.id).length,0);
  openModal(`<div style="text-align:center"><img src="assets/icon/paws.webp?v=622" alt="" style="width:84px"><h3>毛孩圖鑑</h3><p class="lead">島上一共 ${H.length} 個家、${n} 隻毛孩</p></div>
    <div class="pbk">${H.map(h=>{const M=membersOf(h.id).map(m=>esc(m.nick)).filter(Boolean);return `<div class="pbf"><div class="pbh"><b>${esc(h.name)}</b><small>家長：${M.length?M.join('、'):'（還沒有人）'}</small></div>
      <div class="pbg">${petsOf(h.id).map(p=>`<button class="pbp" data-pid="${p.id}"><span class="pbi"><img src="${esc(petBody(p))}" alt="" loading="lazy"></span><span class="pbn">${esc(p.name)}</span></button>`).join('')}</div></div>`}).join('')||'<div class="locked">島上還沒有毛孩</div>'}</div>
    <div class="row2"><button data-close class="primary">好</button></div>`);
  $('#sheet').querySelectorAll('[data-pid]').forEach(b=>b.onclick=()=>idCard(b.dataset.pid))}
// 🎯 今日挑戰（玩個毛右邊）
const acMach=c=>c[2]==='tidy'?'assets/arcade/tidy_machine.webp':`assets/arcade/arc_${c[2]}.webp`;   // v8.38：上面大圖＝今天挑戰的那台機台
function acSheet(){openModal(`<div style="text-align:center"><img src="${acMach(ACH[acGet().i]||ACH[0])}" alt="" style="width:100px;max-height:120px;object-fit:contain"><h3>今日挑戰</h3></div>${acBody()}<div class="row2" style="margin-top:12px"><button data-close>關閉</button></div>`);
  const g=$('#acgo');if(g)g.onclick=()=>{const a=acGet(),c=ACH[a.i],m=ARCM.find(x=>x[0]===c[2]);if(!m)return;closeModal();m[6]()}}

function sceneOpen(id,title,sub,bg,back){let v=$('#'+id);if(v)v.remove();v=document.createElement('div');v.id=id;v.className='centerv scene';
  v.innerHTML=`<div class="chead"><button class="pill" data-back>${back||'← 回去'}</button><div class="ctitle"><span class="ct1">${title}</span><small>${sub||''}</small></div><span class="cpad"></span></div>
    <div class="cwrap"><div class="cstage"><img class="cbg" src="${bg}" alt=""></div></div><div class="cbtns"></div>`;
  document.body.appendChild(v);v.querySelector('[data-back]').onclick=()=>{if(home&&home.fac){facEnd();FDE=null;ARCED=null}v.remove();if(home&&!$('#home').classList.contains('hidden'))openHome(home.id,true)};return v}
const stageXY=(st,e)=>{const r=st.getBoundingClientRect();return {x:(e.clientX-r.left)/r.width*RW,y:(e.clientY-r.top)/r.height*RH}};
function farmFx(k,i){window.FXI=i;if(window.MH&&MH.cur&&MH.farmFx)MH.farmFx(k,i)}
function scenePop(st,txt,x,y){if(!st){if(window.MH&&MH.farmFx&&window.FXI!=null&&MH.cur)MH.farmFx('',FXI,txt);else if(window.MH&&MH.pop)MH.pop(txt);return}const el=document.createElement('div');el.className='spop';el.innerHTML=txt;Object.assign(el.style,hp(x,y));st.appendChild(el);setTimeout(()=>el.remove(),1600)}
// 會走來走去的角色（毛孩、旅客）
function walker(st,img,x,y,h,name,onTap,wear){const el=document.createElement('button');el.className='staff walker noic';el.innerHTML=`${wear!=null?`<span class="wbody"><img src="${img}" alt="">${wear}</span>`:`<img src="${img}" alt="">`}${name?`<span class="snm">${esc(name)}</span>`:''}`;
  Object.assign(el.style,hp(x,y),{height:(h/RH*100)+'%',zIndex:Math.round(y)});el._x=x;el._y=y;el.onclick=e=>{e.stopPropagation();onTap&&onTap(el)};st.appendChild(el);return el}
function sayOn(el,t){el.querySelectorAll('.say').forEach(x=>x.remove());const b=document.createElement('div');b.className='say';b.textContent=t;el.appendChild(b);if(el.closest('#pk2')){const r=el.getBoundingClientRect(),w=b.offsetWidth/2,c=r.left+r.width/2,d=Math.max(0,8-(c-w))-Math.max(0,c+w-(innerWidth-84)),m=w-18;if(d){b.style.setProperty('--sx',Math.round(d)+'px');b.style.setProperty('--ax',Math.round(Math.max(-m,Math.min(m,d)))+'px')}}setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},Math.max(3000,Math.min(8000,String(t).length*150)))}
