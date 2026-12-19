// 毛很多｜衣櫃配件打扮、排行榜、上線名單、推播通知
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= v1.43：衣櫃打扮・排行榜・上線名單・推播・轉移碼 =================
// ---------- 👗 配件 ----------
const ACC={
  cap:{n:'貓耳棒球帽',s:'head',p:180,oy:3,ow:1.1},crown:{n:'寶石皇冠',s:'head',p:300,oy:-2,ow:.85},wizard:{n:'星星巫師帽',s:'head',p:250,oy:-4,ow:1.1},bearpilot:{n:'小熊飛行帽',s:'head',p:220,oy:7,ow:1.15},
  bunny:{n:'兔耳蝴蝶結髮箍',s:'head',p:180,oy:-8},pirhat:{n:'海盜船長帽',s:'head',p:250,oy:0,ow:1.15},berry:{n:'草莓小花帽',s:'head',p:200,oy:3,ow:1.05},astro:{n:'太空貓頭盔',s:'head',p:350,oy:30,ow:1.45},
  devil:{n:'小惡魔髮箍',s:'head',p:180,oy:-3,ow:1.05},halo:{n:'天使翅膀髮箍',s:'head',p:280,oy:-6,ow:1.1},samurai:{n:'武士頭盔',s:'head',p:350,oy:2,ow:1.15},flower:{n:'紫色花圈',s:'head',p:200,oy:-1},
  minehat:{n:'礦工安全帽',s:'head',p:200,oy:3,ow:1.05},snorkel:{n:'貓耳潛水鏡',s:'head',p:220,oy:10,ow:1.05},unicorn:{n:'獨角獸髮箍',s:'head',p:300,oy:-4,ow:1.05},chef:{n:'廚師帽',s:'head',p:180,oy:-4,ow:1.05},
  grad:{n:'學士帽',s:'head',p:220,oy:0,ow:1.05},steam:{n:'蒸汽龐克禮帽',s:'head',p:280,oy:-3},beanie:{n:'貓耳毛線帽',s:'head',p:200,oy:3,ow:1},pilot:{n:'飛行員毛帽',s:'head',p:220,oy:14,ow:1.2},
  beret:{n:'紅色貝雷帽',s:'head',p:180,oy:0,ow:1},cowhat:{n:'乳牛漁夫帽',s:'head',p:200,oy:4,ow:1.15},shark:{n:'鯊魚帽',s:'head',p:250,oy:6,ow:1.15},dino:{n:'小恐龍帽',s:'head',p:250,oy:6,ow:1.15},
  kitsune:{n:'狐狸面具髮箍',s:'head',p:260,oy:-2,ow:1.05},reindeer:{n:'聖誕麋鹿髮箍',s:'head',p:220,oy:-4,ow:1.1},
  orange:{n:'橘子貝雷帽',s:'head',p:200,oy:0},catpilot:{n:'貓耳飛行帽',s:'head',p:220,oy:2},batband:{n:'蝙蝠骷髏髮箍',s:'head',p:220,oy:-4,ow:1.1},daisy:{n:'雛菊花環',s:'head',p:200,oy:-2,ow:1.05},
  shell:{n:'貝殼珊瑚髮箍',s:'head',p:260,oy:-4,ow:1.05},crowncat:{n:'皇冠貓耳髮箍',s:'head',p:280,oy:-4,ow:1.05},bun:{n:'包子髮箍',s:'head',p:200,oy:-2,ow:1.05},
  magichat:{n:'撲克魔術帽',s:'head',p:260,oy:-4,ow:1.1},explorer:{n:'探險家帽',s:'head',p:220,oy:0,ow:1.1},strawhat:{n:'小花草帽',s:'head',p:220,oy:0,ow:1.15},partyhat:{n:'派對尖帽',s:'head',p:180,oy:-6,ow:.8},
  stargl:{n:'星星眼鏡',s:'face',p:180},glasses:{n:'金框圓眼鏡',s:'face',p:150},sun:{n:'黑框墨鏡',s:'face',p:180},heartgl:{n:'蝴蝶結愛心眼鏡',s:'face',p:200},
  monocle:{n:'紳士鬍單片眼鏡',s:'face',p:250,oy:8,ow:.95},stache:{n:'翹鬍子',s:'face',p:150,oy:14,ow:.65},mask:{n:'貓掌口罩',s:'face',p:120,oy:14,ow:.8},pirate:{n:'海盜眼罩',s:'face',p:200,ox:12,ow:.42},
  goggle:{n:'潛水面鏡',s:'face',p:220,oy:4,ow:1.1},sprout:{n:'綠芽圓眼鏡',s:'face',p:180,oy:-2},pixel:{n:'像素墨鏡',s:'face',p:220},pilotgl:{n:'飛行護目鏡',s:'face',p:200,ow:1.05},
  bunnynose:{n:'兔子鼻',s:'face',p:150,oy:13,ow:.7},beard:{n:'聖誕老公公鬍子',s:'face',p:220,oy:20,ow:.9},clown:{n:'小丑鼻',s:'face',p:150,oy:13,ow:.6},catgl:{n:'貓眼墨鏡',s:'face',p:200},
  sleepmask:{n:'月亮眼罩',s:'face',p:160},masque:{n:'華麗面具',s:'face',p:300,ow:1.05},devilgl:{n:'小惡魔墨鏡',s:'face',p:200,oy:-2},shutter:{n:'百葉窗眼鏡',s:'face',p:160},
  aviator:{n:'飛行員墨鏡',s:'face',p:200},steamgl:{n:'蒸汽龐克護目鏡',s:'face',p:260,ow:1.05},galaxygl:{n:'星空眼鏡',s:'face',p:280},retrogl:{n:'復古吊墜墨鏡',s:'face',p:240,oy:3},
  sportgl:{n:'彩虹運動墨鏡',s:'face',p:240},cyber:{n:'科技護目鏡',s:'face',p:260,ow:1.05},
  tie:{n:'貓掌領帶',s:'neck',p:150,oy:6,ow:.5},lei:{n:'粉嫩花環',s:'neck',p:200},pearl:{n:'寶石珍珠項鍊',s:'neck',p:280,oy:4,ow:.85},sailor:{n:'船錨水手領',s:'neck',p:220,oy:3,ow:1},
  catchain:{n:'金鍊貓牌',s:'neck',p:300,oy:6,ow:.75},snowbow:{n:'雪花蝴蝶結',s:'neck',p:240,ow:.85},bowtie:{n:'紅色星星領結',s:'neck',p:180,ow:.7},scarf:{n:'星月圍巾',s:'neck',p:200,oy:8,ow:.85},
  spike:{n:'龐克項圈',s:'neck',p:220,oy:3},bandana:{n:'貓掌小領巾',s:'neck',p:160,oy:4,ow:.85},lacebow:{n:'蕾絲蝴蝶結領',s:'neck',p:240},tassel:{n:'紅繩中國結',s:'neck',p:200,oy:4,ow:.75},
  moonsailor:{n:'月亮水手領',s:'neck',p:220,oy:2,ow:1},batcollar:{n:'蝙蝠骷髏領',s:'neck',p:220,oy:0,ow:1.05},laurel:{n:'金葉寶石領',s:'neck',p:260,oy:2,ow:1},
  pinkbow:{n:'貓掌蝴蝶結',s:'neck',p:180,oy:2,ow:.75},starbow:{n:'星星蝴蝶結',s:'neck',p:200,oy:3,ow:.75},jabot:{n:'荷葉寶石領',s:'neck',p:260,oy:5,ow:.8},
  bellbow:{n:'鈴鐺蝴蝶結',s:'neck',p:200,oy:3,ow:.75},heartpearl:{n:'愛心珍珠項鍊',s:'neck',p:280,oy:3,ow:.85},
  h1_01:{n:'貓掌毛線帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h1_02:{n:'復古飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h1_03:{n:'格紋蝴蝶結報童帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_04:{n:'船長帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_05:{n:'紅色變形蟲頭巾',s:'head',p:180,oy:3,ow:1.1,nw:1},h1_06:{n:'破洞丹寧棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_07:{n:'皮革星星騎士帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_08:{n:'奶茶貝雷帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_09:{n:'皮帶報童帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_10:{n:'貓掌耳罩',s:'head',p:180,oy:-4,ow:1.05,nw:1},h1_11:{n:'星星藍毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h1_12:{n:'毛絨飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h1_13:{n:'豹紋貝雷帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_14:{n:'千鳥格報童帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_15:{n:'條紋星星帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_16:{n:'滑雪護目鏡',s:'face',p:240,ow:1.05,nw:1},h1_17:{n:'蝴蝶結毛毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h1_18:{n:'草莓毛線帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h1_19:{n:'貓掌麵包帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_20:{n:'乳牛小圓帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h1_21:{n:'水手蝴蝶結帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h2_01:{n:'奶油貓掌毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_02:{n:'粉紅貓耳毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_03:{n:'紫色星星毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_04:{n:'鈕扣熊耳毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_05:{n:'藍色星星毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_06:{n:'青蛙毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_07:{n:'雙蝴蝶結毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_08:{n:'小熊毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_09:{n:'別針愛心毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_10:{n:'垂耳兔毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_11:{n:'紫蝴蝶結毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_12:{n:'雲朵毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_13:{n:'飛行員毛線帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h2_14:{n:'小花嫩芽毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_15:{n:'綁帶熊耳毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_16:{n:'愛心環毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_17:{n:'黃色毛球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h2_18:{n:'紫貓耳別針帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h2_19:{n:'藍白毛球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h2_20:{n:'薄荷鐵環毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_21:{n:'草莓毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_22:{n:'天使翅膀毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_23:{n:'粉蝴蝶結麻花帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h2_24:{n:'垂耳狗狗毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h2_25:{n:'月亮星星毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h3_01:{n:'豹紋蝴蝶結貝雷帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_02:{n:'斑馬皮帶貝雷帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_03:{n:'乳牛愛心貝雷帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_04:{n:'豹紋貓耳帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_05:{n:'斑馬護目鏡帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h3_06:{n:'乳牛角帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_07:{n:'豹紋皇冠漁夫帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h3_08:{n:'斑馬鍊條漁夫帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_09:{n:'乳牛毛球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_10:{n:'豹紋鉚釘帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_11:{n:'斑馬貓耳帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_12:{n:'乳牛貓耳帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_13:{n:'豹紋蝴蝶結髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h3_14:{n:'斑馬蝴蝶結髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h3_15:{n:'乳牛蝴蝶結髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h3_16:{n:'豹紋耳機帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h3_17:{n:'斑馬閃電耳機帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h3_18:{n:'乳牛皇冠耳機帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h3_19:{n:'豹紋護目鏡帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h3_20:{n:'斑馬星星護目帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h3_21:{n:'乳牛滑雪帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h3_22:{n:'豹紋別針鍊帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_23:{n:'斑馬十字鍊帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_24:{n:'乳牛叉叉帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h3_25:{n:'豹紋皇冠',s:'head',p:280,oy:-4,ow:1.05,nw:1},h4_01:{n:'NY 星星棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_02:{n:'火焰護目鏡帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h4_03:{n:'黑色變形蟲頭巾',s:'head',p:180,oy:3,ow:1.1,nw:1},h4_04:{n:'十字架毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h4_05:{n:'紫色塗鴉棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_06:{n:'火焰墨鏡',s:'face',p:240,ow:1.05,nw:1},h4_07:{n:'破洞星星棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_08:{n:'豹紋小圓帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_09:{n:'鉚釘髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h4_10:{n:'黑貓耳毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h4_11:{n:'皇冠白毛帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h4_12:{n:'鉚釘星星毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h4_13:{n:'尖刺護目鏡',s:'face',p:240,ow:1.05,nw:1},h4_14:{n:'紅色變形蟲頭巾',s:'head',p:180,oy:3,ow:1.1,nw:1},h4_15:{n:'閃電鉚釘帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_16:{n:'紫色鍊條毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h4_17:{n:'紫迷彩漁夫帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_18:{n:'皇冠塗鴉棒球帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h4_19:{n:'彩虹面罩',s:'face',p:240,ow:1.05,nw:1},h4_20:{n:'紫鑽龐克皇冠',s:'head',p:280,oy:-4,ow:1.05,nw:1},h4_21:{n:'乳牛垂耳髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h4_22:{n:'紫星星棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h4_23:{n:'棋盤格毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h4_24:{n:'龐克兔耳髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h5_01:{n:'黑貓耳鐵環帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_02:{n:'尖刺飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h5_03:{n:'火焰毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h5_04:{n:'像素耳機帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h5_05:{n:'噴漆皇冠帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h5_06:{n:'黑色頭巾',s:'head',p:180,oy:3,ow:1.1,nw:1},h5_07:{n:'叉叉鍊條毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h5_08:{n:'貓耳護目鏡',s:'face',p:240,ow:1.05,nw:1},h5_09:{n:'NY 黑棒球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_10:{n:'迷彩毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h5_11:{n:'銀色龐克皇冠',s:'head',p:280,oy:-4,ow:1.05,nw:1},h5_12:{n:'彩虹滑雪鏡',s:'face',p:240,ow:1.05,nw:1},h5_13:{n:'星星吊鍊貓耳帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_14:{n:'白貓耳帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_15:{n:'紅色惡魔角帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_16:{n:'電子天線帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h5_17:{n:'粗鍊編織帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_18:{n:'十字吊鍊毛帽',s:'head',p:200,oy:3,ow:1.1,nw:1},h5_19:{n:'火焰飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h5_20:{n:'金鍊皇冠帽',s:'head',p:280,oy:3,ow:1.1,nw:1},h5_21:{n:'紫皮帶頭盔帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_22:{n:'毛絨護目鏡帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h5_23:{n:'閃電牛角帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_24:{n:'尖刺頭盔',s:'head',p:220,oy:3,ow:1.1,nw:1},h5_25:{n:'霓虹貓耳耳機',s:'head',p:280,oy:3,ow:1.1,nw:1},h6_01:{n:'皮革飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h6_02:{n:'水手帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_03:{n:'警長牛仔帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_04:{n:'骷髏海盜帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_05:{n:'月亮巫師帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_06:{n:'骷髏巫婆帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_07:{n:'護士帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_08:{n:'警察帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_09:{n:'國王皇冠',s:'head',p:280,oy:-4,ow:1.05,nw:1},h6_10:{n:'公主后冠',s:'head',p:280,oy:-4,ow:1.05,nw:1},h6_11:{n:'玫瑰花環',s:'head',p:220,oy:-4,ow:1.05,nw:1},h6_12:{n:'麋鹿鈴鐺髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h6_13:{n:'白兔耳髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h6_14:{n:'貓耳護目飛行帽',s:'head',p:240,oy:3,ow:1.1,nw:1},h6_15:{n:'青蛙王子帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_16:{n:'鯊魚頭套',s:'head',p:240,oy:3,ow:1.1,nw:1},h6_17:{n:'恐龍頭套',s:'head',p:240,oy:3,ow:1.1,nw:1},h6_18:{n:'小蜜蜂髮箍',s:'head',p:180,oy:-4,ow:1.05,nw:1},h6_19:{n:'小花草莓帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_20:{n:'南瓜帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_21:{n:'雪人帽',s:'head',p:220,oy:3,ow:1.1,nw:1},h6_22:{n:'雪花毛球帽',s:'head',p:220,oy:3,ow:1.1,nw:1},
  x1_01:{n:'聖誕老公公帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_02:{n:'麋鹿紅鼻帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_03:{n:'聖誕樹帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_05:{n:'禮物蝴蝶結帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_06:{n:'薑餅人帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_07:{n:'毛毛耳罩毛帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_08:{n:'雪花星星聖誕帽',s:'head',p:220,oy:3,ow:1.1,nw:1},x1_09:{n:'格紋熊耳毛帽',s:'head',p:220,oy:3,ow:1.1,nw:1},n2_01:{n:'格紋領帶小領子',s:'neck',p:180,oy:6,ow:0.5,nw:1},n2_04:{n:'毛球蝴蝶結圍脖',s:'neck',p:220,oy:3,ow:0.75,nw:1},n2_06:{n:'星芒雙鍊',s:'neck',p:240,oy:4,ow:0.8,nw:1},n2_08:{n:'骨頭皮項圈',s:'neck',p:240,oy:2,ow:1,nw:1},n2_09:{n:'愛心鎖頭鍊',s:'neck',p:240,oy:4,ow:0.8,nw:1},n2_10:{n:'星星珍珠鍊',s:'neck',p:280,oy:4,ow:0.8,nw:1},n2_11:{n:'貓掌毛線圍巾',s:'neck',p:220,oy:6,ow:1,nw:1},n2_12:{n:'紅格紋圍巾',s:'neck',p:220,oy:6,ow:1,nw:1},n2_13:{n:'紫色毛球圍巾',s:'neck',p:220,oy:6,ow:1,nw:1},n2_14:{n:'棋盤格圍巾',s:'neck',p:220,oy:6,ow:1,nw:1},n2_16:{n:'寶石蝴蝶結荷葉領',s:'neck',p:260,oy:3,ow:0.75,nw:1},n2_18:{n:'字母M學院領',s:'neck',p:240,oy:2,ow:1,nw:1},n2_20:{n:'玫瑰蕾絲領',s:'neck',p:280,oy:2,ow:1,nw:1},n2_21:{n:'咖啡變形蟲領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n2_22:{n:'乳牛骨頭領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n2_23:{n:'豹紋愛心領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n2_24:{n:'粉紅愛心領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n2_25:{n:'星球領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n4_03:{n:'愛心寶石蝴蝶結',s:'neck',p:260,oy:3,ow:0.75,nw:1},n4_04:{n:'蝴蝶珍珠荷葉領',s:'neck',p:280,oy:2,ow:1,nw:1},n4_06:{n:'天使翅膀星星',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_08:{n:'櫻桃蕾絲領',s:'neck',p:280,oy:2,ow:1,nw:1},n4_10:{n:'聖誕鈴鐺',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_12:{n:'皇冠蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_13:{n:'藍蕾絲珍珠領',s:'neck',p:280,oy:2,ow:1,nw:1},n4_14:{n:'愛心翅膀',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_15:{n:'小熊格紋蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_16:{n:'月亮紫荷葉領',s:'neck',p:240,oy:2,ow:1,nw:1},n4_17:{n:'紫寶石荷葉領',s:'neck',p:280,oy:2,ow:1,nw:1},n4_19:{n:'貓掌荷葉領',s:'neck',p:240,oy:2,ow:1,nw:1},n4_20:{n:'粉紅愛心荷葉領',s:'neck',p:240,oy:2,ow:1,nw:1},n4_21:{n:'護士小圍兜',s:'neck',p:240,oy:2,ow:1,nw:1},n4_22:{n:'貓掌翅膀蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n4_23:{n:'星月披肩領',s:'neck',p:240,oy:2,ow:1,nw:1},n4_25:{n:'紅格紋貓掌領',s:'neck',p:240,oy:2,ow:1,nw:1},n5_01:{n:'狗牌鍊',s:'neck',p:240,oy:4,ow:0.8,nw:1},n5_09:{n:'小相機',s:'neck',p:240,oy:4,ow:0.8,nw:1},n7_03:{n:'酒紅緞帶蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n7_06:{n:'雙層珍珠鍊',s:'neck',p:280,oy:4,ow:0.8,nw:1},n7_09:{n:'月亮星星金鍊',s:'neck',p:240,oy:4,ow:0.8,nw:1},n7_13:{n:'橄欖月亮領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n7_14:{n:'格紋領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n7_15:{n:'星芒奶油領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n7_19:{n:'黑白條紋圍巾',s:'neck',p:220,oy:6,ow:1,nw:1},n7_22:{n:'鉚釘皮領',s:'neck',p:240,oy:2,ow:1,nw:1},n7_23:{n:'星芒白領',s:'neck',p:240,oy:2,ow:1,nw:1},n7_24:{n:'黑蕾絲寶石項圈',s:'neck',p:280,oy:2,ow:1,nw:1},n8_01:{n:'黑色星芒領帶',s:'neck',p:180,oy:6,ow:0.5,nw:1},n8_02:{n:'奶油領帶',s:'neck',p:180,oy:6,ow:0.5,nw:1},n8_04:{n:'藍色月亮蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n8_06:{n:'黑色星芒蝴蝶結',s:'neck',p:220,oy:3,ow:0.75,nw:1},n8_12:{n:'貓咪浮雕珍珠鍊',s:'neck',p:280,oy:4,ow:0.8,nw:1},n8_18:{n:'浪花黑領巾',s:'neck',p:180,oy:3,ow:0.95,nw:1},n8_19:{n:'黑色貓掌圍巾',s:'neck',p:220,oy:6,ow:1,nw:1}};
const SLOT_N={head:'頭',face:'臉',neck:'脖子'},SLOTS3=['neck','face','head'];
const DEF_ADJ={貓:{head:{x:30,y:6,w:46},face:{x:30,y:31,w:40},neck:{x:31,y:61,w:40}},狗:{head:{x:47,y:4,w:48},face:{x:47,y:27,w:42},neck:{x:47,y:57,w:44}},
  兔:{head:{x:44,y:24,w:38},face:{x:44,y:43,w:32},neck:{x:45,y:65,w:34}},倉鼠:{head:{x:55,y:6,w:50},face:{x:57,y:32,w:42},neck:{x:55,y:57,w:42}},
  鳥:{head:{x:48,y:11,w:40},face:{x:48,y:36,w:38},neck:{x:47,y:60,w:38}},其他:{head:{x:50,y:12,w:46},face:{x:50,y:36,w:40},neck:{x:50,y:63,w:40}}};
function petAdj(p,s){const a=p.wadj&&p.wadj[s];if(a&&a.w)return a;const d=p.body?{head:{x:50,y:10,w:46},face:{x:50,y:32,w:40},neck:{x:50,y:60,w:40}}:(DEF_ADJ[p.species]||DEF_ADJ.其他);return d[s]}
function slotBox(p,s,id){const a=petAdj(p,s),it=ACC[id]||{},f=!!a.f;return {x:a.x+(f?-1:1)*(it.ox||0)*a.w/100,y:a.y+(it.oy||0)*a.w/100*.9,w:a.w*(it.ow||1),f,r:0,tx:0,ty:0,sy:it.sy||1}}
function accBox(p,s,id){const o=p.wadj&&p.wadj[id];return o&&o.w?Object.assign({f:false,r:0,tx:0,ty:0},o):slotBox(p,s,id)}
const accT=b=>`translate(-50%,-50%) perspective(260px) rotate(${b.r||0}deg) rotateY(${b.ty||0}deg) rotateX(${b.tx||0}deg) scale(${b.f?-1:1},${b.sy||1})`;
function wearHTML(p,only){const w=p.wear||{};let o='';SLOTS3.forEach(s=>{const id=w[s];if(!id||!ACC[id]||(only&&only!==s&&only!=='all'))return;const b=accBox(p,s,id);
  o+=`<img class="acc a-${s}" data-s="${s}" data-id="${id}" data-b='${JSON.stringify(b)}' src="${accImg(id)}" alt="" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;transform:${accT(b)}">`});return o?`<div class="wear">${o}</div>`:''}
const accOwn=hid=>new Set((house(hid)||{}).acc||[]);
const accLeft=hid=>Object.keys(ACC).filter(id=>!ACC[id].off&&!accOwn(hid).has(id));
const WPEND={},APEND={};let wq=Promise.resolve();
function keepWear(){if(CDRAFT)for(const id in CDRAFT.cur){const p=pet(id);if(p){p.wear=CDRAFT.cur[id].wear;p.wadj=CDRAFT.cur[id].wadj;putWa(p,CDRAFT.cur[id].wa)}}const now=Date.now();for(const id in WPEND){const w=WPEND[id],p=pet(id);if(now-w.t>120000){delete WPEND[id];continue}if(p){p.wear=w.wear;p.wadj=w.wadj;if(w.wa!==undefined)putWa(p,w.wa)}}
  for(const hid in APEND){const a=APEND[hid],h=house(hid);if(now-a.t>120000){delete APEND[hid];continue}if(h)h.acc=[...new Set([...(h.acc||[]),...a.ids])]}}
function addAccLocal(hid,ids){const h=house(hid);if(!h)return;h.acc=[...new Set([...(h.acc||[]),...ids])];const a=APEND[hid]||(APEND[hid]={ids:[],t:0});a.ids=[...new Set(a.ids.concat(ids))];a.t=Date.now();
  wq=wq.then(()=>call('addAcc',Object.assign(cred(),{acc:ids}),true)).catch(e=>toast('衣櫃沒存到：'+e.message))}
let wearT={};
function saveWearSoon(p){WPEND[p.id]={wear:Object.assign({},p.wear||{}),wadj:JSON.parse(JSON.stringify(p.wadj||{})),wa:p.pose&&p.pose.u?JSON.parse(JSON.stringify(p.pose.wa||null)):undefined,t:Date.now()};clearTimeout(wearT[p.id]);
  wearT[p.id]=setTimeout(()=>{wq=wq.then(()=>call('saveWear',Object.assign(cred(),{petId:p.id,wear:p.wear||{},wadj:p.wadj||{}}),true)).catch(e=>toast('打扮沒存到：'+e.message))},600)}
let closetTab='head',closetShop=false,closetSel=null,closetGrp=false,closetPose='stand',CDRAFT=null,closetOpening=false;
// 衣櫃草稿：按「完成」才存，取消就還原
const wclone=p=>({wear:JSON.parse(JSON.stringify(p.wear||{})),wadj:JSON.parse(JSON.stringify(p.wadj||{})),wa:p.pose&&p.pose.wa?JSON.parse(JSON.stringify(p.pose.wa)):null});
const putWa=(p,wa)=>{if(p.pose&&p.pose.u&&JSON.stringify(p.pose.wa||null)!==JSON.stringify(wa||null)){p.pose=Object.assign({},p.pose);if(wa)p.pose.wa=wa;else delete p.pose.wa}};
function savePoseWa(p){const id=p.id;wq=wq.then(()=>{const q=pet(id);if(!q||!q.pose)return;return call('savePet',Object.assign(cred(),{pet:{id,name:q.name,pose:JSON.stringify(q.pose)}}),true)}).catch(e=>toast('每個姿勢的服飾沒存到：'+e.message))}
function cdirty(p){if(!CDRAFT){saveWearSoon(p);rewearHome(p.id);return}CDRAFT.dirty.add(p.id);CDRAFT.cur[p.id]=wclone(p)}
function draftStart(hid){if(CDRAFT&&CDRAFT.hid===hid)return;CDRAFT={hid,orig:{},cur:{},dirty:new Set()};petsOf(hid).forEach(q=>CDRAFT.orig[q.id]=wclone(q))}
function draftDone(){if(!CDRAFT)return;const D=CDRAFT;CDRAFT=null;D.dirty.forEach(id=>{const q=pet(id);if(q){saveWearSoon(q);if(q.pose&&q.pose.u&&JSON.stringify(q.pose.wa||null)!==JSON.stringify(D.orig[id]&&D.orig[id].wa||null))savePoseWa(q);rewearHome(id)}});for(const k in TRY)delete TRY[k];for(const k in TRYADJ)delete TRYADJ[k];return D.dirty.size}
function draftCancel(){if(!CDRAFT)return;const D=CDRAFT;CDRAFT=null;for(const id in D.orig){const q=pet(id);if(q){q.wear=D.orig[id].wear;q.wadj=D.orig[id].wadj;putWa(q,D.orig[id].wa);rewearHome(id)}}for(const k in TRY)delete TRY[k];for(const k in TRYADJ)delete TRYADJ[k]}
const draftDirty=()=>!!(CDRAFT&&(CDRAFT.dirty.size||Object.keys(TRY).some(k=>Object.keys(TRY[k]).length)));
let CLPID=null;
// v3.40：關掉換裝時，如果有試穿中還沒買的，先問要不要買（防誤觸，不然角度要重調）
function draftAsk(then,fromOk){const S=$('#sheet');if(S.querySelector('.cfm'))return;const d=document.createElement('div');d.className='cfm';const go=()=>then?then():closeModal();
  const p=CLPID&&pet(CLPID),T=p?(TRY[p.id]||{}):{},ks=Object.keys(T).filter(s=>ACC[T[s]]),tot=ks.reduce((a,s)=>a+ACC[T[s]].p,0);
  if(ks.length){d.innerHTML=`<div class="cfmbox"><b>試穿中的還沒買喔</b><p>${ks.map(s=>esc(ACC[T[s]].n)).join('、')}<br>一共 🪙${tot}，要買下來嗎？</p><div class="row2 r3"><button id="cfk">再看看</button><button id="cfn">不買</button><button class="primary" id="cfb">買下來</button></div></div>`;S.appendChild(d);
    d.querySelector('#cfk').onclick=()=>d.remove();
    d.querySelector('#cfn').onclick=()=>{d.remove();for(const k in T)delete T[k];const n=draftDone();go();if(n)toast('換好了 ✨（試穿中的沒有買）')};
    d.querySelector('#cfb').onclick=()=>{const c=(DB.game.coins||0);if(c<tot)return toast(`金幣不夠，還差 ${tot-c} 🪙`);d.remove();let b,k=0;while((b=$('#sheet').querySelector('[data-buy]'))&&k++<20)b.click();draftDone();go();toast('買好了，也幫你穿上了 ✨')};return}
  d.innerHTML=`<div class="cfmbox"><b>還沒按「完成」</b><p>要放棄這次的換裝嗎？</p><div class="row2"><button id="cfx">放棄變更</button><button class="primary" id="cfk">繼續換裝</button></div></div>`;S.appendChild(d);
  d.querySelector('#cfk').onclick=()=>d.remove();d.querySelector('#cfx').onclick=()=>{d.remove();draftCancel();go()}}const TRY={},TRYADJ={};
function tryOf(pid){return TRY[pid]||(TRY[pid]={})}
function baseFrom(b,id){const it=ACC[id]||{},w=b.w/(it.ow||1);return {x:Math.round((b.x-(b.f?-1:1)*(it.ox||0)*w/100)*10)/10,y:Math.round((b.y-(it.oy||0)*w/100*.9)*10)/10,w:Math.round(w*10)/10,f:b.f?1:0}}
function viewPet(p){const T=tryOf(p.id);return Object.assign({},p,{wear:Object.assign({},p.wear||{},T),wadj:Object.assign({},p.wadj||{},TRYADJ[p.id]||{})})}
function commitAdj(p,s,id,b){const box={x:Math.round(b.x*10)/10,y:Math.round(b.y*10)/10,w:Math.round(b.w*10)/10};if(b.f)box.f=1;['r','tx','ty'].forEach(k=>{const v=Math.round(b[k]||0);if(v)box[k]=v});if(b.sy&&Math.abs(b.sy-1)>.01)box.sy=Math.round(b.sy*100)/100;
  if(tryOf(p.id)[s]===id){(TRYADJ[p.id]=TRYADJ[p.id]||{})[id]=box;return}
  p.wadj=Object.assign({},p.wadj||{},{[id]:box,[s]:baseFrom(box,id)});cdirty(p)}
// 動作圖還在載入：載好了再把左邊的姿勢小圖補上來
function closetWait(pid,n){setTimeout(()=>{if(CLPID!==pid||!$('#clb')||$('.clposes'))return;const q=pet(pid);if(q&&poseOf(q))closetSheet(pid,closetTab,{keep:1});else if(n>0)closetWait(pid,n-1)},500)}
function closetSheet(pid,tab,o){o=o||{};const p=pet(pid);if(!p)return;if(!isFamily(p.houseId))return toast(ONLINE&&DB.me&&DB.me.houseId===p.houseId?'正在跟小島同步，等一下再試':'只能幫自己家的毛孩換裝喔');
  if(tab)closetTab=tab;if(!o.keep){for(const k in TRY)delete TRY[k];for(const k in TRYADJ)delete TRYADJ[k];closetShop=!!o.shop;closetSel=null;closetPose='stand';CDRAFT=null}draftStart(p.houseId);CLPID=pid;
  const hid=p.houseId,own=accOwn(hid),g=DB.game,w=p.wear||{},T=tryOf(pid),VP=viewPet(p),view=VP.wear,sibs=petsOf(hid),PC=poseOf(p);if(PC&&!PC.u[closetPose])closetPose='stand';const K=PC?closetPose:'stand',live2=PC&&K!=='stand',PB=s=>live2?poseBox(PC,K,s,view[s],accBox(VP,s,view[s])):accBox(VP,s,view[s]);
  if(!PC&&p.pose&&+p.pose.on)closetWait(pid,20);
  if(o.sel!==undefined)closetSel=o.sel;if(closetSel&&!view[closetSel])closetSel=null;if(closetSel==null&&view[closetTab])closetSel=closetTab;
  const ids=Object.keys(ACC).filter(id=>ACC[id].s===closetTab&&(!ACC[id].off||own.has(id))).sort((a,b)=>closetShop?((ACC[b].nw?1:0)-(ACC[a].nw?1:0))||ACC[a].p-ACC[b].p:((own.has(b)-own.has(a))||ACC[a].p-ACC[b].p));
  const tried=SLOTS3.slice().reverse().filter(s=>T[s]),sid=closetSel&&view[closetSel],sb=sid?PB(closetSel):null,offs=live2?SLOTS3.slice().reverse().filter(s=>view[s]&&ACC[view[s]]&&!PB(s)):[],
    bodyCss=k=>{const r=PC.r[POSES.indexOf(k)],H=Math.min(innerHeight*.24,185),W=Math.min(innerWidth,480)-160;return `width:${Math.min(W,H*r[2]/r[3]).toFixed(0)}px;height:auto;min-height:0;max-height:none`},
    thHTML=()=>{const V=viewPet(p),c=poseOf(p)||PC;return POSES.filter(k=>c.u[k]).map(k=>{const r=c.r[POSES.indexOf(k)],z=Math.min(1,r[2]/r[3]),tw=z*(innerHeight<700?28:33);return `<button type="button" data-ps="${k}" class="${k===K?'on':''}${c.wa&&c.wa[k]?' md':''}" aria-label="${POSE_NM[POSES.indexOf(k)]}"><span style="width:${tw.toFixed(1)}px"><img src="${c.u[k]}" alt="" decoding="async">${poseWearHTML(c,V,k)}</span></button>`}).join('')};
  closetOpening=true;openModal(`<div class="clstick"><h3>${closetShop?'👗 毛毛服飾店':`👗 ${esc(p.name)} 的衣櫃`}<small class="coinv">🪙 ${g.coins||0}</small></h3>
    ${sibs.length>1?`<div class="sibs">${sibs.map(s=>`<button data-sib="${s.id}" class="${s.id===pid?'on':''}"><img src="${petHead(s)}" alt=""><span>${esc(s.name)}</span></button>`).join('')}</div>`:''}
    <div class="clprev${PC?' lv':''}">${PC?`<div class="clposes noic">${thHTML()}</div><div class="clpn">${POSE_NM[POSES.indexOf(K)]}</div>`:''}<div class="clbody" id="clb"><img src="${live2?PC.u[K]:petBody(p)}" alt="" ${PC?`style="${bodyCss(K)}" `:''}onerror="this.src='${defBody(p.species)}'">${live2?poseWearHTML(PC,VP,K):wearHTML(VP)}${sb?`<div class="edbox" id="edb"><i class="edh rt" data-h="rt"></i><i class="edh sz" data-h="sz"></i><i class="edh sd l" data-h="l"></i><i class="edh sd r" data-h="r"></i><i class="edh sd t" data-h="t"></i><i class="edh sd b" data-h="b"></i></div>`:''}</div></div>
    ${sb?`<div class="edbar"><div class="edrow"><b>${ACC[sid].n}</b><button id="edg" class="${closetGrp?'on':''}">🔗 全部一起</button><button id="edf">↔️ 翻轉</button><button id="edr">${live2?'自動':'↺ 還原'}</button>${live2?'<button id="edx">拿掉</button>':''}</div>
      <label class="edsl"><span>左右傾斜</span><input type="range" id="edty" min="-50" max="50" step="1" value="${sb.ty||0}"></label>
      <label class="edsl"><span>上下傾斜</span><input type="range" id="edtx" min="-50" max="50" step="1" value="${sb.tx||0}"></label></div>`:offs.length?'':`<div class="edhint">${PC?(Object.keys(view).length?'點左邊的小圖，可以一個一個姿勢調整服飾':'先點下面的配件戴上去，再點左邊的小圖調每個姿勢'):'點下面的配件戴上去，就能直接在毛孩身上拖曳、縮放、旋轉'}</div>`}${offs.map(s=>`<div class="edbar poff"><span>這個姿勢沒戴「${ACC[view[s]].n}」</span><button data-pon="${s}">戴上</button></div>`).join('')}
    ${tried.length?`<div class="trybar">${tried.map(s=>`<div class="tryrow"><span>試穿中：${ACC[T[s]].n}</span><button class="primary" data-buy="${s}">🪙 ${ACC[T[s]].p} 買下</button><button data-untry="${s}" aria-label="不要">✕</button></div>`).join('')}</div>`:''}
    <div class="tabs3">${['head','face','neck'].map(s=>`<button data-ct="${s}" class="${s===closetTab?'on':''}">${SLOT_N[s]}${view[s]?' ✓':''}</button>`).join('')}</div></div>
    <div class="accgrid">${ids.map(id=>{const on=w[closetTab]===id,tr=T[closetTab]===id,has=own.has(id);return `<button class="acci${on?' on':''}${tr?' try':''}${has?'':' buy'}" data-acc="${id}"><img src="${accImg(id)}" alt="" loading="lazy" decoding="async">${ACC[id].nw&&!has?'<i class="accnw">新</i>':''}<span>${ACC[id].n}</span><em>${on?'戴著':tr?'試穿中':has?'已擁有':'🪙 '+ACC[id].p}</em></button>`}).join('')}</div>
    <div class="hint">拖曳配件移動、拉右下角縮放、拉上方圓點旋轉，也可以用兩根手指同時縮放和旋轉。沒有的配件可以先試穿，喜歡再按「買下」</div>
    <div class="clfoot">${closetShop&&!CL_NB?'<div class="row2"><button id="clshop">← 回商店</button></div>':''}<div class="row2 r3"><button id="cloff">全部脫掉</button><button id="clcancel">取消</button><button class="primary" id="clok">✅ 完成</button></div></div>`);
  closetOpening=false;const S=$('#sheet'),again=(t,ex)=>{const st=S.scrollTop;CLMORPH=1;try{closetSheet(pid,t||closetTab,Object.assign({keep:1},ex||{}))}finally{CLMORPH=0}$('#sheet').scrollTop=st};
  S.querySelectorAll('[data-sib]').forEach(b=>b.onclick=()=>{for(const k in TRY)delete TRY[k];for(const k in TRYADJ)delete TRYADJ[k];closetSel=null;closetPose='stand';closetSheet(b.dataset.sib,closetTab,{keep:1})});
  S.querySelectorAll('[data-ct]').forEach(b=>b.onclick=()=>again(b.dataset.ct,{sel:view[b.dataset.ct]?b.dataset.ct:null}));
  S.querySelectorAll('[data-acc]').forEach(b=>b.onclick=()=>{const id=b.dataset.acc,it=ACC[id];sfx&&sfx('tap');
    if(!accOwn(hid).has(id)){if(T[it.s]===id){delete T[it.s];return again(null,{sel:null})}T[it.s]=id;return again(null,{sel:it.s})}
    delete T[it.s];p.wear=Object.assign({},p.wear||{});if(p.wear[it.s]===id){delete p.wear[it.s];cdirty(p);return again(null,{sel:null})}
    p.wear[it.s]=id;cdirty(p);again(null,{sel:it.s})});
  S.querySelectorAll('[data-untry]').forEach(b=>b.onclick=()=>{delete T[b.dataset.untry];again(null,{sel:null})});
  S.querySelectorAll('[data-buy]').forEach(b=>b.onclick=()=>{const s=b.dataset.buy,id=T[s],it=ACC[id];if(!it)return;
    if((g.coins||0)<it.p)return toast(`金幣不夠，還差 ${it.p-(g.coins||0)} 🪙`);
    g.coins-=it.p;sfx&&sfx('coin');save();updHud&&updHud();addAccLocal(hid,[id]);delete T[s];p.wear=Object.assign({},p.wear||{},{[s]:id});
    const ta=TRYADJ[pid]&&TRYADJ[pid][id];if(ta){delete TRYADJ[pid][id];commitAdj(p,s,id,ta)}cdirty(p);toast(`買了${it.n}，幫 ${p.name} 戴上了 👗`);again(s,{sel:s})});
  $('#cloff').onclick=()=>{if(!Object.keys(view).length)return toast(`${p.name} 身上沒有戴東西`);for(const k in T)delete T[k];p.wear={};cdirty(p);again(null,{sel:null});toast('都脫掉了')};
  if($('#clshop'))$('#clshop').onclick=()=>{const go=()=>shopSheet('treat');if(draftDirty())return draftAsk(go);draftCancel();go()};
  $('#clcancel').onclick=()=>{if(draftDirty())return draftAsk();draftCancel();closeModal()};
  $('#clok').onclick=()=>{if(Object.keys(TRY[pid]||{}).length)return draftAsk(null,1);const tr=Object.keys(TRY[pid]||{}).length;const n=draftDone();closeModal();toast(n?`換好了 ✨${tr?'（試穿中、還沒買的已經拿掉）':''}`:(tr?'試穿中的配件沒有買，已經拿掉了':'沒有變更'))};
  // ---- 直接在預覽上調整 ----
  const cb=$('#clb');
  const pv=S.querySelector('.clprev');
  let cur=sb?Object.assign({sy:1},sb):null,img=sid?cb.querySelector(`img.acc[data-s="${closetSel}"]`):null,box=$('#edb');
  const R=()=>cb.getBoundingClientRect(),SL=Object.keys(view).filter(s=>ACC[view[s]]&&PB(s));
  const imgOf=s=>cb.querySelector(`img.acc[data-s="${s}"]`);
  let G=null;// 全部一起動：每件的起始位置
  const paint=(im,b)=>{if(im)Object.assign(im.style,{left:b.x+'%',top:b.y+'%',width:b.w+'%',transform:accT(b)})};
  const live=()=>{if(!cur||!img)return;paint(img,cur);if(G)for(const s in G.cur)if(s!==closetSel)paint(imgOf(s),G.cur[s]);
    if(box){const r=R(),ar=img.naturalWidth?img.naturalHeight/img.naturalWidth:1,hp=cur.w*r.width/100*ar/r.height*100*(cur.sy||1);Object.assign(box.style,{left:cur.x+'%',top:cur.y+'%',width:cur.w+'%',height:hp+'%',transform:`translate(-50%,-50%) rotate(${cur.r||0}deg)`})}};
  if(img){if(img.complete)live();else img.onload=live}
  const cm1=(s,id,b)=>live2?setPoseWa(p,K,s,poseUnbox(PC,K,id,b)):commitAdj(p,s,id,b),thWire=()=>{const T2=S.querySelector('.clposes');if(!T2)return;T2.onpointerdown=e=>e.stopPropagation();T2.querySelectorAll('[data-ps]').forEach(b=>b.onclick=()=>{if(b.dataset.ps===K)return;closetPose=b.dataset.ps;sfx&&sfx('tap');again(null,{sel:closetSel||undefined})})},thDraw=()=>{const T2=S.querySelector('.clposes');if(T2){T2.innerHTML=thHTML();thWire()}};thWire();
  S.querySelectorAll('[data-pon]').forEach(b=>b.onclick=()=>{const s=b.dataset.pon,id=view[s],W=((p.pose.wa||{})[K]||{})[s],bx=accBox(VP,s,id),au=W===0?poseAuto(PC,K,s,bx):null;setPoseWa(p,K,s,au?undefined:poseUnbox(PC,K,id,poseAuto(PC,K,s,bx,1)));again(null,{sel:s})});
  if($('#edx'))$('#edx').onclick=()=>{setPoseWa(p,K,closetSel,0);again(null,{sel:closetSel})};
  const commit=()=>{if(!cur)return;cm1(closetSel,sid,cur);if(G)for(const s in G.cur)if(s!==closetSel)cm1(s,view[s],G.cur[s]);G=null;thDraw()};
  // 點一下（沒拖曳）：選手指下面那一件；點空白處：收起調整框
  const tapAt=(x,y)=>{const L=[...cb.querySelectorAll('img.acc')].reverse(),hit=L.find(im=>{const r=im.getBoundingClientRect();return x>=r.left-6&&x<=r.right+6&&y>=r.top-6&&y<=r.bottom+6});
    if(hit){const s2=hit.dataset.s;if(s2!==closetSel)again(s2,{sel:s2})}else if(closetSel)again(null,{sel:''})};
  const P=new Map();let mode=null,st=null,moved=false,t0=null;
  const ctr=()=>{const r=R();return {x:r.left+cur.x/100*r.width,y:r.top+cur.y/100*r.height}};
  const loc=(px,py)=>{const c=ctr(),a=(cur.r||0)*Math.PI/180,dx=px-c.x,dy=py-c.y;return {u:dx*Math.cos(a)+dy*Math.sin(a),v:-dx*Math.sin(a)+dy*Math.cos(a)}};
  const grpStart=()=>{G=null;if(!closetGrp||SL.length<2)return;G={c0:{},cur:{}};SL.forEach(s=>{const b=s===closetSel?Object.assign({},cur):Object.assign({sy:1},PB(s));G.c0[s]=Object.assign({},b);G.cur[s]=b})};
  const grpApply=(k,dxp,dyp)=>{if(!G)return;const o=G.c0[closetSel];for(const s in G.c0){if(s===closetSel)continue;const b0=G.c0[s],b=G.cur[s];b.w=clamp(b0.w*k,8,160);b.x=o.x+dxp+(b0.x-o.x)*k;b.y=o.y+dyp+(b0.y-o.y)*k}};
  pv.onpointerdown=e=>{const t=e.target;e.preventDefault();try{pv.setPointerCapture(e.pointerId)}catch(x){}P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(P.size===1){moved=false;t0={x:e.clientX,y:e.clientY}}
    if(!cur){mode='tap';return}
    if(P.size===2){const [a,b]=[...P.values()];mode='pinch';moved=true;st={c:Object.assign({},cur),d:Math.hypot(b.x-a.x,b.y-a.y)||1,an:Math.atan2(b.y-a.y,b.x-a.x),mx:(a.x+b.x)/2,my:(a.y+b.y)/2};grpStart();return}
    const h=t.dataset&&t.dataset.h,c=ctr(),L0=loc(e.clientX,e.clientY);st={c:Object.assign({},cur),x0:e.clientX,y0:e.clientY,d0:Math.hypot(e.clientX-c.x,e.clientY-c.y)||1,a0:Math.atan2(e.clientY-c.y,e.clientX-c.x),u0:Math.abs(L0.u)||1,v0:Math.abs(L0.v)||1};
    mode=h==='sz'?'size':h==='rt'?'rot':(h==='l'||h==='r')?'sw':(h==='t'||h==='b')?'sh':(box&&box.contains(t))?'move':'tap';
    if(mode==='move'||mode==='size')grpStart()};
  pv.onpointermove=e=>{if(!mode||!P.has(e.pointerId))return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(!moved){if(Math.hypot(e.clientX-t0.x,e.clientY-t0.y)<7)return;moved=true}
    if(mode==='tap'||!cur)return;const r=R(),c0=st.c;
    if(mode==='pinch'&&P.size>=2){const [a,b]=[...P.values()],d=Math.hypot(b.x-a.x,b.y-a.y),an=Math.atan2(b.y-a.y,b.x-a.x),k=d/st.d;
      cur.w=clamp(c0.w*k,8,160);if(!G)cur.r=Math.round(c0.r+(an-st.an)*180/Math.PI);cur.x=clamp(c0.x+((a.x+b.x)/2-st.mx)/r.width*100,-15,115);cur.y=clamp(c0.y+((a.y+b.y)/2-st.my)/r.height*100,-35,125);grpApply(cur.w/c0.w,cur.x-c0.x,cur.y-c0.y)}
    else if(mode==='move'){cur.x=clamp(c0.x+(e.clientX-st.x0)/r.width*100,-15,115);cur.y=clamp(c0.y+(e.clientY-st.y0)/r.height*100,-35,125);grpApply(1,cur.x-c0.x,cur.y-c0.y)}
    else if(mode==='size'){const c=ctr();cur.w=clamp(c0.w*Math.hypot(e.clientX-c.x,e.clientY-c.y)/st.d0,8,160);grpApply(cur.w/c0.w,0,0)}
    else if(mode==='sw'){const L=loc(e.clientX,e.clientY),w=clamp(c0.w*Math.abs(L.u)/st.u0,8,160);cur.w=w;cur.sy=clamp((c0.sy||1)*c0.w/w,.3,3)}
    else if(mode==='sh'){const L=loc(e.clientX,e.clientY);cur.sy=clamp((c0.sy||1)*Math.abs(L.v)/st.v0,.3,3)}
    else if(mode==='rot'){const c=ctr();let r2=c0.r+(Math.atan2(e.clientY-c.y,e.clientX-c.x)-st.a0)*180/Math.PI;r2=((r2+540)%360)-180;if(Math.abs(r2)<4)r2=0;cur.r=Math.round(r2)}
    live()};
  pv.onpointerup=pv.onpointercancel=e=>{const pt=P.get(e.pointerId);P.delete(e.pointerId);
    if(mode==='pinch'&&P.size===1){const [a]=[...P.values()];if(G){commit()}mode='move';st={c:Object.assign({},cur),x0:a.x,y0:a.y};grpStart();return}
    if(P.size||!mode)return;const m=mode;mode=null;
    if(!moved){G=null;if(e.type==='pointerup'&&pt&&(m==='tap'||m==='move'))tapAt(pt.x,pt.y);return}
    if(m!=='tap')commit()};
  if($('#edg'))$('#edg').onclick=()=>{closetGrp=!closetGrp;$('#edg').classList.toggle('on',closetGrp);toast(closetGrp?'🔗 拖曳、縮放會讓身上所有配件一起動':'只調整選中的這件')};
  if($('#edf'))$('#edf').onclick=()=>{cur.f=!cur.f;live();commit()};
  if($('#edr'))$('#edr').onclick=()=>{if(live2){setPoseWa(p,K,closetSel,undefined);toast('這個姿勢改回自動');return again(null,{sel:closetSel})}const d=Object.assign({sy:1},slotBox(Object.assign({},p,{wadj:{}}),closetSel,sid));cur=d;$('#edty').value=0;$('#edtx').value=0;live();
    if(T[closetSel]===sid){if(TRYADJ[pid])delete TRYADJ[pid][sid]}else{const wa=Object.assign({},p.wadj||{});delete wa[sid];delete wa[closetSel];p.wadj=wa;cdirty(p)}thDraw();toast('還原了')};
  ['edty','edtx'].forEach(k=>{const el=$('#'+k);if(!el)return;el.oninput=()=>{cur[k.slice(2)]=+el.value;live()};el.onchange=()=>commit()});
}
function rewearHome(pid){if(!home)return;const r=home.pets.find(x=>x.id===pid),p=pet(pid);if(!r||!r.el||!p)return;const bd=r.el.querySelector('.body');if(!bd)return;const old=bd.querySelector('.wear');if(old)old.remove();bd.insertAdjacentHTML('beforeend',wearHTML(p));r._pk2=null;if(r.tentEl)r.tentEl._wn=null}
let CL_NB=false;
function shopCloset(nb){CL_NB=!!nb;const h=myHouse(),ps=h?petsOf(h.id):[];if(!h)return toast('有家之後才能買衣服喔');if(!ps.length)return toast('家裡還沒有毛孩，先新增一隻吧');closetSheet(ps[0].id,'head',{shop:true})}
// ---------- 🏆 排行榜 ----------
const RB={coin:{t:'💰財神爺欽點',d:'這週撿最多錢的人',u:v=>'$'+v.toLocaleString()},poop:{t:'💩專業鏟屎官',d:'這週清最多便便的人',u:v=>v+' 坨'},
  visit:{t:'🚪社牛里長伯',d:'這週去最多家串門子的人（每天每家算 1 次）',u:v=>v+' 家次'},
  help:{t:'🙋熱心好厝邊',d:'幫旅客完成最多委託的人',u:v=>v+' 件'},pop:{t:'🐾本週人氣王',d:'這週最受朋友疼愛的毛孩（別家的朋友來摸、餵、請零食才算，自己家人摸不算；每位朋友每天對同一隻最多 5 分）',u:v=>v+' 分'},work:{t:'💼本週工作狂',d:'這週上班最多的毛孩（每班 4 小時，時數越多排越前）',u:v=>v+' 小時'}};let helpMode='all';
// v3.41：🏅 個人榮譽榜（後端 v81 honors：每週排行前三名的紀錄）
let HON=null;
function honorBook(pid){pid=pid||(DB.me&&DB.me.id);if(!pid)return;const p0=(DB.players||[]).find(x=>x.id===pid)||(DB.me&&DB.me.id===pid?DB.me:null),hid=p0&&p0.houseId,nick=nickOf(pid);
  const draw=()=>{const L=(HON||[]).filter(e=>e.id===pid||(e.b==='pop'&&hid&&e.hid===hid)).sort((a,b)=>a.wk<b.wk?1:a.wk>b.wk?-1:a.i-b.i),med=['🥇','🥈','🥉'];
    const md=wk=>{const d=new Date(wk+'T00:00:00Z');return `${d.getUTCMonth()+1}/${d.getUTCDate()}`};
    const sum=Object.keys(RB).map(b=>{const c=[0,1,2].map(i=>L.filter(e=>e.b===b&&e.i===i).length);return c.some(Boolean)?`<div class="frow"><span>${RB[b].t}</span><span class="hmed">${c.map((n,i)=>n?`${med[i]}×${n}`:'').filter(Boolean).join('　')}</span></div>`:''}).join('');
    openModal(`<h3>🏅 ${esc(nick)} 的榮譽榜</h3>${HON==null?'<div class="locked">讀取中…</div>':L.length?`<p class="lead" style="text-align:center">上榜 ${L.length} 次・冠軍 ${L.filter(e=>e.i===0).length} 次</p>
      <div class="sec rwd"><h4>👑 獎牌數</h4>${sum}</div>
      <div class="sec"><h4>📜 上榜紀錄</h4>${L.map(e=>`<div class="frow hrec"><span><small>${md(e.wk)} 那週</small>${RB[e.b]?RB[e.b].t:e.b}${e.b==='pop'&&e.n?`<small>${esc(e.n)}</small>`:''}</span><span>${med[e.i]||''} 第 ${e.i+1} 名</span></div>`).join('')}</div>`:'<div class="locked">還沒有上榜紀錄<br>每週一結算時進前三名就會記在這裡</div>'}
      <div class="row2"><button id="honbk">← 排行榜</button><button data-close>關閉</button></div>`);$('#honbk').onclick=()=>rankSheet()};
  draw();if(!ONLINE){HON=HON||[];return draw()}
  call('honors',{playerId:DB.me&&DB.me.id},true).then(r=>{HON=(r&&r.L)||[];if($('#honbk'))draw()}).catch(e=>{HON=HON||[];if($('#honbk'))draw();toast('榮譽榜讀不到，等一下再試：'+e.message)})}
function helpTop3(){const L=DB.rank&&DB.rank.help&&DB.rank.help.all;return Array.isArray(L)?L.slice(0,3).map(x=>x.id):[]}
let rankTab='coin';
function titlesOf(pid){const L=DB.rank&&DB.rank.last&&DB.rank.last.win;if(!L||!pid)return [];return ['coin','poop','visit'].filter(b=>L[b]&&L[b][0]&&L[b][0].id===pid).map(b=>RB[b].t)}
function popKing(petId){const L=DB.rank&&DB.rank.last&&DB.rank.last.win;return !!(L&&L.pop&&L.pop[0]&&L.pop[0].id===petId)}
function titleTag(pid){return titlesOf(pid).concat(pid&&helpTop3().includes(pid)?['🙋熱心島民']:[]).map(t=>`<b class="ttag">${t}</b>`).join('')}
const nickOf=id=>((DB.players||[]).find(p=>p.id===id)||{}).nick||(DB.me&&DB.me.id===id?DB.me.nick:'（已離開）');
function rankName(b,id){if(PETB(b)){const p=pet(id);return p?`${esc(p.name)}<small>${esc((house(p.houseId)||{}).name||'')}</small>`:'（已離開）'}return esc(nickOf(id))}
const PETB=b=>b==='pop'||b==='work';   // v6.57：人氣王、工作狂都是毛孩排行
const rkMe=(b,x)=>!!(DB.me&&(x.id===DB.me.id||(PETB(b)&&pet(x.id)&&isFamily(pet(x.id).houseId))));
function rankSheet(tab){if(tab)rankTab=tab;const R=DB.rank,b=rankTab,B=RB[b];
  if(!R){openModal(`<h3><img class="h3ic" src="assets/icon_rank.webp?v=622" alt="">排行榜</h3><div class="locked">${ONLINE?'排行榜同步中，等一下再看看':'試做版沒有排行榜，連上小島才會開始統計'}</div><div class="row2"><button data-close>關閉</button></div>`);return}
  const L=(b==='help'?(R.help&&R.help[helpMode]):(R.s&&R.s[b]))||[],left=Math.max(0,R.ends-Date.now()),dd=Math.floor(left/86400e3),hh=Math.floor(left%86400e3/HOUR);
  let mine='';if(DB.me){if(PETB(b)){const my=myHouse()?petsOf(myHouse().id).map(p=>p.id):[];const i=L.findIndex(x=>my.includes(x.id));mine=i>=0?`${esc(pet(L[i].id).name)}：第 ${i+1} 名`:(my.length?'你家毛孩還沒上榜，請朋友來摸摸':'')}
    else{const i=L.findIndex(x=>x.id===DB.me.id);mine=i>=0?(i<3?`你：第 ${i+1} 名 🎉`:`你：第 ${i+1} 名・差 ${B.u(L[2].v-L[i].v+1)} 進前三`):'你還沒上榜，加油！'}}
  const W=R.last&&R.last.win;
  openModal(`<h3><img class="h3ic" src="assets/icon_rank.webp?v=622" alt="">排行榜・本週</h3><p class="lead">結算倒數 ${dd} 天 ${hh} 小時（每週一 00:00 結算）</p>
    <div class="rtabs">${Object.keys(RB).map(k=>`<button data-rt="${k}" class="${k===b?'on':''}">${RB[k].t}</button>`).join('')}</div>
    <p class="rdesc">${B.d}</p>${b==='help'?`<div class="rtabs hm"><button data-hm="all" class="${helpMode==='all'?'on':''}">累積（不歸零）</button><button data-hm="wk" class="${helpMode==='wk'?'on':''}">本週</button></div>`:''}
    ${L.length?`<div class="rpod">${[1,0,2].filter(i=>L[i]).map(i=>{const x=L[i];return `<div ${!PETB(b)?`data-hb="${esc(x.id)}" `:''}class="rp p${i+1}${rkMe(b,x)?' me':''}"><img class="rpm" src="assets/icon_${['gold','silver','bronze'][i]}.webp?v=622" alt=""><div class="rpn">${rankName(b,x.id)}</div><div class="rpv">${B.u(x.v)}</div><div class="rpb">${i+1}</div></div>`}).join('')}</div>`:''}
    <div class="rlist">${L.length?L.slice(3,10).map((x,i)=>`<div ${!PETB(b)?`data-hb="${esc(x.id)}" `:''}class="rrow${rkMe(b,x)?' me':''}"><span class="rk">${i+4}</span><span class="rn">${rankName(b,x.id)}</span><span class="rv">${B.u(x.v)}</span></div>`).join(''):'<div class="locked">這週還沒有人上榜，搶第一！</div>'}</div>
    ${mine?`<div class="rmine">${mine}</div>`:''}
    ${b==='work'?`<div class="sec"><h4>🎁 獎勵</h4><div class="frow"><span>🥇 第 1 名</span><span>小魚乾 ×20</span></div><div class="frow"><span>🥈 第 2 名</span><span>小魚乾 ×10</span></div><div class="frow"><span>🥉 第 3 名</span><span>小魚乾 ×5</span></div><p class="lead" style="margin-top:6px">每週一結算，獎勵寄到毛孩的全家信箱 ✉️</p></div>`:b==='help'?`<div class="sec rwd"><h4>🎁 獎勵</h4><div class="frow"><span>累積前 3 名</span><span>名字旁掛「🙋熱心島民」</span></div><div class="frow"><span>本週前 3 名</span><span>🏆 金、銀、銅獎盃<small>每週造型都不一樣<br>可以擺在展示間</small></span></div><p class="rnote">每週一 00:00 結算本週<br>獎盃會寄到 ✉️ 信箱<br>累積的件數不會歸零</p></div>`:`<div class="sec"><h4>🎁 獎勵</h4><div class="frow"><span>🥇 第 1 名</span><span>稱號掛一週・🪙1000・🎟️1</span></div><div class="frow"><span>🥈 第 2 名</span><span>🪙750</span></div><div class="frow"><span>🥉 第 3 名</span><span>🪙500</span></div><p class="lead" style="margin-top:6px">獎勵會寄到 ✉️ 信箱；人氣王的獎勵寄給毛孩的全家，冠軍毛孩頭上會有 🏅</p></div>`}
    ${W&&Object.keys(RB).some(k=>W[k]&&W[k][0])?`<div class="sec"><h4>👑 上週冠軍</h4>${Object.keys(RB).filter(k=>W[k]&&W[k][0]).map(k=>`<div class="frow"><span>${RB[k].t}</span><span>${PETB(k)?esc(W[k][0].name||(pet(W[k][0].id)||{}).name||''):esc(nickOf(W[k][0].id))}</span></div>`).join('')}</div>`:''}
    <div class="row2"><button id="rhon">🏅 我的榮譽榜</button><button data-close>關閉</button></div>`);
  $('#rhon').onclick=()=>honorBook();$('#sheet').querySelectorAll('[data-hb]').forEach(x=>{x.style.cursor='pointer';x.onclick=()=>honorBook(x.dataset.hb)});
  $('#sheet').querySelectorAll('[data-rt]').forEach(x=>x.onclick=()=>{const st=$('#sheet').scrollTop;rankSheet(x.dataset.rt);$('#sheet').scrollTop=st});
  $('#sheet').querySelectorAll('[data-hm]').forEach(x=>x.onclick=()=>{helpMode=x.dataset.hm;rankSheet('help')});
}
// ---------- 🟢 上線名單 ----------
const ONSET=()=>new Set((DB.online||[]).map(o=>o.id).concat(DB.me&&myHouse()?[DB.me.id]:[]));
const isOn=id=>ONLINE&&ONSET().has(id);
const onDot=id=>ONLINE?(isOn(id)?'<i class="ondot on" aria-label="在線上"></i>':'<i class="ondot" aria-label="不在線上"></i>'):'';
function lastOn(id){const p=(DB.players||[]).find(x=>x.id===id);return p&&+p.on?ago(+p.on):''}
function curWhere(){if(home&&home.fac)return {shop:SHOP_ID,pshop:'pshop',deco:'deco',center:'center',arcade:'arcade'}[home.fac];return home&&!$('#home').classList.contains('hidden')?home.id:'island'}
let pingT;function pingWhere(){if(!ONLINE||!DB.me||!myHouse())return;clearTimeout(pingT);pingT=setTimeout(()=>api('ping',{playerId:DB.me.id,where:curWhere()}).catch(()=>{}),300)}
function whereText(o){const w=o.where;if(!w||w==='island')return '在島上逛逛';const h=house(w),p=(DB.players||[]).find(x=>x.id===o.id);if(!h)return '在島上逛逛';
  if(p&&p.houseId===w)return o.id===(DB.me&&DB.me.id)?'在自己家':'在自己家';if(DB.me&&DB.me.houseId===w)return '在你家 👀';return `在 ${h.name}`}
function onlineSheet(){const L=(DB.online||[]).slice();if(DB.me&&myHouse()&&!L.some(o=>o.id===DB.me.id))L.unshift({id:DB.me.id,where:curWhere()});
  L.sort((a,b)=>(b.id===(DB.me&&DB.me.id))-(a.id===(DB.me&&DB.me.id)));
  openModal(`<h3>🟢 ${L.length} 人在島上</h3><p class="lead">3 分鐘內有打開毛很多的人</p>
    ${L.map(o=>`<div class="frow"><span>${onDot(o.id)} ${esc(nickOf(o.id))}${o.id===(DB.me&&DB.me.id)?'（我）':''} ${lvTag(o.id)}</span><span class="ago">${esc(o.id===(DB.me&&DB.me.id)?(curWhere()==='island'?'在島上逛逛':whereText({id:o.id,where:curWhere()})):whereText(o))}</span></div>`).join('')}
    <div class="row2"><button data-close>關閉</button></div>`)}
function updOnline(){let r=$('#irow2');if(!r){r=document.createElement('div');r.id='irow2';r.className='irow2';r.innerHTML=`<button class="circle rankb noic" id="rankb" aria-label="排行榜"><img src="assets/icon_rank.webp?v=622" alt="" onerror="this.replaceWith('🏆')"></button><button class="circle rankb qquick noic" id="qbI" aria-label="委託板"><img src="assets/icon_tasks.webp?v=622" alt=""><span class="badge" id="qbIn"></span></button><button class="circle rankb noic plbtn" id="plI" aria-label="感情總表"><img src="assets/icon_heart.webp?v=622" alt=""></button><button class="onpill noic" id="onpill"></button>`;$('#icol').appendChild(r);
    $('#rankb').onclick=()=>{sfx&&sfx('tap');rankSheet()};$('#qbI').onclick=()=>questBoard();$('#plI').onclick=()=>{sfx&&sfx('tap');plBoard()};qQuick();$('#onpill').onclick=onlineSheet}
  const n=ONSET().size,pl=$('#onpill');pl.style.display=ONLINE&&n?'':'none';pl.innerHTML=`<i class="ondot on"></i>${n} 人在島上`;updStarBtn();updAdminBadge()}
// ---------- 🔑 改轉移碼 ----------
// ---------- 🔔 推播通知（OneSignal） ----------
const OS_APP='d95f593b-a072-4dd2-a00c-a057b8467137',OS_ON=ONLINE&&/github\.io$/.test(location.hostname);let osLogged='';
if(OS_ON){window.OneSignalDeferred=window.OneSignalDeferred||[];const sc=document.createElement('script');sc.src='https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.page.js';sc.defer=true;document.head.appendChild(sc);
  OneSignalDeferred.push(async OS=>{try{await OS.init({appId:OS_APP,notifyButton:{enable:false},autoResubscribe:true});osLogin()}catch(e){}})}
function pushOff(){try{return localStorage.getItem('mhd_pushoff')==='1'}catch(e){return false}}
function osLogin(){if(!OS_ON||!DB.me||osLogged===DB.me.id)return;osLogged=DB.me.id;const me=DB.me.id;OneSignalDeferred.push(async OS=>{try{
  if(OS.User.externalId!==me)await OS.login(me);pushCheckLater();
  if(Notification.permission==='granted'&&!pushOff()&&OS.User.PushSubscription.optedIn===false)await OS.User.PushSubscription.optIn()}catch(e){osLogged=''}})}
function osState(){return new Promise(ok=>{if(!OS_ON||!window.OneSignalDeferred)return ok(null);const t=setTimeout(()=>ok(null),4000);
  OneSignalDeferred.push(async OS=>{clearTimeout(t);try{const ps=OS.User.PushSubscription;ok({ext:OS.User.externalId||'',opted:ps.optedIn,sub:ps.id||''})}catch(e){ok(null)}})})}
const PUSH_KINDS=['🍚 毛孩肚子餓了','😈 毛孩變成餓魔','🎁 有人送你們家禮物','💩 家裡好臭該打掃了','💰 島上掉了好多錢','✨ 出現金色福袋','🏆 每週排行榜出爐','📢 島主公告'];
async function pushSheet(){const kinds=`<div class="sec"><h4>會通知你的事</h4>${PUSH_KINDS.map(k=>`<div class="frow"><span>${k}</span></div>`).join('')}<p class="lead" style="margin-top:6px">晚上 11 點到早上 8 點不吵你；正在玩的時候不推；每天最多 10 則</p></div>`;
  if(!ONLINE)return toast('試做版沒有推播');
  if(isIOS&&!isStandalone()){openModal(`<div style="text-align:center"><div class="giftopen">🔔</div><h3>iPhone 要先加到主畫面</h3><p class="lead">把毛很多加到主畫面，再從主畫面的圖示打開，才能開啟通知（需要 iOS 16.4 以上）</p></div>${kinds}<div class="row2"><button data-close>關閉</button><button class="primary" id="pgd">📲 教我加到主畫面</button></div>`);$('#pgd').onclick=()=>homeGuide(false);return}
  if(!('Notification' in window)||!OS_ON){openModal(`<h3>🔔 通知</h3><p class="lead">這個瀏覽器不支援通知，換成手機的 Safari（加到主畫面）或 Chrome 試試看</p><div class="row2"><button data-close>關閉</button></div>`);return}
  const st=await osState(),perm=Notification.permission,linked=!!(st&&st.ext===DB.me.id&&st.opted!==false&&st.sub),on=perm==='granted'&&linked;
  openModal(`<div style="text-align:center"><div class="giftopen">🔔</div><h3>${on?'通知已開啟 ✅':'開啟通知'}</h3><p class="lead">${on?'毛孩有事會第一時間告訴你':perm==='denied'?'通知被關掉了，要到手機的「設定 → 通知 → 毛很多」打開':perm==='granted'?'手機允許了，但還沒跟你的帳號連上，按「開啟通知」重新連結':'毛孩肚子餓、有人送禮的時候，會傳通知給你'}</p><p class="lead" style="font-size:11px;opacity:.7">${st?`連線狀態：${st.sub?'手機已登記':'手機未登記'}・${st.ext===DB.me.id?'帳號已綁定':'帳號未綁定'}${st.opted===false?'・已關閉':''}`:'連線狀態：讀不到'}</p></div>${kinds}
    <div class="row2"><button data-close>關閉</button>${on?'<button id="poff">關閉通知</button>':perm==='denied'?'':'<button class="primary" id="pon">開啟通知</button>'}</div>`);
  if($('#pon'))$('#pon').onclick=()=>{osLogged='';try{localStorage.removeItem('mhd_pushoff')}catch(e){}const b=$('#pon');b.disabled=true;b.textContent='連線中…';OneSignalDeferred.push(async OS=>{try{if(OS.User.externalId&&OS.User.externalId!==DB.me.id)await OS.logout();await OS.Notifications.requestPermission();await OS.login(DB.me.id);osLogged=DB.me.id;if(OS.User.PushSubscription.optedIn===false)await OS.User.PushSubscription.optIn()}catch(e){}
    setTimeout(async()=>{const s2=await osState();pushStatus().then(pushReport);toast(Notification.permission==='granted'&&s2&&s2.ext===DB.me.id&&s2.sub?'通知開好了 🔔':'還沒連上，再按一次試試');pushSheet()},1200)})};
  if($('#poff'))$('#poff').onclick=()=>OneSignalDeferred.push(async OS=>{try{localStorage.setItem('mhd_pushoff','1');await OS.User.PushSubscription.optOut()}catch(e){}toast('通知關掉了');pushStatus().then(pushReport);closeModal()});
}
// ---------- 👑 島主：玩家金幣、轉移碼 ----------
