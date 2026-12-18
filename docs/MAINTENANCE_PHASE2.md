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
