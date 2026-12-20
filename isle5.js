// 🏝️ 新小島（12/17 島主試做，v8.74 給大家用）：土地 A｜豪宅區 B｜商店 B｜一般 B｜C。島主佈置（拖房子、裝飾）先記在島主手機（localStorage mhd_i5），按「擺好了」存到小島（後端 isle5Save），大家看到一樣的
(function(){
const AR={"ha00":0.771,"ha01":1.092,"ha02":0.844,"ha03":0.883,"ha04":0.854,"ha05":0.945,"ha06":1.045,"ha07":0.913,"ha08":0.95,"ha09":0.971,"ha10":0.977,"ha11":0.911,"ha12":0.952,"ha13":0.928,"ha14":0.857,"ha15":0.945,"ha16":0.864,"ha17":0.882,"hb00":0.946,"hb01":0.861,"hb02":0.868,"hb03":1.007,"hb04":0.804,"hb05":0.854,"hb06":0.932,"hb07":0.825,"hb08":0.814,"ma00":0.976,"ma01":0.982,"ma02":0.935,"ma03":0.965,"ma04":0.924,"ma05":0.95,"ma06":1.012,"mb00":1.012,"mb01":1.071,"mb02":0.994,"mb03":0.932,"mb04":0.994,"mb05":0.924,"mb06":1.006,"mb07":0.929,"mc00":1.006,"mc01":1.026,"mc02":1.021,"mc03":0.938,"mc04":0.985,"mc05":0.962,"mc06":0.956,"md00":0.944,"md01":1.082,"md02":1.126,"md03":0.971,"md04":0.982,"md05":0.985,"md06":1.029,"md07":0.994,"md08":0.991,"me03":0.879,"me04":0.988,"me05":0.912,"me06":0.985,"me07":0.921,"me08":0.921,"sh00":1.661,"sh01":1.45,"sh02":1.55,"sh03":1.417,"sh04":1.381,"gate":0.75,"ma00b":0.976,"ma04b":0.953,"mb03b":1.103,"mc01b":1.009,"mc02b":0.968};
const CSS=`#isle5v{position:absolute;inset:0;z-index:2500;background:#7cc6f0;touch-action:none;-webkit-user-select:none;user-select:none}
#isle5v .i5w{position:absolute;inset:0;overflow:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:none;scrollbar-width:none;touch-action:pan-x pan-y}
#isle5v .i5w::-webkit-scrollbar{display:none}
#isle5v .i5z{pointer-events:none}
#isle5v .i5d{position:absolute;left:0;top:0;transform-origin:0 0}
#isle5v .i5l{position:absolute;top:0;width:889px;margin-left:-1px;height:1774px;pointer-events:none}
#isle5v .i5i{position:absolute;transform:translate(-50%,-100%);pointer-events:none}
#isle5v .i5i img{display:block;width:100%}
#isle5v .i5i.fl img{transform:scaleX(-1)}
#island:has(#isle5v) #izreset{display:none}
#island:has(#isle5v) #imap{z-index:2600;pointer-events:none}
#island:has(#isle5v) #izoom{visibility:hidden}
#island:has(#isle5v) #imap .irows,#island:has(#isle5v) #imap #cami{pointer-events:auto}
#isle5v.p-night .i5l{filter:brightness(1.3) saturate(1.05)}
#isle5v.p-night .i5i.ks img,#isle5v.p-night .i5i.kg img{filter:brightness(.9) saturate(.92)}
#isle5v.p-night .i5i:not(.ks):not(.kg) img{filter:brightness(.88) saturate(.9)}
#isle5v.p-night .i5i.kd.kd.kd img{filter:brightness(.8) saturate(.85)}
#isle5v.p-night .i5i.kd.kd.kd img[src*=d115]{filter:brightness(.92) drop-shadow(0 -3px 7px rgba(255,214,120,.4))}
#isle5v.p-dawn .i5i img{filter:brightness(.95) saturate(.92)}
#isle5v.p-sunset .i5i img{filter:brightness(.95) sepia(.12)}
#isle5v .i5i b{position:absolute;left:50%;bottom:-4px;transform:translateX(-50%);font-size:26px;background:#fff8ec;border:3px solid #b9855a;border-radius:16px;padding:0 12px;white-space:nowrap;color:#6b4a35;line-height:1.35}
#isle5v .i5job{position:absolute;left:50%;top:-4px;transform:translate(-50%,-100%);display:flex;align-items:center;gap:4px;padding:3px 13px 3px 4px;border:2.5px solid #fff;border-radius:999px;background:linear-gradient(#ffb7a1,#ff8f7a);box-shadow:0 3px 0 #e06c5a,0 6px 10px #7a2f2040;color:#fff;font-size:19px;font-weight:900;letter-spacing:1px;white-space:nowrap;line-height:1.2;text-shadow:0 1px 0 #c9584a}
#isle5v .i5job img{width:28px;height:28px;border-radius:50%;background:#fff;padding:2px;box-sizing:border-box}
#isle5v .i5job::after{content:'';position:absolute;left:50%;bottom:-9px;transform:translateX(-50%);border:7px solid transparent;border-top:8px solid #ff8f7a;border-bottom:0}
#isle5v .i5i.mine b{background:#ffd9c2;border-color:#e0784a}
#isle5v.ed .i5i.sel{outline:4px dashed #ff5a7a;outline-offset:3px}
#isle5v.ed .i5w{touch-action:none}
#isle5v button{pointer-events:auto;border:0;border-radius:14px;background:#fff6e4;color:#6b4a35;font-weight:700;font-size:13px;padding:7px 12px;box-shadow:0 2px 0 rgba(0,0,0,.18);font-family:inherit}
#isle5v button:disabled{opacity:.4}
#isle5v .i5zm{position:absolute;left:10px;top:52%;display:flex;flex-direction:column;gap:6px}
#isle5v .i5zm button{width:36px;height:36px;padding:0;font-size:20px;border-radius:50%}
#isle5v .i5tool{position:absolute;right:8px;top:52%;display:flex;flex-direction:column;align-items:flex-end;gap:6px}
#isle5v .i5tool button{font-size:12px;padding:6px 10px;opacity:.92}
#isle5v.ed .i5e{background:#ffd36b}
#island:has(#isle5v.ed) #imap{z-index:2400}
#isle5v.p-night .i5i.kd.kd.kd img[src*=k_03]{filter:brightness(.92) drop-shadow(0 -3px 7px rgba(255,214,120,.4))}
#isle5v .i5i.pk::after{content:'';position:absolute;inset:0}
#isle5v .i5sel{position:absolute;left:50%;bottom:max(6px,env(safe-area-inset-bottom));transform:translateX(-50%);display:none;flex-wrap:wrap;justify-content:center;gap:5px;width:min(96%,380px);background:rgba(255,248,236,.95);border-radius:16px;padding:7px;box-shadow:0 3px 10px rgba(0,0,0,.2);z-index:5}
#isle5v .i5sel.on{display:flex}
#isle5v .i5sel button{font-size:12px;padding:6px 9px;background:#fff;border:1.5px solid #e7cfae;box-shadow:none}
#isle5v .i5sel button.on{background:#ffd36b}
#isle5v .i5sel .t{width:100%;text-align:center;font-size:12px;color:#8a6a50;font-weight:700}
#isle5v .i5pal{position:absolute;left:0;right:0;bottom:0;height:44%;background:#fff8ec;border-radius:18px 18px 0 0;box-shadow:0 -3px 12px rgba(0,0,0,.2);display:none;flex-direction:column;z-index:6}
#isle5v .i5pal.on{display:flex}
#isle5v .i5pal .tb{display:flex;gap:5px;padding:8px 8px 4px;align-items:center}
#isle5v .i5pal .tb button{font-size:12px;padding:6px 10px;background:#fff;border:1.5px solid #e7cfae;box-shadow:none;flex:none;white-space:nowrap}
#isle5v .i5pal .tb button.on{background:#ffd36b}
#isle5v .i5pal .tb .cl{margin-left:auto;position:sticky;right:0;box-shadow:-6px 0 6px #fff8ec}
#isle5v .i5pal .gr{flex:1;overflow:auto;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;padding:6px 8px 20px;align-content:start;touch-action:pan-y}
#isle5v .i5pal .gr div{aspect-ratio:1;background:#fff;border-radius:12px;display:flex;align-items:center;justify-content:center;border:1.5px solid #f0e0c8}
#isle5v .i5pal .gr img{width:84%;height:auto;aspect-ratio:1;object-fit:contain;min-width:0}
#isle5v .i5pal .hint{font-size:11px;color:#a58a73;padding:0 10px}
#isle5v .i5sg{position:absolute;display:flex;align-items:center;justify-content:center;text-align:center;color:#5a3b22;font-weight:900;line-height:1.08;overflow:hidden;white-space:pre;font-style:normal;pointer-events:none;text-shadow:0 1px 0 rgba(255,240,215,.6)}
#isle5v .i5sg,#isle5v .i5i b{font-weight:900;-webkit-text-stroke:.035em currentColor}
#isle5v.p-night .i5sg{filter:brightness(.88)}
#isle5v .i5pal .gr div.nm{aspect-ratio:auto;padding:10px 4px;font-size:13px;font-weight:700;color:#6b4a35;text-align:center}
#isle5v .i5pal .gr.nmg{grid-template-columns:repeat(3,minmax(0,1fr))}
#isle5v.pal .i5zm,#isle5v.pal .i5sel,#isle5v.pal .i5tool{display:none}
#isle5v .i5fx{position:absolute;left:0;top:0;height:1774px;pointer-events:none;z-index:4000;overflow:hidden}
#isle5v .i5fx .fm{position:absolute;left:0;animation:i5fly var(--d) linear infinite;animation-delay:var(--dl)}
#isle5v .i5fx .fs{background-repeat:no-repeat;background-size:var(--n) 100%;animation:i5flap var(--f) steps(var(--k)) infinite}
#isle5v .i5fx .bob{animation:i5bob 2.6s ease-in-out infinite alternate}
#isle5v .i5fx .fsh{opacity:.4}
#isle5v .i5fx .kt{position:absolute;transform-origin:50% 90%;animation:i5kite 3.4s ease-in-out infinite alternate}
@keyframes i5kite{from{rotate:-7deg;translate:-12px 0}to{rotate:8deg;translate:14px -16px}}
#isle5v .i5fx .crb{position:absolute;transform:translate(-50%,-100%)}
@keyframes i5fly{from{transform:translate(var(--x0),0)}to{transform:translate(var(--x1),var(--dy))}}
@keyframes i5flap{from{background-position:0 0}to{background-position:var(--e) 0}}
@keyframes i5bob{from{translate:0 -10px}to{translate:0 10px}}
#isle5v.p-night .i5fx .ngt{display:none}
#isle5v.p-night .i5fx .crb{filter:brightness(.85)}
#isle5v.p-night .i5fx .cl{filter:brightness(.55) saturate(.7);opacity:.75}
#isle5v .i5fx .stl{position:absolute;left:0;top:0;width:100%;height:620px;display:none;-webkit-mask-image:linear-gradient(#000 70%,transparent);mask-image:linear-gradient(#000 70%,transparent);animation:i5tw var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}
#isle5v.p-night .i5fx .stl{display:block}
@keyframes i5tw{from{opacity:.45}to{opacity:.95}}
#isle5v .i5i .fs{background-repeat:no-repeat;background-size:var(--n) 100%;animation:i5flap var(--f) steps(var(--k)) infinite}
#isle5v .i5i .kt2{transform-origin:50% 90%;animation:i5kite 3.4s ease-in-out infinite alternate}
#isle5v.p-night .i5i.kkt{display:none}
#isle5v .spk{position:absolute;left:0;width:100%;pointer-events:none;animation:i5tw2 var(--d) ease-in-out infinite alternate;animation-delay:var(--dl)}
@keyframes i5tw2{from{opacity:.08}to{opacity:.85}}
#isle5v.p-night .spk{filter:brightness(.55)}
#isle5v .i5pal .gr div.nm.w2{grid-column:span 2}
#isle5v.pz .i5fx,#isle5v.zout .i5fx{display:none}
#isle5v.zout .i5i .fs,#isle5v.zout .i5i .kt2{animation:none}
#isle5v.zin .stl,#isle5v.zin .spk{animation:none;opacity:.6}`;
const AR2={"d108":0.653,"d109":0.763,"d110":0.598,"d111":0.583,"d112":0.535,"d115":2.576,"d116":0.662,"d119":1.084,"p_00":1.027,"p_01":1.186,"p_02":0.974,"p_03":0.996,"p_04":0.775,"p_05":0.743,"p_06":0.729,"p_07":0.628,"p_08":0.787,"p_09":0.785,"p_10":0.428,"p_11":1.143,"p_12":1.064,"p_13":0.882,"p_14":0.839,"p_15":0.564,"r_00":1.037,"r_01":1.149,"r_02":0.957,"r_03":0.966,"r_04":1.162,"r_05":1.279,"r_06":1.189,"r_07":0.845,"r_08":0.736,"r_09":0.277,"r_10":0.872,"r_11":0.354,"r_12":0.795,"r_13":0.546,"r_14":0.206,"r_15":0.56};Object.assign(AR,AR2,{"fx_kite":0.996,"k_00":1.103,"k_01":0.917,"k_02":0.89,"k_03":3.083,"k_04":0.803,"k_05":0.66,"k_06":0.76,"k_07":0.787,"k_08":1.029,"k_09":0.79,"k_10":0.69,"k_11":0.496,"k_12":1.052,"k_13":1.27,"k_14":1.056,"k_15":1.128,"k_16":0.61,"k_17":0.93,"k_18":0.707,"k_19":0.772,"k_20":0.881,"k_21":0.418,"k_22":0.455,"k_23":0.66,"k_24":0.74,"k_25":0.757,"k_26":0.757,"k_27":0.973,"k_28":0.87,"k_29":0.69,"k_30":0.627,"k_31":0.957,"k_32":0.927,"k_33":0.857,"k_34":0.553,"k_35":0.703,"k_36":0.61,"k_37":0.529,"k_38":0.818,"k_39":0.529,"k_40":0.822,"k_41":0.577,"k_set":0.752});
// 裝飾預設位置（我先擺的）：[圖, x, y(底), 寬, 平的]；平的＝路、石頭、水池，畫在最下面
const DB_=[['p_00',70,775,190],['p_01',330,755,150],['p_02',615,770,190],['p_03',860,790,170],['p_04',40,1010,120],['p_06',455,975,85],['p_05',790,1020,115],
  ['p_10',600,1195,150],['p_08',300,1190,90],['p_07',60,1160,95],['p_13',855,1170,90],['p_14',245,1322,70],['p_15',700,1325,95],['p_09',580,1322,80],['d110',880,1318,90]];
const DS=[['r_06',445,1265,120,1],['r_06',445,1180,110,1],['r_15',445,1050,170,1],['d115',300,1010,40],['d115',590,1010,40],['p_12',30,1080,120],['p_02',870,780,170],['p_01',20,780,140],
  ['p_08',330,1320,85],['p_09',570,1320,80],['d115',90,1300,40],['d115',820,1300,40],['p_15',830,1325,80]];
const DA=[['p_00',560,760,200],['p_01',730,740,150],['p_03',430,800,160],['d112',640,1000,220,1],['d108',520,1030,110],['p_14',770,1080,70],['p_04',820,980,120],
  ['p_07',470,1180,95],['r_14',640,1230,140,1],['d119',780,1240,80],['p_15',360,1300,100],['p_11',880,1070,110]];
const DC=[['p_02',260,760,190],['p_01',420,750,150],['p_00',110,790,180],['d111',230,1020,200,1],['d109',360,1020,100],['p_13',120,1100,95],['p_05',60,960,120],
  ['p_14',320,1180,70],['d116',150,1260,140],['p_09',400,1290,80],['p_15',60,1310,95],['d115',470,1140,40]];
const PAL=[['植物',Array.from({length:16},(_,i)=>'p_'+String(i).padStart(2,'0'))],['小路',Array.from({length:16},(_,i)=>'r_'+String(i).padStart(2,'0'))],
  ['公園零件',['k_set'].concat(Array.from({length:42},(_,i)=>'k_'+String(i).padStart(2,'0')))],['其他',['d108','d109','d110','d111','d112','d115','d116','d119']],
  ['聖誕',["xmas/xt_tree", "xmas/xm_bigtree0", "xmas/xm_bigtree1", "xmas/xm_bigtree2", "xmas/xm_bigtree3", "xmas/xmd_tree", "xmas/xs_star", "xmas/xs_moon", "xmas/xs_cat", "xmas/xs_deer", "xmas/xs_flake", "xmas/xs_hat", "xmas/xo_red", "xmas/xo_gold", "xmas/xo_pink", "xmas/xo_mint", "xmas/xo_blue", "xmas/xo_snow", "xmas/xo_bell", "xmas/xo_bow", "xmas/xo_cane", "xmas/xo_gift", "xmas/xo_ginger", "xmas/xo_heart", "xmas/xo_paw", "xmas/xo_bone", "xmas/xo_fish", "xmas/xo_pine", "xmas/xg_warm", "xmas/xg_color", "xmas/xg_pearl", "xmas/xg_pom", "xmas/xg_sequin", "xmas/xg_velvet", "xmas/xm_gift_r", "xmas/xm_gift_g", "xmas/xm_gift_y", "xmas/xmd_gifts", "xmas/xmd_candy", "xmas/xmd_snowman", "xmas/xm_snowman", "xmas/xmd_snowball", "xmas/xmd_lantern", "xmas/xmd_lamp", "xmas/xmd_sleigh"]]];   // v9.23：聖誕樹和裝飾（圖在 assets/xmas/，島主自己擺、自己掛）
Object.assign(AR,{"xmas/xt_tree":1.594,"xmas/xm_bigtree0":1.229,"xmas/xm_bigtree1":1.229,"xmas/xm_bigtree2":1.229,"xmas/xm_bigtree3":1.489,"xmas/xmd_tree":1.271,"xmas/xs_star":0.993,"xmas/xs_moon":1.12,"xmas/xs_cat":1.053,"xmas/xs_deer":0.91,"xmas/xs_flake":1.183,"xmas/xs_hat":0.98,"xmas/xo_red":1.509,"xmas/xo_gold":1.509,"xmas/xo_pink":1.515,"xmas/xo_mint":1.509,"xmas/xo_blue":1.5,"xmas/xo_snow":1.407,"xmas/xo_bell":1.44,"xmas/xo_bow":1.14,"xmas/xo_cane":1.897,"xmas/xo_gift":1.328,"xmas/xo_ginger":1.366,"xmas/xo_heart":1.264,"xmas/xo_paw":1.23,"xmas/xo_bone":1.075,"xmas/xo_fish":1.03,"xmas/xo_pine":1.565,"xmas/xg_warm":0.378,"xmas/xg_color":0.357,"xmas/xg_pearl":0.323,"xmas/xg_pom":0.333,"xmas/xg_sequin":0.34,"xmas/xg_velvet":0.352,"xmas/xm_gift_r":0.884,"xmas/xm_gift_g":0.978,"xmas/xm_gift_y":1.017,"xmas/xmd_gifts":0.971,"xmas/xmd_candy":0.963,"xmas/xmd_snowman":1.15,"xmas/xm_snowman":0.943,"xmas/xmd_snowball":0.867,"xmas/xmd_lantern":1.358,"xmas/xmd_lamp":2.59,"xmas/xmd_sleigh":0.658});
const I5S=k=>(k.includes('/')?'assets/':A)+k;
const FLAT=k=>/^r_/.test(k)||/^k_(05|21|22|3[4-9]|4[01])$/.test(k)||/^d11[12]$/.test(k);
const DW=k=>/^xmas\/(xt_|xm_bigtree)/.test(k)?230:k==='xmas/xmd_tree'?170:/^xmas\/xo_/.test(k)?34:/^xmas\/xs_/.test(k)?56:/^xmas\/xg_/.test(k)?130:/^xmas\//.test(k)?90:k==='k_set'?380:k==='k_00'?230:k==='k_03'||k==='d115'?45:/^k_(3[4-9]|4[01])$/.test(k)?50:/^k_(1[89]|2[0-3])$/.test(k)?90:/^k_2[4-9]$/.test(k)?110:/^k_3[0-3]$/.test(k)?120:/^r_/.test(k)?150:140;
const SGN={k_24:[.25,.2,.92,.6],k_25:[.08,.2,.75,.6],k_26:[.1,.12,.9,.62],k_27:[.16,.2,.84,.64],k_28:[.15,.14,.85,.62],k_29:[.16,.17,.84,.58]};
const tplOf=(t,i)=>t==='A'?DA:t==='C'?DC:t==='s'?DS:/^(x[1-9]|y)/.test(t)?[]:DB_;
const A='assets/isle5/',LW=887,LH=1774,GY0=700,GY1=1420,ZMIN=.85,ZMAX=2.2,KEY='mhd_i5';
const HW={h:200,m:250,s:250,g:360};   // 寬度（土地座標）
const NP=Object.keys(AR).filter(k=>/^h[ab]/.test(k)),MP=Object.keys(AR).filter(k=>/^m[a-e]/.test(k));
// 每張 B 的預設位置（底部中間）
const SLOT=[[170,880],[450,860],[720,890],[300,1080],[600,1070],[150,1290],[440,1300],[730,1280]];
const jobPlaces={f_sh00:'center',f_sh01:'pshop',f_sh02:'shop',f_sh03:'deco',f_sh04:'arcade',f_gate:'park'};
let jobTimer;
function jobHints(){
  if(!V||ED)return;
  const seen=new Set(),now=Date.now();
  for(const o of IT){
    const place=jobPlaces[o.id]||(o.pk?'park':'');
    if(!place||!o.el)continue;
    const show=!seen.has(place)&&jobOpen(place,now).length;
    const badge=o.el.querySelector('.i5job');
    if(!show){badge?.remove();continue}
    seen.add(place);
    if(!badge){
      const tag=document.createElement('span');tag.className='i5job';tag.innerHTML='<img class="noic" src="assets/icon/me.webp?v=622" alt=""><span class="noic">徵才</span>';
      o.el.appendChild(tag)
    }
  }
}
const SHOPS=[['sh00','島民中心',150,930,()=>openCenter()],['sh01','毛毛商店',440,900,()=>openShopScene('pet')],['sh02','毛二街',730,930,()=>openShop2()],
  ['sh03','毛宅裝潢',190,1180,()=>decoStore()],['sh04','玩個毛',700,1180,()=>openArcade()],['gate','毛毛公園',445,1300,()=>parkOpen()]];
const hh=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
let V,Z=1,ED=false,PER=null,T=[],IT=[],SV={},SEL=null,UP=false;
const ADM=()=>{try{return !!localStorage.getItem('mhd_admin')}catch(e){return false}},srv=()=>typeof DB!=='undefined'&&DB.isle5&&DB.isle5.v?DB.isle5:null;
// 島主：手機上的比小島上的新（或小島上還沒有）＝用手機的、等一下傳上去；其他人＝小島上的
const load=()=>{const S=srv();let L=null;if(ADM())try{L=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
  const has=L&&typeof L==='object'&&Object.keys(L).length>0;UP=!!(has&&(!S||(+L._at||0)>+S.at));SV=UP||!S?(has?L:{}):JSON.parse(JSON.stringify(S.v))},
  keep=()=>{if(!ADM())return;SV._at=Date.now();try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}};
// 存到小島前：還沒拖過的房子也把現在的位置記下來（以後有新房子，舊的才不會跟著換位置）
function freeze(){SV._fz=1;IT.forEach(o=>{if(!/^[hm]$/.test(o.kind))return;const v=SV[o.id]=SV[o.id]||{};if(v.x==null||o.lt){v.t=o.t;v.x=o.x;v.y=o.y}if(!v.img||o.lt)v.img=o.img})}
async function upload(quiet){if(!ADM()||typeof adminCall!=='function')return;freeze();
  try{const r=await adminCall('isle5Save',{v:SV});SV._at=+r.at||Date.now();try{localStorage.setItem(KEY,JSON.stringify(SV))}catch(e){}DB.isle5={at:SV._at,v:JSON.parse(JSON.stringify(SV))};UP=false;toast(quiet?'新小島的佈置傳到小島了，大家都看得到':'存好了！大家看到的小島都換成這樣了')}
  catch(e){UP=true;toast('小島佈置沒存成功：'+e.message+'（先記在這支手機，等一下再進佈置按「擺好了」）')}}
function build(){
  const isO=h=>/^o/.test((SV[h.id]||{}).t||''),L=DB.houses.filter(h=>!isSpecialH(h)&&!isO(h)&&!h.npc),M=L.filter(isMH),N=L.filter(h=>!isMH(h)),O=DB.houses.filter(h=>!isSpecialH(h)&&isO(h)&&!h.npc);   // v9.27：以前外島的家（後端 v138 不再冬眠）照島主擺的位置留在最右邊那塊
  const nm=Math.max(1,Math.ceil(M.length/SLOT.length)),nn=Math.max(1,Math.ceil(N.length/SLOT.length));
  const XL=SV._x||{};T=['A','x0'];for(let i=1;i<=(XL.l||0);i++)T.push('x'+i);for(let i=0;i<nm;i++)T.push('m'+i);T.push('s');for(let i=0;i<nn;i++)T.push('n'+i);const no=Math.max(Math.ceil(O.length/SLOT.length),...Object.values(SV).map(v=>v&&/^o\d+$/.test(v.t)?+v.t.slice(1)+1:0));for(let i=0;i<no;i++)T.push('o'+i);for(let i=0;i<(XL.r||0);i++)T.push('y'+i);T.push('C');
  IT=[];
  const used=new Set(),LATE=[],put=(list,pre,pool0,kind0)=>{list.slice().sort((a,b)=>hh(a.id)-hh(b.id)).forEach((h,i)=>{
      const pool=pool0||(isMH(h)?MP:NP),kind=kind0||(isMH(h)?'m':'h'),sv=SV[h.id],bad=!!(sv&&sv.img&&AR[sv.img]&&!pool.includes(sv.img));let img=!bad&&sv&&sv.img;if(!img||!AR[img]){let j=hh(h.id+'i')%pool.length;for(let n=0;n<pool.length&&used.has(pool[j]);n++)j=(j+1)%pool.length;img=pool[j]}used.add(img);
      const t=pre+Math.floor(i/SLOT.length),s=SLOT[i%SLOT.length],jx=(hh(h.id+'x')%61)-30,jy=(hh(h.id+'y')%41)-20,o={id:h.id,h,img,kind,t,x:s[0]+jx,y:s[1]+jy,name:h.name,mine:isFamily(h.id),nw:!(sv&&sv.x!=null)};
      if(sv&&sv.x!=null&&sv.y!=null&&T.includes(sv.t)&&!bad)Object.assign(o,{t:sv.t,x:sv.x,y:sv.y});else if(SV._fz){o.lt=1;LATE.push([o,pre])}IT.push(o)})};
  put(M,'m',MP,'m');put(N,'n',NP,'h');put(O,'o',null,null);
  T.forEach((t,ti)=>{const L=tplOf(t),fl=/^[mn]/.test(t)&&ti%2;L.forEach(([img,x,y,w,flat],j)=>{const id='d_'+t+'_'+j,sv=SV[id];if(sv&&sv.off)return;
    IT.push(dec({id,img,kind:'d',w,flat:!!flat,fl:!!fl,t,x:fl?LW-x:x,y,name:''},sv))})});
  Object.keys(SV).forEach(id=>{const sv=SV[id];if(!sv||!sv.add||sv.off||!AR[sv.img])return;if(sv.eh){IT.push(dec({id,add:1,img:sv.img,kind:'e',w:MP.includes(sv.img)?HW.m:HW.h,t:'s',x:LW/2,y:1000,name:'',go:()=>toast('這是空房子，還沒有人住')},sv));return}IT.push(dec({id,add:1,img:sv.img,kind:'d',w:DW(sv.img),flat:FLAT(sv.img),fl:false,t:'s',x:LW/2,y:1000,name:''},sv))});
  SHOPS.forEach(([img,name,x,y,go])=>{const sv=SV['f_'+img];if(sv&&sv.off)return;const o=dec({id:'f_'+img,img,kind:img==='gate'?'g':'s',label:img==='gate'?'':name,t:'s',x,y,name,go},sv);if(img==='gate'&&sv&&sv.img&&AR[sv.img])o.img=sv.img;IT.push(o)});
  IT.forEach(o=>{const v=SV[o.id];if(!v)return;if(o.kind==='d'&&v.pk){o.pk=1;o.go=SHOPS[5][4]}if((o.kind==='h'||o.kind==='m')&&v.zb)o.zb=v.zb});
  {const sv=SV.kite;if(!(sv&&sv.off))IT.push(dec({id:'kite',kind:'kt',img:'fx_kite',w:200,t:'C',x:570,y:600,name:''},sv))}
  // 新搬來的家／剛升級豪宅：在自己那一區找一個沒有房子、店的空位（佈置過的小島才這樣，沒佈置過照原本排法）
  moveIn(LATE);
  LATE.forEach(([o,pre],k)=>{if(LATE[k][2])return;const B=IT.filter(q=>q!==o&&/^[hmesg]$/.test(q.kind)&&!LATE.some(l=>l[0]===q&&!l[2])),n=T.filter(t=>t[0]===pre).length,TI=[...Array(n).keys()],SL=pre==='m'?SLOT.slice().sort((a,b)=>b[0]-a[0]):SLOT;if(pre==='m')TI.reverse();
    for(const ti of TI)for(const s of SL){const t=pre+ti,X=tx(t)+s[0];if(B.every(q=>Math.hypot(tx(q.t)+q.x-X,(q.y-s[1])*1.6)>170)){Object.assign(o,{t,x:s[0],y:s[1]});LATE.find(l=>l[0]===o)[2]=1;return}}})
  npcIn();
  IT.forEach(o=>{if(o.mine&&(o.kind==='h'||o.kind==='m'))o.w=Math.round(HW[o.kind]*1.1)});
  const HS=IT.filter(q=>/^[hme]$/.test(q.kind));if(!SV._sg&&HS.some(q=>q.kind!=='e'))mig(HS);
  const S=SGS();HS.forEach(h=>{const v=SV[h.id]||{},k=h.mine?'k_27':v.sk===undefined?S.k:v.sk;if(!k||!SGN[k])return;
    const o={id:'sg_'+h.id,kind:'sn',img:k,w:S.w,fl:!!v.sf,link:h,hn:h.id,sd:v.sd||-1,name:'',go:h.go||(()=>openHome(h.id))};sgPut(o);h.sg=o.id;IT.push(o)})}
// 換位置（v9.44 島主 12/20，取代 v9.12 emptyIn）：以商店為中心，豪宅往左、一般家往右，離商店近的先補。已經擺好的家都不動，只動下面這幾種：
// 新島民＝住離商店最近的空房子（沒有門牌）；升級豪宅＝住離商店最近的 NPC 豪宅（綠門牌，NPC 撤掉），原本的家變空房子；降回一般家＝原本的豪宅變 NPC 家，自己住離商店最近的空房子。都沒有空的才照舊找空地（豪宅從商店往左找）
function moveIn(LATE){const S=SGS(),sk=q=>(SV[q.id]||{}).sk===undefined?S.k:SV[q.id].sk,SX=tx('s')+LW/2,dist=q=>Math.abs(tx(q.t)+q.x-SX);let ch=0;
  const take=(o,l,ok)=>{const e=IT.filter(q=>q.kind==='e'&&!q.gone&&ok(q)).sort((a,b)=>dist(a)-dist(b))[0];if(!e)return;const ev=SV[e.id]||{};Object.assign(o,{t:e.t,x:e.x,y:e.y});if((o.kind==='m'?MP:NP).includes(e.img))o.img=e.img;l[2]=1;e.gone=1;
    const v=SV[o.id]=Object.assign(SV[o.id]||{},{t:o.t,x:o.x,y:o.y,img:o.img});if(ev.sd!==undefined)v.sd=ev.sd;else delete v.sd;SV[e.id]=Object.assign(ev,{off:1});ch=1};
  const leave=(o,old,npc)=>{if(!old||!T.includes(old.t)||!AR[old.img])return;let n=0;while(SV['e5'+o.id+'_'+n])n++;const id='e5'+o.id+'_'+n,v=SV[id]={add:1,eh:1,img:old.img,t:old.t,x:old.x,y:old.y,sk:npc?'k_28':''};if(old.sd!==undefined)v.sd=old.sd;
    IT.push(dec({id,add:1,img:old.img,kind:'e',w:MP.includes(old.img)?HW.m:HW.h,t:old.t,x:old.x,y:old.y,name:'',go:()=>toast('這是空房子，還沒有人住')},v));ch=1};
  const free=q=>sk(q)==='',isM=q=>MP.includes(q.img);
  LATE.forEach(l=>{const o=l[0],sv=SV[o.id];if(o.nw)return take(o,l,q=>free(q)&&!isM(q));const old=sv&&sv.x!=null?{t:sv.t,x:sv.x,y:sv.y,img:sv.img,sd:sv.sd}:null;
    if(o.kind==='m'){take(o,l,q=>isM(q)&&(free(q)||sk(q)==='k_28'));leave(o,old,false)}else{take(o,l,q=>free(q)&&!isM(q));leave(o,old,true)}});
  if(ch){IT=IT.filter(q=>!q.gone);if(ADM()){keep();UP=true}}}
// NPC 入住（12/18 島主）：綠色門牌（k_28）的空房子＝NPC 的家（跟舊小島一樣自動佈置）。SV[空房子].np＝NPC 編號（舊小島的房子號碼）；還沒有的照左到右，先給舊小島現在住著的 NPC（直接搬過來），不夠再找新的。島主手機會記下來傳到小島
function npcIn(){if(typeof npcHouse!=='function')return;const S=SGS(),E=IT.filter(o=>o.kind==='e'&&(((SV[o.id]||{}).sk===undefined?S.k:SV[o.id].sk)==='k_28')).sort((a,b)=>tx(a.t)+a.x-tx(b.t)-b.x);if(!E.length)return;
  const ok=s=>is3(s),tk=new Set(E.map(o=>+(SV[o.id]||{}).np).filter(ok)),all=Array.from({length:S3N},(_,k)=>S3+k);let ch=0;
  E.forEach(o=>{const v=SV[o.id]||{};let s=+v.np;if(!ok(s)){s=all.find(q=>!tk.has(q));if(!s)return;tk.add(s);if(ADM()){SV[o.id]=Object.assign(v,{np:s});ch=1}}const h=npcHouse(s);if(!h)return;o.npc=s;o.name=h.name;o.go=()=>openHome(h.id)});
  if(ch){keep();UP=true}}
// 門牌（12/18 島主）：每間房子（有人住＋空房子）一個門牌，跟房子鎖在一起；距離、大小全部一樣（SV._sg＝{rx 離房子多遠（房子寬的幾倍）,dy 往下多少,w 寬,k 預設款式}）
// 每間自己的：SV[房子].sk 款式（''＝不要門牌）、sd 在左 -1／右 1、sf 翻面、st 空房子門牌上的字
const G=o=>tx(o.t)+o.x,Wd=o=>o.w||HW[o.kind];
const SGS=()=>SV._sg||{rx:.45,dy:12,w:110,k:'k_29'};
function sgXY(s,X,Y){const S=SGS(),h=s.link;return [(X==null?G(h):X)+s.sd*S.rx*Wd(h),(Y==null?h.y:Y)+S.dy]}
function putX(o,X){X=Math.max(20,Math.min(T.length*LW-20,X));const i=Math.max(0,Math.min(T.length-1,Math.floor(X/LW)));o.t=T[i];o.x=Math.round(X-i*LW)}
function sgPut(s,X,Y){const [x,y]=sgXY(s,X,Y);putX(s,x);s.y=Math.round(y)}
// 第一次：島主原本擺的立牌（有寫門牌的）變成跟房子鎖在一起，距離、大小取平均；原本的立牌收起來。改之前存 mhd_i5bak2
function mig(HS){try{localStorage.setItem('mhd_i5bak2',JSON.stringify(SV))}catch(e){}
  const D=IT.filter(o=>o.kind==='d'&&SGN[o.img]),P=[],pr=[],us=new Set(),hu=new Set();
  D.forEach(o=>{const v=SV[o.id];if(v&&v.hn){const h=HS.find(q=>q.id===v.hn);if(h&&!hu.has(h)){P.push([o,h]);us.add(o);hu.add(h)}}});
  D.forEach(o=>{const v=SV[o.id];if(us.has(o)||(v&&v.hn===''))return;HS.forEach(h=>{if(hu.has(h))return;const dd=Math.abs(G(h)-G(o))+Math.abs(h.y-o.y)*1.5;if(dd<600)pr.push([dd,o,h])})});
  pr.sort((a,b)=>a[0]-b[0]).forEach(([dd,o,h])=>{if(us.has(o)||hu.has(h))return;us.add(o);hu.add(h);P.push([o,h])});
  const S={rx:.45,dy:12,w:110,k:'k_29'};
  if(P.length){let rx=0,dy=0,w=0;const n={};P.forEach(([o,h])=>{rx+=Math.abs(G(o)-G(h))/Wd(h);dy+=o.y-h.y;w+=o.w||DW(o.img);n[o.img]=(n[o.img]||0)+1});
    S.rx=+Math.max(.15,Math.min(.9,rx/P.length)).toFixed(3);S.dy=Math.round(Math.max(-40,Math.min(120,dy/P.length)));S.w=Math.round(Math.max(60,Math.min(220,w/P.length)));S.k=Object.keys(n).sort((a,b)=>n[b]-n[a])[0];
    P.forEach(([o,h])=>{SV[h.id]=Object.assign(SV[h.id]||{},{sk:o.img,sd:G(o)<G(h)?-1:1,sf:o.fl?1:0});SV[o.id]=Object.assign(SV[o.id]||{},{off:1})});
    IT=IT.filter(o=>!us.has(o))}
  SV._sg=S;keep()}
function dec(o,sv){if(!sv)return o;['x','y','w','zb'].forEach(k=>{if(sv[k]!=null)o[k]=sv[k]});if(sv.t&&T.includes(sv.t))o.t=sv.t;if(sv.fl!=null)o.fl=!!sv.fl;if(sv.flat!=null)o.flat=!!sv.flat;return o}
const zmin=(width,height)=>Math.min(ZMIN,width*LH/(height*T.length*LW));
let SA=0,RO=null;   // v9.67：SA＝小島實際畫的大小。螢幕高度變了（iPhone 工具列縮放、從家裡回來）算點擊位置要用畫的大小，不然點不到右邊的家
function lay(height=VH(),s=height/LH*Z){const wd=V.querySelector('.i5d');SA=s;wd.style.transform=`scale(${s})`;const top=Math.max(0,(height-LH*s)/2);wd.style.top=top+'px';const eh=Math.min(30000,Math.max(0,Math.ceil(top/s)+4));wd.querySelectorAll('.i5ex').forEach(e=>{e.style.height=eh+'px';if(e.classList.contains('up'))e.style.top=-eh+'px'});V.querySelector('.i5z').style.cssText=`width:${T.length*LW*s}px;height:${LH*s}px`}
const VW=()=>V.clientWidth||innerWidth,VH=()=>V.clientHeight||innerHeight;
const zi=(o,y)=>o.flat?Math.round(y/10+(o.zb||0)/10):Math.round(y+(o.zb||0)),tx=t=>T.indexOf(t)*LW,sc=()=>SA||VH()/LH*Z;
const crabTimers=new Map();
function stopCrabs(){
  crabTimers.forEach(id=>clearTimeout(id));
  crabTimers.clear();
}
const tileKey=t=>t==='A'||t==='C'?t:'B';
const tileUrl=(k,p)=>A+k+'_'+p+'.webp'+(k==='B'?'':'?v=2');
const objectUrl=(o,p)=>I5S(o.img)+((p==='night'||p==='sunset')&&(o.kind==='h'||o.kind==='m')?'_l':'')+'.webp?v=2';
let pendingSky=null;
async function changeSky(p){
  if(pendingSky?.p===p)return;
  const ticket=pendingSky={p};
  const urls=new Set(),w0=V.querySelector('.i5w'),s0=sc(),L0=w0.scrollLeft/s0-LW,R0=(w0.scrollLeft+VW())/s0+LW,near=x=>x>=L0&&x<=R0;   // v9.60：只先準備眼前附近的圖（原本全島一次解開，iPhone 記憶體暴增）
  for(const k of new Set(T.filter((t,i)=>near(i*LW)||near((i+1)*LW)).map(tileKey))){
    urls.add(tileUrl(k,p));
    for(const part of ['sky','sea'])urls.add(A+part+'_'+k+'_'+p+'.webp?v=3');
  }
  for(const o of IT)if(o.kind!=='kt'&&o.src!==objectUrl(o,p)&&near(tx(o.t)+o.x))urls.add(objectUrl(o,p));
  // Hold the decoded images through the frame that replaces the old scene.
  const images=Array.from(urls,src=>{const im=new Image();im.src=src;return im});
  try{
    await Promise.all(images.map(im=>im.decode()));
  }catch(e){
    if(pendingSky===ticket){pendingSky=null;toast('小島圖片載入失敗，請再切換一次')}
    return;
  }
  requestAnimationFrame(()=>{
    if(pendingSky!==ticket)return;
    pendingSky=null;
    if(!V||ED||period()!==p)return;
    refreshMap(images);
  });
}
function draw(images=[]){
  stopCrabs();
  const p=PER||period(),w=V.querySelector('.i5w'),wd=V.querySelector('.i5d');wd.innerHTML='';const s=sc();
  wd.style.width=T.length*LW+'px';wd.style.height=LH+'px';lay();
  T.forEach((t,i)=>{const im=document.createElement('img');im.className='i5l';im.loading='lazy';im.decoding='async';const tk=tileKey(t);im.src=tileUrl(tk,p);im.style.left=i*LW+'px';im.draggable=false;wd.appendChild(im);
    const ex=document.createElement('div');ex.className='i5ex';ex.style.cssText=`position:absolute;left:${i*LW}px;top:${LH}px;width:${LW}px;height:0;overflow:hidden;pointer-events:none;background:url(${A}sea_${tk}_${p}.webp?v=3) 0 0/${LW+1}px auto repeat-y`;wd.appendChild(ex);
    const up=document.createElement('div');up.className='i5ex up';up.style.cssText=`position:absolute;left:${i*LW}px;top:0;width:${LW}px;height:0;overflow:hidden;pointer-events:none;background:url(${A}sky_${tk}_${p}.webp?v=3) 0 100%/${LW+1}px auto repeat-y`;wd.appendChild(up)});
  V.className='i5 p-'+p+(ED?' ed':'')+(Z>1.05?' zin':'')+(Z<.97?' zout':'')+(V.classList.contains('pz')?' pz':'');
  IT.forEach(o=>{const el=document.createElement("div"),W=o.w||HW[o.kind],src=objectUrl(o,p);o.el=el;o.src=src;el.className='i5i k'+o.kind+(o.kind==='kt'?' kkt':'')+(o.mine?' mine':'')+(o.fl?' fl':'')+(SEL===o.id?' sel':'');
    el.innerHTML=(o.kind==='kt'?`<div class="kt2" style="height:${W*AR.fx_kite}px"><div class="fs" style="width:100%;height:100%;background-image:url(${A}fx_kite.webp);--n:200%;--e:200%;--k:2;--f:.9s"></div></div>`:`<img src="${src}" alt="" draggable="false" loading="lazy" decoding="async">`)+`${o.name&&!o.sg&&(!o.label||o.id==='f_sh02')?`<b>${esc(o.name)}</b>`:''}${o.hn?sgTxt(o,W):''}`;el.style.cssText=`left:${tx(o.t)+o.x}px;top:${o.y}px;width:${W}px;z-index:${zi(o,o.y)}`;wd.appendChild(el);if(o.kind!=='kt'&&typeof a3Load==='function')a3Load(src)});
  jobHints();fx(wd);bg(p);LSIG=sigOf(p);
  if(images.length)requestAnimationFrame(()=>{images.length=0});
}
// 天上飛的：海鷗、藍鳥、風箏（12/18 島主素材 fly.png，tools/isle5/cut_fly.py）
const FXS={gull:[185,139,4,.3],blue:[143,111,4,.24],fishw:[128,74,4,.7],crabw:[118,76,4,.45]};
function fxSp(k,sc){const [w,h,n,f]=FXS[k];return `<div class="fs" style="width:${w*sc}px;height:${h*sc}px;background-image:url(${A}fx_${k}.webp?v=2);--n:${n*100}%;--e:${n/(n-1)*100}%;--k:${n};--f:${f}s"></div>`}
const FXI=(n,w,st)=>`<img src="${A}fx_${n}.webp" style="display:block;width:${w}px;${st||''}" alt="">`;
// 雲、鳥（天上）、魚影子（海裡）、螃蟹（C 的沙灘）。v8.67 飛機拿掉（島主）、鳥快一點
function fx(wd){const TW=T.length*LW,d=document.createElement('div');d.className='i5fx';d.style.width=TW+'px';let h='';
  const fly=(k,y,sp,dl,dir,cls,inner,bob)=>{const dur=(TW+800)/sp;h+=`<div class="fm ${cls||''}" style="top:${y}px;--x0:${dir>0?-400:TW+400}px;--x1:${dir>0?TW+400:-400}px;--dy:${bob===0?0:(hh(k+y)%120)-60}px;--d:${dur.toFixed(0)}s;--dl:${(-dur*dl).toFixed(0)}s"><div class="${bob===0?'':'bob'}" style="${dir<0?'transform:scaleX(-1)':''}">${inner}</div></div>`};
  [[420,300,0],[530,340,-2.6]].forEach(([w,hh2,dl],li)=>{let g=[];for(let j=0;j<3;j++){const r=hh('st'+li+j),x=r%w,y=(r>>>9)%hh2,s=1+(r>>>5)%3*.35;g.push(`radial-gradient(circle at ${x}px ${y}px,rgba(255,243,212,.9) 0 ${s}px,rgba(255,236,200,.25) ${s+.8}px,transparent ${s+1.8}px)`)}h+=`<div class="stl" style="background:${g.join(',')};background-size:${w}px ${hh2}px;--d:${3.6+li*1.3}s;--dl:${dl}s"></div>`});
  const nc=Math.max(4,Math.round(TW/650));for(let i=0;i<nc;i++){const r=hh('c'+i);fly('c'+i,110+r%260,9+r%7,i/nc+(r%10)/40,1,'cl',FXI('cloud_'+String(i%8).padStart(2,'0'),(.75+(r%40)/100)*240,'opacity:'+[.93,.6,.8,.5,.72][i%5]),0)}
  fly('gull',420,120,.1,1,'ngt',fxSp('gull',.7));fly('gull',470,105,.55,1,'ngt',fxSp('gull',.56));fly('gull',380,100,.8,-1,'ngt',fxSp('gull',.48));
  fly('blue',560,90,.3,1,'ngt',fxSp('blue',.55));fly('blue',590,96,.35,1,'ngt',fxSp('blue',.46));
  // 魚影子：小魚游得快（55～80），大魚 45、魟魚 28，海龜最慢 15（12/18 島主：魚要比海龜快）
  const nf=Math.max(4,Math.round(TW/800));for(let i=0;i<nf;i++){const r=hh('f'+i),k=i===1?5:r%6,y=1560+r%170,tt=(r>>3)%2;
    const [sp,inner]=k<3?[55+r%25,fxSp('fishw',.9)]:k===3?[45,FXI('fish_04',130)]:k===4?[62,FXI('fish_05',90)]:tt?[15,FXI('fish_06',150)]:[28,FXI('fish_07',170)];
    fly('f'+i,y,sp,i/nf+(r%10)/30,1,'fsh ngt',inner,0)}
  h+=`<div style="position:absolute;left:0;top:1490px;width:100%;height:284px">${SPK()}</div>`;const ci=T.indexOf('C');
  d.innerHTML=h;wd.appendChild(d);if(ci>=0)[[230,0],[470,1]].forEach(([x,j])=>crab(d,ci*LW,x,j))}
// 螃蟹：沙灘上左右橫著走，偶爾停下來舉鉗子／揮手／躲沙子／吐泡泡（3～6 秒換一次，畫面重畫就停）
const sandY=x=>1458-(x-160)*.1;
function crab(d,x0,x,j){const el=document.createElement('div');el.className='crb';d.appendChild(el);let cx=x;
  const at=(x,ms)=>{el.style.transition=ms?`left ${ms}ms linear,top ${ms}ms linear`:'none';el.style.left=(x0+x)+'px';el.style.top=sandY(x)+'px'};
  const walk=()=>{el.innerHTML=fxSp('crabw',.55)},pose=n=>{el.innerHTML=FXI('crab_0'+n,n===7?73:64)};
  at(cx,0);pose(0);
  const step=()=>{if(!el.isConnected){crabTimers.delete(el);return}let ms;
    if(IDLE){pose(0);ms=3000}else if(Math.random()<.55){const nx=160+Math.random()*400,dx=nx-cx;ms=Math.round(Math.abs(dx)/22*1000)+300;walk();at(nx,ms);cx=nx}
    else{pose([0,4,5,6,7][Math.floor(Math.random()*5)]);ms=2200+Math.random()*2500}
    crabTimers.set(el,setTimeout(step,ms))};
  crabTimers.set(el,setTimeout(step,800+j*1700))}
// 海上波光：很多小白線一閃一閃（三層錯開）；海的下面延伸那段也有
function SPK(){let h='';[[620,260,2.2,0],[740,300,2.7,-2]].forEach(([w,ht,d,dl],li)=>{const g=[];for(let j=0;j<8;j++){const r=hh('sp'+li+j),x=r%w,y=(r>>>8)%ht,a=16+(r>>>4)%14;g.push(`radial-gradient(ellipse ${a}px 4.5px at ${x}px ${y}px,rgba(255,255,255,.95),rgba(255,255,255,.4) 55%,rgba(255,255,255,0))`)}
  h+=`<div class="spk" style="top:0;height:100%;background:${g.join(',')};background-size:${w}px ${ht}px;--d:${d}s;--dl:${dl}s"></div>`});return h}
const BGC={day:['#90d2fe','#3fc9d2'],night:['#0f1632','#1d5288'],dawn:['#8fb4d8','#5abcd6'],sunset:['#5a629d','#518fcc']};
function sgTxt(o,W){const h=o.link;if(!h)return '';let [x0,y0,x1,y1]=SGN[o.img];if(o.fl)[x0,x1]=[1-x1,1-x0];const H=W*AR[o.img],bw=W*(x1-x0),bh=H*(y1-y0),n=String(h.kind==='e'&&!h.npc?((SV[h.id]||{}).st||''):(h.name||''));if(!n)return '';
  const cw=s=>[...s].reduce((a,c)=>a+(/[\x00-\xff]/.test(c)?.6:1),0);let t=n,fs=Math.min(bh*.62,bw/Math.max(1,cw(n))*.96);
  if(fs<bh*.48&&[...n].length>3){const a=[...n],m=Math.ceil(a.length/2),l1=a.slice(0,m).join(''),l2=a.slice(m).join('');t=l1+'\n'+l2;fs=Math.min(bh*.44,bw/Math.max(cw(l1),cw(l2))*.96)}
  return `<i class="i5sg" style="left:${x0*100}%;width:${(x1-x0)*100}%;top:${H*y0}px;height:${bh}px;font-size:${fs.toFixed(1)}px">${esc(t)}</i>`}
function bg(p){const C=BGC[p]||BGC.day;V.querySelector('.i5w').style.background=`linear-gradient(${C[0]} 0 50%,${C[1]} 50% 100%)`}
function hit(e){const wd=V.querySelector('.i5d'),r=wd.getBoundingClientRect(),s=sc(),X=(e.clientX-r.left)/s,Y=(e.clientY-r.top)/s;
  // 入口的門牌和招募提示也能點。用實際畫面位置，包含縮放、捲動、佈置後的位置。
  const inside=r=>r.width>0&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom;
  const entrances=[];
  if(!ED)for(const o of IT){
    if(!o.el||(!jobPlaces[o.id]&&!o.pk))continue;
    for(const label of o.el.querySelectorAll('b,.i5job'))if(inside(label.getBoundingClientRect()))return o;
    if((o.id==='f_sh02'||o.id==='f_gate'||o.pk)&&inside(o.el.getBoundingClientRect()))entrances.push(o)
  }
  const C=IT.filter(o=>{const W=o.w||HW[o.kind],H=W*AR[o.img],x0=tx(o.t)+o.x-W/2;return X>=x0&&X<=x0+W&&Y>=o.y-H&&Y<=o.y}).map(o=>{const W=o.w||HW[o.kind],H=W*AR[o.img],x0=tx(o.t)+o.x-W/2,m=typeof A3!=='undefined'&&A3[o.src];let v=.5;
    if(m&&m.d){const px=Math.min(m.w-1,Math.floor((X-x0)/W*m.w)),py=Math.min(m.h-1,Math.floor((Y-(o.y-H))/H*m.h));v=m.d[(py*m.w+(o.fl?m.w-1-px:px))*4+3]>60?1:0}return {o,v}});
  const zz=o=>zi(o,o.y),s1=C.filter(c=>c.v>0&&(ED||c.o.go||c.o.kind==='h'||c.o.kind==='m')).sort((a,b)=>(b.v-a.v)||(zz(b.o)-zz(a.o)))[0];if(s1)return s1.o;
  if(entrances.length)return entrances.sort((a,b)=>zz(b)-zz(a))[0];
  // v9.54：圖的透明度判斷沒點到，但手指在店的圖框裡 → 算點到那間店（前面的優先）
  if(!ED){const S=IT.filter(o=>(o.kind==='s'||o.kind==='g')&&o.go&&o.el&&inside(o.el.getBoundingClientRect()));if(S.length)return S.sort((a,b)=>zz(b)-zz(a))[0]}
  return null}
// v9.54（島主 12/20：點別人家沒有點擊聲、毛宅裝潢玩個毛點了沒反應）：點到東西就響點擊聲（店自己也會響，sfx 60 毫秒內只響一次）；打開時出錯會跳出原因
function tap(o){if(!o)return;if(typeof sfx==='function')sfx('tap');try{if(o.go)return o.go();openHome(o.id)}catch(e){console.warn('i5 tap',e);if(typeof toast==='function')toast('打不開（'+(o.name||o.id)+'）：'+(e&&e.message||e))}}
function setZ(z,cx,cy){
  const w=V.querySelector('.i5w'),width=VW(),height=VH(),min=zmin(width,height);
  const vr=V.getBoundingClientRect(),s0=sc();
  cx=cx==null?width/2:cx-vr.left;
  cy=cy==null?height/2:cy-vr.top;
  const wx=(w.scrollLeft+cx)/s0,wy=(w.scrollTop+cy)/s0;
  Z=Math.max(min,Math.min(ZMAX,z));
  const s=height/LH*Z;
  lay(height,s);
  V.classList.toggle('zin',Z>1.05);
  V.classList.toggle('zout',Z<.97);
  w.scrollLeft=wx*s-cx;
  w.scrollTop=wy*s-cy;
  V.querySelector('.i5zo').disabled=Z<=min+.001;
  V.querySelector('.i5zi').disabled=Z>=ZMAX-.001;
}
function save(o,f){SV[o.id]=Object.assign(SV[o.id]||{},{t:o.t,x:o.x,y:o.y,img:o.img},f||{});keep()}
function selShow(){const b=V.querySelector('.i5sel'),o=IT.find(q=>q.id===SEL);V.querySelectorAll('.i5i.sel').forEach(e=>e.classList.remove('sel'));if(!o){b.classList.remove('on');return}
  o.el&&o.el.classList.add('sel');const B=[];const res=o.kind==='d'||o.kind==='g'||o.kind==='kt';
  if(o.kind==='sn'){B.push(['換款式','sk'],['換到另一邊','sd'],['翻面','sf']);if(o.link.kind==='e'&&!o.link.npc)B.push(['寫字','st']);
    B.push(['全部門牌大一點','gz1'],['全部門牌小一點','gz0'],['全部離房子遠一點','gd1'],['全部離房子近一點','gd0'],['拿掉這個門牌','srm'],['好了','ok']);
    b.innerHTML=`<div class="t">「${esc(o.link.kind==='e'&&!o.link.npc?'空房子':o.link.name||'')}」的門牌（拖它＝房子一起動）</div>`+B.map(([t,k])=>`<button data-k="${k}">${t}</button>`).join('');b.classList.add('on');b.querySelectorAll('button').forEach(x=>x.onclick=()=>act(o,x.dataset.k));return}
  if(o.npc)B.push(['換一位 NPC','nx']);
  if(/^[hme]$/.test(o.kind))B.push(['換房子','hs'],[o.sg?'選它的門牌':'加門牌','as']);
  if(o.kind==='g')B.push([o.img==='k_set'?'換回原本入口':'換成整組公園','gs']);
  if(res)B.push(['放大','zi'],['縮小','zo'],['翻面','fl']);
  B.push(['往前','zf'],['往後','zb']);
  if(o.kind==='d')B.push([o.pk?'點了進公園：開':'點了進公園：關','pk',o.pk]);
  if(/^[dgekt]$/.test(o.kind)||o.kind==='kt')B.push(['收起來','rm']);
  if(o.add)B.push(['複製一個','cp']);
  b.innerHTML=`<div class="t">${esc(o.kind==='d'?'裝飾':o.npc?o.name+'（NPC）':o.kind==='e'?'空房子':o.kind==='kt'?'風箏':o.name||'')}</div>`+B.map(([t,k,on])=>`<button data-k="${k}"${on?' class="on"':''}>${t}</button>`).join('')+'<button data-k="ok">好了</button>';b.classList.add('on');
  b.querySelectorAll('button').forEach(x=>x.onclick=()=>act(o,x.dataset.k))}
function act(o,k){const W=o.w||HW[o.kind];
  if(k==='ok'){SEL=null;return selShow()}
  if(o.kind==='sn'){const h=o.link,v=SV[h.id]=SV[h.id]||{},S=SV._sg=SGS();
    if(k==='sk')return palOpen(`<div class="tb"><b style="font-size:13px;color:#6b4a35">換門牌款式</b><button class="cl">關掉</button></div><div class="hint">只換這一間</div><div class="gr">${Object.keys(SGN).map(q=>`<div data-k="${q}"${q===o.img?' style="border-color:#ff5a7a;border-width:3px"':''}><img src="${A+q}.webp"></div>`).join('')}</div>`,q=>{v.sk=q;keep();palClose();rebuild()});
    if(k==='sd')v.sd=-(v.sd||-1);if(k==='sf')v.sf=v.sf?0:1;
    if(k==='st'){const t=prompt('門牌要寫什麼？（空白＝不寫字）',v.st||'');if(t==null)return;v.st=t.trim().slice(0,12)}
    if(k==='gz1'||k==='gz0')S.w=Math.round(Math.max(50,Math.min(260,S.w*(k==='gz1'?1.1:1/1.1))));
    if(k==='gd1'||k==='gd0')S.rx=+Math.max(0,Math.min(1.2,S.rx+(k==='gd1'?.06:-.06))).toFixed(3);
    if(k==='srm'){v.sk='';SEL=h.id;toast('拿掉了（選房子 →「加門牌」可以加回來）')}
    keep();return rebuild()}
  if(k==='zi'||k==='zo'){o.w=Math.round(Math.max(20,Math.min(900,W*(k==='zi'?1.15:1/1.15))));save(o,{w:o.w})}
  if(k==='fl'){o.fl=!o.fl;save(o,{fl:o.fl})}
  if(k==='zf'||k==='zb'){o.zb=(o.zb||0)+(k==='zf'?60:-60);save(o,{zb:o.zb})}
  if(k==='pk'){const v=!o.pk;save(o,{pk:v?1:0});toast(v?'點這個就會進毛毛公園':'取消了')}
  if(k==='gs'){o.img=o.img==='k_set'?'gate':'k_set';o.w=o.img==='k_set'?380:360;save(o,{w:o.w})}
  if(k==='rm'){save(o,{off:1});SEL=null;toast(o.kind==='g'?'公園入口收起來了（可以把零件設成「點了進公園」）':'收起來了')}
  if(k==='cp'){const id=(o.kind==='e'?'e_':'u_')+Date.now().toString(36);SV[id]=o.kind==='e'?Object.assign({},SV[o.id],{t:o.t,x:Math.min(LW-10,o.x+120),y:o.y,st:'',np:0}):{add:1,img:o.img,t:o.t,x:Math.min(LW-10,o.x+60),y:o.y,w:o.w,fl:o.fl,flat:o.flat};keep();SEL=id}
  if(k==='nx'){const tk=new Set(IT.filter(q=>q.npc&&q!==o).map(q=>q.npc));let s=o.npc;for(let n=0;n<S3N;n++){s=S3+(s-S3+1)%S3N;if(!tk.has(s))break}SV[o.id]=Object.assign(SV[o.id]||{},{np:s});keep();SEL=o.id}
  if(k==='hs')return housePick(o);
  if(k==='as'){if(o.sg){SEL=o.sg;return selShow()}const v=SV[o.id]=SV[o.id]||{};delete v.sk;keep();SEL='sg_'+o.id}
  rebuild()}
function rebuild(){const w=V.querySelector('.i5w'),sl=w.scrollLeft,st=w.scrollTop;build();draw();w.scrollLeft=sl;w.scrollTop=st;selShow()}
function housePick(o){const pool=o.kind==='m'?MP:o.kind==='e'?NP.concat(MP):NP,used=new Set(o.kind==='e'?[]:IT.filter(q=>q!==o&&q.kind===o.kind).map(q=>q.img));
  palOpen(`<div class="tb"><b style="font-size:13px;color:#6b4a35">換「${esc(o.kind==='e'?'空房子':o.name||'')}」的房子</b><button class="cl">關掉</button></div><div class="hint">淡淡的＝別家在用（選了會跟他交換）</div><div class="gr">${pool.map(k=>`<div data-k="${k}" style="${k===o.img?'border-color:#ff5a7a;border-width:3px':used.has(k)?'opacity:.45':''}"><img src="${A+k}.webp?v=2" loading="lazy"></div>`).join('')}</div>`,k=>{
    const other=IT.find(q=>q!==o&&q.kind===o.kind&&q.img===k);if(other){other.img=o.img;save(other)}o.img=k;save(o);palClose();rebuild()})}
let PT=0;
function palOpen(html,pick){const P=V.querySelector('.i5pal');P.innerHTML=html;P.classList.add('on');V.classList.add('pal');P.querySelector('.cl').onclick=palClose;
  P.querySelectorAll('.gr [data-k]').forEach(d=>d.onclick=()=>pick(d.dataset.k));P.querySelectorAll('.tb [data-t]').forEach(b=>b.onclick=()=>{PT=+b.dataset.t;addPal()})}
function palClose(){const P=V.querySelector('.i5pal');P.classList.remove('on');V.classList.remove('pal');selShow()}
function addPal(){const LD=PT===PAL.length,XL=SV._x||{};palOpen(`<div class="tb" style="overflow-x:auto">${PAL.map(([n],i)=>`<button data-t="${i}"${i===PT?' class="on"':''}>${n}</button>`).join('')}<button data-t="${PAL.length}"${LD?' class="on"':''}>土地・空房子</button><button class="cl">好了</button></div><div class="hint">${LD?'空地加在最旁邊；空房子點一下放在畫面中間（預設有門牌）':'點一下就放在畫面中間，可以一直放（同一個可以放很多個）；上面的島照樣可以滑、拖'}</div><div class="gr">${LD?
    [['L+','＋左邊加一塊空地'],['R+','＋右邊加一塊空地'],XL.l?['L-','拿掉左邊加的空地']:0,XL.r?['R-','拿掉右邊加的空地']:0,SV.kite&&SV.kite.off?['kt','風箏放回來']:0].filter(Boolean).map(([k,t])=>`<div class="nm w2" data-k="${k}">${t}</div>`).join('')+NP.concat(MP).map(k=>`<div data-k="${k}"><img src="${A+k}.webp?v=2" loading="lazy"></div>`).join('')
    :PAL[PT][1].map(k=>`<div data-k="${k}"><img src="${I5S(k)}.webp" loading="lazy"></div>`).join('')}</div>`,k=>{
    if(LD&&/^[LR][+-]$/.test(k)){const X=SV._x=SV._x||{},s=k[0]==='L'?'l':'r',n=X[s]||0;
      if(k[1]==='+'){X[s]=n+1;keep();build();draw();addPal();const id=s==='l'?'x'+(n+1):'y'+n,w=V.querySelector('.i5w');w.scrollLeft=tx(id)*sc()+LW*sc()/2-VW()/2;return toast('加好了一塊空地')}
      const id=s==='l'?'x'+n:'y'+(n-1);if(IT.some(o=>o.t===id&&!/^s[gn]/.test(o.kind)))return toast('那塊空地上還有東西，先搬走再拿掉');X[s]=n-1;keep();rebuild();return addPal()}
    if(k==='kt'){delete SV.kite.off;keep();rebuild();return addPal()}
    const wd=V.querySelector('.i5d'),r=wd.getBoundingClientRect(),vr=V.getBoundingClientRect(),s=sc();
    let X=(vr.left+VW()/2-r.left)/s,Y=(vr.top+VH()*.4-r.top)/s;X=Math.max(20,Math.min(T.length*LW-20,X+(Math.random()*60-30)));Y=Math.max(760,Math.min(1400,Y+(Math.random()*40-20)));
    if(/^xmas\/x[osg]_/.test(k)){const TR=IT.filter(o=>/^xmas\/(xt_|xm_bigtree|xmd_tree)/.test(o.img));if(TR.length){const o=TR.reduce((a,b)=>Math.abs(tx(b.t)+b.x-X)<Math.abs(tx(a.t)+a.x-X)?b:a),W=o.w||DW(o.img),H=W*AR[o.img];X=tx(o.t)+o.x+(Math.random()-.5)*W*.5;Y=Math.round(o.y-H*(.3+Math.random()*.45))}}   // v9.23：掛飾自動放到最近的聖誕樹上
    const i=Math.max(0,Math.min(T.length-1,Math.floor(X/LW))),id='u_'+Date.now().toString(36)+Math.floor(Math.random()*99);
    const eh=LD;if(eh)Y=Math.max(GY0+60,Math.min(GY1,Y+100));SV[eh?'e'+id:id]={add:1,img:k,t:T[i],x:Math.round(X-i*LW),y:Math.round(Y)};if(/^xmas\/x[osg]_/.test(k))SV[id].zb=300;if(eh)SV['e'+id].eh=1;keep();SEL=eh?'e'+id:id;const w=V.querySelector('.i5w'),sl=w.scrollLeft,st=w.scrollTop;build();draw();w.scrollLeft=sl;w.scrollTop=st})}
let releaseGesture;
function bind(){const w=V.querySelector('.i5w');let drag=null,pts=new Map(),pin=null,down=null,pan=null;
  let resetPin;
  releaseGesture=()=>{
    if(pin&&pin.r)cancelAnimationFrame(pin.r);
    clearTimeout(resetPin);
    pin=null;
  };
  w.addEventListener('pointerdown',e=>{if(e.isPrimary)pts.clear();pts.set(e.pointerId,{x:e.clientX,y:e.clientY});   // v9.54：新的一次觸碰（第一根手指）先清掉上次沒收到放開的手指，不然會被當成兩指縮放、點了沒反應
    if(pts.size===2){const [a,b]=[...pts.values()];clearTimeout(resetPin);pin={d:Math.hypot(a.x-b.x,a.y-b.y),z:Z};drag=null;pan=null;V.classList.add('pz');return}
    down={x:e.clientX,y:e.clientY,t:Date.now()};
    if(ED){const o=hit(e);w.setPointerCapture(e.pointerId);e.preventDefault();
      if(o){const m=o.kind==='sn'?o.link:o;drag={o:m,sel:o,x:e.clientX,y:e.clientY,ox:tx(m.t)+m.x,oy:m.y}}else pan={x:e.clientX,y:e.clientY,sl:w.scrollLeft,st:w.scrollTop}}});
  w.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(pin&&pts.size===2){const [a,b]=[...pts.values()],d=Math.hypot(a.x-b.x,a.y-b.y);pin.q=[pin.z*d/pin.d,(a.x+b.x)/2,(a.y+b.y)/2];if(!pin.r)pin.r=requestAnimationFrame(()=>{if(!pin)return;pin.r=0;setZ(...pin.q)});return}
    if(pan){w.scrollLeft=pan.sl-(e.clientX-pan.x);w.scrollTop=pan.st-(e.clientY-pan.y);return}
    if(drag){if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&drag.o.X==null)return;const s=sc(),o=drag.o;if(SEL!==drag.sel.id){SEL=drag.sel.id;selShow()}const yb=o.kind==='kt'?[150,1600]:o.kind==='d'||o.kind==='g'?[560,1600]:[GY0,GY1];let X=Math.max(20,Math.min(T.length*LW-20,drag.ox+(e.clientX-drag.x)/s)),Y=Math.max(yb[0],Math.min(yb[1],drag.oy+(e.clientY-drag.y)/s));
      o.el.style.left=X+'px';o.el.style.top=Y+'px';o.el.style.zIndex=zi(o,Y);o.X=X;o.Y=Y;
      const sg=o.sg&&IT.find(q=>q.id===o.sg);if(sg&&sg.el){const [sx,sy]=sgXY(sg,X,Y);sg.el.style.left=sx+'px';sg.el.style.top=sy+'px';sg.el.style.zIndex=zi(sg,sy)}
      const r=w.getBoundingClientRect();if(e.clientX<r.left+40)w.scrollLeft-=12;else if(e.clientX>r.right-40)w.scrollLeft+=12}});
  const up=e=>{pts.delete(e.pointerId);if(pts.size<2&&pin){if(pin.r){cancelAnimationFrame(pin.r);setZ(...pin.q)}pin=null;resetPin=setTimeout(()=>V&&V.classList.remove('pz'),250)}
    const tapd=down&&e.type==='pointerup'&&Math.hypot(e.clientX-down.x,e.clientY-down.y)<10&&Date.now()-down.t<500;
    if(pan){pan=null;if(tapd&&SEL){SEL=null;selShow()}down=null;return}
    if(drag){const o=drag.o;if(o.X!=null){const i=Math.max(0,Math.min(T.length-1,Math.floor(o.X/LW)));o.t=T[i];o.x=Math.round(o.X-i*LW);o.y=Math.round(o.Y);o.X=null;save(o);const sg=o.sg&&IT.find(q=>q.id===o.sg);if(sg)sgPut(sg)}else if(tapd){SEL=drag.sel.id;selShow()}drag=null;down=null;return}
    if(down&&!ED&&tapd)tap(hit(e));down=null};
  w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  w.addEventListener('wheel',e=>{if(e.ctrlKey){e.preventDefault();setZ(Z*(e.deltaY<0?1.06:.94),e.clientX,e.clientY)}},{passive:false});
  V.querySelector('.i5zi').onclick=()=>setZ(Z*1.15);V.querySelector('.i5zo').onclick=()=>setZ(Z/1.15);
    V.querySelector('.i5e').onclick=e=>{ED=!ED;e.currentTarget.textContent=ED?'擺好了':'佈置新小島';V.classList.toggle('ed',ED);V.querySelectorAll('.i5r,.i5a').forEach(b=>b.style.display=ED?'':'none');V.querySelector('.i5u').style.display=ED&&localStorage.getItem('mhd_i5bak')?'':'none';if(!ED){SEL=null;selShow();palClose();upload()}};
  V.querySelector('.i5u').onclick=()=>{untidy();V.querySelector('.i5u').style.display='none'};
  V.querySelector('.i5a').onclick=()=>{SEL=null;selShow();addPal()};
  V.querySelector('.i5r').onclick=e=>{const b=e.currentTarget;if(!b.dataset.ok){b.dataset.ok=1;b.textContent='再按一次確定（加的東西也會不見）';setTimeout(()=>{b.dataset.ok='';b.textContent='全部恢復'},2500);return}SV={};keep();SEL=null;build();draw();selShow();b.dataset.ok='';b.textContent='全部恢復';toast('恢復原本的樣子了')};
}
function untidy(){const b=localStorage.getItem('mhd_i5bak');if(!b)return toast('沒有整理前的紀錄');SV=JSON.parse(b)||{};keep();localStorage.removeItem('mhd_i5bak');rebuild();toast('回到整理前的樣子了')}
function open(){document.querySelectorAll('#isle5v').forEach(e=>e!==V&&e.remove());load();if(!document.getElementById('i5css')){const st=document.createElement('style');st.id='i5css';st.textContent=CSS;document.head.appendChild(st)}close();V=document.createElement('div');V.id='isle5v';
  V.innerHTML=`<div class="i5w"><div class="i5z"></div><div class="i5d"></div></div>
  <div class="i5zm"><button class="i5zi">＋</button><button class="i5zo">－</button></div>
  <div class="i5tool"><button class="i5e">佈置新小島</button><button class="i5a" style="display:none">＋加東西</button><button class="i5u" style="display:none">復原整理前</button><button class="i5r" style="display:none">全部恢復</button></div><div class="i5sel"></div><div class="i5pal"></div>`;
  (document.getElementById('island')||document.body).appendChild(V);try{localStorage.setItem('mhd_i5on','1')}catch(e){}ED=false;SEL=null;PER=null;Z=1;let TD=null;SA=0;build();draw();bind();jobTimer=setInterval(jobHints,30000);setZ(1);if(window.ResizeObserver){let h0=VH();RO=new ResizeObserver(()=>{if(!V||!V.clientHeight||V.clientHeight===h0)return;h0=V.clientHeight;setZ(Z)});RO.observe(V)}   // 螢幕高度變了就照新高度重排
  if(!ADM())V.querySelectorAll('.i5e').forEach(b=>b.style.display='none');if(UP)setTimeout(()=>upload(1),1200);
  const me=IT.find(o=>o.mine),w=V.querySelector('.i5w');w.scrollLeft=me?(tx(me.t)+me.x)*sc()-VW()/2:(tx('s')+LW/2)*sc()-VW()/2;if(TD)setTimeout(()=>toast(`新小島幫你整理好了（立牌門牌 ${TD.sg} 個、收起花草 ${TD.off} 個）；不喜歡：佈置新小島 →「復原整理前」`),800)}
function close(){
  clearInterval(jobTimer);
  pendingSky=null;
  if(releaseGesture){releaseGesture();releaseGesture=null}
  if(RO){RO.disconnect();RO=null}SA=0;
  stopCrabs();
  if(V){
    IT.forEach(o=>{o.el=null});
    V.remove();
    V=null;
  }
}
function redraw(){
  if(!V||!V.isConnected||ED)return;
  const p=period();
  if(!V.classList.contains('p-'+p))return changeSky(p);
  if(pendingSky)pendingSky=null;
  refreshMap();
}
// v9.60（iPhone 記憶體）：背後同步時，島上的東西、位置、名字、時段都沒變就不整張拆掉重畫，沿用畫好的（只更新徵才牌）
let LSIG='';const sigOf=p=>JSON.stringify([p,ED,SEL,T,IT.map(o=>[Object.entries(o).filter(([k,v])=>k!=='src'&&(v==null||typeof v!=='object'&&typeof v!=='function')),o.link&&[o.link.name,o.link.kind,o.link.npc,(SV[o.link.id]||{}).st]])]);
function refreshMap(images){const w=V.querySelector('.i5w'),sl=w.scrollLeft,st=w.scrollTop;if(!ED){if(!UP)load();const prev=IT;build();const p=PER||period();if(LSIG&&prev.length===IT.length&&prev.every(o=>o.el&&o.el.isConnected)&&sigOf(p)===LSIG){IT.forEach((o,i)=>{o.el=prev[i].el;o.src=prev[i].src});jobHints()}else draw(images);lay()}w.scrollLeft=sl;w.scrollTop=st}
/* v9.12：小島上某間房子／店的位置（星寶提示用）：{x,y,W 小島總寬}；id＝房子 id 或 f_sh01（毛毛商店）、f_gate（公園） */
function pos(id){try{if(!IT.length){load();build()}}catch(e){return null}const o=IT.find(q=>q.id===id);return o?{x:tx(o.t)+o.x,y:o.y,W:T.length*LW}:null}
window.I5={open,close,redraw,pos,on:()=>!!(V&&V.isConnected),_z:z=>setZ(z),_s:()=>sc()};
})();
