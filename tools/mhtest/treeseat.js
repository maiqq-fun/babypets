// 豪宅貓跳台、貓抓板：貓爬上去／站上去的位置有沒有對到平台（12/20 島主）：node tools/mhtest/treeseat.js <輸出資料夾> 款1,款2 板1,板2
const H=require('./h.js'),fs=require('fs'),path=require('path');const o=process.argv[2]||'/tmp',TR=(process.argv[3]||'ct_02,t_cattower').split(','),SC=(process.argv[4]||'scr_03,scr_04').split(',');
(async()=>{const {br,pg,ctx}=await H({dpr:1,pre(S){const h=S.houses.h1;h.mi0=TR.map((k,i)=>({i:'t'+i,k,x:200+i*330,y:900})).concat(SC.map((k,i)=>({i:'s'+i,k,x:250+i*300,y:1100})));S.pets.pet1.species='貓';S.pets.pet2.species='貓';S.pets.pet2.houseId='h1'}});
 const js=fs.readFileSync(path.join(__dirname,'../../mansion.js'),'utf8').replace('window.MH={','window.MH={_t:{M:()=>M,treeGo,scrGo},');
 await ctx.route(/mansion\.js/,r=>r.fulfill({status:200,contentType:'application/javascript',body:js}));await pg.reload();await pg.waitForTimeout(1500);await pg.evaluate(()=>{window.sleepState=()=>null});await H.ready(pg);await pg.mouse.click(200,5);await pg.waitForTimeout(1000);
 const go=async(kind,i)=>pg.evaluate(([kind,i])=>{const M=MH._t.M(),t=M.F[0].it.find(t=>t.i===kind+i),R=M.pets.find(p=>p.id==='pet1');M.pets.forEach(p=>{if(p!==R){p.wait=99;p.st='do'}});R.fl=0;M.F[0].div.appendChild(R.el);R.sleep=0;R.slp=R.perch=R.jp=R.after=R.then=null;R.tree=null;R.scr=null;R.onSt=0;R.st='idle';R.x=t.x-120;R.y=930;
   (kind==='t'?MH._t.treeGo:MH._t.scrGo)(R,t);t.el.scrollIntoView({inline:'center',block:'center'});return 1},[kind,i]);
 const shot=async(n,kind,i)=>{const c=await pg.evaluate(([kind,i])=>{const t=MH._t.M().F[0].it.find(t=>t.i===kind+i),r=t.el.getBoundingClientRect();return {x:Math.max(0,r.x-60),y:Math.max(0,r.y-140),width:r.width+120,height:r.height+170}},[kind,i]);await pg.screenshot({path:o+'/'+n+'.png',clip:c})};
 for(let i=0;i<TR.length;i++){await go('t',i);for(let k=0;k<6;k++){await pg.waitForTimeout(900);await shot('t'+i+'_'+k,'t',i)}}
 for(let i=0;i<SC.length;i++){await go('s',i);await pg.waitForTimeout(2600);await shot('s'+i,'s',i)}
 await br.close()})().catch(e=>{console.error(e);process.exit(1)});
