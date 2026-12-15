'use strict';
(() => {
/* ═══ Base ═══════════════════════════════════════════════════ */
const qs = new URLSearchParams(location.search);
const LANG = qs.get('lang') === 'en' ? 'en' : 'es';
document.documentElement.lang = LANG === 'en' ? 'en' : 'es-AR';
const PFX = 'demo-pidda-';
const store = {
  get(k) { try { return JSON.parse(localStorage.getItem(PFX + k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch (e) { /* */ } },
  clear() { try { Object.keys(localStorage).filter(k => k.startsWith(PFX)).forEach(k => localStorage.removeItem(k)); } catch (e) { /* */ } },
};
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const t = (es, en) => (LANG === 'en' ? en : es);
const L = o => (o == null ? '' : typeof o === 'string' ? o : LANG === 'en' ? o.en : o.es);
const money = v => new Intl.NumberFormat(LANG === 'en' ? 'en-US' : 'es-AR', { style: 'currency', currency: 'ARS', maximumFractionDigits: 0 }).format(v);
const uid = p => p + '_' + Math.random().toString(36).slice(2, 8);
const ago = ts => { const m = Math.max(0, Math.round((Date.now() - ts) / 60000)); return m < 1 ? t('recién', 'just now') : m < 60 ? `${m} min` : `${Math.floor(m / 60)} h`; };
const clock = ts => new Date(ts).toLocaleTimeString(LANG === 'en' ? 'en-US' : 'es-AR', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
const WA_NUMBER = '5491100000000';

/* ═══ Íconos ═════════════════════════════════════════════════ */
const I = {
  plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6 6 18"/>', search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>', phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  store: '<path d="M4 9 5.5 4h13L20 9M4 9v11h16V9M4 9h16M9 20v-6h6v6"/>', shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>',
  bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 20a2 2 0 0 0 4 0"/>', mute: '<path d="M6 16V11a6 6 0 0 1 9.5-4.9M18 11v5l2 2H8"/><path d="M3 3l18 18"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>', split: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M10 4v16"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', pin: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  send: '<path d="m4 12 16-8-6 16-2-7z"/>', check: '<path d="m5 12 5 5L20 7"/>', grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>', back: '<path d="m15 6-6 6 6 6"/>', flag: '<path d="M5 21V4h11l-2 4 2 4H5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  bolt: '<path d="M13 3 4 14h7l-1 7 9-11h-7z"/>', moto: '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M6 17h6l3-6h3M9 8h3l3 3"/>',
};
const ic = (n, s = 16, sw = 2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const pLogo = s => `<svg width="${s}" height="${s}" viewBox="0 0 32 32" aria-hidden="true"><rect width="32" height="32" rx="9" fill="#ea580c"/><path d="M11 24V9h6a5 5 0 0 1 0 10h-6" stroke="#fff" stroke-width="3.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const stLogo = s => `<svg width="${s}" height="${s}" viewBox="0 0 60 60" aria-hidden="true"><path d="M30 8c6 9 15 13 15 25a15 15 0 0 1-30 0c0-7 4-11 7-14 0 5 2 8 5 9-1-8 1-14 3-20z" fill="#ff8a3d"/><path d="M30 26c3 4 7 7 7 12a7 7 0 0 1-14 0c0-4 3-7 7-12z" fill="#ffd8a8"/><text x="30" y="56" text-anchor="middle" font-family="Space Grotesk,Inter,sans-serif" font-weight="700" font-size="9" fill="#fff" letter-spacing="1">B&amp;M</text></svg>`;

/* ═══ Ilustraciones de comida (SVG propios) ═════════════════ */
const FOOD = {
  burger: ['#ffe8d1', '<ellipse cx="50" cy="78" rx="34" ry="5" fill="#000" opacity=".08"/><path d="M18 66h64a6 6 0 0 1-6 9H24a6 6 0 0 1-6-9z" fill="#d98b3a"/><rect x="16" y="54" width="68" height="11" rx="5.5" fill="#6b3a1e"/><path d="M15 54 50 50l35 4-8 7-9-4-9 5-9-5-9 5-9-5-10 4z" fill="#ffc533"/><path d="M14 49c6 4 10-3 16 1s10-3 16 1 10-3 16 1 10-3 16 1l-2 4H16z" fill="#4caf50"/><path d="M16 46c0-16 15-24 34-24s34 8 34 24z" fill="#e89a45"/><g fill="#fff3d6"><ellipse cx="38" cy="32" rx="2.2" ry="1.3"/><ellipse cx="52" cy="28" rx="2.2" ry="1.3"/><ellipse cx="62" cy="35" rx="2.2" ry="1.3"/><ellipse cx="45" cy="39" rx="2.2" ry="1.3"/></g>'],
  pizza: ['#ffe5dc', '<circle cx="50" cy="52" r="34" fill="#e2a14e"/><circle cx="50" cy="52" r="28" fill="#d9442b"/><circle cx="50" cy="52" r="26" fill="#ffd56b"/><g fill="#c9302c"><circle cx="40" cy="42" r="5"/><circle cx="60" cy="45" r="5"/><circle cx="47" cy="62" r="5"/><circle cx="64" cy="62" r="4.5"/><circle cx="35" cy="58" r="4"/></g><g fill="#3f8f3a"><ellipse cx="53" cy="36" rx="3" ry="1.6"/><ellipse cx="32" cy="49" rx="3" ry="1.6"/></g><path d="M50 52 50 18M50 52 80 64M50 52 22 70" stroke="#e2a14e" stroke-width="1.5" opacity=".7"/>'],
  empanada: ['#fff0cf', '<ellipse cx="50" cy="74" rx="34" ry="5" fill="#000" opacity=".08"/><path d="M14 66a36 36 0 0 1 72 0z" fill="#e7a24a"/><path d="M14 66a36 36 0 0 1 72 0" fill="none" stroke="#c77b25" stroke-width="7" stroke-dasharray="5 4" stroke-linecap="round"/><path d="M28 52c8-10 36-10 44 0" stroke="#f3c77d" stroke-width="3" fill="none" stroke-linecap="round"/>'],
  fries: ['#fff1d6', '<g fill="#ffcf4a" stroke="#e7a92b" stroke-width="1"><rect x="30" y="18" width="7" height="38" rx="2" transform="rotate(-8 33 37)"/><rect x="40" y="14" width="7" height="40" rx="2"/><rect x="50" y="16" width="7" height="40" rx="2" transform="rotate(6 53 36)"/><rect x="59" y="20" width="7" height="36" rx="2" transform="rotate(12 62 38)"/></g><path d="M26 44h48l-6 38H32z" fill="#e5383b"/><path d="M26 44h48l-2 8H28z" fill="#c1121f"/><circle cx="50" cy="64" r="7" fill="#fff" opacity=".9"/><path d="M47 64h6M50 61v6" stroke="#e5383b" stroke-width="2"/><path d="M30 40c6-6 12 2 18-3s14 2 22-2" stroke="#ffb703" stroke-width="5" fill="none" stroke-linecap="round"/>'],
  soda: ['#e4f2ff', '<path d="M60 10 54 30" stroke="#ef476f" stroke-width="3.5" stroke-linecap="round"/><path d="M32 30h36l-4 52H36z" fill="#8c1c13"/><path d="M33 40h34l-1 14H34z" fill="#fff" opacity=".92"/><path d="M38 47h24" stroke="#8c1c13" stroke-width="3" stroke-linecap="round"/><rect x="30" y="26" width="40" height="6" rx="2" fill="#bcd4e6"/><g fill="#fff" opacity=".5"><circle cx="42" cy="66" r="2"/><circle cx="56" cy="72" r="1.6"/><circle cx="50" cy="62" r="1.3"/></g>'],
  water: ['#e3f6ff', '<rect x="43" y="12" width="14" height="8" rx="2" fill="#1d70b8"/><path d="M41 22h18l4 10v46a6 6 0 0 1-6 6H43a6 6 0 0 1-6-6V32z" fill="#a8dcff" opacity=".9"/><path d="M37 46h26v16H37z" fill="#1d70b8"/><path d="M44 54h12" stroke="#fff" stroke-width="2.5" stroke-linecap="round"/><path d="M45 30v12" stroke="#fff" stroke-width="3" opacity=".6" stroke-linecap="round"/>'],
  beer: ['#fff3d1', '<path d="M30 30h36l-3 52H33z" fill="#f4a31d"/><path d="M66 40h6a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-7" fill="none" stroke="#d9d4cc" stroke-width="5"/><path d="M28 30c0-8 6-12 12-10 3-6 14-6 17 0 7-2 12 3 11 10z" fill="#fffdf5" stroke="#efe6d2" stroke-width="1.5"/><g fill="#fff" opacity=".55"><circle cx="40" cy="52" r="2"/><circle cx="52" cy="62" r="1.6"/><circle cx="46" cy="72" r="1.4"/><circle cx="56" cy="46" r="1.3"/></g>'],
  flan: ['#fdf0dd', '<ellipse cx="50" cy="76" rx="36" ry="7" fill="#e9ecef"/><path d="M28 72 34 38h32l6 34z" fill="#f6c453"/><path d="M34 38h32l1 6c-6 3-9-2-14 2s-10-3-15 1z" fill="#8a4b14"/><ellipse cx="50" cy="38" rx="16" ry="3.5" fill="#a0581a"/><path d="M60 26c5 2 8 7 6 11H54c-2-5 1-10 6-11z" fill="#7b3f12"/><path d="M60 30c2 1 3 3 3 5" stroke="#b5733a" stroke-width="2" fill="none" stroke-linecap="round"/>'],
  brownie: ['#f6e7dc', '<ellipse cx="50" cy="78" rx="36" ry="6" fill="#e9ecef"/><path d="M22 52 50 42l28 10v18L50 80 22 70z" fill="#5a2e17"/><path d="M22 52 50 42l28 10-28 10z" fill="#7a4124"/><circle cx="52" cy="40" r="14" fill="#fff7e8"/><path d="M38 42c3 4 8 5 14 4s10-3 13-6" fill="#fff7e8"/><circle cx="56" cy="34" r="3" fill="#e63946"/><path d="M42 46c2 6 1 9-1 12M60 48c1 4 3 6 5 7" stroke="#7a4124" stroke-width="3" stroke-linecap="round" fill="none" opacity=".7"/>'],
};
const food = (k, s = 84) => { const f = FOOD[k] || FOOD.burger; return `<svg width="${s}" height="${s}" viewBox="0 0 100 100" aria-hidden="true">${f[1]}</svg>`; };
const foodBg = k => (FOOD[k] || FOOD.burger)[0];

/* ═══ Datos ═════════════════════════════════════════════════ */
function seed() {
  const cats = [
    { id: 'c_burg', name: { es: 'Hamburguesas', en: 'Burgers' } }, { id: 'c_pizza', name: { es: 'Pizzas', en: 'Pizzas' } },
    { id: 'c_emp', name: { es: 'Empanadas', en: 'Empanadas' } }, { id: 'c_share', name: { es: 'Para compartir', en: 'To share' } },
    { id: 'c_drink', name: { es: 'Bebidas', en: 'Drinks' } }, { id: 'c_dess', name: { es: 'Postres', en: 'Desserts' } },
  ];
  const SIZE = { name: { es: 'Tamaño', en: 'Size' }, opts: [{ n: { es: 'Simple', en: 'Single' }, p: 0 }, { n: { es: 'Doble', en: 'Double' }, p: 2500 }, { n: { es: 'Triple', en: 'Triple' }, p: 4500 }] };
  const BEXTRAS = [{ n: { es: 'Cheddar extra', en: 'Extra cheddar' }, p: 900 }, { n: { es: 'Panceta crocante', en: 'Crispy bacon' }, p: 1200 }, { n: { es: 'Huevo frito', en: 'Fried egg' }, p: 700 }, { n: { es: 'Papas fritas', en: 'Side of fries' }, p: 2500 }];
  const PSIZE = { name: { es: 'Tamaño', en: 'Size' }, opts: [{ n: { es: 'Chica · 4 porciones', en: 'Small · 4 slices' }, p: 0 }, { n: { es: 'Grande · 8 porciones', en: 'Large · 8 slices' }, p: 4500 }] };
  const QTY = { name: { es: 'Cantidad', en: 'Quantity' }, opts: [{ n: { es: 'Unidad', en: 'One' }, p: 0 }, { n: { es: 'Media docena', en: 'Half dozen' }, p: 6900 }, { n: { es: 'Docena', en: 'Dozen' }, p: 14900 }] };
  const P = (cat, img, es, en, des, den, price, o = {}) => ({ id: uid('p'), cat, img, name: { es, en }, desc: { es: des, en: den }, price, variants: o.v || [], extras: o.x || [], paused: !!o.paused, tag: o.tag || null });
  const prods = [
    P('c_burg', 'burger', 'Brasa clásica', 'Brasa classic', 'Medallón de 180 g, cheddar, lechuga, tomate y salsa de la casa.', '180 g patty, cheddar, lettuce, tomato and house sauce.', 9500, { v: [SIZE], x: BEXTRAS, tag: { es: 'Más pedida', en: 'Best seller' } }),
    P('c_burg', 'burger', 'Ahumada', 'Smoky', 'Panceta, cebolla caramelizada, provoleta y barbacoa.', 'Bacon, caramelized onion, provolone and BBQ sauce.', 10800, { v: [SIZE], x: BEXTRAS }),
    P('c_burg', 'burger', 'Veggie de lentejas', 'Lentil veggie', 'Medallón de lentejas, palta, rúcula y mayo de ajo.', 'Lentil patty, avocado, arugula and garlic mayo.', 9200, { v: [SIZE], x: BEXTRAS.slice(0, 1).concat(BEXTRAS.slice(2)) }),
    P('c_pizza', 'pizza', 'Muzzarella', 'Mozzarella', 'Salsa de tomate, muzzarella y aceitunas.', 'Tomato sauce, mozzarella and olives.', 11500, { v: [PSIZE], x: [{ n: { es: 'Doble muzza', en: 'Double cheese' }, p: 2200 }, { n: { es: 'Jamón cocido', en: 'Ham' }, p: 1800 }] }),
    P('c_pizza', 'pizza', 'Fugazzeta rellena', 'Stuffed fugazzeta', 'Rellena de muzzarella, con cebolla y orégano.', 'Stuffed with mozzarella, topped with onion and oregano.', 14200, { v: [PSIZE], tag: { es: 'De la casa', en: 'House special' } }),
    P('c_pizza', 'pizza', 'Napolitana', 'Napolitana', 'Muzzarella, rodajas de tomate, ajo y albahaca.', 'Mozzarella, tomato slices, garlic and basil.', 13400, { v: [PSIZE] }),
    P('c_emp', 'empanada', 'Carne cortada a cuchillo', 'Hand-cut beef', 'Al horno, con huevo y aceitunas.', 'Baked, with egg and olives.', 1600, { v: [QTY] }),
    P('c_emp', 'empanada', 'Jamón y queso', 'Ham & cheese', 'Al horno.', 'Baked.', 1500, { v: [QTY] }),
    P('c_emp', 'empanada', 'Humita', 'Creamed corn', 'Choclo cremoso y queso.', 'Creamy corn and cheese.', 1500, { v: [QTY], paused: true }),
    P('c_share', 'fries', 'Papas cheddar y panceta', 'Cheddar bacon fries', 'Porción grande para dos.', 'Large portion for two.', 7200, { x: [{ n: { es: 'Verdeo', en: 'Scallions' }, p: 400 }] }),
    P('c_share', 'fries', 'Papas rústicas', 'Rustic fries', 'Con piel, romero y alioli.', 'Skin-on, rosemary and aioli.', 5400),
    P('c_drink', 'soda', 'Gaseosa 500 ml', 'Soda 500 ml', 'Bien fría.', 'Ice cold.', 2400, { v: [{ name: { es: 'Sabor', en: 'Flavor' }, opts: [{ n: { es: 'Cola', en: 'Cola' }, p: 0 }, { n: { es: 'Lima-limón', en: 'Lemon-lime' }, p: 0 }, { n: { es: 'Naranja', en: 'Orange' }, p: 0 }] }] }),
    P('c_drink', 'water', 'Agua 500 ml', 'Water 500 ml', 'Con o sin gas.', 'Still or sparkling.', 1800, { v: [{ name: { es: 'Tipo', en: 'Type' }, opts: [{ n: { es: 'Sin gas', en: 'Still' }, p: 0 }, { n: { es: 'Con gas', en: 'Sparkling' }, p: 0 }] }] }),
    P('c_drink', 'beer', 'Pinta artesanal', 'Craft pint', 'De una cervecería local.', 'From a local brewery.', 4200, { v: [{ name: { es: 'Estilo', en: 'Style' }, opts: [{ n: { es: 'Golden', en: 'Golden' }, p: 0 }, { n: { es: 'IPA', en: 'IPA' }, p: 400 }, { n: { es: 'Stout', en: 'Stout' }, p: 400 }] }] }),
    P('c_dess', 'flan', 'Flan casero', 'Homemade flan', 'Con dulce de leche y crema.', 'With dulce de leche and cream.', 4000),
    P('c_dess', 'brownie', 'Brownie con helado', 'Brownie à la mode', 'Tibio, con helado de vainilla.', 'Warm, with vanilla ice cream.', 5200),
  ];
  const now = Date.now();
  const mk = (no, name, method, items, status, mins, pay, extra = {}) => {
    const sub = items.reduce((s, i) => s + i.total, 0); const ship = method === 'delivery' ? 1500 : 0;
    return { id: 'ord_' + no, no, name, phone: '11 5555-0' + no.toString().slice(-3), method, address: method === 'delivery' ? 'Av. Siempreviva 742' : '', table: method === 'table' ? '4' : '', items, subtotal: sub, discount: 0, coupon: null, shipping: ship, total: sub + ship, pay, status, at: now - mins * 60000, ...extra };
  };
  const it = (name, qty, unit, vars = [], extras = []) => ({ name, qty, unit, total: qty * unit, vars, extras });
  const orders = [
    mk(1038, 'Lucía M.', 'delivery', [it({ es: 'Brasa clásica', en: 'Brasa classic' }, 2, 12000, [{ es: 'Doble', en: 'Double' }]), it({ es: 'Gaseosa 500 ml', en: 'Soda 500 ml' }, 2, 2400)], 'done', 74, 'cash'),
    mk(1039, 'Martín R.', 'pickup', [it({ es: 'Muzzarella', en: 'Mozzarella' }, 1, 16000, [{ es: 'Grande · 8 porciones', en: 'Large · 8 slices' }])], 'done', 52, 'transfer'),
    mk(1040, 'Sofía G.', 'table', [it({ es: 'Papas cheddar y panceta', en: 'Cheddar bacon fries' }, 1, 7200), it({ es: 'Pinta artesanal', en: 'Craft pint' }, 2, 4600, [{ es: 'IPA', en: 'IPA' }])], 'ready', 21, 'cash'),
    mk(1041, 'Diego P.', 'delivery', [it({ es: 'Carne cortada a cuchillo', en: 'Hand-cut beef' }, 1, 16500, [{ es: 'Docena', en: 'Dozen' }])], 'prep', 12, 'transfer'),
    mk(1042, 'Camila T.', 'pickup', [it({ es: 'Ahumada', en: 'Smoky' }, 1, 13300, [{ es: 'Doble', en: 'Double' }], [{ es: 'Huevo frito', en: 'Fried egg' }]), it({ es: 'Flan casero', en: 'Homemade flan' }, 1, 4000)], 'prep', 6, 'cash'),
  ];
  const stores = [
    { id: 'st_brasa', name: 'Brasa & Masa', slug: 'brasa-y-masa', owner: 'duenio@brasa.test', plan: 'pro', status: 'active', orders: 612, color: '#d9480f', since: '2026-03' },
    { id: 'st_molienda', name: 'Café Molienda', slug: 'cafe-molienda', owner: 'hola@molienda.test', plan: 'pro', status: 'active', orders: 438, color: '#7c4a2d', since: '2026-04' },
    { id: 'st_verde', name: 'Verde Bowl', slug: 'verde-bowl', owner: 'admin@verdebowl.test', plan: 'trial', status: 'active', orders: 97, color: '#2f9e44', since: '2026-11' },
    { id: 'st_nami', name: 'Sushi Nami', slug: 'sushi-nami', owner: 'pedidos@nami.test', plan: 'pro', status: 'active', orders: 523, color: '#1c7ed6', since: '2026-05' },
    { id: 'st_lomitos', name: 'Lomitos 24', slug: 'lomitos-24', owner: 'lomitos24@correo.test', plan: 'free', status: 'active', orders: 141, color: '#f08c00', since: '2026-08' },
    { id: 'st_horno', name: 'Dulce Horno', slug: 'dulce-horno', owner: 'dulcehorno@correo.test', plan: 'trial', status: 'pending', orders: 0, color: '#d6336c', since: '2026-12' },
    { id: 'st_mezcal', name: 'Taquería Mezcal', slug: 'taqueria-mezcal', owner: 'tacos@mezcal.test', plan: 'trial', status: 'pending', orders: 0, color: '#5f3dc4', since: '2026-12' },
    { id: 'st_sotano', name: 'Bar Sótano', slug: 'bar-sotano', owner: 'barsotano@correo.test', plan: 'free', status: 'suspended', orders: 58, color: '#495057', since: '2026-06', reason: { es: 'Cobros fuera de la plataforma reportados', en: 'Off-platform payments reported' } },
  ];
  const mods = [
    { id: 'm1', store: 'Lomitos 24', kind: 'review', text: { es: '«Lo peor que comí, el dueño es un …» (contiene insultos)', en: '“Worst food ever, the owner is a …” (contains insults)' }, reason: { es: 'Reseña reportada por el local', en: 'Review reported by the store' }, done: null },
    { id: 'm2', store: 'Verde Bowl', kind: 'product', text: { es: 'Producto «Bowl detox que cura la ansiedad»', en: 'Product “Detox bowl that cures anxiety”' }, reason: { es: 'Afirmación de salud engañosa', en: 'Misleading health claim' }, done: null },
    { id: 'm3', store: 'Sushi Nami', kind: 'image', text: { es: 'Imagen de portada con marca de agua de otro sitio', en: 'Cover image watermarked by another site' }, reason: { es: 'Posible infracción de derechos', en: 'Possible copyright issue' }, done: null },
  ];
  return { v: 2, view: 'client', split: innerWidth > 1180, open: true, cats, prods, orders, nextNo: 1043, sim: true, ltab: 'orders', edCat: 'c_burg', stores, mods, audit: [], sse: [], unseen: 0, cart: [], method: 'delivery', form: { name: '', phone: '', address: '', zone: 'centro', table: '', pay: 'cash', cash: '' }, coupon: null };
}
let S = store.get('state');
if (!S || S.v !== 2) S = seed();
const save = () => store.set('state', S);
const brasa = () => S.stores.find(s => s.id === 'st_brasa');
const suspended = () => brasa().status === 'suspended';
const ZONES = [{ id: 'centro', n: { es: 'Centro', en: 'Downtown' }, p: 1500 }, { id: 'norte', n: { es: 'Zona norte', en: 'North side' }, p: 2200 }, { id: 'sur', n: { es: 'Zona sur', en: 'South side' }, p: 2500 }];
const COUPONS = { BIENVENIDA10: 0.1, WELCOME10: 0.1 };

/* UI efímera */
let sheet = null; let ccat = null; let q = ''; let fresh = new Set();

/* ═══ Toast / modal / sonido ═══════════════════════════════ */
function toast(msg, icon = 'check') {
  const el = document.createElement('div'); el.className = 'toast'; el.innerHTML = ic(icon) + `<span>${msg}</span>`;
  $('#toasts').appendChild(el); setTimeout(() => { el.style.transition = 'opacity .3s'; el.style.opacity = '0'; setTimeout(() => el.remove(), 320); }, 3400);
}
function modal(html) { const m = $('#modal'); m.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`; m.hidden = false; const f = m.querySelector('input,select,textarea,button'); if (f) f.focus(); }
function closeModal() { $('#modal').hidden = true; $('#modal').innerHTML = ''; }
let actx = null; let sound = false;
function beep() {
  if (!sound || !actx) return;
  try {
    const now = actx.currentTime;
    [[880, 0], [1320, 0.16]].forEach(([f, d]) => { const o = actx.createOscillator(); const g = actx.createGain(); o.type = 'sine'; o.frequency.value = f; g.gain.setValueAtTime(0.0001, now + d); g.gain.exponentialRampToValueAtTime(0.18, now + d + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, now + d + 0.22); o.connect(g).connect(actx.destination); o.start(now + d); o.stop(now + d + 0.25); });
  } catch (e) { /* sin audio */ }
}

/* ═══ SSE simulado ═════════════════════════════════════════ */
function sse(ev, data) {
  S.sse.push({ ts: Date.now(), ev, data: JSON.stringify(data) }); S.sse = S.sse.slice(-30);
  const log = $('#sseLog');
  if (log) { log.insertAdjacentHTML('beforeend', sseLine(S.sse[S.sse.length - 1])); log.scrollTop = log.scrollHeight; }
}
const sseLine = e => e.ev === 'ping' ? `<div class="cm">: ping ${clock(e.ts)}</div>` : `<div><span class="cm">${clock(e.ts)}</span> <span class="ev">event: ${e.ev}</span>\n<span class="dt">data: ${esc(e.data)}</span></div>`;

/* ═══ Precios del carrito ═════════════════════════════════ */
const prodOf = id => S.prods.find(p => p.id === id);
function unitOf(ci) { const p = prodOf(ci.pid); if (!p) return 0; let u = p.price; p.variants.forEach((g, gi) => { u += g.opts[ci.vars[gi] ?? 0].p; }); ci.extras.forEach(xi => { u += p.extras[xi].p; }); return u; }
function totals() {
  const sub = S.cart.reduce((s, ci) => s + unitOf(ci) * ci.qty, 0);
  const disc = S.coupon ? Math.round(sub * COUPONS[S.coupon]) : 0;
  const ship = S.method === 'delivery' ? ZONES.find(z => z.id === S.form.zone).p : 0;
  return { sub, disc, ship, total: sub - disc + ship };
}
const cartCount = () => S.cart.reduce((s, c) => s + c.qty, 0);

/* ═══ Mensaje de WhatsApp (formato del producto real) ═════ */
function waMessage(o) {
  const lines = o.items.map(i => { let l = `- *${i.qty}x ${L(i.name)}*`; if (i.vars.length) l += `\n  (${i.vars.map(L).join(', ')})`; if (i.extras.length) l += `\n  + ${i.extras.map(L).join(', ')}`; return l; }).join('\n');
  const meth = { delivery: t('Delivery', 'Delivery'), pickup: t('Retiro', 'Pickup'), table: t('Mesa', 'Table') }[o.method];
  let m = `${t('¡Hola! Quiero realizar un pedido:', 'Hi! I’d like to place an order:')}\n\n${lines}\n\n${t('Subtotal', 'Subtotal')}: ${money(o.subtotal)}`;
  if (o.coupon) m += `\n${t('Descuento', 'Discount')} (${o.coupon}): -${money(o.discount)}`;
  if (o.method === 'delivery') m += `\n${t('Envío', 'Delivery fee')}: ${money(o.shipping)}`;
  m += `\n\n*TOTAL: ${money(o.total)}*\n\n${t('Datos', 'Details')}:\n${t('Nombre', 'Name')}: ${o.name}\n${t('Entrega', 'Fulfilment')}: ${meth}`;
  if (o.method === 'delivery') m += `\n${t('Dirección', 'Address')}: ${o.address}`;
  if (o.method === 'table') m += `\n${t('Mesa', 'Table')}: ${o.table}`;
  m += `\n${t('Pago', 'Payment')}: ${o.pay === 'cash' ? t('Efectivo', 'Cash') + (o.cash ? ` (${t('paga con', 'pays with')} ${money(o.cash)})` : '') : t('Transferencia', 'Bank transfer')}`;
  m += `\n${t('Pedido', 'Order')} #${o.no}`;
  return m;
}
const waHtml = m => esc(m).replace(/\*([^*\n]+)\*/g, '<b>$1</b>');

/* ═══ Header ═══════════════════════════════════════════════ */
function renderTop() {
  const tabs = [['client', 'phone', t('Cliente', 'Customer')], ['local', 'store', t('Local', 'Store')], ['super', 'shield', t('Super admin', 'Super admin')]];
  const splitOn = S.split && innerWidth > 1180;
  $('#top').innerHTML = `<div class="logo">${pLogo(30)}Pidda<small>${t('menú digital + pedidos por WhatsApp', 'digital menu + WhatsApp orders')}</small></div>
    <nav class="tabs" aria-label="${t('Vistas', 'Views')}">${tabs.map(([id, icn, lbl]) => {
      const on = S.view === id || (splitOn && S.view !== 'super' && id !== 'super');
      return `<button data-view="${id}" class="${on ? 'on' : ''}">${ic(icn, 15)}${lbl}${id === 'local' && S.unseen && !(on) ? `<span class="badge">${S.unseen}</span>` : ''}</button>`;
    }).join('')}</nav>
    <div class="tools">
      <button class="tbtn ${S.split ? 'on' : ''}" id="splitBtn" aria-pressed="${S.split}" title="${t('Cliente y Local lado a lado', 'Customer and Store side by side')}">${ic('split', 15)}<span class="lbl">${t('Vista dividida', 'Split view')}</span></button>
      <div class="lang" role="group" aria-label="Idioma / Language"><button data-lang="es" class="${LANG === 'es' ? 'on' : ''}">ES</button><button data-lang="en" class="${LANG === 'en' ? 'on' : ''}">EN</button></div>
      <button class="tbtn" id="resetBtn">${ic('reset', 15)}<span class="lbl">${t('Reiniciar demo', 'Reset demo')}</span></button>
    </div>`;
}

/* ═══ Cliente: menú público ═══════════════════════════════ */
function heroArt() {
  return `<svg class="bgart" viewBox="0 0 390 170" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><radialGradient id="g1" cx=".8" cy=".2" r=".9"><stop offset="0" stop-color="#ff8a3d" stop-opacity=".55"/><stop offset="1" stop-color="#1c1410" stop-opacity="0"/></radialGradient></defs><rect width="390" height="170" fill="#1c1410"/><rect width="390" height="170" fill="url(#g1)"/>
  <g stroke="#ff8a3d" stroke-opacity=".18" stroke-width="2">${Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 50} 170 ${40 + i * 50} 0"/>`).join('')}</g>
  <g transform="translate(250 30) scale(1.1)" opacity=".95">${FOOD.burger[1]}</g><g transform="translate(170 70) scale(.8)" opacity=".9">${FOOD.pizza[1]}</g></svg>`;
}
function clientScreen() {
  if (suspended()) return `<div class="gone">${stLogo(64)}<b>${t('Esta tienda no está disponible', 'This store is unavailable')}</b>${t('La plataforma la suspendió temporalmente.', 'The platform has temporarily suspended it.')}</div>`;
  const cats = S.cats.filter(c => S.prods.some(p => p.cat === c.id));
  const ql = q.trim().toLowerCase();
  const n = cartCount();
  let html = `<div class="hero">${heroArt()}<div class="hrow"><div class="slogo">${stLogo(52)}</div></div></div>
    <div class="sinfo"><h1>Brasa &amp; Masa</h1><p>${t('Hamburguesas, pizzas y empanadas · cocina abierta', 'Burgers, pizzas and empanadas · open kitchen')}</p>
      <div class="meta"><span class="pill ${S.open ? 'open' : 'closed'}">${ic('clock', 12)} ${S.open ? t('Abierto · cierra 23:30', 'Open · closes 11:30pm') : t('Cerrado ahora', 'Closed now')}</span><span class="pill">${ic('moto', 12)} 25–40 min</span><span class="pill">${ic('star', 12)} 4,8</span></div></div>
    <div class="seg" role="group">${[['delivery', t('Delivery', 'Delivery')], ['pickup', t('Retiro', 'Pickup')], ['table', t('En el local', 'Dine-in')]].map(([id, l]) => `<button data-method="${id}" class="${S.method === id ? 'on' : ''}">${l}</button>`).join('')}</div>
    <label class="search">${ic('search', 16)}<input id="q" placeholder="${t('Buscar en el menú', 'Search the menu')}" value="${esc(q)}" aria-label="${t('Buscar', 'Search')}"></label>
    <nav class="cats">${cats.map(c => `<button data-cat="${c.id}" class="${ccat === c.id ? 'on' : ''}">${esc(L(c.name))}</button>`).join('')}</nav>`;
  let any = false;
  cats.forEach(c => {
    const ps = S.prods.filter(p => p.cat === c.id && (!ql || L(p.name).toLowerCase().includes(ql) || L(p.desc).toLowerCase().includes(ql)));
    if (!ps.length) return; any = true;
    html += `<section class="csec" id="sec-${c.id}"><h2>${esc(L(c.name))}</h2>${ps.map(p => `<button class="prod ${p.paused ? 'paused' : ''}" data-prod="${p.id}" ${p.paused ? 'aria-disabled="true"' : ''}><span class="pi" style="background:${foodBg(p.img)}">${food(p.img, 76)}</span><span style="min-width:0"><b>${esc(L(p.name))}${p.tag ? `<span class="tag">${esc(L(p.tag))}</span>` : ''}</b><span class="pd">${esc(L(p.desc))}</span><span class="pp">${p.paused ? t('Sin stock', 'Out of stock') : (p.variants.length ? t('desde ', 'from ') : '') + money(p.price)}</span></span><span class="add">${ic('plus', 16, 2.6)}</span></button>`).join('')}</section>`;
  });
  if (!any) html += `<div class="gone" style="height:auto;padding:40px 20px">${ic('search', 28)}<b>${t('Sin resultados', 'No results')}</b>${t('Probá con otra palabra.', 'Try another word.')}</div>`;
  html += `<div style="height:${n ? 90 : 30}px"></div>`;
  const scroll = `<div class="scroll" id="cscroll">${html}</div>`;
  const bar = n && !sheet ? `<button class="cartbar" id="openCart"><span class="n">${n}</span>${t('Ver pedido', 'View order')}<b>${money(totals().sub)}</b></button>` : '';
  return scroll + bar + sheetHtml();
}
function sheetHtml() {
  if (!sheet) return '';
  if (sheet.type === 'prod') {
    const p = prodOf(sheet.pid); const sel = sheet;
    const unit = unitOf({ pid: p.id, vars: sel.vars, extras: sel.extras });
    return `<div class="sheet-wrap" data-close="1"><div class="sheet" role="dialog" aria-label="${esc(L(p.name))}">
      <div class="sh-head"><h3>${esc(L(p.name))}</h3><button class="sh-x" data-close="1" aria-label="${t('Cerrar', 'Close')}">${ic('x', 16)}</button></div>
      <div class="sh-body"><div class="pimg-big" style="background:${foodBg(p.img)}">${food(p.img, 130)}</div><div style="color:#78716c;font-size:13px">${esc(L(p.desc))}</div>
        ${p.variants.map((g, gi) => `<div class="grp"><div class="grp-h">${esc(L(g.name))}<small>${t('Obligatorio', 'Required')}</small></div>${g.opts.map((o, oi) => `<label class="ch"><input type="radio" name="v${gi}" data-var="${gi}:${oi}" ${sel.vars[gi] === oi ? 'checked' : ''}><span>${esc(L(o.n))}</span><em>${o.p ? '+' + money(o.p) : ''}</em></label>`).join('')}</div>`).join('')}
        ${p.extras.length ? `<div class="grp"><div class="grp-h">${t('Extras', 'Extras')}<small>${t('Opcional', 'Optional')}</small></div>${p.extras.map((x, xi) => `<label class="ch"><input type="checkbox" data-extra="${xi}" ${sel.extras.includes(xi) ? 'checked' : ''}><span>${esc(L(x.n))}</span><em>+${money(x.p)}</em></label>`).join('')}</div>` : ''}
        <div class="grp"><div class="grp-h">${t('Aclaraciones', 'Notes')}<small>${t('Opcional', 'Optional')}</small></div><input class="inp" id="pnote" maxlength="80" placeholder="${t('Ej.: sin cebolla', 'E.g. no onion')}" value="${esc(sel.note || '')}"></div>
      </div>
      <div class="sh-foot row"><div class="qty"><button data-pq="-1" aria-label="${t('Menos', 'Less')}">−</button><span>${sel.qty}</span><button data-pq="1" aria-label="${t('Más', 'More')}">+</button></div><button class="btn-st" id="addCart" style="flex:1">${t('Agregar', 'Add')} · ${money(unit * sel.qty)}</button></div>
    </div></div>`;
  }
  if (sheet.type === 'cart') {
    const tt = totals(); const f = S.form;
    return `<div class="sheet-wrap" data-close="1"><div class="sheet full" role="dialog" aria-label="${t('Tu pedido', 'Your order')}">
      <div class="sh-head"><button class="sh-x" style="margin:0" data-close="1" aria-label="${t('Volver', 'Back')}">${ic('back', 16)}</button><h3>${t('Tu pedido', 'Your order')}</h3></div>
      <div class="sh-body">
        ${S.cart.length ? S.cart.map((ci, i) => { const p = prodOf(ci.pid); if (!p) return ''; const u = unitOf(ci); const det = [...p.variants.map((g, gi) => L(g.opts[ci.vars[gi] ?? 0].n)), ...ci.extras.map(xi => '+ ' + L(p.extras[xi].n))].join(' · '); return `<div class="cline"><span class="ci" style="background:${foodBg(p.img)}">${food(p.img, 44)}</span><div style="min-width:0"><b>${esc(L(p.name))}</b><small>${esc(det)}${ci.note ? ` · «${esc(ci.note)}»` : ''}</small><small>${money(u)} c/u</small></div><div class="r"><b>${money(u * ci.qty)}</b><div class="qty"><button data-cq="${i}:-1" aria-label="${t('Menos', 'Less')}">−</button><span>${ci.qty}</span><button data-cq="${i}:1" aria-label="${t('Más', 'More')}">+</button></div></div></div>`; }).join('') : `<div class="gone" style="height:auto;padding:30px 0">${ic('bag', 30)}<b>${t('Tu pedido está vacío', 'Your order is empty')}</b></div>`}
        <div class="grp"><div class="grp-h">${t('¿Cómo lo recibís?', 'How do you get it?')}</div><div class="chips">${[['delivery', t('Delivery', 'Delivery')], ['pickup', t('Retiro', 'Pickup')], ['table', t('Mesa', 'Table')]].map(([id, l]) => `<button data-method="${id}" class="${S.method === id ? 'on' : ''}">${l}</button>`).join('')}</div></div>
        <div class="grp">
          <div class="f"><label for="fName">${t('Nombre', 'Name')}</label><input class="inp" id="fName" data-f="name" value="${esc(f.name)}" placeholder="${t('Tu nombre', 'Your name')}" autocomplete="off"></div>
          <div class="f"><label for="fPhone">${t('Celular', 'Mobile')}</label><input class="inp" id="fPhone" data-f="phone" value="${esc(f.phone)}" inputmode="tel" placeholder="11 5555-0000" autocomplete="off"></div>
          ${S.method === 'delivery' ? `<div class="f"><label for="fZone">${t('Zona de envío', 'Delivery zone')}</label><select class="inp" id="fZone" data-f="zone">${ZONES.map(z => `<option value="${z.id}" ${f.zone === z.id ? 'selected' : ''}>${esc(L(z.n))} · ${money(z.p)}</option>`).join('')}</select></div>
          <div class="f"><label for="fAddr">${t('Dirección', 'Address')}</label><input class="inp" id="fAddr" data-f="address" value="${esc(f.address)}" placeholder="${t('Calle, número, piso', 'Street, number, floor')}" autocomplete="off"></div>` : ''}
          ${S.method === 'table' ? `<div class="f"><label for="fTable">${t('Número de mesa', 'Table number')}</label><input class="inp" id="fTable" data-f="table" value="${esc(f.table)}" inputmode="numeric" placeholder="4"></div>` : ''}
        </div>
        <div class="grp"><div class="grp-h">${t('Pago', 'Payment')}</div><div class="chips">${[['cash', t('Efectivo', 'Cash')], ['transfer', t('Transferencia', 'Bank transfer')]].map(([id, l]) => `<button data-pay="${id}" class="${f.pay === id ? 'on' : ''}">${l}</button>`).join('')}</div>
          ${f.pay === 'cash' ? `<div class="f" style="margin-top:8px"><label for="fCash">${t('¿Con cuánto pagás? (opcional)', 'Paying with? (optional)')}</label><input class="inp" id="fCash" data-f="cash" value="${esc(f.cash)}" inputmode="numeric" placeholder="${t('Ej.: 30000', 'E.g. 30000')}"></div>` : ''}</div>
        <div class="grp"><div class="grp-h">${t('Cupón', 'Coupon')}</div><div class="row"><input class="inp" id="coupon" placeholder="${LANG === 'en' ? 'WELCOME10' : 'BIENVENIDA10'}" value="${esc(S.coupon || '')}" style="text-transform:uppercase"><button class="btn" id="applyCoupon" style="height:40px">${t('Aplicar', 'Apply')}</button></div><div id="couponMsg" class="${S.coupon ? 'coupon-ok' : 'err'}">${S.coupon ? t('Cupón aplicado: 10 % off', 'Coupon applied: 10% off') : ''}</div></div>
        <div class="tot"><div><span>Subtotal</span><span>${money(tt.sub)}</span></div>${tt.disc ? `<div class="disc"><span>${t('Descuento', 'Discount')} (${S.coupon})</span><span>−${money(tt.disc)}</span></div>` : ''}${S.method === 'delivery' ? `<div><span>${t('Envío', 'Delivery fee')}</span><span>${money(tt.ship)}</span></div>` : ''}<div class="big"><span>Total</span><span>${money(tt.total)}</span></div></div>
        <div class="err" id="cErr"></div>
      </div>
      <div class="sh-foot"><button class="btn-st wa" id="checkout" ${S.cart.length && S.open ? '' : 'disabled'}>${ic('send', 17)} ${S.open ? t('Enviar pedido por WhatsApp', 'Send order via WhatsApp') : t('El local está cerrado', 'The store is closed')}</button></div>
    </div></div>`;
  }
  if (sheet.type === 'wa') {
    const o = sheet.order; const msg = waMessage(o);
    return `<div class="wa" role="dialog" aria-label="WhatsApp">
      <div class="wa-head"><button class="sh-x" style="margin:0;background:rgba(255,255,255,.12);color:#fff" data-close="1" aria-label="${t('Volver', 'Back')}">${ic('back', 16)}</button><span class="av">${stLogo(26)}</span><div><b>Brasa &amp; Masa</b><small>${sheet.sent ? t('en línea', 'online') : t('WhatsApp del local', 'Store’s WhatsApp')}</small></div></div>
      <div class="wa-body" id="waBody"><div class="wa-note">${t('Pidda arma el mensaje; el cliente solo toca «Enviar». Sin comisiones y sin app.', 'Pidda writes the message; the customer just taps “Send”. No commissions, no app.')}</div>
        <div class="bubble ${sheet.sent ? '' : 'draft'}">${waHtml(msg)}<div class="meta">${new Date(o.at).toLocaleTimeString(LANG === 'en' ? 'en-US' : 'es-AR', { hour: '2-digit', minute: '2-digit' })}${sheet.sent ? ` <span class="ticks">${ic('check', 13, 2.5)}</span>` : ''}</div></div>
        ${sheet.reply ? `<div class="bubble" style="margin-left:0;margin-top:8px;background:#fff;border-radius:10px 10px 10px 2px">${t(`¡Gracias, ${esc(o.name.split(' ')[0])}! Recibimos tu pedido #${o.no}. Ya entra en cocina.`, `Thanks, ${esc(o.name.split(' ')[0])}! We got order #${o.no}. It’s going into the kitchen.`)}<div class="meta">${t('ahora', 'now')}</div></div>` : ''}
      </div>
      <div class="wa-foot">${sheet.sent ? `<button class="btn-st" id="waDone" style="border-radius:12px">${t('Volver al menú', 'Back to the menu')}</button>` : `<span class="link" title="wa.me">wa.me/${WA_NUMBER}?text=${esc(encodeURIComponent(msg).slice(0, 90))}…</span><button id="waSend" aria-label="${t('Enviar', 'Send')}">${ic('send', 18)}</button>`}</div>
    </div>`;
  }
  return '';
}
function clientHtml() { return `<div class="phone"><div class="screen" id="screen">${clientScreen()}</div></div>`; }
function renderClient() {
  const scr = $('#screen'); if (!scr) return;
  const top = $('#cscroll') ? $('#cscroll').scrollTop : 0;
  const shBody = $('.sh-body') ? $('.sh-body').scrollTop : 0;
  scr.innerHTML = clientScreen();
  if ($('#cscroll')) $('#cscroll').scrollTop = top;
  if ($('.sh-body')) $('.sh-body').scrollTop = shBody;
}

/* ═══ Local: pedidos + menú ═══════════════════════════════ */
const LANES = [['new', { es: 'Nuevos', en: 'New' }, '#ea580c'], ['prep', { es: 'Preparando', en: 'Preparing' }, '#d97706'], ['ready', { es: 'Listos', en: 'Ready' }, '#2563eb'], ['done', { es: 'Entregados', en: 'Delivered' }, '#16a34a']];
const NEXT = { new: 'prep', prep: 'ready', ready: 'done' };
const NEXT_LBL = { new: () => t('Aceptar', 'Accept'), prep: () => t('Marcar listo', 'Mark ready'), ready: () => t('Entregado', 'Delivered') };
function orderCard(o) {
  const m = { delivery: ['del', t('Delivery', 'Delivery')], pickup: ['pick', t('Retiro', 'Pickup')], table: ['tab', t('Mesa', 'Table') + ' ' + esc(o.table)] }[o.method];
  return `<div class="ord ${fresh.has(o.id) ? 'fresh' : ''}" draggable="true" data-ord="${o.id}">
    <div class="oh"><b>#${o.no}</b><span class="tag2 ${m[0]}">${m[1]}</span><small>${ago(o.at)}</small></div>
    <div class="cust">${esc(o.name)}</div>
    <ul>${o.items.map(i => `<li>${i.qty}× ${esc(L(i.name))}${i.vars.length ? ` <span style="color:var(--mut)">(${i.vars.map(L).join(', ')})</span>` : ''}</li>`).join('')}</ul>
    <div class="of"><b>${money(o.total)}</b><span class="tag2">${o.pay === 'cash' ? t('Efectivo', 'Cash') : t('Transf.', 'Transfer')}</span>${NEXT[o.status] ? `<button class="btn btn-sm ${o.status === 'new' ? 'btn-or' : ''}" data-adv="${o.id}">${NEXT_LBL[o.status]()}</button>` : ''}</div></div>`;
}
function localHtml() {
  const today = S.orders; const billed = today.filter(o => o.status !== 'new').reduce((s, o) => s + o.total, 0);
  const avg = today.length ? Math.round(today.reduce((s, o) => s + o.total, 0) / today.length) : 0;
  const head = `<div class="p-head"><div style="display:flex;align-items:center;gap:10px"><span class="slogo" style="width:42px;height:42px;border-radius:12px;border:0">${stLogo(30)}</span><div><h2>Brasa &amp; Masa</h2><div class="sub">/admin · ${t('panel del local', 'store dashboard')}</div></div></div>
    <span class="live" title="Server-Sent Events"><i></i>${t('En vivo · SSE', 'Live · SSE')}</span>
    <div style="margin-left:auto" class="ctrl" role="group"><label class="sw-lbl"><button class="switch ${S.open ? 'on' : ''}" id="openTog" aria-pressed="${S.open}" aria-label="${t('Local abierto', 'Store open')}"></button>${S.open ? t('Abierto', 'Open') : t('Cerrado', 'Closed')}</label>
    <button class="btn ${sound ? 'btn-or' : ''}" id="soundTog" aria-pressed="${sound}">${ic(sound ? 'bell' : 'mute', 15)} ${sound ? t('Sonido activo', 'Sound on') : t('Activar sonido', 'Enable sound')}</button></div></div>`;
  const banner = suspended() ? `<div class="mod" style="border-color:#fecaca;background:#fef2f2;margin-bottom:12px"><b style="color:var(--bad)">${t('Tienda suspendida por la plataforma', 'Store suspended by the platform')}</b><p style="margin:4px 0 0">${t('El menú público no está visible. Reactivala desde Super admin.', 'The public menu is hidden. Reactivate it from Super admin.')}</p></div>` : '';
  const tabs = `<div class="stabs" role="tablist">${[['orders', t('Pedidos', 'Orders')], ['menu', t('Editor de menú', 'Menu editor')]].map(([id, l]) => `<button role="tab" data-ltab="${id}" class="${S.ltab === id ? 'on' : ''}" aria-selected="${S.ltab === id}">${l}</button>`).join('')}</div>`;
  let body;
  if (S.ltab === 'orders') {
    body = `<div class="kpis"><div class="kpi"><small>${t('Pedidos hoy', 'Orders today')}</small><b>${today.length}</b></div><div class="kpi"><small>${t('Facturado', 'Revenue')}</small><b>${money(billed)}</b></div><div class="kpi"><small>${t('Ticket promedio', 'Avg. ticket')}</small><b>${money(avg)}</b></div><div class="kpi"><small>${t('En cocina', 'In the kitchen')}</small><b>${today.filter(o => o.status === 'prep').length}</b></div></div>
      <div class="ctrl"><label class="sw-lbl"><button class="switch ${S.sim ? 'on' : ''}" id="simTog" aria-pressed="${S.sim}" aria-label="${t('Simular pedidos entrantes', 'Simulate incoming orders')}"></button>${t('Simular pedidos entrantes', 'Simulate incoming orders')}</label><button class="btn" id="simNow">${ic('bolt', 14)} ${t('Entra un pedido ahora', 'Send an order now')}</button><span class="sub" style="color:var(--mut);font-size:12px">${t('Arrastrá las tarjetas entre columnas', 'Drag cards between columns')}</span></div>
      <div class="board">${LANES.map(([st, lbl, col]) => { const os = S.orders.filter(o => o.status === st).sort((a, b) => b.at - a.at); return `<div class="lane" data-lane="${st}"><div class="lane-h"><i style="background:${col}"></i>${L(lbl)}<span>${os.length}</span></div>${os.length ? os.map(orderCard).join('') : `<div class="lane-empty">${st === 'new' ? t('Esperando pedidos…', 'Waiting for orders…') : t('Vacío', 'Empty')}</div>`}</div>`; }).join('')}</div>
      <div class="sse"><div class="sse-h"><b>GET /api/admin/orders/stream</b><span>· text/event-stream</span><span>· ${t('Postgres LISTEN/NOTIFY → SSE', 'Postgres LISTEN/NOTIFY → SSE')}</span></div><div class="sse-log" id="sseLog">${S.sse.map(sseLine).join('') || `<div class="cm">: ${t('conectado, esperando eventos', 'connected, waiting for events')}</div>`}</div></div>`;
  } else {
    if (!S.cats.some(c => c.id === S.edCat)) S.edCat = S.cats[0].id;
    const ps = S.prods.filter(p => p.cat === S.edCat);
    body = `<div class="ed"><div><div class="col-label" style="margin-left:0">${t('Categorías', 'Categories')} · ${t('arrastrá para ordenar', 'drag to reorder')}</div><div class="catl" id="catl">${S.cats.map(c => `<div class="ci ${S.edCat === c.id ? 'on' : ''}" draggable="true" data-edcat="${c.id}" tabindex="0" role="button"><span class="grip">${ic('grip', 14)}</span>${esc(L(c.name))}<small>${S.prods.filter(p => p.cat === c.id).length}</small></div>`).join('')}</div></div>
      <div><div class="row" style="justify-content:space-between;margin-bottom:10px;flex-wrap:wrap"><b style="font-size:15px">${esc(L(S.cats.find(c => c.id === S.edCat).name))}</b><button class="btn btn-or" id="newProd">${ic('plus', 15)} ${t('Nuevo producto', 'New product')}</button></div>
        ${ps.length ? ps.map(p => `<div class="prow ${p.paused ? 'paused' : ''}"><span class="pi" style="background:${foodBg(p.img)}">${food(p.img, 40)}</span><div style="min-width:0"><b>${esc(L(p.name))}</b><small>${p.variants.length ? p.variants.map(g => L(g.name)).join(', ') + ' · ' : ''}${p.extras.length} extras</small></div><label class="price"><span>$</span><input type="number" min="0" step="100" value="${p.price}" data-price="${p.id}" aria-label="${t('Precio', 'Price')}"></label><div class="pa row"><label class="sw-lbl" style="border:0;padding:0" title="${t('Disponible', 'Available')}"><button class="switch ${p.paused ? '' : 'on'}" data-pause="${p.id}" aria-pressed="${!p.paused}" aria-label="${t('Disponible', 'Available')}"></button><span style="min-width:62px">${p.paused ? t('Sin stock', 'Out of stock') : t('Visible', 'Visible')}</span></label><button class="btn btn-sm btn-red" data-del="${p.id}" aria-label="${t('Eliminar', 'Delete')}">${ic('trash', 13)}</button></div></div>`).join('') : `<div class="lane-empty">${t('Sin productos en esta categoría', 'No products in this category')}</div>`}
        <p style="color:var(--mut);font-size:12px;margin:10px 0 0">${t('Los cambios se ven al instante en el menú del cliente.', 'Changes show up instantly on the customer menu.')}</p></div></div>`;
  }
  return `<section class="panel">${head}${banner}${tabs}${body}</section>`;
}

/* ═══ Super admin ═════════════════════════════════════════ */
function superHtml() {
  const act = S.stores.filter(s => s.status === 'active').length; const pend = S.stores.filter(s => s.status === 'pending').length;
  const mrr = S.stores.filter(s => s.status === 'active').reduce((s, x) => s + (x.plan === 'pro' ? 19 : 0), 0);
  const stChip = s => s.status === 'active' ? `<span class="tag2 ok">${t('Activa', 'Active')}</span>` : s.status === 'pending' ? `<span class="tag2 warn">${t('Por aprobar', 'Pending')}</span>` : `<span class="tag2 bad">${t('Suspendida', 'Suspended')}</span>`;
  const plan = p => ({ pro: 'Pro', trial: t('Prueba', 'Trial'), free: 'Free' }[p]);
  const open = S.mods.filter(m => !m.done).length;
  return `<section class="panel"><div class="p-head"><div style="display:flex;align-items:center;gap:10px">${pLogo(40)}<div><h2>${t('Plataforma', 'Platform')}</h2><div class="sub">/admin/super · ${t('rol SUPER_ADMIN', 'SUPER_ADMIN role')}</div></div></div></div>
    <div class="kpis"><div class="kpi"><small>${t('Tiendas activas', 'Active stores')}</small><b>${act}</b></div><div class="kpi"><small>${t('Por aprobar', 'Awaiting approval')}</small><b>${pend}</b></div><div class="kpi"><small>${t('Pedidos (30 días)', 'Orders (30 days)')}</small><b>${(S.stores.reduce((s, x) => s + x.orders, 0) + S.orders.length).toLocaleString(LANG === 'en' ? 'en-US' : 'es-AR')}</b></div><div class="kpi"><small>MRR</small><b>USD ${mrr}</b></div></div>
    <div class="sa-grid">
      <div><div class="col-label" style="margin-left:0">${t('Tiendas', 'Stores')}</div><div style="overflow-x:auto"><table class="t"><thead><tr><th>${t('Tienda', 'Store')}</th><th class="hide-m">Plan</th><th>${t('Estado', 'Status')}</th><th class="hide-m">${t('Pedidos', 'Orders')}</th><th>${t('Acciones', 'Actions')}</th></tr></thead><tbody>
        ${S.stores.map(s => `<tr><td><div class="sname"><span class="sq" style="background:${s.color}">${esc(s.name.split(/\s|&/).filter(Boolean).map(w => w[0]).slice(0, 2).join(''))}</span><div><b>${esc(s.name)}</b><small>/${s.slug}</small></div></div></td><td class="hide-m">${plan(s.plan)}</td><td>${stChip(s)}${s.status === 'suspended' && s.reason ? `<div style="font-size:11px;color:var(--mut);margin-top:3px">${esc(L(s.reason))}</div>` : ''}</td><td class="hide-m">${s.id === 'st_brasa' ? s.orders + S.orders.length : s.orders}</td>
          <td><div class="acts">${s.status === 'pending' ? `<button class="btn btn-sm btn-green" data-approve="${s.id}">${ic('check', 13)} ${t('Aprobar', 'Approve')}</button>` : ''}${s.status === 'active' ? `<button class="btn btn-sm btn-red" data-suspend="${s.id}">${t('Suspender', 'Suspend')}</button>` : ''}${s.status === 'suspended' ? `<button class="btn btn-sm" data-reactivate="${s.id}">${t('Reactivar', 'Reactivate')}</button>` : ''}${s.id === 'st_brasa' ? `<button class="btn btn-sm" data-imp="1" title="${t('Entrar como dueño', 'Sign in as owner')}">${ic('eye', 13)}</button>` : ''}</div></td></tr>`).join('')}
      </tbody></table></div></div>
      <div><div class="col-label" style="margin-left:0">${t('Moderación', 'Moderation')} · ${open} ${t('pendientes', 'open')}</div>
        ${S.mods.map(m => `<div class="mod ${m.done ? 'done' : ''}"><div class="mh">${ic('flag', 14)}<b>${esc(m.store)}</b><span class="tag2">${{ review: t('Reseña', 'Review'), product: t('Producto', 'Product'), image: t('Imagen', 'Image') }[m.kind]}</span>${m.done ? `<span class="tag2 ${m.done === 'removed' ? 'bad' : 'ok'}">${m.done === 'removed' ? t('Eliminado', 'Removed') : t('Aprobado', 'Approved')}</span>` : ''}</div><div class="q">${esc(L(m.text))}</div><p>${esc(L(m.reason))}</p>${m.done ? '' : `<div class="acts"><button class="btn btn-sm btn-red" data-mod="${m.id}:removed">${t('Quitar', 'Remove')}</button><button class="btn btn-sm" data-mod="${m.id}:ok">${t('Mantener', 'Keep')}</button></div>`}</div>`).join('')}
        <div class="col-label" style="margin:14px 0 6px">${t('Registro de auditoría', 'Audit log')}</div><div class="audit">${S.audit.length ? S.audit.slice(-6).reverse().map(a => `<div>${clock(a.ts)} · ${esc(L(a.msg))}</div>`).join('') : `<div>${t('Sin acciones todavía', 'No actions yet')}</div>`}</div>
      </div></div></section>`;
}
function audit(es, en) { S.audit.push({ ts: Date.now(), msg: { es, en } }); S.audit = S.audit.slice(-20); }

/* ═══ Render ══════════════════════════════════════════════ */
function render() {
  renderTop();
  const splitOn = S.split && innerWidth > 1180 && S.view !== 'super';
  let html;
  if (S.view === 'super') html = superHtml();
  else if (splitOn) html = `<div class="split"><div class="phone-col"><div class="col-label"><span class="dot"></span>${t('Cliente · celular', 'Customer · phone')} · pidda.example/brasa-y-masa</div>${clientHtml()}</div><div><div class="col-label"><span class="dot"></span>${t('Local · panel en vivo', 'Store · live dashboard')}</div><div id="localWrap">${localHtml()}</div></div></div>`;
  else if (S.view === 'client') html = `<div class="single-phone"><div class="col-label" style="margin-left:0"><span class="dot"></span>pidda.example/brasa-y-masa</div>${clientHtml()}</div>`;
  else html = `<div id="localWrap">${localHtml()}</div>`;
  $('#main').innerHTML = html;
  bindDnD();
  const log = $('#sseLog'); if (log) log.scrollTop = log.scrollHeight;
}
function renderLocal() { const w = $('#localWrap'); if (w) { w.innerHTML = localHtml(); bindDnD(); const log = $('#sseLog'); if (log) log.scrollTop = log.scrollHeight; } }
const localVisible = () => S.view === 'local' || (S.split && innerWidth > 1180 && S.view === 'client');

/* ═══ Pedidos: alta, cambio de estado, simulación ═════════ */
function pushOrder(o, src) {
  S.orders.push(o); S.nextNo = Math.max(S.nextNo, o.no + 1);
  fresh.add(o.id); setTimeout(() => { fresh.delete(o.id); const el = $(`[data-ord="${o.id}"]`); if (el) el.classList.remove('fresh'); }, 6000);
  sse('order.created', { id: o.id, storeId: 'st_brasa', no: o.no, total: o.total, method: o.method });
  if (!localVisible()) S.unseen++;
  // limpiar entregados viejos
  const done = S.orders.filter(x => x.status === 'done').sort((a, b) => a.at - b.at);
  while (done.length > 6) { const d = done.shift(); S.orders = S.orders.filter(x => x.id !== d.id); }
  save(); beep();
  if (localVisible()) renderLocal(); else renderTop();
  toast(`${t('Nuevo pedido', 'New order')} #${o.no} · ${esc(o.name)} · ${money(o.total)}${src === 'sim' ? '' : ' · WhatsApp'}`, 'bell');
}
function setStatus(id, st) {
  const o = S.orders.find(x => x.id === id); if (!o || o.status === st) return;
  o.status = st; sse('order.updated', { id: o.id, status: st.toUpperCase() }); save(); renderLocal();
}
const SIM_NAMES = ['Valentina B.', 'Joaquín L.', 'Florencia D.', 'Tomás V.', 'Agustina C.', 'Nicolás F.', 'Micaela S.', 'Bruno A.', 'Julieta N.', 'Facundo O.'];
function simOrder() {
  if (suspended() || !S.open) return;
  const avail = S.prods.filter(p => !p.paused); if (!avail.length) return;
  const n = 1 + Math.floor(Math.random() * 3); const items = [];
  for (let i = 0; i < n; i++) {
    const p = avail[Math.floor(Math.random() * avail.length)]; const vars = p.variants.map(g => Math.floor(Math.random() * g.opts.length));
    const extras = p.extras.length && Math.random() < 0.4 ? [Math.floor(Math.random() * p.extras.length)] : [];
    const unit = unitOf({ pid: p.id, vars, extras }); const qty = 1 + (Math.random() < 0.3 ? 1 : 0);
    items.push({ name: p.name, qty, unit, total: unit * qty, vars: p.variants.map((g, gi) => g.opts[vars[gi]].n), extras: extras.map(xi => p.extras[xi].n) });
  }
  const method = ['delivery', 'pickup', 'table'][Math.floor(Math.random() * 3)];
  const sub = items.reduce((s, i) => s + i.total, 0); const ship = method === 'delivery' ? 1500 : 0;
  const no = S.nextNo;
  pushOrder({ id: 'ord_' + no, no, name: SIM_NAMES[no % SIM_NAMES.length], phone: '11 5555-0' + String(no).slice(-3), method, address: method === 'delivery' ? t('Calle Falsa 123', '123 Fake St') : '', table: method === 'table' ? String(2 + no % 9) : '', items, subtotal: sub, discount: 0, coupon: null, shipping: ship, total: sub + ship, pay: Math.random() < 0.5 ? 'cash' : 'transfer', status: 'new', at: Date.now() }, 'sim');
}
let simTimer = null;
function scheduleSim(first) {
  clearTimeout(simTimer);
  if (!S.sim) return;
  simTimer = setTimeout(() => { simOrder(); scheduleSim(); }, first ? 7000 : 26000 + Math.random() * 16000);
}
setInterval(() => { sse('ping', {}); $$('.ord .oh small').forEach(el => { const o = S.orders.find(x => x.id === el.closest('.ord').dataset.ord); if (o) el.textContent = ago(o.at); }); }, 15000);

/* ═══ Drag & drop ═════════════════════════════════════════ */
function bindDnD() {
  let dragOrd = null;
  $$('.ord').forEach(el => {
    el.addEventListener('dragstart', e => { dragOrd = el.dataset.ord; el.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragOrd); });
    el.addEventListener('dragend', () => { el.classList.remove('dragging'); $$('.lane').forEach(l => l.classList.remove('drop')); });
  });
  $$('.lane').forEach(l => {
    l.addEventListener('dragover', e => { if (dragOrd) { e.preventDefault(); l.classList.add('drop'); } });
    l.addEventListener('dragleave', e => { if (!l.contains(e.relatedTarget)) l.classList.remove('drop'); });
    l.addEventListener('drop', e => { e.preventDefault(); l.classList.remove('drop'); if (dragOrd) setStatus(dragOrd, l.dataset.lane); dragOrd = null; });
  });
  let dragCat = null;
  $$('.catl .ci').forEach(el => {
    el.addEventListener('dragstart', e => { dragCat = el.dataset.edcat; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragCat); });
    el.addEventListener('dragover', e => { if (dragCat) { e.preventDefault(); el.classList.add('drop'); } });
    el.addEventListener('dragleave', () => el.classList.remove('drop'));
    el.addEventListener('drop', e => {
      e.preventDefault(); el.classList.remove('drop'); if (!dragCat || dragCat === el.dataset.edcat) return;
      const from = S.cats.findIndex(c => c.id === dragCat); const [c] = S.cats.splice(from, 1); const to = S.cats.findIndex(x => x.id === el.dataset.edcat); S.cats.splice(to, 0, c);
      dragCat = null; save(); renderLocal(); renderClient(); toast(t('Orden de categorías guardado', 'Category order saved'));
    });
  });
}

/* ═══ Eventos ═════════════════════════════════════════════ */
document.addEventListener('click', e => {
  const tg = e.target;
  const vb = tg.closest('[data-view]');
  if (vb) { S.view = vb.dataset.view; if (localVisible()) S.unseen = 0; save(); render(); return; }
  const lb = tg.closest('[data-lang]'); if (lb) { const u = new URL(location.href); if (lb.dataset.lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); location.href = u.toString(); return; }
  if (tg.closest('#resetBtn')) { store.clear(); S = seed(); sheet = null; q = ''; ccat = null; fresh = new Set(); save(); render(); scheduleSim(true); toast(t('Demo reiniciada', 'Demo reset')); return; }
  if (tg.closest('#splitBtn')) { S.split = !S.split; if (S.split && S.view === 'local') S.view = 'client'; if (localVisible()) S.unseen = 0; save(); render(); return; }
  // ── cliente
  if (tg.closest('[data-close]') && (tg.closest('.sh-x') || tg.classList.contains('sheet-wrap'))) { if (sheet && sheet.type === 'wa' && sheet.sent) { S.cart = []; S.coupon = null; } sheet = null; renderClient(); return; }
  const cb = tg.closest('[data-cat]'); if (cb) { ccat = cb.dataset.cat; const sec = $('#sec-' + ccat); const sc = $('#cscroll'); if (sec && sc) sc.scrollTo({ top: sec.offsetTop - 54, behavior: RM ? 'auto' : 'smooth' }); $$('.cats button').forEach(b => b.classList.toggle('on', b === cb)); return; }
  const mb = tg.closest('[data-method]'); if (mb) { S.method = mb.dataset.method; save(); renderClient(); return; }
  const pb = tg.closest('[data-prod]');
  if (pb) { const p = prodOf(pb.dataset.prod); if (p.paused) { toast(t('Sin stock por ahora', 'Out of stock for now'), 'x'); return; } sheet = { type: 'prod', pid: p.id, vars: p.variants.map(() => 0), extras: [], qty: 1, note: '' }; renderClient(); return; }
  const pq = tg.closest('[data-pq]'); if (pq && sheet) { sheet.qty = Math.max(1, Math.min(20, sheet.qty + +pq.dataset.pq)); renderClient(); return; }
  if (tg.closest('#addCart') && sheet) {
    const ci = { pid: sheet.pid, vars: sheet.vars.slice(), extras: sheet.extras.slice().sort(), qty: sheet.qty, note: ($('#pnote') || {}).value || '' };
    const same = S.cart.find(c => c.pid === ci.pid && JSON.stringify(c.vars) === JSON.stringify(ci.vars) && JSON.stringify(c.extras) === JSON.stringify(ci.extras) && c.note === ci.note);
    if (same) same.qty += ci.qty; else S.cart.push(ci);
    sheet = null; save(); renderClient(); toast(`${t('Agregado', 'Added')}: ${esc(L(prodOf(ci.pid).name))}`, 'bag'); return;
  }
  if (tg.closest('#openCart')) { sheet = { type: 'cart' }; renderClient(); return; }
  const cq = tg.closest('[data-cq]'); if (cq) { const [i, d] = cq.dataset.cq.split(':').map(Number); S.cart[i].qty += d; if (S.cart[i].qty <= 0) S.cart.splice(i, 1); save(); renderClient(); return; }
  const pay = tg.closest('[data-pay]'); if (pay) { S.form.pay = pay.dataset.pay; save(); renderClient(); return; }
  if (tg.closest('#applyCoupon')) {
    const c = ($('#coupon').value || '').trim().toUpperCase();
    if (COUPONS[c]) { S.coupon = c; save(); renderClient(); } else { S.coupon = null; save(); renderClient(); const m = $('#couponMsg'); if (m) { m.className = 'err'; m.textContent = c ? t('Cupón inválido o vencido', 'Invalid or expired coupon') : ''; } }
    return;
  }
  if (tg.closest('#checkout')) {
    const f = S.form; const err = $('#cErr');
    if (f.name.trim().length < 2) { err.textContent = t('Poné tu nombre.', 'Enter your name.'); return; }
    if (f.phone.replace(/\D/g, '').length < 8) { err.textContent = t('Revisá el celular.', 'Check the mobile number.'); return; }
    if (S.method === 'delivery' && f.address.trim().length < 4) { err.textContent = t('Falta la dirección.', 'The address is missing.'); return; }
    if (S.method === 'table' && !f.table.trim()) { err.textContent = t('Indicá el número de mesa.', 'Enter the table number.'); return; }
    const tt = totals();
    if (f.pay === 'cash' && f.cash && +f.cash < tt.total) { err.textContent = t('El monto en efectivo es menor al total.', 'The cash amount is below the total.'); return; }
    const items = S.cart.map(ci => { const p = prodOf(ci.pid); const u = unitOf(ci); return { name: p.name, qty: ci.qty, unit: u, total: u * ci.qty, vars: p.variants.map((g, gi) => g.opts[ci.vars[gi] ?? 0].n), extras: ci.extras.map(xi => p.extras[xi].n) }; });
    const no = S.nextNo;
    const o = { id: 'ord_' + no, no, name: f.name.trim(), phone: f.phone.trim(), method: S.method, address: f.address.trim(), table: f.table.trim(), items, subtotal: tt.sub, discount: tt.disc, coupon: S.coupon, shipping: tt.ship, total: tt.total, pay: f.pay, cash: f.pay === 'cash' && f.cash ? +f.cash : null, status: 'new', at: Date.now() };
    S.nextNo++; save();
    sheet = { type: 'wa', order: o, sent: false }; renderClient(); return;
  }
  if (tg.closest('#waSend') && sheet && sheet.type === 'wa') {
    sheet.sent = true; renderClient(); pushOrder(sheet.order, 'wa');
    setTimeout(() => { if (sheet && sheet.type === 'wa') { sheet.reply = true; renderClient(); const b = $('#waBody'); if (b) b.scrollTop = b.scrollHeight; } }, 1300);
    return;
  }
  if (tg.closest('#waDone')) { S.cart = []; S.coupon = null; S.form = { ...S.form, cash: '' }; sheet = null; save(); renderClient(); return; }
  // ── local
  const lt = tg.closest('[data-ltab]'); if (lt) { S.ltab = lt.dataset.ltab; save(); renderLocal(); return; }
  const adv = tg.closest('[data-adv]'); if (adv) { const o = S.orders.find(x => x.id === adv.dataset.adv); setStatus(o.id, NEXT[o.status]); return; }
  if (tg.closest('#openTog')) { S.open = !S.open; save(); renderLocal(); renderClient(); toast(S.open ? t('Local abierto: se aceptan pedidos', 'Store open: taking orders') : t('Local cerrado: el menú no acepta pedidos', 'Store closed: the menu stops taking orders'), 'store'); return; }
  if (tg.closest('#soundTog')) {
    sound = !sound;
    if (sound && !actx) { try { const AC = window.AudioContext || window.webkitAudioContext; if (AC) actx = new AC(); } catch (er) { actx = null; } }
    if (sound) beep(); renderLocal(); return;
  }
  if (tg.closest('#simTog')) { S.sim = !S.sim; save(); scheduleSim(true); renderLocal(); return; }
  if (tg.closest('#simNow')) { if (suspended()) { toast(t('La tienda está suspendida', 'The store is suspended'), 'x'); return; } if (!S.open) { toast(t('El local está cerrado', 'The store is closed'), 'x'); return; } simOrder(); return; }
  const ec = tg.closest('[data-edcat]'); if (ec) { S.edCat = ec.dataset.edcat; save(); renderLocal(); return; }
  const pz = tg.closest('[data-pause]'); if (pz) { const p = prodOf(pz.dataset.pause); p.paused = !p.paused; save(); renderLocal(); renderClient(); toast(p.paused ? `${esc(L(p.name))}: ${t('sin stock', 'out of stock')}` : `${esc(L(p.name))}: ${t('visible otra vez', 'visible again')}`); return; }
  const dl = tg.closest('[data-del]'); if (dl) { const p = prodOf(dl.dataset.del); S.prods = S.prods.filter(x => x !== p); S.cart = S.cart.filter(c => c.pid !== p.id); save(); renderLocal(); renderClient(); toast(`${t('Eliminado', 'Deleted')}: ${esc(L(p.name))}`, 'trash'); return; }
  if (tg.closest('#newProd')) {
    modal(`<h3>${t('Nuevo producto', 'New product')}</h3><p style="color:var(--mut);margin:0 0 12px;font-size:13px">${t('En', 'In')} ${esc(L(S.cats.find(c => c.id === S.edCat).name))}</p>
      <div class="f"><label for="npName">${t('Nombre', 'Name')}</label><input class="inp" id="npName" value="${t('Hamburguesa picante', 'Spicy burger')}"></div>
      <div class="f"><label for="npDesc">${t('Descripción', 'Description')}</label><input class="inp" id="npDesc" value="${t('Jalapeños, cheddar y salsa sriracha.', 'Jalapeños, cheddar and sriracha.')}"></div>
      <div class="row"><div class="f" style="flex:1"><label for="npPrice">${t('Precio', 'Price')}</label><input class="inp" id="npPrice" type="number" min="0" step="100" value="10200"></div>
      <div class="f" style="flex:1"><label for="npImg">${t('Ilustración', 'Illustration')}</label><select class="inp" id="npImg">${Object.keys(FOOD).map(k => `<option value="${k}">${k}</option>`).join('')}</select></div></div>
      <div class="err" id="npErr"></div><div class="acts"><button class="btn" id="mCancel">${t('Cancelar', 'Cancel')}</button><button class="btn btn-or" id="npSave">${t('Guardar', 'Save')}</button></div>`);
    return;
  }
  if (tg.closest('#npSave')) {
    const n = $('#npName').value.trim(); const pr = +$('#npPrice').value;
    if (n.length < 2 || !(pr > 0)) { $('#npErr').textContent = t('Completá nombre y precio.', 'Fill in name and price.'); return; }
    const d = $('#npDesc').value.trim();
    S.prods.push({ id: uid('p'), cat: S.edCat, img: $('#npImg').value, name: { es: n, en: n }, desc: { es: d, en: d }, price: Math.round(pr), variants: [], extras: [], paused: false, tag: { es: 'Nuevo', en: 'New' } });
    closeModal(); save(); renderLocal(); renderClient(); toast(t('Producto publicado en el menú', 'Product published to the menu')); return;
  }
  if (tg.closest('#mCancel')) { closeModal(); return; }
  // ── super admin
  const ap = tg.closest('[data-approve]'); if (ap) { const s = S.stores.find(x => x.id === ap.dataset.approve); s.status = 'active'; audit(`Aprobó ${s.name}`, `Approved ${s.name}`); save(); render(); toast(`${esc(s.name)} ${t('aprobada: ya puede publicar su menú', 'approved: it can publish its menu')}`); return; }
  const sp = tg.closest('[data-suspend]');
  if (sp) {
    const s = S.stores.find(x => x.id === sp.dataset.suspend);
    modal(`<h3>${t('Suspender', 'Suspend')} ${esc(s.name)}</h3><p style="color:var(--mut);font-size:13px;margin:0 0 12px">${t('El menú público deja de verse y el dueño ve el motivo en su panel.', 'The public menu goes offline and the owner sees the reason in their dashboard.')}</p>
      <div class="f"><label for="spReason">${t('Motivo', 'Reason')}</label><select class="inp" id="spReason"><option value="0">${t('Contenido no permitido', 'Prohibited content')}</option><option value="1">${t('Falta de pago', 'Non-payment')}</option><option value="2">${t('Reclamos de clientes', 'Customer complaints')}</option></select></div>
      <div class="acts"><button class="btn" id="mCancel">${t('Cancelar', 'Cancel')}</button><button class="btn btn-or" style="background:var(--bad);border-color:var(--bad)" data-dosuspend="${s.id}">${t('Suspender', 'Suspend')}</button></div>`);
    return;
  }
  const ds = tg.closest('[data-dosuspend]');
  if (ds) {
    const s = S.stores.find(x => x.id === ds.dataset.dosuspend); const R = [{ es: 'Contenido no permitido', en: 'Prohibited content' }, { es: 'Falta de pago', en: 'Non-payment' }, { es: 'Reclamos de clientes', en: 'Customer complaints' }];
    s.status = 'suspended'; s.reason = R[+$('#spReason').value]; audit(`Suspendió ${s.name}: ${s.reason.es}`, `Suspended ${s.name}: ${s.reason.en}`);
    closeModal(); save(); render(); toast(`${esc(s.name)} ${t('suspendida', 'suspended')}${s.id === 'st_brasa' ? ' · ' + t('mirá la pestaña Cliente', 'check the Customer tab') : ''}`, 'shield'); return;
  }
  const ra = tg.closest('[data-reactivate]'); if (ra) { const s = S.stores.find(x => x.id === ra.dataset.reactivate); s.status = 'active'; s.reason = null; audit(`Reactivó ${s.name}`, `Reactivated ${s.name}`); save(); render(); toast(`${esc(s.name)} ${t('reactivada', 'reactivated')}`); return; }
  if (tg.closest('[data-imp]')) { audit('Impersonó a Brasa & Masa (sesión de soporte)', 'Impersonated Brasa & Masa (support session)'); S.view = S.split && innerWidth > 1180 ? 'client' : 'local'; S.unseen = 0; save(); render(); toast(t('Entraste como dueño de Brasa & Masa · queda en el registro de auditoría', 'Signed in as the owner of Brasa & Masa · logged in the audit trail'), 'eye'); return; }
  const md = tg.closest('[data-mod]'); if (md) { const [id, r] = md.dataset.mod.split(':'); const m = S.mods.find(x => x.id === id); m.done = r; audit(`${r === 'removed' ? 'Quitó' : 'Mantuvo'} contenido de ${m.store}`, `${r === 'removed' ? 'Removed' : 'Kept'} content from ${m.store}`); save(); render(); return; }
  if (tg.id === 'modal') closeModal();
});
document.addEventListener('input', e => {
  const tg = e.target;
  if (tg.id === 'q') { q = tg.value; const pos = tg.selectionStart; renderClient(); const n = $('#q'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } return; }
  if (tg.dataset.f) { S.form[tg.dataset.f] = tg.value; save(); const err = $('#cErr'); if (err) err.textContent = ''; return; }
  if (tg.dataset.var && sheet) { const [gi, oi] = tg.dataset.var.split(':').map(Number); sheet.vars[gi] = oi; sheet.note = ($('#pnote') || {}).value || ''; renderClient(); return; }
  if (tg.dataset.extra !== undefined && sheet) { const xi = +tg.dataset.extra; sheet.extras = tg.checked ? [...sheet.extras, xi] : sheet.extras.filter(x => x !== xi); sheet.note = ($('#pnote') || {}).value || ''; renderClient(); return; }
});
document.addEventListener('change', e => {
  const tg = e.target;
  if (tg.dataset.f === 'zone') { S.form.zone = tg.value; save(); renderClient(); return; }
  if (tg.dataset.price) { const p = prodOf(tg.dataset.price); const v = Math.max(0, Math.round(+tg.value || 0)); p.price = v; save(); renderClient(); toast(`${esc(L(p.name))}: ${money(v)}`); }
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('#modal').hidden) closeModal(); else if (sheet) { sheet = null; renderClient(); } }
  if (e.key === 'Enter' && e.target.matches('.catl .ci')) { e.target.click(); }
});
let rw = innerWidth; addEventListener('resize', () => { if ((rw > 1180) !== (innerWidth > 1180)) { rw = innerWidth; render(); } });

/* ═══ Init ════════════════════════════════════════════════ */
$('#stamp').textContent = t('Demo recreada · datos de ejemplo', 'Recreated demo · sample data');
if (!S.sse.length) { sse('ping', {}); }
render();
scheduleSim(true);
})();
