function loadImg(src){return new Promise(res=>{const i=new Image();if(/^https?:/.test(src)&&!src.startsWith(location.origin))i.crossOrigin='anonymous';i.onload=()=>res(i);i.onerror=()=>res(null);i.src=src})}
// 豪宅的樓層比視窗寬。直接用螢幕座標繪製，避免 WebKit 縮放 foreignObject 時擴大取景範圍。
async function mansionPhoto(view){
  const R=view.getBoundingClientRect(), W=R.width,H=R.height;
  if(!W||!H)return null;
  const cv=document.createElement('canvas'),s=Math.min(devicePixelRatio||1,3,4096/Math.max(W,H));
  cv.width=Math.round(W*s);cv.height=Math.round(H*s);
  const g=cv.getContext('2d'),queue=[],assets=new Map();
  g.scale(cv.width/W,cv.height/H);
  g.fillStyle='#4a3122';g.fillRect(0,0,W,H);
  const source=value=>{
    const url=/url\(["']?([^"')]+)/.exec(value)?.[1];
    if(!url)return null;
    if(!assets.has(url))assets.set(url,loadImg(url));
    return assets.get(url)
  };
  // 配件外框已包含旋轉，不能直接把原圖拉伸到外框。從姿勢、朝向與配件矩陣還原投影。
  function accessory(el,cs,x,y,w,h){
    const iw=parseFloat(cs.width),ih=parseFloat(cs.height);
    if(!iw||!ih)return null;
    let m=new DOMMatrix(cs.transform==='none'?undefined:cs.transform);
    for(let p=el.parentElement;p&&p!==view;p=p.parentElement){
      const t=getComputedStyle(p).transform;
      if(t==='none')continue;
      const a=new DOMMatrix(t);
      m=new DOMMatrix([a.a,a.b,a.c,a.d,0,0]).multiply(m)
    }
    // 以四角的實際投影對齊畫面座標，捲動、縮放只計算一次。
    const corners=[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]].map(([u,v])=>{
      const pt=m.transformPoint({x:u*iw,y:v*ih});
      return [pt.x/pt.w,pt.y/pt.w]
    });
    const axis=(i,offset,size)=>{
      const values=corners.map(p=>p[i]),lo=Math.min(...values),span=Math.max(...values)-lo;
      return values.map(v=>offset+(v-lo)*size/(span||1))
    };
    const X=axis(0,x,w),Y=axis(1,y,h);
    if(!m.m14&&!m.m24)return im=>{
      g.transform(X[1]-X[0],Y[1]-Y[0],X[3]-X[0],Y[3]-Y[0],X[0],Y[0]);
      g.drawImage(im,0,0,1,1)
    };
    // 有前後傾斜時，將外框內的像素反投影回原圖，保留透明邊緣。
    const U=corners.map(p=>p[0]),V=corners.map(p=>p[1]);
    const u0=Math.min(...U),v0=Math.min(...V),du=Math.max(...U)-u0,dv=Math.max(...V)-v0;
    return im=>{
      const tmp=document.createElement('canvas');
      const tw=tmp.width=Math.min(1536,Math.ceil(w*s)),th=tmp.height=Math.min(1536,Math.ceil(h*s));
      const t=tmp.getContext('2d');t.drawImage(im,0,0,tw,th);
      const src=t.getImageData(0,0,tw,th).data,out=t.createImageData(tw,th);
      for(let j=0;j<th;j++)for(let i=0;i<tw;i++){
        const u=u0+(i+.5)*du/tw,v=v0+(j+.5)*dv/th;
        const a=m.a-u*m.m14,b=m.b-v*m.m14,c=m.c-u*m.m24,d=m.d-v*m.m24;
        const e=u*m.m44-m.e,f=v*m.m44-m.f,det=a*d-b*c;
        const px=Math.floor(((e*d-c*f)/det/iw+.5)*tw),py=Math.floor(((a*f-b*e)/det/ih+.5)*th);
        if(px>=0&&px<tw&&py>=0&&py<th){
          const from=(py*tw+px)*4,to=(j*tw+i)*4;
          for(let k=0;k<4;k++)out.data[to+k]=src[from+k]
        }
      }
      t.putImageData(out,0,0);g.drawImage(tmp,x,y,w,h)
    }
  }
  // 先記錄整個可見區的座標及圖層，載入窗景時即使玩家繼續拖動也不會改變構圖。
  function record(el,alpha=1,flip=1,style){
    if(el.matches('.mpmenu,.petmenu,.zpart,.zhl,.ii.ic,button,.cam,.hud,.i5zm'))return;
    const cs=style||getComputedStyle(el);
    alpha*=Number(cs.opacity);
    if(!alpha||cs.display==='none'||cs.visibility==='hidden')return;
    if(cs.transform!=='none'&&new DOMMatrix(cs.transform).a<0)flip=-flip;
    const r=el.getBoundingClientRect(),x=r.left-R.left,y=r.top-R.top,w=r.width,h=r.height;
    if(w&&h&&x<W&&y<H&&x+w>0&&y+h>0){
      const image=el instanceof HTMLCanvasElement||el instanceof HTMLImageElement&&el.naturalWidth;
      const bg=image?null:source(cs.backgroundImage);
      const mask=bg&&source(cs.maskImage||cs.webkitMaskImage);
      const cover=(bg?cs.backgroundSize:cs.objectFit)==='cover';
      const text=el.matches('.nm,.plab,.mjar b,.landlb,.mpet.talk .msay,.npb,.note span,.note small,.mneon,.zzz')?el.innerText.trim():'';
      const color=cs.color,fill=el.matches('.stub,.slab')?'#e9d6b8':cs.backgroundColor;
      const font=cs.fontWeight+' '+parseFloat(cs.fontSize)*w/(el.offsetWidth||w)+'px '+cs.fontFamily;
      if(image||bg||text||fill!=='rgba(0, 0, 0, 0)'){
        const wear=image&&el.matches(".wear .acc")?accessory(el,cs,x,y,w,h):null;
        const paint=(im,mk)=>{
          g.save();g.globalAlpha=alpha;
          if(wear){wear(im);g.restore();return}
          if(flip<0&&!text){g.translate(2*x+w,0);g.scale(-1,1)}
          if(fill!=='rgba(0, 0, 0, 0)'){
            g.fillStyle=fill;
            if(text&&g.roundRect){g.beginPath();g.roundRect(x,y,w,h,h/2);g.fill()}
            else g.fillRect(x,y,w,h)
          }
          if(im){
            const iw=im.naturalWidth||im.width,ih=im.naturalHeight||im.height;
            const k=Math.max(w/iw,h/ih),z=w/(el.offsetWidth||w),bs=bg&&/^(-?[\d.]+)px (-?[\d.]+)px$/.exec(cs.backgroundSize),bp=bs&&/^(-?[\d.]+)px (-?[\d.]+)px$/.exec(cs.backgroundPosition);let dw=cover?iw*k:w,dh=cover?ih*k:h,ox=(w-dw)/2,oy=(h-dh)/2;
            if(bs){dw=bs[1]*z;dh=bs[2]*z;ox=bp?bp[1]*z:0;oy=bp?bp[2]*z:0}   // v9.76：背景有指定大小、位置的（旅客睡床蓋的那塊被子）照遊戲畫面畫，不要整張塞進框裡
            if(mk){
              const tmp=document.createElement('canvas');
              tmp.width=Math.ceil(w*s);tmp.height=Math.ceil(h*s);
              const t=tmp.getContext('2d');t.scale(tmp.width/w,tmp.height/h);
              t.drawImage(im,ox,oy,dw,dh);t.globalCompositeOperation='destination-in';
              t.drawImage(mk,0,0,w,h);g.drawImage(tmp,x,y,w,h)
            }else{
              g.beginPath();g.rect(x,y,w,h);g.clip();
              g.drawImage(im,x+ox,y+oy,dw,dh)
            }
          }
          if(text){g.font=font;g.fillStyle=color;g.textBaseline='middle';g.textAlign='center';g.fillText(text,x+w/2,y+h/2,w)}
          g.restore()
        };
        if(bg)queue.push(Promise.all([bg,mask]).then(([im,mk])=>()=>paint(im,mk)));
        else if(queue.length)queue.push(()=>paint(image?el:null));
        else paint(image?el:null)
      }
    }
    const kids=Array.from(el.children);
    if(kids.length===1)record(kids[0],alpha,flip);
    else if(kids.length>1){
      // 同一輪同步取景只讀一次樣式，同層維持 DOM 順序。
      const layers=kids.map(child=>{
        const style=getComputedStyle(child);
        return {child,style,z:parseInt(style.zIndex)||0}
      });
      layers.sort((a,b)=>a.z-b.z);
      for(const layer of layers)record(layer.child,alpha,flip,layer.style)
    }
  }
  record(view.querySelector('#mhworld'));
  for(const draw of await Promise.all(queue))draw();
  return cv.toDataURL('image/jpeg',.95)
}
// 在第一次 await 前凍結場景。只過濾副本，不改遊戲的介面和動畫。
async function snapshot(){
  const sample=document.querySelector('#sampleRoom canvas');
  if(sample)return sample.dataset.ready?sample.toDataURL('image/jpeg',.95):null;
  const scene=home?.fac ? home.fl.closest('.cwrap') :
    window.MH?.cur && $('#mhview') || (!$('#home').classList.contains('hidden') ? $('#home') : $('#island'));
  if(scene.id==="mhview"&&scene.querySelector("#mhworld"))return mansionPhoto(scene);
  const rect=scene.getBoundingClientRect(), W=rect.width,H=rect.height;
  if(!W||!H)return null;
  const ui='#pkui,#pkzm,.petmenu,#icol,#cami,#izreset,.irows,.irow2,.i5job,.i5zm,.i5tool,.i5sel,.i5pal,#island:has(#isle5v) #imap,.famtools,.visits,.petheads,#emptyhome,.hud,.cam,.ftog,.chead,.cbtns';
  const props=('display position top left width height box-sizing margin padding border border-radius background-color background-image background-position background-repeat background-size '+
    'overflow-x overflow-y z-index opacity visibility transform transform-origin translate rotate scale perspective transform-style backface-visibility '+
    'clip-path mask-image mask-size mask-position mask-repeat filter mix-blend-mode isolation box-shadow object-fit object-position image-rendering '+
    'font-family font-size font-weight font-style line-height letter-spacing text-align text-shadow white-space color vertical-align writing-mode '+
    'flex-direction flex-wrap justify-content align-items align-self gap grid-template-columns grid-template-rows order').split(' ');
  const jobs=[],files=new Map(),rules=[];
  function embed(url){
    if(url.startsWith('data:'))return Promise.resolve(url);
    if(!files.has(url))files.set(url,fetch(url,{cache:'force-cache'}).then(r=>{
      if(!r.ok)throw Error('photo asset');
      return r.blob()
    }).then(blob=>new Promise((resolve,reject)=>{
      const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)
    })));
    return files.get(url)
  }
  function styles(cs){
    const css=props.map(k=>k+':'+cs.getPropertyValue(k)).join(';');
    for(const [,url] of css.matchAll(/url\("([^"]+)"\)/g)){
      if(!url.startsWith('data:'))jobs.push(embed(url))
    }
    return css
  }
  function copy(el){
    if(el.nodeType===3)return el.cloneNode();
    if(el.nodeType!==1||el.matches(ui+',script,style,link'))return null;
    const cs=getComputedStyle(el);
    if(cs.display==='none'||cs.visibility==='hidden'||cs.opacity==='0')return null;
    if(el!==scene && (el.matches('img,.i5i,.i5ex')||el.parentElement.id==='mhworld')){
      const b=el.getBoundingClientRect();
      if(b.width&&b.height&&(b.right<rect.left||b.bottom<rect.top||b.left>rect.right||b.top>rect.bottom))return null
    }
    const n=document.createElement(el.matches('img,canvas')?'img':'div');
    n.style.cssText=styles(cs);
    if(el===scene)Object.assign(n.style,{position:'absolute',left:'0',top:'0',margin:'0',transform:'none',width:W+'px',height:H+'px',boxSizing:'border-box'});
    else if(el.parentElement.scrollLeft||el.parentElement.scrollTop)
      n.style.transform='translate('+(-el.parentElement.scrollLeft)+'px,'+(-el.parentElement.scrollTop)+'px) '+(cs.transform==='none'?'':cs.transform);
    if(el instanceof HTMLCanvasElement)n.src=el.toDataURL();
    else if(el instanceof HTMLImageElement){
      if(!el.naturalWidth)return null;
      jobs.push(embed(el.currentSrc||el.src).then(src=>n.src=src))
    }else{
      for(const side of ['::before','::after']){
        const ps=getComputedStyle(el,side);
        if(ps.content==='none'||ps.content==='normal')continue;
        if(!n.id)n.id='photo'+rules.length;
        rules.push('#'+n.id+side+'{content:'+ps.content+';'+styles(ps)+'}')
      }
      for(const child of el.childNodes){const c=copy(child);if(c)n.appendChild(c)}
    }
    return n
  }
  const root=copy(scene);
  const style=document.createElement('style');style.textContent=rules.join('\n');root.appendChild(style);
  await Promise.all(jobs);
  const resources=new Map();
  for(const [url,file] of files)resources.set(url,await file);
  const xml=new XMLSerializer().serializeToString(root).replace(
    /url\((?:&quot;|")([^"]*?)(?:&quot;|")\)/g,(token,url)=>{
      const data=resources.get(url.replaceAll('&amp;','&'));
      return data?'url('+data+')':token
    });
  const s=Math.min(Math.max(devicePixelRatio,2),3,4096/Math.max(W,H));
  const cv=document.createElement('canvas');cv.width=Math.round(W*s);cv.height=Math.round(H*s);
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+Math.ceil(W)+'" height="'+Math.ceil(H)+'"><foreignObject width="'+W+'" height="'+H+'">'+xml+'</foreignObject></svg>';
  const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  await img.decode();
  const ctx=cv.getContext('2d');ctx.fillStyle='#fffaee';ctx.fillRect(0,0,cv.width,cv.height);
  ctx.drawImage(img,0,0,W,H,0,0,cv.width,cv.height);
  return cv.toDataURL('image/jpeg',.95)
}
async function takePhoto(){
  const fl=document.createElement('div');fl.className='flash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),500);
  busy(true);let url=null;try{url=await snapshot()}catch(e){}busy(false);
  if(!url)return toast('這次拍照失敗了，再試一次');dmTick('photo');
  const canShare=!!(navigator.canShare&&window.File);
  openModal(`<h3>📷 拍好了！</h3><img src="${url}" alt="照片" class="shot"><p class="lead">${isIOS?(canShare?'按下面的按鈕，選「儲存影像」就會存到相簿；也可以長按照片':'長按照片，選「加入照片」就會存到相簿'):'可以下載或分享給朋友'}</p>
    <div class="row2">${canShare?`<button class="primary" id="pshare">${isIOS?'存到相簿／分享':'分享'}</button>`:''}${isIOS?'':`<a class="dl" id="pdl" href="${url}" download="毛很多-${todayTW()}.jpg">⬇️ 下載</a>`}</div>
    <div class="row2"><button data-close>關閉</button></div>`);
  if($('#pshare'))$('#pshare').onclick=async()=>{try{const b=await (await fetch(url)).blob(),f=new File([b],`毛很多-${todayTW()}.jpg`,{type:'image/jpeg'});
    if(navigator.canShare({files:[f]}))await navigator.share({files:[f],title:'毛很多'});else toast('這個瀏覽器不能直接分享，請用下載或長按存圖')}catch(e){if(e&&e.name!=='AbortError')toast('分享失敗，請用下載或長按存圖')}};
}
