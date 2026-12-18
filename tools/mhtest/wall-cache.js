// Compare retained canvas pixels and pixel hashes with the previous mansion renderer.
const harness=require('./h.js');
const fs=require('node:fs');
const assert=require('node:assert/strict');
const {execFileSync}=require('node:child_process');

async function measure(ref){
  const src=ref?execFileSync('git',['show',ref+':mansion.js'],{encoding:'utf8',maxBuffer:5e6}):fs.readFileSync('mansion.js','utf8');
  const hook='window.MH={wpTile,cache:()=>WPT instanceof Map?[...WPT.values()]:Object.values(WPT),';
  const {pg,br}=await harness({beforeLoad:page=>page.route('http://t/mansion.js*',
    route=>route.fulfill({contentType:'application/javascript',body:src.replace('window.MH={',hook)}))});
  try{
    const result=await pg.evaluate(async()=>{
      const hashes=[],pixels=()=>MH.cache().reduce((n,c)=>n+c.width*c.height,0);
      let peak=0;
      for(const i of [...Array.from({length:16},(_,j)=>j+1),1]){
        const k='w3_'+String(i).padStart(2,'0'),im=new Image();
        im.src=MH.img(k);
        await im.decode();
        for(const z of [.6,.8,1,1.2]){
          const c=MH.wpTile(k,im,z);
          if(MH.wpTile(k,im,z)!==c)throw Error('miss on repeat');
          const rgba=c.getContext('2d').getImageData(0,0,c.width,c.height).data;
          let h=0;
          for(const b of rgba)h=(Math.imul(h,31)+b)|0;
          hashes.push([c.width,c.height,h]);
          peak=Math.max(peak,pixels());
        }
      }
      return {hashes,peak,entries:MH.cache().length};
    });
    console.log(ref||'current',result.peak,result.entries);
    return result;
  }finally{await br.close()}
}
(async()=>{
  const old=process.argv[2]&&await measure(process.argv[2]);
  const current=await measure();
  if(old)assert.deepEqual(current.hashes,old.hashes);
  assert(current.peak<=4*1024*1024);
})().catch(e=>{console.error(e);process.exit(1)});
