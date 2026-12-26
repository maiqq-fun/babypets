// 毛很多｜小島天氣
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 🌧️ 小島天氣 =================
let wxNow=null;
const wxKind=()=>wxNow==='rain'?'rain':'';
function drawWx(){const el=$('#wx');if(!el)return;const k=wxKind();if(el.dataset.k===k)return;el.dataset.k=k;el.innerHTML='';el.className='wx '+k;if(!k)return;
  el.innerHTML=skyLayers([[150,260,9,.6,1.6],[110,190,7,.45,1.1]])}
// v3.94：雨改成兩層「整片會動的圖」（原本 70 顆各自一層，手機很燙）
// 每層 [格寬px, 格高px, 每格幾顆, 粒大小, 秒數]；往下（斜）移動剛好一格，看不出接縫
function skyLayers(L){const rnd=(a,b)=>a+Math.random()*(b-a);return L.map(([w,h,n,z,s],j)=>{const g=[];for(let i=0;i<n;i++){const x=rnd(0,100).toFixed(1),y=rnd(0,100).toFixed(1),r=z;
    g.push(`radial-gradient(1px ${r.toFixed(1)}px at ${x}% ${y}%,rgba(225,238,255,.75),rgba(225,238,255,0))`)}
  return `<div class="skl" style="--w:${w}px;--h:${h}px;background-image:${g.join(',')};background-size:${w}px ${h}px;animation-duration:${s}s;animation-timing-function:steps(${Math.round(s*30)});opacity:${j?.75:1}"></div>`}).join('')}
async function loadWx(){try{const c=JSON.parse(localStorage.getItem('mhd_wx')||'null');if(c&&Date.now()-c.t<30*60e3){wxNow=c.k;drawWx();return}}catch(e){}
  try{const r=await fetch('https://api.open-meteo.com/v1/forecast?latitude=25.04&longitude=121.56&current=precipitation,weather_code&timezone=Asia%2FTaipei');const j=await r.json();const wc=+(j.current&&j.current.weather_code),pr=+(j.current&&j.current.precipitation);
    wxNow=((wc>=51&&wc<=67)||(wc>=80&&wc<=82)||wc>=95||pr>0.1)?'rain':'';try{localStorage.setItem('mhd_wx',JSON.stringify({t:Date.now(),k:wxNow}))}catch(e){}}catch(e){wxNow=null}
  drawWx()}
drawWx();loadWx();setInterval(loadWx,30*60e3);



