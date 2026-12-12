// v6.29：小島點房子準不準：每棟房子圖上「看得到的地方」各點很多點，看開到哪一家（舊做法＝最上面的長方形；新做法＝tap3）
const H=require('../../mhtest/h.js');
(async()=>{const {br,pg}=await H({pre:S=>{const b=S.houses.h2;for(let k=0;k<17;k++){const id='t'+k;S.houses[id]=Object.assign(JSON.parse(JSON.stringify(b)),{id,name:'家'+k,slot:200+k,pw:'x'+id});if(k%5==2)S.houses[id].mh=JSON.parse(JSON.stringify(S.houses.h1.mh))}S.houses.h1.slot=1;S.houses.h2.slot=2}});
  await pg.waitForTimeout(2500);await pg.evaluate(()=>{try{closeModal()}catch(e){}mode='day';renderIsland()});await pg.waitForTimeout(3000);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}document.querySelectorAll('#dirtpop').forEach(e=>e.remove())});await pg.waitForTimeout(400)}
  const r=await pg.evaluate(()=>{const box=document.querySelector('.h3').parentNode,L=box._h3,br=box.getBoundingClientRect();let got=null;const oh=window.openHome,ol=window.lotClick;
    L.forEach(o=>{const a=o.act;o.act=()=>{got=o}});
    const res={n:0,old:0,neu:0,L:L.filter(Boolean).length,A:Object.values(A3).filter(m=>m.d).length,br:[br.left,br.top,br.width,br.height],ef:{}};
    L.forEach((o,k)=>{const m=A3[o.src];if(!m||!m.d)return;for(let i=0;i<300;i++){const px=Math.random()*m.w|0,py=Math.random()*m.h|0;if(m.d[(py*m.w+px)*4+3]<200)continue;
      const ix=o.R[0]+(px+.5)/m.w*(o.R[2]-o.R[0]),iy=o.R[1]+(py+.5)/m.h*(o.R[3]-o.R[1]);
      if(L.some(q=>q!==o&&q.z>o.z&&a3Hit(q,ix,iy)===1))continue;
      const cx=br.left+ix/I3W*br.width,cy=br.top+iy/I3H*br.height;if(cy<0||cy>innerHeight||cx<0||cx>innerWidth)continue;
      const el=document.elementFromPoint(cx,cy);if(!el||!el.classList.contains('h3')||el.classList.contains('fac')){const c=el?el.className:'none';res.ef[c]=(res.ef[c]||0)+1;continue}res.n++;
      const ok=[...box.querySelectorAll('.h3:not(.fac)')].indexOf(el);if(ok===k)res.old++;
      got=null;tap3({clientX:cx,clientY:cy},box,ok);if(got===o)res.neu++}});return res});
  console.log(JSON.stringify(r));console.log('點了',r.n,'次；舊的點對',r.old,'；新的點對',r.neu);await br.close()})();
