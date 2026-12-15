// v7.99 測試：島主 5 隻自動補 3 個新動作（模擬 iPhone：只能存 PNG、沒登入島主後台）。node tools/mhtest/posex.js <截圖資料夾>
const H=require('./h.js'),OUT=process.argv[2]||'/tmp';
(async()=>{const N=[['艾里','ali'],['布里','buri'],['胖奇','pk'],['布丁','pd'],['香香','xx']];
const {B,br,pg}=await H({dpr:2,pre(S){N.forEach(([n],i)=>{S.pets['x'+i]=Object.assign({},S.pets.pet1,{id:'x'+i,no:10+i,name:n,pose:''})});S.pets.other=Object.assign({},S.pets.pet2,{id:'other',name:'布丁'})}});
const up=[],imgs={};const api=B.__api;B.__api=b=>{const j=JSON.parse(b);if(j.action==='upload'){const n=Buffer.from(j.dataUrl.split(',')[1],'base64').length;up.push([j.dataUrl.slice(5,14),Math.round(n/1024)+'KB']);if(n>1.5*1024*1024)return {ok:false,error:'圖片太大了'};const u='https://lh3.googleusercontent.com/d/t'+up.length;imgs[u]=Buffer.from(j.dataUrl.split(',')[1],'base64');return {ok:true,data:{url:u}}}return api(b)};
await pg.route('https://lh3.googleusercontent.com/**',r=>{const u=r.request().url();return imgs[u]?r.fulfill({body:imgs[u],contentType:'image/png',headers:{'access-control-allow-origin':'*'}}):r.abort()});
await H.ready(pg);console.log('登入後台？',await pg.evaluate(()=>!!adminPw()),'家人？',await pg.evaluate(()=>isFamily('h1')));
// 先造每隻 9 格（原本那張，PNG），位置比例跟 makePose 一樣
const at=await pg.evaluate(async N=>{const o0=HTMLCanvasElement.prototype.toDataURL;HTMLCanvasElement.prototype.toDataURL=function(t,q){return o0.call(this,'image/png')};const out={};
 for(const [n,k] of N){const P=(await makePose(new File([await (await fetch('assets/posex/'+k+'.webp')).blob()],'a.webp'),1)).prev,sc=360/Math.max(...P.map(t=>t.height)),c=document.createElement('canvas');c.width=1280;c.height=1092;const x=c.getContext('2d'),r=[];for(let i=0;i<9;i++){const t=P[i%3],w=Math.round(t.width*sc),h=Math.round(t.height*sc),X=(i%3)*425,Y=Math.floor(i/3)*364;x.drawImage(t,X,Y,w,h);r.push([X,Y,w,h])}
  out[n]={u:c.toDataURL(),r}}return out},N);
N.forEach(([n],i)=>{const u='https://lh3.googleusercontent.com/d/o'+i;imgs[u]=Buffer.from(at[n].u.split(',')[1],'base64');B.STORE.pets['x'+i].pose={u,r:at[n].r,a:[70,28],h:[0,0,0,0,0,0,0,0,0],s:'',b:'keep',on:1,bk:[1,2,60,90,0]}});
console.log('原本 9 格大小',N.map(([n],i)=>n+' '+Math.round(imgs['https://lh3.googleusercontent.com/d/o'+i].length/1024)+'KB').join('、'));
await pg.evaluate(()=>sync(true));const T=[];const iv=setInterval(async()=>{try{const t=await pg.evaluate(()=>document.querySelector('#toast.show')?document.getElementById('toast').textContent:'');if(t&&T[T.length-1]!==t)T.push(t)}catch(e){}},250);
await pg.evaluate(()=>poseXFix());await pg.waitForTimeout(2500);clearInterval(iv);console.log('上傳',JSON.stringify(up));console.log('提示',T);
let bad=0;N.forEach(([n],i)=>{const o=B.STORE.pets['x'+i].pose,g=o.r.length===12&&o.b==='keep'&&o.bk;if(!g)bad++;console.log(g?'OK ':'BAD',n,o.r.length+'格','存檔長度',JSON.stringify(o).length)});
console.log('別人家的布丁沒被動',!B.STORE.pets.other.pose);
// 畫出每隻存好的 12 格
await pg.evaluate(async L=>{const d=document.createElement('div');d.id='vv';d.style.cssText='position:fixed;inset:0;z-index:999999;background:#cfe3d4;overflow:auto;width:1300px';document.body.appendChild(d);for(const [n,o] of L){const im=await new Promise(r=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>r(i);i.src=o.u});const w=document.createElement('div');w.style.cssText='display:flex;align-items:flex-end;height:110px';o.r.forEach(r=>{const c=document.createElement('canvas');c.width=r[2];c.height=r[3];c.getContext('2d').drawImage(im,...r,0,0,r[2],r[3]);c.style.cssText='height:'+r[3]/o.r[0][3]*90+'px;margin:3px;outline:1px solid #f008';w.appendChild(c)});d.appendChild(w)}},N.map(([n],i)=>[n,B.STORE.pets['x'+i].pose]));
await pg.setViewportSize({width:1300,height:600});await pg.waitForTimeout(500);await pg.screenshot({path:OUT+'/posex.png'});
await br.close();process.exit(bad?1:0)})().catch(e=>{console.error(e);process.exit(1)});
