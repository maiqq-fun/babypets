// 毛很多｜展示間
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🗄️ 展示間（v1.94）=================
// 家裡擴建一間展示間：買裝潢、買櫃子（左中右 3 個位置），每個櫃子 4 層 × 5 格，放背包裡的玩具
const SHOW_COST=1500,SHOW_ROWS=4,SHOW_COLS=5,SHOW_N=SHOW_ROWS*SHOW_COLS,SHOW_POS=6,SHOW_IT=13;   // v3.98：地上櫃子 5 → 6 個（第 6 個放 it[12]）
// v3.58：牆面樣式 s.wm：''＝相框牆（中間 2 排層板或壁櫃＋左右 4 個相框）、's2'＝兩排層板牆（2×2）、's3'＝三排層板牆（3×2）。層板 k 的玩具在 it[shIt(k)]：0、1→3、4；2～5→8～11
const shN=s=>s.wm==='s3'?6:s.wm==='s2'?4:2,shIt=k=>k<2?3+k:6+k,itSh=p=>p===3||p===4?p-3:p>=8&&p<=11?p-6:-1;   // v2.30：櫃子 3 → 5 個（it 6、7 是新的兩個櫃子）
const cabIt=p=>p<3?p:p<5?p+3:p+7,itCab=k=>k<3?k:k===12?5:k-3;
// 🧱 牆面（v2.07）：層板 2 排（it[3]、it[4]，各 5 格）或壁櫃 1 個（it[5]）、相框 2 個、霓虹招牌、榮譽牆
try{if(DB&&DB.roompos)wshApply(DB.roompos)}catch(e){}
const WSHK=()=>Object.keys(WSH).sort((a,b)=>(WSH[b].nw||0)-(WSH[a].nw||0));   // v3.11：新層板排前面
const WSH={"wood":{"n":"原木層板","p":1000,"a":3.551,"y":14.0},"white":{"n":"白金燈光","p":1000,"a":3.638,"y":13.3},"metal":{"n":"工業鐵板","p":1000,"a":3.698,"y":15.8},"checker":{"n":"黑白格子","p":1500,"a":2.182,"y":50.5},"cherry":{"n":"櫻桃奶油","p":1500,"a":1.89,"y":57.5},"cloud":{"n":"雲朵月亮","p":1500,"a":1.614,"y":64.0},"drip":{"n":"奶油滴滴","p":1500,"a":2.051,"y":65.5},"holo":{"n":"幻彩貓咪","p":1500,"a":1.966,"y":59.5},"lamp":{"n":"檯燈小貓","p":1500,"a":1.59,"y":64.1},"moon":{"n":"月亮夜空","p":1500,"a":1.767,"y":57.8},"mushroom":{"n":"蘑菇燈小貓","p":1500,"a":1.744,"y":65.5},"navy":{"n":"深藍星球","p":1500,"a":1.695,"y":58.8},"neon":{"n":"紫光星球","p":1500,"a":1.652,"y":65.5},"pinkbow":{"n":"蝴蝶結小貓","p":1500,"a":1.661,"y":65.5},"pinkglass":{"n":"粉紅玻璃","p":1500,"a":1.664,"y":63.5},"pipe":{"n":"工業水管","p":1500,"a":1.684,"y":58.4},"planet":{"n":"霓虹星環","p":1500,"a":2.0,"y":63.2},"rail":{"n":"金色扶手","p":1500,"a":2.806,"y":50.5},"scallop":{"n":"奶油拱門","p":1500,"a":1.653,"y":59.4},"snow":{"n":"雪景小屋","p":1500,"a":1.567,"y":61.0},"ufo":{"n":"UFO 飛碟","p":1500,"a":1.831,"y":67.7},"cloud2":{"n":"奶油雲朵","p":1000,"a":1.739,"y":69.5},"bow2":{"n":"粉紅蝴蝶結","p":1000,"a":1.61,"y":64.2},"bear2":{"n":"紫色小熊","p":1000,"a":1.707,"y":67.5},"skycloud2":{"n":"天空雲朵","p":1000,"a":1.646,"y":69.5},"star2":{"n":"黃色星星","p":1000,"a":1.458,"y":72.5},"blackcat2":{"n":"黑貓","p":1000,"a":1.639,"y":64.8},"creampaw3":{"n":"奶油肉球","p":1500,"a":2.232,"y":64.5},"sagebow3":{"n":"抹茶蝴蝶結","p":1500,"a":2.283,"y":68.5},"terrazzo3":{"n":"水磨石","p":1000,"a":3.125,"y":31.5},"gingham3":{"n":"抹茶格紋","p":1500,"a":2.577,"y":58.5},"creammoon3":{"n":"奶油月亮","p":1500,"a":2.262,"y":58.5},"sprinkle3":{"n":"糖霜滴滴","p":1000,"a":3.125,"y":23.1},"pinkdrip3":{"n":"草莓滴滴","p":1000,"a":3.401,"y":19.4},"redpaw3":{"n":"紅白肉球","p":1500,"a":2.058,"y":61.7},"rainbow3":{"n":"彩虹雲朵","p":1500,"a":2.146,"y":67.5},"saturn3":{"n":"藍色土星","p":1500,"a":2.212,"y":62.5},"angelcat3":{"n":"紫色天使貓","p":1500,"a":2.232,"y":62.5},"cherrymint3":{"n":"櫻桃薄荷","p":1500,"a":2.155,"y":54.3},"angelheart3":{"n":"粉紅天使心","p":1500,"a":2.101,"y":57.5},"catawning4":{"n":"貓咪遮陽棚","p":1000,"a":1.605,"y":76.6,"nw":1},"planetarch4":{"n":"星球拱門","p":1000,"a":1.691,"y":77.9,"nw":1},"torii4":{"n":"和風鳥居","p":1500,"a":1.756,"y":74.6,"nw":1},"castle4":{"n":"城堡拱門","p":1500,"a":1.642,"y":74.2,"nw":1},"snowarch4":{"n":"冰雪拱門","p":1000,"a":1.575,"y":73.5,"nw":1},"tiki4":{"n":"夏威夷草屋","p":1500,"a":1.584,"y":74.0,"nw":1},"catwood4":{"n":"貓咪木牆","p":1500,"a":1.606,"y":73.5,"nw":1},"galaxy4":{"n":"夜空星球","p":1500,"a":1.622,"y":72.0,"nw":1},"cafe4":{"n":"咖啡小店","p":1500,"a":1.605,"y":78.5,"nw":1},"metal4":{"n":"齒輪鐵板","p":1500,"a":1.756,"y":72.3,"nw":1},"ice4":{"n":"冰磚牆","p":1500,"a":1.534,"y":75.7,"nw":1},"forest4":{"n":"森林蘑菇","p":1500,"a":1.601,"y":75.5,"nw":1},"mooncloud4":{"n":"月亮雲朵","p":1000,"a":1.812,"y":72.4,"nw":1},"vine4":{"n":"藤蔓樹枝","p":1000,"a":1.758,"y":74.5,"nw":1},"cyber4":{"n":"機械貓耳","p":1000,"a":1.917,"y":75.1,"nw":1},"circus4":{"n":"馬戲團","p":1500,"a":1.777,"y":71.8,"nw":1},"wave4":{"n":"海浪貝殼","p":1000,"a":1.838,"y":69.8,"nw":1},"steam4":{"n":"蒸氣燈籠","p":1500,"a":1.681,"y":75.7,"nw":1},"witch4":{"n":"魔法帷幕","p":1500,"a":1.617,"y":72.7,"nw":1},"shell4":{"n":"珍珠貝殼","p":1500,"a":1.553,"y":74.5,"nw":1},"fort4":{"n":"城堡徽章","p":1500,"a":1.591,"y":77.2,"nw":1},"cake4":{"n":"草莓蛋糕","p":1500,"a":1.739,"y":75.6,"nw":1},"gamepad4":{"n":"遊戲手把","p":1500,"a":1.67,"y":72.2,"nw":1},"ruins4":{"n":"叢林遺跡","p":1500,"a":1.586,"y":76.4,"nw":1},"factory4":{"n":"工廠管線","p":1500,"a":1.621,"y":64.9,"nw":1},"camp4":{"n":"山林露營","p":1500,"a":1.556,"y":72.2,"nw":1},"lab4":{"n":"實驗室","p":1500,"a":1.706,"y":72.4,"nw":1},"moonbase4":{"n":"月球基地","p":1500,"a":1.619,"y":76.5,"nw":1},"dj4":{"n":"DJ 音樂台","p":1500,"a":1.481,"y":72.9,"nw":1},"pirate4":{"n":"海盜船","p":1500,"a":1.461,"y":68.0,"nw":1}},
  WFR={"wood":{"n":"原木相框","p":300,"a":0.747,"h":[16.8,23.4,83.2,86.6]},"gold":{"n":"金色相框","p":300,"a":0.833,"h":[17.6,16.0,82.4,84.0]},"moon":{"n":"月亮雲朵","p":800,"a":0.984,"h":[19.5,22.9,81.7,83.3]},"game":{"n":"遊戲機","p":800,"a":0.965,"h":[18.3,27.1,86.7,69.7]},"catring":{"n":"貓耳圓框","p":800,"a":0.978,"h":[19.8,18.5,80.9,72.3]},"calico":{"n":"三花貓","p":800,"a":0.857,"h":[20.4,20.0,81.0,83.3]},"game2":{"n":"星球遊戲機","p":800,"a":0.995,"h":[18.0,20.2,82.5,70.7]},"globe":{"n":"雪花球","p":800,"a":0.887,"h":[15.7,16.2,82.2,73.5]},"mecha":{"n":"機械風","p":800,"a":1.266,"h":[11.5,30.3,89.0,81.8]},"polaroid":{"n":"拍立得","p":800,"a":0.84,"h":[9.1,14.7,91.1,74.4]},"chainheart":{"n":"鍊條愛心","p":800,"a":1.212,"h":[12.1,15.2,87.1,86.9]},"cattv":{"n":"貓耳電視","p":800,"a":1.07,"h":[11.7,22.0,89.0,74.4]},"starchain":{"n":"星星鍊條","p":800,"a":1.088,"h":[15.8,17.0,83.3,83.0]},"clapper":{"n":"電影場記板","p":800,"a":1.056,"h":[8.4,33.6,87.3,79.5]},"navybow":{"n":"深藍蝴蝶結","p":800,"a":0.877,"h":[24.2,23.3,80.5,86.9]},"navywave":{"n":"深藍波浪","p":800,"a":1.146,"h":[17.5,19.3,83.3,78.8]},"porthole":{"n":"太空舷窗","p":800,"a":1.0,"h":[17.4,17.8,82.8,82.2]},"creamwave":{"n":"奶油波浪","p":800,"a":0.923,"h":[19.2,17.9,80.6,81.9]},"creamarch":{"n":"奶油拱門","p":800,"a":0.858,"h":[15.0,13.5,84.5,84.8]},"creamring":{"n":"奶油蝴蝶結","p":800,"a":0.91,"h":[14.2,21.9,85.1,86.9]},"pinkarch":{"n":"粉紅緞帶","p":800,"a":0.94,"h":[22.8,20.4,78.0,85.4]},"pinkcat":{"n":"粉紅小貓","p":800,"a":0.938,"h":[19.3,25.4,81.6,80.8]},"pinkheart":{"n":"粉紅愛心","p":800,"a":1.088,"h":[15.8,22.0,83.8,82.1]},"cloud2":{"n":"雲朵","p":800,"a":1.212,"h":[13.0,20.9,87.0,85.1]},"wings2":{"n":"天使翅膀","p":800,"a":1.164,"h":[12.4,22.5,87.6,85.5]},"catlilac2":{"n":"紫色貓耳","p":800,"a":1.191,"h":[11.5,24.0,86.1,86.6]},"space2":{"n":"太空藍","p":800,"a":1.236,"h":[13.2,24.1,86.6,84.0]},"star2":{"n":"星星","p":800,"a":1.079,"h":[12.6,22.9,87.4,86.4]},"gamer2":{"n":"電玩","p":800,"a":1.236,"h":[12.3,20.7,87.5,80.8]},"tabby2":{"n":"虎斑貓","p":800,"a":1.209,"h":[14.4,25.9,85.6,81.1]},"moon2":{"n":"月亮雲朵","p":800,"a":1.079,"h":[14.8,27.5,85.9,86.1]},"headset2":{"n":"貓耳耳機","p":800,"a":1.322,"h":[19.8,24.0,80.4,88.4]},"ufo2":{"n":"UFO","p":800,"a":0.998,"h":[12.5,31.1,90.4,76.9]},"rainbow2":{"n":"彩虹","p":800,"a":1.084,"h":[11.1,24.1,89.3,86.8]},"tv2":{"n":"復古電視","p":800,"a":0.931,"h":[14.3,34.0,85.9,74.6]},"cake5":{"n":"奶油杯子蛋糕","p":800,"a":0.938,"h":[18.6, 29.3, 82.8, 86.6],"nw":1},"space5":{"n":"太空火箭","p":800,"a":1.038,"h":[15.0, 20.5, 84.7, 84.1],"nw":1},"forest5":{"n":"森林松鼠","p":800,"a":1.111,"h":[18.8, 22.9, 76.3, 85.1],"nw":1},"ocean5":{"n":"海洋鯨魚","p":800,"a":1.044,"h":[18.3, 23.7, 82.5, 85.6],"nw":1},"xmas5":{"n":"聖誕雪人","p":800,"a":0.922,"h":[17.3, 28.8, 81.9, 83.3],"nw":1},"daisy5":{"n":"黃格小雛菊","p":800,"a":1.05,"h":[19.5, 20.2, 80.5, 80.9],"nw":1},"cat5":{"n":"白貓腳掌","p":800,"a":0.968,"h":[18.1, 24.5, 82.1, 82.4],"nw":1},"rainbow5":{"n":"彩虹雲朵","p":800,"a":0.992,"h":[16.6, 26.0, 81.0, 85.1],"nw":1},"tv5":{"n":"天藍電視","p":800,"a":0.938,"h":[12.0, 29.4, 76.1, 81.3],"nw":1},"cow5":{"n":"乳牛牛奶","p":800,"a":1.038,"h":[20.2, 26.9, 79.5, 80.4],"nw":1},"gameboy5":{"n":"紫色遊戲機","p":800,"a":1.057,"h":[23.9, 28.9, 76.1, 75.0],"nw":1},"tulip5":{"n":"粉紅鬱金香","p":800,"a":1.034,"h":[20.1, 27.3, 80.5, 83.5],"nw":1},"astro5":{"n":"貓耳太空人","p":1000,"a":1.114,"h":[17.8, 21.7, 82.0, 79.7],"nw":1},"toast5":{"n":"早餐吐司","p":800,"a":1.021,"h":[21.9, 28.5, 78.9, 82.4],"nw":1},"dolphin5":{"n":"海豚浪花","p":800,"a":1.029,"h":[13.5, 21.1, 86.0, 85.8],"nw":1},"circus5":{"n":"馬戲團","p":1000,"a":0.956,"h":[20.6, 32.8, 79.7, 80.6],"nw":1},"curtain5":{"n":"窗台貓咪","p":1000,"a":1.021,"h":[18.5, 20.5, 81.5, 81.6],"nw":1},"movie5":{"n":"電影場記板","p":1000,"a":0.997,"h":[17.9, 34.4, 80.9, 83.0],"nw":1}},
  WCB={"cat":{"n":"貓耳拱門","p":1500,"a":0.982,"y":[42,63,79],"x":[18,82]},"purple":{"n":"紫色遮雨棚","p":1500,"a":0.963,"y":[57,80],"x":[16,84]},"shop":{"n":"紅色小店","p":1500,"a":1.066,"y":[57,80],"x":[22,78]}},
  WBADGE={"a": 0.885, "h": [15.3, 15.8, 84.9, 70.6]};
// v2.75：民宿牆面。每個背景有幾排「牆上的位置」（848×1264 座標的框 [x0,y0,x1,y1]），每排掛一個層板（跟展示間共用倉庫）；很花的背景沒有位置
const F2_N=6,TOY2_MAX=25;
const WALL2={f2shop_pig:[],f2shop_xmas:[],f2shop_ghost:[],f2shop_space:[],f2shop_fairyforest:[],
  f2shop_loftblack:[[265,160,605,330],[265,350,605,540],[265,555,605,735]],f2shop_loftgreen:[[265,160,605,330],[265,350,605,540],[265,555,605,735]],
  f2shop_daisy:[[230,170,570,345],[230,360,570,545],[230,560,570,740]],f2shop_creampaw:[[230,170,570,345],[230,360,570,545],[230,560,570,740]],
  f2shop_spacewhite:[[258,405,598,590]],f2shop_spacemint:[[278,428,566,552]],
  f2shop_princess2:[[245,270,605,420],[245,440,605,590],[245,605,605,745]],f2shop_crystal2:[[245,270,605,420],[245,440,605,590],[245,605,605,745]],
  f2shop_mine:[[260,250,700,420],[260,440,700,610],[260,630,700,790]]};
// 沒特別設定的背景：有佈告欄就在佈告欄上排 1～2 排層板（手機上舞台左右會被裁掉，兩邊留 62）
function f2Spots(room){const adj=!!(DB.roompos&&DB.roompos[room]&&DB.roompos[room].board);if(WALL2[room]&&!adj)return WALL2[room].slice(0,F2_N);const B0=BOARDS[room];if(!B0)return [];const x0=Math.max(B0[0],62)+8,x1=Math.min(B0[2],786)-8,y0=B0[1]+8,y1=B0[3]-8,n=adj&&WALL2[room]&&WALL2[room].length?Math.min(WALL2[room].length,F2_N):y1-y0>300?2:1,h=(y1-y0)/n;return Array.from({length:n},(_,i)=>[x0,Math.round(y0+h*i),x1,Math.round(y0+h*(i+1))])}   // 手機上舞台左右會被裁掉，兩邊留 62 不要掛出畫面
const NEON_C={pink:'#ff5fa2',blue:'#4fc3ff',yellow:'#ffd23f',purple:'#b46bff',mint:'#3ee8b5',white:'#ffffff'},NEON_P=1500;
// f：牆和地板交界的高度（原圖 1536 高裡的位置）
const SHOW_ROOMS={basic:{n:'溫馨木地板',p:0,f:1040},lilac:{n:'薰衣草',p:800,f:1050},mint:{n:'薄荷條紋',p:800,f:1075},
  steel:{n:'工業風',p:1500,f:1045},space:{n:'星空宇宙',p:1500,f:1040},pink:{n:'粉紅公主',p:2000,f:1000},
  stone:{n:'奶茶石屋',p:1500,f:1085},latte:{n:'拿鐵格紋',p:800,f:1068},ufo:{n:'紫色太空喵',p:1500,f:1065},moonblue:{n:'藍色月光',p:1500,f:1045},sunny:{n:'奶油黃小舖',p:800,f:1068},
holo5:{n:'夢幻鐳射',p:2000,f:1127,nw:1},
drip5:{n:'紫綠奶油',p:1500,f:1131,nw:1},
bluecafe5:{n:'藍格咖啡',p:1500,f:1135,nw:1},
gingham5:{n:'格子窗簾',p:1000,f:1137,nw:1},
retro5:{n:'復古花朵',p:1500,f:1130,nw:1},
bowpink5:{n:'粉紅蝴蝶結',p:1500,f:1083,nw:1},
popart5:{n:'普普色塊',p:1500,f:1109,nw:1},
pastel5:{n:'粉彩花毯',p:1500,f:1125,nw:1},
mcm5:{n:'復古唱片行',p:2000,f:1073,nw:1},
mintdot5:{n:'薄荷點點',p:1500,f:1090,nw:1},
skydot5:{n:'天空雲朵',p:1500,f:1113,nw:1}};   // v3.18：島主做的 11 款展示間裝潢   // v2.22 新背景
// a：寬÷高；x：可以放東西的左右範圍（%）；y：4 層層板的高度（%，東西站在這條線上）
const SHOW_CABS={
  wood:{n:'木頭腳掌',p:300,a:800/1153,x:[9,91],y:[34,51,67.4,85],t:[19,38,55,72],xr:[[11,89],[11.1,89],[10.9,89],[11,89]]},
  plain:{n:'簡約原木',p:600,a:420/513,x:[9,91],y:[32.2,48.9,66.1,84.2],t:[18.5,37.5,54,70.5],xr:[[10.7,89],[10.8,89],[10.8,89.3],[10.8,89.2]],v:2},
  butter:{n:'奶油黃',p:600,a:482/542,x:[11,89],y:[36.5,53,69.5,84],t:[23,39.5,56,73],xr:[[13.1,87],[12.9,87.2],[13.1,87.2],[12.9,84.3]]},
  sky:{n:'天空藍',p:600,a:482/542,x:[11,89],y:[36.5,53,69.5,84],t:[23,39.5,56,73],xr:[[14.9,86.8],[13.1,87],[15.2,87],[15.8,83.9]]},
  peach:{n:'蜜桃粉',p:600,a:483/553,x:[11,89],y:[36.5,52.5,69,84],t:[23,39.5,56,73],xr:[[14.9,87],[14.8,87],[13.3,87.2],[15.3,87.3]]},
  lilac:{n:'薰衣草紫',p:600,a:483/553,x:[11,89],y:[36.5,52.5,69,84],t:[23,39.5,56,73],xr:[[13.1,87],[13.1,86.8],[15.2,87],[15.3,87.2]]},
  steel:{n:'不鏽鋼',p:1000,a:440/515,x:[10,90],y:[32,49,66,85],t:[17.5,35,52,69],xr:[[11.2,78.5],[11.2,88.8],[11.2,88.8],[11.2,88.8]],v:2},
  cat:{n:'貓咪薄荷',p:1000,a:485/543,x:[14,86],y:[34.2,49.2,64.7,80],t:[22.5,37,52,67.5],xr:[[16.7,82.7],[15.8,84.3],[16.2,84.3],[15.8,84.5]]},
  princess:{n:'公主蝴蝶結',p:1000,a:446/551,x:[12,88],y:[35.7,50.7,66.2,81.5],t:[23.5,38,53.5,69.5],xr:[[13.8,86],[13.9,86.2],[14.4,86],[15.4,86]]},
  noir:{n:'黑金星球',p:2000,a:800/1106,x:[11,89],y:[34.5,52,69,85.5],t:[19,38,55.5,72.5],xr:[[13.3,86.5],[13.2,86.8],[13.2,86.8],[13.1,87.3]],v:2},
  pearl:{n:'珍珠白金',p:2000,a:800/1135,x:[9,91],y:[35.9,52,68.4,86],t:[21,38.5,55,71.5],xr:[[12.3,88],[12.2,88],[12.2,88],[11.9,88.1]]},
  star2:{n:'星星薄荷',p:1000,a:436/499,x:[13,87],y:[36.7,52.2,67.7,81],t:[22,39.5,55,71],xr:[[14.6,86.2],[14.3,86.2],[14.2,86.3],[14.3,86]]},
  bow2:{n:'粉紅蝴蝶結',p:1000,a:447/496,x:[11,89],y:[36.4,52.6,68.2,80.8],t:[21.5,39,55,71],xr:[[12.8,87.3],[12.3,87.5],[12.4,87.5],[12.3,87.5]]},
  catlilac2:{n:'紫色貓耳',p:1000,a:439/490,x:[11,89],y:[34.2,49.7,65.2,79.5],t:[19.5,37,52.5,68],xr:[[14.5,87.9],[12.1,87.9],[12.1,88.5],[12.1,88.1]]},
  cloud2:{n:'天空雲朵',p:1000,a:443/494,x:[11,89],y:[34.8,50.8,66.2,79.8],t:[19.5,37.5,53.5,69],xr:[[12.7,87.6],[12.4,87.8],[12.7,87.8],[13.8,87.8]]},
  royal2:{n:'皇家粉金',p:2000,a:438/490,x:[13,87],y:[40.8,55.4,70.2,81.8],t:[28,43,58,72.5],xr:[[16.9,83.3],[16.8,85.2],[14.9,85.5],[16.8,85.4]]},
  angel2:{n:'天使雲朵',p:2000,a:450/497,x:[16,84],y:[40.4,54.8,69.2,81.5],t:[27,43,57,71.5],xr:[[20.1,77.7],[21.6,82.8],[21,82.7],[20.6,81.8]]},
  catshop2:{n:'貓咪小舖',p:2000,a:446/498,x:[14,86],y:[37.4,51.2,65.7,80.5],t:[28,40,54,68.5],xr:[[15.8,84.2],[15.8,84.2],[15.8,84.2],[15.8,84.2]]},
  garden2:{n:'花園小屋',p:2000,a:464/500,x:[15,85],y:[36.7,50.8,64.8,79.7],t:[24,39,53.5,67.5],xr:[[20.6,80.3],[20,80.3],[20,80.3],[15,85]],v:2},
  blackcat2:{n:'黑貓',p:1000,a:400/511,x:[10,90],y:[36.2,55.2,73.2,87.8],t:[21,39,58,76.5],xr:[[10.4,89.6],[10.4,89.8],[10.2,89.8],[10.2,90]]},
  space2:{n:'太空艙',p:2000,a:437/512,x:[13,87],y:[34.2,51.7,70.9,85],t:[21,37.3,55.5,74],xr:[[14.8,85.7],[14.8,85.7],[14.8,85.8],[14.6,85.8]],v:2},
  bat2:{n:'蝙蝠骷髏',p:1000,a:489/504,x:[18,82],y:[36.2,55.2,73.5,88],t:[21,39.5,58.5,77],xr:[[19.6,80.3],[19.4,80.3],[19.4,80.5],[19.2,80.5]]},
  game2:{n:'遊戲機',p:1000,a:399/509,x:[9,91],y:[34.7,52,69.8,86.6],t:[21,37,55,72.5],xr:[[10.5,89.3],[10.5,89.6],[10.5,89.5],[9.9,89.6]],v:3},
  robocat4:{n:'機械貓',p:1500,a:517/550,x:[16,85],y:[36.2,54.2,71.2,88],t:[23,39,57,74],xr:[[19.2,82.8],[18.4,82.7],[18.8,82.7],[17.1,83]],nw:1},
  moonstage4:{n:'月亮舞台',p:2000,a:519/561,x:[16,84],y:[36.2,53.7,70.2,87.5],t:[28,40,57,74],xr:[[26.2,74.7],[20.1,81.9],[19.6,80.8],[20.2,81.7]],v:2,nw:1},
  whale4:{n:'鯨魚海洋',p:1500,a:540/581,x:[19,84],y:[36.8,54.2,71.2,87.5],t:[22,40,57.5,74.5],xr:[[21.6,80.7],[21.6,82.5],[20.9,82.8],[28.6,78.4]],nw:1},
  carousel4:{n:'旋轉木馬',p:2000,a:541/611,x:[18,81],y:[38.6,54.2,69.7,85],t:[29,41.5,57,72.5],xr:[[20.8,80.2],[20.9,80.2],[21.5,79.8],[19.4,80.3]],v:2,nw:1},
  planet4:{n:'星球太空',p:1000,a:471/561,x:[16,85],y:[39.6,56.2,72.2,88],t:[25,43,59.5,75.5],xr:[[18.5,83.9],[17,84],[17.2,84],[24.8,76.5]],nw:1},
  cake4:{n:'草莓蛋糕',p:1000,a:476/566,x:[15,85],y:[39.6,55.7,71.7,87],t:[28,45.5,59,75],xr:[[16.8,83.3],[18.6,81.6],[16.4,83.7],[16.6,83.7]],nw:1},
  logcat4:{n:'森林貓窩',p:1000,a:493/577,x:[18,84],y:[38,53.2,69.2,86.5],t:[25,41,56.5,72.5],xr:[[20.4,82.2],[19.9,82.5],[19.6,82.8],[20.8,82.3]],nw:1},
  pearl4:{n:'貝殼珍珠',p:1000,a:512/576,x:[17,81],y:[37.2,53.2,69.5,87],t:[24,40.5,56.5,73],xr:[[20,79.8],[18.2,79.7],[20.2,79.5],[20,77.7]],nw:1},
  torii4:{n:'和風神社',p:1500,a:512/580,x:[18,82],y:[36.2,51.2,66.7,83.5],t:[27,39,54,70],xr:[[21.6,78.6],[20.2,80.5],[21,80.8],[29.8,80.6]],nw:1},
  witch4:{n:'魔法學院',p:1500,a:519/577,x:[18,81],y:[36.2,51.7,67.2,84.5],t:[27,39,54.5,70],xr:[[23,79.6],[20.1,79.6],[20,79.6],[23,77.6]],nw:1},
  snow4:{n:'冰雪北極熊',p:1500,a:513/599,x:[18,82],y:[36.7,52.2,67.7,85],t:[24,39.5,55,70.5],xr:[[22.1,79.9],[21.1,80.8],[20.7,80.4],[31.6,68]],nw:1},
  tiki4:{n:'夏日海灘',p:1500,a:529/595,x:[19,79],y:[35.7,50.7,66.5,82],t:[26,38.5,53.5,69.5],xr:[[21.7,77.2],[21.7,76.8],[21.7,77],[22.4,72.4]],v:2,nw:1},
  castle4:{n:'萬聖城堡',p:1500,a:507/562,x:[19,82],y:[37.2,53.2,69.2,86],t:[27.5,40,56,72],xr:[[20.4,78.2],[19.8,81],[20.1,80.8],[28.6,73.8]],nw:1},
  candy4:{n:'糖果屋',p:1500,a:504/560,x:[18,82],y:[36.7,53.2,69.2,86],t:[28,40,56,72],xr:[[19,81],[18.8,80.9],[19.1,81.1],[23,77]],nw:1},
  rainbow4:{n:'彩虹雲朵',p:1500,a:504/606,x:[17,83],y:[35.7,49.2,65.2,81.5],t:[27,38.5,52,68],xr:[[19.8,82.4],[19.8,82.3],[20,82.3],[22.2,81.7]],v:2,nw:1},
  steam4:{n:'蒸氣齒輪',p:2000,a:509/603,x:[18,81],y:[34.4,48.8,64.7,81.5],t:[24,37,51.5,67.5],xr:[[19.2,80.7],[19.2,80.6],[19.3,80.7],[19.1,79.3]],nw:1},
  garage4:{n:'工具車庫',p:1000,a:520/566,x:[18,82],y:[36.2,51.2,66.7,84],t:[24,39,54,69.5],xr:[[18.9,80.6],[18.8,80.7],[18.8,80.8],[24.7,79.2]],nw:1},
  astro4:{n:'太空貓',p:2000,a:508/565,x:[17,82],y:[36.7,52.2,67.7,84],t:[25,39.5,55,71],xr:[[17.4,81.5],[17.4,81.3],[17.4,81.2],[23,72.8]],nw:1},
  gamer4:{n:'電競玩家',p:1500,a:524/586,x:[19,83],y:[33.7,49.2,64.7,81.5],t:[21.5,36.5,52,68],xr:[[20.6,82.2],[26,82.4],[19.5,82.2],[27.2,76.2]],nw:1},
  camp4:{n:'露營小屋',p:1500,a:525/602,x:[18,80],y:[34.4,49.8,64.8,82],t:[25,37,52.5,67.5],xr:[[22,80],[18.4,80],[18.4,80],[29.4,80]],nw:1},
  band4:{n:'搖滾樂團',p:2000,a:501/562,x:[17,83],y:[36.8,53.2,69.2,86],t:[25,40,56,72],xr:[[17.6,77.5],[17.7,82.2],[18.7,82.3],[21.2,75.2]],nw:1},
  street4:{n:'街頭滑板',p:1500,a:527/564,x:[19,82],y:[37.2,53.7,69.2,85.5],t:[28,40,56,72],xr:[[29.8,81.2],[19.4,81],[19.4,81],[26,77.2]],nw:1},
  lab4:{n:'實驗室',p:1500,a:503/583,x:[19,84],y:[33,48.7,64.2,81],t:[22,36,51.5,67.5],xr:[[20.8,83.2],[19.8,83.2],[19.4,83.2],[19.8,74]],nw:1},
  study4:{n:'星象書房',p:2000,a:526/588,x:[21,81],y:[33.6,49.2,64.7,81],t:[22,36.5,52,67.5],xr:[[21.4,79.8],[21.4,80.7],[21.4,80.4],[23.6,80.3]],nw:1}};   // v3.11：島主做的 24 款新櫃子（nw＝新品，商店排前面）
const hasShow=h=>!!(h&&h.show&&typeof h.show==='object');
const shCustom=()=>(DB.rooms||[]).filter(r=>r.r==='SH');
function showRoomDef(id){if(SHOW_ROOMS[id])return SHOW_ROOMS[id];const r=shCustom().find(x=>x.id===id);return r?{n:r.name,p:+r.p||0,f:Math.round((r.floor&&+r.floor.y0||800)*1536/1264),img:r.img,off:!!r.off}:SHOW_ROOMS.basic}
const showRoomImg=id=>SHOW_ROOMS[id]?`assets/show/show_room_${id}.webp`:(shCustom().find(x=>x.id===id)||{}).img||'assets/show/show_room_basic.webp',showCabImg=id=>`assets/show/show_cab_${id}.webp`+((SHOW_CABS[id]||{}).v?'?v='+SHOW_CABS[id].v:'');
const clone=o=>JSON.parse(JSON.stringify(o==null?null:o));
function showNorm(s){s=s&&typeof s==='object'?s:{};const okR=r=>!!(SHOW_ROOMS[r]||shCustom().some(x=>x.id===r));if(!okR(s.room))s.room='basic';s.rooms=Array.isArray(s.rooms)?s.rooms.filter(okR):[];if(s.rooms.indexOf('basic')<0)s.rooms.unshift('basic');
  s.cabs=s.cabs&&typeof s.cabs==='object'&&!Array.isArray(s.cabs)?s.cabs:{};s.pos=Array.isArray(s.pos)?s.pos.slice(0,SHOW_POS):[];while(s.pos.length<SHOW_POS)s.pos.push('');s.pos=s.pos.map(c=>SHOW_CABS[c]?c:'');
  s.it=Array.isArray(s.it)?s.it.slice(0,SHOW_IT):[];while(s.it.length<SHOW_IT)s.it.push([]);s.it=s.it.map(a=>{a=Array.isArray(a)?a.slice(0,SHOW_N):[];while(a.length<SHOW_N)a.push('');return a.map(x=>x||'')});
  s.wo=s.wo&&typeof s.wo==='object'&&!Array.isArray(s.wo)?s.wo:{};const two=(a,D,n)=>{n=n||2;a=Array.isArray(a)?a.slice(0,n):[];while(a.length<n)a.push('');return a.map(x=>D[x]?x:'')};
  s.wsh=two(s.wsh,WSH,6);s.wm=s.wm==='s2'||s.wm==='s3'?s.wm:'';s.wcb=WCB[s.wcb]?s.wcb:'';s.wfr=two(s.wfr,WFR,4);s.wfp=Array.isArray(s.wfp)?s.wfp.slice(0,4).map(x=>String(x||'')):[];while(s.wfp.length<4)s.wfp.push('');while(s.wfp.length<2)s.wfp.push('');
  s.wfa=Array.isArray(s.wfa)?s.wfa.slice(0,4).map(x=>+x||0):[];while(s.wfa.length<4)s.wfa.push(0);
  {const f=s.f2&&typeof s.f2==='object'?s.f2:{},ok=x=>{const [k,id]=String(x||'').split(':');return k==='sh'&&WSH[id]?k+':'+id:''},arr=(a,fn)=>{a=Array.isArray(a)?a.slice(0,F2_N):[];while(a.length<F2_N)a.push('');return a.map(fn)};s.f2={w:arr(f.w,ok),fp:arr(f.fp,x=>String(x||'').slice(0,40)),fa:arr(f.fa,x=>+x||0)};if(s.f2b&&typeof s.f2b==='object'){const g=s.f2b;s.f2b={w:arr(g.w,ok),fp:arr(g.fp,x=>String(x||'').slice(0,40)),fa:arr(g.fa,x=>+x||0)}}else delete s.f2b}
  ['b','c'].forEach(F=>{if(s[F]&&typeof s[F]==='object'){const t=showNorm(Object.assign({},s[F],{rooms:s.rooms,cabs:s.cabs,wo:s.wo,f2:null,b:null,c:null,f2b:null,hon:null})),b={};SHOW_RK.forEach(k=>{b[k]=t[k]});s[F]=b}else delete s[F]});
  s.neon=s.neon&&typeof s.neon==='object'&&s.neon.t?{t:String(s.neon.t).slice(0,12),c:NEON_C[s.neon.c]?s.neon.c:'pink'}:null;s.hon=Array.isArray(s.hon)?s.hon.slice(0,30):[];return s}
const wallCap=(s,p)=>{const k=itSh(p);return k>=0?(k<shN(s)&&s.wsh[k]?5:0):p===6||p===7?(s.pos[p-3]?SHOW_N:0):p===12?(s.pos[5]?SHOW_N:0):p<3?(s.pos[p]?SHOW_N:0):p===5?(s.wcb&&!s.wm?WCB[s.wcb].y.length*3:0):0};
const wFree=(s,k,id,exRow,exF2)=>(+s.wo[k+':'+id]||0)-(k==='sh'?s.wsh:k==='fr'?s.wfr:[s.wcb]).filter((x,r)=>x===id&&r!==exRow).length-((s.f2&&s.f2.w)||[]).filter((x,r)=>x===k+':'+id&&r!==exF2).length
  -['b','c'].reduce((n,F)=>n+(s[F]?(k==='sh'?s[F].wsh:k==='fr'?s[F].wfr:[s[F].wcb]).filter(x=>x===id).length:0),0)-((s.f2b&&s.f2b.w)||[]).filter(x=>x===k+':'+id).length;   // v3.10：另一間展示間、另一間民宿掛著的也算
const showFree=(s,id,exceptPos)=>(+s.cabs[id]||0)-s.pos.filter((c,i)=>c===id&&i!==exceptPos).length-['b','c'].reduce((n,F)=>n+(s[F]?s[F].pos.filter(c=>c===id).length:0),0);
// 前後端同一套規則（後端 showEdit 也照這個檢查）
function showOp(s,{op,id,pos,i,item}){s=showNorm(s);pos=+pos;i=+i;
  const okPos=()=>{if(!(pos>=0&&pos<SHOW_POS))throw new Error('沒有這個位置')},okSlot=()=>{if(!(pos>=0&&pos<SHOW_IT))throw new Error('沒有這個位置');const cap=wallCap(s,pos);if(!cap)throw new Error(itSh(pos)<0&&pos!==5?'這裡還沒有櫃子':'這裡還沒有層板');if(!(i>=0&&i<cap))throw new Error('沒有這一格')};
  const W={sh:WSH,cb:WCB,fr:WFR},row=+arguments[1].row,kind=String(arguments[1].kind||''),busy=p=>s.it[p].some(Boolean);
  if(op==='buyRoom'){if(!SHOW_ROOMS[id]&&!shCustom().some(x=>x.id===id&&!x.off))throw new Error('沒有這款裝潢');if(s.rooms.indexOf(id)>=0)throw new Error('已經有這款裝潢了');s.rooms.push(id);s.room=id}
  else if(op==='room'){if(s.rooms.indexOf(id)<0)throw new Error('還沒有這款裝潢');s.room=id}
  else if(op==='buyCab'){if(!SHOW_CABS[id])throw new Error('沒有這款櫃子');if(Object.values(s.cabs).reduce((a,b)=>a+(+b||0),0)>=30)throw new Error('倉庫放不下了');s.cabs[id]=(+s.cabs[id]||0)+1;
    if(!isNaN(pos)&&pos>=0&&pos<SHOW_POS&&!s.pos[pos])s.pos[pos]=id;else{const e=s.pos.indexOf('');if(e>=0)s.pos[e]=id}}
  else if(op==='sellW'){if(!W[kind]||!W[kind][id])throw new Error('沒有這個商品');if(wFree(s,kind,id,-1)<=0)throw new Error('這款都掛出去了，先收起來才能賣');const wk=kind+':'+id;s.wo[wk]=(+s.wo[wk]||0)-1;if(s.wo[wk]<=0)delete s.wo[wk]}
  else if(op==='sellCab'){if(!SHOW_CABS[id])throw new Error('沒有這款櫃子');if(showFree(s,id,-1)<=0)throw new Error('這款櫃子都擺出去了，先收起來才能賣');s.cabs[id]=(+s.cabs[id]||0)-1;if(s.cabs[id]<=0)delete s.cabs[id]}
  else if(op==='cab'){okPos();if(!id){if(s.it[cabIt(pos)].some(x=>x))throw new Error('櫃子裡還有東西，先收回背包才能收起來');s.pos[pos]=''}
    else{if(!SHOW_CABS[id])throw new Error('沒有這款櫃子');if(s.pos[pos]!==id&&showFree(s,id,pos)<=0)throw new Error('這款櫃子都擺出去了');s.pos[pos]=id}}
  else if(op==='put'){okSlot();if(s.it[pos][i])throw new Error('這格已經有東西了');if(!/^[a-z0-9_]{1,20}$/i.test(String(item||'')))throw new Error('這不是玩具');s.it[pos][i]=String(item)}
  else if(op==='take'){okSlot();if(!s.it[pos][i])throw new Error('這格是空的');s.it[pos][i]=''}
  else if(op==='buyW'){if(!W[kind]||!W[kind][id])throw new Error('沒有這個商品');if(Object.values(s.wo).reduce((a,b)=>a+(+b||0),0)>=60)throw new Error('倉庫放不下了');s.wo[kind+':'+id]=(+s.wo[kind+':'+id]||0)+1;
    if(kind==='sh'&&!s.wcb){const e=s.wsh.slice(0,shN(s)).indexOf('');if(e>=0)s.wsh[e]=id}else if(kind==='cb'&&!s.wm&&!s.wcb&&!busy(3)&&!busy(4)){s.wsh[0]=s.wsh[1]='';s.wcb=id}else if(kind==='fr'&&!s.wm){const e=s.wfr.indexOf('');if(e>=0)s.wfr[e]=id}}
  else if(op==='wmode'){const m=id==='s2'||id==='s3'?id:'',n=m==='s3'?6:m==='s2'?4:2;for(let k=n;k<6;k++){if(s.wsh[k]&&busy(shIt(k)))throw new Error('要拿掉的層板上還有東西，先收回背包');s.wsh[k]=''}
    if(m){if(s.wcb){if(busy(5))throw new Error('壁櫃裡還有東西，先收回背包');s.wcb=''}s.wfr=['','','',''];s.wfp=['','','',''];s.wfa=[0,0,0,0]}s.wm=m}
  else if(op==='setW'){if(!W[kind])throw new Error('不知道要放什麼');if(id&&!W[kind][id])throw new Error('沒有這一款');
    if(kind==='sh'){if(!(row>=0&&row<shN(s)))throw new Error('沒有這一排');if(!id){if(busy(shIt(row)))throw new Error('層板上還有東西，先收回背包');s.wsh[row]='';return s}
      if(wFree(s,'sh',id,row)<=0)throw new Error('這款層板都掛出去了');if(s.wcb){if(busy(5))throw new Error('壁櫃裡還有東西，先收回背包才能換成層板');s.wcb=''}s.wsh[row]=id}
    else if(kind==='cb'){if(!id){if(busy(5))throw new Error('壁櫃裡還有東西，先收回背包');s.wcb='';return s}if(s.wm)throw new Error('層板牆不能掛壁櫃，先換回相框牆');if(wFree(s,'cb',id,0)<=0)throw new Error('你還沒有這款壁櫃');
      if(busy(3)||busy(4))throw new Error('層板上還有東西，先收回背包才能換成壁櫃');if(s.wcb!==id&&busy(5))throw new Error('壁櫃裡還有東西，先收回背包');s.wsh[0]=s.wsh[1]='';s.wcb=id}
    else{if(!(row>=0&&row<4))throw new Error('沒有這個位置');if(id&&s.wm)throw new Error('層板牆沒有相框位置，先換回相框牆');if(id&&wFree(s,'fr',id,row)<=0)throw new Error('這款相框都掛出去了');s.wfr[row]=id;if(!id){s.wfp[row]='';s.wfa[row]=0}}}
  else if(op==='frPet'){if(!(row>=0&&row<4)||!s.wfr[row])throw new Error('這裡還沒有相框');s.wfp[row]=String(arguments[1].pet||'').slice(0,40);s.wfa[row]=Date.now()}
  else if(op==='f2W'){if(!(row>=0&&row<F2_N))throw new Error('沒有這個位置');const cur=s.f2.w[row];
    if(!id){if(cur.startsWith('sh:')&&arguments[1].busy)throw new Error('層板上還有玩具，先收回背包');s.f2.w[row]='';s.f2.fp[row]='';s.f2.fa[row]=0;return s}
    if(kind!=='sh'||!W.sh[id])throw new Error('民宿只能掛層板');if(cur!==kind+':'+id&&wFree(s,kind,id,-1,row)<=0)throw new Error('這款都掛出去了');s.f2.w[row]=kind+':'+id}
  else if(op==='f2Pet'){if(!(row>=0&&row<F2_N)||!s.f2.w[row].startsWith('fr:'))throw new Error('這裡還沒有相框');s.f2.fp[row]=String(arguments[1].pet||'').slice(0,40);s.f2.fa[row]=Date.now()}
  else if(op==='neon'){const t=String(arguments[1].t||'').trim().slice(0,12),c=String(arguments[1].c||'');if(!t)throw new Error('招牌要寫字');if(!NEON_C[c])throw new Error('沒有這個顏色');s.neon={t,c}}
  else if(op==='honor'){}
  else throw new Error('不知道要做什麼');return s}
// 剛改的展示間先記著，同步回來的舊資料不會蓋掉
const SHOWP={},SHQ={};function keepShow(){const nw=Date.now();for(const hid in SHOWP){const o=SHOWP[hid],h=houseRaw(hid),q=SHQ[hid],busyQ=q&&(q.run||q.q.length);if(!h||(!busyQ&&nw-o.t>60000)){delete SHOWP[hid];continue}h.show=clone(o.s)}}
// req：要做的事；undo：失敗時要退回的（金幣、背包）
function showDo(hid,req,undo){const h=house(hid),B=houseRaw(hid);if(!h)return false;const ak=h._alt,before=clone(B.show);let s;
  try{s=showOp(clone(h.show),req)}catch(e){toast(e.message);return false}
  h.show=s;SHOWP[hid]={t:Date.now(),s:clone(B.show)};renderShow();renderF2();
  const Q=SHQ[hid]=SHQ[hid]||{q:[],run:false};Q.q.push({req:Object.assign({},req,{slot:ak||''}),ak,undo,before});showPump(hid);return true}
// v3.29：展示間的動作排隊一個一個送（以前同時送，小島收到的順序可能顛倒 → 擺好的又跳回舊的、或兩個版本跳來跳去）
function showReplay(base,L){L.forEach(it=>{try{base=showConv(it.ak,showOp(clone(showConv(it.ak,base)),it.req))}catch(x){}});return base}
async function showPump(hid){const Q=SHQ[hid];if(!Q||Q.run||!Q.q.length)return;Q.run=true;
  try{while(Q.q.length){const it=Q.q[0];let r=null,err=null;
    for(let k=0;k<4;k++){try{r=await call('showEdit',Object.assign(cred(),{houseId:hid},it.req),true);err=null;break}catch(e){err=e;if(!/忙|鎖定/.test(String(e&&e.message||'')))break;await new Promise(z=>setTimeout(z,900*(k+1)))}}
    Q.q.shift();let base=null;
    if(r&&r.show)base=showConv(it.ak,r.show);
    else if(err&&FARM_NET(err)){delete SHOWP[hid];for(let k=0;k<30&&syncing;k++)await new Promise(z=>setTimeout(z,500));try{await sync(true)}catch(x){}const hh=houseRaw(hid);base=hh&&hh.show?clone(hh.show):null}
    else if(err){it.undo&&it.undo();toast(err.message);base=clone(it.before)}
    const B=houseRaw(hid);if(base&&B){base=showReplay(base,Q.q);B.show=base;SHOWP[hid]={t:Date.now(),s:clone(base)}}
    try{renderShow();renderF2()}catch(x){}}}
  finally{Q.run=false}}
// v2.22：毛二街買到（d=1）或退回（d=-1）的展示櫃、牆面裝飾，直接放進展示間倉庫
function showStore(hid,x,d){const h=house(hid);if(!h||!hasShow(h))return;const s=showNorm(clone(h.show)),o=x.t==='cab'?s.cabs:s.wo;o[x.item]=Math.max(0,(+o[x.item]||0)+d);if(!o[x.item])delete o[x.item];h.show=s;SHOWP[hid]={t:Date.now(),s:clone(houseRaw(hid).show)};renderShow()}
const itemSrc=id=>{const it=ITEMS[id]||{};return it.img||`assets/item/${id}.webp`};
// 一個櫃子（房間裡的小櫃子和近看的大櫃子共用）
function cabHTML(cid,items,big,can,sel){const C=SHOW_CABS[cid];if(!C)return '';let h='';
  for(let r=0;r<SHOW_ROWS;r++){const [x0,x1]=C.xr?C.xr[r]:C.x,cw=(x1-x0)/SHOW_COLS,yb=C.y[r],top=C.t?C.t[r]:r?C.y[r-1]:Math.max(5,yb-(C.y[1]-C.y[0])),hh=(yb-top)*(C.t?.92:.86);
    for(let c=0;c<SHOW_COLS;c++){const i=r*SHOW_COLS+c,it=items[i];if(!big&&!it)continue;
      h+=`<${big?'button':'span'} class="shs${it?'':' empty'}${can?' can':''}${sel===i?' sel':''}" data-i="${i}" style="left:${x0+cw*c}%;width:${cw}%;top:${yb-hh}%;height:${hh}%">${it?`<img src="${itemSrc(it)}" alt="" onerror="this.outerHTML='<b>${(ITEMS[it]||{}).emo||'❓'}</b>'">`:''}</${big?'button':'span'}>`}}
  return `<div class="cabv${big?' cabbig':''}" style="--a:${C.a}"><img class="cabimg" src="${showCabImg(cid)}" alt="">${h}<img class="cabfg" src="assets/show/show_cabfg_${cid}.webp?v=${C.v||1}" alt="" onerror="this.remove()"></div>`}
let SHV=null;
function openShow(hid,b){b=+b||0;const h=houseRaw(hid);if(!hasShow(h))return;h.show=showNorm(h.show);if((b===1&&!h.show.b)||(b===2&&!h.show.c))return;sfx&&sfx('tap');ALTV=b?{hid,k:b===2?'sh3':'sh2'}:null;
  sceneOpen('shv',esc(h.name),'🗄️ '+esc(showName(h,b)),showRoomImg((b===2?h.show.c:b?h.show.b:h.show).room),'<img class="mic" src="assets/icon/down.webp?v=622" alt="">一樓');SHV={hid,edit:false,b};renderShow();roomNav('shv',hid,b===2?'sh3':b?'sh2':'sh')}   // v2.26：先用客人的角度欣賞，按「佈置」才編輯
function renderShow(){const v=$('#shv');if(!v||!SHV)return;const h=house(SHV.hid);if(!hasShow(h))return;const own=isFamily(h.id),s=showNorm(h.show),fam=own&&!!SHV.edit,st=v.querySelector('.cstage');
  st.querySelector('.cbg').src=showRoomImg(s.room);st.querySelectorAll('.shcab,.shghost,.f2hint,.shw,.shwit,.shneon,.shframe,.shbadge,.shwghost,.shedtag').forEach(x=>x.remove());st.classList.toggle('shediting',fam);
  if(fam){const t=document.createElement('div');t.className='shedtag';t.textContent='✏️ 編輯模式・點虛線框擺東西，好了按「👀 完成」';st.appendChild(t)}
  const R=showRoomDef(s.room),fl=R.f/1536*100,D=100-fl,stA=RW/RH;
  // v2.30：5 個櫃子＝後排 3 個（原本的位置）＋前排 2 個（站在地板上、比較大）；v3.98：前排第 3 個（pos 5）有放或在編輯時，前排改成左中右三個
  const f3=fam||!!s.pos[5];
  s.pos.forEach((cid,p)=>{const front=p>=3,cx=f3?[21,50,79,22,78,50][p]:[21,50,79,31,69,50][p],side=front,bottom=fl+D*(front?.74:.14),cw=front?(f3?24:30):26;if(p===5&&!f3)return;
    if(!cid){if(!fam)return;const g=document.createElement('button');g.className='shghost';g.innerHTML='＋<br>放櫃子';Object.assign(g.style,{left:cx+'%',top:bottom+'%',width:(cw-2)+'%',zIndex:side?12:10});g.onclick=e=>{e.stopPropagation();showCabPick(p)};st.appendChild(g);return}
    const C=SHOW_CABS[cid],w=Math.min(cw,C.a*(cw*.98)/stA),el=document.createElement('button');el.className='shcab';el.innerHTML=cabHTML(cid,s.it[cabIt(p)],false);
    Object.assign(el.style,{left:cx+'%',top:bottom+'%',width:w+'%',zIndex:side?12:10});el.onclick=e=>{e.stopPropagation();showClose(cabIt(p))};st.appendChild(el)});
  renderWall(st,s,fam);
  if(!s.pos.some(c=>c)){const tip=document.createElement('div');tip.className='f2hint';tip.textContent=fam?'展示間空空的，先買一個櫃子吧！':own?'展示間空空的，按「✏️ 編輯」開始擺吧！':'展示間還在佈置中';st.appendChild(tip)}
  const n=s.it.reduce((a,x)=>a+x.filter(Boolean).length,0);if(own&&ONLINE&&!SHV.hon){SHV.hon=1;call('showEdit',Object.assign(cred(),{houseId:h.id,op:'honor'}),true).then(r=>{if(r&&r.show&&Array.isArray(r.show.hon)){const hh=house(h.id);if(hh){const hon=r.show.hon;hh.show=Object.assign(showNorm(hh.show),{hon});if(SHOWP[h.id])SHOWP[h.id].s.hon=hon;renderShow()}}}).catch(()=>{})}   // v2.20：榮譽牆只更新徽章，不然慢回來的舊資料會蓋掉剛剛的佈置
  v.querySelector('.cbtns').innerHTML=fam?`<button class="act" id="shcabs">🗄️ 櫃子</button><button class="act" id="shwall">🧱 牆面</button><button class="act" id="shroom">🎨 裝潢</button><button class="act" id="shview">👀 完成</button>`
    :`${own?'<button class="act" id="shedit">✏️ 編輯</button>':''}${own?'<button class="act" id="shcol">我的收藏</button>':''}${own?`<div class="cbpair"><button class="act" id="shinfo">🧸 收藏 ${n} 件</button><button class="act cbrn" id="shrn2" aria-label="改名字">✏️</button></div>`:`<button class="act" id="shinfo">🧸 收藏 ${n} 件</button>`}<button class="act" id="shhon">🏆 榮譽牆</button><button class="act" id="shxc">🔄 公仔交換</button>`;
  if($('#shhon'))$('#shhon').onclick=()=>honorSheet(s);if($('#shxc'))$('#shxc').onclick=()=>xcSheet(own?undefined:'new');
  if($('#shrn2'))$('#shrn2').onclick=()=>roomRename(h.id,SHV.b===2?'sh3':SHV.b?'sh2':'sh');if($('#shedit'))$('#shedit').onclick=()=>{SHV.edit=true;sfx('tap');renderShow()};if($('#shview'))$('#shview').onclick=()=>{SHV.edit=false;sfx('tap');renderShow()};
  if($('#shcabs'))$('#shcabs').onclick=()=>showCabShop();if($('#shwall'))$('#shwall').onclick=()=>decoShop('wall');if($('#shroom'))$('#shroom').onclick=()=>showRoomShop();if($('#shcol'))$('#shcol').onclick=()=>myCollectSheet();if($('#shinfo'))$('#shinfo').onclick=()=>{if(!own)return toast(`${h.name} 的${showName(h,SHV.b)}擺了 ${n} 件收藏`);openModal(`<div style="text-align:center"><h3>🗄️ ${esc(showName(h,SHV.b))}</h3><p class="lead">擺了 ${n} 件收藏</p></div><div class="row2"><button id="shrn">✏️ 改名字</button><button data-close class="primary">好</button></div>`);$('#shrn').onclick=()=>roomRename(h.id,SHV.b===2?'sh3':SHV.b?'sh2':'sh')}}
// 近看一個櫃子
function showClose(p,sel){if(p===5||itSh(p)>=0)return wallClose(p,sel);const h=house(SHV.hid),s=showNorm(h.show),cid=s.pos[itCab(p)],fam=isFamily(h.id)&&!!SHV.edit;if(!cid)return;const C=SHOW_CABS[cid],n=s.it[p].filter(Boolean).length;
  openModal(`<h3>🗄️ ${esc(C.n)}<small style="font-weight:normal;font-size:13px;color:var(--soft)">　${n}/${SHOW_N}</small></h3>
    <div class="cabwrap">${cabHTML(cid,s.it[p],true,fam,sel)}</div>
    <p class="lead" style="font-size:12px;margin:6px 0 0">${fam?'點空格放玩具，點玩具可以收回背包':'點玩具看看是什麼'}</p>
    <div class="row2">${fam?'<button id="shswap">🔁 換櫃子</button>':''}<button data-close class="primary">關閉</button></div>`);
  if($('#shswap'))$('#shswap').onclick=()=>showCabPick(itCab(p));
  $('#sheet').querySelectorAll('.shs').forEach(b=>b.onclick=()=>{const i=+b.dataset.i,it=showNorm(house(SHV.hid).show).it[p][i];
    if(!fam){if(it){if(XC_RE.test(it))xcFromShow(SHV.hid,it);else toast(`${(ITEMS[it]||{}).emo||''}${(ITEMS[it]||{}).name||'玩具'}`)}return}
    it?showItemMenu(p,i,it):showToyPick(p,i)})}
function showToyPick(p,i){const L=bagList('fig').concat(bagList('toy'));
  if(!L.length)return openModal(`<div style="text-align:center"><h3>背包裡沒有玩具</h3><p class="lead">去毛二街抽盲盒、去商店買玩具，或把家裡地上的玩具收回背包，就能擺進展示櫃了</p></div><div class="row2"><button id="shbk">← 回去</button></div>`),$('#shbk').onclick=()=>showClose(p,i);
  // v2.28：分成公仔、玩具兩區（原本混在一起，公仔一多玩具就被擠到最下面）
  // v3.63：每款寫已經擺在哪一間展示間（展示間1／2／3）
  const HS=(()=>{const h=houseRaw(SHV.hid),s=h&&showNorm(h.show),M={};if(!s)return M;[s,s.b,s.c].forEach((x,r)=>{if(!x||!Array.isArray(x.it))return;x.it.forEach(a=>(a||[]).forEach(id=>{if(!id)return;(M[id]=M[id]||[0,0,0])[r]++}))});return M})(),where=id=>{const c=HS[id];if(!c)return '';const t=c.map((n,r)=>n?`展示間${r+1}${n>1?'×'+n:''}`:'').filter(Boolean);return t.length?`<div class="swh">${t.join('・')}</div>`:''};
  const F=bagList('fig'),T=bagList('toy'),grid=A=>`<div class="shopgrid">${A.map(([id,n])=>`<button class="si pick" data-t="${id}">${mkBtn(id)}${itemIcon(id,'big')}<div class="sn">${esc((ITEMS[id]||{}).name||id)}</div><div class="sf">×${n}</div>${where(id)}</button>`).join('')}</div>`;
  // v3.41：玩具、公仔可以收起來（記住開關），不用滑很久
  let FD={};try{FD=JSON.parse(localStorage.getItem('mhd_shfold')||'{}')}catch(e){}
  const sec=(k,t,A)=>`<button class="dcsec shfold${FD[k]?' off':''}" data-fold="${k}"><span>${t}</span><i><img src="assets/icon/tri_d.webp?v=622" alt="">${FD[k]?'展開':'收起'}</i></button><div class="shfb${FD[k]?' off':''}" data-fb="${k}">${grid(A)}</div>`;
  openModal(`<h3>放什麼進櫃子？</h3>${T.length?sec('toy',`🧸 玩具（${T.length} 種）`,T):'<div class="dcsec">🧸 玩具</div><p class="lead" style="font-size:12px">背包裡沒有玩具・擺在家裡地上的要先「收回背包」才能放進櫃子</p>'}${F.length?sec('fig',`🎁 公仔（${F.length} 種）`,F):''}<div class="row2"><button id="shbk">← 回去</button></div>`);
  $('#shbk').onclick=()=>showClose(p,i);
  $('#sheet').querySelectorAll('[data-fold]').forEach(b=>b.onclick=()=>{const k=b.dataset.fold;FD[k]=!FD[k];try{localStorage.setItem('mhd_shfold',JSON.stringify(FD))}catch(e){}
    b.classList.toggle('off',FD[k]);b.querySelector('i').lastChild.textContent=FD[k]?'展開':'收起';$('#sheet').querySelector(`[data-fb="${k}"]`).classList.toggle('off',FD[k])});
  $('#sheet').querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{const id=b.dataset.t;if(!(bag()[id]>0))return;
    bagAdd(id,-1);if(showDo(SHV.hid,{op:'put',pos:p,i,item:id},()=>bagAdd(id,1))){sfx('tap');showClose(p)}else bagAdd(id,1)})}
function showItemMenu(p,i,it){const x=ITEMS[it]||{};openModal(`<div style="text-align:center">${itemIcon(it,'huge')}<h3>${esc(x.name||it)}</h3></div><div class="row2"><button id="shbk">← 回去</button><button class="primary" id="shtake">收回背包</button></div>`);
  $('#shbk').onclick=()=>showClose(p,i);$('#shtake').onclick=()=>{if(showDo(SHV.hid,{op:'take',pos:p,i},()=>bagAdd(it,-1))){bagAdd(it,1);toast('收回背包了');showClose(p)}}}
// 這個位置要擺哪個櫃子（倉庫裡的或買新的）
function showCabPick(p){const h=house(SHV.hid),s=showNorm(h.show),cur=s.pos[p];
  const own=Object.keys(SHOW_CABS).filter(id=>(+s.cabs[id]||0)>0);
  openModal(`<h3>${cur?'換成哪個櫃子？':'擺哪個櫃子？'}</h3><p class="lead" style="font-size:12px">${cur?'換櫃子時，裡面的玩具會一起搬過去':'倉庫裡的櫃子可以直接擺；沒有的話先去買'}</p>
    <div class="shgrid">${own.map(id=>{const f=showFree(s,id,p);return `<button class="si${id===cur?' on':''}" data-c="${id}" ${f<=0&&id!==cur?'disabled':''}><img class="pv" src="${showCabImg(id)}" alt=""><div class="sn">${esc(SHOW_CABS[id].n)}</div><div class="sf">${id===cur?'擺著':f>0?`倉庫 ${f}`:'都擺出去了'}</div></button>`}).join('')}</div>
    <div class="row2">${cur?'<button id="shput">收起來</button>':''}<button id="shbuy">🛒 買櫃子</button><button data-close>關閉</button></div>`);
  $('#shbuy').onclick=()=>showCabShop(p);
  if($('#shput'))$('#shput').onclick=()=>{if(showDo(SHV.hid,{op:'cab',pos:p,id:''}))closeModal()};
  $('#sheet').querySelectorAll('[data-c]').forEach(b=>b.onclick=()=>{const id=b.dataset.c;if(id===cur)return closeModal();if(showDo(SHV.hid,{op:'cab',pos:p,id})){sfx('tap');closeModal()}})}
function showCabShop(p,tabs){const hid=shHid(),h=house(hid),s=showNorm(h.show),g=DB.game;
  openModal(`<h3>${tabs?'🛋️ 毛宅裝潢':'🗄️ 買櫃子'}</h3>${tabs||''}<p class="lead">你有 🪙${g.coins||0}・買了會先擺到空位，沒空位就收進倉庫</p>
    <div class="shgrid">${Object.entries(SHOW_CABS).sort((a,b)=>(b[1].nw||0)-(a[1].nw||0)).map(([id,C])=>`<button class="si" data-b="${id}"><img class="pv" src="${showCabImg(id)}" alt="">${+s.cabs[id]?`<span class="tag">有 ${+s.cabs[id]}</span>`:C.nw?'<span class="tag">新</span>':''}<div class="sn">${esc(C.n)}</div><div class="sf">🪙${C.p}</div></button>`).join('')}</div>
    <div class="row2">${$('#shv')?'<button id="shmy">🔁 擺櫃子</button>':''}<button data-close>關閉</button></div>`);if(tabs)decoTabs();
  if($('#shmy'))$('#shmy').onclick=()=>{const e=s.pos.indexOf('');showCabPick(p!=null?p:e>=0?e:0)};
  $('#sheet').querySelectorAll('[data-b]').forEach(b=>b.onclick=()=>{const id=b.dataset.b,C=SHOW_CABS[id];
    if((g.coins||0)<C.p)return toast(`金幣不夠，要 🪙${C.p}`);
    openModal(`<div style="text-align:center"><img src="${showCabImg(id)}" alt="" style="width:150px"><h3>${esc(C.n)}</h3><p class="lead">🪙${C.p}・4 層 × 5 格</p></div><div class="row2"><button id="shno">← 回去</button><button class="primary" id="shyes">買！（🪙${C.p}）</button></div>`);
    $('#shno').onclick=()=>showCabShop(p,tabs);
    $('#shyes').onclick=()=>{if((g.coins||0)<C.p)return toast('金幣不夠');g.coins-=C.p;save();updTix&&updTix();
      if(showDo(hid,{op:'buyCab',id,pos:p},()=>{g.coins+=C.p;save();updTix&&updTix()})){sfx('coin');toast(`買到了 ${C.n}！${$('#shv')?'':'回家到展示間就能看到'}`);closeModal()}else{g.coins+=C.p;save()}}})}
function showRoomShop(tabs){const hid=shHid(),h=house(hid),s=showNorm(h.show),g=DB.game;if(tabs&&typeof tabs!=='string')tabs='';
  openModal(`<h3>${tabs?'🛋️ 毛宅裝潢':'🎨 展示間裝潢'}</h3>${tabs||''}<p class="lead">你有 🪙${g.coins||0}・買過的裝潢可以隨時換</p>
    <div class="shgrid">${Object.entries(SHOW_ROOMS).filter(([id])=>!bgOff(id)||s.rooms.includes(id)).sort((a,b)=>(b[1].nw||0)-(a[1].nw||0)).concat(shCustom().filter(r=>!r.off||s.rooms.includes(r.id)).map(r=>[r.id,showRoomDef(r.id)])).map(([id,R])=>{const own=s.rooms.indexOf(id)>=0;return `<button class="si room${s.room===id?' on':''}" data-r="${id}"><img class="pv" src="${showRoomImg(id)}" alt=""><div class="sn">${esc(R.n)}</div><div class="sf">${s.room===id?'使用中':own?'換上':'🪙'+R.p}</div></button>`}).join('')}</div>
    <div class="row2"><button data-close>關閉</button></div>`);if(tabs)decoTabs();
  $('#sheet').querySelectorAll('[data-r]').forEach(b=>b.onclick=()=>{const id=b.dataset.r,R=showRoomDef(id),own=s.rooms.indexOf(id)>=0;if(s.room===id)return;
    if(own){if(showDo(hid,{op:'room',id})){sfx('tap');closeModal()}return}
    if((g.coins||0)<R.p)return toast(`金幣不夠，要 🪙${R.p}`);
    openModal(`<div style="text-align:center"><img src="${showRoomImg(id)}" alt="" style="width:150px;border-radius:12px"><h3>${esc(R.n)}</h3><p class="lead">🪙${R.p}</p></div><div class="row2"><button id="shno">← 回去</button><button class="primary" id="shyes">買！（🪙${R.p}）</button></div>`);
    $('#shno').onclick=()=>showRoomShop(tabs);
    $('#shyes').onclick=()=>{if((g.coins||0)<R.p)return toast('金幣不夠');g.coins-=R.p;save();updTix&&updTix();
      if(showDo(hid,{op:'buyRoom',id},()=>{g.coins+=R.p;save();updTix&&updTix()})){sfx('coin');toast(`換上 ${R.n} 了！`);closeModal()}else{g.coins+=R.p;save()}}})}
const BB_SERIES=[{"id":1,"n":"喵星派對","en":"","c":"#7f9671","f":["太空橘貓","青蛙外星貓","潮流耳機貓","星星魔法師","天使奶油貓","鯊魚橘貓","冰淇淋黑貓","恐龍貓","蛋殼小貓","UFO 貓"],"h":[9],"t":[0,1,2]},{"id":2,"n":"甜點喵咪烘焙所","en":"","c":"#d97a8a","f":["草莓蛋糕貓","奶油泡芙貓","草莓甜甜圈貓","蜂蜜鬆餅貓","可頌貓","藍莓塔貓","櫻桃卷貓","葡萄馬卡龍貓","吐司小貓","草莓烘焙師"],"h":[9],"t":[0,1,2]},{"id":3,"n":"夜行少年團","en":"NIGHT CREW","c":"#3e3a33","f":["ACE PILOT","SHADOW CAT","NIGHT RIDER","STREET DJ","MOON WIZARD","ANGEL ZERO","SLIME X","LITTLE DEMON","ROBOT KID","UNKNOWN"],"h":[6,9],"t":[0,1,2]},{"id":4,"n":"怪咖小鎮","en":"SNOWTOWN","c":"#2f3e64","f":["ZIPP","PUFF","BLAZE","PAWBOY","PINKY","SNOWBALL","MOOSE","GOTH","UFO KID","DINO BUD"],"h":[8,9],"t":[0,1,2]},{"id":5,"n":"潮熊俱樂部","en":"BEAR CLUB","c":"#38362f","f":["AVIATOR","BEAT BEAR","HOOD","LILAC","PANDA CLUB","UFO BEAR","PINK PUFF","SKATER","STAR KING","ANGEL JELLY"],"h":[5,9],"t":[0,1,2]},{"id":6,"n":"毛茸茸俱樂部","en":"MIMI MONSTERS","c":"#6b4a36","f":["Momo Pilot","Teddy Punk","Midnight","Witchy","Space Baby","Berry","Dino Boo","Moo Moo","Cookie Chef","Angel Puff"],"h":[7,9],"t":[0,1,2],"off":1},{"id":7,"n":"招財喵俱樂部","en":"LUCKY NEKO CLUB","c":"#b8453a","f":["招財喵","黑曜喵","櫻花喵","宇宙喵","舞獅喵","森林喵","電玩喵","鯛魚燒喵","福氣喵","財神喵"],"h":[8,9],"t":[0,2,3]},{"id":8,"n":"胖胖豬俱樂部","en":"PIGGY CLUB","c":"#d27f7a","f":["BUBBLE","KITTY","FROGGY","CHEF P","COSMO","STRAWBY","SHARKY","HIP-HOP","SWEETIE","MAGIC"],"h":[7,9],"t":[0,1,2]},{"id":9,"n":"陽光小鎮","en":"SUNNY TOWN","c":"#6b4f8f","f":["ZAP","BUBBLES","DINER DOT","DOC","CHILL","ARTSY","STARRY","SCOUT","NEKO GAMER","ROCKY"],"h":[6,9],"t":[0,1,2]},{"id":10,"n":"吉娃娃暴走團","en":"CHIHUAHUA CHAOS","c":"#2d2a26","f":["ALOHA","MONDAY","SPA DAY","QUACK","PUNK","CHOMP","HOWDY","CLOWNY","DINO PUP","SPACE PUP"],"h":[7,9],"t":[0,1,2]},{"id":11,"n":"厭世男孩","en":"SLEEPY BOYS","c":"#3d3129","f":["SKATE","BUBBLE","INK","MONSTER","NO.23","LEO","BONES","FLUFF","BEATS","JUICE"],"h":[7,9],"t":[0,1,2]},{"id":12,"n":"厭世女孩","en":"SLEEPY GIRLS","c":"#b77d7d","f":["SUNNY","NOISE","LOLLI","LEOPARD","KITTEN","POP","ANGEL","BOW","FLUFFY","CAMO"],"h":[6,9],"t":[0,1,3]},{"id":13,"n":"瑪爾濟斯散步團","en":"MALTESE WALK","c":"#5c6146","f":["領巾寶寶","飛行員","小青蛙","藝術家","耳機控","小精靈","萬聖小幽靈","小天使","太空人","小巫師"],"h":[7,9],"t":[0,2,3]},{"id":14,"n":"大眼女孩團","en":"BIG EYES GIRLS","c":"#9a6aa0","f":["泡泡妹","星星酷妹","草莓甜心","貓耳電音","飛行少女","天使藍藍","黑貓雙馬尾","黑兔帽T","信差貝蕾","小惡魔"],"h":[5,9],"t":[0,2,3]},{"id":15,"n":"魔法小屋","en":"MAGIC COTTAGE","c":"#8a6a9e","f":["莓果魔女","月光學霸","葉子魔女","兔兔魔女","精靈飛行員","瞌睡銀髮","蘋果魔女","星星糖","水晶法師","黑貓魔女"],"h":[8,9],"t":[0,1,3]},{"id":16,"n":"冒險森林","en":"FOREST QUEST","c":"#4d6b8a","f":["熊熊背包客","飛行員小粉","恐龍探險家","草帽嚮導","觸角電波妹","企鵝飛行員","電視機器人","捲角綿羊","蘑菇小子","小樹人"],"h":[6,9],"t":[0,2,3]},{"id":17,"n":"蘑菇村","en":"MUSHROOM VILLAGE","c":"#a0523d","f":["紅帽菇菇","花花菇妹","飛行菇菇","書蟲菇菇","背包菇菇","魔法師爺爺","樹墩爺爺","麵包師傅","雲朵菇菇","夜光菇"],"h":[5,9],"t":[0,1,2]},{"id":18,"n":"潮鞋實驗室","en":"SNEAKER LAB","c":"#3b342e","f":["紅星高筒","粉紅愛心","軍綠老爹鞋","紫色波浪","黑星魔鬼氈","火焰板鞋","骷髏黑鞋","天使翅膀","小花雛菊","貓耳肉球"],"h":[7,9],"t":[0,1,4]},{"id":19,"n":"豹紋辣妹","en":"LEOPARD GIRLS","c":"#c78a8f","f":["豹紋貓耳","護目鏡辣妹","豹紋漁夫帽","星星包包頭","泡泡糖耳機","紫髮遮陽帽","豹紋髮帶","白貓毛毛帽","粉紅墨鏡","星星棒球帽"],"h":[7,9],"t":[0,2,4]},{"id":20,"n":"小惡魔俱樂部","en":"LITTLE DEVILS","c":"#4a2c33","f":["白髮小惡魔","黑帽T惡魔","紫髮惡魔","尖刺頭帶","紅髮蝙蝠翼","耳機惡魔","金髮十字","毛毛帽惡魔","熊熊惡魔","天使惡魔"],"h":[7,9],"t":[0,1,4]},{"id":21,"n":"厭世橘貓","en":"LAZY TABBY","c":"#b8752e","f":["吐舌頭","金項鍊大哥","頭頂魚","紙箱貓","鯊魚裝","吐司貓","趴趴貓","耳機貓","抱魚驚嚇","獅子裝"],"h":[5,9],"t":[0,3,4]},{"id":22,"n":"馬戲團小丑","en":"CLOWN CIRCUS","c":"#5a3328","f":["小丑帽寶寶","高帽紳士","蝴蝶結妹妹","氣球狗小丑","紫髮厭世丑","皇冠小丑王","派對帽妹妹","兔耳小丑","撲克魔術師","星星眼鏡"],"h":[5,8],"t":[0,2,3]},{"id":23,"n":"像素小隊","en":"PIXEL PALS","c":"#3d3350","f":["貓耳耳機","愛心墨鏡","外星帽小子","護目鏡綠髮","星星小巫師","太空貓耳","骷髏帽T","狐狸裝","天使小白","像素惡魔"],"h":[7,9],"t":[0,1,2]},{"id":24,"n":"滑板俱樂部","en":"SKATE CLUB","c":"#2f2a3a","f":["棋盤笑臉","粉紅火焰","像素貓咪","雲朵星星","豹紋愛心","銀色閃光","塗鴉皇冠","鐳射幻彩","星球宇宙","像素蘑菇"],"h":[7,9],"t":[0,1,2]},{"id":25,"n":"像素貓咪","en":"PIXEL CATS","c":"#3a3028","f":["橘虎斑","灰白貓","三花貓","小黑","蝴蝶結白貓","暹羅貓","瞇眼虎斑","賓士貓","長毛三花","玳瑁貓"],"h":[7,9],"t":[0,2,4]},{"id":26,"n":"奶嘴寶寶","en":"PACIFIER BABIES","c":"#5a4a63","f":["兔兔寶寶","熊熊寶寶","綿羊寶寶","虎斑貓寶寶","草莓寶寶","恐龍寶寶","企鵝寶寶","耳機寶寶","星星寶寶","月亮寶寶"],"h":[7,9],"t":[0,1,4]},{"id":27,"n":"太空小隊","en":"SPACE CREW","c":"#3f3756","f":["天線隊長","貓耳隊員","星星隊員","護目鏡隊員","土星隊員","橘貓太空人","機器人","熊熊太空人","熊貓太空人","兔兔太空人"],"h":[7,9],"t":[0,1,2]},{"id":28,"n":"外星人派對","en":"ALIEN PARTY","c":"#3a2f52","f":["綠色小外星","粉紅章魚","三眼怪","翅膀外星人","飛碟寶寶","水母","雲朵怪","豆芽太空人","星空法師","獨眼惡魔"],"h":[7,9],"t":[0,1,4]},{"id":29,"n":"籃球喵","en":"BASKETBALL CATS","c":"#c97a2e","f":["23號球員","紫帽耳機","金鍊墨鏡","30號眨眼","白帽球迷","反戴帽喝飲料","黑帽抱球","11號吶喊","裁判貓","鯊魚球衣"],"h":[2,9],"t":[0,1,3]},{"id":30,"n":"棒球喵","en":"BASEBALL CATS","c":"#2f3e64","f":["打擊手","捕手","投手","耳機球員","吹泡泡","熱狗觀眾","抱球睡覺","玉米頭啦啦隊","加油手套","棒球帽T"],"h":[6,7],"t":[0,1,2]},{"id":31,"n":"雞仔日常","en":"CHICKEN DAILY","c":"#6b4a2a","f":["墨鏡雞","香蕉雞","吐司雞","青蛙雞","泡湯雞","紙箱雞","昏倒雞","鯛魚燒雞","爆炸頭歌手","噴火恐龍雞"],"h":[8,9],"t":[0,1,2]},{"id":32,"n":"厭世喵料理","en":"LAZY CAT SNACKS","c":"#6b4f8f","f":["鯊魚喵","香蕉喵","紙箱喵","鮭魚壽司喵","馬桶喵","拉麵喵","薯條喵","企鵝喵","荷包蛋喵","紅鶴泳圈喵"],"h":[3,9],"t":[0,1,2]},{"id":33,"n":"厭世怪喵","en":"GRUMPY CATS","c":"#5c6146","f":["吐舌橘貓","驚嚇賓士","OK繃黑貓","紙箱三花","鯊魚帽T","墨鏡三花","便便頭","青蛙裝","飯糰頭","小雞裝"],"h":[6,8],"t":[0,1,2]},{"id":34,"n":"厭世小怪獸","en":"SLEEPY MONSTERS","c":"#8a6a9e","f":["獨眼角角","紫毛毛","吐舌小幽靈","科學怪人","三眼怪","蛋殼怪","小惡魔","當機機器人","雪人怪","蘑菇怪"],"h":[7,9],"t":[0,1,2]},{"id":35,"n":"太空喵小隊","en":"SPACE KITTIES","c":"#3f3756","f":["橘貓太空人","灰貓太空人","三花太空人","黑貓太空人","白貓太空人","黑面罩","土星睡貓","護目鏡貓","泡泡頭盔","飛碟喵"],"h":[5,9],"t":[0,1,2]},{"id":36,"n":"動物帽T寶寶","en":"HOODIE BABIES","c":"#8a5a4e","f":["小熊","棕熊","草莓","兔兔","熊貓","柴犬","乳牛","青蛙","小蜜蜂","無尾熊"],"h":[4,9],"t":[0,1,2]},{"id":37,"n":"嘟嘟車","en":"TOOT TOOT CARS","c":"#b8453a","f":["小紅車","計程車","警車","冰淇淋車","吉普車","露營車","跑車","救護車","砂石車","賽車"],"h":[5,9],"t":[0,1,2]},{"id":38,"n":"怪獸派對","en":"MONSTER PARTY","c":"#4a3a6a","f":["獨眼綠怪","三眼吐舌","毛毛雪怪","蘑菇史萊姆","縫線娃娃","小死神","果凍怪","藍色小龍","機器人","黑煤球"],"h":[5,7],"t":[0,1,2]},{"id":39,"n":"公主物語","en":"PRINCESS TALES","c":"#6b4f8f","f":["灰姑娘","玫瑰公主","星空公主","冰雪公主","紅心女王","森林公主","暗黑公主","天使公主","美人魚","沙漠公主"],"h":[3,8],"t":[0,1,2]},{"id":40,"n":"鬥牛犬日常","en":"FRENCHIE DAYS","c":"#3b342e","f":["國王","鯊魚裝","夏威夷","香蕉裝","熱狗堡","兔兔裝","青蛙裝","大廚","健身","上班族"],"h":[0,9],"t":[1,2,3]},{"id":41,"n":"博美寶寶","en":"POMERANIAN PUFFS","c":"#c78a8f","f":["博美國王","蝴蝶結白博美","飛行員","青蛙裝","耳機黑博美","水手","小蜜蜂","愛心墨鏡","大廚","獨角獸"],"h":[0,9],"t":[1,2,3]},{"id":42,"n":"潮玩小物","en":"STREET GEAR","c":"#3d3350","f":["貓耳耳機","像素電視","帆布鞋","火焰滑板","黑膠唱盤","拍立得","貓咪背包","塗鴉噴漆","掌上遊戲機","扭蛋機"],"h":[4,9],"t":[0,1,2]},{"id":43,"n":"柯基屁屁","en":"CORGI BUTTS","c":"#6b4a36","f":["開心柯基","恐龍裝","柯基國王","墨鏡金鍊","荷包蛋睡覺","鯊魚裝","小蜜蜂","柯基屁屁","大廚","毛毛斗篷"],"h":[2,7],"t":[0,1,3]},{"id":44,"n":"柴犬遊俄羅斯","en":"SHIBA IN RUSSIA","c":"#8a3a2e","f":["雷鋒帽柴","頭巾柴","毛球帽柴","彈琴柴","皇冠頭飾","讀書柴","鬆餅柴","墨鏡皮草","紅帽柴","套娃柴"],"h":[4,9],"t":[0,1,2]},{"id":45,"n":"軟萌動物園","en":"SOFT ZOO","c":"#6a8bb5","f":["帽子小狗","三花貓","綿羊","兔兔","圍巾企鵝","刺蝟","飛行員小鴨","熊貓","小豬","青蛙"],"h":[4,6],"t":[0,1,2]},{"id":46,"n":"軟萌好朋友","en":"SOFT FRIENDS","c":"#b8903e","f":["條紋小男孩","飛行員小狗","蝴蝶結貓","吊帶兔兔","貝蕾帽綿羊","帽T浣熊","黃帽小鴨","恐龍裝","讀書熊","鈴鐺乳牛"],"h":[5,8],"t":[0,1,2]},{"id":47,"n":"粉粉兔日常","en":"PINKY BUNNY","c":"#a07aa8","f":["拜託兔","咖啡兔","歡呼兔","趴趴兔","耳機兔","抱星星兔","蓋被兔","讀書兔","毛帽小雞","漢堡兔"],"h":[5,8],"t":[0,1,2]},{"id":48,"n":"圓圓雞日常","en":"ROUND CHICK","c":"#7f9a5e","f":["毛帽小雞","珍奶小雞","鯊魚小雞","讀書小雞","青蛙小雞","蓋被小雞","墨鏡小雞","抱魚小雞","紙箱小雞","廚師小雞"],"h":[2,9],"t":[0,1,3]}];

