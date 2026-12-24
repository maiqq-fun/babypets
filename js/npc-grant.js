// 毛很多｜島主授權玩家佈置 NPC 家（v10.07 島主 12/24；後端 v145）
// 指定某一間給某位玩家，有效到島主取消；家具免費、不動背包（mansion.js NPCE），不能換毛孩
const npcCan=h=>!!(h&&h.npc&&(DB.npcMy||[]).includes(h.npc.slot));
// 現在島上看得到的 NPC 家（新小島記在 isle5 的 np）；還沒有資料就全部列
function npcSlotL(){const V=DB.isle5&&DB.isle5.v||{},S=[...new Set(Object.values(V.SV||V).map(v=>v&&+v.np).filter(is3))];return (S.length?S:Array.from({length:S3N},(_,i)=>S3+i)).map(npcHouse).filter(Boolean)}
async function npcGrantSheet(slot){if(!adminPw())return;let I;try{I=await adminCall('adminNpcInfo')}catch(e){return toast(/不認識/.test(e.message)?'要先更新後端 v145 才能用':e.message)}
  const H=npcSlotL(),P=(DB.players||[]).filter(p=>p.houseId).sort((a,b)=>String(a.nick).localeCompare(String(b.nick),'zh-Hant')),pn=id=>{const p=(DB.players||[]).find(x=>x.id===id);return p?p.nick:'（已離開的玩家）'};let sel=slot||0;
  const nmOf=s=>{const h=npcHouse(s);return h?h.name:'NPC 家'},hn=p=>{const h=houseRaw(p.houseId);return h?'（'+h.name+'）':''};
  const draw=()=>{const gs=Object.keys(I.g||{}).flatMap(k=>I.g[k].map(id=>[+k.slice(1),id])),ls=Object.keys(I.log||{}).sort((a,b)=>I.log[b].at-I.log[a].at);
    openModal(`<h3>NPC 家佈置授權</h3><p class="lead">他走進那一間，右邊選單會多一個「佈置這間」。家具免費、不扣他的背包，不能換毛孩</p>
    ${fld('ngh','哪一間',`<select id="ngh">${H.map(h=>`<option value="${h.npc.slot}"${h.npc.slot===+sel?' selected':''}>${esc(h.name)}</option>`).join('')}</select>`)}
    ${fld('ngp','給誰',`<select id="ngp"><option value="">選一位玩家</option>${P.map(p=>`<option value="${esc(p.id)}">${esc(p.nick+hn(p))}</option>`).join('')}</select>`)}
    <div class="row2"><button class="primary" id="ngo">授權</button></div>
    <div class="sec adm" style="margin-top:14px"><h4>已授權</h4><div class="plist">${gs.map(([s,id])=>`<div class="frow"><span>${esc(pn(id))}<small>${esc(nmOf(s))}</small></span><span><button class="mini" data-ngx="${s}|${esc(id)}">取消授權</button></span></div>`).join('')||'<div class="locked">還沒有授權給誰</div>'}</div></div>
    <div class="sec adm"><h4>最近誰改過</h4><div class="plist">${ls.map(k=>`<div class="frow"><span>${esc(nmOf(+k.slice(1)))}<small>${esc(I.log[k].nick||'')}・${ago(+I.log[k].at)}</small></span>${(I.prev||{})[k]?`<span><button class="mini" data-ngb="${k.slice(1)}">還原</button></span>`:''}</div>`).join('')||'<div class="locked">還沒有人改過</div>'}</div><p class="lead">「還原」＝換回上一個樣子；再按一次可以換回來</p></div>
    <div class="row2"><button data-close>好</button></div>`);
    $('#ngh').onchange=()=>{sel=+$('#ngh').value};
    const go=async(b,a,o,msg)=>{b.disabled=true;try{const r=await adminCall(a,o);I=r;if(r.npc)DB.npc=r.npc;toast(msg);draw()}catch(e){b.disabled=false;toast(e.message)}};
    $('#ngo').onclick=e=>{const pid=$('#ngp').value;sel=+$('#ngh').value;if(!pid)return toast('先選一位玩家');go(e.currentTarget,'adminNpcGrant',{slot:sel,pid,on:1},`${pn(pid)}可以佈置${nmOf(sel)}了`)};
    $('#sheet').querySelectorAll('[data-ngx]').forEach(b=>b.onclick=()=>{if(!armBtn(b,'確定？'))return;const [s,id]=b.dataset.ngx.split('|');go(b,'adminNpcGrant',{slot:+s,pid:id,on:0},'取消授權了')});
    $('#sheet').querySelectorAll('[data-ngb]').forEach(b=>b.onclick=()=>{if(!armBtn(b,'確定還原？'))return;go(b,'adminNpcBack',{slot:+b.dataset.ngb},'還原好了')})};
  draw()}
