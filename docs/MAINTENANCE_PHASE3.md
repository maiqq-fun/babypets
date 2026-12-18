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
