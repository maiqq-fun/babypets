// 毛很多｜毛起來吃
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🍖 毛起來吃（v7.06）：照 airybrie 的玩法——左右移動自己的毛孩接零食、躲便便，接到技能道具有特殊效果；被便便砸到就結束 =================
// 素材 assets/catch/（tools/catch/cut2.py），背景 bg.webp（tools/catch/src/bg.png 縮寬 720）。設定都在 CT
const CT={cost:100,mode:'catch',PZ:[2000,5000],   // PZ＝獎品等級 1、2 的分數門檻
  S:[['bone',10],['fish',10],['stick',15],['can_b',15],['can_y',20],['bag',20]],   // 零食、分數
  SP:['coins','chest','star','rain','magnet','gheart','poorain'],GLOW:['star','rain','magnet','gheart','poorain'],   // 技能道具；GLOW＝偶爾會變成大顆（效果 10 秒）
  P:[['poo1',.75,1.12],['poo2',.92,.92],['poo3',1.08,.78]],   // 便便 [圖, 大小, 速度]
  GIANT:2.2,CHEST:1.6,BIGP:1.8,GSLOW:.6,BSLOW:.7,BIGPC:.1,GSPC:.25,CALM:[30,7,.7,.5]};   // 喘息期：每 30 秒、7 秒、速度 7 成、便便機率減半
function catchHelp(){const c=k=>'assets/catch/'+k+'.webp',N={bone:'骨頭',fish:'小魚',stick:'肉條',can_b:'藍罐頭',can_y:'黃罐頭',bag:'零食包'};
  ghOpen('毛起來吃・遊戲說明','<div class="ght">零食</div>'+ghG(CT.S.map(([k,v])=>[c(k),N[k],`+${v} 分`]))+'<div class="ght">寶物</div>'+ghR([[c('coins'),'錢袋','<b>+500 分</b>'],[c('chest'),'寶箱','<b>+1000 分</b>'],[c('star'),'彩虹星星','<b>5 秒</b>內分數變 <b>10 倍</b>'],[c('rain'),'零食雨','<b>5 秒</b>內只掉零食'],[c('magnet'),'磁鐵','<b>5 秒</b>內零食自己飛來'],[c('gheart'),'金色愛心','<b>5 秒</b>內不怕便便'],[c('heart'),'紅色愛心','擋一次便便，最多 3 個']])
    +'<div class="ght">小心</div>'+ghR([[c('poo1'),'便便','<b class="r">碰到就結束</b>'],[c('poorain'),'便便雨','<b class="r">5 秒內全是便便</b>']])+'<p class="lead" style="font-size:12px;margin-top:12px">掉下來特別大顆的，時間加倍變 10 秒</p>')}
function catchGame(){const {ov,upd}=arcOv('<img class="mic" src="assets/arcade/arcic_catch.webp" alt="">毛起來吃');ov.classList.add('ctov');
  const ci=k=>'assets/catch/'+k+'.webp',pick=L=>L[Math.floor(Math.random()*L.length)];
  CT.S.map(x=>x[0]).concat(CT.SP,CT.P.map(x=>x[0]),['heart','shield']).forEach(k=>{const i=new Image();i.src=ci(k)});
  ov.insertAdjacentHTML('beforeend',`<div class="ctst"><div class="ctit"></div><div class="ctpl"><img class="ctpb" alt=""><img class="ctsh" src="${ci('shield')}" alt="" hidden></div>
    <div class="cthud"><span class="cttm">0:00</span><b class="ctsc"><i class="pop" data-t="0">0</i></b><span class="ctlv"></span></div><div class="ctcb" hidden></div><div class="ctnt"></div><div class="cttt"></div>
    <button class="ctpa" hidden>暫停</button><div class="ctpz" hidden><div class="ctpzc"><b>暫停中</b><button class="arcbig ctgo">繼續</button></div></div></div>`);
  const q=s=>ov.querySelector(s),st=q('.ctst'),itL=q('.ctit'),pl=q('.ctpl'),pb=q('.ctpb'),sh=q('.ctsh'),scE=q('.ctsc'),tmE=q('.cttm'),lvE=q('.ctlv'),cbE=q('.ctcb'),ntE=q('.ctnt'),ttE=q('.cttt'),paB=q('.ctpa'),pzE=q('.ctpz');
  // 接零食的毛孩：自己家的毛孩選一隻（DB.game.ccp 記住），沒有毛孩就用小貓
  const myPs=()=>{const h=DB.me&&DB.me.houseId;return h?petsOf(h):[]},curP=()=>{const L=myPs();return L.find(p=>p.id===DB.game.ccp)||L[0]||null};
  const setPet=()=>{const p=curP();pb.src=p?petBody(p):defBody('貓');pb.onerror=()=>{pb.onerror=null;pb.src=defBody(p?p.species:'貓')}};setPet();
  // 選毛孩（格鬥遊戲那種）：中間大、兩邊小，左右箭頭或手指左右滑
  const bodyOf=p=>p?petBody(p):defBody('貓');
  const exTxt=()=>{const L=myPs(),c=curP(),n=L.length;if(!n)return `<div class="ctsel one"><div class="ctstg"><div class="ctpc" style="--d:0"><img src="${defBody('貓')}" alt=""></div></div><div class="ctnm"><b>小貓</b><small>還沒有毛孩，先請小貓幫忙</small></div></div>`;
    return `<div class="ctsel${n<2?' one':''}"><div class="ctlb">選擇毛孩</div><div class="ctstg">${L.map((p,i)=>`<div class="ctpc" data-i="${i}"><img src="${bodyOf(p)}" alt="" onerror="this.onerror=null;this.src='${defBody(p.species)}'"></div>`).join('')}</div>${n>1?'<button class="ctar l" aria-label="上一隻"></button><button class="ctar r" aria-label="下一隻"></button>':''}<div class="ctnm"><b>${esc(c.name)}</b>${n>1?`<small>${L.indexOf(c)+1} / ${n}</small>`:''}</div></div>`};
  const selBind=()=>{const box=IN.el.querySelector('.ctsel');if(!box||box.classList.contains('one')&&!myPs().length)return;const L=myPs(),n=L.length;
    const lay=()=>{const c=L.indexOf(curP());box.querySelectorAll('.ctpc').forEach(e=>{let d=+e.dataset.i-c;if(n>2){if(d>n/2)d-=n;if(d<-n/2)d+=n}e.style.setProperty('--d',d);e.classList.toggle('on',d===0);e.classList.toggle('far',Math.abs(d)>1)});
      const c2=curP(),nm=box.querySelector('.ctnm');nm.innerHTML=`<b>${esc(c2.name)}</b>${n>1?`<small>${L.indexOf(c2)+1} / ${n}</small>`:''}`};
    const step=s=>{if(n<2)return;let i=L.indexOf(curP())+s;if(n>2)i=(i+n)%n;else i=Math.max(0,Math.min(n-1,i));if(L[i]===curP())return;DB.game.ccp=L[i].id;save();setPet();lay();sfx&&sfx('click')};
    lay();if(n<2)return;box.querySelector('.ctar.l').onclick=()=>step(-1);box.querySelector('.ctar.r').onclick=()=>step(1);
    box.querySelectorAll('.ctpc').forEach(e=>e.onclick=()=>{const d=+e.style.getPropertyValue('--d');if(d)step(d)});
    let sx=null;box.addEventListener('pointerdown',e=>{sx=e.clientX});box.addEventListener('pointerup',e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>30)step(dx<0?1:-1)})};
  const IN=arcIntro(ov,{name:'毛起來吃',ic:'assets/arcade/arc_catch.webp',cost:`一局 🪙${CT.cost}`,how:['手指<b class="t">左右拖</b>，接住掉下來的零食','碰到<b class="r">便便</b>就結束，快躲開','<b class="r">紅色愛心</b>可以擋一次便便','撿到<b class="o">寶物</b>會有特殊效果','掉得越來越快，每局都有獎品'],ac:'catch',
    prize:'比這週最高分・前三名 🪙1000／750／500',start:()=>go(),rank:()=>gRank(CT.mode,'毛起來吃','分'),more:'遊戲說明',moreFn:catchHelp});const inShow=r=>{IN.show((r?`<div class="ctres">${r}</div>`:'')+exTxt());selBind()};inShow();
  let objs=[],pool={},run=false,over=false,paused=false,raf=0,last=0,el=0,score=0,combo=0,lives=0,inv=0,X10=0,RAIN=0,PR=0,MAG=0,GRD=0,spT=0,spS=8,gT=20,hT=18,lastSp='',calm=false,cm=1,px=.5,dir=1,W=0,H=0,SL=0,pw=0,ptop=0,pbot=0,N=60,ttT=0;
  const fmt=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0');
  const metrics=()=>{const r=st.getBoundingClientRect();if(!r.width)return;W=st.clientWidth;H=st.clientHeight;SL=r.left;const p=pl.getBoundingClientRect();pw=p.width;ptop=p.top-r.top;pbot=p.bottom-r.top;N=Math.max(44,Math.min(96,W*.17));setP(px)};
  const RO=window.ResizeObserver?new ResizeObserver(metrics):null;if(RO)RO.observe(st);
  function setP(x){const o=px;px=Math.max(.07,Math.min(.93,x));if(Math.abs(px-o)>.004)dir=px>o?1:-1;pl.style.transform=`translate3d(${px*W-pw/2}px,0,0)`;pb.style.transform=dir<0?'scaleX(-1)':''}
  const take=k=>{const p=pool[k];let e=p&&p.pop();if(!e){e=document.createElement('img');e.className='ctf';e.alt='';e.draggable=false;e.src=ci(k);e._k=k;itL.appendChild(e)}e.style.visibility='visible';return e};
  const drop=e=>{if(!e)return;e.style.visibility='hidden';e.style.transform='translate3d(0,-9999px,0)';e.classList.remove('gi');(pool[e._k]||(pool[e._k]=[])).push(e)};
  const clean=()=>{objs.forEach(o=>drop(o.e));objs=[]};
  const lvs=()=>{lvE.innerHTML=Array.from({length:lives},()=>`<img src="${ci('heart')}" alt="">`).join('')};
  const cmb=()=>{if(combo<2){cbE.hidden=true;return}cbE.innerHTML=`<small>${popT('COMBO')}</small>${popT(combo)}`;cbE.classList.remove('c1','c2','c3');if(combo>=10)cbE.classList.add(combo>=50?'c3':combo>=25?'c2':'c1');cbE.hidden=false;cbE.classList.remove('pp');void cbE.offsetWidth;cbE.classList.add('pp')};
  let nQ=[],nOn=0;const note=t=>{nQ.push(t);if(nQ.length>3)nQ.shift();if(!nOn)nNext()};
  function nNext(){if(!nQ.length){nOn=0;ntE.classList.remove('on');return}nOn=1;ntE.innerHTML=popT(nQ.shift());ntE.classList.remove('on');void ntE.offsetWidth;ntE.classList.add('on');setTimeout(nNext,nQ.length?1300:2200)}
  const tip=(t,big)=>{ttE.innerHTML=popT(t);ttE.className='cttt on'+(big?' big':'');clearTimeout(ttT);ttT=setTimeout(()=>{ttE.className='cttt'},900)};
  const add=n=>{score+=n;scE.innerHTML=popT(score.toLocaleString())};
  const guard=on=>{sh.hidden=!on;sh.classList.remove('warn')};
  function act(k,big){const d=big?10:5;
    if(k==='coins'){add(500);note('錢袋 +500');sfx('bonus')}
    else if(k==='chest'){add(1000);note('寶箱 +1000');sfx('bonus')}
    else if(k==='star'){X10=d;note(`彩虹星星：10 倍得分 ${d} 秒`);sfx('power')}
    else if(k==='rain'){RAIN=d;note(big?'超級零食雨！':'零食雨！');sfx('power')}
    else if(k==='magnet'){MAG=d;pl.classList.add('mag');note(`磁鐵：零食飛過來 ${d} 秒`);sfx('power')}
    else if(k==='gheart'){GRD=d;guard(1);note(`金色愛心：不怕便便 ${d} 秒`);sfx('power')}
    else if(k==='heart'){lives=Math.min(3,lives+1);lvs();note('紅色愛心 +1：擋一次便便');sfx('power')}
    else if(k==='poorain'){PR=d;objs.forEach(o=>{const h=pick(CT.P);drop(o.e);Object.assign(o,{bad:1,kind:'bad',pts:0,giant:0,k:h[0],size:N*h[1],e:take(h[0])});o.e.style.width=o.size+'px'});note(big?'危險！超級便便雨':'糟糕！便便雨');sfx('poo')}}
  function item(){if(PR>0)return {k:pick(CT.P),kind:'bad',big:Math.random()<CT.BIGPC};
    if(RAIN>0||MAG>0){const s=pick(CT.S);return {k:s[0],pts:s[1],kind:'n'}}
    if(hT<=0&&lives<3&&!objs.some(o=>o.k==='heart')){hT=(lives?28:18)+Math.random()*10;return {k:'heart',kind:'sp'}}
    const busy=X10>0||RAIN>0||PR>0||MAG>0||GRD>0;
    if(spS<=0&&!busy){const L=CT.SP.filter(s=>s!==lastSp&&!(s==='star'&&objs.some(o=>o.giant)));const k=pick(L);lastSp=k;spS=10+Math.random()*5;return {k,kind:'sp',giant:CT.GLOW.includes(k)&&Math.random()<CT.GSPC}}
    if(gT<=0&&X10<=0&&!objs.some(o=>o.k==='star')){gT=20+Math.random()*10;const s=pick(CT.S);return {k:s[0],pts:s[1]*10,kind:'n',giant:1}}
    const r=Math.random(),hz=Math.min(.18,.08+el/240)*(calm?CT.CALM[3]:1);
    if(r>=.78&&r<.78+hz)return {k:pick(CT.P),kind:'bad',big:Math.random()<CT.BIGPC};const s=pick(CT.S);return {k:s[0],pts:s[1],kind:'n'}}
  function make(){const lim=(RAIN>0||MAG>0)?15:30;if(objs.length>=lim){const o=objs.shift();drop(o.e)}
    const d=item();let k=d.k,size,sp,f=1;if(d.kind==='bad'){const h=d.k;k=h[0];size=N*h[1]*(d.big?CT.BIGP:1);f=h[2]}else size=d.giant?N*CT.GIANT:k==='chest'?N*CT.CHEST:d.kind==='sp'?N*1.12:N;
    const e=take(k);e.style.width=size+'px';e.classList.toggle('gi',!!d.giant);const x=Math.random()*Math.max(1,W-size),y=-size,hs=H/800,base=(280+Math.min(el,90)*8)*hs;
    sp=base+(d.kind==='bad'?(Math.random()*90+65)*f*hs:d.kind==='sp'?(Math.random()*90+30)*hs:(Math.random()*100-20)*hs);if(d.giant)sp*=CT.GSLOW;else if(d.big)sp*=CT.BSLOW;
    objs.push({e,k,x,y,size,rot:Math.random()*70-35,spin:Math.random()*300-150,sp,pts:d.pts||0,bad:d.kind==='bad',kind:d.kind,giant:!!d.giant,pulse:d.giant||d.big?1:0,ph:Math.random()*6.28,off:(Math.random()-.5)*pw*.6})}
  function loop(t){if(!run||paused)return;if(!W||!pw)metrics();
    const dt=Math.min((t-last)/1000,.045);last=t;el+=dt;tmE.textContent=fmt(el);
    X10=Math.max(0,X10-dt);RAIN=Math.max(0,RAIN-dt);PR=Math.max(0,PR-dt);MAG=Math.max(0,MAG-dt);if(MAG<=0)pl.classList.remove('mag');
    if(GRD>0){GRD=Math.max(0,GRD-dt);sh.classList.toggle('warn',GRD>0&&GRD<1.5);if(GRD<=0)guard(0)}
    const C=CT.CALM,cn=el>=C[0]&&(el%C[0])<C[1];if(cn!==calm){calm=cn;note(calm?'喘口氣～':'加速囉！')}cm+=((calm?C[2]:1)-cm)*Math.min(1,3*dt);
    inv=Math.max(0,inv-dt);gT-=dt;hT-=dt;if(!(X10||RAIN||PR||MAG||GRD))spS-=dt;
    spT+=dt;const rain=RAIN>0||MAG>0,iv=rain?.22:Math.max(.36,.86-el*.005);if(spT>=iv){spT=0;if(!rain||objs.length<15)make()}
    const ph=pbot-ptop,cx=px*W,pL=cx-pw/2+pw*.14,pR=cx+pw/2-pw*.14,pT=ptop+ph*.2,pB=pbot-ph*.1,gcy=(ptop+pbot)/2,gr=pw*.7;
    for(let i=objs.length-1;i>=0;i--){const o=objs[i];o.y+=o.sp*dt*cm;
      if(MAG>0&&!o.bad&&o.y>0&&o.y+o.size<pB)o.x+=(cx+o.off-(o.x+o.size/2))*Math.min(1,5*dt);
      if(rain)o.spin=0;else o.rot+=o.spin*dt;
      o.e.style.transform=`translate3d(${o.x}px,${o.y}px,0) rotate(${o.rot}deg)`+(o.pulse?` scale(${(1+.05*Math.sin(el*5+o.ph)).toFixed(3)})`:'');
      const n=.16,l=o.x+o.size*n,r=o.x+o.size*(1-n),tp=o.y+o.size*n,bt=o.y+o.size*(1-n);
      if(o.bad&&GRD>0){const dx=o.x+o.size/2-cx,dy=o.y+o.size/2-gcy,rr=gr+o.size*.25;if(dx*dx+dy*dy<rr*rr){sfx('pop');drop(o.e);objs.splice(i,1);continue}}
      if(bt>pT&&tp<pB&&r>pL+6&&l<pR-6){
        if(o.bad){if(inv>0)continue;
          if(lives>0){lives--;lvs();inv=1;sfx('pop');pl.classList.remove('hurt');void pl.offsetWidth;pl.classList.add('hurt');drop(o.e);objs.splice(i,1);continue}
          return lose()}
        if(o.kind==='sp'){combo++;cmb();act(o.k,o.giant)}
        else{const p=o.giant?o.pts:o.pts*(X10>0?10:1);add(p);combo++;cmb();tip('+'+p,o.giant||X10>0);sfx(o.giant?'bonus':'pop')}
        drop(o.e);objs.splice(i,1)}
      else if(o.y>H+100){if(o.kind==='n'&&combo){combo=0;cmb()}drop(o.e);objs.splice(i,1)}}
    raf=requestAnimationFrame(loop)}
  function lose(){run=false;over=true;cancelAnimationFrame(raf);sfx('poo');pl.classList.add('hit');paB.hidden=true;note('被便便砸到了！');setTimeout(finish,1000)}
  async function finish(){const sc=score,t=sc>=CT.PZ[1]?2:sc>=CT.PZ[0]?1:0;sfx('over');upd();
    const pz=arcPrize(t);arcPrizeShow('毛起來吃',sc.toLocaleString(),pz,t<1?CT.PZ[0].toLocaleString()+' 分以上可能拿到小玩具':t<2?CT.PZ[1].toLocaleString()+' 分以上一定有小玩具':'');
    const ex=`這局 <b>${sc.toLocaleString()}</b> 分・撐了 ${fmt(el)}`;inShow(ex);
    try{const r=await call('danceScore',Object.assign(cred(),{mode:CT.mode,score:sc}),true);if(r&&r.best!=null&&document.body.contains(ov)){if(r.newBest)sfx('fanfare');inShow(ex+`<br>${r.newBest?'本週新紀錄！':'本週最高'} <b>${(+r.best).toLocaleString()}</b> 分・第 <b>${r.rank}</b> 名`)}}catch(e){}}
  function start(){clean();pl.classList.remove('hit','hurt','mag');guard(0);score=0;el=0;combo=0;lives=0;inv=0;X10=RAIN=PR=MAG=GRD=0;spT=0;spS=8+Math.random()*5;gT=15+Math.random()*10;hT=18+Math.random()*10;lastSp='';calm=false;cm=1;
    nQ=[];ntE.classList.remove('on');scE.innerHTML=popT('0');lvs();cmb();metrics();setP(.5);paused=false;pzE.hidden=true;paB.hidden=false;run=true;over=false;last=performance.now();raf=requestAnimationFrame(loop)}
  const go=()=>{if(run)return;if(!arcCoin(CT.cost))return;IN.hide();upd();clean();metrics();setP(.5);arcCount(ov,start,CT.cost)};
  const pause=on=>{
    if(!run||paused===on)return;
    paused=on;
    pzE.hidden=!on;
    if(on)cancelAnimationFrame(raf);
    else{last=performance.now();raf=requestAnimationFrame(loop)}
  };
  paB.onclick=()=>pause(true);q('.ctgo').onclick=()=>pause(false);
  const vis=()=>{if(document.hidden&&run)pause(true)};document.addEventListener('visibilitychange',vis);
  const mv=e=>{if(!run||paused)return;if(!W)metrics();setP((e.clientX-SL)/W)};
  st.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;mv(e)});st.addEventListener('pointermove',e=>{if(e.buttons||e.pointerType==='touch')mv(e)});
  st.addEventListener('touchmove',e=>{if(run)e.preventDefault()},{passive:false});
  ov.querySelector('.x').addEventListener('click',()=>{run=false;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',vis);if(RO)RO.disconnect()});
  ov._ct={get score(){return score},get run(){return run},get objs(){return objs},set lives(v){lives=v;lvs()},act:(k,b)=>act(k,b),lose:()=>lose()}}   // 給測試用

function moleRules(){ghOpen('打地鼠・獎品說明',ghG([[mlImg('m1_up'),'地鼠','+1'],[mlImg('gold_up'),'金色地鼠','+3'],[mlImg('hog_up'),'小刺蝟','−2','r']])+'<div class="ght">每一局都有獎品</div>'+`<div class="ghr"><div><em>0～14 分</em><u>零食 1 個</u></div><div><em>15～29 分</em><u>零食 2 個，或小玩具</u></div><div><em>30 分以上</em><u><b>小玩具和零食</b></u></div></div>`+'<p class="lead" style="font-size:12px;margin-top:12px">每週一凌晨 0 點結算，比最高的一局<br>前三名 🪙1000／750／500</p>')}
let arcRkBusy=0;async function arcRank(){if(arcRkBusy)return;arcRkBusy=1;openModal(`<h3>🏆 打地鼠・本週排行</h3><div class="locked">排行榜讀取中…</div><div class="row2"><button data-close>關閉</button></div>`);let r;
  try{r=await call('arcadeTop',cred(),true)}catch(e){arcRkBusy=0;return openModal(`<h3>🏆 打地鼠排行榜</h3><div class="locked">讀不到排行榜：${esc(e.message||'網路有點慢')}<br>等一下再試試</div><div class="row2"><button data-close>關閉</button><button class="primary" id="rkre">再試一次</button></div>`),$('#rkre').onclick=arcRank}arcRkBusy=0;const L=r&&r.top||[];
  openModal(`<h3>🏆 打地鼠・本週排行</h3><p class="lead" style="font-size:12px">每週一凌晨 0 點結算<br>前三名 🪙1000／750／500</p><div class="arcrank">${L.map((x,i)=>`<div><b>${['🥇','🥈','🥉'][i]||i+1}</b><span>${esc(x.nick)}</span><i>${x.v} 分</i></div>`).join('')||'<div class="locked">這週還沒有人玩</div>'}</div>
    ${r&&r.last?`<p class="lead" style="font-size:12px">上週冠軍：${esc(r.last.nick)}（${r.last.v} 分）</p>`:''}<div class="row2"><button data-close class="primary">好</button></div>`)}
