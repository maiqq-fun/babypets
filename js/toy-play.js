// 毛很多｜撿錢、點玩具會動、毛孩自己玩玩具、會動的玩具特效
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 💰 撿錢 =================
async function pickCoin(d,el){if(!needMe())return;
  PICKED.add(d.id);DB.drops=(DB.drops||[]).filter(x=>x.id!==d.id);if(d._st){if(el)el.remove()}else renderFloor();
  const known=d.amt!=null,g=DB.game;if(known){g.coins=(g.coins||0)+ +d.amt;save();updTix()}
  const f=coinFloat(d,known?`+${d.amt}`:'…');sfx('bag');dmTick('coinbag');if(known){const rr=f.getBoundingClientRect();flyReward(0,+d.amt,{x:rr.left+rr.width/2,y:rr.top+rr.height/2})}if(known&&d.gold)bigCoin(d);
  // v1.80：只有小島明確說「被別人撿走」才把錢收回；網路慢、逾時就隔幾秒再問一次（後端 v39 會認得自己撿過的）
  let r,err;for(let i=0;i<4;i++){try{r=await call('pickCoin',{playerId:DB.me.id,dropId:d.id},true);err=null;break}catch(e){err=e;if(/慢了一步/.test(e.message))break;await new Promise(z=>setTimeout(z,2500+i*2500))}}
  if(!err||!/慢了一步/.test(err.message)){const a=known?+d.amt:err?0:+r.amt;tdAdd('coin',a)}
  if(err&&/慢了一步/.test(err.message)){if(known){g.coins=Math.max(0,(g.coins||0)- +d.amt);save();updTix()}f.remove();coinFloat(d,'慢了一步 😆',true);return}
  if(err){if(!known){f.remove();coinFloat(d,'網路不穩，等一下再撿 🙏',true);PICKED.delete(d.id)}return}   // 撿到的錢先幫你收著
  if(!known){g.coins=(g.coins||0)+r.amt;save();updTix();f.remove();coinFloat(d,`+${r.amt}`);if(d.gold)bigCoin(d)}
  else if(r.amt!==+d.amt){g.coins=(g.coins||0)+r.amt- +d.amt;save();updTix()}
  if(ONLINE)feedPush(d.gold?`✨ ${DB.me.nick} 撿到金色福袋 ${r.amt} 金幣！`:`${DB.me.nick} 在 ${house(d.houseId).name}${d.fl===2?'民宿':''} 撿到 ${r.amt} 金幣 💰`)}
function coinFloat(d,txt,miss){const el=document.createElement('div');el.className='cfloat'+(miss?' miss':'');el.innerHTML=miss?esc(txt):`<img src="assets/ui/money_bag.webp" alt="" onerror="this.replaceWith('💰')"><span>${esc(txt)}</span>`;
  Object.assign(el.style,hp(d.x,d.y-40));(d._st||flEl()).appendChild(el);setTimeout(()=>el.remove(),2400);return el}
function bigCoin(d){if(d._st){sfx('ssr');return toast('✨ 金色福袋！')}fx('🎉',d.x-40,d.y-90);setTimeout(()=>fx('✨',d.x+40,d.y-110),200);setTimeout(()=>fx('🎉',d.x,d.y-130),400);sfx('ssr');toast('✨ 金色福袋！')}

// ================= v5.00：點玩具會動（一般家、民宿、豪宅都用） =================
// 球滾一下、喇叭彈跳冒音符、手機震動、風扇冷氣吹風、電視／遊戲機／電腦跳出小畫面、洗手台流水、推車滑板來回、碗倒飼料／加水
const TP_X=/^(wa_|wfr_|cab_|qpc|qcert|qfig|bb\d|xo_|xg_|xs_|tw)/;
function toyKind(id){const it=ITEMS[id]||{},n=it.name||'';if(TP_X.test(id))return '';
  if(/^bw[fd]_/.test(id))return 'food';if(/^bww_/.test(id))return 'water';
  if(it.kind&&it.kind!=='toy')return '';
  if(/遙控/.test(n))return '';
  if(it.an==='roll'||/(玩具|毛線|彩虹|刺刺|漏食|繩結|藤編|洞洞|籠|網|羽毛|大|貓耳毛)球$/.test(n))return 'ball';
  if(/喇叭|音響|收音機|唱片機|唱盤|點唱機|音箱/.test(n))return 'spk';
  if(/手機|電話/.test(n))return 'phone';
  if(/冷氣|空調/.test(n))return 'ac';
  if(/清淨機|除濕機/.test(n))return 'air';
  if(/吹風機/.test(n))return 'fan';
  if(/吸塵器|掃地/.test(n))return 'vac';
  if(/淋浴|蓮蓬頭/.test(n))return 'shower';
  if(/馬桶/.test(n))return 'toilet';
  if(/果汁機|攪拌機|調理機/.test(n))return 'blend';
  if(/飲水機/.test(n))return 'pour';
  if(/風扇|電扇|循環扇/.test(n))return 'fan';
  if(/電視/.test(n)&&!/寵物窩/.test(n)&&!/^(tb_06|hr_|hs_06)/.test(id)||id==='hr_11')return 'tv';
  if(/遊戲機|電玩|掌機|街機|電競/.test(n))return 'game';
  if(/電腦|筆電|平板/.test(n))return 'pc';
  if(/洗手台|水槽|流理台|洗臉/.test(n))return 'sink';
  if(/推車|台車|滑板|嬰兒車|購物車|餐車/.test(n))return 'cart';
  return tpKind2(id,it,n)}
// v8.45：更多家具點了會動（島主 12/17：現有家具多一點互動動畫）：燈閃一下亮起來、時鐘噹噹、冰箱微波爐叮、咖啡機茶壺冒煙、洗衣機轉、樂器音符、壁爐蠟燭火光、盆栽搖掉葉子、浴缸冒泡、沙發床抱枕被按下去彈回來、櫃子晃、門開一下
const TP_NEW=new Set(['lamp','clock','ding','fridge','steam','wash','music','fire','plant','bub','soft','wob','door']),TP_SND={lamp:'switch',clock:'clock',ding:'bell',fridge:'hum',cart:'roll',vac:'fan',shower:'faucet',toilet:'flush',steam:'tap',wash:'wash',fan:'fan',ac:'fan',air:'fan',blend:'blend',pour:'pour',music:'plup',fire:'tap',plant:'tap',bub:'pop',soft:'jump',wob:'click',door:'click'};
// v9.44：吉他、鋼琴、洗手台水龍頭、浴缸冒泡；微波爐烤箱這種「叮」用服務鈴（冰箱不用，島主 12/20）
function tpSndK(k,id){const n=(ITEMS[id]||{}).name||'';if(k==='soft')return '';if(k==='music')return /吉他|烏克/.test(n)?'guitar':/鋼琴|電子琴/.test(n)?'piano':'plup';if(k==='sink')return 'faucet';if(k==='bub')return 'bath';return TP_SND[k]}
function tpKind2(id,it,n){if(/^(wsh_|wcb_|sh\d_|cab_)/.test(id))return '';if(/^door_/.test(id))return 'door';
  if(/^(sofa|bed)$/.test(it.cat||''))return 'soft';
  if(/壁爐|蠟燭|燭台|營火|火爐|暖爐/.test(n))return 'fire';
  if((it.cat==='lamp'||/燈/.test(n))&&!/燈芯絨|鏡|燈籠褲/.test(n))return 'lamp';
  if(/時鐘|鬧鐘|掛鐘|座鐘|擺鐘|鐘$/.test(n))return 'clock';
  if(/冰箱/.test(n))return 'fridge';
  if(/微波|烤箱|烤麵包|吐司機|氣炸|電鍋|飯鍋|麵包機/.test(n))return 'ding';
  if(/咖啡機|茶壺|水壺|熱水|快煮|茶具|茶盤|鍋$|馬克杯|杯$/.test(n))return 'steam';
  if(/洗衣機|烘衣/.test(n))return 'wash';
  if(/鋼琴|吉他|琴|鼓|樂器|口琴|手風琴|烏克|豎笛/.test(n))return 'music';
  if(/浴缸|泡澡|澡盆|溫泉池|桶浴|按摩池/.test(n)&&!/鴨|玩具|小船/.test(n))return 'bub';
  if(it.cat==='plant'||/盆栽|龜背芋|仙人掌|多肉|花盆|花槽|綠植|蕨|盆花|花束|花瓶|植物/.test(n))return 'plant';
  if(/沙發|床|抱枕|懶骨頭|坐墊|坐墩|靠墊|軟墊/.test(n)&&!/床頭|床邊|櫃|燈/.test(n))return 'soft';
  if(/衣櫃|櫃|抽屜|書架|層架/.test(n))return 'wob';
  return ''}
function toyPlay2(k,el,fc,W,H,part,px,S,done,id){
  if(k==='lamp'){const g=Math.max(W,H)*1.1;fc.animate([{filter:'brightness(1)'},{filter:'brightness(.55)',offset:.18},{filter:'brightness(1.3)',offset:.3},{filter:'brightness(.6)',offset:.42},{filter:'brightness(1.35)',offset:.6},{filter:'brightness(1)'}],{duration:1500});part('tpglow',{left:px(W/2-g/2),top:px(H*.3-g/2),width:px(g),height:px(g)},1500);done(1550);return true}
  if(k==='clock'){fc.style.transformOrigin='50% 10%';fc.animate([{rotate:'0deg'},{rotate:'-6deg'},{rotate:'6deg'},{rotate:'-4deg'},{rotate:'3deg'},{rotate:'0deg'}],{duration:1400,easing:'ease-in-out'});
    [0,650].forEach((t,i)=>setTimeout(()=>{const s=S(34);part('tpnote',{left:px(i?W-s*.3:-s*.7),top:px(-s*.2),width:px(s),height:px(s),'--dx':px((i?1:-1)*S(30)),'--dy':px(-S(50))},1600,'<img src="assets/icon/bell.webp?v=622" alt="">')},t));done(1700);return true}
  if(k==='ding'){fc.style.transformOrigin='50% 100%';fc.animate([{scale:'1 1',translate:'0 0'},{scale:'1.04 .96'},{scale:'.98 1.03',translate:'0 -2%'},{scale:'1 1',translate:'0 0'}],{duration:420,iterations:2});part('tpding',{left:px(W/2),top:px(-S(8)),fontSize:px(S(18))},1400,'叮！');done(1500);return true}
  if(k==='fridge'){fc.style.transformOrigin='50% 100%';fc.animate([{translate:'0 0'},{translate:'-.6% 0'},{translate:'.6% 0'},{translate:'0 0'}],{duration:90,iterations:20});part('tpled',{left:px(W*.5-S(3.5)),top:px(H*.12),width:px(S(7)),height:px(S(7))},1900);done(2000);return true}
  if(k==='steam'){for(let i=0;i<7;i++)setTimeout(()=>{const s=S(20+Math.random()*16);part('tpsteam',{left:px(W*(.35+Math.random()*.3)-s/2),top:px(-s*.3),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(30)),'--dy':px(-S(60+Math.random()*30))},1800)},i*260);fc.animate([{scale:'1'},{scale:'1.04'},{scale:'1'}],{duration:300});done(2200);return true}
  if(k==='wash'){fc.style.transformOrigin='50% 100%';fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'-2% 0',rotate:'-1.5deg'},{translate:'2% 0',rotate:'1.5deg'},{translate:'0 0',rotate:'0deg'}],{duration:160,iterations:14});
    for(let i=0;i<9;i++)setTimeout(()=>{const s=S(12+Math.random()*12);part('tpbub',{left:px(W*(.2+Math.random()*.6)-s/2),top:px(H*(.25+Math.random()*.3)),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(40)),'--dy':px(-S(60+Math.random()*40))},1700)},i*230);const dr=Math.min(W,H)*.42;part('tpswirl suds',{left:px(W*.5-dr/2),top:px(H*.58-dr/2),width:px(dr),height:px(dr)},2300);done(2400);return true}
  if(k==='music'){fc.style.transformOrigin='50% 100%';fc.animate([{rotate:'0deg'},{rotate:'-2deg'},{rotate:'2deg'},{rotate:'0deg'}],{duration:700,iterations:3});
    for(let i=0;i<7;i++)setTimeout(()=>{const s=S(28+Math.random()*12);part('tpnote',{left:px(W*(.15+Math.random()*.7)-s/2),top:px(-s*.3),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(70)),'--dy':px(-S(80))},1600,'<img src="assets/fx/fx_notes.webp" alt="">')},i*330);done(2500);return true}
  if(k==='fire'){fc.animate([{filter:'brightness(1)'},{filter:'brightness(1.25) saturate(1.2)'},{filter:'brightness(.95)'},{filter:'brightness(1.3) saturate(1.25)'},{filter:'brightness(1)'}],{duration:1800});const g=Math.max(W,H)*1;part('tpglow fire',{left:px(W/2-g/2),top:px(H*.55-g/2),width:px(g),height:px(g)},1800);
    for(let i=0;i<10;i++)setTimeout(()=>{const s=S(6+Math.random()*6);part('tpspark',{left:px(W*(.3+Math.random()*.4)),top:px(H*(.45+Math.random()*.2)),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(40)),'--dy':px(-S(50+Math.random()*40))},1200)},i*150);done(1900);return true}
  if(k==='plant'){fc.style.transformOrigin='50% 100%';fc.animate([{rotate:'0deg'},{rotate:'-5deg'},{rotate:'4deg'},{rotate:'-2deg'},{rotate:'0deg'}],{duration:1100,easing:'ease-in-out'});
    for(let i=0;i<2+Math.floor(Math.random()*2);i++)setTimeout(()=>{const s=S(13+Math.random()*5);part('tpleaf',{left:px(W*(.25+Math.random()*.5)),top:px(H*(.15+Math.random()*.25)),width:px(s),height:px(s*.6),'--dx':px((Math.random()-.5)*S(70)),'--dy':px(H*.7)},1900)},200+i*250);done(2100);return true}
  if(k==='bub'){for(let i=0;i<14;i++)setTimeout(()=>{const s=S(12+Math.random()*16);part('tpbub',{left:px(W*(.15+Math.random()*.7)-s/2),top:px(H*(.25+Math.random()*.2)),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(50)),'--dy':px(-S(70+Math.random()*50))},1800)},i*140);fc.animate([{scale:'1'},{scale:'1.03'},{scale:'1'}],{duration:300});done(2300);return true}
  if(k==='soft'){fc.style.transformOrigin='50% 100%';fc.animate([{scale:'1 1'},{scale:'1.06 .88',offset:.25},{scale:'.97 1.05',offset:.55},{scale:'1.02 .98',offset:.8},{scale:'1 1'}],{duration:700,easing:'ease-out'});done(750);return true}
  if(k==='wob'){fc.style.transformOrigin='50% 100%';fc.animate([{rotate:'0deg'},{rotate:'-2.5deg'},{rotate:'2deg'},{rotate:'-1deg'},{rotate:'0deg'}],{duration:600});done(650);return true}
  if(k==='door'){fc.style.transformOrigin='0% 50%';fc.animate([{scale:'1 1'},{scale:'.78 1',offset:.35},{scale:'.78 1',offset:.6},{scale:'1 1'}],{duration:1100,easing:'ease-in-out'});done(1150);return true}
  return false}
// ================= v8.08：毛孩自己玩玩具（島主 12/16 選 A 全做，豪宅 mansion.js tp*、一般家 hTp*）=================
// 種類：ball 球（推了滾、追過去推回來）、wand 逗貓棒／羽毛（貓撲）、doll 玩偶（貓狗叼去床上抱著睡或抱著翻肚滾，再叼回來）、squeak 尖叫雞（咬三下啾，狗叼起來甩）、box 紙箱／隧道（鑽進去探頭、翹屁屁露尾巴）、bone 骨頭（狗趴著啃）、robot 掃地機器人（貓狗追、偶爾坐上去）、rug 地毯（打滾，豪宅／一般家自己判斷）。漏食球不玩（島主）
const TPK={fly:['n_frisbee','z6_65','z6_69','z8_07','z8_08'],wand:['wand','c_feather','xm_a44','z3_56','z6_61'],box:['box','n_tunnel','b_tunnel','c_cubehouse','xm_a50','z4_14'],bone:['bone','z6_64','z6_70','z6_71','z8_11','z8_24','n_teether','b_daisy','b_leaf'],robot:['robot','z5_52'],squeak:['squeaky'],doll:['xm_b50']};
function playKind(id){const it=ITEMS[id]||{},n=it.name||'';if(!n||/^(n_feeder|n_puzzleball)$/.test(id)||/漏食/.test(n))return '';for(const k in TPK)if(TPK[k].includes(id))return k;
  if(toyKind(id)==='ball')return 'ball';if(/尖叫|啾啾/.test(n))return 'squeak';if(/(玩偶|娃娃)$/.test(n)&&!/機/.test(n))return 'doll';return ''}
const tpSp=q=>(q&&q.species)||'',tpIsCat=q=>/^(貓|cat)$/.test(tpSp(q)),tpIsDog=q=>/^(狗|dog)$/.test(tpSp(q)),canCarry=q=>tpIsCat(q)||tpIsDog(q);
const tpFits=(q,k)=>k==='fly'?canCarry(q):k==='wand'?tpIsCat(q):k==='bone'?tpIsDog(q):k==='robot'?canCarry(q):true;
// v8.09：點「玩具」分類的小東西＝貓狗跑來叼著跑一圈再放回去（carry）；大的（扭蛋機、搖搖馬…）＝動一下、毛孩來聞聞撲撲（poke）。只有點了才會，不會自己去玩
const TBIG=/扭蛋機|娃娃機|搖搖馬|玩具箱|球塔|套圈圈|垃圾堆|枕|機器人|小火車/;
function tapKind(id){if(isNapK(id))return 'nap';const k=playKind(id);if(k)return k;const it=ITEMS[id]||{},n=it.name||'';if(it.cat!=='toy'||it.flat||!n||/漏食/.test(n)||/^(n_feeder|n_puzzleball)$/.test(id))return '';return TBIG.test(n)?'poke':'carry'}
// v8.10：點玩具的聲音（島主 12/16 給的 4 個）：掌上遊戲機 gameh、大型機台／娃娃機 arcade、尖叫雞 squeak、小鴨／球／玩偶 sqz
function toySnd(id){const it=ITEMS[id]||{},n=it.name||'';if(/娃娃機|大型電玩|機台|街機/.test(n))return 'arcade';if(toyKind(id)==='game'&&/遊戲機/.test(n))return 'gameh';if(toyKind(id)==='phone')return 'phone';if(toyKind(id)==='tv')return 'tv';if(toyKind(id)==='pc')return 'comp';if(isNapK(id))return '';if(/^(sofa|bed)$/.test(it.cat||'')||/床|沙發/.test(n)&&!/床頭|床邊|櫃/.test(n))return 'boing';if(/掃地/.test(n))return 'robovac';if(/咖啡機/.test(n))return 'bell';if(toyKind(id)==='spk')return /收音機/.test(n)?'radio':/唱片|唱盤|黑膠/.test(n)?'vinyl':'speaker';const k=playKind(id);if(k==='squeak')return 'squeak';if(k==='bone')return 'click';if(k==='ball'||k==='doll'||(it.cat==='toy'&&/鴨|玩偶|娃娃$/.test(n)))return 'sqz';return ''}
// v8.13：遊戲機（掌上、大型電玩、娃娃機）點了整台震動，長度跟音效一樣
function tpShake(fc,ms){if(fc&&fc.animate)fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'-3% 0',rotate:'-2deg'},{translate:'3% 0',rotate:'2deg'},{translate:'0 0',rotate:'0deg'}],{duration:110,iterations:Math.max(4,Math.round(ms/110))})}
function tpTap(fc,id,big){if(playKind(id)==='fly'){if(fc&&fc.animate)fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 -30%',rotate:'200deg',offset:.45},{translate:'0 0',rotate:'360deg',offset:.8},{translate:'0 -5%',rotate:'360deg'},{translate:'0 0',rotate:'360deg'}],{duration:700,easing:'ease-out'});try{sfx('flip')}catch(e){}return}const s=toySnd(id);if(s==='arcade'||s==='gameh')tpShake(fc,s==='arcade'?1430:860);else tpHop(fc,big)}
function tpHop(fc,big){if(fc&&fc.animate)fc.animate(big?[{rotate:'0deg'},{rotate:'-5deg'},{rotate:'4deg'},{rotate:'-2deg'},{rotate:'0deg'}]:[{translate:'0 0',rotate:'0deg'},{translate:'0 -18%',rotate:'-8deg'},{translate:'0 0',rotate:'6deg'},{translate:'0 -6%',rotate:'0deg'},{translate:'0 0',rotate:'0deg'}],{duration:big?520:600})}
// 嘴巴在身體圖裡的位置（%）：活潑版照那個姿勢找到的頭往前下一點；一般版（一張圖、朝右）放右上
function mouthAt(q,k){const c=typeof poseOf==='function'&&q?poseOf(q):null;if(!c)return [80,44];if(k==='sleep')return [c.sh||66,58];const h=(k&&k!=='stand'&&c.hd&&c.hd[k])||c.a||[70,30],s=h[2]||1,d=(c.a&&c.a[0]<45)?-1:1;return [h[0]+d*9*s,h[1]+15*s]}
// 叼著玩具：圖放進身體框（box＝豪宅 .b／一般家 .body，翻面會跟著翻）；wp＝玩具寬是身體寬的幾 %
function carryOn(box,src,wp){if(!box||!src)return null;carryOff(box);const im=document.createElement('img');im.className='tcar';im.src=src;im.alt='';im.style.width=Math.max(16,Math.min(62,wp||35)).toFixed(1)+'%';box.appendChild(im);box._car=im;return im}
function carryOff(box){if(box&&box._car){box._car.remove();box._car=null}}
function carryPos(box,q,k){const im=box&&box._car;if(!im)return;const m=mouthAt(q,k),v=m[0].toFixed(1)+','+m[1].toFixed(1);if(im._m!==v){im._m=v;im.style.left=m[0].toFixed(1)+'%';im.style.top=m[1].toFixed(1)+'%'}}
// 躲在紙箱裡：毛孩排在箱子後面，再把超出箱子左右、下面的部分剪掉；tail＝只留屁股那一半（keepLeft＝留左半邊）
function bxClip(pe,be,tail,keepLeft){if(!pe||!be)return;const P=pe.getBoundingClientRect(),B=be.getBoundingClientRect();if(!P.width||!B.width)return;const k=pe.offsetWidth/P.width;let L=Math.max(0,B.left+B.width*.1-P.left),R=Math.max(0,P.right-(B.right-B.width*.1)),Bo=Math.max(0,P.bottom-(B.bottom-B.height*.15));if(tail){if(keepLeft)R=Math.max(R,P.width*.5);else L=Math.max(L,P.width*.5)}const v=`inset(0px ${(R*k).toFixed(1)}px ${(Bo*k).toFixed(1)}px ${(L*k).toFixed(1)}px)`;if(pe._cp!==v){pe._cp=v;pe.style.clipPath=v}}
function bxOff(pe){if(pe&&pe._cp){pe._cp='';pe.style.clipPath=''}}
// 玩具音效：島主還沒給的先用現有的（給了以後加進 SVOL＋assets/sfx/sfx_<名字>.mp3 就會自動換）
const TP_SFX={fly:'flip',drop:'tap',roll:'sqz',pounce:'jump',pick:'pop',squeak:'pop',chew:'click',box:'click',robot:'tap',shake:'click',rug:'tap',doll:'sqz'};
function tsfx(n,el){try{if(el&&!onScr(el))return;if(SVOL[n])sfx(n);else if(TP_SFX[n])sfx(TP_SFX[n])}catch(e){}}
// 洗手台／流理台的水龍頭出水口 [左右,上下,水柱長]（圖的比例；kc_ 流理台都在 [.805,.12,.14]）
var TP_TAP={m_sink:[.43,.17,.14],ps_07:[.33,.135,.13],ps_06:[.47,.1,.16],dk_09:[.244,.152,.11],cc_09:[.341,.14,.13],dk_07:[.556,.22,.09],cc_07:[.548,.195,.075],kc_15:[.813,.16,.13],kc_16:[.81,.163,.13],kc_18:[.815,.163,.13],sk_01:[.506,.4,.1],sk_02:[.52,.42,.08],sk_03:[.5,.36,.11],sk_04:[.5,.34,.11],sk_05:[.51,.34,.1],sk_06:[.51,.34,.11],sk_07:[.6,.35,.08],sk_08:[.58,.38,.09],sk_09:[.51,.38,.1],in_02:[.53,.37,.12],sk_10:[0.6, 0.46, 0.05],sk_11:[0.5, 0.4, 0.15],sk_12:[0.57, 0.41, 0.12],sk_13:[0.5, 0.37, 0.12],sk_14:[0.6, 0.33, 0.11],sk_15:[0.59, 0.41, 0.09],sk_16:[0.57, 0.43, 0.09],sk_17:[0.58, 0.42, 0.14],sk_18:[0.55, 0.39, 0.12],sk_19:[0.59, 0.41, 0.08],sk_20:[0.6, 0.4, 0.07],sk_21:[0.57, 0.45, 0.06],sk_22:[0.5, 0.44, 0.06],sk_23:[0.58, 0.4, 0.09],sk_24:[0.58, 0.4, 0.09],sk_25:[0.5,0.54,0.06],sk_26:[0.53,0.57,0.05],sk_27:[0.51,0.51,0.08],sk_28:[0.52,0.51,0.08],sk_29:[0.51,0.53,0.08],sk_30:[0.52,0.52,0.07],sk_31:[0.53,0.45,0.08],sk_32:[0.53,0.47,0.1],sk_33:[0.52,0.45,0.08],sk_34:[0.52,0.48,0.08],sk_35:[0.52,0.43,0.08],sk_36:[0.51,0.45,0.08],sk_37:[0.28,0.47,0.06],sk_38:[0.5,0.46,0.08],sk_39:[0.52,0.48,0.07]};
var TP_FEEDX={42:.67,43:.72,44:.7,45:.68,46:.7,47:.68,48:.73,49:.74,50:.61,51:.72,52:.67,53:.75,54:.72,55:.71,56:.72,57:.71,58:.7,59:.7};
// el＝玩具外框（絕對定位）、u＝畫面上 1px 在這個座標裡是多少（豪宅＝1/縮放比）；回傳 true＝有動
const TP_STAY=new Set(['sink','pour','soft','wob','wash','bub','ding','fridge','steam','blend','shower','toilet','music','plant','lamp','clock','fire','door','vac']);
function toyPlay(el,id,u){const k=toyKind(id);if(!k||!el||el._tp)return false;u=u||1;const fc=el.firstElementChild;if(!fc||!fc.animate)return false;
  const W=el.offsetWidth||60,H=el.offsetHeight||60,z0=el.style.zIndex,to0=fc.style.transformOrigin;el._tp=1;if(!TP_STAY.has(k))el.style.zIndex=String((+z0||0)+20000);   // v9.46：流理台、床、沙發、櫃子這些上面會放東西的不拉到最前面（上面的東西才不會跑到後面）
  const done=ms=>setTimeout(()=>{el._tp=0;el.style.zIndex=z0;fc.style.transformOrigin=to0},ms);
  const part=(cls,css,ms,html)=>{const d=document.createElement('i');d.className='tpp '+cls;if(html)d.innerHTML=html;Object.assign(d.style,css);el.appendChild(d);setTimeout(()=>d.remove(),ms);return d};
  const px=v=>v+'px',S=s=>s*u;try{const sn=isNapK(id)?'':toySnd(id)||tpSndK(k,id)||(k==='soft'?'':'tap');if(sn&&onScr(el))sfx(sn)}catch(e){}
  if(TP_NEW.has(k)){if(toyPlay2(k,el,fc,W,H,part,px,S,done,id))return true}
  if(k==='ball'){fc.style.transformOrigin='50% 50%';const d=Math.random()<.5?1:-1;fc.animate([{translate:'0 0',rotate:'0deg'},{translate:`${d*45}% 0`,rotate:`${d*320}deg`,offset:.45},{translate:`${-d*8}% 0`,rotate:`${-d*30}deg`,offset:.8},{translate:'0 0',rotate:'0deg'}],{duration:1500,easing:'ease-out'});done(1550);return true}
  if(k==='spk'){fc.style.transformOrigin='50% 100%';fc.animate([{scale:'1 1'},{scale:'1.07 .93'},{scale:'.95 1.08'},{scale:'1 1'}],{duration:400,iterations:6});
    for(let i=0;i<6;i++)setTimeout(()=>{const s=S(30+Math.random()*12);part('tpnote',{left:px(W*(.2+Math.random()*.6)-s/2),top:px(-s*.4),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(60)),'--dy':px(-S(70))},1600,'<img src="assets/fx/fx_notes.webp" alt="">')},i*380);done(2500);return true}
  if(k==='phone'){fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'-4% 0',rotate:'-4deg'},{translate:'4% 0',rotate:'4deg'},{translate:'0 0',rotate:'0deg'}],{duration:110,iterations:15});
    [0,520].forEach(t=>setTimeout(()=>{[-1,1].forEach(sd=>part('tpring',{left:px(sd<0?-S(14):W-S(4)),top:px(H*.15),width:px(S(18)),height:px(H*.5),'--sd':sd},700))},t));done(1400);return true}
  if(k==='air'){part('tpled',{left:px(W*.5-S(4)),top:px(H*.72),width:px(S(8)),height:px(S(8))},2800);
    for(let i=0;i<10;i++)setTimeout(()=>{const w=S(34+Math.random()*20);part('tpwind',{left:px(W*(.25+Math.random()*.5)-w/2),top:px(-S(6)),width:px(w),height:px(S(12)),'--dx':px((Math.random()-.5)*S(30)),'--dy':px(-S(60))},1100)},i*240);fc.animate([{scale:'1'},{scale:'1.03'},{scale:'1'}],{duration:300});done(2700);return true}
  if(k==='blend'){fc.style.transformOrigin='50% 100%';fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'-1.5% 0',rotate:'-1.2deg'},{translate:'1.5% 0',rotate:'1.2deg'},{translate:'0 0',rotate:'0deg'}],{duration:80,iterations:26});const sw=W*.42;part('tpswirl',{left:px(W*.5-sw/2),top:px(H*.4-sw/2),width:px(sw),height:px(sw)},2100);
    for(let i=0;i<10;i++)setTimeout(()=>{const s=S(9+Math.random()*8);part('tpjuice',{left:px(W*(.35+Math.random()*.3)-s/2),top:px(H*.12),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(50)),'--dy':px(-S(40+Math.random()*30))},1200)},i*190);done(2300);return true}
  if(k==='shower'){const q=({m_shower:[.42,.36,.2,.5],ls_19:[.72,.2,.2,.7]})[id]||[.35,.18,.22,.6],fl=el.classList.contains('flip')||/scaleX\(-1\)/.test(fc.style.transform||''),hx=W*(fl?1-q[0]:q[0]),hy=H*q[1],bw=W*q[2];
    for(let j=0;j<5;j++)part('tpstream',{left:px(hx-bw/2+bw*j/4),top:px(hy),width:px(S(2)),height:px(H*q[3]),opacity:.5},2300);for(let i=0;i<26;i++)setTimeout(()=>{const s=S(7+Math.random()*4);part('tpdrop',{left:px(hx-bw/2+Math.random()*bw-s/2),top:px(hy),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(10)),'--dy':px(H*.55)},1000,'<img src="assets/icon/drop.webp?v=622" alt="">')},i*90);done(2500);return true}
  if(k==='toilet'){for(let i=0;i<12;i++)setTimeout(()=>{const s=S(10+Math.random()*12);part('tpbub',{left:px(W*(.3+Math.random()*.4)-s/2),top:px(H*.4),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(40)),'--dy':px(-S(50+Math.random()*40))},1700)},i*170);fc.animate([{scale:'1'},{scale:'1.02'},{scale:'1'}],{duration:300});done(2500);return true}
  if(k==='vac'){fc.style.transformOrigin='50% 100%';fc.animate([{translate:'0 0'},{translate:'-4% 0'},{translate:'4% 0'},{translate:'0 0'}],{duration:500,iterations:4});for(let i=0;i<8;i++)setTimeout(()=>{const s=S(14+Math.random()*10);part('tpsteam',{left:px(W*(.2+Math.random()*.6)-s/2),top:px(H*.85),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(40)),'--dy':px(-S(30))},1200)},i*230);done(2200);return true}
  if(k==='fan'||k==='ac'){if(k==='fan'){fc.style.transformOrigin='50% 100%';fc.animate([{rotate:'0deg'},{rotate:'-3deg'},{rotate:'3deg'},{rotate:'0deg'}],{duration:900,iterations:3,easing:'ease-in-out'})}else part('tpled',{left:px(W*.82),top:px(H*.62),width:px(S(7)),height:px(S(7))},2800);
    for(let i=0;i<12;i++)setTimeout(()=>{const sd=k==='ac'?0:(i%2?1:-1),w=S(40+Math.random()*22);part('tpwind'+(k==='ac'?' dn':''),{left:px(k==='ac'?W*(.15+Math.random()*.7)-w/2:sd>0?W*.75:W*.25-w),top:px(k==='ac'?H*.85:H*(.15+Math.random()*.35)),width:px(w),height:px(S(14)),'--dx':px(k==='ac'?0:sd*S(70)),'--dy':px(k==='ac'?S(55):S(-6+Math.random()*12))},1100)},i*220);done(2900);return true}
  if(k==='game')tpShake(fc,toySnd(id)==='arcade'?1430:860);
  if(k==='tv'||k==='game'||k==='pc'){const sw=Math.max(S(120),Math.min(S(170),W*1.1)),sh=sw*.66,c=part('tpscr '+k,{left:px(W/2-sw/2),top:px(-sh-S(14)),width:px(sw),height:px(sh)},k==='pc'?3600:3300,
      k==='tv'?'<b class="bars"></b><b class="show"><img src="assets/icon/cat.webp?v=622" alt=""></b>':k==='game'?'<b class="gm"><img src="assets/icon/sparkle.webp?v=622" alt=""><em>PLAY!</em></b>':'<b class="pc1"></b><b class="pc2"></b><b class="pc3"><img src="assets/icon/cat.webp?v=622" alt=""></b><b class="pc4"></b>');
    c.querySelectorAll('img').forEach(im=>im.onerror=()=>im.remove());const B=[...c.children],on=i=>B.forEach((b,j)=>b.classList.toggle('on',j===i)),T0=330;if(k==='pc')B.forEach((b,i)=>setTimeout(()=>on(i),T0+i*700));else{on(0);if(B.length>1)setTimeout(()=>on(1),900)}fc.animate([{scale:'1'},{scale:'1.05'},{scale:'1'}],{duration:300});done(k==='pc'?3650:3350);return true}
  if(k==='sink'||k==='pour'){const q=TP_TAP[id]||(k==='pour'?[.56,.63,.12]:/^kc_/.test(id)?[.805,.12,.14]:[.5,.22,.2]),fl=el.classList.contains('flip')||/scaleX\(-1\)/.test(fc.style.transform||''),x=W*(fl?1-q[0]:q[0]),y=H*q[1],L=H*q[2],sw=Math.max(S(4),Math.min(S(7),W*.012));part('tpstream',{left:px(x-sw/2),top:px(y),width:px(sw),height:px(L)},2300);
    for(let i=0;i<10;i++)setTimeout(()=>{const s=S(11+Math.random()*4);part('tpdrop',{left:px(x-s/2+(Math.random()-.5)*S(10)),top:px(y+L-s*.6),width:px(s),height:px(s),'--dx':px((Math.random()-.5)*S(40))},700,'<img src="assets/icon/drop.webp?v=622" alt="">')},i*200);done(2350);return true}
  if(k==='cart'){fc.animate([{translate:'0 0',rotate:'0deg'},{translate:'28% 0',rotate:'2deg',offset:.25},{translate:'-24% 0',rotate:'-2deg',offset:.6},{translate:'10% 0',rotate:'1deg',offset:.85},{translate:'0 0',rotate:'0deg'}],{duration:2200,easing:'ease-in-out'});done(2250);return true}
  if(k==='food'||k==='water'){const n=+String(id).split('_')[1],bx=W*(TP_FEEDX[n]||.5),y0=TP_FEEDX[n]?H*.55:-S(30),y1=H*.82;
    for(let i=0;i<12;i++)setTimeout(()=>{const s=k==='food'?W*(.05+Math.random()*.025):W*(.08+Math.random()*.03);part(k==='food'?'tpkib':'tpdrop',{left:px(bx-s/2+(Math.random()-.5)*S(16)),top:px(y0),width:px(s),height:px(s),'--dy':px(y1-y0),'--dx':px((Math.random()-.5)*S(24))},1000,k==='water'?'<img src="assets/icon/drop.webp?v=622" alt="">':'')},i*90);done(1300);return true}
  el._tp=0;el.style.zIndex=z0;return false}

// ================= 會動的玩具：定時特效 =================
let toyTick=0;
setInterval(()=>{if(!home||$('#home').classList.contains('hidden')||document.hidden)return;toyTick++;const h=house(home.id);if(!h)return;
  (h.toys||[]).forEach((t,i)=>{const it=ITEMS[t.item]||{},k=it.fxk;if(!k)return;const sc=it.sz||1;
    if(k==='bubble'){if(toyTick%2)return;for(let n=0;n<2;n++){const b=document.createElement('div');b.className='bub';const s=10+Math.random()*14;Object.assign(b.style,hp(t.x+(Math.random()*40-10),t.y-60*sc),{width:s+'px',height:s+'px','--dx':(Math.random()*60-30)+'px'});$('#floor').appendChild(b);setTimeout(()=>b.remove(),3200)}}
    else if(k==='cloud'&&(toyTick+i)%6===0)fx('☁️',t.x,t.y-90*sc);
    else if(k==='heart'&&(toyTick+i)%8===0)fx('💕',t.x,t.y-80*sc);
    else if(k==='squawk'&&(toyTick+i)%9===0)fx('嘎！',t.x,t.y-70*sc);
    else if(k==='notes'&&(toyTick+i)%5===0)fx('🎵',t.x+10,t.y-80*sc);
    else if(k==='tick'&&(toyTick+i)%10===0)fx('噹～',t.x,t.y-130*sc);
  })},1000);

