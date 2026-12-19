# 毛很多（babypets）— 給 Claude 的交接說明

島主（使用者）不寫程式、用繁體中文溝通。回覆用簡單的白話中文，少用術語；說明改了什麼、要不要更新後端、怎麼確認。

## 目前狀態
以 main 的 APP_VER 為準。先讀 AGENTS.md 索引及 docs/MAINTENANCE_PHASE5.md 與 MAINTENANCE_PHASE4.md 的待辦，依需要再查歷史紀錄。

## 架構
- **前端**：`index.html`（只剩畫面骨架和版本號）＋`style.css`（樣式）＋`js/`（主程式依功能拆成小檔，哪個功能在哪個檔看 AGENTS.md）、mansion.js、isle5.js 與 dance/index.html，GitHub Pages 上線。圖片在 `assets/`。
- **後端**：`backend/backend.gs`（Google Apps Script）。**島主自己貼到 Apps Script 並部署**，Claude 不能直接部署。
- **資料**：Google 試算表（players、houses、pets、meta…），不在 GitHub。
- 版本號：前端 `const APP_VER='v2.xx'`（在 index.html 裡，每次改前端都 +1；自動更新靠它）；改到的 js/、style.css 在 index.html 的 `?v=` 也要改成新版號；後端檔案開頭註解 `整理版 vXX`（改後端就 +1，並寫一行變更說明）。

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
- 語法：`for f in js/*.js mansion.js isle5.js; do node --check $f || echo 壞了 $f; done`
- js/ 的檔照 index.html 的順序一個一個載入、共用全域變數：載入當下就會跑的程式（不是包在函式裡的）只能用到前面檔案或同一個檔已經定義的東西。新增檔案要加進 index.html 和 AGENTS.md 目錄
- 後端語法：`node -e "new Function(require('fs').readFileSync('backend/backend.gs','utf8'))"`
- `tools/mockback.js`：在 Node 裡跑 backend.gs（記憶體假試算表，島主密碼是 `x`）；`tools/seed.js` 放測試資料。
  Playwright 測試時把 `script.google.com` 的請求導到 `B.__api(body)`。
- `tools/patch.py`：`patch(path, [(舊字串, 新字串), ...])`，每個舊字串必須剛好出現一次。
- 注意：單行 JS 裡不要插 `//` 註解（會吃掉後面的程式）。

## 慣例
- 遊戲裡不要出現 emoji：文字裡的 emoji 會被 `ICMAP`（index.html）自動換成 `assets/icon/*.webp` 自製圖示；新 emoji 要加進 ICMAP 或改用圖示。有 `noic` class 的元素不會被換。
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

## 大掃除規範（12/19 島主定，所有 AI 都照做）
島主只看得到畫面，要遊戲乾淨、背後不留打結的舊東西；也要省 AI 額度。
1. **換新＝拔舊**：新版本取代舊的，同一次工作就把舊程式、素材、音效、樣式、測試工具整根拔掉，不准只藏起來（hidden、display:none、if 關掉）。做不完的寫進交代清單。
2. **回報寫「拿掉了什麼」**：跟「改了什麼」一起列給島主。
3. **封存在倉庫，不放遊戲裡**：刪掉的靠 git 歷史保留；整批拔掉時另開 `archive/<主題>-<日期>` 分支，main 不留封存資料夾。島主不會改回舊版，刪了沒關係。
4. **玩家擁有的東西例外**：下架商品若還有玩家擁有（背包、家裡、展示櫃），圖片和存檔 ID 要留，只從商店拿掉；確定沒人擁有才整根拔。不確定就問島主或查試算表。
5. **刪之前查乾淨、刪的時候刪準**：全倉搜尋固定字串和動態組字（`'xx_'+id`、`` `xx_${}` ``）。CSS 要一條規則一條規則刪，不能整行刪（v9.12 整行刪掉舊招牌，連公園雪花的 pointer-events:none 一起刪，公園不能點）。刪完用 mock 走過受影響的畫面、查有沒有缺圖。
6. **讓 AI 少讀**：一個功能一個檔案（慢慢從 index.html 拆出去），AGENTS.md 留「哪個功能在哪個檔」目錄；CLAUDE.md 只放規則和最近的事，歷史放 docs/歷史紀錄.md，不用整份讀。

## 島主交代清單
- ⏸️ 暫緩（12/18 島主：明天再做）：
  - 遊戲很燙＋整理程式（12/17 島主：很多人反應很燙；前後端都整理，刪用不到的程式和素材、改了又改的舊東西，只留有用的，不能影響遊戲）：v8.49、v8.50 做了（島主：要治本），還可以做：公園島民走路（換圖）、沒用的素材
- [x]（v8.75）12/18 島主：①一直跳回舊小島 ②新小島最左邊三間綠色門牌的豪宅讓 NPC 入住、跟舊版一樣自動佈置（舊的直接搬）
- [x]（v8.76）12/18 島主：兩指縮放新小島就當掉／跳回舊小島；不要再顯示舊小島
- [x]（v8.77）12/18 島主：①點開第一秒還有舊島 ②晚上天空、海沒延伸 ③玩家看自己的家＝門牌 k_27（圓拱框那款）＋房子大 10%
- [x]（v8.78）12/18 島主：小島縮小左右滑會重整（島主猜是右滑回小島；查過不是，右滑功能沒拿掉）
- [x]（v9.09）12/19 島主：舞池尋寶一直閃退（v9.07 只在打開時關新小島，但每 45 秒背景同步會重畫小島又把新小島開回來 → 記憶體爆；現在舞池開著時不開新小島）
- [x]（v9.10）12/19 島主：舞池尋寶裡的人和東西都放大（保留大小差）→ 島主選 B、C 中間，約 +30%（dance BIG 1.65→2.15）
- [x]（v9.11）12/19 島主：①舞池尋寶最後算分又閃退 → 舞池開著時把背後的舊小島和遊樂場整個藏起來（省約 10M 像素圖）、結束後停掉人物動畫 ②同一局有重複的人或東西、點到不是目標的那個會算錯 → 拿掉分身、補的時鐘不重複、點到長得一樣的也算對
- [x]（v9.12）12/19 島主：舊小島、外島（含島主管理的換房子、外島、豪宅都更、舊房子款式、舊小島縮放、選地蓋家）程式全拿掉，素材（isle3/、isle4/、house*、mh_*、sign*、舊 island/isle2 圖等約 500 檔 17MB）從 main 刪掉，封存在 archive/old-island-20261219 分支。新玩家：取名後自動拿空地號（後端 200～216，只有 17 個），新小島上住進一般區「沒有門牌」的空房子（照左到右，isle5.js emptyIn），住進去就有門牌。之後島主叫 GPT 整理素材
- [x] 12/19 島主問：GPT 開的倉庫（babypets-dev，私人、這環境沒權限）、有沒有整理分類素材的分支（只有 docs/ASSET_INVENTORY.md 清冊初版）→ 已回答
- [x]（v9.13）12/19 島主：公園不能拖、吃不了錢 → v9.12 刪舊招牌樣式時整行刪掉，同一行的公園雪花（#pksnow pointer-events:none）、聖誕裝飾樣式被誤刪，雪花蓋住整個公園擋手指；放回。教訓：刪 CSS 要拆成一條一條規則刪，不能整行刪
- [x] 12/19 島主：建立大掃除規範 → 寫在上面「大掃除規範」和 AGENTS.md
- [ ] 12/19 島主（共 6 段，12/19 定）：大掃除交給 Claude 接 GPT 的進度做（GPT 做到 docs/MAINTENANCE_PHASE5.md，下批見 MAINTENANCE_PHASE4.md「下批」），省額度、分批做
  - [x] 第 1 段（12/19，只動開發檔，遊戲沒變、不用換版號）：拔掉舊小島原稿 tools/isle3、isle4、舊島測試頁 test/isle、舊招牌工具 tools/signcolor、ui6/signbox.py；豪宅地板檢查搬到 tools/mhtest/floor-shot.js。封存 archive/cleanup1-tools-20261219
  - [x]（v9.14）第 2 段：拔掉遊戲完全沒用到的素材 93 檔約 6.3MB（從沒載到的源泉圓體 mhround.css＋m*.woff2 59 檔、盲盒 bb*_display、empty_lot、彩色帳篷 tent_*、stc_、claw_grab、kuji_booth、mallet、thief_sneak、cons_shelf、xm_wreath_b/s）；程式裡 "MH Round" 字體名拿掉。封存 archive/cleanup2-assets-20261219。注意：窗景 mh/v10 有用（VIEWN 10 款），盲盒、NPC 表情、新小島 _l 夜燈都是程式組字，掃描要看組字
  - [x] 12/19 島主：新小島漂流瓶、紙（fx_bottle_00～02、fx_paper_00）之後要用，放回來不能刪；飛機 v8.67 已刪
  - [x]（v9.15）第 3 段：index.html 沒用的程式（KG 一番賞徽章表＋badge_*.webp 5 張）、沒用的 CSS 規則 46 條（class 全倉找不到，含 dbump 動畫）、被同選擇器後面蓋掉的寫法 228 個（dvh／clamp 等舊手機備案不動）。用 acorn＋postcss 解析，新舊版 mock 比對計算樣式一致（只差動畫時間點）。封存 archive/cleanup3-code-20261219。注意：an-*、a-neck、d3、kA～kF 是程式組字，有用
  - [x] 第 4 段（只動開發檔，不用換版號）：拔掉新小島試做頁 test/（連 preview.py、isle5/prep_test.py、publish_preview.py）、示意圖腳本 candy.js、example_palette.js、原稿裡的舊版圖 *_old.webp 4 張、根目錄舊截圖 g2.png；petsay.js、player-ui.js 拿掉測舊小島的段落（player-ui 實跑通過）。跟正式素材重複的原稿查過 0 個。docs/ASSET_INVENTORY.md 留給 GPT 整理素材用。封存 archive/cleanup4-tools-20261219
  - [x]（v9.16）第 5 段：index.html 從 1.48MB 拆成畫面骨架（約 7KB）＋style.css＋js/ 46 個功能檔，AGENTS.md 有目錄。程式內容沒改，只有兩處為了拆檔挪位置（任務按鈕綁定搬到 gacha.js、unLimit 定義搬到 shop.js）和啟動放到最後（boot.js）。新舊版 mock 比對：載入錯誤、物品表、小島畫面、彈窗順序一樣。樣式先整份搬到 style.css（照時間順序寫的，按功能拆要一條一條確認，還沒做）
  - [ ] 第 6 段＝素材分類（12/19 島主：交給 Claude；選「先清再搬」：先刪沒用的，再分批把 assets/ 最外層的圖搬進資料夾，程式路徑跟著改）
    - [x]（v9.17）6-1：圖示 208 張搬到 assets/icon/（檔名去掉 icon_）；刪掉沒用的 7 張（acc_collar、arcic_job、bb1～3_display、icon_fence、prize_counter），封存 archive/cleanup6-assets-20261219。查過：剩下沒用到的只有這些；重複圖 232 張（4.5MB）幾乎都是 NPC 姿勢照名字載入，合併要改程式、不划算，不做
    - [x]（v9.18）12/19 島主：①重複圖改程式合併 ②沒用到的圖示刪 ③盲盒舊包裝可刪 ④島主沒自己上傳過商品、公仔，只上傳過一般房子的房間 → 刪 313 檔：NPC 睡覺 2＝睡覺 1、吃＝站（75 隻各一張，程式改用同一張）、沒用到的 _pet（75）；店員、Debby 只用站／坐／走路，其他表情動作刪；店長、皮炎、菜叔坐＝站；種子、番茄、蘋果重複圖；圖示 flag、repeat（跟 crown、swap 一樣）；盲盒 bb10_back。NPC 圖路徑統一用 npcSrc（js/visual-assets.js，r31 摸摸＝坐 寫在 NPC_SAME）。現在 assets 裡 0 組重複圖。封存 archive/cleanup6b-assets-20261219
    - [x]（v9.19）12/19 島主：①店員只生成用得到的動作 → tools/shopnpc/cut.py 改成 6 格（走 4、站、坐，跟後台 PROMPT_NPC6 同一份），npcsrc/cut.py 不再產 bed2/eat/pet ②玩家打字（便條、信）出現 emoji 沒關係，只在乎遊戲按鈕和標題 → 拿掉 12 個沒用到的 emoji 對照＋圖示 arrow_r、popper、redpacket
    - [x]（v9.19）6-2～6-4：物品 874 張 → assets/item/、盲盒 517 張 → assets/bb/（檔名 <系列>_<編號>）、配件 291 張 → assets/acc/（都去掉前綴）；舞池 691 個檔名、tools 切圖腳本輸出路徑一起改。mock：3438 個物品圖全找得到、舞池開局、盲盒店、衣櫃 0 缺圖
    - [x]（v9.20）6-5a：672 檔搬進 show/ room/ guest/ tro/ quest/ sfx/ bgm/ farm/ park/ xmas/ arcade/（檔名不變、只加資料夾，組字的地方少出錯）；舞池、切圖腳本一起改。mock 走 18 個畫面 0 缺圖
    - [ ] 6-5b 最外層剩 100 檔（店面背景 center_/shop2_/shop_、寵物 pet_、豆豆 dd_、星寶 mq_/sb_、身分證 idf/ids、便條 note、小偷 thief、床 bed、特效 fx…；app 圖示、favicon、分享圖要留在最外層）
    - [x] 12/19 島主：標題不要出現手機原本的 emoji，用自製圖示可以，維持現在這樣（v9.19 查過按鈕、標題沒有原本的 emoji）
    - [ ] 6-6 樣式按功能拆檔（島主：Claude 決定 → 做，排在 6-5 之後）：style.css 照時間順序寫的，按功能拆成小檔，一條一條確認層疊順序，畫面不能變（新舊版計算樣式比對）
  - [ ] 第 7 段＝後端（下面「12/19 島主想改的 6 件」能一起部署的放這次）（12/19 島主：前端都清完、**最後只部署一次**）：前端已沒在叫的 adminMoveHouse（外島搬家，連 isOut_、wake3_、OUT_BASE_、place3_ 舊主島）、pick3（舊島選房子）、mhRenew（豪宅都更）、camRent（要再確認）；之後各段查到的也記這裡；backend 第 3510 行註解的 assets/tro_ 改成 assets/tro/tro_（只是註解）
- [ ] 12/19 島主想改的 6 件（島主：能跟第 7 段後端一起部署的先做；要討論久的等大掃除結束後再做）：①新玩家登入畫面優化 ②每日簽到的格式跟獎品 ③右上角抽卡和家庭設定濃縮 ④公園改版 ⑤小島天氣、想放聖誕樹 ⑥島主後台可以看所有盲盒型錄
- 12/18 島主定（不用再提）：委託謝禮不減半；公園維持現在這樣（不重畫、不換素材）；新小島不用新的裝飾
- 做完的、舊的清單都在 docs/歷史紀錄.md
- 📖 島主的空間叫法（12/16 定，以後照這樣叫）：**公共區域**＝島民中心、毛二街、毛毛商店、毛宅裝潢、毛毛公園；**店／店家／店面**＝前四個（不含公園）；**舊店裝（一般房子版）**＝島民中心、毛毛商店、毛宅裝潢；**新店裝（豪宅版）**＝毛二街；公園是另外的特殊場地。員工全部是 NPC（像菜叔）。公共區域都由島主一個人佈置。
- 🏗️ 新店裝的概念（12/16 島主定，其他店以後可能也改）：跟豪宅一樣橫式打通、左右滑；可以放豪宅專區的上牆、天花板家具；但**不分開設定天花板／牆壁／地板**，直接一張滿版場景圖（含天花板、牆、地板），視覺設計比較靈活。
- 🔕 島主 12/17：「毛宅裝潢瀏覽改版」「聖誕節／姿勢預設配件／動作機率」不用再列進「還沒做的」提醒（清單照留）
