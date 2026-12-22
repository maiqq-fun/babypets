// Classic script. Late lookups in index.html: customRoom, CARDS, ncShow.
const SPECIES=[['狗','🐕'],['貓','🐈'],['兔','🐇'],['倉鼠','🐹'],['鳥','🐦'],['靈長類','🐾'],['其他','🐾']];
const SPK={狗:'dog',貓:'cat',兔:'rabbit',倉鼠:'hamster',鳥:'bird',其他:'other'};
const defHead=s=>`assets/pet/pet_head_${SPK[s]||'other'}.webp`,defBody=s=>`assets/pet/pet_body_${SPK[s]||'other'}.webp`;
const petHead=p=>p.head||defHead(p.species),petBody=p=>p.body||defBody(p.species);
const ROOMS=[['basic1','木質暖陽'],['basic2','復古木屋'],['basic3','森林小屋']];
const roomImg=id=>/^f2shop_/.test(id)?`assets/room/room_${id}.webp?v=2`:(typeof customRoom==='function'&&customRoom(id))?customRoom(id).img:ROOMS.some(r=>r[0]===id)?`assets/room/room_${id}.webp`:(typeof CARDS!=='undefined'&&CARDS.some(c=>c.id===id))?`assets/room/room_card_${id}.webp`:'assets/room/room_basic1.webp';
const CARD_COLORS=[['焦糖','#ff9a6b'],['玫瑰奶茶','#f48fb1'],['霧藍','#64b5f6'],['抹茶拿鐵','#5fbf95'],['芋頭','#9b8cff'],['可可','#b98d62']];
// v3.00：身分證、便條紙改成奶茶暖棕色系。存的顏色碼不變（睡窩圖、舊資料都靠它），只有畫出來時換成新顏色
const CC_SHOW={'#ff9a6b':'#e3ad7e','#f48fb1':'#dfa39d','#64b5f6':'#a7bccb','#5fbf95':'#b0c49a','#9b8cff':'#bcadd4','#b98d62':'#b38b6a'},ccShow=c=>CC_SHOW[String(c||'').toLowerCase()]||c;
// v3.02：佈告欄上的便條用島主做的便條紙圖（膠帶、花、圖釘、肉球、星星）
const NOTE_IMG={'#ffe98a':0,'#ffc7d4':1,'#bfe3ff':2,'#c9f0c0':3,'#ffd6a8':4},noteBg=c=>{const i=NOTE_IMG[String(c||'').toLowerCase()];return i==null?`background:${ncShow(c)}`:`background:url(assets/letter/note_${i}.webp) center/100% 100% no-repeat`};
const accImg=id=>`assets/acc/${id}.webp`;
// NPC 居民圖 assets/npc/<編號>_<動作>.webp（動作：stand sitc walk1～4 pet2 bed1 cry angry worry trouble f_*）。跟別的動作一模一樣的圖不另存，寫在 NPC_SAME
const NPC_SAME={r31_pet2:'r31_sitc'};
const NPC_REDRAW=new Set('r01 r12 r13 r24 r28 r33 r37 r44 r45 r56 r58 r65 r69'.split(' '));
NPC_REDRAW.forEach(r=>NPC_SAME[r+'_walk1']=r+'_walk3');   // v9.86：重畫的這幾位第 1 格走路頭太大（走路忽大忽小），跟第 3 格共用
function npcSrc(r,k){const n=r+'_'+k;return 'assets/npc/'+(NPC_SAME[n]||n)+'.webp'+(NPC_REDRAW.has(r)&&/^walk[13]$/.test(k)?'?v=986':NPC_REDRAW.has(r)?'?v=redraw13a':'')}
