// 毛很多｜毛毛公園＋旅客
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🌳 毛毛公園＋旅客（v1.70） =================
// 公園在後端是特別的「家」（id park，記遛去的毛孩）；畫面是新公園 js/park2.js（v9.64 起舊公園拔掉，用到才載入）。沒住民宿的旅客在公園散步、去島民家晃、或出去旅行
const GIFT_DAY=10,GIFT_P=1,PARK_ID='park',PARK_GUESTS=8;
let pk2Ld=0;function parkOpen(){if(window.PK2)return PK2.open();if(pk2Ld)return;pk2Ld=1;const sc=document.createElement('script');sc.src='js/park2.js?v=997';sc.onload=()=>PK2.open();sc.onerror=()=>{pk2Ld=0;sc.remove();toast('公園載不出來，再試一次')};document.body.appendChild(sc)}
const parkRefresh=()=>{if(window.PK2&&PK2.on())PK2.pets()};   // 遛遛、帶回家之後重畫公園的毛孩
const isParkH=h=>!!(h&&(h.kind==='park'||h.id===PARK_ID)),isSpecialH=h=>isShopH(h)||isParkH(h);
GUESTS.push(...[['alpaca','外星人 Bobo'],['otter','河豚師傅'],['fox','燈泡哥'],['sloth','名媛 Vivian'],['dog','貝斯手阿翔'],['penguin','女僕咪咪'],['horse','MC 阿傑'],['sheep','太空人陳大明'],['monkey','打工仔小胖'],['cow','刺青雄哥'],['lion','郵差伯伯'],['zebra','王課長']].map(([k,n])=>({img:`assets/guest/guest_${k}.webp`,n})));
// v1.89 新島民 9 位（黏土魚人）
GUESTS.push(...[['captain','菸斗船長'],['hoops','二十三號'],['chef','鬍子主廚'],['leopard','豹紋阿姨'],['bubble','泡泡糖少年'],['grandpa','魚骨爺爺'],['punk','龐克刺刺'],['icecream','冰淇淋小妹'],['diver','咕嚕潛水員']].map(([k,n])=>({img:`assets/guest/guest_${k}.webp`,n})));
// v3.19 新居民 34 位（島主做的黏土魚人，名字 Claude 取，釣魚那隻叫「尬電」）
GUESTS.push(...[['n2_a00','迷路機長阿德'],['n2_a01','打針護士阿芳'],['n2_a02','單片眼鏡伯爵'],['n2_a03','刺蝟頭阿雷'],['n2_a04','退休艦長老王'],['n2_a10','嚼嚼耳機妹'],['n2_a11','拿鐵店長阿綠'],['n2_a12','魔法阿公'],['n2_a13','旱鴨子小黃'],['n2_a14','八爪主廚'],['n2_a20','刺刺大哥'],['n2_a21','澆花阿桃'],['n2_a22','畢卡魚'],['n2_a23','狗仔阿亮'],['n2_a24','舞王美玲'],['n2_a30','夜燈大嘴'],['n2_a31','貴婦珍珠姐'],['n2_a32','水母教授'],['n2_a33','熱炒阿嬤'],['n2_a34','探險家阿郎'],['n2_a40','衝浪仙女'],['n2_a41','機長阿鴨'],['n2_a42','歡癲尬電'],['n2_a43','爆炸實驗室'],['n2_a44','駭客貓貓'],['n2_b00','海盜阿彪'],['n2_b01','握壽司阿河'],['n2_b02','度假貴婦'],['n2_b10','尬電'],['n2_b11','深海保全'],['n2_b12','牙醫鱷魚'],['n2_b20','雷鬼阿嘛'],['n2_b21','機器魚 X-9'],['n2_b22','唱歌美人魚']].map(([k,n])=>({img:`assets/guest/guest_${k}.webp`,n})));
// v4.75 居民大改版：新居民（v4.76 起 50 位）（assets/npc/rNN_*，名字在 tools/npcsrc/meta.json）住民宿、來家裡晃（一樣可能是扒手／詐騙集團）；舊旅客只在公園（每天隨機幾位）。[代號,名字,走路圖高÷站姿高]
const RES=[['r01','可可',1.011],['r02','小音',0.985],['r03','阿光',0.994],['r04','小銀',0.994],['r05','莓莓',1.045],['r06','豆豆',0.981],['r07','禾禾',1.009],['r08','芋圓',1.034,0,1],['r09','楓楓',1.019],['r10','阿飛',1.025],['r11','花奶奶',1.028],['r12','木木叔',1.003],['r13','阿鐵',1.011],['r14','菇菇',0.972],['r15','小星',1.027],['r16','甜甜',1.027],['r17','橘子',1.012],['r18','皮皮',1.03],['r19','小夜',1.051],['r20','阿陽',1.027],['r21','奶茶',1.045],['r22','葡萄',1.039],['r23','阿雪',1.039],['r24','辣椒',1.011],['r25','藍莓',1.045],['r26','阿力',1.069],['r27','芝芝',1.027],['r28','阿哲',1.011],['r29','阿海',1.042],['r30','阿虎',1.051],['r31','丸子',1.048],['r32','小蕾',1.045],['r33','薄荷',1.008],['r34','捲捲',1.051],['r35','阿凱',1.042],['r36','小雨',1.054],['r37','糖糖',1.008],['r38','福伯',1.054],['r39','梅奶奶',1.054],['r40','小米',1.054],['r41','小灰',1.045],['r42','可頌',1.066],['r43','小熊',1.071],['r44','拿鐵',1.008],['r45','阿酷',1.011],['r46','阿樂',1.045,0,1],['r47','阿浩',1.035,0,1],['r48','阿龍',1.024],['r49','阿森',1.003,0,1],['r50','酷莉',1.021],['r51','電電',1.018],['r52','阿橙',1.003],['r53','月月',1.0],['r54','抹茶',1.012],['r55','泡泡',1.0],['r56','老大',1.008],['r57','閃電',1.033],['r58','阿汪',1.008],['r59','桃桃',1.015],['r60','阿紫',1.035,0,1],['r61','小寶',1.009,0.78],['r62','雨雨',1.009,0.78],['r63','小櫻',1.017],['r64','花姐',1.012],['r65','美玲',1.011],['r66','阿芬',1.012],['r67','大壯',1.056],['r68','阿布',1.006],['r69','王老師',1.008],['r70','玉蘭嬤',1.018],['r71','阿土伯',1.009],['r72','海伯',1.009],['r73','麥香叔',1.006],['r74','棉花奶奶',1.015],['r75','阿信',1.026]];
RES.forEach(([k,n,hw,sc,off])=>GUESTS.push({img:npcSrc(k,'stand'),n,r:k,hw,sc,off}));   // sc＝身高比例（小朋友矮一點）、off＝撤下的島民（index 要留著，好感／公仔才對得上）
GUESTS.forEach((g,i)=>g.i=i);
const RG=GUESTS.filter(g=>g.r&&!g.off);
// v6.35 🏠 NPC 豪宅：小島上沒人住的房子給島民住（每間固定一位島民），佈置每週一換一套主題（mansion.js npcHome）
const NPCH={},isNpcId=id=>/^npc2\d\d$/.test(id||''),npcShow=()=>!!(window.MH&&MH.npcHome&&myHouse());
const NPC_LIVE_RECTS={"s1_1":[[32,41,354,336],[449,39,356,340],[892,34,306,349],[20,495,377,264],[445,511,364,232],[862,491,365,271],[27,900,364,289],[441,899,371,291],[857,881,376,328]],"s1_2":[[40,39,337,339],[458,44,338,329],[897,38,296,341],[12,492,393,270],[444,513,365,227],[854,486,382,282],[18,888,382,313],[447,888,360,314],[855,874,379,342]],"s1_3":[[34,29,350,359],[452,31,350,356],[897,26,295,366],[18,489,382,275],[446,505,361,244],[854,469,381,316],[27,884,363,322],[440,887,374,316],[859,876,371,337]],"s1_4":[[31,36,356,345],[448,36,358,345],[872,33,346,352],[21,492,376,269],[438,509,378,236],[858,487,373,280],[23,865,371,359],[446,868,362,353],[860,883,369,323]],"s1_5":[[58,16,301,386],[450,29,353,360],[893,24,304,370],[25,492,367,269],[456,504,341,246],[866,485,357,283],[27,882,363,325],[454,881,345,328],[880,869,329,351]],"s1_6":[[62,27,293,364],[468,27,318,363],[901,27,288,364],[32,499,353,256],[444,521,365,212],[857,483,375,288],[21,879,376,331],[447,874,360,341],[856,870,377,350]],"s1_7":[[60,28,298,361],[465,32,323,353],[909,28,271,362],[24,497,369,260],[444,512,365,230],[854,483,381,287],[25,882,367,326],[449,880,356,330],[853,889,383,311]],"s2_1":[[29,47,359,324],[441,47,372,323],[888,34,313,350],[20,503,378,248],[447,517,359,220],[855,491,380,271],[18,917,381,256],[441,892,372,305],[863,884,364,321]],"s2_2":[[62,20,293,377],[474,24,305,370],[919,21,251,376],[27,469,363,316],[461,482,332,290],[864,463,361,327],[29,893,360,303],[446,903,362,284],[870,860,349,370]],"s2_3":[[68,28,281,362],[479,31,296,356],[902,30,286,357],[25,493,367,268],[458,503,338,247],[862,480,365,294],[24,898,370,294],[450,893,353,304],[883,876,323,338]],"s2_4":[[48,16,322,386],[464,21,326,376],[893,20,303,378],[13,500,391,253],[449,496,355,261],[851,488,388,277],[16,889,386,312],[439,894,375,302],[875,869,340,352]],"s2_5":[[29,33,359,351],[443,38,368,342],[902,30,285,357],[18,490,382,273],[438,508,377,237],[854,476,382,302],[18,904,381,281],[438,893,378,303],[855,888,379,313]],"s2_6":[[37,28,343,361],[454,32,346,353],[875,31,340,356],[25,497,368,259],[455,503,344,248],[859,491,371,272],[20,907,377,275],[451,886,352,317],[867,882,356,325]],"s2_7":[[22,69,374,279],[444,67,365,283],[889,58,311,302],[13,512,392,230],[445,507,363,240],[858,502,373,250],[18,914,381,261],[437,903,380,284],[854,917,382,256]],"s3_1":[[39,43,340,332],[449,49,356,319],[892,40,306,337],[27,497,363,260],[449,522,355,209],[862,483,365,287],[24,874,369,341],[446,884,361,321],[862,885,366,320]],"s3_2":[[34,41,349,335],[456,44,342,330],[914,29,262,359],[27,486,364,282],[448,514,357,226],[859,478,371,298],[24,907,370,275],[449,906,356,278],[861,879,368,332]],"s3_3":[[42,39,334,340],[456,41,342,335],[895,37,300,343],[25,495,367,263],[444,516,366,222],[863,485,364,283],[25,874,367,341],[434,882,385,326],[854,879,382,331]],"s3_4":[[37,29,343,360],[452,30,350,357],[897,30,296,358],[17,492,383,269],[441,511,372,231],[855,486,379,281],[16,871,386,347],[435,878,384,333],[848,879,394,332]],"s3_5":[[41,25,336,368],[453,27,347,364],[900,24,290,370],[18,486,381,282],[449,509,356,235],[850,476,390,302],[29,876,360,337],[442,883,370,323],[848,884,393,321]],"s4_1":[[44,39,330,340],[454,41,345,336],[894,35,302,348],[27,488,364,277],[455,516,343,222],[862,484,365,285],[16,875,386,340],[451,871,351,348],[857,887,375,316]],"s4_2":[[43,27,331,363],[450,36,353,345],[886,24,317,370],[22,497,373,259],[442,514,369,225],[857,489,375,276],[18,866,381,357],[447,870,359,349],[851,879,387,331]],"s4_3":[[37,21,343,376],[450,25,353,367],[877,17,336,384],[25,479,367,296],[440,494,373,266],[860,476,369,302],[16,862,385,366],[443,866,368,358],[854,877,381,335]],"s4_4":[[42,33,333,352],[453,38,348,342],[896,33,298,352],[31,503,355,247],[452,518,350,218],[862,486,365,281],[28,876,362,338],[445,879,363,332],[849,881,391,327]],"s4_5":[[43,32,331,354],[453,35,347,347],[892,30,305,357],[33,494,352,265],[458,516,337,221],[869,487,352,279],[24,861,370,367],[449,882,355,325],[847,882,395,325]]};
function npcLivePose(k){const r=NPC_LIVE_RECTS[k],b="assets/npcpet/"+k+".webp";return r?{on:1,u:"assets/npcpet/live/"+k+".webp",r,b,s:b}:null}
const NPC_PETS=[["s1_1","豬","斑斑"],["s1_2","豬","黑糖"],["s1_3","豬","粉粉"],["s1_4","浣熊","浣浣"],["s1_5","浣熊","小浣"],["s1_6","狗","奶昔"],["s1_7","狗","黑豆"],["s2_1","兔","垂垂"],["s2_2","兔","雪球"],["s2_3","倉鼠","金金"],["s2_4","倉鼠","瓜子"],["s2_5","水豚","卡皮"],["s2_6","龍貓","龍龍"],["s2_7","烏龜","慢慢"],["s3_1","狗","黃金"],["s3_2","狗","短腿"],["s3_3","狗","棉花"],["s3_4","狗","皺皺"],["s3_5","狗","柴柴"],["s4_1","貓","橘子"],["s4_2","貓","乳牛"],["s4_3","貓","布丁"],["s4_4","貓","虎斑"],["s4_5","貓","三花"]],NPET={};   // v6.36：NPC 家的毛孩（tools/npcpet 切的 24 隻），島主沒設定就照位置隨機配 1～2 隻
const npcCfg=slot=>(DB.npc||{})[(NPC0[slot]?'f_':'s')+slot]||null;
// v8.18：店面也可以養預設毛孩（slot＝'shop'｜'center'｜'pshop'｜'deco'，後端存 f_<代號>；沒設定＝沒有）
const isFacS=slot=>!!NPC0[slot];
function facNpc(pl){if(!isFacS(pl))return [];return npcPetL(pl).map(([k,nm],i)=>{const q=NPC_PETS.find(x=>x[0]===k),id='npf_'+pl+'_'+i+k,now=Date.now(),o=NPET[id];if(o){o.name=nm||q[2];o.bathAt=now;return id}
  NPET[id]=Object.assign({lastFed:Math.floor(now/(8*HOUR))*8*HOUR-2*HOUR},DB.me&&NPS().p[id]||{},{id,houseId:facHid(pl),name:nm||q[2],species:q[1],body:'assets/npcpet/'+k+'.webp',head:'assets/npcpet/'+k+'_h.webp',no:i,npc:k,pose:npcLivePose(k),trait:TRAITS[Math.floor(hash01(id+'tr')*TRAITS.length)],createdAt:now,bathAt:now});return id})}
function npcPetL(slot){const c=npcCfg(slot),ok=k=>NPC_PETS.some(q=>q[0]===k);if(c&&Array.isArray(c.p))return c.p.filter(x=>ok(x[0])).slice(0,3);if(NPC0[slot])return [];
  return NPC_PETS.slice().sort((a,b)=>hash01(slot+'np'+a[0])-hash01(slot+'np'+b[0])).slice(0,hash01('npcpn'+slot)<.5?1:2).map(q=>[q[0],q[2]])}
function npcHouse(slot){const h=npcHouse0(slot);if(!h)return h;const st=DB.me?NPS().p:{};h.pets.forEach(p=>Object.assign(p,st[p.id]||{}));h.poops=DB.me?npcPoops(h):[];h.guests=DB.me?npcGuests(h.id):[];return h}
function npcHouse0(slot){if(!window.MH||!MH.npcHome||!is3(slot))return;const key='npc'+slot,wk=MH.npcWk(),c=npcCfg(slot),sig=wk+'|'+JSON.stringify(c||0);if(NPCH[key]&&NPCH[key].sig===sig)return NPCH[key];
  const L=RG.slice().sort((a,b)=>hash01(a.r+'home')-hash01(b.r+'home')),g=L[(slot-S3)%L.length],d=c&&c.d&&c.d.mh?JSON.parse(JSON.stringify(c.d)):MH.npcHome(slot,wk),now=Date.now();
  const pets=npcPetL(slot).map(([k,nm],i)=>{const q=NPC_PETS.find(x=>x[0]===k),id='np'+slot+'_'+i+k;return NPET[id]={id,houseId:key,name:nm||q[2],species:q[1],body:'assets/npcpet/'+k+'.webp',head:'assets/npcpet/'+k+'_h.webp',no:i,npc:k,pose:npcLivePose(k),trait:TRAITS[Math.floor(hash01(id+'tr')*TRAITS.length)],lastFed:Math.floor(now/(8*HOUR))*8*HOUR-2*HOUR,createdAt:now,bathAt:now}});
  return NPCH[key]={id:key,npc:{r:g.r,n:g.n,slot,th:d.th,cus:!!(c&&c.d)},wk,sig,pets,name:g.n+'的家',style:1001+slot-S3,room:'basic1',toys:[],toys2:[],notes:[],poops:[],gifts:[],mh:d.mh,mi0:d.mi0||[],mi1:d.mi1||[]}}
// v6.38 NPC 家：便便、錢袋、餵飯、摸摸、零食、叫醒、遛遛都跟一般家一樣（不經過後端：每個玩家自己一份，存在 DB.game.nps；call() 一開頭先問 npcCall）
const NPC_PK=['lastFed','meals','mealDay','pats','treatDay','treatN','wakeUntil','bathAt'],NPOOP=3*HOUR,NDROP=4*HOUR;
function NPS(){const g=DB.game||(DB.game={});let s=g.nps;if(!s||typeof s!=='object')s=g.nps={};if(!s.p||typeof s.p!=='object')s.p={};['c','d','g'].forEach(k=>{if(!Array.isArray(s[k]))s[k]=[]});return s}
function npsPet(p){const o={};NPC_PK.forEach(k=>{if(p[k]!=null)o[k]=p[k]});NPS().p[p.id]=o;save()}
function npcPoops(h){const s=NPS(),P=Math.floor(Date.now()/NPOOP),n=(h.pets||[]).length,L=[];for(let q=P-2;q<=P;q++)for(let i=0;i<n;i++){const id='nq'+h.npc.slot+'_'+q+'_'+i;if(hash01(id)<.25||s.c.includes(id)||GONEPOOP[id])continue;L.push({id,x:Math.round(FLOOR.x0+60+hash01(id+'x')*(FLOOR.x1-FLOOR.x0-120)),y:Math.round(FLOOR.y0+60+hash01(id+'y')*(FLOOR.y1-FLOOR.y0-60))})}return L.slice(-5)}
const npcAmt=id=>50+Math.floor(hash01(id+'a')*8)*10;
function npcDrops(h){if(!h||!h.npc||!DB.me)return [];const s=NPS(),P=Math.floor(Date.now()/NDROP),L=[];for(let q=P-1;q<=P;q++){const id='nd'+h.npc.slot+'_'+q;if(hash01(id)>=.45||s.d.includes(id)||PICKED.has(id))continue;L.push({id,houseId:h.id,fl:1,x:Math.round(FLOOR.x0+80+hash01(id+'x')*(FLOOR.x1-FLOOR.x0-160)),y:Math.round(FLOOR.y0+70+hash01(id+'y')*(FLOOR.y1-FLOOR.y0-90)),amt:npcAmt(id),gold:false})}return L}
const npcGuests=hid=>{const now=Date.now();return NPS().g.filter(g=>+g.until>now&&(!hid||g.hid===hid))};
function npcCall(a,q){q=q||{};if(!DB.me)return;const s=NPS(),P=q.petId&&NPET[q.petId],H=isNpcId(q.houseId),now=Date.now();
  if(a==='pickCoin'&&/^nd/.test(q.dropId||'')){s.d=s.d.concat(q.dropId).slice(-300);save();return {amt:npcAmt(q.dropId)}}
  if(a==='pickCoin'&&/^fd/.test(q.dropId||'')){s.d=s.d.concat(q.dropId).slice(-300);save();return {amt:facAmt(q.dropId)}}
  if(a==='cleanPoop'&&H){s.c=s.c.concat(q.poopId).slice(-160);save();return {gone:false}}
  if(a==='visit'&&H)return true;
  if(a==='feedPets'&&(H||(q.petIds||[]).some(id=>NPET[id]))){const fed=[];(q.petIds||[]).forEach(id=>{const p=NPET[id];if(p){npsPet(p);fed.push(p.name)}});return {fed}}
  if(a==='pat'&&P){npsPet(P);return true}
  if(a==='treat'&&P){npsPet(P);return true}
  if(a==='wakePet'&&P){if(!(+P.wakeUntil>now))P.wakeUntil=now+(P.trait==='愛睡'?15:30)*60000;npsPet(P);return {wakeUntil:P.wakeUntil}}
  if(a==='bathPet'&&P){P.bathAt=now;npsPet(P);return {bathAt:now,coin:0}}
  if(a==='walkPet'||a==='walkHome'){const had=s.g.some(g=>g.petId===q.petId);s.g=s.g.filter(g=>g.petId!==q.petId&&+g.until>now);
    if(a==='walkPet'&&H){const g={hid:q.houseId,petId:q.petId,ownerId:DB.me.id,ownerNick:DB.me.nick,until:now+WALK_MIN*60000};s.g.push(g);save();if(ONLINE)apiRetry('walkHome',{playerId:DB.me.id,petId:q.petId}).catch(()=>{});return Object.assign({},g)}
    if(had)save()}}
// NPC 的家：島主改佈置、毛孩（後端 adminNpc）
async function npcSaveDeco(slot,d,was){const o=was===undefined?{slot,d}:{slot,d,was},r=adminPw()?await adminCall('adminNpc',o):await call('npcDeco',Object.assign(cred(),o));DB.npc=r.npc||DB.npc;return r}
async function npcSavePets(slot,p){const r=await adminCall('adminNpc',{slot,p});DB.npc=r.npc||DB.npc;return r}
function npcAdmin(hid){const fh=house(hid),fp=isFacH(fh)&&Object.keys(NPC0).find(k=>facHid(k)===hid)||'',h=fp?{name:FACN[fp]}:houseRaw(hid);if(!h||!fp&&!h.npc)return;const slot=fp||h.npc.slot,c=npcCfg(slot);let L=npcPetL(slot).map(x=>x.slice());
  const opt=k=>NPC_PETS.map(q=>`<option value="${q[0]}"${q[0]===k?' selected':''}>${q[2]}（${q[1]}）</option>`).join('');
  const draw=()=>{openModal(`<h3>NPC 設定・${esc(h.name)}</h3><p class="lead">最多養 3 隻，存好大家都看得到</p>
    <div class="npcpl">${L.map(([k,nm],i)=>`<div class="npcpr"><img src="assets/npcpet/${k}_h.webp" alt=""><select data-npk="${i}">${opt(k)}</select><input data-npn="${i}" maxlength="8" value="${esc(nm||'')}" placeholder="名字"><button class="act" data-npx="${i}">移除</button></div>`).join('')||'<p class="lead">還沒有養毛孩</p>'}</div>
    <div class="row2">${L.length<3?'<button class="act" id="npAdd">＋ 加一隻</button>':''}<button class="act" id="npRnd">隨機重配</button></div>
    <div class="row2"><button class="act primary" id="npSave">存毛孩</button>${!fp&&c&&c.p?'<button class="act" id="npPR">毛孩恢復自動</button>':''}</div>
    <div class="row2" style="margin-top:14px">${fp?'<button class="act" id="npStaff">👔 改員工</button>':''}<button class="act" id="npDeco"><span class="ii ic"><img src="assets/item/z4_01.webp" alt=""></span>改佈置</button>${fp?'':'<button class="act" id="npGr">授權玩家佈置</button>'}${!fp&&c&&c.d?'<button class="act danger" id="npDR">恢復每週自動換</button>':''}</div>
    ${fp?'':`<p class="lead" style="margin-top:8px">${c&&c.d?'現在固定用你排的佈置':'現在每週一自動換佈置'}</p>`}`);
    document.querySelectorAll('[data-npk]').forEach(s=>s.onchange=()=>{const i=+s.dataset.npk,q=NPC_PETS.find(x=>x[0]===s.value);L[i]=[s.value,q[2]];draw()});
    document.querySelectorAll('[data-npn]').forEach(s=>s.oninput=()=>{L[+s.dataset.npn][1]=s.value.trim()});
    document.querySelectorAll('[data-npx]').forEach(b=>b.onclick=()=>{L.splice(+b.dataset.npx,1);draw()});
    const ad=$('#npAdd');if(ad)ad.onclick=()=>{const q=NPC_PETS.filter(q=>!L.some(x=>x[0]===q[0]))[Math.floor(Math.random()*20)]||NPC_PETS[0];L.push([q[0],q[2]]);draw()};
    $('#npRnd').onclick=()=>{const n=1+Math.floor(Math.random()*2);L=NPC_PETS.slice().sort(()=>Math.random()-.5).slice(0,n).map(q=>[q[0],q[2]]);draw()};
    const done=async(f,msg)=>{try{await f();toast(msg);closeModal();if(fp){if(home&&home.fac===fp){home.pets.filter(r=>NPET[r.id]).forEach(r=>{if(r.tp)hTpEnd(r);if(r.el)r.el.remove()});home.pets=home.pets.filter(r=>!NPET[r.id]);facSync()}return}if(typeof home!=='undefined'&&home&&home.id===hid&&window.MH){MH.close();renderHome()}}catch(e){toast(fp&&/位置不對/.test(e.message)?'要先更新後端 v133 才能存':'沒存到：'+e.message)}};
    if($('#npGr'))$('#npGr').onclick=()=>npcGrantSheet(slot);
    const st=$('#npStaff');if(st)st.onclick=()=>npcSheet(fp);
    $('#npSave').onclick=()=>done(()=>npcSavePets(slot,L.map(([k,n])=>[k,n||NPC_PETS.find(q=>q[0]===k)[2]])),'毛孩存好了');
    const pr=$('#npPR');if(pr)pr.onclick=()=>done(()=>npcSavePets(slot,null),'毛孩改回自動配');
    const dr=$('#npDR');if(dr)dr.onclick=()=>{if(!dr.dataset.ok){dr.dataset.ok=1;dr.textContent='再按一次確定';return}done(()=>npcSaveDeco(slot,null),'改回每週自動換了')};
    $('#npDeco').onclick=()=>{closeModal();if(fp)return facEdOn(fp);MH.npcEdit();toast('免費、不扣背包，什麼都可以放；按「完成」就存起來')}};
  draw()}   // v4.77 島主：舊旅客全部藏起來（公園、委託、代班、圖鑑都不出現；資料、好感、公仔、感謝狀保留）
// 每小時重新分配一次（大家看到的一樣）：舒適度高的民宿先挑 → 0～2 隻去旅行 → 最多 3 隻去島民家晃 → 其他在公園
let GPLAN=null;
function guestPlan(){const k=Math.floor(Date.now()/HOUR),inns=DB.houses.filter(h=>!isSpecialH(h)&&hasF2(h)&&guestN(comfortOf(h))>0).sort((a,b)=>comfortOf(b)-comfortOf(a)||(a.id<b.id?-1:1));
  const sig=k+'|'+inns.map(h=>h.id+':'+comfortOf(h)).join(',')+'|'+DB.houses.length+'|'+DB.houses.map(h=>window.MH&&MH.on(h)?MH.comfortN(h,1):+h.inn2?(h.toys3||[]).length:'').join(',');if(GPLAN&&GPLAN.sig===sig)return GPLAN;
  const pool=RG.slice().sort((a,b)=>hash01(k+'g'+a.i)-hash01(k+'g'+b.i)),plan={sig,inn:{},visit:{},park:[],top:inns[0]||null};
  // v3.19：旅客全島不重複（同一位不會同時在兩個地方，才好抓小偷）。民宿和民宿2 一起照舒適度排，從同一批旅客輪流分
  const c3=h=>window.MH&&MH.on(h)?MH.comfortN(h,1):Math.min(TOY2_MAX,(h.toys3||[]).length)*2,rooms=inns.map(h=>({key:h.id,c:comfortOf(h)})).concat(DB.houses.filter(h=>!isSpecialH(h)&&(+h.inn2||(window.MH&&MH.innCount(h)>1))&&guestN(c3(h))>0).map(h=>({key:h.id+'#3',c:c3(h)}))).sort((a,b)=>b.c-a.c||(a.key<b.key?-1:1));
  let cap=Math.max(0,pool.length-3);   // 留 3 位給來家裡晃
  rooms.forEach(r=>{const n=Math.min(guestN(r.c),cap);cap-=n;plan.inn[r.key]=pool.splice(0,n)});
  pool.splice(0,Math.floor(hash01(k+'trip')*3));   // 出去旅行
  const homes=DB.houses.filter(h=>!isSpecialH(h)).map(h=>h.id).sort((a,b)=>hash01(k+'h'+a)-hash01(k+'h'+b));
  homes.slice(0,Math.min(3,pool.length)).forEach(hid=>{plan.visit[hid]=pool.shift()});
  plan.park=pool;GPLAN=plan;return plan}   // 公園：沒排到民宿的新居民
const GUEST_LINES={park:['公園的空氣好好～','今天天氣真好','我在找好住的民宿','這裡的噴水池好漂亮','要不要一起散步？'],visit:['你家好可愛！','借我坐一下下～','這裡的毛孩好有禮貌','我只是路過看看','你家玩具好多喔'],inn:GUEST_SAY};
// 跟旅客說話：每隻每天第一次會送小禮物（每天最多 10 份，v1.75）
function guestTalk(g,where,el){if(!needMe())return;if(questTalk(g,where,el))return;if(where!=='park'&&scamTry(g,where,el))return;   // v9.64 島主：公園不要有詐騙
  earn('npc');const P=guestPlan(),L=GUEST_LINES[where]||GUEST_SAY;let t=L[Math.floor(Math.random()*L.length)];
  if(where!=='inn'&&P.top&&Math.random()<.4)t=`聽說「${P.top.name}」的民宿很舒服！`;sayOn(el,t);sfx('tap');
  const gm=DB.game,d=todayTW();if(!gm.gt||gm.gt.d!==d)gm.gt={d,ids:[]};if(!gm.gt.n)gm.gt.n=0;if(gm.gt.ids.includes(g.i)||gm.gt.n>=GIFT_DAY)return;gm.gt.ids.push(g.i);save();if(Math.random()>GIFT_P)return;gm.gt.n++;
  const r=Math.random(),T=Object.entries(ITEMS).filter(([k,x])=>x.kind==='treat'&&!x.bday&&!x.limited&&!x.off&&x.price>0),Y=Object.entries(ITEMS).filter(([k,x])=>x.kind==='toy'&&!x.limited&&!x.off&&x.price>0&&x.price<=250);
  if(r<.7){const [id,x]=T[Math.floor(Math.random()*T.length)];bagAdd(id,1);setTimeout(()=>{sfx('gift');toast(`${g.n}送你一個「${x.name}」！放進背包了 🎁`)},600)}
  else{const [id,x]=Y[Math.floor(Math.random()*Y.length)];bagAdd(id,1);setTimeout(()=>{sfx('gift');toast(`${g.n}送你一個玩具「${x.name}」！放進背包了 🎁`)},600)}}
