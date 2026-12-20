// 測試用：假後端＋豪宅資料＋iPhone 大小的瀏覽器
const {chromium,devices}=require('playwright');const path=require('path'),fs=require('fs');
const R=require('path').resolve(__dirname,'../..');
module.exports=async function(opts={}){
  const B=require(R+'/tools/mockback.js').make();require(R+'/tools/seed.js')(B);
  const now=Date.now(),S=B.STORE;
  const p1=S.players.p1;p1.game.lv=45;p1.game.coins=50000;p1.game.bag={bb1_01:3,bb1_02:1,bb1_03:1,bb2_01:1,ball:2,yarn:1,rug_05:1};
  const C=(u,w,f,c,wl)=>({u,w,f,c,wl:wl?1:0});
  const h=S.houses.h1;h.style=1001;
  h.mh={st:1001,rev:1,own:{},inn:{},r:[[C('live','w3_05','f2_01','c_beam',1),C('room','w3_06','f2_05','c_beam_p',1),C('room','w3_22','f2_17','c_beam_w',1),Object.assign(C('farm','','f2_01',''),{bg:'fbg_green',pl:'pl_white'})],
    [C('inn','w3_08','f2_03','c_beam_d',1),C('inn','w3_12','f2_10','c_beam',1),C('show','w3_17','f2_09','c_beam_w',0),C('show','w3_17','f2_09','c_beam_w',1)]]};
  h.mi0=[{i:'s1',k:'st_cream1',x:230,y:1100},{i:'nb1',k:'nb_01',x:450,y:700},{i:'r1',k:'rug_01',x:470,y:1050,tp:56,s:1.6},{i:'a1',k:'bf_01',x:430,y:1000},{i:'a2',k:'ball',x:520,y:1080},{i:'a3',k:'duck',x:400,y:1100}];
  h.mi1=[{i:'c1',k:'cab_'+(opts.cab||'wood'),x:1700,y:1000,cf:['bb1_01','bb1_02','','','','','','','','','','','','','','','','','','']},{i:'c2',k:'cab_'+(opts.cab||'wood'),x:2000,y:1000,cf:['bb1_01']},{i:'f1',k:'bb1_01',x:1500,y:1100}];
  h.toys=[];h.toys2=[];h.show=null;
  S.pets.pet1.sleepAt=0;if(opts.pre)opts.pre(S);
  const br=await chromium.launch({executablePath:process.env.CHROMIUM_PATH});const ctx=await br.newContext({...devices['iPhone 13'],deviceScaleFactor:opts.dpr||1,...(opts.vp?{viewport:opts.vp}:{})});
  const pg=await ctx.newPage();pg.on('pageerror',e=>console.log('PAGEERR',e.message));
  await ctx.route('**/*',async rt=>{const u=rt.request().url();
    if(u.includes('script.google.com')){let r;try{r=B.__api(rt.request().postData()||'{}')}catch(e){r={ok:false,error:String(e)}}return rt.fulfill({status:200,contentType:'application/json',body:JSON.stringify(r)})}
    if(/^https?:\/\/t\//.test(u)){const f=path.join(R,decodeURIComponent(u.replace(/^https?:\/\/t\//,'').split('?')[0])||'index.html');if(fs.existsSync(f)&&fs.statSync(f).isFile())return rt.fulfill({path:f});return rt.fulfill({status:404,body:''})}
    return rt.abort()});
  await pg.addInitScript((GAME)=>{if(!localStorage.getItem('maohenduo_online_v1'))localStorage.setItem('maohenduo_online_v1',JSON.stringify({me:{id:'p1',nick:'阿麥',houseId:'h1',pw:'1234',code:'MH-AAAA',pin:'1111'},game:GAME}))},p1.game);
  if(opts.beforeLoad)await opts.beforeLoad(pg);
  await pg.goto((opts.https?'https':'http')+'://t/index.html');await pg.waitForTimeout(1500);
  // 登入 p1
  await pg.evaluate(()=>{const p=JSON.parse(localStorage.getItem('maohenduo_proto_v4')||'null');});
  return {B,br,pg,ctx};
}
module.exports.ready=async function(pg){await pg.waitForTimeout(2000);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(400)}
  await pg.evaluate(()=>openHome('h1'));await pg.waitForTimeout(2500);for(let i=0;i<4;i++){await pg.evaluate(()=>{try{closeModal()}catch(e){}});await pg.waitForTimeout(300)}};
module.exports.btn=async function(pg,sel,re){return pg.evaluate(([sel,re])=>{const b=[...document.querySelectorAll(sel)].find(b=>new RegExp(re).test(b.textContent));if(b){b.click();return true}return false},[sel,re])};
