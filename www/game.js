var V = null, ME = { on: 0, x: 1, y: 7.4, z: 0, vz: 0, cm: 0, t: 0, mv: 0, face: 'down', ang: Math.PI * .25, sprint: 0 };
const $ = id => document.getElementById(id);

const I = {
  coin: '<circle cx="12" cy="12" r="9"/><path d="M14.5 9c-.5-1.5-4.5-1.5-5 .5s5 1.5 5 3.5-4.5 2-5 .5M12 6v2M12 16v2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>',
  home: '<path d="M3 11l9-8 9 8M5 10v10h14V10"/>',
  egg: '<path d="M12 3c4 0 7 6 7 11a7 7 0 0 1-14 0c0-5 3-11 7-11z"/>',
  cart: '<path d="M3 4h3l2 11h10l2-8H7"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
  term: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 9l3 3-3 3M12 15h5"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  brush: '<path d="M4 20c4 0 5-2 5-4l8-8-3-3-8 8c-2 0-2 3-2 7zM14 6l3 3"/>',
  fac: '<path d="M3 21V10l6 4v-4l6 4V6h6v15z"/>',
  leaf: '<path d="M5 19C5 9 11 4 20 4c0 9-5 15-13 15M5 19l8-8"/>',
  land: '<path d="M3 17l9-5 9 5-9 5zM3 12l9-5 9 5"/>',
  back: '<path d="M15 5l-7 7 7 7"/>',
  paw: '<circle cx="7" cy="10" r="2"/><circle cx="12" cy="6" r="2"/><circle cx="17" cy="10" r="2"/><path d="M12 12c4 0 6 5 4 7-2 1-3-1-4-1s-2 2-4 1c-2-2 0-7 4-7z"/>',
  bag: '<path d="M5 8h14l1 13H4zM9 8a3 3 0 0 1 6 0"/>',
  tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="8" cy="8" r="1.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 4-7 8-7s8 2 8 7"/>',
  crown: '<path d="M3 18l-1-11 6 5 4-8 4 8 6-5-1 11z"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  vol: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>',
  mute: '<path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M23 9l-6 6M17 9l6 6"/>',
  jump: '<path d="M12 19V5M5 12l7-7 7 7"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v5M14 10V4a2 2 0 0 0-4 0v7M10 11V6a2 2 0 0 0-4 0v8l2 5a4 4 0 0 0 3.6 2H16a4 4 0 0 0 4-4v-5a2 2 0 0 0-4 0"/>',
  cam: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  run: '<path d="M13 4a2 2 0 1 0 0-4 2 2 0 0 0 0 4z"/><path d="M7 21l3-6 4 2 2 4M6 10l4-2 4 3 4-1"/>'
};

const ic = (n, s = 16) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${I[n] || ''}</svg>`;
const gi = (g, s = 30) => {
  const h = (g.i * 47) % 360;
  return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M16 2l12 7v14l-12 7-12-7V9z" fill="hsl(${h},72%,46%)" stroke="hsl(${h},85%,72%)" stroke-width="1.6"/><path d="M16 2l12 7-12 7L4 9z" fill="hsl(${h},80%,66%)"/><path d="M16 16v14" stroke="hsl(${h},60%,28%)"/><text x="16" y="25" font-size="8" fill="#fff" text-anchor="middle" font-weight="700">${g.k + 1}</text></svg>`;
};
const ai = (i, s = 30) => {
  const h = [45, 55, 0, 25, 30, 280][i];
  return `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><ellipse cx="16" cy="20" rx="10" ry="8" fill="hsl(${h},72%,60%)"/><circle cx="22" cy="12" r="6" fill="hsl(${h},78%,70%)"/><circle cx="24" cy="11" r="1.4" fill="#111"/><path d="M5 20l-3-3" stroke="hsl(${h},60%,40%)" stroke-width="3"/></svg>`;
};

$('i1').innerHTML = ic('play', 20);
$('i2').innerHTML = ic('brush', 18);
$('i3').innerHTML = ic('gear', 18);
$('gt').innerHTML = ic('eye', 14) + 'GUI';
[['b0', 'back', 'Lobby'], ['b1', 'menu', 'Menu'], ['b2', 'fac', 'Generator'], ['b3', 'cart', 'Store'], ['b4', 'paw', 'Pet'], ['b5', 'bag', 'Inventori'], ['b6', 'tag', 'AH'], ['b7', 'crown', 'Top'], ['b8', 'term', 'Konsol'], ['b9', 'gear', 'Setting'], ['b10', 'user', 'Karakter']].forEach(a => $(a[0]).innerHTML = ic(a[1], 14) + a[2]);
$('cj').innerHTML = ic('jump', 14) + 'Lompat';
$('ca').innerHTML = ic('hand', 14) + 'Aksi';
$('cs').innerHTML = ic('run', 14) + 'Lari';
$('cc').innerHTML = ic('cam', 14) + 'Kamera';

const SUF = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc', 'Ud', 'Dd', 'Td', 'Qad', 'Qid', 'Sxd', 'Spd', 'Ocd'];
function f(n) {
  if (!isFinite(n)) return 'MAX';
  if (n < 1000) return Math.floor(n) + '';
  let i = Math.floor(Math.log10(n) / 3);
  if (i >= SUF.length) return n.toExponential(2);
  return (n / 10 ** (3 * i)).toFixed(2) + SUF[i];
}

const WN = [
  { n: 'Padang Hijau', g: '#1f5c3a', e: '#2d7a4e', m: ['Tanah', 'Rumput', 'Kayu', 'Batu', 'Pasir', 'Liat', 'Besi', 'Tembaga', 'Timah', 'Perak', 'Emas', 'Platina', 'Kristal', 'Berlian'] },
  { n: 'Gurun Misteri', g: '#7a5e2c', e: '#967638', m: ['Kaktus', 'Obsidian', 'Opal', 'Kuarsa', 'Amber', 'Giok', 'Garnet', 'Topaz', 'Mithril', 'Adamantit', 'Meteorit', 'Plasma', 'Void', 'Kuantum'] },
  { n: 'Galaksi Api', g: '#3b235c', e: '#543282', m: ['Magma', 'Belerang', 'Basalt', 'Arang', 'Api', 'Es', 'Petir', 'Angin', 'Awan', 'Cahaya', 'Bayangan', 'Waktu', 'Naga', 'Semesta'] }
];
const GR = ['Mini', 'Standar', 'Prima', 'Mega', 'Ultra'];
const G = [];
WN.forEach((w, wi) => {
  for (let k = 0; k < 70; k++) {
    const i = G.length, cost = 1e5 * 1.55 ** i;
    G.push({ i, w: wi, k, n: w.m[k % 14] + ' ' + GR[k / 14 | 0], cost, inc: cost * 0.0012 * (1 + i * 0.01) });
  }
});

const SK = [
  { n: 'Klasik', p: 0, s: 60, l: 52 },
  { n: 'Neon', p: 25e4, s: 100, l: 58, gl: 1 },
  { n: 'Emas', p: 2e6, s: 95, l: 55, h: 45, gl: 1 },
  { n: 'Es Kristal', p: 1e7, s: 78, l: 66, h: 190, gl: 1 },
  { n: 'Galaksi', p: 1e8, s: 100, l: 60, gl: 1, cy: 1 }
];
const AN = [
  { n: 'Ayam', p: 2e5, t: 15 }, { n: 'Bebek', p: 1e6, t: 25 }, { n: 'Domba', p: 6e6, t: 40 },
  { n: 'Sapi', p: 4e7, t: 60 }, { n: 'Kuda', p: 3e8, t: 90 }, { n: 'Naga Mini', p: 5e9, t: 150 }
];
const MAXL = 25, CW = 8, CH = 7, AUTOP = 5e6;
const ucost = (g, l) => g.cost * 0.35 * 1.45 ** l;
const mult = l => 1 + 0.4 * l;
const isc = () => 1e6 * 10 ** S.isl;
const cols = () => V ? V.c : Math.min(CW, 4 + S.isl);
const rows = () => V ? V.r : Math.min(CH, 3 + S.isl);

const def = () => ({
  m: 1e5, inv: 0, w: 0, s: [0, 1, 2].map(() => Array(CW * CH).fill(null)),
  isl: 0, sk: 0, own: [0], ab: 0, auto: 0, sold: 0, snd: 1, fx: 1,
  an: [0, 0, 0, 0, 0, 0], eg: [], cr: 0, h: 0, bo: 0, it: [], pt: [],
  ct: { s: 0, z: 1 }, q: 1, ev: null, evn: 0, ah: [], bl: [], bots: [], last: Date.now()
});

let S = def();
try {
  const r4 = localStorage.getItem('tycoon_v4') || localStorage.getItem('tycoon_v2');
  if (r4) S = Object.assign(def(), JSON.parse(r4));
} catch (e) {}

function save() {
  S.last = Date.now();
  let t = null;
  if (V) { t = S.s[S.w]; S.s[S.w] = V.real; }
  try { localStorage.setItem('tycoon_v4', JSON.stringify(S)); } catch (e) {}
  if (V) S.s[S.w] = t;
  renderLobbyStats();
}

const hm = () => (1 + .15 * S.h) * (S.bo > Date.now() ? 2 : 1);
const EV = [
  { n: 'Sell 12x', sell: 12 }, { n: 'Happy Hour Income x3', inc: 3 }, { n: 'Turbo Generator x5', inc: 5 },
  { n: 'Panen Raya Farm x10', farm: 10 }, { n: 'Diskon Generator 50%', disc: .5 }, { n: 'Lelang Boom x3', ah: 3 },
  { n: 'Pet Fever x2', pet: 2 }, { n: 'Uang Hujan', lump: 300 }, { n: 'Telur Kilat', eggs: 1 },
  { n: 'Mega Combo Sell 5x + Income 2x', sell: 5, inc: 2 }, { n: 'Jackpot', lump: 900 }, { n: 'Sell 3x + Diskon 30%', sell: 3, disc: .7 }
];
const PL = { spd: 'Speed Generator', sell: 'Harga Jual', farm: 'Panen Farm', ah: 'Hasil Lelang' };
const PT = [
  ['Kucing', 'spd', 15, 1e6, 30], ['Anjing', 'sell', 2, 3e6, 25], ['Kelinci', 'farm', 9, 6e6, 330],
  ['Rubah', 'ah', .5, 12e6, 20], ['Panda', 'spd', 25, 4e7, 200], ['Serigala', 'sell', 4, 1e8, 215],
  ['Beruang', 'farm', 30, 3e8, 15], ['Elang', 'ah', 1, 8e8, 40], ['Harimau', 'spd', 60, 2e9, 35],
  ['Singa', 'sell', 8, 6e9, 45], ['Gajah', 'farm', 100, 2e10, 210], ['Unicorn', 'ah', 2, 6e10, 300],
  ['Phoenix', 'spd', 200, 2e11, 10], ['Naga', 'sell', 20, 8e11, 130], ['Hydra', 'farm', 400, 3e12, 160],
  ['Griffin', 'ah', 4, 1e13, 50], ['Kraken', 'spd', 1000, 6e13, 260], ['Golem', 'sell', 50, 3e14, 0],
  ['Dewa Waktu', 'spd', 5000, 3e15, 280], ['Alien', 'sell', 200, 2e16, 100]
].map(a => ({ n: a[0], k: a[1], v: a[2], p: a[3], h: a[4] }));

const EVN = () => S.ev && S.ev.e > Date.now() ? EV[S.ev.i] : {};
const pb = k => S.pt.reduce((a, x) => x.e && PT[x.p].k == k ? a + PT[x.p].v * (EVN().pet || 1) : a, 0);
const dm = () => EVN().disc || 1;
const sm = () => (1 + pb('sell')) * (EVN().sell || 1);

function income() {
  const e = EVN();
  let g = 0, fr = 0;
  S.s.forEach((w, wi) => (V && wi == S.w ? V.real : w).forEach(s => { if (s) g += G[s.g].inc * mult(s.l); }));
  AN.forEach((a, i) => fr += S.an[i] * a.p * .0015);
  for (let c = 0; c < S.cr; c++) fr += 5e5 * 3 ** c * .0015;
  return (g * (1 + pb('spd')) + fr * (1 + pb('farm')) * (e.farm || 1)) * (e.inc || 1) * hm();
}

{
  const off = Math.min((Date.now() - S.last) / 1000, 3600);
  if (off > 5) {
    const g = income() * off;
    S.inv += g;
    if (g > 0) setTimeout(() => toast('AFK +$' + f(g) + ' siap dijual (/sellgui)'), 500);
  }
}

// SOUND ENGINE V4
let AC;
function getAC() {
  if (!S.snd) return null;
  if (!AC) AC = new (window.AudioContext || window.webkitAudioContext)();
  if (AC.state === 'suspended') AC.resume().catch(() => {});
  return AC;
}
function tone(fr, d = .09, type = 'triangle', vol = .055, delay = 0, slideTo = null) {
  const ctx = getAC();
  if (!ctx) return;
  try {
    const t0 = ctx.currentTime + delay;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(fr, t0);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(40, slideTo), t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g);
    g.connect(ctx.destination);
    o.start(t0);
    o.stop(t0 + d + 0.02);
  } catch (e) {}
}
function beep(fr = 440, d = .08) { tone(fr, d, 'triangle', .05); }
const sfx = {
  click: () => tone(560, .055, 'sine', .04),
  buy: () => { tone(523.25, .08, 'triangle', .06, 0); tone(659.25, .11, 'triangle', .06, .07); },
  upg: () => { tone(587.33, .07, 'sine', .06, 0); tone(783.99, .08, 'sine', .06, .06); tone(1046.5, .14, 'triangle', .06, .12); },
  sell: () => { tone(659.25, .07, 'triangle', .06, 0); tone(880, .08, 'triangle', .06, .06); tone(1174.66, .16, 'sine', .06, .12); },
  jump: () => tone(240, .14, 'sine', .05, 0, 520),
  step: () => tone(150 + Math.random() * 35, .035, 'sine', .022),
  hatch: () => { tone(523.25, .08, 'triangle', .06, 0); tone(659.25, .08, 'triangle', .06, .08); tone(783.99, .08, 'triangle', .06, .16); tone(1046.5, .2, 'sine', .07, .24); },
  play: () => { tone(440, .09, 'triangle', .06, 0); tone(554.37, .09, 'triangle', .06, .08); tone(659.25, .18, 'triangle', .06, .16); },
  err: () => tone(190, .14, 'sawtooth', .04, 0, 130)
};

function syncSoundUI() {
  const el = $('snd-quick');
  if (el) el.innerHTML = ic(S.snd ? 'vol' : 'mute', 17) + 'SUARA: ' + (S.snd ? 'ON' : 'OFF');
}
function toggleSoundQuick() {
  S.snd ^= 1;
  syncSoundUI();
  if (S.snd) sfx.click();
  save();
  toast(S.snd ? 'Suara diaktifkan' : 'Suara dimatikan');
}

function renderLobbyStats() {
  const el = $('lobby-stats');
  if (!el) return;
  const totalGen = S.s.flat().filter(Boolean).length;
  el.innerHTML =
    `<div class="lstat"><span>SALDO</span><b>$${f(S.m)}</b></div>` +
    `<div class="lstat"><span>PENDAPATAN</span><b>$${f(income())}/d</b></div>` +
    `<div class="lstat"><span>GENERATOR</span><b>${totalGen} terpasang</b></div>`;
}

function toast(t) {
  const e = $('toast');
  e.textContent = t;
  e.style.opacity = 1;
  clearTimeout(toast.t);
  toast.t = setTimeout(() => e.style.opacity = 0, 2400);
}
function om(t, h) { sfx.click(); $('mt').textContent = t; $('mb').innerHTML = h; $('modal').style.display = 'flex'; }
function cm() { $('modal').style.display = 'none'; }

function worlds() {
  om('Pilih Dunia', WN.map((w, i) =>
    `<div class="row"><div>${ic('globe', 26)}<div><b>${w.n}</b><small>70 generator, ${S.s[i].filter(x => x).length} terpasang</small></div></div><button class="pri" onclick="play(${i})">Main</button></div>`
  ).join(''));
}

function play(i) {
  S.w = i;
  cm();
  document.body.classList.add('ingame');
  try { document.documentElement.requestFullscreen().then(() => screen.orientation.lock('landscape')).catch(() => {}); } catch (e) {}
  setTimeout(() => { rs(); cam.z = .92; cam.x = W * .12; cam.y = -10; }, 100);
  sfx.play();
  save();
}

function goLobby() {
  save();
  document.body.classList.remove('ingame');
  $('con').style.display = 'none';
  sfx.click();
}

function skins() {
  om('Skin Generator', SK.map((k, i) => {
    const o = S.own.includes(i);
    return `<div class="row"><div>${gi({ i: i * 5, k: i })}<div><b>${k.n}</b><small>${o ? (S.sk == i ? 'Dipakai' : 'Dimiliki') : '$' + f(k.p)}</small></div></div><button ${S.sk == i ? 'disabled' : ''} onclick="pick(${i})">${o ? 'Pakai' : 'Beli'}</button></div>`;
  }).join(''));
}

function pick(i) {
  const k = SK[i];
  if (!S.own.includes(i)) {
    if (S.m < k.p) { sfx.err(); return toast('Uang kurang'); }
    S.m -= k.p;
    S.own.push(i);
  }
  S.sk = i;
  sfx.upg();
  skins();
  save();
}

function settings() {
  om('Setting V4',
    `<div class="row">Suara &amp; Efek Audio<button class="${S.snd ? 'on' : ''}" onclick="S.snd^=1;syncSoundUI();settings();save()">${S.snd ? 'ON' : 'OFF'}</button></div>` +
    `<div class="row">Grafik<div class="tabs">${QN.map((x, i) => `<button class="${i == S.q ? 'on' : ''}" onclick="S.q=i;rs();save();settings()">${x}</button>`).join('')}</div></div>` +
    `<div class="row">Efek visual (glow, partikel)<button class="${S.fx ? 'on' : ''}" onclick="S.fx^=1;settings();save()">${S.fx ? 'ON' : 'OFF'}</button></div>` +
    `<div class="row">Posisi joystick<button onclick="S.ct.s^=1;ctlUI();settings();save()">${S.ct.s ? 'Kanan' : 'Kiri'}</button></div>` +
    `<div class="row">Ukuran kontrol<div class="tabs">${['S', 'M', 'L'].map((x, i) => `<button class="${S.ct.z == i ? 'on' : ''}" onclick="S.ct.z=${i};ctlUI();settings();save()">${x}</button>`).join('')}</div></div>` +
    `<div class="row" style="flex-direction:column;align-items:stretch"><div>Data save (salin untuk backup, tempel lalu Muat)</div><textarea id="sv" rows="3" style="user-select:text;background:#05080d;color:#8b95a7;border:1px solid #33405a;border-radius:8px;font:10px monospace">${expS()}</textarea><div class="tabs"><button onclick="navigator.clipboard&&navigator.clipboard.writeText($('sv').value);toast('Disalin')">Salin</button><button onclick="loadS()">Muat</button></div></div>` +
    `<div class="row">Layar penuh<button onclick="document.documentElement.requestFullscreen?.().catch(()=>{})">Aktifkan</button></div>` +
    `<div class="row">Reset semua data<button style="color:var(--er)" onclick="if(confirm('Hapus semua progress?')){S=def();save();cm();syncSoundUI()}">Reset</button></div>`
  );
}

// LOGIC
let sel = -1;
const act = n => n % CW < cols() && (n / CW | 0) < rows();

function buy(gx, sl) {
  if (V) { sfx.err(); return toast('Pulang dulu ke islandmu'); }
  const W = S.s[S.w];
  if (sl < 0 || !act(sl) || W[sl]) {
    sl = -1;
    for (let n = 0; n < CW * CH; n++) if (act(n) && !W[n]) { sl = n; break; }
  }
  if (sl < 0) { sfx.err(); return toast('Slot penuh, perluas dengan /is upgrade'); }
  const g = G[gx];
  const cc = g.cost * dm();
  if (S.m < cc) { sfx.err(); return toast('Uang kurang'); }
  S.m -= cc;
  W[sl] = { g: gx, l: 0 };
  sel = -1;
  sfx.buy();
  save();
  return 1;
}

function upg(sl) {
  if (V) return;
  const s = S.s[S.w][sl];
  if (!s || s.l >= MAXL) return;
  const c = ucost(G[s.g], s.l);
  if (S.m < c) { sfx.err(); return toast('Uang kurang'); }
  S.m -= c;
  s.l++;
  sfx.upg();
  save();
  return 1;
}

function sell() {
  const v = S.inv * sm();
  S.m += v;
  S.sold += v;
  S.inv = 0;
  if (v > 0) { sfx.sell(); save(); }
  return v;
}

function isUp() {
  if (S.isl >= 4) { sfx.err(); return toast('Pulau sudah maksimal'); }
  if (S.m < isc()) { sfx.err(); return toast('Butuh $' + f(isc())); }
  S.m -= isc();
  S.isl++;
  sfx.upg();
  save();
  toast('Pulau diperluas: ' + cols() + 'x' + rows());
  return 1;
}

function genUI(w = S.w) {
  om('Generator (210)',
    `<div class="tabs">${WN.map((x, i) => `<button class="${i == w ? 'on' : ''}" onclick="genUI(${i})">${x.n}</button>`).join('')}</div>` +
    G.filter(g => g.w == w).map(g =>
      `<div class="row"><div>${gi(g)}<div><b>${g.n}</b><small>+$${f(g.inc)}/dtk | $${f(g.cost * dm())}</small></div></div><button ${S.m < g.cost * dm() || S.w != w ? 'disabled' : ''} onclick="buy(${g.i},sel)&&genUI(${w})">Beli</button></div>`
    ).join('')
  );
}

function slotUI(sl) {
  const s = S.s[S.w][sl];
  if (!s) {
    if (selIt >= 0 && S.it[selIt] != null) {
      S.s[S.w][sl] = { g: S.it.splice(selIt, 1)[0], l: 0 };
      selIt = -1;
      sfx.buy();
      save();
      return;
    }
    sel = sl;
    genUI();
    return;
  }
  const g = G[s.g], c = ucost(g, s.l), mx = s.l >= MAXL;
  om(g.n + ' Lv ' + s.l,
    `<div class="row"><div>${gi(g, 40)}<div>Pendapatan<small>$${f(g.inc * mult(s.l))}/dtk${mx ? '' : ' lalu $' + f(g.inc * mult(s.l + 1)) + '/dtk'}</small></div></div></div>` +
    `<div class="row"><div>Upgrade<small>${mx ? 'MAX' : '$' + f(c)}</small></div><button class="pri" ${mx || S.m < c ? 'disabled' : ''} onclick="upg(${sl})&&slotUI(${sl})">Upgrade</button></div>` +
    `<div class="row"><div>Simpan ke inventori</div><button onclick="S.it.push(${s.g});S.s[S.w][${sl}]=null;cm();sfx.click();save()">Simpan</button></div>` +
    `<div class="row"><div>Bongkar<small>Refund $${f(g.cost * .5)}</small></div><button onclick="S.m+=${g.cost * .5};S.s[S.w][${sl}]=null;cm();sfx.sell();save()">Jual</button></div>`
  );
}

function storeUI(t = 0) {
  const T = ['Telur dan Hewan', 'Bangunan', 'Lainnya'];
  let h = `<div class="tabs">${T.map((x, i) => `<button class="${i == t ? 'on' : ''}" onclick="storeUI(${i})">${x}</button>`).join('')}</div>`;
  if (t == 0) h += AN.map((a, i) => `<div class="row"><div>${ai(i)}<div><b>Telur ${a.n}</b><small>$${f(a.p)} | menetas ${a.t} dtk | +$${f(a.p * .0015)}/dtk | punya ${S.an[i]}</small></div></div><button ${S.m < a.p ? 'disabled' : ''} onclick="buyEgg(${i})">Beli</button></div>`).join('');
  if (t == 1) {
    const hc = 1e6 * 4 ** S.h, cc = 5e5 * 3 ** S.cr;
    h += `<div class="row"><div>${ic('home', 28)}<div><b>Rumah Lv ${S.h}/10</b><small>+15% semua pendapatan | $${f(hc)}</small></div></div><button ${S.h >= 10 || S.m < hc ? 'disabled' : ''} onclick="stb('h',${hc},${t})">Naik</button></div>` +
      `<div class="row"><div>${ic('leaf', 28)}<div><b>Ladang ${S.cr}/12</b><small>Tanam baru +$${f(cc * .0015)}/dtk | $${f(cc)}</small></div></div><button ${S.cr >= 12 || S.m < cc ? 'disabled' : ''} onclick="stb('cr',${cc},${t})">Tanam</button></div>` +
      `<div class="row"><div>${ic('land', 28)}<div><b>Pulau ${cols()}x${rows()}</b><small>${S.isl >= 4 ? 'MAX' : '$' + f(isc())}</small></div></div><button ${S.isl >= 4 || S.m < isc() ? 'disabled' : ''} onclick="isUp()&&storeUI(1)">Perluas</button></div>`;
  }
  if (t == 2) h += `<div class="row"><div>${ic('bolt', 28)}<div><b>Boost x2 (5 menit)</b><small>$5M</small></div></div><button ${S.m < 5e6 ? 'disabled' : ''} onclick="S.m>=5e6&&(S.m-=5e6,S.bo=Math.max(S.bo,Date.now())+3e5,sfx.upg(),save(),storeUI(2))">Beli</button></div>` +
    `<div class="row"><div>${ic('coin', 28)}<div><b>Auto Sell</b><small>${S.ab ? 'Dimiliki (' + (S.auto ? 'ON' : 'OFF') + ')' : '$' + f(AUTOP)}</small></div></div><button onclick="cmd('/autosell');storeUI(2)">${S.ab ? 'Toggle' : 'Beli'}</button></div>`;
  om('Store', h);
}

function stb(k, c, t) {
  if (S.m < c) { sfx.err(); return; }
  S.m -= c; S[k]++; sfx.upg(); save(); storeUI(t);
}
function buyEgg(i) {
  const a = AN[i];
  if (S.m < a.p) { sfx.err(); return toast('Uang kurang'); }
  S.m -= a.p; S.eg.push({ i, e: Date.now() + a.t * 1e3 }); sfx.buy(); toast('Telur ' + a.n + ' mulai menetas'); save();
}

const CMD = [
  ['/menu', 'Daftar perintah'], ['/generator', 'Beli semua 210 generator'], ['/store', 'Telur, hewan, rumah, ladang'],
  ['/is upgrade', 'Perluas pulau generator'], ['/sellgui', 'Jual hasil generator'], ['/autosell', 'Beli atau toggle auto sell'],
  ['/stats', 'Lihat status'], ['/pet', 'Toko dan koleksi pet'], ['/inv', 'Inventori'],
  ['/ah', 'Auction House (jual beli dengan bot)'], ['/top', 'Top balance dan lahan'], ['/is visit', 'Kunjungi island bot (list)'],
  ['/char', 'Mode karakter (POV hadap depan)'], ['/gui', 'Sembunyikan atau tampilkan tombol'], ['/world 1', 'Pindah dunia 1 sampai 3']
];
function menuUI() {
  om('Menu Perintah', CMD.map(c => `<div class="row"><div><div><b>${c[0]}</b><small>${c[1]}</small></div></div><button onclick="cm();cmd('${c[0]}')">Jalankan</button></div>`).join(''));
}

// CONSOLE
function tcon() {
  const c = $('con');
  c.style.display = c.style.display == 'flex' ? 'none' : 'flex';
  if (!$('log').children.length) lg('Ketik /menu untuk lihat perintah');
  sfx.click();
}
function lg(t, c) {
  const d = document.createElement('div');
  d.textContent = t; d.style.whiteSpace = 'pre-wrap'; if (c) d.style.color = c;
  $('log').appendChild(d); $('log').scrollTop = 1e9;
}
$('inp').addEventListener('keydown', e => { if (e.key == 'Enter') run(); });
function run() { const v = $('inp').value; $('inp').value = ''; cmd(v); }
function cmd(v) {
  v = v.trim(); if (!v) return;
  lg('> ' + v, '#8b95a7');
  const a = v.split(/\s+/), c = a[0].toLowerCase();
  if (c == '/sellgui' || c == '/sell') { const x = sell(); lg(x > 0 ? 'Terjual +$' + f(x) : 'Tidak ada hasil untuk dijual', x > 0 ? '#34d399' : '#fb7185'); }
  else if (c == '/pet') petUI();
  else if (c == '/inv') invUI();
  else if (c == '/ah') ahUI();
  else if (c == '/top') topUI();
  else if (c == '/gui') tgl();
  else if (c == '/menu' || c == '/help') menuUI();
  else if (c == '/generator') genUI();
  else if (c == '/store') storeUI();
  else if (c == '/is' && (a[1] || '').toLowerCase() == 'visit') visitCmd(a.slice(2).join(' '));
  else if (c == '/char') charToggle();
  else if (c == '/is') { if ((a[1] || '').toLowerCase() == 'upgrade') lg(isUp() ? 'Pulau diperluas' : 'Gagal (uang kurang / maks)'); else lg(`Pulau ${cols()}x${rows()} | upgrade: $${f(isc())} (/is upgrade)`); }
  else if (c == '/stats') lg(`Uang $${f(S.m)} | $${f(income())}/dtk | Belum dijual $${f(S.inv)} | Terjual $${f(S.sold)}`);
  else if (c == '/autosell') { if (!S.ab) { if (S.m < AUTOP) { sfx.err(); lg('Butuh $' + f(AUTOP), '#fb7185'); } else { S.m -= AUTOP; S.ab = 1; S.auto = 1; sfx.buy(); lg('Auto Sell ON', '#34d399'); } } else { S.auto ^= 1; sfx.click(); lg('Auto Sell ' + (S.auto ? 'ON' : 'OFF')); } }
  else if (c == '/upgrade') lg(upg(+a[1] - 1) ? 'Upgrade berhasil' : 'Gagal');
  else if (c == '/world') { const w = +a[1] - 1; if (w >= 0 && w < 3) { S.w = w; sfx.play(); lg('Dunia: ' + WN[w].n); } else { sfx.err(); lg('/world 1-3', '#fb7185'); } }
  else if (c == '/clear') $('log').innerHTML = '';
  else { sfx.err(); lg('Perintah tidak dikenal. Ketik /menu', '#fb7185'); }
  save();
}

// RENDER
const cv = $('cv'), cx = cv.getContext('2d'), cam = { x: 0, y: 0, z: .9 };
let W = 0, H = 0, dp = 1, ps = [], tm = 0, sc = 1, K = 1;
function rs() {
  dp = Math.min(devicePixelRatio || 1, [1, 1.5, 2, 3][S.q]);
  W = cv.clientWidth; H = cv.clientHeight;
  cv.width = W * dp; cv.height = H * dp;
  cx.setTransform(dp, 0, 0, dp, 0, 0);
}
addEventListener('resize', rs);

const TW = () => 130 * K, TH = () => 65 * K;
function pr(c, r, z = 0) { return [W / 2 + cam.x + (c - r) * TW() / 2, H / 2 + cam.y + (c + r - 6) * TH() / 2 - z * K]; }
function col(g, sh) {
  const k = SK[S.sk];
  let h = k.h != null ? k.h + g.i * 3 : (g.i * 47) % 360;
  if (k.cy) h = (h + tm * 30) % 360;
  return `hsl(${h},${k.s}%,${Math.min(90, k.l * sh)}%)`;
}
function poly(p, c) {
  cx.beginPath();
  p.forEach((q, i) => i ? cx.lineTo(q[0], q[1]) : cx.moveTo(q[0], q[1]));
  cx.closePath(); cx.fillStyle = c; cx.fill();
}
function box(x, y, w, h, cf, roof, z0 = 0) {
  const a = pr(x, y, z0), b = pr(x + w, y, z0), d = pr(x + w, y + w, z0), e = pr(x, y + w, z0), U = q => [q[0], q[1] - h * K];
  poly([e, d, U(d), U(e)], cf(.62));
  poly([d, b, U(b), U(d)], cf(.8));
  if (roof) {
    const r1 = pr(x, y + w / 2, z0 + h + roof), r2 = pr(x + w, y + w / 2, z0 + h + roof);
    poly([U(e), U(d), r2, r1], cf(.7));
    poly([U(a), U(e), r1], cf(.9));
    poly([U(d), U(b), r2], cf(.55));
  } else poly([U(a), U(b), U(d), U(e)], cf(1.15));
}
const hsl = (h, s, l) => m => `hsl(${h},${s}%,${l * m}%)`;

function frame(ts) {
  const dt = Math.min((ts - (frame.l || ts)) / 1000, .2);
  frame.l = ts;
  cx.setTransform(dp, 0, 0, dp, 0, 0);
  cx.globalAlpha = 1; cx.shadowBlur = 0; cx.globalCompositeOperation = 'source-over'; cx.setLineDash([]);
  tm += dt;
  sc = Math.min(W / 560, H / 330) || 1;
  K = sc * cam.z;

  const inc = income();
  S.inv += inc * dt;
  if (S.auto) { frame.a = (frame.a || 0) + dt; if (frame.a > 10) { frame.a = 0; sell(); } }
  const now = Date.now();
  S.eg = S.eg.filter(g => {
    if (now >= g.e) { S.an[g.i]++; toast(AN[g.i].n + ' menetas!'); sfx.hatch(); return false; }
    return true;
  });
  tick(dt);
  save.c = (save.c || 0) + dt;
  if (save.c > 5) { save.c = 0; save(); }

  if (document.body.classList.contains('ingame') && W) {
    cx.clearRect(0, 0, W, H);
    const bg = cx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0d1936');
    bg.addColorStop(0.55, '#091022');
    bg.addColorStop(1, '#04060c');
    cx.fillStyle = bg;
    cx.fillRect(0, 0, W, H);

    const w = WN[V ? V.w : S.w], k = SK[S.sk], fx = S.fx && S.q > 0;
    ground(w);
    trees(0);
    if (!V) buildings();
    mkA(dt);

    for (let n = 0; n < S.cr; n++) box(-5.8 + (n % 6) * .85, 5 + (n / 6 | 0) * .9, .5, 6 + Math.sin(tm + n) * 1.5, hsl(110, 62, 42));
    AN.forEach((a, t) => {
      for (let j = 0; j < Math.min(S.an[t], 5); j++) {
        const x = -1.6 - ((j * 1.3 + t * .9) % 3.8) + .4 * Math.sin(tm * .8 + j + t);
        const y = 2.2 + t * .42 + .25 * Math.cos(tm * .7 + j * 2);
        box(x, y, .34, 9, hsl([45, 55, 0, 25, 30, 280][t], 72, 58));
        box(x + .18, y + .04, .2, 14, hsl([45, 55, 0, 25, 30, 280][t], 78, 68));
      }
    });

    const gl = (c, r) => {
      const n = r * CW + c, s = S.s[S.w][n];
      if (!s) return;
      const g = G[s.g], ctr = pr(c + .5, r + .5);
      if (fx && (k.gl || S.q >= 2)) { cx.shadowColor = col(g, 1.2); cx.shadowBlur = 16 * K; }
      shd(c + .12, r + .12, .76);
      machine(c, r, s, g);
      cx.shadowBlur = 0;
      if (fx && Math.random() < dt * 1.2) {
        ps.push({ x: ctr[0], y: ctr[1] - 40 * K, v: 30 + Math.random() * 20, a: 1, c: col(g, 1.3), t: '+$' + f(g.inc * mult(s.l) * hm()) });
      }
    };

    for (let r = 0; r < CH; r++) {
      for (let c = 0; c < CW; c++) {
        actAt(c, r);
        if (act(r * CW + c)) {
          gl(c, r);
          if (!S.s[S.w][r * CW + c]) {
            const p = pr(c + .5, r + .5);
            cx.fillStyle = sel == r * CW + c ? '#ffbe3b' : '#ffffff77';
            cx.font = `${22 * K}px system-ui`;
            cx.textAlign = 'center';
            cx.fillText('+', p[0], p[1] + 7 * K);
          }
        }
      }
    }

    rest();
    trees(1);
    drawPets();
    if (ME.on) drawCharMarker();

    ps = ps.filter(p => (p.a -= dt * .8) > 0);
    ps.forEach(p => {
      p.y -= p.v * dt;
      cx.globalAlpha = p.a;
      cx.fillStyle = p.c;
      cx.font = `bold ${10 * K}px system-ui`;
      cx.textAlign = 'center';
      cx.fillText(p.t, p.x, p.y);
      cx.globalAlpha = 1;
    });

    clouds();
    charLoop(dt);
    post();

    const own = S.s[S.w].filter(x => x).length;
    const st = (i, l, v) => `<div class="st">${ic(i, 19)}<div><span>${l}</span><b>${v}</b></div></div>`;
    $('hud').innerHTML =
      st('coin', 'UANG', '$' + f(S.m)) +
      st('bolt', 'PENDAPATAN', '$' + f(inc) + '/dtk') +
      st('box', 'BELUM DIJUAL', '$' + f(S.inv)) +
      st('globe', 'DUNIA', w.n) +
      st('fac', 'GENERATOR', own + '/' + cols() * rows()) +
      st('land', 'PULAU', cols() + 'x' + rows()) +
      st('home', 'RUMAH / EGG', 'Lv' + S.h + ' | ' + S.eg.length) +
      st('brush', 'SKIN', k.n + (S.bo > now ? ' | x2' : ''));
  }
  requestAnimationFrame(frame);
}

// INPUT: GESER, ZOOM, TAP
const pt = new Map();
let mv = 0, pd = 0;
const dist = () => { const v = [...pt.values()]; return Math.hypot(v[0][0] - v[1][0], v[0][1] - v[1][1]); };
function zoom(m) {
  const z = Math.max(.4, Math.min(2.6, cam.z * m)), r = z / cam.z;
  cam.z = z; cam.x *= r; cam.y *= r;
}
cv.addEventListener('pointerdown', e => {
  cv.setPointerCapture(e.pointerId);
  pt.set(e.pointerId, [e.clientX, e.clientY]);
  mv = 0; pd = pt.size > 1 ? dist() : 0;
});
cv.addEventListener('pointermove', e => {
  const o = pt.get(e.pointerId);
  if (!o) return;
  pt.set(e.pointerId, [e.clientX, e.clientY]);
  if (pt.size == 1) {
    if (!(ME.on && ME.cm == 0)) { cam.x += e.clientX - o[0]; cam.y += e.clientY - o[1]; }
    else { cam.x += (e.clientX - o[0]) * .35; cam.y += (e.clientY - o[1]) * .35; }
    mv += Math.abs(e.clientX - o[0]) + Math.abs(e.clientY - o[1]);
  } else {
    const d = dist();
    if (pd) zoom(d / pd);
    pd = d; mv = 99;
  }
});
cv.addEventListener('pointerup', e => { const was = pt.size; pt.delete(e.pointerId); if (mv < 8 && was == 1) tap(e); });
cv.addEventListener('pointercancel', e => pt.delete(e.pointerId));
cv.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.1 : .9); }, { passive: false });

function tap(e) {
  const rc = cv.getBoundingClientRect(), x = e.clientX - rc.left, y = e.clientY - rc.top;
  let best = -1, bd = 1e9;
  for (let n = 0; n < CW * CH; n++) {
    const c = n % CW, r = n / CW | 0, p = pr(c + .5, r + .5);
    const d = Math.hypot(x - p[0], (y - p[1] + (S.s[S.w][n] ? 18 * K : 0)) * 1.6);
    if (d < bd) { bd = d; best = n; }
  }
  if (bd < TW() * .45) {
    if (act(best)) tapSlot(best);
    else { sfx.err(); toast('Terkunci. Ketik /is upgrade'); }
    return;
  }
  const h = pr(-5, 1, 10), b = pr(-3, 1, 10);
  if (Math.hypot(x - h[0], y - h[1]) < 70 * K || Math.hypot(x - b[0], y - b[1]) < 60 * K) storeUI(1);
}

const QN = ['Standar 120FPS', 'Balanced', 'RTX', '4K Ultra'];
const BN = ['Rizky_Pro', 'NoobMaster', 'Siti_Tycoon', 'BudiGamer', 'Naga77', 'CrazyFarmer', 'XxAndiXx', 'Mira_Rich', 'Kevin_Gen', 'SultanBot', 'Dewi_Pet', 'ProBuilder'];
const hh = (a, b, c = 0) => { const x = Math.sin(a * 127.1 + b * 311.7 + c * 74.7) * 43758.5453; return x - Math.floor(x); };
let selIt = -1;
function tgl() { document.body.classList.toggle('hid'); sfx.click(); }

const pi = (p, s = 30) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32"><path d="M6 15L8 3l7 7zM26 15L24 3l-7 7z" fill="hsl(${p.h},60%,40%)"/><ellipse cx="16" cy="19" rx="11" ry="10" fill="hsl(${p.h},70%,58%)"/><ellipse cx="16" cy="23" rx="6" ry="4" fill="hsl(${p.h},60%,80%)"/><circle cx="11.5" cy="17" r="2" fill="#111"/><circle cx="20.5" cy="17" r="2" fill="#111"/><path d="M14 23q2 2 4 0" stroke="#111" fill="none" stroke-width="1.5"/></svg>`;
const bl = b => { const l = Math.min(4, Math.max(0, Math.floor(Math.log10(b / 1e5) / 1.4))); return [4 + l, 3 + l]; };

function newBL() {
  const mx = Math.max(0, ...S.s.flat().filter(x => x).map(x => x.g));
  const g = Math.min(209, Math.max(0, mx + (Math.random() * 8 - 3 | 0)));
  S.bl.push({ g, p: G[g].cost * (.55 + Math.random() * .7), n: BN[Math.random() * 12 | 0] });
  if (S.bl.length > 10) S.bl.shift();
}
if (!S.bots.length) S.bots = BN.map(n => ({ n, b: 1e5 * 10 ** (.3 + Math.random() * 4.5) }));
while (S.bl.length < 8) newBL();

let t1 = 0, t2 = 0;
function tick(dt) {
  t1 += dt;
  if (t1 < .3) return;
  const now = Date.now();
  t2 += t1; t1 = 0;
  if (!S.evn) S.evn = now + 15000;
  if (now >= S.evn) {
    const i = Math.random() * 12 | 0, e = EV[i];
    S.ev = { i, e: now + 6e4 }; S.evn = now + 12e4;
    if (e.lump) S.m += income() * e.lump;
    if (e.eggs) S.eg.forEach(g => g.e = 0);
    toast('EVENT: ' + e.n); sfx.upg();
  }
  S.ah = S.ah.filter(a => {
    if (now >= a.e) {
      const v = a.p * (1 + pb('ah')) * (EVN().ah || 1);
      S.m += v; toast('Bot membeli lelangmu +$' + f(v)); sfx.sell(); return false;
    }
    return true;
  });
  if (t2 >= 1) {
    S.bots.forEach(b => b.b *= 1 + Math.random() * .0008 * t2);
    if (Math.random() < .2 * t2) newBL();
    t2 = 0;
  }
  const e = EVN();
  $('ev').innerHTML = S.ev && S.ev.e > now
    ? `<span>EVENT: ${e.n} | ${Math.ceil((S.ev.e - now) / 1e3)}s</span>`
    : `<span style="background:#1e293b;color:#94a3b8">Event berikutnya ${Math.max(0, Math.ceil((S.evn - now) / 1e3))}s</span>`;
  hotUI();
}

function hotUI() {
  const E = [...S.it.map((g, i) => ({ k: 'g', i })), ...S.pt.map((p, i) => ({ k: 'p', i }))].slice(0, 9);
  const sig = JSON.stringify([E.map(e => e.k + e.i + (e.k == 'p' ? S.pt[e.i].e + '' + S.pt[e.i].p : S.it[e.i])), selIt]);
  if (sig == hotUI.s) return;
  hotUI.s = sig;
  let h = E.map((e, n) => {
    const g = e.k == 'g';
    return `<button class="hs ${g && e.i == selIt || !g && S.pt[e.i].e ? 'sl' : ''}" onclick="hsel('${e.k}',${e.i})"><i>${n + 1}</i>${g ? gi(G[S.it[e.i]], 34) : pi(PT[S.pt[e.i].p], 34)}</button>`;
  }).join('');
  for (let n = E.length; n < 9; n++) h += `<div class="hs" style="opacity:.45"><i>${n + 1}</i></div>`;
  $('hot').innerHTML = h;
}

function hsel(k, i) {
  sfx.click();
  if (k == 'p') petEq(i, 1);
  else { selIt = selIt == i ? -1 : i; toast(selIt >= 0 ? 'Tap slot kosong untuk memasang' : 'Batal'); hotUI.s = 0; hotUI(); }
}

function invUI() {
  om('Inventori', S.it.map((g, i) =>
    `<div class="row"><div>${gi(G[g])}<div><b>${G[g].n}</b><small>+$${f(G[g].inc)}/dtk</small></div></div><div style="display:flex;gap:6px"><button onclick="selIt=${i};cm();toast('Tap slot kosong untuk memasang')">Pasang</button><button onclick="ahSell(${i},.9)">Lelang</button></div></div>`
  ).join('') || '<div class="row">Kosong. Beli di /ah atau simpan dari slot generator.</div>');
}

function petUI(t = 0) {
  const pl = p => `${PL[p.k]} x${p.v + 1}`;
  let h = `<div class="tabs">${['Toko Pet', 'Pet Milikku (maks 3 aktif)'].map((x, i) => `<button class="${i == t ? 'on' : ''}" onclick="petUI(${i})">${x}</button>`).join('')}</div>`;
  h += t == 0
    ? PT.map((p, i) => `<div class="row"><div>${pi(p)}<div><b>${p.n}</b><small>Bawaan: ${pl(p)} | $${f(p.p)}</small></div></div><button ${S.m < p.p ? 'disabled' : ''} onclick="petBuy(${i})">Beli</button></div>`).join('')
    : S.pt.map((x, i) => {
        const p = PT[x.p];
        return `<div class="row"><div>${pi(p)}<div><b>${p.n}</b><small>${pl(p)} | jual $${f(p.p * .5)}</small></div></div><div style="display:flex;gap:6px"><button class="${x.e ? 'on' : ''}" onclick="petEq(${i})">${x.e ? 'Lepas' : 'Pakai'}</button><button onclick="S.m+=${p.p * .5};S.pt.splice(${i},1);sfx.sell();petUI(1)">Jual</button></div></div>`;
      }).join('') || '<div class="row">Belum punya pet</div>';
  om('Pet', h);
}

function petBuy(i) {
  const p = PT[i];
  if (S.m < p.p) { sfx.err(); return; }
  S.m -= p.p;
  S.pt.push({ p: i, e: S.pt.filter(x => x.e).length < 3 ? 1 : 0 });
  sfx.buy(); toast(p.n + ' didapat'); petUI(0); save();
}
function petEq(i, h) {
  const x = S.pt[i];
  if (!x.e && S.pt.filter(y => y.e).length >= 3) { sfx.err(); return toast('Maksimal 3 pet aktif'); }
  x.e ^= 1; sfx.click(); if (!h) petUI(1);
}

function ahUI(t = 0) {
  let h = `<div class="tabs">${['Beli dari Bot', 'Jual ke Bot', 'Listingku'].map((x, i) => `<button class="${i == t ? 'on' : ''}" onclick="ahUI(${i})">${x}</button>`).join('')}</div>`;
  if (t == 0) h += S.bl.map((l, i) => `<div class="row"><div>${gi(G[l.g])}<div><b>${G[l.g].n}</b><small>${l.n} | $${f(l.p)}</small></div></div><button ${S.m < l.p ? 'disabled' : ''} onclick="ahBuy(${i})">Beli</button></div>`).join('');
  if (t == 1) h += S.it.map((g, i) => `<div class="row"><div>${gi(G[g])}<div><b>${G[g].n}</b><small>Harga pasar $${f(G[g].cost)}</small></div></div><div style="display:flex;gap:5px"><button onclick="ahSell(${i},.6)">60% cepat</button><button onclick="ahSell(${i},1)">100%</button></div></div>`).join('') || '<div class="row">Inventori kosong</div>';
  if (t == 2) h += S.ah.map(a => `<div class="row"><div>${gi(G[a.g])}<div><b>${G[a.g].n}</b><small>$${f(a.p)} | menunggu bot</small></div></div></div>`).join('') || '<div class="row">Belum ada listing</div>';
  om('Auction House', h);
}
function ahBuy(i) {
  const l = S.bl[i];
  if (!l || S.m < l.p) { sfx.err(); return; }
  S.m -= l.p; S.it.push(l.g);
  const b = S.bots.find(x => x.n == l.n);
  if (b) b.b += l.p;
  S.bl.splice(i, 1); sfx.buy(); ahUI(0); save();
}
function ahSell(i, r) {
  const g = S.it[i];
  S.it.splice(i, 1);
  S.ah.push({ g, p: G[g].cost * r, e: Date.now() + (8 + r * 25) * 1e3 });
  sfx.click(); toast('Dilelang, menunggu bot...'); ahUI(1); save();
}

function topUI(t = 0) {
  const L = [...S.bots.map(b => ({ n: b.n, b: b.b, l: bl(b.b)[0] * bl(b.b)[1] })), { n: 'Kamu', b: S.m, l: cols() * rows(), me: 1 }]
    .sort((a, b) => t ? b.l - a.l : b.b - a.b);
  om('Leaderboard',
    `<div class="tabs">${['Top Balance', 'Top Lahan'].map((x, i) => `<button class="${i == t ? 'on' : ''}" onclick="topUI(${i})">${x}</button>`).join('')}</div>` +
    L.map((x, i) => `<div class="row" style="${x.me ? 'border:1px solid var(--ac)' : ''}"><div>${i < 3 ? ic('crown', 22) : '<b style="width:22px;text-align:center">' + (i + 1) + '</b>'}<b>${x.n}</b></div><span>${t ? x.l + ' petak' : '$' + f(x.b)}</span></div>`).join('')
  );
}

// DUNIA 3D
const TR = [];
(function () {
  let n = 0, i = 0;
  while (n < 44 && i < 500) {
    i++;
    const x = -9 + hh(i, 1) * 20, y = -4 + hh(i, 2) * (CH + 7);
    if (x > -7.4 && x < CW + .4 && y > -1.3 && y < CH + 1.4) continue;
    TR.push({ x, y, s: .8 + hh(i, 3) * .7 });
    n++;
  }
  TR.sort((a, b) => a.x + a.y - b.x - b.y);
})();

function shd(x, y, w) {
  if (S.q < 1) return;
  cx.globalAlpha = .28;
  poly([pr(x + .1, y + .1), pr(x + w + .25, y + .1), pr(x + w + .25, y + w + .25), pr(x + .1, y + w + .25)], '#000');
  cx.globalAlpha = 1;
}

function ground(w) {
  const q = S.q, dn = [1, 3, 6, 10][q], wi = V ? V.w : S.w, TC = [[100, 55, 35], [40, 45, 40], [275, 40, 32]][wi];
  for (let r = -4; r <= CH + 3; r++) {
    for (let c = -9; c <= CW + 2; c++) {
      const inF = c <= -1 && c >= -6 && r >= 0 && r <= 6;
      const inG = c >= 0 && c < CW && r >= 0 && r <= CH;
      const P = inG && r == CH;
      const lock = inG && !P && !act(r * CW + c);
      const pal = inG && !P ? [w.g, w.e] : inF ? ['#2d6a35', '#357a3d'] : P ? ['#7b7f88', '#8b8f98'] : wi == 0 ? ['#244f2c', '#2b5c33'] : wi == 1 ? ['#7a6231', '#8c7238'] : ['#2a1d45', '#35255a'];
      const Q = [pr(c, r), pr(c + 1, r), pr(c + 1, r + 1), pr(c, r + 1)];
      poly(Q, lock ? '#1c2230' : pal[(c + r) & 1]);
      if (lock) continue;
      if (q > 0) { cx.globalAlpha = .12; poly(Q, hh(c, r) > .5 ? '#fff' : '#000'); cx.globalAlpha = 1; }
      cx.beginPath();
      for (let i = 0; i < dn; i++) {
        const p = pr(c + hh(c, r, i + 1), r + hh(c, r, i + 9));
        cx.moveTo(p[0], p[1]);
        cx.lineTo(p[0] + hh(c, r, i) * 2 * K - K, p[1] - (wi == 0 ? 5 : 2) * K);
      }
      cx.strokeStyle = `hsl(${TC[0] + hh(c, r, 5) * 40},${TC[1]}%,${TC[2] + hh(c, r, 6) * 28}%)`;
      cx.lineWidth = Math.max(1, K); cx.stroke(); cx.lineWidth = 1;
      if (inG || inF) { poly(Q, '#0000'); cx.strokeStyle = '#ffffff14'; cx.stroke(); }
    }
  }
}

function tree(t) {
  const wi = V ? V.w : S.w, x = t.x + .03 * Math.sin(tm + t.x), s = t.s;
  shd(x, t.y, .4 * s);
  if (wi == 1) {
    box(x, t.y, .24 * s, 34 * s, hsl(120, 45, 32));
    box(x - .18 * s, t.y, .18 * s, 8 * s, hsl(120, 45, 36), 0, 16 * s);
    return;
  }
  box(x + .08 * s, t.y + .08 * s, .24 * s, 20 * s, hsl(25, 45, 28));
  const h = wi == 0 ? 125 : 285, l = wi == 0 ? 34 : 50;
  box(x - .2 * s, t.y - .2 * s, .8 * s, 18 * s, hsl(h, 50, l), 0, 18 * s);
  box(x - .05 * s, t.y - .05 * s, .5 * s, 16 * s, hsl(h, 55, l + 8), 0, 34 * s);
}
function trees(p) { TR.forEach(t => { if (((t.y >= CH + 1.2 || t.x >= CW + .4) ? 1 : 0) == p) tree(t); }); }

function buildings() {
  for (let n = 0; n < 12; n++) {
    const x = -5.8 + (n % 6) * .85, y = 5 + (n / 6 | 0) * .9;
    poly([pr(x - .1, y - .1), pr(x + .6, y - .1), pr(x + .6, y + .6), pr(x - .1, y + .6)], n < S.cr ? '#5a3b22' : '#6b4a2e');
  }
  shd(-6.3, .2, 1.8);
  box(-6.3, .2, 1.8, 26, hsl(30, 45, 60), 14);
  box(-5.4, 1.5, .3, 12, hsl(25, 40, 25));
  box(-5.9, .5, .3, 40, hsl(0, 0, 40), 0, 26);
  shd(-4, .2, 1.9);
  box(-4, .2, 1.9, 22, hsl(2, 65, 45), 12);
  for (let i = 0; i < 14; i++) box(-6.5 + i * .45, 6.9, .1, 9, hsl(30, 40, 45));
  for (let n = 0; n < S.cr; n++) box(-5.8 + (n % 6) * .85, 5 + (n / 6 | 0) * .9, .5, 6 + Math.sin(tm + n) * 1.5, hsl(110, 60, 40));
}

function drawPets() {
  S.pt.filter(x => x.e).forEach((x, i) => {
    const p = PT[x.p], px = CW / 2 + (CW / 2 - 1) * Math.sin(tm * .3 + i * 2.1), py = CH + .15 + .2 * Math.sin(tm * 1.3 + i);
    shd(px, py, .36);
    box(px, py, .38, 10 + Math.abs(Math.sin(tm * 6 + i)) * 2, hsl(p.h, 70, 58));
    box(px + .2, py + .02, .26, 19, hsl(p.h, 75, 68));
    const q = pr(px + .2, py + .2, 30);
    cx.fillStyle = '#fff'; cx.font = `bold ${9 * K}px system-ui`; cx.textAlign = 'center'; cx.fillText(p.n, q[0], q[1]);
  });
}

function post() {
  const q = S.q;
  if (q < 1) return;
  let g = cx.createRadialGradient(W / 2, H / 2, H * .35, W / 2, H / 2, H * .95);
  g.addColorStop(0, '#0000'); g.addColorStop(1, '#000a');
  cx.fillStyle = g; cx.fillRect(0, 0, W, H);
  if (q >= 2) {
    cx.globalCompositeOperation = 'lighter';
    g = cx.createRadialGradient(W * .15, -H * .1, 0, W * .15, -H * .1, W * .8);
    g.addColorStop(0, 'rgba(255,190,110,.22)'); g.addColorStop(1, '#0000');
    cx.fillStyle = g; cx.fillRect(0, 0, W, H);
    if (q >= 3) {
      for (let i = 0; i < 6; i++) {
        cx.fillStyle = `rgba(255,220,160,${.035 + .02 * Math.sin(tm + i)})`;
        cx.beginPath();
        cx.moveTo(W * .1, -5); cx.lineTo(W * (.25 + i * .14), H); cx.lineTo(W * (.32 + i * .14), H);
        cx.closePath(); cx.fill();
      }
    }
    cx.globalCompositeOperation = 'source-over';
  }
}

const lp = (P, Q, u) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u];
function fp(P, Q, H, u0, u1, v0, v1, c) {
  const a = lp(P, Q, u0), b = lp(P, Q, u1);
  poly([[a[0], a[1] - H * v0], [b[0], b[1] - H * v0], [b[0], b[1] - H * v1], [a[0], a[1] - H * v1]], c);
}

function machine(c, r, s, g) {
  const k = SK[S.sk], l = s.l, t = tm, hu = k.h != null ? k.h + g.i * 3 : (g.i * 47) % 360;
  const hv = k.cy ? (hu + t * 30) % 360 : hu, cf = m => `hsl(${hv},${k.s}%,${Math.min(90, k.l * m)}%)`;
  const pu = .5 + .5 * Math.sin(t * 3 + g.i), x = c + .1, y = r + .1, bh = 18 + Math.min(12, g.i * .08) + l * .8, z = 5;
  box(x, y, .8, z, hsl(220, 15, 30));
  box(x + .1, y + .1, .6, bh, m => cf(m));
  const H = bh * K, R1 = pr(x + .7, y + .7, z), R2 = pr(x + .7, y + .1, z), L1 = pr(x + .1, y + .7, z), T = pr(x + .4, y + .4, z + bh);
  fp(R1, R2, H, .15, .85, .12, .88, '#0006');
  fp(R1, R2, H, .2, .8, .18, .82, `hsla(${hv + 40},100%,${50 + pu * 30}%,${.55 + pu * .4})`);
  fp(R1, R2, H, .2, .8, .5, .56, '#fff5');
  fp(L1, R1, H, .12, .88, .1, .2, '#0008');
  fp(L1, R1, H, .12, .12 + .76 * l / MAXL, .1, .2, `hsl(${hv},90%,60%)`);
  fp(L1, R1, H, .45, .55, .3, .42, Math.sin(t * 4 + g.i) > 0 ? '#34d399' : '#1d5c3a');
  const sh = g.i % 4;
  if (sh == 0) {
    box(x + .28, y + .28, .24, 12, m => cf(1.2 * m), 0, z + bh);
    const A = pr(x + .4, y + .4, z + bh + 12);
    cx.fillStyle = `hsl(${hv},100%,${60 + pu * 30}%)`;
    cx.beginPath(); cx.arc(A[0], A[1] - 5 * K, (3 + pu * 2) * K, 0, 7); cx.fill();
  } else if (sh == 1) {
    const R = .3 * TW();
    cx.fillStyle = cf(1.3);
    cx.beginPath(); cx.ellipse(T[0], T[1], R, R * .9, 0, Math.PI, 0); cx.closePath(); cx.fill();
    cx.fillStyle = '#fff4';
    cx.beginPath(); cx.ellipse(T[0] - R * .3, T[1] - R * .45, R * .25, R * .15, -.5, 0, 7); cx.fill();
  } else if (sh == 2) {
    for (let i = 0; i < 2; i++) box(x + .2 + i * .3, y + .35, .15, 6 + 5 * (1 + Math.sin(t * 5 + i * 3)), m => cf(1.3 * m), 0, z + bh);
  } else {
    const w = Math.abs(Math.cos(t * 1.5)) * 14 * K + 3 * K, C = [T[0], T[1] - (20 + Math.sin(t * 2) * 3) * K];
    poly([[C[0], C[1] - 14 * K], [C[0] + w, C[1]], [C[0], C[1] + 14 * K], [C[0] - w, C[1]]], `hsl(${hv},90%,${60 + pu * 25}%)`);
  }
  if (l >= 5 && S.q > 0) {
    cx.strokeStyle = `hsla(${hv},100%,70%,.8)`; cx.lineWidth = 2 * K;
    cx.setLineDash([6 * K, 5 * K]); cx.lineDashOffset = -tm * 20;
    cx.beginPath(); cx.ellipse(T[0], T[1] - 6 * K, .4 * TW() / 2, .4 * TH() / 2, 0, 0, 7); cx.stroke();
    cx.setLineDash([]); cx.lineWidth = 1;
  }
  if (S.q > 0) {
    for (let i = 0; i < 3; i++) {
      const u = (t * .5 + i / 3) % 1;
      cx.globalAlpha = (1 - u) * .35; cx.fillStyle = '#ccd';
      cx.beginPath(); cx.arc(T[0] + Math.sin(u * 6 + i) * 4 * K, T[1] - (26 + u * 30) * K, (3 + u * 6) * K, 0, 7); cx.fill();
    }
    cx.globalAlpha = 1;
  }
  if (g.i >= 70) {
    const q = pr(x + .4, y + .4, z + bh + 30), a = Math.sin(t * 3 + g.i) * 4 * K + 5 * K;
    cx.fillStyle = g.i >= 140 ? '#7ff' : '#fd5';
    cx.beginPath();
    cx.moveTo(q[0], q[1] - a); cx.lineTo(q[0] + a * .3, q[1] - a * .3); cx.lineTo(q[0] + a, q[1]);
    cx.lineTo(q[0] + a * .3, q[1] + a * .3); cx.lineTo(q[0], q[1] + a); cx.lineTo(q[0] - a * .3, q[1] + a * .3);
    cx.lineTo(q[0] - a, q[1]); cx.lineTo(q[0] - a * .3, q[1] - a * .3);
    cx.fill();
  }
  const Lp = pr(x + .4, y + .4, z + bh + (g.i >= 70 ? 42 : 34));
  cx.fillStyle = '#fff'; cx.font = `bold ${9 * K}px system-ui`; cx.textAlign = 'center'; cx.fillText('Lv' + l, Lp[0], Lp[1]);
}

// KARAKTER DENGAN ARAH HADAP & POV LEBIH JELAS
function human(x, y, h, n, t, mv, z, face = 'down', isMe = 0) {
  shd(x - .2, y - .2, .4);
  const sw = mv ? Math.sin(t) * .12 : 0;
  const sk = m => `hsl(28,62%,${72 * m}%)`;
  const lg = hsl(225, 38, 30);
  const sh = hsl(h, 72, 52);
  const hr = hsl(22, 55, 22);

  // Kaki & badan
  box(x - .14, y - .1 + sw, .12, 9, lg, 0, z);
  box(x + .02, y - .1 - sw, .12, 9, lg, 0, z);
  box(x - .16, y - .14, .32, 12, sh, 0, 9 + z);
  box(x - .26, y - .08 - sw, .1, 10, sk, 0, 10 + z);
  box(x + .16, y - .08 + sw, .1, 10, sk, 0, 10 + z);

  // Kepala & rambut/topi
  box(x - .13, y - .13, .26, 11, sk, 0, 21 + z);
  box(x - .14, y - .14, .28, 4.5, isMe ? hsl(42, 95, 55) : hr, 0, 30 + z);

  // Detail wajah menghadap arah gerak/depan (POV lebih hidup)
  const hp = pr(x, y, 26.5 + z);
  const ox = face === 'left' ? -3.5 * K : face === 'right' ? 3.5 * K : 0;
  const oy = face === 'up' ? -2 * K : 1.5 * K;
  if (face !== 'up') {
    cx.fillStyle = '#111827';
    cx.beginPath();
    cx.arc(hp[0] + ox - 2.4 * K, hp[1] + oy, 1.5 * K, 0, 7);
    cx.arc(hp[0] + ox + 2.4 * K, hp[1] + oy, 1.5 * K, 0, 7);
    cx.fill();
    cx.fillStyle = '#fff';
    cx.beginPath();
    cx.arc(hp[0] + ox - 2.8 * K, hp[1] + oy - .6 * K, .6 * K, 0, 7);
    cx.arc(hp[0] + ox + 2.0 * K, hp[1] + oy - .6 * K, .6 * K, 0, 7);
    cx.fill();
  }

  // Indikator arah hadap di lantai (membantu membaca POV isometrik)
  if (isMe) {
    const fpPos = pr(x + Math.cos(ME.ang) * .45, y + Math.sin(ME.ang) * .45, z + .5);
    cx.fillStyle = 'rgba(255, 190, 59, .85)';
    cx.beginPath();
    cx.arc(fpPos[0], fpPos[1], 3.2 * K, 0, 7);
    cx.fill();
  }

  const p = pr(x, y, 44 + z);
  cx.fillStyle = isMe ? '#fde047' : '#fff';
  cx.font = `bold ${9 * K}px system-ui`;
  cx.textAlign = 'center';
  cx.fillText(n, p[0], p[1]);
}

function drawCharMarker() {
  const p = pr(ME.x, ME.y, ME.z);
  cx.strokeStyle = 'rgba(255, 190, 59, .55)';
  cx.lineWidth = 1.6 * K;
  cx.beginPath();
  cx.ellipse(p[0], p[1], .38 * TW() / 2, .38 * TH() / 2, 0, 0, 7);
  cx.stroke();
  cx.lineWidth = 1;
}

function clouds() {
  const q = S.q;
  for (let i = 0; i < 7; i++) {
    const x = ((i * 3.7 + tm * .25 * (1 + i % 3 * .3)) % 24) - 10;
    const y = -3 + hh(i, 4) * (CH + 5), z = 90 + hh(i, 5) * 50, sz = 1 + hh(i, 6);
    if (q >= 1) {
      cx.globalAlpha = .16; const p = pr(x, y, 0); cx.fillStyle = '#000';
      cx.beginPath(); cx.ellipse(p[0], p[1], 34 * K * sz, 14 * K * sz, 0, 0, 7); cx.fill();
    }
    cx.globalAlpha = .5; cx.fillStyle = '#fff'; const p = pr(x, y, z);
    [[0, 0, 22], [-20, 4, 16], [20, 5, 17], [8, -8, 15]].forEach(o => {
      cx.beginPath(); cx.arc(p[0] + o[0] * K * sz, p[1] + o[1] * K * sz, o[2] * K * sz, 0, 7); cx.fill();
    });
    cx.globalAlpha = 1;
  }
}

// ISLAND BOT
function visitCmd(n) {
  if (!n) { visitUI(); return; }
  const b = S.bots.find(x => x.n.toLowerCase() == n.toLowerCase());
  b ? visit(b) : lg('Bot tidak ada. Ketik /is visit untuk list', '#fb7185');
}
function visitUI() {
  om('Kunjungi Island',
    (V ? `<div class="row"><div>Sedang di island ${V.n}</div><button class="pri" onclick="endVisit();cm()">Pulang</button></div>` : '') +
    S.bots.slice().sort((a, b) => b.b - a.b).map(b => {
      const d = bl(b.b);
      return `<div class="row"><div>${ic('land', 26)}<div><b>${b.n}</b><small>Island ${d[0]}x${d[1]} | $${f(b.b)}</small></div></div><button onclick="cm();visit(S.bots.find(x=>x.n=='${b.n}'))">Kunjungi</button></div>`;
    }).join('')
  );
}
function visit(b) {
  if (V) endVisit();
  const d = bl(b.b), mx = Math.min(209, Math.floor(Math.log(Math.max(1, b.b / 1e5)) / Math.log(1.55) * 1.1));
  const cs = Array(CW * CH).fill(null), sd = b.b % 97;
  for (let r = 0; r < d[1]; r++) for (let c = 0; c < d[0]; c++) if (hh(c, r, sd) < .8) cs[r * CW + c] = { g: Math.max(0, Math.min(209, mx - Math.floor(hh(r, c, 5) * 12))), l: Math.floor(hh(c, r, 3) * MAXL) };
  V = { n: b.n, c: d[0], r: d[1], real: S.s[S.w], cs, w: b.n.length % 3 };
  S.s[S.w] = cs; ME.on = 1; ME.x = -.4; ME.y = CH + .4; ME.cm = 0; ctlUI(); sfx.play(); toast('Berkunjung ke island ' + b.n);
}
function endVisit() {
  if (!V) return;
  S.s[S.w] = V.real; V = null; ME.x = 1; ME.y = CH + .4; sfx.click(); toast('Kembali ke islandmu');
}
function tapSlot(n) {
  if (V) { const s = S.s[S.w][n]; toast(s ? G[s.g].n + ' Lv' + s.l + ' milik ' + V.n : 'Slot kosong'); }
  else slotUI(n);
}

// KARAKTER & KONTROL V4
let JX = 0, JY = 0, KX = 0, KY = 0, A = [], GU = [], stepAcc = 0;
const ks = {};
function ctlUI() {
  document.body.classList.toggle('ch', !!ME.on);
  const c = $('ctl');
  c.classList.toggle('rv', !!S.ct.s);
  c.style.setProperty('--z', [.85, 1, 1.28][S.ct.z]);
}
function charToggle() {
  ME.on ^= 1;
  if (ME.on) { ME.cm = 0; ME.x = Math.min(Math.max(ME.x, -6), CW - .2); }
  ctlUI(); sfx.click(); toast(ME.on ? 'Mode karakter ON (POV Depan)' : 'Mode karakter OFF');
}
function okp(x, y) {
  if (x < -6.4 || x > CW - .1 || y < .1 || y > CH + .8) return 0;
  if ((x > -6.4 && x < -4.4 && y < 2.1) || (x > -4.1 && x < -2 && y < 2.1)) return V ? 1 : 0;
  if (x >= 0 && x < CW && y >= 0 && y < CH) { const n = (y | 0) * CW + (x | 0); if (!act(n) || S.s[S.w][n]) return 0; }
  return 1;
}

function charLoop(dt) {
  if (!ME.on) return;
  let ix = JX + KX, iy = JY + KY;
  const m = Math.hypot(ix, iy);
  if (m > .12) {
    if (m > 1) { ix /= m; iy /= m; }
    const b = iy * 2, dc = (ix + b) / 2, dr = (b - ix) / 2, l = Math.hypot(dc, dr) || 1;
    const spd = (ME.sprint ? 4.3 : 2.75) * Math.min(1, m) * dt;
    const nx = ME.x + dc / l * spd, ny = ME.y + dr / l * spd;
    if (okp(nx, ME.y)) ME.x = nx;
    if (okp(ME.x, ny)) ME.y = ny;
    ME.mv = 1;
    ME.ang = Math.atan2(dr, dc);
    if (Math.abs(ix) > Math.abs(iy)) ME.face = ix < 0 ? 'left' : 'right';
    else ME.face = iy < 0 ? 'up' : 'down';
    stepAcc += spd;
    if (stepAcc > 1.35 && ME.z <= 0) { stepAcc = 0; sfx.step(); }
  } else {
    ME.mv = 0;
    ME.face = 'down';
  }

  ME.t += dt * (ME.mv ? (ME.sprint ? 13 : 9) : 2.2);
  if (ME.z > 0 || ME.vz) {
    ME.vz -= 920 * dt;
    ME.z += ME.vz * dt;
    if (ME.z <= 0) { ME.z = 0; ME.vz = 0; }
  }

  // Kamera POV karakter: mengarah sedikit ke depan arah gerak & tetap bisa digeser
  if (ME.cm != 1) {
    const z = ME.cm == 2 ? .68 : 1.28;
    const lead = ME.mv ? .65 : .25;
    const px = ME.cm == 2 ? CW / 2 : ME.x + Math.cos(ME.ang) * lead;
    const py = ME.cm == 2 ? CH / 2 : ME.y + Math.sin(ME.ang) * lead;
    const a = Math.min(1, dt * 4.5);
    cam.z += (z - cam.z) * a;
    cam.x += (-(px - py) * TW() / 2 - cam.x) * a;
    cam.y += (-(px + py - 6) * TH() / 2 - cam.y) * a;
  }
}

function wander(o, dt) {
  if (Math.hypot(o.tx - o.x, o.ty - o.y) < .1) { o.tx = Math.random() * CW; o.ty = CH + .15 + Math.random() * .5; }
  const d = Math.hypot(o.tx - o.x, o.ty - o.y) || 1;
  o.x += (o.tx - o.x) / d * 1.1 * dt; o.y += (o.ty - o.y) / d * 1.1 * dt; o.t = (o.t || 0) + dt * 8;
}
function mkA(dt) {
  A = [];
  if (ME.on) A.push({ x: ME.x, y: ME.y, d: () => human(ME.x, ME.y, 210, 'Kamu', ME.t, ME.mv, ME.z, ME.face, 1) });
  if (V) {
    if (!V.o) V.o = { n: V.n, x: CW / 2, y: CH + .3, tx: 2, ty: CH + .3, h: 30 };
    wander(V.o, dt); const o = V.o;
    A.push({ x: o.x, y: o.y, d: () => human(o.x, o.y, o.h, o.n + ' (pemilik)', o.t, 1, 0, 'down', 0) });
  } else {
    GU.forEach(o => { wander(o, dt); A.push({ x: o.x, y: o.y, d: () => human(o.x, o.y, o.h, o.n + ' (tamu)', o.t, 1, 0, 'down', 0) }); });
  }
  A.sort((a, b) => a.x + a.y - b.x - b.y);
}
function actAt(c, r) { A.forEach(a => { if (!a.dn && (a.x | 0) == c && (a.y | 0) == r) { a.dn = 1; a.d(); } }); }
function rest() { A.forEach(a => { if (!a.dn) { a.dn = 1; a.d(); } }); }
function act2() {
  let b = -1, bd = 1.4;
  for (let n = 0; n < CW * CH; n++) if (act(n)) { const d = Math.hypot(ME.x - (n % CW + .5), ME.y - ((n / CW | 0) + .5)); if (d < bd) { bd = d; b = n; } }
  if (b >= 0) return tapSlot(b);
  if (!V && ME.x < -1 && ME.y < 3) return storeUI(1);
  sfx.err(); toast('Tidak ada yang dekat');
}

setInterval(() => {
  if (!document.body.classList.contains('ingame')) return;
  const now = Date.now();
  GU = GU.filter(o => {
    if (now > o.e) {
      if (!V) { const v = income() * 8; S.m += v; toast(o.n + ' berkunjung ke islandmu, tip +$' + f(v)); sfx.sell(); }
      return false;
    }
    return true;
  });
  if (!V && GU.length < 3 && Math.random() < .4) GU.push({ n: BN[Math.random() * 12 | 0], x: CW, y: CH + .3, tx: 2, ty: CH + .3, h: Math.random() * 360 | 0, e: now + 3e4 });
}, 4000);

const joy = $('joy'), kn = $('knob');
let jp = null;
function jset(e) {
  const r = joy.getBoundingClientRect(), R = r.width / 2, dx = e.clientX - r.left - R, dy = e.clientY - r.top - R;
  const m = Math.min(1, Math.hypot(dx, dy) / R), a = Math.atan2(dy, dx);
  JX = Math.cos(a) * m; JY = Math.sin(a) * m;
  kn.style.transform = `translate(${JX * R * .6}px,${JY * R * .6}px)`;
}
joy.onpointerdown = e => { joy.setPointerCapture(e.pointerId); jp = e.pointerId; jset(e); };
joy.onpointermove = e => { if (jp == e.pointerId) jset(e); };
joy.onpointerup = joy.onpointercancel = () => { jp = null; JX = JY = 0; kn.style.transform = ''; };

$('cj').onclick = () => { if (ME.z <= 0) { ME.vz = 275; sfx.jump(); } };
$('ca').onclick = act2;
$('cs').onclick = () => { ME.sprint ^= 1; $('cs').classList.toggle('on', !!ME.sprint); sfx.click(); toast(ME.sprint ? 'Lari: ON' : 'Lari: OFF'); };
$('cc').onclick = () => { ME.cm = (ME.cm + 1) % 3; sfx.click(); toast('Kamera: ' + ['Ikuti POV', 'Bebas', 'Jauh'][ME.cm]); };

const KM = { a: [-1, 0], arrowleft: [-1, 0], d: [1, 0], arrowright: [1, 0], w: [0, -1], arrowup: [0, -1], s: [0, 1], arrowdown: [0, 1] };
function kk(e, v) {
  if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const k = e.key.toLowerCase();
  if (k == 'shift') { ME.sprint = v ? 1 : 0; $('cs').classList.toggle('on', !!ME.sprint); }
  if (KM[k]) {
    ks[k] = v; KX = KY = 0;
    for (const q in ks) if (ks[q]) { KX += KM[q][0]; KY += KM[q][1]; }
    e.preventDefault();
  }
  if (v && ME.on) { if (k == ' ') $('cj').onclick(); if (k == 'e') act2(); if (k == 'c') $('cc').onclick(); }
}
addEventListener('keydown', e => kk(e, 1));
addEventListener('keyup', e => kk(e, 0));

function expS() { if (V) endVisit(); try { return btoa(unescape(encodeURIComponent(JSON.stringify(S)))); } catch (e) { return ''; } }
function loadS() {
  try {
    const o = JSON.parse(decodeURIComponent(escape(atob($('sv').value.trim()))));
    if (V) endVisit();
    S = Object.assign(def(), o); save(); cm(); sfx.upg(); toast('Save dimuat'); ctlUI(); syncSoundUI();
  } catch (e) { sfx.err(); toast('Kode save tidak valid'); }
}

syncSoundUI();
renderLobbyStats();
ctlUI();
rs();
requestAnimationFrame(frame);
