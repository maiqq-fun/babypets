// ================= 📅 每日簽到（中斷就從第 1 天重來） =================
// v2.22：連續登入金幣變多（30～210，一週 840），第 3、5、7 天另外有零食、經驗、抽卡券＋玩具
const CI=[{t:'30 金幣',c:30},{t:'60 金幣',c:60},{t:'90 金幣＋零食',c:90,treats:2},{t:'120 金幣',c:120},{t:'150 金幣＋經驗',c:150,x:30},{t:'180 金幣',c:180},{t:'210 金幣＋抽卡券',c:210,tk:1,toy:1}];
function ciState(){const g=DB.game,c=g.ci||{n:0,last:''},d=todayTW(),y=twDay(Date.now()-86400e3);
  const signed=c.last===d,cont=c.last===y||signed,n=cont?(+c.n||0):0;return {signed,n,next:signed?n:(n%7)+1}}
function checkinSheet(){if(!DB.me)return;const st=ciState(),shown=st.signed?st.n:(st.next===1?0:st.n);
  const ic=r=>r.tk?'<img src="assets/ui/gift_box.webp" alt="" onerror="this.replaceWith(\'🎁\')">':r.treats?'<img src="assets/item/cookie.webp" alt="" onerror="this.replaceWith(\'🍪\')">':r.x?'<img src="assets/icon/xp.webp?v=622" alt="" onerror="this.replaceWith(\'💗\')">':'<img src="assets/icon/coin.webp?v=622" alt="" onerror="this.replaceWith(\'🪙\')">';
  openModal(`<h3>📅 每日簽到</h3><p class="lead">${st.signed?`今天簽好了！已連續 ${st.n} 天`:`今天是連續第 ${st.next} 天`}・中斷一天就從第 1 天重來</p>
    <div class="ci7">${CI.map((r,i)=>{const day=i+1,done=day<=shown,today=!st.signed&&day===st.next;return `<div class="${done?'done':''} ${today?'today':''} ${day===7?'big':''}"><b>第 ${day} 天</b><span class="rw">${ic(r)}</span><span class="amt">${r.c}<i>金幣</i></span><span class="bon noic">${(r.t.split('＋')[1]||'')?'＋'+r.t.split('＋')[1]:''}</span></div>`}).join('')}</div>
    <div class="row2">${st.signed?'<button data-close class="primary">明天再來 👋</button>':'<button class="primary" id="cigo">今天簽到</button>'}</div>`);
  if($('#cigo'))$('#cigo').onclick=()=>{const g=DB.game,d=todayTW(),s2=ciState();if(s2.signed)return;const day=s2.next,r=CI[day-1];
    g.ci={n:day,last:d};const got=[];
    if(r.treats){randItems('treat',r.treats).forEach(id=>{bagAdd(id,1);got.push(ITEMS[id].name)})}
    if(r.toy){randItems('toy',1).forEach(id=>{bagAdd(id,1);got.push(ITEMS[id].name)})}
    if(r.tk){g.tickets=(g.tickets||0)+r.tk;got.push(`${r.tk} 張抽卡券`)}
    const b=$('#cigo').getBoundingClientRect();grant(r.x||0,r.c||0,{x:b.left+b.width/2,y:b.top});
    if(got.length)setTimeout(()=>toast(`簽到獎勵：${got.join('、')} 🎁`),300);if(day===7)sfx('levelup');
    setTimeout(checkinSheet,950)}}

// ================= 📋 每日任務（每天 3 個，大家一樣） =================
const DMP=[{k:'visit',n:2,t:'去 2 個不同的家串門子'},{k:'pat',n:5,t:'摸摸頭 5 次'},{k:'feed',n:3,t:'餵飯 3 次'},{k:'poop',n:2,t:'幫忙鏟屎 2 次'},
  {k:'treat',n:1,t:'請毛孩吃 1 個零食'},{k:'gift',n:1,t:'送 1 份禮物'},{k:'note',n:1,t:'在別人家留言 1 次'},{k:'walk',n:1,t:'帶毛孩去遛遛 1 次'},
  {k:'photo',n:1,t:'拍 1 張照片'},{k:'buy',n:1,t:'在商店買 1 樣東西'},{k:'wake',n:1,t:'叫醒或幫毛孩蓋被子 1 次'},{k:'open',n:1,t:'拆 1 份禮物'}];
const DM_RW={x:10,c:15};
function dmToday(){const d=todayTW();let h=0;for(const ch of d)h=(h*31+ch.charCodeAt(0))>>>0;const pool=DMP.slice(),out=[];
  for(let i=0;i<3;i++){h=(h*1103515245+12345)>>>0;out.push(pool.splice(h%pool.length,1)[0])}return out}
function dmState(){const g=DB.game,d=todayTW();if(!g.dm||g.dm.d!==d)g.dm={d,p:{},done:{},all:false};return g.dm}
function dmTick(k){if(!DB.me)return;if(k==='treatFav')k='treat';const st=dmState();const L=dmToday();const m=L.find(x=>x.k===k);if(!m||st.done[k])return;
  st.p[k]=(st.p[k]||0)+1;if(st.p[k]>=m.n){st.done[k]=true;setTimeout(()=>{const cc=capCoins(DM_RW.c);toast(`📋 任務完成：${m.t}！+${DM_RW.x} 💗${cc?` +${cc} 🪙`:''}`);grant(DM_RW.x,cc)},500);
    if(!st.all&&L.every(x=>st.done[x.k])){st.all=true;DB.game.tickets=(DB.game.tickets||0)+1;setTimeout(()=>{toast('🎉 今日任務全部完成！送你 1 張抽卡券 🎟️');sfx('levelup');updTix()},2200)}}
  save()}
// v9.30 今天的紀錄（個人頁今日任務下面）：鏟了幾坨便便、撿錢袋撿了多少金幣；v9.70 加洗澡（bathCall）、餵零食（treatMine）次數；每天（台灣日期）重算
function tdStat(){const g=DB.game,d=todayTW();if(!g.td||g.td.d!==d)g.td={d,poop:0,coin:0,bath:0,snack:0};return g.td}
function tdAdd(k,n){if(!DB.me||!DB.game||!(+n))return;const t=tdStat();t[k]=(+t[k]||0)+(+n);save()}
function tdHTML(){const t=tdStat();return `<div class="tdrec noic"><span><img src="assets/icon/broom.webp?v=622" alt="">今天鏟了 <b>${t.poop}</b> 坨便便</span><span><img src="assets/ui/money_bag.webp" alt="">撿了 <b>${t.coin}</b> 金幣</span><span><img src="assets/icon/bath.webp?v=622" alt="">幫毛孩洗了 <b>${t.bath||0}</b> 次澡</span><span><img src="assets/icon/snack.webp?v=622" alt="">餵了 <b>${t.snack||0}</b> 次零食</span></div>`}
function dmHTML(){const st=dmState(),L=dmToday(),n=L.filter(x=>st.done[x.k]).length;
  return `<div class="dm"><h4>📋 今日任務<small>${n} / 3・每個 +${DM_RW.c} 🪙</small></h4>${L.map(m=>{const p=Math.min(m.n,st.p[m.k]||0),ok=st.done[m.k];return `<div class="dmi ${ok?'done':''}"><span class="ok"><i class="cbx${ok?' on':''}"></i></span><span class="t">${m.t}<small>${p} / ${m.n}</small></span><span class="pb"><i style="width:${p/m.n*100}%"></i></span></div>`}).join('')}<div class="all">${st.all?'🎉 今天全部完成了，明天會有新任務':'3 個全部完成再送 1 張抽卡券 🎟️'}</div></div>`}
