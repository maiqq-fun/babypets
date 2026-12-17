// 毛孩跑到床（大家具）後面被整個蓋住：取樣算比例。node underbed.js [秒] [截圖]
const H=require('./h.js');(async()=>{const T=+(process.argv[2]||40);const {br,pg}=await H({pre:S=>{
  const h=S.houses.h1;h.mi0=[{i:'s1',k:'st_cream1',x:230,y:1100},{i:'b1',k:'bd_17',x:470,y:760},{i:'b2',k:'bf_02',x:1180,y:740},{i:'b3',k:'bd_19',x:900,y:900}];
  for(let i=2;i<=6;i++)S.pets['px'+i]={id:'px'+i,houseId:'h1',name:'毛'+i,species:i%2?'cat':'dog',trait:'活潑',lastFed:Date.now()};}});
await H.ready(pg);
const r=await pg.evaluate(async T=>{const M=MH._M(),out={n:0,hid:0,ex:[]};const t0=Date.now();
  while(Date.now()-t0<T*1000){await new Promise(r=>setTimeout(r,250));
    M.pets.forEach(p=>{if(p.fl!==M.cur||!p.el)return;out.n++;const pr=p.el.querySelector('.b').getBoundingClientRect(),pz=+p.el.style.zIndex;
      for(const t of M.F[p.fl].it){if(!t.el||!/^(bd_|bf_)/.test(t.k))continue;const tr=t.el.getBoundingClientRect(),tz=+t.el.style.zIndex;
        const ox=Math.max(0,Math.min(pr.right,tr.right)-Math.max(pr.left,tr.left)),oy=Math.max(0,Math.min(pr.bottom,tr.bottom)-Math.max(pr.top,tr.top));
        if(tz>pz&&ox*oy>pr.width*pr.height*.7){out.hid++;if(out.ex.length<12)out.ex.push([p.id,t.k,p.st,!!p.sleep,!!p.slpTry,!!p.perch,Math.round(p.y),t.y,pz,tz].join(' '));break}}})}
  return out},T);
console.log(JSON.stringify(r,null,1));if(process.argv[3])await pg.screenshot({path:process.argv[3]});await br.close()})();
