# 第二階段維護紀錄

## 動態素材依賴（靜態抽查）
- index.html: defHead/defBody → pet_head_/pet_body_；roomImg → room_/room_card_；accImg → acc_；noteBg → note_；h3img、isleBtn、舊島圖及節慶裝飾仍有程式引用。
- mansion.js: MH_GEN、MH_ONLY、D.AR、img、dR → assets/mh/；WFR/WCB/WSH → 相框、壁櫃、層板；NPC ID → assets/npc/ 動作圖；crop ID 與生長階段 → crop_。
- 以上不是完整動態解析。舊存檔、資料表及外部自訂素材尚未驗證。

## 開發工具分離
四個前端入口及 backend.gs 未找到以引號直接引用 tools/ 或 test/ 的路徑；不能排除間接依賴。tools/isle5 約69.7MB、onsen 32.4MB、ui6 23.4MB、npcsrc 20.5MB 為優先盤點目錄。保留 mockback.js、seed.js、mhtest、patch.py、素材切圖腳本及其輸入依賴。原稿遷移需先建立可驗證的獨立備份，確認腳本可重現再移除。相同 SHA 的正式素材路徑暫不合併。

## 廢棄功能
舞池尋寶仍使用 dance/index.html。舊島程式仍有引用。backend 的 shopMgrOff_ 會清除舊商店管理狀態；kujiSync_、kuji_ 需確認存檔與同步依賴，暫不移除。

## 已執行
移除 tools/__pycache__/patch.cpython-313.pyc (951 bytes)，gitignore 加入 Python 快取規則。豪宅 close 清除 M.tk 及 M.fk 已於前批提交。沒有後端或美術修改。

## v8.80 交接

- 基準 main c1086e6，維護分支 d33c630。私人 maiqq-fun/babypets-dev 的 archive/phase2-d33c630 分支 baef5bc 保留 tools、test 原路徑。另行 clone，git fsck --full 通過，git ls-tree -rlz 比對 778 檔、359842434 bytes、路徑、模式、blob SHA 全相符。inventory.tsv 依路徑、類型初分，historical-island 指 isle3 來源，含仍使用的測試。還原單檔可在私人倉庫執行 git show baef5bc:相對路徑，將輸出導至所需檔案。
- 只移除 iconsheet、npcsrc、ui6 的三份 pyc（17172 bytes），保留對應 py。isle5/prep_test.py 動態取用各時段 src 圖，cut_sea.py 與 cut_park.py 工作目錄不同。移走原稿前須在乾淨副本重建並核對輸出。
- 相同 blob 共 367 組，額外 374 檔。225 組僅 assets、137 組跨 assets/test、3 組僅 test、push 與 tools 各一組。保留所有路徑。下一步建舊存檔 fixture，涵蓋自訂房間、下架家具、NPC 動作及測試頁相對路徑。
- 先看 AGENTS.md 索引。index.html 的 openHome/renderHome 管一般家，hTpBegin/hTpEnd 管玩具。mansion.js 的 open/close、tpBegin/tpEnd 管豪宅。isle5.js 的 bind/close 管手勢。sync 有並行鎖，45 秒輪詢限可見且無彈窗，另有操作觸發。未改同步或後端。

## Playwright 回歸

專案根目錄需可載入 Node playwright。可設 CHROMIUM_PATH=/usr/bin/chromium。h.js 使用記憶體 mock，其他外部請求封鎖。Chromium 模擬 iPhone 13 viewport、DPR 1。
- node tools/mhtest/lifecycle.js c1086e6 從 Git 讀基準前端。20 次直接開關豪宅，關閉後的豪宅 interval 從 1 累積到 20。移除參數測工作區，原維護版與 v8.80 每次關閉後 interval、RAF、#mhv 都為 0。只統計 mansion.js 呼叫堆疊與豪宅根節點。
- node tools/mhtest/island.js 在一般家啟動玩具後返回，模擬按鈕縮放、設定水平捲動與雙指移動後立即關閉。修改前玩具占用未清且出現 null.querySelector，修改後占用解除、無頁面例外，並檢查三種素材路徑。
- 尚需真機 Safari 日夜切換、連續滑動、大量家具與毛孩、截圖比對、影格時間、長任務、記憶體、圖片快取及同步流量量測。未完整稽核事件、CSS 或舊版相容邏輯。

## v8.81 小島原稿與縮放

- 43 張原稿（69,661,107 bytes）存於私人備份 baef5bc 的 tools/isle5/src。正式素材、試做頁及原稿歷史不變。完整 Git 副本中，五個固定讀原稿的腳本缺少 src 時會從本機 Git 歷史還原，不需網路。原稿目錄已存在時不覆蓋，也不補齊缺檔。自行傳入圖片路徑的 cut.py 仍照原參數使用。若要先取回原稿，從專案根目錄執行 python tools/isle5/restore_sources.py。
- 淺層或 ZIP 副本可先 git clone --depth 1 -b archive/phase2-d33c630 https://github.com/maiqq-fun/babypets-dev.git ../babypets-dev，再執行 python tools/isle5/restore_sources.py ../babypets-dev。腳本只讀固定 Git tree，逐檔核對 blob SHA。還原 PNG 不納入版本控制，新原稿須另外提交至私人倉庫。舊版本 Git 歷史仍含原稿，這次只縮減最新版工作目錄。
- 重建請使用隔離副本，避免覆寫正式圖片。根目錄執行 tools/isle5/ 下的 prep_test.py、cut_sea.py、cut_fly.py，切換至 tools/isle5 執行 cut_deco3.py、cut_park.py。需 Python、Pillow、NumPy、SciPy，先建立 assets/isle5。
- node tools/mhtest/zoom.js 057f2de 以相同 mock 頁面交錯測試兩版，每輪直接設定 60 次縮放。Chromium RecalcStyleCount 舊版 137、126，新版 63、64。LayoutCount 舊版 61、63，新版 60、60。捲動位置、縮放比例、背景延伸區與容器行內尺寸的 SHA-256 一致。此數據不代表真機 FPS 或逐像素截圖。
- 用原工作目錄與私人還原的 PNG 分別執行上述五支腳本。兩次 108 個正式素材、226 個測試檔逐位元組相同，且與目前版本一致。另在缺少 src 的隔離副本執行修改後的 cut_fly.py，自動還原 43 張並產出相同的三個飛行素材。既有目錄拒絕覆寫測試通過。
- node tools/mhtest/crowd.js 模擬 12 隻毛孩、130 件物品。單獨跑約 5 秒，豪宅子節點 681 → 681，關閉後根節點 0，無頁面錯誤，RAF 間隔中位數 16.7 ms、P95 16.8 ms、長任務 0。與切圖並行時 P95 116.7 ms、長任務 24，環境負載不同，不能當作版本效能差異。兩次從載入起各有 7 次 mock 請求，請求本文總計 1146 bytes，未量回應及長期同步。RAF 間隔不等於毛孩動畫幀率。移出原稿後 island.js 回歸通過。
