const {chromium}=require('playwright'),fs=require('fs');
(async()=>{const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH,args:['--no-sandbox']});
try{for(const prefix of ['current']){
const p=await b.newPage(),[h,a,i]=[0,1,2].map(n=>fs.readFileSync(['js/home.js','js/island.js','isle5.js'][n],'utf8'));
const part=(s,x,y)=>s.slice(s.indexOf(x),s.indexOf(y,s.indexOf(x)));
await p.setContent('<div id="island"><div class="i5d"></div></div><div id="floor"><img></div><button id="back"></button><div id="home"></div>');
await p.addScriptTag({content:`
const $=s=>document.querySelector(s),V=$('#island'),IT=[],jobPlaces={},ED=false,sc=()=>1,tx=()=>0,zi=o=>o.id,AR={a:1},DB={me:null},localStorage={getItem:()=>'[1,2,3,4,5,6]'},gameBusy=()=>false,house=id=>({room:id,toys:[{item:'x'},{item:'x'}]}),isParkH=isMhH=()=>false,roomImg=id=>'r'+id,itemSrc=x=>x;
let count=0,peak=0,active=0,home=null,placing=null,ONLINE=false,raf=0;
const mhWait=xtTipOff=hTpEnd=renderIsland=renderFoot=()=>{};
async function warmUrl(){count++;peak=Math.max(peak,++active);await new Promise(r=>setTimeout(r,10));active--}
${part(h,'const HPF=', 'function warmUrl')}
${part(h,"$('#back').onclick=", '// ----------')}
${part(a,'const A3=', '// 🎨')}
${part(i,'function hit(e)', '// v9.54（島主')}
async function test(){
for(let j=0;j<100;j++){const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d');x.fillStyle='rgb('+j+',0,0)';x.fillRect(j===99?80:0,0,160,160);const src=c.toDataURL(),el=document.createElement('div'),im=new Image();im.src=src;el.append(im);V.append(el);await im.decode();IT.push({id:j,kind:'h',w:160,img:'a',x:80+(j===99?98:j)*200,y:160,el,src});${i.includes('a3Load(src)')?'a3Load(src)':''}}
await new Promise(r=>setTimeout(r,100));
const bytes=()=>Object.values(A3).reduce((a,m)=>a+(m.d?.byteLength||0),0);
const before=bytes();
for(let j=0;j<200;j++){const k=j<100?j%99:j*37%99;if(hit({clientX:k*200+20,clientY:20})?.id!==k)throw Error('tap '+k);home={pets:[]};$('#back').click()}
if(hit({clientX:98*200+140,clientY:20}).id!==99)throw Error('overlap');
IT[99].fl=true;if(hit({clientX:98*200+20,clientY:20}).id!==99||hit({clientX:98*200+140,clientY:20}).id!==98)throw Error('flip');
homePrefetch();await new Promise(r=>setTimeout(r,30));V.classList.add('hidden');const started=count;await new Promise(r=>setTimeout(r,230));const extra=count-started;V.classList.remove('hidden');homePrefetch();await new Promise(r=>setTimeout(r,800));
return {before,after:bytes(),peak,extra,count,floor:$('#floor').childElementCount}}
`});const result=await p.evaluate(()=>test());console.log(prefix,result);if((result.before||result.after>1228800||result.peak!==1||result.extra||result.count!==7||result.floor))throw Error('regression');await p.close()}}finally{await b.close()}})()
