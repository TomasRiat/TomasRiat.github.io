'use strict';
(() => {
/* ═══ Base: idioma, storage, helpers ═══════════════════════════ */
const qs = new URLSearchParams(location.search);
const LANG = qs.get('lang') === 'en' ? 'en' : 'es';
document.documentElement.lang = LANG === 'en' ? 'en' : 'es-AR';
const PFX = 'demo-barberasist-';
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(PFX + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { /* sin storage */ } },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith(PFX)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* */ } },
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const BASE = 'barberasist.example';
let S;
const shop = () => S.shops.find(s => s.id === S.cur);
// t(rioplatense, inglés, España)
function t(ar, en, es) {
  if (LANG === 'en') return en;
  const sh = S && shop();
  if (es !== undefined && sh && sh.country === 'ES') return es;
  return ar;
}
const L = o => (o == null ? '' : typeof o === 'string' ? o : LANG === 'en' ? o.en : o.es);
const pad = n => String(n).padStart(2, '0');
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
const TODAY = new Date(); TODAY.setHours(0, 0, 0, 0);
const TK = dkey(TODAY);
const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const hm = m => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const kdate = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
const locale = () => (LANG === 'en' ? 'en-US' : shop() && shop().country === 'ES' ? 'es-ES' : 'es-AR');
const fmtDay = (k, o = { weekday: 'short', day: 'numeric', month: 'short' }) => kdate(k).toLocaleDateString(locale(), o);
function money(v, sh = shop()) {
  const es = sh.country === 'ES';
  return new Intl.NumberFormat(locale(), { style: 'currency', currency: es ? 'EUR' : 'ARS', minimumFractionDigits: es ? 2 : 0, maximumFractionDigits: es ? 2 : 0 }).format(v);
}
function rng(seed) { let a = seed >>> 0; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t2 = Math.imul(a ^ a >>> 15, 1 | a); t2 = t2 + Math.imul(t2 ^ t2 >>> 7, 61 | t2) ^ t2; return ((t2 ^ t2 >>> 14) >>> 0) / 4294967296; }; }
const initials = n => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
const uid = p => p + '_' + Math.random().toString(36).slice(2, 8);

/* ═══ Íconos ═══════════════════════════════════════════════════ */
const I = {
  cal: '<path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z"/>',
  scis: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.12 15.88M14.47 14.48 20 20M8.12 8.12 12 12"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<path d="m5 12 5 5L20 7"/>',
  x: '<path d="M6 6l12 12M18 6 6 18"/>',
  chev: '<path d="m6 9 6 6 6-6"/>',
  left: '<path d="m15 6-6 6 6 6"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  code: '<path d="m8 8-5 4 5 4M16 8l5 4-5 4M14 4l-4 16"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  store: '<path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  gift: '<path d="M4 11h16v9H4zM3 7h18v4H3zM12 7v13M12 7S10.5 3 8 4s0 3 4 3zm0 0s1.5-4 4-3 0 3-4 3z"/>',
  pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
  bolt: '<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m6 6 12 12"/>',
  play: '<path d="M7 4v16l13-8z"/>',
  db: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
};
const ic = (n, s = 16, sw = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ═══ Logos por tienda (SVG propios) ═══════════════════════════ */
function logo(sh, size = 34) {
  const p = sh.brand.p, a = sh.brand.a, bg = sh.brand.sf2;
  let inner;
  if (sh.mark === 'razor') inner = `<circle cx="20" cy="20" r="17" fill="${bg}" stroke="${p}" stroke-width="2.5"/><path d="M11 27 25 13l3 3-14 14z" fill="${p}"/><path d="M25 13l3-3" stroke="${a}" stroke-width="3" stroke-linecap="round"/>`;
  else if (sh.mark === 'hex') inner = `<path d="M20 3 35 11.5v17L20 37 5 28.5v-17z" fill="${bg}" stroke="${p}" stroke-width="2.5"/><text x="20" y="27" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-weight="700" font-size="19" fill="${a}">B</text>`;
  else if (sh.mark === 'scissors') inner = `<circle cx="20" cy="20" r="18" fill="${p}"/><circle cx="14" cy="26" r="4" fill="none" stroke="${a}" stroke-width="2.2"/><circle cx="26" cy="26" r="4" fill="none" stroke="${a}" stroke-width="2.2"/><path d="M16.5 23 27 9M23.5 23 13 9" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/>`;
  else inner = `<rect x="2" y="2" width="36" height="36" rx="10" fill="${p}"/><text x="20" y="26" text-anchor="middle" font-family="Inter,system-ui,sans-serif" font-weight="800" font-size="15" fill="${sh.brand.pfg}">${esc(initials(sh.name))}</text>`;
  return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" aria-hidden="true">${inner}</svg>`;
}
const platMark = `<svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#1a1f2b"/><circle cx="11" cy="21" r="3.2" fill="none" stroke="#e9c46a" stroke-width="2"/><circle cx="21" cy="21" r="3.2" fill="none" stroke="#e9c46a" stroke-width="2"/><path d="M13 18.5 22 7M19 18.5 10 7" stroke="#eef0f4" stroke-width="2" stroke-linecap="round"/></svg>`;

/* ═══ QR simulado ═════════════════════════════════════════════ */
function qrSvg(code, size = 150) {
  const n = 25; const r = rng([...code].reduce((h, c) => (h * 31 + c.charCodeAt(0)) >>> 0, 7));
  const on = (x, y) => {
    const f = (fx, fy) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7;
    for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) if (f(fx, fy)) { const dx = x - fx, dy = y - fy; return dx === 0 || dy === 0 || dx === 6 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4); }
    if ((x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9)) return false;
    return r() > 0.52;
  };
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (on(x, y)) d += `M${x} ${y}h1v1h-1z`;
  return `<svg width="${size}" height="${size}" viewBox="-1 -1 ${n + 2} ${n + 2}" shape-rendering="crispEdges" role="img" aria-label="QR"><rect x="-1" y="-1" width="${n + 2}" height="${n + 2}" fill="#fff"/><path d="${d}" fill="#111"/></svg>`;
}

/* ═══ Datos de ejemplo ═════════════════════════════════════════ */
const TIERS = [
  { key: 'BRONCE', name: { es: 'Bronce', en: 'Bronze' }, min: 0, card: null, color: '#a8693a' },
  { key: 'PLATA', name: { es: 'Plata', en: 'Silver' }, min: 200, card: 10, color: '#8d9aab' },
  { key: 'ORO', name: { es: 'Oro', en: 'Gold' }, min: 500, card: 8, color: '#c99a2e' },
  { key: 'DIAMANTE', name: { es: 'Diamante', en: 'Diamond' }, min: 1000, card: 6, color: '#4aa3c7' },
  { key: 'LEYENDA', name: { es: 'Leyenda', en: 'Legend' }, min: 2000, card: 5, color: '#9b5de5' },
];
const BRANDS = {
  copper: { bg: '#0f1113', sf: '#181b1f', sf2: '#23272d', p: '#c8692c', a: '#f2a65a', tx: '#f4efe8', mut: '#9a948c', bd: 'rgba(255,255,255,.09)', pfg: '#fff', font: 'grotesk', light: false },
  mint: { bg: '#0b1714', sf: '#11221d', sf2: '#183029', p: '#2fbf9b', a: '#b8efa0', tx: '#e9f5f0', mut: '#89a89d', bd: 'rgba(255,255,255,.09)', pfg: '#06231b', font: 'serif', light: false },
  burgundy: { bg: '#f6f1ea', sf: '#ffffff', sf2: '#efe7dc', p: '#7a1f2b', a: '#a8791a', tx: '#1f1a17', mut: '#7a6f66', bd: 'rgba(40,25,15,.12)', pfg: '#fff', font: 'serif', light: true },
};
const SWATCHES = [
  { id: 'gold', p: '#d4a017', a: '#f5d36b', pfg: '#1a1405' }, { id: 'blue', p: '#3b82f6', a: '#93c5fd', pfg: '#fff' },
  { id: 'red', p: '#e0453a', a: '#ff9c8f', pfg: '#fff' }, { id: 'violet', p: '#8b5cf6', a: '#c4b5fd', pfg: '#fff' },
  { id: 'green', p: '#22a55a', a: '#86efac', pfg: '#04210f' }, { id: 'pink', p: '#e8558e', a: '#f9a8d4', pfg: '#fff' },
];

function seedState() {
  const shops = [
    { id: 'shop_navaja', slug: 'navaja-norte', name: 'Navaja Norte', mark: 'razor', country: 'AR', tz: 'America/Argentina/Buenos_Aires', brand: { ...BRANDS.copper }, tagline: { es: 'Fade, navaja y barba. Sin vueltas, sin esperas.', en: 'Fades, straight razor and beards. No fuss, no waiting.' }, loyalty: true, published: true, rating: '4,9', reviews: 312, perVisit: 50 },
    { id: 'shop_brava', slug: 'brava-club', name: 'Brava Club', mark: 'hex', country: 'AR', tz: 'America/Argentina/Buenos_Aires', brand: { ...BRANDS.mint }, tagline: { es: 'Barbería de autor: tijera, toalla caliente y buena música.', en: 'Signature barbershop: scissors, hot towels and good music.' }, loyalty: true, published: true, rating: '4,8', reviews: 187, perVisit: 40 },
    { id: 'shop_tijera', slug: 'tijera-fina', name: 'Tijera Fina', mark: 'scissors', country: 'ES', tz: 'Europe/Madrid', brand: { ...BRANDS.burgundy }, tagline: { es: 'Barbería clásica en el centro. Pide tu cita en un minuto.', en: 'Classic barbershop downtown. Book in under a minute.' }, loyalty: false, published: true, rating: '4,9', reviews: 241, perVisit: 50 },
  ];
  const barbers = [
    ['shop_navaja', 'Bruno', '#f2a65a', { es: 'Fade y diseño', en: 'Fades & designs' }], ['shop_navaja', 'Joaquín', '#7cc4ff', { es: 'Clásicos y navaja', en: 'Classics & razor' }], ['shop_navaja', 'Mati', '#b39cff', { es: 'Barba y perfilado', en: 'Beards & shaping' }],
    ['shop_brava', 'Facu', '#7be0c1', { es: 'Tijera y texturas', en: 'Scissors & texture' }], ['shop_brava', 'Lauti', '#e7d36f', { es: 'Degradé y ritual de barba', en: 'Skin fade & beard ritual' }],
    ['shop_tijera', 'Álvaro', '#7a1f2b', { es: 'Corte clásico', en: 'Classic cuts' }], ['shop_tijera', 'Sergio', '#2f6f8f', { es: 'Afeitado a navaja', en: 'Straight-razor shave' }], ['shop_tijera', 'Iván', '#a8791a', { es: 'Degradados', en: 'Fades' }],
  ].map(([shopId, name, color, spec], i) => ({ id: 'brb_' + (i + 1), shopId, name, color, spec }));
  const sv = (shopId, es, en, dur, price, des, den) => ({ id: uid('svc'), shopId, name: { es, en }, dur, price, desc: { es: des, en: den } });
  const services = [
    sv('shop_navaja', 'Corte clásico', 'Classic cut', 30, 12000, 'Tijera y máquina, lavado incluido', 'Scissors & clippers, wash included'),
    sv('shop_navaja', 'Fade + diseño', 'Fade + design', 45, 15000, 'Degradé a navaja con línea o diseño', 'Razor fade with line or design'),
    sv('shop_navaja', 'Barba con navaja', 'Straight-razor beard', 30, 9000, 'Perfilado, toalla caliente y aceite', 'Shaping, hot towel and oil'),
    sv('shop_navaja', 'Corte + barba', 'Cut + beard', 60, 19000, 'El combo completo', 'The full combo'),
    sv('shop_navaja', 'Corte kids', 'Kids cut', 30, 9500, 'Hasta 12 años', 'Up to 12 years old'),
    sv('shop_brava', 'Corte a tijera', 'Scissor cut', 45, 14000, 'Corte texturizado y styling', 'Textured cut and styling'),
    sv('shop_brava', 'Degradé', 'Skin fade', 45, 14500, 'Degradé a cero con terminación a navaja', 'Zero fade with razor finish'),
    sv('shop_brava', 'Ritual de barba', 'Beard ritual', 45, 11000, 'Vapor, toalla caliente y masaje', 'Steam, hot towel and massage'),
    sv('shop_brava', 'Corte + ritual', 'Cut + ritual', 90, 23000, 'Dos servicios, un solo turno', 'Two services, one booking'),
    sv('shop_tijera', 'Corte de caballero', "Men's haircut", 30, 18, 'Lavado y peinado incluidos', 'Wash and styling included'),
    sv('shop_tijera', 'Arreglo de barba', 'Beard trim', 30, 12.5, 'Perfilado con navaja', 'Razor shaping'),
    sv('shop_tijera', 'Corte y barba', 'Cut & beard', 60, 27, 'El servicio más pedido', 'Our most booked service'),
    sv('shop_tijera', 'Afeitado clásico', 'Classic shave', 45, 20, 'Toalla caliente y bálsamo', 'Hot towel and balm'),
    sv('shop_tijera', 'Corte infantil', 'Kids cut', 30, 14, 'Hasta 10 años', 'Up to 10 years old'),
  ];
  const cl = {
    shop_navaja: ['Juan Pereyra', 'Lucas Romero', 'Martín Suárez', 'Diego Funes', 'Agustín Molina', 'Ramiro Vega', 'Pablo Cáceres', 'Ezequiel Benítez'],
    shop_brava: ['Nicolás Herrera', 'Gonzalo Ibarra', 'Santiago Paz', 'Federico Lima', 'Ignacio Sosa', 'Tobías Ríos'],
    shop_tijera: ['Javier López', 'Pablo Marín', 'Hugo Romero', 'Daniel Sanz', 'Marcos Gil', 'Adrián Torres'],
  };
  const clients = []; const r0 = rng(42);
  Object.entries(cl).forEach(([shopId, names]) => names.forEach((name, i) => {
    const earned = i === 0 ? 340 : Math.round(r0() * 1400 / 10) * 10;
    const es = shopId === 'shop_tijera';
    clients.push({ id: uid('cli'), shopId, name, phone: es ? `600 000 ${pad(10 + i)}${i}` : `11 5555-01${pad(10 + i)}`, earned, balance: i === 0 ? 340 : Math.round(earned * (0.3 + r0() * 0.6) / 10) * 10, stamps: i === 0 ? 8 : Math.floor(r0() * 5), code: (shopId.slice(5, 7) + '-' + Math.random().toString(36).slice(2, 6)).toUpperCase() });
  }));
  const tx = []; const first = clients[0];
  [[-26, 50, { es: 'Visita completada', en: 'Visit completed' }], [-19, 50, { es: 'Visita completada', en: 'Visit completed' }], [-12, -100, { es: 'Canje: bebida de cortesía', en: 'Redeemed: complimentary drink' }], [-5, 50, { es: 'Visita completada', en: 'Visit completed' }]]
    .forEach(([d, pts, label]) => tx.push({ id: uid('tx'), shopId: first.shopId, clientId: first.id, date: dkey(addDays(TODAY, d)), pts, label }));
  const appts = []; const r = rng(7);
  shops.forEach(sh => {
    const bs = barbers.filter(b => b.shopId === sh.id); const ss = services.filter(s => s.shopId === sh.id); const cs = clients.filter(c => c.shopId === sh.id);
    for (let d = 0; d < 8; d++) {
      const date = addDays(TODAY, d); if (date.getDay() === 0) continue; const k = dkey(date);
      bs.forEach(b => {
        let m = 600;
        while (m < 1200) {
          if (r() < (d === 0 ? 0.56 : 0.5 - d * 0.03)) {
            const s = ss[Math.floor(r() * ss.length)];
            if (m + s.dur > 1200) break;
            let status = 'confirmed';
            if (k === TK && m + s.dur <= nowMin()) status = r() < 0.1 ? 'noshow' : 'completed';
            appts.push({ id: `apt_${sh.slug.split('-')[0]}_${pad(appts.length + 1)}`, shopId: sh.id, barberId: b.id, serviceId: s.id, clientId: cs[Math.floor(r() * cs.length)].id, date: k, start: m, status, src: r() < 0.62 ? 'online' : 'panel' });
            m += Math.ceil(s.dur / 30) * 30;
          } else m += 30;
        }
      });
    }
  });
  const rewards = [];
  shops.forEach(sh => [[{ es: 'Bebida de cortesía', en: 'Complimentary drink' }, 100], [{ es: '20 % en productos', en: '20% off products' }, 300], [{ es: 'Corte gratis', en: 'Free haircut' }, 600]].forEach(([name, cost]) => rewards.push({ id: uid('rw'), shopId: sh.id, name, cost })));
  return {
    v: 3, day: TK, cur: 'shop_navaja', view: 'book', hood: innerWidth > 1280,
    shops, barbers, services, clients, appts, blocks: [], tx, rewards,
    bk: { step: 1 }, agDate: TK, barberId: null, loyClient: null, lastBooked: null,
  };
}
function loadState() {
  const s = store.get('state');
  if (s && s.v === 3 && s.day === TK) return s;
  return seedState();
}
S = loadState();
const save = () => store.set('state', S);

/* ═══ "Base de datos" con scoping (simula scopedDb) ═══════════ */
let QLOG = [];
const TABLE = { appts: 'Appointment', clients: 'Client', services: 'Service', barbers: 'Barber', blocks: 'BlockedSlot', tx: 'PointsTransaction', rewards: 'LoyaltyReward' };
const MODEL = { appts: 'appointment', clients: 'client', services: 'service', barbers: 'barber', blocks: 'blockedSlot', tx: 'pointsTransaction', rewards: 'loyaltyReward' };
function db(coll, filter = () => true) { const id = S.cur; return S[coll].filter(x => x.shopId === id && filter(x)); }
function qlog(method, route, coll, call, conds, rows, op = 'select') {
  const sid = S.cur; const tbl = TABLE[coll];
  let sql;
  if (op === 'insert') sql = `<span class="k">INSERT INTO</span> "${tbl}" (<mark>"shopId"</mark>, ${conds})\n<span class="k">VALUES</span> (<mark>'${sid}'</mark>, …)`;
  else if (op === 'update') sql = `<span class="k">UPDATE</span> "${tbl}" <span class="k">SET</span> ${conds.set}\n<span class="k">WHERE</span> "id" = '${conds.id}'\n  <span class="k">AND</span> <mark>"shopId" = '${sid}'</mark>  <span class="c">-- scopedDb</span>`;
  else sql = `<span class="k">SELECT</span> * <span class="k">FROM</span> "${tbl}"\n<span class="k">WHERE</span> <mark>"shopId" = '${sid}'</mark>  <span class="c">-- scopedDb</span>${conds.map(c => `\n  <span class="k">AND</span> ${c}`).join('')}`;
  QLOG.unshift({ method, route, call: `<span class="f">db</span>.${MODEL[coll]}.${call}`, sql, rows, op });
  QLOG = QLOG.slice(0, 6);
}

/* ═══ Toasts / modal ═════════════════════════════════════════ */
function toast(msg, icon = 'check') {
  const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = ic(icon) + `<span>${msg}</span>`;
  $('#toasts').appendChild(el); setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 320); }, 3200);
}
function modal(html) { const m = $('#modal'); m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; const f = m.querySelector('button,select,input'); if (f) f.focus(); }
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeModal(); closeTenant(); } });

/* ═══ Header plataforma ══════════════════════════════════════ */
const VIEWS = [
  ['book', 'cal', () => t('Reservar', 'Book', 'Pedir cita'), () => t('cliente', 'customer')],
  ['agenda', 'clock', () => t('Agenda', 'Schedule'), () => 'admin'],
  ['barber', 'scis', () => t('Portal barbero', 'Barber portal'), () => ''],
  ['loyalty', 'qr', () => t('Fidelidad QR', 'QR loyalty'), () => ''],
  ['signup', 'store', () => t('Alta self-serve', 'Self-serve sign-up'), () => ''],
];
let tenantOpen = false;
function renderHeader() {
  const sh = shop();
  $('#plat').innerHTML = `
    <div class="brandmark">${platMark}<div>BarberAsist<small>${t('SaaS para barberías', 'SaaS for barbershops')}</small></div></div>
    <div class="tenant">
      <button class="tenant-btn" id="tenantBtn" aria-haspopup="listbox" aria-expanded="${tenantOpen}" title="${t('Cambiar de barbería (tenant)', 'Switch shop (tenant)')}">
        ${logo(sh, 28)}<span class="tn">${esc(sh.name)}<small>${sh.id}</small></span><span class="chev">${ic('chev', 15)}</span>
      </button>
      ${tenantOpen ? `<div class="tenant-menu" role="listbox">
        <div class="lbl">${t('Tenants · una sola base de datos', 'Tenants · one single database')}</div>
        ${S.shops.map(s => `<button class="tm-item ${s.id === S.cur ? 'on' : ''}" data-shop="${s.id}" role="option" aria-selected="${s.id === S.cur}">${logo(s, 30)}<div><b>${esc(s.name)}</b><span>${s.slug}.${BASE}</span></div><span class="cc">${s.country}</span></button>`).join('')}
        <div class="tm-new"><button class="tm-item" data-go="signup">${ic('plus')} ${t('Crear una barbería nueva', 'Create a new shop')}</button></div>
      </div>` : ''}
    </div>
    <nav class="views" aria-label="${t('Vistas', 'Views')}">
      ${VIEWS.map(([id, icon, lbl, sub]) => `<button data-view="${id}" class="${S.view === id ? 'on' : ''}">${ic(icon, 15)}${lbl()}${sub() ? `<small style="opacity:.55;font-weight:500">· ${sub()}</small>` : ''}</button>`).join('')}
    </nav>
    <div class="tools">
      <button class="tbtn ${S.hood ? 'on' : ''}" id="hoodBtn" aria-pressed="${S.hood}">${ic('code', 15)}<span class="lbl">${t('Bajo el capó', 'Under the hood')}</span></button>
      <div class="lang" role="group" aria-label="Idioma / Language"><button data-lang="es" class="${LANG === 'es' ? 'on' : ''}">ES</button><button data-lang="en" class="${LANG === 'en' ? 'on' : ''}">EN</button></div>
      <button class="tbtn" id="resetBtn" title="${t('Reiniciar demo', 'Reset demo')}">${ic('reset', 15)}<span class="lbl">${t('Reiniciar', 'Reset')}</span></button>
    </div>`;
}
function closeTenant() { if (tenantOpen) { tenantOpen = false; renderHeader(); } }
function urlFor() {
  const sh = shop();
  const path = { book: '/booking', agenda: '/admin/agenda', barber: '/barber', loyalty: '/mi-cuenta/fidelidad', signup: '/crear' }[S.view];
  if (S.view === 'signup') return `<span class="u">${ic('lock', 12)}<span>https://<b>${BASE}</b>${path}</span></span><span class="res">${t('host de plataforma · sin tenant', 'platform host · no tenant')}</span>`;
  return `<span class="u">${ic('lock', 12)}<span>https://<i>${sh.slug}</i>.<b>${BASE}</b>${path}</span></span><span class="res">proxy.ts → <em>shopId = "${sh.id}"</em> · ${sh.country} · ${sh.tz}</span>`;
}

/* ═══ Tema por tienda ════════════════════════════════════════ */
function applyTheme() {
  const v = $('#view'); const sh = shop(); const b = sh.brand;
  if (S.view === 'signup') { v.className = 'shop signup'; v.removeAttribute('style'); return; }
  v.className = 'shop' + (b.light ? ' light' : '');
  const disp = b.font === 'serif' ? 'Georgia,"Times New Roman",serif' : b.font === 'grotesk' ? '"Space Grotesk",Inter,sans-serif' : 'Inter,system-ui,sans-serif';
  v.setAttribute('style', `--bg:${b.bg};--sf:${b.sf};--sf2:${b.sf2};--p:${b.p};--a:${b.a};--tx:${b.tx};--mut:${b.mut};--bd:${b.bd};--pfg:${b.pfg};--disp:${disp};--disp-tt:${b.font === 'grotesk' ? 'uppercase' : 'none'};--disp-ls:${b.font === 'grotesk' ? '.01em' : '-.01em'}`);
}

/* ═══ Vista: Reserva (cliente) ═══════════════════════════════ */
const svcOf = id => S.services.find(s => s.id === id);
const barberOf = id => S.barbers.find(b => b.id === id);
const clientOf = id => S.clients.find(c => c.id === id);
function busy(barberId, date, start, dur, ignoreId) {
  const end = start + dur;
  const a = S.appts.some(x => x.id !== ignoreId && x.barberId === barberId && x.date === date && x.status !== 'cancelled' && start < x.start + svcOf(x.serviceId).dur && x.start < end);
  const bl = S.blocks.some(x => x.barberId === barberId && x.date === date && start < x.end && x.start < end);
  return a || bl;
}
function slotsFor(date, barberId, dur) {
  const out = []; const bs = barberId === 'any' ? db('barbers') : [barberOf(barberId)];
  for (let m = 600; m + dur <= 1200; m += 30) {
    const past = date === TK && m <= nowMin() + 15;
    const free = !past && bs.some(b => !busy(b.id, date, m, dur));
    out.push({ m, free });
  }
  return out;
}
function viewBook() {
  const sh = shop(); const bk = S.bk; const bs = db('barbers'); const ss = db('services');
  if (!sh.published) {
    return `<div class="empty fade-in" style="max-width:560px;margin:40px auto;padding:50px 24px">${logo(sh, 56)}<b>${t('Página en preparación', 'Page under construction')}</b><p style="margin:0 0 16px">${t('Esta barbería todavía no publicó su página de reservas (maintenanceMode).', 'This shop has not published its booking page yet (maintenanceMode).')}</p><button class="btn btn-p" data-view="agenda">${t('Ir al asistente inicial', 'Go to the setup assistant')}</button></div>`;
  }
  const hero = `<div class="bk-hero">
      <div class="logo-big">${logo(sh, 64)}</div>
      <div class="eyebrow">${t('Reservá online', 'Book online', 'Pide tu cita online')}</div>
      <h1 class="h-disp" style="margin-top:8px">${esc(sh.name)}</h1>
      <p class="tag">${esc(L(sh.tagline))}</p>
      <div class="bk-info">
        <div>${ic('clock')} ${t('Lunes a sábado · 10 a 20 h', 'Monday to Saturday · 10am to 8pm', 'Lunes a sábado · 10:00 a 20:00')}</div>
        <div>${ic('check')} ${t('Confirmación al instante · pagás en el local', 'Instant confirmation · pay at the shop', 'Confirmación al instante · pagas en el local')}</div>
        <div>${ic('star')} ${sh.rating} · ${sh.reviews} ${t('reseñas', 'reviews')}</div>
      </div>
      <div class="team">${bs.map(b => `<span class="avatar" style="background:${b.color}">${initials(b.name)}</span>`).join('')}<span class="names">${bs.map(b => b.name).join(', ')}</span></div>
      <div class="hero-art" aria-hidden="true"></div>
    </div>`;
  const labels = [t('Servicio', 'Service'), t('Barbero', 'Barber'), t('Día y hora', 'Date & time'), t('Confirmar', 'Confirm')];
  let body = '', foot = '';
  if (bk.step === 1) {
    qlog('GET', '/api/services', 'services', 'findMany({ where: { active: true } })', ['"active" = true'], ss.length);
    body = `<h3 style="margin:0 0 12px">${t('¿Qué te hacés hoy?', 'What are you getting today?', '¿Qué te hacemos hoy?')}</h3>` +
      ss.map(s => `<button class="opt ${bk.svc === s.id ? 'on' : ''}" data-svc="${s.id}"><span class="ic">${ic('scis', 20)}</span><span><b>${esc(L(s.name))}</b><small>${esc(L(s.desc))}</small></span><span class="pr">${money(s.price)}<small class="muted">${s.dur} min</small></span></button>`).join('');
  } else if (bk.step === 2) {
    qlog('GET', '/api/barbers', 'barbers', 'findMany({ where: { active: true } })', ['"active" = true'], bs.length);
    body = `<h3 style="margin:0 0 12px">${t('¿Con quién?', 'With whom?')}</h3>
      <button class="opt ${bk.barber === 'any' ? 'on' : ''}" data-barber="any"><span class="ic">${ic('bolt', 20)}</span><span><b>${t('Cualquiera', 'Anyone')}</b><small>${t('El primero que esté libre', 'Whoever is free first')}</small></span></button>` +
      bs.map(b => `<button class="opt ${bk.barber === b.id ? 'on' : ''}" data-barber="${b.id}"><span class="avatar" style="width:42px;height:42px;background:${b.color}">${initials(b.name)}</span><span><b>${esc(b.name)}</b><small>${esc(L(b.spec))}</small></span></button>`).join('');
  } else if (bk.step === 3) {
    const s = svcOf(bk.svc);
    const days = []; for (let i = 0; i < 12; i++) days.push(addDays(TODAY, i));
    if (!bk.date) { const f = days.find(d => d.getDay() !== 0 && slotsFor(dkey(d), bk.barber, s.dur).some(x => x.free)); bk.date = f ? dkey(f) : TK; }
    const sl = slotsFor(bk.date, bk.barber, s.dur);
    qlog('GET', `/api/availability?date=${bk.date}`, 'appts', `findMany({ where: { date: "${bk.date}"${bk.barber !== 'any' ? `, barberId: "${bk.barber}"` : ''}, status: { not: "CANCELLED" } } })`, [`"date" = '${bk.date}'`, ...(bk.barber !== 'any' ? [`"barberId" = '${bk.barber}'`] : []), `"status" <> 'CANCELLED'`], db('appts', x => x.date === bk.date).length);
    const grp = (a, b) => sl.filter(x => x.m >= a && x.m < b).map(x => `<button class="slot ${bk.time === x.m ? 'on' : ''}" data-time="${x.m}" ${x.free ? '' : 'disabled'} aria-label="${hm(x.m)}">${hm(x.m)}</button>`).join('');
    const free = sl.filter(x => x.free).length;
    body = `<h3 style="margin:0 0 12px">${t('Elegí día y hora', 'Pick a date and time', 'Elige día y hora')}</h3>
      <div class="days">${days.map(d => { const k = dkey(d); const closed = d.getDay() === 0; return `<button class="day ${bk.date === k ? 'on' : ''}" data-date="${k}" ${closed ? `disabled title="${t('Cerrado', 'Closed')}"` : ''}><small>${d.toLocaleDateString(locale(), { weekday: 'short' }).replace('.', '')}</small><b>${d.getDate()}</b><small>${closed ? t('cerrado', 'closed') : d.toLocaleDateString(locale(), { month: 'short' }).replace('.', '')}</small></button>`; }).join('')}</div>
      ${free ? `<div class="slots-lbl">${t('Mañana', 'Morning')}</div><div class="slots">${grp(600, 780)}</div><div class="slots-lbl">${t('Tarde', 'Afternoon')}</div><div class="slots">${grp(780, 1200)}</div>`
        : `<div class="empty">${ic('cal', 26)}<b>${t('Sin horarios libres este día', 'No free slots on this day')}</b>${t('Probá con otro día o con «Cualquiera».', 'Try another day or pick “Anyone”.', 'Prueba con otro día o con «Cualquiera».')}</div>`}`;
  } else if (bk.step === 4) {
    const s = svcOf(bk.svc); const b = bk.barber === 'any' ? null : barberOf(bk.barber);
    body = `<h3 style="margin:0 0 12px">${t('Revisá y confirmá', 'Review and confirm', 'Revisa y confirma')}</h3>
      <div class="summary">
        <div><span>${t('Servicio', 'Service')}</span><b>${esc(L(s.name))} · ${s.dur} min</b></div>
        <div><span>${t('Barbero', 'Barber')}</span><b>${b ? esc(b.name) : t('Primero disponible', 'First available')}</b></div>
        <div><span>${t('Cuándo', 'When')}</span><b>${fmtDay(bk.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${hm(bk.time)}</b></div>
        <div><span>${t('Total (en el local)', 'Total (at the shop)')}</span><b>${money(s.price)}</b></div>
      </div>
      <div class="grid2">
        <div class="field"><label for="bkName">${t('Nombre', 'Name')}</label><input class="inp" id="bkName" value="${esc(bk.name ?? (sh.country === 'ES' ? 'Carlos Ruiz' : 'Nahuel Ortiz'))}" autocomplete="off"></div>
        <div class="field"><label for="bkPhone">${t('Celular', 'Mobile', 'Móvil')}</label><input class="inp" id="bkPhone" inputmode="tel" value="${esc(bk.phone ?? (sh.country === 'ES' ? '600 000 321' : '11 5555-0199'))}" autocomplete="off"></div>
      </div>
      <div class="err" id="bkErr" style="margin-top:8px"></div>
      <div class="note" style="margin-top:12px">${ic('shield', 15)}<span>${t('Te llega la confirmación por mail y un recordatorio el día anterior (cola de notificaciones con cron).', 'You get an email confirmation and a reminder the day before (cron-driven notification queue).', 'Te llega la confirmación por email y un recordatorio el día anterior (cola de notificaciones con cron).')}</span></div>`;
  } else {
    const a = S.appts.find(x => x.id === S.lastBooked);
    if (!a) { bk.step = 1; return viewBook(); }
    const s = svcOf(a.serviceId);
    body = `<div class="center"><div class="ok-badge">${ic('check', 34, 2.5)}</div>
      <h2 class="h-disp" style="font-size:26px">${t('¡Turno confirmado!', 'Booking confirmed!', '¡Cita confirmada!')}</h2>
      <p class="muted" style="margin:8px 0 18px">${t('Te esperamos. Si no podés venir, cancelalo desde el link del mail.', 'See you soon. If you can’t make it, cancel from the link in the email.', 'Te esperamos. Si no puedes venir, cancela desde el enlace del email.')}</p></div>
      <div class="summary">
        <div><span>${t('Servicio', 'Service')}</span><b>${esc(L(s.name))}</b></div>
        <div><span>${t('Barbero', 'Barber')}</span><b>${esc(barberOf(a.barberId).name)}</b></div>
        <div><span>${t('Cuándo', 'When')}</span><b>${fmtDay(a.date, { weekday: 'long', day: 'numeric', month: 'long' })} · ${hm(a.start)}</b></div>
        <div><span>${t('Código', 'Code')}</span><b style="font-family:var(--mono)">${a.id.toUpperCase()}</b></div>
      </div>
      <div class="row wrap" style="justify-content:center">
        <button class="btn btn-p" data-goagenda="${a.date}">${ic('clock', 15)} ${t('Verlo en la agenda del panel', 'See it in the admin schedule')}</button>
        <button class="btn" id="bkAgain">${t('Reservar otro', 'Book another', 'Pedir otra cita')}</button>
      </div>`;
  }
  if (bk.step > 1 && bk.step < 5) foot = `<div class="wiz-foot"><button class="btn btn-ghost" id="bkBack">${ic('left', 15)} ${t('Atrás', 'Back')}</button>${bk.step === 4 ? `<button class="btn btn-p" id="bkConfirm">${t('Confirmar turno', 'Confirm booking', 'Confirmar cita')}</button>` : `<span class="muted" style="align-self:center;font-size:12.5px">${t('Paso', 'Step')} ${bk.step} ${t('de', 'of')} 4</span>`}</div>`;
  const head = bk.step < 5 ? `<div class="wiz-head"><div class="row between"><b>${labels[bk.step - 1]}</b><span class="muted" style="font-size:12px">${t('Paso', 'Step')} ${bk.step}/4</span></div><div class="steps">${labels.map((_, i) => `<div class="${i + 1 < bk.step ? 'done' : i + 1 === bk.step ? 'on' : ''}"></div>`).join('')}</div></div>` : '';
  return `<div class="bk fade-in">${hero}<div class="card wiz">${head}<div class="wiz-body">${body}</div>${foot}</div></div>`;
}
function confirmBooking() {
  const sh = shop(); const bk = S.bk; const name = $('#bkName').value.trim(); const phone = $('#bkPhone').value.trim();
  bk.name = name; bk.phone = phone;
  if (name.length < 2 || phone.replace(/\D/g, '').length < 8) { $('#bkErr').textContent = t('Completá nombre y un celular válido.', 'Enter a name and a valid mobile number.', 'Completa nombre y un móvil válido.'); return; }
  const s = svcOf(bk.svc);
  let barberId = bk.barber;
  if (barberId === 'any') { const b = db('barbers').find(x => !busy(x.id, bk.date, bk.time, s.dur)); if (!b) { toast(t('Ese horario se acaba de ocupar', 'That slot was just taken')); bk.step = 3; render(); return; } barberId = b.id; }
  else if (busy(barberId, bk.date, bk.time, s.dur)) { toast(t('Ese horario se acaba de ocupar', 'That slot was just taken')); bk.step = 3; render(); return; }
  const tail = phone.replace(/\D/g, '').slice(sh.country === 'ES' ? -9 : -10);
  let c = db('clients', x => x.phone.replace(/\D/g, '').endsWith(tail));
  c = c[0];
  if (!c) { c = { id: uid('cli'), shopId: sh.id, name, phone, earned: 0, balance: 0, stamps: 0, code: (sh.slug.slice(0, 2) + '-' + Math.random().toString(36).slice(2, 6)).toUpperCase() }; S.clients.push(c); }
  const a = { id: `apt_${sh.slug.split('-')[0]}_${pad(S.appts.length + 1)}`, shopId: sh.id, barberId, serviceId: s.id, clientId: c.id, date: bk.date, start: bk.time, status: 'confirmed', src: 'online' };
  S.appts.push(a); S.lastBooked = a.id; bk.step = 5;
  QLOG = [];
  qlog('POST', '/api/notifications (cron)', 'appts', 'notificationQueue.create(…)'.replace('appointment.', ''), '"type", "sendAt"', 1, 'insert');
  QLOG[0].call = '<span class="f">db</span>.notificationQueue.create({ data: { type: "CONFIRMATION" } })'; QLOG[0].sql = QLOG[0].sql.replace('"Appointment"', '"NotificationQueue"');
  qlog('POST', '/api/appointments', 'appts', `create({ data: { barberId: "${barberId}", date: "${a.date}", start: "${hm(a.start)}" } })`, '"barberId", "clientId", "date", "start"', 1, 'insert');
  qlog('POST', '/api/appointments', 'clients', `findFirst({ where: { phone: { endsWith: "${tail}" } } })`, [`"phone" LIKE '%${tail}'`], 1);
  save(); renderAll(true);
}

/* ═══ Vista: Agenda (admin) ══════════════════════════════════ */
const ROW = 44;
function viewAgenda() {
  const sh = shop(); const bs = db('barbers'); const ss = db('services');
  const onb = !sh.published || !ss.length || !bs.length;
  let onbHtml = '';
  if (onb) {
    const items = [
      [true, t('Tienda creada', 'Shop created'), t('Subdominio, país y marca listos', 'Subdomain, country and brand ready'), ''],
      [ss.length > 0, t('Cargá tus servicios', 'Add your services', 'Añade tus servicios'), t('Nombre, duración y precio', 'Name, duration and price'), `<button class="btn btn-sm" data-onb="svc">${t('Cargar 3 de ejemplo', 'Add 3 samples', 'Añadir 3 de ejemplo')}</button>`],
      [bs.length > 0, t('Sumá a tu equipo', 'Add your team', 'Añade a tu equipo'), t('Cada barbero tiene su portal', 'Each barber gets a portal'), `<input class="inp" id="onbBarber" style="height:30px;width:120px" value="Ramiro" aria-label="${t('Nombre del barbero', 'Barber name')}"><button class="btn btn-sm" data-onb="barber">${t('Agregar', 'Add', 'Añadir')}</button>`],
      [true, t('Horarios', 'Opening hours'), t('Lunes a sábado, 10 a 20 h (editable)', 'Mon to Sat, 10am–8pm (editable)'), ''],
      [sh.published, t('Publicá tu página', 'Publish your page', 'Publica tu página'), t('Sale de mantenimiento y empieza a recibir reservas', 'Leaves maintenance mode and starts taking bookings'), `<button class="btn btn-sm btn-p" data-onb="publish" ${ss.length && bs.length ? '' : 'disabled'}>${t('Publicar', 'Publish')}</button>`],
    ];
    onbHtml = `<div class="card onb fade-in"><div class="row between wrap"><div><div class="eyebrow">/admin/bienvenida</div><b style="font-size:17px">${t('Asistente inicial', 'Setup assistant')} · ${items.filter(i => i[0]).length}/5</b></div><span class="chip warn">${sh.published ? t('Publicada', 'Published') : 'maintenanceMode'}</span></div>
      ${items.map(([done, b, s2, act]) => `<div class="onb-item ${done ? 'done' : ''}"><span class="ck">${done ? ic('check', 13, 3) : ''}</span><div><b>${b}</b><div class="muted" style="font-size:12px">${s2}</div></div>${done ? '' : `<div class="act">${act}</div>`}</div>`).join('')}</div>`;
  }
  const days = []; for (let i = 0; i < 7; i++) days.push(dkey(addDays(TODAY, i)));
  if (!days.includes(S.agDate)) S.agDate = TK;
  const list = db('appts', x => x.date === S.agDate && x.status !== 'cancelled');
  qlog('GET', `/api/admin/appointments?date=${S.agDate}`, 'appts', `findMany({ where: { date: "${S.agDate}", status: { not: "CANCELLED" } }, include: { client: true, service: true } })`, [`"date" = '${S.agDate}'`, `"status" <> 'CANCELLED'`], list.length);
  const revenue = list.filter(x => x.status !== 'noshow').reduce((s, x) => s + svcOf(x.serviceId).price, 0);
  const booked = list.reduce((s, x) => s + svcOf(x.serviceId).dur, 0);
  const occ = bs.length ? Math.round(booked / (bs.length * 600) * 100) : 0;
  const online = list.filter(x => x.src === 'online').length;
  const kpis = `<div class="kpis">
    <div class="kpi"><small>${t('Turnos', 'Bookings', 'Citas')}</small><b>${list.length}</b><i>${fmtDay(S.agDate)}</i></div>
    <div class="kpi"><small>${t('Ocupación', 'Occupancy')}</small><b>${occ} %</b><div class="bar" style="margin-top:8px"><i style="width:${Math.min(occ, 100)}%"></i></div></div>
    <div class="kpi"><small>${t('Facturación estimada', 'Estimated revenue')}</small><b>${money(revenue)}</b><i>${t('se cobra en el local', 'paid at the shop')}</i></div>
    <div class="kpi"><small>${t('Reservas online', 'Online bookings')}</small><b>${online}</b><i>${list.length ? Math.round(online / list.length * 100) : 0} % ${t('del día', 'of the day')}</i></div></div>`;
  const strip = `<div class="dstrip">${days.map(k => { const n = db('appts', x => x.date === k && x.status !== 'cancelled').length; const closed = kdate(k).getDay() === 0; return `<button class="${S.agDate === k ? 'on' : ''}" data-agdate="${k}"><span class="n">${closed ? '—' : n}</span><small>${k === TK ? t('Hoy', 'Today') : fmtDay(k, { weekday: 'long' })}</small><b>${fmtDay(k, { day: 'numeric', month: 'short' })}</b></button>`; }).join('')}</div>`;
  let grid;
  if (!bs.length) grid = `<div class="empty">${ic('user', 28)}<b>${t('Todavía no hay barberos', 'No barbers yet', 'Aún no hay barberos')}</b>${t('Sumalos desde el asistente para ver la agenda.', 'Add them from the assistant to see the schedule.', 'Añádelos desde el asistente para ver la agenda.')}</div>`;
  else if (kdate(S.agDate).getDay() === 0) grid = `<div class="empty">${ic('cal', 28)}<b>${t('Domingo: cerrado', 'Sunday: closed')}</b></div>`;
  else {
    const times = []; for (let m = 600; m < 1200; m += 30) times.push(m);
    const cols = bs.map(b => {
      const items = list.filter(x => x.barberId === b.id).map(x => {
        const s = svcOf(x.serviceId); const c = clientOf(x.clientId);
        return `<div class="appt ${x.status} ${x.id === S.lastBooked ? 'new' : ''}" data-new="${t('nuevo', 'new')}" draggable="${x.status === 'confirmed'}" data-appt="${x.id}" style="--c:${b.color};top:${(x.start - 600) / 30 * ROW + 2}px;height:${s.dur / 30 * ROW - 4}px" tabindex="0" role="button" aria-label="${hm(x.start)} ${esc(c.name)}"><b>${hm(x.start)} · ${esc(c.name)}</b><span>${esc(L(s.name))}${x.src === 'online' ? ' · online' : ''}</span></div>`;
      }).join('');
      const blk = S.blocks.filter(x => x.barberId === b.id && x.date === S.agDate).map(x => `<div class="blocked" style="top:${(x.start - 600) / 30 * ROW + 2}px;height:${(x.end - x.start) / 30 * ROW - 4}px">${ic('ban', 12)} ${esc(x.reason || t('Bloqueado', 'Blocked'))}</div>`).join('');
      const nl = S.agDate === TK && nowMin() > 600 && nowMin() < 1200 ? `<div class="nowline" style="top:${(nowMin() - 600) / 30 * ROW}px"></div>` : '';
      return `<div class="ag-col" data-col="${b.id}" style="height:${times.length * ROW}px">${blk}${items}${nl}</div>`;
    }).join('');
    grid = `<div class="agenda" style="grid-template-columns:58px repeat(${bs.length},minmax(150px,1fr))">
      <div class="ag-corner"></div>${bs.map(b => `<div class="ag-hcell"><span class="avatar" style="background:${b.color}">${initials(b.name)}</span><div>${esc(b.name)}<small>${list.filter(x => x.barberId === b.id).length} ${t('turnos', 'bookings', 'citas')}</small></div></div>`).join('')}
      <div class="ag-times">${times.map(m => `<div>${hm(m)}</div>`).join('')}</div>${cols}</div>
      <div class="legend"><span><i style="background:var(--p)"></i>${t('Confirmado', 'Confirmed')}</span><span><i style="background:var(--p);opacity:.5"></i>${t('Completado', 'Completed')}</span><span><i style="background:#e05a5a"></i>${t('No vino', 'No-show')}</span><span><i style="background:repeating-linear-gradient(135deg,#888 0 3px,transparent 3px 6px)"></i>${t('Bloqueado', 'Blocked')}</span><span>· ${t('Arrastrá un turno para reprogramarlo', 'Drag a booking to reschedule it', 'Arrastra una cita para cambiarla')}</span></div>`;
  }
  return `<div class="fade-in"><div class="sec-title"><div><div class="eyebrow">${t('Panel admin', 'Admin panel')} · ${esc(sh.name)}</div><h1 class="h-disp" style="margin-top:6px">${t('Agenda', 'Schedule')}</h1></div>
    <button class="btn" data-view="book">${ic('plus', 15)} ${t('Nuevo turno online', 'New online booking', 'Nueva cita online')}</button></div>
    ${onbHtml}${bs.length && ss.length ? kpis + strip : ''}${grid}</div>`;
}
function apptModal(id) {
  const a = S.appts.find(x => x.id === id); if (!a || a.shopId !== S.cur) return;
  const s = svcOf(a.serviceId); const c = clientOf(a.clientId); const b = barberOf(a.barberId); const sh = shop();
  const pays = sh.country === 'ES' ? [['cash', 'Efectivo', 'Cash'], ['card', 'Tarjeta', 'Card'], ['bizum', 'Bizum', 'Bizum']] : [['cash', 'Efectivo', 'Cash'], ['transfer', 'Transferencia', 'Bank transfer'], ['mp', 'Mercado Pago', 'Mercado Pago']];
  const st = { confirmed: ['p', t('Confirmado', 'Confirmed')], completed: ['ok', t('Completado', 'Completed')], noshow: ['bad', t('No vino', 'No-show')] }[a.status];
  const times = []; for (let m = 600; m + s.dur <= 1200; m += 30) times.push(m);
  modal(`<div class="row between"><h3>${esc(c.name)}</h3><span class="chip ${st[0]}">${st[1]}</span></div>
    <div class="muted" style="font-size:12px;font-family:var(--mono)">${a.id} · ${a.src === 'online' ? t('reserva online', 'online booking') : t('cargado en el panel', 'added from panel')}</div>
    <div class="kv"><span>${t('Servicio', 'Service')}</span><b>${esc(L(s.name))} · ${s.dur} min</b><span>${t('Precio', 'Price')}</span><b>${money(s.price)}</b><span>${t('Celular', 'Mobile', 'Móvil')}</span><b>${esc(c.phone)}</b><span>${t('Fidelidad', 'Loyalty')}</span><b>${c.balance} pts · ${c.stamps} ${t('sellos', 'stamps')}</b></div>
    ${a.status === 'confirmed' ? `
    <div class="grid2"><div class="field"><label>${t('Barbero', 'Barber')}</label><select class="inp" id="mBarber">${db('barbers').map(x => `<option value="${x.id}" ${x.id === b.id ? 'selected' : ''}>${esc(x.name)}</option>`).join('')}</select></div>
    <div class="field"><label>${t('Hora', 'Time')}</label><select class="inp" id="mTime">${times.map(m => `<option value="${m}" ${m === a.start ? 'selected' : ''}>${hm(m)}</option>`).join('')}</select></div></div>
    <div class="field" style="margin-top:12px"><label>${t('Medio de pago', 'Payment method')}</label><select class="inp" id="mPay">${pays.map(p => `<option value="${p[0]}">${LANG === 'en' ? p[2] : p[1]}</option>`).join('')}</select></div>
    <div class="err" id="mErr" style="margin-top:6px"></div>
    <div class="acts"><button class="btn btn-p" data-m="complete">${ic('check', 15)} ${t('Cobrar y completar', 'Charge & complete')}</button><button class="btn" data-m="move">${t('Reprogramar', 'Reschedule')}</button><button class="btn" data-m="noshow">${t('No vino', 'No-show')}</button><button class="btn btn-danger btn-ghost" data-m="cancel">${t('Cancelar', 'Cancel')}</button></div>`
    : `<div class="acts"><button class="btn" data-m="close">${t('Cerrar', 'Close')}</button></div>`}`);
  $('#modal').onclick = e => {
    if (e.target.id === 'modal') return closeModal();
    const m = e.target.closest('[data-m]'); if (!m) return;
    const act = m.dataset.m;
    if (act === 'close') return closeModal();
    if (act === 'move') {
      const nb = $('#mBarber').value, nt = +$('#mTime').value;
      if (busy(nb, a.date, nt, s.dur, a.id)) { $('#mErr').textContent = t('Ese horario está ocupado.', 'That slot is taken.'); return; }
      a.barberId = nb; a.start = nt;
      qlog('PATCH', `/api/admin/appointments/${a.id}`, 'appts', `update({ where: { id: "${a.id}" }, data: { barberId, start } })`, { set: `"barberId" = '${nb}', "start" = '${hm(nt)}'`, id: a.id }, 1, 'update');
      toast(t('Turno reprogramado', 'Booking rescheduled', 'Cita cambiada'));
    } else if (act === 'complete') {
      a.status = 'completed'; a.pay = $('#mPay').value;
      if (sh.loyalty) { c.earned += sh.perVisit; c.balance += sh.perVisit; c.stamps += 1; S.tx.push({ id: uid('tx'), shopId: sh.id, clientId: c.id, date: TK, pts: sh.perVisit, label: { es: 'Visita completada', en: 'Visit completed' } }); }
      qlog('PATCH', `/api/admin/appointments/${a.id}`, 'appts', `update({ where: { id: "${a.id}" }, data: { status: "COMPLETED" } })`, { set: `"status" = 'COMPLETED'`, id: a.id }, 1, 'update');
      toast(t('Cobrado', 'Charged') + ` · ${money(s.price)}${sh.loyalty ? ` · +${sh.perVisit} pts` : ''}`);
    } else if (act === 'noshow') { a.status = 'noshow'; toast(t('Marcado como ausente', 'Marked as no-show')); }
    else if (act === 'cancel') { a.status = 'cancelled'; toast(t('Turno cancelado · se liberó el horario', 'Booking cancelled · slot released', 'Cita cancelada · se liberó el horario')); }
    closeModal(); save(); renderAll(false, true);
  };
}

/* ═══ Vista: Portal del barbero ══════════════════════════════ */
function viewBarber() {
  const bs = db('barbers');
  if (!bs.length) return `<div class="empty fade-in">${ic('scis', 28)}<b>${t('Sin barberos todavía', 'No barbers yet', 'Aún sin barberos')}</b><button class="btn" data-view="agenda" style="margin-top:10px">${t('Ir al asistente', 'Go to the assistant')}</button></div>`;
  if (!bs.some(b => b.id === S.barberId)) S.barberId = bs[0].id;
  const b = barberOf(S.barberId);
  const mine = db('appts', x => x.barberId === b.id && x.date === TK && x.status !== 'cancelled').sort((x, y) => x.start - y.start);
  qlog('GET', '/api/barber/today', 'appts', `findMany({ where: { barberId: session.barberId, date: "${TK}" } })`, [`"barberId" = '${b.id}'`, `"date" = '${TK}'`], mine.length);
  const done = mine.filter(x => x.status === 'completed');
  const seedN = 40 + (b.name.length * 7) % 30;
  const monthCuts = seedN + done.length;
  const avg = db('services').reduce((s, x) => s + x.price, 0) / Math.max(1, db('services').length);
  const billed = monthCuts * avg; const goal = 110;
  const blocks = S.blocks.filter(x => x.barberId === b.id);
  const dayOpts = []; for (let i = 0; i < 7; i++) { const d = addDays(TODAY, i); if (d.getDay() !== 0) dayOpts.push(dkey(d)); }
  const tOpts = sel => { let o = ''; for (let m = 600; m <= 1200; m += 30) o += `<option value="${m}" ${m === sel ? 'selected' : ''}>${hm(m)}</option>`; return o; };
  return `<div class="fade-in"><div class="sec-title"><div><div class="eyebrow">/barber · ${t('rol STAFF', 'STAFF role')}</div><h1 class="h-disp" style="margin-top:6px">${t('Hola', 'Hi')}, ${esc(b.name)}</h1><p>${t('Tu día, tus números y tus bloqueos. Solo ves lo tuyo.', 'Your day, your numbers and your blocks. You only see your own.', 'Tu día, tus números y tus bloqueos. Solo ves lo tuyo.')}</p></div></div>
    <div class="who" role="group" aria-label="${t('Ingresar como', 'Sign in as')}">${bs.map(x => `<button class="${x.id === b.id ? 'on' : ''}" data-barberid="${x.id}"><span class="avatar" style="background:${x.color}">${initials(x.name)}</span>${esc(x.name)}</button>`).join('')}</div>
    <div class="bp">
      <div class="card"><div class="row between" style="margin-bottom:12px"><b style="font-size:16px">${t('Tu día', 'Your day')} · ${fmtDay(TK, { weekday: 'long', day: 'numeric', month: 'long' })}</b><span class="chip p">${mine.length - done.length} ${mine.length - done.length === 1 ? t('pendiente', 'pending') : t('pendientes', 'pending')}</span></div>
        <div class="tl">${mine.length ? mine.map(x => { const s = svcOf(x.serviceId); const c = clientOf(x.clientId); return `<div class="tl-item ${x.status}"><div class="t">${hm(x.start)}<small>${s.dur} min</small></div><div><b>${esc(c.name)}</b><span class="muted" style="font-size:12.5px">${esc(L(s.name))}${x.id === S.lastBooked ? ` · <span class="chip p">${t('recién reservado', 'just booked')}</span>` : ''}</span></div>
          <div class="acts">${x.status === 'confirmed' ? `<button class="btn btn-sm btn-p" data-bdone="${x.id}">${ic('check', 13)} ${t('Terminar', 'Finish')}</button><button class="btn btn-sm" data-bns="${x.id}">${t('No vino', 'No-show')}</button>` : `<span class="chip ${x.status === 'completed' ? 'ok' : 'bad'}">${x.status === 'completed' ? t('Hecho', 'Done') : t('No vino', 'No-show')}</span>`}</div></div>`; }).join('') : `<div class="empty">${ic('cal', 24)}<b>${t('Hoy no tenés turnos', 'No bookings today', 'Hoy no tienes citas')}</b></div>`}</div></div>
      <div style="display:grid;gap:16px">
        <div class="card"><b style="font-size:15px">${t('Tus números del mes', 'Your month so far')}</b>
          <div class="stat3"><div><small>${t('Cortes', 'Cuts')}</small><b>${monthCuts}</b></div><div><small>${t('Facturado', 'Billed')}</small><b>${money(Math.round(billed / 100) * 100)}</b></div><div><small>${t('Comisión 50 %', '50% commission')}</small><b>${money(Math.round(billed / 200) * 100)}</b></div></div>
          <div class="row between" style="font-size:12.5px;margin-bottom:6px"><span class="muted">${t('Meta del mes', 'Monthly goal')}: ${goal} ${t('cortes', 'cuts')}</span><b>${Math.round(monthCuts / goal * 100)} %</b></div><div class="bar"><i style="width:${Math.min(100, monthCuts / goal * 100)}%"></i></div></div>
        <div class="card"><b style="font-size:15px">${t('Bloquear horario', 'Block time')}</b><p class="muted" style="margin:4px 0 12px;font-size:12.5px">${t('Desaparece al instante de la reserva online y aparece en la agenda.', 'Instantly removed from online booking and shown on the schedule.', 'Desaparece al instante de la reserva online y aparece en la agenda.')}</p>
          <div class="grid2" style="gap:10px"><div class="field"><label>${t('Día', 'Day')}</label><select class="inp" id="blDay">${dayOpts.map(k => `<option value="${k}">${fmtDay(k)}</option>`).join('')}</select></div><div class="field"><label>${t('Motivo', 'Reason')}</label><input class="inp" id="blReason" value="${t('Trámite', 'Errand', 'Gestión')}"></div>
          <div class="field"><label>${t('Desde', 'From')}</label><select class="inp" id="blFrom">${tOpts(840)}</select></div><div class="field"><label>${t('Hasta', 'To')}</label><select class="inp" id="blTo">${tOpts(900)}</select></div></div>
          <div class="err" id="blErr" style="margin-top:6px"></div>
          <button class="btn btn-p" id="blAdd" style="margin-top:10px;width:100%">${ic('ban', 15)} ${t('Bloquear', 'Block')}</button>
          ${blocks.length ? `<div class="blk-list">${blocks.map(x => `<div>${ic('ban', 13)} ${fmtDay(x.date)} · ${hm(x.start)}–${hm(x.end)} · ${esc(x.reason)}<button class="btn btn-sm btn-ghost" data-unblock="${x.id}" aria-label="${t('Quitar', 'Remove')}">${ic('x', 13)}</button></div>`).join('')}</div>` : ''}</div>
        <button class="btn" data-view="loyalty" data-autoscan="1">${ic('qr', 16)} ${t('Escanear QR de fidelidad', 'Scan loyalty QR')}</button>
      </div></div></div>`;
}

/* ═══ Vista: Fidelidad ═══════════════════════════════════════ */
const tierOf = earned => [...TIERS].reverse().find(x => earned >= x.min);
const nextTier = earned => TIERS.find(x => x.min > earned);
let scanning = false;
function viewLoyalty() {
  const sh = shop();
  if (!sh.loyalty) {
    return `<div class="fade-in"><div class="sec-title"><div><div class="eyebrow">${t('Fidelidad', 'Loyalty')} · ${esc(sh.name)}</div><h1 class="h-disp" style="margin-top:6px">${t('Club de fidelidad', 'Loyalty club')}</h1></div></div>
      <div class="empty" style="padding:56px 20px">${ic('gift', 34)}<b>${t('Esta barbería tiene la fidelidad apagada', 'This shop has loyalty turned off')}</b><p style="margin:0 0 16px;max-width:460px">${t('Es un switch por tienda (Shop.loyaltyEnabled): cada barbería decide si usa puntos, niveles y tarjeta de sellos.', 'It is a per-shop switch (Shop.loyaltyEnabled): each shop decides whether it uses points, tiers and a stamp card.', 'Es un interruptor por tienda (Shop.loyaltyEnabled): cada barbería decide si usa puntos, niveles y tarjeta de sellos.')}</p><button class="btn btn-p" id="loyOn">${t('Activar fidelidad en esta tienda', 'Turn on loyalty for this shop')}</button></div></div>`;
  }
  const cs = db('clients');
  if (!cs.length) return `<div class="empty fade-in">${ic('user', 28)}<b>${t('Todavía no hay clientes', 'No customers yet', 'Aún no hay clientes')}</b>${t('Se crean solos con la primera reserva.', 'They are created with their first booking.')}</div>`;
  if (!cs.some(c => c.id === S.loyClient)) S.loyClient = cs[0].id;
  const c = clientOf(S.loyClient); const tr = tierOf(c.earned); const nt = nextTier(c.earned);
  const rws = db('rewards'); const hist = db('tx', x => x.clientId === c.id).slice(-7).reverse();
  qlog('GET', '/api/client/loyalty', 'clients', `findUnique({ where: { id: session.clientId }, include: { loyaltyCard: true } })`, [`"id" = '${c.id}'`], 1);
  const card = tr.card;
  const stamps = card ? Array.from({ length: card }, (_, i) => i < Math.min(c.stamps, card) ? `<div class="st on">${ic('scis', 13)}</div>` : i === card - 1 ? `<div class="st gift">${ic('gift', 14)}</div>` : `<div class="st">${i + 1}</div>`).join('') : '';
  const full = card && c.stamps >= card;
  return `<div class="fade-in"><div class="sec-title"><div><div class="eyebrow">${t('Fidelidad', 'Loyalty')} · ${esc(sh.name)}</div><h1 class="h-disp" style="margin-top:6px">${t('Sellos, puntos y canje', 'Stamps, points & rewards')}</h1><p>${t('A la izquierda, lo que ve el cliente en su celular. A la derecha, el mostrador.', 'Left: what the customer sees on their phone. Right: the front desk.', 'A la izquierda, lo que ve el cliente en su móvil. A la derecha, el mostrador.')}</p></div>
    <div class="field" style="min-width:220px"><label for="loySel">${t('Ver como cliente', 'View as customer')}</label><select class="inp" id="loySel">${cs.map(x => `<option value="${x.id}" ${x.id === c.id ? 'selected' : ''}>${esc(x.name)} · ${L(tierOf(x.earned).name)}</option>`).join('')}</select></div></div>
    <div class="loy">
      <div class="phone"><div class="phone-in">
        <div class="row" style="margin-bottom:14px">${logo(sh, 30)}<b>${esc(sh.name)}</b><span class="muted" style="margin-left:auto;font-size:12px">/mi-cuenta</span></div>
        <div class="lc" style="--tier:${tr.color}"><div class="tier">${t('Nivel ' + L(tr.name), L(tr.name) + ' tier')}</div><div class="pts">${c.balance}<small>pts</small></div><div class="nm">${esc(c.name)}</div>
          ${nt ? `<div style="margin-top:12px;font-size:12px;opacity:.9">${t('Te faltan', 'You need', 'Te faltan')} ${nt.min - c.earned} pts ${t('para', 'for')} ${L(nt.name)}</div><div class="bar" style="background:rgba(255,255,255,.2);margin-top:6px"><i style="width:${(c.earned - tr.min) / (nt.min - tr.min) * 100}%;background:#fff"></i></div>` : `<div style="margin-top:12px;font-size:12px">${t('Nivel máximo', 'Top tier')}</div>`}</div>
        <div style="margin-top:16px"><div class="row between"><b>${t('Tarjeta de sellos', 'Stamp card')}</b>${card ? `<span class="muted" style="font-size:12px">${card} ${t('cortes = 1 gratis', 'cuts = 1 free')}</span>` : ''}</div>
          ${card ? `<div class="stamps">${stamps}</div>` : `<div class="note" style="margin-top:8px">${ic('lock', 14)}<span>${t('La tarjeta se desbloquea en nivel Plata (200 pts acumulados).', 'The card unlocks at Silver tier (200 accumulated pts).')}</span></div>`}</div>
        <div class="qr-box">${qrSvg(c.code, 150)}<small>${c.code}</small></div>
        <p class="muted center" style="font-size:12px;margin:8px 0 0">${t('Mostralo en el mostrador para sumar tu visita', 'Show it at the desk to log your visit', 'Enséñalo en el mostrador para sumar tu visita')}</p>
      </div></div>
      <div style="display:grid;gap:16px">
        <div class="card"><div class="row between"><b style="font-size:15px">${t('Mostrador · escaneo', 'Front desk · scan')}</b><span class="chip">+${sh.perVisit} pts ${t('por visita', 'per visit')}</span></div>
          <div class="scan ${scanning ? 'on' : ''}" id="scanBox" style="margin-top:12px"><div class="frame">${scanning ? '' : `<div style="position:absolute;inset:14px;opacity:.25">${qrSvg(c.code, 92)}</div>`}</div><div class="line"></div><div class="msg">${scanning ? t('Leyendo QR…', 'Reading QR…') : t('Cámara lista', 'Camera ready')}</div></div>
          <div class="row wrap"><button class="btn btn-p" id="scanBtn" ${scanning ? 'disabled' : ''}>${ic('qr', 15)} ${t('Escanear QR de', 'Scan QR of', 'Escanear QR de')} ${esc(c.name.split(' ')[0])}</button>
          <button class="btn" id="redeemCard" ${full ? '' : 'disabled'}>${ic('gift', 15)} ${t('Canjear corte gratis', 'Redeem free cut')}</button></div></div>
        <div class="card"><b style="font-size:15px">${t('Premios por puntos', 'Point rewards')}</b><p class="muted" style="font-size:12.5px;margin:4px 0 12px">${t('Canjear descuenta del saldo, pero nunca baja de nivel: el nivel usa los puntos acumulados.', 'Redeeming spends the balance but never drops a tier: tiers use accumulated points.')}</p>
          ${rws.map(r => `<div class="rw">${ic('gift', 18)}<div><b>${esc(L(r.name))}</b></div><span class="cost">${r.cost} pts</span><button class="btn btn-sm act" data-redeem="${r.id}" ${c.balance >= r.cost ? '' : 'disabled'}>${t('Canjear', 'Redeem')}</button></div>`).join('')}</div>
        <div class="grid2" style="align-items:start">
          <div class="card"><b>${t('Movimientos', 'Activity')}</b><div class="hist" style="margin-top:8px">${hist.length ? hist.map(h => `<div><span class="muted">${fmtDay(h.date, { day: 'numeric', month: 'short' })}</span><span>${esc(L(h.label))}</span><span class="pl" style="color:${h.pts > 0 ? '#5bd08f' : 'var(--mut)'}">${h.pts > 0 ? '+' : ''}${h.pts}</span></div>`).join('') : `<span class="muted">${t('Sin movimientos todavía', 'No activity yet', 'Sin movimientos aún')}</span>`}</div></div>
          <div class="card"><div class="row between"><b>${t('Niveles de esta tienda', 'This shop’s tiers')}</b><button class="switch on" id="loyOff" aria-label="${t('Fidelidad activa', 'Loyalty on')}" title="${t('Apagar fidelidad', 'Turn loyalty off')}"></button></div>
            <table class="tiers" style="margin-top:6px"><tr><th>${t('Nivel', 'Tier')}</th><th>pts</th><th>${t('Tarjeta', 'Card')}</th></tr>${TIERS.map(x => `<tr><td><i style="background:${x.color}"></i>${L(x.name)}</td><td>${x.min}</td><td>${x.card ? `${x.card}→1` : '—'}</td></tr>`).join('')}</table></div>
        </div>
      </div></div></div>`;
}
function doScan(auto) {
  if (scanning) return; scanning = true; render();
  setTimeout(() => {
    scanning = false; const sh = shop(); const c = clientOf(S.loyClient); if (!c) return render();
    c.stamps += 1; c.earned += sh.perVisit; c.balance += sh.perVisit;
    S.tx.push({ id: uid('tx'), shopId: sh.id, clientId: c.id, date: TK, pts: sh.perVisit, label: { es: 'Visita (QR escaneado)', en: 'Visit (QR scanned)' } });
    QLOG = [];
    qlog('POST', `/api/barber/fidelidad/${c.code}`, 'tx', `create({ data: { clientId: "${c.id}", points: ${sh.perVisit} } })`, '"clientId", "points"', 1, 'insert');
    qlog('POST', `/api/barber/fidelidad/${c.code}`, 'clients', `findFirst({ where: { loyaltyCode: "${c.code}" } })`, [`"loyaltyCode" = '${c.code}'`], 1);
    save(); renderAll(false, true);
    toast(`${esc(c.name.split(' ')[0])}: +1 ${t('sello', 'stamp')} · +${sh.perVisit} pts`, 'qr');
  }, auto ? 1400 : 1200);
}

/* ═══ Vista: Alta self-serve ═════════════════════════════════ */
const RESERVED = ['www', 'admin', 'api', 'app', 'demo', 'plataforma', 'mail'];
const slugify = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 30);
let SU = { name: 'Filo Barbería', slug: 'filo-barberia', country: 'AR', tz: 'America/Argentina/Buenos_Aires', sw: 'blue', theme: 'dark', email: 'hola@ejemplo.com', plan: 'barberia', touched: false, log: null };
function slugState(sl) {
  if (!/^[a-z0-9](?:[a-z0-9-]{1,28}[a-z0-9])$/.test(sl)) return ['bad', t('Usá de 3 a 30 letras, números o guiones.', 'Use 3 to 30 letters, numbers or dashes.', 'Usa de 3 a 30 letras, números o guiones.')];
  if (RESERVED.includes(sl)) return ['bad', t('Subdominio reservado por la plataforma.', 'Subdomain reserved by the platform.')];
  if (S.shops.some(s => s.slug === sl)) return ['bad', t('Ya existe una barbería con ese subdominio.', 'A shop with that subdomain already exists.')];
  return ['ok', t('Disponible', 'Available')];
}
function suBrand() {
  const sw = SWATCHES.find(x => x.id === SU.sw);
  return SU.theme === 'dark' ? { bg: '#101216', sf: '#191c22', sf2: '#232730', p: sw.p, a: sw.a, tx: '#f2f3f5', mut: '#959aa5', bd: 'rgba(255,255,255,.09)', pfg: sw.pfg, font: 'inter', light: false }
    : { bg: '#f7f7f5', sf: '#ffffff', sf2: '#eeeee9', p: sw.p, a: sw.p, tx: '#16171a', mut: '#6b6f78', bd: 'rgba(0,0,0,.1)', pfg: sw.pfg, font: 'inter', light: true };
}
function previewHtml() {
  const b = suBrand(); const fake = { name: SU.name || '—', mark: 'init', brand: b };
  return `<div class="browser"><div class="bar-t"><i></i><i></i><i></i><span>https://${esc(SU.slug || '…')}.${BASE}</span></div>
    <div class="pv" style="background:${b.bg};color:${b.tx}">${logo(fake, 44)}<div class="pv-h">${esc(SU.name || t('Tu barbería', 'Your shop'))}</div><div style="color:${b.mut};font-size:13px">${t('Reservá tu turno online en menos de un minuto.', 'Book online in under a minute.', 'Pide tu cita online en menos de un minuto.')}</div>
      <span class="pv-btn" style="background:${b.p};color:${b.pfg}">${t('Reservar turno', 'Book now', 'Pedir cita')}</span>
      <div class="pv-cards">${[0, 1, 2].map(() => `<div style="background:${b.sf};border:1px solid ${b.bd}"></div>`).join('')}</div>
      <div style="margin-top:14px;font-size:11.5px;color:${b.mut};font-family:var(--mono)">${SU.country} · ${SU.tz} · ${SU.country === 'ES' ? 'EUR · cita · Bizum' : 'ARS · turno · Mercado Pago'}</div></div></div>`;
}
function viewSignup() {
  const [st, msg] = slugState(SU.slug);
  const tzs = SU.country === 'ES' ? [['Europe/Madrid', t('Península y Baleares', 'Mainland & Balearics')], ['Atlantic/Canary', t('Canarias', 'Canary Islands')]] : [['America/Argentina/Buenos_Aires', 'Buenos Aires (GMT-3)']];
  const plans = [['inicial', t('Inicial', 'Starter'), t('1 barbero', '1 barber')], ['barberia', t('Barbería', 'Shop'), t('hasta 5', 'up to 5')], ['premium', 'Premium', t('sin límite', 'unlimited')]];
  return `<div class="su fade-in">
    <div>
      <div class="eyebrow">${BASE}/crear</div>
      <h1 class="h-disp" style="margin-top:8px">${t('Creá tu barbería en 2 minutos', 'Create your shop in 2 minutes')}</h1>
      <p class="lead">${t('Página de reservas con tu marca, panel admin, portal para tu equipo y fidelidad con QR, en tu propio subdominio.', 'A branded booking page, admin panel, team portal and QR loyalty, on your own subdomain.')}</p>
      <form class="card" id="suForm" style="display:grid;gap:14px" novalidate>
        <div class="field"><label for="suName">${t('Nombre de la barbería', 'Shop name')}</label><input class="inp" id="suName" value="${esc(SU.name)}" maxlength="40" autocomplete="off"></div>
        <div class="field"><label for="suSlug">${t('Subdominio', 'Subdomain')}</label><div class="sub-inp"><input id="suSlug" value="${esc(SU.slug)}" maxlength="30" autocomplete="off" spellcheck="false"><span>.${BASE}</span></div><div class="avail ${st}" id="suAvail">${st === 'ok' ? '✓ ' : '✗ '}${msg}</div></div>
        <div class="grid2"><div class="field"><label>${t('País', 'Country')}</label><div class="seg"><button type="button" data-country="AR" class="${SU.country === 'AR' ? 'on' : ''}">Argentina</button><button type="button" data-country="ES" class="${SU.country === 'ES' ? 'on' : ''}">${t('España', 'Spain')}</button></div></div>
          <div class="field"><label for="suTz">${t('Zona horaria', 'Time zone')}</label><select class="inp" id="suTz">${tzs.map(([v, l]) => `<option value="${v}" ${SU.tz === v ? 'selected' : ''}>${l}</option>`).join('')}</select></div></div>
        <div class="grid2"><div class="field"><label>${t('Color de marca', 'Brand color')}</label><div class="swatches">${SWATCHES.map(s => `<button type="button" class="sw ${SU.sw === s.id ? 'on' : ''}" data-sw="${s.id}" style="background:${s.p}" aria-label="${s.id}"></button>`).join('')}</div></div>
          <div class="field"><label>${t('Tema', 'Theme')}</label><div class="seg"><button type="button" data-theme="dark" class="${SU.theme === 'dark' ? 'on' : ''}">${t('Oscuro', 'Dark')}</button><button type="button" data-theme="light" class="${SU.theme === 'light' ? 'on' : ''}">${t('Claro', 'Light')}</button></div></div></div>
        <div class="field"><label for="suEmail">${t('Email del dueño', 'Owner email')}</label><input class="inp" id="suEmail" type="email" value="${esc(SU.email)}" autocomplete="off"></div>
        <div class="field"><label>Plan</label><div class="plans">${plans.map(([id, n, d]) => `<button type="button" class="plan ${SU.plan === id ? 'on' : ''}" data-plan="${id}"><b>${n}</b><small>${d}</small></button>`).join('')}</div></div>
        <div class="err" id="suErr"></div>
        <button class="btn btn-p" type="submit" style="height:44px" ${SU.log ? 'disabled' : ''}>${ic('bolt', 16)} ${t('Crear mi barbería', 'Create my shop')}</button>
        ${SU.log ? `<div class="prov" id="suLog"></div>` : ''}
      </form>
    </div>
    <div style="position:sticky;top:110px"><div class="eyebrow" style="margin-bottom:10px">${t('Vista previa en vivo', 'Live preview')}</div><div id="suPreview">${previewHtml()}</div>
      <div class="note" style="margin-top:14px">${ic('shield', 15)}<span>${t('La tienda nace DESPUBLICADA (maintenanceMode) y sin catálogo. Un asistente la guía hasta publicar. Cada dato nuevo nace con su shopId.', 'The shop is created UNPUBLISHED (maintenanceMode) with an empty catalog. An assistant guides the owner to publish. Every new row carries its shopId.')}</span></div></div>
  </div>`;
}
function createShop() {
  const [st] = slugState(SU.slug);
  const err = $('#suErr');
  if (SU.name.trim().length < 3) { err.textContent = t('Poné un nombre de al menos 3 letras.', 'Enter a name of at least 3 letters.', 'Pon un nombre de al menos 3 letras.'); return; }
  if (st !== 'ok') { err.textContent = t('Elegí un subdominio disponible.', 'Pick an available subdomain.', 'Elige un subdominio disponible.'); return; }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(SU.email)) { err.textContent = t('Revisá el email.', 'Check the email.'); return; }
  const id = 'shop_' + SU.slug.replace(/-/g, '_').slice(0, 14);
  const steps = [
    `POST /api/platform/shops  { slug: "${SU.slug}", country: "${SU.country}" }`,
    `✓ Shop ${id} ${t('creada', 'created')} · maintenanceMode = true`,
    `✓ ShopBranding · --brand-primary ${SWATCHES.find(s => s.id === SU.sw).p}`,
    `✓ seedShop(): 5 LoyaltyTier · ${t('horarios por defecto', 'default hours')}`,
    `✓ User ADMIN ${SU.email} · ${t('invitación de 7 días', '7-day invite')}`,
    `✓ ${t('Host', 'Host')} ${SU.slug}.${BASE} → ${id}`,
  ];
  SU.log = []; render();
  const box = () => $('#suLog');
  steps.forEach((s, i) => setTimeout(() => {
    SU.log.push(s); const b = box(); if (b) b.insertAdjacentHTML('beforeend', `<div class="${s.startsWith('✓') ? 'ok' : ''}">${esc(s)}</div>`);
    if (i === steps.length - 1) {
      const b2 = suBrand();
      S.shops.push({ id, slug: SU.slug, name: SU.name.trim(), mark: 'init', country: SU.country, tz: SU.tz, brand: b2, tagline: { es: SU.country === 'ES' ? 'Pide tu cita online en menos de un minuto.' : 'Reservá tu turno online en menos de un minuto.', en: 'Book online in under a minute.' }, loyalty: true, published: false, rating: '—', reviews: 0, perVisit: 50 });
      const rw = [[{ es: 'Bebida de cortesía', en: 'Complimentary drink' }, 100], [{ es: 'Corte gratis', en: 'Free haircut' }, 600]];
      rw.forEach(([name, cost]) => S.rewards.push({ id: uid('rw'), shopId: id, name, cost }));
      setTimeout(() => {
        S.cur = id; S.view = 'agenda'; S.bk = { step: 1 }; SU.log = null; SU.slug = ''; SU.name = '';
        save(); renderAll(true);
        toast(t('Barbería creada. Ahora estás en su panel: 0 turnos, 0 clientes.', 'Shop created. You are now in its panel: 0 bookings, 0 customers.', 'Barbería creada. Ahora estás en su panel: 0 citas, 0 clientes.'), 'store');
      }, 650);
    }
  }, 380 * (i + 1)));
}

/* ═══ Panel "Bajo el capó" ═══════════════════════════════════ */
const TESTS = [
  ['appointment.findMany solo devuelve turnos de la tienda', 'appointment.findMany only returns the shop’s bookings', 1],
  ['client.findMany no lista clientes de otra tienda', 'client.findMany never lists another shop’s customers', 1],
  ['appointment.findUnique con id ajeno → null', 'appointment.findUnique with a foreign id → null', 1],
  ['appointment.update con id ajeno → P2025', 'appointment.update with a foreign id → P2025', 1],
  ['appointment.delete con id ajeno → P2025', 'appointment.delete with a foreign id → P2025', 1],
  ['service.count cuenta solo la tienda', 'service.count only counts the shop', 1],
  ['caja: aggregate no suma otra tienda', 'cash register: aggregate never sums another shop', 1],
  ['loyaltyCard se scopea por client.shopId', 'loyaltyCard is scoped through client.shopId', 1],
  ['client.updateMany no toca otra tienda', 'client.updateMany never touches another shop', 1],
  ['create inyecta data.shopId', 'create injects data.shopId', 0],
  ['createMany inyecta shopId en cada fila', 'createMany injects shopId on every row', 0],
  ['upsert.create inyecta shopId', 'upsert.create injects shopId', 0],
  ['Shop por el cliente scopeado → throw', 'Shop through the scoped client → throw', 0],
  ['modelo sin clasificar → throw (fail-closed)', 'unclassified model → throw (fail-closed)', 0],
  ['$queryRaw excluido del tipo ScopedDb', '$queryRaw excluded from the ScopedDb type', 0],
  ['$transaction hereda la extensión', '$transaction inherits the extension', 0],
  ['uniques por tienda: mismo email en 2 tiendas', 'per-shop uniques: same email in 2 shops', 0],
  ['proxy: host desconocido → tienda-no-encontrada', 'proxy: unknown host → shop-not-found', 0],
  ['proxy: ADMIN de A no entra al /admin de B', 'proxy: ADMIN of A cannot open B’s /admin', 0],
  ['sesión de cliente de A no ve /mi-cuenta de B', 'customer session of A cannot see B’s /mi-cuenta', 0],
  ['branding: --brand-primary sale del host', 'branding: --brand-primary comes from the host', 0],
  ['guard de build: sin imports de @/lib/prisma', 'build guard: no @/lib/prisma imports', 0],
];
let testRun = null; let rawMode = false; let idor = null;
function renderHood() {
  const h = $('#hood'); if (!S.hood) { h.innerHTML = ''; return; }
  const sh = shop(); const other = S.shops.find(s => s.id !== sh.id && S.appts.some(a => a.shopId === s.id));
  const foreign = other && S.appts.find(a => a.shopId === other.id);
  const signup = S.view === 'signup';
  h.innerHTML = `<div class="row" style="margin-bottom:2px"><h3>${ic('db', 16)} ${t('Bajo el capó', 'Under the hood')}</h3><button class="hbtn hood-close" id="hoodClose" aria-label="${t('Cerrar', 'Close')}">${ic('x', 14)}</button></div>
    <p class="sub">${t('Lo que pasa en el servidor con cada pantalla.', 'What happens on the server for each screen.')}</p>
    <div class="hsec"><h4>${t('1 · Resolución del tenant', '1 · Tenant resolution')}</h4>
      ${signup ? `<div class="res-line"><span>${BASE}</span><span class="arr">→</span><b>${t('plataforma (sin tienda)', 'platform (no shop)')}</b></div><div class="code"><span class="c">// app/api/platform/* está en el allowlist del guard:\n// usa rawPrisma + requireSuperadmin()</span></div>`
        : `<div class="res-line"><span>${sh.slug}.${BASE}</span><span class="arr">→ proxy.ts →</span><b>${sh.id}</b></div>
      <div class="code"><span class="k">const</span> g = <span class="k">await</span> <span class="f">requireAdmin</span>();\n<span class="k">if</span> (!g.ok) <span class="k">return</span> g.res;\n<span class="k">const</span> { db, shop } = g; <span class="c">// db = scopedDb("${sh.id}")</span></div>`}</div>
    <div class="hsec"><h4>${t('2 · Queries de esta pantalla', '2 · Queries on this screen')}<span style="text-transform:none;letter-spacing:0">${QLOG.length}</span></h4>
      <div class="qlog">${QLOG.length ? QLOG.map(q => `<div class="qitem"><div class="route"><span class="m ${q.method === 'POST' ? 'post' : q.method === 'PATCH' ? 'patch' : ''}">${q.method}</span><span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(q.route)}</span><span class="rows">${q.rows} ${q.rows === 1 ? t('fila', 'row') : t('filas', 'rows')}</span></div><div class="code">${q.call}\n<span class="c">↓ Prisma $extends</span>\n${q.sql}</div></div>`).join('') : `<span style="color:var(--pl-mut);font-size:12px">${t('Esta pantalla no consulta la base.', 'This screen does not query the database.')}</span>`}</div></div>
    ${!signup && foreign ? `<div class="hsec"><h4>${t('3 · Intento de IDOR', '3 · IDOR attempt')}</h4>
      <p style="margin:0 0 8px;font-size:12.5px;color:var(--pl-mut)">${t('Pedir desde', 'Request from')} <b style="color:var(--pl-tx)">${esc(sh.name)}</b> ${t('un turno que es de', 'a booking that belongs to')} <b style="color:var(--pl-tx)">${esc(other.name)}</b>.</p>
      <button class="hbtn" id="idorBtn">${ic('shield', 14)} GET /api/admin/appointments/${foreign.id}</button>
      ${idor ? `<div class="code"><span class="f">db</span>.appointment.findUnique({ where: { id: "${foreign.id}" } })\n<span class="c">↓ extendedWhereUnique</span>\n<span class="k">WHERE</span> "id" = '${foreign.id}' <span class="k">AND</span> <mark>"shopId" = '${sh.id}'</mark>\n<span class="c">→ null</span>  <span class="s">404 { error: "No encontrado" }</span></div>` : ''}</div>` : ''}
    <div class="hsec"><h4>${t('4 · Tests de aislamiento (Vitest)', '4 · Isolation tests (Vitest)')}</h4>
      <div class="row between wrap" style="gap:8px"><label class="tog"><button class="switch ${rawMode ? 'on' : ''}" id="rawTog" aria-pressed="${rawMode}"></button>${t('Simular sin scopedDb (prisma crudo)', 'Simulate without scopedDb (raw prisma)')}</label>
      <button class="hbtn gold" id="runTests">${ic('play', 13)} ${t('Correr 22 tests', 'Run 22 tests')}</button></div>
      ${testRun ? `<div class="tests" id="testList">${testRun.done.map(i => { const x = TESTS[i]; const fail = testRun.raw && x[2]; return `<div><span class="${fail ? 'x' : 'p'}">${fail ? '✗' : '✓'}</span><span>${esc(LANG === 'en' ? x[1] : x[0])}</span></div>`; }).join('')}</div>
      ${testRun.done.length === TESTS.length ? (testRun.raw ? `<div class="tsum bad">${t('9 de 22 fallan: se filtran datos entre tiendas.', '9 of 22 fail: data leaks across shops.')}</div>` : `<div class="tsum ok">22 / 22 ${t('pasan · ninguna tienda ve datos de otra', 'pass · no shop sees another shop’s data')}</div>`) : ''}` : ''}</div>
    <div class="hsec"><h4>${t('5 · Guard en el build', '5 · Build-time guard')}</h4><div class="code"><span class="c">$ npm run build</span>\n> node scripts/check-tenant-scope.mjs\n<span class="s">✓ 0 imports de @/lib/prisma fuera del allowlist</span></div></div>`;
}
function runTests() {
  testRun = { raw: rawMode, done: [] }; renderHood();
  TESTS.forEach((_, i) => setTimeout(() => {
    if (!testRun) return; testRun.done.push(i); renderHood();
    const l = $('#testList'); if (l) l.scrollTop = l.scrollHeight;
  }, (RM ? 10 : 70) * (i + 1)));
}

/* ═══ Render ═════════════════════════════════════════════════ */
function render() {
  QLOG = QLOG.filter(q => q.method !== 'GET');
  const v = $('#view'); applyTheme();
  const html = { book: viewBook, agenda: viewAgenda, barber: viewBarber, loyalty: viewLoyalty, signup: viewSignup }[S.view]();
  v.innerHTML = html;
  $('#urlbar').innerHTML = urlFor();
  renderHood();
  if (S.view === 'agenda') bindAgenda();
}
function renderAll(scrollTop, keepLog) {
  if (!keepLog) QLOG = QLOG.filter(q => q.method !== 'GET');
  $('#app').classList.toggle('hood-open', !!S.hood);
  renderHeader(); render();
  if (scrollTop) window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
}
function bindAgenda() {
  const nw = $('.appt.new'); if (nw) setTimeout(() => nw.scrollIntoView({ block: 'nearest', behavior: RM ? 'auto' : 'smooth' }), 60);
  let dragId = null;
  $$('.appt[draggable="true"]').forEach(el => {
    el.addEventListener('dragstart', e => { dragId = el.dataset.appt; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragId); });
    el.addEventListener('dragend', () => { el.classList.remove('dragging'); $$('.ag-col').forEach(c => c.classList.remove('drop')); });
  });
  $$('.ag-col').forEach(col => {
    col.addEventListener('dragover', e => { if (dragId) { e.preventDefault(); col.classList.add('drop'); } });
    col.addEventListener('dragleave', () => col.classList.remove('drop'));
    col.addEventListener('drop', e => {
      e.preventDefault(); col.classList.remove('drop'); if (!dragId) return;
      const a = S.appts.find(x => x.id === dragId); const s = svcOf(a.serviceId);
      const y = e.clientY - col.getBoundingClientRect().top;
      const start = Math.max(600, Math.min(1200 - s.dur, 600 + Math.round(y / ROW - 0.3) * 30));
      const bId = col.dataset.col;
      if (busy(bId, a.date, start, s.dur, a.id)) { toast(t('Ese horario está ocupado', 'That slot is taken'), 'x'); return; }
      a.barberId = bId; a.start = start;
      QLOG = [];
      qlog('PATCH', `/api/admin/appointments/${a.id}`, 'appts', `update({ where: { id: "${a.id}" }, data: { barberId: "${bId}", start: "${hm(start)}" } })`, { set: `"barberId" = '${bId}', "start" = '${hm(start)}'`, id: a.id }, 1, 'update');
      save(); render(); toast(`${t('Reprogramado a las', 'Moved to', 'Cambiada a las')} ${hm(start)} · ${esc(barberOf(bId).name)}`, 'clock');
      dragId = null;
    });
  });
}

/* ═══ Eventos ════════════════════════════════════════════════ */
document.addEventListener('click', e => {
  const tg = e.target;
  if (tg.closest('#tenantBtn')) { tenantOpen = !tenantOpen; renderHeader(); return; }
  if (tenantOpen && !tg.closest('.tenant')) closeTenant();
  const shopBtn = tg.closest('[data-shop]');
  if (shopBtn) {
    const prev = shop().name; S.cur = shopBtn.dataset.shop; tenantOpen = false; idor = null; testRun = null; S.bk = { step: 1 }; S.loyClient = null; S.barberId = null;
    if (S.view === 'signup') S.view = 'agenda';
    QLOG = []; save(); renderAll(true);
    toast(`${t('Tenant', 'Tenant')}: ${esc(prev)} → ${esc(shop().name)} · ${t('solo sus datos', 'its data only')}`, 'store');
    return;
  }
  const go = tg.closest('[data-go]'); if (go) { tenantOpen = false; S.view = go.dataset.go; save(); renderAll(true); return; }
  const vb = tg.closest('[data-view]');
  if (vb) { S.view = vb.dataset.view; if (S.view === 'book' && S.bk.step === 5) S.bk = { step: 1 }; save(); renderAll(true); if (vb.dataset.autoscan) setTimeout(() => doScan(true), 350); return; }
  const lb = tg.closest('[data-lang]');
  if (lb) { const u = new URL(location.href); if (lb.dataset.lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); location.href = u.toString(); return; }
  if (tg.closest('#resetBtn')) { store.clear(); S = seedState(); SU = { name: 'Filo Barbería', slug: 'filo-barberia', country: 'AR', tz: 'America/Argentina/Buenos_Aires', sw: 'blue', theme: 'dark', email: 'hola@ejemplo.com', plan: 'barberia', log: null }; QLOG = []; testRun = null; idor = null; save(); renderAll(true); toast(t('Demo reiniciada', 'Demo reset')); return; }
  if (tg.closest('#hoodBtn')) { S.hood = !S.hood; save(); renderAll(); return; }
  if (tg.closest('#hoodClose')) { S.hood = false; save(); renderAll(); return; }
  if (tg.closest('#idorBtn')) { idor = true; renderHood(); return; }
  if (tg.closest('#rawTog')) { rawMode = !rawMode; testRun = null; renderHood(); return; }
  if (tg.closest('#runTests')) { runTests(); return; }
  // booking
  const bk = S.bk;
  const svc = tg.closest('[data-svc]'); if (svc) { bk.svc = svc.dataset.svc; bk.step = 2; bk.time = null; save(); render(); return; }
  const brb = tg.closest('[data-barber]'); if (brb) { bk.barber = brb.dataset.barber; bk.step = 3; bk.time = null; bk.date = null; save(); render(); return; }
  const dt = tg.closest('[data-date]'); if (dt && !dt.disabled) { bk.date = dt.dataset.date; bk.time = null; save(); render(); return; }
  const tm = tg.closest('[data-time]'); if (tm && !tm.disabled) { bk.time = +tm.dataset.time; bk.step = 4; save(); render(); return; }
  if (tg.closest('#bkBack')) { bk.step = Math.max(1, bk.step - 1); save(); render(); return; }
  if (tg.closest('#bkConfirm')) { confirmBooking(); return; }
  if (tg.closest('#bkAgain')) { S.bk = { step: 1 }; save(); render(); return; }
  const ga = tg.closest('[data-goagenda]'); if (ga) { S.view = 'agenda'; S.agDate = ga.dataset.goagenda; save(); renderAll(true); return; }
  // agenda
  const ad = tg.closest('[data-agdate]'); if (ad) { S.agDate = ad.dataset.agdate; save(); render(); return; }
  const ap = tg.closest('[data-appt]'); if (ap) { apptModal(ap.dataset.appt); return; }
  const onb = tg.closest('[data-onb]');
  if (onb) {
    const sh = shop(); const k = onb.dataset.onb;
    if (k === 'svc') {
      const es = sh.country === 'ES';
      [['Corte', 'Haircut', 30, es ? 16 : 11000], ['Barba', 'Beard', 30, es ? 11 : 8000], ['Corte + barba', 'Cut + beard', 60, es ? 24 : 17000]].forEach(([a1, a2, d, p]) => S.services.push({ id: uid('svc'), shopId: sh.id, name: { es: a1, en: a2 }, dur: d, price: p, desc: { es: 'Servicio de ejemplo', en: 'Sample service' } }));
      QLOG = []; qlog('POST', '/api/admin/services', 'services', 'createMany({ data: [3 servicios] })', '"name", "duration", "price"', 3, 'insert');
    } else if (k === 'barber') {
      const n = ($('#onbBarber').value || '').trim(); if (n.length < 2) return;
      S.barbers.push({ id: uid('brb'), shopId: sh.id, name: n, color: '#7cc4ff', spec: { es: 'Corte y barba', en: 'Cuts & beards' } });
      QLOG = []; qlog('POST', '/api/admin/barbers', 'barbers', `create({ data: { name: "${esc(n)}" } })`, '"name"', 1, 'insert');
    } else if (k === 'publish') {
      sh.published = true; QLOG = [];
      toast(t('¡Página publicada! Ya podés recibir reservas.', 'Page published! You can take bookings now.', '¡Página publicada! Ya puedes recibir citas.'), 'store');
    }
    save(); render(); return;
  }
  // barber portal
  const bi = tg.closest('[data-barberid]'); if (bi) { S.barberId = bi.dataset.barberid; save(); render(); return; }
  const bd = tg.closest('[data-bdone]') || tg.closest('[data-bns]');
  if (bd) {
    const a = S.appts.find(x => x.id === (bd.dataset.bdone || bd.dataset.bns)); const sh = shop();
    if (bd.dataset.bdone) { a.status = 'completed'; const c = clientOf(a.clientId); if (sh.loyalty) { c.earned += sh.perVisit; c.balance += sh.perVisit; c.stamps += 1; S.tx.push({ id: uid('tx'), shopId: sh.id, clientId: c.id, date: TK, pts: sh.perVisit, label: { es: 'Visita completada', en: 'Visit completed' } }); } toast(t('Turno terminado', 'Booking finished', 'Cita terminada')); }
    else { a.status = 'noshow'; toast(t('Marcado como ausente', 'Marked as no-show')); }
    save(); render(); return;
  }
  if (tg.closest('#blAdd')) {
    const day = $('#blDay').value, from = +$('#blFrom').value, to = +$('#blTo').value, reason = $('#blReason').value.trim() || t('Bloqueado', 'Blocked');
    if (to <= from) { $('#blErr').textContent = t('«Hasta» tiene que ser después de «Desde».', '“To” must be after “From”.'); return; }
    const clash = S.appts.some(x => x.barberId === S.barberId && x.date === day && x.status === 'confirmed' && from < x.start + svcOf(x.serviceId).dur && x.start < to);
    if (clash) { $('#blErr').textContent = t('Tenés turnos en ese rango. Reprogramalos primero.', 'You have bookings in that range. Reschedule them first.', 'Tienes citas en ese rango. Cámbialas primero.'); return; }
    S.blocks.push({ id: uid('blk'), shopId: S.cur, barberId: S.barberId, date: day, start: from, end: to, reason });
    QLOG = []; qlog('POST', '/api/barber/blocked-slots', 'blocks', `create({ data: { date: "${day}", from: "${hm(from)}", to: "${hm(to)}" } })`, '"barberId", "date", "from", "to"', 1, 'insert');
    save(); render(); toast(t('Horario bloqueado', 'Time blocked')); return;
  }
  const ub = tg.closest('[data-unblock]'); if (ub) { S.blocks = S.blocks.filter(x => x.id !== ub.dataset.unblock); save(); render(); return; }
  // loyalty
  if (tg.closest('#scanBtn')) { doScan(); return; }
  if (tg.closest('#redeemCard')) {
    const c = clientOf(S.loyClient); const card = tierOf(c.earned).card; if (!card || c.stamps < card) return;
    c.stamps -= card; S.tx.push({ id: uid('tx'), shopId: S.cur, clientId: c.id, date: TK, pts: 0, label: { es: 'Canje: corte gratis (tarjeta)', en: 'Redeemed: free cut (card)' } });
    QLOG = []; qlog('POST', '/api/loyalty/redeem-card', 'tx', 'create({ data: { type: "CARD_REDEEM" } })', '"clientId", "type"', 1, 'insert');
    save(); render(); toast(t('Corte gratis canjeado · tarjeta reiniciada', 'Free cut redeemed · card reset'), 'gift'); return;
  }
  const rd = tg.closest('[data-redeem]');
  if (rd) {
    const c = clientOf(S.loyClient); const r = S.rewards.find(x => x.id === rd.dataset.redeem); if (c.balance < r.cost) return;
    c.balance -= r.cost; S.tx.push({ id: uid('tx'), shopId: S.cur, clientId: c.id, date: TK, pts: -r.cost, label: { es: 'Canje: ' + r.name.es.toLowerCase(), en: 'Redeemed: ' + r.name.en.toLowerCase() } });
    QLOG = []; qlog('POST', '/api/loyalty/redeem', 'tx', `create({ data: { rewardId: "${r.id}", points: -${r.cost} } })`, '"clientId", "rewardId", "points"', 1, 'insert');
    save(); render(); toast(`${t('Canjeado', 'Redeemed')}: ${esc(L(r.name))} · −${r.cost} pts`, 'gift'); return;
  }
  if (tg.closest('#loyOn')) { shop().loyalty = true; save(); render(); toast(t('Fidelidad activada para', 'Loyalty turned on for') + ' ' + esc(shop().name)); return; }
  if (tg.closest('#loyOff')) { shop().loyalty = false; save(); render(); return; }
  // signup
  const co = tg.closest('[data-country]'); if (co) { SU.country = co.dataset.country; SU.tz = SU.country === 'ES' ? 'Europe/Madrid' : 'America/Argentina/Buenos_Aires'; render(); return; }
  const sw = tg.closest('[data-sw]'); if (sw) { SU.sw = sw.dataset.sw; render(); return; }
  const th = tg.closest('[data-theme]'); if (th) { SU.theme = th.dataset.theme; render(); return; }
  const pl = tg.closest('[data-plan]'); if (pl) { SU.plan = pl.dataset.plan; render(); return; }
});
document.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.appt')) { e.preventDefault(); apptModal(e.target.dataset.appt); } });
document.addEventListener('input', e => {
  const id = e.target.id;
  if (id === 'suName') { SU.name = e.target.value; if (!SU.touched) { SU.slug = slugify(SU.name); $('#suSlug').value = SU.slug; } updSignup(); }
  else if (id === 'suSlug') { SU.touched = true; SU.slug = e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30); if (e.target.value !== SU.slug) e.target.value = SU.slug; updSignup(); }
  else if (id === 'suEmail') SU.email = e.target.value.trim();
});
document.addEventListener('change', e => {
  if (e.target.id === 'suTz') SU.tz = e.target.value;
  if (e.target.id === 'loySel') { S.loyClient = e.target.value; save(); render(); }
});
document.addEventListener('submit', e => { if (e.target.id === 'suForm') { e.preventDefault(); createShop(); } });
function updSignup() {
  const [st, msg] = slugState(SU.slug); const a = $('#suAvail'); if (a) { a.className = 'avail ' + st; a.textContent = (st === 'ok' ? '✓ ' : '✗ ') + msg; }
  const p = $('#suPreview'); if (p) p.innerHTML = previewHtml();
}

/* ═══ Init ═══════════════════════════════════════════════════ */
$('#stamp').textContent = t('Demo recreada · datos de ejemplo', 'Recreated demo · sample data');
renderAll();
})();
