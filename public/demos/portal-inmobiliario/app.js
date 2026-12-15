/* Ceiba Propiedades · demo recreada (marca ficticia, propiedades y personas de ejemplo).
   Portal público con buscador + consulta por WhatsApp, y panel con pipeline, contactos, revendedores y flyers. */
'use strict';
const SLUG = 'portal-inmobiliario', PFX = 'demo-' + SLUG + '-', VER = 2;
let LANG = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const L = (o, lg = LANG) => (o && typeof o === 'object' && 'es' in o ? o[lg] ?? o.es : o);
const T2 = (es, en) => ({ es, en });
const rid = (n = 6) => Math.random().toString(36).slice(2, 2 + n).toUpperCase();
const DOMAIN = 'ceiba-propiedades.example';

const I = {
  es: {
    brandSub: 'Propiedades · Caribe mexicano', stamp: 'Demo recreada · datos de ejemplo', reset: 'Reiniciar demo', resetOk: 'Demo reiniciada',
    mPortal: 'Portal público', mAdmin: 'Panel interno', nHome: 'Propiedades', nFav: 'Favoritas', nPipe: 'Pipeline', nContacts: 'Contactos', nRes: 'Revendedores', nFlyer: 'Flyers y difusión',
    heroT: 'Tu lugar en el Caribe mexicano', heroP: 'Departamentos, casas y villas en renta y venta, de Cancún a Bacalar. Consultá directo por WhatsApp y te responde una persona.',
    zone: 'Zona', allZones: 'Todas las zonas', type: 'Tipo', allTypes: 'Todos los tipos', op: 'Operación', allOps: 'Todas', price: 'Precio', anyPrice: 'Cualquier precio', pickOp: 'Elegí operación', beds: 'Recámaras', anyBeds: 'Cualquiera', search: 'Buscar',
    found: (n) => (n === 1 ? '1 propiedad' : n + ' propiedades'), sort: 'Ordenar', s_rel: 'Destacadas primero', s_asc: 'Menor precio', s_desc: 'Mayor precio', clear: 'Limpiar filtros', empty: 'No hay propiedades con esos filtros. Probá con otra zona o sacá algún filtro.',
    favEmpty: 'Todavía no guardaste favoritas. Tocá el corazón en cualquier propiedad.', favAdd: 'Guardada en favoritas', favDel: 'Quitada de favoritas',
    op_venta: 'Venta', op_renta_temporal: 'Renta temporal', op_renta_permanente: 'Renta permanente', per_noche: '/ noche', per_mes: '/ mes', per_total: '',
    t_departamento: 'Departamento', t_casa: 'Casa', t_villa: 'Villa', t_penthouse: 'Penthouse', t_estudio: 'Estudio', t_terreno: 'Terreno', t_local: 'Local comercial',
    rec: 'rec.', bath: 'baños', m2: 'm²', guests: 'huésp.', recL: 'Recámaras', bathL: 'Baños', m2L: 'Superficie', capL: 'Capacidad', amen: 'Amenidades', cond: 'Condiciones', approx: 'Ubicación aproximada: mostramos un radio, no la dirección exacta.',
    c_min: 'Estancia mínima', c_in: 'Check-in / out', c_dep: 'Depósito', c_plazo: 'Plazo mínimo', c_pets: 'Mascotas', c_furn: 'Amueblado', c_maint: 'Mantenimiento', c_deliv: 'Entrega', c_credit: 'Acepta crédito', yes: 'Sí', no: 'No',
    nights: (n) => n + ' noches', months: (n) => n + ' meses', immediate: 'Inmediata',
    askWa: 'Consultar por WhatsApp', waT: 'Mensaje listo para enviar', yourName: 'Tu nombre', waSend: 'Enviar por WhatsApp (simulado)', waOk: 'Consulta enviada · entró como lead nuevo al pipeline',
    waMsg: (n, tt, ref, z, p, url, code) => `Hola, soy ${n}. Me interesa «${tt}» (${ref}) en ${z}, ${p}. ¿Sigue disponible?\n${url}${code ? `\nCódigo: ${code}` : ''}`,
    refBanner: (n, c) => `Estás navegando con el link de ${n} (código ${c}): las consultas se le atribuyen.`, refOff: 'Salir del link',
    pipeT: 'Pipeline de oportunidades', pipeP: 'Arrastrá cada cliente entre etapas. Las consultas del portal entran solas en «Nuevo».',
    k_active: 'Oportunidades activas', k_cons: 'Consultas · 7 días', k_closed: 'Cerrados este mes', k_pub: 'Propiedades publicadas',
    e_nuevo: 'Nuevo', e_contactado: 'Contactado', e_mostrando: 'Mostrando', e_negociando: 'Negociando', e_cerrado: 'Cerrado', e_perdido: 'Perdido',
    ed_nuevo: 'Recién llegó, todavía sin contactar.', ed_contactado: 'Ya le escribiste, esperando respuesta.', ed_mostrando: 'Opciones enviadas o visita coordinada.', ed_negociando: 'Definiendo precio, fechas o condiciones.', ed_cerrado: 'Rentó o compró.', ed_perdido: 'No siguió: anotá por qué.',
    moved: (n, e) => `${n} → ${e}`, follow: 'Próximo seguimiento', late: 'atrasado', today: 'hoy', notes: 'Notas', property: 'Propiedad', stage: 'Etapa', save: 'Guardar', cancel: 'Cancelar', saved: 'Cambios guardados',
    ch_whatsapp: 'WhatsApp', ch_formulario: 'Formulario', ch_revendedor: 'Revendedor', ch_alerta: 'Alerta de búsqueda', client: 'Cliente', phone: 'Teléfono',
    newLead: 'Nueva oportunidad', leadAdded: 'Oportunidad creada',
    conT: 'Contactos', conP: 'Colegas inmobiliarios y propietarios que traen propiedades. El público nunca ve de quién es cada una.',
    colega: 'Colega', propietario: 'Propietario', allC: 'Todos', name: 'Nombre', agency: 'Inmobiliaria', props: 'Propiedades', addC: 'Nuevo contacto', cAdded: 'Contacto agregado', searchC: 'Buscar contacto', note: 'Nota',
    resT: 'Revendedores', resP: 'Ven las propiedades disponibles (sin saber de qué colega son), comparten links con su código y suman clientes.',
    commission: 'Comisión para revendedores', active: 'Activo', inactive: 'Inactivo', cons: 'Consultas', leads: 'Clientes', lastSeen: 'Último acceso', never: 'nunca',
    pubLink: 'Link para compartir', accLink: 'Link de acceso personal', regen: 'Regenerar acceso', regenOk: 'Link nuevo generado · el anterior dejó de funcionar', openRef: 'Navegar como su link', copied: 'Copiado', addR: 'Nuevo revendedor', rAdded: 'Revendedor agregado',
    ago: (m) => (m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} d`),
    flT: 'Flyers y difusión', flP: 'Elegí una propiedad y el formato: el flyer y el texto para WhatsApp se arman solos, listos para mandar a revendedores.',
    fProp: 'Propiedad', fFmt: 'Formato', fA4: 'A4 para imprimir', fPost: 'Post 4:5', fLang: 'Idioma del flyer', fPrice: 'Mostrar precio', fTheme: 'Paleta', fCode: 'Código de revendedor', none: 'Sin código',
    fText: 'Texto de difusión', copyTxt: 'Copiar texto', dlPng: 'Descargar PNG', printA4: 'Imprimir A4', txtCopied: 'Texto copiado', pngOk: 'PNG generado',
    flCta: 'Consultá por WhatsApp', flScan: 'Escaneá para ver fotos y ubicación',
    diff: (tt, z, p, sp, url, code) => `🌴 ${tt}\n📍 ${z}\n💰 ${p}\n${sp}\n\nMás info y fotos 👉 ${url}${code ? `?ref=${code}` : ''}`,
  },
  en: {
    brandSub: 'Real estate · Mexican Caribbean', stamp: 'Recreated demo · sample data', reset: 'Reset demo', resetOk: 'Demo reset',
    mPortal: 'Public portal', mAdmin: 'Back office', nHome: 'Properties', nFav: 'Favorites', nPipe: 'Pipeline', nContacts: 'Contacts', nRes: 'Resellers', nFlyer: 'Flyers & broadcasts',
    heroT: 'Your place in the Mexican Caribbean', heroP: 'Apartments, houses and villas for rent and sale, from Cancún to Bacalar. Message us on WhatsApp and a real person replies.',
    zone: 'Area', allZones: 'All areas', type: 'Type', allTypes: 'All types', op: 'Listing', allOps: 'All', price: 'Price', anyPrice: 'Any price', pickOp: 'Pick a listing type', beds: 'Bedrooms', anyBeds: 'Any', search: 'Search',
    found: (n) => (n === 1 ? '1 property' : n + ' properties'), sort: 'Sort', s_rel: 'Featured first', s_asc: 'Lowest price', s_desc: 'Highest price', clear: 'Clear filters', empty: 'No properties match those filters. Try another area or remove a filter.',
    favEmpty: 'No favorites yet. Tap the heart on any property.', favAdd: 'Saved to favorites', favDel: 'Removed from favorites',
    op_venta: 'For sale', op_renta_temporal: 'Vacation rental', op_renta_permanente: 'Long-term rental', per_noche: '/ night', per_mes: '/ month', per_total: '',
    t_departamento: 'Apartment', t_casa: 'House', t_villa: 'Villa', t_penthouse: 'Penthouse', t_estudio: 'Studio', t_terreno: 'Land', t_local: 'Retail space',
    rec: 'bd', bath: 'ba', m2: 'm²', guests: 'guests', recL: 'Bedrooms', bathL: 'Bathrooms', m2L: 'Area', capL: 'Sleeps', amen: 'Amenities', cond: 'Terms', approx: 'Approximate location: we show a radius, not the exact address.',
    c_min: 'Minimum stay', c_in: 'Check-in / out', c_dep: 'Deposit', c_plazo: 'Minimum term', c_pets: 'Pets', c_furn: 'Furnished', c_maint: 'HOA fee', c_deliv: 'Delivery', c_credit: 'Mortgage OK', yes: 'Yes', no: 'No',
    nights: (n) => n + ' nights', months: (n) => n + ' months', immediate: 'Immediate',
    askWa: 'Ask on WhatsApp', waT: 'Message ready to send', yourName: 'Your name', waSend: 'Send on WhatsApp (simulated)', waOk: 'Inquiry sent · added as a new lead in the pipeline',
    waMsg: (n, tt, ref, z, p, url, code) => `Hi, I'm ${n}. I'm interested in "${tt}" (${ref}) in ${z}, ${p}. Is it still available?\n${url}${code ? `\nCode: ${code}` : ''}`,
    refBanner: (n, c) => `You are browsing through ${n}'s link (code ${c}): inquiries are attributed to them.`, refOff: 'Leave link',
    pipeT: 'Opportunity pipeline', pipeP: 'Drag each client between stages. Portal inquiries land in "New" automatically.',
    k_active: 'Active opportunities', k_cons: 'Inquiries · 7 days', k_closed: 'Closed this month', k_pub: 'Published properties',
    e_nuevo: 'New', e_contactado: 'Contacted', e_mostrando: 'Showing', e_negociando: 'Negotiating', e_cerrado: 'Closed', e_perdido: 'Lost',
    ed_nuevo: 'Just arrived, not contacted yet.', ed_contactado: 'Messaged, waiting for a reply.', ed_mostrando: 'Options sent or viewing booked.', ed_negociando: 'Agreeing on price, dates or terms.', ed_cerrado: 'Rented or bought.', ed_perdido: 'Dropped out: note why.',
    moved: (n, e) => `${n} → ${e}`, follow: 'Next follow-up', late: 'overdue', today: 'today', notes: 'Notes', property: 'Property', stage: 'Stage', save: 'Save', cancel: 'Cancel', saved: 'Changes saved',
    ch_whatsapp: 'WhatsApp', ch_formulario: 'Form', ch_revendedor: 'Reseller', ch_alerta: 'Search alert', client: 'Client', phone: 'Phone',
    newLead: 'New opportunity', leadAdded: 'Opportunity created',
    conT: 'Contacts', conP: 'Fellow agents and owners who bring properties. The public never sees who each one belongs to.',
    colega: 'Agent', propietario: 'Owner', allC: 'All', name: 'Name', agency: 'Agency', props: 'Properties', addC: 'New contact', cAdded: 'Contact added', searchC: 'Search contacts', note: 'Note',
    resT: 'Resellers', resP: 'They see available properties (without knowing whose they are), share links with their code and add clients.',
    commission: 'Reseller commission', active: 'Active', inactive: 'Inactive', cons: 'Inquiries', leads: 'Clients', lastSeen: 'Last access', never: 'never',
    pubLink: 'Shareable link', accLink: 'Personal access link', regen: 'Regenerate access', regenOk: 'New link generated · the old one stopped working', openRef: 'Browse as their link', copied: 'Copied', addR: 'New reseller', rAdded: 'Reseller added',
    ago: (m) => (m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`),
    flT: 'Flyers & broadcasts', flP: 'Pick a property and a format: the flyer and the WhatsApp text are built for you, ready to send to resellers.',
    fProp: 'Property', fFmt: 'Format', fA4: 'A4 print', fPost: '4:5 post', fLang: 'Flyer language', fPrice: 'Show price', fTheme: 'Palette', fCode: 'Reseller code', none: 'No code',
    fText: 'Broadcast text', copyTxt: 'Copy text', dlPng: 'Download PNG', printA4: 'Print A4', txtCopied: 'Text copied', pngOk: 'PNG generated',
    flCta: 'Ask on WhatsApp', flScan: 'Scan for photos and location',
    diff: (tt, z, p, sp, url, code) => `🌴 ${tt}\n📍 ${z}\n💰 ${p}\n${sp}\n\nMore info and photos 👉 ${url}${code ? `?ref=${code}` : ''}`,
  },
};
const t = (k, ...a) => { const v = I[LANG][k] ?? I.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const tl = (lg, k, ...a) => { const v = I[lg][k] ?? I.es[k]; return typeof v === 'function' ? v(...a) : v; };
const FX = 18.4;
const LOC = (lg = LANG) => (lg === 'en' ? 'en-US' : 'es-MX');
const money = (v, cur, lg = LANG) => (cur === 'USD' ? 'US$ ' : 'MX$ ') + Math.round(v).toLocaleString(LOC(lg));
const priceTxt = (p, lg = LANG) => money(p.precio, p.moneda, lg) + (p.operacion === 'renta_temporal' ? ' ' + tl(lg, 'per_noche') : p.operacion === 'renta_permanente' ? ' ' + tl(lg, 'per_mes') : '');
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = (off = 0) => new Date(today0().getTime() + off * DAY).toISOString().slice(0, 10);
const daysFrom = (s) => Math.round((new Date(s + 'T00:00:00') - today0()) / DAY);
const fdate = (s) => new Date(s + 'T12:00:00').toLocaleDateString(LOC(), { day: 'numeric', month: 'short' });

const ICO = {
  home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>', fav: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
  pipe: '<path d="M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z"/>', contacts: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M21.5 20a6.5 6.5 0 0 0-4-6"/>',
  res: '<path d="M12 3l2.4 2 3.1-.3.8 3 2.6 1.8-1.3 2.9 1.3 2.9-2.6 1.8-.8 3-3.1-.3L12 21l-2.4-2-3.1.3-.8-3L3.1 14.6l1.3-2.9-1.3-2.9 2.6-1.8.8-3 3.1.3z"/>', flyer: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M8 7h8v5H8zM8 15h8M8 18h5"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>', panel: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
  bed: '<path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3h-8v6M3 15h18"/><circle cx="6.5" cy="11.5" r="1.5"/>', bath: '<path d="M4 12h16v3a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM6 12V6a2 2 0 0 1 4 0"/>', area: '<path d="M4 4h16v16H4z"/><path d="M4 9h5V4M20 15h-5v5"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.5 1.5c-3.5.5-8-4-7.5-7.5L10.2 7l1 2z"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>', plus: '<path d="M12 5v14M5 12h14"/>', dl: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>', print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>', link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
};
const ico = (k, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* ───────── Ilustraciones generativas de propiedades (SVG propio, nunca fotos) ───────── */
let gid = 0;
const hash = (s) => { let h = 7; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h; };
function art(p, attrs = '') {
  const g = 'p' + ++gid, h = hash(p.id);
  const skies = [['#8fd0e2', '#eef6f1'], ['#f2a46c', '#fbe2c0'], ['#7488bd', '#f3c9a6'], ['#9fd6dd', '#fdf1d8']];
  const sky = skies[h % skies.length], wall = ['#f6f0e4', '#efe2cc', '#f4e9e1', '#e9efe9'][(h >>> 3) % 4], acc = ['#1f4d3f', '#11968f', '#c8643b', '#0f5d78'][(h >>> 5) % 4];
  const coast = p.zona !== 'Bacalar' && !['terreno', 'local'].includes(p.tipo), sunX = 60 + (h % 260);
  let s = `<defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sky[0]}"/><stop offset="1" stop-color="${sky[1]}"/></linearGradient><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1fb0b0"/><stop offset="1" stop-color="#0d7f8a"/></linearGradient><linearGradient id="${g}g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#bfe6ec"/><stop offset="1" stop-color="#6fb3c4"/></linearGradient></defs>
  <rect width="400" height="260" fill="url(#${g}s)"/><circle cx="${sunX}" cy="62" r="22" fill="#fff4d8" opacity=".9"/>`;
  s += coast ? `<rect y="150" width="400" height="50" fill="url(#${g}w)"/><path d="M0 160q50-6 100 0t100 0 100 0 100 0" stroke="#fff" stroke-opacity=".35" fill="none" stroke-width="2"/>` : p.zona === 'Bacalar' ? `<rect y="152" width="400" height="48" fill="#5ec6d3"/><rect y="168" width="400" height="32" fill="#2e8fb3" opacity=".7"/>` : `<path d="M0 170q60-40 120-20t140-10 140 10v50H0z" fill="#3f7a4c"/>`;
  const palm = (x, sc = 1) => `<g transform="translate(${x} 0) scale(${sc} 1)"><path d="M0 230q6-50 20-96" stroke="#5a4632" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#2f6b4f" transform="translate(20 134)"><path d="M0 0q-30-6-48 12 24-6 48-12z"/><path d="M0 0q24-18 50-8-26 0-50 8z"/><path d="M0 0q-6-28 14-42-6 22-14 42z"/><path d="M0 0q-30 8-34 36 14-24 34-36z"/><path d="M0 0q30 6 36 30-14-20-36-30z"/></g></g>`;
  const win = (x, y, w, hh, cols, rows, gx = 6, gy = 8) => { let o = ''; const cw = (w - gx * (cols + 1)) / cols, ch = (hh - gy * (rows + 1)) / rows; for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) o += `<rect x="${x + gx + c * (cw + gx)}" y="${y + gy + r * (ch + gy)}" width="${cw}" height="${ch}" rx="2" fill="url(#${g}g)"/>`; return o; };
  const B = {
    departamento: `<rect x="236" y="92" width="70" height="128" fill="${wall}" opacity=".7"/><rect x="140" y="60" width="104" height="160" fill="${wall}"/>${win(140, 60, 104, 160, 3, 6)}<g stroke="${acc}" stroke-width="3">${[86, 112, 138, 164, 190].map((y) => `<path d="M140 ${y}h104"/>`).join('')}</g>`,
    penthouse: `<rect x="150" y="70" width="110" height="150" fill="${wall}"/>${win(150, 96, 110, 124, 3, 5)}<rect x="144" y="62" width="122" height="34" fill="url(#${g}g)" stroke="${acc}" stroke-width="3"/><path d="M140 58h130" stroke="${acc}" stroke-width="5"/><rect x="262" y="120" width="60" height="100" fill="${wall}" opacity=".7"/>`,
    casa: `<rect x="130" y="142" width="150" height="78" fill="${wall}"/><path d="M118 146l87-52 87 52z" fill="${acc}"/>${win(140, 152, 60, 40, 2, 1)}<rect x="222" y="170" width="28" height="50" rx="3" fill="${acc}" opacity=".85"/>`,
    villa: `<rect x="96" y="150" width="210" height="58" fill="${wall}"/><rect x="150" y="116" width="120" height="36" fill="${wall}"/><path d="M90 150h222M144 116h132" stroke="${acc}" stroke-width="5"/>${win(100, 158, 120, 40, 3, 1)}${win(156, 120, 110, 30, 3, 1, 6, 5)}<rect x="110" y="212" width="180" height="16" rx="3" fill="#29c1c6"/>`,
    estudio: `<rect x="150" y="104" width="100" height="116" fill="${wall}"/>${[0, 1, 2].map((r) => [0, 1, 2].map((c) => `<path d="M${160 + c * 30} ${142 + r * 34}v-14a10 10 0 0 1 20 0v14z" fill="url(#${g}g)"/>`).join('')).join('')}<path d="M144 104h112" stroke="${acc}" stroke-width="5"/>`,
    terreno: `<path d="M0 200q100-30 200-10t200-6v76H0z" fill="#5f8f4e"/><g fill="#2f6b3f">${[40, 90, 300, 350].map((x) => `<circle cx="${x}" cy="175" r="26"/>`).join('')}</g><path d="M120 214l40-26h120l-30 26z" fill="#c8b48a" opacity=".85"/><g stroke="#8a5a30" stroke-width="3">${[[120, 214], [160, 188], [280, 188], [250, 214]].map(([x, y]) => `<path d="M${x} ${y}v-16"/>`).join('')}</g><path d="M120 200l40-26h120l-30 26z" fill="none" stroke="${acc}" stroke-dasharray="6 4" stroke-width="2"/>`,
    local: `<rect x="110" y="110" width="190" height="110" fill="${wall}"/><path d="M104 132h202l-12 22H116z" fill="${acc}"/><g fill="#fff" opacity=".7">${[0, 1, 2, 3, 4].map((i) => `<path d="M${118 + i * 36} 132h18l-4 22h-18z"/>`).join('')}</g>${win(120, 156, 110, 60, 2, 1)}<rect x="244" y="162" width="40" height="58" fill="${acc}" opacity=".8"/>`,
  };
  s += p.tipo === 'hero' ? '' : B[p.tipo] || B.departamento;
  s += `<path d="M0 214q200-22 400 0v46H0z" fill="${coast ? '#efdcb5' : '#7aa765'}"/>` + (p.tipo === 'terreno' ? '' : palm(40) + palm(320, -1));
  return `<svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" ${attrs} aria-hidden="true">${s}</svg>`;
}
function mapArt(p) {
  const h = hash(p.id), cx = 120 + (h % 160), cy = 50 + (h % 30);
  return `<svg viewBox="0 0 400 120" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="120" fill="#e7efe3"/><path d="M300 0q-30 40-10 70t-20 50h130V0z" fill="#9ed6dc"/><g stroke="#fff" stroke-width="6" fill="none"><path d="M0 70h280M120 0v120M200 30q40 20 60 90"/></g><g stroke="#d9e3d4" stroke-width="2"><path d="M0 30h260M40 0v120M0 100h260"/></g><circle cx="${cx}" cy="${cy}" r="30" fill="#11968f" opacity=".18" stroke="#11968f" stroke-width="2"/><circle cx="${cx}" cy="${cy}" r="4" fill="#11968f"/></svg>`;
}

/* ───────── datos de ejemplo ───────── */
const AM = { alberca: T2('Alberca', 'Pool'), vista: T2('Vista al mar', 'Ocean view'), playa: T2('Frente a la playa', 'Beachfront'), amueblado: T2('Amueblado', 'Furnished'), pet: T2('Pet friendly', 'Pet friendly'), estac: T2('Estacionamiento', 'Parking'), gym: T2('Gimnasio', 'Gym'), roof: T2('Roof / terraza', 'Rooftop'), seg: T2('Seguridad 24 h', '24-h security'), cowork: T2('Coworking', 'Coworking') };
const ZONAS = ['Cancún', 'Playa del Carmen', 'Tulum', 'Puerto Morelos', 'Puerto Aventuras', 'Akumal', 'Isla Mujeres', 'Bacalar'];
const TIPOS = ['departamento', 'casa', 'villa', 'penthouse', 'estudio', 'terreno', 'local'];
const OPS = ['venta', 'renta_temporal', 'renta_permanente'];
const P = (id, tipo, operacion, zona, col, tt, precio, moneda, rec, banos, m2, cap, am, d, extra = {}) => ({ id, tipo, operacion, zona, colonia: col, titulo: tt, precio, moneda, recamaras: rec, banos, m2, capacidad: cap, amen: am, desc: d, ...extra });
const PROPS = [
  P('CB-1042', 'departamento', 'venta', 'Cancún', T2('Zona Hotelera', 'Hotel Zone'), T2('Departamento con vista al mar en Zona Hotelera', 'Ocean-view apartment in the Hotel Zone'), 385000, 'USD', 2, 2, 118, 6, ['alberca', 'vista', 'gym', 'amueblado'], T2('Piso alto con balcón corrido, cocina abierta y acceso a club de playa del edificio.', 'High floor with a wraparound balcony, open kitchen and access to the building\'s beach club.'), { destacada: true, mantenimiento: 'US$ 380', entrega: 'inmediata', credito: true }),
  P('CB-1043', 'penthouse', 'venta', 'Playa del Carmen', T2('A dos cuadras de la playa', 'Two blocks from the beach'), T2('Penthouse con roof privado y jacuzzi', 'Penthouse with private rooftop and hot tub'), 640000, 'USD', 3, 3.5, 210, 8, ['roof', 'alberca', 'vista', 'estac'], T2('Doble altura, roof con jacuzzi y vista al mar desde la sala.', 'Double-height living, rooftop with hot tub and sea views from the living room.'), { destacada: true, mantenimiento: 'US$ 520', entrega: 'inmediata', credito: false }),
  P('CB-1044', 'villa', 'renta_temporal', 'Tulum', T2('Región selva', 'Jungle area'), T2('Villa con alberca privada entre la selva', 'Villa with private pool in the jungle'), 420, 'USD', 4, 4, 320, 8, ['alberca', 'amueblado', 'estac', 'pet'], T2('Cuatro suites, alberca privada y cocina equipada. Ideal para familias o grupos.', 'Four suites, private pool and full kitchen. Great for families or groups.'), { destacada: true, min: 3, inout: '15:00 / 11:00', deposito: 'US$ 500' }),
  P('CB-1045', 'estudio', 'renta_permanente', 'Playa del Carmen', T2('Centro', 'Downtown'), T2('Estudio amueblado a pasos de la Quinta', 'Furnished studio steps from Fifth Avenue'), 18500, 'MXN', 1, 1, 42, 2, ['amueblado', 'pet', 'cowork'], T2('Luminoso, con cocineta, aire acondicionado e internet de fibra.', 'Bright, with kitchenette, A/C and fiber internet.'), { plazo: 12, deposito: T2('1 mes', '1 month') }),
  P('CB-1046', 'casa', 'venta', 'Puerto Morelos', T2('Privada con seguridad', 'Gated community'), T2('Casa en privada con jardín y alberca común', 'House in a gated community with garden and shared pool'), 298000, 'USD', 3, 2.5, 165, 6, ['alberca', 'seg', 'estac', 'pet'], T2('Planta baja con jardín, tres recámaras y estudio. A 10 minutos de la playa.', 'Ground floor with garden, three bedrooms and a study. 10 minutes from the beach.'), { mantenimiento: 'MX$ 2,400', entrega: 'inmediata', credito: true }),
  P('CB-1047', 'departamento', 'renta_temporal', 'Bacalar', T2('Frente a la laguna', 'Lagoon front'), T2('Departamento frente a la laguna de los siete colores', 'Apartment facing the lagoon of seven colors'), 150, 'USD', 2, 1, 75, 4, ['vista', 'amueblado', 'estac'], T2('Muelle privado, kayaks incluidos y terraza para ver el amanecer.', 'Private dock, kayaks included and a terrace for sunrise.'), { min: 2, inout: '14:00 / 11:00', deposito: 'US$ 200' }),
  P('CB-1048', 'terreno', 'venta', 'Tulum', T2('Zona residencial', 'Residential area'), T2('Terreno residencial a 10 minutos de la playa', 'Residential lot 10 minutes from the beach'), 89000, 'USD', 0, 0, 450, 0, ['seg'], T2('Lote con servicios a pie de lote, ideal para casa o villas de renta.', 'Lot with utilities at the property line, ideal for a house or rental villas.'), { entrega: 'inmediata', credito: false }),
  P('CB-1049', 'departamento', 'renta_permanente', 'Tulum', T2('Cerca del centro', 'Near downtown'), T2('Departamento de 2 recámaras con rooftop', '2-bedroom apartment with rooftop'), 32000, 'MXN', 2, 2, 96, 4, ['roof', 'alberca', 'amueblado', 'gym'], T2('Rooftop con alberca, gimnasio y coworking en el edificio.', 'Rooftop pool, gym and coworking in the building.'), { plazo: 6, deposito: T2('2 meses', '2 months') }),
  P('CB-1050', 'casa', 'venta', 'Akumal', T2('Frente al mar', 'Oceanfront'), T2('Casa frente al mar con acceso directo a la bahía', 'Oceanfront house with direct bay access'), 1150000, 'USD', 4, 4.5, 360, 10, ['playa', 'vista', 'alberca', 'estac'], T2('Arquitectura contemporánea, alberca infinita y salida directa a la playa.', 'Contemporary architecture, infinity pool and direct beach access.'), { destacada: true, mantenimiento: 'US$ 900', entrega: 'inmediata', credito: false }),
  P('CB-1051', 'local', 'renta_permanente', 'Cancún', T2('Avenida principal', 'Main avenue'), T2('Local comercial sobre avenida con estacionamiento', 'Retail space on a main avenue with parking'), 45000, 'MXN', 0, 1, 130, 0, ['estac', 'seg'], T2('Frente de 12 metros, alto flujo peatonal y vehicular.', '12-meter frontage with heavy foot and car traffic.'), { plazo: 24, deposito: T2('2 meses', '2 months') }),
  P('CB-1052', 'penthouse', 'renta_temporal', 'Puerto Aventuras', T2('Junto a la marina', 'By the marina'), T2('Penthouse con vista a la marina', 'Penthouse overlooking the marina'), 310, 'USD', 3, 3, 190, 6, ['vista', 'roof', 'alberca', 'amueblado'], T2('Terraza con asador, vista a la marina y al mar, club de golf cerca.', 'Terrace with grill, marina and sea views, golf club nearby.'), { min: 4, inout: '16:00 / 11:00', deposito: 'US$ 400' }),
  P('CB-1053', 'departamento', 'renta_permanente', 'Cancún', T2('Zona residencial', 'Residential area'), T2('Departamento familiar con alberca y seguridad', 'Family apartment with pool and security'), 26000, 'MXN', 3, 2, 128, 6, ['alberca', 'seg', 'estac', 'pet'], T2('Cerca de escuelas y plazas, con área de juegos y alberca.', 'Near schools and shopping, with a playground and pool.'), { plazo: 12, deposito: T2('1 mes', '1 month') }),
  P('CB-1054', 'casa', 'renta_temporal', 'Isla Mujeres', T2('Costa este', 'East coast'), T2('Casa de estilo maya contemporáneo', 'Contemporary Mayan-style house'), 260, 'USD', 3, 2, 150, 6, ['vista', 'alberca', 'amueblado'], T2('Techos de palapa, alberca de agua salada y atardeceres sobre el mar.', 'Palapa roofs, saltwater pool and sunsets over the sea.'), { min: 3, inout: '15:00 / 11:00', deposito: 'US$ 300' }),
  P('CB-1055', 'estudio', 'venta', 'Tulum', T2('Preventa', 'Pre-construction'), T2('Estudio de inversión en preventa', 'Pre-construction investment studio'), 129000, 'USD', 1, 1, 48, 2, ['alberca', 'roof', 'cowork'], T2('Pensado para renta vacacional, con administración incluida el primer año.', 'Designed for vacation rental, with management included for the first year.'), { mantenimiento: 'US$ 120', entrega: T2('diciembre 2027', 'December 2027'), credito: true }),
];
const PR = (id) => PROPS.find((p) => p.id === id);
const pUsd = (p) => (p.moneda === 'USD' ? p.precio : p.precio / FX);
const RANGES = { venta: [[0, 250000], [250000, 500000], [500000, 1e9]], renta_temporal: [[0, 200], [200, 350], [350, 1e9]], renta_permanente: [[0, 1200], [1200, 2000], [2000, 1e9]] };
function rangeLabel(op, [a, b]) {
  const f = (v) => (op === 'renta_permanente' ? money(v * FX, 'MXN') : money(v, 'USD'));
  return b >= 1e9 ? (LANG === 'en' ? 'Over ' : 'Más de ') + f(a) : a === 0 ? (LANG === 'en' ? 'Up to ' : 'Hasta ') + f(b) : f(a) + ' – ' + f(b);
}
const RES0 = [
  { id: 'r1', name: 'Paola Méndez', code: 'PAOLA', key: 'k8Q2-L4mX', active: true, cons: 14, last: 35, color: '#11968f' },
  { id: 'r2', name: 'Jorge Cetina', code: 'JORGE', key: 'p3Zt-9WqB', active: true, cons: 9, last: 300, color: '#c8643b' },
  { id: 'r3', name: 'Ana Lucía Pech', code: 'ANALU', key: 'v7Rf-2HnK', active: true, cons: 6, last: 1500, color: '#6656c9' },
  { id: 'r4', name: 'Kevin Ortiz', code: 'KEVIN', key: 'm1Ys-6TdP', active: false, cons: 2, last: 12000, color: '#b7791f' },
];
const CON0 = [
  { id: 'c1', name: 'Mariana Toledo', tipo: 'colega', ag: 'Inmobiliaria Coral Azul', tel: '+52 998 555 0142', props: ['CB-1042', 'CB-1053'], note: T2('Comparte 50/50 en ventas.', 'Splits sales 50/50.') },
  { id: 'c2', name: 'Ernesto Villalobos', tipo: 'propietario', ag: '', tel: '+52 984 555 0177', props: ['CB-1044'], note: T2('Avisar con 48 h para visitas.', 'Needs 48 h notice for viewings.') },
  { id: 'c3', name: 'Rocío Balam', tipo: 'colega', ag: 'Selva y Mar Bienes Raíces', tel: '+52 984 555 0119', props: ['CB-1048', 'CB-1055', 'CB-1049'], note: T2('', '') },
  { id: 'c4', name: 'Thomas Keller', tipo: 'propietario', ag: '', tel: '+1 555 0100 214', props: ['CB-1050'], note: T2('Vive afuera, prefiere email.', 'Lives abroad, prefers email.') },
  { id: 'c5', name: 'Gabriela Ancona', tipo: 'colega', ag: 'Inmobiliaria Puerto Claro', tel: '+52 998 555 0163', props: ['CB-1046', 'CB-1052'], note: T2('', '') },
  { id: 'c6', name: 'Luis Can', tipo: 'propietario', ag: '', tel: '+52 983 555 0108', props: ['CB-1047'], note: T2('', '') },
];
const LEADS0 = [
  ['Carla Benítez', 'CB-1044', 'nuevo', 1, 'r1', 'whatsapp', T2('Grupo de 7, Semana Santa.', 'Group of 7, Easter week.')],
  ['Mark Daniels', 'CB-1050', 'nuevo', 0, null, 'formulario', T2('Pregunta por financiamiento.', 'Asks about financing.')],
  ['Sofía Ramírez', 'CB-1045', 'contactado', 2, 'r2', 'whatsapp', T2('Tiene un perro chico.', 'Has a small dog.')],
  ['Diego Fuentes', 'CB-1046', 'contactado', -1, null, 'alerta', T2('Busca 3 rec. hasta 320k.', 'Wants 3 bd up to 320k.')],
  ['Familia Herrera', 'CB-1053', 'mostrando', 3, 'r1', 'revendedor', T2('Visita el sábado 11 h.', 'Viewing Saturday 11 am.')],
  ['Elena Rossi', 'CB-1042', 'negociando', 1, 'r3', 'whatsapp', T2('Ofreció 365k, espera contraoferta.', 'Offered 365k, waiting for a counter.')],
  ['Javier Ponce', 'CB-1049', 'cerrado', -6, null, 'whatsapp', T2('Firmó contrato por 12 meses.', 'Signed a 12-month lease.')],
  ['Ana Gómez', 'CB-1047', 'perdido', -9, 'r2', 'whatsapp', T2('Eligió otra fecha y no había disponibilidad.', 'Picked other dates; not available.')],
  ['Nicolás Vera', 'CB-1052', 'mostrando', 0, null, 'formulario', T2('Le mandamos 3 opciones parecidas.', 'Sent 3 similar options.')],
];
const ETAPAS = ['nuevo', 'contactado', 'mostrando', 'negociando', 'cerrado', 'perdido'];
const EC = { nuevo: '#6656c9', contactado: '#0f5d78', mostrando: '#11968f', negociando: '#b7791f', cerrado: '#2f7d4f', perdido: '#b9473a' };
const fresh = () => ({
  v: VER, mode: 'portal', view: 'home', aview: 'pipe', f: { zona: '', tipo: '', op: '', price: '', beds: '', am: [], sort: 'rel' }, favs: ['CB-1044'], ref: null,
  leads: LEADS0.map(([n, pid, e, f, r, ch, notes], i) => ({ id: 'L' + (i + 1), name: n, pid, etapa: e, follow: iso(f), rev: r, ch, notes, tel: '+52 998 555 01' + (20 + i) })),
  cons: 23, contacts: CON0.map((c) => ({ ...c })), res: RES0.map((r) => ({ ...r })), cfilt: '', cq: '', comPct: 3,
  fl: { pid: 'CB-1043', fmt: 'a4', lang: null, price: true, theme: 0, code: 'PAOLA' },
});
let S;
try { S = JSON.parse(localStorage.getItem(PFX + 'state')); } catch { S = null; }
if (!S || S.v !== VER) S = fresh();
const save = () => { try { localStorage.setItem(PFX + 'state', JSON.stringify(S)); } catch {} };
function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
function copyText(x) { try { navigator.clipboard?.writeText(x).catch(() => {}); } catch {} }
const ini = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('');

/* ───────── chrome ───────── */
function renderChrome() {
  document.documentElement.lang = LANG;
  $$('[data-i18n]').forEach((e) => (e.textContent = t(e.dataset.i18n)));
  $('#stamp').textContent = t('stamp');
  $('#reset').innerHTML = ico('reset') + `<span class="reset-t">${t('reset')}</span>`; $('#reset').setAttribute('aria-label', t('reset'));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  $('#modeSeg').innerHTML = `<button type="button" data-mode="portal" aria-pressed="${S.mode === 'portal'}">${ico('globe')}${t('mPortal')}</button><button type="button" data-mode="admin" aria-pressed="${S.mode === 'admin'}">${ico('panel')}${t('mAdmin')}</button>`;
  const nNew = S.leads.filter((l) => l.etapa === 'nuevo').length;
  const tabs = S.mode === 'portal' ? [['home', 'home', 'nHome'], ['fav', 'fav', 'nFav']] : [['pipe', 'pipe', 'nPipe'], ['contacts', 'contacts', 'nContacts'], ['res', 'res', 'nRes'], ['flyer', 'flyer', 'nFlyer']];
  const cur = S.mode === 'portal' ? S.view : S.aview;
  $('#subnav').innerHTML = tabs.map(([k, i, n]) => `<button type="button" data-tab="${k}" ${cur === k ? 'aria-current="page"' : ''}>${ico(i)}${t(n)}${k === 'fav' && S.favs.length ? `<span class="cnt">${S.favs.length}</span>` : ''}${k === 'pipe' && nNew ? `<span class="cnt">${nNew}</span>` : ''}</button>`).join('');
}
function render() {
  renderChrome();
  const v = S.mode === 'portal' ? (S.view === 'fav' ? vFav() : vHome()) : { pipe: vPipe, contacts: vContacts, res: vRes, flyer: vFlyer }[S.aview]();
  $('#view').innerHTML = v;
}
const head = (tk, pk, right = '') => `<div class="page-h"><div><h1>${t(tk)}</h1><p>${t(pk)}</p></div>${right}</div>`;

/* ───────── Portal ───────── */
function card(p) {
  const fav = S.favs.includes(p.id);
  return `<article class="card prop" data-prop="${p.id}" tabindex="0" aria-label="${esc(L(p.titulo))}"><div class="pimg">${art(p)}<span class="op"><span class="pill">${t('op_' + p.operacion)}</span></span><button type="button" class="fav" data-favb="${p.id}" aria-pressed="${fav}" aria-label="♥">${ico('fav')}</button></div>
    <div class="pb"><div class="pr">${money(p.precio, p.moneda)} <small>${p.operacion === 'renta_temporal' ? t('per_noche') : p.operacion === 'renta_permanente' ? t('per_mes') : ''}</small></div><h3>${esc(L(p.titulo))}</h3><div class="z">${t('t_' + p.tipo)} · ${p.zona} · ${esc(L(p.colonia))}</div>
    <div class="specs">${p.recamaras ? `<span>${ico('bed')}${p.recamaras} ${t('rec')}</span>` : ''}${p.banos ? `<span>${ico('bath')}${p.banos} ${t('bath')}</span>` : ''}<span>${ico('area')}${p.m2} ${t('m2')}</span><span class="ref">${p.id}</span></div></div></article>`;
}
function filtered() {
  const f = S.f;
  let l = PROPS.filter((p) => (!f.zona || p.zona === f.zona) && (!f.tipo || p.tipo === f.tipo) && (!f.op || p.operacion === f.op) && (!f.beds || p.recamaras >= +f.beds) && f.am.every((a) => p.amen.includes(a)));
  if (f.op && f.price !== '') { const [a, b] = RANGES[f.op][+f.price]; l = l.filter((p) => pUsd(p) >= a && pUsd(p) < b); }
  if (f.sort === 'asc' || f.sort === 'desc') { const k = f.sort === 'asc' ? 1 : -1; l.sort((a, b) => k * (pUsd(a) - pUsd(b))); } else l.sort((a, b) => (b.destacada ? 1 : 0) - (a.destacada ? 1 : 0));
  return l;
}
const refBar = () => { if (!S.ref) return ''; const r = S.res.find((x) => x.code === S.ref); return `<div class="wrap" style="padding-bottom:0"><div class="card" style="padding:10px 14px;display:flex;gap:10px;align-items:center;background:var(--turqsoft);border-color:#bfe2dd">${ico('link', 'ch')}<span style="font-size:13px">${t('refBanner', r?.name || S.ref, S.ref)}</span><button class="btn ghost xs" data-act="refoff" style="margin-left:auto">${t('refOff')}</button></div></div>`; };
function vHome() {
  const f = S.f, l = filtered();
  const heroP = { id: 'HERO-7', tipo: 'hero', zona: 'Tulum', amen: [] };
  const opt = (arr, cur, lab) => arr.map(([v, n]) => `<option value="${v}" ${cur === v ? 'selected' : ''}>${n}</option>`).join('');
  return `<section class="hero">${art(heroP)}<div class="ov"></div><div class="hero-in"><h1>${t('heroT')}</h1><p>${t('heroP')}</p>
    <form class="search" id="fsearch" onsubmit="return false">
      <label class="f w">${t('zone')}<select class="in" data-ff="zona">${opt([['', t('allZones')], ...ZONAS.map((z) => [z, z])], f.zona)}</select></label>
      <label class="f">${t('type')}<select class="in" data-ff="tipo">${opt([['', t('allTypes')], ...TIPOS.map((x) => [x, t('t_' + x)])], f.tipo)}</select></label>
      <label class="f">${t('op')}<select class="in" data-ff="op">${opt([['', t('allOps')], ...OPS.map((x) => [x, t('op_' + x)])], f.op)}</select></label>
      <label class="f">${t('price')}<select class="in" data-ff="price" ${f.op ? '' : 'disabled'}>${f.op ? opt([['', t('anyPrice')], ...RANGES[f.op].map((r, i) => [String(i), rangeLabel(f.op, r)])], f.price) : `<option>${t('pickOp')}</option>`}</select></label>
      <label class="f">${t('beds')}<select class="in" data-ff="beds">${opt([['', t('anyBeds')], ['1', '1+'], ['2', '2+'], ['3', '3+'], ['4', '4+']], f.beds)}</select></label>
      <button type="button" class="btn terra go" data-act="go" style="padding:9px 18px">${t('search')}</button></form></div></section>
  ${refBar()}<div class="wrap" id="results"><div class="filters2"><span class="count">${t('found', l.length)}</span>
    <div class="chips">${['alberca', 'vista', 'playa', 'pet', 'amueblado'].map((a) => `<button class="chip" data-am="${a}" aria-pressed="${f.am.includes(a)}">${L(AM[a])}</button>`).join('')}</div>
    <select class="in" data-ff="sort" style="width:auto" aria-label="${t('sort')}">${opt([['rel', t('s_rel')], ['asc', t('s_asc')], ['desc', t('s_desc')]], f.sort)}</select>
    <button class="btn ghost sm" data-act="clear">${t('clear')}</button></div>
    <div class="pgrid">${l.map(card).join('') || `<div class="empty" style="grid-column:1/-1">${t('empty')}</div>`}</div></div>`;
}
function vFav() { const l = PROPS.filter((p) => S.favs.includes(p.id)); return refBar() + `<div class="wrap">${head('nFav', 'favEmpty')}<div class="pgrid">${l.map(card).join('') || `<div class="empty" style="grid-column:1/-1">${t('favEmpty')}</div>`}</div></div>`; }
function condRows(p) {
  const r = [];
  if (p.operacion === 'renta_temporal') r.push([t('c_min'), t('nights', p.min)], [t('c_in'), p.inout], [t('c_dep'), L(p.deposito)]);
  if (p.operacion === 'renta_permanente') r.push([t('c_plazo'), t('months', p.plazo)], [t('c_dep'), L(p.deposito)], [t('c_pets'), p.amen.includes('pet') ? t('yes') : t('no')], [t('c_furn'), p.amen.includes('amueblado') ? t('yes') : t('no')]);
  if (p.operacion === 'venta') r.push([t('c_maint'), p.mantenimiento || '—'], [t('c_deliv'), p.entrega === 'inmediata' ? t('immediate') : L(p.entrega)], [t('c_credit'), p.credito ? t('yes') : t('no')]);
  return r.map(([k, v]) => `<span>${k}</span><b>${esc(v)}</b>`).join('');
}
function openModal(html, wide = false) { const m = $('#modal'); m.innerHTML = `<div class="modal ${wide ? 'wide' : ''}" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; m.scrollTop = 0; setTimeout(() => m.querySelector('.x,input,button')?.focus(), 30); }
const closeModal = () => { $('#modal').hidden = true; };
function propModal(id) {
  const p = PR(id), fav = S.favs.includes(p.id);
  openModal(`<button class="x" data-act="mclose" aria-label="×">${ico('x', 'ch')}</button><div class="fi"><div class="fi-img">${art(p)}<div class="fi-map"><div class="mapb">${mapArt(p)}</div><small class="muted">${t('approx')}</small></div></div><div class="fi-b">
    <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill turq">${t('op_' + p.operacion)}</span><span class="pill">${t('t_' + p.tipo)}</span><span class="pill" style="font-family:ui-monospace,monospace">${p.id}</span></div>
    <h2>${esc(L(p.titulo))}</h2><div class="muted" style="margin-top:-6px">${p.zona} · ${esc(L(p.colonia))}</div><div class="pr">${priceTxt(p)}</div>
    <div class="kv"><div><b>${p.recamaras || '—'}</b><small>${t('recL')}</small></div><div><b>${p.banos || '—'}</b><small>${t('bathL')}</small></div><div><b>${p.m2}</b><small>${t('m2L')} m²</small></div><div><b>${p.capacidad || '—'}</b><small>${t('capL')}</small></div></div>
    <p style="margin:0;color:var(--ink2)">${esc(L(p.desc))}</p>
    <div><div class="sec-t">${t('amen')}</div><div class="chips">${p.amen.map((a) => `<span class="pill">${L(AM[a])}</span>`).join('')}</div></div>
    <div><div class="sec-t">${t('cond')}</div><div class="cond">${condRows(p)}</div></div>
    <div style="display:flex;gap:8px"><button class="btn wa" style="flex:1;padding:11px" data-act="wa" data-id="${p.id}">${ico('wa')}${t('askWa')}</button><button class="btn ghost fav-b" data-favb="${p.id}" aria-pressed="${fav}" aria-label="♥" style="color:${fav ? '#d9485f' : 'inherit'}">${ico('fav')}</button></div></div></div>`, true);
}
function waModal(id, name = LANG === 'en' ? 'Laura' : 'Laura') {
  const p = PR(id), url = `${DOMAIN}/propiedad/${p.id.toLowerCase()}`;
  const msg = t('waMsg', name, L(p.titulo), p.id, p.zona, priceTxt(p), url, S.ref);
  openModal(`<div class="wa-h"><span class="av"><svg viewBox="0 0 40 40"><path d="M20 32V17M20 17c-6 0-10-4-11-8 5 0 9 2 11 5 2-3 6-5 11-5-1 4-5 8-11 8z" fill="none" stroke="#f3d9a4" stroke-width="2.4" stroke-linecap="round"/></svg></span><div><b>Ceiba Propiedades</b><br><small style="opacity:.8">WhatsApp Business</small></div><button class="x" data-act="mclose" style="margin-left:auto" aria-label="×">${ico('x', 'ch')}</button></div>
    <div class="card-b"><label class="f">${t('yourName')}<input class="in" id="waname" value="${esc(name)}" data-id="${p.id}"></label><small class="muted">${t('waT')}</small><div class="wa-chat"><div class="wa-msg" id="wamsg">${esc(msg)}<small>${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })} ✓✓</small></div></div></div>
    <div class="modal-f"><button class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn wa" data-act="wasend" data-id="${p.id}">${ico('wa')}${t('waSend')}</button></div>`);
}

/* ───────── Admin: pipeline ───────── */
function leadCard(l) {
  const p = PR(l.pid), d = daysFrom(l.follow), r = S.res.find((x) => x.id === l.rev);
  return `<article class="lc" data-lead="${l.id}" tabindex="0"><b>${esc(l.name)}</b><div class="pp"><i>${art(p)}</i><span>${esc(L(p.titulo))}</span></div>
    <div class="m"><span>${t('ch_' + l.ch)}</span>${['cerrado', 'perdido'].includes(l.etapa) ? '' : `· <span class="${d < 0 ? 'late' : ''}">${d < 0 ? t('late') : d === 0 ? t('today') : fdate(l.follow)}</span>`}${r ? `<span class="pill" style="margin-left:auto;background:${r.color}22;color:${r.color}">${r.code}</span>` : ''}</div></article>`;
}
function vPipe() {
  const act = S.leads.filter((l) => !['cerrado', 'perdido'].includes(l.etapa)).length, closed = S.leads.filter((l) => l.etapa === 'cerrado').length;
  return `<div class="wrap">${head('pipeT', 'pipeP', `<button class="btn terra sm" data-act="newlead">${ico('plus')}${t('newLead')}</button>`)}
  <div class="kpis"><div class="card kpi"><small>${t('k_active')}</small><b>${act}</b></div><div class="card kpi"><small>${t('k_cons')}</small><b>${S.cons}</b><span>WhatsApp · ${LANG === 'en' ? 'forms · alerts' : 'formulario · alertas'}</span></div><div class="card kpi"><small>${t('k_closed')}</small><b>${closed}</b></div><div class="card kpi"><small>${t('k_pub')}</small><b>${PROPS.length}</b></div></div>
  <div class="kanban" id="kanban">${ETAPAS.map((e) => { const ls = S.leads.filter((l) => l.etapa === e); return `<section class="col" data-col="${e}"><div class="col-h"><i style="width:8px;height:8px;border-radius:50%;background:${EC[e]}"></i><b>${t('e_' + e)}</b><span>${ls.length}</span></div><div class="col-d">${t('ed_' + e)}</div><div class="col-b">${ls.map(leadCard).join('') || '<div class="empty" style="padding:14px">—</div>'}</div></section>`; }).join('')}</div></div>`;
}
function leadModal(id) {
  const l = id ? S.leads.find((x) => x.id === id) : { id: '', name: '', pid: PROPS[0].id, etapa: 'nuevo', follow: iso(1), rev: null, ch: 'whatsapp', notes: T2('', ''), tel: '' };
  openModal(`<form id="flead" data-id="${l.id}"><div class="card-h"><h3>${id ? esc(l.name) : t('newLead')}</h3><button type="button" class="x" data-act="mclose" aria-label="×">${ico('x', 'ch')}</button></div><div class="card-b">
    ${id ? '' : `<label class="f">${t('client')}<input class="in" name="name" required value="Lucía Martínez"></label>`}
    <label class="f">${t('property')}<select class="in" name="pid">${PROPS.map((p) => `<option value="${p.id}" ${p.id === l.pid ? 'selected' : ''}>${p.id} · ${esc(L(p.titulo))}</option>`).join('')}</select></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="f">${t('stage')}<select class="in" name="etapa">${ETAPAS.map((e) => `<option value="${e}" ${e === l.etapa ? 'selected' : ''}>${t('e_' + e)}</option>`).join('')}</select></label><label class="f">${t('follow')}<input class="in" type="date" name="follow" value="${l.follow}"></label></div>
    ${id ? `<div class="muted" style="font-size:12.5px">${t('phone')}: ${l.tel} · ${t('ch_' + l.ch)}</div>` : ''}
    <label class="f">${t('notes')}<textarea class="in" name="notes">${esc(L(l.notes))}</textarea></label></div>
    <div class="modal-f"><button type="button" class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn" type="submit">${t('save')}</button></div></form>`);
}
function initDnD() {
  let drag = null, armed = null, sx = 0, sy = 0, timer = null, suppress = false;
  const end = () => { clearTimeout(timer); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel); };
  const cancel = () => { if (drag) { drag.ghost.remove(); drag.card.classList.remove('src'); document.body.classList.remove('dnd'); $$('.col.over').forEach((c) => c.classList.remove('over')); } if (armed) armed.card.classList.remove('armed'); drag = null; armed = null; end(); };
  function move(e) {
    if (!armed) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!drag) {
      if (!armed.ready) { if (Math.hypot(dx, dy) > 8) { armed = null; end(); } return; }
      if (Math.hypot(dx, dy) < 5) return;
      const r = armed.card.getBoundingClientRect(), g = armed.card.cloneNode(true);
      g.classList.add('ghost-card'); g.classList.remove('armed'); Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
      document.body.append(g); armed.card.classList.add('src'); document.body.classList.add('dnd'); drag = { ghost: g, card: armed.card };
    }
    e.preventDefault();
    drag.ghost.style.transform = `translate(${dx}px,${dy}px) rotate(2deg)`;
    const col = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-col]');
    $$('.col.over').forEach((c) => c !== col && c.classList.remove('over')); col && col.classList.add('over');
    const k = $('#kanban'); if (k) { const kr = k.getBoundingClientRect(); if (e.clientX > kr.right - 40) k.scrollLeft += 12; else if (e.clientX < kr.left + 40) k.scrollLeft -= 12; }
  }
  function up(e) {
    if (drag) {
      const col = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-col]'), id = drag.card.dataset.lead;
      suppress = true; setTimeout(() => (suppress = false), 50); cancel();
      const l = S.leads.find((x) => x.id === id);
      if (col && l.etapa !== col.dataset.col) { l.etapa = col.dataset.col; save(); render(); toast(t('moved', l.name, t('e_' + l.etapa))); }
      return;
    }
    cancel();
  }
  document.addEventListener('pointerdown', (e) => {
    const card = e.target.closest('.lc'); if (!card || e.button > 0) return;
    sx = e.clientX; sy = e.clientY; armed = { card, ready: e.pointerType === 'mouse' };
    if (!armed.ready) timer = setTimeout(() => { if (armed) { armed.ready = true; card.classList.add('armed'); } }, 260);
    document.addEventListener('pointermove', move, { passive: false }); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', cancel);
  });
  document.addEventListener('touchmove', (e) => { if (armed && armed.ready) e.preventDefault(); }, { passive: false });
  document.addEventListener('contextmenu', (e) => { if (e.target.closest('.lc')) e.preventDefault(); });
  document.addEventListener('click', (e) => { if (suppress && e.target.closest('.lc')) { e.stopPropagation(); e.preventDefault(); } }, true);
}

/* ───────── Admin: contactos y revendedores ───────── */
function vContacts() {
  const q = S.cq.trim().toLowerCase();
  const l = S.contacts.filter((c) => (!S.cfilt || c.tipo === S.cfilt) && (!q || (c.name + ' ' + c.ag).toLowerCase().includes(q)));
  return `<div class="wrap">${head('conT', 'conP', `<button class="btn terra sm" data-act="newcon">${ico('plus')}${t('addC')}</button>`)}
  <div class="toolbar"><input class="in grow" id="cq" type="search" placeholder="${t('searchC')}" value="${esc(S.cq)}" aria-label="${t('searchC')}"><div class="chips"><button class="chip" data-cf="" aria-pressed="${!S.cfilt}">${t('allC')} · ${S.contacts.length}</button><button class="chip" data-cf="colega" aria-pressed="${S.cfilt === 'colega'}">${t('colega')}</button><button class="chip" data-cf="propietario" aria-pressed="${S.cfilt === 'propietario'}">${t('propietario')}</button></div></div>
  <div class="card" style="overflow-x:auto"><table class="tbl"><thead><tr><th>${t('name')}</th><th class="hm">${t('agency')}</th><th class="hm">${t('phone')}</th><th>${t('props')}</th></tr></thead><tbody>
  ${l.map((c, i) => `<tr><td><span style="display:flex;gap:10px;align-items:center"><span class="av" style="background:${['#1f4d3f', '#11968f', '#c8643b', '#0f5d78', '#6656c9', '#b7791f'][i % 6]}">${ini(c.name)}</span><span><b style="font-weight:600">${esc(c.name)}</b><br><span class="pill ${c.tipo === 'colega' ? 'turq' : 'terra'}">${t(c.tipo)}</span> <small class="muted">${esc(L(c.note))}</small></span></span></td><td class="hm">${esc(c.ag) || '—'}</td><td class="hm" style="font-variant-numeric:tabular-nums">${esc(c.tel)}</td>
  <td><div style="display:flex;gap:4px;flex-wrap:wrap">${c.props.map((pid) => `<button class="pill" data-prop="${pid}" style="border:0;cursor:pointer">${pid}</button>`).join('') || '—'}</div></td></tr>`).join('') || `<tr><td colspan="4"><div class="empty">—</div></td></tr>`}</tbody></table></div></div>`;
}
function conModal() {
  openModal(`<form id="fcon"><div class="card-h"><h3>${t('addC')}</h3><button type="button" class="x" data-act="mclose" aria-label="×">${ico('x', 'ch')}</button></div><div class="card-b">
    <label class="f">${t('name')}<input class="in" name="name" required value="Patricia Uc"></label><label class="f">${t('type')}<select class="in" name="tipo"><option value="colega">${t('colega')}</option><option value="propietario">${t('propietario')}</option></select></label>
    <label class="f">${t('agency')}<input class="in" name="ag" value="Inmobiliaria Laguna Clara"></label><label class="f">${t('phone')}<input class="in" name="tel" value="+52 983 555 0190"></label></div>
    <div class="modal-f"><button type="button" class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn" type="submit">${t('save')}</button></div></form>`);
}
function vRes() {
  return `<div class="wrap">${head('resT', 'resP', `<div style="display:flex;gap:10px;align-items:end"><label class="f" style="width:150px">${t('commission')}<span style="display:flex;align-items:center;gap:6px"><input class="in" id="compct" type="number" min="0" max="20" step=".5" value="${S.comPct}"><b>%</b></span></label><button class="btn terra sm" data-act="newres">${ico('plus')}${t('addR')}</button></div>`)}
  <div class="rgrid">${S.res.map((r) => { const nl = S.leads.filter((l) => l.rev === r.id).length; return `<div class="card rv ${r.active ? '' : 'off'}"><div class="rv-top"><span class="av" style="background:${r.color}">${ini(r.name)}</span><div><b>${esc(r.name)}</b><small class="muted">${r.code} · ${r.active ? t('active') : t('inactive')}</small></div><button class="switch" role="switch" aria-checked="${r.active}" aria-label="${t('active')}" data-act="toggleres" data-id="${r.id}"></button></div>
    <div class="rv-st"><div><small>${t('cons')}</small><b>${r.cons}</b></div><div><small>${t('leads')}</small><b>${nl}</b></div><div><small>${t('lastSeen')}</small><b style="font-size:12.5px">${r.last == null ? t('never') : t('ago', r.last)}</b></div></div>
    <div><div class="sec-t" style="margin-bottom:4px">${t('pubLink')}</div><div class="link"><span>${DOMAIN}/?ref=${r.code}</span><button data-act="copy" data-txt="https://${DOMAIN}/?ref=${r.code}" aria-label="${t('copied')}">${ico('copy', 'ch')}</button></div></div>
    <div><div class="sec-t" style="margin-bottom:4px">${t('accLink')}</div><div class="link"><span>${DOMAIN}/revendedores?k=${r.key}</span><button data-act="copy" data-txt="https://${DOMAIN}/revendedores?k=${r.key}" aria-label="${t('copied')}">${ico('copy', 'ch')}</button></div></div>
    <div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost xs" data-act="regen" data-id="${r.id}">${ico('key')}${t('regen')}</button><button class="btn xs" data-act="openref" data-code="${r.code}" ${r.active ? '' : 'disabled'}>${ico('globe')}${t('openRef')}</button></div></div>`; }).join('')}</div></div>`;
}

/* ───────── Flyer ───────── */
const THEMES = [{ bg: '#1f4d3f', acc: '#f3d9a4', paper: '#fbf6ec', ink: '#1d2a24' }, { bg: '#0f5d78', acc: '#ffd28a', paper: '#f4f8f9', ink: '#10262e' }, { bg: '#8a3b22', acc: '#f6e2c6', paper: '#fcf4ec', ink: '#2b1a12' }];
function wrapT(s, n) { const w = s.split(' '), out = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > n) { out.push(cur.trim()); cur = x; } else cur += ' ' + x; } if (cur.trim()) out.push(cur.trim()); return out; }
function qrMini(x, y, s, col) {
  let seed = 11, o = ''; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280), N = 21, c = s / N;
  const fin = (fx, fy) => `<rect x="${x + fx * c}" y="${y + fy * c}" width="${7 * c}" height="${7 * c}" fill="${col}"/><rect x="${x + (fx + 1) * c}" y="${y + (fy + 1) * c}" width="${5 * c}" height="${5 * c}" fill="#fff"/><rect x="${x + (fx + 2) * c}" y="${y + (fy + 2) * c}" width="${3 * c}" height="${3 * c}" fill="${col}"/>`;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const inF = (i < 8 && j < 8) || (i > N - 9 && j < 8) || (i < 8 && j > N - 9); if (!inF && rnd() > 0.5) o += `<rect x="${x + i * c}" y="${y + j * c}" width="${c}" height="${c}" fill="${col}"/>`; }
  return `<rect x="${x - 6}" y="${y - 6}" width="${s + 12}" height="${s + 12}" rx="6" fill="#fff"/>${o}${fin(0, 0)}${fin(N - 7, 0)}${fin(0, N - 7)}`;
}
function flyerSvg() {
  const F = S.fl, p = PR(F.pid), lg = F.lang || LANG, th = THEMES[F.theme], tt = L(p.titulo, lg), FF = 'Georgia, \'Times New Roman\', serif', SF = 'Arial, Helvetica, sans-serif';
  const op = tl(lg, 'op_' + p.operacion).toUpperCase(), zone = `${p.zona} · ${L(p.colonia, lg)}`, price = priceTxt(p, lg);
  const sp = [p.recamaras ? `${p.recamaras} ${tl(lg, 'rec')}` : null, p.banos ? `${p.banos} ${tl(lg, 'bath')}` : null, `${p.m2} m²`].filter(Boolean).join('   ·   ');
  const am = p.amen.slice(0, 3).map((a) => L(AM[a], lg));
  const logo = (x, y, sc, col) => `<g transform="translate(${x} ${y}) scale(${sc})"><path d="M20 32V17M20 17c-6 0-10-4-11-8 5 0 9 2 11 5 2-3 6-5 11-5-1 4-5 8-11 8z" fill="none" stroke="${col}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  const code = F.code ? `${lg === 'en' ? 'Code' : 'Código'}: ${F.code}` : '';
  if (F.fmt === 'a4') {
    const lines = wrapT(tt, 30);
    let y = 520;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 595 842" width="595" height="842" id="flyer"><defs><clipPath id="fc"><rect x="36" y="96" width="523" height="330" rx="14"/></clipPath></defs><rect width="595" height="842" fill="${th.paper}"/>
      <rect width="595" height="74" fill="${th.bg}"/>${logo(32, 16, 1.05, th.acc)}<text x="80" y="44" font-family="${FF}" font-size="24" font-weight="700" fill="#fff">Ceiba</text><text x="80" y="60" font-family="${SF}" font-size="9" letter-spacing="2.4" fill="${th.acc}">${esc(tl(lg, 'brandSub').toUpperCase())}</text><text x="559" y="45" text-anchor="end" font-family="${SF}" font-size="11" fill="#fff" opacity=".85">${p.id}</text>
      <g clip-path="url(#fc)">${art(p, 'x="36" y="96" width="523" height="330"')}</g>
      <rect x="52" y="112" width="${op.length * 7.6 + 24}" height="26" rx="13" fill="${th.bg}"/><text x="64" y="129.5" font-family="${SF}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${th.acc}">${esc(op)}</text>
      <text x="36" y="466" font-family="${SF}" font-size="12" letter-spacing="1.6" fill="${th.bg}" font-weight="700">${esc(zone.toUpperCase())}</text>
      ${lines.map((l, i) => `<text x="36" y="${498 + i * 34}" font-family="${FF}" font-size="30" font-weight="700" fill="${th.ink}">${esc(l)}</text>`).join('')}
      ${(y = 498 + lines.length * 34 + 14, '')}${F.price ? `<text x="36" y="${y + 26}" font-family="${FF}" font-size="34" font-weight="700" fill="${th.bg}">${esc(price)}</text>` : ''}
      <text x="36" y="${y + (F.price ? 60 : 24)}" font-family="${SF}" font-size="14" fill="${th.ink}" opacity=".8">${esc(sp)}</text>
      ${am.map((a, i) => `<rect x="${36 + i * 140}" y="${y + (F.price ? 76 : 40)}" width="130" height="28" rx="14" fill="none" stroke="${th.bg}" stroke-opacity=".35"/><text x="${101 + i * 140}" y="${y + (F.price ? 94.5 : 58.5)}" text-anchor="middle" font-family="${SF}" font-size="11.5" fill="${th.ink}">${esc(a)}</text>`).join('')}
      <rect x="0" y="716" width="595" height="126" fill="${th.bg}"/>${qrMini(40, 740, 78, th.bg)}<text x="142" y="768" font-family="${FF}" font-size="21" font-weight="700" fill="#fff">${esc(tl(lg, 'flCta'))}</text><text x="142" y="790" font-family="${SF}" font-size="12" fill="#fff" opacity=".85">${esc(tl(lg, 'flScan'))}</text><text x="142" y="812" font-family="${SF}" font-size="12" fill="${th.acc}">${DOMAIN}/propiedad/${p.id.toLowerCase()}</text>
      ${code ? `<rect x="452" y="752" width="112" height="30" rx="15" fill="${th.acc}"/><text x="508" y="771.5" text-anchor="middle" font-family="${SF}" font-size="11.5" font-weight="700" fill="${th.bg}">${esc(code)}</text>` : ''}</svg>`;
  }
  const lines = wrapT(tt, 26);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 540 675" width="540" height="675" id="flyer"><rect width="540" height="675" fill="${th.bg}"/>${art(p, 'x="0" y="0" width="540" height="400"')}
    <rect x="22" y="22" width="${op.length * 7.6 + 24}" height="28" rx="14" fill="${th.bg}"/><text x="34" y="40.5" font-family="${SF}" font-size="11" font-weight="700" letter-spacing="1.2" fill="${th.acc}">${esc(op)}</text>
    <g>${logo(470, 16, 1, '#fff')}</g>
    <path d="M0 380q270-34 540 0v295H0z" fill="${th.bg}"/>
    <text x="34" y="430" font-family="${SF}" font-size="12" letter-spacing="1.6" fill="${th.acc}" font-weight="700">${esc(zone.toUpperCase())}</text>
    ${lines.map((l, i) => `<text x="34" y="${466 + i * 34}" font-family="${FF}" font-size="30" font-weight="700" fill="#fff">${esc(l)}</text>`).join('')}
    ${F.price ? `<text x="34" y="${466 + lines.length * 34 + 22}" font-family="${FF}" font-size="30" font-weight="700" fill="${th.acc}">${esc(price)}</text>` : ''}
    <text x="34" y="${466 + lines.length * 34 + (F.price ? 56 : 18)}" font-family="${SF}" font-size="14" fill="#fff" opacity=".85">${esc(sp)}</text>
    <rect x="0" y="625" width="540" height="50" fill="#000" opacity=".18"/><text x="34" y="655" font-family="${SF}" font-size="13" fill="#fff">${esc(tl(lg, 'flCta'))} · ${DOMAIN}</text>${code ? `<text x="506" y="655" text-anchor="end" font-family="${SF}" font-size="13" font-weight="700" fill="${th.acc}">${esc(code)}</text>` : ''}</svg>`;
}
function diffText() {
  const F = S.fl, p = PR(F.pid), lg = F.lang || LANG;
  const sp = [p.recamaras ? `🛏️ ${p.recamaras} ${tl(lg, 'rec')}` : null, p.banos ? `🛁 ${p.banos} ${tl(lg, 'bath')}` : null, `📐 ${p.m2} m²`].filter(Boolean).join(' · ');
  return tl(lg, 'diff', L(p.titulo, lg), `${p.zona} · ${L(p.colonia, lg)}`, F.price ? priceTxt(p, lg) : lg === 'en' ? 'Price on request' : 'Precio a consultar', sp, `https://${DOMAIN}/propiedad/${p.id.toLowerCase()}`, F.code);
}
function vFlyer() {
  const F = S.fl;
  return `<div class="wrap">${head('flT', 'flP')}<div class="fl-grid"><div class="card"><div class="card-b fl-ctl">
    <label class="f">${t('fProp')}<select class="in" data-fl="pid">${PROPS.map((p) => `<option value="${p.id}" ${p.id === F.pid ? 'selected' : ''}>${p.id} · ${esc(L(p.titulo))}</option>`).join('')}</select></label>
    <div><div class="sec-t">${t('fFmt')}</div><div class="seg"><button type="button" data-flfmt="a4" aria-pressed="${F.fmt === 'a4'}">${t('fA4')}</button><button type="button" data-flfmt="post" aria-pressed="${F.fmt === 'post'}">${t('fPost')}</button></div></div>
    <label class="f">${t('fLang')}<select class="in" data-fl="lang"><option value="es" ${(F.lang || LANG) === 'es' ? 'selected' : ''}>Español</option><option value="en" ${(F.lang || LANG) === 'en' ? 'selected' : ''}>English</option></select></label>
    <div class="toggle">${t('fPrice')}<button class="switch" role="switch" aria-checked="${F.price}" data-act="flprice" aria-label="${t('fPrice')}"></button></div>
    <div><div class="sec-t">${t('fTheme')}</div><div class="sw">${THEMES.map((th, i) => `<button type="button" data-fltheme="${i}" aria-pressed="${F.theme === i}" style="background:linear-gradient(135deg,${th.bg} 55%,${th.acc} 55%)" aria-label="${i + 1}"></button>`).join('')}</div></div>
    <label class="f">${t('fCode')}<select class="in" data-fl="code"><option value="">${t('none')}</option>${S.res.filter((r) => r.active).map((r) => `<option value="${r.code}" ${F.code === r.code ? 'selected' : ''}>${r.code} · ${esc(r.name)}</option>`).join('')}</select></label>
    <label class="f">${t('fText')}<textarea class="in" id="difftxt" rows="8" readonly>${esc(diffText())}</textarea></label>
    <div class="fl-acts"><button class="btn ghost sm" data-act="copydiff">${ico('copy')}${t('copyTxt')}</button><button class="btn sm" data-act="png">${ico('dl')}${t('dlPng')}</button>${F.fmt === 'a4' ? `<button class="btn ghost sm" data-act="printfl">${ico('print')}${t('printA4')}</button>` : ''}</div></div></div>
    <div class="fl-stage" id="stage">${flyerSvg()}</div></div></div>`;
}
function downloadPng() {
  const svg = $('#flyer'); if (!svg) return;
  const xml = new XMLSerializer().serializeToString(svg), img = new Image(), w = +svg.getAttribute('width'), h = +svg.getAttribute('height');
  img.onload = () => { const c = document.createElement('canvas'); c.width = w * 2; c.height = h * 2; const x = c.getContext('2d'); x.scale(2, 2); x.drawImage(img, 0, 0, w, h); const a = document.createElement('a'); a.href = c.toDataURL('image/png'); a.download = `flyer-${S.fl.pid.toLowerCase()}-${S.fl.fmt}.png`; a.click(); toast(t('pngOk')); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(xml);
}

/* ───────── eventos ───────── */
document.addEventListener('click', (e) => {
  const fb = e.target.closest('[data-favb]');
  if (fb) { e.stopPropagation(); const id = fb.dataset.favb, i = S.favs.indexOf(id); i >= 0 ? S.favs.splice(i, 1) : S.favs.push(id); save(); toast(i >= 0 ? t('favDel') : t('favAdd')); const inModal = !!fb.closest('.modal'); render(); if (inModal) propModal(id); return; }
  const b = e.target.closest('[data-lang],[data-mode],[data-tab],[data-act],[data-prop],[data-am],[data-cf],[data-flfmt],[data-fltheme],.lc'); if (!b) return;
  if (b.dataset.lang) { LANG = b.dataset.lang; $('#toast').classList.remove('on'); const u = new URL(location.href); LANG === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); closeModal(); return render(); }
  if (b.dataset.mode) { S.mode = b.dataset.mode; save(); render(); $('#main').scrollTop = 0; return; }
  if (b.dataset.tab) { S.mode === 'portal' ? (S.view = b.dataset.tab) : (S.aview = b.dataset.tab); save(); render(); $('#main').scrollTop = 0; return; }
  if (b.classList.contains('lc')) return leadModal(b.dataset.lead);
  if (b.dataset.prop) return propModal(b.dataset.prop);
  if (b.dataset.am) { const a = b.dataset.am, i = S.f.am.indexOf(a); i >= 0 ? S.f.am.splice(i, 1) : S.f.am.push(a); save(); return render(); }
  if (b.dataset.cf !== undefined) { S.cfilt = b.dataset.cf; save(); return render(); }
  if (b.dataset.flfmt) { S.fl.fmt = b.dataset.flfmt; save(); return render(); }
  if (b.dataset.fltheme) { S.fl.theme = +b.dataset.fltheme; save(); return render(); }
  const a = b.dataset.act;
  if (a === 'mclose') return closeModal();
  if (a === 'go') { $('#results')?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); return; }
  if (a === 'clear') { S.f = { zona: '', tipo: '', op: '', price: '', beds: '', am: [], sort: 'rel' }; save(); return render(); }
  if (a === 'wa') return waModal(b.dataset.id);
  if (a === 'wasend') {
    const p = PR(b.dataset.id), name = ($('#waname')?.value || 'Laura').trim(), r = S.res.find((x) => x.code === S.ref);
    S.leads.unshift({ id: 'L' + Date.now(), name, pid: p.id, etapa: 'nuevo', follow: iso(0), rev: r?.id || null, ch: r ? 'revendedor' : 'whatsapp', notes: T2('Consulta desde el portal.', 'Inquiry from the portal.'), tel: '+52 998 555 0199' });
    S.cons++; if (r) r.cons++; save(); closeModal(); render(); return toast(t('waOk'));
  }
  if (a === 'refoff') { S.ref = null; save(); return render(); }
  if (a === 'newlead') return leadModal(null);
  if (a === 'newcon') return conModal();
  if (a === 'newres') { const n = S.res.length + 1; S.res.push({ id: 'r' + Date.now(), name: 'Marcela Chan', code: 'MARCE' + n, key: rid(4) + '-' + rid(4), active: true, cons: 0, last: null, color: '#0f5d78' }); save(); render(); return toast(t('rAdded')); }
  if (a === 'toggleres') { const r = S.res.find((x) => x.id === b.dataset.id); r.active = !r.active; save(); return render(); }
  if (a === 'regen') { const r = S.res.find((x) => x.id === b.dataset.id); r.key = rid(4).toLowerCase() + '-' + rid(4); save(); render(); return toast(t('regenOk')); }
  if (a === 'openref') { S.ref = b.dataset.code; S.mode = 'portal'; S.view = 'home'; save(); render(); $('#main').scrollTop = 0; return; }
  if (a === 'copy') { copyText(b.dataset.txt); return toast(t('copied')); }
  if (a === 'flprice') { S.fl.price = !S.fl.price; save(); return render(); }
  if (a === 'copydiff') { copyText(diffText()); return toast(t('txtCopied')); }
  if (a === 'png') return downloadPng();
  if (a === 'printfl') { document.body.classList.add('printing'); setTimeout(() => { print(); document.body.classList.remove('printing'); }, 50); }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
  if (e.key === 'Enter' && e.target.matches?.('.prop')) propModal(e.target.dataset.prop);
  if (e.key === 'Enter' && e.target.matches?.('.lc')) leadModal(e.target.dataset.lead);
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset.ff) { S.f[el.dataset.ff] = el.value; if (el.dataset.ff === 'op') S.f.price = ''; save(); return render(); }
  if (el.dataset.fl) { S.fl[el.dataset.fl] = el.value; save(); return render(); }
  if (el.id === 'compct') { S.comPct = +el.value || 0; save(); }
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id === 'cq') { S.cq = el.value; save(); const p = el.selectionStart; render(); const n = $('#cq'); n.focus(); n.setSelectionRange(p, p); }
  if (el.id === 'waname') { const p = PR(el.dataset.id); $('#wamsg').firstChild.textContent = t('waMsg', el.value || '…', L(p.titulo), p.id, p.zona, priceTxt(p), `${DOMAIN}/propiedad/${p.id.toLowerCase()}`, S.ref); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target, fd = new FormData(f);
  if (f.id === 'flead') {
    if (f.dataset.id) { const l = S.leads.find((x) => x.id === f.dataset.id); l.pid = fd.get('pid'); l.etapa = fd.get('etapa'); l.follow = fd.get('follow') || l.follow; l.notes = T2(fd.get('notes'), fd.get('notes')); toast(t('saved')); }
    else { S.leads.unshift({ id: 'L' + Date.now(), name: fd.get('name'), pid: fd.get('pid'), etapa: fd.get('etapa'), follow: fd.get('follow') || iso(1), rev: null, ch: 'formulario', notes: T2(fd.get('notes'), fd.get('notes')), tel: '+52 998 555 0150' }); toast(t('leadAdded')); }
    save(); closeModal(); render();
  }
  if (f.id === 'fcon') { S.contacts.unshift({ id: 'c' + Date.now(), name: fd.get('name'), tipo: fd.get('tipo'), ag: fd.get('ag'), tel: fd.get('tel'), props: [], note: T2('', '') }); save(); closeModal(); render(); toast(t('cAdded')); }
});
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
$('#reset').addEventListener('click', () => { Object.keys(localStorage).filter((k) => k.startsWith(PFX)).forEach((k) => localStorage.removeItem(k)); S = fresh(); closeModal(); render(); toast(t('resetOk')); });
initDnD();
render();
