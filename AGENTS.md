# 毛很多｜AI 協作規範

先讀本檔及 CLAUDE.md 的現行版本資訊；只讀任務相關區段，避免每次載入完整歷史與大型素材。修改前確認 main 最新 SHA，使用獨立分支，島主已授權日後一般前端修正通過測試後直接合併 PR，追蹤 Pages 發布並核對正式站版本，不必逐次詢問。後端仍由島主自行部署。

## 專案索引
- 最新維護交接見 docs/MAINTENANCE_PHASE5.md。改版同步搜尋已被取代的事件、樣式與呼叫端，確認無依賴才移除。
- js/photo.js 同步載入。takePhoto → snapshot → mansionPhoto 或 DOM 副本，依賴主程式 home、busy、dmTick、openModal 和 MH。生活照 photoView、全家福仍在 index.html。mansion.js 內部 snapshot 是家具存檔。
- index.html 公共場景由 facStart、facEnd 管理 staffWalk、shopStaffWalk。回歸用 tools/mhtest/staff-cycle.js。
- js/friendships.js：毛孩朋友圈 pfBoard，依賴 index.html 的 pfPairs、plImg、PL_TABS、PF_FR。感情升級 plUp、介面圖示 ICMAP 仍在 index.html。
- 小島日夜切換看 isle5.js 的 changeSky、refreshMap。豪宅下緣拖放看 mansion.js 的 itemDown、selPos，避床看 bedBounds、aroundBeds、floorPetZ。
- js/daily.js：簽到 CI、ciState、checkinSheet 和每日任務 dmToday、dmTick、dmHTML。主程式前同步載入，執行時使用 index.html 的 DB、台灣日期、獎勵和視窗函式。
- index.html：農田與民宿用 sceneInterval，切換房間看 roomGo。商店分頁看 shopSheet、stopShopPaging，關閉或換頁時解除捲動監聽。測試索引見 docs/MAINTENANCE_PHASE3.md。
- 進別人家（home.js openHome）只抓那一家：homeFetch → 後端 getHome（舊後端沒有就整島 sync）。
- index.html：只剩畫面骨架、`APP_VER` 版本號（自動更新會讀它）和載入順序。樣式在 style.css（放根目錄，圖片路徑才不會變）。
- 主程式（v9.16 大掃除第 5 段從 index.html 拆出，內容未改）：照下面順序載入、共用全域變數。本檔其他段落寫「index.html 的某函式」的，現在都在這些檔裡，用 `grep -n 'function 名字' js/*.js` 找。載入當下就跑的程式只能用前面檔或同檔的東西；boot.js 最後載入才開始畫小島和同步。
  - js/core.js：省電節拍、常數、本機資料、連線、試做模式、載入、共用小工具
  - js/wardrobe.js：衣櫃配件打扮、排行榜、上線名單、推播通知
  - js/admin-upload.js：島主上傳與後台：背景、房間、商品、盲盒、NPC 店員、背景編輯、島主禮物
  - js/island.js：小島畫面
  - js/login.js：第一次打開、新手圖卡、登入與加入毛很多、蓋房子
  - js/home.js：一般的家：毛孩狀態、洗澡、肚子餓、開門、留言板、地板、動作
  - js/home-pets.js：一般的家的毛孩互動與表情
  - js/pets.js：毛孩表單、活潑版毛孩（九宮格動作圖、畫圖指令）
  - js/idcard.js：身分證、自訂紀錄、生活照
  - js/menus.js：我的設定、任務抽卡、動態、通知中心、島主信箱、加到主畫面
  - js/shop.js：毛毛商店、背包、新玩具、島主上傳的商品
  - js/ichiban.js：毛很多一番賞
  - js/snack-gift.js：餵零食、送禮、地上的玩具、地板範圍、家具網格、掃把、愛心值
  - js/gacha.js：限定玩具、抽卡與等級、睡覺選單、遛遛
  - js/secondhand.js：毛二街：二手店、收購、出清籃、公仔寄賣
  - js/center.js：島民中心、擴建（民宿＋農田）
  - js/public.js：公共區域（島民中心、毛二街、毛毛商店、毛宅裝潢）：便便錢袋、選單、島主佈置、員工 NPC、毛二街新店裝
  - js/inn-farm.js：民宿、民宿牆面、農田
  - js/showroom.js：展示間
  - js/trade.js：公仔交換
  - js/showwall.js：展示間牆面
  - js/arcade.js：玩個毛：大廳、珠珠台、娃娃機、推金幣、彈珠台、打地鼠
  - js/eat-game.js：毛起來吃
  - js/blindbox.js：盲盒店
  - js/decor-shop.js：毛宅裝潢（毛二街裝潢專櫃）
  - js/center-apply.js：島民中心：擴建申請、都更、訂製裝潢、島主審核
  - js/park.js：旅客、NPC 家、公園入口 parkOpen（載入 js/park2.js）、parkRefresh（遛遛後重畫公園毛孩）；後端的公園「家」（id park）只用來記遛去的毛孩
  - js/quests.js：旅客委託
  - js/inn-argument.js：民宿／豪宅旅客吵架（現場演、四句對話＋碎念音效 assets/sfx/murmur/、送布丁／悄悄離開；豪宅由 mansion.js gArgue 接進來；企劃 docs/inn-argument/README.md）
  - js/park2.js：毛毛公園（v9.64 舊公園拔掉、給大家；小島點公園 parkOpen 才載入，不在 index.html）；毛孩＝遛來公園的（guestsOf）＋打工的環保小尖兵（workersAt）；旅客＝guestPlan 的公園旅客 8～10 位（點了 guestTalk 聊天送禮、接委託，沒有詐騙）；公園的委託失物／迷路旅客（quests）；上面那排：回小島、遛遛、徵才（島主多佈置、測試寶箱）；測試 tools/mhtest/park-swap.js（含開關 20 次、長時間待著的記憶體）；素材 assets/park2/（tools/park2/prep.py 從 PARK_ASSETS 切；幸運草大圖 bake_clover.py；草地／水 grid.py）；貓自己跳上跳下貓跳台、點貓跳台叫貓、狗在草地、撿垃圾框（拖到垃圾桶／回收桶、失物送服務處）、點玩具（球滾、飛盤飛、狗去追）、錦鯉各方向游
  - js/park2-dig.js：新公園的小畫面「幸運草地」（翻 12 叢）「蘑菇林」（採菇進籃子）（點公園的幸運草、蘑菇才載入）；素材 assets/park2/dig/（tools/park2/prep_dig.py 從 PARK_ASSETS/clover、mushroom、lost、lawn 切；草地設施切到 assets/park2/lw_*）；測試 tools/mhtest/park2play.js
  - js/park2-play.js（一開始就載入，在 quests.js 後面）：新公園玩法的規則和存檔 PKP：公園狀態（後端 pkState）、蘑菇田／籃子（DB.game.pkm、pkb）、菜叔麻煩任務（vq2，inn-farm.js vegSheet 用）、撿垃圾獎勵、Lily 收失物＋失物招領處（後端 pkLost）、找幸運草旅客、寶箱（後端 pkChest）、四葉草（後端 pkFour）；v9.72 失物 32 種（lo_0～31）、櫃子同一種疊一格 ×N、旅客認領（後端 pkClaim、DB.game.pklc 一天 3 次）
  - js/thief.js：玩具小偷、寵物監視器、扒手和詐騙集團
  - js/items.js：玩具與家具目錄（新玩具、民宿用品、分類、新品）
  - js/petjob.js：毛孩打工
  - js/npc-grant.js：島主授權玩家佈置 NPC 家（名單、取消、還原）；玩家走 npcSaveDeco → 後端 npcDeco
  - js/img-retry.js：圖片下載失敗自動再抓
  - js/icons.js：圖示：自動把 emoji 換成素材（ICMAP）
  - js/toy-play.js：撿錢、點玩具會動、毛孩自己玩玩具、會動的玩具特效
  - js/hud.js：狀態列（等級、經驗、金幣）
  - js/admin.js：島主後台、轉移碼、防止雙擊縮放
  - js/sound.js：音效、音效開關、背景音樂
  - js/petsay.js：毛孩說話
  - js/dance.js：舞池尋寶（dance/index.html 的 iframe 介面 danceAPI）
  - js/weather.js：小島天氣
  - js/nav.js：獎勵共用、從別人家回自己家、家人與訪客、叫毛孩回家、手動更新
  - js/letters.js：島主信箱（在通知裡）
  - js/xmas-tree.js：可佈置的大聖誕樹
  - js/boot.js：頁尾、啟動（畫小島、開始同步）、狀態列按鈕、自動更新、右滑回小島（最後載入）
- js/tidy.js：整貨王設定、排盤、移動、拖曳及結算。同步載入，呼叫時使用 index.html 的 DB、arcOv、arcIntro、arcCount、tmRank 等。測試索引見 docs/MAINTENANCE_PHASE3.md。
- js/visual-assets.js：主程式前同步載入的共用素材路徑、物種及色票。roomImg、noteBg 呼叫時依賴 index.html 的 customRoom、CARDS、ncShow。
- mansion.js：豪宅、家具與場景生命週期。地板合款見 floorKey、mergeTileOwnership、styleOwned。f2_30 已併入 f2_17，勿重新上架。
- 切換住宅先看 mansion.js 的 releaseScene、petsSync，普通住宅與店員看 index.html 的 openHome、facStart、facEnd、releaseShopStaff。NPC 動作檔案檢查用 python tools/check_npc.py。
- sw.js：把 assets/ 圖片聲音和有 ?v= 的 js、css 存在玩家手機（boot.js 註冊；超過 2 小時在背後換新）。改了圖片又想馬上生效，要把 sw.js 的 C 改名（例如 mhd-v2），舊的會整批清掉（mhd-paint 除外）。
- 豪宅牆地板快取（v9.52）：mansion.js paint 畫好的圖存在記憶體和 Cache「mhd-paint」（最多 40 間，localStorage mhd_pc 記順序），鑰匙＝格子設定＋貼圖網址＋PCV；**改了 paint 的畫法、或同檔名換掉牆／地板／天花板／護牆板／陽台風景／農田底圖（assets/mh/），都要把 PCV +1**，不然玩家會一直看到舊的（鑰匙只認網址，不認圖內容）。其他圖（家具、毛孩、圖示）同檔名換掉，玩家最慢約 2 小時後重開才換到；要馬上生效就把 sw.js 的 C 改名。小島閒著時 home.js homePrefetch 先抓自己家和最近去過的家（mhd_rv）的圖。
- isle5.js：新版小島地圖。升級／降級豪宅、新島民換位置看 moveIn（測試 tools/mhtest/isle-move.js）。
- dance/index.html：現行舞池尋寶 iframe；舊稱練舞室，仍使用 danceAPI，不可因名稱刪除。danceTop 亦有其他遊戲共用。
- backend/backend.gs：Apps Script 後端；玩家存檔相容性優先。
- assets/：正式素材，包含動態組合路徑與舊玩家持有物。v9.17 起分資料夾：介面圖示 assets/icon/、物品 assets/item/<物品ID>.webp、盲盒 assets/bb/<系列>_<編號>.webp、配件 assets/acc/（js/visual-assets.js accImg）、NPC assets/npc/（npcSrc）；v9.20 起（保留原檔名、只加資料夾）：展示 assets/show/（show_、wsh_、wfr_、wcb_）、房間 room/、旅客 guest/、獎盃 tro/、委託 quest/（q_）、音效 sfx/、音樂 bgm/、農田 farm/（crop_、seed_、plot_）、新公園 park2/、聖誕 xmas/（xm_、xmd_、xo_、xs_、xg_、xf_、xt_）、遊樂場 arcade/（arc_、arcade_、arcic_、pb_、card_、dance_、kuji_、token、各機台圖）。v9.22：店面 center/ shop2/ shop/、寵物 pet/、對話 story/、身分證 idcard/、便條 letter/、小偷 thief/、特效 fx/、家裡 home/、介面 ui/；最外層只留 app_icon、favicon、apple-touch-icon、share_preview。舞池 dance/index.html 用 AS+'資料夾/檔名'，其他分類搬家進度見 CLAUDE.md 交代清單第 6 段。
- .claude/skills/maohenduo-assets/：做素材的 skill（旅客、寵物、家具、盲盒公仔、NPC 店員：GPT 指令、檢查工具 scripts/check_sheet.py、切圖和登記位置）。
- tools/：素材原稿、生成腳本及開發工具；mockback.js、seed.js、mhtest/（h.js 共用開頁）、patch.py。
- 原稿還原用 python tools/source_archive.py 組名，組名見 --help。淺層副本及測試圖共用說明見 docs/MAINTENANCE_PHASE2.md。
- docs/歷史紀錄.md：按需求查閱，不必整份載入。

## 修改原則
**大掃除規範（島主 12/19 定，優先於本段其他文字）見 CLAUDE.md「大掃除規範」：換新就把舊的整根拔掉，不藏；封存在 archive/ 分支；只有玩家還擁有的物品要留圖片和存檔 ID。**
保留美術、玩法、物價、玩家資料及既有存檔 ID；不得為重構而重寫正常功能。素材刪除前查固定引用、動態引用、舊存檔及測試依賴；查完確定沒用就刪，不因保守而保留。相同 SHA 不代表可直接刪除路徑。正式素材遵循島主現行美術規範。排行榜及身分驗證暫緩至正式上架準備。

場景離開時清除 interval、RAF、事件監聽與不再需要的 DOM；效能調整先測量再比較，不以降低畫質為預設。逐步拆分，每次維持可回退的小 commit。測試指令與備份位置見 docs/MAINTENANCE_PHASE2.md。前端快取版本依現行發布流程更新。測試使用 mock，不寫入正式玩家資料。

後端每次改版須提交完整 backend.gs、保留版本紀錄、交付完整版本 TXT 與部署/回退說明，由島主自行部署。未修改後端不需產生 TXT。

回報實際 commit、測試結果、未測項目及風險；靜態檢查不得稱為真機測試。

## 獨立網站（跟遊戲無關）
- `cat/`：逗貓樂園，給真的貓在 iPad 上拍的網站。`game.js`＝全部玩法（玩具、煙火、聲音、流程），`three-r170.min.js`＝3D 程式庫，`img/`＝圖。不共用遊戲的程式和圖。
