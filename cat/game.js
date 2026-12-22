// 逗貓樂園：獨立網站，跟毛很多遊戲沒有關係。畫面用 three.js，鏡頭從正上方往下看，z 是離地高度。
import * as THREE from './three-r170.min.js';

const $ = id => document.getElementById(id), TAU = Math.PI * 2;
const rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t;
const pick = a => a[Math.random() * a.length | 0];

/* ---------- 選單 ---------- */
const TOYS = [['tie', '髮圈'], ['yarn', '毛線'], ['ribbon', '彩帶'], ['mouse', '老鼠'], ['fish', '錦鯉'], ['mix', '輪流玩']];
const OPTS = [['speed', '速度', [['0.6', '慢'], ['1', '普通'], ['1.45', '快']]], ['count', '幾個', [['1', '1'], ['2', '2'], ['3', '3']]],
  ['mins', '時間', [['3', '3 分'], ['5', '5 分'], ['10', '10 分']]], ['sound', '音效', [['1', '開'], ['0', '關']]], ['music', '音樂', [['1', '開'], ['0', '關']]]];
const set = { toy: 'tie', speed: '1', count: '1', mins: '5', sound: '1', music: '1' };
try { Object.assign(set, JSON.parse(localStorage.getItem('cat_set') || '{}')); } catch (e) {}
const radio = (n, v, inner) => `<label><input type="radio" name="${n}" id="${n}-${v.replace('.', '_')}" value="${v}"${set[n] === v ? ' checked' : ''}>${inner}</label>`;
$('toys').insertAdjacentHTML('beforeend', TOYS.map(([k, t]) => radio('toy', k, `<img src="img/ic_${k}.webp" alt="" width="92" height="92">${t}`)).join(''));
$('opts').innerHTML = OPTS.map(([n, t, l]) => `<fieldset><i>${t}</i><div>${l.map(([v, s]) => radio(n, v, s)).join('')}</div></fieldset>`).join('');
$('card').addEventListener('change', e => { set[e.target.name] = e.target.value; try { localStorage.setItem('cat_set', JSON.stringify(set)); } catch (x) {} music(); });

/* ---------- 聲音（檔案在 snd/，從遊戲挑來的，tools/cat/snd.sh 剪好、壓低音量） ---------- */
let ac = null; const RAW = {}, BUF = {};
for (const n of ['pop', 'win', 'tie', 'boing', 'yarn', 'ribbon', 'mouse', 'fish', 'splash', 'end', 'purr']) fetch(`snd/${n}.mp3`).then(r => r.ok ? r.arrayBuffer() : null).then(b => { if (b) { RAW[n] = b; decode(n); } }).catch(() => {});
function decode(n) { if (!ac || !RAW[n]) return; const b = RAW[n]; delete RAW[n]; ac.decodeAudioData(b, d => { BUF[n] = d; }, () => {}); }
function audioOn() {
  if (set.sound !== '1') return;
  try { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); Object.keys(RAW).forEach(decode); } catch (e) { ac = null; }
}
const soon = {};
function snd(n, gap = 0.12, pitch = 0) { // 同一種聲音太密就不疊
  if (!ac || !BUF[n] || set.sound !== '1' || ac.currentTime < (soon[n] || 0)) return;
  soon[n] = ac.currentTime + gap; const s = ac.createBufferSource(); s.buffer = BUF[n]; s.playbackRate.value = 1 + rnd(-pitch, pitch); s.connect(ac.destination); s.start();
}
const SND = { tie() { snd('tie', 0.12, 0.12); }, yarn() { snd('yarn', 1.2, 0.1); }, ribbon() { snd('ribbon', 0.5, 0.15); }, mouse() { snd('mouse', 1.5, 0.12); }, fish() { snd('fish', 1.2, 0.15); } };
// 背景音樂：選單一首、玩的時候一首，要先點過畫面才能出聲
const bgm = new Audio(); bgm.loop = true; bgm.preload = 'none'; let tapped = false;
function music() {
  const want = `snd/bgm_${run.on ? 'play' : 'menu'}.mp3`; if (set.music !== '1' || !tapped || document.hidden) { bgm.pause(); return; }
  if (bgm.dataset.n !== want) { bgm.dataset.n = want; bgm.src = want; } if (bgm.paused) bgm.play().catch(() => {});
}
addEventListener('click', () => { tapped = true; music(); });

/* ---------- 場景 ---------- */
let R;
try { R = new THREE.WebGLRenderer({ canvas: $('cv'), antialias: true, powerPreference: 'high-performance' }); }
catch (e) { $('go').textContent = '這台裝置沒辦法顯示立體畫面'; throw e; }
let pr = Math.min(devicePixelRatio || 1, 2);
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFSoftShadowMap;
const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(34, 1, 1, 60);
const sun = new THREE.DirectionalLight('#fff3df', 2.1); sun.position.set(-7, 8, 15); sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 5;
scene.add(sun, sun.target);
{ // 環境光：上面亮、左上有一扇大窗，緞面和髮圈才有反光
  const c = document.createElement('canvas'); c.width = 256; c.height = 128; const g = c.getContext('2d');
  const l = g.createLinearGradient(0, 0, 0, 128); l.addColorStop(0, '#ffffff'); l.addColorStop(0.5, '#cfd6dc'); l.addColorStop(1, '#8a7a68'); g.fillStyle = l; g.fillRect(0, 0, 256, 128);
  g.fillStyle = '#fff'; for (let i = 0; i < 4; i++) g.fillRect(12 + i * 64, 18, 26, 44); g.fillStyle = '#59616b'; for (let i = 0; i < 4; i++) g.fillRect(46 + i * 64, 30, 14, 60);
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const pm = new THREE.PMREMGenerator(R); scene.environment = pm.fromEquirectangular(t).texture; scene.environmentIntensity = 0.75; pm.dispose(); t.dispose();
}
let W = 5, H = 5;  // 畫面一半的寬、高（世界單位）
const RIP = Array.from({ length: 8 }, () => new THREE.Vector4(0, 0, 9, 0)); let ripN = 0;
const bgMat = new THREE.ShaderMaterial({
  depthWrite: false, uniforms: { map: { value: null }, t: { value: 0 }, water: { value: 0 }, R: { value: RIP } },
  vertexShader: 'varying vec2 u,w;void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xy;gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader: `uniform sampler2D map;uniform float t,water;uniform vec4 R[8];varying vec2 u,w;
  void main(){vec2 o=vec2(0.);float hi=0.;
    if(water>.5){o=vec2(sin(w.y*1.7+t*1.3)+sin(w.y*.8-t*.9+w.x),cos(w.x*1.5+t*1.1)+cos(w.x*.9-t*.7+w.y))*.0016;
      for(int i=0;i<8;i++){float a=R[i].z;if(a>1.8)continue;vec2 d=w-R[i].xy;float l=length(d)+.001,f=l-a*3.4;
        float k=sin(f*7.)*exp(-f*f*2.2)*(1.-a/1.8)*R[i].w;o+=d/l*k*.012;hi+=k*(dot(d/l,normalize(vec2(-.6,.7))))*.22;}}
    gl_FragColor=texture2D(map,u+o);gl_FragColor.rgb+=hi;
    #include <colorspace_fragment>
  }`,
});
const bg = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1), bgMat); bg.renderOrder = -2; bg.position.z = -0.05; scene.add(bg);
const floor = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.ShadowMaterial({ color: '#3a2412', opacity: 0.34 })); floor.receiveShadow = true; floor.renderOrder = -1; scene.add(floor);
const ripple = (x, y, s = 1) => { RIP[ripN++ % 8].set(x, y, 0, s); };

// iPad 從主畫面打開時，系統給的高度會少掉上面時間列那一段（下面露出一條），用螢幕真正的大小補滿；分割畫面不補
let VW = innerWidth, VH = innerHeight;
function full() {
  VW = innerWidth; VH = innerHeight; if (navigator.standalone) { const a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height), sw = VW > VH ? b : a, sh = VW > VH ? a : b; if (Math.abs(VW - sw) < 2 && sh > VH && sh - VH < 70) VH = sh; }
  document.documentElement.style.setProperty('--h', VH + 'px');
}
function resize() {
  full(); const w = VW, h = VH, short = Math.min(w, h) < 600 ? 7.5 : 10;
  R.setPixelRatio(pr); R.setSize(w, h, false);
  const s = short / Math.min(w, h); W = w * s / 2; H = h * s / 2;
  cam.aspect = w / h; cam.position.z = H / Math.tan(cam.fov / 2 * Math.PI / 180); cam.updateProjectionMatrix();
  const por = h > w, bw = por ? H : W, bh = por ? W : H, k = Math.max(bw * 2 / 1.5, bh * 2) * 1.04; bg.scale.setScalar(k); bg.rotation.z = por ? Math.PI / 2 : 0;
  const c = sun.shadow.camera, q = Math.hypot(W, H) + 2; c.left = c.bottom = -q; c.right = c.top = q; c.near = 1; c.far = 40; c.updateProjectionMatrix();
}
full(); addEventListener('resize', () => { resize(); setTimeout(resize, 400); });

/* ---------- 素材 ---------- */
const TX = {}, load = (n) => new THREE.TextureLoader().loadAsync(`img/${n}.webp`).then(t => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; TX[n] = t; });

/* ---------- 線：一串會被拉著走、會落地的點 ---------- */
class Rope {
  constructor(n, len, rad) { this.n = n; this.seg = len / (n - 1); this.rad = rad; this.p = new Float32Array(n * 3); this.o = new Float32Array(n * 3); }
  reset(x, y, dx, dy) { for (let i = 0; i < this.n; i++) { const a = i * 3, w = Math.sin(i * 0.5) * 0.25; this.p[a] = this.o[a] = x + dx * i * this.seg - dy * w; this.p[a + 1] = this.o[a + 1] = y + dy * i * this.seg + dx * w; this.p[a + 2] = this.o[a + 2] = this.rad; } }
  push(i, x, y, z = 0) { this.o[i * 3] -= x; this.o[i * 3 + 1] -= y; this.o[i * 3 + 2] -= z; }
  step(hx, hy, hz, stiff = 0.25) {
    const { p, o, n, seg, rad } = this;
    for (let i = 1; i < n; i++) {
      const a = i * 3, g = p[a + 2] <= rad + 0.02 ? 0.86 : 0.985;
      for (let k = 0; k < 3; k++) { const v = (p[a + k] - o[a + k]) * g; o[a + k] = p[a + k]; p[a + k] += v; }
      p[a + 2] -= 0.006;
    }
    for (let it = 0; it < 12; it++) {
      p[0] = hx; p[1] = hy; p[2] = hz;
      for (let i = 0; i < n - 1; i++) this.pull(i, i + 1, seg, 1, i === 0);
      for (let i = 0; i < n - 2; i++) this.pull(i, i + 2, seg * 1.75, stiff, i === 0, true);
    }
    for (let i = 1; i < n; i++) if (p[i * 3 + 2] < rad) p[i * 3 + 2] = rad;
  }
  pull(i, j, d, k, pin, min) {
    const p = this.p, a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], l = Math.hypot(x, y, z) || 1e-6;
    if (min && l > d) return;
    const f = (l - d) / l * k, fa = pin ? 0 : f * 0.5, fb = pin ? f : f * 0.5;
    p[a] += x * fa; p[a + 1] += y * fa; p[a + 2] += z * fa; p[b] -= x * fb; p[b + 1] -= y * fb; p[b + 2] -= z * fb;
  }
  sample(out, m) { // 平滑成 m 個點
    const { p, n } = this;
    for (let j = 0; j < m; j++) {
      const f = j / (m - 1) * (n - 1), i = Math.min(n - 2, f | 0), t = f - i, a = Math.max(0, i - 1) * 3, b = i * 3, c = b + 3, d = Math.min(n - 1, i + 2) * 3;
      for (let k = 0; k < 3; k++) { const A = p[a + k], B = p[b + k], C = p[c + k], D = p[d + k]; out[j * 3 + k] = 0.5 * (2 * B + (C - A) * t + (2 * A - 5 * B + 4 * C - D) * t * t + (3 * B - A - 3 * C + D) * t * t * t); }
    }
  }
}
// 沿著點的方向框（切線 T、法線 N、副法線 B），一路帶著走才不會突然翻轉
function frames(pts, m, cb) {
  let nx = 0, ny = 0, nz = 1;
  for (let i = 0; i < m; i++) {
    const a = Math.max(0, i - 1) * 3, b = Math.min(m - 1, i + 1) * 3;
    let x = pts[b] - pts[a], y = pts[b + 1] - pts[a + 1], z = pts[b + 2] - pts[a + 2]; const l = Math.hypot(x, y, z) || 1e-6; x /= l; y /= l; z /= l;
    let d = nx * x + ny * y + nz * z; nx -= x * d; ny -= y * d; nz -= z * d; d = Math.hypot(nx, ny, nz);
    if (d < 1e-4) { nx = y; ny = -x; nz = 0; d = Math.hypot(nx, ny) || 1; } nx /= d; ny /= d; nz /= d;
    cb(i, x, y, z, nx, ny, nz, y * nz - z * ny, z * nx - x * nz, x * ny - y * nx);
  }
}
function gridGeo(rings, k, closed) { // rings 圈、每圈 k 點
  const g = new THREE.BufferGeometry(), id = [];
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(rings * k * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(rings * k * 3), 3));
  for (let i = 0; i < (closed ? rings : rings - 1); i++) for (let j = 0; j < k; j++) { const a = i * k + j, b = i * k + (j + 1) % k, c = (i + 1) % rings * k + j, d = (i + 1) % rings * k + (j + 1) % k; id.push(a, b, c, b, d, c); }
  g.setIndex(id); return g;
}
function cordColor(g, rings, k, base, dark) { // 三股毛線：凹進去的地方比較深
  const c = new Float32Array(rings * k * 3), A = new THREE.Color(base), B = new THREE.Color(dark), C = new THREE.Color();
  for (let i = 0; i < rings * k; i++) { C.copy(B).lerp(A, Math.pow(Math.abs(Math.cos((i % k) / k * TAU * 1.5)), 0.7)); c.set([C.r, C.g, C.b], i * 3); }
  g.setAttribute('color', new THREE.BufferAttribute(c, 3));
}
function cord(g, pts, m, k, rad, twist, taper) { // 有三股紋路的圓線
  const P = g.attributes.position.array, N = g.attributes.normal.array; let o = 0;
  frames(pts, m, (i, tx, ty, tz, nx, ny, nz, bx, by, bz) => {
    const q = taper ? taper(i / (m - 1)) : 1;
    for (let j = 0; j < k; j++, o += 3) {
      const f = j / k * TAU, an = f + i * twist, lobe = twist ? Math.abs(Math.cos(f * 1.5)) : 1, r = rad * q * (twist ? 0.72 + 0.4 * lobe : 1), c = Math.cos(an), s = Math.sin(an);
      const x = nx * c + bx * s, y = ny * c + by * s, z = nz * c + bz * s;
      P[o] = pts[i * 3] + x * r; P[o + 1] = pts[i * 3 + 1] + y * r; P[o + 2] = pts[i * 3 + 2] + z * r; N[o] = x; N[o + 1] = y; N[o + 2] = z;
    }
  });
  if (twist) g.computeVertexNormals();
  g.attributes.position.needsUpdate = g.attributes.normal.needsUpdate = true;
}
const solid = (geo, mat) => { const m = new THREE.Mesh(geo, mat); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; return m; };

/* ---------- 玩具 ---------- */
const run = { on: false, t: 0, len: 300, n: 0, wind: 1, toys: [] };
const pace = () => +set.speed * run.wind;

class Toy {
  constructor() { this.g = new THREE.Group(); scene.add(this.g); this.x = this.y = this.vx = this.vy = 0; this.a = 0; this.sq = 0; this.gone(rnd(0.2, 0.8)); }
  gone(t) { this.state = 'gone'; this.wait = t; this.g.visible = false; }
  enter() {
    let side = Math.random() * 4 | 0; if (this.last !== undefined && Math.random() < 0.8) side = (this.last + 2) % 4;
    const e = 3; this.x = side === 1 ? W + e : side === 3 ? -W - e : rnd(-W, W) * 0.6; this.y = side === 0 ? H + e : side === 2 ? -H - e : rnd(-H, H) * 0.6;
    this.state = 'run'; this.wait = this.flee = this.sq = this.life = this.vx = this.vy = 0; this.target(); this.a = Math.atan2(this.ty - this.y, this.tx - this.x); this.g.visible = true; this.born();
  }
  born() {}
  target(far) {
    const m = this.margin, w = Math.max(0.5, W - m), h = Math.max(0.5, H - m);
    for (let i = 0; i < 12; i++) {
      this.tx = rnd(-w, w); this.ty = rnd(-h, h); const d = Math.hypot(this.tx - this.x, this.ty - this.y);
      if (d < (far ? 5 : 2.5)) continue; if (this.pond && Math.abs(this.tx) > W - 4 && Math.abs(this.ty) > H - 3.6) continue; break;
    }
    this.life = 0;
  }
  arrive() { this.target(); if (Math.random() < this.stop) this.wait = rnd(...this.rest) / pace(); }
  move(dt) {
    const k = pace() * (this.flee > 0 ? 1.8 : 1); this.flee -= dt;
    if (this.wait > 0) { this.wait -= dt; const f = Math.exp(-dt * this.brake); this.vx *= f; this.vy *= f; if (this.wait <= 0) this.go(); }
    else {
      this.life += dt; const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy);
      if (d < 0.8 || this.life > 4) this.arrive();
      let da = Math.atan2(dy, dx) - this.a; da = Math.atan2(Math.sin(da), Math.cos(da)); const tr = this.turn * k * dt; this.da = clamp(da, -tr, tr); this.a += this.da;
      const sp = this.v * k * clamp(0.35 + d / 3, 0, 1) * (1 - 0.55 * Math.min(1, Math.abs(da))), f = 1 - Math.exp(-dt * 9); this.vx += (Math.cos(this.a) * sp - this.vx) * f; this.vy += (Math.sin(this.a) * sp - this.vy) * f;
    }
    this.x += this.vx * dt; this.y += this.vy * dt; this.sp = Math.hypot(this.vx, this.vy);
  }
  go() { SND[this.kind](); }
  scare(x, y) {
    const d = Math.hypot(this.x - x, this.y - y); if (this.state !== 'run' || d > 5) return;
    this.wait = 0; this.flee = 0.8; this.life = 0; const ux = (this.x - x) / (d || 1), uy = (this.y - y) / (d || 1), m = this.margin;
    this.tx = clamp(this.x + ux * 5 + rnd(-2, 2), -W + m, W - m); this.ty = clamp(this.y + uy * 5 + rnd(-2, 2), -H + m, H - m);
    if (Math.hypot(this.tx - this.x, this.ty - this.y) < 2.5) this.target(true); this.go();
  }
  spots() { return [[this.x, this.y]]; }
  hit(x, y) { return Math.hypot(this.x - x, this.y - y) < this.size; }
  update(dt) {
    if (this.state === 'gone') { this.wait -= dt; if (this.wait <= 0 && run.on) this.enter(); return; }
    if (this.state === 'sq') {
      this.sq = Math.min(1, this.sq + dt / 0.13);
      if (this.sq >= 1) { burst(this.kind, this.x, this.y, this.spots()); this.last = Math.abs(this.x) / W > Math.abs(this.y) / H ? (this.x > 0 ? 1 : 3) : (this.y > 0 ? 0 : 2); this.gone(rnd(1.2, 2)); this.sq = 0; if (set.toy === 'mix') this.swap = true; return; }
    } else this.move(dt);
    this.draw(dt);
  }
  kill() { scene.remove(this.g); this.g.traverse(o => { if (o.isMesh && !o.userData.keep) { o.geometry.dispose(); } }); }
}
Object.assign(Toy.prototype, { margin: 1.8, size: 1.8, v: 6, turn: 7, stop: 0.6, rest: [0.4, 1.6], brake: 7, flee: 0, sp: 0, da: 0 });

// 純黑髮圈：彈跳、翻面、立起來滾，落地會抖
const tieMat = new THREE.MeshStandardMaterial({ color: '#050506', roughness: 0.55, envMapIntensity: 0.3 });
class Tie extends Toy {
  constructor() {
    super(); this.kind = 'tie'; this.R = 1.25; this.rad = 0.135; this.M = 84; this.geo = gridGeo(84, 12, true); this.g.add(solid(this.geo, tieMat));
    this.s = [0, 0, 0]; this.sv = [0, 0, 0]; this.tilt = 0; this.z = 0; this.hop = null; this.left = 2; this.size = 2;
  }
  born() { this.hop = null; this.left = 3; this.tilt = this.z = 0; this.next(); }
  next(away) {
    const dx = this.tx - this.x, dy = this.ty - this.y, d = Math.hypot(dx, dy) || 1, roll = !away && d > 4 && Math.random() < 0.35, L = roll ? d : Math.min(d, rnd(2.2, 3.8));
    this.a = Math.atan2(dy, dx);
    this.hop = { x: this.x, y: this.y, ex: this.x + dx / d * L, ey: this.y + dy / d * L, t: 0, roll, T: (roll ? L / 6.5 : 0.3 + L * 0.055) / (pace() * (this.flee > 0 ? 1.5 : 1)), h: rnd(1.1, 2.3), flip: pick([0, 0, 1, -1]) };
    if (d - L < 1) this.target();
  }
  scare(x, y) { super.scare(x, y); if (this.state === 'run' && this.flee > 0.7 && (!this.hop || this.hop.roll)) { this.hop = null; this.left = 2; this.next(true); } }
  move(dt) {
    this.flee -= dt; const s = this.s, v = this.sv, h = this.hop;
    if (h) {
      h.t = Math.min(1, h.t + dt / h.T); this.x = mix(h.x, h.ex, h.t); this.y = mix(h.y, h.ey, h.t);
      if (h.roll) { const e = Math.min(1, h.t / 0.16, (1 - h.t) / 0.16); this.tilt = 1.12 * e * e * (3 - 2 * e) + Math.sin(h.t * 22) * 0.07 * e; this.z = 0; }
      else { this.z = h.h * 4 * h.t * (1 - h.t); this.tilt = h.flip * Math.PI * h.t + Math.sin(h.t * Math.PI) * 0.35; v[0] += 14 * dt; }
      if (h.t >= 1) { this.hop = null; this.tilt = this.z = 0; v[0] += h.roll ? 2 : 5; v[1] += rnd(-3, 3); v[2] += rnd(3, 6); this.go(); if (--this.left > 0) this.next(); else { this.left = 1 + (Math.random() * 3 | 0); this.wait = rnd(0.35, 1.5) / pace(); } }
    } else if ((this.wait -= dt) <= 0) this.next();
    else if (Math.random() < dt * 2.5) { v[0] += rnd(-4, 4); v[2] += rnd(1, 4); }   // 停著也會抖一下
    for (let i = 0; i < 3; i++) { v[i] += (-420 * s[i] - 10 * v[i]) * dt; s[i] = clamp(s[i] + v[i] * dt, -0.4, 0.4); }
  }
  draw() {
    const { M, R, rad, s, geo } = this, P = geo.attributes.position.array, N = geo.attributes.normal.array, ca = Math.cos(this.a), sa = Math.sin(this.a), ct = Math.cos(this.tilt), st = Math.sin(this.tilt);
    const q = this.sq, A = s[0] + q * 0.35, zc = rad + this.z * (1 - q) + Math.abs(st) * R; let o = 0;
    for (let i = 0; i < M; i++) {
      const f = i / M * TAU, r = R * (1 + A * Math.cos(2 * f) + s[1] * 0.5 * Math.cos(3 * f)), dr = R * (-2 * A * Math.sin(2 * f) - s[1] * 1.5 * Math.sin(3 * f)), c = Math.cos(f), n = Math.sin(f);
      const lx = r * c, ly = r * n, lz = s[2] * R * 0.9 * Math.cos(2 * f + 0.6) * (1 - q); let tx = dr * c - r * n, ty = dr * n + r * c; const tl = Math.hypot(tx, ty); tx /= tl; ty /= tl;
      const x1 = lx * ct - lz * st, z1 = Math.max(0, zc + lx * st + lz * ct - rad) + rad;
      for (let j = 0; j < 12; j++, o += 3) {
        const an = j / 12 * TAU, cx = Math.cos(an), cz = Math.sin(an), ax = ty * cx, ay = -tx * cx, bx = ax * ct - cz * st, bz = ax * st + cz * ct;   // ax,ay＝往外；cz＝往上
        N[o] = bx * ca - ay * sa; N[o + 1] = bx * sa + ay * ca; N[o + 2] = bz;
        P[o] = this.x + x1 * ca - ly * sa + N[o] * rad; P[o + 1] = this.y + x1 * sa + ly * ca + N[o + 1] * rad; P[o + 2] = z1 + bz * rad;
      }
    }
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  }
}

// 毛線球＋拖在後面的線
const yarnMat = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95, envMapIntensity: 0.55 });
let ballGeo = null;
function makeBall() {
  const parts = [], dirs = [[0, 0, 1], [1, 0.2, 0.1], [0.2, 1, 0.3], [0.7, -0.6, 0.5], [-0.6, -0.5, 0.7]], K = 9, M = 72;
  dirs.forEach((d, l) => {
    const u = new THREE.Vector3(...d).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), u), R0 = 0.9 + l * 0.035;
    for (let i = -4; i <= 4; i++) {
      const z = i * 0.165, r = Math.sqrt(R0 * R0 - z * z), pts = new Float32Array(M * 3), p = new THREE.Vector3();
      for (let j = 0; j < M; j++) { const a = j / (M - 1) * TAU; p.set(r * Math.cos(a), r * Math.sin(a), z).applyQuaternion(q); pts.set([p.x, p.y, p.z], j * 3); }
      const g = gridGeo(M, K, false); cordColor(g, M, K, '#7cc4f5', '#2f7fc0'); cord(g, pts, M, K, 0.105, 0.3); parts.push(g);
    }
  });
  const pos = [], nor = [], col = [], idx = []; let b = 0;
  for (const g of parts) { for (const [k, o] of [['position', pos], ['normal', nor], ['color', col]]) for (const v of g.attributes[k].array) o.push(v); for (const v of g.index.array) idx.push(v + b); b += g.attributes.position.count; g.dispose(); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g;
}
class Yarn extends Toy {
  constructor() {
    super(); this.kind = 'yarn'; ballGeo = ballGeo || makeBall(); this.R = 1.02; this.ball = solid(ballGeo, yarnMat); this.ball.userData.keep = true; this.holder = new THREE.Group(); this.holder.add(this.ball); this.g.add(this.holder);
    this.M = 190; this.geo = gridGeo(this.M, 9, false); cordColor(this.geo, this.M, 9, '#7cc4f5', '#2f7fc0'); this.g.add(solid(this.geo, yarnMat)); this.rope = new Rope(46, 8.5, 0.12); this.pts = new Float32Array(this.M * 3); this.ph = 0;
  }
  born() { this.rope.reset(this.x, this.y, -Math.cos(this.a), -Math.sin(this.a)); this.bx = -Math.cos(this.a); this.by = -Math.sin(this.a); }
  hit(x, y) { if (Math.hypot(this.x - x, this.y - y) < 1.9) return true; const p = this.rope.p; for (let i = 4; i < this.rope.n; i += 2) if (Math.hypot(p[i * 3] - x, p[i * 3 + 1] - y) < 0.75) return true; return false; }
  spots() { const p = this.rope.p, r = [[this.x, this.y], [this.x, this.y]]; for (let i = 6; i < this.rope.n; i += 6) r.push([p[i * 3], p[i * 3 + 1]]); return r; }
  draw(dt) {
    const d = this.sp * dt, q = this.sq; this.ph += dt;
    if (d > 1e-5 && !q) { this.ball.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(-this.vy / this.sp, this.vx / this.sp, 0), d / this.R)); const f = 1 - Math.exp(-dt * 6); this.bx += (-this.vx / this.sp - this.bx) * f; this.by += (-this.vy / this.sp - this.by) * f; }
    this.holder.position.set(this.x, this.y, this.R * (1 - q * 0.45)); this.holder.scale.set(1 + q * 0.22, 1 + q * 0.22, 1 - q * 0.45);
    const r = this.rope; if (!q) { wiggle(r, this.wait > 0 ? 0.03 : 0.035, this.ph); r.step(this.x + this.bx * 0.8, this.y + this.by * 0.8, 0.45); }
    r.sample(this.pts, this.M); cord(this.geo, this.pts, this.M, 9, 0.125 * (1 - q * 0.6), 0.34, t => t > 0.985 ? 0.6 : 1);
  }
}
Object.assign(Yarn.prototype, { v: 5.6, turn: 5, brake: 2.2, stop: 0.6, rest: [0.8, 2.2], margin: 1.7 });
function wiggle(r, amp, t) { // 線尾像活的一樣扭
  const n = r.n, p = r.p; for (let i = 5; i < n; i++) { const a = i * 3, b = (i - 1) * 3, x = p[a] - p[b], y = p[a + 1] - p[b + 1], l = Math.hypot(x, y) || 1, s = Math.sin(t * 9 - i * 0.55) * (0.35 + 0.65 * Math.max(0, Math.sin(t * 1.7))) * amp * (0.3 + 0.7 * i / n); r.push(i, -y / l * s, x / l * s, Math.abs(s) * 0.5); }
}

// 緞面彩帶：真的捲成螺旋，一邊跑一邊轉
const ribMat = new THREE.MeshStandardMaterial({ color: '#ffc814', roughness: 0.3, metalness: 0.22, side: THREE.DoubleSide });
class Ribbon extends Toy {
  constructor() {
    super(); this.kind = 'ribbon'; this.M = 210; this.K = 5; const g = this.geo = new THREE.BufferGeometry(), id = [], { M, K } = this;
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(M * K * 3), 3)); g.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(M * K * 3), 3));
    for (let i = 0; i < M - 1; i++) for (let j = 0; j < K - 1; j++) { const a = i * K + j; id.push(a, a + K, a + 1, a + 1, a + K, a + K + 1); } g.setIndex(id);
    this.g.add(solid(g, ribMat)); this.rope = new Rope(38, 8, 0.1); this.pts = new Float32Array(M * 3); this.ph = this.t = 0; this.rho = 0.42;
  }
  born() { this.rope.reset(this.x, this.y, -Math.cos(this.a), -Math.sin(this.a)); }
  hit(x, y) { const p = this.rope.p; for (let i = 0; i < this.rope.n; i++) if (Math.hypot(p[i * 3] - x, p[i * 3 + 1] - y) < 1.05) return true; return false; }
  spots() { const p = this.rope.p, r = []; for (let i = 0; i < this.rope.n; i += 5) r.push([p[i * 3], p[i * 3 + 1]]); return r; }
  draw(dt) {
    const q = this.sq, r = this.rope; this.t += dt; this.ph += dt * (0.8 + this.sp * 0.9);
    if (!q) { const s = Math.sin(this.t * 6) * 0.045 * this.sp, c = -Math.sin(this.a), e = Math.cos(this.a); if (this.wait > 0 && Math.random() < dt * 2) { this.vx += rnd(-7, 7); this.vy += rnd(-7, 7); } wiggle(r, this.wait > 0 ? 0.035 : 0.015, this.t); r.step(this.x + c * s, this.y + e * s, 0.15 + Math.min(1.3, this.sp * 0.17)); }
    this.rho += (clamp(0.5 - this.sp * 0.03, 0.26, 0.5) - this.rho) * (1 - Math.exp(-dt * 5));
    r.sample(this.pts, this.M); const { M, K, pts, geo } = this, P = geo.attributes.position.array, N = geo.attributes.normal.array, pitch = 2.1, len = 8 / (M - 1); let o = 0;
    frames(pts, M, (i, tx, ty, tz, nx, ny, nz, bx, by, bz) => {
      const u = i / (M - 1), rho = this.rho * (0.45 + 0.55 * Math.min(1, u * 6, (1 - u) * 6)) * (1 - q * 0.7), th = i * len / pitch * TAU - this.ph, c = Math.cos(th), s = Math.sin(th);
      const rx = nx * c + bx * s, ry = ny * c + by * s, rz = nz * c + bz * s, hx = bx * c - nx * s, hy = by * c - ny * s, hz = bz * c - nz * s, k = pitch / TAU; let wx = tx * rho - hx * k, wy = ty * rho - hy * k, wz = tz * rho - hz * k; const l = Math.hypot(wx, wy, wz) || 1, w = 0.33 / l; wx *= w; wy *= w; wz *= w;
      for (let j = 0; j < K; j++, o += 3) { const f = j / (K - 1) * 2 - 1, cup = 0.05 * f * f; P[o] = pts[i * 3] + rx * (rho - cup) + wx * f; P[o + 1] = pts[i * 3 + 1] + ry * (rho - cup) + wy * f; P[o + 2] = Math.max(0.03, pts[i * 3 + 2] + this.rho + rz * (rho - cup) + wz * f); N[o] = rx; N[o + 1] = ry; N[o + 2] = rz; }
    });
    geo.attributes.position.needsUpdate = geo.attributes.normal.needsUpdate = true;
  }
}
Object.assign(Ribbon.prototype, { v: 7, turn: 5.5, brake: 6, stop: 0.55, rest: [0.6, 1.8], margin: 1.4 });

// 老鼠、錦鯉：一張圖鼓成立體、會彎
class Body extends Toy {
  build(tex, L, bulge, color) {
    const im = TX[tex].image, w = L, h = L * im.height / im.width; this.geo = new THREE.PlaneGeometry(w, h, 44, 16); this.base = this.geo.attributes.position.array.slice(); this.L = L; this.hh = h; this.bulge = bulge;
    this.mesh = solid(this.geo, new THREE.MeshStandardMaterial({ map: TX[tex], transparent: true, alphaTest: 0.12, roughness: 0.9, color, envMapIntensity: 0.9, side: THREE.DoubleSide })); this.mesh.receiveShadow = false; this.g.add(this.mesh); this.ph = 0;
  }
  bend(f, z) { // f(x)＝身體在 x 的左右偏移；q＝被壓扁
    const P = this.geo.attributes.position, b = this.base, a = P.array, L = this.L / 2, h = this.hh / 2, q = this.sq, e = 0.02;
    for (let i = 0; i < b.length; i += 3) {
      const x = b[i], y = b[i + 1], o = f(x), s = (f(x + e) - o) / e, k = 1 / Math.hypot(1, s), d = Math.max(0, 1 - (x / L) ** 2 - (y / (h * this.fat)) ** 2);
      a[i] = (x - y * s * k) * (1 + q * 0.12); a[i + 1] = (o + y * k) * (1 + q * 0.2); a[i + 2] = Math.sqrt(d) * this.bulge * (1 - q * 0.8);
    }
    P.needsUpdate = true; this.geo.computeVertexNormals(); this.mesh.position.set(this.x, this.y, z); this.mesh.rotation.z = this.a;
  }
  kill() { super.kill(); this.mesh.material.dispose(); }
}
const tailMat = new THREE.MeshStandardMaterial({ color: '#f0a9a2', roughness: 0.75 });
class Mouse extends Body {
  constructor() { super(); this.kind = 'mouse'; this.fat = 0.85; this.build('mouse', 3.1, 0.75, '#ffffff'); this.M = 40; this.tg = gridGeo(40, 8, false); this.g.add(solid(this.tg, tailMat)); this.rope = new Rope(14, 2.7, 0.09); this.pts = new Float32Array(120); this.cur = 0; }
  born() { this.rope.reset(this.x - Math.cos(this.a) * 1.3, this.y - Math.sin(this.a) * 1.3, -Math.cos(this.a), -Math.sin(this.a)); }
  arrive() { super.arrive(); if (Math.random() < 0.13) { const s = Math.random() < 0.5 ? -1 : 1; if (Math.random() < 0.5) this.tx = s * (W + 2.6); else this.ty = s * (H + 2.6); this.wait = 0; } }   // 偶爾躲出去一下
  draw(dt) {
    this.ph += dt * (this.sp > 0.6 ? 4 + this.sp * 2.6 : 3); this.cur += (clamp((this.da || 0) / Math.max(dt, 0.001) * 0.03, -0.25, 0.25) * (this.wait > 0 ? 0 : 1) - this.cur) * Math.min(1, dt * 10);
    const run = Math.min(1, this.sp / 3), sniff = this.wait > 0 ? Math.sin(this.ph * 5) * 0.035 : 0, c = this.cur;
    this.bend(x => c * x * x * 0.35 + Math.sin(x * 1.6 - this.ph) * 0.05 * run + (x > 0.4 ? sniff * (x - 0.4) : 0), 0.12 + Math.abs(Math.sin(this.ph)) * 0.2 * run);
    const r = this.rope, ca = Math.cos(this.a), sa = Math.sin(this.a); if (!this.sq) { for (let i = 5; i < 14; i++) { const s = Math.sin(this.ph * 0.9 - i * 0.5) * 0.012; r.push(i, -sa * s, ca * s); } r.step(this.x - ca * 1.42, this.y - sa * 1.42, 0.22, 0.6); }
    r.sample(this.pts, 40); cord(this.tg, this.pts, 40, 8, 0.1, 0, t => (1 - t * 0.65) * (t > 0.97 ? 0.4 : 1));
  }
}
Object.assign(Mouse.prototype, { v: 8, turn: 8, brake: 14, stop: 0.72, rest: [0.4, 1.9], margin: 2, size: 2 });
class Fish extends Body {
  constructor() { super(); this.kind = 'fish'; this.pond = true; this.fat = 0.55; this.build('fish', 4, 0.5, '#eef8ff'); this.rt = 1; }
  draw(dt) {
    this.ph += dt * (3 + this.sp * 2.1); const A = 0.1 + Math.min(0.2, this.sp * 0.035), L = this.L;
    this.bend(x => { const u = (L / 2 - x) / L; return A * (0.12 + u * u * 1.9) * Math.sin(u * 4.2 - this.ph); }, 0.25);
    if ((this.rt -= dt) < 0) { this.rt = rnd(1.5, 3.5); ripple(this.x, this.y, 0.35); }
  }
}
Object.assign(Fish.prototype, { v: 3.1, turn: 2.3, brake: 1.5, stop: 0.3, rest: [0.5, 1.5], margin: 2.3, size: 2 });
const KIND = { tie: Tie, yarn: Yarn, ribbon: Ribbon, mouse: Mouse, fish: Fish }, RUG = ['tie', 'yarn', 'ribbon', 'mouse'];

/* ---------- 抓到的小煙火、沒抓到的光圈 ---------- */
const BIT = { tie: [0, 0, 1, 2, 3], yarn: [4, 5, 6, 4, 2], ribbon: [8, 9, 10, 11, 9], mouse: [12, 13, 12, 3, 2], fish: [14, 15, 14, 14, 2] };
let bitGeo, bitMat, bits = [], flash = [], rings = [];
function makeFx() {
  bitMat = new THREE.MeshBasicMaterial({ map: TX.bits, transparent: true, alphaTest: 0.2, side: THREE.DoubleSide });
  bitGeo = Array.from({ length: 16 }, (_, i) => { const g = new THREE.PlaneGeometry(1, 1), u = g.attributes.uv, c = i % 4, r = i >> 2; for (let k = 0; k < 4; k++) u.setXY(k, (c + u.getX(k)) / 4, 1 - (r + 1 - u.getY(k)) / 4); return g; });
  for (let i = 0; i < 100; i++) { const m = new THREE.Mesh(bitGeo[0], bitMat); m.castShadow = true; m.visible = false; scene.add(m); bits.push({ m, t: 9, T: 1 }); }
  for (let i = 0; i < 4; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: TX.ic_mix, transparent: true, depthTest: false })); m.renderOrder = 5; m.visible = false; scene.add(m); flash.push({ m, t: 9 }); }
  for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.86, 1, 48), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false })); m.visible = false; scene.add(m); rings.push({ m, t: 9 }); }
}
const oldest = a => a.reduce((x, y) => y.t / (y.T || 1) > x.t / (x.T || 1) ? y : x);
function ring(x, y, col, size, T) { const r = oldest(rings); r.t = 0; r.T = T; r.s = size; r.m.position.set(x, y, 0.06); r.m.material.color.set(col); r.m.visible = true; }
function burst(kind, x, y, spots) {
  snd('pop', 0.05, 0.1); snd('win', 0.3, 0.05); if (kind === 'tie') snd('boing', 0.3, 0.1); if (kind === 'fish') snd('splash', 0.5, 0.1); run.n++;
  const f = oldest(flash); f.t = 0; f.T = 0.6; f.m.position.set(x, y, 1.2); f.m.rotation.z = rnd(0, TAU); f.m.visible = true;
  ring(x, y, kind === 'fish' ? '#dff6ff' : '#ffb400', 2.3, 0.5); if (kind === 'fish') { ripple(x, y, 1); setTimeout(() => ripple(x, y, 0.7), 180); }
  const set = BIT[kind], N = 28;
  for (let i = 0; i < N; i++) {
    const b = oldest(bits), s = i < 14 ? [x, y] : pick(spots), a = i / 14 * TAU + rnd(-0.15, 0.15), v = i < 14 ? rnd(4.2, 5.4) : rnd(1.2, 4), id = set[i % set.length];
    Object.assign(b, { t: 0, T: rnd(0.85, 1.35), x: s[0], y: s[1], z: 0.5, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vz: rnd(3.5, 6.5), s: rnd(0.5, 0.8), r: rnd(0, TAU), vr: rnd(-7, 7), fl: id >= 8 && id < 12 ? rnd(6, 12) : 0, wet: kind === 'fish' }); b.m.geometry = bitGeo[id]; b.m.visible = true;
  }
}
function fx(dt) {
  for (const b of bits) {
    if (!b.m.visible) continue; b.t += dt; if (b.t > b.T) { b.m.visible = false; continue; }
    b.vz -= 15 * dt; const d = Math.exp(-dt * 1.6); b.vx *= d; b.vy *= d; b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    if (b.z < 0.15) { if (b.wet) { if (Math.random() < 0.3) ripple(b.x, b.y, 0.4); b.t = 9; b.m.visible = false; continue; } b.z = 0.15; b.vz *= -0.45; b.vx *= 0.6; b.vy *= 0.6; }
    b.r += b.vr * dt; const u = b.t / b.T; b.m.position.set(b.x, b.y, b.z); b.m.rotation.set(b.fl ? Math.sin(b.t * b.fl) * 1.1 : 0, 0, b.r); b.m.scale.setScalar(b.s * Math.min(1, u * 9, (1 - u) * 2.6));
  }
  for (const f of flash) if (f.m.visible) { f.t += dt; const u = f.t / f.T; if (u >= 1) { f.m.visible = false; continue; } f.m.scale.setScalar(0.6 + 3.4 * (1 - (1 - u) ** 3)); f.m.material.opacity = Math.min(1, (1 - u) * 1.8); }
  for (const r of rings) if (r.m.visible) { r.t += dt; const u = r.t / r.T; if (u >= 1) { r.m.visible = false; continue; } r.m.scale.setScalar(0.2 + r.s * (1 - (1 - u) ** 2)); r.m.material.opacity = 0.75 * (1 - u); }
  for (const r of RIP) r.z += dt;
}

/* ---------- 貓掌 ---------- */
const ray = new THREE.Vector3();
function at(e) { ray.set(e.clientX / VW * 2 - 1, 1 - e.clientY / VH * 2, 0.5).unproject(cam).sub(cam.position); const k = (0.4 - cam.position.z) / ray.z; return [ray.x * k, ray.y * k]; }
function paw(e, slide) {
  if (!run.on) return; const [x, y] = at(e); let got = false;
  for (const t of run.toys) if (t.state === 'run' && t.hit(x, y)) { t.state = 'sq'; t.sq = 0; got = true; }
  if (got || slide) return;
  if (run.pond) { ripple(x, y, 0.8); ring(x, y, '#e8faff', 0.9, 0.4); } else ring(x, y, '#ffffff', 0.9, 0.4);
  for (const t of run.toys) t.scare(x, y);
}
$('cv').addEventListener('pointerdown', e => { e.preventDefault(); paw(e); });
$('cv').addEventListener('pointermove', e => { if (e.pointerType !== 'mouse' || e.buttons) paw(e, true); });
for (const n of ['touchstart', 'touchmove']) $('cv').addEventListener(n, e => e.preventDefault(), { passive: false });
for (const n of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) document.addEventListener(n, e => e.preventDefault());

/* ---------- 開始、結束 ---------- */
let lock = null; const awake = async () => { try { lock = await navigator.wakeLock.request('screen'); } catch (e) {} };
document.addEventListener('visibilitychange', () => { music(); if (!document.hidden && run.on) { awake(); if (ac) ac.resume(); } });
function deck() { run.toys.forEach(t => t.kill()); run.toys = []; for (let i = 0; i < +set.count; i++) run.toys.push(make(i)); }
function make(i, not) { const k = set.toy === 'mix' ? (not ? pick(RUG.filter(x => x !== not)) : RUG[(i + (Math.random() * 4 | 0)) % 4]) : set.toy; return new KIND[k](); }
function start() {
  audioOn(); tapped = true; run.pond = set.toy === 'fish'; bgMat.uniforms.map.value = TX[run.pond ? 'bg_pond' : 'bg_rug']; bgMat.uniforms.water.value = run.pond ? 1 : 0; document.documentElement.style.backgroundColor = run.pond ? '#1a9cc9' : ''; floor.position.z = run.pond ? -1.1 : 0; floor.material.color.set(run.pond ? '#04324d' : '#3a2412');
  Object.assign(run, { on: true, t: 0, n: 0, wind: 1, len: +set.mins * 60 }); resize(); deck(); $('menu').hidden = $('end').hidden = true; $('exit').hidden = false; awake(); music(); last = 0; requestAnimationFrame(loop);
}
function finish() {
  if (!run.on) return; run.on = false; music(); snd('end'); setTimeout(() => { if (!run.on) snd('purr', 4); }, 700); $('exit').hidden = true; $('n').textContent = run.n; $('endic').src = `img/ic_${set.toy}.webp`; $('end').hidden = false; if (lock) { lock.release().catch(() => {}); lock = null; }
}
function hold(el, ms, cb) { // 按住才算，貓拍一下不會誤觸
  let t0 = 0; const stop = () => { t0 = 0; el.style.setProperty('--p', 0); };
  const tick = () => { if (!t0) return; const p = Math.min(1, (performance.now() - t0) / ms); el.style.setProperty('--p', p); if (p >= 1) { stop(); cb(); } else requestAnimationFrame(tick); };
  el.addEventListener('pointerdown', e => { e.preventDefault(); try { el.setPointerCapture(e.pointerId); } catch (x) {} t0 = performance.now(); tick(); });
  for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) el.addEventListener(n, stop);
  el.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); cb(); } });
}
hold($('exit'), 2000, finish); hold($('again'), 1000, start); hold($('back'), 1000, () => { $('end').hidden = true; $('menu').hidden = false; });
$('card').addEventListener('submit', e => { e.preventDefault(); if (!$('go').disabled) start(); });

let last = 0, slow = 0;
function step(dt) {
  run.t += dt; const left = run.len - run.t; run.wind = left < 30 ? mix(0.45, 1, Math.max(0, left / 30)) : 1;
  bgMat.uniforms.t.value += dt; run.toys.forEach((t, i) => { t.update(dt); if (t.swap) { const w = t.wait, l = t.last; t.kill(); const n = run.toys[i] = make(i, t.kind); n.wait = w; n.last = l; } }); fx(dt);
  if (left <= 0) finish();
}
function loop(now) {
  if (!run.on) return; const real = last ? (now - last) / 1000 : 0.016; last = now;
  let dt = Math.min(real, 0.1); const n = Math.max(1, Math.round(dt * 60)); for (let i = 0; i < n && run.on; i++) step(dt / n);   // 線的物理固定用 1/60 秒算
  slow = real > 0.026 && real < 0.3 ? slow + 1 : Math.max(0, slow - 1); if (slow > 60 && pr > 1) { pr = Math.max(1, pr - 0.5); slow = 0; resize(); }   // 跑不動就自動降一點解析度
  R.render(scene, cam); requestAnimationFrame(loop);
}
Promise.all(['bg_rug', 'bg_pond', 'mouse', 'fish', 'bits', 'ic_mix'].map(load)).then(() => { makeFx(); $('go').disabled = false; $('go').textContent = '開始'; }, () => { $('go').textContent = '圖片沒載到，請重新整理'; });
window.CAT = { run, set, bits, cam, bgm, BUF };
