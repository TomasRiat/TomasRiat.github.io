/* Imprentify — demo recreada (estática). Simula en el navegador lo que en producción hacen la API, el worker y la IA. */
(() => {
'use strict';
const KEY = 'demo-imprentify-estado';
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ------------------------------------------------------------------ textos */
const T = {
  es: {
    sello: 'Demo recreada · datos de ejemplo', reiniciar: 'Reiniciar demo', creditos: 'créditos', credito: 'crédito',
    navNuevo: 'Nuevo producto', navProductos: 'Mis productos', navCreditos: 'Créditos',
    paso: 'Paso {n} de 4', pIndice: 'Tema', pRevisar: 'Índice', pProd: 'Producción', pVender: 'Vender',
    t1: '¿De qué trata tu producto?', s1: 'El tema que la gente busca. Funciona mejor si es algo que conocés y podés revisar.',
    temaPh: 'Ej.: Excel para administrativos', sugerencias: 'Sugerencias', formato: 'Formato', publico: '¿Para quién es?',
    publicoPh: 'Ej.: adultos que nunca usaron fórmulas', caps: 'Cantidad de capítulos', capsAyuda: 'Podés agregar o quitar después, al revisar el índice.',
    idioma: 'Idioma del producto', idiomaMarca: 'El de la marca', idiomaAyuda: 'Para vender en otro país: el PDF, la portada, la venta y los anuncios salen en ese idioma.',
    genIndice: 'Generar índice', gratis: 'gratis', faltaTema: 'Escribí un tema o elegí una sugerencia.',
    resumen: 'Resumen', rTema: 'Tema', rFormato: 'Formato', rCaps: 'Capítulos', rPaginas: 'Páginas aprox.', rCosto: 'Costo de producción', rSaldo: 'Tu saldo', rDespues: 'Saldo después',
    costoDet: '{b} base + {c} × capítulo', tipIndice: 'El índice es gratis: recién se cobra al aprobar la producción.', tipFalla: 'Si la producción falla, los créditos vuelven solos a tu saldo.',
    t2: 'Revisá el índice', s2: 'Arrastrá para reordenar, tocá un título para editarlo y aprobá cuando te guste.',
    escribiendo: 'La IA está armando el índice', regenerar: 'Regenerar', agregarCap: '+ Agregar capítulo', nuevoCap: 'Capítulo nuevo',
    subir: 'Subir', bajar: 'Bajar', borrar: 'Quitar', arrastrar: 'Arrastrar para reordenar',
    aprobar: 'Aprobar y producir', faltan: 'Te faltan {n} créditos para producir este índice.', cargar: 'Cargar créditos', minCaps: 'Dejá al menos 3 capítulos.',
    t3: 'Tu producto está en camino', s3: 'Podés cerrar esta página: el trabajo sigue en el worker y te lo encontrás en «Mis productos».',
    enProd: 'En producción', enCola: 'En cola', fallo: 'Falló', listo: 'Listo', borrador: 'Índice para revisar',
    simFalla: 'Simular falla', reintentar: 'Reintentar ({n} créditos)', retoma: 'Retoma desde el último paso completado.',
    tFalla: 'La producción se cortó', sFalla: 'El proveedor de IA no respondió en «{paso}». Los {n} créditos ya volvieron a tu saldo.',
    reintegroOk: 'Reintegro de {n} créditos acreditado', registroWorker: 'Registro del worker', enVivo: 'en vivo',
    st: ['Redacción de los capítulos', 'Maquetado del PDF', 'Ficha de venta y anuncios', 'Portada y mockups', 'Galería para la tienda', 'Paquete de entrega'],
    stDet: ['Capítulo {i} de {n} · salida estructurada', 'Maquetando el PDF (portada, índice, capítulos)', 'Escribiendo ficha de venta y anuncios', 'Generando portada y mockups', 'Armando la galería para la tienda', 'Preparando el paquete de entrega'],
    t4: 'Listo para vender', tabPdf: 'Portada y PDF', tabFicha: 'Ficha de venta', tabAds: 'Anuncios', tabTn: 'Publicar',
    paginas: 'páginas', capitulos: 'capítulos', imagenes: 'imágenes de galería', descargar: 'Descargar paquete', verPagina: 'Página {n}',
    pgCover: 'Portada', pgIndice: 'Índice', pgCap: 'Capítulo 1', pgCheck: 'Checklist',
    copiar: 'Copiar', copiado: 'Copiado al portapapeles', fichaTit: 'Ficha de venta', queIncluye: 'Qué incluye',
    adPrim: 'Texto principal', adCta: 'Comprar ahora', adPatro: 'Publicidad', adFeed: 'Feed 1:1', adStory: 'Historia 9:16', adCarr: 'Carrusel',
    tnTit: 'Publicar en Tiendanube', tnSub: 'Crea el producto con galería, descripción y archivo digital en tu tienda.', tnConectar: 'Conectar Tiendanube', tnPublicar: 'Publicar en Tiendanube', tnConectada: 'Conectada: {t}',
    tnPasos: ['Creando el producto', 'Subiendo 6 imágenes de la galería', 'Cargando descripción y variantes', 'Vinculando el archivo digital'],
    tnListo: 'Publicado en Tiendanube', tnVer: 'Ver en la tienda', tnDemo: 'En la demo la tienda no se abre: es una publicación simulada.', tnPrecio: 'Precio a definir',
    oauthTit: 'Autorizar acceso', oauthTxt: 'Imprentify quiere conectarse con tu tienda «{t}».', oauthP: ['Crear y editar productos', 'Subir imágenes', 'Leer el nombre de la tienda'], autorizar: 'Autorizar', cancelar: 'Cancelar',
    misProd: 'Mis productos', misSub: 'Todo lo que generaste, con su estado. Tocá uno para abrirlo.', crear: 'Crear producto', abrir: 'Abrir',
    credTit: 'Créditos', credSub: 'El saldo no es un número suelto: es la suma de un libro contable. Cada movimiento tiene una clave única, así un cobro o un reintegro nunca se aplica dos veces.',
    kSaldo: 'Saldo actual', kPlan: 'Plan Pro', kPlanTxt: '70 créditos por mes · renueva el 03/01', kMes: 'Usados en diciembre', kMesTxt: '{n} reintegrados por fallas',
    libro: 'Libro de movimientos', fTodos: 'Todos', fDeb: 'Débitos', fCred: 'Acreditaciones', fRein: 'Reintegros',
    cFecha: 'Fecha', cMov: 'Movimiento', cCant: 'Cantidad', cSaldo: 'Saldo',
    mot: { bienvenida: 'Bienvenida', plan: 'Plan', producto: 'Producción', reintegro: 'Reintegro', pack: 'Pack' },
    comprar: 'Comprar créditos', packTxt: 'Pack de 30 créditos', pagar: 'Pagar con Mercado Pago', pagando: 'Procesando pago…',
    webhook: 'Reenviar el mismo webhook', webhookAyuda: 'Mercado Pago puede reenviar la notificación de un pago. Probalo: la clave ya existe y no se acredita dos veces.',
    eventos: 'Webhooks recibidos', evOk: 'payment.approved · acreditado', evIgn: 'payment.approved · ignorado (clave ya registrada)', sinEventos: 'Todavía no llegó ningún webhook.',
    sinMovs: 'No hay movimientos con este filtro.', paquete: 'En la demo no se descarga: el paquete tiene PDF, portada, galería, ficha y anuncios.',
    confirmReset: '¿Reiniciar la demo? Se borran los productos y movimientos que creaste.', reseteado: 'Demo reiniciada',
    prodListo: '«{t}» está listo', debitado: 'Se descontaron {n} créditos', sinSaldo: 'Saldo insuficiente',
    hace: 'hace un momento', nuevoProd: 'Nuevo producto',
  },
  en: {
    sello: 'Recreated demo · sample data', reiniciar: 'Reset demo', creditos: 'credits', credito: 'credit',
    navNuevo: 'New product', navProductos: 'My products', navCreditos: 'Credits',
    paso: 'Step {n} of 4', pIndice: 'Topic', pRevisar: 'Outline', pProd: 'Production', pVender: 'Sell',
    t1: 'What is your product about?', s1: 'The topic people search for. It works best if it is something you know and can review.',
    temaPh: 'E.g. Excel for office workers', sugerencias: 'Suggestions', formato: 'Format', publico: 'Who is it for?',
    publicoPh: 'E.g. adults who never used formulas', caps: 'Number of chapters', capsAyuda: 'You can add or remove chapters later, when reviewing the outline.',
    idioma: 'Product language', idiomaMarca: 'Same as the brand', idiomaAyuda: 'To sell in another country: the PDF, cover, sales copy and ads come out in that language.',
    genIndice: 'Generate outline', gratis: 'free', faltaTema: 'Type a topic or pick a suggestion.',
    resumen: 'Summary', rTema: 'Topic', rFormato: 'Format', rCaps: 'Chapters', rPaginas: 'Approx. pages', rCosto: 'Production cost', rSaldo: 'Your balance', rDespues: 'Balance after',
    costoDet: '{b} base + {c} × chapter', tipIndice: 'The outline is free: you are only charged when you approve production.', tipFalla: 'If production fails, the credits go back to your balance automatically.',
    t2: 'Review the outline', s2: 'Drag to reorder, tap a title to edit it and approve when you like it.',
    escribiendo: 'AI is writing the outline', regenerar: 'Regenerate', agregarCap: '+ Add chapter', nuevoCap: 'New chapter',
    subir: 'Move up', bajar: 'Move down', borrar: 'Remove', arrastrar: 'Drag to reorder',
    aprobar: 'Approve and produce', faltan: 'You need {n} more credits to produce this outline.', cargar: 'Add credits', minCaps: 'Keep at least 3 chapters.',
    t3: 'Your product is on its way', s3: 'You can close this page: the worker keeps going and you will find it in “My products”.',
    enProd: 'In production', enCola: 'Queued', fallo: 'Failed', listo: 'Ready', borrador: 'Outline to review',
    simFalla: 'Simulate failure', reintentar: 'Retry ({n} credits)', retoma: 'Resumes from the last completed step.',
    tFalla: 'Production stopped', sFalla: 'The AI provider did not respond during “{paso}”. Your {n} credits are already back in your balance.',
    reintegroOk: '{n} credits refunded', registroWorker: 'Worker log', enVivo: 'live',
    st: ['Writing the chapters', 'PDF layout', 'Sales page and ads', 'Cover and mockups', 'Store gallery', 'Delivery package'],
    stDet: ['Chapter {i} of {n} · structured output', 'Laying out the PDF (cover, contents, chapters)', 'Writing sales copy and ads', 'Generating cover and mockups', 'Building the store gallery', 'Preparing the delivery package'],
    t4: 'Ready to sell', tabPdf: 'Cover & PDF', tabFicha: 'Sales page', tabAds: 'Ads', tabTn: 'Publish',
    paginas: 'pages', capitulos: 'chapters', imagenes: 'gallery images', descargar: 'Download package', verPagina: 'Page {n}',
    pgCover: 'Cover', pgIndice: 'Contents', pgCap: 'Chapter 1', pgCheck: 'Checklist',
    copiar: 'Copy', copiado: 'Copied to clipboard', fichaTit: 'Sales page', queIncluye: 'What’s inside',
    adPrim: 'Primary text', adCta: 'Shop now', adPatro: 'Sponsored', adFeed: 'Feed 1:1', adStory: 'Story 9:16', adCarr: 'Carousel',
    tnTit: 'Publish to Tiendanube', tnSub: 'Creates the product with gallery, description and digital file in your store.', tnConectar: 'Connect Tiendanube', tnPublicar: 'Publish to Tiendanube', tnConectada: 'Connected: {t}',
    tnPasos: ['Creating the product', 'Uploading 6 gallery images', 'Adding description and variants', 'Linking the digital file'],
    tnListo: 'Published to Tiendanube', tnVer: 'View in store', tnDemo: 'In the demo the store does not open: this is a simulated listing.', tnPrecio: 'Price to be set',
    oauthTit: 'Authorize access', oauthTxt: 'Imprentify wants to connect to your store “{t}”.', oauthP: ['Create and edit products', 'Upload images', 'Read the store name'], autorizar: 'Authorize', cancelar: 'Cancel',
    misProd: 'My products', misSub: 'Everything you generated, with its status. Tap one to open it.', crear: 'Create product', abrir: 'Open',
    credTit: 'Credits', credSub: 'The balance is not a loose number: it is the sum of a ledger. Every entry has a unique key, so a charge or refund is never applied twice.',
    kSaldo: 'Current balance', kPlan: 'Pro plan', kPlanTxt: '70 credits per month · renews on Jan 3', kMes: 'Used in December', kMesTxt: '{n} refunded after failures',
    libro: 'Ledger', fTodos: 'All', fDeb: 'Debits', fCred: 'Top-ups', fRein: 'Refunds',
    cFecha: 'Date', cMov: 'Entry', cCant: 'Amount', cSaldo: 'Balance',
    mot: { bienvenida: 'Welcome', plan: 'Plan', producto: 'Production', reintegro: 'Refund', pack: 'Pack' },
    comprar: 'Buy credits', packTxt: '30-credit pack', pagar: 'Pay with Mercado Pago', pagando: 'Processing payment…',
    webhook: 'Resend the same webhook', webhookAyuda: 'Mercado Pago may resend a payment notification. Try it: the key already exists, so it is not credited twice.',
    eventos: 'Webhooks received', evOk: 'payment.approved · credited', evIgn: 'payment.approved · ignored (key already recorded)', sinEventos: 'No webhooks received yet.',
    sinMovs: 'No entries match this filter.', paquete: 'Nothing downloads in the demo: the package has the PDF, cover, gallery, sales copy and ads.',
    confirmReset: 'Reset the demo? Products and ledger entries you created will be removed.', reseteado: 'Demo reset',
    prodListo: '“{t}” is ready', debitado: '{n} credits deducted', sinSaldo: 'Insufficient balance',
    hace: 'just now', nuevoProd: 'New product',
  },
};

/* ------------------------------------------------------------------ catálogo */
const FORMATOS = {
  guia: { es: ['Guía desde cero', 'De lo básico a lo avanzado, con ejemplos.', 'GUÍA DESDE CERO'], en: ['Beginner’s guide', 'From the basics to advanced, with examples.', 'BEGINNER’S GUIDE'], pc: 6 },
  manual: { es: ['Manual paso a paso', 'Tareas concretas con pasos numerados.', 'MANUAL PASO A PASO'], en: ['Step-by-step manual', 'Concrete tasks with numbered steps.', 'STEP-BY-STEP MANUAL'], pc: 5 },
  cuaderno: { es: ['Cuadernillo de actividades', 'Teoría breve y muchas actividades.', 'CUADERNILLO DE ACTIVIDADES'], en: ['Activity workbook', 'Short theory and lots of activities.', 'ACTIVITY WORKBOOK'], pc: 6 },
  banco: { es: ['Banco de ejercicios', 'Ejercicios resueltos por dificultad.', 'CUADERNO DE PRÁCTICA'], en: ['Exercise bank', 'Solved exercises by difficulty.', 'PRACTICE WORKBOOK'], pc: 5 },
};
const COSTO = { base: 2, cap: 1 };
const TONOS = [['#16130F', '#2B241C', '#FF8A3D'], ['#0F2A24', '#174A3E', '#12B886'], ['#1B1E3A', '#2D3170', '#9B85FF'], ['#2A1410', '#5A2418', '#FF5A36'], ['#102136', '#1C3D63', '#5B8CFF']];

const TEMAS = {
  masa: {
    es: { tema: 'Masa madre desde cero', publico: 'gente que nunca hizo pan en casa' },
    en: { tema: 'Sourdough from scratch', publico: 'people who never baked bread at home' },
    caps: [
      ['Qué es la masa madre y por qué funciona', 'Levaduras salvajes, bacterias y el sabor del pan real.', 'What a starter is and why it works', 'Wild yeast, bacteria and the taste of real bread.'],
      ['Herramientas e ingredientes mínimos', 'Lo justo para empezar sin gastar de más.', 'Minimal tools and ingredients', 'Just enough to start without overspending.'],
      ['Tu masa madre en 7 días', 'Plan día por día con fotos de cada etapa.', 'Your starter in 7 days', 'Day-by-day plan with every stage explained.'],
      ['Alimentar, guardar y revivir', 'Rutinas para tenerla activa sin esclavizarte.', 'Feeding, storing and reviving', 'Routines to keep it active without being tied to it.'],
      ['El primer pan: receta base', 'Cantidades exactas y tiempos para un pan de campo.', 'Your first loaf: base recipe', 'Exact amounts and timings for a country loaf.'],
      ['Amasado, pliegues y fermentación', 'Cómo leer la masa en vez de mirar el reloj.', 'Kneading, folds and proofing', 'How to read the dough instead of the clock.'],
      ['Formado, greñado y horneado', 'Corteza crocante en un horno común de casa.', 'Shaping, scoring and baking', 'A crisp crust in an ordinary home oven.'],
      ['Errores comunes y cómo corregirlos', 'Pan chato, ácido o crudo: diagnóstico rápido.', 'Common mistakes and fixes', 'Flat, sour or raw bread: quick diagnosis.'],
    ],
  },
  huerta: {
    es: { tema: 'Huerta en el balcón', publico: 'quienes viven en departamento' },
    en: { tema: 'Balcony vegetable garden', publico: 'people who live in apartments' },
    caps: [
      ['Planificar el balcón: luz y espacio', 'Medí horas de sol y elegí dónde va cada cosa.', 'Planning your balcony: light and space', 'Measure sun hours and decide what goes where.'],
      ['Macetas, sustrato y drenaje', 'La base para que nada se pudra ni se seque.', 'Pots, soil and drainage', 'The basics so nothing rots or dries out.'],
      ['Qué sembrar según la estación', 'Calendario simple para el hemisferio sur.', 'What to sow each season', 'A simple planting calendar.'],
      ['Siembra y trasplante paso a paso', 'Semilleros caseros y el momento justo.', 'Sowing and transplanting', 'Home seed trays and the right timing.'],
      ['Riego sin errores', 'Cuánto, cuándo y cómo saber si falta agua.', 'Watering without mistakes', 'How much, when, and how to tell.'],
      ['Abonos caseros y compost', 'Nutrientes con lo que ya tirás a la basura.', 'Homemade fertilizer and compost', 'Nutrients from what you already throw away.'],
      ['Plagas con control natural', 'Pulgón, mosca blanca y caracoles sin químicos.', 'Natural pest control', 'Aphids, whiteflies and snails, no chemicals.'],
      ['Cosecha y plan anual', 'Cosechar escalonado para tener todo el año.', 'Harvest and yearly plan', 'Staggered harvests all year round.'],
    ],
  },
  excel: {
    es: { tema: 'Excel para administrativos', publico: 'adultos que trabajan en oficina' },
    en: { tema: 'Excel for office workers', publico: 'adults who work in an office' },
    caps: [
      ['Lo esencial de la hoja de cálculo', 'Celdas, rangos y formatos sin miedo.', 'Spreadsheet essentials', 'Cells, ranges and formats without fear.'],
      ['Fórmulas que vas a usar todos los días', 'SUMA, SI, CONTAR.SI y referencias.', 'Formulas you will use every day', 'SUM, IF, COUNTIF and references.'],
      ['BUSCARX sin errores', 'Cruzar listas de clientes y precios.', 'XLOOKUP without errors', 'Match customer and price lists.'],
      ['Tablas dinámicas', 'Resúmenes de ventas en dos minutos.', 'Pivot tables', 'Sales summaries in two minutes.'],
      ['Gráficos que se entienden', 'Elegir el gráfico correcto para cada dato.', 'Charts people understand', 'Pick the right chart for each data set.'],
      ['Limpieza de datos', 'Quitar duplicados y separar columnas.', 'Data cleaning', 'Remove duplicates and split columns.'],
      ['Planillas de control', 'Stock, gastos y vencimientos.', 'Tracking sheets', 'Stock, expenses and due dates.'],
      ['Atajos y trucos de productividad', 'Lo que hace que el trabajo rinda el doble.', 'Shortcuts and productivity tricks', 'What makes your work go twice as fast.'],
    ],
  },
  finanzas: {
    es: { tema: 'Finanzas personales', publico: 'jóvenes con su primer sueldo' },
    en: { tema: 'Personal finance', publico: 'young people with their first salary' },
    caps: [
      ['Tu foto financiera de hoy', 'Ingresos, gastos y deudas en una hoja.', 'Your financial snapshot', 'Income, expenses and debts on one page.'],
      ['Presupuesto que se cumple', 'El método de los sobres, versión digital.', 'A budget you can keep', 'The envelope method, digital edition.'],
      ['Fondo de emergencia', 'Cuánto, dónde y en cuánto tiempo.', 'Emergency fund', 'How much, where and how fast.'],
      ['Deudas y tarjetas', 'Salir de las cuotas sin perder la cabeza.', 'Debt and credit cards', 'Getting out of instalments calmly.'],
      ['Ahorro automático', 'Que el ahorro pase antes que el gasto.', 'Automatic saving', 'Save before you spend.'],
      ['Primeras inversiones', 'Riesgo, plazo y diversificación.', 'First investments', 'Risk, time horizon and diversification.'],
      ['Metas a 1, 3 y 5 años', 'Planificar con números concretos.', 'Goals for 1, 3 and 5 years', 'Planning with real numbers.'],
    ],
  },
};
const SUGERENCIAS = ['masa', 'excel', 'huerta', 'finanzas'];
const SUG_EXTRA = { es: ['Python desde cero', 'Inglés para viajar'], en: ['Python from scratch', 'English for travel'] };
const GENERICO = [
  ['Qué es {x} y qué vas a lograr', 'El mapa completo antes de empezar.', 'What {x} is and what you will achieve', 'The full map before you start.'],
  ['Lo que necesitás para empezar', 'Herramientas, tiempo y expectativas reales.', 'What you need to get started', 'Tools, time and realistic expectations.'],
  ['Los conceptos base, explicados simple', 'Sin jerga y con ejemplos cotidianos.', 'The core concepts, made simple', 'No jargon, everyday examples.'],
  ['Primera práctica guiada', 'Un ejercicio completo de punta a punta.', 'Your first guided practice', 'A complete exercise from start to finish.'],
  ['Técnicas para el día a día', 'Lo que vas a usar una y otra vez.', 'Everyday techniques', 'What you will use again and again.'],
  ['Errores comunes y cómo evitarlos', 'Lo que casi todos hacen mal al principio.', 'Common mistakes to avoid', 'What almost everyone gets wrong at first.'],
  ['Plan de 30 días', 'Un paso por día para que se vuelva hábito.', 'A 30-day plan', 'One step a day until it sticks.'],
  ['Checklist y recursos finales', 'Plantillas para seguir solo.', 'Checklist and resources', 'Templates to keep going on your own.'],
];

/* ------------------------------------------------------------------ estado */
const DIA = 86400000;
function inicial(lang) {
  const base = Date.parse('2026-12-15T12:00:00');
  const capsDe = (k, n) => TEMAS[k].caps.slice(0, n).map((c) => ({ es: c[0], en: c[2], des: c[1], den: c[3] }));
  return {
    v: 2, lang, view: 'nuevo', tab: 'pdf', filtro: 'todos', seq: 1047, pid: null,
    draft: { temaKey: null, tema: '', publico: '', formato: 'guia', caps: 8, idioma: '' },
    tn: null, eventos: [],
    prods: [
      { id: 1043, temaKey: 'excel', tema: '', publico: '', formato: 'banco', caps: capsDe('excel', 8), estado: 'listo', tono: 0, intento: 1, paso: 6, pct: 0, creado: base - 40 * DIA, log: [], tnEstado: null },
      { id: 1045, temaKey: 'finanzas', tema: '', publico: '', formato: 'guia', caps: capsDe('finanzas', 7), estado: 'fallo', tono: 3, intento: 1, paso: 1, pct: 0, creado: base - 27 * DIA, log: [], tnEstado: null, falloPaso: 1 },
    ],
    ledger: [
      { ts: base - 44 * DIA, mot: 'bienvenida', n: 5, clave: 'bienvenida:u1842', det: { es: 'Créditos de regalo para probar', en: 'Free credits to try it out' } },
      { ts: base - 43 * DIA, mot: 'plan', n: 70, clave: 'mp:sub-7731:2026-11', det: { es: 'Plan Pro · noviembre', en: 'Pro plan · November' } },
      { ts: base - 40 * DIA, mot: 'producto', n: -10, clave: 'producir:1043:1', det: { es: 'Excel para administrativos · 8 capítulos', en: 'Excel for office workers · 8 chapters' } },
      { ts: base - 27 * DIA, mot: 'producto', n: -9, clave: 'producir:1045:1', det: { es: 'Finanzas personales · 7 capítulos', en: 'Personal finance · 7 chapters' } },
      { ts: base - 27 * DIA + 260000, mot: 'reintegro', n: 9, clave: 'reintegro:1045:1', det: { es: 'Falla en «Maquetado del PDF»', en: 'Failure in “PDF layout”' } },
    ],
  };
}
function langURL() { try { const l = new URLSearchParams(location.search).get('lang'); return l === 'en' || l === 'es' ? l : null; } catch { return null; } }
function cargar() {
  const lu = langURL();
  let s = null;
  try { s = JSON.parse(localStorage.getItem(KEY)); } catch { s = null; }
  if (!s || s.v !== 2) s = inicial(lu || 'es');
  if (lu) s.lang = lu;
  return s;
}
let S = cargar();
function guardar() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* modo privado */ } }

const t = (k, v) => { let s = (T[S.lang] && T[S.lang][k]) ?? T.es[k] ?? k; if (v && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, (_, x) => v[x] ?? ''); return s; };
const L = (o) => (o && typeof o === 'object' ? (o[S.lang] ?? o.es) : o);
const saldo = () => S.ledger.reduce((a, m) => a + m.n, 0);
const costo = (n) => COSTO.base + COSTO.cap * n;
const prod = (id) => S.prods.find((p) => p.id === id);
const temaDe = (p) => (p.temaKey ? TEMAS[p.temaKey][S.lang].tema : p.tema);
const publicoDe = (p) => (p.temaKey && !p.publico ? TEMAS[p.temaKey][S.lang].publico : p.publico);
const capTit = (c) => (S.lang === 'en' ? c.en : c.es);
const capDes = (c) => (S.lang === 'en' ? c.den : c.des) || '';
const formatoN = (f, i = 0) => FORMATOS[f][S.lang][i];
const paginas = (p) => 6 + p.caps.length * FORMATOS[p.formato].pc;
const fecha = (ts) => new Intl.DateTimeFormat(S.lang === 'en' ? 'en-US' : 'es-AR', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(ts);
const hora = () => new Date().toTimeString().slice(0, 8);

const ICO = {
  check: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  x: '<svg class="ico" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  arriba: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  abajo: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M6 13l6 6 6-6"/></svg>',
  tacho: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></svg>',
  asa: '<svg class="ico" viewBox="0 0 24 24"><circle cx="9" cy="6" r="1.2"/><circle cx="15" cy="6" r="1.2"/><circle cx="9" cy="12" r="1.2"/><circle cx="15" cy="12" r="1.2"/><circle cx="9" cy="18" r="1.2"/><circle cx="15" cy="18" r="1.2"/></svg>',
  volver: '<svg class="ico" viewBox="0 0 24 24"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  flecha: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  chispa: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/></svg>',
  libro: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/></svg>',
  persona: '<svg class="ico" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
  reset: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 3v5.5h5.5"/></svg>',
  rayo: '<svg class="ico" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  copiar: '<svg class="ico" viewBox="0 0 24 24"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/></svg>',
  bajar: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>',
  tienda: '<svg class="ico" viewBox="0 0 24 24"><path d="M4 9l1.5-5h13L20 9a2.5 2.5 0 0 1-5 0 2.5 2.5 0 0 1-6 0 2.5 2.5 0 0 1-5 0z"/><path d="M5 12v8h14v-8"/></svg>',
  alerta: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/></svg>',
  mas: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
};

/* ------------------------------------------------------------------ UI base */
function toast(msg, tipo = 'ok') {
  const el = document.createElement('div');
  el.className = 'toast ' + tipo;
  el.innerHTML = `<i>${tipo === 'er' ? ICO.alerta : ICO.check}</i><span>${esc(msg)}</span>`;
  $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('sale'); setTimeout(() => el.remove(), 320); }, 3200);
}
function modal(html, ancho) {
  const c = $('#modalCaja');
  c.className = 'modal-caja' + (ancho ? ' ancho' : '');
  c.innerHTML = `<button class="cerrar-x" data-act="cerrar" aria-label="×">${ICO.x}</button>` + html;
  $('#modal').hidden = false;
  setTimeout(() => (c.querySelector('[data-foco]') || c.querySelector('button')).focus(), 30);
}
function cerrarModal() { $('#modal').hidden = true; }

function cromo() {
  document.documentElement.lang = S.lang;
  document.title = 'Imprentify · ' + (S.lang === 'en' ? 'Demo' : 'Demo');
  $('#sello').textContent = t('sello');
  $('#btnReset').innerHTML = ICO.reset + '<span>' + t('reiniciar') + '</span>';
  $('#btnReset').title = t('reiniciar');
  $$('.idioma button').forEach((b) => b.classList.toggle('on', b.dataset.l === S.lang));
  $('#saldoN').textContent = saldo();
  $('#saldoTxt').textContent = t('creditos');
  const enCurso = S.prods.filter((p) => p.estado === 'produciendo' || p.estado === 'cola').length;
  const items = [['nuevo', ICO.chispa, t('navNuevo')], ['productos', ICO.libro, t('navProductos'), S.prods.length], ['creditos', ICO.rayo, t('navCreditos')]];
  $('#nav').innerHTML = items.map(([v, i, n, b]) => `<button type="button" data-act="ir" data-v="${v}" class="${S.view === v ? 'activo' : ''}" ${S.view === v ? 'aria-current="page"' : ''}>${i}${n}${b ? `<span class="badge">${b}</span>` : ''}${v === 'productos' && enCurso ? '<span class="vivo" aria-hidden="true"></span>' : ''}</button>`).join('');
}
function latido() { const s = $('#saldo'); s.classList.remove('pulso'); void s.offsetWidth; s.classList.add('pulso'); }

/* ------------------------------------------------------------------ portada y páginas */
function tapa(p, extra = '') {
  const [a, b, c] = TONOS[p.tono % TONOS.length];
  const tit = temaDe(p);
  const largo = tit.length > 22 ? ' style="font-size:14cqw"' : '';
  return `<div class="tapa ${extra}" role="img" aria-label="${esc(tit)}">
    <svg class="fx" viewBox="0 0 100 141" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="tg${p.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="100" height="141" fill="url(#tg${p.id})"/><circle cx="92" cy="122" r="38" fill="${c}" opacity=".9"/><circle cx="92" cy="122" r="25" fill="${a}" opacity=".35"/><circle cx="12" cy="10" r="16" fill="#fff" opacity=".05"/><path d="M0 104 L100 84 L100 90 L0 110Z" fill="#fff" opacity=".07"/></svg>
    <div class="in"><span class="formato-t" style="background:${c}">${esc(formatoN(p.formato, 2))}</span>
    <div class="tit"${largo}>${esc(tit)}</div>
    <div class="para">${S.lang === 'en' ? 'For ' : 'Para '}${esc(publicoDe(p))}</div>
    <div class="pie"><span>${p.caps.length} ${t('capitulos')}<br>${paginas(p)} ${t('paginas')}</span><span class="sello-m">Imprentify</span></div></div></div>`;
}
function pagina(p, i) {
  const c1 = p.caps[0] || { es: '', en: '' };
  if (i === 0) return tapa(p);
  let body = '';
  if (i === 1) {
    body = `<span class="ch">${t('pgIndice')}</span><h5>${esc(temaDe(p))}</h5>` + p.caps.map((c, k) => `<div class="idx"><span>${k + 1}. ${esc(capTit(c))}</span><span>${7 + k * FORMATOS[p.formato].pc}</span></div>`).join('') + `<div class="num-pag">3</div>`;
  } else if (i === 2) {
    body = `<span class="ch">${t('pgCap')}</span><h5>${esc(capTit(c1))}</h5><p>${esc(capDes(c1))} ${S.lang === 'en' ? 'In this chapter you will learn the foundations step by step, with examples you can apply today.' : 'En este capítulo vas a ver la base paso a paso, con ejemplos que podés aplicar hoy mismo.'}</p><div class="ln"></div><div class="ln" style="width:92%"></div><div class="ln" style="width:80%"></div><div class="caja">${S.lang === 'en' ? 'Key idea: start small and repeat. Consistency beats intensity.' : 'Idea clave: empezá chico y repetí. La constancia le gana a la intensidad.'}</div><div class="ln"></div><div class="ln" style="width:86%"></div><div class="ln" style="width:94%"></div><div class="ln" style="width:60%"></div><div class="num-pag">7</div>`;
  } else {
    const it = p.caps.slice(0, 6).map((c) => `<div class="check"><i></i><span>${esc(capTit(c))}</span></div>`).join('');
    body = `<span class="ch">${t('pgCheck')}</span><h5>${S.lang === 'en' ? 'Your progress' : 'Tu avance'}</h5>${it}<div class="num-pag">${paginas(p)}</div>`;
  }
  return `<div class="hoja"><div class="pg">${body}</div></div>`;
}

/* ------------------------------------------------------------------ vistas */
function render() {
  cromo();
  const app = $('#app');
  if (S.view === 'productos') app.innerHTML = vProductos();
  else if (S.view === 'creditos') app.innerHTML = vCreditos();
  else app.innerHTML = vWizard();
  if (S.view === 'nuevo') postWizard();
  const cons = $('#consola'); if (cons) cons.scrollTop = cons.scrollHeight;
}

function pasosBar(n) {
  const nombres = [t('pIndice'), t('pRevisar'), t('pProd'), t('pVender')];
  return `<div class="pasos" aria-label="${esc(t('paso', { n }))}">${nombres.map((x, i) => `<div class="paso ${i + 1 < n ? 'hecho' : i + 1 === n ? 'actual' : ''}"><span class="bola">${i + 1 < n ? ICO.check : i + 1}</span>${esc(x)}</div>`).join('')}</div>`;
}

function vWizard() {
  const p = S.pid ? prod(S.pid) : null;
  if (!p) return vPaso1();
  const n = p.estado === 'indice' ? 2 : p.estado === 'listo' ? 4 : 3;
  const cab = `<button class="miga" data-act="ir" data-v="productos">${ICO.volver} ${t('navProductos')}</button>
    <div class="cab-proy"><h1 class="disp">${esc(temaDe(p))}</h1></div>
    <div class="pildoras"><span class="pildora">${ICO.libro} ${esc(formatoN(p.formato))}</span><span class="pildora">${ICO.persona} ${esc(publicoDe(p))}</span></div>${pasosBar(n)}`;
  if (n === 2) return cab + vPaso2(p);
  if (n === 3) return cab + vPaso3(p);
  return cab + vPaso4(p);
}

function resumenLado(caps, formato, tema) {
  const c = costo(caps), s = saldo();
  return `<aside class="wiz-lado"><div class="carta plana resumen"><h3>${t('resumen')}</h3>
    <div class="res-fila"><span>${t('rTema')}</span><b>${esc(tema || '—')}</b></div>
    <div class="res-fila"><span>${t('rFormato')}</span><b>${esc(formatoN(formato))}</b></div>
    <div class="res-fila"><span>${t('rCaps')}</span><b>${caps}</b></div>
    <div class="res-fila"><span>${t('rPaginas')}</span><b>~${6 + caps * FORMATOS[formato].pc}</b></div>
    <div class="res-total"><span>${t('rCosto')}<br><small class="muted" style="color:#A69E91">${t('costoDet', { b: COSTO.base, c: caps })}</small></span><span class="disp">${c}</span></div>
    <div class="res-fila" style="margin-top:6px"><span>${t('rSaldo')}</span><b>${s}</b></div>
    <div class="res-fila"><span>${t('rDespues')}</span><b style="color:${s - c < 0 ? 'var(--peligro)' : 'inherit'}">${s - c}</b></div></div>
    <div class="carta plana" style="display:grid;gap:12px"><div class="tip">${ICO.chispa}<span>${t('tipIndice')}</span></div><div class="tip">${ICO.reset}<span>${t('tipFalla')}</span></div></div></aside>`;
}

function vPaso1() {
  const d = S.draft;
  const sug = SUGERENCIAS.map((k) => `<button type="button" class="chip ${d.temaKey === k ? 'on' : ''}" data-act="sug" data-k="${k}">${esc(TEMAS[k][S.lang].tema)}</button>`).join('')
    + SUG_EXTRA[S.lang].map((x) => `<button type="button" class="chip ${!d.temaKey && d.tema === x ? 'on' : ''}" data-act="sugx" data-x="${esc(x)}">${esc(x)}</button>`).join('');
  const temaV = d.temaKey ? TEMAS[d.temaKey][S.lang].tema : d.tema;
  const pubV = d.temaKey && !d.publico ? TEMAS[d.temaKey][S.lang].publico : d.publico;
  const fmts = Object.keys(FORMATOS).map((k) => `<button type="button" class="formato ${d.formato === k ? 'on' : ''}" data-act="fmt" data-k="${k}" aria-pressed="${d.formato === k}"><b>${esc(formatoN(k))}</b><small>${esc(formatoN(k, 1))}</small></button>`).join('');
  return `<div class="wiz aparece"><div>${pasosBar(1)}<div class="carta">
    <span class="etiqueta">${t('paso', { n: 1 })}</span>
    <h2 class="disp titulo-paso">${t('t1')}</h2><p class="sub-paso">${t('s1')}</p>
    <input class="input-gigante" id="inTema" maxlength="80" autocomplete="off" placeholder="${esc(t('temaPh'))}" value="${esc(temaV)}" aria-label="${esc(t('rTema'))}">
    <div class="sugerencias" aria-label="${esc(t('sugerencias'))}">${sug}</div>
    <div style="margin-top:24px"><label class="lbl">${t('formato')}</label><div class="formatos">${fmts}</div></div>
    <div class="grid2" style="margin-top:22px">
      <div><label class="lbl" for="inPub">${t('publico')}</label><input class="input" id="inPub" maxlength="80" placeholder="${esc(t('publicoPh'))}" value="${esc(pubV)}"></div>
      <div><label class="lbl" for="inIdioma">${t('idioma')}</label><select class="input" id="inIdioma"><option value="">${t('idiomaMarca')}</option><option value="es" ${d.idioma === 'es' ? 'selected' : ''}>Español</option><option value="en" ${d.idioma === 'en' ? 'selected' : ''}>English</option><option value="pt" ${d.idioma === 'pt' ? 'selected' : ''}>Português</option><option value="it" ${d.idioma === 'it' ? 'selected' : ''}>Italiano</option></select></div>
    </div>
    <div style="margin-top:20px"><label class="lbl" for="inCaps">${t('caps')}: <b id="capsV">${d.caps}</b></label><input class="rango" type="range" id="inCaps" min="4" max="12" value="${d.caps}"><div class="ayuda">${t('capsAyuda')}</div></div>
    <div class="acciones"><button class="btn btn-marca" data-act="genIndice">${ICO.chispa} ${t('genIndice')} · ${t('gratis')}</button></div>
  </div></div>${resumenLado(d.caps, d.formato, temaV)}</div>`;
}

let stream = null; // { pid, i, chars } transitorio (no se guarda)
function vPaso2(p) {
  const st = stream && stream.pid === p.id;
  let lista = '';
  if (st) {
    lista = p.caps.slice(0, stream.i + 1).map((c, k) => {
      const full = capTit(c); const txt = k < stream.i ? full : full.slice(0, stream.chars);
      return `<li class="cap stream"><span></span><span class="num">${k + 1}</span><div class="txt"><b style="font-size:16.5px">${esc(txt)}${k === stream.i ? '<span class="cursor"></span>' : ''}</b>${k < stream.i ? `<p>${esc(capDes(c))}</p>` : ''}</div><span></span></li>`;
    }).join('');
  } else {
    lista = p.caps.map((c, k) => `<li class="cap" draggable="true" data-i="${k}">
      <button class="asa" type="button" title="${esc(t('arrastrar'))}" aria-label="${esc(t('arrastrar'))}">${ICO.asa}</button>
      <span class="num">${k + 1}</span>
      <div class="txt"><input value="${esc(capTit(c))}" data-cap="${k}" aria-label="${k + 1}" maxlength="80">${capDes(c) ? `<p>${esc(capDes(c))}</p>` : ''}</div>
      <div class="mini"><button type="button" data-act="mover" data-i="${k}" data-d="-1" title="${esc(t('subir'))}" aria-label="${esc(t('subir'))}" ${k === 0 ? 'disabled' : ''}>${ICO.arriba}</button><button type="button" data-act="mover" data-i="${k}" data-d="1" title="${esc(t('bajar'))}" aria-label="${esc(t('bajar'))}" ${k === p.caps.length - 1 ? 'disabled' : ''}>${ICO.abajo}</button><button type="button" class="del" data-act="quitar" data-i="${k}" title="${esc(t('borrar'))}" aria-label="${esc(t('borrar'))}">${ICO.tacho}</button></div></li>`).join('');
  }
  const c = costo(p.caps.length), falta = c - saldo();
  return `<div class="wiz aparece"><div class="carta">
    <span class="etiqueta">${t('paso', { n: 2 })}</span>
    <h2 class="disp titulo-paso">${t('t2')}</h2><p class="sub-paso">${t('s2')}</p>
    ${st ? `<div class="estado-stream"><span class="puntos"><i></i><i></i><i></i></span>${t('escribiendo')}… ${Math.min(stream.i + 1, p.caps.length)}/${p.caps.length}</div>` : ''}
    <ol class="indice" id="indice">${lista}</ol>
    ${st ? '' : `<button class="agregar" data-act="agregar">${t('agregarCap')}</button>`}
    ${!st && falta > 0 ? `<div class="aviso rojo" style="margin-top:16px">${t('faltan', { n: falta })} <button class="btn btn-chico btn-borde" data-act="ir" data-v="creditos" style="margin-left:8px">${t('cargar')}</button></div>` : ''}
    <div class="acciones"><button class="btn btn-borde" data-act="regenerar" ${st ? 'disabled' : ''}>${ICO.reset} ${t('regenerar')}</button><button class="btn btn-marca" data-act="aprobar" ${st || falta > 0 ? 'disabled' : ''}>${ICO.check} ${t('aprobar')} · ${c} ${t('creditos')}</button></div>
  </div>${resumenLado(p.caps.length, p.formato, temaDe(p))}</div>`;
}

function pctTotal(p) {
  if (p.estado === 'listo') return 100;
  const tot = DUR.reduce((a, b) => a + b, 0);
  const hecho = DUR.slice(0, p.paso).reduce((a, b) => a + b, 0) + (DUR[p.paso] || 0) * Math.min(p.pct, 100) / 100;
  return Math.min(99, Math.round((hecho / tot) * 100));
}
function detPaso(p, i) {
  if (i === 0) { const n = p.caps.length; return t('stDet')[0].replace('{i}', Math.min(n, Math.floor((p.pct / 100) * n) + 1)).replace('{n}', n); }
  return t('stDet')[i];
}
function vPaso3(p) {
  const fallo = p.estado === 'fallo';
  const lis = t('st').map((nom, i) => {
    let cl = i < p.paso ? 'hecho' : i === p.paso ? (fallo ? 'error' : 'activo') : '';
    if (p.estado === 'cola' && i === p.paso) cl = '';
    return `<li class="trab ${cl}" id="trab${i}"><span class="ic">${cl === 'hecho' ? ICO.check : cl === 'error' ? ICO.x : ''}</span><span>${esc(nom)}${cl === 'activo' ? `<small id="det${i}">${esc(detPaso(p, i))}</small>` : ''}</span>${cl === 'activo' ? `<span class="mini-barra"><i id="mb${i}" style="transform:scaleX(${p.pct / 100})"></i></span>` : '<span></span>'}</li>`;
  }).join('');
  const c = costo(p.caps.length);
  const cabEstado = fallo
    ? `<span class="etiqueta roja">${ICO.alerta} ${t('fallo')}</span><h2 class="disp titulo-paso">${t('tFalla')}</h2><p class="sub-paso">${t('sFalla', { paso: t('st')[p.falloPaso ?? p.paso], n: c })}</p>`
    : `<span class="etiqueta">${ICO.chispa} ${p.estado === 'cola' ? t('enCola') : t('enProd')}</span><h2 class="disp titulo-paso">${t('t3')}</h2><p class="sub-paso">${t('s3')}</p>`;
  return `<div class="wiz aparece"><div class="carta">${cabEstado}
      ${fallo ? `<div class="aviso verde" style="margin-bottom:6px">${ICO.check} ${t('reintegroOk', { n: c })} · <span class="clave">reintegro:${p.id}:${p.intento}</span></div>` : ''}
      <div class="barra-total"><i id="barTot" style="transform:scaleX(${pctTotal(p) / 100})"></i></div>
      <div class="pct-txt"><span>${t('st')[Math.min(p.paso, 5)]}</span><span id="pctTot">${pctTotal(p)}%</span></div>
      <ul class="trabajos">${lis}</ul>
      <div class="acciones">${fallo
        ? `<span class="muted" style="align-self:center;font-size:14.5px">${t('retoma')}</span><button class="btn btn-marca" data-act="reintentar" ${saldo() < c ? 'disabled' : ''}>${ICO.reset} ${t('reintentar', { n: c })}</button>`
        : `<button class="btn btn-rojo" data-act="falla">${ICO.alerta} ${t('simFalla')}</button>`}</div>
    </div>
    <aside class="wiz-lado"><div class="carta plana"><div class="consola-cab"><b>${t('registroWorker')}</b><span>${fallo ? '' : `<i class="vivo"></i>${t('enVivo')}`}</span></div>
      <div class="consola" id="consola">${(p.log || []).map(lineaLog).join('')}</div></div>
      ${resumenCostoProd(p)}</aside></div>`;
}
function resumenCostoProd(p) {
  const movs = S.ledger.filter((m) => m.clave.split(':')[1] === String(p.id));
  return `<div class="carta plana resumen"><h3>${t('libro')}</h3>${movs.map((m) => `<div class="res-fila"><span>${esc(t('mot')[m.mot])}<br><span class="clave">${esc(m.clave)}</span></span><b class="${m.n > 0 ? 'pos' : ''}" style="color:${m.n > 0 ? 'var(--menta-2)' : 'inherit'}">${m.n > 0 ? '+' : ''}${m.n}</b></div>`).join('')}</div>`;
}
function lineaLog(l) { return `<div class="l"><span class="h">${esc(l.h)}</span> <span class="${l.c || ''}">${esc(l.es && S.lang === 'en' ? l.en : l.es)}</span></div>`; }

function vPaso4(p) {
  const tabs = [['pdf', t('tabPdf')], ['ficha', t('tabFicha')], ['ads', t('tabAds')], ['tn', t('tabTn')]];
  let cuerpo = '';
  if (S.tab === 'ficha') cuerpo = vFicha(p);
  else if (S.tab === 'ads') cuerpo = vAds(p);
  else if (S.tab === 'tn') cuerpo = vTn(p);
  else cuerpo = vPdf(p);
  return `<div class="aparece"><div class="res-cab"><div><span class="etiqueta verde">${ICO.check} ${t('listo')}</span><h2 class="disp titulo-paso" style="margin-bottom:0">${t('t4')}</h2></div>
    <div class="tabs" role="tablist">${tabs.map(([k, n]) => `<button role="tab" data-act="tab" data-k="${k}" class="${S.tab === k ? 'on' : ''}" aria-selected="${S.tab === k}">${n}</button>`).join('')}</div></div>
    <div class="carta">${cuerpo}</div></div>`;
}
function vPdf(p) {
  const noms = [t('pgCover'), t('pgIndice'), t('pgCap'), t('pgCheck')];
  return `<div class="res-pdf">${tapa(p)}<div>
    <div class="paginas">${[0, 1, 2, 3].map((i) => `<button class="pag-btn" data-act="pagina" data-i="${i}">${pagina(p, i)}<span>${esc(noms[i])}</span></button>`).join('')}</div>
    <div class="datos-pdf"><div class="dato"><b>${paginas(p)}</b><span>${t('paginas')}</span></div><div class="dato"><b>${p.caps.length}</b><span>${t('capitulos')}</span></div><div class="dato"><b>6</b><span>${t('imagenes')}</span></div><div class="dato"><b>3</b><span>${t('tabAds').toLowerCase()}</span></div></div>
    <div class="acciones" style="justify-content:flex-start"><button class="btn btn-negro" data-act="descargar">${ICO.bajar} ${t('descargar')}</button><button class="btn btn-borde" data-act="tab" data-k="tn">${ICO.tienda} ${t('tnPublicar')}</button></div></div></div>`;
}
function textosVenta(p) {
  const tema = temaDe(p), pub = publicoDe(p), n = p.caps.length;
  if (S.lang === 'en') return {
    bajada: `The ${formatoN(p.formato).toLowerCase()} for ${pub}: ${n} chapters, practical and to the point.`,
    desc: `${tema} explained from zero, in plain language and with real examples. Every chapter ends with a practice you can do the same day. Instant PDF download, ready for phone or print.`,
    ads: [[`Tired of guessing with ${tema.toLowerCase()}?`, `A ${n}-chapter guide that takes you step by step, no fluff. Instant download.`, 'PAIN'], [`${tema}: results from week one`, `Built for ${pub}. Clear steps, checklists and a 30-day plan.`, 'RESULT'], ['What nobody tells you at the start', `The ${n} mistakes almost everyone makes, and how to avoid them. Inside the PDF.`, 'CURIOSITY']],
  };
  return {
    bajada: `La ${formatoN(p.formato).toLowerCase()} para ${pub}: ${n} capítulos, prácticos y al grano.`,
    desc: `${tema} explicado desde cero, en lenguaje simple y con ejemplos reales. Cada capítulo cierra con una práctica para hacer el mismo día. PDF de descarga inmediata, listo para leer en el celular o imprimir.`,
    ads: [[`¿Cansado de probar a ciegas con ${tema.toLowerCase()}?`, `Una guía de ${n} capítulos que te lleva paso a paso, sin relleno. Descarga inmediata.`, 'DOLOR'], [`${tema}: resultados desde la primera semana`, `Pensada para ${pub}. Pasos claros, checklists y un plan de 30 días.`, 'RESULTADO'], ['Lo que nadie te dice al empezar', `Los ${n} errores que casi todos cometen y cómo evitarlos. Adentro del PDF.`, 'CURIOSIDAD']],
  };
}
function vFicha(p) {
  const v = textosVenta(p);
  return `<div class="ficha">${tapa(p)}<div>
    <div class="fila entre"><span class="etiqueta">${t('fichaTit')}</span><button class="btn btn-chico btn-borde" data-act="copiar">${ICO.copiar} ${t('copiar')}</button></div>
    <h2 class="disp" style="margin-top:12px">${esc(temaDe(p))}</h2><p class="bajada">${esc(v.bajada)}</p><p style="color:var(--tinta-2)">${esc(v.desc)}</p>
    <h4 style="margin-top:18px">${t('queIncluye')}</h4>
    <ul class="bullets">${p.caps.slice(0, 6).map((c) => `<li>${ICO.check}<span>${esc(capTit(c))}</span></li>`).join('')}<li>${ICO.check}<span>${paginas(p)} ${t('paginas')} · PDF</span></li></ul></div></div>`;
}
function vAds(p) {
  const v = textosVenta(p);
  const [a, , c] = TONOS[p.tono % TONOS.length];
  const fmts = [t('adFeed'), t('adStory'), t('adCarr')];
  const fondos = [`linear-gradient(140deg,${c},#FF5A36)`, `linear-gradient(160deg,${a},#3E382F)`, 'linear-gradient(140deg,#7C5CFF,#3B6EF5)'];
  return `<div class="anuncios">${v.ads.map((ad, i) => `<article class="ad">
    <div class="ad-cab"><span class="av"></span><div><b>${esc(temaDe(p))}</b><small>${t('adPatro')}</small></div><span class="ad-tag" style="margin-left:auto">${esc(ad[2])}</span></div>
    <p class="ad-txt">${esc(ad[1])}</p>
    <div class="ad-arte" style="background:${fondos[i]}"><div class="gancho">${esc(ad[0])}</div>${tapa(p)}</div>
    <div class="ad-pie"><div><small>${esc(fmts[i])}</small><b>${esc(ad[0].length > 38 ? ad[0].slice(0, 36) + '…' : ad[0])}</b></div><span class="btn btn-chico btn-borde">${t('adCta')}</span></div></article>`).join('')}</div>`;
}
function vTn(p) {
  const pasos = t('tnPasos');
  const est = p.tnEstado; // null | número de paso | 'ok'
  const slug = temaDe(p).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  let accion = '';
  if (!S.tn) accion = `<button class="btn btn-negro" data-act="tnConectar">${ICO.tienda} ${t('tnConectar')}</button>`;
  else if (est === null || est === undefined) accion = `<button class="btn btn-marca" data-act="tnPublicar">${ICO.tienda} ${t('tnPublicar')}</button>`;
  else if (est === 'ok') accion = `<div class="aviso verde">${ICO.check} ${t('tnListo')}</div>`;
  const lista = est !== null && est !== undefined ? `<ul class="tn-pasos">${pasos.map((x, i) => { const cl = est === 'ok' || i < est ? 'hecho' : i === est ? 'activo' : ''; return `<li class="${cl}"><span class="ic">${cl === 'hecho' ? '✓' : ''}</span>${esc(x)}</li>`; }).join('')}</ul>` : '';
  return `<div class="tn"><div><div class="fila"><span class="tn-logo">TN</span><div><h3 class="disp" style="font-size:32px">${t('tnTit')}</h3><p class="muted">${t('tnSub')}</p></div></div>
    ${S.tn ? `<p style="margin-top:14px;font-weight:600">${ICO.check} ${esc(t('tnConectada', { t: S.tn }))}</p>` : ''}
    ${lista}<div class="acciones" style="justify-content:flex-start">${accion}</div></div>
    <div class="vitrina" style="opacity:${est === 'ok' ? 1 : .55}"><div class="vit-url">${esc((S.tn || 'tu-tienda') + '.mitiendanube.com/productos/' + slug)}</div>
    <div class="vit-body">${tapa(p)}<div><h4>${esc(temaDe(p))}</h4><div class="vit-precio">${t('tnPrecio')}</div><p class="muted" style="font-size:14px">${esc(textosVenta(p).bajada)}</p>
    ${est === 'ok' ? `<button class="btn btn-chico btn-borde" style="margin-top:10px" data-act="tnVer">${t('tnVer')}</button>` : ''}</div></div></div></div>`;
}

function vProductos() {
  const est = { listo: t('listo'), produciendo: t('enProd'), cola: t('enCola'), fallo: t('fallo'), indice: t('borrador') };
  const cards = [...S.prods].sort((a, b) => b.creado - a.creado).map((p) => `<button class="prod" data-act="abrir" data-id="${p.id}">
    <div class="prod-arte">${tapa(p)}</div><div class="prod-body"><span class="estado ${p.estado}">${p.estado === 'produciendo' ? '<i class="vivo"></i>' : ''}${esc(est[p.estado])}${p.estado === 'produciendo' ? ' · ' + pctTotal(p) + '%' : ''}</span>
    <h3>${esc(temaDe(p))}</h3><span class="muted" style="font-size:14.5px">${esc(formatoN(p.formato))} · ${p.caps.length} ${t('capitulos')} · ${fecha(p.creado)}</span></div></button>`).join('');
  return `<div class="aparece"><h1 class="disp titulo-paso">${t('misProd')}</h1><p class="sub-paso">${t('misSub')}</p>
    <div class="prods"><button class="prod-nuevo" data-act="nuevo"><span class="mas">${ICO.mas}</span>${t('crear')}</button>${cards}</div></div>`;
}

function vCreditos() {
  const s = saldo();
  const dic = S.ledger.filter((m) => new Date(m.ts).getMonth() === 11 && new Date(m.ts).getFullYear() === 2026);
  const usados = -dic.filter((m) => m.n < 0).reduce((a, m) => a + m.n, 0);
  const rein = dic.filter((m) => m.mot === 'reintegro').reduce((a, m) => a + m.n, 0);
  let corrido = 0;
  const filas = S.ledger.map((m) => { corrido += m.n; return { ...m, saldo: corrido }; }).reverse()
    .filter((m) => S.filtro === 'todos' || (S.filtro === 'deb' && m.n < 0) || (S.filtro === 'cred' && m.n > 0 && m.mot !== 'reintegro') || (S.filtro === 'rein' && m.mot === 'reintegro'));
  const color = { bienvenida: '#7C5CFF', plan: '#3B6EF5', producto: '#FF5A36', reintegro: '#12B886', pack: '#FFC23D' };
  const filtros = [['todos', t('fTodos')], ['deb', t('fDeb')], ['cred', t('fCred')], ['rein', t('fRein')]];
  const ultimoPack = [...S.ledger].reverse().find((m) => m.mot === 'pack');
  return `<div class="aparece"><h1 class="disp titulo-paso">${t('credTit')}</h1><p class="sub-paso">${t('credSub')}</p>
    <div class="kpis"><div class="kpi osc"><small>${t('kSaldo')}</small><div class="disp">${s} <span style="font-size:24px">${t('creditos')}</span></div><p>${S.ledger.length} ${S.lang === 'en' ? 'ledger entries' : 'movimientos en el libro'}</p></div>
      <div class="kpi"><small>${t('kPlan')}</small><div class="disp md">70 / ${S.lang === 'en' ? 'mo' : 'mes'}</div><p>${t('kPlanTxt')}</p></div>
      <div class="kpi"><small>${t('kMes')}</small><div class="disp md">${usados}</div><p>${t('kMesTxt', { n: rein })}</p></div></div>
    <div class="cred-grid"><div class="carta plana"><div class="fila entre" style="margin-bottom:10px"><h3 class="disp" style="font-size:28px">${t('libro')}</h3>
      <div class="filtros">${filtros.map(([k, n]) => `<button class="chip ${S.filtro === k ? 'on' : ''}" data-act="filtro" data-k="${k}">${n}</button>`).join('')}</div></div>
      ${filas.length ? `<table class="libro"><thead><tr><th>${t('cFecha')}</th><th>${t('cMov')}</th><th style="text-align:right">${t('cCant')}</th><th style="text-align:right">${t('cSaldo')}</th></tr></thead><tbody>
      ${filas.map((m, i) => `<tr class="${i === 0 && m.ts > Date.now() - 4000 ? 'nuevo' : ''}"><td class="fecha">${fecha(m.ts)}</td><td><span class="mot"><i style="background:${color[m.mot]}"></i>${esc(t('mot')[m.mot])}</span> · ${esc(L(m.det))}<br><span class="clave">${esc(m.clave)}</span></td><td class="n ${m.n > 0 ? 'pos' : 'neg'}">${m.n > 0 ? '+' : ''}${m.n}</td><td class="sal">${m.saldo}</td></tr>`).join('')}</tbody></table>` : `<div class="vacio">${t('sinMovs')}</div>`}
    </div>
    <aside class="wiz-lado" style="top:88px"><div class="carta plana"><h3 class="disp" style="font-size:28px">${t('comprar')}</h3>
      <div class="res-fila"><span>${t('packTxt')}</span><b>+30</b></div>
      <button class="btn btn-marca" style="width:100%;margin-top:12px" data-act="pack">${t('pagar')}</button>
      ${ultimoPack ? `<p class="ayuda" style="margin-top:14px">${t('webhookAyuda')}</p><button class="btn btn-borde btn-chico" style="width:100%;margin-top:8px" data-act="webhook">${ICO.reset} ${t('webhook')}</button>` : ''}</div>
      <div class="carta plana"><h3 class="disp" style="font-size:24px">${t('eventos')}</h3>
      ${S.eventos.length ? `<ul class="eventos">${[...S.eventos].reverse().slice(0, 6).map((e) => `<li class="${e.ok ? 'ok' : 'ign'}"><b>${e.ok ? t('evOk') : t('evIgn')}</b><span class="clave">${esc(e.clave)}</span></li>`).join('')}</ul>` : `<p class="muted" style="font-size:14.5px">${t('sinEventos')}</p>`}</div></aside></div></div>`;
}

/* ------------------------------------------------------------------ ledger */
function mover(n, mot, det, clave) {
  if (S.ledger.some((m) => m.clave === clave)) return false; // idempotencia: la clave ya existe
  S.ledger.push({ ts: Date.now(), mot, n, clave, det });
  latido();
  return true;
}

/* ------------------------------------------------------------------ flujo */
function capsPara(key, temaLibre, n) {
  if (key) return TEMAS[key].caps.slice(0, n).map((c) => ({ es: c[0], en: c[2], des: c[1], den: c[3] }))
    .concat(GENERICO.slice(TEMAS[key].caps.length, n).map((c) => ({ es: c[0].replace('{x}', TEMAS[key].es.tema.toLowerCase()), en: c[2].replace('{x}', TEMAS[key].en.tema.toLowerCase()), des: c[1], den: c[3] })));
  const x = temaLibre.toLowerCase();
  const base = GENERICO.map((c) => ({ es: c[0].replace('{x}', x), en: c[2].replace('{x}', x), des: c[1], den: c[3] }));
  while (base.length < n) base.push({ es: `${S.lang === 'en' ? 'Chapter' : 'Capítulo'} ${base.length + 1}: ${temaLibre}`, en: `Chapter ${base.length + 1}: ${temaLibre}`, des: '', den: '' });
  return base.slice(0, n);
}
function leerDraft() {
  const tema = $('#inTema'), pub = $('#inPub'), id = $('#inIdioma');
  if (!tema) return;
  const d = S.draft;
  const tv = tema.value.trim();
  if (d.temaKey && tv !== TEMAS[d.temaKey][S.lang].tema) { d.temaKey = null; }
  if (!d.temaKey) d.tema = tv;
  const pv = pub.value.trim();
  d.publico = d.temaKey && pv === TEMAS[d.temaKey][S.lang].publico ? '' : pv;
  d.idioma = id.value;
}
function genIndice() {
  leerDraft();
  const d = S.draft;
  const temaTxt = d.temaKey ? TEMAS[d.temaKey][S.lang].tema : d.tema;
  if (!temaTxt) { toast(t('faltaTema'), 'er'); $('#inTema').focus(); return; }
  const id = ++S.seq;
  const p = { id, temaKey: d.temaKey, tema: d.temaKey ? '' : d.tema, publico: d.publico || (d.temaKey ? '' : (S.lang === 'en' ? 'beginners' : 'principiantes')), formato: d.formato, caps: capsPara(d.temaKey, d.tema, d.caps), estado: 'indice', tono: id % TONOS.length, intento: 0, paso: 0, pct: 0, creado: Date.now(), log: [], tnEstado: null };
  S.prods.push(p); S.pid = id; S.draft = { temaKey: null, tema: '', publico: '', formato: 'guia', caps: 8, idioma: '' };
  guardar(); arrancarStream(p);
}
let streamTimer = null;
function arrancarStream(p) {
  clearInterval(streamTimer);
  stream = { pid: p.id, i: 0, chars: 0 };
  if (REDUCE) { stream = null; render(); return; }
  render();
  streamTimer = setInterval(() => {
    if (!stream) return clearInterval(streamTimer);
    const c = p.caps[stream.i]; const full = capTit(c);
    stream.chars += 2 + Math.floor(Math.random() * 3);
    if (stream.chars >= full.length) { stream.i++; stream.chars = 0; if (stream.i >= p.caps.length) { stream = null; clearInterval(streamTimer); render(); return; } render(); return; }
    const li = $$('#indice .cap')[stream.i];
    if (li) { const b = li.querySelector('b'); b.innerHTML = esc(full.slice(0, stream.chars)) + '<span class="cursor"></span>'; } else render();
  }, 38);
}

function log(p, es, en, c) { p.log.push({ h: hora(), es, en: en || es, c }); if (p.log.length > 80) p.log.shift(); }
function aprobar(p) {
  const c = costo(p.caps.length);
  if (saldo() < c) { toast(t('sinSaldo'), 'er'); return; }
  p.intento = (p.intento || 0) + 1;
  mover(-c, 'producto', { es: `${TEMAS[p.temaKey]?.es.tema || p.tema} · ${p.caps.length} capítulos`, en: `${TEMAS[p.temaKey]?.en.tema || p.tema} · ${p.caps.length} chapters` }, `producir:${p.id}:${p.intento}`);
  if (p.intento === 1) { p.paso = 0; p.pct = 0; }
  p.pct = 0; p.estado = 'cola'; p.falloPaso = null;
  log(p, `api    POST /proyectos/${p.id}/producir → 202 (encolado)`, `api    POST /projects/${p.id}/produce → 202 (queued)`);
  log(p, `ledger débito ${-c} · clave producir:${p.id}:${p.intento}`, `ledger debit ${-c} · key producir:${p.id}:${p.intento}`, 'db');
  guardar(); toast(t('debitado', { n: c })); render();
  setTimeout(() => {
    if (p.estado !== 'cola') return;
    const w = 1 + (p.id % 3);
    log(p, `worker-${w} UPDATE trabajos SET estado='tomado' WHERE id=${p.id} AND estado='en_cola' → 1 fila`, `worker-${w} UPDATE jobs SET status='claimed' WHERE id=${p.id} AND status='queued' → 1 row`, 'db');
    if (p.intento > 1) log(p, `worker-${w} retoma desde «${T.es.st[p.paso]}» (checkpoint)`, `worker-${w} resumes from “${T.en.st[p.paso]}” (checkpoint)`, 'ok');
    p.estado = 'produciendo'; inicioPaso(p); guardar(); render(); asegurarMotor();
  }, REDUCE ? 50 : 900);
}
const DUR = [7000, 2600, 2200, 2200, 1600, 1100];
function inicioPaso(p) {
  const w = 1 + (p.id % 3);
  const msg = [
    [`worker-${w} › redacción: ${p.caps.length} capítulos · salida estructurada (JSON) con streaming`, `worker-${w} › writing: ${p.caps.length} chapters · structured output (JSON) with streaming`, 'ai'],
    [`worker-${w} › maquetado: HTML → PDF con Chrome headless`, `worker-${w} › layout: HTML → PDF with headless Chrome`],
    [`worker-${w} › venta: ficha + 3 anuncios`, `worker-${w} › sales: page copy + 3 ads`, 'ai'],
    [`worker-${w} › portada y mockups (feed, historia, 3D)`, `worker-${w} › cover and mockups (feed, story, 3D)`],
    [`worker-${w} › galería: 6 imágenes 1080×1080`, `worker-${w} › gallery: 6 images 1080×1080`],
    [`worker-${w} › empaquetando zip de entrega`, `worker-${w} › packing delivery zip`],
  ][p.paso];
  if (msg) log(p, msg[0], msg[1], msg[2]);
}
let motor = null;
function asegurarMotor() {
  if (motor) return;
  motor = setInterval(tick, 120);
}
function tick() {
  const activos = S.prods.filter((p) => p.estado === 'produciendo');
  if (!activos.length) { clearInterval(motor); motor = null; return; }
  let rerender = false;
  activos.forEach((p) => {
    const antesCap = Math.floor((p.pct / 100) * p.caps.length);
    p.pct += (120 / DUR[p.paso]) * 100 * (REDUCE ? 4 : 1);
    if (p.paso === 0) {
      const ahoraCap = Math.floor((Math.min(p.pct, 99.9) / 100) * p.caps.length);
      if (ahoraCap > antesCap) { const c = p.caps[ahoraCap - 1]; log(p, `  ✓ capítulo ${ahoraCap}/${p.caps.length} «${c.es}» · ${1800 + ((p.id * ahoraCap * 37) % 900)} palabras`, `  ✓ chapter ${ahoraCap}/${p.caps.length} “${c.en}” · ${1800 + ((p.id * ahoraCap * 37) % 900)} words`, 'ok'); rerender = true; }
    }
    if (p.pct >= 100) {
      if (p.paso === 1) log(p, `  ✓ ${paginas(p)} páginas maquetadas`, `  ✓ ${paginas(p)} pages laid out`, 'ok');
      p.paso++; p.pct = 0;
      if (p.paso >= 6) {
        p.estado = 'listo';
        log(p, `worker › entrega lista · zip ${(8 + p.caps.length * 1.3).toFixed(1).replace('.', ',')} MB · estado=listo`, `worker › delivery ready · zip ${(8 + p.caps.length * 1.3).toFixed(1)} MB · status=ready`, 'ok');
        toast(t('prodListo', { t: temaDe(p) }));
        if (S.pid === p.id && S.view === 'nuevo') S.tab = 'pdf';
      } else inicioPaso(p);
      rerender = true; guardar();
    }
  });
  if (rerender) { render(); return; }
  // actualización liviana
  const p = S.pid && prod(S.pid);
  if (p && p.estado === 'produciendo' && S.view === 'nuevo') {
    const bt = $('#barTot'); if (bt) bt.style.transform = `scaleX(${pctTotal(p) / 100})`;
    const pt = $('#pctTot'); if (pt) pt.textContent = pctTotal(p) + '%';
    const mb = $('#mb' + p.paso); if (mb) mb.style.transform = `scaleX(${Math.min(1, p.pct / 100)})`;
    const dt = $('#det' + p.paso); if (dt) dt.textContent = detPaso(p, p.paso);
  }
  if (S.view === 'productos' && Math.random() < 0.25) render();
}
function simularFalla(p) {
  if (p.estado !== 'produciendo' && p.estado !== 'cola') return;
  const c = costo(p.caps.length);
  p.estado = 'fallo'; p.falloPaso = p.paso;
  log(p, `worker ✖ error en «${T.es.st[p.paso]}»: el proveedor de IA no respondió (timeout 120 s, 3 reintentos)`, `worker ✖ error in “${T.en.st[p.paso]}”: AI provider timed out (120 s, 3 retries)`, 'er');
  mover(c, 'reintegro', { es: `Falla en «${T.es.st[p.paso]}»`, en: `Failure in “${T.en.st[p.paso]}”` }, `reintegro:${p.id}:${p.intento}`);
  log(p, `ledger reintegro +${c} · clave reintegro:${p.id}:${p.intento}`, `ledger refund +${c} · key reintegro:${p.id}:${p.intento}`, 'db');
  const dup = mover(c, 'reintegro', {}, `reintegro:${p.id}:${p.intento}`);
  log(p, `ledger reintegro duplicado → ${dup ? 'aplicado' : 'ignorado: la clave ya existe'}`, `ledger duplicate refund → ${dup ? 'applied' : 'ignored: key already exists'}`, 'db');
  guardar(); toast(t('reintegroOk', { n: c })); render();
}

/* ------------------------------------------------------------------ eventos */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act;
  const p = S.pid ? prod(S.pid) : null;
  switch (a) {
    case 'lang': {
      if (S.view === 'nuevo' && !S.pid) leerDraft();
      S.lang = b.dataset.l; guardar();
      try { const u = new URL(location.href); u.searchParams.set('lang', S.lang); history.replaceState(null, '', u); } catch { /* file:// */ }
      render(); break;
    }
    case 'reset':
      modal(`<h3>${t('reiniciar')}</h3><p class="muted">${t('confirmReset')}</p><div class="acciones"><button class="btn btn-borde" data-act="cerrar">${t('cancelar')}</button><button class="btn btn-negro" data-act="resetOk" data-foco>${t('reiniciar')}</button></div>`); break;
    case 'resetOk':
      cerrarModal(); clearInterval(motor); motor = null; clearInterval(streamTimer); stream = null;
      S = inicial(S.lang); guardar(); render(); toast(t('reseteado')); break;
    case 'ir':
      if (S.view === 'nuevo' && !S.pid) leerDraft();
      S.view = b.dataset.v;
      guardar(); render(); scrollTo({ top: 0, behavior: REDUCE ? 'auto' : 'smooth' }); break;
    case 'nuevo': S.pid = null; S.view = 'nuevo'; guardar(); render(); break;
    case 'abrir': S.pid = +b.dataset.id; S.view = 'nuevo'; S.tab = 'pdf'; guardar(); render(); scrollTo({ top: 0 }); break;
    case 'sug': S.draft.temaKey = b.dataset.k; S.draft.tema = ''; S.draft.publico = ''; guardar(); render(); break;
    case 'sugx': leerDraft(); S.draft.temaKey = null; S.draft.tema = b.dataset.x; guardar(); render(); break;
    case 'fmt': leerDraft(); S.draft.formato = b.dataset.k; guardar(); render(); break;
    case 'genIndice': genIndice(); break;
    case 'regenerar': if (p) arrancarStream(p); break;
    case 'mover': if (p) { const i = +b.dataset.i, j = i + +b.dataset.d; if (j < 0 || j >= p.caps.length) return; [p.caps[i], p.caps[j]] = [p.caps[j], p.caps[i]]; guardar(); render(); const btn = $(`#indice [data-act="mover"][data-i="${j}"][data-d="${b.dataset.d}"]`) || $(`#indice [data-i="${j}"] input`); btn && btn.focus(); } break;
    case 'quitar': if (p) { if (p.caps.length <= 3) { toast(t('minCaps'), 'er'); return; } p.caps.splice(+b.dataset.i, 1); guardar(); render(); } break;
    case 'agregar': if (p) { const n = t('nuevoCap'); p.caps.push({ es: n, en: n, des: '', den: '' }); guardar(); render(); const ins = $$('#indice input'); const last = ins[ins.length - 1]; last.focus(); last.select(); } break;
    case 'aprobar': if (p) aprobar(p); break;
    case 'falla': if (p) simularFalla(p); break;
    case 'reintentar': if (p) aprobar(p); break;
    case 'tab': S.tab = b.dataset.k; guardar(); render(); break;
    case 'pagina': if (p) modal(`<div class="hoja-grande">${pagina(p, +b.dataset.i)}</div><p class="muted" style="text-align:center;margin-top:10px">${t('verPagina', { n: [1, 3, 7, paginas(p)][+b.dataset.i] })}</p>`); break;
    case 'descargar': toast(t('paquete')); break;
    case 'copiar': { const v = p && textosVenta(p); try { navigator.clipboard && navigator.clipboard.writeText(`${temaDe(p)}\n${v.bajada}\n\n${v.desc}`).catch(() => {}); } catch { /* sin permiso */ } toast(t('copiado')); break; }
    case 'tnConectar': modal(`<h3>${t('oauthTit')}</h3><div class="oauth"><svg class="marca" viewBox="0 0 100 100" width="48" height="48" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#16130F"/><path fill="#FBF8F3" d="M50 78C40 70 28 68 15 70V35C28 33 40 35 50 43Z"/><path fill="#FF8A3D" d="M50 78C60 70 72 68 85 70V35C72 33 60 35 50 43Z"/></svg><span class="flecha">${ICO.flecha}</span><span class="tn-logo">TN</span></div><p>${esc(t('oauthTxt', { t: 'mi-tienda-demo' }))}</p><ul class="permisos">${t('oauthP').map((x) => `<li>${ICO.check}${esc(x)}</li>`).join('')}</ul><div class="acciones" style="margin-top:0"><button class="btn btn-borde" data-act="cerrar">${t('cancelar')}</button><button class="btn btn-negro" data-act="tnAutorizar" data-foco>${t('autorizar')}</button></div>`); break;
    case 'tnAutorizar': S.tn = 'mi-tienda-demo'; guardar(); cerrarModal(); render(); break;
    case 'tnPublicar': if (p) { p.tnEstado = 0; guardar(); render(); const paso = () => { if (typeof p.tnEstado !== 'number') return; p.tnEstado++; if (p.tnEstado >= 4) p.tnEstado = 'ok'; guardar(); if (S.view === 'nuevo' && S.tab === 'tn') render(); if (p.tnEstado !== 'ok') setTimeout(paso, REDUCE ? 50 : 850); else toast(t('tnListo')); }; setTimeout(paso, REDUCE ? 50 : 850); } break;
    case 'tnVer': toast(t('tnDemo')); break;
    case 'filtro': S.filtro = b.dataset.k; guardar(); render(); break;
    case 'pack': {
      modal(`<h3>${t('packTxt')}</h3><p class="muted">${t('pagando')}</p><div class="barra-total"><i id="barPago"></i></div>`);
      requestAnimationFrame(() => { const bp = $('#barPago'); if (bp) { bp.style.transition = 'transform 1.2s linear'; bp.style.transform = 'scaleX(1)'; } });
      setTimeout(() => {
        const clave = `mp:pago-${88400 + S.ledger.length * 7}`;
        mover(30, 'pack', { es: 'Pack de 30 créditos · Mercado Pago', en: '30-credit pack · Mercado Pago' }, clave);
        S.eventos.push({ clave, ok: true }); guardar(); cerrarModal(); S.filtro = 'todos'; render(); toast('+30 ' + t('creditos'));
      }, REDUCE ? 100 : 1300);
      break;
    }
    case 'webhook': {
      const u = [...S.ledger].reverse().find((m) => m.mot === 'pack');
      if (!u) return;
      const ok = mover(30, 'pack', u.det, u.clave);
      S.eventos.push({ clave: u.clave, ok }); guardar(); render();
      toast(ok ? '+30' : t('evIgn'), ok ? 'ok' : 'er'); break;
    }
    case 'cerrar': cerrarModal(); break;
    default: break;
  }
});
document.addEventListener('input', (e) => {
  if (e.target.id === 'inCaps') { S.draft.caps = +e.target.value; $('#capsV').textContent = e.target.value; leerDraft(); guardar(); actualizarLado(); }
  if (e.target.id === 'inTema' || e.target.id === 'inPub') {
    if (e.target.id === 'inTema' && S.draft.temaKey) { $$('.sugerencias .chip').forEach((c) => c.classList.remove('on')); }
    leerDraft(); guardar(); actualizarLado();
  }
  if (e.target.dataset.cap !== undefined) { const p = prod(S.pid); const c = p.caps[+e.target.dataset.cap]; c.es = c.en = e.target.value; guardar(); }
});
function actualizarLado() {
  const lado = $('.wiz-lado'); if (!lado || S.pid) return;
  const d = S.draft; const tmp = document.createElement('div');
  tmp.innerHTML = resumenLado(d.caps, d.formato, d.temaKey ? TEMAS[d.temaKey][S.lang].tema : d.tema);
  lado.replaceWith(tmp.firstElementChild);
}
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !$('#modal').hidden) cerrarModal();
  if (e.key === 'Enter' && e.target.id === 'inTema') genIndice();
  if (e.key === 'Enter' && e.target.dataset && e.target.dataset.cap !== undefined) e.target.blur();
});

/* drag & drop del índice */
function postWizard() {
  const ol = $('#indice'); if (!ol || stream) return;
  let desde = null;
  ol.addEventListener('dragstart', (e) => { const li = e.target.closest('.cap'); if (!li) return; desde = +li.dataset.i; li.classList.add('arrastrando'); e.dataTransfer.effectAllowed = 'move'; try { e.dataTransfer.setData('text/plain', String(desde)); } catch { /* */ } });
  ol.addEventListener('dragend', () => $$('.cap', ol).forEach((x) => x.classList.remove('arrastrando', 'sobre')));
  ol.addEventListener('dragover', (e) => { e.preventDefault(); const li = e.target.closest('.cap'); $$('.cap', ol).forEach((x) => x.classList.toggle('sobre', x === li && +li.dataset.i !== desde)); });
  ol.addEventListener('drop', (e) => {
    e.preventDefault(); const li = e.target.closest('.cap'); if (!li || desde === null) return;
    const hasta = +li.dataset.i; const p = prod(S.pid); if (hasta === desde) return;
    const [m] = p.caps.splice(desde, 1); p.caps.splice(hasta, 0, m); desde = null; guardar(); render();
  });
}

/* ------------------------------------------------------------------ arranque */
render();
if (S.prods.some((p) => p.estado === 'produciendo')) asegurarMotor();
S.prods.filter((p) => p.estado === 'cola').forEach((p) => { p.estado = 'produciendo'; asegurarMotor(); });
})();
