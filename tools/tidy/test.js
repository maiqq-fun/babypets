// 整理毛毛櫃：自動測試＋截圖：node tools/tidy/test.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
const tmRows=b=>[0,1,2,3,4].filter(r=>b[3*r]===b[3*r+1]&&b[3*r]===b[3*r+2]);
const ok=(c,m)=>console.log((c?'PASS ':'FAIL ')+m);
(async()=>{const {br,pg}=await h({dpr:2});await h.ready(pg);
  // 1～3 核心邏輯
  const r=await pg.evaluate(()=>{const o={};
    o.row=JSON.stringify(tmRows(['a','a','a','b','c','b','c','c','c','a','b','a','d','d','e']))==='[0,2]';
    o.cross=tmRows(['a','b','c','a','b','c','a','b','c','a','b','c','a','b','c']).length===0;
    let good=1;for(let n=0;n<300;n++){const L=tmLv(1+n%14),G=tmGen(L),b=G.board();if(tmRows(b).length||!tmOne(b)||b.some(x=>!TMG.K.slice(0,L.k).includes(x)))good=0}o.gen=!!good;
    const L12=tmLv(12),G=tmGen(L12),seen={};let worst=0,miss={};TMG.K.slice(0,L12.k).forEach(k=>miss[k]=0);
    TMG.W={tuna:50};for(let i=0;i<3000;i++){const k=G.one();Object.keys(miss).forEach(x=>{miss[x]=x===k?0:miss[x]+1;worst=Math.max(worst,miss[x])})}TMG.W={};o.starve=worst<=L12.k*(TMG.STARVE+1);o.worst=worst;return o});
  ok(r.row,'同一格三個一樣才消除（第 1、3 格）');ok(r.cross,'不同格一樣的不會消');ok(r.gen,'開局沒有現成的、至少一組換一次能消（300 盤）');ok(r.starve,'機率偏一邊時其他商品也不會太久沒出現（最久 '+r.worst+' 次）');
  await pg.evaluate(()=>{closeModal&&closeModal();tmGame()});await pg.waitForTimeout(900);
  await pg.screenshot({path:OUT+'/tm_menu.png'});
  const B=()=>pg.evaluate(()=>[...document.querySelectorAll('.tmc img')].map(i=>(i.getAttribute('src')||'').replace(/^.*item_|\.webp.*$/g,'')));
  const S=()=>pg.evaluate(()=>({sc:+document.querySelector('.tsc').textContent.replace(/,/g,''),tm:document.querySelector('.ttm').textContent,gv:document.querySelector('.tgv').textContent}));
  const tap=i=>pg.evaluate(i=>document.querySelectorAll('.tmc')[i].dispatchEvent(new PointerEvent('pointerdown',{bubbles:true})),i);
  await pg.evaluate(()=>{TMG.L[0][3]=1e5;document.querySelector('.tmpanel .tmgo').click()});await pg.waitForTimeout(500);
  let b=await B();const mv=await pg.evaluate(b=>tmOne(b),b);
  await tap(mv[0]);await pg.waitForTimeout(150);await pg.screenshot({path:OUT+'/tm_sel.png'});
  await tap(mv[1]);await pg.waitForTimeout(120);await tap(0);await tap(1);   // 動畫中亂點不會壞
  await pg.waitForTimeout(260);await pg.screenshot({path:OUT+'/tm_pop.png'});await pg.waitForTimeout(1200);
  let s=await S();ok(s.sc>=100,'交換後消除得分 '+s.sc);
  b=await B();ok(b.every(x=>x)&&b.length===90,'補貨後 90 個位置都有東西');ok((await pg.evaluate(b=>tmRows(b).length,b))===0,'連鎖跑完沒有留著可以消的格');
  // 不相鄰、跨層交換（沒有配對也保留）
  b=await B();let i=-1,j=-1;for(let x=0;x<3&&i<0;x++)for(let y=12;y<15;y++)if(b[x]!==b[y]){const t=b.slice();[t[x],t[y]]=[t[y],t[x]];if(!tmRows(t).length){i=x;j=y;break}}
  if(i>=0){const before=[b[i],b[j]];await tap(i);await tap(j);await pg.waitForTimeout(500);const a=await B();ok(a[i]===before[1]&&a[j]===before[0],'第 1 格和第 5 格交換成功、沒配對也保留')}
  // 點同一個取消
  await tap(4);await tap(4);ok(!(await pg.evaluate(()=>document.querySelector('.tmc.on'))),'再點一次取消選取');
  // 連鎖：補貨全部變罐頭
  const s0=(await S()).sc;b=await B();const mv2=await pg.evaluate(b=>tmOne(b),b);
  if(mv2){await pg.evaluate(()=>TMG.W={tuna:1e6});await tap(mv2[0]);await tap(mv2[1]);await pg.waitForTimeout(400);await pg.screenshot({path:OUT+'/tm_combo.png'});await pg.waitForTimeout(3500);await pg.evaluate(()=>TMG.W={});
    const s1=(await S()).sc;ok(s1-s0>=100+200,'連鎖倍率有算（這次 +'+(s1-s0)+'）')}
  // 暫停
  const t0=(await S()).tm;await pg.evaluate(()=>document.querySelector('.tmpa').click());await pg.waitForTimeout(2200);await pg.screenshot({path:OUT+'/tm_pause.png'});
  ok((await S()).tm===t0,'暫停時時間停住 '+t0);await pg.evaluate(()=>document.querySelector('.tmpanel .tmgo').click());await pg.waitForTimeout(1300);ok((await S()).tm!==t0,'繼續後時間又開始走');
  // 切到背景自動暫停
  await pg.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});await pg.waitForTimeout(300);
  ok(await pg.evaluate(()=>!document.querySelector('.tmpanel').hidden),'切到別的畫面自動暫停');await pg.evaluate(()=>{delete document.hidden;document.querySelector('.tmpanel .tmgo').click()});
  // 時間到＝失敗
  await pg.evaluate(()=>{TMG.L[0][1]=2;document.querySelector('.tmmn').click()});await pg.waitForTimeout(200);await pg.evaluate(()=>document.querySelector('.tmpanel .tmhm').click());await pg.waitForTimeout(200);
  const c0=await pg.evaluate(()=>DB.game.coins);await pg.evaluate(()=>document.querySelector('.tmpanel .tmgo').click());await pg.waitForTimeout(2800);
  await pg.screenshot({path:OUT+'/tm_lose.png'});ok(await pg.evaluate(()=>/時間到/.test(document.querySelector('.tmpanel').textContent)),'時間歸零判定失敗');
  ok((await pg.evaluate(()=>DB.game.coins))===c0,'失敗沒有獎勵、也不扣錢');ok((await pg.evaluate(()=>tmD().u))===1,'失敗不解鎖下一關');
  // 過關＋獎勵＋解鎖、不重複領
  await pg.evaluate(()=>{TMG.L[0][1]=90;TMG.L[0][3]=100;document.querySelector('.tmpanel .tmrs').click()});await pg.waitForTimeout(400);
  b=await B();const mv3=await pg.evaluate(b=>tmOne(b),b);await tap(mv3[0]);await tap(mv3[1]);await pg.waitForTimeout(3000);
  await pg.screenshot({path:OUT+'/tm_win.png'});const c1=await pg.evaluate(()=>DB.game.coins),sc=(await S()).sc,want=await pg.evaluate(sc=>TMG.rw(1,sc,true,true),sc);
  ok(c1-c0===want,'第一次過關拿到 🪙'+(c1-c0)+'（應該 '+want+'）');ok((await pg.evaluate(()=>tmD().u))===2,'過關解鎖第 2 關');
  await pg.waitForTimeout(1500);ok((await pg.evaluate(()=>DB.game.coins))===c1,'同一局不會領第二次');
  const d=await pg.evaluate(()=>tmD());ok(d.n===2&&d.b[1]>=100&&d.hi>=100&&d.rows>=1&&d.last.length===2,'紀錄有存：場次 '+d.n+'、最高 '+d.hi+'、累計 '+d.rows+' 格');
  await pg.evaluate(()=>document.querySelector('.tmpanel .tmnx').click());await pg.waitForTimeout(400);ok((await pg.evaluate(()=>document.querySelector('.tlv').textContent))==='2','下一關按鈕到第 2 關');
  await pg.screenshot({path:OUT+'/tm_lv2.png'});
  await pg.evaluate(()=>document.querySelector('.arcov .x').click());await pg.waitForTimeout(300);ok(!(await pg.evaluate(()=>document.querySelector('.tmov'))),'離開回遊樂場');
  await br.close()})();
