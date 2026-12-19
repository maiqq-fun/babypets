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

## v8.82 原稿、測試頁與小島離場

- 以 1c4887b 為基準。新增 arcade、catch、gym、mole、npcpet、pusher、spa、tidy、ui6 九組，共 43 張 PNG、76,455,607 bytes。加上 isle5 共十組。python tools/source_archive.py 組名 [私人倉庫路徑] 使用 Git tree 還原，私人副本取法見 v8.81。逐組核對本機與私人 tree、檔案內容，從子目錄還原也通過。自動還原僅在缺少 src 時執行，已存在目錄不補缺檔。手動指定輸入的工具請先還原。新原稿另存私人倉庫並更新 TREES。
- 隔離副本依序執行 arcade/cut、arcade/icons、gym/cut、spa/cut、mole/cut、pusher/cut、tidy/cut、npcpet/cut、catch/cut、catch/cut2、catch/goldheart、ui6/cut（tools/ 下 .py）。原版與私人還原版的 assets、npcpet/out、ui6/out 共 248 檔及 gym、spa 兩份 ar.json 相同。未覆寫遊戲素材。ui6 的 J={} 以前片段由其他工具讀取，還原呼叫須留在分隔點之後。
- 測試頁 test/isle5 的 136 張重複圖共 3,220,204 bytes 改讀 assets/isle5。以 v8.81 已重建的輸出測試 publish_preview.py，乾淨輸出與提交內容一致。本批未重跑 prep_test.py 全流程。之後若正式素材換圖，重跑 prep_test.py 更新 shared.js 及本地差異圖，勿手改清單。舊測試頁直連的 136 個 a/ 路徑已移除。全樹剩 230 組重複（237 個額外副本），保留正式素材與舊存檔 ID。
- python tools/mhtest/preview.py 1c4887b 驗證 226 個來源檔內容、四時段幾何與 149 個選圖項目。390×844 Chromium 截圖最終比較前三時段相同，夜晚 1057 像素最大色階差 2，舊版自行重跑日落也有 1129 像素差 2。早期另一次觀測白天 14 像素差至 10。測試容許平均通道誤差低於 0.01、最大 16。保留真機視覺檢查。
- node tools/mhtest/island-exit.js 1c4887b 同步快速開啟、重畫、關閉十輪。關閉當下未到期 step 從 40 降至 0，IT 仍引用的離場節點從 93 降至 0。舊計時器到期會自己停，不代表永久洩漏。移除空陣列永遠不執行的漂流瓶效果及專用 CSS。island.js 與 zoom.js 1c4887b 通過，60 次縮放幾何雜湊一致。
- node tools/mhtest/sync.js 在 mock 豪宅穩定後觀測 48 秒。新增 getState 一次（上傳 86、回應 6559 bytes），noteWatch 四次（合計上傳 348、回應 204 bytes）。僅本文，無正式寫入。未改同步頻率。豪宅 20 輪清理與 12 隻毛孩、130 件物品短測也通過。尚待真機長測及剩餘正式素材、外部舊路徑與玩家自訂資料核對。

## v8.83–8.84 豪宅地板與壁紙

- 島主指定藍菱形八角磚 B45（f2_30）合併至 A44（f2_17）。FDEL 管圖片與下架，持有權只合併此一對。屋內、屋外商店、已鋪設房間及持有清單共用新款，原圖保留給舊客戶端。新版載入即顯示，家人正常儲存時更新 ID，沒有批次改正式資料。已存新 ID 後回退前端不會還原舊款。兩款都有不退幣、不重扣。未持有維持 800。
- node tools/mhtest/floor-merge.js 使用記憶體 Apps Script，驗證舊款、新款、兩款、皆無、只有綠色、已鋪設但無清單、二樓與一樓雙格浴室。實際按完成觸發一次 mhSave，rev 1 → 2，保留 ws 與 wl。node tools/mhtest/floor-shot.js 各傳兩個 ID 產生的 3000×1024 JPEG 逐位元組相同。
- floorfix 原始 JPG 兩張共 1,938,348 bytes，已由私人 Git tree 還原核對。python tools/source_archive.py floorfix 可取回。seam2.py 現在每張表只解碼一次。隔離輸出由 47 張變成 46 張，僅少 B45，其餘完全相同，A44 與現有正式圖相同。
- node tools/mhtest/wall-cache.js fb4f6a0 實測 16 款壁紙各四種大小再重訪首款。WPT 只保留最近使用的畫布，上限 4,194,304 像素。快取峰值由 10,957,018 降到 4,191,051 像素，尾端 64 → 22 張。所有量測的畫布尺寸與像素雜湊一致。此為快取像素量，並非整機記憶體。超出快取時需重新繪製。
- 豪宅 lifecycle.js 20 輪無殘留。crowd.js 12 隻毛孩及 130 件物品，5 秒兩次皆維持 677 個子節點且無頁面錯誤。與背景圖測試並行時 RAF P95 33.4 ms、長任務 3 次，單獨重測 P95 16.8 ms、長任務 0 次。未在真機或正式資料上測試。

## v8.92 補充原稿分離

bed6、toys8、rug2、wall2 共 13 張 sheet PNG（29,199,682 bytes）。已比對 fa54451 與私人 babypets-dev 的 archive/phase2-d33c630（baef5bc）四組完整 Git tree，從私人副本取回後逐檔比對。工具與 ar.json 留在原處。完整 Git 歷史可自動還原，淺層副本先執行 python3 tools/source_archive.py bed6 /path/to/babypets-dev，其他三組換組名。還原至各組 src/，若本機舊位置仍有同名檔則優先使用。既有 src/ 不覆寫。

回歸時新舊工具各用一份相同的完整 assets/ 副本，從根目錄逐組執行 python3 tools/組名/cut.py。輸出的 assets/ 與四份 ar.json 逐位元相同。不可用空目錄比對，部分工具會根據已存在的 WebP 決定輸出位置與寬度。此處只減少目前檔案樹，Git 歷史仍保留原稿。
