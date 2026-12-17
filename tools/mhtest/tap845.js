// v8.45：家具點了會動：列出每種有幾件、點幾件拍照。用法：node tools/mhtest/tap845.js <資料夾>
const H=require('./h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();await H.ready(pg);
const r=await pg.evaluate(()=>{const C={},E={};Object.keys(ITEMS).forEach(id=>{const k=toyKind(id);if(!k)return;C[k]=(C[k]||0)+1;(E[k]=E[k]||[]).push(id+':'+ITEMS[id].name)});return {C,E}});
console.log(r.C);for(const k of ['lamp','clock','ding','steam','wash','music','fire','plant','bub','soft','wob','door'])console.log(k,(r.E[k]||[]).filter((_,i)=>i%Math.max(1,Math.floor((r.E[k]||[]).length/8))===0).join(' '));
const ids=await pg.evaluate(()=>{const want=['lamp','clock','ding','steam','wash','music','fire','plant','bub','soft','wob','door'];const out=[];want.forEach(k=>{const id=Object.keys(ITEMS).find(i=>toyKind(i)===k&&/^(lp_|clk_|ap_|ka_|in_04|pn_|bf_09|pt_|bt_|bn_|cbn_|door_p)/.test(i))||Object.keys(ITEMS).find(i=>toyKind(i)===k);out.push(id)});return out});
console.log(ids);
await pg.evaluate(ids=>{const M=MH._M();const F=M.F[0];F.it.forEach(t=>t.el&&(t.el.style.visibility='hidden'));const st=document.createElement('div');st.id='tst';Object.assign(st.style,{position:'fixed',inset:'0',background:'#f6ead8',zIndex:99999});document.body.appendChild(st);
  ids.forEach((id,i)=>{const el=document.createElement('div');Object.assign(el.style,{position:'absolute',left:(20+(i%4)*95)+'px',top:(120+Math.floor(i/4)*230)+'px',width:'80px',height:'110px'});el.innerHTML=`<img src="${ITEMS[id].img}" style="width:100%;height:100%;object-fit:contain;display:block"><b style="position:absolute;left:0;top:112px;font-size:11px">${toyKind(id)} ${ITEMS[id].name}</b>`;st.appendChild(el);el._id=id});},ids);
await pg.waitForTimeout(1200);
await pg.evaluate(()=>{[...document.querySelectorAll('#tst>div')].forEach(el=>{const b=el.querySelector('b');b.remove();el.parentNode.appendChild(Object.assign(b,{style:b.style.cssText}));b.style.left=el.style.left;b.style.top=(parseFloat(el.style.top)+112)+'px';toyPlay(el,el._id)})});
for(const t of [500,1100])  {await pg.waitForTimeout(t===500?500:600);await pg.screenshot({path:out+`/tap_${t}.png`})}
await br.close()})();
