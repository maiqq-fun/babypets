# 毛很多（babypets）— 給 Claude 的交接說明

島主（使用者）不寫程式、用繁體中文溝通。回覆用簡單的白話中文，少用術語；說明改了什麼、要不要更新後端、怎麼確認。

## 維護分支 v8.92
十五組原稿已分離，切圖前先讀 AGENTS.md。素材函式索引見該檔，原稿備份見 docs/MAINTENANCE_PHASE2.md，玩個毛、住宅與日常操作測試見 docs/MAINTENANCE_PHASE3.md。本批只送 PR，勿執行下方舊流程的合併或部署步驟。

## 架構
- **前端**：`index.html` 搭配 js/、mansion.js、isle5.js 與 dance/index.html，GitHub Pages 上線。圖片在 `assets/`。
- **後端**：`backend/backend.gs`（Google Apps Script）。**島主自己貼到 Apps Script 並部署**，Claude 不能直接部署。
- **資料**：Google 試算表（players、houses、pets、meta…），不在 GitHub。
- 版本號：前端 `const APP_VER='v2.xx'`（每次改前端都 +1）；後端檔案開頭註解 `整理版 vXX`（改後端就 +1，並寫一行變更說明）。

## 工作流程
1. 每次開工從最新的 main 開一個新分支（`claude/<主題>-<時間>`），改、commit、push。（舊的 `claude/pensive-cori-8irdtv` 已用過，不要再用）
2. **只改前端**：開 PR → 合併到 main → `git fetch origin main && git merge --ff-only origin/main && git push`。
   - PR：`gh api repos/maiqq-fun/babypets/pulls -f title=... -f head=<分支> -f base=main -F body=@檔案`
   - 合併：`gh api -X PUT repos/maiqq-fun/babypets/pulls/N/merge -f merge_method=merge`（遇到 405 等幾秒再試）
3. **有改後端**：前端先只 commit 到分支、不要合併；另存一份 `毛很多後端_vXX.txt` 傳給島主貼上部署。等島主說「後端好了」才合併前端。
   - ⚠️ 島主有兩個 Claude 帳號一起合作：後端一改好，**馬上**把新的 `backend/backend.gs` 單獨開 PR 合併到 main（不用等前端、不用等島主部署），另一個帳號才拿得到最新後端。PR／commit 寫清楚「後端 vXX（島主還沒部署）」。
   - 開工前先 `git fetch origin main` 看 `backend/backend.gs` 開頭的版本號，有可能另一個帳號剛改過；要在最新版上改，版本號接著 +1。
4. 島主偏好：一次想改的事先記著再一起改，減少更新後端的次數；畫面改動先給截圖確認。
5. 換帳號接手（島主有兩個 Claude 帳號輪流用，不會同時用）：開工先看下面「目前狀態」最上面有沒有「⏳ 等待中」的工作（例如前端在某個分支等後端部署），有就先接回來；做到一半要停時，先把進度推上 GitHub 並寫進「目前狀態」。
6. 測試環境（每次工作環境都是新的，暫存區的東西不會留下來）：Playwright＋`tools/mockback.js` 的寫法放在 `tools/mhtest/`（h.js 開一個有豪宅的家、iPhone 13 大小）。

## 檢查與測試
- 語法：把 `<script>` 抽出來 `node --check`：
  `sed -n '/<script>/,/<\/script>/p' index.html | sed '1d;$d' > /tmp/all.js && node --check /tmp/all.js`
- 後端語法：`node -e "new Function(require('fs').readFileSync('backend/backend.gs','utf8'))"`
- `tools/mockback.js`：在 Node 裡跑 backend.gs（記憶體假試算表，島主密碼是 `x`）；`tools/seed.js` 放測試資料。
  Playwright 測試時把 `script.google.com` 的請求導到 `B.__api(body)`。
- `tools/patch.py`：`patch(path, [(舊字串, 新字串), ...])`，每個舊字串必須剛好出現一次。
- 注意：單行 JS 裡不要插 `//` 註解（會吃掉後面的程式）。

## 慣例
- 遊戲裡不要出現 emoji：文字裡的 emoji 會被 `ICMAP`（index.html）自動換成 `assets/icon_*.webp` 自製圖示；新 emoji 要加進 ICMAP 或改用圖示。有 `noic` class 的元素不會被換。
- 綠幕素材：用色鍵去背（`g - max(r,b)`），照輪廓切，不要照格子切。
- commit 訊息結尾加 Co-Authored-By 與 Claude-Session 行；不要在 commit / PR 寫模型名稱。

## 工作方式（島主 12/15 定，每次都要照做）
- 島主記憶力不好、很依賴 Claude：交代的事不能漏。
- 島主每交代一件事，先加進下面「島主交代清單」（commit 到 main）；做完打勾、寫版本號。開工先看清單。
- 每次回覆最後一段固定列「還沒做的：」（沒有就寫「都做完了」）。
- 範圍不確定先問一句，不自己縮小或擴大範圍（例：「只改補過動作的，還是全部？」）。
- 驗收看島主要的效果（例：被子有沒有蓋好、臉有沒有露出來），不只看程式有沒有跑；有沒測到的要講。
- 島主給的圖是一張多隻時，直接幫他切好、加進遊戲，不要叫他自己上傳。
- 動作／行為改動先跟島主討論（說計畫、等 OK）；換素材、明確的 bug 可以直接改。
- 對話很長時（被壓縮過幾次）提醒島主開新對話；交接靠這個檔案。
- 測試不要跑太久；要等的話先跟島主說在做什麼。
- 省額度（12/18 島主）：這個檔案保持短（目前狀態只留最近約 10 條，舊的搬到 docs/歷史紀錄.md 最上面）；每條寫重點就好。小改動不截圖、不跑整套測試，只有畫面變動才截圖。

## 島主交代清單
- ⏸️ 暫緩（12/18 島主：明天再做）：
  - 遊戲很燙＋整理程式（12/17 島主：很多人反應很燙；前後端都整理，刪用不到的程式和素材、改了又改的舊東西，只留有用的，不能影響遊戲）：v8.49、v8.50 做了（島主：要治本），還可以做：公園島民走路（換圖）、沒用的素材
  - 繼續刪：舊小島的房子／設施圖（house*_*、shop_* 等）外島歡迎畫面和外島拍照還在用，換掉再刪
- [x]（v8.75）12/18 島主：①一直跳回舊小島 ②新小島最左邊三間綠色門牌的豪宅讓 NPC 入住、跟舊版一樣自動佈置（舊的直接搬）
- [x]（v8.76）12/18 島主：兩指縮放新小島就當掉／跳回舊小島；不要再顯示舊小島
- [x]（v8.77）12/18 島主：①點開第一秒還有舊島 ②晚上天空、海沒延伸 ③玩家看自己的家＝門牌 k_27（圓拱框那款）＋房子大 10%
- [x]（v8.78）12/18 島主：小島縮小左右滑會重整（島主猜是右滑回小島；查過不是，右滑功能沒拿掉）
- 12/18 島主定（不用再提）：委託謝禮不減半；公園維持現在這樣（不重畫、不換素材）；新小島不用新的裝飾
- 做完的、舊的清單都在 docs/歷史紀錄.md
- 📖 島主的空間叫法（12/16 定，以後照這樣叫）：**公共區域**＝島民中心、毛二街、毛毛商店、毛宅裝潢、毛毛公園；**店／店家／店面**＝前四個（不含公園）；**舊店裝（一般房子版）**＝島民中心、毛毛商店、毛宅裝潢；**新店裝（豪宅版）**＝毛二街；公園是另外的特殊場地。員工全部是 NPC（像菜叔）。公共區域都由島主一個人佈置。
- 🏗️ 新店裝的概念（12/16 島主定，其他店以後可能也改）：跟豪宅一樣橫式打通、左右滑；可以放豪宅專區的上牆、天花板家具；但**不分開設定天花板／牆壁／地板**，直接一張滿版場景圖（含天花板、牆、地板），視覺設計比較靈活。
- 🔕 島主 12/17：「毛宅裝潢瀏覽改版」「聖誕節／姿勢預設配件／動作機率」不用再列進「還沒做的」提醒（清單照留）

## 目前狀態（只留最近的；更舊的版本紀錄在 docs/歷史紀錄.md，要查用 grep）
- ✅ v8.78（12/18，不用改後端）縮小左右滑會重整＝推測 Safari 記憶體爆掉自動重載：縮小時整座島都在畫面裡，.i5fx 裡全島寬的動畫層（星星 .stl、波光 .spk、雲鳥魚）整層都要畫。改：Z<.97 V 加 .zout＝藏 .i5fx、房子上的 .fs／.kt2 不動（draw() 也保留）。右滑回小島（index.html 最後）在小島上不會觸發（測過），沒拿掉。
- ✅ v8.77（12/18，不用改後端）①renderIsland 一開頭 #island 加 .i5p（i5Want 時）＝藏 #izoom/#iback/#isea、底色用新小島天海色，新小島載好前不閃舊島。②縮小時延伸：i5ex 高度上限 1600→30000（實際畫的不超過螢幕）；多天空 .i5ex.up（sky_<A|B|C>_<時段>，tools/isle5/skystrip.py 取最上 180 列＋鏡射，對齊下面往上鋪）；晚上土地有 CSS brightness(1.3) saturate(1.05)，sky／sea 晚上版直接把濾鏡做進圖（seastrip.py 也改），?v=3。③自己的家（o.mine，h/m）寬 ×1.1、門牌固定 k_27（只有自己看到）。
- ✅ v8.76（12/18，不用改後端）縮放當掉：**主因**＝isle5.js 還在載入時 i5Open 被叫好幾次＝插好幾個 <script>，每個都是獨立的新小島，畫面上疊 3 份（記憶體 3 倍）。改：i5Ld 只載一次、open() 先清掉多的 #isle5v。兩指縮放時 V 加 .pz（藏 .i5fx 會動的東西）、setZ 用 requestAnimationFrame；放大（Z>1.05，.zin）星星、波光不閃（全島寬的動畫圖層）；draw() 保留 zin／pz class。不再顯示舊小島：i5Want 不看 mhd_i5off、拿掉當掉換回（mhd_i5ld、i5Boom）和「看舊小島」鈕，開遊戲清掉 mhd_i5off。測試 scratchpad pin.js／pin2.js（CDP 兩指＋LayerTree 看圖層）。
- ✅ v8.75（12/18，不用改後端）①一直跳回舊小島：v8.72 的「當掉保護」每次重畫小島都檢查 mhd_i5ld，新小島還在載入（開遊戲時快取、伺服器各畫一次）或 10 秒內進出家，就誤判當掉、設 mhd_i5off。改成開遊戲時讀一次（i5Boom），pagehide 清掉。②NPC 入住新小島：isle5.js `npcIn()`：綠色門牌（k_28）的空房子＝NPC 的家，SV[空房子].np＝NPC 編號（舊小島房子號 200～216，跟舊版 npcHouse(slot) 一樣，id npc<號>，自動佈置／島主自訂佈置照舊）；沒有 np 的照左到右，先給舊小島現在的 NPC（npcSlots），不夠找新的；島主手機記下來自動傳到小島。選它多「換一位 NPC」。複製空房子不帶 np。測試 scratchpad t.js／t3.js。
- ✅ v8.74（12/18 上線 PR #698，後端 v136 島主已部署）：①新小島給大家：isle5.js 佈置（SV）島主手機 localStorage mhd_i5 先記，按「擺好了」`upload()`→ adminCall('isle5Save',{v:SV})（後端 meta isle5）；getState 帶 isle5（帶 i5at＝手機上的版本，一樣只回 at）→ DB.isle5，快取 OKEY_c 也存。`load()`：島主手機比小島新（SV._at > DB.isle5.at）＝用手機的、開了 1.2 秒自動傳上去；其他人用小島的。`freeze()` 傳上去前把還沒拖過的房子位置也記下來（SV._fz）；之後新搬來／升級豪宅（圖跟種類不合）的房子 LATE：在自己那一區 SLOT 找空位（離房子、店 170 以上）。index.html `i5Can()`（島主或小島上有佈置）、`i5Want()`（沒有 mhd_i5off）、`i5Sync`：當掉自動換回舊小島＝設 mhd_i5off，舊小島「看新小島」鈕清掉。新小島開著時 ask3（選房子）不跳。「看舊小島」「佈置新小島」只有島主看得到。漂流瓶 B=[] 藏起來。②通膨改價：mansion.js 最後 `repriceAll()`（在 applyCats 之後跑）算 `NP`：寬 w（豪宅限定 D.SZ／sz×100；一般 D.SZ／sz×70，÷100）→ 700×w²×分類係數（大家具 1、地毯 .35、窗 .3、門 .35、佈告欄 .3、掛畫相框 .5、層板 wsh_ .2、其他 .6），小 100～800／中 150～4000／大 600～15000，鋼琴冰箱等 ≥2500、貓跳台 3000、三角鋼琴 8000、遙控器梳子蠟燭馬克杯 ≤150，豪宅限定 ×1.3，不會比原本便宜。`price(k)`＝NP[k]||price0(k)；ITEMS.price、CAT0.p（applyCats 每次會還原成它）、SHOW_CABS／WSH／WFR／WCB 的 p 一起改。全部 2105 件 61 萬→248 萬（約 4 倍）。賣給店家 `sellP`＝一成（SELL_RATE，限定照舊半價、配件照舊半價），二手價照舊半價。qBuyable('toy',max) 的 max ×4。③擴建、都更不用等級（EXP_LV 0，後端 EXP_LV_／RENEW_LV_ 0）。測試 scratchpad i5t.js、i5t2.js、pr.js、pr3.js（照 tools/mhtest/h.js）。
- ✅ v8.73（12/18，不用改後端）舊小島晚上太螢光：renderIsland 給 #island 加 .pn（晚上），CSS `#island.pn :is(.imap .bg,#isea,#iback,.h3>img)`＋.izoom::after 加 filter saturate(.68) brightness(.86) contrast(.94)（門牌、按鈕不變）。白天、清晨、日落沒動。測試 scratchpad old.js。
- ✅ v8.72（12/18，不用改後端）島主 iPhone Safari 一直當掉（v8.71 之後）：推測記憶體爆掉＝延伸海上 .i5sp 三層一閃一閃的大圖層（整座島寬×幾千高）＋晚上 .i5ex 加 filter。改：.i5sp 刪掉、fx 的波光 SPK 3→2 層、.i5ex 高度最多 1600（下面是 .i5w 的海色）、拿掉 .p-night .i5ex filter。index.html 保護：i5Open 存 localStorage mhd_i5ld（10 秒後清掉），i5Sync 發現還在（上次開新小島就當掉）＝清掉 mhd_i5on、顯示舊小島＋toast。⚠️ 新小島不要再加「很大又一直動」的圖層（會變成整塊 GPU 圖層）。
- ✅ v8.71（12/18，不用改後端）新小島：①門牌跟房子鎖在一起：每間房子（有人住＋空房子 kind 'e'）一個虛擬門牌 item kind 'sn'（id sg_<房子>），位置＝房子＋SV._sg（rx 房子寬幾倍、dy、w、k 預設款式）；每間 SV[房子].sk 款式（''＝不要）、sd 左右、sf 翻面、st 空房子的字。第一次開（mig）把島主原本有門牌的立牌換成鎖住的、取平均距離大小，原本的立牌收起來（改之前存 mhd_i5bak2）。拖門牌＝房子一起動；門牌選單：換款式、換邊、翻面、寫字（空房子）、全部大一點／小一點、全部遠一點／近一點、拿掉。②「＋加東西」多「土地・空房子」分頁：左邊加空地（x1、x2…在 x0 後面）、右邊加空地（y0…在 C 前面），SV._x={l,r}；空地上有東西不能拿掉；空房子 SV id e…＝{add,eh,img}，點了只說空房子。③風箏變成可以拖的 item（id kite，kind kt，晚上不出現）。④選取浮框移到最下面。⑤tools/isle5/seamfix.py 把 A 右邊、C 左邊調成跟 B 接得起來（A/C 圖 ?v=2）；tools/isle5/seastrip.py 做 sea_<A|B|C>_<時段>（每張土地最下面 180 列上下鏡射），縮小時下面延伸的海用它一直往下鋪（不再淡成一片色）；海上波光 SPK()（三層小白線一閃一閃，海上＋延伸的海 .i5sp）。⑥魚 55～80、大魚 45、魟魚 28、海龜 15。星星、波光的亂數原本 >> 會變負數（有的畫到外面），改 >>>。一鍵整理 tidy() 刪掉。測試 scratchpad i13.js。
- ✅ v8.70（12/18，不用改後端）新小島：自動整理（mhd_i5td2）和「一鍵整理」鈕拿掉（tidy() 程式留著沒用；「復原整理前」有 mhd_i5bak 才出現）。⚠️ 島主：不要動她排好的位置。立牌自動配名字照舊（不動位置）。星星改兩層、每層 3 顆、1～1.7px 小點、奶油色 rgba(255,243,212)、閃 .45～.95。
- ✅ v8.69（12/18，不用改後端）新小島：土地 T＝A｜x0（空的 B，島主要放預備的房子，裝飾用 DB_ 預設）｜m…｜s｜n…｜o…｜C；位置照土地代號存，所以多一張不影響原本排的。雲 y 110～370、透明度輪流 .93／.6／.8／.5／.72。
- ✅ v8.59（12/18）新小島改放進真正的小島畫面（#island 裡，logo、上排按鈕、跑馬燈、時段列照舊蓋在上面：#island:has(#isle5v) #imap 拉到上面、#izoom 藏起來）；開著就一直開著（localStorage mhd_i5on，renderIsland 最後 i5Sync），按「看舊小島」關掉。右邊島尾 C 的原圖右邊沒收尾 → 改用 A 左右翻過來（C 圖沒用，日落太陽／晚上月亮沒了）；拖的範圍放寬（整座島左右、裝飾上下 560～1600、房子 700～1420）。
- ✅ v8.58（12/18，不用改後端）隱藏版新小島：isle5.js（I5.open／close），小島上「新小島（島主）」鈕只有 localStorage mhd_admin 才有（renderMain3，i5Open 第一次才載 isle5.js）。土地 A｜豪宅 B×n｜商店 B｜一般 B×n｜C（每張 B 放 8 間 SLOT，豪宅 250、一般 200、店 250、公園入口 360，土地座標 887×1774，房子底 y 760～1310）。房子圖照 id hash 從 ha/hb（一般）、ma～me（豪宅）挑不重複；日落、晚上用 _l 亮燈版。裝飾預設 DB_（一般 B，單數張左右鏡射）／DS（商店）／DA／DC，平的（路、水池）畫最下面。位置存 localStorage mhd_i5＝{id:{t 哪張土地,x,y,img}}（id：家 id、f_sh00 店、d_<土地>_<第幾個> 裝飾），「全部恢復」清掉。點房子＝openHome、點店＝開那個店（會關掉新小島）。素材 assets/isle5/（從 test/isle5/a 複製）。測試 scratchpad i5.js／drag.js（照 tools/mhtest/h.js）。
- ⏳ 12/17 島主：很多玩家說遊戲很燙 → 整理前後端：刪用不到的程式、素材、改了又改留下的舊東西，讓程式短一點、乾淨，但不能影響遊戲。分支 claude/cleanup-*。
- ✅ v8.51（12/17）＋後端 v134（12/17 島主已部署）：刪餓魔整套（demonOf／demonHelp／feedDemon／r.demon…、5 張圖）、NPC 豪宅屋主的預設圖不再指向小栗（NPC_A 預設 r01_，小栗 npc/cafe_* 20 張刪）、舊小島背景 island_* 4 張、test/dance（舊練舞室試玩，正式版在 dance/）。後端 v134：ACTIONS 拿掉 setCode／demonHelp／demonEnd／kujiDraw／kujiGiftRoom／adminDouble／adminStar／adminApplyDecide、demonCheck_ 和沒人用的常數。檢查工具（scratchpad 版，要用重寫）：acorn 找沒人用的頂層函式、eslint no-undef 確認刪完沒有找不到的名字。商店新圖 tools/isle5/src/shops_lit.png（5 棟，島主 12/17：商店恆亮，不用白天版）。
- ✅ v8.50（12/17，不用改後端）手機燙治本：**原因**＝畫面上只要有東西一直在動（呼吸、Zz、雪、燈串、走路），手機就每秒重畫整個畫面 60 次；全部停住時一般家每秒只要約 9 次、小島 0 次。改法：①省電節拍（index.html <script> 最前面 `FG`=50ms、`fgDue`、`fgSnap`）：一直重複的 CSS 動畫（≥200ms）和長的走路 transition（≥700ms）自動改成 steps、開始時間對齊 50ms，家裡 tick、豪宅 loop 也只在節拍上跑（fgDue(now,'h'/'m')），resWalkTick 在家裡／公園由 tick 每 3 拍換一次＝同一格一起變，每秒最多約 20 次。⚠️ 新的一直重複動畫照樣寫 CSS 就好，會自動套；不要用 JS setInterval 改畫面當動畫。②從豪宅去公園／公共區域時 MH.close()（原本豪宅程式在背景一直跑）。③夜晚暖黃濾鏡 #nightdim 拿掉 mix-blend multiply（改一般半透明，全螢幕混色每格都要重算）。④小島招牌 .sign 的影子改到裡面的圖上（外層 filter＋裡面會閃的燈串＝每格多畫 8 層）。⑤感謝狀 qcert_ 原本開遊戲就幫 134 位全部畫（手機卡 1 秒多），改成 ITEMS.img 第一次被讀才畫。⑥刪沒人用的程式 51 個（一番賞、娃娃機、珠珠台、星寶活動、擴建審核、舊都更、房子款式編輯…）＋沒人用的 CSS 138 條。量測（電腦模擬，數字＝每秒合成畫面毫秒）：小島 228→約 110、公園 481→約 230、一般家 73→35、豪宅 89→57；開遊戲前 8 秒卡頓（手機慢 4 倍）72 次 4.8 秒→4 次 0.6 秒。量測工具 tools/mhtest/perf/：m.js <h1|h2|park|isle> [css]（一個數字看全部）、top.js、fx.js（哪些全螢幕特效）、anims.js、prof.js（哪個函式花時間）、load.js（開遊戲）。還可以再省：公園島民走路（left/top 移動＋換 4 張走路圖，關掉走路公園 230→89）；餓魔系統（v6.01 關掉）程式還在沒刪。
