(() => {
'use strict';
const KEY = 'demo-hub-mayorista-';
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ───────── i18n ───────── */
const T = {
  es: {
    brandSub: 'Repuestos mayoristas', reset: 'Reiniciar demo', stamp: 'Demo recreada · datos de ejemplo', reset_q: '¿Reiniciar la demo? Se borran los cambios.',
    nav_pick: 'Armado', nav_stock: 'Stock único', nav_portal: 'Portal B2B', nav_queues: 'Colas',
    sub_pick: 'Panel táctil del armador · cola, escaneo, faltantes y cierre', sub_stock: 'Un solo stock para depósito, portal mayorista y marketplace', sub_portal: 'Lo que ve el cliente mayorista: precios por lista, carrito y pedido', sub_queues: 'Worker de colas: sincronización con ERP y marketplace, reintentos y log',
    h_ok: 'Worker activo · Redis OK', h_erp: 'ERP sin respuesta · reintentando', h_paused: 'Worker en pausa',
    who: 'Nico R.', who_role: 'Armador · turno mañana',
    src_ERP: 'ERP', src_ML: 'Marketplace', src_PORTAL: 'Portal B2B', src_MOST: 'Mostrador',
    RECIBIDO: 'Recibido', ASIGNADO: 'Asignado', EN_ARMADO: 'En armado', ARMADO: 'Armado', DESPACHADO: 'Despachado',
    k_queue: 'En cola', k_picking: 'En armado', k_done: 'Armados hoy', k_rate: 'Ítems por hora',
    f_pending: 'Pendientes', f_ready: 'Armados', f_sent: 'Despachados', new: 'NUEVO', urgent: 'Urgente', items: (n) => (n === 1 ? '1 ítem' : `${n} ítems`), units: (n) => `${n} u.`,
    ago_now: 'recién', ago_m: (m) => `hace ${m} min`, ago_h: (h) => `hace ${h} h`, no_orders: 'No hay pedidos en esta pestaña', pick_one: 'Elegí un pedido de la cola para empezar',
    start_t: 'Pedido listo para armar', start_p: 'Al empezar, el pedido pasa a «En armado» y el recorrido se ordena por ubicación (serpentina por pasillo).', start_btn: 'Empezar armado', back: 'Cola',
    scan_ph: 'Escaneá o tipeá el código…', scan_sim: 'Simular escaneo', scan_bad: 'Escaneo erróneo', scan_ok: (n) => `✓ ${n}`, scan_err: (c) => `✕ El código ${c} no pertenece a este pedido`, scan_full: (n) => `Ya están todas las unidades de ${n}`,
    route: 'Recorrido', miss: 'Faltante', miss_on: (n) => `Faltante: ${n} u. sin stock en la ubicación`, picked: 'Completo', next_item: 'Siguiente',
    close_btn: 'Cerrar armado', close_hint: (p, t) => `${p} de ${t} unidades preparadas`, close_need: 'Escaneá todo o marcá los faltantes para cerrar',
    close_t: 'Cerrar armado', bultos: 'Cantidad de bultos', sum_picked: 'Unidades preparadas', sum_miss: 'Faltantes (quedan anotados)', confirm: 'Confirmar cierre', cancel: 'Cancelar',
    t_closed: (n) => `Pedido ${n} armado · etiqueta y aviso encolados`, dispatch: 'Marcar despachado', t_dispatched: (n) => `Pedido ${n} despachado`,
    tl_rec: 'Recibido', tl_asg: (w) => `Asignado a ${w}`, tl_pick: 'Armado iniciado', tl_done: (b) => `Armado · ${b} bulto(s)`, tl_sent: 'Despachado', sinc: 'Sincroniza con ERP',
    s_skus: 'SKUs activos', s_phys: 'Unidades físicas', s_res: 'Reservadas por pedidos', s_sync: 'Canales sincronizados',
    flow_t: 'Cómo viaja una venta', flow_core: 'Stock único', flow_w: 'Worker',
    sell_t: 'Simular una venta en otro canal', sell_ch: 'Canal', sell_sku: 'Producto', sell_qty: 'Cant.', sell_btn: 'Vender',
    oversell: (n, a) => `Sobreventa evitada: ${n} tiene ${a} disponibles`, t_sale: (c, n) => `Venta en ${c} · pedido ${n} entra a la cola de armado`,
    search: 'Buscar SKU, producto o ubicación…', all_cats: 'Todas las categorías',
    th_prod: 'Producto', th_loc: 'Ubicación', th_phys: 'Físico', th_res: 'Reserv.', th_avail: 'Disponible', th_portal: 'Portal B2B', th_ml: 'Marketplace', th_erp: 'ERP',
    ch_ok: 'sincronizado', ch_pending: 'publicando…', ch_error: 'error',
    p_portal: 'Portal mayorista', p_welcome: 'Hola, Taller San Jorge', p_welcome_s: 'Cuenta corriente al día · entrega en 24 h hábiles', p_viewas: 'Ver como lista',
    p_list: (l) => `Lista ${l}`, p_your: 'Tu precio', p_add: 'Agregar', p_stk: (n) => `${n} disponibles`, p_low: (n) => `Últimas ${n}`, p_out: 'Sin stock',
    cart: 'Pedido', cart_empty: 'Tu pedido está vacío. Agregá productos del catálogo.', subtotal: 'Subtotal', iva: 'IVA 21 %', total: 'Total', send: 'Confirmar pedido', remove: 'Quitar',
    t_order: (n) => `Pedido ${n} enviado · ya está en la cola de armado`, see_queue: 'Ver en armado', my_orders: 'Mis pedidos', p_search: 'Buscar repuesto…', all: 'Todo',
    t_added: (n) => `${n} agregado al pedido`, cart_short: (n) => `Pedido (${n})`,
    q_ctrl: 'Controles de simulación', c_traffic: 'Tráfico de pedidos', c_erp: 'Simular caída del ERP', c_pause: 'Pausar worker',
    qs_wait: 'Esp.', qs_act: 'Act.', qs_done: 'OK', qs_fail: 'Fallo', jobs_t: 'Jobs recientes', log_t: 'Log de sincronización', retry: 'Reintentar', run_now: 'Ejecutar ahora',
    th_job: 'Job', th_queue: 'Cola', th_state: 'Estado', th_try: 'Intentos', th_dur: 'Tiempo',
    j_waiting: 'en espera', j_active: 'procesando', j_completed: 'completado', j_delayed: (s) => `reintento en ${s}s`, j_failed: 'falló (dead-letter)', no_jobs: 'Sin jobs todavía',
    L_erp_pull: (n) => `pull de pedidos: ${n} nuevo(s)`, L_ml_pull: (n) => `órdenes nuevas: ${n}`, L_ml_pub: (s, a) => `stock ${s} → ${a} publicado`, L_erp_stock: (s, a) => `stock ${s} → ${a} actualizado`,
    L_erp_order: (n) => `pedido ${n} inyectado para facturar`, L_label: (n) => `etiqueta de envío generada · ${n}`, L_mail: (n) => `aviso al cliente enviado · ${n}`,
    L_fail: (j, e, a, m) => `${j} falló: ${e} · intento ${a}/${m}`, L_dead: (j) => `${j} pasó a dead-letter · alerta al admin`, L_retry: (j) => `${j} reencolado a mano`,
    L_assembly: (n, u) => `PACKAGE_ASSEMBLY ${n}: −${u} u.`, L_adjust: (s, u) => `ADJUSTMENT ${s}: −${u} u. (faltante en armado)`, L_sale: (n, c) => `reserva por pedido ${n} (${c})`,
    L_portal: (n) => `nuevo pedido ${n} desde el portal`, L_erp_down: 'ERP marcado como caído (simulación)', L_erp_up: 'ERP de nuevo en línea', L_pause: 'worker pausado', L_resume: 'worker reanudado',
    cust_ml: 'Comprador marketplace', cust_most: 'Venta de mostrador'
  },
  en: {
    brandSub: 'Wholesale auto parts', reset: 'Reset demo', stamp: 'Recreated demo · sample data', reset_q: 'Reset the demo? Your changes will be lost.',
    nav_pick: 'Picking', nav_stock: 'Single stock', nav_portal: 'B2B portal', nav_queues: 'Queues',
    sub_pick: "Picker's touch panel · queue, scanning, shortages and closing", sub_stock: 'One stock for warehouse, wholesale portal and marketplace', sub_portal: 'What the wholesale customer sees: tiered prices, cart and order', sub_queues: 'Queue worker: ERP and marketplace sync, retries and log',
    h_ok: 'Worker running · Redis OK', h_erp: 'ERP not responding · retrying', h_paused: 'Worker paused',
    who: 'Nico R.', who_role: 'Picker · morning shift',
    src_ERP: 'ERP', src_ML: 'Marketplace', src_PORTAL: 'B2B portal', src_MOST: 'Counter',
    RECIBIDO: 'Received', ASIGNADO: 'Assigned', EN_ARMADO: 'Picking', ARMADO: 'Packed', DESPACHADO: 'Shipped',
    k_queue: 'In queue', k_picking: 'Being picked', k_done: 'Packed today', k_rate: 'Items per hour',
    f_pending: 'Pending', f_ready: 'Packed', f_sent: 'Shipped', new: 'NEW', urgent: 'Urgent', items: (n) => (n === 1 ? '1 item' : `${n} items`), units: (n) => `${n} u.`,
    ago_now: 'just now', ago_m: (m) => `${m} min ago`, ago_h: (h) => `${h} h ago`, no_orders: 'No orders in this tab', pick_one: 'Pick an order from the queue to start',
    start_t: 'Order ready to pick', start_p: 'Starting moves the order to "Picking" and sorts the route by location (serpentine by aisle).', start_btn: 'Start picking', back: 'Queue',
    scan_ph: 'Scan or type a code…', scan_sim: 'Simulate scan', scan_bad: 'Wrong scan', scan_ok: (n) => `✓ ${n}`, scan_err: (c) => `✕ Code ${c} is not part of this order`, scan_full: (n) => `All units of ${n} are already picked`,
    route: 'Route', miss: 'Short', miss_on: (n) => `Short: ${n} u. not found at the location`, picked: 'Done', next_item: 'Next',
    close_btn: 'Close picking', close_hint: (p, t) => `${p} of ${t} units picked`, close_need: 'Scan everything or flag shortages to close',
    close_t: 'Close picking', bultos: 'Number of packages', sum_picked: 'Units picked', sum_miss: 'Shortages (logged on the order)', confirm: 'Confirm', cancel: 'Cancel',
    t_closed: (n) => `Order ${n} packed · label and notice queued`, dispatch: 'Mark as shipped', t_dispatched: (n) => `Order ${n} shipped`,
    tl_rec: 'Received', tl_asg: (w) => `Assigned to ${w}`, tl_pick: 'Picking started', tl_done: (b) => `Packed · ${b} package(s)`, tl_sent: 'Shipped', sinc: 'Synced with ERP',
    s_skus: 'Active SKUs', s_phys: 'Physical units', s_res: 'Reserved by orders', s_sync: 'Channels in sync',
    flow_t: 'How a sale travels', flow_core: 'Single stock', flow_w: 'Worker',
    sell_t: 'Simulate a sale on another channel', sell_ch: 'Channel', sell_sku: 'Product', sell_qty: 'Qty', sell_btn: 'Sell',
    oversell: (n, a) => `Overselling prevented: ${n} has ${a} available`, t_sale: (c, n) => `Sale on ${c} · order ${n} enters the picking queue`,
    search: 'Search SKU, product or location…', all_cats: 'All categories',
    th_prod: 'Product', th_loc: 'Location', th_phys: 'Physical', th_res: 'Reserved', th_avail: 'Available', th_portal: 'B2B portal', th_ml: 'Marketplace', th_erp: 'ERP',
    ch_ok: 'in sync', ch_pending: 'publishing…', ch_error: 'error',
    p_portal: 'Wholesale portal', p_welcome: 'Hi, San Jorge Garage', p_welcome_s: 'Account in good standing · delivery within 24 business hours', p_viewas: 'View as tier',
    p_list: (l) => `Tier ${l}`, p_your: 'Your price', p_add: 'Add', p_stk: (n) => `${n} available`, p_low: (n) => `Only ${n} left`, p_out: 'Out of stock',
    cart: 'Order', cart_empty: 'Your order is empty. Add products from the catalog.', subtotal: 'Subtotal', iva: 'VAT 21%', total: 'Total', send: 'Place order', remove: 'Remove',
    t_order: (n) => `Order ${n} placed · it is already in the picking queue`, see_queue: 'See in picking', my_orders: 'My orders', p_search: 'Search parts…', all: 'All',
    t_added: (n) => `${n} added to the order`, cart_short: (n) => `Order (${n})`,
    q_ctrl: 'Simulation controls', c_traffic: 'Order traffic', c_erp: 'Simulate ERP outage', c_pause: 'Pause worker',
    qs_wait: 'Wait', qs_act: 'Act.', qs_done: 'OK', qs_fail: 'Fail', jobs_t: 'Recent jobs', log_t: 'Sync log', retry: 'Retry', run_now: 'Run now',
    th_job: 'Job', th_queue: 'Queue', th_state: 'State', th_try: 'Attempts', th_dur: 'Time',
    j_waiting: 'waiting', j_active: 'processing', j_completed: 'completed', j_delayed: (s) => `retry in ${s}s`, j_failed: 'failed (dead-letter)', no_jobs: 'No jobs yet',
    L_erp_pull: (n) => `order pull: ${n} new`, L_ml_pull: (n) => `new orders: ${n}`, L_ml_pub: (s, a) => `stock ${s} → ${a} published`, L_erp_stock: (s, a) => `stock ${s} → ${a} updated`,
    L_erp_order: (n) => `order ${n} injected for invoicing`, L_label: (n) => `shipping label generated · ${n}`, L_mail: (n) => `customer notice sent · ${n}`,
    L_fail: (j, e, a, m) => `${j} failed: ${e} · attempt ${a}/${m}`, L_dead: (j) => `${j} moved to dead-letter · admin alerted`, L_retry: (j) => `${j} manually re-queued`,
    L_assembly: (n, u) => `PACKAGE_ASSEMBLY ${n}: −${u} u.`, L_adjust: (s, u) => `ADJUSTMENT ${s}: −${u} u. (short while picking)`, L_sale: (n, c) => `reservation for order ${n} (${c})`,
    L_portal: (n) => `new order ${n} from the portal`, L_erp_down: 'ERP marked as down (simulation)', L_erp_up: 'ERP back online', L_pause: 'worker paused', L_resume: 'worker resumed',
    cust_ml: 'Marketplace buyer', cust_most: 'Counter sale'
  }
};
const t = (k, ...a) => { const v = T[lang][k] ?? T.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const loc = () => (lang === 'en' ? 'en-US' : 'es-AR');
const money = (n) => '$ ' + Math.round(n).toLocaleString(loc());
const hhmm = (ms) => { const d = new Date(ms); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
const hms = (ms) => { const d = new Date(ms); return `${hhmm(ms)}:${String(d.getSeconds()).padStart(2, '0')}`; };
const ago = (ms) => { const m = Math.floor((Date.now() - ms) / 60000); return m < 1 ? t('ago_now') : m < 60 ? t('ago_m', m) : t('ago_h', Math.floor(m / 60)); };
const rnd = (a) => a[Math.floor(Math.random() * a.length)];

/* ───────── datos ───────── */
const CATS = { brakes: { es: 'Frenos', en: 'Brakes' }, susp: { es: 'Suspensión', en: 'Suspension' }, engine: { es: 'Motor', en: 'Engine' }, filters: { es: 'Filtros', en: 'Filters' }, elec: { es: 'Electricidad', en: 'Electrical' }, lube: { es: 'Lubricantes', en: 'Lubricants' } };
const P = (sku, cat, es, en, base, loc, stock, fit) => ({ sku, cat, name: { es, en }, base, loc, stock, fit, barcode: '779' + String(4410000000 + parseInt(sku.replace(/\D/g, ''), 10) * 7331).slice(0, 10) });
const PRODUCTS = [
  P('FR-1022', 'brakes', 'Pastillas de freno delanteras', 'Front brake pads', 18900, 'P1-A-03', 42, 'Gol / Palio / Corsa'),
  P('FR-1048', 'brakes', 'Disco de freno ventilado 256 mm', 'Vented brake disc 256 mm', 46500, 'P1-A-07', 18, 'Gol Trend / Voyage'),
  P('FR-2210', 'brakes', 'Líquido de frenos DOT4 500 ml', 'DOT4 brake fluid 500 ml', 7800, 'P1-B-02', 120, 'Universal'),
  P('SU-3301', 'susp', 'Amortiguador delantero a gas', 'Front gas shock absorber', 61200, 'P2-A-01', 12, 'Corsa / Classic'),
  P('SU-3315', 'susp', 'Bieleta de barra estabilizadora', 'Stabilizer link', 14300, 'P2-A-05', 35, 'Fiesta / Ka'),
  P('SU-3340', 'susp', 'Rótula de suspensión inferior', 'Lower ball joint', 16900, 'P2-B-04', 6, 'Palio / Siena'),
  P('MO-4402', 'engine', 'Kit de distribución con bomba', 'Timing kit with water pump', 128000, 'P3-A-02', 9, '1.6 8v'),
  P('MO-4410', 'engine', 'Correa poly-V 6PK1070', 'Poly-V belt 6PK1070', 12600, 'P3-A-06', 54, 'Varios'),
  P('MO-4455', 'engine', 'Bomba de agua', 'Water pump', 39800, 'P3-B-01', 14, '1.4 / 1.6'),
  P('FI-5501', 'filters', 'Filtro de aceite', 'Oil filter', 6200, 'P4-A-01', 210, 'Universal rosca 3/4'),
  P('FI-5520', 'filters', 'Filtro de aire', 'Air filter', 9400, 'P4-A-03', 96, 'Gol / Saveiro'),
  P('FI-5531', 'filters', 'Filtro de habitáculo carbón activado', 'Activated-carbon cabin filter', 11800, 'P4-A-04', 4, 'Cronos / Argo'),
  P('EL-6604', 'elec', 'Bujías de iridio (juego x4)', 'Iridium spark plugs (set of 4)', 34900, 'P4-B-02', 40, '1.4 / 1.6 / 1.8'),
  P('EL-6620', 'elec', 'Batería 12 V 65 Ah', '12 V 65 Ah battery', 142000, 'P5-A-01', 8, 'Universal'),
  P('EL-6633', 'elec', 'Lámparas H7 55 W (par)', 'H7 55 W bulbs (pair)', 8900, 'P4-B-06', 75, 'Universal'),
  P('LU-7701', 'lube', 'Aceite sintético 5W-30 · 4 L', 'Synthetic oil 5W-30 · 4 L', 52300, 'P5-B-02', 64, 'Universal')
];
const LISTS = { A: 82, B: 88, C: 94 };
const QUEUES = ['sync.erp.orders', 'push.order.erp', 'push.stock.erp', 'ml.sync.orders', 'ml.publish.change', 'shipping.label.generate', 'email.send'];
const QBASE = { 'sync.erp.orders': 412, 'push.order.erp': 96, 'push.stock.erp': 1284, 'ml.sync.orders': 538, 'ml.publish.change': 1307, 'shipping.label.generate': 61, 'email.send': 74 };
const PICKERS = ['Nico R.', 'Sole M.', 'Leo P.'];
const ERP_CUST = ['Lubricentro Ruta 8', 'Repuestos El Puente', 'Taller Hermanos Díaz', 'Frenos Centro', 'Autopartes La Rotonda', 'Service Rápido Oeste'];
const PORTAL_CUST = 'Taller San Jorge';

function seed() {
  const now = Date.now(); const min = 60000;
  const products = PRODUCTS.map((p) => ({ sku: p.sku, stock: p.stock, reserved: 0, pub: { ml: p.stock, erp: p.stock }, sync: { ml: 'ok', erp: 'ok' } }));
  const o = (num, src, cust, items, status, mAgo, prio = 0, picked = null) => ({
    num, src, cust, prio, status, at: now - mAgo * min, assignee: 'Nico R.',
    items: items.map(([sku, qty], i) => ({ sku, qty, picked: picked ? picked[i] : 0, miss: 0 })),
    tl: [{ k: 'tl_rec', at: now - mAgo * min }, { k: 'tl_asg', a: ['Nico R.'], at: now - (mAgo - 1) * min }].concat(status === 'EN_ARMADO' ? [{ k: 'tl_pick', at: now - 4 * min }] : [])
  });
  const orders = [
    o('P-1041', 'PORTAL', 'Taller San Jorge', [['FR-1022', 4], ['FI-5501', 10], ['EL-6604', 2], ['SU-3315', 2]], 'EN_ARMADO', 18, 0, [4, 6, 0, 0]),
    o('V-20418', 'ERP', 'Lubricentro Ruta 8', [['LU-7701', 6], ['FI-5501', 12], ['FI-5520', 4]], 'ASIGNADO', 12, 1),
    o('ML-77120', 'ML', 'Comprador marketplace #4471', [['EL-6633', 1]], 'ASIGNADO', 9),
    o('V-20421', 'ERP', 'Repuestos El Puente', [['MO-4402', 1], ['MO-4410', 2], ['MO-4455', 1]], 'ASIGNADO', 6),
    o('ML-77125', 'ML', 'Comprador marketplace #4475', [['FR-1048', 2], ['FR-2210', 1]], 'RECIBIDO', 2),
    o('V-20409', 'ERP', 'Frenos Centro', [['FR-1022', 6], ['FR-1048', 2]], 'ARMADO', 55)
  ];
  orders[5].items.forEach((i) => { i.picked = i.qty; }); orders[5].bultos = 1; orders[5].tl.push({ k: 'tl_pick', at: now - 40 * min }, { k: 'tl_done', a: [1], at: now - 31 * min });
  orders.forEach((ord) => { if (ord.status !== 'ARMADO') ord.items.forEach((i) => { products.find((p) => p.sku === i.sku).reserved += i.qty; }); });
  products.forEach((p) => { p.pub.ml = p.pub.erp = p.stock - p.reserved; });
  const logs = [
    [now - 61000, 'erp', 'L_erp_pull', [1]], [now - 55000, 'ml', 'L_ml_pub', ['FR-1022', 32]], [now - 48000, 'erp', 'L_erp_stock', ['FR-1022', 32]],
    [now - 40000, 'err', 'L_fail', ['push.order.erp #918', 'ETIMEDOUT', 5, 5]], [now - 39500, 'err', 'L_dead', ['push.order.erp #918']], [now - 30000, 'ml', 'L_ml_pull', [1]],
    [now - 20000, 'worker', 'L_label', ['V-20409']], [now - 12000, 'erp', 'L_erp_pull', [0]]
  ].map(([ts, tag, k, a]) => ({ ts, tag, k, a }));
  const jobs = [
    { id: 918, q: 'push.order.erp', ref: 'P-1039', state: 'failed', attempts: 5, err: 'ETIMEDOUT', at: now - 40000, dur: 30000 },
    { id: 931, q: 'shipping.label.generate', ref: 'V-20409', state: 'completed', attempts: 1, at: now - 20000, dur: 1400 },
    { id: 932, q: 'sync.erp.orders', ref: 'cron', state: 'completed', attempts: 1, at: now - 12000, dur: 900 }
  ];
  return { products, orders, logs, jobs, jobSeq: 940, seq: { P: 1042, V: 20422, ML: 77126, M: 310 }, doneToday: 37, traffic: true, erpDown: false, paused: false, cart: {}, list: 'B', qdone: { ...QBASE } };
}

let S;
try { S = JSON.parse(localStorage.getItem(KEY + 'state')); } catch { S = null; }
if (!S || !S.products) S = seed();
S.jobs.forEach((j) => { if (j.state === 'active') { j.state = 'waiting'; j.progress = 0; } });
let dirty = false; const save = () => { dirty = true; };
setInterval(() => { if (dirty) { dirty = false; try { localStorage.setItem(KEY + 'state', JSON.stringify(S)); } catch { /* lleno */ } } }, 1000);
const ui = { view: 'pick', sel: 'P-1041', tab: 'pending', q: '', cat: '', pq: '', pcat: '', sellCh: 'ML', sellSku: 'FR-1022', sellQty: 1, fresh: new Set(), mDetail: false, scanMsg: null };

const meta = (sku) => PRODUCTS.find((p) => p.sku === sku);
const prod = (sku) => S.products.find((p) => p.sku === sku);
const avail = (p) => p.stock - p.reserved;
const pname = (sku) => meta(sku).name[lang];
const findO = (num) => S.orders.find((o) => o.num === num);
const unitsOf = (o) => o.items.reduce((a, i) => a + i.qty, 0);
const pickedOf = (o) => o.items.reduce((a, i) => a + i.picked, 0);
const resolved = (o) => o.items.every((i) => i.picked + i.miss >= i.qty);

/* ───────── íconos ───────── */
const IC = {
  pick: '<path d="M4 7h3V5h10v2h3v12H4z M8 11v4 M11 11v4 M14 11v4 M17 11v4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
  stock: '<path d="M3 9 12 4l9 5v10H3z M7 19v-6h10v6 M7 16h10" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  portal: '<path d="M4 5h16v14H4z M4 9h16 M8 13h3 M8 16h6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="7" cy="7" r=".9" fill="currentColor"/>',
  queues: '<path d="M4 6h10 M4 12h16 M4 18h7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="18" cy="6" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="15" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  scan: '<path d="M4 8V5h3 M17 5h3v3 M20 16v3h-3 M7 19H4v-3 M7 9v6 M10 9v6 M13 9v6 M16 9v6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>',
  search: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  truck: '<path d="M3 6h11v10H3z M14 10h4l3 3v3h-7z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/><circle cx="17" cy="17.5" r="1.8" fill="#fff" stroke="currentColor" stroke-width="1.6"/>',
  back: '<path d="M15 5 8 12l7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  cart: '<path d="M3 4h2l2.4 11h10.2L20 8H6.2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><circle cx="9" cy="19" r="1.4" fill="currentColor"/><circle cx="17" cy="19" r="1.4" fill="currentColor"/>',
  brakes: '<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="6.3" r=".9" fill="currentColor"/><circle cx="17.4" cy="13.6" r=".9" fill="currentColor"/><circle cx="6.6" cy="13.6" r=".9" fill="currentColor"/>',
  susp: '<path d="M8 3h8 M8 21h8 M12 3v2 M12 19v2 M7 6l10 2-10 2 10 2-10 2 10 2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  engine: '<path d="M4 10h3l2-3h6v3h3v-2h2v8h-2v-2h-3v4H9l-2-2H4z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  filters: '<rect x="6" y="4" width="12" height="16" rx="3" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6 8h12 M6 16h12 M10 8v8 M14 8v8" stroke="currentColor" stroke-width="1.4"/>',
  elec: '<path d="M13 3 5 14h6l-1 7 8-11h-6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  lube: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>'
};
const icon = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[n]}</svg>`;
const src = (s) => `<span class="src ${s}"><i></i>${t('src_' + s)}</span>`;

/* ───────── logs, jobs y worker ───────── */
function log(tag, k, ...a) { S.logs.push({ ts: Date.now(), tag, k, a }); if (S.logs.length > 80) S.logs.shift(); save(); }
function enqueue(q, ref, data = {}) { const j = { id: ++S.jobSeq, q, ref, data, state: 'waiting', attempts: 0, at: Date.now(), progress: 0 }; S.jobs.push(j); save(); return j; }
function trimJobs() { const done = S.jobs.filter((j) => j.state === 'completed'); if (done.length > 18) { const drop = new Set(done.slice(0, done.length - 18)); S.jobs = S.jobs.filter((j) => !drop.has(j)); } }
const MAX_ATT = 5; const CONC = 3;
function tick() {
  const now = Date.now();
  if (!S.paused) {
    S.jobs.filter((j) => j.state === 'active').forEach((j) => { j.progress = Math.min(1, (now - j.started) / j.dur); if (j.progress >= 1) finish(j); });
    let active = S.jobs.filter((j) => j.state === 'active').length;
    for (const j of S.jobs) {
      if (active >= CONC) break;
      if (j.state === 'waiting' || (j.state === 'delayed' && j.nextAt <= now)) { j.state = 'active'; j.started = now; j.dur = 700 + Math.random() * 1600; j.progress = 0; active++; }
    }
    // cron simulados
    if (S.traffic) {
      if (!ui.nextMl) ui.nextMl = now + 9000; if (!ui.nextErp) ui.nextErp = now + 16000;
      if (now >= ui.nextMl) { ui.nextMl = now + 14000 + Math.random() * 6000; enqueue('ml.sync.orders', 'cron'); }
      if (now >= ui.nextErp) { ui.nextErp = now + 22000 + Math.random() * 8000; enqueue('sync.erp.orders', 'cron'); }
    }
  }
  trimJobs(); live();
}
function finish(j) {
  const now = Date.now();
  let err = null;
  if (S.erpDown && j.q.includes('erp')) err = rnd(['ECONNREFUSED', 'ETIMEDOUT', '503 Service Unavailable']);
  else if (j.q === 'ml.publish.change' && j.attempts === 0 && Math.random() < .18) err = '429 Too Many Requests';
  if (err) {
    j.attempts++; j.err = err; const name = `${j.q} #${j.id}`;
    log('err', 'L_fail', name, err, j.attempts, MAX_ATT);
    if (j.attempts >= MAX_ATT) { j.state = 'failed'; log('err', 'L_dead', name); markSync(j, 'error'); }
    else { j.state = 'delayed'; j.nextAt = now + 1000 * 2 ** j.attempts; }
    save(); return;
  }
  j.attempts++; j.state = 'completed'; j.doneAt = now; S.qdone[j.q] = (S.qdone[j.q] || 0) + 1;
  effect(j); save();
}
function markSync(j, st) { if (!j.data?.sku) return; const p = prod(j.data.sku); if (j.q === 'ml.publish.change') p.sync.ml = st; if (j.q === 'push.stock.erp') p.sync.erp = st; }
function effect(j) {
  switch (j.q) {
    case 'ml.publish.change': { const p = prod(j.data.sku); p.pub.ml = avail(p); p.sync.ml = 'ok'; log('ml', 'L_ml_pub', p.sku, avail(p)); flashRow(p.sku); break; }
    case 'push.stock.erp': { const p = prod(j.data.sku); p.pub.erp = avail(p); p.sync.erp = 'ok'; log('erp', 'L_erp_stock', p.sku, avail(p)); flashRow(p.sku); break; }
    case 'push.order.erp': log('erp', 'L_erp_order', j.ref); break;
    case 'shipping.label.generate': log('worker', 'L_label', j.ref); break;
    case 'email.send': log('worker', 'L_mail', j.ref); break;
    case 'ml.sync.orders': {
      const open = S.orders.filter((o) => o.status !== 'DESPACHADO' && o.status !== 'ARMADO').length;
      let n = 0;
      if (open < 9 && Math.random() < .6) { const p = rnd(S.products.filter((x) => avail(x) > 2)); if (p) { sale('ML', [[p.sku, 1 + (Math.random() < .3 ? 1 : 0)]], `${t('cust_ml')} #${4476 + S.seq.ML % 100}`, true); n = 1; } }
      log('ml', 'L_ml_pull', n); break;
    }
    case 'sync.erp.orders': {
      const open = S.orders.filter((o) => o.status !== 'DESPACHADO' && o.status !== 'ARMADO').length;
      let n = 0;
      if (open < 9 && Math.random() < .55) { const pool = S.products.filter((x) => avail(x) > 6).sort(() => Math.random() - .5).slice(0, 2 + (Math.random() < .5 ? 1 : 0)); if (pool.length) { sale('ERP', pool.map((p) => [p.sku, 1 + Math.floor(Math.random() * 4)]), rnd(ERP_CUST), true); n = 1; } }
      log('erp', 'L_erp_pull', n); break;
    }
  }
}
function stockChanged(sku) { const p = prod(sku); p.sync.ml = 'pending'; p.sync.erp = 'pending'; enqueue('ml.publish.change', sku, { sku }); enqueue('push.stock.erp', sku, { sku }); }

/* venta en cualquier canal → reserva sobre el stock único */
function sale(srcCh, lines, cust, auto = false) {
  for (const [sku, qty] of lines) { const p = prod(sku); if (avail(p) < qty) { if (!auto) toast(t('oversell', sku, avail(p)), 'bad'); return null; } }
  const pre = { ERP: 'V', ML: 'ML', PORTAL: 'P', MOST: 'M' }[srcCh];
  const num = `${pre}-${S.seq[pre]++}`;
  const now = Date.now(); const who = rnd(PICKERS.slice(0, 2));
  const o = { num, src: srcCh, cust, prio: srcCh === 'MOST' ? 1 : 0, status: 'ASIGNADO', at: now, assignee: who, items: lines.map(([sku, qty]) => ({ sku, qty, picked: 0, miss: 0 })), tl: [{ k: 'tl_rec', at: now }, { k: 'tl_asg', a: [who], at: now }] };
  S.orders.push(o);
  lines.forEach(([sku, qty]) => { prod(sku).reserved += qty; stockChanged(sku); });
  log(srcCh === 'ML' ? 'ml' : srcCh === 'PORTAL' ? 'portal' : 'stock', 'L_sale', num, t('src_' + srcCh));
  if (srcCh === 'PORTAL') { log('portal', 'L_portal', num); enqueue('push.order.erp', num); }
  ui.fresh.add(num); setTimeout(() => ui.fresh.delete(num), 6000);
  save(); return o;
}

/* ───────── shell ───────── */
const setH = (el, html) => { if (el && el._h !== html) { el._h = html; el.innerHTML = html; } };
const VIEWS = ['pick', 'stock', 'portal', 'queues'];
function renderShell() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll('[data-action="lang"]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  const pend = S.orders.filter((o) => ['RECIBIDO', 'ASIGNADO', 'EN_ARMADO'].includes(o.status)).length;
  const failed = S.jobs.filter((j) => j.state === 'failed').length;
  const cartN = Object.values(S.cart).reduce((a, b) => a + b, 0);
  const badge = { pick: pend ? `<em class="badge">${pend}</em>` : '', portal: cartN ? `<em class="badge gray">${cartN}</em>` : '', queues: failed ? `<em class="badge bad">${failed}</em>` : '', stock: '' };
  setH($('#nav'), VIEWS.map((v) => `<button type="button" data-action="go" data-view="${v}" class="${ui.view === v ? 'on' : ''}" ${ui.view === v ? 'aria-current="page"' : ''}>${icon(v)}<span>${t('nav_' + v)}</span>${badge[v]}</button>`).join(''));
  $('#pageTitle').textContent = t('nav_' + ui.view); $('#pageSub').textContent = t('sub_' + ui.view);
  const h = $('#health'); h.className = 'health' + (S.paused ? ' paused' : S.erpDown ? ' bad' : '');
  setH(h, `<i></i><span>${S.paused ? t('h_paused') : S.erpDown ? t('h_erp') : t('h_ok')}</span>`);
  setH($('#sideFoot'), `<div class="who"><span class="av">NR</span><div><b>${t('who')}</b>${t('who_role')}</div></div>`);
}
function render() {
  renderShell();
  $('#view').innerHTML = { pick: vPick, stock: vStock, portal: vPortal, queues: vQueues }[ui.view]();
  if (ui.view === 'queues') { const l = $('#log'); if (l) l.scrollTop = l.scrollHeight; }
}
let lastLive = 0; let ptr = false;
addEventListener('pointerdown', () => { ptr = true; }, true); addEventListener('pointerup', () => { setTimeout(() => { ptr = false; }, 60); }, true); addEventListener('pointercancel', () => { ptr = false; }, true);
function live() {
  const now = Date.now(); if (ptr || now - lastLive < 380) return; lastLive = now;
  renderShell();
  if (ui.view === 'queues') { setH($('#qgrid'), qGrid()); setH($('#jobs'), jobsTable()); const l = $('#log'); if (l) { const atEnd = l.scrollTop + l.clientHeight >= l.scrollHeight - 30; setH(l, logLines()); if (atEnd) l.scrollTop = l.scrollHeight; } }
  if (ui.view === 'stock') { setH($('#stockBody'), stockRows()); setH($('#stockKpis'), stockKpis()); }
  if (ui.view === 'pick') { setH($('#queueList'), queueList()); setH($('#pickKpis'), pickKpis()); }
  if (ui.view === 'portal') { S.products.forEach((p) => { const el = document.querySelector(`[data-stk="${p.sku}"]`); if (el) el.outerHTML = stkLabel(p); }); setH($('#myOrders'), myOrders()); }
}
const flashSet = new Set();
function flashRow(sku) { flashSet.add(sku); setTimeout(() => flashSet.delete(sku), 1500); }

/* ───────── armado ───────── */
function pickKpis() {
  const q = S.orders.filter((o) => o.status === 'RECIBIDO' || o.status === 'ASIGNADO').length;
  const p = S.orders.filter((o) => o.status === 'EN_ARMADO').length;
  const k = (l, v, s = '') => `<div class="card kpi"><span>${l}</span><b class="num">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  return k(t('k_queue'), q) + k(t('k_picking'), p) + k(t('k_done'), S.doneToday) + k(t('k_rate'), 142 + S.doneToday - 37);
}
const TABS = { pending: ['RECIBIDO', 'ASIGNADO', 'EN_ARMADO'], ready: ['ARMADO'], sent: ['DESPACHADO'] };
function queueList() {
  const list = S.orders.filter((o) => TABS[ui.tab].includes(o.status)).sort((a, b) => (b.status === 'EN_ARMADO') - (a.status === 'EN_ARMADO') || b.prio - a.prio || a.at - b.at);
  if (!list.length) return `<div class="card empty">${icon('pick')}${t('no_orders')}</div>`;
  return list.map((o) => {
    const u = unitsOf(o), pk = pickedOf(o);
    return `<button type="button" class="qcard ${ui.sel === o.num ? 'on' : ''} ${ui.fresh.has(o.num) ? 'fresh' : ''}" data-action="selOrder" data-id="${o.num}">${ui.fresh.has(o.num) ? `<span class="new">${t('new')}</span>` : ''}
      <div class="r1">${src(o.src)}<b class="mono">${o.num}</b>${o.prio ? `<span class="prio small">▲ ${t('urgent')}</span>` : ''}<span class="age">${ago(o.at)}</span></div>
      <div class="cust">${esc(o.cust)}</div>
      <div class="r3"><span>${t('items', o.items.length)} · ${t('units', u)}</span><div class="bar"><i style="transform:scaleX(${u ? pk / u : 0})"></i></div><span class="pill ${o.status === 'EN_ARMADO' ? 'acc' : o.status === 'ARMADO' ? 'ok' : o.status === 'DESPACHADO' ? 'dark' : ''}">${t(o.status)}</span></div></button>`;
  }).join('');
}
function serp(locA, locB) {
  const pa = locA.split('-'), pb = locB.split('-'); const aA = +pa[0].slice(1), aB = +pb[0].slice(1);
  if (aA !== aB) return aA - aB;
  const dir = aA % 2 ? 1 : -1; if (pa[1] !== pb[1]) return (pa[1] < pb[1] ? -1 : 1) * dir; return (+pa[2] - +pb[2]) * dir;
}
function routeOf(o) { return o.items.slice().sort((a, b) => serp(meta(a.sku).loc, meta(b.sku).loc)); }
function vPick() {
  const o = findO(ui.sel);
  const tabs = `<div class="seg" role="tablist">${['pending', 'ready', 'sent'].map((k) => `<button type="button" role="tab" class="${ui.tab === k ? 'on' : ''}" data-action="tab" data-v="${k}">${t('f_' + k)}</button>`).join('')}</div>`;
  return `<div><div class="grid k4" id="pickKpis">${pickKpis()}</div>
  <div class="pick mt ${ui.mDetail && o ? 'has-detail' : ''}"><div class="queue-col">${tabs}<div class="queue mt" id="queueList">${queueList()}</div></div>
  <div class="detail-col"><div class="card" id="detail">${detail(o)}</div></div></div></div>`;
}
function detail(o) {
  if (!o) return `<div class="empty">${icon('pick')}<p>${t('pick_one')}</p></div>`;
  const u = unitsOf(o), pk = pickedOf(o), R = 28, C = 2 * Math.PI * R;
  const head = `<div class="detail-h"><div><button class="btn ghost xs back-m" data-action="backQueue">${icon('back')}${t('back')}</button><div class="row" style="gap:8px;margin-top:4px">${src(o.src)}<span class="pill ${o.status === 'EN_ARMADO' ? 'acc' : o.status === 'ARMADO' ? 'ok' : o.status === 'DESPACHADO' ? 'dark' : ''}">${t(o.status)}</span>${o.prio ? `<span class="pill bad">▲ ${t('urgent')}</span>` : ''}</div>
    <h2 class="mono" style="margin-top:8px">${o.num}</h2><div class="meta"><span>${esc(o.cust)}</span>·<span>${ago(o.at)}</span>·<span>${t('tl_asg', o.assignee)}</span></div></div>
    <div class="ring"><svg viewBox="0 0 66 66"><circle cx="33" cy="33" r="${R}" fill="none" stroke="var(--soft)" stroke-width="7"/><circle cx="33" cy="33" r="${R}" fill="none" stroke="${resolved(o) ? 'var(--ok)' : 'var(--acc)'}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - (u ? pk / u : 0))}" style="transition:stroke-dashoffset .35s"/></svg><b class="num">${pk}/${u}</b></div></div>`;
  if (o.status === 'RECIBIDO' || o.status === 'ASIGNADO') {
    return head + `<div class="start">${icon('scan').replace('<svg', '<svg style="width:46px;height:46px;margin:0 auto;color:var(--acc)"')}<h2 style="margin-top:12px">${t('start_t')}</h2><p>${t('start_p')}</p><button class="btn xl" data-action="startPick" data-id="${o.num}">${t('start_btn')}</button></div>
    <ul class="route">${routeOf(o).map((i) => `<li class="item"><div class="loc">${meta(i.sku).loc}</div><div class="nm"><b>${esc(pname(i.sku))}</b><small class="mono">${i.sku}</small></div><div class="qty"><span class="cnt num">${i.qty} <small>u.</small></span></div></li>`).join('')}</ul>`;
  }
  const editable = o.status === 'EN_ARMADO';
  const route = routeOf(o); const next = route.find((i) => i.picked + i.miss < i.qty);
  const rows = route.map((i) => {
    const m = meta(i.sku); const done = i.picked >= i.qty; const miss = i.miss > 0;
    const cls = done ? 'done' : miss && i.picked + i.miss >= i.qty ? 'miss' : editable && next === i ? 'next' : '';
    const st = done ? `<div class="st" style="color:var(--ok)">✓ ${t('picked')}</div>` : miss ? `<div class="st" style="color:var(--warn)">${t('miss_on', i.miss)}</div>` : editable && next === i ? `<div class="st" style="color:var(--acc-d)">→ ${t('next_item')}</div>` : '';
    return `<li class="item ${cls}"><div class="loc">${m.loc}</div><div class="nm"><b>${esc(pname(i.sku))}</b><small class="mono">${i.sku} · ${m.barcode}</small>${st}</div>
    <div class="qty">${editable ? `<button class="tap" data-action="minus" data-sku="${i.sku}" ${i.picked ? '' : 'disabled'} aria-label="−1">−</button>` : ''}<span class="cnt num">${i.picked}<small>/${i.qty}</small></span>${editable ? `<button class="tap" data-action="plus" data-sku="${i.sku}" ${i.picked + i.miss < i.qty ? '' : 'disabled'} aria-label="+1">+</button><button class="tap miss-b ${miss ? 'on' : ''}" data-action="miss" data-sku="${i.sku}" ${done ? 'disabled' : ''}>${t('miss')}</button>` : ''}</div></li>`;
  }).join('');
  const scan = editable ? `<div class="scan" id="scanBox"><label class="scan-in">${icon('scan')}<input class="in" id="scanIn" placeholder="${t('scan_ph')}" autocomplete="off" aria-label="${t('scan_ph')}"></label><button class="btn dark" data-action="simScan">${icon('scan')}${t('scan_sim')}</button><button class="btn ghost sm" data-action="badScan">${t('scan_bad')}</button><div class="scan-msg ${ui.scanMsg?.cls || ''}" id="scanMsg" aria-live="polite">${ui.scanMsg?.text || ''}</div></div>` : '';
  const foot = editable ? `<div class="close-bar"><p>${resolved(o) ? t('close_hint', pk, u) : t('close_need')}</p><button class="btn xl ok" data-action="closePick" ${resolved(o) ? '' : 'disabled'}>${icon('check')}${t('close_btn')}</button></div>`
    : o.status === 'ARMADO' ? `<div class="close-bar"><p>${t('tl_done', o.bultos || 1)}</p><button class="btn xl dark" data-action="dispatch" data-id="${o.num}">${icon('truck')}${t('dispatch')}</button></div>` : '';
  const tl = `<ul class="tl">${o.tl.map((e) => `<li class="ok"><i></i><span><b>${hhmm(e.at)}</b> · ${t(e.k, ...(e.a || []))}</span></li>`).join('')}</ul>`;
  return head + scan + `<div class="card-h" style="padding-top:12px"><h2>${t('route')}</h2><small>${t('units', u)}</small></div><ul class="route">${rows}</ul>` + foot + (o.status !== 'EN_ARMADO' ? tl : '');
}
function refreshDetail() { const d = $('#detail'); if (d) d.innerHTML = detail(findO(ui.sel)); const q = $('#queueList'); if (q) q.innerHTML = queueList(); renderShell(); }
function doScan(code) {
  const o = findO(ui.sel); if (!o || o.status !== 'EN_ARMADO') return;
  code = String(code).trim(); if (!code) return;
  const it = o.items.find((i) => meta(i.sku).barcode === code || i.sku.toLowerCase() === code.toLowerCase());
  if (!it) { ui.scanMsg = { cls: 'bad', text: t('scan_err', code) }; refreshDetail(); const b = $('#scanBox'); if (b && !reduced) { b.classList.remove('shake'); void b.offsetWidth; b.classList.add('shake'); } focusScan(); return; }
  if (it.picked + it.miss >= it.qty) { ui.scanMsg = { cls: 'bad', text: t('scan_full', it.sku) }; refreshDetail(); focusScan(); return; }
  it.picked++; ui.scanMsg = { cls: 'ok', text: t('scan_ok', `${pname(it.sku)} · ${meta(it.sku).loc} (${it.picked}/${it.qty})`) }; save(); refreshDetail(); focusScan();
}
function focusScan() { const i = $('#scanIn'); if (i && matchMedia('(min-width: 861px)').matches) i.focus({ preventScroll: true }); }
function closeModal(o) {
  ui.bultos = ui.bultos || 1;
  const pk = pickedOf(o); const miss = o.items.reduce((a, i) => a + i.miss, 0);
  openModal(`<div class="modal-h"><h2>${t('close_t')} · <span class="mono">${o.num}</span></h2></div><div class="modal-b"><span class="small muted" style="font-size:12px;font-weight:600">${t('bultos')}</span>
  <div class="bultos">${[1, 2, 3].map((n) => `<button type="button" class="${ui.bultos === n ? 'on' : ''}" data-action="bultos" data-n="${n}">${n}</button>`).join('')}</div>
  <ul class="sumlist"><li><span>${t('sum_picked')}</span><b class="num">${pk}</b></li><li><span>${t('sum_miss')}</span><b class="num" style="color:${miss ? 'var(--warn)' : 'inherit'}">${miss}</b></li><li><span>${t('sinc')}</span><b>push.order.erp · shipping.label.generate</b></li></ul></div>
  <div class="modal-f"><button class="btn ghost" data-action="closeOverlay">${t('cancel')}</button><button class="btn ok" data-action="confirmClose">${icon('check')}${t('confirm')}</button></div>`);
}
function confirmClose() {
  const o = findO(ui.sel); const now = Date.now();
  o.items.forEach((i) => { const p = prod(i.sku); p.stock -= i.picked + i.miss; p.reserved -= i.qty; if (i.miss) log('stock', 'L_adjust', i.sku, i.miss); });
  log('stock', 'L_assembly', o.num, pickedOf(o));
  o.status = 'ARMADO'; o.bultos = ui.bultos || 1; o.tl.push({ k: 'tl_done', a: [o.bultos], at: now }); S.doneToday++;
  if (o.items.some((i) => i.miss)) enqueue('push.order.erp', o.num);
  enqueue('shipping.label.generate', o.num); if (o.src === 'PORTAL') enqueue('email.send', o.num);
  ui.scanMsg = null; save(); closeOverlay(); render(); toast(t('t_closed', o.num));
}

/* ───────── stock único ───────── */
function stockKpis() {
  const phys = S.products.reduce((a, p) => a + p.stock, 0), res = S.products.reduce((a, p) => a + p.reserved, 0);
  let ok = 0, tot = 0; S.products.forEach((p) => { tot += 3; ok += 1 + (p.sync.ml === 'ok') + (p.sync.erp === 'ok'); });
  const k = (l, v, s = '') => `<div class="card kpi"><span>${l}</span><b class="num">${v}</b>${s ? `<small>${s}</small>` : ''}</div>`;
  return k(t('s_skus'), S.products.length) + k(t('s_phys'), phys.toLocaleString(loc())) + k(t('s_res'), res) + k(t('s_sync'), `${ok}/${tot}`, ok === tot ? '✓' : '⟳');
}
const chip = (st, n) => `<span class="ch ${st === 'ok' ? '' : st}" title="${t('ch_' + st)}"><i></i><span class="num">${n}</span></span>`;
function stockRows() {
  const q = ui.q.trim().toLowerCase();
  const list = S.products.filter((p) => { const m = meta(p.sku); return (!ui.cat || m.cat === ui.cat) && (!q || `${p.sku} ${m.name.es} ${m.name.en} ${m.loc} ${m.fit}`.toLowerCase().includes(q)); });
  if (!list.length) return `<tr><td colspan="9"><div class="empty">${icon('search')}${lang === 'en' ? 'No products match' : 'No hay productos con ese filtro'}</div></td></tr>`;
  return list.map((p) => { const m = meta(p.sku), a = avail(p); return `<tr class="${flashSet.has(p.sku) ? 'hl' : ''}">
    <td class="full"><div class="prod"><span class="ic">${icon(m.cat)}</span><div><b>${esc(m.name[lang])}</b><small class="mono">${p.sku} · ${esc(m.fit)}</small></div></div></td>
    <td class="hide-m"><span class="mono" style="font-weight:700">${m.loc}</span></td><td class="r num hide-m">${p.stock}</td><td class="r num hide-m">${p.reserved || '—'}</td>
    <td class="r"><span class="avail num ${a <= 5 ? 'low' : ''}">${a}</span></td>
    <td>${chip('ok', a)}</td><td>${chip(p.sync.ml, p.sync.ml === 'ok' ? a : p.pub.ml)}</td><td>${chip(p.sync.erp, p.sync.erp === 'ok' ? a : p.pub.erp)}</td></tr>`; }).join('');
}
function vStock() {
  const opts = PRODUCTS.map((p) => `<option value="${p.sku}" ${ui.sellSku === p.sku ? 'selected' : ''}>${p.sku} · ${esc(p.name[lang])}</option>`).join('');
  return `<div><div class="grid k4" id="stockKpis">${stockKpis()}</div>
  <div class="grid mt" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)">
    <div class="card"><div class="card-h"><h2>${t('sell_t')}</h2></div><div class="card-b"><form class="sell" id="sellForm">
      <label class="field"><span>${t('sell_ch')}</span><select class="in" name="ch">${['ML', 'MOST'].map((c) => `<option value="${c}" ${ui.sellCh === c ? 'selected' : ''}>${t('src_' + c)}</option>`).join('')}</select></label>
      <label class="field"><span>${t('sell_sku')}</span><select class="in" name="sku">${opts}</select></label>
      <label class="field"><span>${t('sell_qty')}</span><input class="in num" name="qty" type="number" min="1" max="99" value="${ui.sellQty}"></label>
      <button class="btn" type="submit">${t('sell_btn')}</button></form></div></div>
    <div class="card"><div class="card-h"><h2>${t('flow_t')}</h2></div><div class="card-b"><div class="flow"><span class="node">${t('src_ML')} / ${t('src_PORTAL')} / ${t('src_ERP')}</span><span class="arrow">→</span><span class="node core">${t('flow_core')}</span><span class="arrow">→</span><span class="node">${t('flow_w')} · BullMQ</span><span class="arrow">→</span><span class="node">${t('src_ML')} + ERP</span></div></div></div>
  </div>
  <div class="card mt"><div class="filters"><label class="grow" style="position:relative"><span style="position:absolute;left:10px;top:10px;width:18px;color:var(--dim)">${icon('search')}</span><input class="in" style="padding-left:34px" data-model="q" value="${esc(ui.q)}" placeholder="${t('search')}" aria-label="${t('search')}"></label>
    <select class="in" data-model="cat" aria-label="${t('all_cats')}"><option value="">${t('all_cats')}</option>${Object.keys(CATS).map((c) => `<option value="${c}" ${ui.cat === c ? 'selected' : ''}>${CATS[c][lang]}</option>`).join('')}</select></div>
  <div class="tbl-wrap"><table class="tbl cards"><thead><tr><th>${t('th_prod')}</th><th class="hide-m">${t('th_loc')}</th><th class="r hide-m">${t('th_phys')}</th><th class="r hide-m">${t('th_res')}</th><th class="r">${t('th_avail')}</th><th>${t('th_portal')}</th><th>${t('th_ml')}</th><th>${t('th_erp')}</th></tr></thead><tbody id="stockBody">${stockRows()}</tbody></table></div></div></div>`;
}

/* ───────── portal B2B ───────── */
const price = (sku) => Math.round(meta(sku).base * LISTS[S.list] / 100);
function stkLabel(p) { const a = avail(p); return `<span class="stk ${a <= 0 ? 'out' : a <= 5 ? 'low' : ''}" data-stk="${p.sku}">${a <= 0 ? t('p_out') : a <= 5 ? t('p_low', a) : t('p_stk', a)}</span>`; }
function myOrders() {
  const mine = S.orders.filter((o) => o.src === 'PORTAL' && o.cust === PORTAL_CUST).slice().reverse().slice(0, 4);
  return mine.map((o) => `<div class="mo"><b>${o.num}</b><span class="muted">${ago(o.at)}</span><span class="pill ${o.status === 'EN_ARMADO' ? 'acc' : o.status === 'ARMADO' ? 'ok' : o.status === 'DESPACHADO' ? 'dark' : ''}">${t(o.status)}</span></div>`).join('');
}
function cartHtml() {
  const lines = Object.entries(S.cart).filter(([, q]) => q > 0);
  const sub = lines.reduce((a, [sku, q]) => a + price(sku) * q, 0); const iva = Math.round(sub * .21);
  return `<h3>${t('cart')} <span class="pill">${lines.reduce((a, [, q]) => a + q, 0)}</span></h3>
  ${lines.length ? lines.map(([sku, q]) => `<div class="cline"><b>${esc(pname(sku))}</b><span class="num">${money(price(sku) * q)}</span><small class="mono">${q} × ${money(price(sku))}</small><button class="x" data-action="rmCart" data-sku="${sku}">${t('remove')}</button></div>`).join('')
    : `<p class="muted" style="font-size:13px;margin:4px 0">${t('cart_empty')}</p>`}
  <div class="tot"><span>${t('subtotal')} · ${t('p_list', S.list)}</span><span class="num">${money(sub)}</span></div><div class="tot"><span>${t('iva')}</span><span class="num">${money(iva)}</span></div>
  <div class="tot big"><span>${t('total')}</span><span class="num">${money(sub + iva)}</span></div>
  <button class="btn" data-action="sendOrder" ${lines.length ? '' : 'disabled'}>${t('send')}</button>
  <h3 style="margin-top:10px">${t('my_orders')}</h3><div class="myorders" id="myOrders">${myOrders()}</div>`;
}
function pgrid() {
  const q = ui.pq.trim().toLowerCase();
  const list = PRODUCTS.filter((m) => (!ui.pcat || m.cat === ui.pcat) && (!q || `${m.sku} ${m.name[lang]} ${m.fit}`.toLowerCase().includes(q)));
  if (!list.length) return `<div class="empty" style="grid-column:1/-1">${icon('search')}${lang === 'en' ? 'No parts match your search' : 'No encontramos repuestos con esa búsqueda'}</div>`;
  return list.map((m) => { const p = prod(m.sku); return `<div class="pc"><span class="ic">${icon(m.cat)}</span><small class="mono">${m.sku} · ${esc(m.fit)}</small><b>${esc(m.name[lang])}</b>
    <div class="price"><strong class="num">${money(price(m.sku))}</strong><s class="num">${money(m.base)}</s></div>${stkLabel(p)}
    <div class="add"><input class="in num" type="number" min="1" value="1" id="q-${m.sku}" aria-label="${t('sell_qty')}"><button class="btn sm" data-action="addCart" data-sku="${m.sku}" ${avail(p) > 0 ? '' : 'disabled'}>${icon('cart')}${t('p_add')}</button></div></div>`; }).join('');
}
function vPortal() {
  const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="7" fill="var(--acc)"/><path d="M9 23V9h3.2l7.6 9.4V9H23v14h-3.2L12.2 13.6V23z" fill="#fff"/></svg>`;
  return `<div class="portal"><div class="p-top"><div class="p-logo">${logo}Norpar <span>· ${t('p_portal')}</span></div><div class="p-acct"><span class="av">SJ</span><span>${esc(PORTAL_CUST)} · <b>${t('p_list', S.list)}</b></span></div></div>
  <div class="p-hero"><div><h2>${t('p_welcome')}</h2><p>${t('p_welcome_s')}</p></div><div class="row"><span style="font-size:12px;color:#c9c5bf">${t('p_viewas')}</span><div class="seg">${Object.keys(LISTS).map((l) => `<button type="button" class="${S.list === l ? 'on' : ''}" data-action="list" data-v="${l}">${l}</button>`).join('')}</div></div></div>
  <div class="p-body"><div class="p-cat"><label style="position:relative;display:block"><span style="position:absolute;left:10px;top:10px;width:18px;color:var(--dim)">${icon('search')}</span><input class="in" style="padding-left:34px" data-model="pq" value="${esc(ui.pq)}" placeholder="${t('p_search')}" aria-label="${t('p_search')}"></label>
    <div class="chips"><button type="button" class="${!ui.pcat ? 'on' : ''}" data-action="pcat" data-v="">${t('all')}</button>${Object.keys(CATS).map((c) => `<button type="button" class="${ui.pcat === c ? 'on' : ''}" data-action="pcat" data-v="${c}">${CATS[c][lang]}</button>`).join('')}</div>
    <div class="pgrid" id="pgrid">${pgrid()}</div></div>
  <aside class="cart" id="cart">${cartHtml()}</aside></div></div>`;
}

/* ───────── colas ───────── */
function qGrid() {
  return QUEUES.map((q) => { const js = S.jobs.filter((j) => j.q === q); const c = (s) => js.filter((j) => j.state === s).length;
    return `<div class="card qbox"><div class="qn"><span>${q}</span><em>${q.includes('erp') ? 'ERP' : q.startsWith('ml') ? 'marketplace' : 'hub'}</em></div><div class="qstats"><div><b class="num">${c('waiting') + c('delayed')}</b><span>${t('qs_wait')}</span></div><div class="a"><b class="num">${c('active')}</b><span>${t('qs_act')}</span></div><div><b class="num">${(S.qdone[q] || 0).toLocaleString(loc())}</b><span>${t('qs_done')}</span></div><div class="f"><b class="num">${c('failed')}</b><span>${t('qs_fail')}</span></div></div></div>`; }).join('');
}
function jobsTable() {
  const order = { active: 0, delayed: 1, waiting: 2, failed: 3, completed: 4 };
  const list = S.jobs.slice().sort((a, b) => order[a.state] - order[b.state] || b.id - a.id).slice(0, 14);
  if (!list.length) return `<tr><td colspan="5"><div class="empty">${t('no_jobs')}</div></td></tr>`;
  return list.map((j) => {
    const st = j.state === 'delayed' ? t('j_delayed', Math.max(0, Math.ceil((j.nextAt - Date.now()) / 1000))) : t('j_' + j.state);
    const extra = j.state === 'active' ? `<span class="jprog"><i style="transform:scaleX(${j.progress || 0})"></i></span>` : j.state === 'failed' ? `<button class="btn ghost xs" data-action="retry" data-id="${j.id}">${t('retry')}</button>` : j.state === 'delayed' ? `<button class="btn ghost xs" data-action="runNow" data-id="${j.id}">${t('run_now')}</button>` : j.err && j.state === 'completed' ? '' : '';
    return `<tr><td class="full"><span class="mono" style="font-weight:700">#${j.id}</span> <span class="muted mono">${esc(j.ref || '')}</span></td><td class="mono hide-m">${j.q}</td>
    <td><span class="st-badge st-${j.state}">${st}</span>${j.err && j.state !== 'completed' ? `<div class="small muted mono" style="font-size:11px">${esc(j.err)}</div>` : ''}</td><td class="num hide-m">${j.attempts}/${MAX_ATT}</td><td class="r">${extra}</td></tr>`;
  }).join('');
}
function logLines() {
  return S.logs.map((l) => `<div><span class="ts">${hms(l.ts)}</span> <span class="t-${l.tag}">[${l.tag}]</span> ${esc(t(l.k, ...(l.a || [])))}</div>`).join('');
}
function vQueues() {
  const tg = (k, label, cls = '') => `<div class="tg"><button class="toggle ${S[k] ? 'on' : ''} ${cls}" role="switch" aria-checked="${!!S[k]}" data-action="toggle" data-k="${k}" aria-label="${label}"></button>${label}</div>`;
  return `<div><div class="card"><div class="card-h"><h2>${t('q_ctrl')}</h2></div><div class="card-b ctrls">${tg('traffic', t('c_traffic'))}${tg('erpDown', t('c_erp'), 'danger')}${tg('paused', t('c_pause'))}</div></div>
  <div class="qgrid mt" id="qgrid">${qGrid()}</div>
  <div class="mon mt"><div class="card"><div class="card-h"><h2>${t('jobs_t')}</h2><small>BullMQ · concurrency ${CONC} · backoff 2ⁿ s</small></div><div class="tbl-wrap"><table class="tbl cards jobs"><thead><tr><th>${t('th_job')}</th><th class="hide-m">${t('th_queue')}</th><th>${t('th_state')}</th><th class="hide-m">${t('th_try')}</th><th></th></tr></thead><tbody id="jobs">${jobsTable()}</tbody></table></div></div>
  <div class="card"><div class="card-h"><h2>${t('log_t')}</h2><small>pino · json</small></div><div class="card-b"><div class="log" id="log" role="log">${logLines()}</div></div></div></div></div>`;
}

/* ───────── overlay & toasts ───────── */
function openModal(html) { const o = $('#overlay'); o.innerHTML = `<div class="scrim" data-action="closeOverlay"></div><div class="modal" role="dialog" aria-modal="true">${html}</div>`; requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add('on'))); }
function closeOverlay() { const o = $('#overlay'); o.classList.remove('on'); setTimeout(() => { if (!o.classList.contains('on')) o.innerHTML = ''; }, 250); }
function toast(msg, kind = '', action = null) {
  const el = document.createElement('div'); el.className = 'toast ' + kind; el.innerHTML = `<span>${esc(msg)}</span>${action ? `<button type="button" data-action="${action.a}" data-id="${action.id}">${esc(action.label)}</button>` : ''}`;
  $('#toasts').appendChild(el); setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, action ? 5200 : 3400);
}

/* ───────── eventos ───────── */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]'); if (!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  switch (a) {
    case 'go': ui.view = el.dataset.view; render(); window.scrollTo(0, 0); break;
    case 'lang': { lang = el.dataset.lang; const u = new URL(location.href); if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u); render(); break; }
    case 'reset': if (confirm(t('reset_q'))) { localStorage.removeItem(KEY + 'state'); S = seed(); Object.assign(ui, { view: 'pick', sel: 'P-1041', tab: 'pending', q: '', cat: '', pq: '', pcat: '', scanMsg: null, mDetail: false, nextMl: 0, nextErp: 0 }); closeOverlay(); render(); } break;
    case 'closeOverlay': closeOverlay(); break;
    case 'tab': ui.tab = el.dataset.v; render(); break;
    case 'selOrder': ui.sel = id; ui.scanMsg = null; ui.mDetail = true; render(); if (matchMedia('(max-width: 860px)').matches) window.scrollTo(0, 0); focusScan(); break;
    case 'backQueue': ui.mDetail = false; render(); break;
    case 'startPick': { const o = findO(id); o.status = 'EN_ARMADO'; o.tl.push({ k: 'tl_pick', at: Date.now() }); save(); render(); focusScan(); break; }
    case 'simScan': { const o = findO(ui.sel); const next = routeOf(o).find((i) => i.picked + i.miss < i.qty); if (!next) return; const inp = $('#scanIn'); const code = meta(next.sku).barcode; if (inp) inp.value = code; setTimeout(() => doScan(code), reduced ? 0 : 160); break; }
    case 'badScan': { const o = findO(ui.sel); const other = PRODUCTS.find((p) => !o.items.some((i) => i.sku === p.sku)); doScan(other ? other.barcode : '7790000000000'); break; }
    case 'plus': { const it = findO(ui.sel).items.find((i) => i.sku === el.dataset.sku); if (it.picked + it.miss < it.qty) it.picked++; ui.scanMsg = null; save(); refreshDetail(); break; }
    case 'minus': { const it = findO(ui.sel).items.find((i) => i.sku === el.dataset.sku); if (it.picked > 0) it.picked--; save(); refreshDetail(); break; }
    case 'miss': { const it = findO(ui.sel).items.find((i) => i.sku === el.dataset.sku); it.miss = it.miss ? 0 : it.qty - it.picked; save(); refreshDetail(); break; }
    case 'closePick': ui.bultos = 1; closeModal(findO(ui.sel)); break;
    case 'bultos': ui.bultos = +el.dataset.n; document.querySelectorAll('.bultos button').forEach((b) => b.classList.toggle('on', +b.dataset.n === ui.bultos)); break;
    case 'confirmClose': confirmClose(); break;
    case 'dispatch': { const o = findO(id); o.status = 'DESPACHADO'; o.tl.push({ k: 'tl_sent', at: Date.now() }); save(); render(); toast(t('t_dispatched', o.num)); break; }
    case 'toggle': { const k = el.dataset.k; S[k] = !S[k]; if (k === 'erpDown') log(S.erpDown ? 'err' : 'erp', S.erpDown ? 'L_erp_down' : 'L_erp_up'); if (k === 'paused') log('worker', S.paused ? 'L_pause' : 'L_resume'); if (k === 'traffic' && S.traffic) { ui.nextMl = Date.now() + 1500; } el.classList.toggle('on', S[k]); el.setAttribute('aria-checked', S[k]); save(); lastLive = 0; live(); break; }
    case 'retry': { const j = S.jobs.find((x) => x.id === +id); j.state = 'waiting'; j.attempts = 0; j.err = null; log('worker', 'L_retry', `${j.q} #${j.id}`); if (j.data?.sku) { const p = prod(j.data.sku); if (j.q === 'ml.publish.change') p.sync.ml = 'pending'; if (j.q === 'push.stock.erp') p.sync.erp = 'pending'; } save(); lastLive = 0; live(); break; }
    case 'runNow': { const j = S.jobs.find((x) => x.id === +id); j.nextAt = Date.now(); lastLive = 0; live(); break; }
    case 'list': S.list = el.dataset.v; save(); render(); break;
    case 'pcat': ui.pcat = el.dataset.v; render(); break;
    case 'addCart': { const sku = el.dataset.sku; const n = Math.max(1, parseInt($('#q-' + sku)?.value, 10) || 1); const p = prod(sku); const want = (S.cart[sku] || 0) + n; if (want > avail(p)) { toast(t('oversell', sku, avail(p)), 'bad'); return; } S.cart[sku] = want; save(); $('#cart').innerHTML = cartHtml(); renderShell(); toast(t('t_added', pname(sku))); break; }
    case 'rmCart': delete S.cart[el.dataset.sku]; save(); $('#cart').innerHTML = cartHtml(); renderShell(); break;
    case 'sendOrder': { const lines = Object.entries(S.cart).filter(([, q]) => q > 0); const o = sale('PORTAL', lines, PORTAL_CUST); if (!o) return; S.cart = {}; save(); render(); toast(t('t_order', o.num), 'acc', { a: 'seeOrder', id: o.num, label: t('see_queue') }); break; }
    case 'seeOrder': ui.view = 'pick'; ui.tab = 'pending'; ui.sel = id; ui.mDetail = true; render(); window.scrollTo(0, 0); break;
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && e.target.id === 'scanIn') { e.preventDefault(); const v = e.target.value; e.target.value = ''; doScan(v); }
  if (e.key === 'Escape' && $('#overlay').classList.contains('on')) closeOverlay();
});
document.addEventListener('input', (e) => {
  const el = e.target; if (!el.dataset.model) return; ui[el.dataset.model] = el.value;
  if (el.dataset.model === 'q') $('#stockBody').innerHTML = stockRows();
  if (el.dataset.model === 'pq') $('#pgrid').innerHTML = pgrid();
});
document.addEventListener('change', (e) => { const el = e.target; if (el.dataset.model === 'cat') { ui.cat = el.value; $('#stockBody').innerHTML = stockRows(); } });
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'sellForm') return; e.preventDefault(); const f = e.target;
  ui.sellCh = f.ch.value; ui.sellSku = f.sku.value; ui.sellQty = Math.max(1, parseInt(f.qty.value, 10) || 1);
  const o = sale(ui.sellCh, [[ui.sellSku, ui.sellQty]], ui.sellCh === 'ML' ? `${t('cust_ml')} #${4476 + S.seq.ML % 100}` : t('cust_most'));
  if (o) { flashRow(ui.sellSku); lastLive = 0; live(); toast(t('t_sale', t('src_' + ui.sellCh), o.num), 'acc', { a: 'seeOrder', id: o.num, label: t('see_queue') }); }
});

render();
setInterval(tick, 300);
})();
