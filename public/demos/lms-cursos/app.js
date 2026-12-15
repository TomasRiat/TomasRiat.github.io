/* Ámbar · demo recreada de una plataforma de cursos (LMS). Todo corre en el navegador: sin servidor ni pedidos externos. */
(() => {
'use strict';
const P = 'demo-lms-cursos-', VER = 4;
const EN = new URLSearchParams(location.search).get('lang') === 'en';
const t = (es, en) => EN ? en : es;
const L = x => Array.isArray(x) ? x[EN ? 1 : 0] : x;
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LOC = EN ? 'en-US' : 'es-AR';
const MIN = 6e4, HOUR = 36e5, DAY = 864e5;
const wait = ms => new Promise(r => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.min(ms, 60) : ms));
const rid = n => Array.from({ length: n }, () => '0123456789abcdef'[Math.random() * 16 | 0]).join('');
document.documentElement.lang = EN ? 'en' : 'es-AR';
document.title = t('Ámbar · Plataforma de cursos · Demo', 'Ámbar · Course platform · Demo');

/* ── SHA-256 + HMAC en JS puro (la firma del webhook se calcula de verdad) ── */
const K = [], H0 = [];
(() => { const isP = x => { for (let i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; };
  for (let n = 2, c = 0; c < 64; n++) if (isP(n)) { if (c < 8) H0.push((Math.pow(n, 1 / 2) % 1) * 4294967296 | 0); K.push((Math.pow(n, 1 / 3) % 1) * 4294967296 | 0); c++; } })();
const rr = (x, n) => (x >>> n) | (x << (32 - n));
function sha256(m) {
  const l = m.length, bl = ((l + 9 + 63) >> 6) << 6, b = new Uint8Array(bl);
  b.set(m); b[l] = 0x80;
  const dv = new DataView(b.buffer);
  dv.setUint32(bl - 4, (l * 8) >>> 0); dv.setUint32(bl - 8, Math.floor(l * 8 / 4294967296));
  const H = H0.slice(), w = new Int32Array(64);
  for (let o = 0; o < bl; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = dv.getInt32(o + i * 4);
    for (let i = 16; i < 64; i++) {
      const a = w[i - 15], c = w[i - 2];
      w[i] = (w[i - 16] + (rr(a, 7) ^ rr(a, 18) ^ (a >>> 3)) + w[i - 7] + (rr(c, 17) ^ rr(c, 19) ^ (c >>> 10))) | 0;
    }
    let [a, bb, c, d, e, f, g, h] = H;
    for (let i = 0; i < 64; i++) {
      const t1 = (h + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & f) ^ (~e & g)) + K[i] + w[i]) | 0;
      const t2 = ((rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & bb) ^ (a & c) ^ (bb & c))) | 0;
      h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = bb; bb = a; a = (t1 + t2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + bb) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  const out = new Uint8Array(32), odv = new DataView(out.buffer);
  H.forEach((x, i) => odv.setInt32(i * 4, x));
  return out;
}
const enc = s => new TextEncoder().encode(s);
const hex = u => Array.from(u, x => x.toString(16).padStart(2, '0')).join('');
function hmacHex(key, msg) {
  let k = enc(key); if (k.length > 64) k = sha256(k);
  const kp = new Uint8Array(64); kp.set(k);
  const ip = kp.map(x => x ^ 0x36), op = kp.map(x => x ^ 0x5c), mb = enc(msg);
  const inner = new Uint8Array(64 + mb.length); inner.set(ip); inner.set(mb, 64);
  const ih = sha256(inner), outer = new Uint8Array(96); outer.set(op); outer.set(ih, 64);
  return hex(sha256(outer));
}
const SECRET = 'whsec_demo_3f9a71c2e8b04d6a';
const sign = (ts, raw) => 'sha256=' + hmacHex(SECRET, ts + '.' + raw);

/* ── Iconos ── */
const IP = {
  play: '<path d="M7 5v14l12-7z" fill="currentColor" stroke="none"/>',
  pause: '<path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" stroke="none"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/>',
  cal: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.8-1.7-5-4-5.7"/>',
  book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7"/>',
  card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18M7 15h4"/>',
  refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="M8 16v-4M12 16V8M16 16v-6"/>',
  hook: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  video: '<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>',
  clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
  out: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3"/><path d="M10 8l-4 4 4 4M6 12h10"/>',
  eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  bolt: '<path d="M13 3L5 13h6l-1 8 8-10h-6z"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c0 1.5 2.7 3 6 3s6-1.5 6-3v-5"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>',
  spin: '<path d="M12 3a9 9 0 1 0 9 9"/>',
  note: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
  live: '<circle cx="12" cy="12" r="3" fill="currentColor"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
  dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'
};
const ic = (n, s = 16, cls = '') => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${cls ? ` class="${cls}"` : ''}>${IP[n]}</svg>`;
const logo = (s = 30, dark = false) => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><circle cx="16" cy="16" r="15" fill="${dark ? '#3b1f33' : 'rgba(255,255,255,.1)'}"/><circle cx="16" cy="18" r="7" fill="#f59e0b"/><path d="M5 22h22" stroke="#f472b6" stroke-width="2.5" stroke-linecap="round"/></svg>`;

/* ── Ilustraciones propias (SVG) ── */
function cover(id) {
  const o = '<svg viewBox="0 0 400 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">';
  if (id === 'c2') return o + `<rect width="400" height="240" fill="#9d174d"/>${[30, 58, 86, 114, 142].map((r, i) => `<circle cx="200" cy="124" r="${r}" fill="none" stroke="${i % 2 ? '#fde7f1' : '#fcd34d'}" stroke-opacity="${.55 - i * .09}" stroke-width="2"/>`).join('')}<circle cx="200" cy="124" r="16" fill="#f59e0b"/>${Array.from({ length: 10 }, (_, i) => { const a = i / 10 * Math.PI * 2; return `<circle cx="${(200 + Math.cos(a) * 86).toFixed(1)}" cy="${(124 + Math.sin(a) * 86).toFixed(1)}" r="7" fill="#fcd34d"/>`; }).join('')}</svg>`;
  if (id === 'c3') return o + `<rect width="400" height="240" fill="#fef3c7"/>${Array.from({ length: 9 }, (_, i) => `<path d="M0 ${30 + i * 24}H400" stroke="#f5d08a" stroke-width="1.5"/>`).join('')}<g transform="rotate(-8 190 130)"><rect x="110" y="40" width="170" height="190" rx="8" fill="#fffdfb" stroke="#e8c98f"/>${[70, 92, 114, 136, 158].map((y, i) => `<path d="M132 ${y}H${250 - i * 14}" stroke="#d9a8c2" stroke-width="5" stroke-linecap="round"/>`).join('')}</g><g transform="rotate(38 300 120)"><rect x="290" y="40" width="18" height="140" rx="5" fill="#3b1f33"/><path d="M290 180l9 22 9-22z" fill="#f59e0b"/></g><circle cx="64" cy="62" r="26" fill="#f472b6" opacity=".85"/></svg>`;
  return o + `<rect width="400" height="240" fill="#3b1f33"/><circle cx="270" cy="128" r="92" fill="none" stroke="#fcd34d" stroke-opacity=".22" stroke-width="2"/><circle cx="270" cy="128" r="60" fill="#f59e0b"/><path d="M0 170C80 140 140 200 220 170S340 140 400 160V240H0Z" fill="#db2777"/><path d="M0 198C90 176 160 226 250 198S360 180 400 192V240H0Z" fill="#f472b6"/><circle cx="70" cy="60" r="3" fill="#fcd34d"/><circle cx="120" cy="38" r="2" fill="#fde7f1"/><circle cx="160" cy="78" r="2" fill="#fde7f1"/></svg>`;
}
function stage(mi) {
  const p = [['#3b1f33', '#f59e0b', '#db2777'], ['#4a1d3a', '#fcd34d', '#f472b6'], ['#2b1d24', '#fb923c', '#be185d']][mi % 3];
  return `<svg class="bg" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="sg${mi}" cx=".5" cy=".5" r=".6"><stop offset="0" stop-color="${p[2]}" stop-opacity=".55"/><stop offset="1" stop-color="${p[0]}" stop-opacity="0"/></radialGradient></defs><rect width="640" height="360" fill="${p[0]}"/><rect width="640" height="360" fill="url(#sg${mi})"/><circle cx="320" cy="168" r="150" fill="none" stroke="${p[1]}" stroke-opacity=".12"/><circle cx="320" cy="168" r="110" fill="none" stroke="${p[1]}" stroke-opacity=".25"/><circle class="orb" cx="320" cy="168" r="68" fill="${p[1]}"/><path d="M0 290C120 260 220 310 330 285S540 255 640 275V360H0Z" fill="${p[2]}" opacity=".85"/><path d="M0 318C140 300 250 340 380 318S560 300 640 312V360H0Z" fill="#000" opacity=".25"/></svg>`;
}
const heroArt = () => `<svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="hg" cx=".55" cy=".42" r=".55"><stop offset="0" stop-color="#db2777" stop-opacity=".5"/><stop offset="1" stop-color="#3b1f33" stop-opacity="0"/></radialGradient><linearGradient id="hs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/></linearGradient></defs><rect width="600" height="600" fill="#3b1f33"/><rect width="600" height="600" fill="url(#hg)"/>${[210, 160, 120].map((r, i) => `<circle cx="330" cy="250" r="${r}" fill="none" stroke="#fcd34d" stroke-opacity="${.1 + i * .06}" stroke-width="2"/>`).join('')}<circle cx="330" cy="250" r="86" fill="url(#hs)"/>${[[80, 90], [140, 50], [470, 80], [520, 160], [60, 200], [210, 120], [540, 60]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${i % 3 ? 2 : 3}" fill="#fde7f1" opacity=".8"/>`).join('')}<path d="M0 380C100 330 190 400 300 370S480 320 600 350V600H0Z" fill="#9d174d"/><path d="M0 430C120 400 210 460 340 430S520 400 600 420V600H0Z" fill="#db2777"/><path d="M0 480C140 460 250 510 380 486S540 470 600 480V600H0Z" fill="#f472b6"/></svg>`;

/* ── Datos de ejemplo ── */
const CAPS = [
  ['Hoy trabajamos: {t}.', 'Today we work on: {t}.'],
  ['Buscá un lugar tranquilo y algo para anotar.', 'Find a quiet spot and something to write with.'],
  ['No hace falta hacerlo perfecto: alcanza con observar.', 'It doesn’t need to be perfect: noticing is enough.'],
  ['Respirá hondo y notá qué pasa en tu cuerpo.', 'Breathe deeply and notice what happens in your body.'],
  ['Anotá en el cuaderno lo que te haya resonado.', 'Write down in your workbook whatever resonated.'],
  ['En el próximo encuentro en vivo lo seguimos.', 'We’ll pick this up in the next live session.']
];
const les = (id, es, en, dur) => ({ id, title: [es, en], dur });
const pdf = (id, es, en, pages) => ({ id, title: [es, en], pages });
function seedCourses() {
  return [
    { id: 'c1', title: ['Gestión emocional en 6 encuentros', 'Emotional management in 6 sessions'],
      short: ['Reconocé lo que sentís, regulalo sin reprimirlo y armá hábitos que se sostengan.', 'Recognize what you feel, regulate it without repressing it and build habits that last.'],
      type: 'LIFETIME', price: 29, pids: ['prod_7731', 'prod_7731_promo'], published: true,
      modules: [
        { id: 'm1', title: ['Reconocer lo que sentís', 'Recognizing what you feel'], lessons: [les('l1', 'Bienvenida y cómo usar el aula', 'Welcome and how to use the classroom', 400), les('l2', 'El mapa de las emociones', 'The map of emotions', 1100), les('l3', 'Registro diario: tu primera semana', 'Daily log: your first week', 725)], pdfs: [pdf('pdf_101', 'Cuaderno de registro emocional', 'Emotional log workbook', 14)] },
        { id: 'm2', title: ['Regular sin reprimir', 'Regulating without repressing'], lessons: [les('l4', 'Respiración y pausa de 90 segundos', 'Breathing and the 90-second pause', 930), les('l5', 'Pensamientos automáticos', 'Automatic thoughts', 1270), les('l6', 'Conversaciones difíciles', 'Difficult conversations', 1185)], pdfs: [pdf('pdf_102', 'Guía de pausa consciente', 'Mindful pause guide', 6)] },
        { id: 'm3', title: ['Hábitos que sostienen', 'Habits that last'], lessons: [les('l7', 'Diseñar tu rutina mínima', 'Designing your minimum routine', 960), les('l8', 'Recaídas sin culpa', 'Setbacks without guilt', 710), les('l9', 'Cierre y plan de 30 días', 'Wrap-up and 30-day plan', 865)], pdfs: [pdf('pdf_103', 'Plan de 30 días', '30-day plan', 4)] }
      ] },
    { id: 'c2', title: ['Círculo mensual de práctica', 'Monthly practice circle'],
      short: ['Un encuentro en vivo por mes, grabaciones y prácticas guiadas. Cancelás cuando quieras.', 'One live session a month, recordings and guided practices. Cancel anytime.'],
      type: 'MONTHLY', price: 12, pids: ['prod_7740'], published: true,
      modules: [
        { id: 'm4', title: ['Encuentros del mes', 'This month’s sessions'], lessons: [les('n1', 'Grabación: círculo de noviembre', 'Recording: November circle', 3420), les('n2', 'Práctica guiada: escaneo corporal', 'Guided practice: body scan', 1260)], pdfs: [pdf('pdf_201', 'Prácticas del mes', 'Practices of the month', 5)] }
      ] },
    { id: 'c3', title: ['Escritura reflexiva', 'Reflective writing'],
      short: ['Escribir para entenderte: páginas matutinas, cartas que no se envían y relectura amable.', 'Writing to understand yourself: morning pages, unsent letters and kind rereading.'],
      type: 'LIFETIME', price: 19, pids: ['prod_7752'], published: true,
      modules: [
        { id: 'm5', title: ['Escribir para entenderte', 'Writing to understand yourself'], lessons: [les('w1', 'Por qué escribir', 'Why write', 570), les('w2', 'Páginas matutinas', 'Morning pages', 790)], pdfs: [pdf('pdf_301', '50 consignas de escritura', '50 writing prompts', 12)] },
        { id: 'm6', title: ['Escritura guiada', 'Guided writing'], lessons: [les('w3', 'Cartas que no se envían', 'Letters you never send', 1020), les('w4', 'Releer sin juzgarte', 'Rereading without judging yourself', 620)], pdfs: [] }
      ] }
  ];
}
function seed() {
  const now = Date.now();
  const at = (dd, h, m) => { const d = new Date(now + dd * DAY); d.setHours(h, m, 0, 0); return d.getTime(); };
  const st = (id, name, days) => ({ id, name, email: name.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(' ', '.') + '@ejemplo.com', created: now - days * DAY });
  const students = [st('s2', 'Martín Quiroga', 21), st('s3', 'Lucía Benítez', 18), st('s4', 'Paula Iriarte', 33), st('s5', 'Diego Salvatierra', 30), st('s6', 'Carla Méndez', 9), st('s7', 'Sofía Ledesma', 31), st('s8', 'Andrés Villalba', 6), st('s9', 'Valentina Ruiz', 2)];
  const e = (id, sid, cid, type, source, orderId, days, extra = {}) => ({ id, sid, cid, type, source, orderId, created: now - days * DAY, active: true, expiresAt: null, revoked: null, ...extra });
  const enr = [
    e('e1', 's2', 'c1', 'LIFETIME', 'checkout', 'ord_10371', 21),
    e('e2', 's3', 'c1', 'LIFETIME', 'checkout', 'ord_10376', 18),
    e('e3', 's3', 'c2', 'MONTHLY', 'checkout', 'ord_10377', 18, { expiresAt: now + 12 * DAY }),
    e('e4', 's4', 'c2', 'MONTHLY', 'checkout', 'ord_10352', 33, { expiresAt: now - 3 * DAY }),
    e('e5', 's5', 'c3', 'LIFETIME', 'manual', null, 30),
    e('e6', 's6', 'c1', 'LIFETIME', 'checkout', 'ord_10380', 9, { active: false, revoked: { type: 'order.refunded', at: now - 8 * DAY } }),
    e('e7', 's7', 'c2', 'MONTHLY', 'checkout', 'ord_10360', 31, { expiresAt: now - 1 * DAY }),
    e('e8', 's8', 'c1', 'LIFETIME', 'checkout', 'ord_10384', 6),
    e('e9', 's8', 'c3', 'LIFETIME', 'checkout', 'ord_10385', 6),
    e('e10', 's9', 'c1', 'LIFETIME', 'manual', null, 2)
  ];
  const price = { c1: 29, c2: 12, c3: 19 };
  const orders = enr.filter(x => x.orderId).map(x => ({ id: x.orderId, sid: x.sid, cid: x.cid, amount: price[x.cid], at: x.created, status: x.revoked ? 'refunded' : 'approved' }));
  const hooks = orders.map(o => ({ id: 'evt_' + rid(10), type: 'order.approved', orderId: o.id, code: 200, note: 'new', at: o.at }));
  hooks.push({ id: 'evt_' + rid(10), type: 'order.refunded', orderId: 'ord_10380', code: 200, note: 'new', at: now - 8 * DAY });
  hooks.push({ id: 'evt_' + rid(10), type: 'order.approved', orderId: 'ord_10384', code: 200, note: 'dup', at: now - 6 * DAY + 4 * MIN });
  hooks.push({ id: 'evt_' + rid(10), type: 'order.approved', orderId: '—', code: 401, note: 'sig', at: now - 4 * DAY });
  hooks.sort((a, b) => b.at - a.at);
  const allC1 = { l1: 1, l2: 1, l3: 1, l4: 1, l5: 1, l6: 1, l7: 1, l8: 1, l9: 1 };
  const start = Math.floor((now - 10 * MIN) / (5 * MIN)) * 5 * MIN;
  return {
    v: VER, view: 'landing', admTab: 'overview', filter: 'all', q: '',
    courses: seedCourses(), students, enr, orders, hooks, seq: 10400,
    prog: { s2: { l1: 1 }, s3: { l1: 1, l2: 1, l3: 1, l4: 1, n1: 1 }, s8: { ...allC1, w1: 1 } },
    pos: {}, notes: {}, me: null, welcome: null, aula: {}, seen: [],
    sessions: [
      { id: 'v0', cid: 'c1', title: ['Práctica guiada en vivo', 'Live guided practice'], start, dur: 60, rsvp: ['s3', 's8'] },
      { id: 'v1', cid: 'c1', title: ['Encuentro 1 · Preguntas del módulo 1', 'Session 1 · Module 1 Q&A'], start: at(2, 19, 0), dur: 75, rsvp: ['s2', 's3'] },
      { id: 'v2', cid: 'c2', title: ['Círculo de práctica de diciembre', 'December practice circle'], start: at(6, 19, 30), dur: 90, rsvp: ['s3'] },
      { id: 'v3', cid: 'c1', title: ['Encuentro 2 · Regular sin reprimir', 'Session 2 · Regulating without repressing'], start: at(9, 19, 0), dur: 75, rsvp: [] },
      { id: 'v4', cid: 'c3', title: ['Taller de escritura en vivo', 'Live writing workshop'], start: at(13, 18, 30), dur: 60, rsvp: ['s8'] },
      { id: 'v5', cid: 'c1', title: ['Encuentro 3 · Hábitos que sostienen', 'Session 3 · Habits that last'], start: at(16, 19, 0), dur: 75, rsvp: [] },
      { id: 'v9', cid: 'c1', title: ['Encuentro 4 · Cierre y plan de 30 días', 'Session 4 · Wrap-up and 30-day plan'], start: at(27, 19, 0), dur: 75, rsvp: [] },
      { id: 'v6', cid: 'c2', title: ['Círculo de práctica · cierre de año', 'Practice circle · year-end'], start: at(23, 19, 30), dur: 90, rsvp: [] },
      { id: 'v7', cid: 'c1', title: ['Encuentro 0 · Bienvenida', 'Session 0 · Welcome'], start: at(-5, 19, 0), dur: 60, rsvp: ['s2', 's3', 's8'] },
      { id: 'v8', cid: 'c2', title: ['Círculo de práctica de noviembre', 'November practice circle'], start: at(-12, 19, 30), dur: 90, rsvp: ['s3', 's4', 's7'] }
    ],
    cal: null, calSel: null, calEv: 'v0', calForm: false,
    weeks: [4, 6, 5, 9, 7, 11, 8, 3],
    activity: [
      { at: now - 2 * HOUR, es: 'Martín Quiroga terminó «Bienvenida y cómo usar el aula»', en: 'Martín Quiroga finished “Welcome and how to use the classroom”' },
      { at: now - 5 * HOUR, es: 'Acceso manual: Valentina Ruiz → Gestión emocional (beca)', en: 'Manual access: Valentina Ruiz → Emotional management (scholarship)' },
      { at: now - 1 * DAY, es: 'Lucía Benítez se anotó a «Círculo de práctica de diciembre»', en: 'Lucía Benítez signed up for “December practice circle”' },
      { at: now - 4 * DAY, es: 'Webhook con firma inválida rechazado (401)', en: 'Webhook with an invalid signature rejected (401)' }
    ]
  };
}
let S;
try { S = JSON.parse(localStorage.getItem(P + 'state') || 'null'); } catch (e) { S = null; }
if (!S || S.v !== VER) S = seed();
const save = () => { try { localStorage.setItem(P + 'state', JSON.stringify(S)); } catch (e) { /* sin espacio */ } };

/* runtime (no se guarda) */
const F = { cid: 'c1', name: 'Julia Ferreyra', email: t('julia.ferreyra@ejemplo.com', 'julia.ferreyra@example.com'), card: '4242 4242 4242 4242', exp: '12/29', cvc: '123', err: '', busy: false, paid: null };
let CON = null, playing = false, speed = 1, timer = null, saveTick = 0;

/* ── Helpers de dominio ── */
const course = id => S.courses.find(c => c.id === id);
const student = id => S.students.find(s => s.id === id);
const lessonsOf = c => c.modules.flatMap(m => m.lessons);
const findLesson = lid => { for (const c of S.courses) for (const [mi, m] of c.modules.entries()) { const i = m.lessons.findIndex(l => l.id === lid); if (i > -1) return { c, m, mi, l: m.lessons[i] }; } return null; };
const expired = e => e.type === 'MONTHLY' && e.expiresAt && e.expiresAt < Date.now();
const hasAccess = e => e && e.active && !expired(e);
const enrOf = (sid, cid) => S.enr.find(e => e.sid === sid && e.cid === cid);
const progress = (sid, c) => { const all = lessonsOf(c), p = S.prog[sid] || {}; const d = all.filter(l => p[l.id]).length; return { d, n: all.length, pct: all.length ? Math.round(d / all.length * 100) : 0 }; };
const dispEmail = s => EN ? s.replace('@ejemplo.com', '@example.com') : s;
const initials = n => n.split(/\s+/).map(x => x[0]).slice(0, 2).join('').toUpperCase();
const AVC = ['#db2777', '#7c3aed', '#0e7490', '#b45309', '#15803d', '#9d174d', '#4d2a43', '#c2410c'];
const avColor = id => AVC[[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % AVC.length];
const mmss = s => { s = Math.max(0, Math.round(s)); const m = Math.floor(s / 60); return `${m}:${String(s % 60).padStart(2, '0')}`; };
const fmtD = (ts, o = { day: 'numeric', month: 'short' }) => new Date(ts).toLocaleDateString(LOC, o);
const fmtT = ts => new Date(ts).toLocaleTimeString(LOC, EN ? { hour: 'numeric', minute: '2-digit' } : { hour: '2-digit', minute: '2-digit', hourCycle: 'h23' });
const cap1 = s => s.charAt(0).toUpperCase() + s.slice(1);
const fmtDT = ts => `${fmtD(ts)} · ${fmtT(ts)}`;
const usd = n => 'USD ' + n.toLocaleString(LOC, { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
function ago(ts) {
  const d = Date.now() - ts, rtf = new Intl.RelativeTimeFormat(LOC, { numeric: 'auto' });
  if (d < MIN) return t('recién', 'just now');
  if (d < HOUR) return rtf.format(-Math.round(d / MIN), 'minute');
  if (d < DAY) return rtf.format(-Math.round(d / HOUR), 'hour');
  return rtf.format(-Math.round(d / DAY), 'day');
}
const dkey = ts => { const d = new Date(ts); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`; };
const typeLabel = c => c.type === 'MONTHLY' ? t('Suscripción mensual', 'Monthly subscription') : t('Acceso de por vida', 'Lifetime access');
const priceHtml = c => `${usd(c.price)}${c.type === 'MONTHLY' ? `<small> / ${t('mes', 'month')}</small>` : ''}`;
const evClass = cid => cid === 'c2' ? 'c' : cid === 'c3' ? 'w' : '';
function addActivity(es, en) { S.activity.unshift({ at: Date.now(), es, en }); S.activity = S.activity.slice(0, 14); }

/* ── UI básica ── */
function toast(msg, icn = 'check') {
  const d = document.createElement('div'); d.className = 'toast'; d.innerHTML = ic(icn, 16) + `<span>${msg}</span>`;
  $('#toasts').appendChild(d); setTimeout(() => d.remove(), 3400);
}
function modal(html) { const m = $('#modal'); m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; const f = m.querySelector('button,input,select'); if (f) f.focus(); }
function closeModal() { const m = $('#modal'); m.hidden = true; m.innerHTML = ''; }
const mhead = title => `<div class="row between" style="align-items:flex-start"><h3>${title}</h3><button class="icbtn" data-a="close" aria-label="${t('Cerrar', 'Close')}">${ic('x', 16)}</button></div>`;

const TABS = [['landing', 'home', 'Landing', 'Landing'], ['checkout', 'hook', 'Compra + webhook', 'Purchase + webhook'], ['aula', 'cap', 'Aula', 'Classroom'], ['admin', 'chart', 'Admin', 'Admin'], ['cal', 'cal', 'Calendario', 'Calendar']];
function renderBar() {
  $('#bar').innerHTML = `<div class="brand">${logo(30)}<div>Ámbar<small>${t('Plataforma de cursos', 'Course platform')}</small></div></div>
  <nav class="tabs" aria-label="${t('Secciones de la demo', 'Demo sections')}">${TABS.map(([k, i, es, en]) => `<button data-view="${k}" class="${S.view === k ? 'on' : ''}">${ic(i, 15)}${t(es, en)}</button>`).join('')}</nav>
  <div class="tools"><div class="lang" role="group" aria-label="${t('Idioma', 'Language')}"><button data-lang="es" class="${EN ? '' : 'on'}">ES</button><button data-lang="en" class="${EN ? 'on' : ''}">EN</button></div>
  <button class="tbtn" data-a="reset" title="${t('Reiniciar demo', 'Reset demo')}">${ic('refresh', 14)}<span class="lbl">${t('Reiniciar demo', 'Reset demo')}</span></button></div>`;
}

/* ── Landing ── */
function vLanding() {
  const c1 = course('c1'), pub = S.courses.filter(c => c.published);
  const next = S.sessions.filter(s => s.start > Date.now()).sort((a, b) => a.start - b.start)[0];
  const nLes = lessonsOf(c1).length, nLive = S.sessions.filter(s => s.cid === 'c1').length;
  return `<div class="fade"><div class="wrap">
  <div class="site-nav"><div class="logo">${logo(32, true)} Ámbar</div>
    <nav><a href="#cursos" data-a="jump" data-id="cursos">${t('Cursos', 'Courses')}</a><a href="#programa" data-a="jump" data-id="programa">${t('Programa', 'Syllabus')}</a><a href="#faq" data-a="jump" data-id="faq">${t('Preguntas', 'FAQ')}</a></nav>
    <button class="btn btn-sm" data-view="aula">${ic('cap', 14)}${t('Ingresar', 'Log in')}</button></div>
  <section class="hero">
    <div><span class="eyebrow">${t('Escuela de desarrollo personal', 'Personal development school')}</span>
      <h1>${t('Aprendé a <em>habitar</em> lo que sentís.', 'Learn to <em>inhabit</em> what you feel.')}</h1>
      <p class="lead">${t('Un curso en 6 encuentros en vivo y 9 clases grabadas para reconocer tus emociones, regularlas sin reprimirlas y armar hábitos que se sostengan.', 'A course with 6 live sessions and 9 recorded lessons to recognize your emotions, regulate them without repressing them and build habits that last.')}</p>
      <div class="row" style="flex-wrap:wrap"><button class="btn btn-rose" data-a="buy" data-id="c1">${t('Quiero inscribirme', 'Enroll now')} · ${usd(c1.price)}</button><button class="btn" data-a="jump" data-id="programa">${t('Ver el programa', 'See the syllabus')}</button></div>
      <div class="stats"><div><b>${nLive}</b><span>${t('encuentros en vivo', 'live sessions')}</span></div><div><b>${nLes}</b><span>${t('clases grabadas', 'recorded lessons')}</span></div><div><b>∞</b><span>${t('acceso de por vida', 'lifetime access')}</span></div></div>
    </div>
    <div class="art">${heroArt()}${next ? `<div class="float"><div class="nextlive"><div class="d"><div><small>${fmtD(next.start, { month: 'short' })}</small><b>${new Date(next.start).getDate()}</b></div></div><div><small class="muted">${t('Próximo encuentro en vivo', 'Next live session')}</small><b>${esc(L(next.title))}</b><small class="muted">${fmtD(next.start, { weekday: 'long' })} · ${fmtT(next.start)}</small></div></div></div>` : ''}</div>
  </section></div>
  <section class="sec" id="cursos" style="background:#f6ede6"><div class="wrap">
    <span class="eyebrow">${t('Cursos', 'Courses')}</span><h2>${t('Elegí por dónde empezar', 'Choose where to start')}</h2>
    <div class="courses">${pub.map(c => `<article class="course"><div class="cv">${cover(c.id)}<span class="chip ${c.type === 'MONTHLY' ? 'amber' : 'plum'}">${typeLabel(c)}</span></div>
      <div class="cb"><h3>${esc(L(c.title))}</h3><p>${esc(L(c.short))}</p><small class="muted">${lessonsOf(c).length} ${t('clases', 'lessons')} · ${c.modules.length} ${c.modules.length === 1 ? t('módulo', 'module') : t('módulos', 'modules')}</small>
      <div class="cf"><span class="price">${priceHtml(c)}</span><button class="btn btn-sm btn-plum" data-a="buy" data-id="${c.id}">${t('Inscribirme', 'Enroll')}</button></div></div></article>`).join('') || `<p class="muted">${t('No hay cursos publicados.', 'No published courses.')}</p>`}</div>
  </div></section>
  <section class="sec" id="programa"><div class="wrap">
    <span class="eyebrow">${t('Programa', 'Syllabus')}</span><h2>${esc(L(c1.title))}</h2>
    <div class="syl"><div class="incl">
      <div><span class="ic">${ic('video', 18)}</span><div><b>${t('Clases grabadas en video privado', 'Recorded lessons on private video')}</b><br><span class="muted">${t('Solo se reproducen dentro del aula, con tu sesión iniciada.', 'They only play inside the classroom, while you are logged in.')}</span></div></div>
      <div><span class="ic">${ic('live', 18)}</span><div><b>${t('Encuentros en vivo', 'Live sessions')}</b><br><span class="muted">${t('Con calendario propio y link que se habilita 15 minutos antes.', 'With their own calendar and a link that opens 15 minutes before.')}</span></div></div>
      <div><span class="ic">${ic('file', 18)}</span><div><b>${t('Cuadernos en PDF', 'PDF workbooks')}</b><br><span class="muted">${t('Protegidos: se descargan solo con una inscripción activa.', 'Protected: they only download with an active enrollment.')}</span></div></div>
      <div><span class="ic">${ic('shield', 18)}</span><div><b>${t('Garantía de 7 días', '7-day guarantee')}</b><br><span class="muted">${t('Si pedís el reembolso, el acceso se revoca solo.', 'If you ask for a refund, access is revoked automatically.')}</span></div></div>
    </div><div>${c1.modules.map((m, i) => `<details class="mod-l"${i === 0 ? ' open' : ''}><summary><span class="n">${i + 1}</span>${esc(L(m.title))}<small>${m.lessons.length} ${t('clases', 'lessons')}</small></summary><ul>${m.lessons.map(l => `<li>${ic('play', 12)}${esc(L(l.title))}<small>${mmss(l.dur)}</small></li>`).join('')}${m.pdfs.map(p => `<li>${ic('file', 12)}${esc(L(p.title))}<small>PDF · ${p.pages} ${t('págs.', 'pp.')}</small></li>`).join('')}</ul></details>`).join('')}</div></div>
  </div></section>
  <section class="sec faq" id="faq" style="padding-top:10px"><div class="wrap" style="max-width:780px">
    <span class="eyebrow">${t('Preguntas frecuentes', 'FAQ')}</span><h2>${t('Antes de inscribirte', 'Before you enroll')}</h2>
    ${[[t('¿Cómo entro después de pagar?', 'How do I get in after paying?'), t('Apenas se aprueba el pago te llega un mail con un link para crear tu contraseña. El link vence en 7 días.', 'As soon as the payment is approved you get an email with a link to set your password. The link expires in 7 days.')],
      [t('¿Puedo pedir el reembolso?', 'Can I ask for a refund?'), t('Sí, dentro de los 7 días. Cuando se procesa, el acceso al curso se revoca automáticamente.', 'Yes, within 7 days. Once it is processed, access to the course is revoked automatically.')],
      [t('¿Los encuentros en vivo quedan grabados?', 'Are live sessions recorded?'), t('Sí. La grabación aparece en el aula, en el módulo que corresponde.', 'Yes. The recording shows up in the classroom, inside the matching module.')],
      [t('¿Qué pasa si se vence mi suscripción mensual?', 'What happens if my monthly subscription expires?'), t('Todas las noches se revisan los vencimientos y el acceso se pausa hasta que renueves.', 'Expirations are checked every night and access is paused until you renew.')]]
      .map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
  </div></section>
  <footer class="foot"><div class="wrap"><div class="row">${logo(28)}<b style="font-family:var(--serif);font-size:18px">Ámbar</b></div><small>${t('Marca y contenidos inventados para esta demo.', 'Brand and content invented for this demo.')}</small></div></footer></div>`;
}

/* ── Checkout + consola del webhook ── */
function vCheckout() {
  const c = course(F.cid) || S.courses[0];
  const pub = S.courses.filter(x => x.published);
  return `<div class="wrap fade"><div class="co">
  <div class="card">
    <span class="eyebrow">${t('Plataforma de cobro (simulada)', 'Checkout platform (simulated)')}</span>
    <h2 style="margin-top:4px">${t('Finalizá tu compra', 'Complete your purchase')}</h2>
    <div style="display:grid;gap:8px;margin:14px 0">${pub.map(x => `<label class="co-sum" style="margin:0;cursor:pointer;${x.id === c.id ? 'border-color:var(--rose);background:#fff5f9' : ''}"><input type="radio" name="cid" value="${x.id}" ${x.id === c.id ? 'checked' : ''} ${F.busy ? 'disabled' : ''} style="accent-color:var(--rose)"><span class="th">${cover(x.id)}</span><span style="flex:1;min-width:0"><b>${esc(L(x.title))}</b><small class="muted">${typeLabel(x)} · ${x.pids[0]}</small></span><span class="price" style="font-size:18px">${priceHtml(x)}</span></label>`).join('')}</div>
    <div class="f"><label for="f-name">${t('Nombre y apellido', 'Full name')}</label><input class="inp" id="f-name" data-f="name" value="${esc(F.name)}" autocomplete="off"></div>
    <div class="f"><label for="f-email">Email</label><input class="inp" id="f-email" data-f="email" value="${esc(F.email)}" autocomplete="off"></div>
    <div class="f"><label for="f-card">${t('Tarjeta (de prueba)', 'Card (test)')}</label><input class="inp cardnum" id="f-card" data-f="card" value="${esc(F.card)}" autocomplete="off"></div>
    <div class="grid2"><div class="f"><label for="f-exp">${t('Vencimiento', 'Expiry')}</label><input class="inp" id="f-exp" data-f="exp" value="${esc(F.exp)}"></div><div class="f"><label for="f-cvc">CVC</label><input class="inp" id="f-cvc" data-f="cvc" value="${esc(F.cvc)}"></div></div>
    <div class="err" id="f-err">${esc(F.err)}</div>
    ${F.paid ? `<div class="paid">${ic('check', 18)}${t('Pago aprobado', 'Payment approved')} · ${F.paid}</div>
      <div class="row" style="margin-top:12px;flex-wrap:wrap">${S.welcome ? `<button class="btn btn-rose" data-a="welcome">${ic('mail', 15)}${t('Abrir el mail de bienvenida', 'Open the welcome email')}</button>` : ''}<button class="btn" data-a="new-purchase">${t('Otra compra', 'Another purchase')}</button></div>`
      : `<button class="btn btn-rose" style="width:100%;height:46px" data-a="pay" ${F.busy ? 'disabled' : ''}>${F.busy ? ic('spin', 16, 'spin') + t('Procesando el pago…', 'Processing payment…') : `${ic('card', 16)}${t('Pagar', 'Pay')} ${usd(c.price)}`}</button>`}
    <p class="muted" style="font-size:12px;margin:12px 0 0">${t('No hay ninguna pasarela real: el pago y el webhook se simulan en el navegador, pero la firma HMAC-SHA256 se calcula de verdad.', 'There is no real payment gateway: the payment and the webhook are simulated in the browser, but the HMAC-SHA256 signature is actually computed.')}</p>
  </div>
  <div class="con" id="con">${conHtml()}</div>
  </div></div>`;
}
function hl(json) {
  let out = '', last = 0;
  json.replace(/("(?:[^"\\]|\\.)*")(\s*:)?|(-?\d+(?:\.\d+)?)|\b(true|false|null)\b/g, (m, str, colon, num, lit, off) => {
    out += esc(json.slice(last, off));
    if (str) out += colon ? `<span class="k">${esc(str)}</span>${colon}` : `<span class="s">${esc(str)}</span>`;
    else out += `<span class="m">${esc(m)}</span>`;
    last = off + m.length; return m;
  });
  return out + esc(json.slice(last));
}
function conHtml() {
  const head = `<div class="con-h"><span class="dot"></span><b>${t('Receptor de webhooks', 'Webhook receiver')}</b><small>POST /api/webhooks/checkout</small><small style="margin-left:auto">${t('secreto', 'secret')}: whsec_demo_••••${SECRET.slice(-4)}</small></div>`;
  if (!CON) return head + `<div class="con-empty">${ic('hook', 22)}<br>${t('Esperando un pago… Cuando confirmes la compra, la plataforma de cobro manda un webhook firmado a este endpoint y vas a ver, paso a paso, qué hace el servidor.', 'Waiting for a payment… When you confirm the purchase, the checkout platform sends a signed webhook to this endpoint and you will see, step by step, what the server does.')}</div>${verifyHtml()}`;
  const r = CON.req;
  const last = S.orders.find(o => o.id === CON.orderId);
  const canRefund = last && last.status === 'approved' && S.enr.some(e => e.orderId === last.id && e.active);
  return head + `<div class="req"><span class="m">POST</span> /api/webhooks/checkout HTTP/1.1
<span class="c">Content-Type:</span> application/json
<span class="c">X-Checkout-Timestamp:</span> ${r.ts}
<span class="c">X-Checkout-Signature:</span> <span class="s">${r.sig}</span>${r.tamper ? `  <span class="c">← ${t('firmada con el cuerpo original', 'signed over the original body')}</span>` : ''}

${hl(r.raw)}</div>
  <div class="steps">${CON.lines.map(l => `<div class="step ${l.k}"><span class="i">${{ ok: '✓', bad: '✕', info: '→', mail: '✉', dup: '↺' }[l.k]}</span><span>${L([l.es, l.en])}</span><span class="t">+${l.ms} ms</span></div>`).join('')}</div>
  ${CON.resp ? `<div class="resp ${CON.resp.ok ? 'ok' : 'bad'}">${esc(CON.resp.txt)}</div>` : ''}
  ${!CON.busy && CON.body ? `<div class="con-acts"><button class="btn" data-a="resend">${ic('refresh', 14)}${t('Reenviar el mismo evento', 'Resend the same event')}</button><button class="btn" data-a="tamper">${ic('x', 14)}${t('Mandar con el cuerpo adulterado', 'Send with a tampered body')}</button>${canRefund ? `<button class="btn" data-a="refund-last">${ic('undo', 14)}${t('Simular reembolso', 'Simulate refund')}</button>` : ''}</div>` : ''}
  ${verifyHtml()}`;
}
const verifyHtml = () => `<details class="verify"><summary>${t('Cómo se verifica la firma', 'How the signature is verified')}</summary><pre>const raw = await req.text()            // ${t('cuerpo crudo, sin parsear', 'raw body, unparsed')}
const ts  = req.headers.get('x-checkout-timestamp')
const sig = req.headers.get('x-checkout-signature')
const expected = 'sha256=' + hmacSha256(SECRET, ts + '.' + raw)
if (!timingSafeEqual(expected, sig)) return 401
if (Math.abs(now() - ts) > 300)       return 401   // ±5 min
if (await db.webhookEvent.exists(evt.id)) return 200 // ${t('idempotente', 'idempotent')}</pre></details>`;
function renderCon() { const el = $('#con'); if (el) el.innerHTML = conHtml(); }

async function deliver(body, { tamper = false } = {}) {
  if (CON && CON.busy) return;
  const raw = JSON.stringify(body, null, 2), ts = Math.floor(Date.now() / 1000), sig = sign(ts, raw);
  const sent = tamper ? raw.replace(/"amount": [\d.]+/, '"amount": 0.01') : raw;
  const t0 = performance.now();
  CON = { req: { ts, sig, raw: sent, tamper }, lines: [], busy: true, body, orderId: body.data.order_id, resp: null };
  renderCon();
  const push = async (k, es, en, ms = 360) => { await wait(ms); CON.lines.push({ k, es, en, ms: Math.round(performance.now() - t0) }); renderCon(); };
  const hook = (code, note) => { S.hooks.unshift({ id: body.id, type: body.type, orderId: body.data.order_id, code, note, at: Date.now() }); S.hooks = S.hooks.slice(0, 40); };
  await push('info', `Recibido · ${enc(sent).length} bytes · ${body.type}`, `Received · ${enc(sent).length} bytes · ${body.type}`, 200);
  const expected = sign(ts, sent);
  if (expected !== sig) {
    await push('bad', `Firma inválida: se esperaba ${expected.slice(7, 19)}… y llegó ${sig.slice(7, 19)}…`, `Invalid signature: expected ${expected.slice(7, 19)}… but got ${sig.slice(7, 19)}…`);
    await push('bad', 'timingSafeEqual → false · no se toca la base de datos', 'timingSafeEqual → false · the database is not touched');
    CON.resp = { ok: false, txt: '← 401 Unauthorized  {"error":"invalid_signature"}' };
    hook(401, 'sig'); addActivity('Webhook con firma inválida rechazado (401)', 'Webhook with an invalid signature rejected (401)');
    CON.busy = false; save(); renderCon(); return;
  }
  await push('ok', `Firma HMAC-SHA256 verificada · ${sig.slice(7, 23)}…`, `HMAC-SHA256 signature verified · ${sig.slice(7, 23)}…`);
  await push('ok', 'Timestamp dentro de la ventana de ±5 min (Δ 0 s)', 'Timestamp inside the ±5 min window (Δ 0 s)');
  if (S.seen.includes(body.id)) {
    await push('dup', `El evento ${body.id} ya se procesó → se ignora (idempotencia)`, `Event ${body.id} was already processed → ignored (idempotency)`);
    CON.resp = { ok: true, txt: '← 200 OK  {"received":true,"duplicate":true}' };
    hook(200, 'dup'); CON.busy = false; save(); renderCon(); return;
  }
  S.seen.push(body.id);
  await push('ok', `Evento nuevo · guardado en WebhookEvent (${body.id})`, `New event · stored in WebhookEvent (${body.id})`);
  const d = body.data;
  if (body.type === 'order.approved') {
    const c = S.courses.find(x => x.pids.includes(d.product_id));
    if (!c) {
      await push('bad', `${d.product_id} no está vinculado a ningún curso → se registra sin inscribir`, `${d.product_id} is not linked to any course → logged without enrolling`);
      CON.resp = { ok: true, txt: '← 200 OK  {"received":true,"enrolled":false}' }; hook(200, 'new'); CON.busy = false; save(); renderCon(); return;
    }
    await push('ok', `${d.product_id} → curso «${L(c.title)}»`, `${d.product_id} → course “${L(c.title)}”`);
    let st = S.students.find(s => s.email.toLowerCase() === d.customer.email.toLowerCase()), isNew = false;
    if (!st) {
      st = { id: 's' + rid(6), name: d.customer.name, email: d.customer.email, created: Date.now() };
      S.students.push(st); isNew = true;
      await push('ok', `Alumna creada · ${st.email} · contraseña aleatoria (bcrypt)`, `Student created · ${st.email} · random password (bcrypt)`);
    } else await push('info', `Cuenta existente · ${st.email} → se reutiliza`, `Existing account · ${st.email} → reused`);
    let e = enrOf(st.id, c.id); const exp = c.type === 'MONTHLY' ? Date.now() + 30 * DAY : null;
    if (e) Object.assign(e, { active: true, source: 'checkout', orderId: d.order_id, revoked: null, expiresAt: exp, type: c.type });
    else { e = { id: 'e' + rid(6), sid: st.id, cid: c.id, type: c.type, source: 'checkout', orderId: d.order_id, created: Date.now(), active: true, expiresAt: exp, revoked: null }; S.enr.push(e); }
    await push('ok', c.type === 'MONTHLY' ? `Inscripción MONTHLY activa · vence el ${fmtD(exp)}` : 'Inscripción LIFETIME activa · sin vencimiento', c.type === 'MONTHLY' ? `MONTHLY enrollment active · expires ${fmtD(exp)}` : 'LIFETIME enrollment active · no expiry');
    await push('mail', isNew ? 'Mail de bienvenida en cola · link para crear la contraseña (vence en 7 días)' : 'Mail «Ya tenés tu nuevo curso» en cola', isNew ? 'Welcome email queued · link to set the password (expires in 7 days)' : '“Your new course is ready” email queued');
    S.orders.push({ id: d.order_id, sid: st.id, cid: c.id, amount: d.amount, at: Date.now(), status: 'approved' });
    S.weeks[S.weeks.length - 1]++;
    S.welcome = { sid: st.id, cid: c.id, isNew, exp: Date.now() + 7 * DAY };
    addActivity(`Compra aprobada: ${st.name} → ${c.title[0]}`, `Purchase approved: ${st.name} → ${c.title[1]}`);
    CON.resp = { ok: true, txt: '← 200 OK  {"received":true}' };
    hook(200, 'new');
  } else {
    const list = S.enr.filter(e => e.orderId === d.order_id && e.active);
    const o = S.orders.find(x => x.id === d.order_id);
    list.forEach(e => { e.active = false; e.revoked = { type: body.type, at: Date.now() }; });
    await push(list.length ? 'ok' : 'info', `${list.length} inscripción(es) desactivada(s) para la orden ${d.order_id}`, `${list.length} enrollment(s) deactivated for order ${d.order_id}`);
    const sid = o ? o.sid : null, man = sid ? S.enr.filter(e => e.sid === sid && e.source === 'manual' && e.active).length : 0;
    await push('info', man ? `${man} acceso(s) manual(es) de la alumna se mantienen` : 'Los accesos dados a mano no se tocan (esta alumna no tiene)', man ? `${man} manual grant(s) for this student are kept` : 'Manually granted access is never touched (this student has none)');
    await push('info', 'Videos y PDFs del curso → 403 desde ahora', 'Course videos and PDFs → 403 from now on');
    if (o) o.status = 'refunded';
    const st = sid && student(sid), c = o && course(o.cid);
    if (st && c) addActivity(`Reembolso: ${st.name} perdió el acceso a ${c.title[0]}`, `Refund: ${st.name} lost access to ${c.title[1]}`);
    CON.resp = { ok: true, txt: '← 200 OK  {"received":true}' };
    hook(200, 'new');
  }
  CON.busy = false; save();
  if (S.view === 'checkout') render(); else renderCon();
}
const mkBody = (type, o) => ({ id: 'evt_' + rid(12), type, created_at: new Date().toISOString(), data: { order_id: o.id, product_id: o.pid, amount: o.amount, currency: 'USD', customer: { name: o.name, email: o.email } } });
function refundBody(orderId) {
  const o = S.orders.find(x => x.id === orderId); const st = student(o.sid), c = course(o.cid);
  return mkBody('order.refunded', { id: o.id, pid: c.pids[0], amount: o.amount, name: st.name, email: st.email });
}

/* ── Aula ── */
function vAula() {
  if (!S.me || !student(S.me)) return `<div class="wrap fade" style="padding-top:40px;padding-bottom:60px"><div class="locked"><div class="lk">${ic('cap', 28)}</div><h2>${t('Tu aula', 'Your classroom')}</h2>
    <p>${t('Para entrar necesitás una cuenta. Se crea sola cuando el webhook confirma tu compra, y te llega un mail para elegir la contraseña.', 'You need an account to get in. It is created automatically when the webhook confirms your purchase, and you get an email to choose your password.')}</p>
    <div class="row" style="flex-wrap:wrap;justify-content:center"><button class="btn btn-rose" data-a="buy" data-id="c1">${ic('card', 15)}${t('Comprar un curso', 'Buy a course')}</button><button class="btn" data-a="login-demo">${ic('eye', 15)}${t('Entrar con una alumna de ejemplo', 'Log in as a sample student')}</button></div></div></div>`;
  const me = student(S.me), mine = S.enr.filter(e => e.sid === me.id);
  if (mine.length && !mine.some(e => e.cid === S.aula[me.id])) S.aula[me.id] = (mine.find(hasAccess) || mine[0]).cid;
  const top = `<div class="row between" style="flex-wrap:wrap;gap:12px;padding-top:22px">
    <div class="mycourses">${mine.map(e => { const c = course(e.cid); return `<button data-a="aula-course" data-id="${c.id}" class="${S.aula[me.id] === c.id ? 'on' : ''}"><span class="th">${cover(c.id)}</span>${esc(L(c.title))}${hasAccess(e) ? '' : ic('lock', 13)}</button>`; }).join('')}</div>
    <div class="row"><span class="av" style="background:${avColor(me.id)}">${esc(initials(me.name))}</span><div style="line-height:1.2"><b>${esc(me.name)}</b><br><small class="muted">${esc(dispEmail(me.email))}</small></div><button class="btn btn-sm" data-a="logout">${ic('out', 13)}${t('Salir', 'Log out')}</button></div></div>`;
  if (!mine.length) return `<div class="wrap fade">${top}<div class="locked" style="margin:20px 0 60px"><div class="lk">${ic('book', 26)}</div><h2>${t('Todavía no tenés cursos', 'You have no courses yet')}</h2><button class="btn btn-rose" data-a="buy" data-id="c1">${t('Ver cursos', 'See courses')}</button></div></div>`;
  const c = course(S.aula[me.id]), e = enrOf(me.id, c.id);
  if (!hasAccess(e)) {
    const why = e.revoked && e.revoked.type !== 'expired'
      ? (e.revoked.type === 'manual' ? t('Un administrador pausó tu acceso.', 'An administrator paused your access.') : t(`Se procesó el reembolso de la orden ${e.orderId} el ${fmtD(e.revoked.at)} (evento ${e.revoked.type}).`, `The refund for order ${e.orderId} was processed on ${fmtD(e.revoked.at)} (event ${e.revoked.type}).`))
      : t(`Tu suscripción venció el ${fmtD(e.expiresAt)}. Renovala para seguir.`, `Your subscription expired on ${fmtD(e.expiresAt)}. Renew it to continue.`);
    return `<div class="wrap fade">${top}<div class="locked" style="margin:20px 0 60px"><div class="lk">${ic('lock', 28)}</div><h2>${t('Tu acceso a este curso está cerrado', 'Your access to this course is closed')}</h2><p>${why} ${t('Las clases, los PDFs y los encuentros en vivo dejan de estar disponibles.', 'Lessons, PDFs and live sessions are no longer available.')}</p>
      <div class="row" style="flex-wrap:wrap;justify-content:center"><button class="btn btn-rose" data-a="buy" data-id="${c.id}">${t('Volver a comprar', 'Buy again')}</button><button class="btn" data-a="pdf-direct" data-id="${c.modules[0].pdfs[0] ? c.modules[0].pdfs[0].id : 'pdf_x'}">${ic('file', 15)}${t('Probar el link directo del PDF', 'Try the direct PDF link')}</button></div></div></div>`;
  }
  const all = lessonsOf(c), p = S.prog[me.id] || {}, pr = progress(me.id, c);
  let cur = S.aula['l_' + c.id]; if (!all.some(l => l.id === cur)) cur = (all.find(l => !p[l.id]) || all[0]).id;
  S.aula['l_' + c.id] = cur;
  const f = findLesson(cur), idx = all.findIndex(l => l.id === cur), pos = S.pos[cur] || 0;
  const next = S.sessions.filter(s => s.cid === c.id && s.start + s.dur * MIN > Date.now()).sort((a, b) => a.start - b.start)[0];
  return `<div class="wrap fade">${top}<div class="aula">
  <aside class="side"><h3>${esc(L(c.title))}</h3><div class="prog"><i style="width:${pr.pct}%"></i></div><small class="muted">${t(`${pr.d} de ${pr.n} clases · ${pr.pct} %`, `${pr.d} of ${pr.n} lessons · ${pr.pct}%`)}</small>
    <div class="mlist">${c.modules.map((m, mi) => `<div class="mt">${t('Módulo', 'Module')} ${mi + 1} · ${esc(L(m.title))}</div>${m.lessons.map(l => `<button class="les ${l.id === cur ? 'on' : ''} ${p[l.id] ? 'done' : ''}" data-a="lesson" data-id="${l.id}"><span class="ck">${p[l.id] ? ic('check', 11) : ''}</span><span>${esc(L(l.title))}</span><small>${mmss(l.dur)}</small></button>`).join('')}`).join('')}</div>
    ${e.source === 'checkout' ? `<div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px"><small class="muted">${t('Orden', 'Order')} ${e.orderId} · ${e.type === 'MONTHLY' ? t(`vence el ${fmtD(e.expiresAt)}`, `expires ${fmtD(e.expiresAt)}`) : t('acceso de por vida', 'lifetime access')}</small><br><button class="btn btn-sm" style="margin-top:8px" data-a="refund-ask" data-id="${e.id}">${ic('undo', 13)}${t('Pedir reembolso', 'Request a refund')}</button></div>` : `<div style="border-top:1px solid var(--line);margin-top:14px;padding-top:12px"><span class="chip plum">${t('Acceso otorgado a mano', 'Manually granted access')}</span></div>`}
  </aside>
  <div class="aula-main">
    <div class="player" id="player">${stage(f.mi)}
      <div class="ttl">${ic('video', 16)}<span>${t('Módulo', 'Module')} ${f.mi + 1} · ${t('Clase', 'Lesson')} ${idx + 1}</span><span class="chip" style="margin-left:auto;background:rgba(0,0,0,.35);color:#fff">${ic('lock', 11)}${t('Video privado · solo en este dominio', 'Private video · this domain only')}</span></div>
      <div class="cap" id="cap" ${pos > 0 ? '' : 'hidden'}>${capText(f.l, pos)}</div>
      <button class="big" data-a="play" aria-label="${t('Reproducir', 'Play')}">${ic('play', 30)}</button>
      <div class="ctr"><button data-a="play" id="pp" aria-label="${t('Reproducir o pausar', 'Play or pause')}">${ic('play', 18)}</button><div class="seek" id="seek"><i style="width:${pos / f.l.dur * 100}%"></i><b style="left:${pos / f.l.dur * 100}%"></b></div><span class="tm" id="tm">${mmss(pos)} / ${mmss(f.l.dur)}</span><button data-a="speed" id="spd">${speed}x</button></div>
    </div>
    <div class="lh"><div><span class="eyebrow">${esc(L(f.m.title))}</span><h2>${esc(L(f.l.title))}</h2></div>
      <div class="row">${idx < all.length - 1 ? `<button class="btn btn-sm" data-a="lesson" data-id="${all[idx + 1].id}">${t('Siguiente', 'Next')}${ic('right', 13)}</button>` : ''}<button class="btn btn-sm ${p[cur] ? '' : 'btn-plum'}" data-a="done" data-id="${cur}">${ic('check', 13)}${p[cur] ? t('Completada', 'Completed') : t('Marcar como completada', 'Mark as completed')}</button></div></div>
    <div class="two">
      <div class="card"><b>${t('Materiales del módulo', 'Module materials')}</b><div class="pdfs" style="margin-top:10px">${f.m.pdfs.length ? f.m.pdfs.map(x => `<div class="pdf"><span class="pi">PDF</span><div><b>${esc(L(x.title))}</b><small>${x.pages} ${t('páginas', 'pages')} · ${t('protegido', 'protected')}</small></div><button class="btn btn-sm" data-a="pdf" data-id="${x.id}">${ic('eye', 13)}${t('Abrir', 'Open')}</button></div>`).join('') : `<small class="muted">${t('Este módulo no tiene PDFs.', 'This module has no PDFs.')}</small>`}</div></div>
      <div class="card"><b>${t('Tus notas de esta clase', 'Your notes for this lesson')}</b><textarea class="inp" style="margin-top:10px" data-note="${cur}" placeholder="${t('Lo que te quedó resonando…', 'What stayed with you…')}">${esc(S.notes[cur] || '')}</textarea><small class="muted" id="note-ok">${t('Se guardan solas.', 'Saved automatically.')}</small></div>
    </div>
    ${next ? `<div class="card nextlive"><div class="d"><div><small>${fmtD(next.start, { month: 'short' })}</small><b>${new Date(next.start).getDate()}</b></div></div><div style="flex:1;min-width:0"><small class="muted">${t('Próximo encuentro en vivo', 'Next live session')}</small><br><b>${esc(L(next.title))}</b><br><small class="muted">${fmtD(next.start, { weekday: 'long' })} · ${fmtT(next.start)} · ${next.dur} min</small></div><button class="btn btn-sm" data-a="goto-ev" data-id="${next.id}">${ic('cal', 13)}${t('Ver en el calendario', 'See in calendar')}</button></div>` : ''}
  </div></div></div>`;
}
function capText(l, pos) { const i = Math.min(CAPS.length - 1, Math.floor(pos / l.dur * CAPS.length)); return esc(L(CAPS[i]).replace('{t}', L(l.title))); }
function curLesson() { const me = S.me, cid = me && S.aula[me]; return cid ? findLesson(S.aula['l_' + cid]) : null; }
function updPlayer() {
  const f = curLesson(); if (!f) return; const pos = S.pos[f.l.id] || 0, pct = pos / f.l.dur * 100;
  const pl = $('#player'); if (!pl) return;
  pl.classList.toggle('playing', playing);
  pl.querySelector('.seek i').style.width = pct + '%'; pl.querySelector('.seek b').style.left = pct + '%';
  $('#tm').textContent = `${mmss(pos)} / ${mmss(f.l.dur)}`;
  const cap = $('#cap'); cap.hidden = pos <= 0; cap.innerHTML = capText(f.l, pos);
  $('#pp').innerHTML = ic(playing ? 'pause' : 'play', 18); $('#spd').textContent = speed + 'x';
}
function stopVideo() { playing = false; clearInterval(timer); timer = null; }
function togglePlay() {
  const f = curLesson(); if (!f) return;
  if (playing) { stopVideo(); save(); updPlayer(); return; }
  if ((S.pos[f.l.id] || 0) >= f.l.dur) S.pos[f.l.id] = 0;
  playing = true;
  timer = setInterval(() => {
    const g = curLesson(); if (!g || !$('#player')) { stopVideo(); return; }
    S.pos[g.l.id] = Math.min(g.l.dur, (S.pos[g.l.id] || 0) + 0.25 * 24 * speed);
    if (S.pos[g.l.id] >= g.l.dur) {
      stopVideo(); (S.prog[S.me] = S.prog[S.me] || {})[g.l.id] = 1; save();
      toast(t(`Clase completada: ${esc(L(g.l.title))}`, `Lesson completed: ${esc(L(g.l.title))}`)); render(); return;
    }
    if (++saveTick % 8 === 0) save();
    updPlayer();
  }, 250);
  updPlayer();
}

/* ── Admin ── */
function vAdmin() {
  const items = [['overview', 'chart', 'Resumen', 'Overview'], ['courses', 'book', 'Cursos', 'Courses'], ['students', 'users', 'Alumnos', 'Students'], ['hooks', 'hook', 'Webhooks', 'Webhooks']];
  const body = { overview: aOverview, courses: aCourses, students: aStudents, hooks: aHooks }[S.admTab]();
  return `<div class="wrap fade"><div class="adm"><nav class="anav">${items.map(([k, i, es, en]) => `<button data-a="adm" data-id="${k}" class="${S.admTab === k ? 'on' : ''}">${ic(i, 16)}${t(es, en)}</button>`).join('')}<div class="sep"></div><button data-a="cron">${ic('clock', 16)}${t('Correr cron de vencimientos', 'Run expiry cron')}</button></nav><div style="min-width:0">${body}</div></div></div>`;
}
function aOverview() {
  const now = Date.now();
  const withAccess = S.students.filter(s => S.enr.some(e => e.sid === s.id && hasAccess(e))).length;
  const rev = S.orders.filter(o => o.status === 'approved' && o.at > now - 30 * DAY).reduce((a, o) => a + o.amount, 0);
  const activeEnr = S.enr.filter(hasAccess).length, refunds = S.orders.filter(o => o.status === 'refunded').length;
  const pending = S.enr.filter(e => e.active && expired(e)).length;
  const max = Math.max(...S.weeks);
  return `<div class="kpis">
    <div class="kpi"><small>${t('Alumnos con acceso', 'Students with access')}</small><b>${withAccess}</b><i>${t(`de ${S.students.length} cuentas`, `of ${S.students.length} accounts`)}</i></div>
    <div class="kpi"><small>${t('Ingresos · 30 días', 'Revenue · 30 days')}</small><b>${usd(rev)}</b><i>${S.orders.filter(o => o.status === 'approved').length} ${t('órdenes aprobadas', 'approved orders')}</i></div>
    <div class="kpi"><small>${t('Inscripciones activas', 'Active enrollments')}</small><b>${activeEnr}</b><i style="color:${pending ? 'var(--bad)' : 'var(--ok)'}">${pending ? t(`${pending} vencidas sin cerrar`, `${pending} expired, not locked`) : t('al día', 'up to date')}</i></div>
    <div class="kpi"><small>${t('Reembolsos', 'Refunds')}</small><b>${refunds}</b><i style="color:var(--mut)">${t('acceso revocado solo', 'access revoked automatically')}</i></div></div>
  <div class="two"><div class="card"><div class="row between"><b>${t('Ventas por semana', 'Sales per week')}</b><small class="muted">${t('últimas 8', 'last 8')}</small></div>
    <div class="bars">${S.weeks.map((v, i) => `<div><small style="color:var(--ink);font-weight:700">${v}</small><span style="height:${Math.max(6, v / max * 100)}%"></span><small>${i === S.weeks.length - 1 ? t('Esta', 'This') : (EN ? 'W' : 'S') + '-' + (S.weeks.length - 1 - i)}</small></div>`).join('')}</div></div>
    <div class="card"><b>${t('Actividad reciente', 'Recent activity')}</b><div class="feed" style="margin-top:12px">${S.activity.slice(0, 7).map(a => `<div><span style="color:var(--rose)">${ic('bolt', 14)}</span><span>${esc(L([a.es, a.en]))}</span><span class="t">${ago(a.at)}</span></div>`).join('')}</div></div></div>`;
}
function aCourses() {
  return `<div class="row between" style="margin-bottom:12px"><h2 style="font-size:26px">${t('Cursos', 'Courses')}</h2><small class="muted">${t('El webhook busca el curso por el ID de producto', 'The webhook finds the course by product ID')}</small></div>` + S.courses.map(c => {
    const n = S.enr.filter(e => e.cid === c.id && hasAccess(e)).length;
    return `<div class="cadm"><div class="cadm-h"><span class="th">${cover(c.id)}</span><div style="flex:1;min-width:200px"><h3>${esc(L(c.title))}</h3><div class="row" style="gap:6px;margin-top:4px;flex-wrap:wrap"><span class="chip ${c.type === 'MONTHLY' ? 'amber' : 'plum'}">${c.type}</span><span class="chip">${usd(c.price)}${c.type === 'MONTHLY' ? ' / ' + t('mes', 'mo') : ''}</span><span class="chip">${ic('users', 11)}${n} ${t('con acceso', 'with access')}</span></div></div>
      <div class="row"><small class="muted">${c.published ? t('Publicado', 'Published') : t('Borrador', 'Draft')}</small><button class="switch ${c.published ? 'on' : ''}" data-a="pub" data-id="${c.id}" aria-label="${t('Publicado', 'Published')}"></button></div></div>
      <div class="cadm-b"><div><small class="muted" style="font-weight:700;text-transform:uppercase;letter-spacing:.06em;font-size:10.5px">${t('IDs de producto vinculados', 'Linked product IDs')}</small><div class="pids" style="margin-top:6px">${c.pids.map(p => `<span class="chip">${esc(p)}<button data-a="pid-rm" data-id="${c.id}" data-p="${esc(p)}" style="border:0;background:none;padding:0;display:grid" aria-label="${t('Quitar', 'Remove')}">${ic('x', 11)}</button></span>`).join('')}<input data-pid="${c.id}" placeholder="+ prod_…" aria-label="${t('Agregar ID de producto', 'Add product ID')}"></div>
        <p class="muted" style="font-size:12px;margin:8px 0 0">${t('Si llega una compra con un producto sin vincular, el webhook responde 200 pero no inscribe a nadie.', 'If a purchase arrives with an unlinked product, the webhook answers 200 but enrolls nobody.')}</p></div>
      <div class="mods">${c.modules.map((m, mi) => `<div class="mt">${mi + 1}. ${esc(L(m.title))} <small class="muted">· ${m.lessons.length} ${t('clases', 'lessons')}${m.pdfs.length ? ` · ${m.pdfs.length} PDF` : ''}</small></div>`).join('')}
        <div class="addl"><input class="inp" data-newles="${c.id}" placeholder="${t('Nueva clase en el último módulo', 'New lesson in the last module')}"><button class="btn btn-sm" data-a="les-add" data-id="${c.id}">${ic('plus', 13)}</button></div></div></div></div>`;
  }).join('');
}
function aStudents() {
  const q = S.q.trim().toLowerCase();
  let list = S.students.slice().sort((a, b) => b.created - a.created);
  if (q) list = list.filter(s => s.name.toLowerCase().includes(q) || s.email.toLowerCase().includes(q));
  if (S.filter === 'active') list = list.filter(s => S.enr.some(e => e.sid === s.id && hasAccess(e)));
  if (S.filter === 'expired') list = list.filter(s => S.enr.some(e => e.sid === s.id && e.type === 'MONTHLY' && expired(e)));
  if (S.filter === 'none') list = list.filter(s => !S.enr.some(e => e.sid === s.id && hasAccess(e)));
  const segs = [['all', 'Todos', 'All'], ['active', 'Con acceso', 'With access'], ['expired', 'Vencidos', 'Expired'], ['none', 'Sin acceso', 'No access']];
  return `<div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:8px"><h2 style="font-size:26px">${t('Alumnos', 'Students')}</h2><button class="btn btn-sm btn-plum" data-a="grant">${ic('plus', 13)}${t('Dar acceso manual', 'Grant access manually')}</button></div>
  <div class="filters"><input class="inp" id="q" placeholder="${t('Buscar por nombre o email', 'Search by name or email')}" value="${esc(S.q)}"><div class="seg">${segs.map(([k, es, en]) => `<button data-a="filter" data-id="${k}" class="${S.filter === k ? 'on' : ''}">${t(es, en)}</button>`).join('')}</div></div>
  <div class="card" style="padding:6px 10px;overflow-x:auto"><table class="t"><thead><tr><th>${t('Alumna/o', 'Student')}</th><th>${t('Cursos y acceso', 'Courses and access')}</th><th class="hide-m">${t('Alta', 'Joined')}</th><th></th></tr></thead><tbody>
  ${list.map(s => { const es = S.enr.filter(e => e.sid === s.id); return `<tr class="${Date.now() - s.created < 10 * MIN ? 'new' : ''}"><td><div class="who"><span class="av" style="background:${avColor(s.id)}">${esc(initials(s.name))}</span><div><b>${esc(s.name)}</b><small>${esc(dispEmail(s.email))}</small></div></div></td>
    <td><div class="acc">${es.map(e => { const c = course(e.cid), pr = progress(s.id, c); return `<div><button class="switch ${e.active ? 'on' : ''}" data-a="acc" data-id="${e.id}" aria-label="${t('Acceso', 'Access')}" style="transform:scale(.85)"></button><span class="nm">${esc(L(c.title))}</span>${e.type === 'MONTHLY' ? (expired(e) ? `<span class="chip off">${t('vencida', 'expired')} ${fmtD(e.expiresAt)}</span>` : `<span class="chip amber">${t('mensual', 'monthly')} · ${fmtD(e.expiresAt)}</span>`) : `<span class="chip plum">${t('vitalicio', 'lifetime')}</span>`}<span class="chip ${e.source === 'manual' ? 'rose' : ''}">${e.source === 'manual' ? 'manual' : 'checkout'}</span>${e.revoked && !e.active ? `<span class="chip off">${e.revoked.type === 'expired' ? t('cron', 'cron') : e.revoked.type === 'manual' ? t('pausado', 'paused') : t('reembolso', 'refund')}</span>` : ''}<small class="muted" style="white-space:nowrap">${pr.pct} %</small></div>`; }).join('') || `<small class="muted">${t('Sin inscripciones', 'No enrollments')}</small>`}</div></td>
    <td class="hide-m" style="white-space:nowrap"><small class="muted">${fmtD(s.created)}</small></td><td><button class="btn btn-sm" data-a="as" data-id="${s.id}" title="${t('Ver el aula como esta persona', 'View the classroom as this person')}">${ic('eye', 13)}<span class="hide-m">${t('Ver aula', 'View')}</span></button></td></tr>`; }).join('') || `<tr><td colspan="4" class="muted" style="text-align:center;padding:24px">${t('Sin resultados.', 'No results.')}</td></tr>`}
  </tbody></table></div>`;
}
function aHooks() {
  const note = h => h.code === 401 ? t('firma inválida', 'invalid signature') : h.note === 'dup' ? t('duplicado · ignorado', 'duplicate · ignored') : t('procesado', 'processed');
  return `<div class="row between" style="margin-bottom:12px;flex-wrap:wrap;gap:8px"><h2 style="font-size:26px">${t('Registro de webhooks', 'Webhook log')}</h2><button class="btn btn-sm" data-view="checkout">${ic('hook', 13)}${t('Mandar uno nuevo', 'Send a new one')}</button></div>
  <div class="card" style="padding:6px 10px;overflow-x:auto"><table class="t"><thead><tr><th>${t('Fecha', 'Date')}</th><th>${t('Evento', 'Event')}</th><th>${t('Orden', 'Order')}</th><th>${t('Respuesta', 'Response')}</th><th class="hide-m">ID</th></tr></thead><tbody>
  ${S.hooks.map(h => `<tr><td><small>${fmtDT(h.at)}</small></td><td><span class="chip ${h.type === 'order.approved' ? 'ok' : 'amber'}" style="font-family:var(--mono)">${h.type}</span></td><td style="font-family:var(--mono);font-size:12px">${esc(h.orderId)}</td><td><span class="chip ${h.code === 200 ? (h.note === 'dup' ? 'plum' : 'ok') : 'off'}">${h.code}</span> <small class="muted">${note(h)}</small></td><td class="hide-m" style="font-family:var(--mono);font-size:11.5px;color:var(--mut)">${esc(h.id)}</td></tr>`).join('')}
  </tbody></table></div>`;
}

/* ── Calendario ── */
function vCal() {
  const now = new Date();
  if (!S.cal) S.cal = { y: now.getFullYear(), m: now.getMonth() };
  const { y, m } = S.cal, first = new Date(y, m, 1), off = (first.getDay() + 6) % 7, dim = new Date(y, m + 1, 0).getDate();
  const cells = Math.ceil((off + dim) / 7) * 7, today = dkey(Date.now());
  const byDay = {}; S.sessions.forEach(s => (byDay[dkey(s.start)] = byDay[dkey(s.start)] || []).push(s));
  Object.values(byDay).forEach(a => a.sort((p, q) => p.start - q.start));
  const dows = EN ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
  let grid = dows.map(d => `<div class="dow">${d}</div>`).join('');
  for (let i = 0; i < cells; i++) {
    const d = new Date(y, m, 1 - off + i), k = dkey(d.getTime()), evs = byDay[k] || [];
    grid += `<button class="day ${d.getMonth() !== m ? 'out' : ''} ${k === today ? 'today' : ''} ${S.calSel === k ? 'sel' : ''}" data-a="day" data-id="${k}"><span class="dn">${d.getDate()}</span>${evs.map(s => `<span class="ev ${evClass(s.cid)}" data-a="ev" data-id="${s.id}">${fmtT(s.start)} ${esc(L(s.title))}</span>`).join('')}</button>`;
  }
  return `<div class="wrap fade"><div class="cal"><div><div class="cal-h"><h2>${cap1(first.toLocaleDateString(LOC, { month: 'long', year: 'numeric' }))}</h2><div class="nav"><button class="btn btn-sm" data-a="cal-today">${t('Hoy', 'Today')}</button><button class="icbtn" data-a="cal-move" data-id="-1" aria-label="${t('Mes anterior', 'Previous month')}">${ic('left', 15)}</button><button class="icbtn" data-a="cal-move" data-id="1" aria-label="${t('Mes siguiente', 'Next month')}">${ic('right', 15)}</button></div></div>
    <div class="grid">${grid}</div>
    <div class="row" style="gap:14px;margin-top:10px;flex-wrap:wrap">${S.courses.map(c => `<span class="row" style="gap:6px"><span class="ev ${evClass(c.id)}" style="width:14px;height:10px;padding:0"></span><small class="muted">${esc(L(c.title))}</small></span>`).join('')}</div></div>
    <aside>${calSide()}</aside></div></div>`;
}
function calSide() {
  const me = S.me && student(S.me);
  if (S.calForm) {
    const d = S.calSel || dkey(Date.now());
    return `<div class="card"><h3 style="font-size:20px">${t('Nuevo encuentro', 'New session')}</h3><p class="muted" style="margin:2px 0 12px;font-size:12.5px">${t('Vista de administración', 'Admin view')}</p>
      <div class="f"><label>${t('Curso', 'Course')}</label><select class="inp" id="nv-c">${S.courses.map(c => `<option value="${c.id}">${esc(L(c.title))}</option>`).join('')}</select></div>
      <div class="f"><label>${t('Título', 'Title')}</label><input class="inp" id="nv-t" placeholder="${t('Ej.: Encuentro 4 · Preguntas abiertas', 'E.g. Session 4 · Open Q&A')}"></div>
      <div class="grid2"><div class="f"><label>${t('Fecha', 'Date')}</label><input class="inp" type="date" id="nv-d" value="${d}"></div><div class="f"><label>${t('Hora', 'Time')}</label><input class="inp" type="time" id="nv-h" value="19:00"></div></div>
      <div class="f"><label>${t('Duración', 'Duration')}</label><select class="inp" id="nv-m">${[45, 60, 75, 90].map(x => `<option value="${x}" ${x === 60 ? 'selected' : ''}>${x} min</option>`).join('')}</select></div>
      <div class="err" id="nv-err"></div><div class="row"><button class="btn btn-rose" data-a="ev-save">${t('Guardar', 'Save')}</button><button class="btn" data-a="ev-form">${t('Cancelar', 'Cancel')}</button></div></div>`;
  }
  const add = `<button class="btn btn-sm" data-a="ev-form" style="margin-top:12px">${ic('plus', 13)}${t('Nuevo encuentro (admin)', 'New session (admin)')}</button>`;
  const s = S.calEv && S.sessions.find(x => x.id === S.calEv);
  if (s) {
    const c = course(s.cid), now = Date.now(), end = s.start + s.dur * MIN, e = me && enrOf(me.id, c.id), ok = hasAccess(e);
    const open = now >= s.start - 15 * MIN && now <= end, past = now > end;
    let why = '';
    if (!me) why = t('Iniciá sesión en el aula para unirte.', 'Log in to the classroom to join.');
    else if (!ok) why = t(`Necesitás una inscripción activa en «${L(c.title)}».`, `You need an active enrollment in “${L(c.title)}”.`);
    else if (past) why = t('Ya terminó: la grabación queda en el aula.', 'It already ended: the recording stays in the classroom.');
    else if (!open) why = t('El link se habilita 15 minutos antes.', 'The link opens 15 minutes before.');
    const going = me && s.rsvp.includes(me.id);
    return `<div class="card evd"><span class="chip ${evClass(s.cid) === 'w' ? 'amber' : evClass(s.cid) === 'c' ? 'plum' : 'rose'}" style="justify-self:start">${esc(L(c.title))}</span>
      <h3 style="font-size:22px">${esc(L(s.title))}</h3>
      <div class="row"><div class="time">${fmtT(s.start)}</div><div><b>${cap1(fmtD(s.start, { weekday: 'long', day: 'numeric', month: 'long' }))}</b><br><small class="muted">${s.dur} min · ${t('en vivo', 'live')}</small></div></div>
      ${open ? `<span class="chip ok" style="justify-self:start">${ic('live', 12)}${t('Ahora en vivo', 'Live now')}</span>` : ''}
      <small class="muted">${ic('users', 12)} ${s.rsvp.length} ${t('anotadas/os', 'signed up')}</small>
      <div class="row" style="flex-wrap:wrap"><button class="btn btn-rose" data-a="join" data-id="${s.id}" ${me && ok && open ? '' : 'disabled'}>${ic('video', 15)}${t('Unirme', 'Join')}</button>${!past ? `<button class="btn" data-a="rsvp" data-id="${s.id}" ${me && ok ? '' : 'disabled'}>${going ? ic('check', 14) + t('Anotada/o', 'Signed up') : t('Anotarme', 'Sign up')}</button>` : ''}<button class="btn btn-sm" data-a="ics" data-id="${s.id}">${ic('dl', 13)}.ics</button></div>
      ${why ? `<small class="muted">${ic('lock', 12)} ${why}</small>` : ''}
      <button class="btn btn-sm" data-a="ev-close" style="justify-self:start">${ic('left', 13)}${t('Ver próximos', 'See upcoming')}</button></div>${add}`;
  }
  const day = S.calSel, now = Date.now();
  const list = day ? S.sessions.filter(x => dkey(x.start) === day) : S.sessions.filter(x => x.start + x.dur * MIN > now).sort((a, b) => a.start - b.start).slice(0, 6);
  return `<div class="card"><h3 style="font-size:20px">${day ? cap1(fmtD(new Date(day + 'T12:00').getTime(), { weekday: 'long', day: 'numeric', month: 'long' })) : t('Próximos encuentros', 'Upcoming sessions')}</h3>
    <div class="evlist">${list.map(x => `<button data-a="ev" data-id="${x.id}"><span class="d"><small>${fmtD(x.start, { month: 'short' })}</small><b>${new Date(x.start).getDate()}</b></span><span style="min-width:0"><b style="display:block;font-size:13px">${esc(L(x.title))}</b><small class="muted">${fmtT(x.start)} · ${esc(L(course(x.cid).title))}</small></span></button>`).join('') || `<small class="muted">${t('No hay encuentros ese día.', 'No sessions that day.')}</small>`}</div>
    ${day ? `<button class="btn btn-sm" data-a="ev-close" style="margin-top:10px">${t('Ver próximos', 'See upcoming')}</button>` : ''}</div>${add}`;
}

/* ── Render ── */
function render() {
  renderBar();
  const v = { landing: vLanding, checkout: vCheckout, aula: vAula, admin: vAdmin, cal: vCal }[S.view] || vLanding;
  $('#main').innerHTML = v();
  $('#stamp').textContent = t('Demo recreada · datos de ejemplo', 'Recreated demo · sample data');
  if (S.view === 'aula') updPlayer();
}
function go(view) { stopVideo(); S.view = view; save(); render(); scrollTo(0, 0); }

/* ── Acciones ── */
const A = {
  close: closeModal,
  reset: () => { Object.keys(localStorage).filter(k => k.startsWith(P)).forEach(k => localStorage.removeItem(k)); location.reload(); },
  jump: (id, ev) => { ev.preventDefault(); const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); },
  buy: id => { F.cid = id; F.paid = null; F.err = ''; go('checkout'); },
  'new-purchase': () => { F.paid = null; render(); },
  pay: async () => {
    const c = course(F.cid);
    if (!F.name.trim()) F.err = t('Completá tu nombre.', 'Enter your name.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(F.email.trim())) F.err = t('Revisá el email: ahí te llega el acceso.', 'Check the email: that is where your access arrives.');
    else if (F.card.replace(/\D/g, '').length < 12) F.err = t('Número de tarjeta incompleto.', 'Incomplete card number.');
    else F.err = '';
    if (F.err) { render(); return; }
    F.busy = true; render(); await wait(900);
    const oid = 'ord_' + (++S.seq);
    F.busy = false; F.paid = oid; render();
    deliver(mkBody('order.approved', { id: oid, pid: c.pids[0], amount: c.price, name: F.name.trim(), email: F.email.trim() }));
  },
  resend: () => CON && deliver(CON.body),
  tamper: () => CON && deliver(Object.assign({}, CON.body, { id: CON.body.id }), { tamper: true }),
  'refund-last': () => CON && deliver(refundBody(CON.orderId)),
  welcome: () => {
    const w = S.welcome; if (!w) return; const st = student(w.sid), c = course(w.cid);
    modal(`${mhead(t('Bandeja de entrada', 'Inbox'))}<div class="mbox"><div class="mbox-h"><b>${t('De', 'From')}:</b> Ámbar &lt;hola@ambar.example&gt; · <b>${t('Para', 'To')}:</b> ${esc(dispEmail(st.email))}<br><b>${t('Asunto', 'Subject')}:</b> ${w.isNew ? t('Tu acceso al aula', 'Your classroom access') : t('Ya tenés tu nuevo curso', 'Your new course is ready')}</div>
      <div class="mbox-b"><h4>${t('¡Hola', 'Hi')}, ${esc(st.name.split(' ')[0])}!</h4><p>${t(`Tu inscripción a «${esc(L(c.title))}» está confirmada.`, `Your enrollment in “${esc(L(c.title))}” is confirmed.`)} ${w.isNew ? t('Creá tu contraseña para entrar al aula. Este link es de un solo uso y vence el ' + fmtD(w.exp) + '.', 'Set your password to enter the classroom. This link is single-use and expires on ' + fmtD(w.exp) + '.') : t('Entrá con tu cuenta de siempre.', 'Log in with your usual account.')}</p>
      ${w.isNew ? `<div class="f"><label>${t('Nueva contraseña', 'New password')}</label><input class="inp" type="password" value="demo-demo-demo" readonly></div>` : ''}
      <button class="btn btn-rose" data-a="welcome-enter">${w.isNew ? t('Crear mi contraseña y entrar', 'Set my password and log in') : t('Ir al aula', 'Go to the classroom')}</button></div></div>`);
  },
  'welcome-enter': () => { const w = S.welcome; S.me = w.sid; S.aula[w.sid] = w.cid; closeModal(); toast(t('Sesión iniciada', 'Logged in')); go('aula'); },
  'login-demo': () => { S.me = 's3'; S.aula.s3 = 'c1'; go('aula'); },
  logout: () => { S.me = null; go('aula'); },
  as: id => { S.me = id; toast(t('Viendo el aula como ', 'Viewing the classroom as ') + esc(student(id).name), 'eye'); go('aula'); },
  'aula-course': id => { stopVideo(); S.aula[S.me] = id; save(); render(); },
  lesson: id => { stopVideo(); const f = findLesson(id); S.aula['l_' + f.c.id] = id; save(); render(); const p = $('#player'); if (p && innerWidth < 1060) p.scrollIntoView({ block: 'start' }); },
  play: togglePlay,
  speed: () => { speed = speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1; updPlayer(); },
  done: id => { const p = S.prog[S.me] = S.prog[S.me] || {}; if (p[id]) delete p[id]; else { p[id] = 1; const f = findLesson(id); toast(t('Clase completada', 'Lesson completed')); addActivity(`${student(S.me).name} terminó «${f.l.title[0]}»`, `${student(S.me).name} finished “${f.l.title[1]}”`); } save(); render(); },
  pdf: id => {
    let found; S.courses.forEach(c => c.modules.forEach(m => m.pdfs.forEach(p => { if (p.id === id) found = { c, p }; })));
    const st = student(S.me), e = enrOf(S.me, found.c.id), ok = hasAccess(e);
    modal(`${mhead(esc(L(found.p.title)))}<div class="httpline">GET /api/pdfs/${id} → ${ok ? `<b class="ok">200 OK</b> · ${t('sesión', 'session')} ✓ · ${t('inscripción activa', 'active enrollment')} ✓` : `<b class="bad">403 Forbidden</b>`}</div>
      <div class="pdfpage"><h4>${esc(L(found.p.title))}</h4><small>${esc(L(found.c.title))} · ${t('página', 'page')} 1 / ${found.p.pages}</small>${[92, 80, 86, 60, 0, 74, 88, 50].map(w => w ? `<div class="ln" style="width:${w}%"></div>` : '<br>').join('')}<div class="wm">${esc(dispEmail(st.email))} · ${fmtD(Date.now(), { day: '2-digit', month: '2-digit', year: 'numeric' })}</div></div>
      <small class="muted">${t('El archivo no tiene URL pública: el servidor lo entrega solo si hay sesión e inscripción activa, y cada página lleva el email de quien lo descarga.', 'The file has no public URL: the server only serves it with a session and an active enrollment, and every page carries the downloader’s email.')}</small>`);
  },
  'pdf-direct': id => modal(`${mhead(t('Link directo al PDF', 'Direct PDF link'))}<div class="httpline">GET /api/pdfs/${esc(id)} → <b class="bad">403 Forbidden</b></div><p class="muted" style="margin:12px 0 0">${t('La sesión es válida, pero la inscripción ya no está activa. Aunque alguien guarde el link, el archivo deja de servirse.', 'The session is valid, but the enrollment is no longer active. Even if someone saved the link, the file is no longer served.')}</p><pre class="httpline" style="margin-top:10px;white-space:pre-wrap">{"error":"forbidden","reason":"enrollment_inactive"}</pre>`),
  'refund-ask': id => {
    const e = S.enr.find(x => x.id === id), c = course(e.cid), o = S.orders.find(x => x.id === e.orderId);
    modal(`${mhead(t('Pedir reembolso', 'Request a refund'))}<p class="muted">${t(`Se devuelven ${usd(o ? o.amount : c.price)} de la orden ${e.orderId}. La plataforma de cobro manda el webhook <b>order.refunded</b> y el acceso a «${esc(L(c.title))}» se cierra en el momento.`, `${usd(o ? o.amount : c.price)} from order ${e.orderId} will be refunded. The checkout platform sends the <b>order.refunded</b> webhook and access to “${esc(L(c.title))}” closes right away.`)}</p><div class="row"><button class="btn btn-rose" data-a="refund-do" data-id="${e.orderId}">${t('Confirmar reembolso', 'Confirm refund')}</button><button class="btn" data-a="close">${t('Cancelar', 'Cancel')}</button></div>`);
  },
  'refund-do': async oid => {
    closeModal(); stopVideo(); toast(t('Procesando el reembolso…', 'Processing the refund…'), 'clock');
    await deliver(refundBody(oid));
    toast(t('Webhook order.refunded recibido · acceso revocado', 'order.refunded webhook received · access revoked'), 'undo'); render();
  },
  adm: id => { S.admTab = id; save(); render(); },
  filter: id => { S.filter = id; save(); render(); },
  pub: id => { const c = course(id); c.published = !c.published; save(); render(); toast(c.published ? t('Curso publicado', 'Course published') : t('Curso en borrador: no aparece en la landing', 'Course set to draft: hidden from the landing')); },
  'pid-rm': (id, ev, el) => { const c = course(id); c.pids = c.pids.filter(p => p !== el.dataset.p); save(); render(); },
  'les-add': id => addLesson(id),
  acc: id => {
    const e = S.enr.find(x => x.id === id), st = student(e.sid), c = course(e.cid);
    e.active = !e.active; e.revoked = e.active ? null : { type: 'manual', at: Date.now() };
    if (e.active && expired(e)) e.expiresAt = Date.now() + 30 * DAY;
    addActivity(`${e.active ? 'Acceso reactivado' : 'Acceso pausado'}: ${st.name} → ${c.title[0]}`, `${e.active ? 'Access re-enabled' : 'Access paused'}: ${st.name} → ${c.title[1]}`);
    save(); render(); toast(e.active ? t('Acceso activado', 'Access enabled') : t('Acceso pausado', 'Access paused'));
  },
  grant: () => modal(`${mhead(t('Dar acceso manual', 'Grant access manually'))}<p class="muted" style="margin:0 0 12px">${t('Para becas, canjes o compras por fuera de la plataforma. Un reembolso nunca toca estos accesos.', 'For scholarships, trades or purchases outside the platform. A refund never touches these grants.')}</p>
    <div class="f"><label>${t('Persona', 'Person')}</label><select class="inp" id="g-s">${S.students.map(s => `<option value="${s.id}">${esc(s.name)} · ${esc(dispEmail(s.email))}</option>`).join('')}</select></div>
    <div class="f"><label>${t('Curso', 'Course')}</label><select class="inp" id="g-c">${S.courses.map(c => `<option value="${c.id}">${esc(L(c.title))}</option>`).join('')}</select></div>
    <div class="row"><button class="btn btn-rose" data-a="grant-do">${t('Dar acceso', 'Grant access')}</button><button class="btn" data-a="close">${t('Cancelar', 'Cancel')}</button></div>`),
  'grant-do': () => {
    const sid = $('#g-s').value, cid = $('#g-c').value, c = course(cid), st = student(sid);
    let e = enrOf(sid, cid);
    if (e) Object.assign(e, { active: true, revoked: null, source: 'manual', expiresAt: c.type === 'MONTHLY' ? Date.now() + 30 * DAY : null });
    else S.enr.push({ id: 'e' + rid(6), sid, cid, type: c.type, source: 'manual', orderId: null, created: Date.now(), active: true, expiresAt: c.type === 'MONTHLY' ? Date.now() + 30 * DAY : null, revoked: null });
    addActivity(`Acceso manual: ${st.name} → ${c.title[0]}`, `Manual access: ${st.name} → ${c.title[1]}`);
    closeModal(); save(); render(); toast(t('Acceso otorgado', 'Access granted'));
  },
  cron: () => {
    const list = S.enr.filter(e => e.active && expired(e));
    list.forEach(e => { e.active = false; e.revoked = { type: 'expired', at: Date.now() }; });
    if (list.length) addActivity(`Cron: ${list.length} suscripción(es) vencida(s) cerrada(s)`, `Cron: ${list.length} expired subscription(s) locked`);
    save();
    modal(`${mhead(t('Cron de vencimientos', 'Expiry cron'))}<div class="httpline" style="white-space:pre-wrap;line-height:1.6">GET /api/cron/expire-enrollments  <b class="ok">200</b>
${t('Authorization: Bearer ••••  (secreto del cron)', 'Authorization: Bearer ••••  (cron secret)')}
${t('buscando MONTHLY con expiresAt &lt; ahora y active = true…', 'looking for MONTHLY with expiresAt &lt; now and active = true…')}
${list.map(e => `  ✓ ${esc(student(e.sid).name)} · ${esc(L(course(e.cid).title))} · ${t('venció', 'expired')} ${fmtD(e.expiresAt)}`).join('\n') || '  ' + t('nada para cerrar', 'nothing to lock')}
${t(`${list.length} inscripción(es) desactivada(s)`, `${list.length} enrollment(s) deactivated`)}</div><p class="muted" style="margin:12px 0 0">${t('En producción corre todas las noches. Los vitalicios y los accesos manuales sin vencimiento no se tocan.', 'In production it runs every night. Lifetime and manual grants without expiry are never touched.')}</p>`);
    render();
  },
  day: id => { S.calSel = id; S.calEv = null; S.calForm = false; save(); render(); },
  ev: id => { S.calEv = id; S.calForm = false; save(); render(); },
  'ev-close': () => { S.calEv = null; S.calSel = null; save(); render(); },
  'goto-ev': id => { const s = S.sessions.find(x => x.id === id), d = new Date(s.start); S.cal = { y: d.getFullYear(), m: d.getMonth() }; S.calEv = id; S.calSel = dkey(s.start); go('cal'); },
  'cal-move': n => { let { y, m } = S.cal; m += +n; if (m < 0) { m = 11; y--; } if (m > 11) { m = 0; y++; } S.cal = { y, m }; save(); render(); },
  'cal-today': () => { const d = new Date(); S.cal = { y: d.getFullYear(), m: d.getMonth() }; S.calSel = dkey(Date.now()); S.calEv = null; save(); render(); },
  'ev-form': () => { S.calForm = !S.calForm; render(); },
  'ev-save': () => {
    const title = $('#nv-t').value.trim(), d = $('#nv-d').value, h = $('#nv-h').value;
    if (!title || !d || !h) { $('#nv-err').textContent = t('Completá título, fecha y hora.', 'Fill in title, date and time.'); return; }
    const start = new Date(`${d}T${h}`).getTime(); if (isNaN(start)) return;
    const s = { id: 'v' + rid(6), cid: $('#nv-c').value, title: [title, title], start, dur: +$('#nv-m').value, rsvp: [] };
    S.sessions.push(s); S.calForm = false; S.calEv = s.id; S.calSel = d; const dt = new Date(start); S.cal = { y: dt.getFullYear(), m: dt.getMonth() };
    addActivity(`Nuevo encuentro: ${title}`, `New session: ${title}`); save(); render(); toast(t('Encuentro creado', 'Session created'), 'cal');
  },
  rsvp: id => { const s = S.sessions.find(x => x.id === id), i = s.rsvp.indexOf(S.me); if (i > -1) s.rsvp.splice(i, 1); else { s.rsvp.push(S.me); toast(t('Te anotaste. Te avisamos por mail 1 h antes.', 'You’re in. We’ll email you 1 h before.'), 'cal'); } save(); render(); },
  join: id => {
    const s = S.sessions.find(x => x.id === id), me = student(S.me), others = s.rsvp.filter(x => x !== me.id).map(student).filter(Boolean);
    const tiles = [[t('Anfitriona', 'Host'), 'Á'], [esc(me.name.split(' ')[0]) + ' (' + t('vos', 'you') + ')', esc(initials(me.name))], ...others.map(o => [esc(o.name.split(' ')[0]), esc(initials(o.name))])].slice(0, 7);
    modal(`${mhead(esc(L(s.title)))}<div class="httpline">POST /api/live/${s.id}/join → <b class="ok">200</b> · ${t('inscripción activa', 'active enrollment')} ✓ · ${t('ventana horaria', 'time window')} ✓ · ${t('link firmado, vence en 2 h', 'signed link, expires in 2 h')}</div>
      <div class="room">${tiles.map(([n, i]) => `<div>${i}<small>${n}</small></div>`).join('')}</div><small class="muted">${t('Sala simulada: en la demo no se abre ninguna videollamada real.', 'Simulated room: no real video call is opened in this demo.')}</small>`);
  },
  ics: id => {
    const s = S.sessions.find(x => x.id === id), f = ts => new Date(ts).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
    const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ambar demo//ES', 'BEGIN:VEVENT', `UID:${s.id}@ambar.example`, `DTSTAMP:${f(Date.now())}`, `DTSTART:${f(s.start)}`, `DTEND:${f(s.start + s.dur * MIN)}`, `SUMMARY:${L(s.title)}`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = `${s.id}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t('Archivo .ics generado', '.ics file generated'), 'cal');
  }
};
function addLesson(cid) {
  const inp = document.querySelector(`[data-newles="${cid}"]`), v = inp && inp.value.trim(); if (!v) return;
  const c = course(cid), m = c.modules[c.modules.length - 1];
  m.lessons.push({ id: 'x' + rid(6), title: [v, v], dur: 600 });
  save(); render(); toast(t('Clase agregada al último módulo', 'Lesson added to the last module'));
}

/* ── Eventos ── */
document.addEventListener('click', ev => {
  if (ev.target.id === 'modal') { closeModal(); return; }
  const seek = ev.target.closest('#seek');
  if (seek) { const f = curLesson(), r = seek.getBoundingClientRect(); if (f) { S.pos[f.l.id] = Math.max(0, Math.min(1, (ev.clientX - r.left) / r.width)) * f.l.dur; updPlayer(); save(); } return; }
  const lg = ev.target.closest('[data-lang]');
  if (lg) { const u = new URL(location.href); if (lg.dataset.lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); location.href = u.toString(); return; }
  const v = ev.target.closest('[data-view]');
  if (v) { if (v.dataset.view === 'checkout') { F.paid = null; F.err = ''; } go(v.dataset.view); return; }
  const a = ev.target.closest('[data-a]');
  if (a && A[a.dataset.a]) { if (a.disabled) return; ev.stopPropagation(); A[a.dataset.a](a.dataset.id, ev, a); }
});
document.addEventListener('input', ev => {
  const el = ev.target;
  if (el.dataset.f) { F[el.dataset.f] = el.value; if (F.err) { F.err = ''; const e = $('#f-err'); if (e) e.textContent = ''; } }
  else if (el.dataset.note) { S.notes[el.dataset.note] = el.value; save(); const ok = $('#note-ok'); if (ok) ok.textContent = t('Guardado ✓', 'Saved ✓'); }
  else if (el.id === 'q') { S.q = el.value; save(); const pos = el.selectionStart; render(); const q = $('#q'); q.focus(); q.setSelectionRange(pos, pos); }
});
document.addEventListener('change', ev => {
  if (ev.target.name === 'cid') { F.cid = ev.target.value; render(); }
});
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && !$('#modal').hidden) closeModal();
  const el = ev.target;
  if (ev.key === 'Enter' && el.dataset && el.dataset.pid) {
    const v = el.value.trim().replace(/[^\w-]/g, ''), c = course(el.dataset.pid);
    if (!v) return;
    if (S.courses.some(x => x.pids.includes(v))) { toast(t('Ese ID ya está vinculado a un curso', 'That ID is already linked to a course'), 'x'); return; }
    c.pids.push(v); save(); render(); toast(t('Producto vinculado', 'Product linked'));
  }
  if (ev.key === 'Enter' && el.dataset && el.dataset.newles) addLesson(el.dataset.newles);
});

render();
})();
