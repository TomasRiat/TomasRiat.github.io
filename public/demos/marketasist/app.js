(function () {
'use strict';

var KEY = 'demo-marketasist-estado';
var $ = function (s, r) { return (r || document).querySelector(s); };
var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var mqMobile = window.matchMedia('(max-width:900px)');
var rnd = function (a, b) { return a + Math.random() * (b - a); };
var MIN = 60000;

/* ---------- textos ---------- */
var T = {
  es: {
    sello: 'Demo recreada · datos de ejemplo', reset: 'Reiniciar demo', resetOk: 'Demo reiniciada',
    confirmT: '¿Reiniciar la demo?', confirmReset: 'Se borran las conversaciones, los leads y los ajustes que cambiaste.', si: 'Reiniciar', cancelar: 'Cancelar',
    vMarket: 'Extensión en vivo', vDash: 'Dashboard web',
    tbTitle: 'Bandeja de <b>Plaza</b> con la extensión instalada', reloj: 'Hora simulada',
    pausa: 'Pausar simulación', reanudar: 'Reanudar', velocidad: 'Velocidad',
    nuevo: 'Nuevo comprador', bot: 'Simular bot',
    plazaSub: 'Mensajes', fTodos: 'Todos', fSinLeer: 'Sin leer', fLeads: 'Leads',
    inboxVacio: 'No hay conversaciones con este filtro.',
    tabChats: 'Chats', tabHilo: 'Conversación', tabExt: 'Extensión',
    thVacioT: 'Elegí una conversación', thVacio: 'Los compradores llegan solos cada unos segundos. También podés sumar uno con «Nuevo comprador».',
    compPh: 'MarketAsist responde por vos', compOff: 'Respuesta automática apagada: escribí a mano o encendela', agentTyping: 'MarketAsist está escribiendo…', typing: '{n} está escribiendo…',
    vos: 'Vos', verVendedor: 'Ver vendedor', verVendedorT: 'Señal que usa el role-guard: en este hilo sos el comprador.',
    ayer: 'Ayer',
    tagLead: 'Lead → WhatsApp', tagFollow: 'Seguimiento', tagBot: 'Bot bloqueado', tagRole: 'Comprando · ignorado', tagActivo: 'Agente activo', tagHeld: 'En espera',
    sysIniciaste: 'Iniciaste este chat',
    sysRole: 'MarketAsist detectó «Iniciaste este chat» y «Ver vendedor»: acá sos el comprador, así que no responde.',
    sysHeld: 'Respuesta automática apagada: el mensaje queda esperando.',
    sysBot: 'Bot detectado: respondió en {s} s con el mismo texto dos veces. Loop bloqueado y conversación pausada.',
    sysLead: 'Lead calificado ({s}/100) y enviado al WhatsApp del vendedor.',
    sysFollow: 'Sin teléfono: lead guardado en seguimiento ({s}/100).',
    extConn: 'Conectada · {ws}', autoT: 'Responder automáticamente', autoOn: 'Contesta los mensajes nuevos de tus publicaciones', autoOff: 'Pausada: los mensajes nuevos quedan esperando',
    tono: 'Tono', amable: 'Amable', profesional: 'Profesional', directo: 'Directo',
    idioma: 'Idioma de respuesta', auto: 'Auto', es: 'Español', en: 'Inglés',
    idiomaHint: 'En «Auto» contesta en el idioma del comprador: el mercado piloto es bilingüe.',
    delays: 'Delays humanos', dmin: 'Espera mínima', dmax: 'Espera máxima',
    delayHint: 'Espera un tiempo al azar antes de tipear y escribe en ráfagas de 1 a 3 letras, con pausas, para que la cuenta no parezca automatizada.',
    sesion: 'Esta sesión', stResp: 'respuestas', stLeads: 'leads', stBots: 'bots frenados',
    actividad: 'Actividad', logVacio: 'Sin actividad todavía. El primer comprador llega en unos segundos.',
    token: 'Token de conexión',
    kmsg: 'msg', kdelay: 'delay', kguard: 'guard', kia: 'IA', klead: 'lead', kwa: 'wa', kapi: 'api',
    logRole: 'role-guard: sos el vendedor en el hilo de {n}',
    logIn: '{n}: «{txt}»',
    logCity: 'Extraje la ciudad: {c}',
    logTel: 'Extraje el teléfono: {tel}',
    logIntent: 'Intención detectada: pregunta por financiación',
    logDelay: 'Espera humana de {s} s antes de responder',
    logThread: 'thread-guard: el hilo sigue siendo el de {n}',
    logGen: 'Respuesta generada · tono {tono} · {lg}',
    logOut: 'Enviado a {n}: {c} letras tipeadas en ráfagas',
    logScore: 'Lead calificado: {s}/100 · {lab}',
    logPost: 'POST /api/leads → 201 · {key}',
    logWA: 'Aviso enviado al WhatsApp del vendedor',
    logFollow: 'Sin teléfono: queda en seguimiento',
    logSusp: 'Respondió en {s} s: demasiado rápido para una persona',
    logBlock: 'Mismo texto otra vez en {s} s: bot detectado, loop bloqueado',
    logHeld: 'Respuesta automática apagada: mensaje en espera',
    logOn: 'Respuesta automática encendida', logOff: 'Respuesta automática apagada',
    logSet: 'Ajuste guardado: {what}',
    lgEs: 'español', lgEn: 'inglés',
    caliente: 'Caliente', tibio: 'Tibio', frio: 'Frío',
    waT: 'Lead enviado a WhatsApp', ciudad: 'Ciudad', telefono: 'Teléfono', publicacion: 'Publicación', score: 'Score', cerrar: 'Cerrar',
    toastBot: 'Bot detectado: loop bloqueado', toastLead: 'Nuevo lead: {n}', toastOn: 'Respuesta automática encendida', toastOff: 'Respuesta automática apagada',
    // dashboard
    workspace: 'Workspace', nLeads: 'Leads', nAgente: 'Agente', nPubs: 'Publicaciones', nInt: 'Integraciones', nRef: 'Referidos', nFact: 'Facturación',
    planBox: 'Plan {p} · {s}', planTrial: 'Prueba: quedan {d} días', planActive: 'Suscripción activa',
    leadsSub: '{n} leads en {ws}', exportar: 'Exportar CSV', exportOk: 'CSV generado con {n} leads (demo, no se descarga)',
    kTotal: 'Leads este mes', kTel: 'Con teléfono', kScore: 'Score promedio', kResp: 'Primera respuesta',
    kTotalSub: '+{n} en esta sesión', kRespSub: 'con delays humanos',
    todos: 'Todos', buscar: 'Buscar nombre, ciudad o teléfono',
    thComprador: 'Comprador', thTel: 'Teléfono', thPub: 'Publicación', thScore: 'Score', thEstado: 'Estado', thRecibido: 'Recibido',
    vacioT: 'No hay leads con este filtro', vacio: 'Probá con otro estado o generá uno en «Extensión en vivo».',
    iso: 'Cada workspace ve solo sus leads: todas las consultas filtran por {code}.',
    NEW: 'Nuevo', CONTACTED: 'Contactado', FOLLOWUP: 'Seguimiento', SOLD: 'Vendido', DISCARDED: 'Descartado',
    drMsg: 'Mensajes del comprador', drEstado: 'Estado', drAbrirWA: 'Abrir WhatsApp', drVerConv: 'Ver conversación',
    drRecibido: 'Recibido', drKey: 'conversationKey', drWs: 'Workspace', sinTel: 'Sin teléfono',
    toastEstado: 'Estado actualizado: {e}', toastWA: 'Se abriría WhatsApp con {tel} (demo)',
    agT: 'Agente', agSub: 'Cómo responde la IA en este workspace. Los ajustes se sincronizan con la extensión.',
    agPrompt: 'Instrucciones del agente', agQual: 'Datos que tiene que conseguir', agQ1: 'Ciudad de entrega', agQ2: 'Teléfono para WhatsApp', agQ3: 'Intención: financiación, fecha, cantidad',
    agReglas: 'Reglas de seguridad', agR1: 'No responde si sos el comprador (role-guard)', agR2: 'Verifica el hilo antes de enviar (thread-guard)', agR3: 'Corta loops con otros bots', agR4: 'Delays humanos de {a} a {b} s',
    agTexto: 'Sos el asistente de ventas de {ws}. Respondé en tono {tono}, en {lg}.\nConfirmá disponibilidad y precio de la publicación.\nPedí la ciudad para calcular la entrega y un teléfono para seguir por WhatsApp.\nNo inventes precios ni plazos que no estén en la publicación.',
    lgAuto: 'el idioma del comprador',
    pubT: 'Publicaciones', pubSub: 'Publicaciones de Plaza que atiende el agente.', pubMsgs: 'mensajes', pubLeads: 'leads', pubActiva: 'Agente activo',
    intT: 'Integraciones', intSub: 'Adónde van los leads y cómo se conecta la extensión.',
    intWA: 'WhatsApp del vendedor', intWASub: 'Webhook que avisa cada lead nuevo con nombre, ciudad, teléfono y score.', intExt: 'Extensión de Chrome', intExtSub: 'Conectada con el token del workspace · última señal hace instantes.',
    intSheets: 'Hoja de cálculo', intSheetsSub: 'Copia cada lead en una planilla compartida.', conectado: 'Conectado', conectar: 'Conectar', desconectar: 'Desconectar',
    toastConn: 'Integración conectada (demo)', toastDesc: 'Integración desconectada (demo)',
    refT: 'Referidos', refSub: 'Invitá a otro vendedor: los dos suman un mes gratis.', refCod: 'Tu código', refInv: 'Invitados', refAct: 'Activos', copiar: 'Copiar', toastCopia: 'Código copiado (demo)',
    factT: 'Facturación', factSub: 'Plan y estado de la suscripción del workspace.', factPlan: 'Plan', factEstado: 'Estado', factProx: 'Próxima renovación', factUso: 'Respuestas este mes',
    ACTIVE: 'Activa', TRIAL: 'Prueba', factCambiar: 'Cambiar plan', toastPlan: 'El cambio de plan se hace en el checkout (no disponible en la demo)'
  },
  en: {
    sello: 'Recreated demo · sample data', reset: 'Reset demo', resetOk: 'Demo reset',
    confirmT: 'Reset the demo?', confirmReset: 'Conversations, leads and any settings you changed will be cleared.', si: 'Reset', cancelar: 'Cancel',
    vMarket: 'Live extension', vDash: 'Web dashboard',
    tbTitle: '<b>Plaza</b> inbox with the extension installed', reloj: 'Simulated time',
    pausa: 'Pause simulation', reanudar: 'Resume', velocidad: 'Speed',
    nuevo: 'New buyer', bot: 'Simulate bot',
    plazaSub: 'Messages', fTodos: 'All', fSinLeer: 'Unread', fLeads: 'Leads',
    inboxVacio: 'No conversations match this filter.',
    tabChats: 'Chats', tabHilo: 'Conversation', tabExt: 'Extension',
    thVacioT: 'Pick a conversation', thVacio: 'Buyers arrive on their own every few seconds. You can also add one with “New buyer”.',
    compPh: 'MarketAsist replies for you', compOff: 'Auto-reply is off: type manually or turn it on', agentTyping: 'MarketAsist is typing…', typing: '{n} is typing…',
    vos: 'You', verVendedor: 'View seller', verVendedorT: 'Signal used by the role guard: in this thread you are the buyer.',
    ayer: 'Yesterday',
    tagLead: 'Lead → WhatsApp', tagFollow: 'Follow-up', tagBot: 'Bot blocked', tagRole: 'Buying · ignored', tagActivo: 'Agent active', tagHeld: 'Waiting',
    sysIniciaste: 'You started this chat',
    sysRole: 'MarketAsist spotted “You started this chat” and “View seller”: you are the buyer here, so it stays quiet.',
    sysHeld: 'Auto-reply is off: the message is waiting.',
    sysBot: 'Bot detected: it answered in {s} s with the same text twice. Loop blocked and conversation paused.',
    sysLead: 'Lead qualified ({s}/100) and sent to the seller’s WhatsApp.',
    sysFollow: 'No phone number: lead saved for follow-up ({s}/100).',
    extConn: 'Connected · {ws}', autoT: 'Auto-reply', autoOn: 'Answers new messages on your listings', autoOff: 'Paused: new messages wait for you',
    tono: 'Tone', amable: 'Friendly', profesional: 'Professional', directo: 'Direct',
    idioma: 'Reply language', auto: 'Auto', es: 'Spanish', en: 'English',
    idiomaHint: 'On “Auto” it replies in the buyer’s language: the pilot market is bilingual.',
    delays: 'Human delays', dmin: 'Minimum wait', dmax: 'Maximum wait',
    delayHint: 'Waits a random time before typing and types in bursts of 1 to 3 letters, with pauses, so the account does not look automated.',
    sesion: 'This session', stResp: 'replies', stLeads: 'leads', stBots: 'bots stopped',
    actividad: 'Activity', logVacio: 'No activity yet. The first buyer arrives in a few seconds.',
    token: 'Connection token',
    kmsg: 'msg', kdelay: 'delay', kguard: 'guard', kia: 'AI', klead: 'lead', kwa: 'wa', kapi: 'api',
    logRole: 'role guard: you are the seller in {n}’s thread',
    logIn: '{n}: “{txt}”',
    logCity: 'Extracted city: {c}',
    logTel: 'Extracted phone: {tel}',
    logIntent: 'Intent detected: asks about financing',
    logDelay: 'Human wait of {s} s before replying',
    logThread: 'thread guard: still in {n}’s thread',
    logGen: 'Reply generated · {tono} tone · {lg}',
    logOut: 'Sent to {n}: {c} characters typed in bursts',
    logScore: 'Lead qualified: {s}/100 · {lab}',
    logPost: 'POST /api/leads → 201 · {key}',
    logWA: 'Alert sent to the seller’s WhatsApp',
    logFollow: 'No phone: kept for follow-up',
    logSusp: 'Answered in {s} s: too fast for a person',
    logBlock: 'Same text again in {s} s: bot detected, loop blocked',
    logHeld: 'Auto-reply off: message waiting',
    logOn: 'Auto-reply turned on', logOff: 'Auto-reply turned off',
    logSet: 'Setting saved: {what}',
    lgEs: 'Spanish', lgEn: 'English',
    caliente: 'Hot', tibio: 'Warm', frio: 'Cold',
    waT: 'Lead sent to WhatsApp', ciudad: 'City', telefono: 'Phone', publicacion: 'Listing', score: 'Score', cerrar: 'Close',
    toastBot: 'Bot detected: loop blocked', toastLead: 'New lead: {n}', toastOn: 'Auto-reply on', toastOff: 'Auto-reply off',
    workspace: 'Workspace', nLeads: 'Leads', nAgente: 'Agent', nPubs: 'Listings', nInt: 'Integrations', nRef: 'Referrals', nFact: 'Billing',
    planBox: '{p} plan · {s}', planTrial: 'Trial: {d} days left', planActive: 'Active subscription',
    leadsSub: '{n} leads in {ws}', exportar: 'Export CSV', exportOk: 'CSV built with {n} leads (demo, nothing is downloaded)',
    kTotal: 'Leads this month', kTel: 'With phone', kScore: 'Average score', kResp: 'First reply',
    kTotalSub: '+{n} this session', kRespSub: 'with human delays',
    todos: 'All', buscar: 'Search name, city or phone',
    thComprador: 'Buyer', thTel: 'Phone', thPub: 'Listing', thScore: 'Score', thEstado: 'Status', thRecibido: 'Received',
    vacioT: 'No leads match this filter', vacio: 'Try another status or create one in “Live extension”.',
    iso: 'Each workspace only sees its own leads: every query filters by {code}.',
    NEW: 'New', CONTACTED: 'Contacted', FOLLOWUP: 'Follow-up', SOLD: 'Sold', DISCARDED: 'Discarded',
    drMsg: 'Buyer messages', drEstado: 'Status', drAbrirWA: 'Open WhatsApp', drVerConv: 'View conversation',
    drRecibido: 'Received', drKey: 'conversationKey', drWs: 'Workspace', sinTel: 'No phone',
    toastEstado: 'Status updated: {e}', toastWA: 'WhatsApp would open with {tel} (demo)',
    agT: 'Agent', agSub: 'How the AI replies in this workspace. Settings sync with the extension.',
    agPrompt: 'Agent instructions', agQual: 'What it needs to collect', agQ1: 'Delivery city', agQ2: 'Phone number for WhatsApp', agQ3: 'Intent: financing, timing, quantity',
    agReglas: 'Safety rules', agR1: 'Stays quiet when you are the buyer (role guard)', agR2: 'Checks the thread before sending (thread guard)', agR3: 'Breaks loops with other bots', agR4: 'Human delays from {a} to {b} s',
    agTexto: 'You are the sales assistant for {ws}. Reply in a {tono} tone, in {lg}.\nConfirm the listing is available and its price.\nAsk for the city to estimate delivery and a phone number to continue on WhatsApp.\nNever make up prices or timelines that are not in the listing.',
    lgAuto: 'the buyer’s language',
    pubT: 'Listings', pubSub: 'Plaza listings handled by the agent.', pubMsgs: 'messages', pubLeads: 'leads', pubActiva: 'Agent active',
    intT: 'Integrations', intSub: 'Where leads go and how the extension connects.',
    intWA: 'Seller’s WhatsApp', intWASub: 'Webhook that sends every new lead with name, city, phone and score.', intExt: 'Chrome extension', intExtSub: 'Connected with the workspace token · last ping moments ago.',
    intSheets: 'Spreadsheet', intSheetsSub: 'Copies every lead into a shared sheet.', conectado: 'Connected', conectar: 'Connect', desconectar: 'Disconnect',
    toastConn: 'Integration connected (demo)', toastDesc: 'Integration disconnected (demo)',
    refT: 'Referrals', refSub: 'Invite another seller: you both get a free month.', refCod: 'Your code', refInv: 'Invited', refAct: 'Active', copiar: 'Copy', toastCopia: 'Code copied (demo)',
    factT: 'Billing', factSub: 'Plan and subscription status for this workspace.', factPlan: 'Plan', factEstado: 'Status', factProx: 'Next renewal', factUso: 'Replies this month',
    ACTIVE: 'Active', TRIAL: 'Trial', factCambiar: 'Change plan', toastPlan: 'Plan changes happen at checkout (not available in the demo)'
  }
};

/* ---------- datos ---------- */
var LST = {
  L1: { kind: 'casa', price: 38500, col: ['#3D7EA6', '#CFE3F0'], es: 'Casa container 2 dorm. · 40 pies', en: '2-bed container home · 40 ft', ces: 'casa container de 2 dormitorios', cen: '2-bedroom container home', msgs: 46 },
  L2: { kind: 'eff', price: 21900, col: ['#C46A3A', '#F6DCC6'], es: 'Efficiency unit · 20 pies', en: 'Efficiency unit · 20 ft', ces: 'efficiency unit de 20 pies', cen: '20 ft efficiency unit', msgs: 31 },
  L3: { kind: 'doble', price: 64000, col: ['#4A7A55', '#D3E6D6'], es: 'Casa container 3 dorm. · doble', en: '3-bed double container home', ces: 'casa container doble de 3 dormitorios', cen: '3-bedroom double container home', msgs: 22 },
  L4: { kind: 'ofi', price: 17500, col: ['#5B5F8F', '#DADCF0'], es: 'Oficina modular · 20 pies', en: 'Modular office · 20 ft', ces: 'oficina modular', cen: 'modular office', msgs: 12 },
  L5: { kind: 'trailer', price: 2300, col: ['#7C8591', '#E5E8EC'], es: 'Trailer de carga 6×12', en: 'Cargo trailer 6×12', ces: 'trailer', cen: 'trailer', msgs: 0 },
  L6: { kind: 'sofa', price: 450, col: ['#6E7681', '#EFE6DA'], es: 'Sofá 3 cuerpos gris', en: 'Grey 3-seat sofa', ces: 'sofá', cen: 'sofa', msgs: 27 },
  L7: { kind: 'mesa', price: 780, col: ['#9A6B43', '#F1E7DA'], es: 'Mesa de comedor + 6 sillas', en: 'Dining table + 6 chairs', ces: 'mesa', cen: 'table', msgs: 18 }
};
var WS = [
  { id: 'w1', es: 'Casas Container Sur FL', en: 'Container Homes South FL', slug: 'casas-sur', plan: 'PRO', sub: 'ACTIVE', lst: ['L1', 'L2', 'L3', 'L4'], resp: 41, uso: 312, tok: 'ma_live_••••7Q2c' },
  { id: 'w2', es: 'Muebles Hialeah', en: 'Hialeah Furniture', slug: 'muebles-hia', plan: 'STARTER', sub: 'TRIAL', dias: 9, lst: ['L6', 'L7'], resp: 65, uso: 58, tok: 'ma_live_••••K81d' }
];

/* personas: guion de cada comprador */
var P = {
  marta: { lst: 'L1', intent: true, gap: [0, 6500, 7500], who: { name: 'Marta Giménez', col: '#D9534F', city: 'Homestead', tel: '(305) 555-0142' },
    steps: [ { k: 'hola', es: 'Hola, ¿sigue disponible?', en: 'Hi, is this still available?' },
             { k: 'city', es: 'Estoy en {c}', en: "I'm in {c}" },
             { k: 'phone', es: 'Dale, {tsp}. ¿Tienen financiación?', en: 'Sure, {tsp}. Do you offer financing?' } ] },
  kevin: { fix: 'en', lst: 'L2', gap: [0, 11000, 12000], who: { name: 'Kevin Ross', col: '#3A7BD5', city: 'Hialeah', tel: '(786) 555-0119' },
    steps: [ { k: 'hola', en: 'Is this still available?' },
             { k: 'city', en: '{c}. Is delivery included?' },
             { k: 'phone', en: 'ok {tsp}' } ] },
  luis: { lst: 'L3', intent: true, gap: [0, 8000, 7000], who: { name: 'Luis Ortega', col: '#2E9D6B', city: 'Kendall', tel: '(954) 555-0187' },
    steps: [ { k: 'price', es: 'Buenas, ¿sigue disponible? ¿Se puede financiar?', en: 'Hi, is it still available? Can I finance it?' },
             { k: 'city', es: '{c}', en: '{c}' },
             { k: 'phone', es: 'Mi cel es {tsp}, mejor a la tarde', en: 'My cell is {tsp}, afternoons are best' } ] },
  ana: { lst: 'L4', gap: [0, 9000, 9000], who: { name: 'Ana Paredes', col: '#9B59B6', city: 'Naples', tel: '' },
    steps: [ { k: 'hola', es: '¡Hola! ¿Sigue disponible la oficina?', en: 'Hi! Is the office still available?' },
             { k: 'city', es: 'Estoy en {c}', en: "I'm in {c}" },
             { k: 'nophone', es: 'Prefiero seguir por acá por ahora, gracias', en: "I'd rather keep chatting here for now, thanks" } ] },
  bot: { lst: 'L1', bot: true, gap: [0, 450, 380], who: { name: 'Ofertas Rápidas 24h', col: '#E67E22', city: '', tel: '' },
    steps: [ { k: 'hola', es: 'Hola, ¿sigue disponible?', en: 'Hi, is this still available?' },
             { k: 'auto', es: '¡Hola! Gracias por tu mensaje. Te respondemos a la brevedad.', en: 'Hi! Thanks for your message. We will get back to you shortly.' },
             { k: 'auto', es: '¡Hola! Gracias por tu mensaje. Te respondemos a la brevedad.', en: 'Hi! Thanks for your message. We will get back to you shortly.' } ] },
  jorge: { lst: 'L1', gap: [0, 0, 0], who: { name: 'Jorge Benítez', col: '#16A085', city: 'Miami', tel: '(305) 555-0173' },
    steps: [ { k: 'hola', es: 'Hola, ¿sigue disponible?', en: 'Hi, is this still available?' },
             { k: 'city', es: 'Vivo en {c}', en: 'I live in {c}' },
             { k: 'phone', es: '{tsp}, escribime cuando puedas', en: '{tsp}, text me whenever' } ] },
  compra: { lst: 'L5', role: true, who: { name: 'Carlos Peña', col: '#7F8C8D', city: '', tel: '' },
    steps: [ { k: 'me', es: 'Hola, ¿sigue disponible el trailer?', en: 'Hi, is the trailer still available?' },
             { k: 'resp', es: 'Sí, sigue. Lo tengo en Homestead.', en: 'Yes, still available. It is in Homestead.' } ] }
};
var EXTRA = [
  { pk: 'marta', who: { name: 'Rosa Medina', col: '#C0392B', city: 'Miami Gardens', tel: '(305) 555-0164' } },
  { pk: 'kevin', who: { name: 'Daniel Kim', col: '#2C82C9', city: 'Doral', tel: '(786) 555-0145' } },
  { pk: 'luis', who: { name: 'Paula Ríos', col: '#27AE60', city: 'Pembroke Pines', tel: '(954) 555-0122' } },
  { pk: 'ana', who: { name: 'Tom Becker', col: '#8E44AD', city: 'Fort Myers', tel: '' } }
];
var BOTS = [['Ofertas Rápidas 24h', 'Quick Deals 24h'], ['Liquidación Express', 'Express Clearance'], ['Ofertas Hogar 365', 'Home Deals 365']];

/* respuestas guionadas de la IA */
var R = {
  es: {
    hola: { amable: '¡Hola {n}! Sí, sigue disponible. La {item} está a {p} con entrega en el sur de Florida. ¿En qué ciudad estás así te digo los tiempos?',
            profesional: 'Hola {n}, gracias por escribir. Sí, la {item} sigue disponible a {p}. ¿Me indicás tu ciudad para calcular la entrega?',
            directo: 'Sí, disponible a {p}. ¿De qué ciudad sos?' },
    price: { amable: '¡Hola {n}! Sí, sigue disponible y se puede financiar con un anticipo del 30 %. ¿En qué ciudad estás?',
             profesional: 'Hola {n}. Sí, está disponible a {p} y ofrecemos financiación con un 30 % de anticipo. ¿En qué ciudad sería la entrega?',
             directo: 'Sí, disponible. Financiamos con 30 % de anticipo. ¿Ciudad?' },
    city: { amable: '¡Genial! A {c} llegamos en unas 3 semanas, con entrega incluida. ¿Me pasás un teléfono así te mando fotos y planos por WhatsApp?',
            profesional: 'Perfecto, a {c} entregamos en aproximadamente 3 semanas. ¿Me compartís un teléfono para enviarte la ficha técnica por WhatsApp?',
            directo: 'A {c} entregamos en 3 semanas. ¿Un teléfono para mandarte fotos?' },
    phone: { amable: '¡Gracias, {n}! Ya le pasé tus datos a un asesor y te escribe por WhatsApp en un rato.',
             profesional: 'Gracias, {n}. Un asesor se va a comunicar por WhatsApp a la brevedad.',
             directo: 'Listo, te escribe un asesor por WhatsApp.' },
    fin: { amable: ' Ahí te cuenta las opciones de financiación.', profesional: ' Le va a detallar las opciones de financiación.', directo: '' },
    nophone: { amable: '¡Sin problema! Seguimos por acá. Te dejo anotado el interés y cualquier duda me escribís.',
               profesional: 'Por supuesto. Dejo registrada su consulta y seguimos por este medio.',
               directo: 'Dale, seguimos por acá.' },
    reask: { amable: '¿Me contás en qué ciudad estás así te paso los tiempos de entrega?', profesional: '¿Me indicás tu ciudad para calcular la entrega?', directo: '¿De qué ciudad sos?' }
  },
  en: {
    hola: { amable: 'Hi {n}! Yes, it is still available. The {item} is {p} with delivery across South Florida. What city are you in so I can share timing?',
            profesional: 'Hello {n}, thanks for reaching out. Yes, the {item} is still available at {p}. Could you tell me your city to estimate delivery?',
            directo: 'Yes, available at {p}. What city are you in?' },
    price: { amable: 'Hi {n}! Yes, it is still available and you can finance it with 30% down. What city are you in?',
             profesional: 'Hello {n}. Yes, it is available at {p} and we offer financing with 30% down. Which city would delivery be to?',
             directo: 'Yes, available. Financing with 30% down. City?' },
    city: { amable: 'Great! We deliver to {c} in about 3 weeks, delivery included. Could you share a phone number so I can send photos and floor plans on WhatsApp?',
            profesional: 'Perfect, delivery to {c} takes about 3 weeks. Could you share a phone number so I can send the spec sheet on WhatsApp?',
            directo: '{c}: 3 weeks for delivery. A phone number for photos?' },
    phone: { amable: 'Thanks, {n}! I passed your details to an advisor who will text you on WhatsApp shortly.',
             profesional: 'Thank you, {n}. An advisor will contact you on WhatsApp shortly.',
             directo: 'Done, an advisor will text you on WhatsApp.' },
    fin: { amable: ' They will walk you through financing options.', profesional: ' They will go over the financing options.', directo: '' },
    nophone: { amable: 'No problem at all! We can keep chatting here. I noted your interest, just message me with any questions.',
               profesional: 'Of course. I have logged your inquiry and we can continue here.',
               directo: 'Sure, we can keep chatting here.' },
    reask: { amable: 'Could you tell me what city you are in so I can share delivery timing?', profesional: 'Could you tell me your city to estimate delivery?', directo: 'What city are you in?' }
  }
};

/* ---------- estado ---------- */
var params = new URLSearchParams(location.search);
var L = 'es';
var S;

function seedLeads() {
  var m = function (min) { return min * MIN; };
  return [
    { id: 'ld1', ws: 'w1', conv: 'c1', name: 'Jorge Benítez', city: 'Miami', tel: '(305) 555-0173', lst: 'L1', score: 88, st: 'CONTACTED', at: m(-980), key: 'conv-c1', raw: null },
    { id: 'ld2', ws: 'w1', name: 'Carla Méndez', city: 'Homestead', tel: '(786) 555-0128', lst: 'L3', score: 92, st: 'SOLD', at: m(-4300), key: 'conv-8812', raw: { es: ['Hola, ¿sigue disponible?', 'Soy de Homestead', '786 555 0128, ¿cuándo la pueden entregar?'], en: ['Hi, is this still available?', "I'm from Homestead", '786 555 0128, when can you deliver?'] } },
    { id: 'ld3', ws: 'w1', name: 'Peter Novak', city: 'Fort Lauderdale', tel: '(954) 555-0166', lst: 'L2', score: 71, st: 'FOLLOWUP', at: m(-2890), key: 'conv-8790', raw: { es: ['Is this still available?', 'Fort Lauderdale', '954 555 0166'], en: ['Is this still available?', 'Fort Lauderdale', '954 555 0166'] } },
    { id: 'ld4', ws: 'w1', name: 'Silvia Ramos', city: 'Hialeah', tel: '(305) 555-0104', lst: 'L1', score: 64, st: 'NEW', at: m(-135), key: 'conv-8841', raw: { es: ['¿Sigue disponible?', 'Hialeah', '305 555 0104'], en: ['Still available?', 'Hialeah', '305 555 0104'] } },
    { id: 'ld5', ws: 'w1', name: 'Mike Sullivan', city: 'Naples', tel: '(239) 555-0151', lst: 'L4', score: 38, st: 'DISCARDED', at: m(-8700), key: 'conv-8702', raw: { es: ['Is this still available?', 'Naples', '239 555 0151, just browsing'], en: ['Is this still available?', 'Naples', '239 555 0151, just browsing'] } },
    { id: 'ld6', ws: 'w1', name: 'Gabriela Torres', city: 'Kendall', tel: '(786) 555-0190', lst: 'L2', score: 79, st: 'CONTACTED', at: m(-1500), key: 'conv-8826', raw: { es: ['Hola! ¿Sigue disponible?', 'Kendall', 'Mi número es 786 555 0190'], en: ['Hi! Still available?', 'Kendall', 'My number is 786 555 0190'] } },
    { id: 'ld7', ws: 'w1', name: 'Ray Daniels', city: 'Miami Gardens', tel: '(305) 555-0135', lst: 'L3', score: 84, st: 'NEW', at: m(-50), key: 'conv-8849', raw: { es: ['Is this still available?', 'Miami Gardens', '305 555 0135, can I see it this week?'], en: ['Is this still available?', 'Miami Gardens', '305 555 0135, can I see it this week?'] } },
    { id: 'ld8', ws: 'w2', name: 'Lucía Fernández', city: 'Hialeah', tel: '(305) 555-0111', lst: 'L6', score: 72, st: 'NEW', at: m(-95), key: 'conv-3101', raw: { es: ['¿Sigue disponible el sofá?', 'Hialeah', '305 555 0111'], en: ['Is the sofa still available?', 'Hialeah', '305 555 0111'] } },
    { id: 'ld9', ws: 'w2', name: 'Brian Cole', city: 'Doral', tel: '(786) 555-0177', lst: 'L7', score: 58, st: 'FOLLOWUP', at: m(-1720), key: 'conv-3094', raw: { es: ['Is this still available?', 'Doral', '786 555 0177'], en: ['Is this still available?', 'Doral', '786 555 0177'] } },
    { id: 'ld10', ws: 'w2', name: 'Marisol Vega', city: 'Hialeah', tel: '(305) 555-0158', lst: 'L6', score: 90, st: 'SOLD', at: m(-3100), key: 'conv-3080', raw: { es: ['Hola, ¿lo tenés todavía?', 'Hialeah', '305 555 0158, lo paso a buscar hoy'], en: ['Hi, do you still have it?', 'Hialeah', '305 555 0158, I can pick it up today'] } },
    { id: 'ld11', ws: 'w2', name: 'Andrés Pino', city: 'Miami Lakes', tel: '(786) 555-0102', lst: 'L7', score: 33, st: 'DISCARDED', at: m(-6200), key: 'conv-3051', raw: { es: ['¿Precio final?', 'Miami Lakes', '786 555 0102'], en: ['Final price?', 'Miami Lakes', '786 555 0102'] } }
  ];
}

function nuevaConv(id, pk, who, extra) {
  var c = { id: id, pk: pk, who: who || null, lst: (extra && extra.lst) || P[pk].lst, msgs: [], ph: 'bWait', w: 0, step: 0, typ: null, un: 0, got: {}, fast: 0, last: 0, lastSent: -1e9, lead: null };
  return c;
}

function seedConvs() {
  var c1 = nuevaConv('c1', 'jorge');
  var t0 = -988 * MIN, kinds = ['hola', 'city', 'phone'];
  for (var i = 0; i < 3; i++) {
    c1.msgs.push({ f: 'b', i: i, t: t0 + i * 3 * MIN });
    c1.msgs.push({ f: 's', r: kinds[i], tone: 'amable', lg: 'buyer', t: t0 + i * 3 * MIN + MIN });
  }
  c1.msgs.push({ f: 'sys', k: 'sysLead', cls: 'ok', v: { s: 88 } });
  c1.ph = 'done'; c1.step = 3; c1.last = t0 + 7 * MIN; c1.lead = 'ld1'; c1.got = { city: 1, tel: 1 }; c1.mode = 'wa';
  var c2 = nuevaConv('c2', 'compra');
  c2.msgs = [ { f: 'sys', k: 'sysIniciaste', cls: '' }, { f: 'me', i: 0, t: -78 * MIN }, { f: 'b', i: 1, t: -71 * MIN }, { f: 'sys', k: 'sysRole', cls: 'azul' } ];
  c2.ph = 'static'; c2.last = -71 * MIN;
  return [c1, c2];
}

function init() {
  return {
    v: 2, view: 'market', pane: 'thread', speed: 1, clock: 0, seq: 2,
    ext: { on: true, tono: 'amable', idioma: 'auto', dmin: 3, dmax: 7 },
    convs: seedConvs(), active: 'c1', filtro: 'todos',
    queue: [ { pk: 'marta' }, { pk: 'kevin' }, { pk: 'bot' }, { pk: 'luis' }, { pk: 'ana' } ],
    nextIn: 2200, extraI: 0, botI: 1,
    st: { resp: 0, leads: 0, bots: 0 }, log: [], logSeq: 0,
    leads: seedLeads(), ws: 'w1', dnav: 'leads', dfil: 'ALL', q: '', sheets: false
  };
}

function load() {
  try {
    var raw = localStorage.getItem(KEY);
    if (raw) { var s = JSON.parse(raw); if (s && s.v === 2 && s.convs) return s; }
  } catch (e) { /* estado roto: se arranca de cero */ }
  return init();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* sin espacio */ } }

S = load();
(function () {
  var lp = params.get('lang');
  var saved = null;
  try { saved = localStorage.getItem('demo-marketasist-lang'); } catch (e) { saved = null; }
  L = (lp === 'en' || lp === 'es') ? lp : (saved === 'en' ? 'en' : 'es');
})();

/* ---------- helpers ---------- */
function t(k, v) {
  var s = (T[L][k] != null) ? T[L][k] : (T.es[k] != null ? T.es[k] : k);
  if (v) s = s.replace(/\{(\w+)\}/g, function (m, x) { return v[x] != null ? v[x] : m; });
  return s;
}
function fmtUSD(n, lg) {
  lg = lg || L;
  if (lg === 'en') return '$' + n.toLocaleString('en-US');
  return 'USD ' + n.toLocaleString('es-AR');
}
function lstName(id) { return LST[id][L]; }
function wsName(w) { return w[L]; }
function curWS() { for (var i = 0; i < WS.length; i++) if (WS[i].id === S.ws) return WS[i]; return WS[0]; }
function who(c) {
  var b = P[c.pk].who, o = c.who || {};
  if (c.pk === 'bot') return { name: BOTS[(o.bi || 0) % BOTS.length][L === 'en' ? 1 : 0], col: b.col, city: '', tel: '' };
  return { name: o.name || b.name, col: o.col || b.col, city: o.city != null ? o.city : b.city, tel: o.tel != null ? o.tel : b.tel };
}
function first(n) { return String(n).split(' ')[0]; }
function ini(n) { var p = String(n).split(' '); return (p[0][0] + (p[1] ? p[1][0] : '')).toUpperCase(); }
function bLang(c) { return P[c.pk].fix || L; }
function tsp(tel) { return tel.replace(/[()]/g, '').replace('-', ' '); }
function fill(s, c) { var w = who(c); return s.replace(/\{c\}/g, w.city).replace(/\{tsp\}/g, tsp(w.tel)); }
function buyerText(c, i) { var st = P[c.pk].steps[i]; var lg = bLang(c); return fill(st[lg] || st.en, c); }
function resolveLg(c, lg) { return lg === 'buyer' ? bLang(c) : lg; }
function replyText(c, d) {
  var lg = resolveLg(c, d.lg), w = who(c), l = LST[c.lst];
  var s = R[lg][d.r][d.tone];
  if (d.r === 'phone' && P[c.pk].intent && P[c.pk].steps[0].k !== 'price') s += R[lg].fin[d.tone];
  return s.replace(/\{n\}/g, first(w.name)).replace(/\{item\}/g, lg === 'en' ? l.cen : l.ces).replace(/\{p\}/g, fmtUSD(l.price, lg)).replace(/\{c\}/g, w.city);
}
function msgText(c, m) {
  if (m.f === 'b' || m.f === 'me') return buyerText(c, m.i);
  if (m.f === 's') return replyText(c, m);
  return t(m.k, m.v);
}
function hora(ms, secs) {
  var totS = Math.floor(ms / 1000) + (10 * 60 + 30) * 60;
  var day = Math.floor(totS / 86400);
  var r = totS - day * 86400;
  var hh = Math.floor(r / 3600), mm = Math.floor((r % 3600) / 60), ss = r % 60;
  var p2 = function (x) { return (x < 10 ? '0' : '') + x; };
  var h = p2(hh) + ':' + p2(mm) + (secs ? ':' + p2(ss) : '');
  if (day === 0) return h;
  if (day === -1) return t('ayer') + ' ' + h;
  var d = 15 + day;
  return L === 'en' ? '12/' + d : d + '/12';
}
function nivel(s) { return s >= 75 ? 'caliente' : s >= 50 ? 'tibio' : 'frio'; }
function nivelCol(s) { return s >= 75 ? '#22C38E' : s >= 50 ? '#F5B544' : '#6C8CC7'; }
function secs(ms) { return (Math.round(ms / 100) / 10).toLocaleString(L === 'en' ? 'en-US' : 'es-AR'); }
function isVisibleActive(c) { return S.view === 'market' && S.active === c.id && (!mqMobile.matches || S.pane === 'thread'); }
var ACTIVE_PH = { bWait: 1, bType: 1, delay: 1, aType: 1 };

/* ---------- SVG ---------- */
function ribs(x1, x2, y1, y2) {
  var s = '';
  for (var x = x1 + 3; x < x2; x += 3.5) s += '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '"/>';
  return '<g stroke="rgba(0,0,0,.16)" stroke-width=".8">' + s + '</g>';
}
function tn(id) {
  var l = LST[id], a = l.col[0], b = l.col[1], body = '', ground = '#8DBF73';
  switch (l.kind) {
    case 'casa':
      body = '<rect x="7" y="27" width="50" height="18" fill="' + a + '"/>' + ribs(7, 57, 27, 45) + '<rect x="6" y="25" width="52" height="3" fill="#2F3B48"/><rect x="13" y="31" width="12" height="8" fill="#E6F3FF" stroke="#fff"/><rect x="31" y="31" width="10" height="8" fill="#E6F3FF" stroke="#fff"/><rect x="46" y="31" width="7" height="14" fill="#6B4A33"/>';
      break;
    case 'eff':
      body = '<rect x="18" y="27" width="30" height="18" fill="' + a + '"/>' + ribs(18, 48, 27, 45) + '<rect x="17" y="25" width="32" height="3" fill="#3B2F28"/><rect x="23" y="31" width="10" height="8" fill="#FFF4E6" stroke="#fff"/><rect x="38" y="31" width="6" height="14" fill="#5A3E2B"/><rect x="10" y="44" width="44" height="2.5" fill="#B07A4F"/>';
      break;
    case 'doble':
      body = '<rect x="7" y="31" width="50" height="14" fill="' + a + '"/>' + ribs(7, 57, 31, 45) + '<rect x="12" y="17" width="44" height="14" fill="' + a + '" opacity=".85"/>' + ribs(12, 56, 17, 31) + '<rect x="11" y="15" width="46" height="2.5" fill="#24382A"/><rect x="16" y="20" width="10" height="7" fill="#EAF7EC" stroke="#fff"/><rect x="34" y="20" width="16" height="7" fill="#EAF7EC" stroke="#fff"/><rect x="12" y="34" width="10" height="7" fill="#EAF7EC" stroke="#fff"/><rect x="47" y="34" width="6" height="11" fill="#5A3E2B"/>';
      break;
    case 'ofi':
      body = '<rect x="13" y="26" width="38" height="19" fill="' + a + '"/>' + ribs(13, 51, 26, 45) + '<rect x="12" y="24" width="40" height="3" fill="#2B2E4A"/><rect x="18" y="29" width="22" height="10" fill="#E8F1FF" stroke="#fff"/><line x1="29" y1="29" x2="29" y2="39" stroke="#fff"/><rect x="43" y="30" width="5" height="15" fill="#3E4266"/>';
      break;
    case 'trailer':
      body = '<rect x="12" y="25" width="38" height="16" rx="1" fill="' + a + '"/>' + ribs(12, 50, 25, 41) + '<line x1="50" y1="38" x2="58" y2="40" stroke="#3B4048" stroke-width="2"/><circle cx="22" cy="43" r="3.5" fill="#2A2F36"/><circle cx="31" cy="43" r="3.5" fill="#2A2F36"/>';
      break;
    case 'sofa':
      ground = '#C9B79F';
      body = '<rect x="12" y="24" width="40" height="12" rx="3" fill="' + a + '"/><rect x="9" y="31" width="46" height="10" rx="3" fill="' + a + '"/><rect x="7" y="29" width="7" height="13" rx="3" fill="#59606A"/><rect x="50" y="29" width="7" height="13" rx="3" fill="#59606A"/><line x1="25" y1="32" x2="25" y2="40" stroke="rgba(0,0,0,.15)"/><line x1="39" y1="32" x2="39" y2="40" stroke="rgba(0,0,0,.15)"/><rect x="11" y="42" width="2" height="3" fill="#3A2E25"/><rect x="51" y="42" width="2" height="3" fill="#3A2E25"/>';
      break;
    case 'mesa':
      ground = '#D8C6AE';
      body = '<rect x="12" y="28" width="40" height="4" rx="1" fill="' + a + '"/><rect x="15" y="32" width="3" height="13" fill="' + a + '"/><rect x="46" y="32" width="3" height="13" fill="' + a + '"/><rect x="5" y="22" width="3" height="23" fill="#6D4C33"/><rect x="5" y="34" width="9" height="2.5" fill="#6D4C33"/><rect x="56" y="22" width="3" height="23" fill="#6D4C33"/><rect x="50" y="34" width="9" height="2.5" fill="#6D4C33"/>';
      break;
  }
  return '<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false"><rect width="64" height="64" fill="' + b + '"/><circle cx="52" cy="12" r="5" fill="#fff" opacity=".7"/><rect y="45" width="64" height="19" fill="' + ground + '"/>' + body + '</svg>';
}
function avatar(c) { var w = who(c); return '<span class="conv-av" style="background:' + w.col + '">' + esc(ini(w.name)) + '</span>'; }
var I = {
  pause: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="3" height="10" rx="1" fill="currentColor"/><rect x="9" y="3" width="3" height="10" rx="1" fill="currentColor"/></svg>',
  plus: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  bot: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="2.5" y="5" width="11" height="8" rx="2"/><path d="M8 2v3" stroke-linecap="round"/><circle cx="6" cy="9" r=".9" fill="currentColor"/><circle cx="10" cy="9" r=".9" fill="currentColor"/></svg>',
  send: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10 17 3l-5 15-2.5-6z" fill="currentColor"/></svg>',
  msg: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2.5c4.4 0 8 3 8 6.8s-3.6 6.8-8 6.8c-.9 0-1.8-.1-2.6-.4L3.5 17.5l1-3.3C3 13 2 11.2 2 9.3 2 5.5 5.6 2.5 10 2.5z" fill="#25D366"/><path d="m6.8 9.4 2.2 2.2 4.2-4.3" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  plaza: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6.5 8 2.5l5.5 4V13a.5.5 0 0 1-.5.5H3a.5.5 0 0 1-.5-.5z" fill="#fff"/><rect x="6.3" y="9" width="3.4" height="4.5" fill="#0F8A7E"/></svg>',
  chats: '<svg viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M8 12h24v16H18l-6 5v-5H8z"/><path d="M36 18h4v14h-4v5l-5-5H22"/></svg>',
  leads: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><circle cx="6" cy="5.5" r="2.5"/><path d="M1.5 13.5c.6-2.4 2.3-3.5 4.5-3.5s3.9 1.1 4.5 3.5"/><circle cx="11.5" cy="6" r="2"/><path d="M11 10c1.8 0 3 1 3.5 3"/></svg>',
  agente: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M8 1.8 9.4 6.6 14.2 8 9.4 9.4 8 14.2 6.6 9.4 1.8 8l4.8-1.4z" stroke-linejoin="round"/></svg>',
  pubs: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 2h6l6 6-6 6-6-6z" stroke-linejoin="round"/><circle cx="5.5" cy="5.5" r="1.2"/></svg>',
  int: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" aria-hidden="true"><path d="M6 1.5v3M10 1.5v3M4 4.5h8v3a4 4 0 0 1-8 0zM8 11.5v3"/></svg>',
  ref: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="2" y="6" width="12" height="8" rx="1"/><path d="M1.5 6h13M8 6v8M8 6C6 6 4.5 5 5 3.5S8 3 8 6c0-3 2.5-4 3-2.5S10 6 8 6"/></svg>',
  fact: '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="3.5" width="13" height="9" rx="1.5"/><path d="M1.5 6.5h13M4 10h3"/></svg>',
  ext: '<svg viewBox="0 0 20 20" fill="none" stroke="#7CC4FF" stroke-width="1.6" aria-hidden="true"><path d="M7 3h4v2.5a1.5 1.5 0 1 0 3 0V3h3v4h-2.5a1.5 1.5 0 1 0 0 3H17v7H3V3h4"/></svg>',
  sheet: '<svg viewBox="0 0 20 20" fill="none" stroke="#6BE3B8" stroke-width="1.6" aria-hidden="true"><rect x="3.5" y="2.5" width="13" height="15" rx="1.5"/><path d="M3.5 7.5h13M3.5 12.5h13M9 7.5v10"/></svg>'
};

/* ---------- log ---------- */
function log(k, key, v) {
  S.logSeq++;
  S.log.push({ n: S.logSeq, t: S.clock, k: k, m: key, v: v || null });
  if (S.log.length > 70) S.log.shift();
  D.log = 1;
}

/* ---------- motor de la simulación ---------- */
var D = {};
function markConv(c) { D.inbox = 1; D.tabs = 1; if (c.id === S.active) D.thread = 1; }
function push(c, m) { m.t = m.t != null ? m.t : S.clock; c.msgs.push(m); markConv(c); }

function arrive(spec) {
  var id = 'c' + (++S.seq);
  var c = nuevaConv(id, spec.pk, spec.who || null, spec);
  c.last = S.clock;
  S.convs.push(c);
  log('guard', 'logRole', { n: first(who(c).name) });
  var cur = getConv(S.active);
  if (!cur || !ACTIVE_PH[cur.ph]) { S.active = id; D.thread = 1; }
  markConv(c);
  return c;
}
function getConv(id) { for (var i = 0; i < S.convs.length; i++) if (S.convs[i].id === id) return S.convs[i]; return null; }

function stepConv(c, dt) {
  if (c.ph === 'aType') { typeMore(c, dt); return; }
  c.w -= dt;
  if (c.w > 0) return;
  if (c.ph === 'bWait') {
    if (P[c.pk].bot && c.step > 0) buyerSays(c);
    else { c.ph = 'bType'; c.w = rnd(1200, 2100); markConv(c); }
  } else if (c.ph === 'bType') buyerSays(c);
  else if (c.ph === 'delay') startTyping(c);
}

function buyerSays(c) {
  var p = P[c.pk], st = p.steps[c.step], w = who(c);
  push(c, { f: 'b', i: c.step });
  c.last = S.clock;
  if (!isVisibleActive(c)) c.un++;
  var txt = buyerText(c, c.step);
  log('msg', 'logIn', { n: first(w.name), txt: txt.length > 34 ? txt.slice(0, 33) + '…' : txt });
  if (st.k === 'city') { c.got.city = 1; log('ia', 'logCity', { c: w.city }); }
  if (st.k === 'phone') { c.got.tel = 1; log('ia', 'logTel', { tel: w.tel }); if (p.intent && p.steps[0].k !== 'price') log('ia', 'logIntent'); }
  if (st.k === 'price') log('ia', 'logIntent');
  if (st.k === 'auto') {
    var lap = S.clock - c.lastSent;
    c.fast++;
    if (c.fast >= 2) {
      push(c, { f: 'sys', k: 'sysBot', cls: 'bad', v: { s: secs(lap) } });
      log('guard', 'logBlock', { s: secs(lap) });
      c.ph = 'blocked'; S.st.bots++; D.stats = 1;
      toast(t('toastBot'));
      return;
    }
    log('guard', 'logSusp', { s: secs(lap) });
  }
  if (!S.ext.on) {
    c.ph = 'held';
    push(c, { f: 'sys', k: 'sysHeld', cls: '' });
    log('delay', 'logHeld');
    return;
  }
  programarRespuesta(c);
}
function programarRespuesta(c) {
  var a = Math.min(S.ext.dmin, S.ext.dmax), b = Math.max(S.ext.dmin, S.ext.dmax);
  var s = rnd(a, b);
  c.ph = 'delay'; c.w = s * 1000;
  log('delay', 'logDelay', { s: secs(s * 1000) });
  markConv(c);
}
function replyKind(c) {
  var k = P[c.pk].steps[c.step].k;
  return k === 'auto' ? 'reask' : k;
}
function startTyping(c) {
  var w = who(c);
  log('guard', 'logThread', { n: first(w.name) });
  c.typ = { r: replyKind(c), tone: S.ext.tono, lg: S.ext.idioma === 'auto' ? 'buyer' : S.ext.idioma, pos: 0, nx: 80 };
  var lg = resolveLg(c, c.typ.lg);
  log('ia', 'logGen', { tono: t(c.typ.tone).toLowerCase(), lg: t(lg === 'en' ? 'lgEn' : 'lgEs') });
  c.ph = 'aType';
  markConv(c);
}
function typeMore(c, dt) {
  var txt = replyText(c, c.typ);
  c.typ.nx -= dt;
  while (c.typ.nx <= 0 && c.typ.pos < txt.length) {
    c.typ.pos += 1 + Math.floor(Math.random() * 3);
    c.typ.nx += Math.random() < 0.07 ? rnd(380, 820) : rnd(40, 95);
  }
  if (c.id === S.active) D.comp = 1;
  if (c.typ.pos >= txt.length) enviar(c, txt.length);
}
function enviar(c, len) {
  var d = c.typ, w = who(c), p = P[c.pk];
  push(c, { f: 's', r: d.r, tone: d.tone, lg: d.lg });
  c.typ = null; c.lastSent = S.clock; c.last = S.clock;
  S.st.resp++; D.stats = 1;
  log('msg', 'logOut', { n: first(w.name), c: len });
  if (d.r === 'phone') crearLead(c, 'wa');
  if (d.r === 'nophone') crearLead(c, 'follow');
  c.step++;
  if (c.step < p.steps.length) { c.ph = 'bWait'; c.w = p.gap[c.step]; }
  else c.ph = 'done';
  D.comp = 1;
  markConv(c);
}
function calcScore(c) {
  var p = P[c.pk], s = 25;
  if (c.got.city) s += 20;
  if (c.got.tel) s += 30;
  if (p.intent) s += 12;
  if (Math.max.apply(null, p.gap) < 10000) s += 6;
  return Math.min(100, s);
}
function crearLead(c, mode) {
  var w = who(c), sc = calcScore(c), key = 'conv-' + c.id;
  var lead = null;
  for (var i = 0; i < S.leads.length; i++) if (S.leads[i].key === key && S.leads[i].ws === 'w1') lead = S.leads[i];
  if (!lead) {
    lead = { id: 'ld' + (100 + S.seq + S.leads.length), ws: 'w1', conv: c.id, name: w.name, city: w.city, tel: w.tel, lst: c.lst, score: sc, st: mode === 'wa' ? 'NEW' : 'FOLLOWUP', at: S.clock, key: key, raw: null, fresh: 1 };
    S.leads.push(lead);
  }
  c.lead = lead.id; c.mode = mode;
  S.st.leads++; D.stats = 1; D.dash = 1;
  push(c, { f: 'sys', k: mode === 'wa' ? 'sysLead' : 'sysFollow', cls: mode === 'wa' ? 'ok' : 'azul', v: { s: sc } });
  log('lead', 'logScore', { s: sc, lab: t(nivel(sc)) });
  log('api', 'logPost', { key: key });
  if (mode === 'wa') { log('wa', 'logWA'); mostrarWA(lead); }
  else log('lead', 'logFollow');
  toast(t('toastLead', { n: w.name }));
}

function tick() {
  if (!S.speed) return;
  var dt = 100 * S.speed;
  S.clock += dt; D.clock = 1;
  if (S.queue.length) {
    S.nextIn -= dt;
    if (S.nextIn <= 0) { arrive(S.queue.shift()); S.nextIn = 17000; }
  }
  for (var i = 0; i < S.convs.length; i++) { var c = S.convs[i]; if (ACTIVE_PH[c.ph]) stepConv(c, dt); }
  flush();
  sucio = true;
}
var sucio = false;

/* ---------- render ---------- */
function flush() {
  if (D.inbox) renderInbox();
  if (D.thread) updThread(); else if (D.comp) updComp();
  if (D.stats) renderStats();
  if (D.log) updLog();
  if (D.tabs) renderTabs();
  if (D.dash && S.view === 'dash') renderDash();
  if (D.clock) renderClock();
  D = {};
}

function renderAll() {
  document.documentElement.lang = L;
  $('#sello').textContent = t('sello');
  $('#btnReset').textContent = t('reset');
  document.querySelectorAll('[data-act=lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === L)); });
  $('#views').innerHTML = ['market', 'dash'].map(function (v) {
    return '<button type="button" role="tab" data-act="view" data-v="' + v + '" aria-selected="' + (S.view === v) + '">' + t(v === 'market' ? 'vMarket' : 'vDash') + '</button>';
  }).join('');
  $('#vMarket').hidden = S.view !== 'market';
  $('#vDash').hidden = S.view !== 'dash';
  renderToolbar();
  renderInbox();
  thr.id = null; updThread();
  renderExt();
  renderTabs();
  if (S.view === 'dash') renderDash();
  $('#bBody').setAttribute('data-pane', S.pane);
}

function renderToolbar() {
  var sp = [0, 1, 2, 4].map(function (v) {
    var lab = v === 0 ? I.pause : v + '×';
    var al = v === 0 ? t('pausa') : t('velocidad') + ' ' + v + '×';
    return '<button type="button" data-act="speed" data-s="' + v + '" aria-pressed="' + (S.speed === v) + '" aria-label="' + esc(al) + '" title="' + esc(al) + '">' + lab + '</button>';
  }).join('');
  $('#toolbar').innerHTML =
    '<div class="tb-l"><span class="tb-title">' + t('tbTitle') + '</span><span class="reloj" title="' + esc(t('reloj')) + '" id="reloj"></span></div>' +
    '<div class="tb-l"><span class="seg sp" role="group" aria-label="' + esc(t('velocidad')) + '">' + sp + '</span>' +
    '<button type="button" class="btn pri" data-act="nuevo">' + I.plus + t('nuevo') + '</button>' +
    '<button type="button" class="btn warn" data-act="bot">' + I.bot + t('bot') + '</button></div>';
  renderClock();
}
function renderClock() { var r = $('#reloj'); if (r) r.textContent = t('reloj') + ' · ' + hora(S.clock, true) + (S.speed ? '' : ' · ❚❚'); }

function convTags(c) {
  if (c.ph === 'static') return '<span class="tag gris">' + t('tagRole') + '</span>';
  if (c.ph === 'blocked') return '<span class="tag bad">' + t('tagBot') + '</span>';
  if (c.lead && c.mode === 'wa') return '<span class="tag wa">' + t('tagLead') + '</span>';
  if (c.lead) return '<span class="tag warn">' + t('tagFollow') + '</span>';
  if (c.ph === 'held') return '<span class="tag warn">' + t('tagHeld') + '</span>';
  if (ACTIVE_PH[c.ph]) return '<span class="tag azul">' + t('tagActivo') + '</span>';
  return '';
}
function preview(c) {
  var w = who(c);
  if (c.ph === 'bType') return '<i>' + esc(t('typing', { n: first(w.name) })) + '</i>';
  if (c.ph === 'aType') return '<i>' + esc(t('agentTyping')) + '</i>';
  for (var i = c.msgs.length - 1; i >= 0; i--) {
    var m = c.msgs[i];
    if (m.f === 'sys') continue;
    var pre = (m.f === 's' || m.f === 'me') ? t('vos') + ': ' : '';
    return esc(pre + msgText(c, m));
  }
  return '';
}
function sortedConvs() {
  return S.convs.slice().sort(function (a, b) { return b.last - a.last; });
}
function renderInbox() {
  var list = sortedConvs().filter(function (c) {
    if (S.filtro === 'sinleer') return c.un > 0;
    if (S.filtro === 'leads') return !!c.lead;
    return true;
  });
  var f = ['todos', 'sinleer', 'leads'].map(function (k) {
    var lab = { todos: 'fTodos', sinleer: 'fSinLeer', leads: 'fLeads' }[k];
    return '<button type="button" data-act="filtro" data-f="' + k + '" aria-pressed="' + (S.filtro === k) + '">' + t(lab) + '</button>';
  }).join('');
  var items = list.map(function (c) {
    var w = who(c);
    return '<button type="button" class="conv' + (c.un ? ' unread' : '') + '" data-act="abrir" data-id="' + c.id + '" aria-current="' + (S.active === c.id) + '">' +
      '<span class="conv-tn">' + tn(c.lst) + avatar(c) + '</span>' +
      '<span class="conv-b"><span class="conv-t"><b>' + esc(w.name) + '</b><time>' + hora(c.last) + '</time></span>' +
      '<span class="conv-s">' + esc(lstName(c.lst)) + '</span>' +
      '<span class="conv-p">' + preview(c) + '</span>' +
      '<span class="conv-tags">' + convTags(c) + '</span></span>' +
      (c.un ? '<span class="dot-un" aria-label="' + c.un + '"></span>' : '') + '</button>';
  }).join('');
  $('#inbox').innerHTML = '<div class="plaza-h"><span class="plaza-mark">' + I.plaza + '</span><b>Plaza</b><small>' + t('plazaSub') + '</small></div>' +
    '<div class="inbox-f" role="group">' + f + '</div>' +
    '<div class="inbox-l">' + (items || '<p class="inbox-empty">' + t('inboxVacio') + '</p>') + '</div>';
}

/* hilo con render incremental */
var thr = { id: null, n: 0, typingB: false, hk: '' };
function msgHTML(c, m, prev) {
  if (m.f === 'sys') return '<div class="sys ' + (m.cls || '') + '">' + esc(t(m.k, m.v)) + '</div>';
  var side = m.f === 'b' ? 'b' : 's';
  var prevSide = prev ? (prev.f === 'b' ? 'b' : prev.f === 'sys' ? 'x' : 's') : null;
  var meta = '';
  if (prevSide !== side) {
    if (m.f === 'b') meta = '<div class="msg-meta">' + esc(first(who(c).name)) + ' · ' + hora(m.t) + '</div>';
    else if (m.f === 's') meta = '<div class="msg-meta r"><span class="ma-logo">M</span>MarketAsist · ' + hora(m.t) + '</div>';
    else meta = '<div class="msg-meta r">' + t('vos') + ' · ' + hora(m.t) + '</div>';
  }
  var cls = m.f === 'me' ? 's me' : side;
  return meta + '<div class="msg ' + cls + '">' + esc(msgText(c, m)) + '</div>';
}
function headHTML(c) {
  var w = who(c), l = LST[c.lst];
  var right = c.ph === 'static' ? '<button type="button" class="btn-plaza" data-act="verVendedor">' + t('verVendedor') + '</button>' : convTags(c);
  return '<span class="conv-tn">' + tn(c.lst) + avatar(c) + '</span><div class="th-h-b"><b>' + esc(w.name) + '</b><small>' + esc(lstName(c.lst)) + ' · ' + fmtUSD(l.price) + '</small></div><div class="th-h-r">' + right + '</div>';
}
function updThread() {
  var c = getConv(S.active), el = $('#thread');
  if (!c) {
    thr.id = null;
    el.innerHTML = '<div class="th-empty"><div>' + I.chats + '<p><b>' + t('thVacioT') + '</b></p><p>' + t('thVacio') + '</p></div></div>';
    return;
  }
  if (thr.id !== c.id) {
    var l = LST[c.lst];
    el.innerHTML = '<div class="th-h" id="thH"></div>' +
      '<div class="msgs" id="msgs" role="log" aria-live="polite"><div class="th-list"><span class="conv-tn">' + tn(c.lst) + '</span><div><b>' + esc(lstName(c.lst)) + '</b><span>' + fmtUSD(l.price) + '</span><small>Plaza · ' + (c.lst === 'L5' ? 'Homestead' : 'South Florida') + '</small></div></div></div>' +
      '<div class="comp"><div class="comp-w" id="compW"><div class="comp-in ph" id="compIn"></div></div><button type="button" class="comp-send" disabled aria-label="Enviar">' + I.send + '</button></div>';
    thr = { id: c.id, n: 0, typingB: false, hk: '' };
    c.un = 0; D.inbox = 1; D.tabs = 1;
  }
  var hk = c.ph + '|' + (c.lead || '') + '|' + L;
  if (thr.hk !== hk) { $('#thH').innerHTML = headHTML(c); thr.hk = hk; }
  var box = $('#msgs'), changed = false;
  var tb = $('#typingB');
  if (thr.n < c.msgs.length) {
    if (tb) { tb.remove(); thr.typingB = false; }
    var html = '';
    for (var i = thr.n; i < c.msgs.length; i++) html += msgHTML(c, c.msgs[i], i > 0 ? c.msgs[i - 1] : null);
    box.insertAdjacentHTML('beforeend', html);
    thr.n = c.msgs.length; changed = true;
  }
  var wantT = c.ph === 'bType';
  if (wantT !== thr.typingB) {
    var ex = $('#typingB');
    if (ex) ex.remove();
    if (wantT) box.insertAdjacentHTML('beforeend', '<div id="typingB"><div class="typing-l">' + esc(t('typing', { n: first(who(c).name) })) + '</div><div class="typing"><i></i><i></i><i></i></div></div>');
    thr.typingB = wantT; changed = true;
  }
  if (isVisibleActive(c) && c.un) { c.un = 0; D.inbox = 1; D.tabs = 1; }
  updComp();
  if (changed) { box.scrollTop = box.scrollHeight; requestAnimationFrame(function () { box.scrollTop = box.scrollHeight; }); }
}
function updComp() {
  var c = getConv(S.active), el = $('#compIn'), w = $('#compW');
  if (!c || !el) return;
  var old = $('#compWho');
  if (c.ph === 'aType' && c.typ) {
    var txt = replyText(c, c.typ).slice(0, c.typ.pos);
    el.className = 'comp-in agent';
    el.innerHTML = esc(txt) + '<span class="caret"></span>';
    if (!old) w.insertAdjacentHTML('afterbegin', '<span class="comp-who" id="compWho"><span class="ma-logo sm">M</span>' + esc(t('agentTyping')) + '</span>');
    el.scrollTop = el.scrollHeight;
  } else {
    if (old) old.remove();
    el.className = 'comp-in ph';
    el.textContent = c.ph === 'static' ? '…' : (S.ext.on ? t('compPh') : t('compOff'));
  }
}

function renderExt() {
  var e = S.ext, ws = curWS();
  var opt = function (name, vals) {
    return '<div class="opt" role="group" aria-label="' + esc(t(name)) + '">' + vals.map(function (v) {
      return '<button type="button" data-act="set" data-k="' + name + '" data-v="' + v + '" aria-pressed="' + (e[name] === v) + '">' + t(v) + '</button>';
    }).join('') + '</div>';
  };
  $('#ext').innerHTML =
    '<div class="ext-h"><span class="ma-logo">M</span><div><b>MarketAsist</b><small><i></i>' + esc(t('extConn', { ws: wsName(WS[0]) })) + '</small></div></div>' +
    '<div class="ext-sc">' +
      '<div class="card"><div class="sw-row"><div><b>' + t('autoT') + '</b><small id="autoSub">' + t(e.on ? 'autoOn' : 'autoOff') + '</small></div>' +
        '<button type="button" class="sw" role="switch" aria-checked="' + e.on + '" aria-label="' + esc(t('autoT')) + '" data-act="toggle"></button></div></div>' +
      '<div class="card"><h3>' + t('tono') + '</h3>' + opt('tono', ['amable', 'profesional', 'directo']) +
        '<h3 style="margin-top:12px">' + t('idioma') + '</h3>' + opt('idioma', ['auto', 'es', 'en']) + '<p class="hint">' + t('idiomaHint') + '</p></div>' +
      '<div class="card"><h3>' + t('delays') + '</h3>' +
        '<label class="lbl" for="dmin"><span>' + t('dmin') + '</span><b id="dminV">' + e.dmin + ' s</b></label><input type="range" id="dmin" min="1" max="20" step="1" value="' + e.dmin + '">' +
        '<label class="lbl" for="dmax"><span>' + t('dmax') + '</span><b id="dmaxV">' + e.dmax + ' s</b></label><input type="range" id="dmax" min="2" max="30" step="1" value="' + e.dmax + '">' +
        '<p class="hint">' + t('delayHint') + '</p></div>' +
      '<div class="card"><h3>' + t('sesion') + '</h3><div class="st-grid" id="stats"></div></div>' +
      '<div class="card"><h3>' + t('actividad') + '</h3><div class="log" id="log"></div></div>' +
      '<div class="card tok"><span>' + t('token') + '</span><code>' + esc(ws.id === 'w1' ? ws.tok : WS[0].tok) + '</code></div>' +
    '</div>';
  $('#extDot').classList.toggle('off', !e.on);
  renderStats();
  lg.n = 0; updLog();
}
function renderStats() {
  var el = $('#stats'); if (!el) return;
  el.innerHTML = [['resp', 'stResp'], ['leads', 'stLeads'], ['bots', 'stBots']].map(function (x) {
    return '<div class="st"><b>' + S.st[x[0]] + '</b><small>' + t(x[1]) + '</small></div>';
  }).join('');
}
var lg = { n: 0 };
function updLog() {
  var el = $('#log'); if (!el) return;
  if (!S.log.length) { el.innerHTML = '<p class="log-empty">' + t('logVacio') + '</p>'; lg.n = 0; return; }
  var last = S.log[S.log.length - 1].n;
  if (lg.n === 0) {
    el.innerHTML = S.log.slice().reverse().map(logHTML).join('');
  } else if (last > lg.n) {
    var add = S.log.filter(function (x) { return x.n > lg.n; }).reverse().map(logHTML).join('');
    el.insertAdjacentHTML('afterbegin', add);
    while (el.children.length > 70) el.lastChild.remove();
  }
  lg.n = last;
}
function logHTML(x) {
  return '<div><time>' + hora(x.t, true) + '</time><span class="k k-' + x.k + '">' + t('k' + x.k) + '</span><span>' + esc(t(x.m, x.v)) + '</span></div>';
}
function renderTabs() {
  var un = 0; S.convs.forEach(function (c) { un += c.un; });
  var tabs = [['list', 'tabChats', un ? '<span class="n">' + un + '</span>' : ''], ['thread', 'tabHilo', ''], ['ext', 'tabExt', '']];
  $('#mTabs').innerHTML = tabs.map(function (x) {
    return '<button type="button" role="tab" data-act="pane" data-p="' + x[0] + '" aria-selected="' + (S.pane === x[0]) + '">' + t(x[1]) + x[2] + '</button>';
  }).join('');
}

/* tarjeta "Lead enviado a WhatsApp" */
function mostrarWA(lead) {
  var st = $('#waStack');
  var sc = lead.score;
  var el = document.createElement('div');
  el.className = 'wa-card';
  el.innerHTML = '<div class="wa-h">' + I.msg + '<span>' + t('waT') + '</span><button type="button" aria-label="' + esc(t('cerrar')) + '">×</button></div>' +
    '<div class="wa-b"><b>' + esc(lead.name) + '</b>' +
    '<div class="wa-row"><span>' + t('ciudad') + '</span><span>' + esc(lead.city) + '</span></div>' +
    '<div class="wa-row"><span>' + t('telefono') + '</span><span>' + esc(lead.tel) + '</span></div>' +
    '<div class="wa-row"><span>' + t('publicacion') + '</span><span>' + esc(lstName(lead.lst)) + '</span></div>' +
    '<div class="score"><div class="score-bar"><i style="transform:scaleX(' + (sc / 100) + ');background:' + nivelCol(sc) + '"></i></div><span class="score-n" style="color:' + nivelCol(sc) + '">' + sc + ' · ' + t(nivel(sc)) + '</span></div></div>';
  var quitar = function () { if (!el.parentNode) return; el.classList.add('sale'); setTimeout(function () { el.remove(); }, 300); };
  el.querySelector('button').addEventListener('click', quitar);
  st.prepend(el);
  while (st.children.length > 1) st.lastChild.remove();
  setTimeout(quitar, 9000);
}

/* ---------- dashboard ---------- */
function leadsWS() { return S.leads.filter(function (l) { return l.ws === S.ws; }); }
function renderDash() {
  var ws = curWS();
  var nav = [['leads', 'nLeads', I.leads], ['agente', 'nAgente', I.agente], ['pubs', 'nPubs', I.pubs], ['int', 'nInt', I.int], ['ref', 'nRef', I.ref], ['fact', 'nFact', I.fact]];
  var nNew = leadsWS().filter(function (l) { return l.st === 'NEW'; }).length;
  var side = '<div class="ws-sel"><label for="wsSel">' + t('workspace') + '</label><select id="wsSel">' + WS.map(function (w) {
      return '<option value="' + w.id + '"' + (w.id === S.ws ? ' selected' : '') + '>' + esc(wsName(w)) + '</option>';
    }).join('') + '</select></div>' +
    nav.map(function (n) {
      return '<button type="button" class="d-nav" data-act="dnav" data-n="' + n[0] + '" aria-current="' + (S.dnav === n[0] ? 'page' : 'false') + '">' + n[2] + '<span class="lb">' + t(n[1]) + '</span>' + (n[0] === 'leads' && nNew ? '<span class="cnt">' + nNew + '</span>' : '') + '</button>';
    }).join('') +
    '<div class="d-plan"><b>' + t('planBox', { p: ws.plan, s: t(ws.sub) }) + '</b>' + (ws.sub === 'TRIAL' ? t('planTrial', { d: ws.dias }) : t('planActive')) + '</div>';
  var main = '';
  if (S.dnav === 'leads') main = dashLeads(ws);
  else if (S.dnav === 'agente') main = dashAgente(ws);
  else if (S.dnav === 'pubs') main = dashPubs(ws);
  else if (S.dnav === 'int') main = dashInt(ws);
  else if (S.dnav === 'ref') main = dashRef(ws);
  else main = dashFact(ws);
  var foc = document.activeElement && document.activeElement.id === 'buscar';
  $('#vDash').innerHTML = '<div class="dash"><nav class="d-side" aria-label="Dashboard">' + side + '</nav><div class="d-main">' + main + '</div></div>';
  if (foc) { var b = $('#buscar'); b.focus(); b.setSelectionRange(b.value.length, b.value.length); }
}
function dashLeads(ws) {
  var all = leadsWS();
  var withTel = all.filter(function (l) { return l.tel; }).length;
  var avg = all.length ? Math.round(all.reduce(function (a, l) { return a + l.score; }, 0) / all.length) : 0;
  var ses = all.filter(function (l) { return l.at >= 0 && l.conv && l.conv !== 'c1'; }).length;
  var kp = '<div class="kpis">' +
    '<div class="kpi"><small>' + t('kTotal') + '</small><b>' + all.length + '</b><em>' + (ses ? t('kTotalSub', { n: ses }) : '&nbsp;') + '</em></div>' +
    '<div class="kpi"><small>' + t('kTel') + '</small><b>' + (all.length ? Math.round(withTel * 100 / all.length) : 0) + ' %</b><em>&nbsp;</em></div>' +
    '<div class="kpi"><small>' + t('kScore') + '</small><b>' + avg + '</b><em style="color:' + nivelCol(avg) + '">' + t(nivel(avg)) + '</em></div>' +
    '<div class="kpi"><small>' + t('kResp') + '</small><b>' + ws.resp + ' s</b><em>' + t('kRespSub') + '</em></div></div>';
  var sts = ['ALL', 'NEW', 'CONTACTED', 'FOLLOWUP', 'SOLD', 'DISCARDED'];
  var chips = sts.map(function (s) {
    var n = s === 'ALL' ? all.length : all.filter(function (l) { return l.st === s; }).length;
    return '<button type="button" class="chip" data-act="dfil" data-s="' + s + '" aria-pressed="' + (S.dfil === s) + '">' + (s === 'ALL' ? t('todos') : t(s)) + '<span>' + n + '</span></button>';
  }).join('');
  return '<div class="d-hd"><div><h2>' + t('nLeads') + '</h2><p>' + t('leadsSub', { n: all.length, ws: esc(wsName(ws)) }) + '</p></div><button type="button" class="btn" data-act="export">' + t('exportar') + '</button></div>' +
    kp + '<div class="filt">' + chips + '<input type="search" class="buscar" id="buscar" placeholder="' + esc(t('buscar')) + '" aria-label="' + esc(t('buscar')) + '" value="' + esc(S.q) + '"></div>' +
    '<div id="tablaW">' + tablaLeads() + '</div>' +
    '<p class="iso">' + t('iso', { code: '<code>workspaceId = "' + ws.slug + '"</code>' }) + '</p>';
}
function tablaLeads() {
  var q = S.q.trim().toLowerCase();
  var rows = leadsWS().filter(function (l) {
    if (S.dfil !== 'ALL' && l.st !== S.dfil) return false;
    if (q && (l.name + ' ' + l.city + ' ' + l.tel).toLowerCase().indexOf(q) < 0) return false;
    return true;
  }).sort(function (a, b) { return b.at - a.at; });
  if (!rows.length) return '<div class="vacio"><b>' + t('vacioT') + '</b>' + t('vacio') + '</div>';
  return '<table class="tabla"><thead><tr><th>' + t('thComprador') + '</th><th>' + t('thTel') + '</th><th>' + t('thPub') + '</th><th>' + t('thScore') + '</th><th>' + t('thEstado') + '</th><th>' + t('thRecibido') + '</th></tr></thead><tbody>' +
    rows.map(function (l) {
      return '<tr data-act="lead" data-id="' + l.id + '" tabindex="0"' + (l.fresh ? ' class="nuevo"' : '') + '>' +
        '<td class="t-n"><b>' + esc(l.name) + '</b><small>' + esc(l.city) + '</small></td>' +
        '<td class="mono c-tel">' + (l.tel ? esc(l.tel) : '—') + '</td>' +
        '<td class="c-pub">' + esc(lstName(l.lst)) + '</td>' +
        '<td class="c-sc"><div class="sc"><div class="score-bar"><i style="transform:scaleX(' + (l.score / 100) + ');background:' + nivelCol(l.score) + '"></i></div><b>' + l.score + '</b></div></td>' +
        '<td class="c-est"><span class="est ' + l.st + '">' + t(l.st) + '</span></td>' +
        '<td class="c-fecha mono">' + hora(l.at) + '</td></tr>';
    }).join('') + '</tbody></table>';
}
function dashAgente(ws) {
  var e = S.ext;
  var lgTxt = e.idioma === 'auto' ? t('lgAuto') : t(e.idioma === 'en' ? 'lgEn' : 'lgEs');
  return '<div class="d-hd"><div><h2>' + t('agT') + '</h2><p>' + t('agSub') + '</p></div></div>' +
    '<div class="grid2"><div class="card"><h3>' + t('agPrompt') + '</h3><pre class="prompt">' + esc(t('agTexto', { ws: wsName(ws), tono: t(e.tono).toLowerCase(), lg: lgTxt })) + '</pre></div>' +
    '<div style="display:flex;flex-direction:column;gap:12px"><div class="card"><h3>' + t('agQual') + '</h3><p style="margin:0;line-height:1.9">1. ' + t('agQ1') + '<br>2. ' + t('agQ2') + '<br>3. ' + t('agQ3') + '</p></div>' +
    '<div class="card"><h3>' + t('agReglas') + '</h3><p style="margin:0;line-height:1.9">' + [t('agR1'), t('agR2'), t('agR3'), t('agR4', { a: Math.min(e.dmin, e.dmax), b: Math.max(e.dmin, e.dmax) })].join('<br>') + '</p></div></div></div>';
}
function dashPubs(ws) {
  return '<div class="d-hd"><div><h2>' + t('pubT') + '</h2><p>' + t('pubSub') + '</p></div></div><div class="grid2">' +
    ws.lst.map(function (id) {
      var l = LST[id];
      var ses = S.convs.filter(function (c) { return c.lst === id && ws.id === 'w1' && c.id !== 'c1'; }).length;
      var nl = S.leads.filter(function (x) { return x.lst === id && x.ws === ws.id; }).length;
      return '<div class="card pub"><span class="conv-tn">' + tn(id) + '</span><div><b>' + esc(l[L]) + '</b><small>' + fmtUSD(l.price) + ' · <span style="color:#6BE3B8">' + t('pubActiva') + '</span></small>' +
        '<div class="pub-st"><span><b>' + (l.msgs + ses) + '</b> ' + t('pubMsgs') + '</span><span><b>' + nl + '</b> ' + t('pubLeads') + '</span></div></div></div>';
    }).join('') + '</div>';
}
function dashInt(ws) {
  var it = function (ic, bg, tit, sub, right) {
    return '<div class="card int"><span class="int-ic" style="background:' + bg + '">' + ic + '</span><div style="flex:1"><b>' + tit + '</b><p>' + sub + '</p></div>' + right + '</div>';
  };
  var ok = '<span class="est SOLD">' + t('conectado') + '</span>';
  return '<div class="d-hd"><div><h2>' + t('intT') + '</h2><p>' + t('intSub') + '</p></div></div><div style="display:flex;flex-direction:column;gap:10px">' +
    it(I.msg, 'rgba(37,211,102,.12)', t('intWA'), t('intWASub') + ' <span class="mono">+1 (305) 555-0100</span>', ok) +
    it(I.ext, 'rgba(78,168,255,.12)', t('intExt'), t('intExtSub') + ' <span class="mono">' + esc(ws.tok) + '</span>', ok) +
    it(I.sheet, 'rgba(34,195,142,.12)', t('intSheets'), t('intSheetsSub'), '<button type="button" class="btn' + (S.sheets ? '' : ' pri') + '" data-act="sheets">' + t(S.sheets ? 'desconectar' : 'conectar') + '</button>') +
    '</div>';
}
function dashRef(ws) {
  return '<div class="d-hd"><div><h2>' + t('refT') + '</h2><p>' + t('refSub') + '</p></div></div><div class="grid2">' +
    '<div class="card"><h3>' + t('refCod') + '</h3><div class="tok"><code style="font-size:15px">' + (ws.id === 'w1' ? 'PLAZA-7Q2C' : 'PLAZA-K81D') + '</code><button type="button" class="btn" data-act="copiar">' + t('copiar') + '</button></div></div>' +
    '<div class="card"><div class="st-grid" style="grid-template-columns:1fr 1fr"><div class="st"><b>' + (ws.id === 'w1' ? 4 : 1) + '</b><small>' + t('refInv') + '</small></div><div class="st"><b>' + (ws.id === 'w1' ? 2 : 0) + '</b><small>' + t('refAct') + '</small></div></div></div></div>';
}
function dashFact(ws) {
  var row = function (a, b) { return '<dt>' + a + '</dt><dd>' + b + '</dd>'; };
  return '<div class="d-hd"><div><h2>' + t('factT') + '</h2><p>' + t('factSub') + '</p></div><button type="button" class="btn" data-act="plan">' + t('factCambiar') + '</button></div>' +
    '<div class="card"><dl class="dl">' + row(t('factPlan'), '<b>' + ws.plan + '</b>') + row(t('factEstado'), '<span class="est ' + (ws.sub === 'ACTIVE' ? 'SOLD' : 'FOLLOWUP') + '">' + t(ws.sub) + '</span>' + (ws.sub === 'TRIAL' ? ' · ' + t('planTrial', { d: ws.dias }) : '')) +
    row(t('factProx'), ws.sub === 'ACTIVE' ? (L === 'en' ? 'Jan 6, 2027' : '6/1/2027') : (L === 'en' ? 'Dec 24, 2026' : '24/12/2026')) + row(t('factUso'), String(ws.uso + (ws.id === 'w1' ? S.st.resp : 0))) + '</dl></div>';
}

/* drawer de lead */
function abrirLead(id) {
  var l = null; S.leads.forEach(function (x) { if (x.id === id) l = x; });
  if (!l) return;
  l.fresh = 0;
  var c = l.conv ? getConv(l.conv) : null;
  var msgs = [];
  if (c) c.msgs.forEach(function (m) { if (m.f === 'b') msgs.push(msgText(c, m)); });
  else if (l.raw) msgs = l.raw[L];
  var ws = null; WS.forEach(function (w) { if (w.id === l.ws) ws = w; });
  var sts = ['NEW', 'CONTACTED', 'FOLLOWUP', 'SOLD', 'DISCARDED'];
  $('#drawerBox').setAttribute('aria-label', l.name);
  $('#drawerBox').innerHTML = '<div class="dr-h"><div><h3>' + esc(l.name) + '</h3><small>' + esc(l.city) + ' · ' + esc(lstName(l.lst)) + '</small></div><button type="button" class="x" data-act="cerrarDrawer" aria-label="' + esc(t('cerrar')) + '">×</button></div>' +
    '<div><h3 class="mini">' + t('drEstado') + '</h3><div class="est-sel">' + sts.map(function (s) {
      return '<button type="button" class="' + (l.st === s ? 'est ' + s : '') + '" data-act="setEst" data-id="' + l.id + '" data-s="' + s + '" aria-pressed="' + (l.st === s) + '">' + t(s) + '</button>';
    }).join('') + '</div></div>' +
    '<dl class="dl">' +
      '<dt>' + t('telefono') + '</dt><dd class="mono">' + (l.tel ? esc(l.tel) : t('sinTel')) + '</dd>' +
      '<dt>' + t('score') + '</dt><dd><div class="sc"><div class="score-bar" style="max-width:140px"><i style="transform:scaleX(' + (l.score / 100) + ');background:' + nivelCol(l.score) + '"></i></div><b style="color:' + nivelCol(l.score) + '">' + l.score + ' · ' + t(nivel(l.score)) + '</b></div></dd>' +
      '<dt>' + t('drRecibido') + '</dt><dd>' + hora(l.at) + '</dd>' +
      '<dt>' + t('drWs') + '</dt><dd>' + esc(wsName(ws)) + '</dd>' +
      '<dt>' + t('drKey') + '</dt><dd class="mono">' + esc(l.key) + '</dd>' +
    '</dl>' +
    '<div><h3 class="mini">' + t('drMsg') + '</h3><div class="raw">' + msgs.map(function (m) { return '<p>' + esc(m) + '</p>'; }).join('') + '</div></div>' +
    '<div style="display:flex;gap:8px;flex-wrap:wrap">' + (l.tel ? '<button type="button" class="btn pri" data-act="abrirWA" data-tel="' + esc(l.tel) + '">' + I.msg + t('drAbrirWA') + '</button>' : '') +
    (c ? '<button type="button" class="btn" data-act="verConv" data-id="' + c.id + '">' + t('drVerConv') + '</button>' : '') + '</div>';
  $('#drawer').hidden = false;
  var x = $('#drawerBox .x'); if (x) x.focus();
}
function cerrarDrawer() { $('#drawer').hidden = true; }

/* ---------- UI global ---------- */
function toast(msg) {
  var box = $('#toasts');
  var el = document.createElement('div');
  el.className = 'toast'; el.textContent = msg;
  box.appendChild(el);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(function () { el.remove(); }, 3200);
}
function modalReset() {
  var m = document.createElement('div');
  m.className = 'modal';
  m.innerHTML = '<div class="modal-bg" data-m="no"></div><div class="modal-box" role="alertdialog" aria-modal="true" aria-labelledby="mT"><h3 id="mT">' + t('confirmT') + '</h3><p>' + t('confirmReset') + '</p><div class="modal-a"><button type="button" class="btn" data-m="no">' + t('cancelar') + '</button><button type="button" class="btn pri" data-m="si">' + t('si') + '</button></div></div>';
  document.body.appendChild(m);
  m.querySelector('[data-m=si]').focus();
  m.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-m]'); if (!b) return;
    if (b.getAttribute('data-m') === 'si') {
      try { localStorage.removeItem(KEY); } catch (e) { /* nada */ }
      S = init();
      $('#waStack').innerHTML = '';
      cerrarDrawer();
      renderAll(); save();
      toast(t('resetOk'));
    }
    m.remove();
  });
}
function setLang(l) {
  L = l;
  try { localStorage.setItem('demo-marketasist-lang', l); } catch (e) { /* nada */ }
  try { var u = new URL(location.href); u.searchParams.set('lang', l); history.replaceState(null, '', u.toString()); } catch (e) { /* file:// u otros */ }
  $('#waStack').innerHTML = '';
  renderAll();
  if (!$('#drawer').hidden) cerrarDrawer();
}

document.addEventListener('click', function (ev) {
  var b = ev.target.closest('[data-act]');
  if (!b) return;
  var a = b.getAttribute('data-act');
  switch (a) {
    case 'lang': setLang(b.getAttribute('data-l')); break;
    case 'reset': modalReset(); break;
    case 'view':
      S.view = b.getAttribute('data-v');
      renderAll(); break;
    case 'speed':
      S.speed = +b.getAttribute('data-s');
      document.querySelectorAll('[data-act=speed]').forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-s') === S.speed)); });
      renderClock(); break;
    case 'nuevo': {
      var spec = S.queue.length ? S.queue.shift() : EXTRA[(S.extraI++) % EXTRA.length];
      if (P[spec.pk].bot) spec = EXTRA[(S.extraI++) % EXTRA.length];
      var c = arrive(spec);
      S.nextIn = 17000;
      S.active = c.id; thr.id = null; D.thread = 1;
      if (mqMobile.matches) { S.pane = 'thread'; $('#bBody').setAttribute('data-pane', 'thread'); D.tabs = 1; }
      flush(); break;
    }
    case 'bot': {
      S.queue = S.queue.filter(function (q) { return q.pk !== 'bot'; });
      var cb = arrive({ pk: 'bot', who: { bi: (S.botI++) % BOTS.length } });
      S.active = cb.id; thr.id = null; D.thread = 1;
      if (mqMobile.matches) { S.pane = 'thread'; $('#bBody').setAttribute('data-pane', 'thread'); D.tabs = 1; }
      flush(); break;
    }
    case 'filtro': S.filtro = b.getAttribute('data-f'); renderInbox(); break;
    case 'abrir':
      S.active = b.getAttribute('data-id');
      if (mqMobile.matches) { S.pane = 'thread'; $('#bBody').setAttribute('data-pane', 'thread'); }
      var cc = getConv(S.active); if (cc) cc.un = 0;
      updThread(); renderInbox(); renderTabs(); break;
    case 'pane':
      S.pane = b.getAttribute('data-p');
      $('#bBody').setAttribute('data-pane', S.pane);
      var ca = getConv(S.active); if (ca && S.pane === 'thread') { ca.un = 0; renderInbox(); }
      renderTabs();
      if (S.pane === 'thread') { var bx = $('#msgs'); if (bx) bx.scrollTop = bx.scrollHeight; }
      break;
    case 'verVendedor': toast(t('verVendedorT')); break;
    case 'toggle':
      S.ext.on = !S.ext.on;
      log('guard', S.ext.on ? 'logOn' : 'logOff');
      if (S.ext.on) S.convs.forEach(function (c) { if (c.ph === 'held') programarRespuesta(c); });
      renderExt(); updComp(); renderInbox();
      toast(t(S.ext.on ? 'toastOn' : 'toastOff'));
      break;
    case 'set': {
      var k = b.getAttribute('data-k'), v = b.getAttribute('data-v');
      S.ext[k] = v;
      log('ia', 'logSet', { what: t(k).toLowerCase() + ' → ' + t(v).toLowerCase() });
      b.parentNode.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      break;
    }
    case 'dnav': S.dnav = b.getAttribute('data-n'); renderDash(); break;
    case 'dfil': S.dfil = b.getAttribute('data-s'); renderDash(); break;
    case 'lead': abrirLead(b.getAttribute('data-id')); break;
    case 'cerrarDrawer': cerrarDrawer(); break;
    case 'setEst': {
      var id = b.getAttribute('data-id'), s = b.getAttribute('data-s');
      S.leads.forEach(function (x) { if (x.id === id) x.st = s; });
      abrirLead(id); renderDash();
      toast(t('toastEstado', { e: t(s) }));
      break;
    }
    case 'abrirWA': toast(t('toastWA', { tel: b.getAttribute('data-tel') })); break;
    case 'verConv':
      cerrarDrawer();
      S.view = 'market'; S.active = b.getAttribute('data-id'); S.pane = 'thread';
      renderAll(); break;
    case 'export': toast(t('exportOk', { n: leadsWS().length })); break;
    case 'sheets': S.sheets = !S.sheets; renderDash(); toast(t(S.sheets ? 'toastConn' : 'toastDesc')); break;
    case 'copiar': toast(t('toastCopia')); break;
    case 'plan': toast(t('toastPlan')); break;
  }
  sucio = true;
});
document.addEventListener('keydown', function (ev) {
  if (ev.key === 'Escape') {
    var m = document.querySelector('.modal'); if (m) { m.remove(); return; }
    if (!$('#drawer').hidden) cerrarDrawer();
  }
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('tr[data-act=lead]')) {
    ev.preventDefault(); abrirLead(ev.target.getAttribute('data-id'));
  }
});
document.addEventListener('input', function (ev) {
  var el = ev.target;
  if (el.id === 'dmin' || el.id === 'dmax') {
    var v = +el.value;
    S.ext[el.id] = v;
    if (el.id === 'dmin' && S.ext.dmax < v) { S.ext.dmax = v; $('#dmax').value = v; }
    if (el.id === 'dmax' && S.ext.dmin > v) { S.ext.dmin = v; $('#dmin').value = v; }
    $('#dminV').textContent = S.ext.dmin + ' s';
    $('#dmaxV').textContent = S.ext.dmax + ' s';
    sucio = true;
  } else if (el.id === 'buscar') {
    S.q = el.value;
    $('#tablaW').innerHTML = tablaLeads();
    sucio = true;
  }
});
document.addEventListener('change', function (ev) {
  var el = ev.target;
  if (el.id === 'dmin' || el.id === 'dmax') log('delay', 'logSet', { what: t('delays').toLowerCase() + ' ' + S.ext.dmin + '–' + S.ext.dmax + ' s' }), flush();
  if (el.id === 'wsSel') { S.ws = el.value; S.dfil = 'ALL'; S.q = ''; renderDash(); sucio = true; }
});
mqMobile.addEventListener && mqMobile.addEventListener('change', function () { renderAll(); });

renderAll();
setInterval(tick, 100);
setInterval(function () { if (sucio) { save(); sucio = false; } }, 1000);
})();
