# 毛毛公園 2.0 ｜ 美術包 01
[第二批新素材與新版三格噴泉，優先使用](v2/README.md)
[圓木樹屋與四格噴泉](v3/README.md)


[回企劃](../PARK_REDESIGN.md) · [高清空景](map/park-day-2x.png) · [座標表](layout.json) · [含水花完整 12 幀](fountain/)

![噴水池](fountain.gif)

靜態直接用 [water03.png](fountain/water03.png)。動畫可直接播放 fountain/ 內的完整幀，或使用下方分層方案，兩者擇一。

preview.png 是日間試排，night-preview.png 是夜色提案。map 內有乾淨底圖及其兩倍插值版。layout.json 的 layers 按繪製順序排列，以原圖左上為原點，單位 px，x y 是素材外框左上角，w h 是顯示寬高。兩倍圖請將四值一起乘二。files 與 dims 收錄全部 54 個基本素材及原尺寸。

- main 四大件保留 627 方形畫布。front 前景和對應主件共用外框。先畫主件再畫角色，最後疊前景。hammock 對應 tower。bench 前緣可只覆蓋兩側扶手以免遮住小腿。
- 貓堡原圖落腳點建議為屋內 (235,222)、高台 (510,211)、左台 (230,407)、吊床 (425,368)、樹洞 (220,526)。依貓體型調整。櫃檯中心 (394,425)。座椅中心 (155,130)。
- fx/water00 到 11 與 fountain 同框，建議每格 80 ms 循環，替換示意圖中的 water03。fountain.gif 僅供預覽。shadow 是可縮放接地影，跟隨物件。夜間先疊 night 再以燈泡為中心疊 glow。
- people 為站姿、推車、步行、坐姿等姿勢示例，未涵蓋各方向連續走路動作。推車與人物分件，反向時一起鏡射。pets 內含貓狗、魚、玩具與昆蟲。quest 為任務候選，未核對遊戲物品 ID。clover 與 lucky 可供三葉草特寫及四葉草目標使用。
- 本包供美術整合測試。座標不含碰撞及點擊區，未在遊戲實機驗收。
