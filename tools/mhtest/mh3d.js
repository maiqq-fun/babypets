// v5.19 毛孩從二樓走樓梯到三樓（把 think 露出來直接測）
const H=require('./h.js'),fs=require('fs'),path=require('path');(async()=>{const {br,pg}=await H({pre:S=>{const h=S.houses.h1;h.mi1.push({i:'S2',k:'st_cream1',x:420,y:602});h.mh.r.push([{u:'room',w:'w3_30',f:'f2_02',c:'c_beam',wl:1}]);h.mi2=[]}});
const src=fs.readFileSync(path.resolve(__dirname,'../../mansion.js'),'utf8').replace("window.MH={","window.__T={think,moveFloor,M:()=>M};window.MH={");
await pg.route('**/mansion.js*',rt=>rt.fulfill({status:200,contentType:'application/javascript',body:src}));await pg.reload();await pg.waitForTimeout(1500);await H.ready(pg);
const r=await pg.evaluate(()=>{const M=__T.M(),p=M.pets[0];__T.moveFloor(p,1,440,1000);p.path=[];p.st='idle';p.sleep=0;p.hun=0;p.thi=0;p.pot=0;const F=M.F[1],L=F.landing,R=Math.random;F.landing=null;Math.random=()=>.1;try{__T.think(p)}finally{Math.random=R;F.landing=L}return {fl:p.fl,st:p.st,f2:!!M.F[2],l2:!!(M.F[2]&&M.F[2].landing)}});console.log('start',r);
for(let i=0;i<20;i++){await pg.waitForTimeout(1000);const f=await pg.evaluate(()=>{const p=__T.M().pets[0];return p.fl+':'+p.st});process.stdout.write(f+' ');if(f.startsWith('2'))break}console.log();await br.close()})();
