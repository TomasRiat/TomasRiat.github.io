/* Relé · visor de workflows (demo recreada). Todo lo que haría un servidor se simula acá. */
(() => {
  const { ICONS, KIND, FLOWS, PRODUCTS, QUESTIONS, UI, L } = window.DATA;
  const PFX = 'demo-automatizaciones-';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';

  const t = (k) => UI[lang][k] ?? k;
  const T = (v) => (v && typeof v === 'object' && !Array.isArray(v) && 'es' in v && 'en' in v ? v[lang] : v);
  const deepT = (v) => Array.isArray(v) ? v.map(deepT)
    : v && typeof v === 'object' ? ('es' in v && 'en' in v && Object.keys(v).length === 2 ? deepT(v[lang]) : Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deepT(x)])))
    : v;
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch { /* sin storage */ } },
  };
  const svgIcon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name]}</svg>`;
  const money = (n) => lang === 'es' ? '$ ' + n.toLocaleString('es-AR') : 'ARS ' + n.toLocaleString('en-US');
  const hhmm = (ts, sec) => new Date(ts).toLocaleTimeString(lang === 'es' ? 'es-AR' : 'en-US', { hour: '2-digit', minute: '2-digit', ...(sec ? { second: '2-digit' } : {}), hour12: lang === 'en' });
  const iso = (ts, plus = 0) => new Date(ts + plus).toISOString();
  const fmtMs = (ms) => ms < 1000 ? ms + ' ms' : (ms / 1000).toLocaleString(lang === 'es' ? 'es-AR' : 'en-US', { maximumFractionDigits: 1 }) + ' s';
  const flowById = (id) => FLOWS.find((f) => f.id === id);
  const nodeOf = (flow, id) => flow.nodes.find((n) => n.id === id);

  /* ---------------------------------------------------------------- textos del chat */
  const CHIPS = {
    c_search: { intent: 'search', text: L('Hola, busco un depto de 2 ambientes para alquilar en el centro', 'Hi, I\'m looking for a 2-room apartment to rent downtown') },
    c_audio: { intent: 'faq', audio: true, text: L('Hola, quería saber si el depto de 48 metros acepta mascotas', 'Hi, I wanted to know if the 48 m² apartment allows pets') },
    c_avail: { intent: 'avail', text: L('¿Puedo verlo el jueves a la tarde?', 'Can I see it on Thursday afternoon?') },
    c_book: { intent: 'book', text: L('Dale, el jueves a las 17:30', 'Great, Thursday at 5:30 pm') },
    c_name: { intent: 'name', text: L('Me llamo Laura, ¡gracias!', 'My name is Laura, thanks!') },
  };
  const REPLY = {
    search: () => L(`¡Hola! Soy el asistente de la inmobiliaria. Tengo 2 opciones de 2 ambientes en alquiler en el centro:\n\n• Depto con balcón · 52 m² · ${'$ 480.000'}/mes\n• Depto luminoso · 48 m² · ${'$ 450.000'}/mes\n\n¿Querés coordinar una visita a alguno?`,
      `Hi! I'm the agency's assistant. I have 2 two-room rentals downtown:\n\n• Apartment with balcony · 52 m² · ARS 480,000/mo\n• Bright apartment · 48 m² · ARS 450,000/mo\n\nWould you like to schedule a visit?`),
    faq: () => L('¡Sí! El depto luminoso de 48 m² acepta mascotas chicas. Las expensas rondan los $ 62.000. ¿Te gustaría verlo esta semana?', 'Yes! The bright 48 m² apartment allows small pets. Building fees are around ARS 62,000. Would you like to see it this week?'),
    avail: () => L('Tengo estos horarios libres el jueves 17/12:\n• 15:00\n• 16:15\n• 17:30\n¿Cuál te queda mejor?', 'I have these free slots on Thursday 12/17:\n• 3:00 pm\n• 4:15 pm\n• 5:30 pm\nWhich one works for you?'),
    book: () => L('¡Listo! Te agendé la visita al depto con balcón el jueves 17/12 a las 17:30. Un rato antes te mando la ubicación. ¿Me decís tu nombre para la reserva?', 'Done! Your visit to the apartment with balcony is booked for Thursday 12/17 at 5:30 pm. I\'ll send you the location shortly before. What name should I put on the booking?'),
    name: (p) => L(`¡Gracias${p.name ? ', ' + p.name : ''}! Quedó todo registrado. Si necesitás reprogramar, escribime por acá.`, `Thanks${p.name ? ', ' + p.name : ''}! Everything is saved. If you need to reschedule, just message me here.`),
    generic: () => L('¡Gracias por escribir! Para ayudarte mejor: ¿buscás comprar o alquilar, y en qué zona?', 'Thanks for reaching out! To help you better: are you looking to buy or rent, and in which area?'),
  };
  function classify(text) {
    const s = text.toLowerCase();
    if (/\b\d{1,2}([:.]\d{2})?\s*(hs|h|pm|am)?\b/.test(s) && /(a las|at|hs|pm|am|:)/.test(s)) return 'book';
    if (/(llamo|soy |my name|i'm |i am )/.test(s)) return 'name';
    if (/(visita|verlo|verla|ver el|jueves|viernes|lunes|martes|mi[eé]rcoles|s[aá]bado|horario|cu[aá]ndo|mañana|visit|see it|thursday|friday|monday|tomorrow|when|schedule)/.test(s)) return 'avail';
    if (/(mascota|perro|gato|expensas|pet|dog|cat|fees)/.test(s)) return 'faq';
    if (/(hola|busco|depto|departamento|casa|alquil|compr|ambiente|monoambiente|hi|hello|looking|apartment|flat|house|rent|buy|room)/.test(s)) return 'search';
    return 'generic';
  }

  /* ---------------------------------------------------------------- preguntas de compradores */
  const SEEDQ = [
    { key: 's1', p: 0, kind: 'ok', text: L('¿Viene con estacas?', 'Does it come with stakes?'), ans: L('¡Hola! Sí, incluye 12 estacas de aluminio, vientos y bolso de transporte. ¡Saludos!', 'Hi! Yes, it includes 12 aluminium stakes, guy lines and a carry bag. Cheers!') },
    { key: 's2', p: 1, kind: 'human', text: L('Me llegó con el cierre roto, ¿qué hago?', 'It arrived with a broken zipper, what do I do?'), ans: L('NO_RESPONDER', 'NO_RESPONDER') },
    { key: 's3', p: 2, kind: 'ok', text: L('¿Es resistente al agua?', 'Is it water resistant?'), ans: L('¡Hola! Sí, tiene protección IPX4: aguanta lluvia y salpicaduras. ¡Saludos!', 'Hi! Yes, it\'s IPX4 rated: it handles rain and splashes. Cheers!') },
    { key: 's4', p: 3, kind: 'ok', text: L('¿Tiene garantía?', 'Does it have a warranty?'), ans: L('¡Hola! Sí, 6 meses de garantía oficial por defectos de fabricación. ¡Saludos!', 'Hi! Yes, 6 months of official warranty against manufacturing defects. Cheers!') },
  ];
  const ATTRS = [
    L({ Capacidad: '4 personas', 'Columna de agua': '3000 mm', Peso: '4,2 kg' }, { Capacity: '4 people', 'Water column': '3000 mm', Weight: '4.2 kg' }),
    L({ 'Temperatura de confort': '0 °C', 'Temperatura límite': '−5 °C', Peso: '1,6 kg' }, { 'Comfort temperature': '0 °C', 'Limit temperature': '−5 °C', Weight: '1.6 kg' }),
    L({ 'Lúmenes': '350', 'Autonomía': '8 h (bajo) / 3 h (máx.)', Carga: 'USB-C' }, { Lumens: '350', 'Battery life': '8 h (low) / 3 h (max)', Charging: 'USB-C' }),
    L({ Capacidad: '45 L', Peso: '1,3 kg', Cubremochila: 'Sí' }, { Capacity: '45 L', Weight: '1.3 kg', 'Rain cover': 'Yes' }),
  ];
  const HUMAN_RX = /(precio|descuento|rebaja|efectivo|reclamo|roto|rota|devoluci|factura|cambio|price|discount|cheaper|deal|cash|refund|broken|complain|invoice|return)/i;
  function customAnswer(text, p) {
    const s = text.toLowerCase(); const pr = PRODUCTS[p]; const name = T(pr.name);
    const stock = S.stock[p].ml;
    if (/(env[ií]o|envian|llega|ship|deliver)/.test(s)) return L('¡Hola! Sí, enviamos a todo el país con Mercado Envíos; el plazo lo ves al poner tu código postal. ¡Saludos!', 'Hi! Yes, we ship nationwide with Mercado Envíos; you\'ll see the delivery time when you enter your zip code. Cheers!');
    if (/(stock|disponible|hay|quedan|available|left)/.test(s)) return L(`¡Hola! Sí, tenemos ${stock} unidades disponibles de ${name}. Podés comprar directo desde la publicación. ¡Saludos!`, `Hi! Yes, we have ${stock} units of the ${name.toLowerCase()} available. You can buy straight from the listing. Cheers!`);
    if (/(garant|warrant)/.test(s)) return L('¡Hola! Tiene 6 meses de garantía oficial por defectos de fabricación. ¡Saludos!', 'Hi! It has a 6-month official warranty against manufacturing defects. Cheers!');
    const a = Object.entries(T(ATTRS[p])).slice(0, 2).map(([k, v]) => `${k.toLowerCase()}: ${v}`).join(', ');
    return L(`¡Hola! Gracias por tu consulta. ${name} — ${a}. Si necesitás otro dato, preguntanos. ¡Saludos!`, `Hi! Thanks for asking. ${name} — ${a}. If you need anything else, just ask. Cheers!`);
  }
  const qData = (key) => QUESTIONS.find((q) => q.key === key) || SEEDQ.find((q) => q.key === key) || (S.qs.find((q) => q.key === key));

  /* ---------------------------------------------------------------- estado */
  const INITIAL_STOCK = [{ ml: 14, erp: 14, tn: 14 }, { ml: 22, erp: 22, tn: 22 }, { ml: 38, erp: 38, tn: 38 }, { ml: 9, erp: 10, tn: 10 }];
  const S = {
    flow: store.get('flow', 'agente'),
    runs: store.get('runs', null),
    nextId: store.get('nextId', 1851),
    stock: store.get('stock', INITIAL_STOCK),
    chat: store.get('chat', []),
    qs: store.get('qs', QUESTIONS.map((q) => ({ key: q.key, st: 'pend' }))),
    rr: store.get('rr', 0),
    sel: null, insTab: 'out', filter: 'all', busy: false, view: null, nodeState: {}, edgeState: {},
  };
  if (!flowById(S.flow)) S.flow = 'agente';
  const save = () => { store.set('flow', S.flow); store.set('runs', S.runs); store.set('nextId', S.nextId); store.set('stock', S.stock); store.set('chat', S.chat); store.set('qs', S.qs); store.set('rr', S.rr); };

  /* ---------------------------------------------------------------- constructores de ejecuciones */
  const PHONE = '549341•••2207';
  function bAgente(r) {
    const p = r.prm; const ts = r.at;
    const chip = p.chip ? CHIPS[p.chip] : null;
    const text = chip ? T(chip.text) : p.text;
    const audio = !!(chip && chip.audio);
    const intent = p.intent;
    const steps = [];
    steps.push({ n: 'wh', ms: 14,
      in: { headers: { 'content-type': 'application/json', 'x-signature': 'sha256=9f2c…e41a' }, body: { event: 'message.received', from: PHONE, pushName: p.contact || 'Laura', timestamp: iso(ts), message: audio ? { type: 'audio', mimetype: 'audio/ogg; codecs=opus', seconds: 8 } : { type: 'text', text } } },
      out: { from: PHONE, name: p.contact || 'Laura', type: audio ? 'audio' : 'text', text: audio ? null : text } });
    steps.push({ n: 'tipo', from: 'wh', ms: 3, in: { type: audio ? 'audio' : 'text' }, out: { output: audio ? 'audio' : T(L('texto', 'text')), branch: audio ? 1 : 0 } });
    if (audio) {
      const s = { n: 'audio', from: 'tipo', ms: 1840, in: { binary: { mimeType: p.fail === 'audio' ? 'audio/amr' : 'audio/ogg', fileSize: '38 KB', seconds: 8 } } };
      if (p.fail === 'audio') { s.st = 'err'; s.ms = 420; s.err = { status: 415, message: T(L('Formato de audio no soportado (audio/amr)', 'Unsupported audio format (audio/amr)')) }; s.out = null; steps.push(s); return steps; }
      s.out = { text, language: lang, duration: 8.1 }; steps.push(s);
    }
    const isNew = intent === 'search' || intent === 'generic';
    const stage = { search: 'nuevo', faq: 'calificando', avail: 'calificando', book: 'calificando', name: 'visita_agendada', generic: 'nuevo' }[intent];
    steps.push({ n: 'lead', from: audio ? 'audio' : 'tipo', ms: 236, in: { table: 'Leads', filter: `whatsapp = '${PHONE}'` },
      out: isNew ? { found: false, records: [] } : { found: true, id: 'recLd8F2kQ', nombre: null, operacion: T(L('alquiler', 'rent')), zona: T(L('centro', 'downtown')), ambientes: 2, etapa: stage, calificacion: 6 } });
    const kids = [];
    const mem = { n: 'm_mem', ms: 9, in: { sessionKey: PHONE }, out: { messages: Math.min(10, (p.turn || 0) * 2) } };
    const llm = (call, out, ms = 980) => ({ n: 'm_llm', ms, in: { model: 'gpt-4o', messages: call }, out });
    kids.push(mem);
    const userMsg = [{ role: 'system', content: '…' }, { role: 'user', content: text }];
    if (intent === 'search') {
      kids.push(llm(userMsg, { tool_calls: [{ name: 'buscar_propiedades', arguments: { tipo: T(L('departamento', 'apartment')), operacion: T(L('alquiler', 'rent')), zona: T(L('centro', 'downtown')), ambientes: 2 } }] }, 1120));
      kids.push({ n: 't_props', ms: 312, in: { tipo: T(L('departamento', 'apartment')), operacion: T(L('alquiler', 'rent')), zona: T(L('centro', 'downtown')), ambientes: 2 },
        out: { total: 2, items: [{ id: 'PR-0412', titulo: T(L('Depto con balcón', 'Apartment with balcony')), m2: 52, precio: 480000, moneda: 'ARS' }, { id: 'PR-0388', titulo: T(L('Depto luminoso', 'Bright apartment')), m2: 48, precio: 450000, moneda: 'ARS' }] } });
      kids.push({ n: 't_crm', ms: 268, in: { accion: T(L('crear', 'create')), whatsapp: PHONE, operacion: T(L('alquiler', 'rent')), zona: T(L('centro', 'downtown')), etapa: 'nuevo', calificacion: 5 }, out: { id: 'recLd8F2kQ', created: true } });
    } else if (intent === 'faq') {
      kids.push(llm(userMsg, { tool_calls: [{ name: 'buscar_propiedades', arguments: { id: 'PR-0388', campos: ['mascotas', 'expensas'] } }] }, 940));
      kids.push({ n: 't_props', ms: 188, in: { id: 'PR-0388' }, out: { id: 'PR-0388', mascotas: T(L('chicas', 'small pets')), expensas: 62000, disponible: true } });
    } else if (intent === 'avail') {
      kids.push(llm(userMsg, { tool_calls: [{ name: 'obtener_disponibilidad', arguments: { fecha: '2026-12-17', franja: T(L('tarde', 'afternoon')) } }] }, 1010));
      kids.push({ n: 't_cal', ms: 344, in: { tool: 'obtener_disponibilidad', fecha: '2026-12-17', desde: '14:00', hasta: '19:00' }, out: { libres: ['15:00', '16:15', '17:30'], ocupados: ['14:00', '18:30'] } });
    } else if (intent === 'book') {
      kids.push(llm(userMsg, { tool_calls: [{ name: 'agendar_visita', arguments: { fecha: '2026-12-17', hora: '17:30', propiedad: 'PR-0412' } }] }, 1060));
      kids.push({ n: 't_cal', ms: 402, in: { tool: 'agendar_visita', fecha: '2026-12-17', hora: '17:30', duracion_min: 45, propiedad: 'PR-0412', whatsapp: PHONE }, out: { eventId: 'evt_7Qm21x', estado: T(L('confirmada', 'confirmed')), recordatorio: '2026-12-17T16:30:00-03:00' } });
      kids.push({ n: 't_crm', ms: 251, in: { accion: T(L('actualizar', 'update')), id: 'recLd8F2kQ', etapa: 'visita_agendada', calificacion: 8 }, out: { id: 'recLd8F2kQ', updated: ['etapa', 'calificacion'] } });
    } else if (intent === 'name') {
      kids.push(llm(userMsg, { tool_calls: [{ name: 'gestionar_lead', arguments: { accion: 'actualizar', nombre: p.name || null } }] }, 880));
      kids.push({ n: 't_crm', ms: 224, in: { accion: T(L('actualizar', 'update')), id: 'recLd8F2kQ', nombre: p.name || null }, out: { id: 'recLd8F2kQ', updated: ['nombre'] } });
    } else {
      kids.push(llm(userMsg, { tool_calls: [] }, 760));
    }
    const reply = T(REPLY[intent](p));
    const final = llm([{ role: 'tool', content: '…' }], { content: reply, finish_reason: 'stop' }, 1180);
    if (p.fail === 'llm429') { kids[1].st = 'retry'; kids[1].ms += 2000; kids[1].err = { status: 429, message: 'Rate limit reached · retry in 2 s', attempt: 1 }; }
    kids.push(final);
    const agentMs = kids.reduce((a, k) => a + k.ms, 0) + 46;
    steps.push({ n: 'agent', from: 'lead', ms: agentMs, kids,
      in: { mensaje: text, lead: isNew ? null : { id: 'recLd8F2kQ', etapa: stage } },
      out: { output: reply, tools: kids.filter((k) => k.n.startsWith('t_')).map((k) => k.in.tool || { t_props: 'buscar_propiedades', t_crm: 'gestionar_lead' }[k.n]), iterations: kids.filter((k) => k.n === 'm_llm').length, usage: { prompt_tokens: 1840 + (p.turn || 0) * 220, completion_tokens: 96 + reply.length / 5 | 0 } } });
    steps.push({ n: 'send', from: 'agent', ms: 388, in: { to: PHONE, text: reply }, out: { status: 'sent', messageId: 'wamid.HBgM' + (r.id * 7919).toString(36).toUpperCase(), timestamp: iso(ts, agentMs + 700) } });
    return steps;
  }

  function bSync(r) {
    const p = r.prm; const pr = PRODUCTS[p.p]; const b = p.before; const ts = r.at;
    const isStock = r.scen === 'stock';
    const topic = isStock ? 'items' : 'orders_v2';
    const resource = isStock ? `/items/${pr.ml}` : `/orders/${p.oid}`;
    const steps = [];
    steps.push({ n: 'ml', ms: 11, in: { resource, user_id: 241000117, topic, application_id: 5880000000001, attempts: 1, sent: iso(ts), received: iso(ts, 140) }, out: { resource, topic, user_id: 241000117 } });
    steps.push({ n: 'token', from: 'ml', ms: 96, in: { ml_user_id: 241000117 }, out: { access_token: 'APP_USR-5880••••-••••••', expires_in: 21600, cached: true } });
    steps.push({ n: 'topic', from: 'token', ms: 2, in: { topic }, out: { output: topic, branch: isStock ? 1 : 0 } });
    let newErp;
    if (isStock) {
      steps.push({ n: 'item', from: 'topic', ms: 284, in: { GET: `https://api.mercadolibre.com${resource}` }, out: { id: pr.ml, title: T(pr.name), seller_sku: pr.sku, available_quantity: p.newStock, price: pr.price, status: 'active', last_updated: iso(ts, -2000) } });
      newErp = p.newStock;
      steps.push({ n: 'erpItem', from: 'item', ms: 172, in: { sku: pr.sku, stock: p.newStock, price: pr.price }, out: { sku: pr.sku, stock_before: b.erp, stock_after: newErp, updated: true } });
    } else {
      steps.push({ n: 'order', from: 'topic', ms: 318, in: { GET: `https://api.mercadolibre.com${resource}` },
        out: { id: p.oid, status: 'paid', date_created: iso(ts, -4000), total_amount: pr.price * p.q, currency_id: 'ARS', order_items: [{ item: { id: pr.ml, title: T(pr.name), seller_sku: pr.sku }, quantity: p.q, unit_price: pr.price }], buyer: { nickname: 'COMPRADOR_••••' }, shipping: { mode: 'me2' } } });
      newErp = b.erp - p.q;
      const s = { n: 'erpDown', from: 'order', ms: 204, in: { sku: pr.sku, qty: -p.q, origin: 'mercadolibre', reference: p.oid } };
      if (r.scen === 'down') { s.st = 'err'; s.ms = 10000; s.err = { code: 'ETIMEDOUT', message: T(L('El ERP no respondió en 10 s', 'The ERP did not respond within 10 s')), url: 'https://erp.demo.local/api/stock/movements' }; s.out = null; steps.push(s); return steps; }
      s.out = { movement_id: 'MOV-' + (88000 + r.id), sku: pr.sku, stock_before: b.erp, stock_after: newErp };
      steps.push(s);
    }
    const tn = { n: 'tn', from: isStock ? 'erpItem' : 'erpDown', ms: 246, in: { product_id: pr.tn, variant_id: pr.tn * 10 + 1, stock: newErp }, out: { id: pr.tn * 10 + 1, product_id: pr.tn, sku: pr.sku, stock: newErp, updated_at: iso(ts, 1600) } };
    if (r.scen === 'rate') { tn.st = 'retry'; tn.ms = 2310; tn.err = { status: 429, message: 'Too Many Requests', retry_after_ms: 2000, attempt: 1 }; }
    steps.push(tn);
    const total = steps.reduce((a, s) => a + s.ms, 0) + 60;
    steps.push({ n: 'log', from: 'tn', ms: 58, in: { event: topic, sku: pr.sku, reference: isStock ? pr.ml : p.oid, channels: { mercadolibre: isStock ? p.newStock : b.ml - (p.retry ? 0 : p.q), erp: newErp, tiendanube: newErp } }, out: { ok: true, synced: ['erp', 'tiendanube'], drift: 0, latency_ms: total } });
    return steps;
  }

  function bPreguntas(r) {
    const p = r.prm; const q = qData(p.key) || p; const pr = PRODUCTS[q.p]; const ts = r.at;
    const text = T(q.text);
    const human = q.kind === 'human';
    const ans = q.ans ? T(q.ans) : (human ? 'NO_RESPONDER' : T(customAnswer(text, q.p)));
    const steps = [];
    steps.push({ n: 'qml', ms: 10, in: { resource: `/questions/${p.qid}`, topic: 'questions', user_id: 241000117, attempts: 1, sent: iso(ts) }, out: { resource: `/questions/${p.qid}`, topic: 'questions' } });
    steps.push({ n: 'getq', from: 'qml', ms: 226, in: { GET: `https://api.mercadolibre.com/questions/${p.qid}` }, out: { id: p.qid, item_id: pr.ml, status: 'UNANSWERED', text, date_created: iso(ts, -3000), from: { id: '••••' } } });
    steps.push({ n: 'unans', from: 'getq', ms: 2, in: { status: 'UNANSWERED' }, out: { pass: true } });
    steps.push({ n: 'prod', from: 'unans', ms: 261, in: { GET: `https://api.mercadolibre.com/items/${pr.ml}` }, out: { id: pr.ml, title: T(pr.name), price: pr.price, available_quantity: S.stock[q.p] ? S.stock[q.p].ml : pr.stock, attributes: T(ATTRS[q.p]), shipping: { mode: 'me2', free_shipping: false } } });
    const llm = { n: 'llm', from: 'prod', ms: 1240, in: { model: 'gpt-4o-mini', temperature: 0.3, messages: [{ role: 'system', content: T(L('Asistente de ventas. Máx. 3 oraciones. Solo datos del producto. Si no corresponde responder: NO_RESPONDER.', 'Sales assistant. 3 sentences max. Only product data. If you should not answer: NO_RESPONDER.')) }, { role: 'user', content: `${T(L('Producto', 'Product'))}: ${T(pr.name)}\n${T(L('Pregunta', 'Question'))}: ${text}` }] } };
    if (p.fail === 'llm') { llm.st = 'err'; llm.ms = 30000; llm.err = { status: 504, message: T(L('El LLM no respondió en 30 s (timeout)', 'The LLM did not respond within 30 s (timeout)')) }; llm.out = null; steps.push(llm); return steps; }
    llm.out = { answer: ans, finish_reason: 'stop', usage: { prompt_tokens: 312 + text.length / 4 | 0, completion_tokens: ans.length / 4 | 0 } };
    steps.push(llm);
    steps.push({ n: 'safe', from: 'llm', ms: 2, in: { answer: ans }, out: { safe: !human, route: human ? 'human' : 'answer' } });
    if (human) {
      steps.push({ n: 'human', from: 'safe', ms: 412, in: { to: T(L('Equipo de ventas', 'Sales team')), text: `${T(L('Pregunta para responder a mano', 'Question to answer manually'))} · ${T(pr.name)}: “${text}”` }, out: { sent: true, messageId: 'wamid.HBgN' + (r.id * 104729).toString(36).toUpperCase() } });
    } else {
      const a = { n: 'answer', from: 'safe', ms: 334, in: { question_id: p.qid, text: ans }, out: { id: p.qid, status: 'ANSWERED', answer: { text: ans, status: 'ACTIVE', date_created: iso(ts, 2400) } } };
      if (p.fail === '401') { a.st = 'retry'; a.ms = 1180; a.err = { status: 401, message: 'invalid_token', action: T(L('renovar token → reintentar', 'refresh token → retry')), attempt: 1 }; }
      steps.push(a);
    }
    return steps;
  }

  const BUILD = { agente: bAgente, sync: bSync, preguntas: bPreguntas };
  const build = (r) => BUILD[r.flow](r).map((s) => ({ st: 'ok', ...s, kids: s.kids && s.kids.map((k) => ({ st: 'ok', ...k })) }));
  function statusOf(steps) {
    const all = steps.flatMap((s) => [s, ...(s.kids || [])]);
    if (all.some((s) => s.st === 'err')) return 'err';
    if (all.some((s) => s.st === 'retry')) return 'retry';
    return 'ok';
  }
  const totalMs = (steps) => steps.reduce((a, s) => a + s.ms, 0);

  function triggerLabel(r) {
    const p = r.prm;
    if (r.flow === 'agente') {
      const chip = p.chip && CHIPS[p.chip];
      const txt = chip ? T(chip.text) : p.text;
      return `${chip && chip.audio ? '🎙 ' + t('trig_audio') : t('trig_text')} · “${txt.length > 38 ? txt.slice(0, 38) + '…' : txt}”`;
    }
    if (r.flow === 'sync') {
      const pr = PRODUCTS[p.p];
      if (r.scen === 'stock') return `${t('trig_stock')} · ${T(pr.name)} ${p.before.ml}→${p.newStock}`;
      return `${t('trig_order')} ${String(p.oid).slice(0, 6)}… · ${T(pr.name)} ×${p.q}`;
    }
    const q = qData(p.key) || p; const txt = T(q.text);
    return `${t('trig_q')} · “${txt.length > 36 ? txt.slice(0, 36) + '…' : txt}”`;
  }

  /* ---------------------------------------------------------------- semillas */
  function seed() {
    const now = Date.now(); const m = 60000;
    const recs = [
      { id: 1841, flow: 'agente', scen: 'msg', at: now - 52 * m, prm: { intent: 'search', text: T(L('Hola! Busco casa para comprar en zona norte', 'Hi! Looking for a house to buy in the north area')), contact: 'Martín', turn: 0 } },
      { id: 1842, flow: 'sync', scen: 'stock', at: now - 47 * m, prm: { p: 2, newStock: 38, before: { ml: 41, erp: 41, tn: 41 } } },
      { id: 1843, flow: 'preguntas', scen: 'q', at: now - 44 * m, prm: { key: 's1', qid: 13100452201 } },
      { id: 1844, flow: 'sync', scen: 'order', at: now - 41 * m, prm: { p: 0, q: 1, oid: 2000010418233190, before: { ml: 15, erp: 15, tn: 15 } } },
      { id: 1845, flow: 'preguntas', scen: 'q', at: now - 39 * m, prm: { key: 's2', qid: 13100452277 } },
      { id: 1846, flow: 'agente', scen: 'msg', at: now - 38 * m, prm: { chip: 'c_audio', intent: 'faq', fail: 'audio', contact: 'Sofía', turn: 1 } },
      { id: 1847, flow: 'sync', scen: 'rate', at: now - 30 * m, prm: { p: 1, q: 2, oid: 2000010418247755, before: { ml: 24, erp: 24, tn: 24 } } },
      { id: 1848, flow: 'preguntas', scen: 'q', at: now - 26 * m, prm: { key: 's3', qid: 13100452309, fail: '401' } },
      { id: 1849, flow: 'agente', scen: 'msg', at: now - 21 * m, prm: { chip: 'c_avail', intent: 'avail', fail: 'llm429', contact: 'Sofía', turn: 2 } },
      { id: 1850, flow: 'sync', scen: 'down', at: now - 12 * m, prm: { p: 3, q: 1, oid: 2000010418260021, before: { ml: 10, erp: 10, tn: 10 } } },
      { id: 1851, flow: 'preguntas', scen: 'q', at: now - 7 * m, prm: { key: 's4', qid: 13100452388, fail: 'llm' } },
    ];
    // el texto libre de la semilla 1841 queda en el idioma con que se creó; lo guardamos bilingüe
    recs[0].prm.text = null; recs[0].prm.textL = L('Hola! Busco casa para comprar en zona norte', 'Hi! Looking for a house to buy in the north area');
    for (const r of recs) r.st = statusOf(build(r));
    S.nextId = 1852;
    return recs.reverse();
  }
  // texto libre bilingüe de semillas
  const _bA = bAgente;
  BUILD.agente = (r) => (r.prm.textL ? _bA({ ...r, prm: { ...r.prm, text: T(r.prm.textL) } }) : _bA(r));
  const _tl = triggerLabel;
  const label = (r) => (r.prm.textL ? _tl({ ...r, prm: { ...r.prm, text: T(r.prm.textL) } }) : _tl(r));

  if (!Array.isArray(S.runs) || !S.runs.length) { S.runs = seed(); save(); }

  /* ---------------------------------------------------------------- canvas */
  const stage = $('#stage'); const world = $('#world'); const wires = $('#wires'); const nodesEl = $('#nodes');
  let G = { mode: 'h', els: {}, edges: {}, scale: 1 };
  const XF = 1.15;
  const SZ = (n) => (n.tool ? [134, 40] : [176, 56]);
  const pos = (n) => (G.mode === 'h' ? [Math.round(n.h[0] * XF), n.h[1]] : n.v);

  function boxOf(n) { const [x, y] = pos(n); const [w, h] = SZ(n); return { x, y, w, h }; }
  function pathFor(a, b, kind) {
    const A = boxOf(a); const B = boxOf(b);
    if ((G.mode === 'h') !== (kind === 'tool')) {
      const x1 = A.x + A.w, y1 = A.y + A.h / 2, x2 = B.x, y2 = B.y + B.h / 2; const dx = Math.max(28, (x2 - x1) / 2);
      return `M${x1},${y1} C${x1 + dx},${y1} ${x2 - dx},${y2} ${x2},${y2}`;
    }
    const x1 = A.x + A.w / 2, y1 = A.y + A.h, x2 = B.x + B.w / 2, y2 = B.y; const dy = Math.max(22, (y2 - y1) / 2);
    return `M${x1},${y1} C${x1},${y1 + dy} ${x2},${y2 - dy} ${x2},${y2}`;
  }

  function renderCanvas() {
    const flow = flowById(S.flow);
    const W = stage.clientWidth || 900;
    G.mode = W < 640 ? 'v' : 'h';
    const [fw, fh] = G.mode === 'h' ? [Math.round(flow.size.h[0] * XF + 24), flow.size.h[1]] : flow.size.v;
    const pad = 26;
    const s = Math.min(1.15, (W - pad * 2) / fw);
    G.scale = s;
    const ox = Math.max(pad, (W - fw * s) / 2);
    world.style.width = fw + 'px'; world.style.height = fh + 'px';
    const top = G.mode === 'v' ? 62 : pad + 6;
    stage.classList.toggle('v', G.mode === 'v');
    stage.style.minHeight = Math.ceil(fh * s + top + pad + 22) + 'px';
    const oy = G.mode === 'v' ? top : Math.max(top, (stage.clientHeight - fh * s) / 2 - 4);
    world.style.transform = `translate(${ox}px, ${oy}px) scale(${s})`;
    wires.setAttribute('width', fw); wires.setAttribute('height', fh);
    wires.setAttribute('viewBox', `0 0 ${fw} ${fh}`);

    let wh = ''; G.edges = {};
    for (const [a, b, lab, kind] of flow.edges) {
      const d = pathFor(nodeOf(flow, a), nodeOf(flow, b), kind);
      wh += `<path class="wire ${kind === 'tool' ? 'tool' : ''}" d="${d}"/><path class="wire-lit" data-e="${a}>${b}" d="${d}"/>`;
    }
    wires.innerHTML = wh + '<circle class="packet" r="4.5" opacity="0"/>';
    for (const [a, b, lab] of flow.edges) {
      const el = wires.querySelector(`[data-e="${a}>${b}"]`); G.edges[`${a}>${b}`] = el;
      const label = T(lab);
      if (label) {
        const len = el.getTotalLength(); const pt = el.getPointAtLength(len * 0.5);
        const tx = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        tx.setAttribute('class', 'wire-label'); tx.setAttribute('x', pt.x); tx.setAttribute('y', pt.y + 3.5); tx.setAttribute('text-anchor', 'middle');
        tx.setAttribute('stroke', '#0e121a'); tx.setAttribute('stroke-width', '5'); tx.setAttribute('paint-order', 'stroke');
        tx.textContent = label; wires.appendChild(tx);
      }
    }
    nodesEl.innerHTML = flow.nodes.map((n) => {
      const [bg, fg] = KIND[n.k]; const [x, y] = pos(n);
      return `<button class="node ${n.tool ? 'tool' : ''}" data-n="${n.id}" style="left:${x}px;top:${y}px" aria-label="${esc(T(n.t))}">
        <span class="ring"></span><span class="ic" style="background:${bg};color:${fg}">${svgIcon(n.ic)}</span>
        <span class="tx"><span class="tt">${esc(T(n.t))}</span><span class="st">${esc(T(n.s))}</span></span>
        <span class="badge"></span><span class="spin"></span><span class="ms"></span></button>`;
    }).join('');
    G.els = {};
    nodesEl.querySelectorAll('.node').forEach((el) => { G.els[el.dataset.n] = el; el.addEventListener('click', () => selectNode(el.dataset.n)); });
    for (const [id, st] of Object.entries(S.nodeState)) paintNode(id, st.st, st.ms);
    for (const [k, st] of Object.entries(S.edgeState)) paintEdge(k, st);
    if (S.sel && G.els[S.sel]) G.els[S.sel].classList.add('sel');
  }

  function paintNode(id, st, ms) {
    const el = G.els[id]; if (!el) return;
    el.classList.remove('run', 'ok', 'err', 'retry', 'skip');
    if (st) el.classList.add(st);
    el.querySelector('.badge').textContent = st === 'ok' ? '✓' : st === 'err' ? '!' : st === 'retry' ? '↻' : '';
    el.querySelector('.ms').textContent = ms != null && st !== 'run' && st !== 'skip' ? fmtMs(ms) : '';
  }
  function setNode(id, st, ms) { S.nodeState[id] = { st, ms }; paintNode(id, st, ms); }
  function paintEdge(k, st) { const el = G.edges[k]; if (!el) return; el.classList.remove('on', 'ok', 'err', 'go'); if (st) el.classList.add('on', st); }
  function setEdge(a, b, st) { const k = `${a}>${b}`; S.edgeState[k] = st; paintEdge(k, st); }
  function clearCanvas() { S.nodeState = {}; S.edgeState = {}; Object.keys(G.els).forEach((id) => paintNode(id, null)); Object.keys(G.edges).forEach((k) => paintEdge(k, null)); }

  function packet(a, b) {
    const path = G.edges[`${a}>${b}`]; const dot = wires.querySelector('.packet');
    if (RM || !path || !dot) return Promise.resolve();
    const len = path.getTotalLength(); const dur = 300; const t0 = performance.now();
    dot.setAttribute('opacity', '1');
    return new Promise((res) => {
      const step = (now) => {
        const k = Math.min(1, (now - t0) / dur); const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const pt = path.getPointAtLength(len * e); dot.setAttribute('transform', `translate(${pt.x} ${pt.y})`);
        if (k < 1) requestAnimationFrame(step); else { dot.setAttribute('opacity', '0'); res(); }
      };
      requestAnimationFrame(step);
    });
  }
  const dur = (ms) => (RM ? 60 : Math.max(260, Math.min(900, ms * 0.35)));

  /* ---------------------------------------------------------------- vista de una ejecución */
  let current = null; // { rec, steps }
  function showRecord(rec, quiet) {
    const steps = build(rec);
    current = { rec, steps };
    S.view = rec.id;
    clearCanvas();
    const flow = flowById(rec.flow); const ran = new Set();
    for (const s of steps) {
      ran.add(s.n); setNode(s.n, s.st, s.ms); if (s.from) setEdge(s.from, s.n, s.st === 'err' ? 'err' : 'ok');
      for (const k of s.kids || []) { ran.add(k.n); setEdge(s.n, k.n, k.st === 'err' ? 'err' : 'ok'); }
      const byNode = {}; for (const k of s.kids || []) { (byNode[k.n] = byNode[k.n] || []).push(k); }
      for (const [n, ks] of Object.entries(byNode)) setNode(n, ks.some((k) => k.st === 'retry') ? 'retry' : 'ok', ks.reduce((a, k) => a + k.ms, 0));
    }
    for (const n of flow.nodes) if (!ran.has(n.id)) setNode(n.id, 'skip');
    if (!quiet) {
      const failed = steps.find((s) => s.st === 'err') || steps.flatMap((s) => s.kids || []).find((k) => k.st === 'retry') || steps.find((s) => s.st === 'retry');
      selectNode(failed ? failed.n : steps[steps.length - 1].n, true);
    }
    renderViewing(); renderHistory();
  }
  function stepsFor(nodeId) {
    if (!current) return [];
    const out = [];
    for (const s of current.steps) { if (s.n === nodeId) out.push(s); for (const k of s.kids || []) if (k.n === nodeId) out.push(k); }
    return out;
  }
  function renderViewing() {
    const v = $('#viewing');
    if (!current) { v.hidden = true; return; }
    v.hidden = false;
    v.innerHTML = `<span>${t('viewing')} <b>#${current.rec.id}</b> · ${hhmm(current.rec.at, true)}</span><button class="btn sm ghost" aria-label="${t('live')}" title="${t('live')}">✕</button>`;
    v.querySelector('button').onclick = () => { if (S.busy) return; current = null; S.view = null; clearCanvas(); renderViewing(); renderHistory(); renderInspector(); };
  }

  /* ---------------------------------------------------------------- inspector */
  function hl(obj) {
    const s = obj === undefined ? 'null' : JSON.stringify(obj, null, 2);
    return esc(s).replace(/&quot;(?:\\(?:&quot;|.)|[^&\\]|&(?!quot;))*&quot;(\s*:)?|\b(true|false)\b|\bnull\b|-?\b\d+(?:\.\d+)?\b/g, (m, colon, bool) => {
      if (m.startsWith('&quot;')) return colon ? `<span class="k">${m.slice(0, m.length - colon.length)}</span>${colon}` : `<span class="s">${m}</span>`;
      if (bool) return `<span class="b">${m}</span>`;
      if (m === 'null') return '<span class="z">null</span>';
      return `<span class="n">${m}</span>`;
    });
  }
  function selectNode(id, auto) {
    S.sel = id;
    Object.values(G.els).forEach((el) => el.classList.toggle('sel', el.dataset.n === id));
    if (!auto && !current) S.insTab = 'params';
    else if (!auto && S.insTab === 'params' && stepsFor(id).length) S.insTab = 'out';
    renderInspector();
  }
  function renderInspector() {
    const box = $('#inspector'); const flow = flowById(S.flow); const n = S.sel && nodeOf(flow, S.sel);
    if (!n) {
      box.innerHTML = `<div class="card-head"><h2>${t('inspector')}</h2></div><div class="empty"><b>${t('pickNode')}</b>${t('pickNodeSub')}</div>`;
      return;
    }
    const st = S.nodeState[n.id]?.st;
    const ss = !S.busy || ['ok', 'err', 'retry', 'run'].includes(st) ? stepsFor(n.id) : [];
    const [bg, fg] = KIND[n.k];
    const status = st === 'run' ? `<span class="status idle">${t('running')}</span>` : ss.length ? `<span class="status ${ss.some((s) => s.st === 'err') ? 'err' : ss.some((s) => s.st === 'retry') ? 'retry' : 'ok'}">${t('st_' + (ss.some((s) => s.st === 'err') ? 'err' : ss.some((s) => s.st === 'retry') ? 'retry' : 'ok'))}</span>` : `<span class="status idle">${t('st_idle')}</span>`;
    const ms = ss.length && st !== 'run' ? `<span class="meta">${fmtMs(ss.reduce((a, s) => a + s.ms, 0))}</span>` : '';
    let body;
    if (S.insTab === 'params') body = `<pre class="json">${hl(deepT(n.p))}</pre>`;
    else if (!ss.length || st === 'run' && S.insTab === 'out') body = st === 'run' ? `<pre class="json"><span class="cursor"></span></pre>` : `<div class="empty">${t('noRun')}</div>`;
    else {
      const pick = (s) => (S.insTab === 'in' ? s.in : s.out);
      const data = ss.length === 1 ? pick(ss[0]) : ss.map((s, i) => ({ [`#${i + 1}`]: pick(s) }));
      const errs = ss.filter((s) => s.err).map((s) => `<div class="errbox ${s.st === 'retry' ? 'warn' : ''}">${s.st === 'retry' ? '↻ ' : '✕ '}<b>${esc(s.err.status || s.err.code)}</b> · ${esc(s.err.message)}${s.st === 'retry' ? ' → ' + esc(lang === 'es' ? 'reintento automático OK' : 'automatic retry OK') : ''}</div>`).join('');
      body = errs + `<pre class="json">${hl(data)}</pre>`;
    }
    box.innerHTML = `<div class="card-head"><div class="insp-node"><span class="ic" style="background:${bg};color:${fg}">${svgIcon(n.ic)}</span><div><b>${esc(T(n.t))}</b><small>${esc(T(n.s))}</small></div></div>${ms}${status}</div>
      <div class="subtabs" role="tablist">${['in', 'out', 'params'].map((k) => `<button role="tab" data-tab="${k}" class="${S.insTab === k ? 'on' : ''}">${t({ in: 'input', out: 'output', params: 'params' }[k])}</button>`).join('')}</div>${body}`;
    box.querySelectorAll('[data-tab]').forEach((b) => (b.onclick = () => { S.insTab = b.dataset.tab; renderInspector(); }));
  }

  /* ---------------------------------------------------------------- historial */
  function renderHistory() {
    const box = $('#history');
    const list = S.runs.filter((r) => r.flow === S.flow).filter((r) => S.filter === 'all' || (S.filter === 'ok' ? r.st !== 'err' : r.st === 'err'));
    const fresh = box.dataset.fresh; box.dataset.fresh = '';
    box.innerHTML = `<div class="card-head"><h2>${t('history')}</h2><div class="filters">${['all', 'ok', 'err'].map((f) => `<button data-f="${f}" class="${S.filter === f ? 'on' : ''}">${t({ all: 'all', ok: 'fOk', err: 'fErr' }[f])}</button>`).join('')}</div></div>
      ${list.length ? `<ul class="runs">${list.map((r) => {
        const steps = build(r); const ms = totalMs(steps);
        const extra = [hhmm(r.at, true), fmtMs(ms), r.retryOf ? `${t('retriedOf')} #${r.retryOf}` : '', r.retried ? t('retried') : ''].filter(Boolean).map((x) => `<span>${esc(x)}</span>`).join('');
        return `<li class="run ${S.view === r.id ? 'sel' : ''} ${String(r.id) === fresh ? 'new' : ''}" data-id="${r.id}" tabindex="0">
          <span class="sd ${r.st}"></span><span class="rt"><b>#${r.id}</b>${esc(label(r))}</span>
          <span class="rm">${extra}</span>
          <span class="ra"><span class="status ${r.st}">${t('st_' + r.st)}</span>${r.st === 'err' && !r.retried ? `<button class="btn sm" data-retry="${r.id}">${t('retryBtn')}</button>` : ''}</span></li>`;
      }).join('')}</ul>` : `<div class="empty">${t('noRuns')}</div>`}`;
    box.querySelectorAll('[data-f]').forEach((b) => (b.onclick = () => { S.filter = b.dataset.f; renderHistory(); }));
    box.querySelectorAll('.run').forEach((li) => {
      const open = () => { if (S.busy) return toast(t('busy')); showRecord(S.runs.find((r) => r.id === +li.dataset.id)); };
      li.addEventListener('click', (e) => { if (e.target.closest('[data-retry]')) return; open(); });
      li.addEventListener('keydown', (e) => { if (e.key === 'Enter') open(); });
    });
    box.querySelectorAll('[data-retry]').forEach((b) => (b.onclick = () => retry(+b.dataset.retry)));
    renderKpis();
  }
  function renderKpis() {
    const runs = S.runs.filter((r) => r.flow === S.flow);
    const ok = runs.filter((r) => r.st !== 'err').length;
    const avg = runs.length ? runs.reduce((a, r) => a + totalMs(build(r)), 0) / runs.length : 0;
    $('#kpis').innerHTML = `<div class="kpi"><b>${runs.length}</b><span>${t('kRuns')}</span></div><div class="kpi"><b>${runs.length ? Math.round((ok / runs.length) * 100) : 0} %</b><span>${t('kOk')}</span></div><div class="kpi"><b>${fmtMs(Math.round(avg))}</b><span>${t('kAvg')}</span></div>`;
  }

  /* ---------------------------------------------------------------- ejecución animada */
  async function execute(rec, hooks = {}) {
    S.busy = true; setBusy();
    const steps = build(rec); rec.st = statusOf(steps);
    current = { rec, steps }; S.view = rec.id;
    clearCanvas(); renderViewing();
    const flow = flowById(rec.flow); const ran = new Set();
    for (const s of steps) {
      if (s.from) { setEdge(s.from, s.n, 'go'); await packet(s.from, s.n); }
      ran.add(s.n); setNode(s.n, 'run'); S.insTab = 'in'; selectNode(s.n, true);
      if (s.kids) {
        await wait(dur(200));
        const acc = {};
        for (const k of s.kids) {
          ran.add(k.n); setEdge(s.n, k.n, 'go'); await packet(s.n, k.n);
          setNode(k.n, 'run');
          await wait(dur(k.ms));
          if (k.st === 'retry') { setNode(k.n, 'err', k.ms); toast(`↻ ${k.err.status} · ${k.err.message}`); await wait(RM ? 60 : 900); setNode(k.n, 'run'); await wait(dur(600)); }
          acc[k.n] = (acc[k.n] || []).concat(k);
          setNode(k.n, acc[k.n].some((x) => x.st === 'retry') ? 'retry' : 'ok', acc[k.n].reduce((a, x) => a + x.ms, 0));
          setEdge(s.n, k.n, 'ok');
        }
      } else {
        await wait(dur(s.ms));
      }
      if (s.st === 'retry') {
        setNode(s.n, 'err', s.ms); toast(`↻ ${s.err.status} · ${s.err.message}`); await wait(RM ? 60 : 1100); setNode(s.n, 'run'); await wait(dur(500));
      }
      setNode(s.n, s.st, s.ms); if (s.from) setEdge(s.from, s.n, s.st === 'err' ? 'err' : 'ok');
      S.insTab = s.st === 'err' ? 'in' : 'out'; selectNode(s.n, true);
      if (hooks.after) await hooks.after(s);
      if (s.st === 'err') break;
    }
    for (const n of flow.nodes) if (!ran.has(n.id)) setNode(n.id, 'skip');
    S.runs.unshift(rec); $('#history').dataset.fresh = rec.id; save();
    S.busy = false; setBusy(); renderHead(); renderHistory();
    if (hooks.done) hooks.done(rec);
    return rec;
  }
  function newRec(flow, scen, prm) { const rec = { id: S.nextId++, flow, scen, prm, at: Date.now() }; return rec; }
  function setBusy() {
    const b = $('#runTest'); b.disabled = S.busy; b.textContent = S.busy ? t('running') : t('run');
    document.querySelectorAll('.event, .chip, [data-proc], #askBtn, .send').forEach((x) => (x.disabled = S.busy));
  }

  function retry(id) {
    if (S.busy) return toast(t('busy'));
    const old = S.runs.find((r) => r.id === id); if (!old) return;
    old.retried = true;
    const prm = { ...old.prm }; delete prm.fail;
    let scen = old.scen;
    if (old.flow === 'sync') { scen = 'order'; prm.retry = true; prm.before = { ...S.stock[prm.p] }; }
    const rec = newRec(old.flow, scen, prm); rec.retryOf = id;
    toast(`${t('toastRetry')} · #${id}`);
    if (old.flow === 'sync') return runSync(rec);
    if (old.flow === 'preguntas') return execute(rec, { done: () => {} });
    return execute(rec);
  }

  /* ---------------------------------------------------------------- panel: chat */
  function chatChips() {
    const last = [...S.chat].reverse().find((m) => m.who === 'b');
    const usedAudio = S.chat.some((m) => m.chip === 'c_audio');
    const st = last ? last.intent : null;
    const map = { null: ['c_search', 'c_audio'], search: ['c_avail', usedAudio ? null : 'c_audio'], faq: ['c_avail'], avail: ['c_book'], book: ['c_name'], name: ['c_search'], generic: ['c_search', 'c_avail'] };
    return (map[st] || map.null).filter(Boolean);
  }
  function renderChat() {
    const panel = $('#panel');
    panel.innerHTML = `<div class="phone">
      <div class="chat-head"><span class="avatar">${svgIcon('home')}</span><div><b>${t('chatTitle')}</b><small>${t('chatSub')}</small></div><span class="wa">${t('chatWa').replace('\n', '<br>')}</span></div>
      <div class="msgs" id="msgs"></div>
      <div class="chips" id="chips"></div>
      <form class="composer" id="composer"><input id="msgIn" autocomplete="off" placeholder="${t('placeholder')}" aria-label="${t('placeholder')}"><button class="send" aria-label="Enviar">${svgIcon('send')}</button></form></div>`;
    const msgs = $('#msgs');
    if (!S.chat.length) msgs.innerHTML = `<div class="chat-empty">${t('chatEmpty')}</div>`;
    else msgs.innerHTML = `<div class="day">${t('today')}</div>` + S.chat.map(msgHtml).join('');
    msgs.scrollTop = msgs.scrollHeight;
    $('#chips').innerHTML = chatChips().map((c) => `<button class="chip" data-chip="${c}">${CHIPS[c].audio ? '🎙 ' + (lang === 'es' ? 'Audio · 0:08' : 'Voice note · 0:08') : esc(T(CHIPS[c].text))}</button>`).join('');
    $('#chips').querySelectorAll('[data-chip]').forEach((b) => (b.onclick = () => sendChat({ chip: b.dataset.chip })));
    $('#composer').onsubmit = (e) => { e.preventDefault(); const v = $('#msgIn').value.trim(); if (!v) return; $('#msgIn').value = ''; sendChat({ text: v }); };
    setBusy();
  }
  function msgHtml(m) {
    const time = `<time>${hhmm(m.at)}</time>`;
    if (m.who === 'u') {
      const chip = m.chip && CHIPS[m.chip];
      if (chip && chip.audio) return `<div class="msg u audio"><span class="play">▶</span><span class="wave"></span><span style="font-size:11px">0:08</span>${time}</div>`;
      return `<div class="msg u">${esc(chip ? T(chip.text) : m.text)}${time}</div>`;
    }
    return `<div class="msg b">${m.audioNote ? `<span class="tag">${t('audioTag')}: “${esc(T(CHIPS.c_audio.text))}”</span>` : ''}${esc(T(REPLY[m.intent](m)))}${time}</div>`;
  }
  async function typeInto(el, text) {
    if (RM) { el.firstChild.textContent = text; return; }
    const node = el.firstChild; el.classList.add('cursor');
    for (let i = 0; i <= text.length; i += 3) { node.textContent = text.slice(0, i); if (i % 30 === 0) el.parentElement && (el.parentElement.scrollTop = el.parentElement.scrollHeight); await wait(14); }
    node.textContent = text; el.classList.remove('cursor');
  }
  async function sendChat({ chip, text }) {
    if (S.busy) return toast(t('busy'));
    const intent = chip ? CHIPS[chip].intent : classify(text);
    const nameM = text && text.match(/(?:me llamo|soy|my name is|i'?m)\s+([A-Za-zÁÉÍÓÚáéíóúñÑ]+)/i);
    const prm = { intent, turn: S.chat.filter((m) => m.who === 'u').length, contact: 'Laura' };
    if (chip) prm.chip = chip; else prm.text = text;
    if (chip === 'c_name') prm.name = 'Laura';
    if (nameM) prm.name = nameM[1][0].toUpperCase() + nameM[1].slice(1);
    const um = { who: 'u', at: Date.now(), ...(chip ? { chip } : { text }) };
    S.chat.push(um); save(); renderChat();
    const msgs = $('#msgs');
    const typing = document.createElement('div'); typing.className = 'typing'; typing.innerHTML = '<i></i><i></i><i></i>';
    const rec = newRec('agente', 'msg', prm);
    await execute(rec, {
      after: async (s) => {
        if (s.n === 'lead') { msgs.appendChild(typing); msgs.scrollTop = msgs.scrollHeight; }
        if (s.n === 'send') {
          typing.remove();
          const bm = { who: 'b', at: Date.now(), intent, name: prm.name, audioNote: !!(chip && CHIPS[chip].audio) };
          S.chat.push(bm); save();
          const div = document.createElement('div'); div.className = 'msg b';
          div.innerHTML = (bm.audioNote ? `<span class="tag">${t('audioTag')}: “${esc(T(CHIPS.c_audio.text))}”</span>` : '') + `<span class="txt"></span><time>${hhmm(bm.at)}</time>`;
          const holder = div.querySelector('.txt'); holder.appendChild(document.createTextNode(''));
          msgs.appendChild(div); msgs.scrollTop = msgs.scrollHeight;
          await typeInto(holder, T(REPLY[intent](bm)));
          msgs.scrollTop = msgs.scrollHeight;
        }
      },
    });
    renderChat();
  }

  /* ---------------------------------------------------------------- panel: sync */
  function renderSync() {
    const panel = $('#panel');
    const evs = [['order', 'cart', 'ml'], ['stock', 'box', 'ml'], ['rate', 'clock', 'tn'], ['down', 'down', 'human']];
    const off = S.stock.some((s) => s.ml !== s.erp || s.erp !== s.tn);
    panel.innerHTML = `<div class="side-card">
      <div class="side-sec"><h3>${t('events')}</h3><div class="events">${evs.map(([k, ic, kind]) => `<button class="event" data-ev="${k}"><span class="ic" style="background:${KIND[kind][0]};color:${KIND[kind][1]}">${svgIcon(ic)}</span><span><b>${t('ev_' + k)}</b><small>${t('ev_' + k + '_s')}</small></span></button>`).join('')}</div></div>
      <div class="side-sec grow"><h3>${t('stockTitle')} <span class="sync-state ${off ? 'off' : 'ok'}" id="syncState">${off ? t('desynced') : t('synced')}</span></h3>
      <table class="stock"><thead><tr><th>${t('colProd')}</th><th>ML</th><th>ERP</th><th>TN</th></tr></thead><tbody>
      ${PRODUCTS.map((p, i) => { const s = S.stock[i]; const bad = s.ml !== s.erp || s.erp !== s.tn; return `<tr><td>${esc(T(p.name))}<small>${p.sku}</small></td>${['ml', 'erp', 'tn'].map((c) => `<td><span class="cell ${bad && s[c] !== s.ml ? 'off' : ''}" data-c="${i}-${c}">${s[c]}</span></td>`).join('')}</tr>`; }).join('')}
      </tbody></table></div></div>`;
    panel.querySelectorAll('[data-ev]').forEach((b) => (b.onclick = () => fireSync(b.dataset.ev)));
    setBusy();
  }
  function flashStock(i, c, v) {
    S.stock[i][c] = v; save();
    if (S.flow !== 'sync') return;
    const el = document.querySelector(`[data-c="${i}-${c}"]`); if (!el) return;
    el.textContent = v; el.classList.add('flash'); setTimeout(() => { el.classList.remove('flash'); if (S.flow === 'sync') renderSync(); }, 650);
  }
  function fireSync(kind) {
    if (S.busy) return toast(t('busy'));
    const idx = S.rr++ % 4; const p = [0, 2, 1, 3][idx];
    const before = { ...S.stock[p] };
    const prm = { p, before };
    if (kind === 'stock') prm.newStock = Math.max(0, before.ml + (S.rr % 2 ? 6 : -3));
    else { prm.q = before.ml > 1 && S.rr % 2 ? 2 : 1; prm.oid = 2000010418300000 + S.nextId * 37; }
    const rec = newRec('sync', kind, prm);
    if (kind === 'stock') flashStock(p, 'ml', prm.newStock); else flashStock(p, 'ml', Math.max(0, before.ml - prm.q));
    return runSync(rec);
  }
  function runSync(rec) {
    const p = rec.prm.p;
    return execute(rec, {
      after: async (s) => {
        if ((s.n === 'erpDown' || s.n === 'erpItem') && s.st !== 'err') flashStock(p, 'erp', s.out.stock_after);
        if (s.n === 'tn') flashStock(p, 'tn', s.out.stock);
      },
      done: () => { setTimeout(() => { if (S.flow === 'sync') renderSync(); }, 700); },
    });
  }

  /* ---------------------------------------------------------------- panel: preguntas */
  function renderQs() {
    const panel = $('#panel');
    const stLabel = { pend: ['pend', t('pend')], ok: ['ok', t('answeredAi')], human: ['human', t('toHuman')], err: ['err', t('failed')] };
    panel.innerHTML = `<div class="side-card">
      <div class="side-sec"><h3>${t('askTitle')}</h3><form class="ask" id="ask">
        <select id="askP" aria-label="${t('product')}">${PRODUCTS.map((p, i) => `<option value="${i}">${esc(T(p.name))}</option>`).join('')}</select>
        <div class="ask-row"><input id="askT" placeholder="${t('askPh')}" aria-label="${t('askPh')}" autocomplete="off"><button class="btn primary" id="askBtn">${t('ask')}</button></div></form></div>
      <div class="side-sec grow"><h3>${t('questions')}</h3><div class="qs" id="qs">${S.qs.map((q) => {
        const d = qData(q.key); const pr = PRODUCTS[d.p]; const [cls, lab] = stLabel[q.st];
        const ans = q.st === 'ok' ? `<div class="q-ans" data-ans="${q.key}">${esc(d.ans ? T(d.ans) : T(customAnswer(T(d.text), d.p)))}</div>` : q.st === 'human' ? `<div class="q-ans human">${t('humanNote')}</div>` : '';
        return `<div class="q"><div class="q-top"><span class="q-prod">${esc(T(pr.name))}</span><span>${t('buyer')} ••••</span></div><div class="q-text">${esc(T(d.text))}</div>${ans}
          <div class="q-foot"><span class="q-st ${cls}">● ${lab}</span>${q.st === 'pend' ? `<button class="btn sm primary" data-proc="${q.key}">${t('process')}</button>` : ''}</div></div>`;
      }).join('')}</div></div></div>`;
    panel.querySelectorAll('[data-proc]').forEach((b) => (b.onclick = () => processQ(b.dataset.proc)));
    $('#ask').onsubmit = (e) => {
      e.preventDefault(); if (S.busy) return toast(t('busy'));
      const text = $('#askT').value.trim(); if (!text) return $('#askT').focus();
      const p = +$('#askP').value;
      const q = { key: 'c' + Date.now().toString(36), p, text, kind: HUMAN_RX.test(text) ? 'human' : 'ok', st: 'pend' };
      S.qs.unshift(q); save(); renderQs(); processQ(q.key);
    };
    setBusy();
  }
  async function processQ(key) {
    if (S.busy) return toast(t('busy'));
    const q = S.qs.find((x) => x.key === key); const d = qData(key);
    if (!q || !d) return;
    const rec = newRec('preguntas', 'q', { key, qid: 13100452400 + S.nextId });
    await execute(rec, {
      after: async (s) => {
        if (s.n === 'answer' || s.n === 'human') {
          q.st = s.n === 'answer' ? 'ok' : 'human'; save();
          if (S.flow !== 'preguntas') return;
          renderQs(); setBusy();
          const el = document.querySelector(`[data-ans="${key}"]`);
          if (el) { const txt = el.textContent; el.textContent = ''; const sp = document.createElement('span'); sp.appendChild(document.createTextNode('')); el.appendChild(sp); await typeInto(sp, txt); }
        }
      },
    });
    if (S.flow === 'preguntas') renderQs();
  }

  /* ---------------------------------------------------------------- ensamblado */
  function renderPanel() { ({ agente: renderChat, sync: renderSync, preguntas: renderQs })[S.flow](); }
  function renderHead() {
    const flow = flowById(S.flow);
    $('#flowName').innerHTML = `${esc(T(flow.name))} <span class="pill">${t('active')}</span>`;
    $('#flowDesc').textContent = `${T(flow.client)} · ${T(flow.desc)}`;
    $('#legend').innerHTML = [['var(--accent)', 'legendRun'], ['var(--ok)', 'legendOk'], ['var(--warn)', 'legendRetry'], ['var(--err)', 'legendErr']].map(([c, k]) => `<span><i style="background:${c}"></i>${t(k)}</span>`).join('') + (flow.id === 'agente' ? `<span><i style="background:none;border:1.5px dashed #6c6aa8"></i>${t('legendTool')}</span>` : '');
    $('#tabs').innerHTML = FLOWS.map((f) => `<button class="tab ${f.id === S.flow ? 'on' : ''}" role="tab" aria-selected="${f.id === S.flow}" data-flow="${f.id}"><span class="dot"></span>${esc(T(f.short))} <small>${S.runs.filter((r) => r.flow === f.id).length}</small></button>`).join('');
    $('#tabs').querySelectorAll('[data-flow]').forEach((b) => (b.onclick = () => switchFlow(b.dataset.flow)));
  }
  function switchFlow(id) {
    if (S.busy) return toast(t('busy'));
    if (id === S.flow) return;
    S.flow = id; S.sel = null; current = null; S.view = null; S.nodeState = {}; S.edgeState = {}; S.filter = 'all'; save();
    renderAll();
    const last = S.runs.find((r) => r.flow === id); if (last) showRecord(last, true);
    renderInspector();
  }
  function renderStatic() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((el) => (el.textContent = t(el.dataset.t)));
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
  }
  function renderAll() { renderStatic(); renderHead(); renderCanvas(); renderPanel(); renderViewing(); renderInspector(); renderHistory(); setBusy(); }

  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }

  document.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => {
    if (S.busy) return toast(t('busy'));
    lang = b.dataset.lang; const u = new URL(location.href);
    if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
    history.replaceState(null, '', u); renderAll(); if (current) showRecord(current.rec, true); renderInspector();
  }));
  $('#reset').onclick = () => { Object.keys(localStorage).filter((k) => k.startsWith(PFX)).forEach((k) => localStorage.removeItem(k)); toast(t('toastReset')); setTimeout(() => location.reload(), 300); };
  $('#runTest').onclick = () => {
    if (S.busy) return;
    if (S.flow === 'agente') return sendChat({ chip: chatChips()[0] });
    if (S.flow === 'sync') return fireSync('order');
    const pend = S.qs.find((q) => q.st === 'pend');
    if (pend) return processQ(pend.key);
    const q = { key: 'c' + Date.now().toString(36), p: 0, text: T(L('¿Tienen stock para envío inmediato?', 'Do you have stock for immediate shipping?')), kind: 'ok', st: 'pend' };
    S.qs.unshift(q); save(); renderQs(); processQ(q.key);
  };

  let rw = 0, rh = 0;
  new ResizeObserver(() => { const w = stage.clientWidth, h = stage.clientHeight; if (Math.abs(w - rw) > 2 || Math.abs(h - rh) > 2) { rw = w; rh = h; renderCanvas(); } }).observe(stage);

  renderAll();
  const last = S.runs.find((r) => r.flow === S.flow);
  if (last) showRecord(last);
})();
