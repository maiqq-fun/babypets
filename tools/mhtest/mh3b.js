// v5.19 錯開的樓層：二樓第一個空間 2 格、樓梯口在右邊那格 → 二樓往左凸出一格；三樓從二樓樓梯上方開始
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {B,br,pg}=await H({dpr:2,pre:S=>{const h=S.houses.h1;
h.mh.r[1][0].wl=0;h.mi1.push({i:'L1',k:'st_cream2',x:1000,y:660,ld:1},{i:'S2',k:'st_cream1',x:420,y:602});
h.mh.r.push([{u:'room',w:'w3_30',f:'f2_02',c:'c_beam',wl:1},{u:'bath',w:'w3_40',f:'f2_02',c:'c_beam',wl:1,n:'泡泡浴室'},{u:'room',w:'w3_08',f:'f2_02',c:'c_beam',wl:1,n:'健身房'}]);h.mi2=[{i:'L2',k:'st_cream2',x:900,y:660,ld:1}]}});
await H.ready(pg);const ev=f=>pg.evaluate(f),wt=ms=>pg.waitForTimeout(ms);
console.log(await ev(()=>{const M=MH.cur;return {nF:M.F.length}}));
await ev(()=>document.getElementById('mhMap').click());await wt(800);await pg.screenshot({path:o+'/b1.png'});await ev(()=>closeModal());await wt(400);
await ev(()=>document.querySelector('#mhPad [data-d=u]').click());await wt(900);console.log('up from 1F cell0 ->',await ev(()=>{const v=document.getElementById('mhview');return MH.cur.cur+':'+Math.floor((v.scrollLeft+v.clientWidth/2)/MH.cur.scale/750)}));
await ev(()=>document.querySelector('#mhPad [data-d=u]').click());await wt(900);console.log('up again ->',await ev(()=>{const v=document.getElementById('mhview');return MH.cur.cur+':'+Math.floor((v.scrollLeft+v.clientWidth/2)/MH.cur.scale/750)}));
await pg.screenshot({path:o+'/b2.png'});
await ev(()=>{const r=Math.random;window.__r=r;Math.random=()=>r()<.5?.05:r()});const seen=new Set();for(let i=0;i<40;i++){await wt(1000);if(i>15)await ev(()=>{const M=MH.cur;M.F[1].landing=null;Math.random=()=>.05});(await ev(()=>MH.cur.pets.map(p=>p.fl))).forEach(f=>seen.add(f))}console.log('floors visited',[...seen]);console.log('pets',await ev(()=>MH.cur.pets.map(p=>p.fl+':'+Math.round(p.x))));
await br.close()})();
