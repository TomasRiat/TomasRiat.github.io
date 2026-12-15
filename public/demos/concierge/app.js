/* Caleta Concierge · demo recreada (marca ficticia, precios y datos de ejemplo).
   Catálogo con vista cliente/revendedor, presupuestos por link, pedidos, dinero, difusiones y seguridad. */
'use strict';
const SLUG = 'concierge', PFX = 'demo-' + SLUG + '-', VER = 2;
let LANG = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 100) : ms));
const L = (o, lg = LANG) => (o && typeof o === 'object' && 'es' in o ? o[lg] ?? o.es : o);
const rid = (n = 6) => Math.random().toString(36).slice(2, 2 + n).toUpperCase();

const I = {
  es: {
    brandSub: 'Concierge · Caribe y CDMX', stamp: 'Demo recreada · datos de ejemplo', reset: 'Reiniciar demo', resetOk: 'Demo reiniciada',
    nCatalog: 'Catálogo', nQuotes: 'Presupuestos', nOrders: 'Pedidos', nMoney: 'Dinero', nBroad: 'Difusiones', nSec: 'Seguridad',
    catT: 'Catálogo de servicios', catP: 'Lo que ve un cliente y lo que ve un revendedor, sobre el mismo catálogo. Los netos nunca llegan al navegador del cliente.',
    vClient: 'Vista cliente', vRes: 'Vista revendedor', search: 'Buscar servicio', allDest: 'Todos los destinos', all: 'Todo',
    revNote: 'Estás viendo como revendedor: precio público, neto del proveedor y tu comisión. Esto lo filtra el servidor según el rol.',
    from: 'desde', per: 'por persona', pub: 'Público', net: 'Neto', com: 'Tu comisión', comS: 'Comisión', resN: 'revendedores', empty: 'No hay servicios con esos filtros.',
    incl: 'Qué incluye', rates: 'Tarifas', rate1: 'tarifa', add: '+ Sumar al presupuesto', added: (s) => `Sumado: ${s}`, dur: 'Duración',
    qT: 'Presupuestos', qP: 'Armá la propuesta, compartila por link y seguí cuántas veces la abrió el cliente.',
    draft: 'Presupuesto en armado', client: 'Cliente', qlang: 'Idioma del cliente', date: 'Fecha del servicio', note: 'Nota para el cliente',
    notePh: 'Ej.: incluye hielo y toallas a bordo', items: 'Servicios', noItems: 'Todavía no sumaste servicios. Usá los atajos o el catálogo.',
    quick: 'Atajos', total: 'Total', yourCom: 'Tu comisión en este presupuesto', makeLink: 'Crear link para compartir', linkMade: 'Link creado y copiado',
    shared: 'Compartidos', views: (n) => (n === 1 ? '1 vista' : n + ' vistas'), notSeen: 'Sin abrir', openPub: 'Abrir vista pública', copy: 'Copiar link', copied: 'Link copiado',
    toOrder: 'Convertir en pedido', ordered: 'Pedido creado', isOrder: 'Ya es pedido',
    pubHello: (c) => `Propuesta para ${c}`, pubTitle: 'Tu día en el Caribe', pubBook: 'Reservar por WhatsApp', pubPdf: 'Descargar PDF', pubNote: 'Precios finales en pesos mexicanos, impuestos incluidos. Válido por 7 días.',
    pubBack: '← Volver al panel', waT: 'Mensaje listo para enviar', waSend: 'Abrir WhatsApp (simulado)', waSent: 'Consulta registrada · llegó al equipo',
    waMsg: (c, id, lines, tot, ref) => `Hola! Quiero reservar la propuesta ${id} para ${c}:\n${lines}\nTotal: ${tot}\nCódigo: ${ref}`,
    oT: 'Pedidos', oP: 'Cada pedido recorre nuevo → cotizado → confirmado → pagado. Al confirmar se crea la venta en Dinero.',
    st_nuevo: 'Nuevo', st_cotizado: 'Cotizado', st_confirmado: 'Confirmado', st_pagado: 'Pagado', st_cancelado: 'Cancelado',
    oCol: ['Pedido', 'Revendedor', 'Fecha', 'Total', ''], adv: { nuevo: 'Cotizar', cotizado: 'Confirmar', confirmado: 'Marcar pagado' }, cancel: 'Cancelar', direct: 'Venta directa',
    advOk: (id, s) => `${id} → ${s}`, saleMade: (id) => `${id} confirmado · venta creada en Dinero`,
    mT: 'Dinero', mP: 'Ventas, lo enviado a proveedores, comisiones y lo que queda. Todo pasado a pesos con el tipo de cambio del mes.',
    kSold: 'Vendido', kSent: 'Enviado a proveedores', kCom: 'Comisiones', kLeft: 'Te queda', kDue: 'Por cobrar', salesN: (n) => n + ' ventas', margin: 'margen',
    chartT: 'Cómo viene el período', chartL: ['Vendido', 'Te queda'], goal: 'Meta del mes', goalOf: (a, b) => `${a} de ${b}`,
    comT: 'Comisiones y liquidación', reseller: 'Revendedor', sales: 'Ventas', toPay: 'A pagar', paid: 'Pagado', settle: 'Liquidar', settled: (n) => `Comisiones de ${n} liquidadas`, settleAll: 'Liquidar todo', nothing: 'Nada pendiente',
    tblT: 'Últimas ventas', service: 'Servicio', status: 'Estado', collected: 'Cobrada', pending: 'Por cobrar',
    calcT: 'Calculadora de precio', calcType: 'Tipo de servicio', calcNet: 'Neto del proveedor (MXN)', calcPub: 'Precio público', calcCom: 'Comisión (12 %)', calcLeft: 'Te queda',
    calcOpts: [['tour', 'Tour mayorista · neto × 1,25'], ['auto', 'Autos · +15 %'], ['yate', 'Yate · + $4,000 MXN'], ['otro', 'Otro · margen 30 %']],
    bT: 'Difusiones', bP: 'Piezas programadas a grupos de WhatsApp. Las manda el enviador que corre en la compu del equipo y reporta cada envío.',
    sender: 'Enviador', online: 'Conectado', beat: (s) => `último latido hace ${s} s`, auto: 'Modo automático', paused: 'Pausado', week: 'Próximos 7 días',
    pieces: 'Piezas', copyTxt: 'Copiar texto', sendNow: 'Enviar ahora', sending: 'Enviando…', reg: 'Registro de envíos', fAll: 'Todos', fErr: 'Errores',
    regCols: ['Hora', 'Grupo', 'Pieza', 'Estado'], ok: 'Enviado', errTxt: 'Error · reintento', txtCopied: 'Texto copiado', sentAll: (n) => `Pieza enviada a ${n} grupos`,
    groups: ['Revendedores Cancún', 'Hoteles Tulum', 'Concierges CDMX', 'Clientes VIP'],
    days: ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'], today: 'Hoy',
    sT: 'Seguridad de la cuenta', sP: 'Verificación en dos pasos (TOTP), sesiones abiertas y registro de actividad.',
    tfaT: 'Verificación en dos pasos', tfaOff: 'Desactivada', tfaOn: 'Activada', tfaStart: 'Activar verificación en dos pasos',
    tfaScan: 'Escaneá el código con tu app de autenticación o cargá la clave a mano.', tfaApp: 'App de autenticación (simulada)', tfaCode: 'Código de 6 dígitos', verify: 'Verificar y activar',
    tfaBad: 'Código incorrecto. Mirá el que muestra la app de la izquierda.', tfaDone: 'Verificación en dos pasos activada', recov: 'Códigos de recuperación',
    recovP: 'Guardalos en un lugar seguro. Cada uno sirve una sola vez si perdés el teléfono.', tfaDisable: 'Desactivar', tfaDisabled: 'Verificación en dos pasos desactivada',
    sessT: 'Sesiones abiertas', thisDev: 'Este dispositivo', closeS: 'Cerrar sesión', closeOthers: 'Cerrar todas las otras', sClosed: 'Sesión cerrada en remoto', onlyThis: 'Solo queda esta sesión abierta.',
    actT: 'Actividad reciente', pwT: 'Cambiar contraseña', pwCur: 'Contraseña actual', pwNew: 'Nueva contraseña', pwRep: 'Repetila', pwSave: 'Guardar contraseña',
    pwR1: 'Mínimo 10 caracteres', pwR2: 'Las dos coinciden', pwOk: 'Contraseña cambiada · se cerraron las otras sesiones', pwBad: 'Revisá los requisitos',
    a_login: 'Ingreso correcto', a_fail: 'Contraseña incorrecta', a_tfa: 'Verificación en dos pasos activada', a_tfaoff: 'Verificación en dos pasos desactivada', a_close: 'Sesión cerrada en remoto', a_pw: 'Contraseña cambiada', a_lock: 'Bloqueo temporal por 5 intentos',
    ago: (m) => (m < 1 ? 'recién' : m < 60 ? `hace ${m} min` : m < 1440 ? `hace ${Math.round(m / 60)} h` : `hace ${Math.round(m / 1440)} d`),
  },
  en: {
    brandSub: 'Concierge · Caribbean & CDMX', stamp: 'Recreated demo · sample data', reset: 'Reset demo', resetOk: 'Demo reset',
    nCatalog: 'Catalog', nQuotes: 'Quotes', nOrders: 'Orders', nMoney: 'Money', nBroad: 'Broadcasts', nSec: 'Security',
    catT: 'Services catalog', catP: 'What a customer sees and what a reseller sees, on the same catalog. Net prices never reach the customer\'s browser.',
    vClient: 'Customer view', vRes: 'Reseller view', search: 'Search services', allDest: 'All destinations', all: 'All',
    revNote: 'You are viewing as a reseller: public price, supplier net and your commission. The server filters this by role.',
    from: 'from', per: 'per person', pub: 'Public', net: 'Net', com: 'Your commission', comS: 'Commission', resN: 'resellers', empty: 'No services match those filters.',
    incl: 'What\'s included', rates: 'Rates', rate1: 'rate', add: '+ Add to quote', added: (s) => `Added: ${s}`, dur: 'Duration',
    qT: 'Quotes', qP: 'Build the proposal, share it by link and track how many times the customer opened it.',
    draft: 'Quote in progress', client: 'Customer', qlang: 'Customer language', date: 'Service date', note: 'Note for the customer',
    notePh: 'E.g.: ice and towels on board included', items: 'Services', noItems: 'No services yet. Use the shortcuts or the catalog.',
    quick: 'Shortcuts', total: 'Total', yourCom: 'Your commission on this quote', makeLink: 'Create shareable link', linkMade: 'Link created and copied',
    shared: 'Shared', views: (n) => (n === 1 ? '1 view' : n + ' views'), notSeen: 'Not opened', openPub: 'Open public view', copy: 'Copy link', copied: 'Link copied',
    toOrder: 'Turn into order', ordered: 'Order created', isOrder: 'Already an order',
    pubHello: (c) => `Proposal for ${c}`, pubTitle: 'Your day in the Caribbean', pubBook: 'Book on WhatsApp', pubPdf: 'Download PDF', pubNote: 'Final prices in Mexican pesos, taxes included. Valid for 7 days.',
    pubBack: '← Back to dashboard', waT: 'Message ready to send', waSend: 'Open WhatsApp (simulated)', waSent: 'Inquiry logged · the team got it',
    waMsg: (c, id, lines, tot, ref) => `Hi! I'd like to book proposal ${id} for ${c}:\n${lines}\nTotal: ${tot}\nCode: ${ref}`,
    oT: 'Orders', oP: 'Each order goes new → quoted → confirmed → paid. Confirming creates the sale in Money.',
    st_nuevo: 'New', st_cotizado: 'Quoted', st_confirmado: 'Confirmed', st_pagado: 'Paid', st_cancelado: 'Cancelled',
    oCol: ['Order', 'Reseller', 'Date', 'Total', ''], adv: { nuevo: 'Quote', cotizado: 'Confirm', confirmado: 'Mark paid' }, cancel: 'Cancel', direct: 'Direct sale',
    advOk: (id, s) => `${id} → ${s}`, saleMade: (id) => `${id} confirmed · sale created in Money`,
    mT: 'Money', mP: 'Sales, what was sent to suppliers, commissions and what\'s left. All converted to pesos with the month\'s exchange rate.',
    kSold: 'Sold', kSent: 'Sent to suppliers', kCom: 'Commissions', kLeft: 'You keep', kDue: 'Outstanding', salesN: (n) => n + ' sales', margin: 'margin',
    chartT: 'How the period is going', chartL: ['Sold', 'You keep'], goal: 'Monthly goal', goalOf: (a, b) => `${a} of ${b}`,
    comT: 'Commissions & payouts', reseller: 'Reseller', sales: 'Sales', toPay: 'To pay', paid: 'Paid', settle: 'Pay out', settled: (n) => `${n}'s commissions paid out`, settleAll: 'Pay out all', nothing: 'Nothing pending',
    tblT: 'Latest sales', service: 'Service', status: 'Status', collected: 'Collected', pending: 'Outstanding',
    calcT: 'Price calculator', calcType: 'Service type', calcNet: 'Supplier net (MXN)', calcPub: 'Public price', calcCom: 'Commission (12%)', calcLeft: 'You keep',
    calcOpts: [['tour', 'Wholesale tour · net × 1.25'], ['auto', 'Cars · +15%'], ['yate', 'Yacht · + MXN 4,000'], ['otro', 'Other · 30% margin']],
    bT: 'Broadcasts', bP: 'Pieces scheduled to WhatsApp groups. They are sent by the sender app running on the team\'s computer, which reports every send.',
    sender: 'Sender', online: 'Online', beat: (s) => `last heartbeat ${s} s ago`, auto: 'Automatic mode', paused: 'Paused', week: 'Next 7 days',
    pieces: 'Pieces', copyTxt: 'Copy text', sendNow: 'Send now', sending: 'Sending…', reg: 'Send log', fAll: 'All', fErr: 'Errors',
    regCols: ['Time', 'Group', 'Piece', 'Status'], ok: 'Sent', errTxt: 'Error · retried', txtCopied: 'Text copied', sentAll: (n) => `Piece sent to ${n} groups`,
    groups: ['Cancún resellers', 'Tulum hotels', 'CDMX concierges', 'VIP clients'],
    days: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], today: 'Today',
    sT: 'Account security', sP: 'Two-step verification (TOTP), open sessions and activity log.',
    tfaT: 'Two-step verification', tfaOff: 'Off', tfaOn: 'On', tfaStart: 'Turn on two-step verification',
    tfaScan: 'Scan the code with your authenticator app or enter the key manually.', tfaApp: 'Authenticator app (simulated)', tfaCode: '6-digit code', verify: 'Verify and turn on',
    tfaBad: 'Wrong code. Check the one shown by the app on the left.', tfaDone: 'Two-step verification turned on', recov: 'Recovery codes',
    recovP: 'Keep them somewhere safe. Each one works once if you lose your phone.', tfaDisable: 'Turn off', tfaDisabled: 'Two-step verification turned off',
    sessT: 'Open sessions', thisDev: 'This device', closeS: 'Sign out', closeOthers: 'Sign out all others', sClosed: 'Session signed out remotely', onlyThis: 'Only this session is open.',
    actT: 'Recent activity', pwT: 'Change password', pwCur: 'Current password', pwNew: 'New password', pwRep: 'Repeat it', pwSave: 'Save password',
    pwR1: 'At least 10 characters', pwR2: 'Both match', pwOk: 'Password changed · other sessions signed out', pwBad: 'Check the requirements',
    a_login: 'Successful sign-in', a_fail: 'Wrong password', a_tfa: 'Two-step verification turned on', a_tfaoff: 'Two-step verification turned off', a_close: 'Session signed out remotely', a_pw: 'Password changed', a_lock: 'Temporary lock after 5 attempts',
    ago: (m) => (m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)} h ago` : `${Math.round(m / 1440)} d ago`),
  },
};
const t = (k, ...a) => { const v = I[LANG][k] ?? I.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const LOC = () => (LANG === 'en' ? 'en-US' : 'es-MX');
const mx = (v) => new Intl.NumberFormat(LOC(), { style: 'currency', currency: 'MXN', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 }).format(Math.round(v || 0)).replace(/^MX\$\s?/, '$');
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = (off = 0) => new Date(today0().getTime() + off * DAY).toISOString().slice(0, 10);
const fdate = (s, o = { day: 'numeric', month: 'short' }) => new Date(s + 'T12:00:00').toLocaleDateString(LOC(), o);
const hhmm = (d = new Date()) => d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });

const ICO = {
  catalog: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  quotes: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>', orders: '<path d="M5 7h14l-1.5 12h-11z"/><path d="M9 7a3 3 0 0 1 6 0"/>',
  money: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><circle cx="12" cy="12" r="2.6"/>', broad: '<path d="M4 10v4h3l6 4V6L7 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>',
  sec: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>', badge: '<path d="M12 3l2.4 2 3.1-.3.8 3 2.6 1.8-1.3 2.9 1.3 2.9-2.6 1.8-.8 3-3.1-.3L12 21l-2.4-2-3.1.3-.8-3L3.1 14.6l1.3-2.9-1.3-2.9 2.6-1.8.8-3 3.1.3z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>', laptop: '<rect x="4" y="5" width="16" height="11" rx="1.5"/><path d="M2 19h20"/>', phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  tablet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M11 18h2"/>', reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>', wa: '<path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z"/><path d="M9 9.5c.5 2 2.5 4 4.5 4.5l1.2-1.2 2 1-.5 1.5c-3.5.5-8-4-7.5-7.5L10.2 7l1 2z"/>',
  print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>', send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>', copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
};
const ico = (k, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* Ilustraciones generativas (SVG propio, nada de fotos) */
let gid = 0;
function art(kind) {
  const g = 'a' + ++gid;
  const P = { yacht: ['#5cc6d0', '#c9eef0'], cat: ['#7fd3dd', '#f1f8f6'], cenote: ['#0f3b3a', '#2f7d64'], pyramid: ['#f2a65a', '#fbe2b8'], ruins: ['#7fb7c9', '#f3ead7'], chef: ['#3b2a2a', '#8a4b3b'], turtle: ['#0e7c86', '#47b8b8'], show: ['#1d1340', '#5b2a6e'], car: ['#f6c07a', '#fdebd2'], van: ['#9fd0e8', '#eef6f8'], food: ['#e9795c', '#f7c59f'], balloon: ['#f7b267', '#fde8c8'] }[kind] || ['#a8d5d1', '#f3efe6'];
  const d = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient></defs><rect width="320" height="180" fill="url(#${g})"/>`;
  const sea = '<path d="M0 118q40-8 80 0t80 0 80 0 80 0v62H0z" fill="#1a8f9c"/><path d="M0 132q40-7 80 0t80 0 80 0 80 0" stroke="#fff" stroke-opacity=".35" fill="none" stroke-width="2"/>';
  const m = {
    yacht: `<circle cx="250" cy="46" r="18" fill="#fff6dc"/>${sea}<path d="M90 112h140l-18 18H104z" fill="#fff"/><path d="M118 112l8-16h62l14 16z" fill="#e9f1f2"/><rect x="132" y="100" width="44" height="6" rx="2" fill="#163b45"/><path d="M104 130h108" stroke="#0c5160" stroke-width="2"/>`,
    cat: `<circle cx="70" cy="44" r="16" fill="#fff6dc"/>${sea}<path d="M120 116h96l-8 10h-80z" fill="#fff"/><path d="M166 112V40l40 72z" fill="#fff" opacity=".95"/><path d="M162 112V52l-30 60z" fill="#f08a6b" opacity=".9"/><path d="M164 40v76" stroke="#334" stroke-width="2"/>`,
    cenote: `<ellipse cx="160" cy="150" rx="120" ry="34" fill="#0b6f73"/><ellipse cx="160" cy="146" rx="96" ry="22" fill="#20a7a2" opacity=".8"/><path d="M130 0l-26 150h112L190 0z" fill="#fffbe0" opacity=".18"/><g stroke="#1f5b3a" stroke-width="3" fill="none"><path d="M40 0q8 40-4 80"/><path d="M280 0q-10 50 4 90"/><path d="M230 0q4 30-6 50"/></g><g fill="#2f8a52"><circle cx="38" cy="40" r="5"/><circle cx="282" cy="60" r="5"/><circle cx="226" cy="30" r="4"/></g>`,
    pyramid: `<circle cx="250" cy="50" r="20" fill="#fff1d4"/><path d="M60 150l100-96 100 96z" fill="#b7865a"/><g fill="#9c6e46"><rect x="96" y="120" width="128" height="8"/><rect x="114" y="102" width="92" height="7"/><rect x="132" y="84" width="56" height="7"/></g><rect x="148" y="54" width="24" height="96" fill="#d2a374"/><rect x="146" y="44" width="28" height="12" fill="#8e5f3a"/><path d="M0 150h320v30H0z" fill="#6f8a4a"/>`,
    ruins: `<path d="M0 120h320v60H0z" fill="#2a9aa6"/><path d="M0 150h320v30H0z" fill="#f1e3c4"/><rect x="120" y="70" width="80" height="44" fill="#c9b08a"/><rect x="132" y="58" width="56" height="14" fill="#b59a74"/><rect x="152" y="86" width="16" height="28" fill="#7b6448"/><g fill="#2f6b4f"><circle cx="60" cy="110" r="22"/><circle cx="262" cy="108" r="26"/></g>`,
    chef: `<rect y="118" width="320" height="62" fill="#5e3a2e"/><ellipse cx="160" cy="124" rx="70" ry="18" fill="#f5efe6"/><ellipse cx="160" cy="121" rx="44" ry="10" fill="#e9795c"/><path d="M70 96v40M78 96v40M66 96h16" stroke="#d9c9b0" stroke-width="3"/><path d="M246 96c8 0 8 20 0 20v20" stroke="#d9c9b0" stroke-width="3" fill="none"/><g fill="#f6d7a7" opacity=".85"><circle cx="60" cy="30" r="3"/><circle cx="120" cy="20" r="2"/><circle cx="210" cy="34" r="3"/><circle cx="270" cy="22" r="2"/></g>`,
    turtle: `<g fill="#fff" opacity=".25"><circle cx="40" cy="40" r="4"/><circle cx="60" cy="20" r="2"/><circle cx="270" cy="60" r="3"/></g><ellipse cx="160" cy="96" rx="48" ry="32" fill="#6b8e3c"/><path d="M128 90h64M140 76l40 40M180 76l-40 40" stroke="#4d6b28" stroke-width="3"/><ellipse cx="214" cy="92" rx="14" ry="10" fill="#8fb35a"/><path d="M124 74l-26-18 8 22zM124 118l-26 18 8-22zM196 72l20-18-4 22zM196 120l20 18-4-22z" fill="#8fb35a"/><path d="M0 160q80-14 160 0t160 0v20H0z" fill="#e8d6a8"/>`,
    show: `<g fill="#f08a6b" opacity=".55"><circle cx="50" cy="40" r="14"/><circle cx="270" cy="30" r="10"/></g><g fill="#f6d7a7" opacity=".5"><circle cx="110" cy="24" r="8"/><circle cx="220" cy="54" r="12"/></g><path d="M40 0l60 130M280 0l-60 130" stroke="#f6d7a7" stroke-opacity=".25" stroke-width="18"/><rect y="128" width="320" height="52" fill="#130b2b"/><rect x="60" y="120" width="200" height="10" rx="3" fill="#7d4bb5"/><g fill="#2a1d55"><circle cx="90" cy="160" r="12"/><circle cx="130" cy="164" r="14"/><circle cx="176" cy="160" r="12"/><circle cx="222" cy="164" r="14"/></g>`,
    car: `<circle cx="70" cy="50" r="18" fill="#fff4dc"/><path d="M0 140h320v40H0z" fill="#4a4f57"/><path d="M0 158h320" stroke="#fff" stroke-dasharray="18 14" stroke-width="3" opacity=".7"/><path d="M96 128l14-26h86l24 26h18v12H82v-12z" fill="#0d3b3e"/><path d="M116 106h34v18h-42zM158 106h36l18 18h-54z" fill="#bfe3e6"/><circle cx="118" cy="142" r="11" fill="#222"/><circle cx="214" cy="142" r="11" fill="#222"/><g fill="#2f7d4f"><path d="M262 138v-40" stroke="#5a4632" stroke-width="4"/><path d="M262 98q-22-4-30 10 16-6 30-10zM262 98q20-12 34 0-18-4-34 0z"/></g>`,
    van: `<g fill="#fff" opacity=".9"><ellipse cx="80" cy="50" rx="34" ry="12"/><ellipse cx="230" cy="36" rx="28" ry="10"/></g><path d="M150 70l70-16 8 4-56 20 30 10-6 4-40-8-20 10-6-2 16-12z" fill="#0d3b3e"/><path d="M0 148h320v32H0z" fill="#6b9e7a"/><path d="M120 146v-30h70l20 16v14z" fill="#fff"/><rect x="128" y="122" width="22" height="12" fill="#9fd0e8"/><rect x="156" y="122" width="22" height="12" fill="#9fd0e8"/><circle cx="140" cy="148" r="8" fill="#222"/><circle cx="194" cy="148" r="8" fill="#222"/>`,
    food: `<rect y="112" width="320" height="68" fill="#8a4b3b"/><ellipse cx="110" cy="122" rx="46" ry="14" fill="#f5efe6"/><g fill="#f6c15d"><path d="M86 118q24-22 48 0z"/></g><path d="M92 116h36" stroke="#2f8a52" stroke-width="4"/><ellipse cx="220" cy="124" rx="40" ry="12" fill="#f5efe6"/><circle cx="210" cy="118" r="8" fill="#c0473a"/><circle cx="228" cy="120" r="7" fill="#2f8a52"/><g fill="#fff" opacity=".6"><rect x="40" y="30" width="6" height="40" rx="3"/><rect x="270" y="24" width="6" height="40" rx="3"/></g>`,
    balloon: `<circle cx="70" cy="40" r="16" fill="#fff3da"/><path d="M0 150l60-30 40 14 40-20 60 22 50-18 70 30v32H0z" fill="#b98856"/><path d="M200 132l30-30 30 30z" fill="#a1744a"/><ellipse cx="170" cy="62" rx="30" ry="36" fill="#e2674a"/><path d="M160 30q10 32 0 64M180 30q-10 32 0 64" stroke="#f6d7a7" stroke-width="5" fill="none"/><path d="M154 96l8 14h16l8-14" stroke="#5b3a22" fill="none"/><rect x="162" y="110" width="16" height="11" rx="2" fill="#5b3a22"/>`,
  }[kind] || '';
  return `<svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${d}${m}</svg>`;
}

/* ───────── datos de ejemplo (precios inventados) ───────── */
const CATS = { nautica: { es: 'Náutica', en: 'Boats & yachts' }, parques: { es: 'Parques y tours', en: 'Parks & tours' }, arqueo: { es: 'Zonas arqueológicas', en: 'Archaeological sites' }, exp: { es: 'Experiencias', en: 'Experiences' }, shows: { es: 'Shows y noche', en: 'Shows & nightlife' }, autos: { es: 'Autos', en: 'Cars' }, traslados: { es: 'Traslados y vuelos', en: 'Transfers & flights' } };
const DEST = { riviera: { es: 'Cancún y Riviera Maya', en: 'Cancún & Riviera Maya' }, cdmx: { es: 'Ciudad de México', en: 'Mexico City' } };
const T2 = (es, en) => ({ es, en });
const tar = (es, en, p, net, ues = 'por persona', uen = 'per person') => ({ n: T2(es, en), p, net, u: T2(ues, uen) });
const SERV = [
  { id: 's1', cat: 'nautica', dest: 'riviera', art: 'yacht', t: T2('Yate privado de 42 pies', 'Private 42-ft yacht'), d: T2('Navegación privada por la laguna y el mar abierto, parada para snorkel y barra libre a bordo.', 'Private cruise through the lagoon and open sea, a snorkel stop and open bar on board.'), dur: T2('4 horas', '4 hours'), inc: [T2('Capitán y marinero', 'Captain and deckhand'), T2('Barra libre nacional', 'Open bar'), T2('Equipo de snorkel', 'Snorkel gear'), T2('Hielo y toallas', 'Ice and towels')], tar: [tar('Hasta 12 personas · 4 h', 'Up to 12 guests · 4 h', 34000, 26000, 'por yate', 'per yacht'), tar('Hasta 12 personas · 6 h', 'Up to 12 guests · 6 h', 46000, 36000, 'por yate', 'per yacht')] },
  { id: 's2', cat: 'nautica', dest: 'riviera', art: 'cat', t: T2('Catamarán a Isla Mujeres', 'Catamaran to Isla Mujeres'), d: T2('Día completo en catamarán con comida buffet, snorkel en arrecife y tiempo libre en la isla.', 'Full day on a catamaran with buffet lunch, reef snorkeling and free time on the island.'), dur: T2('7 horas', '7 hours'), inc: [T2('Comida buffet', 'Buffet lunch'), T2('Barra libre', 'Open bar'), T2('Snorkel', 'Snorkeling')], tar: [tar('Adulto', 'Adult', 2200, 1600), tar('Niño (5 a 11)', 'Child (5–11)', 1500, 1080)] },
  { id: 's3', cat: 'parques', dest: 'riviera', art: 'cenote', t: T2('Ruta de cenotes con guía', 'Guided cenote route'), d: T2('Tres cenotes (abierto, semiabierto y caverna) en camioneta privada, con comida regional.', 'Three cenotes (open, semi-open and cavern) in a private van, with a local lunch.'), dur: T2('6 horas', '6 hours'), inc: [T2('Transporte privado', 'Private transport'), T2('Guía certificado', 'Certified guide'), T2('Comida regional', 'Local lunch')], tar: [tar('Adulto', 'Adult', 2600, 1950), tar('Niño', 'Child', 1900, 1400)] },
  { id: 's4', cat: 'arqueo', dest: 'riviera', art: 'pyramid', t: T2('Chichén Itzá temprano + Valladolid', 'Early Chichén Itzá + Valladolid'), d: T2('Entrada antes de las multitudes, guía arqueólogo, cenote para nadar y paseo por Valladolid.', 'Entry before the crowds, archaeologist guide, a swimming cenote and a stroll around Valladolid.'), dur: T2('11 horas', '11 hours'), inc: [T2('Entradas', 'Entry fees'), T2('Guía arqueólogo', 'Archaeologist guide'), T2('Comida', 'Lunch')], tar: [tar('Tour compartido', 'Shared tour', 2400, 1850), tar('Tour privado (hasta 6)', 'Private tour (up to 6)', 16500, 12800, 'por grupo', 'per group')] },
  { id: 's5', cat: 'arqueo', dest: 'riviera', art: 'ruins', t: T2('Tulum y Cobá con guía', 'Tulum & Cobá with a guide'), d: T2('Ruinas frente al mar a primera hora, bicicleta en Cobá y nado en cenote.', 'Seaside ruins first thing in the morning, biking in Cobá and a cenote swim.'), dur: T2('9 horas', '9 hours'), inc: [T2('Entradas', 'Entry fees'), T2('Bicicleta', 'Bike'), T2('Comida', 'Lunch')], tar: [tar('Adulto', 'Adult', 2100, 1580)] },
  { id: 's6', cat: 'exp', dest: 'riviera', art: 'chef', t: T2('Chef privado en tu villa', 'Private chef at your villa'), d: T2('Cena de cinco tiempos con ingredientes locales, servicio de mesero y limpieza.', 'Five-course dinner with local ingredients, waiter service and clean-up.'), dur: T2('3 horas', '3 hours'), inc: [T2('Compra de insumos', 'Groceries'), T2('Chef y mesero', 'Chef and waiter'), T2('Limpieza', 'Clean-up')], tar: [tar('Menú del mar', 'Seafood menu', 2900, 2200), tar('Menú degustación', 'Tasting menu', 3800, 2900)] },
  { id: 's7', cat: 'exp', dest: 'riviera', art: 'turtle', t: T2('Nado con tortugas en Akumal', 'Swim with turtles in Akumal'), d: T2('Snorkel guiado en la bahía con chaleco, aletas y fotos subacuáticas.', 'Guided snorkel in the bay with vest, fins and underwater photos.'), dur: T2('2 horas', '2 hours'), inc: [T2('Equipo completo', 'Full gear'), T2('Fotos', 'Photos')], tar: [tar('Por persona', 'Per person', 1400, 1040)] },
  { id: 's8', cat: 'shows', dest: 'riviera', art: 'show', t: T2('Show nocturno con cena', 'Evening show with dinner'), d: T2('Espectáculo acrobático con cena de tres tiempos y bebidas, en zona preferente.', 'Acrobatic show with a three-course dinner and drinks, in a premium section.'), dur: T2('4 horas', '4 hours'), inc: [T2('Cena', 'Dinner'), T2('Bebidas', 'Drinks'), T2('Asiento preferente', 'Premium seat')], tar: [tar('Zona preferente', 'Premium section', 3300, 2550), tar('Zona VIP', 'VIP section', 4600, 3600)] },
  { id: 's9', cat: 'autos', dest: 'riviera', art: 'car', t: T2('SUV premium con seguro total', 'Premium SUV with full insurance'), d: T2('Entrega en tu hotel o aeropuerto, kilometraje libre y segundo conductor sin cargo.', 'Delivered to your hotel or airport, unlimited mileage and a free second driver.'), dur: T2('Mínimo 3 días', '3-day minimum'), inc: [T2('Seguro total', 'Full insurance'), T2('Entrega y devolución', 'Delivery and return')], tar: [tar('Por día', 'Per day', 2800, 2400, 'por día', 'per day')] },
  { id: 's10', cat: 'traslados', dest: 'riviera', art: 'van', t: T2('Traslado privado aeropuerto – Tulum', 'Private transfer airport – Tulum'), d: T2('SUV o van con chofer bilingüe, bebidas frías y seguimiento del vuelo.', 'SUV or van with a bilingual driver, cold drinks and flight tracking.'), dur: T2('1 h 40 min', '1 h 40 min'), inc: [T2('Seguimiento de vuelo', 'Flight tracking'), T2('Bebidas', 'Drinks')], tar: [tar('Hasta 6 personas', 'Up to 6 guests', 3700, 2900, 'por vehículo', 'per vehicle')] },
  { id: 's11', cat: 'exp', dest: 'cdmx', art: 'food', t: T2('Tour gastronómico en Roma-Condesa', 'Roma-Condesa food tour'), d: T2('Ocho paradas entre mercados, taquerías y cafés de especialidad, a pie y en grupo chico.', 'Eight stops through markets, taquerías and specialty cafés, on foot in a small group.'), dur: T2('4 horas', '4 hours'), inc: [T2('Todas las degustaciones', 'All tastings'), T2('Guía local', 'Local guide')], tar: [tar('Por persona', 'Per person', 1800, 1340)] },
  { id: 's12', cat: 'parques', dest: 'cdmx', art: 'balloon', t: T2('Globo aerostático en Teotihuacán', 'Hot-air balloon over Teotihuacán'), d: T2('Vuelo al amanecer sobre las pirámides, brindis y desayuno en cueva.', 'Sunrise flight over the pyramids, a toast and breakfast in a cave.'), dur: T2('6 horas', '6 hours'), inc: [T2('Vuelo de 45 min', '45-min flight'), T2('Desayuno', 'Breakfast'), T2('Seguro', 'Insurance')], tar: [tar('Por persona', 'Per person', 3900, 3050)] },
];
const SV = (id) => SERV.find((s) => s.id === id);
const COM = 0.12;
const RES = [{ id: 'r1', name: 'Renata Solís', ref: 'RENATA-112', color: '#e2674a' }, { id: 'r2', name: 'Hugo Lara', ref: 'HUGO-207', color: '#6b5bd2' }, { id: 'r3', name: 'Daniela Cruz', ref: 'DANI-318', color: '#1b8a86' }];
const RV = (id) => RES.find((r) => r.id === id);
const lineOf = (it) => { const s = SV(it.sid), tr = s.tar[it.ti]; return { s, tr, p: tr.p * it.qty, net: tr.net * it.qty, com: Math.round(tr.p * COM) * it.qty }; };
const sumItems = (items) => items.map(lineOf).reduce((a, x) => ({ p: a.p + x.p, net: a.net + x.net, com: a.com + x.com }), { p: 0, net: 0, com: 0 });

function seedSales() {
  const pick = [['s1', 0, 1, 'r1'], ['s4', 0, 4, 'r2'], ['s6', 1, 6, null], ['s10', 0, 2, 'r1'], ['s2', 0, 5, 'r3'], ['s12', 0, 2, null], ['s8', 1, 4, 'r2'], ['s9', 0, 5, 'r1'], ['s3', 0, 6, 'r3'], ['s1', 1, 1, null], ['s11', 0, 3, 'r2'], ['s7', 0, 4, 'r1'], ['s5', 0, 2, 'r3'], ['s6', 0, 8, 'r1'], ['s2', 0, 6, null], ['s4', 1, 1, 'r2']];
  const names = ['Familia Ortega', 'J. Whitman', 'Grupo Andrade', 'M. Laurent', 'Pareja Ruiz', 'K. Novak', 'Familia Duarte', 'S. Becker', 'Grupo Ferraro', 'A. Kowalski', 'L. Moreau', 'Familia Sáenz', 'R. Lindgren', 'Grupo Reyes', 'T. Okafor', 'C. Brennan'];
  return pick.map(([sid, ti, qty, rev], i) => { const x = lineOf({ sid, ti, qty }); return { id: 'V-' + (2301 + i), day: iso(-(15 - i)), client: names[i], sid, ti, qty, total: x.p, net: x.net, com: rev ? x.com : 0, rev, cobrada: i < 12, comPaid: i < 6 }; });
}
function seedOrders() {
  return [
    { id: 'PED-1048', client: 'Familia Navarro', rev: 'r1', items: [{ sid: 's2', ti: 0, qty: 4 }, { sid: 's2', ti: 1, qty: 2 }], date: iso(6), status: 'nuevo' },
    { id: 'PED-1047', client: 'E. Johansson', rev: 'r2', items: [{ sid: 's6', ti: 1, qty: 6 }], date: iso(4), status: 'cotizado' },
    { id: 'PED-1046', client: 'Grupo Medina', rev: null, items: [{ sid: 's1', ti: 0, qty: 1 }, { sid: 's10', ti: 0, qty: 2 }], date: iso(9), status: 'cotizado' },
    { id: 'PED-1045', client: 'P. Albrecht', rev: 'r3', items: [{ sid: 's4', ti: 0, qty: 2 }], date: iso(2), status: 'confirmado' },
    { id: 'PED-1044', client: 'Familia Ibáñez', rev: 'r1', items: [{ sid: 's12', ti: 0, qty: 3 }], date: iso(-1), status: 'pagado' },
    { id: 'PED-1043', client: 'D. Harrington', rev: null, items: [{ sid: 's8', ti: 0, qty: 2 }], date: iso(-3), status: 'cancelado' },
  ];
}
function seedShared() {
  return [
    { token: 'K7Q2XP', id: 'P-318', client: 'Valeria y Tomás', lang: null, date: iso(5), items: [{ sid: 's1', ti: 0, qty: 1 }, { sid: 's6', ti: 0, qty: 4 }], note: T2('Incluye hielo y toallas a bordo.', 'Ice and towels on board included.'), views: 3, created: iso(-1), order: null },
    { token: 'M4HD9R', id: 'P-317', client: 'R. Delgado', lang: null, date: iso(12), items: [{ sid: 's4', ti: 1, qty: 1 }], note: T2('', ''), views: 0, created: iso(-2), order: null },
  ];
}
function seedSec() {
  return {
    tfa: false, setup: false, secret: 'JBSW Y3DP EHPK 3PXP', codes: [],
    sessions: [
      { id: 'cur', dev: 'laptop', name: T2('Chrome en Windows', 'Chrome on Windows'), where: T2('Rosario, AR', 'Rosario, AR'), last: 0, cur: true },
      { id: 'a', dev: 'phone', name: T2('Safari en iPhone', 'Safari on iPhone'), where: T2('Cancún, MX', 'Cancún, MX'), last: 42 },
      { id: 'b', dev: 'tablet', name: T2('App instalada (PWA) en Android', 'Installed app (PWA) on Android'), where: T2('Playa del Carmen, MX', 'Playa del Carmen, MX'), last: 300 },
      { id: 'c', dev: 'laptop', name: T2('Firefox en macOS', 'Firefox on macOS'), where: T2('Ciudad de México, MX', 'Mexico City, MX'), last: 2880 },
    ],
    act: [{ k: 'a_login', at: Date.now() - 6e4 * 3, c: 'ok' }, { k: 'a_fail', at: Date.now() - 6e4 * 50, c: 'bad' }, { k: 'a_login', at: Date.now() - 6e4 * 300, c: 'ok' }, { k: 'a_lock', at: Date.now() - 6e4 * 2000, c: 'warn' }, { k: 'a_login', at: Date.now() - 6e4 * 2880, c: 'ok' }],
  };
}
function seedSends() {
  const out = [], P = ['b1', 'b2', 'b3'];
  for (let i = 0; i < 9; i++) { const d = new Date(Date.now() - (i + 1) * 3.2 * 36e5); out.push({ at: d.getTime(), g: i % 4, p: P[i % 3], ok: i !== 4 }); }
  return out;
}
const PIECES = [
  { id: 'b1', sh: T2('Yate', 'Yacht'), sid: 's1', txt: T2('⛵ Yate privado de 42 pies con barra libre y snorkel. Salidas diarias desde la marina. Pedí tu presupuesto con tu código de revendedor.', '⛵ Private 42-ft yacht with open bar and snorkel. Daily departures from the marina. Ask for a quote with your reseller code.') },
  { id: 'b2', sh: T2('Chichén', 'Chichén'), sid: 's4', txt: T2('🏛️ Chichén Itzá antes de las multitudes, con guía arqueólogo y cenote. Cupos limitados esta semana.', '🏛️ Chichén Itzá before the crowds, with an archaeologist guide and a cenote. Limited spots this week.') },
  { id: 'b3', sh: T2('Chef', 'Chef'), sid: 's6', txt: T2('🍽️ Chef privado en tu villa: menú del mar de cinco tiempos, mesero y limpieza incluidos.', '🍽️ Private chef at your villa: five-course seafood menu, waiter and clean-up included.') },
  { id: 'b4', sh: T2('Globo', 'Balloon'), sid: 's12', txt: T2('🎈 Globo al amanecer sobre Teotihuacán con desayuno en cueva. Ideal para propuestas y aniversarios.', '🎈 Sunrise balloon over Teotihuacán with breakfast in a cave. Perfect for proposals and anniversaries.') },
];
const GCOL = ['#1b8a86', '#e2674a', '#6b5bd2', '#b7791f'];
const fresh = () => ({ v: VER, view: 'catalog', mode: 'cliente', cat: '', dest: '', q: '', draft: { client: 'Sofía y Martín', lang: null, date: iso(8), note: '', items: [{ sid: 's1', ti: 0, qty: 1 }, { sid: 's7', ti: 0, qty: 2 }] }, shared: seedShared(), orders: seedOrders(), sales: seedSales(), bc: { auto: true, sends: seedSends(), filter: 'all' }, sec: seedSec(), calc: { type: 'tour', net: 1800 } });
let S;
try { S = JSON.parse(localStorage.getItem(PFX + 'state')); } catch { S = null; }
if (!S || S.v !== VER) S = fresh();
const save = () => { try { localStorage.setItem(PFX + 'state', JSON.stringify(S)); } catch {} };

function toast(m) { const e = $('#toast'); e.textContent = m; e.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => e.classList.remove('on'), 2400); }
function copyText(txt) { try { navigator.clipboard?.writeText(txt).catch(() => {}); } catch {} }
const VIEWS = [['catalog', 'nCatalog'], ['quotes', 'nQuotes'], ['orders', 'nOrders'], ['money', 'nMoney'], ['broad', 'nBroad'], ['sec', 'nSec']];
function renderChrome() {
  document.documentElement.lang = LANG;
  $$('[data-i18n]').forEach((e) => (e.textContent = t(e.dataset.i18n)));
  $('#stamp').textContent = t('stamp');
  $('#reset').innerHTML = ico('reset') + `<span class="reset-t">${t('reset')}</span>`; $('#reset').setAttribute('aria-label', t('reset'));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  const nNew = S.orders.filter((o) => o.status === 'nuevo').length;
  $('#nav').innerHTML = VIEWS.map(([k, n]) => `<button type="button" data-view="${k}" ${S.view === k ? 'aria-current="page"' : ''}>${ico(k)}${t(n)}${k === 'orders' && nNew ? `<span class="cnt">${nNew}</span>` : ''}${k === 'quotes' && S.draft.items.length ? `<span class="cnt">${S.draft.items.length}</span>` : ''}</button>`).join('');
}
function render() {
  renderChrome();
  $('#view').innerHTML = { catalog: vCatalog, quotes: vQuotes, orders: vOrders, money: vMoney, broad: vBroad, sec: vSec }[S.view]();
  if (S.view === 'sec') tickAuth();
}
const head = (tk, pk, right = '') => `<div class="page-h"><div><h1>${t(tk)}</h1><p>${t(pk)}</p></div>${right}</div>`;

/* ───────── Catálogo ───────── */
function priceBlock(s) {
  const tr = s.tar[0];
  if (S.mode === 'cliente') return `<div class="price"><small>${t('from')}</small><b>${mx(tr.p)}</b><small>${L(tr.u)}</small></div>`;
  const c = Math.round(tr.p * COM);
  return `<div class="rp"><div><small>${t('pub')}</small><b>${mx(tr.p)}</b></div><div class="net"><small>${t('net')}</small><b>${mx(tr.net)}</b></div><div class="com"><small>${t('comS')}</small><b>${mx(c)}</b></div></div>`;
}
function vCatalog() {
  const q = S.q.trim().toLowerCase();
  const list = SERV.filter((s) => (!S.cat || s.cat === S.cat) && (!S.dest || s.dest === S.dest) && (!q || (L(s.t) + ' ' + L(s.d) + ' ' + L(CATS[s.cat])).toLowerCase().includes(q)));
  return head('catT', 'catP', `<div class="seg" role="group"><button type="button" data-mode="cliente" aria-pressed="${S.mode === 'cliente'}">${ico('user')}${t('vClient')}</button><button type="button" class="rev" data-mode="revendedor" aria-pressed="${S.mode === 'revendedor'}">${ico('badge')}${t('vRes')}</button></div>`)
    + (S.mode === 'revendedor' ? `<div class="rev-note">${ico('lock')}<span>${t('revNote')}</span></div>` : '')
    + `<div class="toolbar"><input class="in grow" id="sq" type="search" placeholder="${t('search')}" value="${esc(S.q)}" aria-label="${t('search')}">
      <select class="in" id="sdest" aria-label="${t('allDest')}"><option value="">${t('allDest')}</option>${Object.entries(DEST).map(([k, v]) => `<option value="${k}" ${S.dest === k ? 'selected' : ''}>${L(v)}</option>`).join('')}</select>
      <div class="chips"><button class="chip" data-cat="" aria-pressed="${!S.cat}">${t('all')}</button>${Object.entries(CATS).map(([k, v]) => `<button class="chip" data-cat="${k}" aria-pressed="${S.cat === k}">${L(v)}</button>`).join('')}</div></div>
    <div class="grid">${list.map((s) => `<button type="button" class="card svc" data-svc="${s.id}"><div class="art">${art(s.art)}<span class="pill">${L(CATS[s.cat])}</span><span class="dest">${L(DEST[s.dest])}</span></div>
      <div class="svc-b"><h3>${L(s.t)}</h3><p>${L(s.d)}</p><div class="meta"><span>${L(s.dur)}</span><span>${s.tar.length} ${s.tar.length === 1 ? t('rate1') : t('rates').toLowerCase()}</span></div>${priceBlock(s)}</div></button>`).join('') || `<div class="empty" style="grid-column:1/-1">${t('empty')}</div>`}</div>`;
}
function openPanel(html) { const p = $('#panel'), s = $('#scrim'); p.innerHTML = html; s.hidden = false; requestAnimationFrame(() => { s.classList.add('on'); p.classList.add('on'); }); p.setAttribute('aria-hidden', 'false'); setTimeout(() => p.querySelector('.x')?.focus(), 50); }
function closePanel() { const p = $('#panel'), s = $('#scrim'); p.classList.remove('on'); s.classList.remove('on'); p.setAttribute('aria-hidden', 'true'); setTimeout(() => (s.hidden = true), 220); }
function svcPanel(id) {
  const s = SV(id);
  openPanel(`<button class="x" data-act="close" aria-label="×">${ico('x', 'ch')}</button><div class="art">${art(s.art)}<span class="pill">${L(CATS[s.cat])}</span></div>
  <div class="pn-b"><div><small class="muted">${L(DEST[s.dest])} · ${t('dur')}: ${L(s.dur)}</small><h2>${L(s.t)}</h2><p style="margin:6px 0 0;color:var(--ink2)">${L(s.d)}</p></div>
  <div><div class="sec-t">${t('incl')}</div><ul class="incl">${s.inc.map((i) => `<li>${ico('check')}${L(i)}</li>`).join('')}</ul></div>
  <div><div class="sec-t">${t('rates')}</div><div class="tar">${s.tar.map((tr, i) => `<div class="tr"><div><b>${L(tr.n)}</b><br><small class="muted">${L(tr.u)}</small></div><div class="p">${mx(tr.p)}</div>
    ${S.mode === 'revendedor' ? `<div class="rv"><span>${t('net')}: <b>${mx(tr.net)}</b></span><span style="color:#b44a30">${t('com')}: <b>${mx(Math.round(tr.p * COM))}</b></span></div>` : ''}
    <div style="grid-column:1/-1"><button class="btn coral sm" data-act="addq" data-sid="${s.id}" data-ti="${i}">${t('add')}</button></div></div>`).join('')}</div></div></div>`);
}

/* ───────── Presupuestos ───────── */
function vQuotes() {
  const d = S.draft, tot = sumItems(d.items);
  const items = d.items.map((it, i) => { const x = lineOf(it); return `<div class="qi"><div class="th">${art(x.s.art)}</div><div><b>${L(x.s.t)}</b><small>${L(x.tr.n)} · ${mx(x.tr.p)} ${L(x.tr.u)}</small></div>
    <div class="qty"><button type="button" data-act="qty" data-i="${i}" data-d="-1" aria-label="−">−</button><span>${it.qty}</span><button type="button" data-act="qty" data-i="${i}" data-d="1" aria-label="+">+</button></div><div class="sub">${mx(x.p)}</div><button class="del" data-act="delq" data-i="${i}" aria-label="×">${ico('x', 'ch')}</button></div>`; }).join('');
  const shared = S.shared.map((p) => { const tt = sumItems(p.items); const url = `caleta-concierge.example/p/${p.token}`; return `<div class="sh"><div class="sh-top">${ico('link', 'ch')}<b>${esc(p.client)}</b><small class="muted">${p.id} · ${fdate(p.date)}</small><span class="pill ${p.views ? 'teal' : ''}">${ico('eye', 'ch')}${p.views ? t('views', p.views) : t('notSeen')}</span></div>
    <div class="link"><span>${url}</span></div><div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap"><b style="font-family:var(--disp);font-size:17px">${mx(tt.p)}</b>
    <div class="sh-a"><button class="btn ghost xs" data-act="copylink" data-tok="${p.token}">${ico('copy')}${t('copy')}</button><button class="btn xs" data-act="openpub" data-tok="${p.token}">${ico('eye')}${t('openPub')}</button>${p.order ? `<span class="pill ok">${t('isOrder')} · ${p.order}</span>` : `<button class="btn coral xs" data-act="toorder" data-tok="${p.token}">${t('toOrder')}</button>`}</div></div></div>`; }).join('');
  return head('qT', 'qP') + `<div class="q-grid"><div class="card"><div class="card-h"><h3>${t('draft')}</h3><span class="pill ${S.mode === 'revendedor' ? 'coral' : ''}">${S.mode === 'revendedor' ? t('vRes') : t('vClient')}</span></div><div class="card-b">
    <div class="q-head"><label class="f w">${t('client')}<input class="in" id="dclient" value="${esc(d.client)}"></label><label class="f">${t('qlang')}<select class="in" id="dlang"><option value="es" ${(d.lang || LANG) === 'es' ? 'selected' : ''}>Español</option><option value="en" ${(d.lang || LANG) === 'en' ? 'selected' : ''}>English</option></select></label><label class="f">${t('date')}<input class="in" type="date" id="ddate" value="${d.date}"></label></div>
    <div class="sec-t" style="margin-top:16px">${t('items')}</div>${items || `<div class="empty">${t('noItems')}</div>`}
    <div class="quick"><small class="muted" style="align-self:center">${t('quick')}:</small>${['s4', 's6', 's10', 's12'].map((id) => `<button class="chip" data-act="addq" data-sid="${id}" data-ti="0">+ ${esc(L(SV(id).t))}</button>`).join('')}</div>
    <label class="f" style="margin-top:14px">${t('note')}<textarea class="in" id="dnote" placeholder="${t('notePh')}">${esc(d.note)}</textarea></label>
    <div class="q-tot"><span class="muted">${t('total')}</span><b>${mx(tot.p)}</b></div>
    ${S.mode === 'revendedor' ? `<div class="q-com"><span>${t('yourCom')}</span><b>${mx(tot.com)}</b></div>` : ''}
    <button class="btn coral" style="width:100%;margin-top:14px;padding:11px" data-act="mklink" ${d.items.length ? '' : 'disabled'}>${ico('link')}${t('makeLink')}</button></div></div>
    <div class="card"><div class="card-h"><h3>${t('shared')}</h3><small>${S.shared.length}</small></div><div class="card-b shared">${shared}</div></div></div>`;
}
function openPublic(tok) {
  const p = S.shared.find((x) => x.token === tok), lg = p.lang || LANG, tt = sumItems(p.items);
  p.views++; save();
  const T = (k, ...a) => { const v = I[lg][k]; return typeof v === 'function' ? v(...a) : v; };
  const pub = $('#public');
  pub.innerHTML = `<div class="pub-bar"><button class="btn ghost-d xs" data-act="closepub">${T('pubBack')}</button><span class="lock">${ico('lock', 'ch')}</span><span class="url">https://caleta-concierge.example/p/${p.token}</span></div>
  <div class="pub"><div class="pub-brand"><svg viewBox="0 0 40 40"><rect width="40" height="40" rx="11" fill="#0d3b3e"/><path d="M8 24c4-4 8-4 12 0s8 4 12 0" fill="none" stroke="#f08a6b" stroke-width="3" stroke-linecap="round"/><circle cx="20" cy="14" r="4.2" fill="#f6d7a7"/></svg><strong>Caleta Concierge</strong><span>${p.id} · ${new Date(p.date + 'T12:00:00').toLocaleDateString(lg === 'en' ? 'en-US' : 'es-MX', { day: 'numeric', month: 'long', year: 'numeric' })}</span></div>
  <div class="pub-hero">${art(SV(p.items[0].sid).art)}<div class="ov"></div><div class="c"><small>${T('pubHello', esc(p.client))}</small><h1>${T('pubTitle')}</h1></div></div>
  ${p.items.map((it) => { const x = lineOf(it); return `<div class="pub-it"><div class="th">${art(x.s.art)}</div><div><b>${L(x.s.t, lg)}</b><small class="muted">${L(x.tr.n, lg)} · ${it.qty} × ${mx(x.tr.p)}</small><ul>${x.s.inc.slice(0, 3).map((i) => `<li>${L(i, lg)}</li>`).join('')}</ul></div><div class="pp">${mx(x.p)}<small>${L(x.s.dur, lg)}</small></div></div>`; }).join('')}
  ${L(p.note, lg) ? `<p style="margin:14px 4px 0;color:var(--ink2);font-size:13px">${esc(L(p.note, lg))}</p>` : ''}
  <div class="pub-total"><span>${T('total')}</span><b>${mx(tt.p)}</b></div>
  <div class="pub-acts"><button class="btn wa" data-act="wa" data-tok="${p.token}">${ico('wa')}${T('pubBook')}</button><button class="btn ghost" data-act="printpub">${ico('print')}${T('pubPdf')}</button></div>
  <p class="pub-note">${T('pubNote')}</p></div>`;
  pub.hidden = false; pub.scrollTop = 0;
}
function waModal(tok) {
  const p = S.shared.find((x) => x.token === tok), lg = p.lang || LANG, tt = sumItems(p.items);
  const lines = p.items.map((it) => { const x = lineOf(it); return `• ${L(x.s.t, lg)} (${L(x.tr.n, lg)}) × ${it.qty}`; }).join('\n');
  const msg = I[lg].waMsg(p.client, p.id, lines, mx(tt.p), 'RENATA-112');
  const m = $('#modal');
  m.innerHTML = `<div class="modal" role="dialog" aria-label="WhatsApp"><div class="wa-h"><span class="av">${art('cat').replace('<svg', '<svg style="border-radius:50%"')}</span><div><b>Caleta Concierge</b><br><small style="opacity:.8">WhatsApp Business</small></div><button class="x" data-act="mclose" style="margin-left:auto" aria-label="×">${ico('x', 'ch')}</button></div>
    <div class="card-b"><small class="muted">${t('waT')}</small><div class="wa-chat"><div class="wa-msg">${esc(msg)}<small>${hhmm()} ✓✓</small></div></div></div>
    <div class="modal-f"><button class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn wa" data-act="wasend">${ico('send')}${t('waSend')}</button></div></div>`;
  m.hidden = false;
}

/* ───────── Pedidos ───────── */
const FLOW = ['nuevo', 'cotizado', 'confirmado', 'pagado'];
const stCls = { nuevo: 'violet', cotizado: 'warn', confirmado: 'teal', pagado: 'ok', cancelado: 'bad' };
function vOrders() {
  S.ofilt = S.ofilt || '';
  const list = S.orders.filter((o) => !S.ofilt || o.status === S.ofilt);
  const rows = list.map((o) => { const tt = sumItems(o.items), r = RV(o.rev), k = FLOW.indexOf(o.status); return `<div class="ord"><div><b>${o.id} · ${esc(o.client)}</b><small>${o.items.map((it) => L(SV(it.sid).t) + ' ×' + it.qty).join(' · ')}</small></div>
    <div>${r ? `<span style="display:flex;gap:7px;align-items:center"><i style="width:8px;height:8px;border-radius:50%;background:${r.color}"></i>${r.name}</span><small>${r.ref}</small>` : `<small>${t('direct')}</small>`}</div>
    <div>${fdate(o.date)}<div class="flow">${FLOW.map((_, i) => `<i class="${o.status !== 'cancelado' && i <= k ? 'on' : ''}"></i>`).join('')}</div></div>
    <div class="r">${mx(tt.p)}<br><span class="pill ${stCls[o.status]}">${t('st_' + o.status)}</span></div>
    <div class="ord-a">${t('adv')[o.status] ? `<button class="btn sm" data-act="adv" data-id="${o.id}">${t('adv')[o.status]}</button>` : ''}${['nuevo', 'cotizado'].includes(o.status) ? `<button class="btn ghost sm" data-act="ocancel" data-id="${o.id}">${t('cancel')}</button>` : ''}</div></div>`; }).join('');
  const cnt = (s) => S.orders.filter((o) => o.status === s).length;
  return head('oT', 'oP') + `<div class="toolbar"><div class="chips"><button class="chip" data-of="" aria-pressed="${!S.ofilt}">${t('all')} · ${S.orders.length}</button>${FLOW.concat('cancelado').map((s) => `<button class="chip" data-of="${s}" aria-pressed="${S.ofilt === s}">${t('st_' + s)} · ${cnt(s)}</button>`).join('')}</div></div>
  <div class="card" style="overflow:hidden"><div class="ord-h">${t('oCol').map((c, i) => `<span style="${i === 3 ? 'text-align:right' : ''}">${c}</span>`).join('')}</div>${rows || `<div class="card-b"><div class="empty">—</div></div>`}</div>`;
}
function advance(id) {
  const o = S.orders.find((x) => x.id === id), k = FLOW.indexOf(o.status); if (k < 0 || k >= 3) return;
  o.status = FLOW[k + 1];
  if (o.status === 'confirmado') { const tt = sumItems(o.items), it = o.items[0]; S.sales.push({ id: 'V-' + (2301 + S.sales.length), day: iso(0), client: o.client, sid: it.sid, ti: it.ti, qty: it.qty, total: tt.p, net: tt.net, com: o.rev ? tt.com : 0, rev: o.rev, cobrada: false, comPaid: false, order: o.id }); toast(t('saleMade', o.id)); }
  else if (o.status === 'pagado') { const s = S.sales.find((x) => x.order === o.id); if (s) s.cobrada = true; toast(t('advOk', o.id, t('st_pagado'))); }
  else toast(t('advOk', o.id, t('st_' + o.status)));
  save(); render();
}

/* ───────── Dinero ───────── */
function vMoney() {
  const sl = S.sales, sum = (f) => sl.reduce((a, s) => a + f(s), 0);
  const sold = sum((s) => s.total), sent = sum((s) => s.net), com = sum((s) => s.com), left = sold - sent - com, due = sum((s) => (s.cobrada ? 0 : s.total));
  const days = Array.from({ length: 16 }, (_, i) => iso(i - 15));
  const by = days.map((d) => { const x = sl.filter((s) => s.day === d); return [x.reduce((a, s) => a + s.total, 0), x.reduce((a, s) => a + s.total - s.net - s.com, 0)]; });
  const W = 620, H = 200, mx2 = Math.max(...by.map((b) => b[0]), 1) * 1.1, bw = (W - 40) / days.length;
  const bars = by.map(([v, g], i) => { const x = 30 + i * bw, h = (v / mx2) * (H - 40), hg = (g / mx2) * (H - 40); return `<rect x="${x + 3}" y="${H - 22 - h}" width="${bw - 6}" height="${h}" rx="3" fill="#b9dcd7"/><rect x="${x + 3}" y="${H - 22 - hg}" width="${bw - 6}" height="${hg}" rx="3" fill="#1b8a86"/>${i % 3 === 0 || i === days.length - 1 ? `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${fdate(days[i], { day: 'numeric' })}</text>` : ''}`; }).join('');
  const GOAL = 450000, gp = Math.min(1, sold / GOAL);
  const per = RES.map((r) => { const x = sl.filter((s) => s.rev === r.id); const pend = x.filter((s) => !s.comPaid).reduce((a, s) => a + s.com, 0), paid = x.filter((s) => s.comPaid).reduce((a, s) => a + s.com, 0); return { r, n: x.length, pend, paid }; });
  const c = S.calc, net = +c.net || 0, pub = c.type === 'tour' ? net * 1.25 : c.type === 'auto' ? net * 1.15 : c.type === 'yate' ? net + 4000 : net / 0.7, cm = Math.round(pub * COM);
  return head('mT', 'mP') + `<div class="kpis">
    <div class="card kpi"><small>${t('kSold')}</small><b>${mx(sold)}</b><span>${t('salesN', sl.length)}</span></div>
    <div class="card kpi"><small>${t('kSent')}</small><b>${mx(sent)}</b><span>${Math.round((sent / sold) * 100)}%</span></div>
    <div class="card kpi"><small>${t('kCom')}</small><b>${mx(com)}</b><span>${RES.length} ${t('resN')}</span></div>
    <div class="card kpi hl"><small>${t('kLeft')}</small><b>${mx(left)}</b><span>${Math.round((left / sold) * 100)}% ${t('margin')}</span></div>
    <div class="card kpi"><small>${t('kDue')}</small><b style="color:var(--warn)">${mx(due)}</b><span>≈ US$ ${Math.round(due / 18.4).toLocaleString(LOC())}</span></div></div>
  <div class="m-grid"><div class="card"><div class="card-h"><h3>${t('chartT')}</h3><small><span style="color:#7fb9b2">■</span> ${t('chartL')[0]} &nbsp; <span style="color:#1b8a86">■</span> ${t('chartL')[1]}</small></div><div class="card-b chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('chartT')}">${bars}</svg></div></div>
    <div style="display:flex;flex-direction:column;gap:16px"><div class="card goal"><div class="card-b"><div style="display:flex;justify-content:space-between"><h3 style="font-size:16px">${t('goal')}</h3><b>${Math.round(gp * 100)}%</b></div><div class="bar"><i style="transform:scaleX(${gp})"></i></div><small class="muted">${t('goalOf', mx(sold), mx(GOAL))}</small></div></div>
      <div class="card"><div class="card-h"><h3>${t('calcT')}</h3></div><div class="card-b calc"><label class="f" style="grid-column:1/-1">${t('calcType')}<select class="in" id="ctype">${t('calcOpts').map(([k, l]) => `<option value="${k}" ${c.type === k ? 'selected' : ''}>${l}</option>`).join('')}</select></label><label class="f" style="grid-column:1/-1">${t('calcNet')}<input class="in" id="cnet" type="number" min="0" step="100" value="${c.net}"></label>
        <div class="calc-out" id="cout"><div><small>${t('calcPub')}</small><b>${mx(pub)}</b></div><div><small>${t('calcCom')}</small><b style="color:#b44a30">${mx(cm)}</b></div><div><small>${t('calcLeft')}</small><b style="color:var(--lagoon)">${mx(pub - net - cm)}</b></div></div></div></div></div>
    <div class="card"><div class="card-h"><h3>${t('comT')}</h3><button class="btn ghost sm" data-act="settleall" ${per.some((p) => p.pend) ? '' : 'disabled'}>${t('settleAll')}</button></div><div class="card-b" style="overflow-x:auto"><table class="tbl"><thead><tr><th>${t('reseller')}</th><th class="r">${t('sales')}</th><th class="r">${t('paid')}</th><th class="r">${t('toPay')}</th><th></th></tr></thead><tbody>
      ${per.map((p) => `<tr><td><span style="display:flex;gap:8px;align-items:center"><i style="width:9px;height:9px;border-radius:50%;background:${p.r.color}"></i>${p.r.name}<small class="muted">${p.r.ref}</small></span></td><td class="r">${p.n}</td><td class="r">${mx(p.paid)}</td><td class="r"><b>${mx(p.pend)}</b></td><td class="r">${p.pend ? `<button class="btn coral xs" data-act="settle" data-r="${p.r.id}">${t('settle')}</button>` : `<span class="pill ok">${t('nothing')}</span>`}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><div class="card-h"><h3>${t('tblT')}</h3></div><div class="card-b" style="overflow-x:auto;max-height:330px"><table class="tbl"><thead><tr><th>${t('service')}</th><th class="r">${t('total')}</th><th>${t('status')}</th></tr></thead><tbody>
      ${sl.slice().reverse().slice(0, 9).map((s) => `<tr><td><b style="font-weight:500">${esc(L(SV(s.sid).t))}</b><br><small class="muted">${esc(s.client)} · ${fdate(s.day)}</small></td><td class="r">${mx(s.total)}</td><td><span class="pill ${s.cobrada ? 'ok' : 'warn'}">${s.cobrada ? t('collected') : t('pending')}</span></td></tr>`).join('')}</tbody></table></div></div></div>`;
}

/* ───────── Difusiones ───────── */
let beatT = 3, sendingBusy = false;
function schedule() {
  const out = [];
  for (let d = 0; d < 7; d++) { const date = iso(d), dow = new Date(date + 'T12:00:00').getDay(); [[0, 'b1', '10:00'], [1, 'b3', '12:30'], [2, 'b4', '18:00'], [3, 'b2', '20:00']].forEach(([g, p, h], k) => { if ((dow + k) % 2 === 0 || (k === 0 && dow % 3 === 0)) out.push({ d, g, p, h }); }); }
  return out;
}
function vBroad() {
  const sch = schedule(), now = new Date(), hm = hhmm(now);
  const dayH = Array.from({ length: 7 }, (_, d) => { const dt = new Date(iso(d) + 'T12:00:00'); return `<div class="hd ${d === 0 ? 'today' : ''}">${d === 0 ? t('today') : t('days')[dt.getDay()] + ' ' + dt.getDate()}</div>`; }).join('');
  const rowsCal = t('groups').map((g, gi) => `<div class="gr"><i style="width:8px;height:8px;border-radius:50%;background:${GCOL[gi]};margin-right:6px;flex:none"></i>${g}</div>` + Array.from({ length: 7 }, (_, d) => `<div class="cell">${sch.filter((e) => e.d === d && e.g === gi).map((e) => `<div class="ev ${d === 0 && e.h < hm ? 'done' : ''}" style="background:${S.bc.auto ? GCOL[gi] : '#a9b3b1'}" title="${e.h} · ${esc(L(SV(PIECES.find((p) => p.id === e.p).sid).t))}">${e.h} ${esc(L(PIECES.find((p) => p.id === e.p).sh))}</div>`).join('')}</div>`).join('')).join('');
  const sends = S.bc.sends.slice().sort((a, b) => b.at - a.at).filter((s) => S.bc.filter === 'all' || !s.ok);
  return head('bT', 'bP') + `<div class="card" style="margin-bottom:16px"><div class="card-b sender"><span class="beat"></span><b>${t('sender')}</b><span class="pill ok">${t('online')}</span><small class="muted" id="beat">${t('beat', beatT)}</small>
    <span style="margin-left:auto;display:flex;align-items:center;gap:10px"><span>${t('auto')}</span><button class="switch" role="switch" aria-checked="${S.bc.auto}" aria-label="${t('auto')}" data-act="auto"></button>${S.bc.auto ? '' : `<span class="pill warn">${t('paused')}</span>`}</span></div></div>
  <div class="b-grid"><div style="display:flex;flex-direction:column;gap:16px;min-width:0"><div class="card"><div class="card-h"><h3>${t('week')}</h3></div><div class="card-b" style="overflow-x:auto"><div class="cal" style="min-width:640px"><div></div>${dayH}${rowsCal}</div></div></div>
    <div class="card"><div class="card-h"><h3>${t('reg')}</h3><div class="chips"><button class="chip" data-bf="all" aria-pressed="${S.bc.filter === 'all'}">${t('fAll')}</button><button class="chip" data-bf="err" aria-pressed="${S.bc.filter === 'err'}">${t('fErr')}</button></div></div><div class="card-b reg"><table class="tbl"><thead><tr>${t('regCols').map((c) => `<th>${c}</th>`).join('')}</tr></thead><tbody id="regb">
      ${sends.map((s) => `<tr><td>${new Date(s.at).toLocaleString(LOC(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td>${t('groups')[s.g]}</td><td>${esc(L(SV(PIECES.find((p) => p.id === s.p).sid).t))}</td><td><span class="pill ${s.ok ? 'ok' : 'bad'}">${s.ok ? t('ok') : t('errTxt')}</span></td></tr>`).join('') || `<tr><td colspan="4" class="muted">—</td></tr>`}</tbody></table></div></div></div>
    <div class="card"><div class="card-h"><h3>${t('pieces')}</h3><small>${PIECES.length}</small></div><div class="card-b pieces">${PIECES.map((p) => `<div class="pc"><div class="th">${art(SV(p.sid).art)}</div><div><b>${esc(L(SV(p.sid).t))}</b><p>${esc(L(p.txt))}</p><div style="display:flex;gap:6px;flex-wrap:wrap"><button class="btn ghost xs" data-act="copytxt" data-p="${p.id}">${ico('copy')}${t('copyTxt')}</button><button class="btn coral xs" data-act="sendnow" data-p="${p.id}">${ico('send')}${t('sendNow')}</button></div><div class="prog" data-prog="${p.id}" hidden><i></i></div></div></div>`).join('')}</div></div></div>`;
}
async function sendNow(pid) {
  if (sendingBusy) return; sendingBusy = true;
  const btn = $(`[data-act=sendnow][data-p=${pid}]`); if (btn) { btn.disabled = true; btn.textContent = t('sending'); }
  const bar = $(`[data-prog=${pid}]`); bar && (bar.hidden = false);
  const groups = t('groups');
  for (let g = 0; g < groups.length; g++) {
    await sleep(650);
    S.bc.sends.push({ at: Date.now(), g, p: pid, ok: true }); beatT = 0;
    const b = $(`[data-prog=${pid}] i`); if (b) b.style.transform = `scaleX(${(g + 1) / groups.length})`;
    const rb = $('#regb'); if (rb && S.bc.filter === 'all') rb.insertAdjacentHTML('afterbegin', `<tr style="animation:pop .2s ease"><td>${new Date().toLocaleString(LOC(), { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })}</td><td>${groups[g]}</td><td>${esc(L(SV(PIECES.find((p) => p.id === pid).sid).t))}</td><td><span class="pill ok">${t('ok')}</span></td></tr>`);
  }
  save(); sendingBusy = false; toast(t('sentAll', groups.length)); await sleep(500); if (S.view === 'broad') render();
}

/* ───────── Seguridad ───────── */
function totp(off = 0) { const w = Math.floor(Date.now() / 30000) + off; let h = 2166136261; for (const ch of S.sec.secret + w) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return String((h >>> 0) % 1e6).padStart(6, '0'); }
function qrSvg() {
  let seed = 7; const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  const N = 25, cells = [];
  const finder = (x, y) => { cells.push(`<rect x="${x}" y="${y}" width="7" height="7" fill="#13272a"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#13272a"/>`); };
  const inF = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) if (!inF(x, y) && rnd() > 0.52) cells.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#13272a"/>`);
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
  return `<svg viewBox="0 0 ${N} ${N}" shape-rendering="crispEdges" aria-label="QR">${cells.join('')}</svg>`;
}
function vSec() {
  const sc = S.sec;
  let tfa;
  if (sc.tfa) tfa = `<div style="display:flex;gap:10px;align-items:center;margin-bottom:12px"><span class="pill ok">${ico('check', 'ch')}${t('tfaOn')}</span><button class="btn ghost sm" data-act="tfaoff" style="margin-left:auto">${t('tfaDisable')}</button></div><div class="sec-t">${t('recov')}</div><p class="muted" style="margin:0 0 8px;font-size:12.5px">${t('recovP')}</p><div class="codes">${sc.codes.map((c) => `<span>${c}</span>`).join('')}</div>`;
  else if (!sc.setup) tfa = `<p class="muted" style="margin:0 0 12px">${t('tfaScan')}</p><button class="btn coral" data-act="tfastart">${ico('lock')}${t('tfaStart')}</button>`;
  else tfa = `<div class="tfa"><div><div class="qr">${qrSvg()}</div></div><div><p style="margin:0 0 8px;color:var(--ink2);font-size:13px">${t('tfaScan')}</p><span class="secret">${sc.secret}</span>
    <div class="authapp"><div><small>${t('tfaApp')} · Caleta</small><b id="authcode">${totp().replace(/(\d{3})/, '$1 ')}</b></div><div class="tick"><i id="authtick"></i></div></div>
    <form id="ftfa"><label class="f" style="margin-top:12px">${t('tfaCode')}</label><div class="code-in"><input class="in" name="code" inputmode="numeric" maxlength="7" autocomplete="one-time-code" placeholder="000000" aria-label="${t('tfaCode')}"><button class="btn" type="submit">${t('verify')}</button></div><div class="err" id="tfaerr"></div></form></div></div>`;
  const sess = sc.sessions.map((s) => `<div class="se" data-se="${s.id}"><span class="ic">${ico(s.dev)}</span><div><b>${L(s.name)}</b><small>${L(s.where)} · ${s.cur ? `<span style="color:var(--ok)">${t('thisDev')}</span>` : t('ago', s.last)}</small></div>${s.cur ? '' : `<button class="btn ghost xs" data-act="closes" data-id="${s.id}">${t('closeS')}</button>`}</div>`).join('');
  const act = sc.act.slice().sort((a, b) => b.at - a.at).slice(0, 8).map((a) => `<div><i style="background:var(--${a.c === 'ok' ? 'ok' : a.c === 'bad' ? 'bad' : 'warn'})"></i><span style="color:var(--ink)">${t(a.k)}</span><span>${t('ago', Math.round((Date.now() - a.at) / 6e4))}</span></div>`).join('');
  return head('sT', 'sP') + `<div class="s-grid"><div style="display:flex;flex-direction:column;gap:16px"><div class="card"><div class="card-h"><h3>${t('tfaT')}</h3><span class="pill ${sc.tfa ? 'ok' : 'warn'}">${sc.tfa ? t('tfaOn') : t('tfaOff')}</span></div><div class="card-b">${tfa}</div></div>
    <div class="card"><div class="card-h"><h3>${t('pwT')}</h3></div><form class="card-b" id="fpw" style="display:grid;gap:10px"><input type="text" name="u" value="admin@caleta.example" autocomplete="username" hidden><label class="f">${t('pwCur')}<input class="in" type="password" name="cur" autocomplete="current-password" value="demo-demo-123"></label><label class="f">${t('pwNew')}<input class="in" type="password" name="n1" autocomplete="new-password"></label><label class="f">${t('pwRep')}<input class="in" type="password" name="n2" autocomplete="new-password"></label><div class="pw-rules" id="pwr"></div><button class="btn" type="submit" style="justify-self:start">${t('pwSave')}</button></form></div></div>
    <div style="display:flex;flex-direction:column;gap:16px"><div class="card"><div class="card-h"><h3>${t('sessT')}</h3>${sc.sessions.length > 1 ? `<button class="btn ghost sm" data-act="closeall">${t('closeOthers')}</button>` : ''}</div><div class="card-b sess">${sess}${sc.sessions.length === 1 ? `<p class="muted" style="margin:8px 0 0;font-size:12.5px">${t('onlyThis')}</p>` : ''}</div></div>
    <div class="card"><div class="card-h"><h3>${t('actT')}</h3></div><div class="card-b act">${act}</div></div></div></div>`;
}
function pwRules() { const f = $('#fpw'); if (!f) return; const a = f.n1.value, b = f.n2.value; $('#pwr').innerHTML = `<div class="${a.length >= 10 ? 'ok' : ''}">${a.length >= 10 ? '✓' : '○'} ${t('pwR1')}</div><div class="${a && a === b ? 'ok' : ''}">${a && a === b ? '✓' : '○'} ${t('pwR2')}</div>`; }
function tickAuth() {
  pwRules();
  const c = $('#authcode'), k = $('#authtick'); if (!c) return;
  c.textContent = totp().replace(/(\d{3})/, '$1 ');
  const left = 30 - (Math.floor(Date.now() / 1000) % 30); if (k) k.style.transform = `scaleX(${left / 30})`;
}
async function closeSession(id) {
  const el = $(`[data-se="${id}"]`); if (el) { el.classList.add('out'); await sleep(240); }
  S.sec.sessions = S.sec.sessions.filter((s) => s.id !== id); S.sec.act.push({ k: 'a_close', at: Date.now(), c: 'warn' }); save(); render(); toast(t('sClosed'));
}

/* ───────── eventos ───────── */
function addToDraft(sid, ti) { const ex = S.draft.items.find((i) => i.sid === sid && i.ti === ti); ex ? ex.qty++ : S.draft.items.push({ sid, ti, qty: 1 }); save(); toast(t('added', L(SV(sid).t))); }
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-view],[data-lang],[data-act],[data-mode],[data-cat],[data-svc],[data-of],[data-bf]'); if (!b) return;
  if (b.dataset.view) { S.view = b.dataset.view; save(); render(); $('#main').scrollTop = 0; return; }
  if (b.dataset.lang) { LANG = b.dataset.lang; $('#toast').classList.remove('on'); const u = new URL(location.href); LANG === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); closePanel(); return render(); }
  if (b.dataset.mode) { S.mode = b.dataset.mode; save(); return render(); }
  if (b.dataset.cat !== undefined && b.classList.contains('chip')) { S.cat = b.dataset.cat; save(); return render(); }
  if (b.dataset.of !== undefined) { S.ofilt = b.dataset.of; save(); return render(); }
  if (b.dataset.bf) { S.bc.filter = b.dataset.bf; save(); return render(); }
  if (b.dataset.svc) return svcPanel(b.dataset.svc);
  const a = b.dataset.act;
  if (a === 'close') return closePanel();
  if (a === 'mclose') { $('#modal').hidden = true; return; }
  if (a === 'addq') { addToDraft(b.dataset.sid, +b.dataset.ti); return S.view === 'quotes' ? render() : renderChrome(); }
  if (a === 'qty') { const it = S.draft.items[+b.dataset.i]; it.qty = Math.max(1, it.qty + +b.dataset.d); save(); return render(); }
  if (a === 'delq') { S.draft.items.splice(+b.dataset.i, 1); save(); return render(); }
  if (a === 'mklink') { const d = S.draft, tok = rid(6); S.shared.unshift({ token: tok, id: 'P-' + (319 + S.shared.length), client: d.client || '—', lang: d.lang, date: d.date, items: d.items.map((i) => ({ ...i })), note: T2(d.note, d.note), views: 0, created: iso(0), order: null }); S.draft.items = []; S.draft.note = ''; copyText(`https://caleta-concierge.example/p/${tok}`); save(); render(); return toast(t('linkMade')); }
  if (a === 'copylink') { copyText(`https://caleta-concierge.example/p/${b.dataset.tok}`); return toast(t('copied')); }
  if (a === 'openpub') return openPublic(b.dataset.tok);
  if (a === 'closepub') { $('#public').hidden = true; return render(); }
  if (a === 'printpub') { document.body.classList.add('printing'); setTimeout(() => { print(); document.body.classList.remove('printing'); }, 50); return; }
  if (a === 'wa') return waModal(b.dataset.tok);
  if (a === 'wasend') { $('#modal').hidden = true; return toast(t('waSent')); }
  if (a === 'toorder') { const p = S.shared.find((x) => x.token === b.dataset.tok), id = 'PED-' + (1049 + S.orders.length - 6); S.orders.unshift({ id, client: p.client, rev: 'r1', items: p.items.map((i) => ({ ...i })), date: p.date, status: 'nuevo' }); p.order = id; save(); render(); return toast(t('ordered') + ' · ' + id); }
  if (a === 'adv') return advance(b.dataset.id);
  if (a === 'ocancel') { S.orders.find((o) => o.id === b.dataset.id).status = 'cancelado'; save(); render(); return toast(t('advOk', b.dataset.id, t('st_cancelado'))); }
  if (a === 'settle') { S.sales.forEach((s) => { if (s.rev === b.dataset.r) s.comPaid = true; }); save(); render(); return toast(t('settled', RV(b.dataset.r).name)); }
  if (a === 'settleall') { S.sales.forEach((s) => (s.comPaid = true)); save(); render(); return toast(t('settleAll') + ' ✓'); }
  if (a === 'auto') { S.bc.auto = !S.bc.auto; save(); return render(); }
  if (a === 'copytxt') { copyText(L(PIECES.find((p) => p.id === b.dataset.p).txt)); return toast(t('txtCopied')); }
  if (a === 'sendnow') return sendNow(b.dataset.p);
  if (a === 'tfastart') { S.sec.setup = true; save(); return render(); }
  if (a === 'tfaoff') { S.sec.tfa = false; S.sec.setup = false; S.sec.codes = []; S.sec.act.push({ k: 'a_tfaoff', at: Date.now(), c: 'warn' }); save(); render(); return toast(t('tfaDisabled')); }
  if (a === 'closes') return closeSession(b.dataset.id);
  if (a === 'closeall') { $$('.se:not([data-se=cur])').forEach((el) => el.classList.add('out')); setTimeout(() => { S.sec.sessions.filter((s) => !s.cur).forEach(() => S.sec.act.push({ k: 'a_close', at: Date.now(), c: 'warn' })); S.sec.sessions = S.sec.sessions.filter((s) => s.cur); save(); render(); toast(t('sClosed')); }, 250); }
});
document.addEventListener('submit', (e) => {
  e.preventDefault(); const f = e.target;
  if (f.id === 'ftfa') {
    const v = f.code.value.replace(/\D/g, '');
    if (v === totp() || v === totp(-1)) { S.sec.tfa = true; S.sec.setup = false; S.sec.codes = Array.from({ length: 8 }, () => rid(4) + '-' + rid(4)); S.sec.act.push({ k: 'a_tfa', at: Date.now(), c: 'ok' }); save(); render(); toast(t('tfaDone')); }
    else { $('#tfaerr').textContent = t('tfaBad'); S.sec.act.push({ k: 'a_fail', at: Date.now(), c: 'bad' }); save(); }
  }
  if (f.id === 'fpw') {
    if (f.n1.value.length < 10 || f.n1.value !== f.n2.value) return toast(t('pwBad'));
    S.sec.sessions = S.sec.sessions.filter((s) => s.cur); S.sec.act.push({ k: 'a_pw', at: Date.now(), c: 'ok' }); save(); render(); toast(t('pwOk'));
  }
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id === 'sq') { S.q = el.value; save(); const p = el.selectionStart; render(); const n = $('#sq'); n.focus(); n.setSelectionRange(p, p); }
  if (el.id === 'dclient') { S.draft.client = el.value; save(); }
  if (el.id === 'dnote') { S.draft.note = el.value; save(); }
  if (el.id === 'cnet') { S.calc.net = +el.value || 0; save(); const c = S.calc, net = c.net, pub = c.type === 'tour' ? net * 1.25 : c.type === 'auto' ? net * 1.15 : c.type === 'yate' ? net + 4000 : net / 0.7, cm = Math.round(pub * COM); $('#cout').innerHTML = `<div><small>${t('calcPub')}</small><b>${mx(pub)}</b></div><div><small>${t('calcCom')}</small><b style="color:#b44a30">${mx(cm)}</b></div><div><small>${t('calcLeft')}</small><b style="color:var(--lagoon)">${mx(pub - net - cm)}</b></div>`; }
  if (el.form?.id === 'fpw') pwRules();
  if (el.name === 'code') $('#tfaerr').textContent = '';
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.id === 'sdest') { S.dest = el.value; save(); render(); }
  if (el.id === 'dlang') { S.draft.lang = el.value; save(); }
  if (el.id === 'ddate') { S.draft.date = el.value; save(); }
  if (el.id === 'ctype') { S.calc.type = el.value; save(); render(); }
});
$('#scrim').addEventListener('click', closePanel);
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') e.currentTarget.hidden = true; });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closePanel(); $('#modal').hidden = true; } });
$('#reset').addEventListener('click', () => { Object.keys(localStorage).filter((k) => k.startsWith(PFX)).forEach((k) => localStorage.removeItem(k)); S = fresh(); closePanel(); $('#public').hidden = true; render(); toast(t('resetOk')); });
setInterval(() => { beatT = (beatT + 1) % 16; const b = $('#beat'); if (b) b.textContent = t('beat', beatT); if (S.view === 'sec') tickAuth(); }, 1000);
render();
