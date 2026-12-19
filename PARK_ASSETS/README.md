# 毛毛公園 2.0 素材（12/19 Claude 整理）

[回企劃](../PARK_REDESIGN.md) · 最新：[圓木樹屋與四格噴泉](v3/README.md)

12/19 島主：第 1、2 批（67cfc01 被刪）救回來，但人物、貓狗不用（沒放回來，要看去 c2c3a5a 歷史）；舊版噴泉（12 格、3 格）不用，只用 v3；高清空景 park-day-2x 只是放大兩倍、沒有比較清楚，沒放回來（要重畫，見 map/重畫高清指令.md）。

遊戲用的圖由 `tools/park2/prep.py` 從這裡切成 `assets/park2/`（新公園試做版 js/park2.js）。

- map/park-day.png：乾淨底圖 1160×1355（新公園座標就用這張的像素）
- main/：服務處 office、菜車 cart、舊貓堡 tower（不用，用 v3）；front/：服務處櫃檯前景 office、長椅前緣 bench（之後坐人用）
- park/：長椅、路燈、垃圾桶、回收桶、立牌、樹樁、失物招領箱、蘋果樹、橘子樹
- pets/：ball、bone、disc、rope（玩具，後三個已上架 z6_69～71）；butterfly、dragonfly、beetle、ladybug、koi、koi2（昆蟲、魚，還沒用）
- quest/：任務候選物（蘑菇已用在公園裝飾）
- v2/parts、v2/sheets：無果樹 tree0/1（已用）、三葉草 three0～2／四葉草 four0～2／草堆 patch0～2（幸運草玩法用）、會飛的昆蟲 butterfly／dragonfly／ladybug 0～2（朝右飛，0→1→2→1 每格 100ms；合在一張的是 sheets/flight）
- fx/shadow：影子（之後毛孩、物件跟著走用）。島主 12/19：公園不做晚上版，夜色、燈光拿掉了
- map/重畫高清指令.md：叫 GPT 重畫高清底圖的指令（交件 map/park-day-hd.png）
- v3/：最新貓跳台 tree＋front＋九個貓位 seats.json、最新噴泉 sheet（4 格）
