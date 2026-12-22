// 毛很多｜毛毛公園（新公園，第 9 批 12/19 試做；v9.64 舊公園拔掉、開放給大家）
// 小島點公園（js/park.js parkOpen）→ 用到才載入這個檔。
// 底圖 assets/park2/map.webp（高清 2320×2710，座標照 1160×1355 算），物件座標＝底圖像素：x＝底部中間、y＝底部、w＝寬。
// 佈置存在這支手機（localStorage mhd_pk2）；「複製位置」把目前位置複製起來，貼給 Claude 就能改成預設。
// 素材：tools/park2/prep.py 從 PARK_ASSETS 切；幸運草大圖 tools/park2/bake_clover.py；狗能跑的草地、魚能游的水 tools/park2/grid.py（GRID／WATER）。
// 毛孩：遛來公園的（大家的，guestsOf）＋在公園打工的環保小尖兵（workersAt）；貓自己跳上跳下貓跳台（SEATS）、點貓跳台草地上的貓會陸續跳上來；其他在草地走。旅客照 guestPlan 的公園旅客，點了跟家裡一樣聊天、送小禮物、接委託
// 貓跳台照路線一格一格跳（EDGE：樹樁階梯→吊橋／吊床→平台），貓在台上、地上一樣大；蝴蝶有時飛去噴水池停（FSPOT）；點幸運草、蘑菇打開小畫面（js/park2-dig.js）。
// 撿垃圾：點垃圾放進下面的框（BAG；v9.95 存在玩家存檔 DB.game.pkbag，離開公園也還在），拖到垃圾桶／回收桶（丟對給少少經驗和錢）；有時撿到失物（PKP.LOST 32 樣）交給 Lily；旅客偶爾來認領（LC）。
// 第 10 批：草地設施（DEF7）、能翻找的（P.srch）、旅客坐野餐墊＋野餐忘了東西（PQ）、Lily 收失物、寶箱、找幸運草的旅客（dyn）；規則在 js/park2-play.js
(function(){
const W=1160,H=1355,A='assets/park2/',KEY='mhd_pk2';
// 素材表：名字、圖、預設寬
const P={
  office:{n:'公園服務處',w:285},tower:{n:'貓跳台',w:280},fountain:{n:'噴水池',w:150},
  bench:{n:'長椅',w:110},lamp:{n:'路燈',w:26},trash:{n:'垃圾桶',w:48},recycle:{n:'回收桶',w:44},
  sign:{n:'公園立牌',w:44},lost:{n:'失物招領箱',w:70},cart:{n:'菜叔的車',w:100},veg:{n:'菜叔',w:46},
  apple:{n:'蘋果樹',w:100},orange:{n:'橘子樹',w:95},tree0:{n:'大樹 1',w:110},tree1:{n:'大樹 2',w:110},
  stump:{n:'樹樁',w:75},mush:{n:'蘑菇',w:45},mush2:{n:'咖啡色香菇',w:22},chest:{n:'寶箱',w:34},bush:{n:'小樹叢',w:50},fapple:{n:'掉下來的蘋果',w:14},forange:{n:'掉下來的橘子',w:14},tmap:{n:'藏寶圖',w:24},
  fly_butterfly:{n:'蝴蝶（會飛）',w:40,fly:1},fly_dragonfly:{n:'蜻蜓（會飛）',w:45,fly:1},fly_ladybug:{n:'瓢蟲（會飛）',w:32,fly:1},
  beetle:{n:'鍬形蟲',w:20},ladybug:{n:'瓢蟲',w:16},koi:{n:'錦鯉',w:28,swim:1},koi2:{n:'白錦鯉',w:26,swim:1},
  bottle:{n:'寶特瓶',w:16},can:{n:'鋁罐',w:18},paper:{n:'紙團',w:18},peel:{n:'香蕉皮',w:22},
  clover_tl:{n:'幸運草（左上大片）',w:206,flat:1},clover_tr:{n:'幸運草（右上大片）',w:436,flat:1},
  patch0:{n:'草堆 1',w:60},patch1:{n:'草堆 2',w:50},patch2:{n:'草堆 3',w:50},three:{n:'三葉草',w:14},four:{n:'四葉草',w:14},
  z6_67:{n:'網球',w:22,it:1},z6_69:{n:'紅色飛盤',w:34,it:1},z6_70:{n:'繩結',w:40,it:1},z6_71:{n:'骨頭',w:38,it:1},
  // 第 10 批草地設施（PARK_ASSETS/lawn，tools/park2/prep_dig.py 切）；srch＝可以翻找、flat＝貼地（野餐墊）
  lw_b0:{n:'大老樹（鞦韆）',w:270,srch:'樹洞'},lw_b1:{n:'涼亭',w:140},lw_b2:{n:'工具小木屋',w:110},lw_b3:{n:'繡球花圃',w:130,srch:'繡球花叢'},lw_b4:{n:'鬱金香花圃',w:120,srch:'鬱金香花叢'},lw_b5:{n:'布隧道',w:170,srch:'布隧道'},
  lw_s0:{n:'狗狗跳圈',w:70},lw_s1:{n:'狗狗平衡木',w:90},lw_s2:{n:'狗狗繞桿',w:96},lw_s3:{n:'狗狗跨欄',w:80},lw_s4:{n:'紅白野餐墊',w:130,flat:1,mat:1},lw_s5:{n:'藍白野餐墊',w:130,flat:1,mat:1},
  lw_s6:{n:'野餐籃',w:52,srch:'野餐籃'},lw_s7:{n:'野餐點心盤',w:44},lw_s8:{n:'木頭長椅',w:90},lw_s9:{n:'鳥屋',w:34},lw_s10:{n:'小鳥水盆',w:40},lw_s11:{n:'手推車',w:72,srch:'手推車'},
  lw_s12:{n:'石頭堆',w:70},lw_s13:{n:'木頭圍籬',w:70},lw_s14:{n:'小風車',w:32},lw_s15:{n:'落葉堆',w:64,srch:'落葉堆'}
};
// 走路圖先載好，才不會走第一步時卡在站姿（看起來像飄）
[1,2,3,4].forEach(i=>{new Image().src=A+'staff_walk'+i+'.webp';new Image().src='assets/shop2/npc_veg_walk'+i+'.webp'});
// 預設位置：[名字, x, y, 寬, 翻面]（12/19 島主擺好、按「複製位置」給的）
const DEF1=[['office',270,396,314],['sign',447,333,44],['lost',310,401,52],['lamp',689,397,26],['lamp',207,551,26],['lamp',463,540,26],['lamp',697,540,26],['lamp',463,676,26],['lamp',700,676,26],['fountain',578,612,150],['bench',322,557,135],['bench',831,564,109],['cart',544,480,136],['veg',655,470,62],['recycle',928,666,44],['trash',973,668,48],['tower',233,996,410],['apple',810,165,100],['orange',930,218,95],['mush',293,144,23],['mush',266,151,25],['stump',247,1210,75],['z6_67',286,1078,22],['tree1',965,134,110],['tree1',128,458,110,1],['tree0',713,1289,110],['tree0',1038,1060,110],['tree1',974,1183,110],['apple',857,1254,133],['z6_69',148,1102,34],['fly_butterfly',95,640,40,1],['fly_butterfly',1085,560,34],['fly_dragonfly',964,349,37,1],['fly_dragonfly',520,250,35],['fly_ladybug',700,880,32,1],['beetle',164,244,10],['ladybug',795,95,16],['koi',934,384,28],['koi2',1000,396,26],['bottle',640,800,16],['can',880,1010,18],['paper',470,1180,18],['peel',451,855,22],['koi',886,379,24],['koi',1066,415,28],['koi2',978,416,24],['koi2',554,229,20],['fly_butterfly',255,462,30],['fly_butterfly',600,590,30,1],['fly_butterfly',60,470,36],['fly_butterfly',1110,850,40,1],['fly_butterfly',120,1240,40],['fly_butterfly',980,1290,32,1],['fly_butterfly',870,150,30],['mush',270,122,21],['mush',304,156,14],['mush',284,172,19],['mush',297,115,23],['mush',314,129,14],['mush',323,152,21],['mush',323,111,14],['ladybug',802,222,11],['fly_ladybug',856,207,22,1],['mush',340,96,10],['mush',335,122,10]];
// 第 5 版（12/19 島主：幸運草位置可以 → 合成兩張大圖當地面，tools/park2/bake_clover.py；之後點了換頁面玩）
const DEF5=[['clover_tl',142,235,206],['clover_tr',941,239,436]];
// 第 6 版（12/20 島主：還沒放的素材放上）：咖啡色香菇（紅蘑菇堆裡、樹樁旁）、寶箱（藏在右下大樹後）、小樹叢、樹下掉的蘋果橘子、立牌旁的藏寶圖
const DEF6=[['mush2',288,138,20],['mush2',312,168,16],['mush2',258,1222,24],['mush2',277,1214,18],['mush2',232,1219,16],['bush',95,700,50],['bush',1110,700,46,1],['bush',640,1320,50],['fapple',786,182,14],['fapple',834,190,13],['fapple',830,1272,14],['forange',904,236,14],['forange',952,242,13],['tmap',478,346,24]];
// 第 7 版（12/20 第 10 批）：草地設施＝下面大草地：大老樹＋鞦韆、野餐墊 2 塊（旅客會坐）、狗狗運動場（隧道、跳圈、繞桿、跨欄、平衡木）、工具小木屋、手推車、落葉堆；左邊圓草地：繡球花圃、鳥屋、水盆；右邊：涼亭、鬱金香花圃；寶箱改成有時才出現（PKP 寶箱）
const DEF7=[['lw_b0',560,1010,270],['lw_s4',700,1150,130],['lw_s5',520,1190,130],['lw_s6',790,1120,52],['lw_s7',700,1125,44],['lw_b5',900,900,170],['lw_s0',1010,960,70],['lw_s2',780,930,96],['lw_s3',880,1010,80],['lw_s1',760,840,90],
  ['lw_s15',445,1255,64],['lw_s11',365,1255,72],['lw_b2',600,1300,110],['lw_s8',440,1120,90],['lw_b3',215,675,130],['lw_s9',140,620,34],['lw_s10',395,690,40],['lw_b1',990,620,140],['lw_b4',820,700,120],['lw_s14',70,1080,32],['lw_s12',70,880,70],['lw_s13',1070,860,70],['lw_s13',1070,800,70]];
const DEF=[[DEF1,1],[DEF5,5],[DEF6,6],[DEF7,7]].flatMap(([L,v])=>L.map(([k,x,y,w,f])=>({k,x,y,w:w||P[k].w,v,...(f?{f:1}:{})})));
const DV=7;  // 預設位置的版本：島主手機存的是舊版時，新加的東西自動補進去
const DROP={5:k=>/^(patch|three|four)/.test(k),7:k=>k==='chest'};  // 那一版拿掉的東西（第 5 版：一叢一叢的幸運草換成大圖）
const GRID={"G":16,"cols":73,"g":["0","0000000000000000002","0000000000000000028","0000000000000000002","0e00000300000000000","0480100000000000000","00201f0000003f87000","003c3f0000003f86000","00fe3f0000003ffe000","00fffe0000007fff000","007ffc0000007fff802","00fffc00000067ffe1e","01e3fc00000001ffc0e","0181fe00000001ffc08","00008000000000e0000","0000002000000000000","0","00087f0000000000000","0008ffc000000000000","0010fff800000000000","0031fff800000000000","0021fff804000000000","0083fff004000000000","000ffff000800000000","061ffff8081c2000000","083ffffc1c184000000","007ffffe1c784000000","01ffffff1ff86000000","00ffe07e1ffc0000000","007e00001ff00000000","0078000030000000000","00601f800000fc00000","0040fff00000ffc0000","0083fff800007fe0000","0087fff000003fe0000","0007fff000003fe0000","0007fff000001ff0400","0003fff000001ffff00","0001ff3000003ffff06","0000701800007ffff86","0000006000003ffff84","0000000000000ffff00","00000003c00e00ffc00","0003c00fffff0000000","0007ffffffffc000000","000ffffffffffc000c0","003ffffffffffffe040","007fffffffffffff830","007fffffffffffffe10","007ffffffffffffff00","0c7ffffffffffffff80","087ffffffffffffff80","00fffffffffffffffc0","00fffffffffffffffe0","01fffffffffffffffe0","03fffffffffffffffe0","03ffffffffffffffff0","07ffffffffffffffff0","07ffffffffffffffff0","07ffffffffffffffff0","07ffffffffffffffff0","03ffffffffffffffff0","03ffffffffffffffff0","03fffffffffffffffe0","01fffffffffffffffe0","00fffffffffffffffe0","007ffffffffffffffc0","003ffffffffffffffc0","087ffffffffffffff80","0d3ffffffffffffff80","003ffffffffffffff00","007fffffffffffffe00","003fffffffffffffe00","001fffffffffffffc00","001fffffffffffff818","0001fffffffffffe000","0000fffffffffffc000","00007fffffffffe0000","00001fffffffff80000","000003fffffff000000","0000007ffffe0000000","0","0000000000000020000","00000e0000003c2000a","0"]},WATER=[[640,50],[650,50],[640,60],[630,70],[640,70],[620,80],[630,80],[640,80],[620,90],[630,90],[640,90],[590,140],[600,140],[610,140],[580,150],[590,150],[600,150],[610,150],[580,160],[590,160],[600,160],[610,160],[580,170],[590,170],[600,170],[610,170],[540,210],[530,220],[520,230],[930,330],[940,330],[950,330],[960,330],[970,330],[880,340],[890,340],[900,340],[910,340],[920,340],[930,340],[940,340],[950,340],[960,340],[970,340],[870,350],[880,350],[890,350],[900,350],[910,350],[920,350],[930,350],[940,350],[950,350],[960,350],[970,350],[980,350],[720,360],[860,360],[870,360],[880,360],[890,360],[900,360],[910,360],[920,360],[930,360],[940,360],[950,360],[960,360],[970,360],[980,360],[990,360],[1000,360],[1010,360],[860,370],[870,370],[900,370],[910,370],[920,370],[930,370],[940,370],[950,370],[960,370],[970,370],[980,370],[990,370],[1000,370],[1010,370],[1020,370],[850,380],[860,380],[920,380],[930,380],[940,380],[950,380],[960,380],[970,380],[980,380],[990,380],[1000,380],[1010,380],[1020,380],[1030,380],[1040,380],[1050,380],[1060,380],[1070,380],[1080,380],[1090,380],[930,390],[940,390],[950,390],[960,390],[970,390],[980,390],[990,390],[1000,390],[1010,390],[1020,390],[1030,390],[1040,390],[1050,390],[1060,390],[1070,390],[1080,390],[1090,390],[940,400],[950,400],[960,400],[970,400],[980,400],[990,400],[1000,400],[1010,400],[1020,400],[1030,400],[1040,400],[1050,400],[1060,400],[1070,400],[1080,400],[1090,400],[950,410],[960,410],[970,410],[980,410],[990,410],[1000,410],[1010,410],[1020,410],[1030,410],[1040,410],[1050,410],[1060,410],[1070,410],[1080,410],[950,420],[960,420],[990,420],[1000,420],[1010,420],[1020,420],[1030,420],[1040,420],[1050,420],[1060,420],[1070,420],[940,430],[950,430],[1000,430],[1010,430],[1040,430],[1050,430],[1060,430],[1050,440],[1050,450],[1050,470]];
// 貓跳台九個貓位：[中心 x, 底 y, 寬]（佔貓跳台圖的比例；tools/park2/info.json tower_seats），第 2、6 個是睡覺位
const SEATS=[[0.2895,0.3497,0.0805],[0.6201,0.294,0.1186],[0.1271,0.5331,0.0855],[0.4548,0.5,0.0975],[0.7415,0.5009,0.084],[0.435,0.7051,0.1017],[0.8722,0.7439,0.0953],[0.2549,0.9036,0.1172],[0.6617,0.7892,0.0777]],SEAT_SLEEP=[1,5];
const CSS=`body:has(#pk2) #modal{z-index:99999}
#pk2{position:fixed;inset:0;z-index:9000;background:#9fd27a;-webkit-user-select:none;user-select:none}
#pk2 .pk2v{position:absolute;inset:0;z-index:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain}
#pk2 .pk2i{position:relative;margin:auto}#pk2 .pk2map{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.pk2o{position:absolute;transform:translate(-50%,-100%);border:0;padding:0;background:none;-webkit-tap-highlight-color:transparent}
.pk2o .pk2in{position:relative;width:100%}.pk2o.f .pk2in{transform:scaleX(-1)}
.pk2o img{display:block;width:100%;pointer-events:none;-webkit-user-drag:none}
.pk2o .lw{position:absolute;left:53.7%;top:36%;width:23.3%;height:40%;overflow:hidden;border-radius:48% 48% 0 0/28% 28% 0 0}.pk2o .stf{position:absolute;width:auto;height:85%;top:100%;transform:translate(-50%,-100%)}.pk2o .stf.fl{transform:translate(-50%,-100%) scaleX(-1)}.pk2o .stt{position:absolute;width:0;height:0;top:40%}.pk2o .stt .nm,.pk2o.veg .nm{position:absolute;left:50%;bottom:2px;transform:translateX(-50%);font-size:11px;font-weight:700;color:#5a3d22;background:#fff9ef;border-radius:8px;padding:0 6px;white-space:nowrap}.pk2o .stt .say{bottom:22px}.pk2o .ov{position:absolute;inset:0;height:100%}
.pk2f{width:100%;aspect-ratio:1;background:url(${A}fountain.webp?v=937) 0 0/400% 100% no-repeat;animation:pk2f .72s steps(4) infinite}
@keyframes pk2f{to{background-position:133.333% 0}}body.idle .pk2f,body.idle .pk2fly,body.idle .flt,body.idle .swm{animation-play-state:paused}
.pk2fly{width:100%;aspect-ratio:160/167;background:0 0/300% 100% no-repeat;animation:pk2w .3s steps(2,jump-none) infinite alternate}@keyframes pk2w{to{background-position:100% 0}}
.flt{animation:pk2flt 6s ease-in-out infinite}@keyframes pk2flt{0%,100%{transform:translate(0,0)}25%{transform:translate(18px,-10px)}50%{transform:translate(30px,4px)}75%{transform:translate(10px,12px)}}
.swm{transform-origin:50% 50%}#pk2.ed .flt{animation:none}
.pk2pet{position:absolute;transform:translate(-50%,-100%);pointer-events:auto;border:0;padding:0;background:none}.pk2pet img{display:block;width:100%}.pk2o .pk2pet{position:absolute}@keyframes pk2cr{to{transform:scale(1.08,.84)}}@keyframes pk2ld{30%{transform:scale(1.1,.82)}70%{transform:scale(.96,1.05)}}.pk2pet .pj{transform-origin:50% 100%}.pk2pet.fl img{transform:scaleX(-1)}
.pk2fris{animation:pk2fr 1.2s cubic-bezier(.2,.6,.4,1)}@keyframes pk2fr{0%{transform:none}20%{transform:translateY(-140%) rotate(-7deg) scale(1.1)}55%{transform:translateY(-190%) rotate(5deg) scale(1.12)}85%{transform:translateY(-80%) rotate(-3deg)}100%{transform:none}}
#pk2 .pk2bag{position:absolute;left:10px;right:76px;bottom:max(96px,calc(env(safe-area-inset-bottom) + 62px));height:60px;background:rgba(255,249,239,.28);border:2px solid rgba(255,249,239,.6);border-radius:16px;display:flex;align-items:center;gap:6px;padding:0 8px;z-index:3;overflow-x:auto}#pk2.ed .pk2bag{display:none}
#pk2 .pk2bag span{font-size:12px;font-weight:700;color:#fff;text-shadow:0 1px 3px rgba(60,40,20,.75)}#pk2 .pk2bag button{flex:0 0 44px;height:44px;border:2px solid transparent;border-radius:10px;background:rgba(255,249,239,.35);padding:3px;touch-action:none}#pk2 .pk2bag button.on{border-color:#ff8fab;background:#ffe3ea}#pk2 .pk2bag img{width:100%;height:100%;object-fit:contain;pointer-events:none}
#pk2 .pk2gh{position:absolute;width:52px;transform:translate(-50%,-60%);pointer-events:none;z-index:5;filter:drop-shadow(0 4px 4px rgba(0,0,0,.3))}.pk2bin .pk2in{animation:pk2bn .5s}@keyframes pk2bn{30%{transform:scale(1.15,.9)}60%{transform:scale(.95,1.08)}}.pk2sh{animation:pk2sh .45s}@keyframes pk2sh{20%{transform:rotate(-3deg)}40%{transform:rotate(3deg)}60%{transform:rotate(-2deg)}80%{transform:rotate(1deg)}}
.pk2roll{transition:transform 1.3s ease-out}
#pk2 .pk2pp{position:absolute;left:10px;right:10px;top:calc(env(safe-area-inset-top) + 60px);max-height:50%;overflow:auto;background:#fff9ef;border-radius:16px;padding:10px;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.25);display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
#pk2 .pk2pp button{border:2px solid transparent;background:#f3e6d3;border-radius:10px;padding:4px;font-size:11px;color:#5a3d22}#pk2 .pk2pp button small{display:block;font-size:9px;color:#a07a55}#pk2 .pk2pp button.on{border-color:#ff8fab;background:#ffe3ea}#pk2 .pk2pp img{width:100%;aspect-ratio:1;object-fit:contain}
.pk2o.veg img{transition:none}.pk2o.veg .nm{bottom:auto;top:-14px}.pk2pet.wk .pj{animation:pk2hop .29s infinite}.pk2pet.wk.fast .pj{animation-duration:.19s}@keyframes pk2hop{0%,100%{transform:none;animation-timing-function:cubic-bezier(.25,.6,.5,1)}50%{transform:translateY(-7%);animation-timing-function:cubic-bezier(.5,0,.75,.4)}}
#pk2.ed .pk2o{touch-action:none;outline:1px dashed rgba(255,255,255,.7)}#pk2.ed .pk2o.sel{outline:2px solid #ff8fab;outline-offset:2px}
#pk2 .pk2top{position:absolute;left:12px;top:calc(env(safe-area-inset-top) + 12px);z-index:2}#pk2 .pk2top .pill{display:flex;align-items:center}
#pk2 .pk2rm{position:absolute;right:10px;top:calc(env(safe-area-inset-top) + 10px);z-index:4;display:flex;flex-direction:column;align-items:center;gap:8px}#pk2 .pk2rm .rb{background:none;border:0;padding:0;display:flex;flex-direction:column;align-items:center;font-family:inherit;cursor:pointer}#pk2 .pk2rm .rc{position:relative;width:58px;height:58px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fffaf1,#ffe6b8);border:3px solid #fff;box-shadow:0 0 0 2px #e8a94f,0 4px 0 #c98a3a,0 6px 10px rgba(90,60,40,.25);display:flex;align-items:center;justify-content:center}#pk2 .pk2rm .rc img{width:40px;height:40px;object-fit:contain}#pk2 .pk2rm .rb b{margin-top:5px;padding:1px 9px 2px;border-radius:999px;background:#fff8ea;border:1.5px solid #e8a94f;color:#7a4a25;font-size:12.5px;font-weight:800;line-height:1.3}#pk2 .pk2rm .rb:active .rc{transform:scale(.92)}#pk2 .pk2rm .act{font-size:12px;padding:3px 9px}#pk2 .pk2rm .jdot{position:absolute;right:-5px;top:-5px;margin:0;min-width:16px;height:16px;border-radius:8px;background:#ff6b6b;color:#fff;font:700 10px/16px sans-serif;font-style:normal}
.pk2pet .pnm{position:absolute;left:50%;top:100%;transform:translateX(-50%);font-size:9px;font-weight:700;color:#5a3d22;background:rgba(255,249,239,.85);border-radius:6px;padding:0 4px;white-space:nowrap;pointer-events:none}.pk2pet.wkr .pnm{background:#d9f2d0;color:#2f6b2a}.pk2o .pk2pet .pnm{display:none}
.pk2gst .lcm{position:absolute;right:-6px;top:-2%;width:18px;height:18px;border-radius:50%;background:#7ec8f0;color:#fff;border:2px solid #fff;font:900 11px/14px sans-serif;font-style:normal;text-align:center;pointer-events:none}
.pk2gst .qmark,.pk2q .qmark{position:absolute;left:50%;top:-4%;transform:translate(-50%,-100%);width:18px;height:18px;border-radius:50%;background:#ffcf3f;color:#8a4a00;border:2px solid #fff;font:900 12px/18px sans-serif;text-align:center;pointer-events:none;animation:qbob 1.2s ease-in-out infinite}.pk2gst .qmark.rdy{background:#4cc173;color:#fff}
#pk2 button.pb{border:0;border-radius:14px;background:#fff9ef;color:#5a3d22;font-weight:700;font-size:14px;padding:8px 12px;box-shadow:0 2px 6px rgba(0,0,0,.18)}
#pk2 .pk2tool{position:absolute;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 10px);display:none;flex-wrap:wrap;gap:6px;justify-content:center;z-index:2}
#pk2.ed .pk2tool{display:flex}#pk2 .pk2tool button.pb{font-size:13px;padding:7px 10px}
#pk2 .pk2fb{position:absolute;left:0;right:0;bottom:0;z-index:4}#pk2.ed .pk2fb{display:none}
#pk2 .pk2zm{position:absolute;right:10px;bottom:max(166px,calc(env(safe-area-inset-bottom) + 132px));display:flex;flex-direction:column;gap:6px;z-index:2}#pk2.ed .pk2zm{bottom:calc(env(safe-area-inset-bottom) + 150px)}#pk2 .pk2zm button.pb{width:40px;height:40px;padding:0;font-size:20px}
#pk2 .pk2pal{position:absolute;left:8px;right:8px;bottom:calc(env(safe-area-inset-bottom) + 100px);max-height:45%;overflow:auto;background:#fff9ef;border-radius:16px;padding:8px;display:grid;grid-template-columns:repeat(4,1fr);gap:6px;z-index:3;box-shadow:0 4px 14px rgba(0,0,0,.25)}
#pk2 .pk2pal button{border:0;background:#f3e6d3;border-radius:10px;padding:4px;font-size:11px;color:#5a3d22}#pk2 .pk2pal img{width:100%;aspect-ratio:1;object-fit:contain;display:block}
#pk2 .pk2m{position:absolute;display:flex;gap:4px;transform:translate(-50%,-110%);z-index:99999}#pk2 .pk2m{transform:translate(-50%,-135%)}#pk2 .pk2m button{white-space:nowrap;border:0;border-radius:12px;background:#fff9ef;font-size:12px;font-weight:700;color:#5a3d22;padding:6px 8px;box-shadow:0 2px 6px rgba(0,0,0,.2)}`;
let V,S,I,L=[],z=0,ed=false,sel=-1,tm=0,tm2=0,tm3=0;
const load=()=>{let s=null;try{s=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!s)return DEF.map(o=>({...o}));
  let a=Array.isArray(s)?s:s.L,ver=Array.isArray(s)?(a.some(o=>o&&/^fly_|^koi/.test(o.k))?2:1):+s.v||1;a=(a||[]).filter(o=>o&&P[o.k]);
  for(const v in DROP)if(ver<+v)a=a.filter(o=>!DROP[v](o.k));
  return a.concat(DEF.filter(o=>o.v>ver).map(o=>({...o})))};
const keep=()=>{try{localStorage.setItem(KEY,JSON.stringify({v:DV,L}))}catch(e){}};
const src=k=>P[k].it?'assets/item/'+k+'.webp':A+k+'.webp';
function inner(o){
  if(o.k==='fountain')return '<div class="pk2f"></div>';
  if(P[o.k].fly)return '<div class="flt"><div class="pk2fly" style="background-image:url('+A+o.k+'.webp)"></div></div>';
  if(P[o.k].swim)return '<div class="swm"><img src="'+A+o.k+'.webp" alt=""></div>';
  if(o.k==='cart')return '<img src="assets/shop2/shop_veg.webp" alt="">';
  if(o.k==='office')return '<img src="'+A+'office.webp" alt=""><div class="lw"><img class="stf" src="'+A+'staff_stand.webp" alt="" style="left:'+lwx(65.3)+'%"></div><img class="ov" src="'+A+'office_f.webp" alt=""><div class="stt" style="left:65.3%"><span class="nm">Lily</span></div>';
  if(o.k==='tower')return '<img src="'+A+'tower.webp" alt=""><img class="ov" src="'+A+'tower_f.webp" alt="">';
  if(o.k==='veg')return '<img src="assets/shop2/npc_veg_stand.webp" alt="">';
  return '<img src="'+src(o.k)+'" alt="">'}
function place(el,o){Object.assign(el.style,{left:o.x/W*100+'%',top:o.y/H*100+'%',width:o.w/W*100+'%',zIndex:P[o.k].flat?1:Math.round(o.y)})}
function draw(){I.querySelectorAll('.pk2o').forEach(e=>e.remove());clearInterval(tm);
  if(ed)PICKED.clear();
  L.forEach((o,i)=>{if(!ed&&PICKED.has(i))return;const el=document.createElement('button');el.className='pk2o noic '+o.k+(o.f?' f':'')+(ed&&i===sel?' sel':'');el.dataset.i=i;el.setAttribute('aria-label',P[o.k].n);
    el.innerHTML='<div class="pk2in">'+inner(o)+'</div>'+(o.k==='veg'?'<span class="nm">菜叔</span>':'');place(el,!ed&&TR[o.k]?Object.assign({},o,trPos(i)):o);I.appendChild(el);
    el.onpointerdown=e=>{if(ed)drag(e,el,i)};el.onclick=e=>{e.stopPropagation();if(ed)return;if(!TR[o.k]){const u=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x!==el&&x.classList&&x.classList.contains('pk2o')&&L[+x.dataset.i]&&TR[L[+x.dataset.i].k]);if(u)return tap(L[+u.dataset.i],u)}tap(o,el)}});   // v9.62：垃圾被樹、長椅蓋住也撿得到
  pets();guests();quests();dyn();clearInterval(tm2);clearInterval(tm3);if(!ed){tm=setInterval(wander,4000);tm2=setInterval(tick,1000);tm3=setInterval(steps,110)}}
// 平常模式：點東西
function tap(o,el){if(BSEL>=0&&/^(trash|recycle|office|lost)$/.test(o.k)&&dropOn(BSEL,el))return;if(typeof sfx==='function')sfx('tap');
  if(o.k==='cart')return vegSheet('crop');
  if(o.k==='veg')return vegMenu(el);
  if(o.k==='office'||o.k==='lost')return lilyMenu();
  if(P[o.k].srch)return search(o,el);
  if(o.k==='bench')return sayOn(el,'坐一下休息～');
  if(/^clover_/.test(o.k))return digOpen('clover');
  if(o.k==='mush'||o.k==='mush2')return digOpen('mush');
  if(o.k==='tmap')return sayOn(el,'藏寶圖：寶箱有時候會出現在公園的角落，要有鑰匙才打得開');if(o.k==='fapple'||o.k==='forange')return sayOn(el,'從樹上掉下來的'+(o.k==='fapple'?'蘋果':'橘子'));
  if(TR[o.k])return pickUp(o,el);
  if(o.k==='tower')return callCats(el);
  if(o.k==='z6_67')return toyGo(o,el,'roll');if(o.k==='z6_69')return toyGo(o,el,'fly');if(o.k==='z6_70'||o.k==='z6_71')return toyGo(o,el,'chew')}
// 幸運草地、蘑菇林小畫面（js/park2-dig.js，用到才載入）
let digLd=0;function digOpen(k){if(window.PK2DIG)return PK2DIG.open(k);if(digLd)return;digLd=1;const sc=document.createElement('script');sc.src='js/park2-dig.js?v=982';sc.onload=()=>PK2DIG.open(k);sc.onerror=()=>{digLd=0;sc.remove();toast('載不出來，再試一次')};document.body.appendChild(sc)}
function vegMenu(el){V.querySelector('.pk2m')&&V.querySelector('.pk2m').remove();const m=document.createElement('div');m.className='pk2m noic';
  m.innerHTML='<button data-t="seed">買種子</button><button data-t="crop">賣菜</button><button data-t="quest">今日任務</button>';
  const r=el.getBoundingClientRect(),R=V.getBoundingClientRect();Object.assign(m.style,{left:(r.left+r.width/2-R.left)+'px',top:(r.top-R.top)+'px'});
  m.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();m.remove();vegSheet(b.dataset.t)});V.appendChild(m);setTimeout(()=>m.isConnected&&m.remove(),6000)}
// 菜叔在車子附近走走（每 4 秒看一次，3 成機會走）
// Lily（服務處員工）：在窗口裡走來走去（走路 4 張）；k＝wave／get 做動作、t＝頭上說的話
function lily(k,t){const o=I.querySelector('.pk2o.office');if(!o)return;const s=o.querySelector('.stf'),tg=o.querySelector('.stt');if(t&&tg)sayOn(tg,t);if(!s||s._walk)return;
  s.src=A+'staff_'+k+'.webp';s.classList.remove('fl');clearTimeout(s._t);s._t=setTimeout(()=>s.src=A+'staff_stand.webp',2500)}
// 窗口範圍（佔服務處圖的比例）：左 53.7%、寬 23.3%；Lily 只能在 62～68.5% 之間走，才不會跑出窗框
const lwx=x=>((x-53.7)/23.3*100).toFixed(2);
function lilyWalk(){const o=I.querySelector('.pk2o.office');if(!o)return;const s=o.querySelector('.stf'),tg=o.querySelector('.stt');if(!s||s._walk||s.src.indexOf('stand')<0)return;
  const x0=s._x||65.3,x=62+Math.random()*6.5;if(Math.abs(x-x0)<2)return;const dur=Math.max(1.2,Math.abs(x-x0)/100*L[+o.dataset.i].w/12);s._walk=1;s._x=x;s.classList.toggle('fl',x<x0);
  [s,tg].forEach(e=>{e.style.transition='left '+dur+'s linear';e.style.left=(e===s?lwx(x):x)+'%'});let f=0;const t=setInterval(()=>{f=f%4+1;s.src=A+'staff_walk'+f+'.webp'},166);
  setTimeout(()=>{clearInterval(t);s._walk=0;s.classList.remove('fl');s.src=A+'staff_stand.webp'},dur*1000)}
function wander(){if(ed)return;if(Math.random()<.4)lilyWalk();const el=I.querySelector('.pk2o.veg');if(!el||el._busy||Math.random()>.55)return;const o=L[+el.dataset.i];
  let tx,ty,n=0;do{tx=o.x+(Math.random()-.5)*240;ty=o.y+(Math.random()-.5)*70}while(n++<10&&(inFtn(tx,ty)||!pathOk(el._x||o.x,el._y||o.y,tx,ty)));if(n>10)return;
  const d=Math.hypot(tx-(el._x||o.x),ty-(el._y||o.y)),dur=Math.max(1,d/30),im=el.querySelector('img');
  el._busy=1;el.classList.toggle('f',tx<(el._x||o.x));el.style.transition='left '+dur+'s linear,top '+dur+'s linear';Object.assign(el.style,{left:tx/W*100+'%',top:ty/H*100+'%',zIndex:Math.round(ty)});
  let f=0;const t=setInterval(()=>{f=f%4+1;im.src='assets/shop2/npc_veg_walk'+f+'.webp'},166);
  setTimeout(()=>{clearInterval(t);im.src='assets/shop2/npc_veg_stand.webp';el._x=tx;el._y=ty;el._busy=0},dur*1000)}
// ---------- 草地、水 ----------
const onGrass=(x,y)=>{const r=GRID.g[Math.floor(y/GRID.G)],c=Math.floor(x/GRID.G);if(!r||r==='0')return false;const n=GRID.cols,i=c+((r.length*4)-n);const h=parseInt(r[Math.floor(i/4)],16);return c>=0&&c<n&&!!((h>>(3-i%4))&1)};
// v9.62（島主：毛孩踩在貓跳台上走過來）：大的東西（貓跳台、長椅、大樹、運動場設施…）底下那塊不能走、也不能穿過去
const inBlk=(x,y)=>L.some(o=>!P[o.k].flat&&o.w>=90&&Math.abs(x-o.x)<o.w*.5&&y>o.y-o.w*.38&&y<o.y+10),blkPath=(a,b,c,d)=>[.25,.5,.75].some(k=>inBlk(a+(c-a)*k,b+(d-b)*k));
function grassNear(x,y,R,tries){for(let t=0;t<(tries||40);t++){const a=Math.random()*Math.PI*2,d=R*(.3+Math.random()*.7),px=x+Math.cos(a)*d,py=y+Math.sin(a)*d;if(onGrass(px,py)&&!inFtn(px,py)&&!inBlk(px,py)&&!blkPath(x,y,px,py))return [Math.round(px),Math.round(py)]}return null}
// ---------- 魚：在水裡往各個方向游（斜的也會），頭朝游的方向 ----------
function fishTick(now){I.querySelectorAll('.pk2o.koi,.pk2o.koi2').forEach(el=>{if(now<(el._rest||0))return;const o=L[+el.dataset.i];el._dx=el._dx||0;el._dy=el._dy||0;
  const cx=o.x+el._dx,cy=o.y+el._dy,C=WATER.filter(([x,y])=>{const d=Math.hypot(x-cx,y-cy+15);return d>25&&d<110});if(!C.length){el._rest=now+5000;return}
  const [tx,ty]=C[Math.floor(Math.random()*C.length)],nx=tx-o.x,ny=ty+15-o.y,mx=nx-el._dx,my=ny-el._dy,d=Math.hypot(mx,my),dur=d/14;
  let a=Math.atan2(my,mx)*180/Math.PI-90,pa=el._a||0;while(a-pa>180)a-=360;while(a-pa<-180)a+=360;el._a=a;el._dx=nx;el._dy=ny;
  const s=el.querySelector('.swm');s.style.transition='transform 1.2s ease-in-out';s.style.transform='rotate('+a+'deg)';el.style.transition='left '+dur+'s ease-in-out,top '+dur+'s ease-in-out';Object.assign(el.style,{left:(o.x+nx)/W*100+'%',top:(o.y+ny)/H*100+'%'});el._rest=now+dur*1000+800+Math.random()*3000})}
// ---------- 毛孩（v9.64 正式進公園）：遛來公園的（大家的）＋在公園打工的環保小尖兵；貓會自己跳上跳下貓跳台、在草地走；點貓跳台，草地上的貓陸續跳上來 ----------
const isWk=p=>{const j=jobNow(p.id);return !!(j&&j.place==='park')};
const parkPets=()=>{const ids=workersAt(PARK_ID).map(w=>w.petId).concat(guestsOf(PARK_ID).map(g=>g.petId).filter(id=>!jobNow(id)));return [...new Set(ids)].map(id=>pet(id)).filter(Boolean).slice(0,PARK_GUESTS+3)};
const petSig=()=>parkPets().map(p=>p.id+(isWk(p)?'w':'')).join();
function pimg(p,k){const c=typeof poseOf==='function'&&poseOf(p);return c&&c.u&&(c.u[k]||c.u.stand)||petBody(p)}
const isCat=p=>/^(貓|cat)$/.test(p.species),GW=p=>/^(狗|dog)$/.test(p.species)?52:40,rnd=n=>Math.floor(Math.random()*n);
let PETS=[];
// 貓跳台的位置：地圖座標（h＝貓跳台高）；第 i 個貓位的地圖座標 [x, y, 寬]
function twr(){const el=I.querySelector('.pk2o.tower');if(!el||!el.offsetWidth)return null;const o=L[+el.dataset.i];return {el,o,inn:el.querySelector('.pk2in'),h:o.w*el.offsetHeight/el.offsetWidth,z:Math.round(o.y)+1}}
function seatXY(T,i){const s=SEATS[i],fx=T.o.f?1-s[0]:s[0];return [T.o.x+(fx-.5)*T.o.w,T.o.y-T.h+s[1]*T.h,s[2]*T.o.w]}
const freeSeats=()=>SEATS.map((s,i)=>i).filter(i=>!PETS.some(q=>q.seat===i||q.want===i));
// v9.63（島主：毛孩換姿勢、走路忽大忽小）：每個姿勢的圖寬度不一樣，照家裡的比例縮放，看起來一樣大
const pwf=(p,k)=>{const c=typeof poseOf==='function'&&poseOf(p);return c&&c.u&&c.u[k]&&c.w&&c.w[k]||1};
function petImg(q,k){q.k=k;q.el.querySelector('img').src=pimg(q.p,k);q.pf=pwf(q.p,k);if(q.seat!=null){const T=twr();if(T)q.el.style.width=GW(q.p)*q.pf/T.o.w*100+'%'}else q.el.style.width=q.w*q.pf/W*100+'%'}
function petPos(q){Object.assign(q.el.style,{left:q.x/W*100+'%',top:q.y/H*100+'%',width:q.w*(q.pf||1)/W*100+'%',zIndex:Math.round(q.y)})}
// 坐上貓位：放進貓跳台裡（在前景枝葉後面）；離開：拿回地圖上。貓在台上、地上都一樣大（GW）
function toSeat(q,i){const T=twr(),s=SEATS[i];q.seat=i;q.want=null;q.node=String(i);q.busy=0;q.el.style.transition='none';q.el.classList.remove('fl');
  Object.assign(q.el.style,{left:s[0]*100+'%',top:s[1]*100+'%',width:GW(q.p)*(q.pf||1)/T.o.w*100+'%',zIndex:''});T.inn.insertBefore(q.el,T.inn.querySelector('.ov'));
  petImg(q,SEAT_SLEEP.includes(i)&&Math.random()<.7?'sleep':['sit','sit','lie','groom'][rnd(4)])}
function offSeat(q){if(q.seat==null)return;const T=twr(),[x,y]=seatXY(T,q.seat);q.seat=null;q.el.style.transition='none';I.appendChild(q.el);q.x=x;q.y=y;q.w=GW(q.p);petPos(q);q.el.style.zIndex=T.z}
// 貓跳台路線（12/20 島主：一格一格跳，不要直接跳到最高）：0～8＝貓位、a/b/c＝樹樁階梯、g＝地上
const STEP={a:[.40,.89],b:[.46,.83],c:[.53,.765]};
const EDGE='g-a g-7 g-6 a-b b-c c-8 8-6 c-5 b-5 5-3 3-2 3-0 3-4 4-1 2-0 0-1 6-4'.split(' ').map(e=>e.split('-'));
function route(a,b){const P={[a]:null},Q=[a];while(Q.length){const n=Q.shift();if(n===b)break;EDGE.forEach(([u,v])=>{const m=u===n?v:v===n?u:null;if(m!=null&&!(m in P)){P[m]=n;Q.push(m)}})}
  const r=[];if(!(b in P))return r;for(let n=b;n!==a;n=P[n])r.unshift(n);return r}
function nodeXY(T,n){if(STEP[n]){const s=STEP[n],fx=T.o.f?1-s[0]:s[0];return [T.o.x+(fx-.5)*T.o.w,T.o.y-T.h+s[1]*T.h]}return seatXY(T,+n)}
// 跳一下：先蹲、畫一條拋物線跳過去、落地縮一下
function arc(q,x,y,then){const T=twr(),x0=q.x,y0=q.y,d=Math.hypot(x-x0,y-y0),dur=Math.max(420,Math.min(720,d*7)),hg=12+d*.3+Math.max(0,y0-y)*.2,pj=q.el.querySelector('.pj');
  q.el.style.transition='none';if(/^(sleep|lie|belly)$/.test(q.k||''))petImg(q,'stand');if(Math.abs(x-x0)>3)q.el.classList.toggle('fl',x<x0);pj.style.animation='pk2cr .2s ease-out forwards';
  clearTimeout(q.t);q.t=setTimeout(()=>{if(!q.el.isConnected)return;pj.style.animation='';petImg(q,'jump');const t0=performance.now();
    const f=now=>{if(!q.el.isConnected)return;const t=Math.min(1,(now-t0)/dur);q.x=x0+(x-x0)*t;q.y=y0+(y-y0)*t-4*hg*t*(1-t);petPos(q);if(T)q.el.style.zIndex=T.z;
      if(t<1)return requestAnimationFrame(f);q.x=x;q.y=y;petImg(q,'stand');pj.style.animation='pk2ld .22s ease-out';then&&then()};requestAnimationFrame(f)},200)}
// 沿著路線一格一格跳；to＝貓位編號或 'g'（下到地上）
function climb(q,to,then){const T=twr();if(!T)return;const r=route(q.node||'g',String(to));offSeat(q);q.busy=1;let last=q.node;
  const next=()=>{if(!V||!q.el.isConnected)return;const n=r.shift();if(n==null){q.busy=0;return then&&then()}
    let [x,y]=n==='g'?nodeXY(T,last):nodeXY(T,n);if(n==='g'){const g=grassNear(x,T.o.y+25,60,60);[x,y]=g||[x,T.o.y+15]}
    arc(q,x,y,()=>{q.node=last=n;q.t=setTimeout(next,n==='g'?0:250+rnd(450))})};next()}
const rest=(q,a,b)=>{q.rest=Date.now()+a+Math.random()*b};
function hop(q,i){if(!twr())return;q.want=i;climb(q,i,()=>{toSeat(q,i);rest(q,8000,12000)})}
function down(q){if(!twr())return;q.want=null;climb(q,'g',()=>{q.node='g';q.el.style.zIndex=Math.round(q.y);petImg(q,'stand');rest(q,3000,5000)})}
// 走到跳台下面第一步（樹樁階梯、睡窩或吊橋那邊）再開始跳
function goTower(q,sp){const T=twr(),f=freeSeats();if(!T||!f.length)return false;const i=f[rnd(f.length)],r=route('g',String(i));q.want=i;q.node='g';
  const [gx]=nodeXY(T,r[0]),bx=gx+(Math.random()-.5)*10,by=T.o.y+12,go=()=>petGo(q,bx,by,sp||45,()=>hop(q,i));
  if(blkPath(q.x,q.y,bx,by)){const sx=T.o.x+(q.x<T.o.x?-1:1)*T.o.w*.58,s2=()=>petGo(q,sx,by+6,sp||45,go);blkPath(q.x,q.y,sx,by+6)?petGo(q,sx,q.y,sp||45,s2):s2()}else go();return true}   // v9.62：在貓跳台後面的話先繞到旁邊，不穿過去
function callCats(el){const c=PETS.filter(q=>isCat(q.p)&&!q.job);if(!c.length)return sayOn(el,'還沒有貓咪，按上面「放毛孩」放貓進來');
  const g=c.filter(q=>q.seat==null&&q.want==null);if(!g.length)return sayOn(el,'大家都在上面了');sayOn(el,'貓咪們～上來玩！');
  g.forEach((q,n)=>setTimeout(()=>{if(!V||q.seat!=null||q.want!=null)return;const go=()=>{if(!goTower(q,90))sayOn(q.el,'位子滿了')};q.busy?setTimeout(go,1000):go()},n*900))}
let PSIG='';
function pets(){I.querySelectorAll('.pk2pet:not(.pk2gst):not(.pk2dyn):not(.pk2q)').forEach(e=>e.remove());PETS.forEach(q=>clearTimeout(q.t));PETS=[];PSIG=petSig();if(ed)return;const T=twr();
  parkPets().forEach(p=>{const wk=isWk(p),hh=house(p.houseId),el=document.createElement('button');el.className='pk2pet noic'+(wk?' wkr':'');el.innerHTML='<div class="pj"><img alt=""></div><span class="pnm">'+(wk?'環保小尖兵・':'')+esc(p.name)+'</span>';
    const st=wk?grassNear(560,900,330,80)||[600,1000]:T&&grassNear(T.o.x+T.o.w*.6,T.o.y+30,200,80)||[600,1000],q={p,el,x:st[0],y:st[1],w:GW(p),seat:null,want:null,job:wk};petImg(q,'stand');
    el.onclick=e=>{e.stopPropagation();if(typeof sfx==='function')sfx('pat');sayOn(el,wk?p.name+'：'+jobSay(p):(hh?hh.name+'的 ':'')+p.name+(isCat(p)?'：喵～出來散步':'：出來散步～'));if(!q.busy){petImg(q,Math.random()<.5?'pet':'happy');rest(q,2500,1500)}};q.lazy=Math.random()<.35;I.appendChild(el);petPos(q);PETS.push(q);
    if(!wk&&isCat(p)&&T&&Math.random()<.6){const f=freeSeats();if(f.length)toSeat(q,f[rnd(f.length)])}rest(q,2000,6000)})}
// ---------- 旅客：隨機挑幾位現在的旅客，在噴水池廣場散步（v9.41）----------
let GST=[];const PLZ=[578,597,188,101];
function plzPt(){for(let t=0;t<30;t++){const a=Math.random()*Math.PI*2,r=.5+Math.random()*.42,x=PLZ[0]+Math.cos(a)*PLZ[2]*r,y=PLZ[1]+Math.sin(a)*PLZ[3]*r;if(!inFtn(x,y))return [Math.round(x),Math.round(y)]}return null}
const inFtn=(x,y)=>L.some(o=>o.k==='fountain'&&Math.abs(x-o.x)<o.w*.64&&y>o.y-o.w*.95&&y<o.y+16),pathOk=(a,b,c,d)=>[.2,.4,.6,.8].every(k=>!inFtn(a+(c-a)*k,b+(d-b)*k));
// v9.64：公園旅客＝guestPlan 的公園旅客（沒住民宿、沒去別人家晃的；等委託的排前面），一次 8～10 位，不夠從其他閒著的旅客補；不會有詐騙
let GSIG='';const gKey=()=>Math.floor(Date.now()/HOUR);   // v9.65：整點才換一批旅客（原本跟著 guestPlan().sig，同步一次就整批換掉，阿光拿著還不到）
function gstList(){const P=guestPlan(),seen=new Set(),ok=g=>g&&g.r&&!seen.has(g.i)&&!scamHide(g)&&!qHideT(g)&&seen.add(g.i),n=8+rnd(3),L=questParkExtra().concat(qGiverFirst(P.park)).filter(ok);
  if(L.length<n){const busy=new Set([].concat(...Object.values(P.inn),Object.values(P.visit)).map(g=>g&&g.i));RG.filter(g=>!busy.has(g.i)).sort(()=>Math.random()-.5).forEach(g=>{if(L.length<n&&ok(g))L.push(g)})}
  return L.slice(0,n)}
function guests(force){if(!force&&!ed&&GST.length){GST.forEach(q=>{if(!q.el.isConnected)I.appendChild(q.el)});return}const K=!ed&&PQ&&!PQ.done&&PQ.q.el.isConnected?PQ.q:null;GST.forEach(q=>{if(q===K)return;clearTimeout(q.t);clearInterval(q.wt);q.el.remove()});GST=K?[K]:[];GSIG=gKey();if(ed)return;   // v9.65：換一批旅客時，等你還東西的那位留著
  const w=!K&&BAG.find(t=>t.t==='pq'),wg=w&&RG.find(g=>g.i===w.g);   // 上次撿了他的東西還沒還 → 他一定在
  (wg?[wg]:[]).concat(gstList().filter(g=>!(K&&g.i===K.g.i||g===wg))).slice(0,K?9:10).forEach(g=>{const st=plzPt();if(!st)return;const el=document.createElement('button');el.className='pk2pet pk2gst noic';el.innerHTML='<div class="pj"><img alt="" src="'+g.img+'"></div>';
    const q={g,el,x:st[0],y:st[1],w:42,rest:Date.now()+rnd(5000)};el._q=q;qMark(el,g.i);el.onclick=e=>{e.stopPropagation();gstTap(q)};
    for(let i=1;i<5;i++)new Image().src=npcSrc(g.r,'walk'+i);I.appendChild(el);petPos(q);GST.push(q)});sitGuests();lcPick()}
function gstGo(q){let t=null;for(let n=0;n<8&&!t;n++){const c=Math.random()<.75?plzPt():grassNear(q.x,q.y,120);if(c&&pathOk(q.x,q.y,c[0],c[1]))t=c}if(!t){q.rest=Date.now()+2000;return}const d=Math.hypot(t[0]-q.x,t[1]-q.y);if(d<20){q.rest=Date.now()+2000;return}
  const dur=d/28,im=q.el.querySelector('img');q.busy=1;q.el.classList.toggle('fl',t[0]<q.x);q.el.style.transition='left '+dur+'s linear,top '+dur+'s linear';q.x=t[0];q.y=t[1];petPos(q);
  let f=0;clearInterval(q.wt);q.wt=setInterval(()=>{f=f%4+1;im.src=npcSrc(q.g.r,'walk'+f)},166);
  q.t=setTimeout(()=>{clearInterval(q.wt);im.src=q.g.img;q.busy=0;q.rest=Date.now()+3000+rnd(7000)},dur*1000)}
function gstTick(now){GST.forEach(q=>{if(!q.busy&&!q.sit&&now>=(q.rest||0))gstGo(q)})}
// 毛孩走路：跟家裡一樣「站、走」兩張輪流＋一跳一跳（跑的時候比較快）
// v9.63（島主：胖奇用睡覺姿勢移動）：睡著、趴著、翻肚的先站起來，等站姿圖換好再走
function petGo(q,x,y,sp,then){if(/^(sleep|lie|belly|sit|groom)$/.test(q.k||'')&&!q.wk){q.busy=1;petImg(q,'stand');clearTimeout(q.t);q.t=setTimeout(()=>{q.k='stand';petGo(q,x,y,sp,then)},350);return}const d=Math.hypot(x-q.x,y-q.y),dur=Math.max(.4,d/sp);q.busy=1;q.wk=1;q.fast=sp>=60;q.rk=null;q.el.classList.toggle('fl',x<q.x);q.el.classList.add('wk');q.el.classList.toggle('fast',q.fast);petImg(q,'walk');
  q.el.style.transition='left '+dur+'s linear,top '+dur+'s linear';q.x=x;q.y=y;petPos(q);clearTimeout(q.t);q.t=setTimeout(()=>{q.busy=0;q.wk=0;q.el.classList.remove('wk','fast');q.i0=Date.now();rest(q,3000,5000);petImg(q,'stand');then&&then()},dur*1000)}
function steps(){const now=Date.now();PETS.forEach(q=>{if(q.wk){const k=Math.floor(now/(q.fast?130:220))%2?'stand':'walk';if(q.k!==k)petImg(q,k)}})}
function petTick(now){PETS.forEach(q=>{if(!q.busy){const im=q.el.querySelector('img'),u=pimg(q.p,q.k);if(im.getAttribute('src')!==u)petImg(q,q.k)}
  if(q.busy||q.want!=null||now<(q.rest||0))return;
  if(isCat(q.p)&&!q.job){if(q.seat!=null){const r=Math.random(),f=freeSeats(),lz=q.lazy?.3:1;if(r<.3*lz&&f.length)hop(q,f[rnd(f.length)]);else if(r<.55*lz)down(q);else{rest(q,6000,10000);petImg(q,SEAT_SLEEP.includes(q.seat)&&Math.random()<.6?'sleep':['sit','lie','groom','sleep','stretch','belly'][rnd(6)])}return}
    if(Math.random()<(q.lazy?.45:.25)&&goTower(q))return}
  idleAct(q,now)})}
// 在草地上：停下來一陣子會坐、趴、理毛、翻肚、睡覺；有時暴衝跑一大圈、跑去找別的毛孩或旅客、伸懶腰
function idleAct(q,now){const r=Math.random();
  if(q.job&&r<.5){if(Math.random()<.4)sayOn(q.el,jobSay(q.p));const t=grassNear(q.x,q.y,220,60);if(t)return petGo(q,t[0],t[1],40,()=>{petImg(q,'sit');rest(q,3000,4000)})}   // 環保小尖兵：在草地上巡邏撿垃圾
  if(r<.12){petImg(q,'stretch');return rest(q,2500,1500)}
  if(r<.2){petImg(q,'sleep');return rest(q,15000,20000)}
  if(r<.38){petImg(q,['sit','lie','belly',isCat(q.p)?'groom':'happy','sit','lie'][rnd(6)]);return rest(q,5000,7000)}
  if(r<.48){const t=grassNear(q.x,q.y,320,60);if(t)return petGo(q,t[0],t[1],110,()=>{petImg(q,'happy');rest(q,2000,2000)})}
  if(r<.6){const o=PETS.concat(GST).filter(x=>x!==q&&x.seat==null);const w=o[rnd(o.length)];if(w){const t=grassNear(w.x+(Math.random()<.5?-30:30),w.y+4,30,40);if(t)return petGo(q,t[0],t[1],45,()=>{q.el.classList.toggle('fl',w.x<q.x);petImg(q,Math.random()<.5?'happy':'play');rest(q,3000,3000)})}}
  const t=grassNear(q.x,q.y,160);if(t)petGo(q,t[0],t[1],30);else rest(q,2000,0)}
// ---------- 玩具：球會滾、飛盤平平飛出去、骨頭繩結；最近的狗會跑過去 ----------
function toyGo(o,el,how){if(el._busy)return;const cx=el._x??o.x,cy=el._y??o.y,dogs=PETS.filter(q=>!isCat(q.p)&&q.seat==null),R=how==='fly'?300:how==='roll'?130:0;let t=R?grassNear(cx,cy,R,60):[cx,cy];if(!t)return sayOn(el,'這裡沒地方丟');
  try{sfx(how==='fly'?'flip':how==='roll'?'sqz':'click')}catch(e){}if(!R){const inn=el.querySelector('.pk2in');if(inn&&inn.animate)inn.animate([{translate:'0 0',rotate:'0deg'},{translate:'0 -22%',rotate:'-10deg'},{translate:'0 0',rotate:'8deg'},{translate:'0 -8%',rotate:'0deg'},{translate:'0 0',rotate:'0deg'}],{duration:600})}   // v9.79：公園玩具點了有聲音，骨頭繩結跳一下
  const near=dogs.sort((a,b)=>Math.hypot(a.x-t[0],a.y-t[1])-Math.hypot(b.x-t[0],b.y-t[1]))[0];
  if(R){el._busy=1;const dur=how==='fly'?1.2:1.3,inn=el.querySelector('.pk2in');el.style.transition='left '+dur+'s '+(how==='fly'?'cubic-bezier(.2,.6,.4,1)':'ease-out')+',top '+dur+'s '+(how==='fly'?'cubic-bezier(.2,.6,.4,1)':'ease-out');
    if(how==='fly'){inn.classList.remove('pk2fris');void inn.offsetWidth;inn.classList.add('pk2fris')}else{inn.classList.add('pk2roll');el._rot=(el._rot||0)+(t[0]>cx?1:-1)*Math.hypot(t[0]-cx,t[1]-cy)/(o.w*3.14)*360;inn.style.transform='rotate('+el._rot+'deg)'}
    el._x=t[0];el._y=t[1];Object.assign(el.style,{left:t[0]/W*100+'%',top:t[1]/H*100+'%',zIndex:Math.round(t[1])});setTimeout(()=>{el._busy=0;inn.classList.remove('pk2fris')},dur*1000)}
  if(!near)return;setTimeout(()=>petGo(near,t[0]+(near.x<t[0]?-18:18),t[1]+4,90,()=>{petImg(near,how==='chew'?'play':'happy');rest(near,3500,0);sayOn(near.el,how==='fly'?'接到了！':how==='roll'?'追到球了！':'好好咬～')}),how==='fly'?300:150)}
// ---------- 撿垃圾：點地上的垃圾 → 放進下面的框；自己拖（或點選再點桶子）丟進垃圾桶／回收桶；撿到別人掉的東西拿去服務處 ----------
const TR={bottle:['寶特瓶','rec'],can:['鋁罐','rec'],paper:['紙團','gen'],peel:['香蕉皮','gen']},TRK=Object.keys(TR);
const lostOne=()=>{const x=PKP.LOST[rnd(PKP.LOST.length)];return {k:x.k,n:x.n,t:'lost',img:PKP.lostImg(x.k)}};
let BAG=[],BSEL=-1;const PICKED=new Set();
let TRP={};function trPos(i){if(TRP[i])return TRP[i];for(let n=0;n<300;n++){const x=40+Math.random()*(W-80),y=60+Math.random()*(H-120);if(onGrass(x,y)&&!inFtn(x,y)&&!inBlk(x,y))return TRP[i]={x:Math.round(x),y:Math.round(y)}}return TRP[i]={}}   // v9.65：垃圾每次進公園隨機掉在草地上（佈置模式還是看原本的位置）
// v9.95 島主：離開公園再進來，框裡的東西還在 → 存 DB.game.pkbag（[種類,類別,旅客]），一變就存；旅客忘的東西（pq）連那位旅客一起記著，下次進來他還坐在野餐墊上等（sitGuests）
const BMAX=40;
function bagKeep(){const a=BAG.map(t=>t.t==='pq'?[t.k,'pq',t.g]:[t.k,t.t]);if(JSON.stringify(a)===JSON.stringify(DB.game.pkbag||[]))return;if(a.length)DB.game.pkbag=a;else delete DB.game.pkbag;save()}
function bagLoad(){const a=Array.isArray(DB.game.pkbag)?DB.game.pkbag:[],LO=k=>PKP.LOST.some(x=>x.k===k);return a.map(([k,t,g])=>{if(TR[k])return {k,n:TR[k][0],t:TR[k][1]};if(!LO(k))return null;const o={k,n:PKP.lostName(k),t:'lost',img:PKP.lostImg(k)};if(t!=='pq')return o;const G=RG.find(x=>x.i===g);return G?Object.assign(o,{n:G.n+'的'+o.n,t:'pq',g}):null}).filter(Boolean)}
function bag(){const b=V&&V.querySelector('.pk2bag');if(!b)return;bagKeep();b.innerHTML=BAG.length?BAG.map((t,i)=>'<button data-b="'+i+'" class="'+(i===BSEL?'on':'')+'"><img src="'+(t.img||A+t.k+'.webp')+'" alt="'+t.n+'"></button>').join(''):'<span>點地上的垃圾撿起來</span>';
  b.querySelectorAll('button').forEach(x=>x.onpointerdown=e=>bagDrag(e,+x.dataset.b))}
function pickUp(o,el){if(BAG.length>=BMAX)return toast('框裡放滿了，先拿去丟掉吧');if(typeof sfx==='function')sfx('pop');PICKED.add(+el.dataset.i);el.style.transition='transform .3s,opacity .3s';el.style.opacity='0';el.style.transform='translate(-50%,-160%) scale(1.4)';setTimeout(()=>el.remove(),300);
  BAG.push({k:o.k,n:TR[o.k][0],t:TR[o.k][1]});if(Math.random()<.15){const L=lostOne();BAG.push(L);toast('咦？草裡還撿到'+L.n+'，拿去服務處給 Lily')}bag()}
function dropOn(i,el){const t=BAG[i],k=L[+el.dataset.i].k;if(!t)return false;
  if(t.t==='pq'){sayOn(el,'這是'+t.n+'，直接拿去還他吧');return false}
  if(k==='trash'||k==='recycle'){if(t.t==='lost'){sayOn(el,'這是別人掉的，拿去服務處吧');return false}
    if((t.t==='rec')!==(k==='recycle')){sayOn(el,t.t==='rec'?t.n+'可以回收，丟回收桶喔':t.n+'不能回收，丟垃圾桶喔');return false}const pay=PKP.trashPay();sayOn(el,'丟對了！'+t.n+(pay?'（+2 經驗、🪙5）':''))}
  else if(k==='office'||k==='lost'){if(t.t!=='lost'){sayOn(el,'垃圾請丟垃圾桶或回收桶喔');return false}lilyGot(t)}
  else return false;
  if(typeof sfx==='function')sfx('pop');el.classList.remove('pk2bin');void el.offsetWidth;el.classList.add('pk2bin');BAG.splice(i,1);BSEL=-1;bag();return true}
// 從框裡拖出來：手指靠近畫面邊邊，地圖會自己慢慢捲過去
function bagDrag(e,i){e.preventDefault();e.stopPropagation();const x0=e.clientX,y0=e.clientY;let g=null,vx=0,vy=0,raf=0;
  const loop=()=>{if(vx||vy){S.scrollLeft+=vx;S.scrollTop+=vy}raf=requestAnimationFrame(loop)};
  const mv=ev=>{if(!g&&Math.hypot(ev.clientX-x0,ev.clientY-y0)<8)return;if(!g){g=document.createElement('img');g.className='pk2gh';g.src=BAG[i].img||A+BAG[i].k+'.webp';V.appendChild(g);raf=requestAnimationFrame(loop)}
    const R=V.getBoundingClientRect(),x=ev.clientX-R.left,y=ev.clientY-R.top;Object.assign(g.style,{left:x+'px',top:y+'px'});const E=50,bb=V.querySelector('.pk2bag').getBoundingClientRect().top-R.top;
    vx=x<E?-8:x>R.width-E?8:0;vy=y<E+60?-8:(y>bb-E&&y<bb)?8:0};
  const up=ev=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);cancelAnimationFrame(raf);
    if(!g){BSEL=BSEL===i?-1:i;bag();if(BSEL>=0)toast('把'+BAG[i].n+'拖到桶子上，或滑到桶子那邊點一下');return}g.remove();
    const t=document.elementFromPoint(ev.clientX,ev.clientY),gq=t&&t.closest('.pk2gst');if(gq&&gq._q)return gstGive(gq._q,i);const o=t&&t.closest('.pk2o');if(!o||!dropOn(i,o))toast('要拖到垃圾桶、回收桶或服務處上面喔')};
  addEventListener('pointermove',mv);addEventListener('pointerup',up)}
// 蝴蝶有時飛去噴水池停一下（12/20 島主）：停的位置＝噴水池圖的比例（肉球頂、池邊、兩邊的花），最多同時 2 隻
const FSPOT=[[.5,.13],[.13,.66],[.87,.67],[.2,.52],[.8,.52],[.32,.36],[.68,.36]];
function bflyTick(now){const F=L.find(o=>o.k==='fountain');if(!F)return;const B=[...I.querySelectorAll('.pk2o.fly_butterfly')];
  B.forEach(el=>{if(el._land&&now>el._land)bflyGo(el,null)});if(now<(I._bf||0))return;I._bf=now+5000+rnd(6000);
  const on=B.filter(e=>e._at),sp=FSPOT.filter(s=>!on.some(e=>e._at===s)),dd=e=>Math.hypot((e._cx??L[+e.dataset.i].x)-F.x,(e._cy??L[+e.dataset.i].y)-F.y),free=B.filter(e=>!e._at&&!e._busy&&dd(e)<450).sort((a,b)=>dd(a)-dd(b));
  if(on.length>=2||!free.length)return;bflyGo(free[rnd(Math.min(2,free.length))],sp[rnd(sp.length)])}
function bflyGo(el,s){const o=L[+el.dataset.i],F=L.find(o=>o.k==='fountain');if(!F)return;const [x,y]=s?[F.x+(s[0]-.5)*F.w,F.y-F.w+s[1]*F.w]:[o.x,o.y],cx=el._cx??o.x,cy=el._cy??o.y,dur=Math.max(2,Math.hypot(x-cx,y-cy)/35),ft=el.querySelector('.flt'),wg=el.querySelector('.pk2fly');
  if(s){const m=getComputedStyle(ft).transform;ft.style.animation='none';ft.style.transform=m==='none'?'':m;void ft.offsetWidth;ft.style.transition='transform 1s';ft.style.transform='none'}
  el._busy=1;el._at=s;el._land=0;el._cx=x;el._cy=y;el.style.transition='left '+dur+'s ease-in-out,top '+dur+'s ease-in-out';Object.assign(el.style,{left:x/W*100+'%',top:y/H*100+'%',zIndex:9000});
  setTimeout(()=>{if(!el.isConnected)return;el._busy=0;if(s){el.style.zIndex=Math.round(F.y)+1;wg.style.animationDuration='1.4s';el._land=Date.now()+7000+rnd(8000)}else{el.style.zIndex=Math.round(o.y);ft.style.transition='';ft.style.transform='';ft.style.animation='';wg.style.animationDuration=''}},dur*1000)}
// ---------- 第 10 批：草地設施翻找、Lily 收失物、旅客坐野餐墊＋野餐忘了東西、寶箱、找幸運草的旅客（規則、存檔在 js/park2-play.js PKP）----------
const snd=k=>{if(typeof sfx==='function')sfx(k)};
// 頭上的小選單（菜叔、Lily 共用）
function menuAt(anc,L){V.querySelector('.pk2m')&&V.querySelector('.pk2m').remove();const m=document.createElement('div');m.className='pk2m noic';m.innerHTML=L.map((x,i)=>'<button data-m="'+i+'">'+x[0]+'</button>').join('');
  const r=anc.getBoundingClientRect(),R=V.getBoundingClientRect();Object.assign(m.style,{left:(r.left+r.width/2-R.left)+'px',top:(r.top-R.top)+'px'});
  m.querySelectorAll('button').forEach(b=>b.onclick=e=>{e.stopPropagation();m.remove();L[+b.dataset.m][1]()});V.appendChild(m);setTimeout(()=>m.isConnected&&m.remove(),6000)}
function lilyMenu(){const o=I.querySelector('.pk2o.office'),tg=o&&o.querySelector('.stt .nm');if(!tg)return;const t=BAG.find(t=>t.t==='lost');   // v9.97 記東西本身、不記第幾格：選單開著時框裡變了，會把後面的垃圾交出去（失物招領處出現沒圖的「鋁罐」）
  menuAt(tg,(t?[['交給 Lily',()=>{const i=BAG.indexOf(t);if(i<0)return;BAG.splice(i,1);BSEL=-1;bag();lilyGot(t)}]]:[]).concat([['看失物招領',()=>PKP.lostView(LC&&!LC.got?{k:LC.k,who:LC.who,done:lcDone}:null,!!(PQ&&!PQ.done))],['打招呼',()=>lily('wave',['歡迎來到毛毛公園！我是 Lily','撿到別人掉的東西可以交給我喔','草地上的花叢、落葉堆有時候藏著東西～','今天天氣真好！'][rnd(4)])]]))}
async function lilyGot(t){lily('get','謝謝你送來'+t.n+'！');const r=await PKP.lilyTake(t.k);if(!V)return;
  setTimeout(()=>{if(!V)return;if(!r.gift)return lily('wave',r.say);snd('gift');openModal('<div style="text-align:center"><img src="'+A+'staff_wave.webp" alt="" style="height:110px"><h3>Lily</h3><p class="lead">'+esc(r.say)+'</p>'+itemIcon(r.gift,'big')+'<p class="lead">得到 <b>'+esc(ITEMS[r.gift].name)+'</b>，放進背包了</p></div><div class="row2"><button data-close>謝謝 Lily</button></div>')},1300)}
// 翻找（樹洞、花叢、落葉堆、野餐籃、布隧道、手推車）：大多沒東西或垃圾，偶爾失物；同一個地方 30 分鐘翻一次；野餐旅客忘的東西藏在其中一個
const SRT={};
const corSpot=q=>{const sp=L.map((o,i)=>i).filter(i=>P[L[i].k].srch);return sp.length?sp[Math.floor(PKP.srng('cor|'+q.id)()*sp.length)]:-1};   // v9.95 委託板的失物有時藏在公園角落（quests.js q.cor），位置固定跟著那個委託
function search(o,el){const i=+el.dataset.i,now=Date.now(),inn=el.querySelector('.pk2in'),nm=P[o.k].srch;inn.classList.remove('pk2sh');void inn.offsetWidth;inn.classList.add('pk2sh');snd('pat');
  if(PQ&&!PQ.found&&PQ.spot===i){PQ.found=1;BAG.push({k:PQ.k,n:PQ.g.n+'的'+PQ.n,t:'pq',g:PQ.g.i,img:PKP.lostImg(PQ.k)});bag();snd('coin');const gq=PQ.q;if(gq.el.isConnected)setTimeout(()=>V&&gq.el.isConnected&&sayOn(gq.el,'我在野餐墊這邊！'),1600);return sayOn(el,'在'+nm+'找到 '+PQ.g.n+' 的'+PQ.n+'了！'+PQ.g.n+'坐在野餐墊上，點他還給他')}
  const cq=qCorL().find(q=>corSpot(q)===i);if(cq){cq.st=1;cq.report='我在公園的'+nm+'裡找到'+PKP.lostName(cq.k)+'了！';save();qQuick();qb();snd('ssr');return sayOn(el,'在'+nm+'找到'+PKP.lostName(cq.k)+'了！回去還給「'+qG(cq.g).n+'」吧')}
  if(now-(SRT[i]||0)<30*60e3)return sayOn(el,'剛剛翻過'+nm+'了，晚點再來');SRT[i]=now;const r=Math.random();
  if(r<.5)return sayOn(el,['翻了翻'+nm+'…什麼都沒有','只有一些葉子','空空的','沒東西，換個地方找找'][rnd(4)]);
  if(r<.82){const k=TRK[rnd(TRK.length)];BAG.push({k,n:TR[k][0],t:TR[k][1]});bag();snd('pop');return sayOn(el,'翻到'+TR[k][0]+'，丟到'+(TR[k][1]==='rec'?'回收桶':'垃圾桶')+'吧')}
  const L=lostOne();BAG.push(L);bag();snd('pop');sayOn(el,'咦？'+nm+'裡有別人掉的'+L.n+'，拿去給 Lily')}
// 旅客坐野餐墊；其中一位野餐忘了東西（PQ），藏在某個可以翻的地方，找到拿去還他（拖到他身上或點他）
let PQ=null;const PICNIC=['lo_0','lo_2','lo_3','lo_4','lo_7','lo_9','lo_10','lo_11','lo_12','lo_16','lo_17','lo_21','lo_27','lo_29'];
const lcMark=q=>{if(q.el.querySelector('.lcm'))return;const m=document.createElement('i');m.className='lcm';m.textContent='？';q.el.appendChild(m)};   // 頭上「？」：東西在服務處（LC）或在草地（PQ）都有，看不出差別
const sitOn=(q,m)=>{q.sit=m;q.busy=1;clearTimeout(q.t);clearInterval(q.wt);q.el.style.transition='none';q.x=m.x+(Math.random()-.5)*36;q.y=m.y-12;petPos(q);q.el.classList.toggle('fl',Math.random()<.5);q.el.querySelector('img').src=npcSrc(q.g.r,'sitc')};
function sitGuests(){const mats=L.map((o,i)=>[o,i]).filter(([o])=>P[o.k].mat);if(PQ&&!PQ.done&&!GST.includes(PQ.q))PQ=null;
  if(!PQ||PQ.done){const t=BAG.find(t=>t.t==='pq'),q=t&&GST.find(q=>q.g.i===t.g);if(q){PQ={q,g:q.g,k:t.k,n:PKP.lostName(t.k),spot:-1,found:1,said:1};if(mats.length)sitOn(q,mats[0][0]);lcMark(q)}}
  const K=PQ&&!PQ.done?PQ.q:null;GST.forEach(q=>{if(q!==K)q.sit=null});
  mats.forEach(([m])=>{if(K&&K.sit===m||Math.random()>.7)return;const q=GST.find(x=>!x.sit);if(q)sitOn(q,m)});
  const sp=L.map((o,i)=>i).filter(i=>P[L[i].k].srch),S=GST.filter(q=>q.sit&&!(LC&&LC.q===q));if(K)return;PQ=null;
  if(S.length&&sp.length&&Math.random()<.6){const q=S[rnd(S.length)],k=PICNIC[rnd(PICNIC.length)];PQ={q,g:q.g,k,n:PKP.lostName(k),spot:sp[rnd(sp.length)]};lcMark(q);setTimeout(()=>{if(V&&PQ&&!PQ.found){PQ.said=1;sayOn(q.el,'咦？我的'+PQ.n+'呢…')}},2500);
    const p=PQ;PKP.state().then(s=>{const H=new Set((s.lost||[]).map(x=>x.k).concat(LC?LC.k:[])),F=PICNIC.filter(x=>!H.has(x));if(PQ===p&&!p.said&&!p.found&&H.has(p.k)&&F.length){p.k=F[rnd(F.length)];p.n=PKP.lostName(p.k)}}).catch(()=>{})}}   // 藏在草地的不要跟服務處櫃子裡的同一種，不然看到了卻不能拿
// v9.72 旅客來認領失物（LC）：一次進公園最多一位；他掉的東西一定是失物招領櫃裡現在有的；去 Lily 那邊「看失物招領」找出來還他（一天 3 次）
let LC=null;
async function lcPick(f){if(!V||ed||(LC&&LC.q.el.isConnected))return;LC=null;if(PKP.lcLeft()<=0||!f&&Math.random()>.5)return;const s=await PKP.state(),ks=[...new Set((s.lost||[]).map(x=>x.k))];if(!V||!ks.length||LC)return;
  const C=GST.filter(q=>!(PQ&&PQ.q===q)&&q.el.isConnected);if(!C.length)return;const q=C[rnd(C.length)],k=ks[rnd(ks.length)];LC={q,k,who:q.g.n};
  lcMark(q);setTimeout(()=>V&&LC&&LC.q===q&&!LC.got&&sayOn(q.el,'咦？我的'+PKP.lostName(k)+'呢…'),4000)}
function lcDone(){if(!LC)return;LC.got=1;LC.q.el.querySelector('.lcm')?.remove();const gf=DB.game.gf=DB.game.gf&&typeof DB.game.gf==='object'?DB.game.gf:{};gf[LC.q.g.i]=(+gf[LC.q.g.i]||0)+1;save()}
// v9.88：掉東西／野餐忘東西的旅客身上也有委託 → 委託做好了先交；還沒好就輪流講；東西還他之後可以照常聊天、交委託（以前一直說謝謝，要離開公園才能交）
function gstTap(q){const lc=LC&&LC.q===q,pq=PQ&&PQ.q===q,nm=lc&&PKP.lostName(LC.k),biz=qBiz(q.g.i);
  if(pq&&!PQ.done){const i=BAG.findIndex(t=>t.t==='pq');if(i>=0)return gstGive(q,i)}
  if(pq)PQ.said=1;const ln=lc&&!LC.got?nm:pq&&!PQ.done?PQ.n:'',t=ln&&'：我的'+ln+'不見了…可以幫我找找嗎？';   // v9.92 島主：在草地還是在服務處都只說不見了，讓玩家自己找
  if(t&&!qToday().some(x=>x.g===q.g.i&&qRdy(x))&&(!biz||(q._alt=!q._alt)))return sayOn(q.el,q.g.n+t);
  if(!t&&!biz){if(lc&&!LC.th){LC.th=1;return sayOn(q.el,q.g.n+'：謝謝你幫我找回'+nm+'！')}if(pq&&!PQ.th){PQ.th=1;return sayOn(q.el,q.g.n+'：謝謝你幫我找到'+PQ.n+'！')}}
  guestTalk(q.g,'park',q.el);setTimeout(()=>{if(q.el.isConnected)qMark(q.el,q.g.i)},400)}   // v9.64：跟家裡的旅客一樣聊天、每天送小禮物、接／交委託
function gstGive(q,i){const t=BAG[i];if(!t||t.t!=='pq'||!PQ||PQ.q!==q){sayOn(q.el,q.g.n+'：這不是我的耶');return}BAG.splice(i,1);BSEL=-1;bag();PQ.done=1;q.el.querySelector('.lcm')?.remove();
  const c=60+rnd(41),gf=DB.game.gf=DB.game.gf&&typeof DB.game.gf==='object'?DB.game.gf:{};gf[q.g.i]=(+gf[q.g.i]||0)+1;grant(3,c);sayOn(q.el,q.g.n+'：我的'+PQ.n+'！太謝謝你了～這個給你（🪙'+c+'）')}
// 寶箱（一週 2 次、放 48 小時，出現在公園某個角落）、找幸運草的旅客（一週 2～3 次、在幸運草地旁邊待 3 小時）：照後端 pkState 畫
const CHEST_AT=[[1012,1072],[75,705],[395,165],[1105,655],[165,1290],[1080,1300]],CG_AT=[700,300];
async function dyn(s){s=s||await PKP.state();if(!V||ed)return;I.querySelectorAll('.pk2dyn').forEach(e=>e.remove());
  if(s.chest&&!s.chest.open){const c=s.chest,[x,y]=CHEST_AT[c.spot%CHEST_AT.length],el=document.createElement('button');el.className='pk2o pk2dyn noic';el.innerHTML='<div class="pk2in"><img src="'+A+'chest.webp" alt="寶箱"></div>';place(el,{k:'chest',x,y,w:40});I.appendChild(el);
    el.onclick=async e=>{e.stopPropagation();if(el._b)return;el._b=1;const r=await PKP.chestOpen(c);el._b=0;if(r.no)return sayOn(el,r.no);snd('levelup');el.querySelector('img').src='assets/park2/dig/mu_j11.webp';el.style.width=60/W*100+'%';
      sayOn(el,r.test?'（測試）寶箱打開了！正式的會拿到 6000～10000 金幣':'打開寶箱！拿到 '+r.amt+' 金幣');setTimeout(()=>el.remove(),4000)}}
  const g=s.cg&&PKP.cgGuest(s.cg);if(g){const el=document.createElement('button');el.className='pk2pet pk2dyn noic';el.innerHTML='<div class="pj"><img alt="" src="'+g.img+'"></div>';Object.assign(el.style,{left:CG_AT[0]/W*100+'%',top:CG_AT[1]/H*100+'%',width:42/W*100+'%',zIndex:CG_AT[1]});I.appendChild(el);
    el.onclick=e=>{e.stopPropagation();snd('pop');PKP.cgTalk(s.cg)};if(DB.game.pkcg!==s.cg.id)setTimeout(()=>el.isConnected&&sayOn(el,'有沒有人看到四葉幸運草？'),1500)}}
function tick(){if(ed||!V)return;const now=Date.now();fishTick(now);petTick(now);gstTick(now);bflyTick(now);
  if(now>=(I._chk||0)){I._chk=now+5000;if(petSig()!==PSIG)pets();if(gKey()!==GSIG)guests(true);else GST.forEach(q=>qMark(q.el,q.g.i));qb();if(qHere().map(q=>q.id).join()!==QSIG)quests()}}   // 每 5 秒：有人遛毛孩來／帶回家、上下班、換一批旅客、委託變了就重畫
// ---------- 委託（v9.64）：掉在公園的失物、在公園迷路的旅客（只有自己看得到，點了就找到）----------
let QSIG='';
const qHere=()=>DB.me&&DB.game&&DB.game.qd&&DB.game.qd.d===todayTW()?qD().L.filter(q=>q.st===0&&q.loc&&q.loc.hid===PARK_ID&&(q.t==='find'||q.t==='lost')):[];
function grassAt(x,y){for(let r=0;r<640;r+=16)for(let a=0;a<16;a++){const px=x+Math.cos(a/8*Math.PI)*r,py=y+Math.sin(a/8*Math.PI)*r;if(onGrass(px,py)&&!inFtn(px,py)&&!inBlk(px,py))return [Math.round(px),Math.round(py)];if(!r)break}return [600,1000]}
function quests(){I.querySelectorAll('.pk2q').forEach(e=>e.remove());const Q=qHere();QSIG=Q.map(q=>q.id).join();if(ed)return;
  Q.forEach(q=>{const [x,y]=grassAt(q.loc.x*W,q.loc.y*H),fd=q.t==='find',el=document.createElement('button');el.className='pk2pet pk2q noic';el.innerHTML='<div class="pj"><img alt="" src="'+(fd?qG(q.tg).img:qLImg(q))+'"></div>';
    Object.assign(el.style,{left:x/W*100+'%',top:y/H*100+'%',width:(fd?42:22)/W*100+'%',zIndex:y});el.onclick=e=>{e.stopPropagation();qFound(q,el)};I.appendChild(el);
    if(fd)setTimeout(()=>{if(el.isConnected)sayOn(el,['這裡是……哪裡？','手機沒訊號，地圖也開不了','剛剛好像走錯路了','我在等人，好像約錯地方了'][rnd(4)])},900)})}
// 佈置模式：拖拉
function drag(e,el,i){e.preventDefault();e.stopPropagation();sel=i;I.querySelectorAll('.pk2o.sel').forEach(x=>x.classList.remove('sel'));el.classList.add('sel');
  const o=L[i],sx=e.clientX,sy=e.clientY,ox=o.x,oy=o.y;el.setPointerCapture&&el.setPointerCapture(e.pointerId);
  el.onpointermove=ev=>{o.x=Math.round(Math.max(0,Math.min(W,ox+(ev.clientX-sx)/z)));o.y=Math.round(Math.max(0,Math.min(H,oy+(ev.clientY-sy)/z)));place(el,o)};
  el.onpointerup=el.onpointercancel=()=>{el.onpointermove=el.onpointerup=el.onpointercancel=null;keep()}}
function act(a){const o=L[sel];
  if(a==='add')return pal();if(a==='reset'){if(!confirm('全部恢復成預設位置？'))return;L=DEF.map(o=>({...o}));sel=-1;keep();return draw()}
  if(a==='copy'){const t=JSON.stringify(L.map(o=>[o.k,o.x,o.y,o.w].concat(o.f?[1]:[])));(navigator.clipboard?navigator.clipboard.writeText(t):Promise.reject()).then(()=>toast('位置複製好了，貼給 Claude'),()=>prompt('複製這段給 Claude',t));return}
  if(!o)return toast('先點一個東西');
  if(a==='big')o.w=Math.round(o.w*1.1);if(a==='small')o.w=Math.max(8,Math.round(o.w/1.1));if(a==='flip')o.f=o.f?0:1;
  if(a==='del'){L.splice(sel,1);sel=-1}
  if(a==='dup'){L.push({...o,x:o.x+30,y:o.y+10});sel=L.length-1}
  keep();draw()}
function pal(){const old=V.querySelector('.pk2pal');if(old)return old.remove();const p=document.createElement('div');p.className='pk2pal noic';
  p.innerHTML=Object.keys(P).map(k=>'<button data-k="'+k+'">'+(k==='fountain'?'<div class="pk2f" style="animation:none"></div>':'<img src="'+(k==='veg'?'assets/shop2/npc_veg_stand.webp':k==='cart'?'assets/shop2/shop_veg.webp':P[k].fly?A+k+'.webp" style="object-fit:cover;object-position:0 0':src(k))+'" alt="">')+P[k].n+'</button>').join('');
  p.querySelectorAll('button').forEach(b=>b.onclick=()=>{const k=b.dataset.k,cx=(S.scrollLeft+S.clientWidth/2)/z,cy=(S.scrollTop+S.clientHeight/2)/z;L.push({k,x:Math.round(cx),y:Math.round(cy+40),w:P[k].w});sel=L.length-1;keep();p.remove();draw()});V.appendChild(p)}
// 縮放：最小＝剛好填滿畫面（不露出圖外面）；一進來＝跟舊公園一樣（地圖寬約 3.56 個螢幕），停在噴水池；最大 2
function zmin(){return Math.max(S.clientWidth/W,S.clientHeight/H)}
function zoom(nz,cx,cy){nz=Math.max(zmin(),Math.min(2,nz));const mx=(S.scrollLeft+cx)/z,my=(S.scrollTop+cy)/z;z=nz;size();S.scrollLeft=mx*z-cx;S.scrollTop=my*z-cy}
function size(){Object.assign(I.style,{width:W*z+'px',height:H*z+'px'})}
function pinch(){let p=null;const d=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  S.addEventListener('touchstart',e=>{if(e.touches.length===2){const r=S.getBoundingClientRect();p={d:d(e.touches),z,cx:(e.touches[0].clientX+e.touches[1].clientX)/2-r.left,cy:(e.touches[0].clientY+e.touches[1].clientY)/2-r.top}}},{passive:true});
  S.addEventListener('touchmove',e=>{if(p&&e.touches.length===2){e.preventDefault();zoom(p.z*d(e.touches)/p.d,p.cx,p.cy)}},{passive:false});
  S.addEventListener('touchend',e=>{if(e.touches.length<2)p=null},{passive:true})}
function open(){close();if(!document.getElementById('pk2css')){const st=document.createElement('style');st.id='pk2css';st.textContent=CSS;document.head.appendChild(st)}
  const adm=typeof adminPw==='function'&&!!adminPw();L=load();ed=false;sel=-1;V=document.createElement('div');V.id='pk2';V.className='noic';
  V.innerHTML='<div class="pk2v"><div class="pk2i"><img class="pk2map" src="'+A+'map.webp" alt="" draggable="false"></div></div>'+
   '<div class="pk2top"><button class="pill" data-a="close"><img class="mic" src="assets/icon/island.webp?v=622" alt="">小島</button></div>'+
   '<div class="pk2rm"><button class="rb" data-a="walk" aria-label="遛遛"><span class="rc"><img src="assets/icon/walk.webp?v=622" alt=""></span><b>遛遛</b></button><button class="rb" data-a="job" aria-label="徵才"><span class="rc"><img src="assets/icon/briefcase.webp?v=622" alt=""><i class="jdot"></i></span><b>徵才</b></button><button class="rb" data-a="shop" aria-label="商店"><span class="rc"><img src="assets/icon/shop.webp?v=622" alt=""></span><b>商店</b></button>'+(adm?'<button class="act" data-a="ed">佈置</button><button class="act" data-a="test">測試寶箱</button>':'')+'</div>'+
   '<div class="fbot pk2fb"><div class="hrow hbar"><button class="circle sndb" aria-label="音效開關"></button><button class="circle musb" aria-label="音樂開關"></button><button class="hud hudH" aria-label="等級與金幣"></button><button class="circle qquick pk2qb" aria-label="委託板"><img src="assets/icon/tasks.webp?v=622" alt=""><span class="badge"></span></button><button class="circle gohome" aria-label="回我家"><img src="assets/icon/home.webp?v=622" alt=""></button></div></div>'+
'<div class="pk2bag noic"></div><div class="pk2zm"><button class="pb" data-z="1.25" aria-label="放大">＋</button><button class="pb" data-z="0.8" aria-label="縮小">－</button></div>'+
   '<div class="pk2tool">'+[['add','＋素材'],['big','放大'],['small','縮小'],['flip','翻面'],['dup','複製一個'],['del','刪除'],['reset','全部恢復'],['copy','複製位置']].map(([a,t])=>'<button class="pb" data-a="'+a+'">'+t+'</button>').join('')+'</div>';
  document.body.appendChild(V);S=V.querySelector('.pk2v');I=V.querySelector('.pk2i');
  const q=s=>V.querySelector(s),st=(s,f)=>q(s).onclick=e=>{e.stopPropagation();f(e)};   // v9.69：上面只留「小島」；右邊遛遛、徵才兩顆大圓鈕一直在（不收合）；下面跟家裡一樣有狀態列、委託板、回我家
  st('[data-a="close"]',close);st('[data-a="walk"]',()=>walkForm(PARK_ID));st('[data-a="job"]',()=>jobBoard('park'));st('[data-a="shop"]',()=>shopSheet());
  st('.sndb',()=>{sndOn=!sndOn;avSave('snd',sndOn);updSndBtns();toast(sndOn?'音效打開了 🔊':'音效關掉了 🔇');if(sndOn)sfx('tap')});st('.musb',()=>{musOn=!musOn;bgmUnlocked=true;avSave('mus',musOn);updMusBtns();toast(musOn?'音樂打開了 🎵':'音樂關掉了')});
  st('.hud',()=>{if(DB.me)missionsSheet()});st('.pk2qb',()=>questBoard());st('.gohome',()=>{const mh=myHouse();if(!mh)return toast('要先有自己的家喔');close();openHome(mh.id)});q('.gohome').style.visibility=DB.me&&myHouse()?'':'hidden';
  if(adm){st('[data-a="test"]',()=>{dyn(PKP.test());toast('（只有這支手機）寶箱、找幸運草的旅客出現了')});
  st('[data-a="ed"]',e=>{ed=!ed;sel=-1;V.classList.toggle('ed',ed);e.currentTarget.textContent=ed?'佈置好了':'佈置';const p=V.querySelector('.pk2pal');p&&p.remove();draw()})}
  updSndBtns();updMusBtns();updHud();qb();
  V.querySelectorAll('.pk2tool button').forEach(b=>b.onclick=e=>{e.stopPropagation();act(b.dataset.a)});
  V.querySelectorAll('.pk2zm button').forEach(b=>b.onclick=()=>zoom(z*+b.dataset.z,S.clientWidth/2,S.clientHeight/2));
  S.onclick=()=>{if(ed){sel=-1;I.querySelectorAll('.pk2o.sel').forEach(x=>x.classList.remove('sel'))}};
  z=Math.max(zmin(),Math.min(2,3.56*S.clientWidth/W));size();S.scrollLeft=578*z-S.clientWidth/2;S.scrollTop=560*z-S.clientHeight/2;pinch();BAG=bagLoad();draw();bag()}
function qb(){if(!V)return;const b=V.querySelector('.pk2qb'),ok=!!(DB.me&&myHouse()&&DB.game),L=ok&&DB.game.qd&&DB.game.qd.d===todayTW()?qD().L:[],n=b.querySelector('.badge'),j=V.querySelector('.pk2rm .jdot'),c=jobOpen('park').length;   // 委託板、徵才的紅點（跟家裡 qQuick 一樣）
  b.style.display=ok?'':'none';n.textContent=L.length||'';n.style.display=L.length?'':'none';n.classList.toggle('qok',L.some(qRdy));j.textContent=c||'';j.style.display=c?'':'none'}
function close(){LC=null;BAG=[];BSEL=-1;PQ=null;PICKED.clear();TRP={};clearInterval(tm);clearInterval(tm2);clearInterval(tm3);PETS.forEach(q=>clearTimeout(q.t));PETS=[];GST.forEach(q=>{clearTimeout(q.t);clearInterval(q.wt)});GST=[];const v=document.getElementById('pk2');if(v)v.remove();V=null}
// 幸運草地翻到的垃圾放進這個框
function bagPush(t){BAG.push(t);bag()}
window.PK2={open,close,bagPush,on:()=>!!V,pets,_lc:()=>{LC=null;return lcPick(1)}};   // _lc：測試用，馬上叫一位旅客來認領
})();
