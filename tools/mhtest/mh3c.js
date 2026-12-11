// v5.19 島民中心加蓋三樓（豪宅沒開著）＋一般房子沒有民宿2不能升級
const H=require('./h.js');(async()=>{const o=process.argv[2]||'/tmp';const {B,br,pg}=await H({dpr:2});const S=B.STORE;const ev=f=>pg.evaluate(f),wt=ms=>pg.waitForTimeout(ms);
await wt(2500);for(let i=0;i<4;i++){await ev(()=>{try{closeModal()}catch(e){}});await wt(300)}
await ev(()=>centerExpand());await wt(700);await pg.screenshot({path:o+'/c1.png'});
await ev(()=>document.getElementById('mhF3c').click());await wt(300);await ev(()=>document.getElementById('mhF3c').click());await wt(2500);
console.log('saved',S.houses.h1.mh.r.length,JSON.stringify(S.houses.h1.mi2),(S.houses.h1.mi1||[]).filter(t=>/^st_/.test(t.k)).map(t=>t.k+'@'+t.x),'coins',await ev(()=>DB.game.coins));
await ev(()=>openHome('h1'));await wt(2500);console.log('nF',await ev(()=>MH.cur&&MH.cur.F.length));
// 一般房子：拿掉豪宅、沒有 inn2
await ev(()=>{const h=myHouse();h.inn2=0;MH.upSheet()});await wt(600);await pg.screenshot({path:o+'/c2.png'});
await br.close()})();
