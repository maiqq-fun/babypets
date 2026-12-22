# 旅客走路圖重畫（給 GPT 的完整交接）

遊戲「毛很多」，倉庫 maiqq-fun/babypets。先讀根目錄的 CLAUDE.md 和 AGENTS.md，照裡面的規矩做。
這次只重畫 **13 位旅客的走路圖**，每位 4 格，其他圖和功能都不要動，不用改後端。

## 1. 問題在哪
- 走路圖的頭比站著、生氣、哭的時候小一號，身體又太長。旅客一走一停，頭就忽大忽小。
- 第 1 格原本更糟（頭大一到兩成），Claude 先拿掉了，現在第 1 格借用第 3 格，所以兩步都跨同一隻腳。
- 先看 `有問題的圖_一覽.png`，每位的細節看 `參考圖/`（上排是對的比例，下排是現在有問題的走路圖）。

名單：r01 可可、r12 木木叔、r13 阿鐵、r24 辣椒、r28 阿哲、r33 薄荷、r37 糖糖、r44 拿鐵、r45 阿酷、r56 老大、r58 阿汪、r65 美玲、r69 王老師

乾淨的單張原圖在 `assets/npc/<編號>_stand.webp`、`_angry`、`_pet2`、`_trouble`、`_walk2`、`_walk3`。
不要參考 `tools/npcsrc/<編號>.webp`，那是改造型以前的舊樣子，髮型衣服都不一樣。

## 2. 要畫什麼
每位一張圖，**橫排 5 格，從左到右**：
1. **站著**：正面，跟 `<編號>_stand` 一模一樣。只拿來當尺，不會放進遊戲，但一定要有。
2. **走 1**：側面朝右，跨步，靠近我們的那隻腳在前面，另一邊的手往前擺。
3. **走 2**：側面朝右，兩腳併攏經過、身體站直。
4. **走 3**：側面朝右，跨步，換成**遠的那隻腳在前面**，手也跟著換邊。
5. **走 4**：跟走 2 一樣，兩腳併攏經過。

一定要做到：
- 5 格的頭**一樣大**，頭佔全身的比例照「站著」和「生氣」那兩張，不要照現在的走路圖。
- 走路 4 格的頭、帽子、頭髮、臉、角度都一樣，只有手腳在動；頭髮和配件可以有一點點晃。
- 5 格是同一個大小比例、腳踩在同一條水平線上。跨步時身體可以低一點點。
- 髮型、衣服、配件、顏色、可愛 3D 黏土質感都照參考圖，不要改造型。包包、相機這類東西 4 格都在同一邊。
- 表情是平常的樣子，眼睛睜開。

圖的規格：
- PNG、**透明背景**，不要地板、影子、光暈、文字、格線。
- 做不到透明才用純綠 #00FF00。身上有綠色的 r24、r33、r65、r69 一定要透明。
- 人和人之間留空，不能碰在一起；頭髮、腳不能被切到。
- 每個人至少 600 點高，整張大約 3000×800。畫不下就分開畫，再照同一個比例拼成一張。

給畫圖用的英文版（把編號對應的參考圖一起附上）：
> Character sprite sheet, one horizontal row of exactly 5 full-body figures of the SAME character as the reference, transparent background, no shadow, no text. Figure 1: front view standing idle, identical to the reference. Figures 2-5: side view facing RIGHT, walk cycle: (2) contact pose, near leg forward, far arm forward; (3) passing pose, feet together, upright; (4) contact pose, FAR leg forward, near arm forward; (5) passing pose, same as figure 3. Head size must be IDENTICAL in all 5 figures and match the big-head chibi proportion of the standing and angry reference images. Feet on one shared baseline. Same hairstyle, outfit, accessories, colors and soft 3D clay toy look. Clear gaps between figures, nothing cropped.

**先畫 r12 木木叔一位**，跑過下面的檢查、看過動畫沒問題，再畫其他 12 位。

## 3. 畫完放哪裡
`交接區/旅客走路重畫/完成圖/<編號>.png`，例如 `r12.png`。

## 4. 檢查、覆蓋舊圖、改程式（有工具，不用自己手改）
從最新的 main 開新分支，在專案根目錄：
```
pip install pillow numpy scipy
python3 tools/npcsrc/walk_sheet.py r12            # 只檢查，不動遊戲
python3 tools/npcsrc/walk_sheet.py --apply r12    # 過關才上架，可以一次寫好幾位
```
- 檢查會在 完成圖/ 產生 `r12_檢查.png` 和 `r12_動畫.gif`（走兩圈再站著）。**兩個都要用眼睛看**：頭有沒有忽大忽小、走路跟站著是不是同一個人、腳有沒有換、手腳有沒有畫壞、邊緣有沒有髒。
- 寫「不過」就照它說的重畫，不要為了過關去改工具的標準。
- `--apply` 會自動做完這些：
  - 切圖、對齊，蓋掉 `assets/npc/<編號>_walk1～4.webp`，原稿存到 `tools/npcsrc/<編號>_walk.webp`
  - `js/visual-assets.js`：這幾位的第 1 格不再借用第 3 格，走路圖換新網址（玩家才會看到新圖）
  - `js/park.js`：這幾位走路時的身高比例
  - `tools/check_npc.py` 的名單，`index.html` 的版本號
- 一次 `--apply` 會讓版本號加 0.01，所以同一批請寫在同一行指令。

不能跑 Python 的話：只把圖上傳到 完成圖/，不要手改程式，跟島主說「圖好了，叫 Claude 上架」。

## 5. 上線前檢查
```
for f in js/*.js mansion.js isle5.js; do node --check $f || echo 壞了 $f; done
python3 tools/check_npc.py
```
兩個都沒有錯誤才開 PR 合併到 main。純前端，不用島主部署後端。可以分批上線。

## 6. 收尾
- CLAUDE.md「目前狀態」最上面加一行（版本號、換了哪幾位），「島主交代清單」裡這一項寫進度，13 位都好了才打勾。
- 13 位都上線後，刪掉整個 `交接區/旅客走路重畫/`、`tools/npcsrc/fix_walk.py`。
- 用白話中文跟島主說：換了誰、拿掉什麼、還有誰沒畫。附上檢查圖或動畫。
