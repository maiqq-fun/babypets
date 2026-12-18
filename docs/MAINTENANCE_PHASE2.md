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

## 測試門檻（尚未執行）
使用 mock 後端及 iPhone viewport，重複進出豪宅 20 次，確認 interval/RAF 數量回到基準；小島縮放、滑動、切換日夜及進出房屋，量測 frame time、長任務、圖片載入與記憶體。對照 main 同一裝置同一場景，確認視覺及互動一致。不得用正式玩家資料做寫入測試。
