(() => {
'use strict';
const KEY = 'demo-concesionaria-';
const params = new URLSearchParams(location.search);
let lang = params.get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ───────────── i18n ───────────── */
const T = {
  es: {
    brandSub: 'Multimarca · Gestión', userRole: 'Administración', branch: 'Casa central', reset: 'Reiniciar demo',
    stamp: 'Demo recreada · datos de ejemplo',
    nav_dashboard: 'Dashboard', nav_stock: 'Stock', nav_import: 'Importar lista', nav_fin: 'Financiación', nav_cash: 'Caja del día', nav_web: 'Catálogo web',
    sub_dashboard: 'Resumen del negocio en vivo', sub_stock: 'Unidades 0 km y usadas, con precios calculados', sub_import: 'Listas de proveedores con formatos distintos, mapeo de columnas por proveedor',
    sub_fin: 'Simulador y planes de financiación propia en cuotas', sub_cash: 'Movimientos de hoy, separados por moneda', sub_web: 'Lo que ve el cliente, conectado al stock en tiempo real',
    k_avail: 'Unidades disponibles', k_value: 'Stock valorizado a contado', k_sales: 'Ventas del mes', k_overdue: 'Cuotas vencidas',
    k_units: 'unidades', k_prev: (m) => `mes en curso · ${m}: 22`, k_transit: 'en camino', k_plans: 'planes en mora',
    ch_sales: 'Ventas por mes', ch_sales_s: 'Unidades vendidas, últimos 6 meses', ch_mix: 'Stock por marca', ch_mix_s: 'Unidades disponibles y reservadas',
    ch_coll: 'Cobranza de cuotas', ch_coll_s: 'Esperado vs. cobrado (ARS)', expected: 'Esperado', collected: 'Cobrado', alerts: 'Alertas', alerts_s: 'Generadas por los workers de la cola',
    al_stag: 'Unidad estancada', al_stag_d: (d) => `${d} días en stock sin venderse`, al_over: 'Cuota vencida', al_over_d: (n, a) => `${n} cuota(s) · ${a}`, al_lead: 'Consulta desde la web', al_lead_d: 'Pidió info por WhatsApp',
    al_transit: 'Unidad en camino', al_transit_d: 'Ingresa con la próxima entrega del proveedor', al_none: 'Sin alertas por ahora', units_s: 'u.',
    search_units: 'Buscar marca, modelo, color o chasis…', all_brands: 'Todas las marcas', all_status: 'Todos los estados', all_cond: '0 km y usadas', all_types: 'Motos y scooters',
    new_unit: 'Nueva unidad', results: (n) => `${n} unidades`,
    th_unit: 'Unidad', th_year: 'Año', th_status: 'Estado', th_cond: 'Condición', th_cost: 'Costo', th_cash: 'Contado', th_list: 'Lista', th_days: 'Días', th_web: 'Web',
    AVAILABLE: 'Disponible', RESERVED: 'Reservada', SOLD: 'Vendida', IN_TRANSIT: 'En camino', NEW: '0 km', USED: 'Usada', street: 'Calle', enduro: 'Enduro', scooter: 'Scooter',
    empty_units: 'No hay unidades con esos filtros', clear_filters: 'Limpiar filtros',
    d_chassis: 'Chasis', d_engine: 'Motor', d_cc: 'Cilindrada', d_color: 'Color', d_provider: 'Proveedor', d_entered: 'Ingreso', d_profit: 'Ganancia', d_listp: 'Recargo lista',
    d_cost: 'Costo', d_cash: 'Precio contado', d_list: 'Precio de lista', d_pending: 'Bajo pedido (sin chasis)',
    sw_web: 'Mostrar en el catálogo web', sw_web_s: 'Se publica al instante en la página pública', sw_price: 'Ocultar precio', sw_price_s: 'La web muestra «Consultar precio»',
    sw_fin: 'Financiable en cuotas', sw_fin_s: 'Muestra «12 cuotas de…» en la web',
    a_reserve: 'Reservar', a_unreserve: 'Liberar reserva', a_sell: 'Vender contado', a_finance: 'Financiar', a_arrived: 'Marcar como ingresada',
    t_reserved: 'Unidad reservada', t_released: 'Reserva liberada', t_sold: (a) => `Venta registrada en caja: ${a}`, t_arrived: 'Unidad ingresada al stock', t_saved: 'Unidad guardada',
    f_brand: 'Marca', f_model: 'Modelo', f_year: 'Año', f_color: 'Color', f_cc: 'Cilindrada (cc)', f_kind: 'Tipo', f_cond: 'Condición', f_status: 'Estado', f_cost: 'Costo', f_cur: 'Moneda',
    f_profit: 'Ganancia %', f_listp: 'Recargo lista %', f_preview: 'Precios calculados', save: 'Guardar', cancel: 'Cancelar', close: 'Cerrar', req: 'Completá modelo y costo',
    st1: 'Archivo', st2: 'Mapeo de columnas', st3: 'Vista previa', st4: 'Aplicado',
    pick_file: 'Elegí una lista de ejemplo o pegá las filas', or_paste: 'Pegar desde Excel', paste_ph: 'Pegá acá filas copiadas de Excel (separadas por tabulación o punto y coma)…', use_paste: 'Usar texto pegado', paste_as: 'Proveedor',
    rows: 'filas', raw: 'Planilla tal como llegó', map_title: 'Qué es cada columna', remembered: 'Mapeo recordado para este proveedor', detected: 'Mapeo detectado automáticamente',
    m_header: 'Fila de encabezado', m_none: 'Sin encabezado', m_row: (n) => `Fila ${n}`, m_brand: 'Marca', m_model: 'Modelo', m_price: 'Precio de costo', m_cur: 'Moneda',
    m_fixed: (b) => `Fija: ${b}`, m_detect: 'Detectar en la descripción', m_col: (n) => `Columna ${n}`,
    prev_title: 'Cambios que se van a aplicar', c_up: 'suben', c_down: 'bajan', c_eq: 'sin cambio', c_new: 'nuevas bajo pedido', c_err: 'con error',
    th_brandmodel: 'Marca · modelo', th_now: 'Costo actual', th_new: 'Costo nuevo', th_delta: 'Δ', th_newcash: 'Nuevo contado', th_newlist: 'Nueva lista', th_matches: 'Unidades',
    is_new: 'Nuevo · bajo pedido', bad_row: 'Precio ilegible', apply: (n) => `Aplicar ${n} cambios`, applied: 'Lista aplicada', applied_d: (u, n) => `${u} unidades actualizadas · ${n} creadas bajo pedido`,
    go_stock: 'Ver en stock', import_again: 'Importar otra lista', last_imports: 'Últimas importaciones', no_imports: 'Todavía no importaste ninguna lista',
    sim: 'Simulador', sim_unit: 'Unidad', sim_other: 'Otro concepto (precio manual)', sim_concept: 'Concepto', sim_price: 'Precio a financiar', sim_down: 'Anticipo', sim_n: 'Cantidad de cuotas', sim_rate: 'Interés del plan %',
    sim_start: 'Primer vencimiento', sim_client: 'Cliente', sim_client_ph: 'Nombre y apellido', sim_financed: 'Monto financiado', sim_cuota: 'Valor de cuota', sim_total: 'Total a pagar', sim_interest: 'Interés',
    sched: 'Calendario de cuotas', th_n: 'N°', th_due: 'Vencimiento', th_amount: 'Importe', th_balance: 'Saldo', last_note: 'última: absorbe el redondeo',
    exact: 'Σ cuotas = monto financiado, al centavo', create_plan: 'Crear plan', need_client: 'Cargá el nombre del cliente', need_price: 'El anticipo tiene que ser menor al precio',
    t_plan: (c) => `Plan creado para ${c} · anticipo cobrado en caja`, plans: 'Planes activos', th_client: 'Cliente', th_concept: 'Concepto', th_progress: 'Cuotas pagas', th_next: 'Próximo venc.', th_owed: 'Saldo',
    ACTIVE: 'Al día', DELINQUENT: 'En mora', COMPLETED: 'Cancelado', pay: 'Cobrar', pay_title: 'Registrar pago', pay_amount: 'Importe recibido', pay_method: 'Medio de pago', pay_apply: 'Se imputa a las cuotas en orden, empezando por la más vieja.',
    t_paid: (a) => `Pago de ${a} imputado y registrado en caja`, overdue: 'vencida',
    i_in: 'Ingresos', i_out: 'Egresos', bal: 'Saldo', bal_usd: 'Saldo en dólares', today: 'Hoy', movs: 'Movimientos', all: 'Todas', l_MOTO: 'Motos', l_GENERAL: 'General',
    INCOME: 'Ingreso', EXPENSE: 'Egreso', m_cash: 'Efectivo', m_transfer: 'Transferencia', m_card: 'Cupón tarjeta', th_time: 'Hora', th_desc: 'Descripción', th_line: 'Línea', th_method: 'Medio', th_type: 'Tipo',
    add_mov: 'Agregar', desc_ph: 'Ej.: venta de casco, flete…', t_mov: 'Movimiento agregado a la caja', by_method: 'Por medio de pago', no_movs: 'Sin movimientos en esta línea',
    web_hero: 'Tu próxima moto <em>está acá</em>.', web_hero_p: '0 km y usadas seleccionadas, con financiación propia en cuotas fijas. Stock actualizado al minuto.',
    web_all: 'Todas', web_nav: ['Catálogo', 'Usados', 'Service', 'Financiación', 'Contacto'], web_cash: 'Contado', web_ask: 'Consultar precio', web_cuotas: (c) => `o 12 cuotas de ${c}`,
    web_res: 'Reservada', web_used: 'Usada', web_empty: 'No hay unidades publicadas de esta marca', web_cta: 'Consultar por WhatsApp', web_sent: 'Consulta enviada (simulada). Aparece como alerta en el panel.',
    web_note: 'Las unidades que vendés, reservás u ocultás en el panel cambian acá al instante.', t_lead: 'Nueva consulta desde la web',
    reset_q: '¿Reiniciar la demo? Se borran los cambios.', ago: (d) => `hace ${d} d`
  },
  en: {
    brandSub: 'Multi-brand · Management', userRole: 'Administration', branch: 'Main branch', reset: 'Reset demo',
    stamp: 'Recreated demo · sample data',
    nav_dashboard: 'Dashboard', nav_stock: 'Stock', nav_import: 'Import price list', nav_fin: 'Financing', nav_cash: 'Daily cash', nav_web: 'Web catalog',
    sub_dashboard: 'Live business overview', sub_stock: 'New and used units, with computed prices', sub_import: 'Supplier lists in different formats, per-supplier column mapping',
    sub_fin: 'In-house installment financing: simulator and plans', sub_cash: "Today's movements, split by currency", sub_web: 'What customers see, tied to stock in real time',
    k_avail: 'Available units', k_value: 'Stock value at cash price', k_sales: 'Sales this month', k_overdue: 'Overdue installments',
    k_units: 'units', k_prev: (m) => `month to date · ${m}: 22`, k_transit: 'in transit', k_plans: 'plans in arrears',
    ch_sales: 'Sales per month', ch_sales_s: 'Units sold, last 6 months', ch_mix: 'Stock by brand', ch_mix_s: 'Available and reserved units',
    ch_coll: 'Installment collection', ch_coll_s: 'Expected vs. collected (ARS)', expected: 'Expected', collected: 'Collected', alerts: 'Alerts', alerts_s: 'Raised by the queue workers',
    al_stag: 'Stagnant unit', al_stag_d: (d) => `${d} days in stock without selling`, al_over: 'Overdue installment', al_over_d: (n, a) => `${n} installment(s) · ${a}`, al_lead: 'Web inquiry', al_lead_d: 'Asked for info via WhatsApp',
    al_transit: 'Unit in transit', al_transit_d: "Arrives with the supplier's next delivery", al_none: 'No alerts for now', units_s: 'u.',
    search_units: 'Search brand, model, color or chassis…', all_brands: 'All brands', all_status: 'All statuses', all_cond: 'New and used', all_types: 'Motorcycles and scooters',
    new_unit: 'New unit', results: (n) => `${n} units`,
    th_unit: 'Unit', th_year: 'Year', th_status: 'Status', th_cond: 'Condition', th_cost: 'Cost', th_cash: 'Cash', th_list: 'List', th_days: 'Days', th_web: 'Web',
    AVAILABLE: 'Available', RESERVED: 'Reserved', SOLD: 'Sold', IN_TRANSIT: 'In transit', NEW: 'New', USED: 'Used', street: 'Street', enduro: 'Enduro', scooter: 'Scooter',
    empty_units: 'No units match those filters', clear_filters: 'Clear filters',
    d_chassis: 'Chassis', d_engine: 'Engine', d_cc: 'Displacement', d_color: 'Color', d_provider: 'Supplier', d_entered: 'Entered', d_profit: 'Margin', d_listp: 'List markup',
    d_cost: 'Cost', d_cash: 'Cash price', d_list: 'List price', d_pending: 'On order (no chassis yet)',
    sw_web: 'Show in web catalog', sw_web_s: 'Published instantly on the public page', sw_price: 'Hide price', sw_price_s: 'The website shows "Ask for price"',
    sw_fin: 'Installments available', sw_fin_s: 'Shows "12 installments of…" on the website',
    a_reserve: 'Reserve', a_unreserve: 'Release reservation', a_sell: 'Cash sale', a_finance: 'Finance', a_arrived: 'Mark as arrived',
    t_reserved: 'Unit reserved', t_released: 'Reservation released', t_sold: (a) => `Sale recorded in cash: ${a}`, t_arrived: 'Unit added to stock', t_saved: 'Unit saved',
    f_brand: 'Brand', f_model: 'Model', f_year: 'Year', f_color: 'Color', f_cc: 'Displacement (cc)', f_kind: 'Type', f_cond: 'Condition', f_status: 'Status', f_cost: 'Cost', f_cur: 'Currency',
    f_profit: 'Margin %', f_listp: 'List markup %', f_preview: 'Computed prices', save: 'Save', cancel: 'Cancel', close: 'Close', req: 'Fill in model and cost',
    st1: 'File', st2: 'Column mapping', st3: 'Preview', st4: 'Applied',
    pick_file: 'Pick a sample list or paste rows', or_paste: 'Paste from Excel', paste_ph: 'Paste rows copied from Excel here (tab or semicolon separated)…', use_paste: 'Use pasted text', paste_as: 'Supplier',
    rows: 'rows', raw: 'Sheet as received', map_title: 'What each column is', remembered: 'Mapping remembered for this supplier', detected: 'Mapping auto-detected',
    m_header: 'Header row', m_none: 'No header', m_row: (n) => `Row ${n}`, m_brand: 'Brand', m_model: 'Model', m_price: 'Cost price', m_cur: 'Currency',
    m_fixed: (b) => `Fixed: ${b}`, m_detect: 'Detect from description', m_col: (n) => `Column ${n}`,
    prev_title: 'Changes to be applied', c_up: 'go up', c_down: 'go down', c_eq: 'unchanged', c_new: 'new on order', c_err: 'with errors',
    th_brandmodel: 'Brand · model', th_now: 'Current cost', th_new: 'New cost', th_delta: 'Δ', th_newcash: 'New cash', th_newlist: 'New list', th_matches: 'Units',
    is_new: 'New · on order', bad_row: 'Unreadable price', apply: (n) => `Apply ${n} changes`, applied: 'Price list applied', applied_d: (u, n) => `${u} units updated · ${n} created on order`,
    go_stock: 'View in stock', import_again: 'Import another list', last_imports: 'Recent imports', no_imports: "You haven't imported any list yet",
    sim: 'Simulator', sim_unit: 'Unit', sim_other: 'Other item (manual price)', sim_concept: 'Item', sim_price: 'Price to finance', sim_down: 'Down payment', sim_n: 'Number of installments', sim_rate: 'Plan interest %',
    sim_start: 'First due date', sim_client: 'Customer', sim_client_ph: 'Full name', sim_financed: 'Financed amount', sim_cuota: 'Installment', sim_total: 'Total to pay', sim_interest: 'Interest',
    sched: 'Installment schedule', th_n: '#', th_due: 'Due date', th_amount: 'Amount', th_balance: 'Balance', last_note: 'last: absorbs rounding',
    exact: 'Σ installments = financed amount, to the cent', create_plan: 'Create plan', need_client: "Enter the customer's name", need_price: 'Down payment must be lower than the price',
    t_plan: (c) => `Plan created for ${c} · down payment recorded in cash`, plans: 'Active plans', th_client: 'Customer', th_concept: 'Item', th_progress: 'Paid', th_next: 'Next due', th_owed: 'Balance',
    ACTIVE: 'Up to date', DELINQUENT: 'In arrears', COMPLETED: 'Paid off', pay: 'Collect', pay_title: 'Record payment', pay_amount: 'Amount received', pay_method: 'Payment method', pay_apply: 'Applied to installments in order, oldest first.',
    t_paid: (a) => `Payment of ${a} applied and recorded in cash`, overdue: 'overdue',
    i_in: 'Income', i_out: 'Expenses', bal: 'Balance', bal_usd: 'USD balance', today: 'Today', movs: 'Movements', all: 'All', l_MOTO: 'Motorcycles', l_GENERAL: 'General',
    INCOME: 'Income', EXPENSE: 'Expense', m_cash: 'Cash', m_transfer: 'Bank transfer', m_card: 'Card voucher', th_time: 'Time', th_desc: 'Description', th_line: 'Line', th_method: 'Method', th_type: 'Type',
    add_mov: 'Add', desc_ph: 'E.g.: helmet sale, freight…', t_mov: 'Movement added to cash', by_method: 'By payment method', no_movs: 'No movements on this line',
    web_hero: 'Your next motorcycle <em>is right here</em>.', web_hero_p: 'Hand-picked new and used bikes, with in-house fixed-installment financing. Stock updated by the minute.',
    web_all: 'All', web_nav: ['Catalog', 'Used', 'Service', 'Financing', 'Contact'], web_cash: 'Cash', web_ask: 'Ask for price', web_cuotas: (c) => `or 12 installments of ${c}`,
    web_res: 'Reserved', web_used: 'Used', web_empty: 'No published units for this brand', web_cta: 'Ask on WhatsApp', web_sent: 'Inquiry sent (simulated). It shows up as an alert in the panel.',
    web_note: 'Units you sell, reserve or hide in the panel change here instantly.', t_lead: 'New inquiry from the website',
    reset_q: 'Reset the demo? Your changes will be lost.', ago: (d) => `${d} d ago`
  }
};
const t = (k, ...a) => { const v = T[lang][k] ?? T.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const L = (o) => (o && typeof o === 'object' && 'es' in o ? o[lang] : o);

/* ───────────── dinero y fechas ───────────── */
const loc = () => (lang === 'en' ? 'en-US' : 'es-AR');
const fmt = (n, cur = 'ARS') => (cur === 'USD' ? 'US$ ' : '$ ') + Math.round(n).toLocaleString(loc());
const fmtC = (c) => { const neg = c < 0; c = Math.abs(c); const p = Math.floor(c / 100), d = c % 100; return (neg ? '−' : '') + '$ ' + p.toLocaleString(loc()) + (lang === 'en' ? '.' : ',') + String(d).padStart(2, '0'); };
const fmtShort = (n) => { if (n >= 1e6) return '$' + (n / 1e6).toLocaleString(loc(), { maximumFractionDigits: 1 }) + 'M'; if (n >= 1e3) return '$' + Math.round(n / 1e3) + 'k'; return '$' + n; };
const digits = (v) => parseInt(String(v).replace(/\D/g, ''), 10) || 0;
const DAY = 864e5;
const today0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const addDays = (n) => new Date(today0().getTime() + n * DAY);
const addMonths = (date, m) => { const d = new Date(date); const day = d.getDate(); d.setDate(1); d.setMonth(d.getMonth() + m); const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate(); d.setDate(Math.min(day, last)); return d; };
const fmtDate = (d) => new Date(d).toLocaleDateString(loc(), { day: '2-digit', month: '2-digit', year: 'numeric' });
const monthName = (d) => new Date(d).toLocaleDateString(loc(), { month: 'short' }).replace('.', '');
const iso = (d) => { const x = new Date(d); return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`; };
const fromIso = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const nowTime = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };
function prices(v) { const cash = Math.round(v.cost * (100 + v.profit) / 100); const list = Math.round(cash * (100 + v.listP) / 100); return { cash, list }; }
const RATES = { 3: 12, 6: 24, 12: 48, 18: 72 };
const cuota12 = (list) => Math.ceil(list * (100 + RATES[12]) / 100 / 12);

/* ───────────── datos de ejemplo ───────────── */
const COLORS = {
  rojo: { es: 'Rojo', en: 'Red', hex: '#e2453c' }, negro: { es: 'Negro', en: 'Black', hex: '#3b3e47' }, blanco: { es: 'Blanco', en: 'White', hex: '#e8e9ed' },
  gris: { es: 'Gris', en: 'Grey', hex: '#7d838e' }, azul: { es: 'Azul', en: 'Blue', hex: '#2f6fd6' }, verde: { es: 'Verde', en: 'Green', hex: '#3aa76d' }, naranja: { es: 'Naranja', en: 'Orange', hex: '#f07c1b' }
};
const BRANDS = ['Honda', 'Yamaha', 'Bajaj', 'Corven', 'Zanella', 'Benelli', 'Keller', 'KTM', 'Royal Enfield'];
const PROVIDERS = [
  { id: 'p1', name: 'Distribuidora Litoral' },
  { id: 'p2', name: 'Importadora Centro' },
  { id: 'p3', name: 'Moto Norte Mayorista' }
];
let uid = 100;
const V = (brand, model, year, color, cc, kind, cond, status, cost, days, extra = {}) => ({
  id: 'v' + (++uid), brand, model, year, color, cc, kind, cond, status, cost, cur: 'ARS', profit: 18, listP: 12, days,
  web: status !== 'SOLD' && status !== 'IN_TRANSIT', hidePrice: false, fin: true, prov: 'p1',
  chassis: 'VLT' + (8400000 + uid * 7919 % 99991).toString(36).toUpperCase().padStart(6, '0') + String(uid).padStart(3, '0'), ...extra
});
function seed() {
  uid = 100;
  const vehicles = [
    V('Honda', 'Wave 110 S', 2026, 'rojo', 110, 'street', 'NEW', 'AVAILABLE', 2380000, 12),
    V('Honda', 'Wave 110 S', 2026, 'negro', 110, 'street', 'NEW', 'AVAILABLE', 2380000, 12),
    V('Honda', 'XR 150L', 2026, 'blanco', 150, 'enduro', 'NEW', 'AVAILABLE', 4150000, 33),
    V('Honda', 'CB 190R', 2026, 'gris', 190, 'street', 'NEW', 'RESERVED', 4980000, 21),
    V('Yamaha', 'FZ25', 2026, 'azul', 250, 'street', 'NEW', 'AVAILABLE', 6900000, 40, { prov: 'p2' }),
    V('Yamaha', 'YBR 125 Z', 2026, 'negro', 125, 'street', 'NEW', 'AVAILABLE', 3350000, 9, { prov: 'p2' }),
    V('Yamaha', 'XTZ 250', 2026, 'azul', 250, 'enduro', 'NEW', 'IN_TRANSIT', 7850000, 0, { prov: 'p2' }),
    V('Bajaj', 'Rouser NS 200', 2026, 'rojo', 200, 'street', 'NEW', 'AVAILABLE', 4650000, 27, { prov: 'p3' }),
    V('Bajaj', 'Dominar 400', 2026, 'negro', 373, 'street', 'NEW', 'AVAILABLE', 8200000, 55, { prov: 'p3' }),
    V('Corven', 'Energy 110', 2026, 'azul', 110, 'street', 'NEW', 'AVAILABLE', 1640000, 6, { prov: 'p3' }),
    V('Corven', 'Triax 250 R3', 2026, 'rojo', 250, 'enduro', 'NEW', 'AVAILABLE', 3890000, 48, { prov: 'p3' }),
    V('Zanella', 'ZB 110', 2026, 'negro', 110, 'street', 'NEW', 'AVAILABLE', 1520000, 15, { prov: 'p3' }),
    V('Zanella', 'Styler 150', 2026, 'blanco', 150, 'scooter', 'NEW', 'AVAILABLE', 2690000, 31, { prov: 'p3' }),
    V('Benelli', 'TNT 15', 2025, 'verde', 150, 'street', 'NEW', 'AVAILABLE', 3150000, 118, { prov: 'p3' }),
    V('Keller', 'Stratus 150', 2026, 'rojo', 150, 'street', 'NEW', 'AVAILABLE', 1980000, 19, { prov: 'p3' }),
    V('KTM', 'Duke 390', 2026, 'naranja', 390, 'street', 'NEW', 'AVAILABLE', 6300, 24, { cur: 'USD', profit: 15, listP: 10, prov: 'p2' }),
    V('Royal Enfield', 'Meteor 350', 2026, 'gris', 350, 'street', 'NEW', 'AVAILABLE', 4900, 37, { cur: 'USD', profit: 15, listP: 10, hidePrice: true, prov: 'p2' }),
    V('Honda', 'CG 150 Titan', 2022, 'negro', 150, 'street', 'USED', 'AVAILABLE', 2100000, 44, { profit: 22, prov: null }),
    V('Yamaha', 'YBR 125 Z', 2021, 'rojo', 125, 'street', 'USED', 'AVAILABLE', 1850000, 96, { profit: 22, prov: null }),
    V('Bajaj', 'Boxer 150', 2026, 'azul', 150, 'street', 'NEW', 'SOLD', 2560000, 30, { prov: 'p3' }),
    V('Corven', 'Energy 110', 2026, 'rojo', 110, 'street', 'NEW', 'SOLD', 1640000, 25, { prov: 'p3' })
  ];
  const mkPlan = (id, client, concept, price, down, n, monthsAgo, paidN) => {
    const priceC = price * 100, downC = down * 100, base = priceC - downC, rate = RATES[n];
    const financed = base + Math.round(base * rate * 100 / 10000);
    const start = addMonths(today0(), -monthsAgo); start.setDate(10);
    const td = iso(today0()); const sch = buildSchedule(financed, n, start); const dueN = sch.filter((c) => c.due < td).length; const k = Math.max(0, dueN - paidN); const schedule = sch.map((c, i) => ({ ...c, paid: i < k ? c.amount : 0 }));
    return { id, client, concept, price: priceC, down: downC, rate, n, financed, schedule };
  };
  const plans = [
    mkPlan('pl1', 'Lucía Fernández', 'Honda Wave 110 S', 3500000, 1000000, 12, 5, 0),
    mkPlan('pl2', 'Diego Sosa', 'Yamaha YBR 125 Z', 4200000, 1200000, 6, 4, 2),
    mkPlan('pl3', 'Martín Gómez', 'Corven Energy 110', 2050000, 500000, 18, 1, 0)
  ];
  const cash = [
    { id: 'c1', time: '09:02', type: 'INCOME', desc: { es: 'Apertura de caja', en: 'Opening float' }, line: 'GENERAL', method: 'm_cash', cur: 'ARS', amount: 250000 },
    { id: 'c2', time: '09:47', type: 'INCOME', desc: { es: 'Venta contado · Bajaj Boxer 150', en: 'Cash sale · Bajaj Boxer 150' }, line: 'MOTO', method: 'm_transfer', cur: 'ARS', amount: 3020000 },
    { id: 'c3', time: '10:15', type: 'INCOME', desc: { es: 'Service 10.000 km · Yamaha FZ25', en: '10,000 km service · Yamaha FZ25' }, line: 'GENERAL', method: 'm_cash', cur: 'ARS', amount: 85000 },
    { id: 'c4', time: '10:58', type: 'EXPENSE', desc: { es: 'Flete de unidades desde proveedor', en: 'Freight for supplier units' }, line: 'MOTO', method: 'm_transfer', cur: 'ARS', amount: 180000 },
    { id: 'c5', time: '11:20', type: 'INCOME', desc: { es: 'Seña · KTM Duke 390', en: 'Deposit · KTM Duke 390' }, line: 'MOTO', method: 'm_cash', cur: 'USD', amount: 1000 },
    { id: 'c6', time: '12:05', type: 'INCOME', desc: { es: 'Accesorios: casco + guantes', en: 'Accessories: helmet + gloves' }, line: 'GENERAL', method: 'm_card', cur: 'ARS', amount: 142500 },
    { id: 'c7', time: '12:40', type: 'EXPENSE', desc: { es: 'Gastos operativos: limpieza', en: 'Operating costs: cleaning' }, line: 'GENERAL', method: 'm_cash', cur: 'ARS', amount: 25000 }
  ];
  return { vehicles, plans, cash, leads: [], imports: [], mappings: {}, salesThisMonth: 9, collectedLive: 0, seq: 200 };
}
function buildSchedule(financed, n, start) {
  const cuota = Math.ceil(financed / n / 100) * 100;
  const out = [];
  for (let i = 1; i <= n; i++) {
    const amount = i === n ? financed - cuota * (n - 1) : cuota;
    out.push({ n: i, due: iso(addMonths(start, i - 1)), amount });
  }
  return out;
}

/* ───────────── estado ───────────── */
let S;
try { S = JSON.parse(localStorage.getItem(KEY + 'state')) || seed(); } catch { S = seed(); }
if (!S.vehicles) S = seed();
const save = () => { try { localStorage.setItem(KEY + 'state', JSON.stringify(S)); } catch { /* lleno */ } };
const ui = { view: 'dashboard', q: '', brand: '', status: '', cond: '', kind: '', file: null, paste: '', pasteProv: 'p1', applied: null, webBrand: '', sim: null };
const findV = (id) => S.vehicles.find((v) => v.id === id);
const vName = (v) => `${v.brand} ${v.model}`;
const nid = (p) => p + (++S.seq);

/* ───────────── ilustración de moto ───────────── */
function moto(colorKey, kind = 'street', w = 200) {
  const c = (COLORS[colorKey] || COLORS.gris).hex;
  const wheel = (cx) => `<circle cx="${cx}" cy="86" r="22" fill="#17181c"/><circle cx="${cx}" cy="86" r="14" fill="none" stroke="#9aa0aa" stroke-width="2.5"/><circle cx="${cx}" cy="86" r="3.5" fill="#d5d8de"/>`;
  let body;
  if (kind === 'scooter') {
    body = `${wheel(50)}${wheel(150)}<path d="M36 74 Q44 54 84 58 L112 60 Q126 62 132 50 L138 34 L148 32 L150 40 L144 62 Q140 78 120 80 L70 80 Q50 82 36 74Z" fill="${c}"/><path d="M60 56 Q70 46 98 50 L100 58 L62 62Z" fill="#202126"/><path d="M138 34 L132 22 L150 20" fill="none" stroke="#2b2d33" stroke-width="4" stroke-linecap="round"/><circle cx="147" cy="42" r="4.5" fill="#f4f5f7"/><path d="M78 66 L118 66" stroke="#fff" stroke-opacity=".3" stroke-width="3" stroke-linecap="round"/>`;
  } else {
    const fender = kind === 'enduro' ? `<path d="M134 58 Q156 52 172 62" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>` : '';
    body = `${wheel(50)}${wheel(152)}<line x1="50" y1="86" x2="92" y2="72" stroke="#2b2d33" stroke-width="6" stroke-linecap="round"/><line x1="152" y1="86" x2="134" y2="38" stroke="#8b9099" stroke-width="5" stroke-linecap="round"/><rect x="80" y="60" width="34" height="24" rx="5" fill="#3a3d45"/><path d="M84 84 L42 76" stroke="#a2a7b0" stroke-width="5" stroke-linecap="round"/><path d="M70 58 Q76 38 104 36 L128 36 Q138 38 136 50 L118 60 L78 64Z" fill="${c}"/><path d="M86 44 Q96 39 114 40" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/><path d="M42 54 Q52 45 76 47 L80 57 L46 61Z" fill="#1d1e22"/><path d="M32 50 L48 48 L46 60Z" fill="${c}"/><line x1="130" y1="34" x2="142" y2="27" stroke="#2b2d33" stroke-width="4" stroke-linecap="round"/><circle cx="144" cy="44" r="5" fill="#f4f5f7"/>${fender}`;
  }
  return `<svg viewBox="0 0 200 116" width="${w}" aria-hidden="true">${body}</svg>`;
}
const tint = (colorKey, a = .22) => { const h = (COLORS[colorKey] || COLORS.gris).hex; const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; };

/* ───────────── íconos ───────────── */
const IC = {
  dashboard: '<path d="M4 13h6V4H4zm10 7h6v-9h-6zM4 20h6v-4H4zm10-11h6V4h-6z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/>',
  stock: '<circle cx="6.5" cy="16" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="17.5" cy="16" r="3.2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6.5 16 10 10h5l2.5 6M13 7h3l1.5 3" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  import: '<path d="M6 3h8l4 4v14H6z M14 3v4h4 M9 13h6 M9 17h6 M9 9h2" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>',
  fin: '<rect x="3" y="6" width="18" height="13" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 10h18M7 15h4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  cash: '<rect x="3" y="7" width="18" height="11" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><circle cx="12" cy="12.5" r="2.6" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M6 4h12" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>',
  web: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 12h18M12 3c2.6 2.6 3.6 5.6 3.6 9s-1 6.4-3.6 9c-2.6-2.6-3.6-5.6-3.6-9s1-6.4 3.6-9z" fill="none" stroke="currentColor" stroke-width="1.5"/>',
  x: '<path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  plus: '<path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  search: '<circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>',
  check: '<path d="m5 12.5 4.2 4.2L19 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>',
  tag: '<path d="M3 12V4h8l10 10-8 8z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/>',
  alert: '<path d="M12 4 2.5 20h19z M12 10v4 M12 17v.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>',
  lock: '<rect x="5" y="11" width="14" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2"/>',
  wa: '<path d="M4 20l1.3-4A8 8 0 1 1 8.6 19z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M9 9.5c.3 2.5 2.6 4.8 5.5 5.5l1.2-1.4-1.9-1-1 .9c-.9-.4-1.9-1.4-2.3-2.3l.9-1-1-1.9z" fill="currentColor"/>'
};
const icon = (n, cls = '') => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${IC[n]}</svg>`;
const fileIcon = (color) => `<svg viewBox="0 0 34 40" aria-hidden="true"><path d="M3 2h20l8 8v28H3z" fill="${color}"/><path d="M23 2v8h8" fill="rgba(255,255,255,.35)"/><path d="M9 20h16M9 25h16M9 30h10M16 16v18" stroke="#fff" stroke-opacity=".7" stroke-width="1.6"/></svg>`;

/* ───────────── shell ───────────── */
const VIEWS = ['dashboard', 'stock', 'import', 'fin', 'cash', 'web'];
function alertsList() {
  const out = [];
  S.leads.slice().reverse().forEach((l) => out.push({ c: 'var(--acc)', title: t('al_lead'), d: `${l.unit} · ${t('al_lead_d')}`, time: l.time }));
  S.plans.forEach((p) => { const st = planStatus(p); if (st.overdueN) out.push({ c: 'var(--bad)', title: `${t('al_over')} · ${p.client}`, d: t('al_over_d', st.overdueN, fmtC(st.overdueAmt)) }); });
  S.vehicles.filter((v) => v.status === 'AVAILABLE' && v.days > 90).forEach((v) => out.push({ c: 'var(--warn)', title: `${t('al_stag')} · ${vName(v)}`, d: t('al_stag_d', v.days) }));
  S.vehicles.filter((v) => v.status === 'IN_TRANSIT').slice(0, 2).forEach((v) => out.push({ c: 'var(--info)', title: `${t('al_transit')} · ${vName(v)}`, d: t('al_transit_d') }));
  return out;
}
function renderShell() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i]').forEach((el) => { el.textContent = t(el.dataset.i); });
  document.querySelectorAll('[data-action="lang"]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  const tags = { stock: S.vehicles.filter((v) => v.status === 'AVAILABLE').length, fin: S.plans.filter((p) => planStatus(p).code === 'DELINQUENT').length };
  $('#nav').innerHTML = VIEWS.map((v) => `<button type="button" data-action="go" data-view="${v}" class="${ui.view === v ? 'on' : ''}" ${ui.view === v ? 'aria-current="page"' : ''}>${icon(v)}<span>${t('nav_' + v)}</span>${v === 'stock' ? `<em class="tag">${tags.stock}</em>` : ''}${v === 'fin' && tags.fin ? `<em class="tag hot">${tags.fin}</em>` : ''}</button>`).join('');
  $('#pageTitle').textContent = t('nav_' + ui.view);
  $('#pageSub').textContent = t('sub_' + ui.view);
  const n = alertsList().length; const b = $('#bellN'); b.hidden = !n; b.textContent = n;
}
function render() {
  renderShell();
  const fn = { dashboard: vDashboard, stock: vStock, import: vImport, fin: vFin, cash: vCash, web: vWeb }[ui.view];
  $('#view').innerHTML = fn();
  if (ui.view === 'fin') renderSim();
  S.cash.forEach((m) => { delete m.fresh; });
}
function go(view) { ui.view = view; render(); window.scrollTo(0, 0); }

/* ───────────── dashboard ───────────── */
function vDashboard() {
  const avail = S.vehicles.filter((v) => v.status === 'AVAILABLE');
  const transit = S.vehicles.filter((v) => v.status === 'IN_TRANSIT').length;
  const value = avail.filter((v) => v.cur === 'ARS').reduce((a, v) => a + prices(v).cash, 0);
  let odN = 0, odAmt = 0, odPlans = 0; S.plans.forEach((p) => { const s = planStatus(p); odN += s.overdueN; odAmt += s.overdueAmt; if (s.overdueN) odPlans++; });
  const salesM = S.salesThisMonth;
  const months = [...Array(6)].map((_, i) => addMonths(new Date(today0().getFullYear(), today0().getMonth(), 1), i - 5));
  const sales = [14, 17, 12, 19, 22, salesM];
  const kpi = (label, val, sub, ic, cls = '') => `<div class="card kpi"><span>${label}</span><strong class="num">${val}</strong><em class="${cls}">${sub}</em><div class="ico">${icon(ic)}</div></div>`;
  const alerts = alertsList();
  return `<div>
  <div class="grid g4">
    ${kpi(t('k_avail'), avail.length, `${transit} ${t('k_transit')}`, 'stock')}
    ${kpi(t('k_value'), fmtShort(value), `${avail.filter((v) => v.cur === 'ARS').length} ${t('k_units')} ARS`, 'tag')}
    ${kpi(t('k_sales'), salesM, t('k_prev', monthName(months[4])), 'cash', salesM >= 22 ? 'up' : '')}
    ${kpi(t('k_overdue'), odN, `${fmtC(odAmt)} · ${odPlans} ${t('k_plans')}`, 'alert', odN ? 'down' : '')}
  </div>
  <div class="grid g-dash mt">
    <div class="card"><div class="card-h"><div><h2>${t('ch_sales')}</h2><small>${t('ch_sales_s')}</small></div></div><div class="card-b">${barChart(months, sales)}</div></div>
    <div class="card"><div class="card-h"><div><h2>${t('ch_mix')}</h2><small>${t('ch_mix_s')}</small></div></div><div class="card-b">${donut()}</div></div>
  </div>
  <div class="grid g-dash mt">
    <div class="card"><div class="card-h"><div><h2>${t('ch_coll')}</h2><small>${t('ch_coll_s')}</small></div><div class="legend"><span><i style="background:#5b6170"></i>${t('expected')}</span><span><i style="background:var(--ok)"></i>${t('collected')}</span></div></div><div class="card-b">${lineChart(months)}</div></div>
    <div class="card"><div class="card-h"><div><h2>${t('alerts')}</h2><small>${t('alerts_s')}</small></div><span class="pill acc nodot">${alerts.length}</span></div>
      <div class="card-b alerts">${alerts.length ? alerts.slice(0, 6).map((a) => `<div class="alert"><span class="dot" style="background:${a.c}"></span><div><b>${esc(a.title)}</b><small>${esc(a.d)}</small></div>${a.time ? `<small class="muted">${a.time}</small>` : ''}</div>`).join('') : `<div class="empty">${t('al_none')}</div>`}</div></div>
  </div></div>`;
}
function barChart(months, vals) {
  const W = 560, H = 220, P = { l: 34, r: 8, t: 12, b: 26 }; const max = 25;
  const bw = (W - P.l - P.r) / vals.length;
  let g = '';
  for (let i = 0; i <= 5; i++) { const y = P.t + (H - P.t - P.b) * (1 - i / 5); g += `<line class="grid-l" x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}"/><text x="${P.l - 8}" y="${y + 4}" text-anchor="end">${i * 5}</text>`; }
  vals.forEach((v, i) => {
    const h = (H - P.t - P.b) * v / max, x = P.l + i * bw + bw * .22, y = H - P.b - h;
    g += `<rect class="bar${i === vals.length - 1 ? '' : ''}" x="${x}" y="${y}" width="${bw * .56}" height="${h}" rx="5" data-tip="<b>${monthName(months[i])}</b>${v} ${t('units_s')}" ${i === vals.length - 1 ? '' : 'opacity=".55"'}/>`;
    g += `<text x="${x + bw * .28}" y="${H - 8}" text-anchor="middle">${monthName(months[i])}</text>`;
    if (i === vals.length - 1) g += `<text x="${x + bw * .28}" y="${y - 6}" text-anchor="middle" style="fill:var(--text);font-weight:700">${v}</text>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('ch_sales')}">${g}</svg>`;
}
const PAL = ['#ff6b6b', '#60a5fa', '#34d399', '#fbbf24', '#a78bfa', '#f472b6', '#2dd4bf', '#fb923c', '#94a3b8'];
function donut() {
  const counts = {}; S.vehicles.filter((v) => v.status === 'AVAILABLE' || v.status === 'RESERVED').forEach((v) => { counts[v.brand] = (counts[v.brand] || 0) + 1; });
  const arr = Object.entries(counts).sort((a, b) => b[1] - a[1]);
  const top = arr.slice(0, 5); const rest = arr.slice(5).reduce((a, x) => a + x[1], 0);
  if (rest) top.push([lang === 'en' ? 'Others' : 'Otras', rest]);
  const total = top.reduce((a, x) => a + x[1], 0) || 1;
  const R = 54, C = 2 * Math.PI * R; let off = 0;
  const segs = top.map(([name, n], i) => { const len = C * n / total; const s = `<circle cx="75" cy="75" r="${R}" fill="none" stroke="${PAL[i]}" stroke-width="20" stroke-dasharray="${len - 2} ${C - len + 2}" stroke-dashoffset="${-off}" transform="rotate(-90 75 75)" data-tip="<b>${esc(name)}</b>${n} ${t('units_s')} · ${Math.round(n / total * 100)}%" style="cursor:default"/>`; off += len; return s; }).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 150 150" role="img" aria-label="${t('ch_mix')}">${segs}<text x="75" y="72" text-anchor="middle" style="fill:var(--text);font:700 24px var(--fh)">${total}</text><text x="75" y="91" text-anchor="middle" style="fill:var(--muted);font-size:11px">${t('k_units')}</text></svg>
  <div class="donut-list">${top.map(([n, c], i) => `<div><i style="background:${PAL[i]}"></i><span>${esc(n)}</span><b>${c}</b></div>`).join('')}</div></div>`;
}
function lineChart(months) {
  const exp = [3.1, 3.4, 3.6, 3.9, 4.2, 4.4].map((x) => x * 1e6);
  const col = [2.9, 3.3, 3.2, 3.8, 4.0, 2.6].map((x) => x * 1e6); col[5] += S.collectedLive;
  const W = 560, H = 200, P = { l: 44, r: 12, t: 14, b: 26 }, max = 5e6;
  const X = (i) => P.l + i * (W - P.l - P.r) / 5, Y = (v) => P.t + (H - P.t - P.b) * (1 - v / max);
  let g = '';
  for (let i = 0; i <= 5; i++) { const v = i * 1e6, y = Y(v); g += `<line class="grid-l" x1="${P.l}" x2="${W - P.r}" y1="${y}" y2="${y}"/><text x="${P.l - 8}" y="${y + 4}" text-anchor="end">${i ? i + 'M' : '0'}</text>`; }
  const path = (arr) => arr.map((v, i) => `${i ? 'L' : 'M'}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join(' ');
  g += `<path d="${path(col)} L${X(5)} ${Y(0)} L${X(0)} ${Y(0)}Z" fill="rgba(52,211,153,.1)"/>`;
  g += `<path d="${path(exp)}" fill="none" stroke="#5b6170" stroke-width="2" stroke-dasharray="5 5"/><path d="${path(col)}" fill="none" stroke="var(--ok)" stroke-width="2.5" stroke-linejoin="round"/>`;
  months.forEach((m, i) => {
    g += `<text x="${X(i)}" y="${H - 8}" text-anchor="middle">${monthName(m)}</text>`;
    g += `<circle cx="${X(i)}" cy="${Y(col[i])}" r="4.5" fill="var(--panel)" stroke="var(--ok)" stroke-width="2.5"/>`;
    g += `<rect x="${X(i) - 22}" y="${P.t}" width="44" height="${H - P.t - P.b}" fill="transparent" data-tip="<b>${monthName(m)}</b>${t('expected')}: ${fmt(exp[i])}<br>${t('collected')}: ${fmt(col[i])} (${Math.round(col[i] / exp[i] * 100)}%)"/>`;
  });
  return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${t('ch_coll')}">${g}</svg>`;
}

/* ───────────── stock ───────────── */
const statusPill = (s) => `<span class="pill ${{ AVAILABLE: 'ok', RESERVED: 'warn', SOLD: 'gray', IN_TRANSIT: 'info' }[s]}">${t(s)}</span>`;
function filteredVehicles() {
  const q = ui.q.trim().toLowerCase();
  return S.vehicles.filter((v) => (!ui.brand || v.brand === ui.brand) && (!ui.status || v.status === ui.status) && (!ui.cond || v.cond === ui.cond) && (!ui.kind || v.kind === ui.kind)
    && (!q || `${v.brand} ${v.model} ${L(COLORS[v.color])} ${v.chassis} ${v.year}`.toLowerCase().includes(q)));
}
function vStock() {
  const opt = (val, label, cur) => `<option value="${val}" ${cur === val ? 'selected' : ''}>${esc(label)}</option>`;
  return `<div class="card">
  <div class="filters">
    <label class="search"><span class="sr" hidden>${t('search_units')}</span>${icon('search')}<input class="in" data-model="q" value="${esc(ui.q)}" placeholder="${t('search_units')}" aria-label="${t('search_units')}"></label>
    <select class="in" data-model="brand" aria-label="${t('f_brand')}">${opt('', t('all_brands'), ui.brand)}${BRANDS.map((b) => opt(b, b, ui.brand)).join('')}</select>
    <select class="in" data-model="status" aria-label="${t('f_status')}">${opt('', t('all_status'), ui.status)}${['AVAILABLE', 'RESERVED', 'IN_TRANSIT', 'SOLD'].map((s) => opt(s, t(s), ui.status)).join('')}</select>
    <select class="in" data-model="cond" aria-label="${t('f_cond')}">${opt('', t('all_cond'), ui.cond)}${opt('NEW', t('NEW'), ui.cond)}${opt('USED', t('USED'), ui.cond)}</select>
    <select class="in" data-model="kind" aria-label="${t('f_kind')}">${opt('', t('all_types'), ui.kind)}${['street', 'enduro', 'scooter'].map((k) => opt(k, t(k), ui.kind)).join('')}</select>
    <button class="btn" type="button" data-action="newUnit">${icon('plus')}<span>${t('new_unit')}</span></button>
  </div>
  <div id="stockTable">${stockTable()}</div></div>`;
}
function stockTable() {
  const list = filteredVehicles();
  if (!list.length) return `<div class="empty">${icon('search')}<p>${t('empty_units')}</p><button class="btn ghost sm" data-action="clearFilters">${t('clear_filters')}</button></div>`;
  return `<div class="row sp" style="padding:10px 18px 0"><span class="count">${t('results', list.length)}</span></div><div class="tbl-wrap"><table class="tbl cards"><thead><tr><th>${t('th_unit')}</th><th>${t('th_status')}</th><th class="hide-m">${t('th_cond')}</th><th class="r">${t('th_cost')}</th><th class="r">${t('th_cash')}</th><th class="r">${t('th_list')}</th><th class="r">${t('th_days')}</th><th>${t('th_web')}</th></tr></thead><tbody>
  ${list.map((v) => { const p = prices(v); return `<tr class="click" data-action="openUnit" data-id="${v.id}" tabindex="0">
    <td><div class="mm"><div class="thumb" style="background:${tint(v.color)}">${moto(v.color, v.kind, 40)}</div><div><b>${esc(vName(v))}</b><small>${v.year} · ${v.cc} cc · ${esc(L(COLORS[v.color]))}</small></div></div></td>
    <td>${statusPill(v.status)}</td><td class="hide-m"><span class="pill nodot ${v.cond === 'USED' ? 'gray' : 'info'}">${t(v.cond)}</span></td>
    <td class="r num muted hide-m">${fmt(v.cost, v.cur)}</td><td class="r num"><b>${fmt(p.cash, v.cur)}</b></td><td class="r num hide-m">${fmt(p.list, v.cur)}</td>
    <td class="r num hide-m ${v.days > 90 && v.status === 'AVAILABLE' ? '' : 'muted'}" ${v.days > 90 && v.status === 'AVAILABLE' ? 'style="color:var(--warn);font-weight:700"' : ''}>${v.status === 'IN_TRANSIT' ? '—' : v.days}</td>
    <td class="hide-m">${v.web && (v.status === 'AVAILABLE' || v.status === 'RESERVED') ? `<span class="pill ok nodot">${v.hidePrice ? t('web_ask') : 'ON'}</span>` : '<span class="pill gray nodot">OFF</span>'}</td></tr>`; }).join('')}
  </tbody></table></div>`;
}

/* overlay */
function openOverlay(html, kind = 'drawer') {
  const o = $('#overlay');
  o.innerHTML = `<div class="scrim" data-action="closeOverlay"></div>${kind === 'drawer' ? `<aside class="drawer" role="dialog" aria-modal="true">${html}</aside>` : `<div class="modal ${kind === 'site' ? 'site-modal' : ''}" role="dialog" aria-modal="true">${html}</div>`}`;
  requestAnimationFrame(() => requestAnimationFrame(() => o.classList.add('on')));
  setTimeout(() => { const f = o.querySelector('input,select,button:not(.x)'); if (f && kind !== 'site') f.focus({ preventScroll: true }); }, 60);
}
function closeOverlay() { const o = $('#overlay'); o.classList.remove('on'); setTimeout(() => { if (!o.classList.contains('on')) o.innerHTML = ''; }, 260); }
function unitDrawer(id) {
  const v = findV(id); if (!v) return; const p = prices(v);
  const pending = v.chassis.startsWith('BAJOPEDIDO');
  const acts = [];
  if (v.status === 'AVAILABLE') acts.push(`<button class="btn" data-action="sell" data-id="${v.id}">${t('a_sell')}</button><button class="btn soft" data-action="reserve" data-id="${v.id}">${t('a_reserve')}</button>`);
  if (v.status === 'RESERVED') acts.push(`<button class="btn" data-action="sell" data-id="${v.id}">${t('a_sell')}</button><button class="btn soft" data-action="unreserve" data-id="${v.id}">${t('a_unreserve')}</button>`);
  if ((v.status === 'AVAILABLE' || v.status === 'RESERVED') && v.fin && v.cur === 'ARS') acts.push(`<button class="btn ghost" data-action="financeUnit" data-id="${v.id}">${t('a_finance')}</button>`);
  if (v.status === 'IN_TRANSIT') acts.push(`<button class="btn ok" data-action="arrived" data-id="${v.id}">${t('a_arrived')}</button>`);
  openOverlay(`<div class="drawer-h"><div><div class="row" style="gap:8px;margin-bottom:6px">${statusPill(v.status)}<span class="pill nodot ${v.cond === 'USED' ? 'gray' : 'info'}">${t(v.cond)}</span></div><h2>${esc(vName(v))}</h2><small class="muted">${v.year} · ${v.cc} cc · ${t(v.kind)}</small></div><button class="x" data-action="closeOverlay" aria-label="${t('close')}">${icon('x')}</button></div>
  <div class="drawer-b">
    <div class="hero-moto" style="background:radial-gradient(circle at 50% 70%,${tint(v.color, .35)},var(--panel2) 70%)">${moto(v.color, v.kind, 240)}</div>
    <dl class="kv"><div><dt>${t('d_chassis')}</dt><dd class="mono">${pending ? `<span class="muted">${t('d_pending')}</span>` : esc(v.chassis)}</dd></div><div><dt>${t('d_color')}</dt><dd>${esc(L(COLORS[v.color]))}</dd></div>
    <div><dt>${t('d_provider')}</dt><dd>${esc((PROVIDERS.find((x) => x.id === v.prov) || { name: lang === 'en' ? 'Trade-in' : 'Permuta' }).name)}</dd></div><div><dt>${t('d_entered')}</dt><dd>${v.status === 'IN_TRANSIT' ? '—' : t('ago', v.days)}</dd></div>
    <div><dt>${t('d_profit')}</dt><dd>${v.profit}%</dd></div><div><dt>${t('d_listp')}</dt><dd>${v.listP}%</dd></div></dl>
    <div class="price-box"><div><span>${t('d_cost')}</span><b class="num">${fmt(v.cost, v.cur)}</b></div><div class="hl"><span>${t('d_cash')}</span><b class="num">${fmt(p.cash, v.cur)}</b></div><div><span>${t('d_list')}</span><b class="num">${fmt(p.list, v.cur)}</b></div></div>
    <div class="sw"><div><b>${t('sw_web')}</b><small>${t('sw_web_s')}</small></div><button class="toggle ${v.web ? 'on' : ''}" role="switch" aria-checked="${v.web}" data-action="tog" data-f="web" data-id="${v.id}" aria-label="${t('sw_web')}"></button></div>
    <div class="sw"><div><b>${t('sw_price')}</b><small>${t('sw_price_s')}</small></div><button class="toggle ${v.hidePrice ? 'on' : ''}" role="switch" aria-checked="${v.hidePrice}" data-action="tog" data-f="hidePrice" data-id="${v.id}" aria-label="${t('sw_price')}"></button></div>
    <div class="sw"><div><b>${t('sw_fin')}</b><small>${t('sw_fin_s')}</small></div><button class="toggle ${v.fin ? 'on' : ''}" role="switch" aria-checked="${v.fin}" data-action="tog" data-f="fin" data-id="${v.id}" aria-label="${t('sw_fin')}"></button></div>
  </div>${acts.length ? `<div class="drawer-f">${acts.join('')}</div>` : ''}`);
}
function newUnitDrawer() {
  const opt = (v, l) => `<option value="${v}">${esc(l)}</option>`;
  openOverlay(`<div class="drawer-h"><div><h2>${t('new_unit')}</h2></div><button class="x" data-action="closeOverlay" aria-label="${t('close')}">${icon('x')}</button></div>
  <form class="drawer-b" id="unitForm" style="display:grid;grid-template-columns:1fr 1fr;gap:12px;align-content:start">
    <label class="field"><span>${t('f_brand')}</span><select class="in" name="brand">${BRANDS.map((b) => opt(b, b)).join('')}</select></label>
    <label class="field"><span>${t('f_model')}</span><input class="in" name="model" placeholder="XR 190L" required></label>
    <label class="field"><span>${t('f_year')}</span><input class="in" name="year" type="number" value="2026" min="1990" max="2027"></label>
    <label class="field"><span>${t('f_cc')}</span><input class="in" name="cc" type="number" value="150" min="49" max="1300"></label>
    <label class="field"><span>${t('f_color')}</span><select class="in" name="color">${Object.keys(COLORS).map((c) => opt(c, L(COLORS[c]))).join('')}</select></label>
    <label class="field"><span>${t('f_kind')}</span><select class="in" name="kind">${['street', 'enduro', 'scooter'].map((k) => opt(k, t(k))).join('')}</select></label>
    <label class="field"><span>${t('f_cond')}</span><select class="in" name="cond">${opt('NEW', t('NEW'))}${opt('USED', t('USED'))}</select></label>
    <label class="field"><span>${t('f_status')}</span><select class="in" name="status">${['AVAILABLE', 'IN_TRANSIT', 'RESERVED'].map((s) => opt(s, t(s))).join('')}</select></label>
    <label class="field"><span>${t('f_cost')}</span><input class="in" name="cost" inputmode="numeric" placeholder="4.500.000" data-calc></label>
    <label class="field"><span>${t('f_cur')}</span><select class="in" name="cur" data-calc>${opt('ARS', 'ARS')}${opt('USD', 'USD')}</select></label>
    <label class="field"><span>${t('f_profit')}</span><input class="in" name="profit" type="number" value="18" step="0.5" data-calc></label>
    <label class="field"><span>${t('f_listp')}</span><input class="in" name="listP" type="number" value="12" step="0.5" data-calc></label>
    <div style="grid-column:1/-1"><span class="small muted">${t('f_preview')}</span><div class="price-box" id="unitCalc" style="margin-top:6px"></div></div>
  </form>
  <div class="drawer-f"><button class="btn" data-action="saveUnit">${t('save')}</button><button class="btn ghost" data-action="closeOverlay">${t('cancel')}</button></div>`);
  calcUnit();
}
function calcUnit() {
  const f = $('#unitForm'); if (!f) return;
  const v = { cost: digits(f.cost.value), profit: parseFloat(f.profit.value) || 0, listP: parseFloat(f.listP.value) || 0 }; const cur = f.cur.value; const p = prices(v);
  $('#unitCalc').innerHTML = `<div><span>${t('d_cost')}</span><b class="num">${fmt(v.cost, cur)}</b></div><div class="hl"><span>${t('d_cash')}</span><b class="num">${fmt(p.cash, cur)}</b></div><div><span>${t('d_list')}</span><b class="num">${fmt(p.list, cur)}</b></div>`;
}

/* ───────────── importador ───────────── */
const SHEETS = {
  p1: { file: 'lista_litoral_dic.xlsx', color: '#1f9d55', rows: [
    ['Modelo', 'Cilindrada', 'Costo s/IVA', 'Obs.'],
    ['Wave 110 S', '110', '2.499.000', ''], ['XR 150L', '150', '4.150.000', ''], ['CB 190R', '190', '5.120.000', 'Nuevo color'],
    ['Navi 110', '110', '2.260.000', 'Ingreso enero'], ['XR 190L', '190', '5.390.000', '']] },
  p2: { file: 'IC_precios_2026-12.xlsx', color: '#2f6fd6', rows: [
    ['Código', 'Marca', 'Descripción', 'Precio', 'Moneda', 'Stock prov.'],
    ['YM-YBR125', 'YAMAHA', 'YBR 125 Z', '3.480.000,00', 'ARS', '12'], ['YM-FZ25', 'YAMAHA', 'FZ25', '6.750.000,00', 'ARS', '4'],
    ['YM-XTZ250', 'YAMAHA', 'XTZ 250', '8.120.000,00', 'ARS', '2'], ['KTM-D390', 'KTM', 'Duke 390', '6.550', 'USD', '3'],
    ['RE-MET350', 'ROYAL ENFIELD', 'Meteor 350', '4.900', 'USD', '5'], ['KTM-D200', 'KTM', 'Duke 200', '4.200', 'USD', '6'], ['YM-RAY', 'YAMAHA', 'Ray ZR 125', 's/precio', 'ARS', '0']] },
  p3: { file: 'MNM lista dic.xlsm', color: '#c2410c', rows: [
    ['LISTA DE PRECIOS DICIEMBRE', '', '', ''], ['', '', '', ''], ['Artículo', 'Lista', 'Bonif.', 'Neto'],
    ['BAJAJ ROUSER NS 200', '5.433.000', '10%', '4.889.700'], ['BAJAJ DOMINAR 400', '9.100.000', '10%', '8.190.000'],
    ['CORVEN ENERGY 110', '1.900.000', '12%', '1.672.000'], ['CORVEN TRIAX 250 R3', '4.400.000', '12%', '3.872.000'],
    ['ZANELLA ZB 110', '1.690.000', '8%', '1.554.800'], ['BENELLI TNT 15', '3.300.000', '5%', '3.135.000'], ['KELLER STRATUS 150', '2.200.000', '10%', '1.980.000']] }
};
const DEFAULT_MAP = { p1: { header: 1, brand: 'fixed:Honda', model: 0, price: 2, cur: 'fixed:ARS' }, p2: { header: 1, brand: 'col:1', model: 2, price: 3, cur: 'col:4' }, p3: { header: 3, brand: 'detect', model: 0, price: 3, cur: 'fixed:ARS' } };
function num(raw) { if (!raw) return NaN; let s = String(raw).trim().replace(/\s/g, ''); if (!/\d/.test(s)) return NaN; if (s.includes(',') && s.includes('.')) s = s.replace(/\./g, '').replace(',', '.'); else if (s.includes(',')) s = s.replace(',', '.'); else if (/^\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); return Number(s); }
const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, '');
function currentSheet() {
  if (!ui.file) return null;
  if (ui.file === 'paste') {
    const rows = ui.paste.split(/\r?\n/).filter((l) => l.trim()).map((l) => (l.includes('\t') ? l.split('\t') : l.split(';')).map((c) => c.trim()));
    return { prov: ui.pasteProv, file: lang === 'en' ? 'pasted text' : 'texto pegado', color: '#6b7280', rows };
  }
  return { prov: ui.file, ...SHEETS[ui.file] };
}
function getMap(prov) { return S.mappings[prov] ? { ...S.mappings[prov] } : { ...(ui.tmpMap?.[prov] || DEFAULT_MAP[prov]) }; }
function setMap(prov, k, val) { ui.tmpMap = ui.tmpMap || {}; ui.tmpMap[prov] = { ...getMap(prov), [k]: val }; if (S.mappings[prov]) { S.mappings[prov] = ui.tmpMap[prov]; save(); } }
function detectBrand(text) { const u = String(text).toUpperCase(); const b = BRANDS.slice().sort((a, c) => c.length - a.length).find((x) => u.startsWith(x.toUpperCase())); return b ? { brand: b, rest: String(text).slice(b.length).trim() } : null; }
const titleCase = (s) => s.toLowerCase().replace(/\b([a-z])/g, (m) => m.toUpperCase()).replace(/\b(Ns|Zb|Tnt|Xr|Cb|Ybr|Fz|Xtz|R3|Cg|Zr)\b/gi, (m) => m.toUpperCase());
function previewRows(sheet, map) {
  const start = map.header || 0;
  return sheet.rows.slice(start).filter((r) => r.some((c) => c)).map((r) => {
    let brand, model = r[map.model] || '';
    if (map.brand.startsWith('fixed:')) brand = map.brand.slice(6);
    else if (map.brand === 'detect') { const d = detectBrand(model); brand = d?.brand || ''; model = d ? titleCase(d.rest) : model; }
    else { const raw = r[+map.brand.slice(4)] || ''; brand = BRANDS.find((b) => norm(b) === norm(raw)) || titleCase(raw); }
    const cur = map.cur.startsWith('fixed:') ? map.cur.slice(6) : ((r[+map.cur.slice(4)] || 'ARS').toUpperCase().includes('USD') ? 'USD' : 'ARS');
    const cost = Math.round(num(r[map.price]));
    const units = S.vehicles.filter((v) => v.status !== 'SOLD' && norm(v.brand) === norm(brand) && norm(v.model) === norm(model));
    let kind; if (!brand || !model || !(cost > 0)) kind = 'err'; else if (!units.length) kind = 'new'; else { const old = units[0].cost; kind = cost > old ? 'up' : cost < old ? 'down' : 'eq'; }
    return { key: norm(brand + model), brand, model, cost, cur, units, kind, old: units[0]?.cost, ref: units[0] };
  });
}
function vImport() {
  const sheet = currentSheet();
  const stepCls = (n) => { const cur = ui.applied ? 4 : sheet ? 3 : 1; return n < cur || (n === 4 && ui.applied) ? 'done' : n === cur || (n === 2 && cur === 3) ? 'on' : ''; };
  const steps = `<div class="steps">${[1, 2, 3, 4].map((n) => `<span class="step ${stepCls(n)}"><i>${stepCls(n) === 'done' ? '✓' : n}</i>${t('st' + n)}</span>`).join('')}</div>`;
  const files = `<div class="card"><div class="card-h"><h2>${t('pick_file')}</h2></div><div class="card-b"><div class="files">${PROVIDERS.map((p) => `<button type="button" class="file ${ui.file === p.id ? 'on' : ''}" data-action="pickFile" data-id="${p.id}">${fileIcon(SHEETS[p.id].color)}<div><b>${esc(SHEETS[p.id].file)}</b><small>${esc(p.name)} · ${SHEETS[p.id].rows.length} ${t('rows')}</small>${S.mappings[p.id] ? `<small style="color:var(--ok)">✓ ${t('remembered')}</small>` : ''}</div></button>`).join('')}</div>
    <details class="mt" ${ui.file === 'paste' ? 'open' : ''}><summary class="small muted" style="cursor:pointer">${t('or_paste')}</summary><div class="row mt" style="align-items:flex-start"><textarea class="in" rows="4" style="flex:1 1 320px" data-model="paste" placeholder="${t('paste_ph')}">${esc(ui.paste)}</textarea><div style="display:flex;flex-direction:column;gap:8px"><label class="field"><span>${t('paste_as')}</span><select class="in" data-model="pasteProv">${PROVIDERS.map((p) => `<option value="${p.id}" ${ui.pasteProv === p.id ? 'selected' : ''}>${esc(p.name)}</option>`).join('')}</select></label><button class="btn soft sm" data-action="usePaste">${t('use_paste')}</button></div></div></details></div></div>`;
  if (ui.applied) {
    const a = ui.applied;
    return `<div>${steps}<div class="card"><div class="card-b" style="text-align:center;padding:40px 20px"><div style="width:52px;height:52px;border-radius:50%;background:var(--ok-soft);color:var(--ok);display:grid;place-items:center;margin:0 auto 14px">${icon('check')}</div><h2>${t('applied')}</h2><p class="muted">${esc(a.prov)} · ${t('applied_d', a.updated, a.created)}</p><div class="row" style="justify-content:center"><button class="btn" data-action="go" data-view="stock">${t('go_stock')}</button><button class="btn ghost" data-action="importAgain">${t('import_again')}</button></div></div></div>${importsLog()}</div>`;
  }
  if (!sheet) return `<div>${steps}${files}${importsLog()}</div>`;
  return `<div>${steps}${files}<div id="impBody">${importBody()}</div></div>`;
}
function importBody() {
  const sheet = currentSheet(); if (!sheet || !sheet.rows.length) return '';
  const map = getMap(sheet.prov);
  const ncol = Math.max(...sheet.rows.map((r) => r.length));
  const colCls = (i) => (i === map.model ? 'm-model' : i === map.price ? 'm-price' : map.brand === 'col:' + i ? 'm-brand' : '');
  const raw = `<div class="sheet"><table><thead><tr><th class="rn">#</th>${[...Array(ncol)].map((_, i) => `<th class="${colCls(i)}">${t('m_col', i + 1)}</th>`).join('')}</tr></thead><tbody>${sheet.rows.map((r, ri) => `<tr class="${ri < map.header ? 'hdr' : ''}"><td class="rn">${ri + 1}</td>${[...Array(ncol)].map((_, i) => `<td>${esc(r[i] || '')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const colOpts = (sel, prefix = '') => [...Array(ncol)].map((_, i) => `<option value="${prefix}${i}" ${String(sel) === prefix + i ? 'selected' : ''}>${t('m_col', i + 1)}${sheet.rows[(map.header || 1) - 1]?.[i] ? ' · ' + esc(sheet.rows[(map.header || 1) - 1][i]) : ''}</option>`).join('');
  const mapUI = `<div class="map">
    <label class="field"><span>${t('m_header')}</span><select class="in" data-map="header"><option value="0" ${!map.header ? 'selected' : ''}>${t('m_none')}</option>${[1, 2, 3].map((n) => `<option value="${n}" ${map.header === n ? 'selected' : ''}>${t('m_row', n)}</option>`).join('')}</select></label>
    <label class="field"><span>${t('m_brand')}</span><select class="in" data-map="brand"><option value="detect" ${map.brand === 'detect' ? 'selected' : ''}>${t('m_detect')}</option>${colOpts(map.brand, 'col:')}${BRANDS.map((b) => `<option value="fixed:${b}" ${map.brand === 'fixed:' + b ? 'selected' : ''}>${t('m_fixed', b)}</option>`).join('')}</select></label>
    <label class="field"><span>${t('m_model')}</span><select class="in" data-map="model">${colOpts(map.model)}</select></label>
    <label class="field"><span>${t('m_price')}</span><select class="in" data-map="price">${colOpts(map.price)}</select></label>
    <label class="field"><span>${t('m_cur')}</span><select class="in" data-map="cur"><option value="fixed:ARS" ${map.cur === 'fixed:ARS' ? 'selected' : ''}>${t('m_fixed', 'ARS')}</option><option value="fixed:USD" ${map.cur === 'fixed:USD' ? 'selected' : ''}>${t('m_fixed', 'USD')}</option>${colOpts(map.cur, 'col:')}</select></label>
  </div>`;
  const rows = previewRows(sheet, map);
  ui.sel = ui.sel || {};
  rows.forEach((r) => { if (!(r.key in ui.sel)) ui.sel[r.key] = r.kind !== 'eq' && r.kind !== 'err'; });
  const cnt = (k) => rows.filter((r) => r.kind === k).length;
  const selected = rows.filter((r) => r.kind !== 'err' && ui.sel[r.key]).length;
  const prev = `<div class="chip-sum"><span class="pill warn">${cnt('up')} ${t('c_up')}</span><span class="pill ok">${cnt('down')} ${t('c_down')}</span><span class="pill gray">${cnt('eq')} ${t('c_eq')}</span><span class="pill info">${cnt('new')} ${t('c_new')}</span>${cnt('err') ? `<span class="pill acc">${cnt('err')} ${t('c_err')}</span>` : ''}</div>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th></th><th>${t('th_brandmodel')}</th><th class="r">${t('th_now')}</th><th class="r">${t('th_new')}</th><th class="r">${t('th_delta')}</th><th class="r">${t('th_newcash')}</th><th class="r">${t('th_newlist')}</th><th class="r">${t('th_matches')}</th></tr></thead><tbody>
  ${rows.map((r) => {
    if (r.kind === 'err') return `<tr><td></td><td><b>${esc(r.brand || '—')} ${esc(r.model || '')}</b></td><td colspan="6"><span class="pill acc nodot">${t('bad_row')}</span></td></tr>`;
    const base = r.ref || { profit: 18, listP: 12 }; const np = prices({ cost: r.cost, profit: base.profit, listP: base.listP });
    const d = r.old ? (r.cost - r.old) / r.old * 100 : 0;
    return `<tr><td><input type="checkbox" class="cb" data-sel="${esc(r.key)}" ${ui.sel[r.key] ? 'checked' : ''} aria-label="${esc(r.brand + ' ' + r.model)}" style="accent-color:var(--acc);width:16px;height:16px"></td>
    <td><b>${esc(r.brand)} ${esc(r.model)}</b>${r.kind === 'new' ? ` <span class="pill info nodot">${t('is_new')}</span>` : ''}</td>
    <td class="r num ${r.kind === 'eq' ? '' : 'strike'}">${r.old ? fmt(r.old, r.cur) : '—'}</td><td class="r num"><b>${fmt(r.cost, r.cur)}</b></td>
    <td class="r"><span class="delta ${r.kind === 'up' ? 'up' : r.kind === 'down' ? 'down' : 'eq'}">${r.kind === 'new' ? '—' : (d > 0 ? '+' : '') + d.toLocaleString(loc(), { maximumFractionDigits: 1 }) + '%'}</span></td>
    <td class="r num">${fmt(np.cash, r.cur)}</td><td class="r num muted">${fmt(np.list, r.cur)}</td><td class="r num">${r.units.length || '—'}</td></tr>`; }).join('')}
  </tbody></table></div>`;
  const prov = PROVIDERS.find((p) => p.id === sheet.prov);
  return `<div class="card mt"><div class="card-h"><div><h2>${t('raw')}</h2><small>${esc(sheet.file)} · ${esc(prov.name)}</small></div><span class="pill ${S.mappings[sheet.prov] ? 'ok' : 'info'}">${S.mappings[sheet.prov] ? t('remembered') : t('detected')}</span></div><div class="card-b">${raw}<h3 class="mt" style="font-size:14px">${t('map_title')}</h3>${mapUI}</div></div>
  <div class="card mt"><div class="card-h"><h2>${t('prev_title')}</h2><button class="btn" data-action="applyImport" ${selected ? '' : 'disabled'}>${t('apply', selected)}</button></div><div class="card-b">${prev}</div></div>`;
}
function importsLog() {
  return `<div class="card mt"><div class="card-h"><h2>${t('last_imports')}</h2></div><div class="card-b">${S.imports.length ? S.imports.slice().reverse().map((i) => `<div class="alert"><span class="dot" style="background:var(--ok)"></span><div><b>${esc(i.file)} · ${esc(i.prov)}</b><small>${t('applied_d', i.updated, i.created)}</small></div><small class="muted">${i.time}</small></div>`).join('') : `<p class="muted small" style="margin:0">${t('no_imports')}</p>`}</div></div>`;
}
function applyImport() {
  const sheet = currentSheet(); const map = getMap(sheet.prov); const rows = previewRows(sheet, map);
  let updated = 0, created = 0;
  rows.forEach((r) => {
    if (r.kind === 'err' || !ui.sel[r.key]) return;
    if (r.kind === 'new') {
      created++; const k = r.brand === 'KTM' || r.brand === 'Royal Enfield';
      S.vehicles.push({ id: nid('v'), brand: r.brand, model: r.model, year: 2026, color: 'gris', cc: parseInt((r.model.match(/\d{2,3}/) || ['150'])[0], 10), kind: /xr|xtz|triax/i.test(r.model) ? 'enduro' : 'street', cond: 'NEW', status: 'IN_TRANSIT', cost: r.cost, cur: r.cur, profit: k ? 15 : 18, listP: k ? 10 : 12, days: 0, web: false, hidePrice: false, fin: true, prov: sheet.prov, chassis: 'BAJOPEDIDO-' + S.seq });
    } else { r.units.forEach((v) => { v.cost = r.cost; v.cur = r.cur; updated++; }); }
  });
  S.mappings[sheet.prov] = map;
  const prov = PROVIDERS.find((p) => p.id === sheet.prov).name;
  S.imports.push({ file: sheet.file, prov, updated, created, time: nowTime() });
  ui.applied = { prov, updated, created }; ui.sel = {}; save(); render();
  toast(`${t('applied')} · ${t('applied_d', updated, created)}`);
}

/* ───────────── financiación ───────────── */
function planStatus(p) {
  const td = iso(today0()); let paidN = 0, overdueN = 0, overdueAmt = 0, owed = 0, next = null;
  p.schedule.forEach((c) => { const rest = c.amount - c.paid; owed += rest; if (rest <= 0) paidN++; else { if (c.due < td) { overdueN++; overdueAmt += rest; } if (!next) next = c; } });
  const code = owed <= 0 ? 'COMPLETED' : overdueN ? 'DELINQUENT' : 'ACTIVE';
  return { paidN, overdueN, overdueAmt, owed, next, code };
}
function defaultSim() {
  const v = S.vehicles.find((x) => x.status === 'AVAILABLE' && x.cur === 'ARS' && x.fin && x.model === 'XR 150L') || S.vehicles.find((x) => x.status === 'AVAILABLE' && x.cur === 'ARS');
  const price = v ? prices(v).list : 3000000;
  const start = addMonths(today0(), 1); start.setDate(10);
  return { unit: v ? v.id : 'other', concept: '', price, down: Math.round(price * .3 / 1000) * 1000, n: 12, rate: RATES[12], start: iso(start), client: '' };
}
function simCalc(s) {
  const priceC = s.price * 100, downC = s.down * 100, base = priceC - downC;
  const bp = Math.round(s.rate * 100);
  const financed = base + Math.round(base * bp / 10000);
  const sched = financed > 0 && s.n > 0 ? buildSchedule(financed, s.n, fromIso(s.start)) : [];
  const sum = sched.reduce((a, c) => a + c.amount, 0);
  return { base, financed, sched, sum, cuota: sched[0]?.amount || 0, interest: financed - base, total: downC + financed };
}
function vFin() {
  if (!ui.sim) ui.sim = defaultSim();
  const s = ui.sim;
  const units = S.vehicles.filter((v) => (v.status === 'AVAILABLE' || v.status === 'RESERVED') && v.cur === 'ARS' && v.fin);
  return `<div><div class="sim">
  <div class="card"><div class="card-h"><h2>${t('sim')}</h2></div><div class="card-b sim-form">
    <label class="field"><span>${t('sim_unit')}</span><select class="in" data-sim="unit">${units.map((v) => `<option value="${v.id}" ${s.unit === v.id ? 'selected' : ''}>${esc(vName(v))} · ${esc(L(COLORS[v.color]))}</option>`).join('')}<option value="other" ${s.unit === 'other' ? 'selected' : ''}>${t('sim_other')}</option></select></label>
    ${s.unit === 'other' ? `<label class="field"><span>${t('sim_concept')}</span><input class="in" data-sim="concept" value="${esc(s.concept)}" placeholder="Honda Wave 110 S"></label>` : ''}
    <div class="grid g2" style="gap:10px"><label class="field"><span>${t('sim_price')}</span><div class="money-in"><input class="in num" data-sim="price" inputmode="numeric" value="${s.price.toLocaleString(loc())}"></div></label>
    <label class="field"><span>${t('sim_down')}</span><div class="money-in"><input class="in num" data-sim="down" inputmode="numeric" value="${s.down.toLocaleString(loc())}"></div></label></div>
    <div class="field"><span>${t('sim_n')}</span><div class="chips">${[3, 6, 12, 18].map((n) => `<button type="button" class="${s.n === n ? 'on' : ''}" data-action="simN" data-n="${n}">${n}</button>`).join('')}</div></div>
    <div class="grid g2" style="gap:10px"><label class="field"><span>${t('sim_rate')}</span><input class="in num" type="number" step="0.5" min="0" data-sim="rate" value="${s.rate}"></label>
    <label class="field"><span>${t('sim_start')}</span><input class="in" type="date" data-sim="start" value="${s.start}"></label></div>
    <label class="field"><span>${t('sim_client')}</span><input class="in" data-sim="client" value="${esc(s.client)}" placeholder="${t('sim_client_ph')}"></label>
    <button class="btn" data-action="createPlan">${t('create_plan')}</button>
  </div></div>
  <div id="simOut"></div></div>
  <div class="card mt"><div class="card-h"><h2>${t('plans')}</h2><span class="pill nodot gray">${S.plans.length}</span></div><div class="tbl-wrap"><table class="tbl cards"><thead><tr><th>${t('th_client')}</th><th class="hide-m">${t('th_concept')}</th><th>${t('th_progress')}</th><th class="r">${t('th_owed')}</th><th class="hide-m">${t('th_next')}</th><th>${t('th_status')}</th><th></th></tr></thead><tbody>
  ${S.plans.slice().reverse().map((p) => { const st = planStatus(p); return `<tr><td><b>${esc(p.client)}</b></td><td class="hide-m muted">${esc(p.concept)}</td>
  <td><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="prog"><i style="transform:scaleX(${st.paidN / p.n})"></i></div><span class="small num">${st.paidN}/${p.n}</span></div></td>
  <td class="r num">${fmtC(st.owed)}</td><td class="hide-m num">${st.next ? fmtDate(fromIso(st.next.due)) : '—'}</td>
  <td><span class="pill ${st.code === 'DELINQUENT' ? 'acc' : st.code === 'COMPLETED' ? 'gray' : 'ok'}">${t(st.code)}</span></td>
  <td class="r">${st.code !== 'COMPLETED' ? `<button class="btn soft xs" data-action="payPlan" data-id="${p.id}">${t('pay')}</button>` : ''}</td></tr>`; }).join('')}
  </tbody></table></div></div></div>`;
}
function renderSim() {
  const out = $('#simOut'); if (!out) return; const s = ui.sim; const r = simCalc(s);
  if (r.base <= 0) { out.innerHTML = `<div class="card"><div class="empty">${t('need_price')}</div></div>`; return; }
  const n = r.sched.length; let bal = r.financed;
  out.innerHTML = `<div class="summary"><div><span>${t('sim_financed')}</span><b class="num">${fmtC(r.financed)}</b></div><div class="hl"><span>${t('sim_cuota')}</span><b class="num">${s.n} × ${fmtC(r.cuota)}</b></div><div><span>${t('sim_interest')}</span><b class="num">${fmtC(r.interest)}</b></div><div><span>${t('sim_total')}</span><b class="num">${fmtC(r.total)}</b></div></div>
  <div class="card mt"><div class="card-h"><h2>${t('sched')}</h2><small class="muted">${s.n} × · ${s.rate}%</small></div><div class="card-b" style="padding-top:8px">
  <div class="tbl-wrap" style="max-height:360px;overflow:auto"><table class="tbl"><thead><tr><th>${t('th_n')}</th><th>${t('th_due')}</th><th class="r">${t('th_amount')}</th><th class="r">${t('th_balance')}</th></tr></thead><tbody>
  ${r.sched.map((c) => { bal -= c.amount; const last = c.n === n && c.amount !== r.cuota; return `<tr><td class="num">${c.n}</td><td class="num">${fmtDate(fromIso(c.due))}</td><td class="r num ${last ? 'last' : ''}">${fmtC(c.amount)}${last ? ` <small class="muted">· ${t('last_note')}</small>` : ''}</td><td class="r num muted">${fmtC(bal)}</td></tr>`; }).join('')}
  </tbody><tfoot><tr><td colspan="2">Σ</td><td class="r num">${fmtC(r.sum)}</td><td></td></tr></tfoot></table></div>
  <div class="check-ok">${icon('check')}<span>${t('exact')} · <code>${fmtC(r.sum)} = ${fmtC(r.financed)}</code></span></div></div></div>`;
}
function createPlan() {
  const s = ui.sim; const r = simCalc(s);
  if (r.base <= 0) return toast(t('need_price'), 'acc');
  if (!s.client.trim()) { toast(t('need_client'), 'acc'); const el = $('[data-sim="client"]'); if (el) el.focus(); return; }
  const v = s.unit !== 'other' ? findV(s.unit) : null;
  const concept = v ? vName(v) : (s.concept.trim() || (lang === 'en' ? 'Other item' : 'Otro concepto'));
  S.plans.push({ id: nid('pl'), client: s.client.trim(), concept, price: s.price * 100, down: s.down * 100, rate: s.rate, n: s.n, financed: r.financed, schedule: r.sched.map((c) => ({ ...c, paid: 0 })) });
  if (v) { v.status = 'SOLD'; S.salesThisMonth++; }
  if (s.down > 0) S.cash.push({ id: nid('c'), time: nowTime(), type: 'INCOME', desc: { es: `Anticipo plan · ${concept} · ${s.client.trim()}`, en: `Plan down payment · ${concept} · ${s.client.trim()}` }, line: 'MOTO', method: 'm_cash', cur: 'ARS', amount: s.down });
  toast(t('t_plan', s.client.trim()));
  ui.sim = defaultSim(); save(); render();
}
function payModal(id) {
  const p = S.plans.find((x) => x.id === id); const st = planStatus(p);
  const sug = st.overdueAmt || (st.next ? st.next.amount - st.next.paid : 0);
  openOverlay(`<div class="drawer-h"><div><h2>${t('pay_title')}</h2><small class="muted">${esc(p.client)} · ${esc(p.concept)}</small></div><button class="x" data-action="closeOverlay" aria-label="${t('close')}">${icon('x')}</button></div>
  <div class="drawer-b" style="display:flex;flex-direction:column;gap:12px">
    <div class="price-box" style="margin:0"><div><span>${t('th_owed')}</span><b class="num">${fmtC(st.owed)}</b></div><div class="${st.overdueN ? 'hl' : ''}"><span>${st.overdueN ? t('overdue') : t('th_next')}</span><b class="num">${fmtC(sug)}</b></div><div><span>${t('th_progress')}</span><b class="num">${st.paidN}/${p.n}</b></div></div>
    <label class="field"><span>${t('pay_amount')}</span><div class="money-in"><input class="in num" id="payAmt" inputmode="decimal" value="${(sug / 100).toLocaleString(loc(), { minimumFractionDigits: 2 })}"></div></label>
    <label class="field"><span>${t('pay_method')}</span><select class="in" id="payMethod"><option value="m_cash">${t('m_cash')}</option><option value="m_transfer">${t('m_transfer')}</option></select></label>
    <p class="small muted" style="margin:0">${t('pay_apply')}</p>
  </div><div class="drawer-f"><button class="btn" data-action="confirmPay" data-id="${p.id}">${t('pay')}</button><button class="btn ghost" data-action="closeOverlay">${t('cancel')}</button></div>`, 'modal');
}
function parseCents(str) {
  let s = String(str).trim().replace(/\s|\$/g, '');
  if (lang === 'en') s = s.replace(/,/g, ''); else s = s.replace(/\./g, '').replace(',', '.');
  const [i, d = ''] = s.split('.'); return (parseInt(i.replace(/\D/g, ''), 10) || 0) * 100 + (parseInt((d.replace(/\D/g, '') + '00').slice(0, 2), 10) || 0);
}
function confirmPay(id) {
  const p = S.plans.find((x) => x.id === id); let rest = parseCents($('#payAmt').value); const method = $('#payMethod').value;
  if (rest <= 0) return;
  const amount = rest;
  for (const c of p.schedule) { if (rest <= 0) break; const due = c.amount - c.paid; if (due <= 0) continue; const ap = Math.min(due, rest); c.paid += ap; rest -= ap; }
  const applied = amount - rest;
  S.cash.push({ id: nid('c'), time: nowTime(), type: 'INCOME', desc: { es: `Cobro de cuotas · ${p.client}`, en: `Installment payment · ${p.client}` }, line: 'MOTO', method, cur: 'ARS', amount: applied / 100 });
  S.collectedLive += applied / 100;
  save(); closeOverlay(); render(); toast(t('t_paid', fmtC(applied)));
}

/* ───────────── caja ───────────── */
function vCash() {
  ui.cashLine = ui.cashLine || '';
  const list = S.cash.filter((m) => !ui.cashLine || m.line === ui.cashLine);
  const sum = (type, cur) => list.filter((m) => m.type === type && m.cur === cur).reduce((a, m) => a + m.amount, 0);
  const inA = sum('INCOME', 'ARS'), outA = sum('EXPENSE', 'ARS'), usd = sum('INCOME', 'USD') - sum('EXPENSE', 'USD');
  const byM = {}; list.filter((m) => m.type === 'INCOME' && m.cur === 'ARS').forEach((m) => { byM[m.method] = (byM[m.method] || 0) + m.amount; });
  const maxM = Math.max(1, ...Object.values(byM));
  const kpi = (l, v, cls = '') => `<div class="card kpi"><span>${l}</span><strong class="num ${cls}">${v}</strong></div>`;
  return `<div><div class="row sp" style="margin-bottom:14px"><div class="seg" role="group">${[['', t('all')], ['MOTO', t('l_MOTO')], ['GENERAL', t('l_GENERAL')]].map(([v, l]) => `<button type="button" class="${ui.cashLine === v ? 'on' : ''}" data-action="cashLine" data-v="${v}">${l}</button>`).join('')}</div><span class="muted small">${t('today')} · ${fmtDate(today0())}</span></div>
  <div class="cash-tot">${kpi(t('i_in') + ' ARS', fmt(inA), 'mv-in')}${kpi(t('i_out') + ' ARS', fmt(outA), 'mv-out')}${kpi(t('bal') + ' ARS', fmt(inA - outA))}${kpi(t('bal_usd'), fmt(usd, 'USD'))}</div>
  <div class="grid g-dash mt" style="align-items:start">
  <div class="card"><div class="card-h"><h2>${t('movs')}</h2><span class="pill gray nodot">${list.length}</span></div>
    <form class="form-row" id="cashForm" style="margin-top:12px;border-top:1px solid var(--line)">
      <label class="field"><span>${t('th_type')}</span><select class="in" name="type"><option value="INCOME">${t('INCOME')}</option><option value="EXPENSE">${t('EXPENSE')}</option></select></label>
      <label class="field"><span>${t('th_desc')}</span><input class="in" name="desc" placeholder="${t('desc_ph')}"></label>
      <label class="field"><span>${t('th_method')}</span><select class="in" name="method"><option value="m_cash">${t('m_cash')}</option><option value="m_transfer">${t('m_transfer')}</option><option value="m_card">${t('m_card')}</option></select></label>
      <label class="field"><span>${t('th_line')}</span><select class="in" name="line"><option value="GENERAL">${t('l_GENERAL')}</option><option value="MOTO">${t('l_MOTO')}</option></select></label>
      <label class="field"><span>ARS / USD</span><div class="row" style="gap:6px;flex-wrap:nowrap"><select class="in" name="cur" style="width:76px;flex:none"><option>ARS</option><option>USD</option></select><input class="in num" name="amount" inputmode="numeric" placeholder="0"></div></label>
      <button class="btn" type="submit">${icon('plus')}${t('add_mov')}</button>
    </form>
    ${list.length ? `<div class="tbl-wrap"><table class="tbl cards"><thead><tr><th>${t('th_time')}</th><th>${t('th_desc')}</th><th class="hide-m">${t('th_line')}</th><th class="hide-m">${t('th_method')}</th><th class="r">${t('th_amount')}</th></tr></thead><tbody>
    ${list.slice().reverse().map((m) => `<tr class="${m.fresh ? 'flash' : ''}"><td class="num muted">${m.time}</td><td>${esc(L(m.desc))}</td><td class="hide-m"><span class="pill nodot gray">${t('l_' + m.line)}</span></td><td class="hide-m muted">${t(m.method)}</td><td class="r num ${m.type === 'INCOME' ? 'mv-in' : 'mv-out'}">${m.type === 'INCOME' ? '+' : '−'} ${fmt(m.amount, m.cur)}</td></tr>`).join('')}
    </tbody></table></div>` : `<div class="empty">${t('no_movs')}</div>`}
  </div>
  <div class="card"><div class="card-h"><h2>${t('by_method')}</h2><small>ARS</small></div><div class="card-b" style="display:flex;flex-direction:column;gap:14px">
    ${['m_cash', 'm_transfer', 'm_card'].map((k) => `<div><div class="row sp small"><span>${t(k)}</span><b class="num">${fmt(byM[k] || 0)}</b></div><div class="prog" style="margin-top:6px;height:8px"><i style="transform:scaleX(${(byM[k] || 0) / maxM});background:var(--acc)"></i></div></div>`).join('')}
  </div></div></div></div>`;
}

/* ───────────── catálogo público ───────────── */
function vWeb() {
  const pub = S.vehicles.filter((v) => v.web && (v.status === 'AVAILABLE' || v.status === 'RESERVED'));
  const brands = [...new Set(pub.map((v) => v.brand))];
  if (ui.webBrand && !brands.includes(ui.webBrand)) ui.webBrand = '';
  const list = pub.filter((v) => !ui.webBrand || v.brand === ui.webBrand);
  const logo = `<svg viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="8" fill="#ff6b6b"/><path d="M8 9h4l4 11 4-11h4l-6 15h-4z" fill="#16171b"/></svg>`;
  return `<div><p class="small muted" style="margin:0 0 12px">${t('web_note')}</p><div class="browser"><div class="browser-bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">${icon('lock')}velta-motos.demo/catalogo</div><span class="live">LIVE</span></div>
  <div class="site"><div class="site-nav"><div class="logo">${logo}Velta Motos</div><nav>${t('web_nav').map((x) => `<span>${x}</span>`).join('')}</nav></div>
  <div class="site-hero"><h2>${t('web_hero')}</h2><p>${t('web_hero_p')}</p><div class="road">${moto('rojo', 'street', 340)}</div></div>
  <div class="site-filter"><button type="button" class="${!ui.webBrand ? 'on' : ''}" data-action="webBrand" data-b="">${t('web_all')} · ${pub.length}</button>${brands.map((b) => `<button type="button" class="${ui.webBrand === b ? 'on' : ''}" data-action="webBrand" data-b="${esc(b)}">${esc(b)}</button>`).join('')}</div>
  <div class="site-grid">${list.length ? list.map((v) => { const p = prices(v); return `<button type="button" class="pcard" data-action="webUnit" data-id="${v.id}"><div class="pic" style="background:linear-gradient(150deg,${tint(v.color, .28)},#fff 75%)">${moto(v.color, v.kind, 190)}${v.status === 'RESERVED' ? `<span class="badge res">${t('web_res')}</span>` : v.cond === 'USED' ? `<span class="badge">${t('web_used')} · ${v.year}</span>` : '<span class="badge">0 km</span>'}</div>
  <div class="pb"><small>${esc(v.brand)} · ${v.cc} cc</small><b>${esc(v.model)}</b>${v.hidePrice ? `<span class="pr" style="font-size:15px">${t('web_ask')}</span>` : `<span class="pr num">${fmt(p.cash, v.cur)}</span>${v.fin && v.cur === 'ARS' ? `<span class="cu">${t('web_cuotas', fmt(cuota12(p.list)))}</span>` : ''}`}</div></button>`; }).join('') : `<div class="site-empty">${t('web_empty')}</div>`}</div></div></div></div>`;
}
function webModal(id) {
  const v = findV(id); const p = prices(v);
  openOverlay(`<div class="drawer-h" style="border-color:#eee"><div><small style="color:#7a7f8a">${esc(v.brand)} · ${v.year}</small><h2>${esc(v.model)}</h2></div><button class="x" data-action="closeOverlay" aria-label="${t('close')}">${icon('x')}</button></div>
  <div class="drawer-b"><div class="hero-moto" style="background:linear-gradient(150deg,${tint(v.color, .3)},#fff 80%)">${moto(v.color, v.kind, 240)}</div>
  <dl class="kv"><div><dt style="color:#7a7f8a">${t('d_cc')}</dt><dd>${v.cc} cc</dd></div><div><dt style="color:#7a7f8a">${t('d_color')}</dt><dd>${esc(L(COLORS[v.color]))}</dd></div>
  <div><dt style="color:#7a7f8a">${t('web_cash')}</dt><dd>${v.hidePrice ? t('web_ask') : fmt(p.cash, v.cur)}</dd></div><div><dt style="color:#7a7f8a">${t('nav_fin')}</dt><dd>${!v.hidePrice && v.fin && v.cur === 'ARS' ? `12 × ${fmt(cuota12(p.list))}` : '—'}</dd></div></dl>
  <button class="cta-wa mt" data-action="lead" data-id="${v.id}">${icon('wa')}<span>${t('web_cta')}</span></button><div id="leadMsg"></div></div>`, 'site');
}

/* ───────────── toasts & tooltip ───────────── */
function toast(msg, kind = '') {
  const el = document.createElement('div'); el.className = 'toast ' + kind; el.textContent = msg; $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 3200);
}
const tip = $('#tip');
document.addEventListener('mouseover', (e) => { const el = e.target.closest('[data-tip]'); if (!el) { tip.classList.remove('on'); return; } tip.innerHTML = el.getAttribute('data-tip'); tip.classList.add('on'); });
document.addEventListener('mousemove', (e) => { if (!tip.classList.contains('on')) return; const w = tip.offsetWidth; let x = e.clientX + 14; if (x + w > innerWidth - 8) x = e.clientX - w - 14; tip.style.left = x + 'px'; tip.style.top = (e.clientY - 10 - tip.offsetHeight) + 'px'; });

/* ───────────── eventos ───────────── */
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-action]'); if (!el) return;
  const a = el.dataset.action, id = el.dataset.id;
  switch (a) {
    case 'go': closeOverlay(); go(el.dataset.view); break;
    case 'lang': lang = el.dataset.lang; const u = new URL(location.href); if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u); render(); break;
    case 'reset': if (confirm(t('reset_q'))) { localStorage.removeItem(KEY + 'state'); S = seed(); Object.assign(ui, { q: '', brand: '', status: '', cond: '', kind: '', file: null, applied: null, sim: null, webBrand: '', tmpMap: null, sel: {} }); closeOverlay(); render(); } break;
    case 'closeOverlay': closeOverlay(); break;
    case 'clearFilters': Object.assign(ui, { q: '', brand: '', status: '', cond: '', kind: '' }); render(); break;
    case 'openUnit': unitDrawer(id); break;
    case 'newUnit': newUnitDrawer(); break;
    case 'saveUnit': {
      const f = $('#unitForm'); const cost = digits(f.cost.value);
      if (!f.model.value.trim() || !cost) { toast(t('req'), 'acc'); return; }
      const st = f.status.value;
      S.vehicles.unshift({ id: nid('v'), brand: f.brand.value, model: f.model.value.trim(), year: +f.year.value || 2026, color: f.color.value, cc: +f.cc.value || 150, kind: f.kind.value, cond: f.cond.value, status: st, cost, cur: f.cur.value, profit: parseFloat(f.profit.value) || 0, listP: parseFloat(f.listP.value) || 0, days: 0, web: st !== 'IN_TRANSIT', hidePrice: false, fin: true, prov: 'p1', chassis: 'VLT' + Math.random().toString(36).slice(2, 8).toUpperCase() + S.seq });
      save(); closeOverlay(); render(); toast(t('t_saved')); break;
    }
    case 'reserve': findV(id).status = 'RESERVED'; save(); render(); unitDrawer(id); toast(t('t_reserved')); break;
    case 'unreserve': findV(id).status = 'AVAILABLE'; save(); render(); unitDrawer(id); toast(t('t_released')); break;
    case 'arrived': { const v = findV(id); v.status = 'AVAILABLE'; v.web = true; v.days = 0; if (v.chassis.startsWith('BAJOPEDIDO')) v.chassis = 'VLT' + Math.random().toString(36).slice(2, 8).toUpperCase(); save(); render(); unitDrawer(id); toast(t('t_arrived')); break; }
    case 'sell': { const v = findV(id); const p = prices(v); v.status = 'SOLD'; S.salesThisMonth++; S.cash.push({ id: nid('c'), time: nowTime(), type: 'INCOME', desc: { es: `Venta contado · ${vName(v)}`, en: `Cash sale · ${vName(v)}` }, line: 'MOTO', method: 'm_transfer', cur: v.cur, amount: p.cash, fresh: true }); save(); closeOverlay(); render(); toast(t('t_sold', fmt(p.cash, v.cur))); break; }
    case 'financeUnit': { const v = findV(id); closeOverlay(); ui.sim = { ...defaultSim(), unit: v.id, price: prices(v).list }; ui.sim.down = Math.round(ui.sim.price * .3 / 1000) * 1000; go('fin'); break; }
    case 'tog': { const v = findV(id); v[el.dataset.f] = !v[el.dataset.f]; el.classList.toggle('on', v[el.dataset.f]); el.setAttribute('aria-checked', v[el.dataset.f]); save(); renderShell(); if (ui.view === 'stock') $('#stockTable').innerHTML = stockTable(); break; }
    case 'pickFile': ui.file = id; ui.applied = null; ui.sel = {}; render(); setTimeout(() => { const b = $('#impBody'); if (b) b.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); }, 50); break;
    case 'usePaste': if (ui.paste.trim()) { ui.file = 'paste'; ui.applied = null; ui.sel = {}; render(); } break;
    case 'applyImport': applyImport(); break;
    case 'importAgain': ui.applied = null; ui.file = null; render(); break;
    case 'simN': ui.sim.n = +el.dataset.n; ui.sim.rate = RATES[ui.sim.n]; render(); break;
    case 'createPlan': createPlan(); break;
    case 'payPlan': payModal(id); break;
    case 'confirmPay': confirmPay(id); break;
    case 'cashLine': ui.cashLine = el.dataset.v; render(); break;
    case 'webBrand': ui.webBrand = el.dataset.b; render(); break;
    case 'webUnit': webModal(id); break;
    case 'lead': { const v = findV(id); S.leads.push({ unit: vName(v), time: nowTime() }); save(); renderShell(); $('#leadMsg').innerHTML = `<div class="msg-sent">${t('web_sent')}</div>`; el.disabled = true; toast(t('t_lead') + ' · ' + vName(v), 'acc'); break; }
  }
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && $('#overlay').classList.contains('on')) closeOverlay();
  if (e.key === 'Enter' && e.target.matches('tr[data-action="openUnit"]')) unitDrawer(e.target.dataset.id);
});
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.model) { ui[el.dataset.model] = el.value; if (ui.view === 'stock') $('#stockTable').innerHTML = stockTable(); }
  if (el.matches('#unitForm [data-calc]')) calcUnit();
  if (el.dataset.sim && ui.sim) {
    const k = el.dataset.sim;
    if (k === 'price' || k === 'down') { ui.sim[k] = digits(el.value); }
    else if (k === 'rate') ui.sim.rate = Math.max(0, parseFloat(el.value) || 0);
    else if (k !== 'unit') ui.sim[k] = el.value;
    if (k !== 'unit' && k !== 'client' && k !== 'concept') renderSim();
  }
});
document.addEventListener('change', (e) => {
  const el = e.target;
  if (el.dataset.model && el.tagName === 'SELECT') { ui[el.dataset.model] = el.value; if (ui.view === 'stock') $('#stockTable').innerHTML = stockTable(); }
  if (el.dataset.map) { const sh = currentSheet(); const v = el.value; setMap(sh.prov, el.dataset.map, el.dataset.map === 'header' || el.dataset.map === 'model' || el.dataset.map === 'price' ? +v : v); ui.sel = {}; $('#impBody').innerHTML = importBody(); }
  if (el.dataset.sel !== undefined) { ui.sel[el.dataset.sel] = el.checked; $('#impBody').innerHTML = importBody(); }
  if (el.dataset.sim === 'unit') { const v = findV(el.value); ui.sim.unit = el.value; if (v) { ui.sim.price = prices(v).list; ui.sim.down = Math.round(ui.sim.price * .3 / 1000) * 1000; } render(); }
  if ((el.dataset.sim === 'price' || el.dataset.sim === 'down') && ui.sim) el.value = ui.sim[el.dataset.sim].toLocaleString(loc());
});
document.addEventListener('submit', (e) => {
  if (e.target.id !== 'cashForm') return; e.preventDefault();
  const f = e.target; const amount = digits(f.amount.value); const desc = f.desc.value.trim();
  if (!amount || !desc) { toast(lang === 'en' ? 'Enter description and amount' : 'Completá descripción e importe', 'acc'); return; }
  S.cash.push({ id: nid('c'), time: nowTime(), type: f.type.value, desc: { es: desc, en: desc }, line: f.line.value, method: f.method.value, cur: f.cur.value, amount, fresh: true });
  save(); render(); toast(t('t_mov'));
});

render();
})();
