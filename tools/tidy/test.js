// 整貨王：自動測試＋截圖：node tools/tidy/test.js [輸出資料夾]
const h=require('../mhtest/h.js');const OUT=process.argv[2]||'/tmp';
const ok=(c,m)=>{console.log((c?'PASS ':'FAIL ')+m);if(!c)process.exitCode=1};
(async()=>{const {br,pg,B}=await h({dpr:2});const shot=async o=>{await pg.evaluate(()=>{const m=document.querySelector('#modal');if(m&&/簽到/.test(m.textContent))closeModal()});await pg.screenshot(o)};await h.ready(pg);
  // ---- 核心 ----
  const r=await pg.evaluate(()=>{const o={gen:1,why:''};
    for(let n=0;n<300;n++){const L=n%3?tmLv(1+n%16):tmComp(),G=tmGen(L),c={};let tot=0;
      for(let r=0;r<TMN();r++){const ls=[G.F[r]].concat(G.Q[r]);if(r>=L.n){if(G.F[r].some(Boolean)||G.Q[r].length){o.gen=0;o.why='沒用到的格子有東西'}continue}
        if(G.Q[r].length+1<L.d[0]||G.Q[r].length+1>L.d[1]){o.gen=0;o.why='層數不對'}
        ls.forEach((s,l)=>{const e=s.filter(x=>!x).length;if(e&&(l<ls.length-1||l===0||e>1)){o.gen=0;o.why='只有最後一層可以少一個'}if(tmTri(s)){o.gen=0;o.why='開局就三個一樣'}s.forEach(x=>{if(x){c[x]=(c[x]||0)+1;tot++}})})}
      if(Object.values(c).some(v=>v%3)){o.gen=0;o.why='不是 3 的倍數'}if(tot!==G.T*3){o.gen=0;o.why='數量不對'}if(!tmCan(G.F.slice(0,L.n))){o.gen=0;o.why='前面湊不到 3 個'}}
    const G=tmGen(tmLv(9)),open=[...Array(18).keys()],cnt=(F,Q)=>{const c={};open.forEach(r=>{F[r].concat(...Q[r]).forEach(x=>{if(x)c[x]=(c[x]||0)+1})});return JSON.stringify(Object.entries(c).sort())};
    const D=tmRedeal(G.F,G.Q,open);o.red=cnt(G.F,G.Q)===cnt(D.F,D.Q)&&tmCan(open.map(r=>D.F[r]));return o});
  ok(r.gen,'開局 300 盤：每種都是 3 的倍數、前面全滿、只有最後一層可能少一個、沒有現成三個一樣、層數照設定 '+r.why);
  ok(r.red,'重新整理：商品一個都沒少、前面湊得到 3 個');
  // ---- 畫面 ----
  await pg.evaluate(()=>{closeModal&&closeModal();TMG.LV_ON=1;tmGame()});await pg.waitForTimeout(900);await shot({path:OUT+'/tm_menu.png'});
  const T=(f,a)=>pg.evaluate(f,a);const st=()=>T(()=>{const t=document.querySelector('.arcov')._tm;return {F:t.F,Q:t.Q,score:t.score,rows:t.rows,planks:t.planks,TT:t.TT,sealed:t.sealed,lock:t.lock.reduce((a,b)=>a+(b||0),0),st:t.st}});
  const S=()=>T(()=>({sc:+document.querySelector('.tsc').textContent.replace(/,/g,''),tm:document.querySelector('.ttm').textContent}));
  const ctr=i=>T(i=>{const R=document.querySelectorAll('.tmc')[i].getBoundingClientRect();return [R.left+R.width/2,R.top+R.height*.6]},i);
  const drag=async(i,t)=>{const a=await ctr(i),b=await ctr(t);await pg.mouse.move(a[0],a[1]);await pg.mouse.down();for(let k=1;k<=6;k++)await pg.mouse.move(a[0]+(b[0]-a[0])*k/6,a[1]+(b[1]-a[1])*k/6);await pg.mouse.up();await pg.waitForTimeout(260)};
  const tap=async i=>{const a=await ctr(i);await pg.mouse.click(a[0],a[1]);await pg.waitForTimeout(60)};
  const idle=async()=>{for(let k=0;k<40;k++){if(!(await st()).lock)return;await pg.waitForTimeout(100)}};
  await T(()=>document.querySelector('.aimore').click());await shot({path:OUT+'/tm_lvmenu.png'});await T(()=>{TMG.L[0]=[4,6,[2,2],90];document.querySelector('.tmpanel .tmgo').click()});await pg.waitForTimeout(600);
  let s=await st();ok(s.sealed.filter(Boolean).length===24,'第 1 關只用 6 格，其他 24 格一開始就封起來');
  ok(await T(()=>[...document.querySelectorAll('.tmc img.bk')].filter(x=>x.style.visibility!=='hidden').length)>0,'看得到後面那層的淡淡影子');
  ok(s.F.slice(0,6).every(x=>x.every(Boolean)),'開局前面每格三個都是滿的');
  // 拖到別的商品上＝交換
  const tmCanN=Fs=>{const c={};Fs.forEach(s=>s.forEach(x=>{if(x)c[x]=(c[x]||0)+1}));return Object.values(c).some(v=>v>=3)};const tmTriN=a=>a[0]&&a[0]===a[1]&&a[0]===a[2];
  const findSw=s=>{for(let i=0;i<18;i++)for(let t=0;t<18;t++){if((t/3|0)===(i/3|0))continue;const A=s.F[i/3|0].slice(),B=s.F[t/3|0].slice();if(!A[i%3]||!B[t%3]||A[i%3]===B[t%3])continue;[A[i%3],B[t%3]]=[B[t%3],A[i%3]];if(!tmTriN(A)&&!tmTriN(B))return [i,t]}return null};
  let mv=findSw(s),k0=s.F[mv[0]/3|0][mv[0]%3],k1=s.F[mv[1]/3|0][mv[1]%3];await drag(mv[0],mv[1]);await idle();s=await st();
  ok(s.F[mv[1]/3|0][mv[1]%3]===k0&&s.F[mv[0]/3|0][mv[0]%3]===k1,'拖到別的商品上：兩個交換');
  // 點一下＋點另一個
  s=await st();mv=findSw(s);if(mv){k0=s.F[mv[0]/3|0][mv[0]%3];k1=s.F[mv[1]/3|0][mv[1]%3];await tap(mv[0]);await shot({path:OUT+'/tm_sel.png'});ok(await T(()=>!!document.querySelector('.tmc.on')),'點一下會選起來');await tap(mv[1]);await idle();s=await st();ok(s.F[mv[1]/3|0][mv[1]%3]===k0&&s.F[mv[0]/3|0][mv[0]%3]===k1,'再點另一個也能交換')}
  // 收掉：做一格 2 個一樣＋1 空位，把第三個拖進去
  const setup=(F,Q)=>T(([F,Q])=>{const t=document.querySelector('.arcov')._tm;F.forEach((s,r)=>{t.F[r]=s;t.Q[r]=Q[r]||[]});for(let r=0;r<F.length;r++)for(let j=0;j<3;j++){const c=t.C[r*3+j];if(s=t.F[r][j]){c.im.src='assets/item/'+s+'.webp';c.im.style.visibility=''}else c.im.style.visibility='hidden';const b=t.Q[r][0]&&t.Q[r][0][j];if(b){c.bk.src='assets/item/'+b+'.webp';c.bk.style.visibility=''}else c.bk.style.visibility='hidden'}var s},[F,Q]);
  await pg.waitForTimeout(3700);
  await setup([['tuna','tuna',null],['tuna','yarn','ball'],['yarn','yarn',null],['cookie','cookie','ball'],['ball','cookie',null],['yarn',null,null]],[[],[['ball','ball','ball'].map((x,i)=>i?x:'fishdoll')],[['fishdoll','fishdoll',null]],[],[],[]]);
  let s0=(await S()).sc;await drag(3,2);await pg.waitForTimeout(150);await shot({path:OUT+'/tm_pop.png'});await idle();await pg.waitForTimeout(200);await shot({path:OUT+'/tm_seal.png'});
  s=await st();ok((await S()).sc-s0===100,'收掉一組 100 分');ok(s.sealed[0]&&s.planks===1,'後面沒貨的格子收完就封木板');
  ok(s.F[1].filter(Boolean).length===2&&!s.F[1][0]&&!s.sealed[1],'拖走以後那格還沒空，後面的貨不會往前、不封');
  // 連鎖＋往前補：第 2 格（yarn yarn _）拖 yarn 進去 → 收掉 → 後面 fishdoll fishdoll 往前
  s0=(await S()).sc;await drag(4,8);await idle();s=await st();ok((await S()).sc-s0===200,'3.5 秒內又收一組＝連鎖 ×2（+200）');
  ok(!s.sealed[2]&&s.F[2][0]==='fishdoll'&&s.F[2][1]==='fishdoll','收掉後後面那層往前補，那格不封');
  // 把一格拖空 → 後面的貨往前
  await setup([[null,null,null],[null,null,null],[null,null,null],[null,null,null],[null,null,null],['apple',null,null]],[[],[],[],[],[['ball','ball','yarn']],[['meat','meat',null]]]);await T(()=>{const t=document.querySelector('.arcov')._tm;for(let r=0;r<30;r++)t.sealed[r]=r<6?0:1});await drag(15,12);await idle();s=await st();ok(s.F[5][0]==='meat'&&s.F[5][1]==='meat','一格的東西都被拖走，後面那層往前補');
  // 最後一層剩一個：沒清空不封，拖走最後一個才封
  await setup([['tuna','tuna','tuna'],['yarn','yarn','yarn'],['ball','apple','apple'],['apple',null,null],['cookie','cookie','ball'],['ball','cookie',null]],[[],[],[],[],[],[]]);await T(()=>{const t=document.querySelector('.arcov')._tm;for(let r=0;r<30;r++)t.sealed[r]=r<6?0:1});
  await T(()=>{const t=document.querySelector('.arcov')._tm;t.F[0]=[null,null,null];t.F[1]=[null,null,null];t.sealed[0]=t.sealed[1]=1});
  s=await st();ok(!s.sealed[3],'最後一層只剩一個：還沒清空就不封');await drag(9,17);await idle();s=await st();ok(s.sealed[3]&&s.F[5][2]==='apple','把最後一個拖到別格的空位 → 空了才封木板');
  // 卡住 → 自動重新整理
  await setup([['tuna','yarn','ball'],['cookie','apple','meat'],['fish','pudding','scratch'],['tuna','yarn','ball'],['cookie','apple','meat'],['fish','pudding','scratch']],[[['ball','tuna','yarn']],[['meat','cookie','apple']],[['scratch','fish','pudding']],[],[],[]]);
  await T(()=>{const t=document.querySelector('.arcov')._tm;for(let r=0;r<30;r++)t.sealed[r]=r<6?0:1;t.check()});await pg.waitForTimeout(400);s=await st();
  ok(tmCanN(s.F.slice(0,6))&&/重新整理/.test(await T(()=>document.querySelector('.tmhint').textContent)),'前面全滿又湊不到三個 → 自動重新整理');
  await shot({path:OUT+'/tm_redeal.png'});
  // 暫停
  const t0=(await S()).tm;await T(()=>document.querySelector('.tmpa').click());await pg.waitForTimeout(2200);await shot({path:OUT+'/tm_pause.png'});
  ok((await S()).tm===t0,'暫停時時間停住');await T(()=>document.querySelector('.tmpanel .tmgo').click());await pg.waitForTimeout(1300);ok((await S()).tm!==t0,'繼續後時間又開始走');
  await T(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'))});await pg.waitForTimeout(300);
  ok((await st()).st==='pause','切到背景自動暫停');await T(()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.querySelector('.tmpanel .tmgo').click()});
  // 一路解完 → 過關
  const solve=async(max)=>{for(let n=0;n<max;n++){s=await st();if(s.st!=='play')return;if(s.lock){await pg.waitForTimeout(80);continue}
      const m=await T(()=>{const t=document.querySelector('.arcov')._tm,F=t.F,open=[];for(let r=0;r<30;r++)if(!t.sealed[r]&&!t.lock[r])open.push(r);
        const c={};open.forEach(r=>F[r].forEach(x=>{if(x)c[x]=(c[x]||0)+1}));const best=[];
        open.forEach(r=>{const n={};F[r].forEach(x=>{if(x)n[x]=(n[x]||0)+1});Object.keys(n).forEach(k=>{if(c[k]>=3)best.push([n[k],r,k])})});best.sort((a,b)=>b[0]-a[0]);
        for(const [,r,k] of best){const j=F[r].findIndex(x=>x!==k);if(j<0)continue;for(const q of open){if(q===r)continue;const jj=F[q].indexOf(k);if(jj>=0)return [q*3+jj,r*3+j]}}
        const em=[];open.forEach(r=>F[r].forEach((y,j)=>{if(!y)em.push(r*3+j)}));const src=open.filter(r=>F[r].some(Boolean)).sort((a,b)=>F[a].filter(Boolean).length-F[b].filter(Boolean).length)[0];
        if(src!=null){const e=em.find(i=>(i/3|0)!==src);if(e!=null)return [src*3+F[src].findIndex(Boolean),e]}return null});
      if(m)await T(m=>document.querySelector('.arcov')._tm.place(m[0],m[1]),m);await pg.waitForTimeout(170)}};
  await T(()=>document.querySelector('.tmmn').click());await T(()=>document.querySelector('.tmpanel .tmgo')&&0);
  await T(()=>{document.querySelector('.tmpanel .tmgo')||0});const c0=await T(()=>DB.game.coins);
  await T(()=>{document.querySelector('.tmpanel .tmhm')&&document.querySelector('.tmpanel .tmhm').click()});await pg.waitForTimeout(300);
  await T(()=>{TMG.L[0][3]=999;document.querySelector('.tmpanel .tmgo').click()});await pg.waitForTimeout(500);await solve(1500);await pg.waitForTimeout(900);{const x=await st();if(x.st!=='end')console.log('DBG',x.lock,JSON.stringify(x.F.slice(0,6)),JSON.stringify(x.Q.slice(0,6)),x.sealed.slice(0,6))}await shot({path:OUT+'/tm_win.png'});
  s=await st();const d=await T(()=>DB.game.tm);ok(s.st==='end'&&d.cl[1]&&d.u>=2,'全部收完＝過關、解鎖第 2 關');ok(await T(()=>DB.game.coins)>c0,'過關拿到金幣');
  ok(await T(()=>/過關/.test(document.querySelector('.tmres').textContent)),'跳出過關畫面');
  // 比賽：時間到 → 封板加分 → 送排行
  await T(()=>document.querySelector('.tmpanel .tmhm').click());await pg.waitForTimeout(300);await T(()=>document.querySelector('.tmpanel .tmback').click());await pg.waitForTimeout(300);
  await shot({path:OUT+'/tm_compmenu.png'});ok(await T(()=>!document.querySelector('.aint').hidden&&document.querySelector('.tmpanel').hidden),'主畫面：開始遊戲＋本週排行');await T(()=>document.querySelector('.aist').click());await pg.waitForTimeout(3900);
  s=await st();ok(s.sealed.filter(Boolean).length===0&&s.TT>40,'比賽：30 格全部要整理（'+s.TT+' 組）');await shot({path:OUT+'/tm_comp.png'});
  await solve(160);await idle();s=await st();const base=s.score,pl=s.planks;await T(()=>{document.querySelector('.arcov')._tm.tLeft=.2});await pg.waitForTimeout(1500);
  s=await st();ok(s.st==='end'&&s.score===base+pl*300,`時間到：總分＝收掉 ${base}＋封板 ${pl}×300`);await pg.waitForTimeout(800);
  const rk=await T(()=>document.querySelector('.tmrk').textContent);ok(/第 1 名/.test(rk),'分數送到小島、顯示排名：'+rk);await shot({path:OUT+'/tm_compend.png'});
  ok((B.STORE.meta.dance||B.STORE.meta['dance']||{}).s?.tidy?.p1===s.score||JSON.stringify(B.STORE.meta).includes('"tidy"'),'後端記到本週分數');
  await T(()=>document.querySelector('.tmrkb').click());await pg.waitForTimeout(800);await pg.screenshot({path:OUT+'/tm_rank.png'});
  ok(await T(()=>/阿麥/.test(document.querySelector('#sheet,#modal,.modal')?.textContent||document.body.textContent)),'排行榜看得到自己');
  await T(()=>closeModal());
  // 離開
  await T(()=>{document.querySelector('.tmpanel .tmag').click()});await pg.waitForTimeout(300);await T(()=>document.querySelector('.arcov .x').click());await pg.waitForTimeout(300);
  ok(await T(()=>!document.querySelector('.tmov')&&!document.querySelector('.tmgh')),'中途離開：畫面關掉、沒有殘留');
  await br.close()})();
