// v9.67 島主（IMG_0793）：小島點不到別人家 → 螢幕高度變了以後，點房子還點得到
// 用法：node tools/mhtest/isle-tap.js
const H=require('./h.js');(async()=>{const {br,pg}=await H({dpr:1});await H.ready(pg);const E=(f,a)=>pg.evaluate(f,a),W=t=>pg.waitForTimeout(t);
await E(()=>document.querySelector('#back').click());await W(1500);for(let i=0;i<3;i++){await E(()=>{try{closeModal()}catch(e){}});await W(300)}
const test=async tag=>{const r=await E(()=>{const V=document.querySelector('#isle5v'),w=V.querySelector('.i5w'),wd=V.querySelector('.i5d');const out={};
  for(const id of ['h1','h2']){const p=I5.pos(id);if(!p){out[id]='nopos';continue}const s=+/scale\(([\d.]+)/.exec(wd.style.transform)[1];w.scrollLeft=p.x*s-innerWidth/2;const r=wd.getBoundingClientRect(),x=r.left+p.x*s,y=r.top+(p.y-60)*s;
  const ev=o=>new PointerEvent(o,{clientX:x,clientY:y,isPrimary:true,pointerId:7,bubbles:true});let got=null;const oh=window.openHome;window.openHome=id=>{got=id};w.dispatchEvent(ev('pointerdown'));w.dispatchEvent(ev('pointerup'));window.openHome=oh;out[id]=got+' (畫的大小 '+s.toFixed(3)+' 算的 '+I5._s().toFixed(3)+')'}return out});console.log(tag,JSON.stringify(r))};
await test('normal');
await pg.setViewportSize({width:390,height:700});await W(800);await test('after height change');
await br.close()})();
