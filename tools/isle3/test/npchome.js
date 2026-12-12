// v6.35 NPC 豪宅預覽：每套主題拍 6 格（一樓 3 格、二樓 3 格，手機畫面），再拼成一張 th<N>.png
const H=require('../../mhtest/h.js');const out=process.argv[2]||'/tmp',only=process.argv[3];const {execSync}=require('child_process');
(async()=>{const {br,pg}=await H({dpr:1,pre:S=>{S.houses.h1.slot=200;S.houses.h1.r3=0;S.houses.h2.slot=201;S.houses.h2.r3=0;S.players.p1.game.daily={day:'x'}}});
  await H.ready(pg);await pg.evaluate(()=>$('#back').click());await pg.waitForTimeout(800);
  const N=await pg.evaluate(()=>MH.NPC_TH.length),cl=()=>pg.evaluate(()=>{for(let i=0;i<3;i++)try{closeModal()}catch(e){}});
  for(let t=0;t<N;t++){if(only!=null&&only!==''&&!only.split(',').includes(''+t))continue;
    const nm=await pg.evaluate(t=>{const slot=203;MH.npcWk=()=>(((t-slot*3)%8)+8)%8+800;for(const k in NPCH)delete NPCH[k];document.querySelector('#back').click();openHome('npc'+slot);return house('npc'+slot).npc.th+' '+house('npc'+slot).name},t);
    await pg.waitForTimeout(3000);await cl();const fs=[];
    for(const fi of [0,1])for(const c of [0,1,2]){await pg.evaluate(([fi,c])=>{const M=MH.cur;document.querySelectorAll('#mhv .flr').forEach((f,i)=>f.classList.toggle('on',i===fi));M.cur=fi;const v=document.querySelector('#mhview');v.scrollLeft=c*750*M.scale},[fi,c]);await pg.waitForTimeout(fi+c?500:1500);await cl();
      const f=`${out}/t${t}_${fi}${c}.png`;await pg.screenshot({path:f,clip:{x:0,y:60,width:390,height:560}});fs.push(f)}
    execSync(`python3 -c "
from PIL import Image
fs='${fs.join(',')}'.split(',');ims=[Image.open(f) for f in fs];w,h=ims[0].size;S=Image.new('RGB',(w*3+20,h*2+10),'white')
for i,im in enumerate(ims):S.paste(im,((i%3)*(w+10),(i//3)*(h+10)))
S.save('${out}/th${t}.png')"`);console.log(t,nm)}
  await pg.evaluate(()=>$('#back').click());await pg.waitForTimeout(1500);await cl();await pg.screenshot({path:out+'/isle.png'});
  await br.close()})();
