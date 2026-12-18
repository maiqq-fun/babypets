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
