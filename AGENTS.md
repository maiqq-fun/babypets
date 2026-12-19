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
- index.html：主遊戲 UI、狀態同步、一般住宅、商店與多個小遊戲。
- js/tidy.js：整貨王設定、排盤、移動、拖曳及結算。同步載入，呼叫時使用 index.html 的 DB、arcOv、arcIntro、arcCount、tmRank 等。測試索引見 docs/MAINTENANCE_PHASE3.md。
- js/visual-assets.js：主程式前同步載入的共用素材路徑、物種及色票。roomImg、noteBg 呼叫時依賴 index.html 的 customRoom、CARDS、ncShow。
- mansion.js：豪宅、家具與場景生命週期。地板合款見 floorKey、mergeTileOwnership、styleOwned。f2_30 已併入 f2_17，勿重新上架。
- 切換住宅先看 mansion.js 的 releaseScene、petsSync，普通住宅與店員看 index.html 的 openHome、facStart、facEnd、releaseShopStaff。NPC 動作檔案檢查用 python tools/check_npc.py。
- isle5.js：新版小島地圖。
- dance/index.html：現行舞池尋寶 iframe；舊稱練舞室，仍使用 danceAPI，不可因名稱刪除。danceTop 亦有其他遊戲共用。
- backend/backend.gs：Apps Script 後端；玩家存檔相容性優先。
- assets/：正式素材，包含動態組合路徑與舊玩家持有物。
- tools/：素材原稿、生成腳本及開發工具；mockback.js、seed.js、mhtest/h.js、patch.py 先保留。
- 原稿還原用 python tools/source_archive.py 組名，組名見 --help。淺層副本及測試圖共用說明見 docs/MAINTENANCE_PHASE2.md。
- test/：測試頁及素材，需確認依賴再搬移。
- docs/歷史紀錄.md：按需求查閱，不必整份載入。

## 修改原則
**大掃除規範（島主 12/19 定，優先於本段其他文字）見 CLAUDE.md「大掃除規範」：換新就把舊的整根拔掉，不藏；封存在 archive/ 分支；只有玩家還擁有的物品要留圖片和存檔 ID。**
保留美術、玩法、物價、玩家資料及既有存檔 ID；不得為重構而重寫正常功能。素材刪除前查固定引用、動態引用、舊存檔及測試依賴；查完確定沒用就刪，不因保守而保留。相同 SHA 不代表可直接刪除路徑。正式素材遵循島主現行美術規範。排行榜及身分驗證暫緩至正式上架準備。

場景離開時清除 interval、RAF、事件監聽與不再需要的 DOM；效能調整先測量再比較，不以降低畫質為預設。逐步拆分，每次維持可回退的小 commit。測試指令與備份位置見 docs/MAINTENANCE_PHASE2.md。前端快取版本依現行發布流程更新。測試使用 mock，不寫入正式玩家資料。

後端每次改版須提交完整 backend.gs、保留版本紀錄、交付完整版本 TXT 與部署/回退說明，由島主自行部署。未修改後端不需產生 TXT。

回報實際 commit、測試結果、未測項目及風險；靜態檢查不得稱為真機測試。
