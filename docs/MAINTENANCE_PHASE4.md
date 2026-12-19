# v9.06 前端維護交接

基準 efb5822（#717，v9.05）。先讀 AGENTS.md 索引。上一階段測試見 MAINTENANCE_PHASE3.md，原稿還原見 MAINTENANCE_PHASE2.md。本批未動後端、素材、經濟及存檔。

## 已處理
- 6d2b085、4cf119f 抽出 js/photo.js，入口由主檔同步綁定，移除零延遲計時器。保留豪宅專用繪製、一般場景 DOM 副本與樣品屋 canvas。各自對應不同取景需求。豪宅排序每個子元素只讀一次樣式，沿用原圖層順序及畫質。
- 2c73934 全倉搜尋後移除未引用的 centerPos、CENTER_SLOT、CENTER_POS、SHOP_POS、ARC_POS、ARC_SC、KUJI_IMGS 和過時註解。KG、價格、舊島及資料相容邏輯保留。
- f7d1de5 把兩個四秒走動計時器交給公共場景管理。島上原本兩個常駐，現為零。島民中心、毛毛商店、毛宅裝潢、毛二街依序開關各為 1 → 0。未改動畫間隔。
- ec04d61 在根目錄執行 python tools/asset_audit.py。Git HEAD 全倉 229 組相同 blob，assets 7,119 檔共 195,921,013 bytes，其中 225 組重複，多份路徑合計額外 4,546,860 bytes。較靜態清冊新增 43 路徑、缺少 0、大小改變 2（f2_01、w3_03b）。舊清冊無逐檔 SHA，不能判斷同大小替換。tools 於基準仍有 461 檔 176,850,763 bytes。未驗私人備份，不可依此刪除。

## 實測
根目錄設定 CHROMIUM_PATH=/usr/bin/chromium，用 node tools/mhtest/檔名.js，h.js 攔截網路連到 mockback。Chromium 模擬 iPhone 視窗，沒有真機 Safari 數據。
- staff-cycle 和 photo-cost 可加 efb5822 比對舊主檔。相同樣式讀取基數的一組豪宅連拍各六張，getComputedStyle 從每張 176 次降至 35 次，390×486。排除第一張後中位數 6.6 → 7.1 ms，另跑場景讀取數會變，不能推論實際加速。photo-scenes 另測島、中心和住宅按鈕及照片解碼，不涵蓋分享、像素比對。
- 通過 sky、zoom、island-exit、home-exit、lifecycle、shop-scroll、arcade-exit、arcade-countdown、arcade-compat。舞池尋寶測到五個目標、入場扣 100、關閉 iframe。park 只驗開場截圖和尺寸。

- rooms-cycle 連續 12 輪農場、民宿、住宅與六種清單後殘留場景計時器 0。第 8、12 輪及閒置 31 秒後皆 556 個 DOM 節點、189 個監聽，不能外推長期無洩漏。

- sync.js 48 秒測試前兩次新增 getState 0 次，診斷重跑在第 46 秒頁面可見、彈窗關閉，正常觸發。移除診斷再跑原測試通過，新增一次上傳 86、下載 6,920 bytes。前兩次未記錄彈窗狀態，原因待查。未改同步邏輯，後續要區分可見、彈窗及背景狀態。

## 下批
1. 逐區檢查 CSS 層疊、同名函式作用域、動態事件及隱藏介面。禁止按搜尋次數直接刪除。每次調整先固定 mock、留前後測和回退點。
2. 補高密度家具與多寵、長時間堆積、每款小遊戲完整結算、舞池完整流程、樣品屋和 iPhone Safari 真機拍照及分享。同步流量另以固定資料量比較。
3. 核對素材動態 ID、舊存檔和測試工具後，再核對 babypets-dev 備份的路徑、大小、數量、Git SHA。保留未驗證路徑。
