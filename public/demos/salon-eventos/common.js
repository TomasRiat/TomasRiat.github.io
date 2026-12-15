/* Aurora — demo. Datos compartidos entre la web, el reservador y el panel.
   Todo vive en localStorage: lo que se reserva en la web aparece en el panel. */

(function () {
  /* ---------- Íconos (sprite SVG) ---------- */
  const P = {
    diamond: '<path d="M6 3h12l4 6-10 12L2 9z"/><path d="M2 9h20M9 3l3 18 3-18M6 3l3 6m9-6-3 6"/>',
    bell: '<path d="M4 18h16M6 18a6 6 0 0 1 12 0M12 9V7M10 7h4"/><path d="M3 21h18"/>',
    users: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.4 2.7-6 6-6s6 2.6 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2c2.8.3 5 2.6 5 5.8"/>',
    pin: '<path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    chef: '<path d="M7 13.5V20h10v-6.5"/><path d="M7 13.5A4 4 0 0 1 8 5.6 4 4 0 0 1 16 5.6a4 4 0 0 1 1 7.9"/><path d="M7 17h10"/>',
    cocktail: '<path d="M4 4h16l-8 9z"/><path d="M12 13v7M8 20h8M15 4l3-2"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6" rx="1.5"/><rect x="17" y="14" width="4" height="6" rx="1.5"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    tray: '<path d="M3 17h18M5 17a7 7 0 0 1 14 0M12 10V8"/><path d="M8 21h8"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.7 1.8 1.8.7-1.8.7L19 21l-.7-1.8-1.8-.7 1.8-.7z"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    card: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 10h19M6 15h4"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    wine: '<path d="M8 3h8l-.5 6a3.5 3.5 0 0 1-7 0z"/><path d="M12 12.5V20M8.5 20h7"/>',
    lotus: '<path d="M12 19c-4 0-8-2-9-6 3 0 6 1 9 4 3-3 6-4 9-4-1 4-5 6-9 6z"/><path d="M12 17c-2-2-3-5-2-9 1 .5 2 1.5 2 1.5S13 8.5 14 8c1 4 0 7-2 9z"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
    cake: '<path d="M4 21h16v-8H4z"/><path d="M4 16c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1 4 .5M12 13V9M12 7c-1-1 0-2.5 0-3 0 .5 1 2 0 3z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    star: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/><path d="M11.5 13.5 20 4"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    flower: '<circle cx="12" cy="10" r="2.3"/><path d="M12 7.7c0-3 3-3.5 3-1s-1.6 3-3 3.3M14.3 10c3 0 3.5 3 1 3s-3-1.6-3.3-3M12 12.3c0 3-3 3.5-3 1s1.6-3 3-3.3M9.7 10c-3 0-3.5-3-1-3s3 1.6 3.3 3M12 12.5V21M12 17c-2-.5-3.5-1.8-4-3.5"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4"/>',
    phone: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.3"/>',
    brain: '<path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 6 1V5a2 2 0 0 0-3-1zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-6 1"/>',
    zelle: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M8 8h8l-8 8h8M12 6v2M12 16v2"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    dollar: '<path d="M12 3v18M16.5 7.5C16 6 14.3 5 12 5c-2.8 0-4.5 1.3-4.5 3.2 0 4.3 9.3 2.4 9.3 7 0 2-1.9 3.3-4.8 3.3-2.5 0-4.3-1.1-4.8-2.8"/>',
    eye: '<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    download: '<path d="M12 4v12M7 11l5 5 5-5M4 20h16"/>'
  };
  const sprite = '<svg xmlns="http://www.w3.org/2000/svg" style="display:none">' +
    Object.entries(P).map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24">${v}</symbol>`).join('') + '</svg>';
  document.body.insertAdjacentHTML('afterbegin', sprite);
  const ico = (n, c = '') => `<svg class="ico ${c}"><use href="#i-${n}"/></svg>`;

  /* ---------- Fechas ---------- */
  const pad = n => String(n).padStart(2, '0');
  const iso = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  const hoy = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const DIAS = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  /* ---------- Idioma: inglés por defecto, español opcional ---------- */
  const LKEY = 'demo-salon-eventos-lang';
  let lang = 'en';
  try { lang = localStorage.getItem(LKEY) === 'es' ? 'es' : 'en'; } catch (e) { }
  const L = (en, es) => lang === 'es' ? es : en;
  const mes = (i, lg = lang) => lg === 'es' ? MESES[i] : MONTHS[i];
  const diaN = (i, lg = lang) => lg === 'es' ? DIAS[i] : DAYS[i];

  const fLarga = (s, lg = lang) => { const d = parse(s); return lg === 'es' ? `${DIAS[d.getDay()]} ${d.getDate()} de ${MESES[d.getMonth()]}` : `${DAYS[d.getDay()]}, ${MONTHS[d.getMonth()]} ${d.getDate()}`; };
  const fLargaC = (s, lg = lang) => { const t = fLarga(s, lg); return t[0].toUpperCase() + t.slice(1); };
  const fCorta = (s, lg = lang) => { const d = parse(s); return lg === 'es' ? `${d.getDate()} ${MESES[d.getMonth()].slice(0, 3)}` : `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}`; };
  const hora = h => {
    const H = Math.floor(h) % 24, half = h % 1;
    if (lang === 'es') return `${pad(H)}:${half ? '30' : '00'}`;
    return `${H % 12 || 12}${half ? ':30' : ''} ${H < 12 ? 'AM' : 'PM'}`;
  };
  const usd = n => lang === 'es' ? 'USD ' + Math.round(n).toLocaleString('es-AR') : '$' + Math.round(n).toLocaleString('en-US');

  // Nombres en inglés de tipos, servicios e incluidos (las tarifas guardadas quedan en español para el panel)
  const EN = {
    cumple: ['Birthdays', 'Celebrate in style'], corporativo: ['Corporate', 'Meetings, launches, dinners'], privado: ['Private dinner', 'Intimate and tailored'],
    vinos: ['Wine experience', 'Tastings and pairings'], wellness: ['Wellness', 'Mind, body, balance'], produccion: ['Productions', 'Photo, video and content'],
    especial: ['Special occasions', 'Anniversaries, showers, proposals'],
    catering: ['Chef & catering', 'Plated menu or finger food, your choice'], bar: ['Bar & bartender', 'Premium open bar with bartender'], dj: ['DJ & sound', 'DJ, sound system and ambient lighting'],
    seguridad: ['Security', 'Security staff during the event'], mozos: ['Extra waitstaff', 'One server per 15 guests'], flores: ['Floral design', 'Centerpieces and arrangements'], foto: ['Photography', 'Photographer + digital gallery']
  };
  const nom = x => lang === 'es' || !EN[x.id] ? x.nombre : EN[x.id][0];
  const sub = x => lang === 'es' || !EN[x.id] ? (x.sub || x.det) : EN[x.id][1];
  const INCL_EN = ['Event coordination', 'Setup, cleaning and teardown', 'Furniture and tableware'];
  const incluidos = () => lang === 'es' ? S.tarifas.incluidos : INCL_EN;

  function applyLang() {
    document.documentElement.lang = lang;
    if (lang === 'es') {
      document.querySelectorAll('[data-es]').forEach(el => { el.innerHTML = el.dataset.es; });
      document.querySelectorAll('[data-es-ph]').forEach(el => { el.placeholder = el.dataset.esPh; });
      document.querySelectorAll('[data-es-title]').forEach(el => { document.title = el.dataset.esTitle; });
    }
    document.querySelectorAll('.lang button').forEach(b => {
      b.classList.toggle('on', b.dataset.l === lang);
      b.onclick = () => { if (b.dataset.l === lang) return; try { localStorage.setItem(LKEY, b.dataset.l); } catch (e) { } location.reload(); };
    });
  }

  /* ---------- Tarifas de ejemplo (editables desde el panel) ---------- */
  const TARIFAS = {
    apertura: 10, cierre: 26, limpieza: 1, minHoras: 3, recargoFinde: 20, deposito: 30, capacidad: 100, retencionZelle: 48,
    tipos: [
      { id: 'cumple', nombre: 'Cumpleaños', sub: 'Celebrá con estilo', img: 'img/cumple.webp', ico: 'cake', hora: 350 },
      { id: 'corporativo', nombre: 'Corporativo', sub: 'Reuniones, lanzamientos, cenas', img: 'img/corporativo.webp', ico: 'briefcase', hora: 420 },
      { id: 'privado', nombre: 'Cena privada', sub: 'Íntimo y a tu medida', img: 'img/privado.webp', ico: 'chef', hora: 400 },
      { id: 'vinos', nombre: 'Wine experience', sub: 'Catas y maridajes', img: 'img/vinos.webp', ico: 'wine', hora: 300 },
      { id: 'wellness', nombre: 'Wellness', sub: 'Mente, cuerpo, equilibrio', img: 'img/wellness.webp', ico: 'lotus', hora: 220 },
      { id: 'produccion', nombre: 'Producciones', sub: 'Fotos, video y contenido', img: 'img/producciones.webp', ico: 'camera', hora: 180 },
      { id: 'especial', nombre: 'Ocasiones especiales', sub: 'Aniversarios, showers, pedidas', img: 'img/especiales.webp', ico: 'sparkle', hora: 420 }
    ],
    extras: [
      { id: 'catering', nombre: 'Chef & catering', det: 'Menú de pasos o finger food a elección', ico: 'chef', modo: 'persona', precio: 65 },
      { id: 'bar', nombre: 'Barra & bartender', det: 'Barra libre premium con bartender', ico: 'cocktail', modo: 'persona', precio: 42 },
      { id: 'dj', nombre: 'DJ & sonido', det: 'DJ, sonido e iluminación ambiental', ico: 'headphones', modo: 'fijo', precio: 650 },
      { id: 'seguridad', nombre: 'Seguridad', det: 'Personal de seguridad durante el evento', ico: 'shield', modo: 'hora', precio: 45 },
      { id: 'mozos', nombre: 'Mozos adicionales', det: 'Un mozo cada 15 invitados', ico: 'tray', modo: 'hora', precio: 60 },
      { id: 'flores', nombre: 'Ambientación floral', det: 'Centros de mesa y arreglos', ico: 'flower', modo: 'fijo', precio: 480 },
      { id: 'foto', nombre: 'Fotografía', det: 'Fotógrafo + galería digital', ico: 'camera', modo: 'fijo', precio: 550 }
    ],
    incluidos: ['Coordinación del evento', 'Montaje, limpieza y desarme', 'Mobiliario y vajilla']
  };

  /* ---------- Reservas de ejemplo (deterministas) ---------- */
  function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const NOMBRES = ['Valentina Rojas', 'Daniel Herrera', 'Camila Ortiz', 'Altamar Group', 'Sofía Méndez', 'Lucas Ferreira', 'Isabella Cruz', 'Andrés Salazar', 'Mariana López', 'Nicolás Vega', 'Gabriela Torres', 'Harbor Capital', 'Julia Navarro', 'Martín Acosta', 'Elena Ríos', 'Coastal Wellness Club', 'Tomás Aguirre', 'Paula Medina', 'Natalia Paredes', 'Federico Lagos', 'Carolina Benítez', 'Diego Montes', 'Luciana Ferrer', 'Summit Realty'];

  function seed() {
    const r = rng(20261028), base = hoy(), out = [];
    let n = 4100;
    const add = (fecha, inicio, dur, tipo) => {
      const nombre = NOMBRES[Math.floor(r() * NOMBRES.length)];
      const inv = 20 + Math.floor(r() * 16) * 5;
      const ex = {};
      TARIFAS.extras.forEach(e => { if (r() < .45) ex[e.id] = true; });
      const q = cotizar({ tipo, fecha, dur, invitados: inv, extras: ex }, TARIFAS);
      const pasada = parse(fecha) < base;
      const zelle = r() < .3;
      let estado = pasada ? 'completada' : 'confirmada';
      if (!pasada && zelle && r() < .45 && parse(fecha) > addDays(base, 6)) estado = 'pendiente';
      out.push({
        id: 'AUR-' + (n += 7 + Math.floor(r() * 30)), nombre, email: nombre.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z]+/g, '.') + '@mail.com',
        tel: '+1 (555) 010-' + (100 + Math.floor(r() * 899)), tipo, fecha, inicio, dur, invitados: inv, extras: ex,
        total: q.total, deposito: q.deposito, metodo: zelle ? 'zelle' : 'tarjeta', estado,
        creada: iso(addDays(parse(fecha), -(10 + Math.floor(r() * 50))))
      });
    };
    for (let i = -24; i <= 120; i++) {
      const d = addDays(base, i), dow = d.getDay(), f = iso(d), x = r();
      const tipoR = () => TARIFAS.tipos[Math.floor(r() * TARIFAS.tipos.length)].id;
      if (dow === 5 || dow === 6) {
        if (x < .62) add(f, 19 + (r() < .5 ? 0 : 1), 5, ['cumple', 'especial', 'privado', 'corporativo'][Math.floor(r() * 4)]);
        if (r() < .35) add(f, 11, 5, tipoR());
      } else if (dow === 0) {
        if (x < .4) add(f, 12, 4, ['wellness', 'vinos', 'especial'][Math.floor(r() * 3)]);
      } else {
        if (x < .22) add(f, 18, 4, ['corporativo', 'vinos', 'privado'][Math.floor(r() * 3)]);
        else if (x < .32) add(f, 10, 6, ['produccion', 'corporativo', 'wellness'][Math.floor(r() * 3)]);
      }
    }
    const bloqueos = [iso(addDays(base, 9 + ((8 - base.getDay()) % 7)))]; // un lunes de mantenimiento
    return { reservas: out, bloqueos };
  }

  /* ---------- Estado ---------- */
  const KEY = 'demo-salon-eventos-data-v1';
  let S = null;
  try { S = JSON.parse(localStorage.getItem(KEY)); } catch (e) { S = null; }
  if (!S || S.v !== 1 || S.dia !== iso(hoy())) {
    const s = seed();
    const prev = S && S.v === 1 ? S : null;
    S = { v: 1, dia: iso(hoy()), tarifas: prev ? prev.tarifas : JSON.parse(JSON.stringify(TARIFAS)), reservas: s.reservas.concat(prev ? prev.reservas.filter(x => x.web) : []), bloqueos: prev ? prev.bloqueos : s.bloqueos, chats: prev ? prev.chats || [] : [] };
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { } };
  save();

  /* ---------- Disponibilidad ---------- */
  function ocupado(fecha) {
    return S.reservas.filter(x => x.fecha === fecha && x.estado !== 'cancelada').map(x => [x.inicio, x.inicio + x.dur + S.tarifas.limpieza]);
  }
  function libreEn(fecha, inicio, dur) {
    const fin = inicio + dur + S.tarifas.limpieza;
    if (inicio < S.tarifas.apertura || inicio + dur > S.tarifas.cierre) return false;
    return ocupado(fecha).every(([a, b]) => fin <= a || inicio >= b);
  }
  function dia(fecha) {
    if (parse(fecha) < hoy()) return { estado: 'pasado' };
    if (S.bloqueos.includes(fecha)) return { estado: 'bloqueado' };
    const occ = ocupado(fecha);
    let libres = 0;
    for (let h = S.tarifas.apertura; h + S.tarifas.minHoras <= S.tarifas.cierre; h++) if (libreEn(fecha, h, S.tarifas.minHoras)) libres++;
    if (!libres) return { estado: 'reservado', occ };
    return { estado: occ.length ? 'parcial' : 'libre', occ };
  }
  function proximasLibres(n, desde = hoy()) {
    const out = [];
    for (let i = 1; out.length < n && i < 200; i++) {
      const f = iso(addDays(desde, i)), d = parse(f).getDay();
      if (d !== 5 && d !== 6) continue;
      const e = dia(f).estado;
      if (e === 'libre' || e === 'parcial') out.push({ fecha: f, estado: e });
    }
    return out;
  }

  /* ---------- Cotización ---------- */
  function cotizar(o, T = S.tarifas) {
    const tipo = T.tipos.find(t => t.id === o.tipo);
    const lineas = [];
    if (!tipo) return { lineas, total: 0, deposito: 0 };
    const dur = o.dur || 0, inv = o.invitados || 0;
    const base = tipo.hora * dur;
    lineas.push({ t: `${L('Venue', 'Salón')} · ${nom(tipo)}`, d: `${dur} h × ${usd(tipo.hora)}`, v: base });
    if (o.fecha) {
      const dw = parse(o.fecha).getDay();
      if ((dw === 5 || dw === 6) && T.recargoFinde) lineas.push({ t: L('Friday / Saturday', 'Viernes / sábado'), d: L(`+${T.recargoFinde}% on the venue rate`, `+${T.recargoFinde} % sobre el salón`), v: base * T.recargoFinde / 100 });
    }
    T.extras.forEach(e => {
      if (!o.extras || !o.extras[e.id]) return;
      const v = e.modo === 'persona' ? e.precio * inv : e.modo === 'hora' ? e.precio * dur : e.precio;
      const d = e.modo === 'persona' ? `${inv} ${L('guests', 'invitados')} × ${usd(e.precio)}` : e.modo === 'hora' ? `${dur} h × ${usd(e.precio)}` : L('Flat rate', 'Tarifa fija');
      lineas.push({ t: nom(e), d, v });
    });
    const total = lineas.reduce((a, l) => a + l.v, 0);
    return { lineas, total, deposito: Math.round(total * T.deposito / 100) };
  }

  /* ---------- UI: nav, toasts, revelado ---------- */
  function initNav() {
    applyLang();
    const nav = document.querySelector('.nav');
    if (nav && !nav.classList.contains('fixed-solid')) {
      const f = () => nav.classList.toggle('solid', scrollY > 30);
      addEventListener('scroll', f, { passive: true }); f();
    }
    const dr = document.querySelector('.drawer');
    document.querySelectorAll('[data-open-drawer]').forEach(b => b.onclick = () => dr.classList.add('open'));
    if (dr) dr.querySelectorAll('a,.close').forEach(a => a.addEventListener('click', () => dr.classList.remove('open')));
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
    document.querySelectorAll('.rv').forEach(el => io.observe(el));
  }
  function toast(txt, icon = 'check') {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast'; t.innerHTML = ico(icon) + `<span>${txt}</span>`;
    box.appendChild(t);
    setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300); }, 3200);
  }

  window.AUR = { S, save, DEF: TARIFAS, L, mes, diaN, MONTHS, DAYS, nom, sub, incluidos, get lang() { return lang; }, force: l => { lang = l; }, ico, iso, parse, hoy, addDays, fLarga, fLargaC, fCorta, hora, usd, MESES, DIAS, dia, libreEn, ocupado, proximasLibres, cotizar, toast, initNav, tipo: id => S.tarifas.tipos.find(t => t.id === id), reset: () => { try { localStorage.removeItem(KEY); } catch (e) { } location.reload(); } };
})();
