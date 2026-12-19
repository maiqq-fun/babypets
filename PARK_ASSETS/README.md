# 毛毛公園 2.0 素材（12/19 Claude 整理）

[回企劃](../PARK_REDESIGN.md) · 最新：[圓木樹屋與四格噴泉](v3/README.md)

12/19 島主：第 1、2 批（67cfc01 被刪）救回來，但人物、貓狗不用（沒放回來，要看去 c2c3a5a 歷史）；舊版噴泉（12 格、3 格）不用，只用 v3；高清空景 park-day-2x 只是放大兩倍、沒有比較清楚，沒放回來（12/19 已重畫成 map/park-day-hd.png）。

遊戲用的圖由 `tools/park2/prep.py` 從這裡切成 `assets/park2/`（新公園試做版 js/park2.js）。

- map/park-day-hd.png：乾淨底圖高清版 2320×2710（12/19 GPT 重畫，跟舊的 1160×1355 位置完全對齊；新公園座標仍照 1160×1355 算，舊底圖已刪）
- main/：服務處 office、菜車 cart、舊貓堡 tower（不用，用 v3）；front/：服務處櫃檯前景 office、長椅前緣 bench（之後坐人用）
- park/：長椅、路燈、垃圾桶、回收桶、立牌、樹樁、失物招領箱、蘋果樹、橘子樹
- pets/：ball、bone、disc、rope（玩具，後三個已上架 z6_69～71）；butterfly、dragonfly、beetle、ladybug、koi、koi2（昆蟲、魚，還沒用）
- quest/：任務候選物（蘑菇已用在公園裝飾）
- v2/parts、v2/sheets：無果樹 tree0/1（已用）、三葉草 three0～2／四葉草 four0～2／草堆 patch0～2（幸運草玩法用）、會飛的昆蟲 butterfly／dragonfly／ladybug 0～2（朝右飛，0→1→2→1 每格 100ms；合在一張的是 sheets/flight）
- fx/shadow：影子（之後毛孩、物件跟著走用）。島主 12/19：公園不做晚上版，夜色、燈光拿掉了
- v3/：最新貓跳台 tree＋front＋九個貓位 seats.json、最新噴泉 sheet（4 格）

## fountain/（12/19 噴水池重做）
- `噴水池重畫指令.md`：給 GPT 的指令；`plaza_ref.png`：廣場那一塊的參考圖
- GPT 會上傳 `fountain_sheet.png`（透明、橫排 4 格、每格 640×640），到了再換進 assets/park2/fountain.webp
