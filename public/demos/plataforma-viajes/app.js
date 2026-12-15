/* Meridiana · demo recreada de la plataforma para una agencia de viajes premium.
   Todo corre en el navegador: datos de ejemplo, estado en localStorage y webhooks simulados. */
'use strict';
const SLUG = 'plataforma-viajes', PFX = 'demo-' + SLUG + '-', VER = 3;
const qs = new URLSearchParams(location.search);
let LANG = qs.get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const sleep = (ms) => new Promise((r) => setTimeout(r, matchMedia('(prefers-reduced-motion: reduce)').matches ? Math.min(ms, 120) : ms));
const L = (o) => (o && typeof o === 'object' && 'es' in o ? o[LANG] ?? o.es : o);

/* ───────── i18n ───────── */
const I = {
  es: {
    brandSub: 'Viajes de autor', stamp: 'Demo recreada · datos de ejemplo', reset: 'Reiniciar demo', resetOk: 'Demo reiniciada',
    nLeads: 'Leads', nQuote: 'Cotizador', nPay: 'Cobros y cuotas', nPortal: 'Portal del pasajero', nMetrics: 'Métricas',
    cLeads: 'CRM', cQuote: 'Ventas', cPay: 'Finanzas', cPortal: 'Experiencia', cMetrics: 'Dirección',
    team: 'Equipo · 4 países', search: 'Buscar por nombre o destino', allAgents: 'Todo el equipo', newLead: 'Nuevo lead',
    lost: (n) => n + (n === 1 ? ' perdido' : ' perdidos'), dragHint: 'Arrastrá las tarjetas entre etapas · tocá una para abrir la ficha',
    st_consulta: 'Consulta', st_llamada: 'Llamada agendada', st_presupuesto: 'Presupuesto', st_sena: 'Seña', st_pagando: 'Pagando', st_confirmado: 'Confirmado', st_perdido: 'Perdido',
    days: (n) => (n === 0 ? 'hoy' : n === 1 ? '1 día' : n + ' días'), inStage: 'en la etapa', pax: (n) => n + (n === 1 ? ' pasajero' : ' pasajeros'),
    movedTo: (n, s) => `${n} → ${s}`, ch_instagram: 'Instagram', ch_whatsapp: 'WhatsApp', ch_web: 'Web', ch_referido: 'Referido', ch_tiktok: 'TikTok', ch_facebook: 'Facebook',
    dest: 'Destino', when: 'Fechas', budget: 'Presupuesto estimado', channel: 'Canal', agent: 'Asesor', lang: 'Idioma', email: 'Email', stage: 'Etapa',
    history: 'Historial', followups: 'Seguimientos', addFollow: 'Registrar seguimiento', notePh: 'Qué hablaste, próximos pasos…', save: 'Guardar', cancel: 'Cancelar',
    f_whatsapp: 'WhatsApp', f_llamada: 'Llamada', f_email: 'Email', f_reunion: 'Videollamada', makeQuote: 'Armar cotización', openQuote: 'Abrir cotización', markLost: 'Marcar perdido',
    created: 'Entró el lead', stageTo: (s) => 'Pasó a ' + s, followSaved: 'Seguimiento registrado', name: 'Nombre y apellido', leadAdded: 'Lead creado en Consulta',
    noQuote: 'Elegí un lead con cotización o creá una nueva desde la ficha del lead.', quoteFor: 'Cotización para', currency: 'Moneda', margin: 'Margen objetivo', start: 'Salida', nights: 'Noches',
    paxL: 'Pasajeros', items: 'Ítems del viaje', concept: 'Concepto', cost: 'Costo', mg: 'Margen', sale: 'Venta',
    t_vuelo: 'Vuelo', t_hotel: 'Hotel', t_experiencia: 'Experiencia', t_traslado: 'Traslado', t_seguro: 'Seguro',
    descPh: 'Descripción', provPh: 'Proveedor', totCost: 'Costo total', totMargin: 'Margen', totSale: 'Total al cliente', perPax: 'Por pasajero',
    preview: 'Vista previa del PDF', print: 'Imprimir / PDF', installments: 'Cuotas', genPlan: 'Confirmar y generar plan de cuotas', planMade: (id) => 'Plan de cuotas creado · ' + id,
    hasOp: 'Ya tiene plan de cuotas', goPay: 'Ver cobros', emptyItems: 'Agregá vuelos, hoteles y experiencias con los botones de abajo.',
    pdfTitle: 'Propuesta de viaje', pdfFor: 'Preparada para', pdfDate: 'Fecha', pdfValid: 'Validez', pdfValidV: '7 días', pdfRef: 'Referencia', pdfTravel: 'Viaje',
    pdfIncl: 'Incluye', pdfPlan: 'Plan de pagos', pdfTotal: 'Total del viaje', pdfPer: 'por pasajero', deposit: 'Seña (30 %)', inst: (n) => 'Cuota ' + n,
    pdfInclList: ['Asistencia 24/7 de tu asesor durante el viaje', 'Portal del pasajero con itinerario y vouchers', 'Traslados privados según detalle', 'Impuestos y tasas incluidos salvo aclaración'],
    pdfFoot: 'Meridiana · Viajes de autor · hola@meridiana-viajes.example', pdfPage: 'Página 1 de 1', nightsS: (n) => n + ' noches',
    ops: 'Operaciones', total: 'Total', paid: 'Cobrado', due: 'Saldo', next: 'Próximo vencimiento', none: '—', n: 'N.º', amount: 'Monto', dueDate: 'Vence', status: 'Estado', method: 'Medio',
    s_pendiente: 'Pendiente', s_pagada: 'Pagada', s_vencida: 'Vencida', payStripe: 'Stripe', payMp: 'Mercado Pago', payFail: 'Simular rechazo',
    webhooks: 'Webhooks y eventos', runCron: 'Correr cron de cuotas', clear: 'Limpiar', logEmpty: 'Cobrá una cuota con Stripe o Mercado Pago para ver los webhooks.',
    reconciled: (n, t) => `✓ Cuota ${n}/${t} conciliada · pago registrado`, receipt: (e) => `Recibo enviado a ${e} (Resend)`, failed: 'Pago rechazado · la cuota sigue pendiente',
    leadAuto: (n, s) => `Lead ${n} → ${s} (automático)`, cronNone: 'Cron de cuotas: sin novedades', cronLate: (n, id) => `Cuota ${n} de ${id} vencida · recordatorio enviado`, cronSoon: (n, id, d) => `Cuota ${n} de ${id} vence en ${d} días · recordatorio programado`,
    paidOk: 'Pago aprobado y conciliado', busy: 'Procesando…',
    viewAs: 'Ver como pasajero de', hello: (n) => 'Hola, ' + n, daysLeft: 'días', toGo: 'para tu viaje', tItin: 'Itinerario', tPay: 'Pagos', tDocs: 'Documentos', tChat: 'Chat',
    day: 'DÍA', arrival: 'Llegada y check-in', departure: 'Check-out y regreso', free: 'Día libre para explorar', transferIn: 'Traslado privado al hotel', transferOut: 'Traslado al aeropuerto',
    flight: 'Vuelo', checkin: 'Check-in', breakfast: 'Desayuno incluido', yourAgent: 'Tu asesora', docs: [['pass', 'Pasaporte vigente'], ['ins', 'Seguro de viaje'], ['visa', 'Visa / autorización de ingreso'], ['vouch', 'Vouchers de hotel']],
    d_ok: 'Aprobado', d_pend: 'Falta subir', d_up: 'Subiendo…', d_rev: 'En revisión', upload: 'Subir', chatPh: 'Escribile a tu asesora…', send: 'Enviar',
    chatHi: (a) => `¡Hola! Soy ${a}, tu asesora. Cualquier duda del viaje escribime por acá.`,
    rTransfer: 'Tu traslado privado te espera en el hall de arribos con un cartel con tu nombre. El chofer sigue el vuelo en tiempo real, así que si se atrasa no pasa nada.',
    rPay: (s) => `Te queda ${s}. Podés pagar la próxima cuota desde la pestaña Pagos con tarjeta o Mercado Pago.`,
    rDef: 'Perfecto, lo dejo anotado en tu ficha y te confirmo hoy mismo. ¿Algo más en lo que te pueda ayudar?',
    portalSide: 'El pasajero entra con un link mágico (sin contraseña) y ve su viaje en el celular: itinerario día por día, estado de pagos, documentos pendientes y chat directo con su asesor.',
    portalF: ['Itinerario generado desde los ítems de la cotización', 'Cuotas sincronizadas con los webhooks de pago', 'Checklist de documentos con subida y revisión', 'Chat con el asesor, con aviso por Telegram al equipo'],
    payNext: 'Pagar próxima cuota', allPaid: 'Viaje pago en su totalidad',
    kLeads: 'Leads activos', kConv: 'Conversión', kSold: 'Vendido', kCollected: 'Cobrado', kDue: 'por cobrar', funnel: 'Embudo por etapa', byChannel: 'Leads por canal',
    monthly: 'Cobranza mensual (USD)', perAgent: 'Rendimiento del equipo', aLeads: 'Leads', aWon: 'Ganados', aSold: 'Vendido', aResp: 'Resp. media',
    vsPrev: 'vs. mes anterior', months: ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'],
  },
  en: {
    brandSub: 'Bespoke journeys', stamp: 'Recreated demo · sample data', reset: 'Reset demo', resetOk: 'Demo reset',
    nLeads: 'Leads', nQuote: 'Quote builder', nPay: 'Payments', nPortal: 'Traveler portal', nMetrics: 'Metrics',
    cLeads: 'CRM', cQuote: 'Sales', cPay: 'Finance', cPortal: 'Experience', cMetrics: 'Management',
    team: 'Team · 4 countries', search: 'Search by name or destination', allAgents: 'Whole team', newLead: 'New lead',
    lost: (n) => n + ' lost', dragHint: 'Drag cards between stages · tap one to open the profile',
    st_consulta: 'Inquiry', st_llamada: 'Call booked', st_presupuesto: 'Quote sent', st_sena: 'Deposit', st_pagando: 'Paying', st_confirmado: 'Confirmed', st_perdido: 'Lost',
    days: (n) => (n === 0 ? 'today' : n === 1 ? '1 day' : n + ' days'), inStage: 'in stage', pax: (n) => n + (n === 1 ? ' traveler' : ' travelers'),
    movedTo: (n, s) => `${n} → ${s}`, ch_instagram: 'Instagram', ch_whatsapp: 'WhatsApp', ch_web: 'Website', ch_referido: 'Referral', ch_tiktok: 'TikTok', ch_facebook: 'Facebook',
    dest: 'Destination', when: 'Dates', budget: 'Estimated budget', channel: 'Channel', agent: 'Advisor', lang: 'Language', email: 'Email', stage: 'Stage',
    history: 'History', followups: 'Follow-ups', addFollow: 'Log follow-up', notePh: 'What you talked about, next steps…', save: 'Save', cancel: 'Cancel',
    f_whatsapp: 'WhatsApp', f_llamada: 'Call', f_email: 'Email', f_reunion: 'Video call', makeQuote: 'Build quote', openQuote: 'Open quote', markLost: 'Mark as lost',
    created: 'Lead came in', stageTo: (s) => 'Moved to ' + s, followSaved: 'Follow-up logged', name: 'Full name', leadAdded: 'Lead added to Inquiry',
    noQuote: 'Pick a lead with a quote or create a new one from the lead profile.', quoteFor: 'Quote for', currency: 'Currency', margin: 'Target margin', start: 'Departure', nights: 'Nights',
    paxL: 'Travelers', items: 'Trip items', concept: 'Item', cost: 'Cost', mg: 'Margin', sale: 'Price',
    t_vuelo: 'Flight', t_hotel: 'Hotel', t_experiencia: 'Experience', t_traslado: 'Transfer', t_seguro: 'Insurance',
    descPh: 'Description', provPh: 'Supplier', totCost: 'Total cost', totMargin: 'Margin', totSale: 'Client total', perPax: 'Per traveler',
    preview: 'PDF preview', print: 'Print / PDF', installments: 'Installments', genPlan: 'Confirm and create payment plan', planMade: (id) => 'Payment plan created · ' + id,
    hasOp: 'Payment plan already created', goPay: 'View payments', emptyItems: 'Add flights, hotels and experiences with the buttons below.',
    pdfTitle: 'Travel proposal', pdfFor: 'Prepared for', pdfDate: 'Date', pdfValid: 'Valid for', pdfValidV: '7 days', pdfRef: 'Reference', pdfTravel: 'Trip',
    pdfIncl: 'Included', pdfPlan: 'Payment plan', pdfTotal: 'Trip total', pdfPer: 'per traveler', deposit: 'Deposit (30%)', inst: (n) => 'Installment ' + n,
    pdfInclList: ['24/7 assistance from your advisor during the trip', 'Traveler portal with itinerary and vouchers', 'Private transfers as detailed', 'Taxes and fees included unless noted'],
    pdfFoot: 'Meridiana · Bespoke journeys · hello@meridiana-travel.example', pdfPage: 'Page 1 of 1', nightsS: (n) => n + ' nights',
    ops: 'Bookings', total: 'Total', paid: 'Collected', due: 'Balance', next: 'Next due date', none: '—', n: 'No.', amount: 'Amount', dueDate: 'Due', status: 'Status', method: 'Method',
    s_pendiente: 'Pending', s_pagada: 'Paid', s_vencida: 'Overdue', payStripe: 'Stripe', payMp: 'Mercado Pago', payFail: 'Simulate decline',
    webhooks: 'Webhooks & events', runCron: 'Run installment cron', clear: 'Clear', logEmpty: 'Collect an installment with Stripe or Mercado Pago to see the webhooks.',
    reconciled: (n, t) => `✓ Installment ${n}/${t} reconciled · payment recorded`, receipt: (e) => `Receipt sent to ${e} (Resend)`, failed: 'Payment declined · installment still pending',
    leadAuto: (n, s) => `Lead ${n} → ${s} (automatic)`, cronNone: 'Installment cron: nothing to do', cronLate: (n, id) => `Installment ${n} of ${id} overdue · reminder sent`, cronSoon: (n, id, d) => `Installment ${n} of ${id} due in ${d} days · reminder scheduled`,
    paidOk: 'Payment approved and reconciled', busy: 'Processing…',
    viewAs: 'View as traveler of', hello: (n) => 'Hi, ' + n, daysLeft: 'days', toGo: 'until your trip', tItin: 'Itinerary', tPay: 'Payments', tDocs: 'Documents', tChat: 'Chat',
    day: 'DAY', arrival: 'Arrival and check-in', departure: 'Check-out and return', free: 'Free day to explore', transferIn: 'Private transfer to the hotel', transferOut: 'Transfer to the airport',
    flight: 'Flight', checkin: 'Check-in', breakfast: 'Breakfast included', yourAgent: 'Your advisor', docs: [['pass', 'Valid passport'], ['ins', 'Travel insurance'], ['visa', 'Visa / entry authorization'], ['vouch', 'Hotel vouchers']],
    d_ok: 'Approved', d_pend: 'Missing', d_up: 'Uploading…', d_rev: 'Under review', upload: 'Upload', chatPh: 'Message your advisor…', send: 'Send',
    chatHi: (a) => `Hi! I'm ${a}, your advisor. Message me here with any question about the trip.`,
    rTransfer: 'Your private driver will wait in the arrivals hall with a sign with your name. They track your flight live, so delays are no problem.',
    rPay: (s) => `Your balance is ${s}. You can pay the next installment from the Payments tab by card or Mercado Pago.`,
    rDef: 'Great, I\'ve noted it in your file and will confirm today. Anything else I can help with?',
    portalSide: 'Travelers sign in with a magic link (no password) and see their trip on their phone: day-by-day itinerary, payment status, pending documents and a direct chat with their advisor.',
    portalF: ['Itinerary generated from the quote items', 'Installments synced with payment webhooks', 'Document checklist with upload and review', 'Advisor chat, with Telegram alerts to the team'],
    payNext: 'Pay next installment', allPaid: 'Trip fully paid',
    kLeads: 'Active leads', kConv: 'Conversion', kSold: 'Sold', kCollected: 'Collected', kDue: 'outstanding', funnel: 'Funnel by stage', byChannel: 'Leads by channel',
    monthly: 'Monthly collections (USD)', perAgent: 'Team performance', aLeads: 'Leads', aWon: 'Won', aSold: 'Sold', aResp: 'Avg. reply',
    vsPrev: 'vs. last month', months: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  },
};
const t = (k, ...a) => { const v = I[LANG][k] ?? I.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };

/* ───────── helpers ───────── */
const LOC = () => (LANG === 'en' ? 'en-US' : 'es-AR');
const FX = { USD: 1, EUR: 0.92, MXN: 18.4, ARS: 1180 };
const money = (v, cur = 'USD') => new Intl.NumberFormat(LOC(), { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(Math.round(v || 0));
const toUSD = (v, cur) => v / FX[cur];
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = (off = 0) => new Date(today0().getTime() + off * DAY).toISOString().slice(0, 10);
const daysFrom = (s) => Math.round((new Date(s + 'T00:00:00') - today0()) / DAY);
const fdate = (s, o = { day: 'numeric', month: 'short' }) => new Date(s + 'T12:00:00').toLocaleDateString(LOC(), o);
const clock = () => new Date().toLocaleTimeString('en-GB', { hour12: false });
const rid = (n = 6) => Math.random().toString(36).slice(2, 2 + n);

const ICO = {
  leads: '<path d="M4 5h4v14H4zM10 5h4v9h-4zM16 5h4v6h-4z"/>',
  quote: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h4"/>',
  pay: '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h4"/>',
  portal: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  metrics: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  vuelo: '<path d="M2.5 13.5l8-2.5L14 4l2 .5-2 7.5 5-1.5 1.5-3h1.5l-1 5-15 4.5z"/>',
  hotel: '<path d="M3 20V8l9-4 9 4v12M3 20h18M9 20v-5h6v5M8 10h.01M12 10h.01M16 10h.01"/>',
  experiencia: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6L3.4 9.3l6-.7z"/>',
  traslado: '<path d="M5 16V9l2-4h10l2 4v7M5 16h14M5 16v2M19 16v2M5 12h14"/><circle cx="8" cy="14" r=".5"/><circle cx="16" cy="14" r=".5"/>',
  seguro: '<path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', print: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7z"/>',
  chev: '<path d="M9 6l6 6-6 6"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/>', reset: '<path d="M4 12a8 8 0 1 0 2.5-5.8M4 4v5h5"/>',
};
const ico = (k, c = '') => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICO[k]}</svg>`;

/* Paisajes generativos en SVG (sin fotos) */
let sid = 0;
function scene(kind) {
  const g = 'sc' + ++sid;
  const P = {
    japan: ['#f5cfa8', '#e49b7c'], ice: ['#0c1726', '#1d4150'], beach: ['#8fd0e6', '#eaf6f6'], mount: ['#a9c1d8', '#eef2f4'],
    desert: ['#f3b97f', '#f6dfbd'], savanna: ['#ef8f4f', '#f7d394'], tuscany: ['#f1d2a6', '#fbf0de'],
  }[kind] || ['#c9d6e2', '#f2efe8'];
  const sky = `<defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${P[0]}"/><stop offset="1" stop-color="${P[1]}"/></linearGradient><linearGradient id="${g}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2aa0b6"/><stop offset="1" stop-color="#0f6b7d"/></linearGradient><linearGradient id="${g}a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4ade80" stop-opacity="0"/><stop offset=".5" stop-color="#5eead4" stop-opacity=".8"/><stop offset="1" stop-color="#a78bfa" stop-opacity="0"/></linearGradient></defs><rect width="400" height="220" fill="url(#${g})"/>`;
  const body = {
    japan: `<circle cx="290" cy="80" r="34" fill="#fbe3c6" opacity=".9"/><path d="M60 190L170 70q10-8 20 0l110 120z" fill="#7d6a78"/><path d="M148 95l22-25q10-8 20 0l22 25-14-6-10 9-10-9-10 9z" fill="#fff8f0"/><path d="M0 175q100-25 200 0t200-5v50H0z" fill="#5c4a5a" opacity=".85"/><path d="M0 195q120-18 240 0t160 0v25H0z" fill="#3e3140"/>`,
    ice: `<path d="M-20 70q120-40 220 10t240-20" stroke="url(#${g}a)" stroke-width="26" fill="none" opacity=".75"/><path d="M-20 100q140-50 240 0t200-30" stroke="url(#${g}a)" stroke-width="14" fill="none" opacity=".5"/><g fill="#fff" opacity=".7"><circle cx="40" cy="30" r="1"/><circle cx="120" cy="22" r="1.2"/><circle cx="330" cy="40" r="1"/><circle cx="260" cy="18" r=".8"/><circle cx="370" cy="70" r="1"/></g><path d="M0 190l70-70 40 30 60-60 80 80 50-40 100 60v30H0z" fill="#16262f"/><path d="M170 90l18 18-10-2-8 8-8-8-10 2z" fill="#dbe7ee" opacity=".8"/><path d="M0 200q200-14 400 0v20H0z" fill="#0b141a"/>`,
    beach: `<circle cx="300" cy="62" r="24" fill="#fff6d8"/><rect y="128" width="400" height="60" fill="url(#${g}w)"/><path d="M0 140q50-6 100 0t100 0 100 0 100 0" stroke="#fff" stroke-opacity=".35" fill="none"/><path d="M0 182q200-26 400 0v38H0z" fill="#efdcb5"/><path d="M78 190q8-50 26-92" stroke="#5a4632" stroke-width="5" fill="none" stroke-linecap="round"/><g fill="#2f6b4f"><path d="M104 98q-30-6-48 12 24-6 48-12z"/><path d="M104 98q24-18 50-8-26 0-50 8z"/><path d="M104 98q-6-28 14-42-6 22-14 42z"/><path d="M104 98q-30 8-34 36 14-24 34-36z"/><path d="M104 98q30 6 36 30-14-20-36-30z"/></g>`,
    mount: `<path d="M0 170l80-90 50 50 70-90 90 110 40-40 70 70v40H0z" fill="#5b6f82"/><path d="M200 40l28 34-12-4-16 12-14-10-14 6z" fill="#f4f7fa"/><path d="M80 80l18 20-10-2-8 6-8-6-10 2z" fill="#eef3f7"/><path d="M0 185l100-40 80 30 110-50 110 60v35H0z" fill="#3f5263"/><rect y="196" width="400" height="24" fill="#7fa3bf" opacity=".9"/>`,
    desert: `<circle cx="120" cy="78" r="30" fill="#fff1d6" opacity=".9"/><path d="M0 160q90-50 190-10t210-20v90H0z" fill="#d99a5b"/><path d="M0 190q120-40 230 0t170-10v40H0z" fill="#bf7b41"/><path d="M300 150l6-26 6 26" fill="#8a5a30"/>`,
    savanna: `<circle cx="210" cy="120" r="58" fill="#fbd27a" opacity=".9"/><path d="M0 170q200-20 400 0v50H0z" fill="#7a4d26"/><path d="M300 172v-44" stroke="#3b2414" stroke-width="5"/><path d="M300 132q-6-14-24-18M300 132q8-14 26-16M300 140q-10-4-20-2" stroke="#3b2414" stroke-width="3" fill="none"/><ellipse cx="300" cy="112" rx="58" ry="12" fill="#3b2414"/><g fill="#3b2414"><path d="M90 172l4-14h12l3-10 3 10 2 14h-3l-1-8h-12l-2 8z"/></g>`,
    tuscany: `<circle cx="320" cy="64" r="22" fill="#fff4dd"/><path d="M0 150q100-50 200-10t200-20v100H0z" fill="#a9b985"/><path d="M0 178q120-36 250 0t150-10v52H0z" fill="#7f9a5e"/><path d="M0 200q200-20 400 0v20H0z" fill="#5f7c46"/><g fill="#2f4a2a"><ellipse cx="250" cy="138" rx="5" ry="22"/><ellipse cx="264" cy="142" rx="4" ry="18"/><ellipse cx="96" cy="150" rx="5" ry="20"/></g><rect x="150" y="128" width="34" height="20" fill="#e8d5b5"/><path d="M146 130l21-12 21 12z" fill="#b5654a"/>`,
  }[kind] || '';
  return `<svg viewBox="0 0 400 220" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${sky}${body}</svg>`;
}

/* ───────── datos de ejemplo ───────── */
const AGENTS = [
  { id: 'lu', name: 'Lucía Méndez', short: 'Lucía', cc: 'AR', tz: 'America/Argentina/Buenos_Aires', city: 'Buenos Aires', color: '#8a6d3b' },
  { id: 'di', name: 'Diego Robles', short: 'Diego', cc: 'MX', tz: 'America/Mexico_City', city: { es: 'Ciudad de México', en: 'Mexico City' }, color: '#4b6a89' },
  { id: 'ca', name: 'Camila Serra', short: 'Camila', cc: 'ES', tz: 'Europe/Madrid', city: 'Madrid', color: '#7a5a7c' },
  { id: 'an', name: 'Andrés Pardo', short: 'Andrés', cc: 'CO', tz: 'America/Bogota', city: { es: 'Bogotá', en: 'Bogotá' }, color: '#5f7f69' },
];
const AG = (id) => AGENTS.find((a) => a.id === id) || AGENTS[0];
const ini = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('');
const STAGES = ['consulta', 'llamada', 'presupuesto', 'sena', 'pagando', 'confirmado'];
const STC = { consulta: '#9b9184', llamada: '#4b6a89', presupuesto: '#a8834a', sena: '#b7791f', pagando: '#7a5a7c', confirmado: '#5f7f69', perdido: '#a8564b' };

function seedLeads() {
  const L0 = [
    ['L-1051', 'Martín Olmedo', ['Islandia · auroras boreales', 'Iceland · northern lights'], ['Febrero 2027 · 8 noches', 'February 2027 · 8 nights'], 4, 21000, 'whatsapp', 'di', 'consulta', 0, 'ice', ['Familia', 'Family']],
    ['L-1050', 'Sofía Lindqvist', ['Maldivas · villa sobre el agua', 'Maldives · overwater villa'], ['Marzo 2027 · 7 noches', 'March 2027 · 7 nights'], 2, 26000, 'web', 'ca', 'consulta', 1, 'beach', ['Aniversario', 'Anniversary']],
    ['L-1049', 'Gonzalo Ibarra', ['Nueva Zelanda · ruta en motorhome', 'New Zealand · motorhome road trip'], ['Noviembre 2027 · 16 noches', 'November 2027 · 16 nights'], 3, 18000, 'facebook', 'an', 'consulta', 0, 'mount', []],
    ['L-1046', 'Javier Montes', ['Patagonia · glaciares y estancias', 'Patagonia · glaciers & estancias'], ['Enero 2027 · 9 noches', 'January 2027 · 9 nights'], 2, 12500, 'referido', 'lu', 'llamada', 1, 'mount', ['Aventura', 'Adventure']],
    ['L-1045', 'Elena Varga', ['Marruecos · Marrakech y desierto', 'Morocco · Marrakech & desert'], ['Mayo 2027 · 10 noches', 'May 2027 · 10 nights'], 2, 14000, 'instagram', 'ca', 'llamada', 3, 'desert', []],
    ['L-1048', 'Valentina Ríos', ['Japón · Kioto y Tokio', 'Japan · Kyoto & Tokyo'], ['Abril 2027 · 11 noches', 'April 2027 · 11 nights'], 2, 24000, 'instagram', 'lu', 'presupuesto', 2, 'japan', ['Luna de miel', 'Honeymoon']],
    ['L-1044', 'Felipe Arango', ['Grecia · Cícladas en velero', 'Greece · Cyclades by sailboat'], ['Junio 2027 · 8 noches', 'June 2027 · 8 nights'], 6, 31000, 'tiktok', 'an', 'presupuesto', 4, 'beach', ['Grupo', 'Group']],
    ['L-1041', 'Natalia Bauer', ['Kenia · safari en Masái Mara', 'Kenya · Maasai Mara safari'], ['Agosto 2027 · 9 noches', 'August 2027 · 9 nights'], 2, 22000, 'web', 'di', 'sena', 2, 'savanna', ['VIP', 'VIP']],
    ['L-1038', 'Isabel Ferrer', ['Toscana y Costa Amalfitana', 'Tuscany & Amalfi Coast'], ['Febrero 2027 · 10 noches', 'February 2027 · 10 nights'], 2, 16000, 'referido', 'lu', 'pagando', 12, 'tuscany', ['Gastronomía', 'Food & wine']],
    ['L-1036', 'Carolina Vidal', ['Perú · Machu Picchu en tren de lujo', 'Peru · Machu Picchu by luxury train'], ['Marzo 2027 · 7 noches', 'March 2027 · 7 nights'], 2, 10000, 'whatsapp', 'an', 'pagando', 20, 'mount', []],
    ['L-1031', 'Ricardo Paz', ['Noruega · fiordos en crucero', 'Norway · fjord cruise'], ['Enero 2027 · 8 noches', 'January 2027 · 8 nights'], 2, 12000, 'instagram', 'ca', 'confirmado', 9, 'ice', []],
    ['L-1029', 'Bruno Castell', ['Bali · retiro de bienestar', 'Bali · wellness retreat'], ['Diciembre 2026 · 9 noches', 'December 2026 · 9 nights'], 1, 9000, 'web', 'di', 'confirmado', 30, 'beach', ['Wellness', 'Wellness']],
    ['L-1027', 'Hernán Quiroga', ['Egipto · crucero por el Nilo', 'Egypt · Nile cruise'], ['Octubre 2027', 'October 2027'], 2, 9000, 'facebook', 'an', 'perdido', 6, 'desert', []],
  ];
  return L0.map(([id, name, d, w, pax, budget, ch, agent, stage, since, sceneK, tag]) => {
    const created = -(since + 3 + STAGES.indexOf(stage) * 4);
    const hist = [{ at: iso(created), kind: 'created' }];
    const upto = stage === 'perdido' ? 1 : STAGES.indexOf(stage);
    for (let i = 1; i <= upto; i++) hist.push({ at: iso(i === upto && stage !== 'perdido' ? -since : created + i * 4), kind: 'stage', st: STAGES[i] });
    if (stage === 'perdido') hist.push({ at: iso(-since), kind: 'stage', st: 'perdido' });
    const first = name.split(' ')[0].toLowerCase();
    return {
      id, name, dest: { es: d[0], en: d[1] }, when: { es: w[0], en: w[1] }, pax, budget, ch, agent, stage, since: iso(-since), scene: sceneK,
      tags: tag.length ? [{ es: tag[0], en: tag[1] }] : [], email: `${first}.${name.split(' ')[1][0].toLowerCase()}@correo.example`, lng: ['L-1050', 'L-1031'].includes(id) ? 'EN' : 'ES', hist,
      follows: [{ at: iso(created), ch: ch === 'whatsapp' ? 'whatsapp' : 'email', txt: { es: 'Primer contacto: le mandamos la guía del destino y pedimos fechas.', en: 'First contact: sent the destination guide and asked for dates.' } }]
        .concat(STAGES.indexOf(stage) >= 2 ? [{ at: iso(-since - 1), ch: 'reunion', txt: { es: 'Videollamada de 30 min: definimos hoteles 5★ y ritmo del viaje.', en: '30-min video call: agreed on 5★ hotels and trip pace.' } }] : []),
    };
  });
}
const IT = (type, es, en, prov, cost, m = null) => ({ id: rid(), type, desc: { es, en }, prov, cost, m });
function seedQuotes() {
  return [
    {
      id: 'COT-2207', lead: 'L-1048', start: iso(118), nights: 11, pax: 2, cur: 'USD', margin: 18, op: null, created: iso(-2),
      items: [
        IT('vuelo', 'Buenos Aires – Tokio Haneda · Business, ida y vuelta', 'Buenos Aires – Tokyo Haneda · Business, round trip', 'GDS · Amadeus', 9800, 8),
        IT('hotel', 'Ryokan tradicional en Kioto · 4 noches, suite con onsen', 'Traditional ryokan in Kyoto · 4 nights, suite with onsen', 'Proveedor KYT-04', 3400),
        IT('hotel', 'Hotel 5★ en Tokio · 7 noches, vista a la bahía', '5★ hotel in Tokyo · 7 nights, bay view', 'Proveedor TYO-11', 4900),
        IT('experiencia', 'Ceremonia del té privada en Uji', 'Private tea ceremony in Uji', 'Guías Kansai', 380),
        IT('experiencia', 'Guía privado en Kioto · 2 días', 'Private guide in Kyoto · 2 days', 'Guías Kansai', 900),
        IT('traslado', 'Tren bala Kioto–Tokio en Green Car + traslados privados', 'Bullet train Kyoto–Tokyo in Green Car + private transfers', 'Receptivo JP', 760),
        IT('seguro', 'Asistencia al viajero premium · 2 pasajeros', 'Premium travel assistance · 2 travelers', 'Aseguradora', 260, 25),
      ],
    },
    {
      id: 'COT-2203', lead: 'L-1044', start: iso(180), nights: 8, pax: 6, cur: 'EUR', margin: 16, op: null, created: iso(-4),
      items: [
        IT('experiencia', 'Velero con tripulación · 7 noches por las Cícladas', 'Crewed sailboat · 7 nights around the Cyclades', 'Charter Egeo', 16800),
        IT('hotel', 'Noche previa en Atenas · 3 habitaciones', 'Night before in Athens · 3 rooms', 'Proveedor ATH-02', 1300),
        IT('traslado', 'Traslados privados aeropuerto – puerto', 'Private transfers airport – marina', 'Receptivo GR', 420),
      ],
    },
  ];
}
function cuotasFor(total, cur, n, firstDue, paidUntil, methods = []) {
  const dep = Math.round(total * 0.3), rest = total - dep, each = Math.round(rest / n);
  const out = [{ n: 1, amount: dep, due: iso(firstDue), status: 'pendiente', method: null, paidAt: null }];
  for (let i = 1; i <= n; i++) out.push({ n: i + 1, amount: i === n ? rest - each * (n - 1) : each, due: iso(firstDue + i * 30), status: 'pendiente', method: null, paidAt: null });
  out.forEach((c, i) => { if (i < paidUntil) { c.status = 'pagada'; c.method = methods[i] || 'stripe'; c.paidAt = c.due; } else if (daysFrom(c.due) < 0) c.status = 'vencida'; });
  out.forEach((c) => (c.cur = cur));
  return out;
}
function seedOps() {
  return [
    { id: 'OP-3302', lead: 'L-1041', cur: 'USD', start: iso(240), nights: 9, pax: 2, total: 23400, cuotas: cuotasFor(23400, 'USD', 3, -2, 1, ['stripe']),
      items: [IT('vuelo', 'Vuelos a Nairobi · Business', 'Flights to Nairobi · Business', 'GDS', 0), IT('hotel', 'Lodge de lujo en Masái Mara · 4 noches', 'Luxury lodge in Maasai Mara · 4 nights', '', 0), IT('experiencia', 'Safari en globo al amanecer', 'Sunrise hot-air balloon safari', '', 0), IT('experiencia', 'Game drives privados con ranger', 'Private game drives with a ranger', '', 0), IT('hotel', 'Hotel boutique en Nairobi · 2 noches', 'Boutique hotel in Nairobi · 2 nights', '', 0)] },
    { id: 'OP-3298', lead: 'L-1038', cur: 'EUR', start: iso(48), nights: 10, pax: 2, total: 14800, cuotas: cuotasFor(14800, 'EUR', 3, -62, 2, ['stripe', 'mercadopago']),
      items: [IT('vuelo', 'Vuelos a Florencia · Premium Economy', 'Flights to Florence · Premium Economy', '', 0), IT('hotel', 'Villa en el Chianti · 5 noches', 'Villa in Chianti · 5 nights', '', 0), IT('experiencia', 'Clase de cocina toscana con chef', 'Tuscan cooking class with a chef', '', 0), IT('experiencia', 'Cata privada en bodega de Montalcino', 'Private tasting at a Montalcino winery', '', 0), IT('hotel', 'Hotel frente al mar en Positano · 5 noches', 'Seafront hotel in Positano · 5 nights', '', 0), IT('experiencia', 'Lancha privada a Capri', 'Private boat to Capri', '', 0)] },
    { id: 'OP-3297', lead: 'L-1036', cur: 'USD', start: iso(92), nights: 7, pax: 2, total: 9600, cuotas: cuotasFor(9600, 'USD', 2, -40, 2, ['mercadopago', 'mercadopago']),
      items: [IT('vuelo', 'Vuelos a Cusco', 'Flights to Cusco', '', 0), IT('hotel', 'Hotel boutique en Cusco · 3 noches', 'Boutique hotel in Cusco · 3 nights', '', 0), IT('experiencia', 'Tren de lujo a Aguas Calientes', 'Luxury train to Aguas Calientes', '', 0), IT('experiencia', 'Machu Picchu con guía privado', 'Machu Picchu with a private guide', '', 0)] },
    { id: 'OP-3288', lead: 'L-1031', cur: 'EUR', start: iso(28), nights: 8, pax: 2, total: 11200, cuotas: cuotasFor(11200, 'EUR', 2, -70, 3, ['stripe', 'stripe', 'stripe']),
      items: [IT('vuelo', 'Vuelos a Bergen', 'Flights to Bergen', '', 0), IT('hotel', 'Crucero por los fiordos · suite con balcón', 'Fjord cruise · balcony suite', '', 0), IT('experiencia', 'Tren panorámico de Flåm', 'Flåm scenic railway', '', 0)] },
    { id: 'OP-3280', lead: 'L-1029', cur: 'USD', start: iso(12), nights: 9, pax: 1, total: 8900, cuotas: cuotasFor(8900, 'USD', 2, -80, 3, ['mercadopago', 'stripe', 'stripe']),
      items: [IT('vuelo', 'Vuelos a Denpasar', 'Flights to Denpasar', '', 0), IT('hotel', 'Retiro de bienestar en Ubud · 6 noches', 'Wellness retreat in Ubud · 6 nights', '', 0), IT('experiencia', 'Programa de yoga y spa', 'Yoga and spa program', '', 0), IT('hotel', 'Villa con pileta en Uluwatu · 3 noches', 'Pool villa in Uluwatu · 3 nights', '', 0)] },
  ];
}
const fresh = () => ({ v: VER, leads: seedLeads(), quotes: seedQuotes(), ops: seedOps(), log: [], chat: {}, docs: {}, view: 'leads', q: 'COT-2207', op: 'OP-3298', pop: 'OP-3298', ptab: 'itin', filt: { q: '', ag: '' } });
let S;
try { S = JSON.parse(localStorage.getItem(PFX + 'state')); } catch { S = null; }
if (!S || S.v !== VER) S = fresh();
const save = () => { try { localStorage.setItem(PFX + 'state', JSON.stringify(S)); } catch {} };
const lead = (id) => S.leads.find((l) => l.id === id);
const opOf = (leadId) => S.ops.find((o) => o.lead === leadId);

/* ───────── UI base ───────── */
function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.classList.remove('on'), 2400); }
const VIEWS = [['leads', 'nLeads', 'cLeads'], ['quote', 'nQuote', 'cQuote'], ['pay', 'nPay', 'cPay'], ['portal', 'nPortal', 'cPortal'], ['metrics', 'nMetrics', 'cMetrics']];
function renderChrome() {
  document.documentElement.lang = LANG;
  $$('[data-i18n]').forEach((el) => (el.textContent = t(el.dataset.i18n)));
  $('#stamp').textContent = t('stamp');
  $('#reset').innerHTML = ico('reset') + `<span class="reset-t">${t('reset')}</span>`;
  $('#reset').setAttribute('aria-label', t('reset'));
  $$('.lang button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === LANG));
  const active = S.leads.filter((l) => !['confirmado', 'perdido'].includes(l.stage)).length;
  $('#nav').innerHTML = VIEWS.map(([k, n]) => `<button type="button" data-view="${k}" ${S.view === k ? 'aria-current="page"' : ''}>${ico(k === 'pay' ? 'pay' : k)}<span>${t(n)}</span>${k === 'leads' ? `<span class="cnt">${active}</span>` : ''}</button>`).join('');
  const v = VIEWS.find((x) => x[0] === S.view);
  $('#title').textContent = t(v[1]); $('#crumb').textContent = t(v[2]);
  renderTeam();
}
function renderTeam() {
  $('#team').innerHTML = `<h4>${t('team')}</h4>` + AGENTS.map((a) => `<div class="tm"><span class="av" style="background:${a.color}">${ini(a.name)}</span><div><b>${a.short}</b><br><i>${L(a.city)}</i></div><span class="tm-t">${new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: a.tz })}</span></div>`).join('');
}
function render() {
  renderChrome();
  const v = $('#view');
  v.innerHTML = { leads: vLeads, quote: vQuote, pay: vPay, portal: vPortal, metrics: vMetrics }[S.view]();
  if (S.view === 'quote') fitA4();
  if (S.view === 'pay') { const lg = $('#log'); if (lg) lg.scrollTop = lg.scrollHeight; }
  if (S.view === 'portal') { const c = $('.p-scroll'); if (c && S.ptab === 'chat') c.scrollTop = 1e6; }
}
function go(view) { S.view = view; save(); render(); $('.main').scrollTop = 0; }

/* ───────── Leads (kanban) ───────── */
function leadCard(l) {
  const d = Math.max(0, -daysFrom(l.since)), a = AG(l.agent);
  const q = S.quotes.find((x) => x.lead === l.id);
  return `<article class="lc" data-lead="${l.id}" tabindex="0" aria-label="${esc(l.name)}">
    <div class="n"><span class="nm">${esc(l.name)}</span><span class="av" style="background:${a.color}" title="${a.name}">${ini(a.name)}</span></div>
    <div class="d">${esc(L(l.dest))}</div>
    <div class="m"><b class="amt">${money(l.budget)}</b>·<span class="chn">${t('ch_' + l.ch)}</span></div>
    <div class="m" style="margin-top:5px"><span>${t('days', d)}</span>${l.tags[0] ? `<span class="pill gold">${esc(L(l.tags[0]))}</span>` : ''}</div>
  </article>`;
}
function vLeads() {
  const f = S.filt, qq = f.q.trim().toLowerCase();
  const vis = S.leads.filter((l) => (!f.ag || l.agent === f.ag) && (!qq || (l.name + ' ' + L(l.dest)).toLowerCase().includes(qq)));
  const lost = vis.filter((l) => l.stage === 'perdido').length;
  return `<div class="toolbar">
      <input class="in grow" id="lq" type="search" placeholder="${t('search')}" value="${esc(f.q)}" aria-label="${t('search')}">
      <select class="in" id="lag" aria-label="${t('agent')}"><option value="">${t('allAgents')}</option>${AGENTS.map((a) => `<option value="${a.id}" ${f.ag === a.id ? 'selected' : ''}>${a.name} · ${a.cc}</option>`).join('')}</select>
      <span class="lost-note">${t('lost', lost)}</span>
      <span class="muted" style="font-size:12px;margin-left:auto">${t('dragHint')}</span>
      <button class="btn gold sm" data-act="newlead">${ico('plus')}${t('newLead')}</button>
    </div>
    <div class="kanban" id="kanban">${STAGES.map((s) => {
      const ls = vis.filter((l) => l.stage === s);
      return `<section class="col" data-col="${s}"><div class="col-h"><i class="dot" style="background:${STC[s]}"></i><b>${t('st_' + s)}</b><span>${ls.length}</span></div>
        <div class="col-sum">${money(ls.reduce((a, l) => a + l.budget, 0))}</div>
        <div class="col-b">${ls.map(leadCard).join('') || `<div class="empty">—</div>`}</div></section>`;
    }).join('')}</div>`;
}
function moveLead(id, st, auto = false) {
  const l = lead(id); if (!l || l.stage === st) return;
  l.stage = st; l.since = iso(0); l.hist.push({ at: iso(0), kind: 'stage', st, auto });
  save();
}

/* Drag & drop con pointer events (mouse y touch con pulsación larga) */
function initDnD() {
  let drag = null, timer = null, suppress = false;
  const end = () => { clearTimeout(timer); document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', cancel); };
  const cancel = () => { if (drag) { drag.ghost.remove(); drag.card.classList.remove('src', 'armed'); document.body.classList.remove('dnd'); $$('.col.over').forEach((c) => c.classList.remove('over')); } drag = null; armed = null; end(); };
  let armed = null, sx = 0, sy = 0;
  function move(e) {
    if (!armed) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!drag) {
      if (!armed.ready) { if (Math.hypot(dx, dy) > 8) { armed = null; end(); } return; }
      if (Math.hypot(dx, dy) < 5) return;
      const r = armed.card.getBoundingClientRect(), g = armed.card.cloneNode(true);
      g.classList.add('ghost-card'); g.classList.remove('armed'); Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: r.width + 'px' });
      document.body.append(g); armed.card.classList.add('src'); document.body.classList.add('dnd');
      drag = { ghost: g, card: armed.card };
    }
    e.preventDefault();
    drag.ghost.style.transform = `translate(${dx}px,${dy}px) rotate(2deg)`;
    const col = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-col]');
    $$('.col.over').forEach((c) => c !== col && c.classList.remove('over'));
    col && col.classList.add('over');
    const k = $('#kanban'); if (k) { const kr = k.getBoundingClientRect(); if (e.clientX > kr.right - 40) k.scrollLeft += 12; else if (e.clientX < kr.left + 40) k.scrollLeft -= 12; }
  }
  function up(e) {
    if (drag) {
      const col = document.elementFromPoint(e.clientX, e.clientY)?.closest('[data-col]');
      const id = drag.card.dataset.lead; suppress = true; setTimeout(() => (suppress = false), 50);
      cancel();
      if (col && lead(id).stage !== col.dataset.col) { moveLead(id, col.dataset.col); render(); toast(t('movedTo', lead(id).name, t('st_' + col.dataset.col))); }
      return;
    }
    if (armed) armed.card.classList.remove('armed');
    armed = null; end();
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

/* Ficha del lead (drawer) */
function openDrawer(html) {
  const d = $('#drawer'), s = $('#scrim');
  d.innerHTML = html; s.hidden = false; requestAnimationFrame(() => { s.classList.add('on'); d.classList.add('on'); });
  d.setAttribute('aria-hidden', 'false'); setTimeout(() => d.querySelector('.x')?.focus(), 60);
}
function closeDrawer() {
  const d = $('#drawer'), s = $('#scrim'); d.classList.remove('on'); s.classList.remove('on'); d.setAttribute('aria-hidden', 'true');
  setTimeout(() => { s.hidden = true; }, 220);
}
function leadDrawer(id) {
  const l = lead(id), a = AG(l.agent), q = S.quotes.find((x) => x.lead === id);
  const hist = l.hist.slice().reverse().map((h) => `<div class="tl-i"><small>${fdate(h.at, { day: 'numeric', month: 'short', year: 'numeric' })}</small>${h.kind === 'created' ? t('created') + ' · ' + t('ch_' + l.ch) : t('stageTo', t('st_' + h.st)) + (h.auto ? ' · webhook' : '')}</div>`).join('');
  const fol = l.follows.slice().reverse().map((f) => `<div class="tl-i"><small>${fdate(f.at)} · ${t('f_' + f.ch)}</small>${esc(L(f.txt))}</div>`).join('');
  openDrawer(`<div class="dr-h"><div style="flex:1"><span class="pill" style="background:${STC[l.stage]}22;color:${STC[l.stage]}">${t('st_' + l.stage)}</span><h2 style="margin-top:6px">${esc(l.name)}</h2><div class="muted" style="font-family:var(--serif);font-size:15px">${esc(L(l.dest))}</div></div><button class="x" data-act="close" aria-label="${t('cancel')}">${ico('x', 'ch')}</button></div>
  <div class="dr-b">
    <div style="height:120px;border-radius:12px;overflow:hidden">${scene(l.scene)}</div>
    <div class="kv">
      <div><small>${t('when')}</small><b>${esc(L(l.when))}</b></div><div><small>${t('paxL')}</small><b>${l.pax}</b></div>
      <div><small>${t('budget')}</small><b>${money(l.budget)}</b></div><div><small>${t('channel')}</small><b>${t('ch_' + l.ch)}</b></div>
      <div><small>${t('agent')}</small><b>${a.name} · ${a.cc}</b></div><div><small>${t('lang')}</small><b>${l.lng}</b></div>
      <div style="grid-column:1/-1"><small>${t('email')}</small><b>${esc(l.email)}</b></div>
    </div>
    <label class="f">${t('stage')}<select class="in" id="dstage" data-lead="${l.id}">${STAGES.concat('perdido').map((s) => `<option value="${s}" ${s === l.stage ? 'selected' : ''}>${t('st_' + s)}</option>`).join('')}</select></label>
    <div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn gold" data-act="mkquote" data-lead="${l.id}">${ico('quote')}${q ? t('openQuote') + ' · ' + q.id : t('makeQuote')}</button>${l.stage !== 'perdido' ? `<button class="btn ghost" data-act="lost" data-lead="${l.id}">${t('markLost')}</button>` : ''}</div>
    <div><div class="sec-t">${t('addFollow')}</div>
      <form id="ffollow" data-lead="${l.id}" style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;gap:8px"><select class="in" name="ch" style="width:150px">${['whatsapp', 'llamada', 'email', 'reunion'].map((c) => `<option value="${c}">${t('f_' + c)}</option>`).join('')}</select><button class="btn sm" type="submit" style="margin-left:auto">${t('save')}</button></div>
        <textarea class="in" name="txt" required placeholder="${t('notePh')}"></textarea></form></div>
    <div><div class="sec-t">${t('followups')} · ${l.follows.length}</div><div class="tl">${fol}</div></div>
    <div><div class="sec-t">${t('history')}</div><div class="tl">${hist}</div></div>
  </div>`);
}
function newLeadModal() {
  const m = $('#modal');
  m.innerHTML = `<form class="modal" id="fnew"><div class="card-h"><h3>${t('newLead')}</h3><button type="button" class="x" data-act="mclose" aria-label="${t('cancel')}">${ico('x', 'ch')}</button></div>
    <div class="card-b"><label class="f">${t('name')}<input class="in" name="name" required value="Paula Ledesma"></label>
    <label class="f">${t('dest')}<input class="in" name="dest" required value="${LANG === 'en' ? 'Portugal · Douro & Lisbon' : 'Portugal · Douro y Lisboa'}"></label>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px"><label class="f">${t('budget')} (USD)<input class="in" name="budget" type="number" min="0" value="11000"></label>
    <label class="f">${t('channel')}<select class="in" name="ch">${['instagram', 'whatsapp', 'web', 'referido', 'tiktok'].map((c) => `<option value="${c}">${t('ch_' + c)}</option>`).join('')}</select></label></div>
    <label class="f">${t('agent')}<select class="in" name="agent">${AGENTS.map((a) => `<option value="${a.id}">${a.name} · ${a.cc}</option>`).join('')}</select></label></div>
    <div class="modal-f"><button type="button" class="btn ghost" data-act="mclose">${t('cancel')}</button><button class="btn gold" type="submit">${t('save')}</button></div></form>`;
  m.hidden = false; m.querySelector('input').focus();
}

/* ───────── Cotizador ───────── */
const TYPES = ['vuelo', 'hotel', 'experiencia', 'traslado', 'seguro'];
const PRESET = {
  vuelo: ['Vuelo · clase Business', 'Flight · Business class', 'GDS', 2400, 8], hotel: ['Hotel 5★ · 3 noches', '5★ hotel · 3 nights', '', 1800, null],
  experiencia: ['Experiencia privada con guía', 'Private guided experience', '', 450, null], traslado: ['Traslado privado', 'Private transfer', '', 160, null], seguro: ['Asistencia al viajero', 'Travel assistance', 'Aseguradora', 120, 25],
};
const curQ = () => S.quotes.find((q) => q.id === S.q) || S.quotes[0];
const itM = (q, it) => (it.m == null ? q.margin : it.m);
const itSale = (q, it) => it.cost * (1 + itM(q, it) / 100);
function qTotals(q) { const cost = q.items.reduce((a, i) => a + i.cost, 0), sale = q.items.reduce((a, i) => a + itSale(q, i), 0); return { cost, sale, margin: sale - cost, pct: sale ? ((sale - cost) / sale) * 100 : 0 }; }
function itemRow(q, it) {
  return `<div class="it" data-it="${it.id}"><span class="ic" title="${t('t_' + it.type)}">${ico(it.type)}</span>
    <div class="txt"><input class="in" data-f="desc" value="${esc(L(it.desc))}" placeholder="${t('descPh')}" aria-label="${t('descPh')}"><input class="in" data-f="prov" value="${esc(it.prov)}" placeholder="${t('provPh')}" aria-label="${t('provPh')}" style="font-size:11.5px;color:var(--ink2)"></div>
    <input class="in num" data-f="cost" type="number" min="0" step="10" value="${Math.round(it.cost)}" aria-label="${t('cost')}">
    <input class="in num mg" data-f="m" type="number" min="0" max="80" value="${itM(q, it)}" aria-label="${t('mg')} %">
    <div class="sale" data-sale>${money(itSale(q, it), q.cur)}<small>+${money(itSale(q, it) - it.cost, q.cur)}</small></div>
    <button class="del" data-act="delit" aria-label="Quitar">${ico('x', 'ch')}</button></div>`;
}
function vQuote() {
  const q = curQ();
  if (!q) return `<div class="empty">${t('noQuote')}</div>`;
  const l = lead(q.lead), op = S.ops.find((o) => o.id === q.op);
  return `<div class="toolbar"><select class="in" id="qsel" aria-label="${t('quoteFor')}">${S.quotes.map((x) => `<option value="${x.id}" ${x.id === q.id ? 'selected' : ''}>${x.id} · ${esc(lead(x.lead).name)} · ${esc(L(lead(x.lead).dest))}</option>`).join('')}</select></div>
  <div class="q-grid">
    <div class="card"><div class="card-h"><div><h3>${t('quoteFor')} ${esc(l.name)}</h3><small class="muted">${esc(L(l.dest))}</small></div><span class="pill gold">${q.id}</span></div>
      <div class="card-b">
        <div class="q-head">
          <label class="f">${t('currency')}<select class="in" id="qcur">${Object.keys(FX).map((c) => `<option ${c === q.cur ? 'selected' : ''}>${c}</option>`).join('')}</select></label>
          <label class="f">${t('margin')} %<input class="in" id="qmargin" type="number" min="0" max="60" value="${q.margin}"></label>
          <label class="f">${t('paxL')}<input class="in" id="qpax" type="number" min="1" max="20" value="${q.pax}"></label>
          <label class="f">${t('nights')}<input class="in" id="qnights" type="number" min="1" max="60" value="${q.nights}"></label>
          <label class="f w2">${t('start')}<input class="in" id="qstart" type="date" value="${q.start}"></label>
          <label class="f w2">${t('installments')}<select class="in" id="qinst">${[2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${n === (q.inst || 3) ? 'selected' : ''}>${t('deposit')} + ${n}</option>`).join('')}</select></label>
        </div>
        <div class="sec-t" style="margin-top:18px">${t('items')}</div>
        <div class="it-h"><span></span><span>${t('concept')}</span><span>${t('cost')}</span><span>${t('mg')} %</span><span>${t('sale')}</span><span></span></div>
        <div class="items" id="items">${q.items.map((it) => itemRow(q, it)).join('') || `<div class="empty">${t('emptyItems')}</div>`}</div>
        <div class="add-row">${TYPES.map((k) => `<button class="btn ghost sm" data-act="addit" data-type="${k}">${ico(k)}+ ${t('t_' + k)}</button>`).join('')}</div>
        <div class="totals" id="totals"></div>
        <div style="display:flex;gap:8px;margin-top:16px;flex-wrap:wrap;align-items:center">${op ? `<span class="pill ok">${ico('check', 'ch')}${t('hasOp')} · ${op.id}</span><button class="btn ghost sm" data-act="gopay" data-op="${op.id}">${t('goPay')}</button>` : `<button class="btn gold" data-act="genplan" ${q.items.length ? '' : 'disabled'}>${ico('pay')}${t('genPlan')}</button>`}</div>
      </div></div>
    <div class="pv-wrap"><div class="pv-bar"><h3>${t('preview')}</h3><button class="btn ghost sm" data-act="print">${ico('print')}${t('print')}</button></div>
      <div class="a4-frame" id="a4frame"><div class="a4-scale" id="a4scale"><div class="a4" id="a4"></div></div></div></div>
  </div>`;
}
function renderTotals() {
  const q = curQ(), T = qTotals(q), el = $('#totals'); if (!el) return;
  el.innerHTML = `<div class="tot"><small>${t('totCost')}</small><b>${money(T.cost, q.cur)}</b></div><div class="tot"><small>${t('totMargin')} · ${T.pct.toFixed(1)}%</small><b>${money(T.margin, q.cur)}</b></div><div class="tot"><small>${t('perPax')}</small><b>${money(T.sale / q.pax, q.cur)}</b></div><div class="tot main"><small>${t('totSale')}</small><b>${money(T.sale, q.cur)}</b></div>`;
  $$('#items .it').forEach((row) => { const it = q.items.find((i) => i.id === row.dataset.it); if (it) row.querySelector('[data-sale]').innerHTML = `${money(itSale(q, it), q.cur)}<small>+${money(itSale(q, it) - it.cost, q.cur)}</small>`; });
  renderA4();
}
function planOf(q, total) { const n = q.inst || 3, dep = Math.round(total * 0.3), each = Math.round((total - dep) / n); return [[t('deposit'), dep, iso(0)]].concat(Array.from({ length: n }, (_, i) => [t('inst', i + 2), i === n - 1 ? total - dep - each * (n - 1) : each, iso((i + 1) * 30)])); }
function renderA4() {
  const q = curQ(), l = lead(q.lead), T = qTotals(q), a = $('#a4'); if (!a) return;
  const lab = { vuelo: t('t_vuelo'), hotel: t('t_hotel'), experiencia: t('t_experiencia'), traslado: t('t_traslado'), seguro: t('t_seguro') };
  const rows = q.items.map((i) => `<tr><td>${lab[i.type]}</td><td>${esc(L(i.desc))}<small>${i.type === 'hotel' ? t('breakfast') : ''}</small></td><td>${money(itSale(q, i), q.cur)}</td></tr>`).join('');
  a.innerHTML = `<div class="a4-top"><div class="a4-logo"><svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="18.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M11 28V13l9 9 9-9v15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="6" r="1.6" fill="currentColor"/></svg><div><strong>MERIDIANA</strong><small>${t('brandSub')}</small></div></div>
    <div class="a4-ref">${t('pdfRef')} <b>${q.id}</b><br>${t('pdfDate')} <b>${fdate(iso(0), { day: 'numeric', month: 'long', year: 'numeric' })}</b><br>${t('pdfValid')} <b>${t('pdfValidV')}</b></div></div>
    <div class="a4-hero">${scene(l.scene)}<div class="cap"><small>${t('pdfTitle')}</small><h2>${esc(L(l.dest))}</h2></div></div>
    <div class="a4-meta"><div><small>${t('pdfFor')}</small>${esc(l.name)}</div><div><small>${t('start')}</small>${fdate(q.start, { day: 'numeric', month: 'long', year: 'numeric' })}</div><div><small>${t('pdfTravel')}</small>${t('nightsS', q.nights)}</div><div><small>${t('paxL')}</small>${q.pax}</div></div>
    <table class="a4-tbl"><thead><tr><th>${t('concept')}</th><th></th><th>${t('sale')}</th></tr></thead><tbody>${rows || `<tr><td></td><td class="muted">${t('emptyItems')}</td><td></td></tr>`}</tbody></table>
    <div class="a4-total"><div><small>${t('pdfTotal')}</small><i>${money(T.sale / q.pax, q.cur)} ${t('pdfPer')}</i></div><b>${money(T.sale, q.cur)}</b></div>
    <div class="a4-cols"><div><h4>${t('pdfIncl')}</h4><ul>${t('pdfInclList').map((x) => `<li>${x}</li>`).join('')}</ul></div>
      <div class="a4-plan"><h4>${t('pdfPlan')}</h4>${planOf(q, Math.round(T.sale)).map(([k, v, d]) => `<div><span>${k} · ${fdate(d)}</span><b>${money(v, q.cur)}</b></div>`).join('')}</div></div>
    <div class="a4-foot"><span>${t('pdfFoot')}</span><span>${t('pdfPage')}</span></div>`;
}
function fitA4() {
  const fr = $('#a4frame'), sc = $('#a4scale'); if (!fr || !sc) return;
  const k = Math.min(1, (fr.clientWidth - parseFloat(getComputedStyle(fr).paddingLeft) * 2) / 794);
  sc.style.transform = `scale(${k})`; sc.style.height = 1123 * k + 'px'; sc.style.width = 794 * k + 'px';
  renderTotals();
}
function genPlan() {
  const q = curQ(), l = lead(q.lead), T = qTotals(q), total = Math.round(T.sale);
  const id = 'OP-' + (3303 + S.ops.length);
  const plan = planOf(q, total);
  S.ops.unshift({ id, lead: l.id, cur: q.cur, start: q.start, nights: q.nights, pax: q.pax, total, items: q.items.map((i) => ({ ...i })), cuotas: plan.map(([, v, d], i) => ({ n: i + 1, amount: v, due: d, status: 'pendiente', method: null, paidAt: null, cur: q.cur })) });
  q.op = id; S.op = id; S.pop = id;
  logPush('mu', `${q.id} → ${id} · ${plan.length} ${t('installments').toLowerCase()} · ${money(total, q.cur)}`);
  save(); toast(t('planMade', id)); go('pay');
}

/* ───────── Cobros ───────── */
const opPaid = (o) => o.cuotas.filter((c) => c.status === 'pagada').reduce((a, c) => a + c.amount, 0);
const nextDue = (o) => o.cuotas.find((c) => c.status !== 'pagada');
function stPill(s) { return `<span class="pill ${s === 'pagada' ? 'ok' : s === 'vencida' ? 'bad' : 'warn'}">${t('s_' + s)}</span>`; }
const PM = { stripe: ['#635bff', 'S', 'Stripe'], mercadopago: ['#00a6e0', 'MP', 'Mercado Pago'] };
function vPay() {
  const o = S.ops.find((x) => x.id === S.op) || S.ops[0]; if (!o) return '';
  const l = lead(o.lead), paid = opPaid(o), nx = nextDue(o);
  const list = S.ops.map((x) => { const p = opPaid(x) / x.total, ll = lead(x.lead), late = x.cuotas.some((c) => c.status === 'vencida'); return `<button class="op" data-op="${x.id}" aria-pressed="${x.id === o.id}"><b>${esc(ll.name)} ${late ? `<span class="pill bad" style="float:right">${t('s_vencida')}</span>` : p >= 1 ? `<span class="pill ok" style="float:right">100%</span>` : ''}</b><span class="d">${esc(L(ll.dest))}</span><div class="muted" style="font-size:11.5px">${x.id} · ${money(x.total, x.cur)}</div><div class="bar"><i style="transform:scaleX(${p})"></i></div></button>`; }).join('');
  const rows = o.cuotas.map((c) => `<tr><td>${c.n === 1 ? t('deposit') : t('inst', c.n)}</td><td class="r">${money(c.amount, o.cur)}</td><td>${fdate(c.due, { day: 'numeric', month: 'short', year: 'numeric' })}</td><td>${stPill(c.status)}${c.method ? ` <span class="pm muted" style="font-size:11.5px;margin-left:4px"><span class="lg" style="background:${PM[c.method][0]}">${PM[c.method][1]}</span>${PM[c.method][2]}</span>` : ''}</td>
    <td>${c.status === 'pagada' ? '' : `<div class="acts"><button class="btn xs" style="background:#635bff;border-color:#635bff" data-act="paycuota" data-m="stripe" data-n="${c.n}">${t('payStripe')}</button><button class="btn xs" style="background:#0094c8;border-color:#0094c8" data-act="paycuota" data-m="mercadopago" data-n="${c.n}">${t('payMp')}</button><button class="btn ghost xs" data-act="paycuota" data-m="fail" data-n="${c.n}">${t('payFail')}</button></div>`}</td></tr>`).join('');
  const log = S.log.length ? S.log.map((x) => `<div class="ll"><span class="ts">${x.ts}</span> <span class="${x.c}">${esc(x.txt)}</span></div>`).join('') : `<div class="ll mu">${t('logEmpty')}</div>`;
  return `<div class="pay-grid"><div class="ops">${list}</div>
    <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
      <div class="card"><div class="card-h"><div><h3>${esc(l.name)} · ${esc(L(l.dest))}</h3><small class="muted">${o.id} · ${fdate(o.start, { day: 'numeric', month: 'long', year: 'numeric' })} · ${t('nightsS', o.nights)}</small></div><span class="pill" style="background:${STC[l.stage]}22;color:${STC[l.stage]}">${t('st_' + l.stage)}</span></div>
        <div class="card-b"><div class="op-sum"><div class="tot"><small>${t('total')}</small><b>${money(o.total, o.cur)}</b></div><div class="tot"><small>${t('paid')}</small><b style="color:var(--sage)">${money(paid, o.cur)}</b></div><div class="tot"><small>${t('due')}</small><b>${money(o.total - paid, o.cur)}</b></div><div class="tot"><small>${t('next')}</small><b style="font-size:15px">${nx ? fdate(nx.due) : t('none')}</b></div></div>
          <div class="bar" style="height:8px;margin:14px 0 4px"><i style="transform:scaleX(${paid / o.total})"></i></div>
          <div style="overflow-x:auto;margin-top:10px"><table class="tbl cuotas"><thead><tr><th>${t('n')}</th><th class="r">${t('amount')}</th><th>${t('dueDate')}</th><th>${t('status')}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div></div>
      <div><div class="log-h"><span class="live"></span>${t('webhooks')}<button class="btn ghost xs" data-act="cron">${t('runCron')}</button><button class="btn ghost xs" data-act="clearlog">${t('clear')}</button></div><div class="log" id="log" aria-live="polite">${log}</div></div>
    </div></div>`;
}
function logPush(c, txt) { S.log.push({ ts: clock(), c, txt }); if (S.log.length > 120) S.log.shift(); const lg = $('#log'); if (lg) { if (lg.querySelector('.mu') && S.log.length === 1) lg.innerHTML = ''; lg.insertAdjacentHTML('beforeend', `<div class="ll"><span class="ts">${S.log.at(-1).ts}</span> <span class="${c}">${esc(txt)}</span></div>`); lg.scrollTop = lg.scrollHeight; } }
let busy = false;
async function payCuota(opId, n, m) {
  if (busy) return; busy = true;
  $$('[data-act=paycuota]').forEach((b) => (b.disabled = true));
  const o = S.ops.find((x) => x.id === opId), c = o.cuotas.find((x) => x.n === n), l = lead(o.lead), amt = money(c.amount, o.cur);
  if (m === 'stripe' || m === 'fail') {
    const pi = 'pi_3Q' + rid(8).toUpperCase();
    logPush('ev', `→ POST /v1/checkout/sessions  cs_live_${rid(10)}  ${amt}  (${o.id} · ${n}/${o.cuotas.length})`); await sleep(700);
    if (m === 'fail') {
      logPush('er', `← webhook payment_intent.payment_failed  ${pi}  decline_code=insufficient_funds`); await sleep(400);
      logPush('mu', 'POST /api/webhooks/stripe · firma Stripe-Signature verificada · 200 OK'); await sleep(300);
      logPush('wa', t('failed')); logPush('mu', 'Telegram → #cobranzas: ' + l.name + ' · ' + amt);
      toast(t('failed')); busy = false; save(); render(); return;
    }
    logPush('ev', `← webhook payment_intent.succeeded  ${pi}  amount=${Math.round(c.amount * 100)} ${o.cur.toLowerCase()}`); await sleep(450);
    logPush('mu', 'POST /api/webhooks/stripe · firma Stripe-Signature verificada · 200 OK'); await sleep(350);
  } else {
    const pid = String(1e9 + Math.floor(Math.random() * 9e9)).slice(0, 10);
    logPush('ev', `→ POST /checkout/preferences  pref_${rid(8)}  ${amt}`); await sleep(650);
    logPush('ev', `← webhook payment  action=payment.created  data.id=${pid}`); await sleep(450);
    logPush('mu', `GET /v1/payments/${pid} → status=approved · status_detail=accredited`); await sleep(400);
    logPush('mu', 'POST /api/webhooks/mercadopago · x-signature verificada · 200 OK'); await sleep(350);
  }
  c.status = 'pagada'; c.method = m; c.paidAt = iso(0);
  logPush('ok', t('reconciled', n, o.cuotas.length)); await sleep(250);
  logPush('mu', t('receipt', l.email));
  const paidN = o.cuotas.filter((x) => x.status === 'pagada').length;
  const target = paidN === o.cuotas.length ? 'confirmado' : paidN >= 2 ? 'pagando' : 'sena';
  if (STAGES.indexOf(target) > STAGES.indexOf(l.stage)) { moveLead(l.id, target, true); logPush('wa', t('leadAuto', l.name, t('st_' + target))); }
  busy = false; save(); toast(t('paidOk')); render();
}
async function runCron() {
  logPush('mu', 'cron  0 9 * * *  →  /api/cron/cuotas'); await sleep(400);
  let n = 0;
  for (const o of S.ops) for (const c of o.cuotas) {
    if (c.status === 'pagada') continue;
    const d = daysFrom(c.due);
    if (d < 0) { if (c.status !== 'vencida') c.status = 'vencida'; logPush('er', t('cronLate', c.n, o.id)); n++; await sleep(160); }
    else if (d <= 7) { logPush('wa', t('cronSoon', c.n, o.id, d)); n++; await sleep(160); }
  }
  if (!n) logPush('ok', t('cronNone'));
  save(); render();
}

/* ───────── Portal del pasajero ───────── */
function itinerary(o) {
  const days = [], items = o.items, hotels = items.filter((i) => i.type === 'hotel'), exps = items.filter((i) => i.type === 'experiencia');
  const flight = items.find((i) => i.type === 'vuelo');
  const n = Math.min(o.nights + 1, 12);
  for (let d = 0; d < n; d++) {
    const date = iso(daysFrom(o.start) + d), acts = [];
    let title;
    if (d === 0) { title = t('arrival'); if (flight) acts.push(['09:40', L(flight.desc)]); acts.push(['14:00', t('transferIn')]); if (hotels[0]) acts.push(['15:00', t('checkin') + ' · ' + L(hotels[0].desc)]); }
    else if (d === n - 1) { title = t('departure'); acts.push(['11:00', t('transferOut')]); if (flight) acts.push(['14:30', t('flight')]); }
    else {
      const e = exps[d - 1];
      const h = hotels[1] && d === Math.ceil(n / 2) ? hotels[1] : null;
      if (h) { title = L(h.desc); acts.push(['10:00', t('transferIn')], ['15:00', t('checkin')]); }
      else if (e) { title = L(e.desc); acts.push(['08:00', t('breakfast')], ['10:00', L(e.desc)]); }
      else { title = t('free'); acts.push(['08:00', t('breakfast')]); }
    }
    days.push({ d: d + 1, date, title, acts });
  }
  return days;
}
function vPortal() {
  const o = S.ops.find((x) => x.id === S.pop) || S.ops[0], l = lead(o.lead), a = AG(l.agent), dl = Math.max(0, daysFrom(o.start));
  const tab = S.ptab, paid = opPaid(o), nx = nextDue(o);
  S.docs[o.id] = S.docs[o.id] || { pass: 'ok', ins: 'ok', visa: 'pend', vouch: paid >= o.total ? 'ok' : 'pend' };
  S.chat[o.id] = S.chat[o.id] || [{ me: 0, txt: t('chatHi', a.short), at: '10:12' }];
  let body = '';
  if (tab === 'itin') body = itinerary(o).map((d, i) => `<div class="day ${i === 0 ? 'open' : ''}"><button type="button" data-act="day"><span class="n"><small>${t('day')}</small>${d.d}</span><span><b>${esc(d.title)}</b><span class="s">${fdate(d.date, { weekday: 'short', day: 'numeric', month: 'short' })}</span></span>${ico('chev', 'ch chev')}</button><div class="day-d">${d.acts.map(([h, x]) => `<div><span>${h}</span>${esc(x)}</div>`).join('')}</div></div>`).join('');
  if (tab === 'pay') body = `<div class="doc" style="flex-direction:column;align-items:stretch"><div style="display:flex;justify-content:space-between"><span>${t('paid')}</span><b>${money(paid, o.cur)} / ${money(o.total, o.cur)}</b></div><div class="bar"><i style="transform:scaleX(${paid / o.total})"></i></div></div>` + o.cuotas.map((c) => `<div class="doc"><span>${c.n === 1 ? t('deposit') : t('inst', c.n)}<br><small class="muted">${fdate(c.due)}</small></span><b style="margin-left:auto">${money(c.amount, o.cur)}</b>${stPill(c.status)}</div>`).join('') + (nx ? `<button class="btn gold" data-act="portalpay" data-n="${nx.n}">${t('payNext')} · ${money(nx.amount, o.cur)}</button>` : `<div class="pill ok" style="justify-content:center;padding:8px">${t('allPaid')}</div>`);
  if (tab === 'docs') body = t('docs').map(([k, lab]) => { const st = S.docs[o.id][k]; return `<div class="doc">${ico('doc', 'ch')}<span>${lab}</span><span class="st">${st === 'ok' ? `<span class="pill ok">${t('d_ok')}</span>` : st === 'rev' ? `<span class="pill info">${t('d_rev')}</span>` : st === 'up' ? `<div class="bar"><i id="upbar" style="transform:scaleX(.05)"></i></div>` : `<button class="btn xs" data-act="upload" data-k="${k}">${t('upload')}</button>`}</span></div>`; }).join('');
  if (tab === 'chat') body = `<div class="chat" id="chat">${S.chat[o.id].map((m) => `<div class="msg ${m.me ? 'me' : 'ag'}">${esc(m.txt)}<small>${m.at}</small></div>`).join('')}</div>`;
  return `<div class="toolbar"><label class="f" style="flex-direction:row;align-items:center;gap:8px;font-size:13px">${t('viewAs')}<select class="in" id="psel" style="width:auto">${S.ops.map((x) => `<option value="${x.id}" ${x.id === o.id ? 'selected' : ''}>${esc(lead(x.lead).name)} · ${x.id}</option>`).join('')}</select></label></div>
  <div class="portal-grid"><div class="phone"><div class="screen"><div class="notch"></div>
    <div class="p-scroll"><div class="p-hero">${scene(l.scene)}<div class="ov"></div><div class="c"><small>${t('hello', l.name.split(' ')[0])}</small><h2>${esc(L(l.dest))}</h2><div class="p-cd"><span><b>${dl}</b> ${t('daysLeft')}</span><span>${t('toGo')}</span><span>${fdate(o.start)}</span></div></div></div>
      <div class="p-tabs" role="tablist">${[['itin', 'tItin'], ['pay', 'tPay'], ['docs', 'tDocs'], ['chat', 'tChat']].map(([k, n]) => `<button type="button" role="tab" data-ptab="${k}" aria-pressed="${tab === k}">${t(n)}</button>`).join('')}</div>
      <div class="p-body">${body}</div></div>
    ${tab === 'chat' ? `<form class="chat-in" id="fchat"><input class="in" name="m" placeholder="${t('chatPh')}" autocomplete="off" value="${S.chat[o.id].length < 2 ? (LANG === 'en' ? 'Who picks us up at the airport?' : '¿Quién nos busca en el aeropuerto?') : ''}"><button class="btn sm" type="submit">${t('send')}</button></form>` : ''}
  </div></div>
  <div class="side-info"><h2 style="font-size:26px">${t('nPortal')}</h2><p>${t('portalSide')}</p>${t('portalF').map((f) => `<div class="feat">${ico('check')}<span>${f}</span></div>`).join('')}
    <div class="card" style="padding:14px 16px;display:flex;gap:12px;align-items:center"><span class="av" style="background:${a.color};width:40px;height:40px;font-size:14px">${ini(a.name)}</span><div><small class="muted">${t('yourAgent')}</small><br><b>${a.name}</b> · ${L(a.city)}</div></div></div></div>`;
}
async function chatSend(txt) {
  const o = S.ops.find((x) => x.id === S.pop), now = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  S.chat[o.id].push({ me: 1, txt, at: now }); save(); render();
  const c = $('#chat'); c.insertAdjacentHTML('beforeend', '<div class="msg ag" id="typing"><span class="typing"><i></i><i></i><i></i></span></div>'); c.parentElement.parentElement.scrollTop = 1e6;
  await sleep(1300);
  const low = txt.toLowerCase();
  const r = /aeropuerto|airport|traslado|transfer|busca|pick/.test(low) ? t('rTransfer') : /pago|cuota|pay|saldo|balance/.test(low) ? t('rPay', money(o.total - opPaid(o), o.cur)) : t('rDef');
  S.chat[o.id].push({ me: 0, txt: r, at: now }); save(); if (S.view === 'portal' && S.ptab === 'chat') render();
}

/* ───────── Métricas ───────── */
function vMetrics() {
  const all = S.leads, active = all.filter((l) => !['confirmado', 'perdido'].includes(l.stage)).length;
  const won = all.filter((l) => ['sena', 'pagando', 'confirmado'].includes(l.stage)).length;
  const sold = S.ops.reduce((a, o) => a + toUSD(o.total, o.cur), 0), coll = S.ops.reduce((a, o) => a + toUSD(opPaid(o), o.cur), 0);
  const cnt = (s) => all.filter((l) => l.stage === s).length, max = Math.max(...STAGES.map(cnt), 1);
  const chs = ['instagram', 'whatsapp', 'web', 'referido', 'tiktok', 'facebook'].map((c) => [c, all.filter((l) => l.ch === c).length]).sort((a, b) => b[1] - a[1]);
  const mNow = new Date().getMonth();
  const thisMonth = S.ops.reduce((a, o) => a + o.cuotas.filter((c) => c.status === 'pagada' && c.paidAt && new Date(c.paidAt).getMonth() === mNow).reduce((x, c) => x + toUSD(c.amount, o.cur), 0), 0);
  const hist = [18400, 22100, 19800, 27500, 31200, Math.round(24000 + thisMonth)];
  const lbl = hist.map((_, i) => t('months')[(mNow - 5 + i + 12) % 12]);
  const H = 180, W = 560, bw = 52, gap = (W - 40 - bw * 6) / 5, hm = Math.max(...hist) * 1.15;
  const bars = hist.map((v, i) => { const h = (v / hm) * (H - 30), x = 30 + i * (bw + gap); return `<rect x="${x}" y="${H - 20 - h}" width="${bw}" height="${h}" rx="5" fill="${i === 5 ? '#a8834a' : '#d9c7a6'}"/><text x="${x + bw / 2}" y="${H - 4}" text-anchor="middle">${lbl[i]}</text><text x="${x + bw / 2}" y="${H - 26 - h}" text-anchor="middle" style="fill:#1c1a17;font-weight:600">${(v / 1000).toFixed(1)}k</text>`; }).join('');
  const agentRows = AGENTS.map((a, i) => { const ls = all.filter((l) => l.agent === a.id), w = ls.filter((l) => ['sena', 'pagando', 'confirmado'].includes(l.stage)); const s = S.ops.filter((o) => lead(o.lead).agent === a.id).reduce((x, o) => x + toUSD(o.total, o.cur), 0); return `<tr><td><span style="display:flex;gap:8px;align-items:center"><span class="av" style="background:${a.color};width:24px;height:24px;font-size:10px">${ini(a.name)}</span>${a.name} <span class="muted">${a.cc}</span></span></td><td class="r">${ls.length}</td><td class="r">${w.length}</td><td class="r">${money(s)}</td><td class="r">${[14, 22, 9, 17][i]} min</td></tr>`; }).join('');
  return `<div class="kpis">
    <div class="card kpi"><small>${t('kLeads')}</small><b>${active}</b><span>+3 ${t('vsPrev')}</span></div>
    <div class="card kpi"><small>${t('kConv')}</small><b>${Math.round((won / all.length) * 100)}%</b><span>+4 pp ${t('vsPrev')}</span></div>
    <div class="card kpi"><small>${t('kSold')}</small><b>${money(sold)}</b><span>${S.ops.length} ${t('ops').toLowerCase()}</span></div>
    <div class="card kpi"><small>${t('kCollected')}</small><b>${money(coll)}</b><span style="color:var(--amber)">${money(sold - coll)} ${t('kDue')}</span></div></div>
  <div class="m-grid"><div class="card"><div class="card-h"><h3>${t('monthly')}</h3></div><div class="card-b chart"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('monthly')}">${bars}</svg></div></div>
    <div class="card"><div class="card-h"><h3>${t('funnel')}</h3></div><div class="card-b funnel">${STAGES.map((s, i) => `<div class="fr"><span>${t('st_' + s)}</span><div class="tr"><i style="width:${(cnt(s) / max) * 100}%;background:${STC[s]};animation-delay:${i * 60}ms"></i></div><b>${cnt(s)}</b></div>`).join('')}</div></div>
    <div class="card"><div class="card-h"><h3>${t('perAgent')}</h3></div><div class="card-b" style="overflow-x:auto"><table class="tbl"><thead><tr><th>${t('agent')}</th><th class="r">${t('aLeads')}</th><th class="r">${t('aWon')}</th><th class="r">${t('aSold')}</th><th class="r">${t('aResp')}</th></tr></thead><tbody>${agentRows}</tbody></table></div></div>
    <div class="card"><div class="card-h"><h3>${t('byChannel')}</h3></div><div class="card-b funnel">${chs.map(([c, n], i) => `<div class="fr"><span>${t('ch_' + c)}</span><div class="tr"><i style="width:${(n / chs[0][1]) * 100}%;background:#4b6a89;animation-delay:${i * 60}ms"></i></div><b>${n}</b></div>`).join('')}</div></div></div>`;
}

/* ───────── eventos ───────── */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-view],[data-lang],[data-act],[data-op],[data-ptab],.lc');
  if (!b) return;
  if (b.dataset.view) return go(b.dataset.view);
  if (b.dataset.lang) { LANG = b.dataset.lang; $('#toast').classList.remove('on'); const u = new URL(location.href); LANG === 'en' ? u.searchParams.set('lang', 'en') : u.searchParams.delete('lang'); history.replaceState(null, '', u); closeDrawer(); return render(); }
  if (b.classList.contains('lc')) return leadDrawer(b.dataset.lead);
  if (b.dataset.ptab) { S.ptab = b.dataset.ptab; save(); return render(); }
  if (b.dataset.op && !b.dataset.act) { S.op = b.dataset.op; save(); return render(); }
  const act = b.dataset.act;
  if (act === 'close') return closeDrawer();
  if (act === 'mclose') { $('#modal').hidden = true; return; }
  if (act === 'newlead') return newLeadModal();
  if (act === 'lost') { moveLead(b.dataset.lead, 'perdido'); closeDrawer(); render(); return toast(t('movedTo', lead(b.dataset.lead).name, t('st_perdido'))); }
  if (act === 'mkquote') {
    const l = lead(b.dataset.lead); let q = S.quotes.find((x) => x.lead === l.id);
    if (!q) { q = { id: 'COT-' + (2208 + S.quotes.length), lead: l.id, start: iso(120), nights: 8, pax: l.pax, cur: 'USD', margin: 18, op: null, created: iso(0), items: [] }; S.quotes.unshift(q); if (l.stage === 'consulta' || l.stage === 'llamada') moveLead(l.id, 'presupuesto'); }
    S.q = q.id; closeDrawer(); return go('quote');
  }
  if (act === 'addit') { const q = curQ(), p = PRESET[b.dataset.type], f = FX[q.cur]; q.items.push({ id: rid(), type: b.dataset.type, desc: { es: p[0], en: p[1] }, prov: p[2], cost: Math.round(p[3] * f), m: p[4] }); save(); render(); return $$('#items .it').at(-1)?.querySelector('input')?.focus(); }
  if (act === 'delit') { const q = curQ(); q.items = q.items.filter((i) => i.id !== b.closest('.it').dataset.it); save(); return render(); }
  if (act === 'genplan') return genPlan();
  if (act === 'gopay') { S.op = b.dataset.op; return go('pay'); }
  if (act === 'print') { document.body.classList.add('printing'); setTimeout(() => { window.print(); document.body.classList.remove('printing'); }, 50); return; }
  if (act === 'paycuota') return payCuota(S.op, +b.dataset.n, b.dataset.m);
  if (act === 'cron') return runCron();
  if (act === 'clearlog') { S.log = []; save(); return render(); }
  if (act === 'day') return b.parentElement.classList.toggle('open');
  if (act === 'portalpay') { S.op = S.pop; save(); go('pay'); return payCuota(S.op, +b.dataset.n, 'stripe'); }
  if (act === 'upload') {
    const k = b.dataset.k, o = S.pop; S.docs[o][k] = 'up'; render();
    const bar = $('#upbar'); let p = 0.05; const iv = setInterval(() => { p += 0.12; if (bar) bar.style.transform = `scaleX(${Math.min(p, 1)})`; if (p >= 1) { clearInterval(iv); S.docs[o][k] = 'rev'; save(); if (S.view === 'portal') render(); setTimeout(() => { S.docs[o][k] = 'ok'; save(); if (S.view === 'portal' && S.ptab === 'docs') render(); }, 1600); } }, 110);
  }
});
$('#scrim').addEventListener('click', closeDrawer);
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') e.currentTarget.hidden = true; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeDrawer(); $('#modal').hidden = true; }
  if (e.key === 'Enter' && e.target.classList?.contains('lc')) leadDrawer(e.target.dataset.lead);
});
$('#reset').addEventListener('click', () => { Object.keys(localStorage).filter((k) => k.startsWith(PFX)).forEach((k) => localStorage.removeItem(k)); S = fresh(); closeDrawer(); render(); toast(t('resetOk')); });
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target, fd = new FormData(f);
  if (f.id === 'ffollow') { const l = lead(f.dataset.lead); l.follows.push({ at: iso(0), ch: fd.get('ch'), txt: { es: fd.get('txt'), en: fd.get('txt') } }); save(); leadDrawer(l.id); toast(t('followSaved')); }
  if (f.id === 'fnew') {
    const id = 'L-' + (1052 + S.leads.length), d = fd.get('dest');
    S.leads.unshift({ id, name: fd.get('name'), dest: { es: d, en: d }, when: { es: 'A definir', en: 'TBD' }, pax: 2, budget: +fd.get('budget') || 0, ch: fd.get('ch'), agent: fd.get('agent'), stage: 'consulta', since: iso(0), scene: 'tuscany', tags: [], email: 'paula.l@correo.example', lng: LANG.toUpperCase(), hist: [{ at: iso(0), kind: 'created' }], follows: [] });
    save(); $('#modal').hidden = true; S.view = 'leads'; render(); toast(t('leadAdded'));
  }
  if (f.id === 'fchat') { const m = String(fd.get('m') || '').trim(); if (m) chatSend(m); }
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.id === 'lq') { S.filt.q = el.value; save(); const pos = el.selectionStart; render(); const n = $('#lq'); n.focus(); n.setSelectionRange(pos, pos); return; }
  if (S.view !== 'quote') return;
  const q = curQ();
  const row = el.closest('.it');
  if (row) { const it = q.items.find((i) => i.id === row.dataset.it), f = el.dataset.f; if (f === 'desc') it.desc = { es: el.value, en: el.value }; else if (f === 'prov') it.prov = el.value; else if (f === 'cost') it.cost = Math.max(0, +el.value || 0); else if (f === 'm') it.m = Math.max(0, +el.value || 0); save(); return renderTotals(); }
  if (el.id === 'qmargin') { const old = q.margin; q.margin = Math.max(0, +el.value || 0); q.items.forEach((i) => { if (i.m === old) i.m = null; }); $$('#items .it').forEach((r) => { const it = q.items.find((i) => i.id === r.dataset.it); r.querySelector('[data-f=m]').value = itM(q, it); }); }
  if (el.id === 'qpax') q.pax = Math.max(1, +el.value || 1);
  if (el.id === 'qnights') q.nights = Math.max(1, +el.value || 1);
  if (el.id === 'qstart' && el.value) q.start = el.value;
  save(); renderTotals();
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.id === 'lag') { S.filt.ag = el.value; save(); return render(); }
  if (el.id === 'dstage') { moveLead(el.dataset.lead, el.value); render(); leadDrawer(el.dataset.lead); return toast(t('movedTo', lead(el.dataset.lead).name, t('st_' + el.value))); }
  if (el.id === 'qsel') { S.q = el.value; save(); return render(); }
  if (el.id === 'psel') { S.pop = el.value; save(); return render(); }
  if (el.id === 'qinst') { curQ().inst = +el.value; save(); return renderTotals(); }
  if (el.id === 'qcur') { const q = curQ(), k = FX[el.value] / FX[q.cur]; q.items.forEach((i) => (i.cost = Math.round(i.cost * k))); q.cur = el.value; save(); return render(); }
});
addEventListener('resize', () => { if (S.view === 'quote') fitA4(); });
setInterval(renderTeam, 30000);
initDnD();
render();
