// 毛很多｜毛孩說話
// 從 index.html 拆出來（大掃除第 5 段）；跟其他 js/ 檔共用全域變數，載入順序看 index.html
// ================= 💬 毛孩說話 =================
const SAY={"idle": ["今天也很可愛吧", "想出去玩～", "好無聊喔", "我要來搗蛋囉", "有人要陪我玩嗎？", "我是全世界最可愛的{名字}", "窗外有鳥！", "伸個懶腰～", "今天天氣不錯耶", "你在看我嗎？", "哼哼～"], "morning": ["早安！☀️", "還想再睡一下…", "早餐呢？", "新的一天開始囉～"], "night": ["愛睏💤", "有點睏了…", "今天好累喔", "差不多該睡了💤"], "hungry": ["好餓喔…", "飯呢？", "肚子在叫了", "有人要餵我嗎？🍖", "我可以吃東西嗎？", "碗是空的…"], "full": ["吃飽飽了～", "好好吃！", "肚子圓滾滾", "謝謝招待！"], "pat": ["再摸一下嘛！", "舒胡啦！", "最喜歡你了 💕", "呼嚕嚕～"], "treat": ["好好吃！", "還有嗎？", "謝謝你～", "零食最棒了"], "fav": ["這個我最愛！💖", "你怎麼知道！", "幸福～", "天啊太好吃了"], "visitor": ["你好呀！", "要一起玩嗎？", "歡迎來我家～", "你是誰呀？", "{主人}來了！"], "away": ["這裡好好玩！", "這是誰的家呀？", "我交到新朋友了", "有點想家…"], "poop": ["誰來掃一下…", "不是我拉的！", "好臭喔…", "快幫我清乾淨～"], "toy": ["拆家時間到！", "陪我玩嘛～", "看我的厲害！"], "gift": ["有禮物耶！🎁", "是給我的嗎？", "快拆快拆！"], "woke": ["嗯…？", "我醒了啦…", "好吧，陪你玩一下"], "bday": ["可以跟我說那四個字嗎🎂", "要記得送我禮物喔🎁", "我又長大一歲了！", "生日快樂我自己～"], "dbl": ["今天是幸運日！", "快來陪我玩賺金幣～"]};
Object.assign(SAY,{angry:['哼！','不理你了','生氣氣💢']});SAY.hungry=(SAY.hungry||[]).concat(['肚子咕嚕～']);SAY.ghungry=['肚子餓了，想回家吃飯～','玩到肚子餓了…','好想回家吃飯喔'];
function greets(p){return String(p.about||'').split('\n').map(x=>x.trim()).filter(Boolean).slice(0,3)}
function fillSay(t,p){return t.replace(/\{名字\}/g,p.name).replace(/\{主人\}/g,DB.me?DB.me.nick:'你')}
function situation(r,p){const h=house(home.id),hr=+new Date(Date.now()+8*3600e3).getUTCHours(),c=[];
  if(isBirthday(p.birthday))c.push('bday','bday');
  if(r.guest)c.push('away','away');
  else if(DB.me&&!isFamily(h.id))c.push('visitor','visitor');
  if(isHungry(p)&&!r.guest&&!home.bowl)c.push('hungry','hungry','hungry');
  if((h.poops||[]).length)c.push('poop');
  if((h.toys||[]).length)c.push('toy');
  if(DB.dbl===todayTW())c.push('dbl');
  if(hr>=6&&hr<10)c.push('morning');else if(hr>=20||hr<2)c.push('night');
  c.push('idle','idle');return c[Math.floor(Math.random()*c.length)]}
function petSay(r,kind,text){if(!r||!r.el||r.sleep)return;const p=pet(r.id);if(!p)return;
  let t=text;if(!t){const L=SAY[kind]||SAY.idle;t=L[Math.floor(Math.random()*L.length)]}if(!t)return;
  r.el.querySelectorAll('.say').forEach(x=>x.remove());const b=document.createElement('div');b.className='say';b.textContent=fillSay(t,p);r.el.appendChild(b);
  lastSayAt=Date.now();setTimeout(()=>{b.classList.add('out');setTimeout(()=>b.remove(),400)},4200)}
function sayAny(kind){if(!home)return;const L=home.pets.filter(r=>r.el&&!r.sleep);if(L.length)setTimeout(()=>petSay(L[Math.floor(Math.random()*L.length)],kind),900)}
let lastSayAt=0,nextSayGap=12000;
setInterval(()=>{if(!homeVis()||FDE||document.hidden||!$('#modal').classList.contains('hidden'))return;
  if(Date.now()-lastSayAt<nextSayGap)return;const L=home.pets.filter(r=>r.el&&!r.sleep&&r.el.style.display!=='none');if(!L.length)return;
  const r=L[Math.floor(Math.random()*L.length)],p=pet(r.id);if(!p)return;const own=greets(p);
  if(own.length&&Math.random()<0.5)petSay(r,null,own[Math.floor(Math.random()*own.length)]);else petSay(r,situation(r,p));
  nextSayGap=(25+Math.random()*30)*1000},2000);



