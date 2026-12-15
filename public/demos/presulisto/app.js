/* PresuListo — demo recreada (estática). La voz, la IA, la cuota y las compras se simulan en el navegador. */
(() => {
'use strict';
const KEY = 'demo-presulisto-estado';
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const HOY = Date.parse('2026-12-15T10:00:00');
const DIA = 86400000;
const LIMITE = 5;

/* ------------------------------------------------------------------ textos */
const T = {
  es: {
    sello: 'Demo recreada · datos de ejemplo', reset: 'Reiniciar demo', resetOk: 'Demo reiniciada', confirmReset: '¿Reiniciar la demo? Se borran los presupuestos, cobros y gastos que cargaste.', si: 'Reiniciar', cancelar: 'Cancelar',
    tabNuevo: 'Nuevo', tabHist: 'Historial', tabNeg: 'Negocio',
    negocio: 'Plomería Del Sur', cobradoMes: 'Cobrado este mes', porCobrar: 'Por cobrar', contactar: '{n} clientes para contactar',
    dictaTxt: 'Dictá tu trabajo y generá un presupuesto al instante.', tocaGrabar: 'Tocá para dictar', grabando: 'Grabando {t} · Tocá para terminar',
    quedan: 'Te quedan {n} de {l} presupuestos gratis este mes', proIlim: 'Plan PRO ilimitado ✨', ejemplo: 'Ej: "cambio de canilla para Juan, 45 mil pesos, el lunes a las 10"',
    escribir: 'Escribir el trabajo', escribirPh: 'Ej.: destapación de cocina para Marta Sosa, el jueves a las 9', armar: 'Armar presupuesto', ayudaTit: 'Cómo dictar', ayuda: 'Decí el cliente, el trabajo y, si querés, el día de la visita. La IA busca cada tarea en tu lista de precios y, si no está, estima con los precios típicos de tu rubro.',
    iaArmando: 'La IA está armando tu presupuesto…', iaPasos: ['Transcribiendo el audio', 'Buscando en tu lista de precios', 'Calculando totales y agenda'],
    listo: 'Presupuesto listo: revisalo antes de enviar', presuPara: 'Presupuesto para', borradorGuardado: 'Borrador guardado en el celular', visita: 'Visita agendada', hs: 'hs',
    tocaItem: 'Tocá un ítem para editar', agregarItem: 'Agregar ítem', impDesc: 'Impuestos y descuentos', agregar: 'Agregar', subtotal: 'Subtotal', totalFinal: 'Total final',
    ganEst: 'Tu ganancia estimada: {m} ({p} %)', deLista: 'Tu lista', estimado: 'Estimado IA', costo: 'Costo', iva: 'IVA', descuento: 'Descuento', recargo: 'Recargo',
    descartar: 'Descartar', guardar: 'Guardar', guardadoOk: 'Presupuesto guardado', descartado: 'Borrador descartado', verPdf: 'Vista previa del PDF',
    editarItem: 'Editar ítem', nuevoItem: 'Nuevo ítem', desc: 'Descripción', cant: 'Cant.', precio: 'Precio', eliminar: 'Eliminar', elegirLista: 'De tu lista de precios', itemLibre: 'Ítem libre',
    nombreCliente: 'Nombre del cliente', addAjuste: 'Agregar impuesto o descuento',
    cobros: 'Cobros', cobradoDe: 'Cobrado {a} de {b}', registrarCobro: 'Registrar cobro', monto: 'Monto', cobroOk: 'Cobro registrado en la caja', saldoPend: 'Saldo pendiente',
    estados: { borrador: 'Borrador', enviado: 'Enviado', aceptado: 'Aceptado', parcial: 'Cobro parcial', cobrado: 'Cobrado' },
    pdfTit: 'Vista previa', compartirWa: 'Compartir por WhatsApp', descargarPdf: 'Descargar PDF', pdfDemo: 'En la demo el PDF no se descarga.', pdfPie: 'Presupuesto válido por 15 días · Hecho con PresuListo',
    waMsg: 'Hola {c}, te paso el presupuesto del trabajo. Cualquier duda me escribís. ¡Gracias!', enviar: 'Enviar', enviadoOk: 'Enviado por WhatsApp (simulado)', enLinea: 'en línea', pagina: '1 página · PDF',
    hist: 'Historial', fTodos: 'Todos', fPend: 'Por cobrar', fCob: 'Cobrados', fBorr: 'Borradores', sinPresu: 'No hay presupuestos con este filtro.', debe: 'debe {m}',
    miNegocio: 'Mi Negocio', ganReal: 'Ganancia real del mes', ganDet: 'Cobrado {a} · materiales {b} · gastos {c}',
    caja: 'Caja', cajaSub: 'Ingresos y gastos del mes', asesor: 'Asesor IA', asesorSub: 'Responde con tus números', precios: 'Lista de precios', preciosSub: '{n} trabajos cargados', plan: 'Plan', planGratis: 'Gratis · {u}/{l} este mes', planPro: 'PRO activo',
    mes: 'Diciembre de 2026', ingresos: 'Ingresos', egresos: 'Egresos', saldoMes: 'Saldo del mes', incluyeFijos: 'Incluye {m} de gastos fijos', ultMeses: 'Últimos 6 meses',
    registrarGasto: 'Registrar gasto', concepto: 'Concepto', categoria: 'Categoría', gastoOk: 'Gasto registrado', borrarGasto: 'Borrar gasto', cobro: 'Cobro', exportar: 'Exportar', exportDemo: 'En la demo no se genera el Excel.',
    cats: { mat: 'Materiales', ayu: 'Ayudantes y sueldos', mov: 'Movilidad', fijo: 'Gastos fijos', otro: 'Otros' },
    meses: ['Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'],
    asesorVacio: '¿En qué te ayudo hoy?', asesorVacioSub: 'Elegí una pregunta o escribí la tuya.', preguntaPh: 'Preguntale a tu asesor…',
    sugs: ['¿Cuánto gané este mes?', '¿Qué trabajo me deja más?', '¿Quién me debe plata?', '¿Cuánto cobro la hora?'],
    analizando: 'Analizando tus números…',
    preciosAyuda: 'La IA usa estos precios cuando dictás. Lo que no está acá, lo estima.', nuevoPrecio: 'Agregar trabajo', precioOk: 'Lista de precios actualizada',
    proTit: 'PresuListo <em>PRO</em>', proSub: 'Para los que presupuestan todos los días.', limiteTit: 'Llegaste al límite del plan gratis', limiteTxt: 'Usaste {u} de {l} presupuestos de diciembre. Se renueva el 1/1.',
    benef: ['Presupuestos ilimitados por voz', 'Asesor IA con los números de tu negocio', 'PDF con tu logo y sin marca de agua', 'Caja, cobros y exportación a Excel', 'Agenda de visitas y recordatorios'],
    mensual: 'Mensual', anual: 'Anual', mejor: 'Mejor valor ⭐', precioM: '$ 6.900 / mes', precioA: '$ 59.900 / año · 2 meses gratis', probar: 'Probar 7 días gratis', legal: 'Sin tarjeta. Al terminar seguís con el plan gratis.', restaurar: 'Restaurar compras',
    validando: 'Validando la compra en el servidor…', proOk: '¡Listo! PRO activado', yaPro: 'Ya sos PRO', yaProTxt: 'Presupuestos ilimitados y asesor IA activados.', volverGratis: 'Volver al plan gratis (demo)', volverGratisOk: 'Plan gratis: 5 presupuestos por mes',
    recPres: 'Probá la demo', recs: ['Dictar un presupuesto', 'Editar ítems e impuestos', 'PDF y WhatsApp', 'Cobros y caja', 'Asesor IA', 'Pantalla PRO'],
    ladoTit: 'Dictás el trabajo. <em>El presupuesto sale solo.</em>', ladoTxt: 'App móvil para plomeros, electricistas y gente de oficios. Esta demo recrea los flujos de la app publicada.',
    detras: 'Detrás de escena', detrasVacio: 'Acá aparece lo que haría el backend: transcripción, modelo elegido por tarea, cuota validada en el servidor y compras.',
    hace: 'hace {n} días', hoy: 'hoy', clientePorDefecto: 'Cliente nuevo',
  },
  en: {
    sello: 'Recreated demo · sample data', reset: 'Reset demo', resetOk: 'Demo reset', confirmReset: 'Reset the demo? Quotes, payments and expenses you added will be removed.', si: 'Reset', cancelar: 'Cancel',
    tabNuevo: 'New', tabHist: 'History', tabNeg: 'Business',
    negocio: 'Southside Plumbing', cobradoMes: 'Collected this month', porCobrar: 'Outstanding', contactar: '{n} clients to follow up',
    dictaTxt: 'Dictate the job and get a quote instantly.', tocaGrabar: 'Tap to dictate', grabando: 'Recording {t} · Tap to finish',
    quedan: '{n} of {l} free quotes left this month', proIlim: 'Unlimited PRO plan ✨', ejemplo: 'E.g. "replace a faucet for John, 45 dollars, Monday at 10"',
    escribir: 'Type the job', escribirPh: 'E.g. kitchen drain unclog for Marta Sosa, Thursday at 9', armar: 'Build quote', ayudaTit: 'How to dictate', ayuda: 'Say the client, the job and, if you want, the visit day. AI looks up each task in your price list and, if it is not there, estimates with typical prices for your trade.',
    iaArmando: 'AI is building your quote…', iaPasos: ['Transcribing audio', 'Looking up your price list', 'Calculating totals and schedule'],
    listo: 'Quote ready: review it before sending', presuPara: 'Quote for', borradorGuardado: 'Draft saved on your phone', visita: 'Visit scheduled', hs: '',
    tocaItem: 'Tap an item to edit', agregarItem: 'Add item', impDesc: 'Taxes and discounts', agregar: 'Add', subtotal: 'Subtotal', totalFinal: 'Final total',
    ganEst: 'Your estimated profit: {m} ({p}%)', deLista: 'Your list', estimado: 'AI estimate', costo: 'Cost', iva: 'Sales tax', descuento: 'Discount', recargo: 'Surcharge',
    descartar: 'Discard', guardar: 'Save', guardadoOk: 'Quote saved', descartado: 'Draft discarded', verPdf: 'PDF preview',
    editarItem: 'Edit item', nuevoItem: 'New item', desc: 'Description', cant: 'Qty', precio: 'Price', eliminar: 'Delete', elegirLista: 'From your price list', itemLibre: 'Custom item',
    nombreCliente: 'Client name', addAjuste: 'Add tax or discount',
    cobros: 'Payments', cobradoDe: 'Collected {a} of {b}', registrarCobro: 'Record payment', monto: 'Amount', cobroOk: 'Payment added to cash flow', saldoPend: 'Balance due',
    estados: { borrador: 'Draft', enviado: 'Sent', aceptado: 'Accepted', parcial: 'Partly paid', cobrado: 'Paid' },
    pdfTit: 'Preview', compartirWa: 'Share on WhatsApp', descargarPdf: 'Download PDF', pdfDemo: 'The PDF is not downloaded in the demo.', pdfPie: 'Quote valid for 15 days · Made with PresuListo',
    waMsg: 'Hi {c}, here is the quote for the job. Let me know if you have any questions. Thanks!', enviar: 'Send', enviadoOk: 'Sent on WhatsApp (simulated)', enLinea: 'online', pagina: '1 page · PDF',
    hist: 'History', fTodos: 'All', fPend: 'Outstanding', fCob: 'Paid', fBorr: 'Drafts', sinPresu: 'No quotes match this filter.', debe: 'owes {m}',
    miNegocio: 'My Business', ganReal: 'Real profit this month', ganDet: 'Collected {a} · materials {b} · expenses {c}',
    caja: 'Cash flow', cajaSub: 'Income and expenses', asesor: 'AI advisor', asesorSub: 'Answers with your numbers', precios: 'Price list', preciosSub: '{n} jobs saved', plan: 'Plan', planGratis: 'Free · {u}/{l} this month', planPro: 'PRO active',
    mes: 'December 2026', ingresos: 'Income', egresos: 'Expenses', saldoMes: 'Monthly balance', incluyeFijos: 'Includes {m} of fixed costs', ultMeses: 'Last 6 months',
    registrarGasto: 'Add expense', concepto: 'Concept', categoria: 'Category', gastoOk: 'Expense added', borrarGasto: 'Delete expense', cobro: 'Payment', exportar: 'Export', exportDemo: 'The spreadsheet is not generated in the demo.',
    cats: { mat: 'Materials', ayu: 'Helpers and wages', mov: 'Fuel and travel', fijo: 'Fixed costs', otro: 'Other' },
    meses: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    asesorVacio: 'How can I help today?', asesorVacioSub: 'Pick a question or type your own.', preguntaPh: 'Ask your advisor…',
    sugs: ['How much did I make this month?', 'Which job pays best?', 'Who owes me money?', 'What should my hourly rate be?'],
    analizando: 'Crunching your numbers…',
    preciosAyuda: 'AI uses these prices when you dictate. Anything missing gets estimated.', nuevoPrecio: 'Add job', precioOk: 'Price list updated',
    proTit: 'PresuListo <em>PRO</em>', proSub: 'For people who quote every day.', limiteTit: 'You reached the free plan limit', limiteTxt: 'You used {u} of {l} quotes in December. It resets on Jan 1.',
    benef: ['Unlimited voice quotes', 'AI advisor with your business numbers', 'PDF with your logo, no watermark', 'Cash flow, payments and Excel export', 'Visit schedule and reminders'],
    mensual: 'Monthly', anual: 'Yearly', mejor: 'Best value ⭐', precioM: '$4.99 / month', precioA: '$39.99 / year · 2 months free', probar: 'Try 7 days free', legal: 'No card needed. Afterwards you stay on the free plan.', restaurar: 'Restore purchases',
    validando: 'Validating the purchase on the server…', proOk: 'Done! PRO is active', yaPro: 'You are PRO', yaProTxt: 'Unlimited quotes and AI advisor enabled.', volverGratis: 'Back to free plan (demo)', volverGratisOk: 'Free plan: 5 quotes per month',
    recPres: 'Try the demo', recs: ['Dictate a quote', 'Edit items and taxes', 'PDF and WhatsApp', 'Payments and cash flow', 'AI advisor', 'PRO screen'],
    ladoTit: 'Dictate the job. <em>The quote writes itself.</em>', ladoTxt: 'Mobile app for plumbers, electricians and tradespeople. This demo recreates the flows of the published app.',
    detras: 'Behind the scenes', detrasVacio: 'Here you will see what the backend would do: transcription, model picked per task, server-side quota and purchases.',
    hace: '{n} days ago', hoy: 'today', clientePorDefecto: 'New client',
  },
};

/* ------------------------------------------------------------------ datos */
const P = (id, es, en, p, c, kw) => ({ id, d: { es, en }, p, c, kw });
const PRECIOS = [
  P('canilla', 'Cambio de canilla monocomando', 'Replace single-handle faucet', 45000, 22000, ['canilla', 'grifo', 'faucet']),
  P('flexible', 'Cambio de flexible', 'Replace flex hose', 18000, 10000, ['flexible', 'hose']),
  P('destape', 'Destapación con máquina', 'Drain unclog with machine', 60000, 15000, ['destap', 'unclog', 'drain']),
  P('camara', 'Revisión de cámara séptica', 'Septic chamber inspection', 35000, 8000, ['cámara', 'camara', 'septic']),
  P('visita', 'Visita técnica', 'Service call', 15000, 3000, ['visita', 'service call']),
  P('termo', 'Instalación de termotanque', 'Water heater installation', 120000, 40000, ['termotanque', 'water heater', 'calefón']),
  P('deposito', 'Cambio de depósito de inodoro', 'Replace toilet tank', 52000, 28000, ['depósito', 'deposito', 'inodoro', 'toilet']),
  P('hora', 'Hora de trabajo', 'Labor hour', 20000, 0, ['hora', 'hour']),
];
const it = (pid, q, extra) => { const x = PRECIOS.find((p) => p.id === pid); return { d: { ...x.d }, q, p: x.p, c: x.c, src: 'lista', ...extra }; };
const DICTADOS = [
  { es: 'Presupuesto para Juan Rivas: cambio de canilla monocomando y dos flexibles, la visita el lunes a las diez.', en: 'Quote for Juan Rivas: replace a single-handle faucet and two flex hoses, visit on Monday at ten.',
    cliente: 'Juan Rivas', visita: { es: 'Lunes 21/12', en: 'Monday 12/21', h: '10:00' }, items: () => [it('canilla', 1), it('flexible', 2)] },
  { es: 'Para Marta Sosa, destapación de la cocina con máquina y revisión de la cámara séptica, más la visita.', en: 'For Marta Sosa, kitchen drain unclog with machine and septic chamber inspection, plus the service call.',
    cliente: 'Marta Sosa', visita: null, items: () => [it('destape', 1), it('camara', 1), it('visita', 1)] },
  { es: 'Instalación de termotanque de ochenta litros para Diego Paz, con materiales, unas cincuenta lucas de materiales, el jueves a las nueve.', en: 'Install an 80-liter water heater for Diego Paz, with materials, about fifty dollars in materials, Thursday at nine.',
    cliente: 'Diego Paz', visita: { es: 'Jueves 17/12', en: 'Thursday 12/17', h: '09:00' }, items: () => [it('termo', 1), { d: { es: 'Materiales: termotanque 80 L, llaves y conexiones', en: 'Materials: 80 L heater, valves and fittings' }, q: 1, p: 50000, c: 44000, src: 'ia' }] },
];
function inicial(lang) {
  const pz = (id, cliente, dias, items, estado, cobros, ajustes = []) => ({ id, cliente, fecha: HOY - dias * DIA, items, ajustes, visita: null, estado, cobros: cobros.map(([d, m]) => ({ ts: HOY - d * DIA, m })), nuevo: false });
  return {
    v: 1, lang, pro: false, usados: 3, plan: 'anual', filtro: 'todos', dictIdx: 0, seq: 20,
    nav: { tab: 'nuevo', pila: [] },
    precios: PRECIOS.map(({ id, d, p, c }) => ({ id, d: { ...d }, p, c })),
    presus: [
      pz(11, 'Laura Gómez', 13, [it('termo', 1), it('flexible', 2)], 'cobrado', [[12, 156000]]),
      pz(12, 'Martín Sosa', 16, [it('destape', 1), it('camara', 1), it('visita', 1)], 'cobrado', [[14, 110000]]),
      pz(13, 'Ana López', 18, [it('canilla', 1), it('flexible', 2)], 'cobrado', [[17, 81000]]),
      pz(14, 'Carlos Ruiz', 6, [it('deposito', 1), it('hora', 2)], 'enviado', []),
      pz(15, 'Sofía Herrera', 9, [it('termo', 1), it('hora', 2), it('visita', 1)], 'parcial', [[8, 80000]], [{ t: 'desc', pct: 5 }]),
      pz(16, 'Pedro Díaz', 3, [it('destape', 1), it('visita', 1)], 'aceptado', []),
    ],
    gastos: [
      { id: 1, ts: HOY - 14 * DIA, d: { es: 'Corralón: caños y accesorios', en: 'Hardware store: pipes and fittings' }, cat: 'mat', m: 86000 },
      { id: 2, ts: HOY - 10 * DIA, d: { es: 'Ayudante instalación termotanque', en: 'Helper for heater install' }, cat: 'ayu', m: 40000 },
      { id: 3, ts: HOY - 5 * DIA, d: { es: 'Nafta camioneta', en: 'Van fuel' }, cat: 'mov', m: 42000 },
      { id: 4, ts: HOY - 14 * DIA, d: { es: 'Monotributo', en: 'Self-employed tax' }, cat: 'fijo', m: 38000, fijo: true },
      { id: 5, ts: HOY - 14 * DIA, d: { es: 'Seguro de la camioneta', en: 'Van insurance' }, cat: 'fijo', m: 70000, fijo: true },
      { id: 6, ts: HOY - 14 * DIA, d: { es: 'Plan del celular', en: 'Phone plan' }, cat: 'fijo', m: 17000, fijo: true },
    ],
    chat: [], eventos: [],
  };
}
const HIST6 = [[420000, 350000], [455000, 372000], [398000, 341000], [491000, 378000], [536000, 401000]]; // jul–nov (ingresos, egresos)

function langURL() { try { const l = new URLSearchParams(location.search).get('lang'); return l === 'en' || l === 'es' ? l : null; } catch { return null; } }
function cargar() {
  const lu = langURL(); let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch { s = null; }
  if (!s || s.v !== 1) s = inicial(lu || 'es');
  if (lu) s.lang = lu;
  return s;
}
let S = cargar();
const guardar = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privado */ } };
const t = (k, v) => { let s = T[S.lang][k] ?? T.es[k] ?? k; if (v && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); return s; };
const L = (o) => (o && typeof o === 'object' ? (o[S.lang] ?? o.es) : o);

/* dinero: se guarda en ARS; en inglés se muestra en USD a 1000:1 para que los números sean verosímiles */
const fmt = (ars) => S.lang === 'en'
  ? (ars < 0 ? '-' : '') + '$' + new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(ars) / 1000)
  : (ars < 0 ? '-' : '') + '$' + new Intl.NumberFormat('es-AR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(Math.abs(ars));
const aInput = (ars) => (S.lang === 'en' ? +(ars / 1000).toFixed(2) : ars);
const deInput = (v) => Math.round((parseFloat(String(v).replace(',', '.')) || 0) * (S.lang === 'en' ? 1000 : 1));
const fecha = (ts) => new Intl.DateTimeFormat(S.lang === 'en' ? 'en-US' : 'es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(ts);

/* cálculos */
const sub = (p) => p.items.reduce((a, i) => a + i.q * i.p, 0);
const costoItems = (p) => p.items.reduce((a, i) => a + i.q * i.c, 0);
function totales(p) {
  const s = sub(p); let neto = s; const filas = [];
  p.ajustes.filter((a) => a.t !== 'iva').forEach((a) => { const v = Math.round(s * a.pct / 100) * (a.t === 'desc' ? -1 : 1); neto += v; filas.push({ ...a, v }); });
  let total = neto;
  p.ajustes.filter((a) => a.t === 'iva').forEach((a) => { const v = Math.round(neto * a.pct / 100); total += v; filas.push({ ...a, v }); });
  const gan = neto - costoItems(p);
  return { s, neto, total, filas, gan, pct: neto ? Math.round((gan / neto) * 100) : 0 };
}
const cobrado = (p) => p.cobros.reduce((a, c) => a + c.m, 0);
const enMes = (ts) => { const d = new Date(ts); return d.getMonth() === 11 && d.getFullYear() === 2026; };
function numerosMes() {
  const ingresos = S.presus.reduce((a, p) => a + p.cobros.filter((c) => enMes(c.ts)).reduce((b, c) => b + c.m, 0), 0);
  const gastos = S.gastos.filter((g) => enMes(g.ts));
  const egresos = gastos.reduce((a, g) => a + g.m, 0);
  const fijos = gastos.filter((g) => g.fijo).reduce((a, g) => a + g.m, 0);
  const materiales = S.presus.filter((p) => p.cobros.some((c) => enMes(c.ts))).reduce((a, p) => a + Math.round(costoItems(p) * Math.min(1, cobrado(p) / Math.max(1, totales(p).total)) / 1000) * 1000, 0);
  const pendiente = S.presus.filter((p) => p.estado !== 'borrador').reduce((a, p) => a + Math.max(0, totales(p).total - cobrado(p)), 0);
  const deudores = S.presus.filter((p) => p.estado !== 'borrador' && totales(p).total - cobrado(p) > 0);
  return { ingresos, egresos, fijos, materiales, pendiente, deudores, ganancia: ingresos - materiales - (egresos - gastos.filter((g) => g.cat === 'mat').reduce((a, g) => a + g.m, 0)) };
}

/* ------------------------------------------------------------------ iconos */
const I = {
  mic: '<svg class="ico" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  nuevo: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
  hist: '<svg class="ico" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5M12 7v5l3 2"/></svg>',
  neg: '<svg class="ico" viewBox="0 0 24 24"><path d="M3 21h18M5 21V10l7-5 7 5v11"/><path d="M10 21v-6h4v6"/></svg>',
  cal: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
  user: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="10" r="3"/><path d="M6.5 18a6 6 0 0 1 11 0"/></svg>',
  ayuda: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17.5v.01"/></svg>',
  teclado: '<svg class="ico" viewBox="0 0 24 24"><circle cx="7" cy="6" r="1.3"/><circle cx="12" cy="6" r="1.3"/><circle cx="17" cy="6" r="1.3"/><circle cx="7" cy="11" r="1.3"/><circle cx="12" cy="11" r="1.3"/><circle cx="17" cy="11" r="1.3"/><circle cx="7" cy="16" r="1.3"/><circle cx="12" cy="16" r="1.3"/><circle cx="17" cy="16" r="1.3"/><circle cx="12" cy="21" r="1.3"/></svg>',
  campana: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>',
  fl: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>',
  atras: '<svg class="ico" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  lapiz: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  doc: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/></svg>',
  nube: '<svg class="ico" viewBox="0 0 24 24"><path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-.5 9z"/></svg>',
  mas: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></svg>',
  plus: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  ojo: '<svg class="ico" viewBox="0 0 24 24"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  check: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  checkc: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>',
  x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  wa: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 20l1.3-3.8A8 8 0 1 1 8 19z"/><path d="M9 9.5c.3 2 2.5 4.2 4.5 4.5l1-1.2 2 .8c-.2 1.2-1 1.9-2.2 1.9-3 0-6.3-3.3-6.3-6.3 0-1.2.7-2 1.9-2.2l.8 2z"/></svg>',
  bajar: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>',
  caja: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18M16 15h2"/></svg>',
  chispa: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
  lista: '<svg class="ico" viewBox="0 0 24 24"><path d="M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01"/></svg>',
  estrella: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>',
  abajo: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  arriba: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  tacho: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  enviar: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-2-6z"/></svg>',
  exportar: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 15V3M7 8l5-5 5 5M5 14v6h14v-6"/></svg>',
  reset: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 3v5.5h5.5"/></svg>',
};
const CLIPBOARD = '<svg viewBox="0 0 120 120" aria-hidden="true"><g transform="rotate(-14 60 60)"><rect x="24" y="18" width="66" height="88" rx="10" fill="#A06C56"/><rect x="31" y="26" width="52" height="74" rx="5" fill="#FBF1E0"/><rect x="45" y="12" width="24" height="14" rx="5" fill="#BDBDBD"/><path d="M40 44h30M40 54h24M40 64h28M40 74h18" stroke="#D2B48C" stroke-width="3.5" stroke-linecap="round"/><text x="40" y="40" font-family="Inter,sans-serif" font-weight="800" font-size="13" fill="#C9A36B">$$$</text></g><circle cx="86" cy="84" r="17" fill="#4CAF50"/><path d="M78 84l6 6 10-12" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

/* ------------------------------------------------------------------ util UI */
function toast(msg) {
  const el = document.createElement('div'); el.className = 'toast';
  el.innerHTML = I.checkc + '<span>' + esc(msg) + '</span>';
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('sale'); setTimeout(() => el.remove(), 320); }, 2600);
}
function hoja(html) {
  const l = $('#layer'); l.classList.add('on');
  l.innerHTML = `<div class="velo" data-act="cerrarHoja"></div><div class="hoja" role="dialog" aria-modal="true"><div class="asa"></div>${html}</div>`;
  setTimeout(() => { const f = l.querySelector('[data-foco]') || l.querySelector('input,button.btn'); f && f.focus(); }, 60);
}
function cerrarHoja() { const l = $('#layer'); l.classList.remove('on'); l.innerHTML = ''; }
function evento(tag, es, en) {
  S.eventos.push({ ts: Date.now(), tag, es, en }); if (S.eventos.length > 40) S.eventos.shift();
  guardar(); renderLados();
}

/* ------------------------------------------------------------------ navegación */
const pantalla = () => S.nav.pila[S.nav.pila.length - 1] || { s: S.nav.tab };
function ir(s, extra = {}) { S.nav.pila.push({ s, ...extra }); guardar(); render(true); }
function atras() { S.nav.pila.pop(); guardar(); render(true); }
function tab(k) { S.nav.tab = k; S.nav.pila = []; guardar(); render(true); }

/* ------------------------------------------------------------------ pantallas */
let rec = null; // estado transitorio del dictado

function vNuevo() {
  const n = numerosMes();
  const quedan = Math.max(0, LIMITE - S.usados);
  const grab = rec && rec.fase === 'grabando';
  const seg = grab ? Math.floor((Date.now() - rec.t0) / 1000) : 0;
  return `<div class="home aparece">
    <div class="top"><div class="marca"><h1>PresuListo</h1><small>${t('negocio')}</small></div><div style="display:flex;gap:8px"><button class="circ" data-act="tab" data-k="historial" aria-label="${esc(t('tabHist'))}">${I.cal}</button><button class="circ" data-act="tab" data-k="negocio" aria-label="${esc(t('tabNeg'))}">${I.user}</button></div></div>
    <div class="pad" style="padding-bottom:0"><div class="card"><div class="kpi2"><div><div class="lbl">${t('cobradoMes')}</div><div class="monto">${fmt(n.ingresos)}</div></div><div><div class="lbl">${t('porCobrar')}</div><div class="monto">${fmt(n.pendiente)}</div></div></div>
      <button class="aviso-link" data-act="tab" data-k="historial" data-f="pend">${I.campana}${t('contactar', { n: n.deudores.length })}<span class="fl">${I.fl}</span></button></div></div>
    ${grab ? `<div class="transcripcion" id="transc" aria-live="polite">${esc(rec.txt)}<span class="cur"></span></div>` : `<div class="ilus">${CLIPBOARD}</div><p class="home-txt">${t('dictaTxt')}</p>`}
    <div class="mic-zona">
      <div class="onda ${grab ? '' : 'quieta'}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
      <div class="mic-fila"><button class="mini" data-act="ayuda" aria-label="${esc(t('ayudaTit'))}">${I.ayuda}</button>
        <div class="mic-wrap">${grab ? '<span class="halo"></span>' : ''}<button class="mic ${grab ? 'rec' : ''}" data-act="mic" aria-label="${esc(grab ? t('grabando', { t: '' }) : t('tocaGrabar'))}">${grab ? '<i></i>' : I.mic}</button></div>
        <button class="mini" data-act="escribir" aria-label="${esc(t('escribir'))}">${I.teclado}</button></div>
      <div class="estado-mic" id="estadoMic">${grab ? t('grabando', { t: '0:' + String(seg).padStart(2, '0') }) : t('tocaGrabar')}</div>
      ${S.pro ? `<div class="cuota">${t('proIlim')}</div>` : `<button class="cuota" data-act="ir" data-s="pro" style="border:0;background:none">${t('quedan', { n: quedan, l: LIMITE })}<span class="barrita"><i style="transform:scaleX(${S.usados / LIMITE})"></i></span></button>`}
      <p class="ejemplo">${esc(t('ejemplo'))}</p>
    </div></div>`;
}

function vPresu(id) {
  const p = S.presus.find((x) => x.id === id); if (!p) return vNuevo();
  const tt = totales(p);
  const items = p.items.map((i, k) => `<button class="item ${p.anim ? 'nuevo' : ''}" style="animation-delay:${p.anim ? k * 90 : 0}ms" data-act="editItem" data-i="${k}"><div class="d"><b>${esc(L(i.d))}</b><span>${i.q} × ${fmt(i.p)} · ${t('costo')} ${fmt(i.c)}</span><span class="chip ${i.src}">${i.src === 'lista' ? t('deLista') : t('estimado')}</span></div><span class="t">${fmt(i.q * i.p)}</span></button>`).join('');
  const ajustes = tt.filas.map((a) => { const k = p.ajustes.findIndex((x) => x.t === a.t); return `<div class="ajuste"><span>${t(a.t === 'iva' ? 'iva' : a.t === 'desc' ? 'descuento' : 'recargo')}</span><input type="number" min="0" max="100" step="1" value="${a.pct}" data-aj="${k}" aria-label="%">%<b>${a.v >= 0 ? '+' : ''}${fmt(a.v)}</b><button class="x" data-act="quitarAj" data-k="${k}" aria-label="×">${I.x}</button></div>`; }).join('');
  const pend = tt.total - cobrado(p);
  return `<div class="aparece" style="min-height:100%;display:flex;flex-direction:column">
    <div class="hdr"><button class="atras" data-act="atras" aria-label="←">${I.atras}</button><h2>${t('presuPara')}</h2><span class="estado ${p.estado}">${t('estados')[p.estado]}</span></div>
    <div class="presu-cab"><div><button class="cliente" data-act="cliente">${esc(p.cliente)} ${I.lapiz}</button><div class="fecha">${fecha(p.fecha)}</div>${p.estado === 'borrador' ? `<div class="guardado">${I.nube}${t('borradorGuardado')}</div>` : ''}</div>
      <button class="pdf-btn" data-act="ir" data-s="pdf" data-id="${p.id}" aria-label="${esc(t('verPdf'))}">${I.doc}</button></div>
    ${p.visita ? `<div class="visita"><div><div class="lbl">${t('visita')}</div><b>${esc(L(p.visita))}</b><span>${p.visita.h} ${t('hs')}</span></div><div class="acc"><i style="background:#25A35A">${I.wa}</i><i style="background:#8D5D48">${I.cal}</i></div></div>` : ''}
    <div class="pad" style="flex:1">
      <div class="seccion"><h3>${t('tocaItem')}</h3></div>
      <div class="items">${items}<button class="agregar" data-act="addItem">${I.mas}${t('agregarItem')}</button></div>
      <div class="seccion"><h3>${t('impDesc')}</h3><button class="pill-btn" data-act="addAjuste">${I.plus}${t('agregar')}</button></div>
      <div class="sub"><span>${t('subtotal')}</span><b>${fmt(tt.s)}</b></div>${ajustes}
      <div class="total"><div><small>${t('totalFinal')}</small><b>${fmt(tt.total)}</b></div><small>${S.lang === 'en' ? 'USD' : 'ARS'}</small></div>
      <div class="ganancia">${I.chispa}${t('ganEst', { m: fmt(tt.gan), p: tt.pct })}</div>
      ${p.estado !== 'borrador' ? `<div class="seccion"><h3>${t('cobros')}</h3></div><div class="card cobro-card"><b>${t('cobradoDe', { a: fmt(cobrado(p)), b: fmt(tt.total) })}</b><div class="prog"><i style="transform:scaleX(${Math.min(1, cobrado(p) / Math.max(1, tt.total))})"></i></div>
        ${pend > 0 ? `<div style="display:flex;justify-content:space-between;align-items:center;gap:8px"><span style="color:var(--dim);font-size:13.5px">${t('saldoPend')}: <b>${fmt(pend)}</b></span><button class="btn btn-sec" style="padding:8px 12px;font-size:13.5px" data-act="cobro">${t('registrarCobro')}</button></div>` : ''}</div>` : ''}
    </div>
    <div class="barra-abajo"><button class="btn btn-sec" data-act="descartar">${p.nuevo ? t('descartar') : I.atras}</button><button class="ojo" data-act="ir" data-s="pdf" data-id="${p.id}" aria-label="${esc(t('verPdf'))}">${I.ojo}</button><button class="btn btn-pri" data-act="guardar">${t('guardar')} ${I.checkc}</button></div>
  </div>`;
}

function vPdf(id) {
  const p = S.presus.find((x) => x.id === id); const tt = totales(p);
  return `<div class="aparece"><div class="hdr"><button class="atras" data-act="atras" aria-label="←">${I.atras}</button><h2>${t('pdfTit')}</h2></div>
    <div class="papel"><div class="pp-cab"><div style="display:flex;gap:9px;align-items:center"><span class="logo">PDS</span><div><h4>${t('negocio')}</h4><span class="muted">${S.lang === 'en' ? 'Plumbing and gas · (555) 010-2477' : 'Plomería y gas · 11 5555-0123'}</span></div></div>
      <div style="text-align:right"><b>${S.lang === 'en' ? 'QUOTE' : 'PRESUPUESTO'} N.º ${String(p.id).padStart(4, '0')}</b><br><span class="muted">${fecha(p.fecha)}</span></div></div>
      <p style="margin-top:10px"><span class="muted">${S.lang === 'en' ? 'Client' : 'Cliente'}:</span> <b>${esc(p.cliente)}</b>${p.visita ? ` · <span class="muted">${t('visita')}:</span> ${esc(L(p.visita))} ${p.visita.h}` : ''}</p>
      <table><thead><tr><th>${t('desc')}</th><th class="r">${t('cant')}</th><th class="r">${t('precio')}</th><th class="r">Total</th></tr></thead><tbody>
      ${p.items.map((i) => `<tr><td>${esc(L(i.d))}</td><td class="r">${i.q}</td><td class="r">${fmt(i.p)}</td><td class="r">${fmt(i.q * i.p)}</td></tr>`).join('')}</tbody></table>
      <div style="display:grid;gap:3px;margin-top:8px;justify-items:end"><span>${t('subtotal')}: <b>${fmt(tt.s)}</b></span>${tt.filas.map((a) => `<span>${t(a.t === 'iva' ? 'iva' : a.t === 'desc' ? 'descuento' : 'recargo')} ${a.pct}%: <b>${fmt(a.v)}</b></span>`).join('')}</div>
      <div class="tot"><span>${t('totalFinal')}</span><span>${fmt(tt.total)}</span></div>
      <p class="pie">${t('pdfPie')}</p></div>
    <div class="acciones-pdf"><button class="btn btn-wa btn-full" data-act="wa">${I.wa}${t('compartirWa')}</button><button class="btn btn-sec btn-full" data-act="toastPdf">${I.bajar}${t('descargarPdf')}</button></div></div>`;
}

function estadoVis(p) { return p.estado === 'parcial' && cobrado(p) >= totales(p).total ? 'cobrado' : p.estado; }
function vHistorial() {
  const f = S.filtro;
  const lista = [...S.presus].sort((a, b) => b.fecha - a.fecha).filter((p) => {
    const pend = p.estado !== 'borrador' && totales(p).total - cobrado(p) > 0;
    return f === 'todos' || (f === 'pend' && pend) || (f === 'cob' && p.estado === 'cobrado') || (f === 'borr' && p.estado === 'borrador');
  });
  const segs = [['todos', t('fTodos')], ['pend', t('fPend')], ['cob', t('fCob')], ['borr', t('fBorr')]];
  return `<div class="aparece"><div class="top"><div class="marca"><h1>${t('hist')}</h1></div></div>
    <div class="pad"><div class="seg" role="tablist">${segs.map(([k, n]) => `<button role="tab" class="${f === k ? 'on' : ''}" data-act="filtro" data-k="${k}">${n}</button>`).join('')}</div>
    <div class="lista" style="margin-top:12px">${lista.length ? lista.map((p) => { const tt = totales(p); const pend = tt.total - cobrado(p); const ini = p.cliente.split(' ').map((x) => x[0]).join('').slice(0, 2);
      return `<button class="fila" data-act="ir" data-s="presu" data-id="${p.id}"><span class="av" style="background:var(--surface-alt);color:var(--primary-dark)">${esc(ini)}</span><div class="d"><b>${esc(p.cliente)}</b><span>${fecha(p.fecha)} · <span class="estado ${estadoVis(p)}">${t('estados')[estadoVis(p)]}</span></span></div><div class="m">${fmt(tt.total)}${p.estado !== 'borrador' && pend > 0 ? `<br><span style="font-size:12px;color:var(--accent)">${t('debe', { m: fmt(pend) })}</span>` : ''}</div></button>`; }).join('') : `<div class="vacio">${t('sinPresu')}</div>`}</div></div></div>`;
}

function vNegocio() {
  const n = numerosMes();
  const gastosNoMat = n.egresos - S.gastos.filter((g) => enMes(g.ts) && g.cat === 'mat').reduce((a, g) => a + g.m, 0);
  return `<div class="aparece"><div class="top"><div class="marca"><h1>${t('miNegocio')}</h1><small>${t('negocio')}</small></div></div>
    <div class="pad"><div class="oscura"><div class="lbl">${t('ganReal')}</div><div class="grande">${fmt(n.ganancia)}</div><small>${t('ganDet', { a: fmt(n.ingresos), b: fmt(n.materiales), c: fmt(gastosNoMat) })}</small></div>
    <div class="tiles">
      <button class="tile" data-act="ir" data-s="caja"><span class="ic">${I.caja}</span><b>${t('caja')}</b><span>${t('cajaSub')}</span></button>
      <button class="tile" data-act="ir" data-s="asesor"><span class="ic">${I.chispa}</span><b>${t('asesor')}</b><span>${t('asesorSub')}</span>${S.pro ? '' : '<span class="pro">PRO</span>'}</button>
      <button class="tile" data-act="ir" data-s="precios"><span class="ic">${I.lista}</span><b>${t('precios')}</b><span>${t('preciosSub', { n: S.precios.length })}</span></button>
      <button class="tile" data-act="ir" data-s="pro"><span class="ic">${I.estrella}</span><b>${t('plan')}</b><span>${S.pro ? t('planPro') : t('planGratis', { u: S.usados, l: LIMITE })}</span></button>
    </div></div></div>`;
}

function vCaja() {
  const n = numerosMes();
  const movs = [
    ...S.presus.flatMap((p) => p.cobros.filter((c) => enMes(c.ts)).map((c) => ({ ts: c.ts, d: `${t('cobro')}: ${p.cliente}`, cat: t('cobro'), m: c.m }))),
    ...S.gastos.filter((g) => enMes(g.ts)).map((g) => ({ ts: g.ts, d: L(g.d), cat: t('cats')[g.cat], m: -g.m, id: g.id })),
  ].sort((a, b) => b.ts - a.ts);
  const datos = [...HIST6, [n.ingresos, n.egresos]];
  const max = Math.max(...datos.flat()) * 1.1;
  const W = 320, H = 130, bw = 15;
  const barras = datos.map(([a, b], i) => { const x = 18 + i * 50; const ha = (a / max) * H, hb = (b / max) * H; return `<rect class="barra" x="${x}" y="${H - ha + 6}" width="${bw}" height="${ha}" rx="4" fill="#2E9A48" style="animation-delay:${i * 60}ms"/><rect class="barra" x="${x + bw + 3}" y="${H - hb + 6}" width="${bw}" height="${hb}" rx="4" fill="#E5484D" opacity=".85" style="animation-delay:${i * 60 + 30}ms"/><text x="${x + bw + 1.5}" y="${H + 22}" text-anchor="middle" font-size="11" font-weight="${i === 5 ? 700 : 500}" fill="${i === 5 ? '#5D4037' : '#A1887F'}">${t('meses')[i]}</text>`; }).join('');
  return `<div class="aparece"><div class="hdr"><button class="atras" data-act="atras" aria-label="←">${I.atras}</button><h2>${t('caja')}</h2><button class="pill-btn" data-act="exportar">${I.exportar}${t('exportar')}</button></div>
    <div class="pad"><div class="mes"><button disabled aria-label="‹">${I.atras}</button><span>${t('mes')}</span><button disabled aria-label="›">${I.fl}</button></div>
    <div class="kpi2"><div class="card"><div class="lbl">${t('ingresos')}</div><div class="monto pos">${fmt(n.ingresos)}</div></div><div class="card"><div class="lbl">${t('egresos')}</div><div class="monto neg">${fmt(n.egresos)}</div></div></div>
    <div class="oscura" style="margin-top:10px"><div class="lbl">${t('saldoMes')}</div><div class="grande">${fmt(n.ingresos - n.egresos)}</div><small>${t('incluyeFijos', { m: fmt(n.fijos) })}</small></div>
    <div class="grafico"><div class="lbl" style="margin-bottom:4px">${t('ultMeses')}</div><svg viewBox="0 0 ${W} ${H + 30}" role="img" aria-label="${esc(t('ultMeses'))}">${barras}</svg><div class="leyenda"><span><i style="background:#2E9A48"></i>${t('ingresos')}</span><span><i style="background:#E5484D"></i>${t('egresos')}</span></div></div>
    <button class="btn btn-pri btn-full" style="margin-top:12px" data-act="gasto">${I.plus}${t('registrarGasto')}</button>
    <div class="lista" style="margin-top:12px">${movs.map((m) => `<div class="fila"><span class="av" style="background:${m.m > 0 ? 'var(--green-bg)' : '#FDECEC'};color:${m.m > 0 ? 'var(--green-dark)' : 'var(--error)'}">${m.m > 0 ? I.abajo : I.arriba}</span><div class="d"><b>${esc(m.d)}</b><span>${fecha(m.ts)} · ${esc(m.cat)}</span></div><span class="m ${m.m > 0 ? 'pos' : 'neg'}">${m.m > 0 ? '+' : ''}${fmt(m.m)}</span>${m.id ? `<button class="x" style="border:0;background:none;color:#BCAAA4;display:grid" data-act="borrarGasto" data-id="${m.id}" aria-label="${esc(t('borrarGasto'))}">${I.tacho}</button>` : ''}</div>`).join('')}</div></div></div>`;
}

function vPrecios() {
  return `<div class="aparece"><div class="hdr"><button class="atras" data-act="atras" aria-label="←">${I.atras}</button><h2>${t('precios')}</h2></div>
    <div class="pad"><p style="color:var(--dim);font-size:14px;margin:6px 0 12px">${t('preciosAyuda')}</p>
    <div class="lista">${S.precios.map((p, k) => `<button class="fila" data-act="editPrecio" data-k="${k}"><div class="d"><b>${esc(L(p.d))}</b><span>${t('costo')} ${fmt(p.c)}</span></div><span class="m">${fmt(p.p)}</span></button>`).join('')}</div>
    <button class="agregar" style="margin-top:10px" data-act="editPrecio" data-k="-1">${I.mas}${t('nuevoPrecio')}</button></div></div>`;
}

let escribiendo = null;
function vAsesor() {
  const msgs = S.chat.map((m) => `<div class="msg ${m.yo ? 'yo' : 'ia'}">${m.yo ? esc(L(m.txt)) : L(m.txt)}</div>`).join('');
  return `<div class="aparece" style="min-height:100%;display:flex;flex-direction:column"><div class="hdr"><button class="atras" data-act="atras" aria-label="←">${I.atras}</button><h2>${t('asesor')}</h2></div>
    <div style="flex:1">${S.chat.length ? '' : `<div class="asesor-vacio"><div class="ic">${I.chispa}</div><h3>${t('asesorVacio')}</h3><p>${t('asesorVacioSub')}</p></div>`}
    <div class="chat" id="chat">${msgs}${escribiendo ? `<div class="msg ia" id="msgEscribe">${escribiendo.txt ? escribiendo.txt : `<span class="escribe"><i></i><i></i><i></i></span> ${t('analizando')}`}</div>` : ''}</div></div>
    <div class="composer"><div class="chips">${t('sugs').map((s, k) => `<button class="sug" data-act="preg" data-k="${k}" ${escribiendo ? 'disabled' : ''}>${esc(s)}</button>`).join('')}</div>
    <form id="formPreg"><input id="inPreg" placeholder="${esc(t('preguntaPh'))}" autocomplete="off" maxlength="140"><button class="enviar" aria-label="${esc(t('enviar'))}" ${escribiendo ? 'disabled' : ''}>${I.enviar}</button></form></div></div>`;
}

function vPro(motivo) {
  if (S.pro) return `<div class="pro-scr aparece"><button class="cerrar" data-act="atras" aria-label="×">${I.x}</button><div class="ya-pro"><div class="estrella">${I.estrella}</div><h2>${t('yaPro')}</h2><p style="color:#D7CCC8;margin-top:6px">${t('yaProTxt')}</p></div><ul class="benef">${t('benef').map((b) => `<li>${I.check}${esc(b)}</li>`).join('')}</ul><button class="btn btn-sec btn-full" data-act="volverGratis">${t('volverGratis')}</button></div>`;
  return `<div class="pro-scr aparece"><button class="cerrar" data-act="atras" aria-label="×">${I.x}</button>
    <h2>${t('proTit')}</h2><p style="color:#D7CCC8;margin-top:4px">${t('proSub')}</p>
    ${motivo === 'limite' || S.usados >= LIMITE ? `<div class="limite"><b>${t('limiteTit')}</b>${t('limiteTxt', { u: S.usados, l: LIMITE })}<div class="prog"><i style="transform:scaleX(1)"></i></div></div>` : `<div class="limite" style="background:rgba(255,213,79,.1);border-color:rgba(255,213,79,.4)">${t('quedan', { n: Math.max(0, LIMITE - S.usados), l: LIMITE })}<div class="prog"><i style="transform:scaleX(${S.usados / LIMITE});background:var(--gold)"></i></div></div>`}
    <ul class="benef">${t('benef').map((b) => `<li>${I.check}${esc(b)}</li>`).join('')}</ul>
    <div class="planes">${[['anual', t('anual'), t('precioA'), t('mejor')], ['mensual', t('mensual'), t('precioM'), '']].map(([k, n, pr, tag]) => `<button class="plan ${S.plan === k ? 'on' : ''}" data-act="plan" data-k="${k}" aria-pressed="${S.plan === k}"><div><b>${n}</b><small>${pr}</small></div>${tag ? `<span class="tag">${tag}</span>` : ''}</button>`).join('')}</div>
    <button class="btn btn-gold btn-full" style="margin-top:14px" data-act="comprar">${t('probar')}</button>
    <p class="legal">${t('legal')}</p><p class="legal"><button style="border:0;background:none;color:#D7CCC8;text-decoration:underline" data-act="restaurar">${t('restaurar')}</button></p></div>`;
}

/* ------------------------------------------------------------------ render */
function renderLados() {
  const l = $('#sideL'), r = $('#sideR');
  const cur = pantalla().s;
  const mapa = ['nuevo', 'presu', 'pdf', 'caja', 'asesor', 'pro'];
  l.innerHTML = `<h1>${t('ladoTit')}</h1><p>${t('ladoTxt')}</p><h4>${t('recPres')}</h4><div class="recorridos">${t('recs').map((x, i) => `<button data-act="rec" data-k="${i}" class="${mapa[i] === cur ? 'on' : ''}"><b>${i + 1}</b>${esc(x)}</button>`).join('')}</div>`;
  const ev = [...S.eventos].reverse().slice(0, 14);
  r.innerHTML = `<div class="detras"><h4>${t('detras')}</h4>${ev.length ? `<ul>${ev.map((e) => `<li><time>${new Date(e.ts).toTimeString().slice(0, 8)}</time><span class="tag ${e.tag}">${e.tag}</span><span>${esc(S.lang === 'en' ? e.en : e.es)}</span></li>`).join('')}</ul>` : `<p class="vacio">${t('detrasVacio')}</p>`}</div>`;
}
function render(scrollTop) {
  document.documentElement.lang = S.lang;
  $('#sello').textContent = t('sello');
  $('#btnReset').innerHTML = I.reset + '<span>' + t('reset') + '</span>';
  $('#btnReset').setAttribute('aria-label', t('reset'));
  $$('.lang button').forEach((b) => b.classList.toggle('on', b.dataset.l === S.lang));
  const pa = pantalla();
  let html = '';
  switch (pa.s) {
    case 'presu': html = vPresu(pa.id); break;
    case 'pdf': html = vPdf(pa.id); break;
    case 'historial': html = vHistorial(); break;
    case 'negocio': html = vNegocio(); break;
    case 'caja': html = vCaja(); break;
    case 'precios': html = vPrecios(); break;
    case 'asesor': html = vAsesor(); break;
    case 'pro': html = vPro(pa.motivo); break;
    default: html = vNuevo();
  }
  const v = $('#view'); const st = v.scrollTop;
  v.innerHTML = html;
  v.scrollTop = scrollTop ? 0 : st;
  const tabs = [['nuevo', I.nuevo, t('tabNuevo')], ['historial', I.hist, t('tabHist')], ['negocio', I.neg, t('tabNeg')]];
  const tb = $('#tabbar');
  tb.classList.toggle('oculta', ['presu', 'pdf', 'pro', 'asesor'].includes(pa.s));
  tb.innerHTML = tabs.map(([k, i, n]) => `<button data-act="tab" data-k="${k}" class="${S.nav.tab === k ? 'on' : ''}" ${S.nav.tab === k ? 'aria-current="page"' : ''}>${i}${n}</button>`).join('');
  if (pa.s === 'asesor') { const c = $('#view'); c.scrollTop = c.scrollHeight; }
  renderLados();
}

/* ------------------------------------------------------------------ dictado */
let recTimer = null, relojTimer = null;
function empezarDictado(textoLibre) {
  if (!S.pro && S.usados >= LIMITE) { evento('cuota', `checkQuota → ${S.usados}/${LIMITE} usados · rechazado (403)`, `checkQuota → ${S.usados}/${LIMITE} used · rejected (403)`); ir('pro', { motivo: 'limite' }); return; }
  const d = textoLibre ? null : DICTADOS[S.dictIdx % DICTADOS.length];
  const full = textoLibre || d[S.lang];
  if (textoLibre) { procesar(full, null); return; }
  rec = { fase: 'grabando', t0: Date.now(), txt: '', full, d };
  render();
  const palabras = full.split(' '); let k = 0;
  clearInterval(recTimer); clearInterval(relojTimer);
  relojTimer = setInterval(() => { const e = $('#estadoMic'); if (e && rec) e.textContent = t('grabando', { t: '0:' + String(Math.floor((Date.now() - rec.t0) / 1000)).padStart(2, '0') }); }, 500);
  recTimer = setInterval(() => {
    if (!rec) return clearInterval(recTimer);
    rec.txt = palabras.slice(0, ++k).join(' ');
    const tr = $('#transc'); if (tr) tr.innerHTML = esc(rec.txt) + '<span class="cur"></span>';
    if (k >= palabras.length) { clearInterval(recTimer); setTimeout(() => rec && rec.fase === 'grabando' && terminarDictado(), 700); }
  }, REDUCE ? 20 : 210);
}
function terminarDictado() {
  clearInterval(recTimer); clearInterval(relojTimer);
  const { full, d, t0 } = rec; rec = null;
  evento('voz', `transcribe(audio ${Math.max(3, Math.round((Date.now() - t0) / 1000))} s) → ${full.split(' ').length} palabras`, `transcribe(audio ${Math.max(3, Math.round((Date.now() - t0) / 1000))} s) → ${full.split(' ').length} words`);
  S.dictIdx++;
  procesar(full, d);
}
function parsear(txt) {
  const low = txt.toLowerCase(); const items = [];
  S.precios.forEach((p) => {
    const base = PRECIOS.find((x) => x.id === p.id); const kws = base ? base.kw : [L(p.d).toLowerCase().split(' ')[0]];
    if (kws.some((k) => low.includes(k))) {
      const m = low.match(new RegExp('(\\d+|dos|tres|cuatro|two|three|four)\\s+(\\w+\\s+)?' + kws[0].slice(0, 5)));
      const nums = { dos: 2, tres: 3, cuatro: 4, two: 2, three: 3, four: 4 };
      const q = m ? (nums[m[1]] || parseInt(m[1], 10) || 1) : 1;
      items.push({ d: { ...p.d }, q, p: p.p, c: p.c, src: 'lista' });
    }
  });
  const plata = low.match(/(\d+)\s*(lucas|mil|k|dollars|dólares)/);
  if (plata) { const v = parseInt(plata[1], 10); items.push({ d: { es: 'Materiales', en: 'Materials' }, q: 1, p: S.lang === 'en' ? v * 1000 : v * 1000, c: Math.round(v * 1000 * 0.85), src: 'ia' }); }
  if (!items.length) items.push({ d: { es: 'Trabajo según lo conversado', en: 'Job as discussed' }, q: 1, p: 40000, c: 12000, src: 'ia' }, { d: { ...S.precios.find((x) => x.id === 'visita')?.d || { es: 'Visita técnica', en: 'Service call' } }, q: 1, p: 15000, c: 3000, src: 'lista' });
  const cli = txt.match(/(?:para|for)\s+([A-ZÁÉÍÓÚÑ][a-záéíóúñ]+(?:\s+[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+)?)/);
  const dia = txt.match(/(lunes|martes|miércoles|jueves|viernes|sábado|monday|tuesday|wednesday|thursday|friday|saturday)/i);
  const hora = txt.match(/(?:a las|at)\s+(\d{1,2})/i);
  return { cliente: cli ? cli[1] : t('clientePorDefecto'), items, visita: dia ? { es: dia[1][0].toUpperCase() + dia[1].slice(1), en: dia[1][0].toUpperCase() + dia[1].slice(1), h: (hora ? hora[1].padStart(2, '0') : '09') + ':00' } : null };
}
function procesar(full, d) {
  const capa = document.createElement('div'); capa.className = 'ia-proc';
  const pasos = t('iaPasos');
  capa.innerHTML = `<div><div class="spinner" style="margin:0 auto"></div><h3>${t('iaArmando')}</h3><ul class="ia-pasos">${pasos.map((p, i) => `<li data-i="${i}"><span class="p"></span>${esc(p)}</li>`).join('')}</ul></div>`;
  $('#screen').appendChild(capa);
  const marcar = (i) => $$('.ia-pasos li', capa).forEach((li, k) => { li.className = k < i ? 'ok' : k === i ? 'act' : ''; if (k < i) li.querySelector('.p').innerHTML = I.check; });
  marcar(0);
  const paso = REDUCE ? 60 : 650;
  setTimeout(() => { marcar(1); evento('llm', 'generateQuote → modelo rápido (tarea: extraer ítems, salida JSON)', 'generateQuote → fast model (task: extract items, JSON output)'); }, paso);
  setTimeout(() => marcar(2), paso * 2);
  setTimeout(() => {
    marcar(3);
    const r = d ? { cliente: d.cliente, items: d.items(), visita: d.visita } : parsear(full);
    const id = ++S.seq;
    S.presus.push({ id, cliente: r.cliente, fecha: HOY, items: r.items, ajustes: [], visita: r.visita, estado: 'borrador', cobros: [], nuevo: true, anim: true });
    if (!S.pro) S.usados++;
    const enLista = r.items.filter((x) => x.src === 'lista').length;
    evento('db', `${enLista}/${r.items.length} ítems con precio de tu lista · ${r.items.length - enLista} estimados`, `${enLista}/${r.items.length} items priced from your list · ${r.items.length - enLista} estimated`);
    evento('cuota', S.pro ? 'checkQuota → PRO (sin límite)' : `checkQuota → ${S.usados}/${LIMITE} usados este mes (validado en el servidor)`, S.pro ? 'checkQuota → PRO (unlimited)' : `checkQuota → ${S.usados}/${LIMITE} used this month (server-side)`);
    guardar(); capa.remove();
    S.nav.tab = 'nuevo'; S.nav.pila = [{ s: 'presu', id }]; guardar(); render(true); toast(t('listo'));
    setTimeout(() => { const p = S.presus.find((x) => x.id === id); if (p) { p.anim = false; guardar(); } }, 1500);
  }, paso * 3 + 200);
}

/* ------------------------------------------------------------------ asesor */
function respuesta(k) {
  const n = numerosMes();
  const F = (v) => { const l = S.lang; S.lang = 'es'; const a = fmt(v); S.lang = 'en'; const b = fmt(v); S.lang = l; return [a, b]; };
  if (k === 0) {
    const [ie, ii] = F(n.ingresos), [me, mi] = F(n.materiales), [ge, gi] = F(n.egresos - S.gastos.filter((g) => enMes(g.ts) && g.cat === 'mat').reduce((a, g) => a + g.m, 0)), [re, ri] = F(n.ganancia);
    const pct = n.ingresos ? Math.round((n.ganancia / n.ingresos) * 100) : 0;
    return { es: `En diciembre cobraste <b>${ie}</b>.\nRestando materiales de esos trabajos (${me}) y tus gastos del mes (${ge}), tu ganancia real es <b>${re}</b>: te queda el ${pct} % de lo que cobrás.`, en: `In December you collected <b>${ii}</b>.\nAfter materials for those jobs (${mi}) and this month's expenses (${gi}), your real profit is <b>${ri}</b>: you keep ${pct}% of what you collect.` };
  }
  if (k === 1) {
    const ag = {};
    S.presus.filter((p) => p.estado !== 'borrador').forEach((p) => p.items.forEach((i) => { const key = i.d.es; ag[key] = ag[key] || { d: i.d, gan: 0, n: 0, p: i.p, c: i.c }; ag[key].gan += (i.p - i.c) * i.q; ag[key].n += i.q; }));
    const top = Object.values(ag).sort((a, b) => b.gan - a.gan).slice(0, 3);
    const lin = (l) => top.map((x, i) => { const [a, b] = F(x.p - x.c); return `${i + 1}. ${x.d[l]}: <b>${l === 'es' ? a : b}</b> ${l === 'es' ? 'por trabajo' : 'per job'} (${Math.round(((x.p - x.c) / x.p) * 100)} %)`; }).join('\n');
    return { es: `Los trabajos que más te dejaron:\n${lin('es')}\nSi podés, ofrecé más ${top[0]?.d.es.toLowerCase()}: es tu mejor margen en pesos.`, en: `The jobs that paid best:\n${lin('en')}\nIf you can, offer more ${top[0]?.d.en.toLowerCase()}: it is your best margin in dollars.` };
  }
  if (k === 2) {
    const [te, ti] = F(n.pendiente);
    const lin = (l) => n.deudores.map((p) => { const [a, b] = F(totales(p).total - cobrado(p)); const dias = Math.round((HOY - p.fecha) / DIA); return `• ${p.cliente}: <b>${l === 'es' ? a : b}</b> (${l === 'es' ? `hace ${dias} días` : `${dias} days ago`})`; }).join('\n');
    return { es: `Te deben <b>${te}</b> en total:\n${lin('es')}\nTe conviene mandarles un recordatorio por WhatsApp desde cada presupuesto.`, en: `You are owed <b>${ti}</b> in total:\n${lin('en')}\nSend each of them a WhatsApp reminder from the quote.` };
  }
  const objetivo = 2000000, horas = 120;
  const hora = Math.round((objetivo + n.fijos) / horas / 100) * 100;
  const actual = (S.precios.find((p) => p.id === 'hora') || { p: 20000 }).p;
  const [oe, oi] = F(objetivo), [fe, fi] = F(n.fijos), [he, hi] = F(hora), [ae, ai] = F(actual);
  const ok = actual >= hora;
  return { es: `Para ganar ${oe} limpios con unas ${horas} horas facturables y ${fe} de gastos fijos, tu hora mínima es <b>${he}</b>.\nHoy cobrás ${ae} la hora: ${ok ? 'estás bien, con margen para imprevistos.' : 'te conviene subirla en tu lista de precios.'}`, en: `To take home ${oi} with about ${horas} billable hours and ${fi} of fixed costs, your minimum hourly rate is <b>${hi}</b>.\nYou charge ${ai} per hour today: ${ok ? 'you are fine, with room for surprises.' : 'consider raising it in your price list.'}` };
}
function preguntar(k, libre) {
  if (escribiendo) return;
  const txt = libre ? { es: libre, en: libre } : { es: T.es.sugs[k], en: T.en.sugs[k] };
  if (libre) { const l = libre.toLowerCase(); k = /deb|owe|plata|money/.test(l) ? 2 : /hora|hour|rate/.test(l) ? 3 : /trabajo|job|deja|best/.test(l) ? 1 : 0; }
  S.chat.push({ yo: true, txt }); guardar();
  const r = respuesta(k);
  evento('llm', `advisor → modelo de razonamiento · contexto: ${S.presus.length} presupuestos, caja de diciembre`, `advisor → reasoning model · context: ${S.presus.length} quotes, December cash flow`);
  escribiendo = { txt: '' }; render();
  setTimeout(() => {
    const full = r[S.lang]; let i = 0;
    const tick = () => {
      i += REDUCE ? full.length : 4;
      escribiendo.txt = full.slice(0, i).replace(/<[^>]*$/, '');
      const el = $('#msgEscribe'); if (el) el.innerHTML = escribiendo.txt;
      const v = $('#view'); v.scrollTop = v.scrollHeight;
      if (i < full.length) setTimeout(tick, 22); else { escribiendo = null; S.chat.push({ yo: false, txt: r }); guardar(); render(); }
    };
    tick();
  }, REDUCE ? 50 : 900);
}

/* ------------------------------------------------------------------ hojas */
function hojaItem(p, k) {
  const i = k >= 0 ? p.items[k] : null;
  if (!i) {
    hoja(`<h3>${t('nuevoItem')}</h3><div class="lbl" style="margin-bottom:8px">${t('elegirLista')}</div>${S.precios.map((x, j) => `<button class="opcion" data-act="addDeLista" data-j="${j}"><b>${esc(L(x.d))}</b><span>${fmt(x.p)}</span></button>`).join('')}<button class="btn btn-sec btn-full" style="margin-top:6px" data-act="addLibre">${I.plus}${t('itemLibre')}</button>`);
    return;
  }
  hoja(`<h3>${t('editarItem')}</h3><form id="formItem" data-k="${k}"><div class="campo"><label for="fD">${t('desc')}</label><input id="fD" value="${esc(L(i.d))}" maxlength="80" required data-foco></div>
    <div class="campos2"><div class="campo"><label for="fQ">${t('cant')}</label><input id="fQ" type="number" min="1" step="1" value="${i.q}"></div><div class="campo"><label for="fP">${t('precio')}</label><input id="fP" type="number" min="0" step="${S.lang === 'en' ? '0.5' : '500'}" value="${aInput(i.p)}"></div><div class="campo"><label for="fC">${t('costo')}</label><input id="fC" type="number" min="0" step="${S.lang === 'en' ? '0.5' : '500'}" value="${aInput(i.c)}"></div></div>
    <div class="hoja-acc"><button type="button" class="btn btn-sec" data-act="delItem" data-k="${k}">${I.tacho}${t('eliminar')}</button><button class="btn btn-pri">${t('guardar')}</button></div></form>`);
}

/* ------------------------------------------------------------------ eventos */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]'); if (!b) return;
  const a = b.dataset.act; const pa = pantalla();
  const p = pa.id ? S.presus.find((x) => x.id === pa.id) : null;
  switch (a) {
    case 'lang': S.lang = b.dataset.l; guardar(); try { const u = new URL(location.href); u.searchParams.set('lang', S.lang); history.replaceState(null, '', u); } catch { /* file */ } if (rec) { rec = null; clearInterval(recTimer); clearInterval(relojTimer); } render(); break;
    case 'reset': hoja(`<h3>${t('reset')}</h3><p style="color:var(--dim);margin-bottom:14px">${t('confirmReset')}</p><div class="hoja-acc"><button class="btn btn-sec" data-act="cerrarHoja">${t('cancelar')}</button><button class="btn btn-pri" data-act="resetOk" data-foco>${t('si')}</button></div>`); break;
    case 'resetOk': cerrarHoja(); rec = null; clearInterval(recTimer); clearInterval(relojTimer); escribiendo = null; S = inicial(S.lang); guardar(); render(true); toast(t('resetOk')); break;
    case 'tab': if (rec) break; tab(b.dataset.k); if (b.dataset.f) { S.filtro = b.dataset.f; guardar(); render(); } break;
    case 'ir': if (rec) break; ir(b.dataset.s, b.dataset.id ? { id: +b.dataset.id } : {}); break;
    case 'atras': atras(); break;
    case 'rec': {
      cerrarHoja(); const k = +b.dataset.k;
      if (k === 0) { tab('nuevo'); setTimeout(() => empezarDictado(), 250); }
      else if (k === 1 || k === 2) { const last = [...S.presus].sort((x, y) => y.id - x.id)[0]; S.nav.tab = 'historial'; S.nav.pila = [{ s: 'presu', id: last.id }]; if (k === 2) S.nav.pila.push({ s: 'pdf', id: last.id }); guardar(); render(true); }
      else if (k === 3) { S.nav.tab = 'negocio'; S.nav.pila = [{ s: 'caja' }]; guardar(); render(true); }
      else if (k === 4) { S.nav.tab = 'negocio'; S.nav.pila = [{ s: 'asesor' }]; guardar(); render(true); }
      else { S.nav.tab = 'negocio'; S.nav.pila = [{ s: 'pro', motivo: S.usados >= LIMITE ? 'limite' : '' }]; guardar(); render(true); }
      break;
    }
    case 'mic': if (rec && rec.fase === 'grabando') { rec.txt = rec.full; terminarDictado(); } else empezarDictado(); break;
    case 'ayuda': hoja(`<h3>${t('ayudaTit')}</h3><p style="color:var(--dim)">${t('ayuda')}</p><p class="ejemplo" style="margin-top:14px">${esc(t('ejemplo'))}</p>`); break;
    case 'escribir': hoja(`<h3>${t('escribir')}</h3><form id="formEscribir"><div class="campo"><textarea id="fTxt" rows="3" maxlength="240" placeholder="${esc(t('escribirPh'))}" data-foco></textarea></div><button class="btn btn-pri btn-full">${I.chispa}${t('armar')}</button></form>`); break;
    case 'cerrarHoja': cerrarHoja(); break;
    case 'editItem': if (p) hojaItem(p, +b.dataset.i); break;
    case 'addItem': if (p) hojaItem(p, -1); break;
    case 'addDeLista': if (p) { const x = S.precios[+b.dataset.j]; p.items.push({ d: { ...x.d }, q: 1, p: x.p, c: x.c, src: 'lista' }); guardar(); cerrarHoja(); render(); } break;
    case 'addLibre': if (p) { p.items.push({ d: { es: 'Ítem nuevo', en: 'New item' }, q: 1, p: 10000, c: 0, src: 'ia' }); guardar(); render(); hojaItem(p, p.items.length - 1); } break;
    case 'delItem': if (p) { p.items.splice(+b.dataset.k, 1); guardar(); cerrarHoja(); render(); } break;
    case 'addAjuste': if (p) { const tipos = [['iva', 21], ['desc', 10], ['rec', 5]].filter(([k]) => !p.ajustes.some((x) => x.t === k)); hoja(`<h3>${t('addAjuste')}</h3>${tipos.length ? tipos.map(([k, v]) => `<button class="opcion" data-act="ajuste" data-k="${k}" data-v="${v}"><b>${t(k === 'iva' ? 'iva' : k === 'desc' ? 'descuento' : 'recargo')}</b><span>${v} %</span></button>`).join('') : `<p class="vacio">—</p>`}`); } break;
    case 'ajuste': if (p) { p.ajustes.push({ t: b.dataset.k, pct: +b.dataset.v }); guardar(); cerrarHoja(); render(); } break;
    case 'quitarAj': if (p) { p.ajustes.splice(+b.dataset.k, 1); guardar(); render(); } break;
    case 'cliente': if (p) hoja(`<h3>${t('nombreCliente')}</h3><form id="formCliente"><div class="campo"><input id="fCli" value="${esc(p.cliente)}" maxlength="40" data-foco></div><button class="btn btn-pri btn-full">${t('guardar')}</button></form>`); break;
    case 'guardar': if (p) { p.nuevo = false; guardar(); toast(t('guardadoOk')); evento('db', `presupuestos/${p.id} guardado (Firestore, reglas por usuario)`, `quotes/${p.id} saved (Firestore, per-user rules)`); atras(); } break;
    case 'descartar': if (p) { if (p.nuevo) { S.presus = S.presus.filter((x) => x.id !== p.id); toast(t('descartado')); } atras(); } break;
    case 'cobro': if (p) { const pend = totales(p).total - cobrado(p); hoja(`<h3>${t('registrarCobro')}</h3><form id="formCobro"><div class="campo"><label for="fM">${t('monto')}</label><input id="fM" type="number" min="1" step="${S.lang === 'en' ? '0.5' : '500'}" value="${aInput(pend)}" data-foco></div><button class="btn btn-pri btn-full">${t('registrarCobro')}</button></form>`); } break;
    case 'wa': if (p) { const tt = totales(p); hoja(`<div class="wa"><div class="wa-cab"><span class="av">${esc(p.cliente[0])}</span><div><b>${esc(p.cliente)}</b><small>${t('enLinea')}</small></div></div><div class="wa-body" id="waBody"><div class="wa-msg"><div class="wa-doc"><i>PDF</i><div><b style="font-size:12.5px">${S.lang === 'en' ? 'Quote' : 'Presupuesto'}-${esc(p.cliente.replace(/\s+/g, '-'))}.pdf</b><small>${t('pagina')} · ${fmt(tt.total)}</small></div></div>${esc(t('waMsg', { c: p.cliente.split(' ')[0] }))}<span class="wa-hora">10:02</span></div></div></div><div class="hoja-acc" style="margin-top:12px"><button class="btn btn-sec" data-act="cerrarHoja">${t('cancelar')}</button><button class="btn btn-wa" data-act="waEnviar" data-foco>${I.enviar}${t('enviar')}</button></div>`); evento('pdf', `renderPdf(presupuesto ${p.id}) → 1 página · ${S.pro ? 'con logo' : 'pie con link de la app'}`, `renderPdf(quote ${p.id}) → 1 page · ${S.pro ? 'with logo' : 'footer with app link'}`); } break;
    case 'waEnviar': if (p) { const h = $('.wa-hora'); if (h) h.innerHTML = '10:02 <span class="tk">✓✓</span>'; if (p.estado === 'borrador') p.estado = 'enviado'; p.nuevo = false; guardar(); setTimeout(() => { cerrarHoja(); toast(t('enviadoOk')); render(); }, REDUCE ? 50 : 700); } break;
    case 'toastPdf': toast(t('pdfDemo')); break;
    case 'filtro': S.filtro = b.dataset.k; guardar(); render(); break;
    case 'exportar': toast(t('exportDemo')); break;
    case 'gasto': hoja(`<h3>${t('registrarGasto')}</h3><form id="formGasto"><div class="campo"><label for="gD">${t('concepto')}</label><input id="gD" required maxlength="60" placeholder="${S.lang === 'en' ? 'E.g. PVC pipes' : 'Ej.: caños de PVC'}" data-foco></div><div class="campos2" style="grid-template-columns:1fr 1fr"><div class="campo"><label for="gM">${t('monto')}</label><input id="gM" type="number" min="1" step="${S.lang === 'en' ? '0.5' : '500'}" required></div><div class="campo"><label for="gC">${t('categoria')}</label><select id="gC">${Object.entries(t('cats')).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join('')}</select></div></div><button class="btn btn-pri btn-full">${t('registrarGasto')}</button></form>`); break;
    case 'borrarGasto': S.gastos = S.gastos.filter((g) => g.id !== +b.dataset.id); guardar(); render(); break;
    case 'editPrecio': { const k = +b.dataset.k; const x = k >= 0 ? S.precios[k] : { d: { es: '', en: '' }, p: 0, c: 0 }; hoja(`<h3>${k >= 0 ? L(x.d) : t('nuevoPrecio')}</h3><form id="formPrecio" data-k="${k}"><div class="campo"><label for="pD">${t('desc')}</label><input id="pD" required maxlength="60" value="${esc(L(x.d))}" data-foco></div><div class="campos2" style="grid-template-columns:1fr 1fr"><div class="campo"><label for="pP">${t('precio')}</label><input id="pP" type="number" min="0" step="${S.lang === 'en' ? '0.5' : '500'}" value="${aInput(x.p)}"></div><div class="campo"><label for="pC">${t('costo')}</label><input id="pC" type="number" min="0" step="${S.lang === 'en' ? '0.5' : '500'}" value="${aInput(x.c)}"></div></div><button class="btn btn-pri btn-full">${t('guardar')}</button></form>`); break; }
    case 'preg': preguntar(+b.dataset.k); break;
    case 'plan': S.plan = b.dataset.k; guardar(); render(); break;
    case 'comprar': case 'restaurar': {
      hoja(`<div style="text-align:center;padding:16px 0"><div class="spinner" style="margin:0 auto 14px"></div><b>${t('validando')}</b></div>`);
      evento('rc', `purchase(${S.plan}) → RevenueCat · webhook → validateEntitlement (Cloud Function)`, `purchase(${S.plan}) → RevenueCat · webhook → validateEntitlement (Cloud Function)`);
      setTimeout(() => { S.pro = true; guardar(); cerrarHoja(); evento('cuota', 'entitlement «pro» activo · cuota sin límite', 'entitlement “pro” active · unlimited quota'); toast(t('proOk')); render(); }, REDUCE ? 80 : 1500);
      break;
    }
    case 'volverGratis': S.pro = false; guardar(); toast(t('volverGratisOk')); render(); break;
    default: break;
  }
});
document.addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target; const pa = pantalla(); const p = pa.id ? S.presus.find((x) => x.id === pa.id) : null;
  if (f.id === 'formItem' && p) { const i = p.items[+f.dataset.k]; const d = $('#fD').value.trim(); if (d !== L(i.d)) i.d = { es: d, en: d }; i.q = Math.max(1, parseInt($('#fQ').value, 10) || 1); i.p = deInput($('#fP').value); i.c = deInput($('#fC').value); guardar(); cerrarHoja(); render(); }
  if (f.id === 'formCliente' && p) { p.cliente = $('#fCli').value.trim() || p.cliente; guardar(); cerrarHoja(); render(); }
  if (f.id === 'formCobro' && p) { const m = deInput($('#fM').value); if (m > 0) { p.cobros.push({ ts: HOY + 3600000, m }); const tt = totales(p); p.estado = cobrado(p) >= tt.total ? 'cobrado' : 'parcial'; guardar(); evento('db', `cobros +${fmt(m)} → presupuesto ${p.id} · caja actualizada`, `payments +${fmt(m)} → quote ${p.id} · cash flow updated`); cerrarHoja(); toast(t('cobroOk')); render(); } }
  if (f.id === 'formEscribir') { const v = $('#fTxt').value.trim(); if (!v) return; cerrarHoja(); empezarDictado(v); }
  if (f.id === 'formGasto') { const d = $('#gD').value.trim(); const m = deInput($('#gM').value); if (!d || m <= 0) return; S.gastos.push({ id: Date.now(), ts: HOY + 3600000, d: { es: d, en: d }, cat: $('#gC').value, m, fijo: $('#gC').value === 'fijo' }); guardar(); cerrarHoja(); toast(t('gastoOk')); render(); }
  if (f.id === 'formPrecio') { const k = +f.dataset.k; const d = $('#pD').value.trim(); if (!d) return; const x = k >= 0 ? S.precios[k] : { id: 'p' + Date.now(), d: { es: d, en: d } }; if (k < 0 || d !== L(x.d)) x.d = { es: d, en: d }; x.p = deInput($('#pP').value); x.c = deInput($('#pC').value); if (k < 0) S.precios.push(x); guardar(); cerrarHoja(); toast(t('precioOk')); render(); }
  if (f.id === 'formPreg') { const v = $('#inPreg').value.trim(); if (v) preguntar(0, v); }
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.aj !== undefined) { const p = S.presus.find((x) => x.id === pantalla().id); const a = p.ajustes[+e.target.dataset.aj]; a.pct = Math.min(100, Math.max(0, parseFloat(e.target.value) || 0)); guardar(); render(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && $('#layer').classList.contains('on')) cerrarHoja(); });

render(true);
})();
