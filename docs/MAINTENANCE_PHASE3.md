# 第三階段 v8.88｜玩個毛

基準 main 5164efc。請連同 js/tidy.js 發布。沒有後端、價格或存檔格式變更。部署回退可還原整批前端至基準版本。

## 功能與測試索引

從根目錄執行 node tools/mhtest/檔名，可設 CHROMIUM_PATH。h.js 用 Chromium 模擬 iPhone 13，執行記憶體 Apps Script，攔截外部請求。前兩個指令可附 5164efc 比對舊版。

- arcade-exit.js：js/tidy.js 的 releaseDrag、cancelDrag 清除全域指標監聽、浮圖及待執行動畫。拖曳時暫停的監聽／浮圖由 3／1 降為 0／0，離場由 3／0 降為 0／0。index.html 的 catchGame 暫停一秒內 loop 排程由 60 降為 0，繼續後能恢復。
- arcade-countdown.js：arcCount 以模擬時鐘跳過 4.2 秒，開始回呼由 0 次修成 1 次。整貨王、打地鼠、彈珠台、毛起來吃倒數中離開各退還已扣的 100 金幣。未模擬強制關閉瀏覽器。
- arcade-compat.js：推金幣保留 t、t5、t10、t20 舊籌碼轉換；取消無效的 undefined 預載。舞池三個場景都隱藏的瀑布與水面閃光已移除，停止請求不存在的 fallmask.png。實測舞池尋寶入場扣 100，出現 5 個目標。
- node tools/tidy/test.js /tmp：模組拆分後原有 30 項檢查通過，包含 300 次開局、重排、交換、暫停、結算與模擬排行榜。測試開啟練習模式，正式設定仍關閉。

## 反覆進出與同步

arcade-soak.js 依序開關推金幣、彈珠台、打地鼠、整貨王、毛起來吃、舞池尋寶，每個停留 1.6 秒，共 10 輪 60 次，測的是入口與離場。以 WeakRef 觀測離場物件，不保留 Playwright 元素控制代碼。初版測試使用 waitForSelector 持有元素造成計數偏高，已排除。

第 1／5／10 輪強制回收後，整頁節點 497／497／503，監聽 171／171／172，JS 堆積使用量 5,053,664／5,222,496／5,353,636 bytes。三次皆無存活的已關閉遊戲外框。無 404、無頁面例外。mock 請求 getState 3、savePlayer 5、pushState 1、noteWatch 9。未調整同步。整頁記憶體仍有增幅，需長時間實玩、空閒對照及 iOS 實機檢查。

## 素材與待辦

test/isle/disco.webp 與正式圖及私人備份 blob 同為 5c102fc7，測試頁改讀 assets/dance_disco.webp。測試兩張地圖均成功解碼，舊測試圖片直連已移除。剩餘重複群組 229 組（NPC 206、shop2 9、assets 根目錄 7、center 3、test/isle5 3、推播 1），保留動態 ID 與既有路徑。待驗證 NPC 各動作、推播註冊範圍、其餘場景與正式玩家舊版資料相容性。

## v8.89–8.90 住宅、毛孩與店員

對照 6dd53aa。沿用上述 mock，版本號參數可使用該提交。未改後端、玩家資料格式或動畫幀率設定。

- node tools/mhtest/lifecycle.js --swap：每輪進豪宅 A、直接換至 B 再關閉。20 輪後殘留的豪宅 interval 從 40 個降至 0，RAF 和根節點同為 0。不帶 --swap 的一般進出 20 輪也通過。releaseScene 同時處理捲動延遲、縮放觀察器、滑動與寵物互動。舊畫面晚到的 scroll 不再讀取空白或下一棟的狀態。
- node tools/mhtest/home-exit.js：以遊戲互動起始函式及測試計時器模擬玩具使用中。豪宅重建毛孩名單、一般住宅切換及毛二街離開均解除玩具占用並清除計時器。同屋重新同步保留互動，三個離場店員參照降至零。island.js 住宅返回與縮放測試也通過。
- node tools/mhtest/staff.js：毛毛商店、毛宅裝潢、島民中心、毛二街各一個店員動畫計時器，離場即清除。回小島兩秒店員更新次數由 12 降為 0。
- python tools/check_npc.py：Pillow 逐檔解碼 r01–r75 各 20 個動作，共 1500 圖完整。206 組相同內容共多 4,130,882 bytes，涉及 bed1/bed2、eat/stand、pet/pet2 及 sitc。保留各動作 ID 及網址，未測所有動畫姿勢與自訂島民。
- node tools/mhtest/home-soak.js：8 隻毛孩普通住宅與毛二街切換 12 輪，點店員後返回。第 1／6／12 輪及再閒置 30 秒，強制回收後舊商店 WeakRef 存活數均為 0。整頁 JS heap 為 3,989,448／4,369,660／4,691,820／4,693,456 bytes；節點 899／842／842／925，監聽 283／281／281／294。沒有 404 或頁面錯誤。含同步、拜訪及通知，仍需更長時間及不操作對照，不能據此排除其他洩漏。
- node tools/mhtest/shoplit.js /tmp：四處公共場所清掃、島民中心移動貓砂盆、八種 NPC 住宅盆內位置測試全數通過。

## v8.91–8.92 日常操作與住宅

發佈時 index.html、js/daily.js、js/tidy.js 要一起更新。每日簽到及任務從 index.html 原樣移入 daily.js，依賴見 AGENTS.md。移除兩條沒有使用的舊機台 .prz、.claw 樣式，保留打地鼠、家具 t_claw 及舞池尋寶。原稿還原見 MAINTENANCE_PHASE2.md。

- node tools/mhtest/player-actions.js 用記憶體版 Apps Script 測兩層家具放置、移動、收回、失效 ID、成熟前後採收、重複收租、餵食、投履歷與撤回、商店重送、寄賣改價與賣家信件、存讀背包及榜單排序。這些測試直接呼叫模擬後端，沒有操作正式帳號。
- node tools/mhtest/shop-scroll.js 在 Playwright 連開八次全部商品。舊版 #sheet 的 scroll 監聽開啟／關閉為 8／8，新版 1／0。驗證一次按鈕載入一頁，簽到第七天後回到第一天，連按兩次只領一次。
- node tools/mhtest/rooms-cycle.js 使用一般住宅，切農田、民宿、回家並依序打開背包、商店、毛二街、打工、排行榜和簽到，12 輪後閒置 31 秒。用 locator.waitFor 避免測試保留已離場的 DOM。重現基準可用 git show fa54451:index.html > /tmp/v890.html，設 BASELINE=/tmp/v890.html 執行兩個瀏覽器腳本，舊版預期會觸發斷言。
- 每輪回家立即取樣，未停的場景計時器合計 24 次降至 0 次（同一計時器可能多次取樣，不是同時 24 個）。第 12 輪兩版皆 3 次 getState、2 次 savePlayer，模擬後端總上傳皆 1,754 bytes。圖片請求 1,123／1,110，均為 200 個不同網址。攔截請求會停用 HTTP 快取，不能推論實機流量下降。沒有改同步頻率。
- 閒置後強制回收，JS 堆積 5,238,296／5,240,768 bytes。節點 555／640、監聽 202／203。新版第 4、8、12 輪監聽 190、190、203。最後一輪增加原因未確認，後續需記錄彈窗狀態與節點保留路徑，不能宣稱整體記憶體下降或完全無洩漏。
- 另跑 zoom.js、floor-merge.js、arcade-compat.js、sync.js 通過。48 秒待機多一次 getState（下載 6,252 bytes），savePlayer 次數未增加。尚待 iOS 真機長時間耗電、發熱、快取與弱網量測、多人同時交易和完整跨週結算。動態素材與歷史存檔仍有相容風險，未批量刪除重複圖。

## v8.93–8.96 玩家操作修正

以 ff66fd7 為基準。index.html、js/friendships.js、mansion.js 及 isle5.js 一起發布。移除島主管理搬去外島的按鈕與事件，保留回程、換房、舊資料及後端。毛毛公園入口維持原樣。圖示沿用現有遊戲素材，不改玩家輸入或舊訊息儲存格式。門牌以原字型加粗描邊。

根目錄用 node tools/mhtest/檔名執行 Chromium 模擬測試，需時設定 CHROMIUM_PATH。

- player-ui.js 驗證管理清單和 70×32 的豪宅回島及遊戲離開按鈕，拖床至 y=1024 並核對模擬存檔。
- sky.js 延後一張夜景、取消切換、再切四時段。zoom.js ff66fd7 比對縮放幾何。舊圖保留到新圖解碼完成；尚未測 iOS 記憶體壓力。
- bed-path.js 在測試頁注入內部函式，驗證兩個床位的雙向繞行路點、目的地、圖層和上床落點。非所有家具組合或完整睡眠流程。
- friends.js 驗證自家、單隻、全島、好友和分頁，升級獎勵與非阻擋提示。圖示路徑及程式內圖形符號採靜態核對，不能涵蓋所有玩家輸入或伺服器後續新增文字。
