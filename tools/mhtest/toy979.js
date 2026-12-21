// v9.79：新玩具點了的動畫和音效：洗手台 sk_25～39 出水位置、飛盤轉一圈、骨頭繩結、推車滾輪聲。用法：node tools/mhtest/toy979.js <資料夾>
const H=require('./h.js');const out=process.argv[2]||'/tmp';
(async()=>{const {br,pg}=await H();await H.ready(pg);
const snd=await pg.evaluate(()=>{const L=[];window.sfx=n=>L.push(n);const R={};
  for(const id of ['z6_69','z6_70','z6_71','n_frisbee','bone']){L.length=0;const d=document.createElement('div');d.innerHTML='<img>';tpTap(d.firstElementChild,id);R[id]=[L.join(','),toySnd(id)]}
  for(const id of ['cart_01','lpt_01','sk_30']){R[id]=[toyKind(id),toySnd(id)||tpSndK(toyKind(id),id)]}return R});
console.log(snd);
await pg.evaluate(()=>{const st=document.createElement('div');st.id='tst';Object.assign(st.style,{position:'fixed',inset:'0',background:'#f6ead8',zIndex:99999});document.body.appendChild(st);
  let i=0;for(let n=25;n<40;n++){const id='sk_'+n,el=document.createElement('div');const w=74,h=Math.round(74/({25:.7462,26:.7882,27:.8075,28:.8289,29:1.0268,30:.7649,31:.8106,32:.7115,33:.881,34:.8352,35:.8755,36:.7913,37:1.0588,38:.7849,39:.8884}[n]));Object.assign(el.style,{position:'absolute',left:(6+(i%5)*77)+'px',top:(60+Math.floor(i/5)*130)+'px',width:w+'px',height:h+'px'});el.innerHTML=`<img src="${ITEMS[id].img}" style="width:100%;height:100%;display:block">`;el._id=id;st.appendChild(el);i++}});
await pg.waitForTimeout(1200);
await pg.evaluate(()=>[...document.querySelectorAll('#tst>div')].forEach(el=>toyPlay(el,el._id)));
await pg.waitForTimeout(700);await pg.screenshot({path:out+'/sink979.png'});
await br.close()})();
