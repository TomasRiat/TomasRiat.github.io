/* Núcleo de la demo: estado, motor de precios, formatos, íconos, modales y navegación. */
(function () {
  const KEY = 'demo-carniceria-precios-v7';
  const clone = (o) => JSON.parse(JSON.stringify(o));

  /* ---------------- Íconos ---------------- */
  const P = {
    panel: '<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>',
    tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    clip: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/>',
    box: '<path d="M21 8 12 3 3 8v8l9 5 9-5Z"/><path d="m3 8 9 5 9-5M12 13v8"/>',
    boxes: '<path d="M3 7h8v6H3zM13 7h8v6h-8zM8 15h8v6H8z"/>',
    truck: '<path d="M2 6h11v10H2zM13 10h4l4 4v2h-8"/><circle cx="6" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    x: '<path d="M18 6 6 18M6 6l12 12"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    warn: '<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4M12 17h.01"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3.5 3.5 0 0 0 6 0L5 7ZM19 7l-3 7a3.5 3.5 0 0 0 6 0l-3-7Z"/>',
    print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/>',
    chat: '<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12Z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
    up: '<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>',
    out: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
    cal: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    knife: '<path d="M3 20 14.5 8.5"/><path d="M14.5 8.5 19 4c1.2 1.2 1.6 4.4-1 7l-3.5 3.5-2-2"/>',
    door: '<path d="M14 4h5v16h-5M3 20V4l9-1v18l-9-1Z"/><path d="M9 12h.01"/>',
    money: '<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>',
    edit: '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
    snow: '<path d="M12 2v20M4.9 4.9l14.2 14.2M2 12h20M4.9 19.1 19.1 4.9"/>',
    pct: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
  };
  const I = (n, cls) => `<svg class="i ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || ''}</svg>`;
  const MARK = '<svg viewBox="0 0 24 24"><path d="M6.5 5.5c3.6-2.3 10.4-1.6 12.6 2.7 2.2 4.3-1.2 9.6-6.4 10.6-5.2 1-9.4-1.6-10-5.4-.5-3.2 1.2-6.2 3.8-7.9Z"/><circle cx="14.5" cy="10" r="2"/><path d="M8 14c1.5 1 3.5 1.3 5.5.8"/></svg>';

  /* ---------------- Estado ---------------- */
  function init() {
    const s = clone(window.SEED);
    window.S = s;
    Object.values(s.cortes).forEach((c) => { c.pv = propuesto(c); });
    s.pedidos.forEach((p) => p.items.forEach((it) => { it.p = s.cortes[it.c].pv[p.canal]; }));
    // Pedidos ya despachados: con peso real y remito
    let r = 731;
    s.pedidos.filter((p) => p.estado === 'despachado' || p.estado === 'listo').forEach((p) => {
      p.items.forEach((it) => { it.real = +(it.kg * (0.97 + Math.random() * 0.06)).toFixed(2); });
      p.remito = p.estado === 'listo' ? 'HC 000733' : 'HC 000' + String(r++);
      p.erp = p.estado === 'listo' ? 'pend' : 'ok';
    });
    s.remitoSig = 734;
    s.pedidos.filter((p) => p.estado === 'armado').forEach((p) => { p.items[0].real = +(p.items[0].kg * 1.02).toFixed(2); p.items[1].real = +(p.items[1].kg * 0.98).toFixed(2); });
    s.snap = null; s.cambiosPend = [];
    s.permisos = {}; Object.entries(s.usuarios).forEach(([id, u]) => { s.permisos[id] = clone(PLANTILLAS[u.plantilla].p); });
    s.logPermisos = [];
    s.rol = 'admin';
    return s;
  }
  function load() {
    try { const t = localStorage.getItem(KEY); if (t) return JSON.parse(t); } catch (e) {}
    return null;
  }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(window.S)); } catch (e) {} }
  function reset() { try { localStorage.removeItem(KEY); } catch (e) {} window.S = null; window.S = init(); const rol = sessionRol(); if (rol) window.S.rol = rol; save(); }
  function sessionRol() { try { return localStorage.getItem('demo-carniceria-precios-rol'); } catch (e) { return null; } }

  /* ---------------- Motor de precios ---------------- */
  const esBase = (ref) => !!window.S.bases[ref];
  function refCosto(ref) { return esBase(ref) ? window.S.bases[ref].costo : costo(ref); }
  function costo(id) { const c = window.S.cortes[id]; return refCosto(c.ref) * c.coef; }
  function margen(c) { return c.mg || window.S.margenes[c.cat]; }
  const rnd = (v, step) => Math.round(v / step) * step;
  function propuesto(c) {
    if (c.fijo) return { min: c.fijo.min, may: c.fijo.may };
    const k = costo(c.id), m = margen(c), R = window.S.redondeo;
    return { min: rnd(k * (1 + m.min), R.min), may: rnd(k * (1 + m.may), R.may) };
  }
  function pendientes() {
    return Object.values(window.S.cortes).filter((c) => { const p = propuesto(c); return p.min !== c.pv.min || p.may !== c.pv.may; });
  }
  function raiz(id) { let r = window.S.cortes[id].ref; let g = 0; while (!esBase(r) && g++ < 10) r = window.S.cortes[r].ref; return r; }
  function hijos(id) { return Object.values(window.S.cortes).filter((c) => c.ref === id); }
  function descendientes(id) { const out = []; hijos(id).forEach((h) => { out.push(h); out.push(...descendientes(h.id)); }); return out; }
  function deBase(b) { return Object.values(window.S.cortes).filter((c) => raiz(c.id) === b); }
  function snapshot() {
    const s = window.S;
    if (s.snap) return;
    s.snap = { bases: Object.fromEntries(Object.entries(s.bases).map(([k, b]) => [k, b.costo])), cortes: Object.fromEntries(Object.values(s.cortes).map((c) => [c.id, { coef: c.coef, ref: c.ref, fijo: c.fijo || null, mg: c.mg || null }])), margenes: clone(s.margenes) };
  }
  function descartar() {
    const s = window.S; if (!s.snap) return;
    Object.entries(s.snap.bases).forEach(([k, v]) => { s.bases[k].costo = v; });
    Object.entries(s.snap.cortes).forEach(([k, v]) => { const c = s.cortes[k]; c.coef = v.coef; c.ref = v.ref; if (v.fijo) c.fijo = v.fijo; else delete c.fijo; if (v.mg) c.mg = v.mg; else delete c.mg; });
    s.margenes = s.snap.margenes; s.snap = null; s.cambiosPend = []; save();
  }
  function aplicar() {
    const s = window.S, pend = pendientes();
    if (!pend.length) return 0;
    let tot = 0;
    pend.forEach((c) => { const p = propuesto(c); tot += (p.min / c.pv.min - 1) * 100; c.pv = p; });
    s.historial.unshift({ fecha: new Date().toISOString(), usuario: U().nombre, motivo: s.cambiosPend.length ? s.cambiosPend.join(' · ') : 'Ajuste de precios', cortes: pend.length, prom: +(tot / pend.length).toFixed(1) });
    s.snap = null; s.cambiosPend = []; s.erp.preciosPend = true; save();
    return pend.length;
  }

  /* ---------------- Formatos ---------------- */
  const $ = (v) => '$ ' + Math.round(v || 0).toLocaleString('es-AR');
  const $M = (v) => '$ ' + (v / 1e6).toLocaleString('es-AR', { minimumFractionDigits: 1, maximumFractionDigits: 1 }) + ' M';
  const kg = (v, dec) => (+v || 0).toLocaleString('es-AR', { minimumFractionDigits: dec == null ? 0 : dec, maximumFractionDigits: dec == null ? 2 : dec }) + ' kg';
  const pct = (v) => (v > 0 ? '+' : '') + v.toLocaleString('es-AR', { maximumFractionDigits: 1 }) + ' %';
  const DIAS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'];
  const ymd = (dt) => { const x = new Date(dt); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const hoy = () => ymd(new Date());
  function dia(f) {
    const t = hoy(); const m = new Date(); m.setDate(m.getDate() + 1);
    if (f === t) return 'Hoy'; if (f === ymd(m)) return 'Mañana';
    const x = new Date(f + 'T12:00:00'); return DIAS[x.getDay()] + ' ' + String(x.getDate()).padStart(2, '0') + '/' + String(x.getMonth() + 1).padStart(2, '0');
  }
  function fecha(iso) { const x = new Date(iso); return DIAS[x.getDay()] + ' ' + String(x.getDate()).padStart(2, '0') + '/' + String(x.getMonth() + 1).padStart(2, '0'); }
  function hora(iso) { const x = new Date(iso); return String(x.getHours()).padStart(2, '0') + ':' + String(x.getMinutes()).padStart(2, '0'); }
  function fechaHora(iso) { const f = ymd(iso); return (f === hoy() ? 'Hoy' : fecha(iso)) + ' · ' + hora(iso); }
  const esc = (t) => String(t == null ? '' : t).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));

  /* ---------------- Helpers de negocio ---------------- */
  const U = () => window.S.usuarios[window.S.rol];
  const cli = (id) => window.S.clientes.find((c) => c.id === id);
  const corte = (id) => window.S.cortes[id];
  const cat = (id) => window.S.categorias.find((c) => c.id === id);
  const kgPed = (p, real) => p.items.reduce((a, it) => a + (real && it.real != null ? it.real : it.kg), 0);
  const totPed = (p) => p.items.reduce((a, it) => a + (it.real != null ? it.real : it.kg) * it.p, 0);
  function reservado(id) { return window.S.pedidos.filter((p) => p.estado === 'pendiente' || p.estado === 'armado').reduce((a, p) => a + p.items.filter((it) => it.c === id).reduce((b, it) => b + it.kg, 0), 0); }
  const ESTADOS = { pendiente: ['Pendiente', 'b-warn'], armado: ['En armado', 'b-info'], listo: ['Listo para salir', 'b-ok'], despachado: ['Despachado', 'b-n'] };
  const estadoBadge = (e) => `<span class="badge ${ESTADOS[e][1]}"><i></i>${ESTADOS[e][0]}</span>`;
  const canalBadge = (c) => c === 'may' ? '<span class="badge b-may">Mayorista</span>' : '<span class="badge b-min">Minorista</span>';
  const perm = (uid) => (window.S.permisos || {})[uid || window.S.rol] || { x: {} };
  const ve = (m, uid) => { const v = perm(uid)[m]; return !!v && v !== 'no'; };
  const edita = (m, uid) => perm(uid)[m] === 'editar';
  const extra = (k, uid) => !!perm(uid).x[k];
  const modulos = (uid) => NAV.map((n) => n[0]).filter((m) => ve(m, uid));
  const ROLES = new Proxy({}, { get: (_, uid) => modulos(uid) });
  const puede = (q) => ({ precios: () => edita('precios'), salidaSinPedido: () => edita('salidas'), autorizar: () => extra('autorizar') }[q] || (() => false))();
  function entrarComo(uid) {
    try { localStorage.setItem('demo-carniceria-precios-rol', uid); } catch (e) {}
    window.S.rol = uid; save();
    document.querySelectorAll('.toast').forEach((t) => t.remove());
    toast('Ahora ves la demo como ' + window.S.usuarios[uid].nombre, uid === 'admin' ? 'Acceso completo.' : 'El menú y los botones cambian según sus permisos.');
    history.replaceState(null, '', '#' + (modulos(uid)[0] || 'panel')); route(); window.scrollTo(0, 0);
  }

  /* ---------------- Modal / toast ---------------- */
  function modal(o) {
    const ov = document.createElement('div');
    ov.className = 'ov' + (o.drawer ? ' dr' : '');
    ov.innerHTML = `<div class="modal ${o.cls || ''}" role="dialog" aria-modal="true">
      <div class="mh"><div><h3>${o.title}</h3>${o.sub ? `<p>${o.sub}</p>` : ''}</div><button class="iconbtn" data-x aria-label="Cerrar">${I('x')}</button></div>
      <div class="mb">${o.body}</div>${o.foot ? `<div class="mf">${o.foot}</div>` : ''}</div>`;
    document.body.appendChild(ov);
    requestAnimationFrame(() => ov.classList.add('on'));
    const close = () => { ov.classList.remove('on'); setTimeout(() => ov.remove(), 200); document.removeEventListener('keydown', esc_); };
    const esc_ = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', esc_);
    ov.addEventListener('mousedown', (e) => { if (e.target === ov) close(); });
    ov.querySelectorAll('[data-x]').forEach((b) => b.addEventListener('click', close));
    const api = { el: ov, close, q: (s) => ov.querySelector(s), qa: (s) => ov.querySelectorAll(s) };
    if (o.mount) o.mount(api);
    return api;
  }
  function toast(t, sub, type) {
    let box = document.querySelector('.toasts');
    if (!box) { box = document.createElement('div'); box.className = 'toasts'; document.body.appendChild(box); }
    const el = document.createElement('div');
    el.className = 'toast ' + (type || '');
    el.innerHTML = `<div class="ic">${I(type === 'w' ? 'warn' : 'check')}</div><div><b>${t}</b>${sub ? `<span>${sub}</span>` : ''}</div>`;
    box.appendChild(el);
    requestAnimationFrame(() => el.classList.add('on'));
    setTimeout(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 250); }, 3400);
  }

  /* ---------------- Shell y navegación ---------------- */
  const NAV = [
    ['panel', 'Panel', 'panel', 'General'],
    ['precios', 'Precios', 'tag', 'General'],
    ['erp', 'Conexión con SisGes', 'link', 'General'],
    ['pedidos', 'Carga de pedidos', 'clip', 'Ventas'],
    ['clientes', 'Clientes', 'users', 'Ventas'],
    ['armado', 'Armado de pedidos', 'box', 'Depósito'],
    ['stock', 'Stock', 'boxes', 'Depósito'],
    ['salidas', 'Salidas de depósito', 'door', 'Depósito'],
    ['usuarios', 'Usuarios y permisos', 'lock', 'Administración'],
  ];
  function contadores() {
    const s = window.S;
    return {
      precios: pendientes().length,
      pedidos: s.pedidos.filter((p) => p.estado === 'pendiente').length,
      armado: s.pedidos.filter((p) => p.estado === 'pendiente' || p.estado === 'armado').length,
      salidas: s.pedidos.filter((p) => p.estado === 'listo').length + s.salidas.filter((x) => x.estado === 'sinautorizar').length,
      stock: Object.values(s.cortes).filter((c) => c.stock < c.minimo).length,
      erp: (s.erp.preciosPend ? 1 : 0) + s.pedidos.filter((p) => p.erp === 'pend').length,
    };
  }
  function renderSide(actual) {
    const allowed = ROLES[window.S.rol], cnt = contadores(), u = U();
    let sec = '', html = '';
    NAV.filter((n) => allowed.includes(n[0])).forEach(([id, txt, ic, sc]) => {
      if (sc !== sec) { html += `<div class="sec">${sc}</div>`; sec = sc; }
      html += `<a href="#${id}" class="${id === actual ? 'on' : ''}">${I(ic)}${txt}${cnt[id] ? `<span class="cnt">${cnt[id]}</span>` : ''}</a>`;
    });
    document.querySelector('.side').innerHTML = `
      <div class="brand"><div class="mark">${MARK}</div><div><b>DEL VALLE</b><small>Carnicería · Mayorista y minorista</small></div></div>
      <nav class="nav">${html}</nav>
      <div class="foot">
        <div class="user"><div class="avatar">${u.inicial}</div><div><b>${u.nombre}</b><small>${u.rol}</small></div><a class="iconbtn" href="index.html" title="Cambiar de usuario">${I('out')}</a></div>
        <button class="btn ghost sm" data-reset>${I('reset')} Reiniciar datos de la demo</button>
        <div class="made">Demo de portfolio<br>Datos ficticios de ejemplo</div>
      </div>`;
    document.querySelector('[data-reset]').onclick = () => { reset(); toast('Demo reiniciada', 'Se restauraron los datos de ejemplo.'); route(); };
  }
  function route() {
    const s = window.S, allowed = ROLES[s.rol];
    let v = (location.hash || '').slice(1).split('/')[0];
    if (!allowed.includes(v)) {
      const n = NAV.find((x) => x[0] === v);
      if (n) toast('Sin acceso a ' + n[1], `${U().nombre} no tiene permiso para esta sección.`, 'w');
      v = allowed[0];
      history.replaceState(null, '', '#' + v);
    }
    renderBarra();
    const arg = (location.hash || '').split('/')[1];
    renderSide(v);
    const out = window.VIEWS[v](arg);
    document.querySelector('.top h1').textContent = out.title;
    document.querySelector('.top .sub').textContent = out.sub || '';
    document.querySelector('.top .acts').innerHTML = out.acts || '';
    const el = document.querySelector('#view');
    el.innerHTML = out.html;
    out.mount && out.mount(el);
    document.querySelector('.side').classList.remove('open');
    document.querySelector('.scrim').classList.remove('on');
    document.title = out.title + ' · Carnes Del Valle';
  }
  function renderBarra() {
    const s = window.S, bar = document.querySelector('.demobar'); if (!bar) return;
    const u = U(), otro = s.rol !== 'admin';
    const opts = Object.entries(s.usuarios).filter(([, x]) => x.activo !== false).map(([id, x]) => `<option value="${id}" ${id === s.rol ? 'selected' : ''}>${x.nombre} · ${x.rol}</option>`).join('');
    bar.className = 'demobar' + (otro ? ' otro' : '');
    bar.innerHTML = `${I('eye')}<span>${otro ? `Estás viendo la demo como <b>${u.nombre}</b> (${u.rol}): solo aparece lo que le permiten sus permisos.` : 'Demo: podés ver el sistema como cualquier usuario.'}</span>
      <label class="dsel">Ver como <select data-como>${opts}</select></label>${otro ? `<button class="btn sm" data-volver>Volver a ${s.usuarios.admin.nombre}</button>` : ''}`;
    bar.querySelector('[data-como]').onchange = (e) => entrarComo(e.target.value);
    const vb = bar.querySelector('[data-volver]'); if (vb) vb.onclick = () => entrarComo('admin');
  }
  function refresh() { save(); const y = window.scrollY; route(); window.scrollTo(0, y); }

  function boot() {
    window.S = load() || init();
    const r = sessionRol(); if (r && window.S.usuarios[r] && window.S.usuarios[r].activo !== false) window.S.rol = r;
    save();
    document.querySelector('.burger').onclick = () => { document.querySelector('.side').classList.add('open'); document.querySelector('.scrim').classList.add('on'); };
    document.querySelector('.scrim').onclick = () => { document.querySelector('.side').classList.remove('open'); document.querySelector('.scrim').classList.remove('on'); };
    window.addEventListener('hashchange', () => { route(); window.scrollTo(0, 0); });
    route();
  }

  function descargar(nombre, filas) {
    const cel = (v) => { const t = typeof v === 'number' ? String(v).replace('.', ',') : String(v == null ? '' : v); return /[;"\n]/.test(t) ? '"' + t.replace(/"/g, '""') + '"' : t; };
    const csv = '\ufeff' + filas.map((r) => r.map(cel).join(';')).join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = nombre;
    document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  const MODULOS = [
    ['panel', 'Panel', 'Resumen del día, ventas y alertas.'],
    ['precios', 'Precios', 'Ver: consulta las listas. Editar: cambia costos y publica precios.'],
    ['erp', 'Conexión con SisGes', 'Ver: estado del intercambio. Editar: exporta listas y pedidos.'],
    ['pedidos', 'Carga de pedidos', 'Ver: consulta pedidos. Editar: carga y elimina pedidos.'],
    ['clientes', 'Clientes', 'Ver: datos y movimientos. Editar: actualiza desde SisGes.'],
    ['armado', 'Armado de pedidos', 'Ver: tablero de armado. Editar: pesa y cierra pedidos.'],
    ['stock', 'Stock', 'Ver: existencias y movimientos. Editar: ingresos, desposte y cuadre.'],
    ['salidas', 'Salidas de depósito', 'Ver: registro de salidas. Editar: controla y registra salidas.'],
    ['usuarios', 'Usuarios y permisos', 'Editar: crea usuarios y cambia lo que ve cada uno.'],
  ];
  const P_ = (o, x) => ({ panel: 'no', precios: 'no', erp: 'no', pedidos: 'no', clientes: 'no', armado: 'no', stock: 'no', salidas: 'no', usuarios: 'no', ...o, x: { costos: false, saldos: false, autorizar: false, ...x } });
  const PLANTILLAS = {
    duenios: { nombre: 'Dueños', p: P_({ panel: 'ver', precios: 'editar', erp: 'editar', pedidos: 'editar', clientes: 'editar', armado: 'editar', stock: 'editar', salidas: 'editar', usuarios: 'editar' }, { costos: true, saldos: true, autorizar: true }) },
    ventas: { nombre: 'Ventas y mostrador', p: P_({ panel: 'ver', precios: 'ver', pedidos: 'editar', clientes: 'ver' }, { saldos: true }) },
    deposito: { nombre: 'Depósito y armado', p: P_({ pedidos: 'ver', armado: 'editar', stock: 'editar', salidas: 'editar' }) },
    porton: { nombre: 'Control de portón', p: P_({ armado: 'ver', salidas: 'editar' }) },
    encargado: { nombre: 'Encargado', p: P_({ panel: 'ver', precios: 'ver', erp: 'ver', pedidos: 'editar', clientes: 'ver', armado: 'editar', stock: 'editar', salidas: 'editar' }, { saldos: true, autorizar: true }) },
  };

  window.M = { MODULOS, PLANTILLAS, ve, edita, extra, modulos, entrarComo, load, descargar, I, MARK, save, reset, init, costo, refCosto, margen, propuesto, pendientes, raiz, hijos, descendientes, deBase, esBase, snapshot, descartar, aplicar, $, $M, kg, pct, dia, fecha, hora, fechaHora, hoy, ymd, esc, U, cli, corte, cat, kgPed, totPed, reservado, ESTADOS, estadoBadge, canalBadge, ROLES, puede, modal, toast, route, refresh, boot, rnd };
})();
