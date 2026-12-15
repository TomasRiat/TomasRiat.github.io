/* Pantallas de la demo. */
(function () {
  const { I, $, $M, kg, pct, dia, fecha, hora, fechaHora, hoy, esc, cli, corte, cat, kgPed, totPed, reservado, estadoBadge, canalBadge, modal, toast, refresh, puede } = M;
  const VIEWS = {};
  const go = (h) => { location.hash = h; };
  const catOrder = () => window.S.categorias.map((c) => c.id);
  const cortesOrd = () => Object.values(window.S.cortes).sort((a, b) => a.orden - b.orden);
  const refNombre = (ref) => (M.esBase(ref) ? window.S.bases[ref].nombre : corte(ref).nombre);
  const refBadge = (c) => `<span class="ref ${M.esBase(c.ref) ? '' : 'c'}">${M.esBase(c.ref) ? '' : I('link')}${esc(refNombre(c.ref))}<span class="muted">× ${c.coef.toLocaleString('es-AR', { minimumFractionDigits: 2 })}</span></span>`;
  const stockEstado = (c) => {
    const disp = c.stock - reservado(c.id);
    if (c.stock <= 0) return ['Sin stock', 'b-crit', 'var(--crit)'];
    if (c.stock < c.minimo) return ['Bajo mínimo', 'b-crit', 'var(--crit)'];
    if (disp < c.minimo) return ['Comprometido', 'b-warn', 'var(--warn)'];
    return ['OK', 'b-ok', 'var(--ok)'];
  };
  const optCortes = (sel, canal) => window.S.categorias.map((ct) => `<optgroup label="${ct.nombre}">${cortesOrd().filter((c) => c.cat === ct.id).map((c) => `<option value="${c.id}" ${c.id === sel ? 'selected' : ''}>${esc(c.nombre)}${canal ? ' · ' + $(c.pv[canal]) : ''}</option>`).join('')}</optgroup>`).join('');
  const resumenItems = (items) => items.map((it) => `${corte(it[0]).nombre} ${kg(it[1])}`).join(', ');

  /* ================= PANEL ================= */
  VIEWS.panel = () => {
    const S = window.S, h = hoy();
    // Qué puede ver este usuario: el panel solo muestra lo que corresponde a sus permisos
    const vPed = M.ve('pedidos'), vArm = M.ve('armado'), vSt = M.ve('stock'), vPre = M.ve('precios'), vUb = M.ve('erp'), vSal = M.ve('salidas'), vCli = M.ve('clientes');
    const deHoy = S.pedidos.filter((p) => p.entrega.fecha === h);
    const totHoy = deHoy.reduce((a, p) => a + totPed(p), 0);
    const may = deHoy.filter((p) => p.canal === 'may').reduce((a, p) => a + totPed(p), 0);
    const porArmar = S.pedidos.filter((p) => p.estado === 'pendiente' || p.estado === 'armado');
    const listos = S.pedidos.filter((p) => p.estado === 'listo');
    const bajos = Object.values(S.cortes).filter((c) => c.stock < c.minimo);
    const pend = M.pendientes();
    const ex = S.clientes.filter((c) => c.limite > 0 && c.saldo > c.limite);
    const sinAut = S.salidas.filter((x) => x.estado === 'sinautorizar');
    const nuevasCompras = Object.entries(S.bases).filter(([, b]) => b.ultimaCompra && b.ultimaCompra.costo !== b.costo);

    const alertas = [];
    if (M.edita('precios')) {
      nuevasCompras.forEach(([k, b]) => { const v = (b.ultimaCompra.costo / b.costo - 1) * 100; alertas.push(['b', 'tag', `${b.nombre}: la última compra vino ${pct(v)}`, `${$(b.ultimaCompra.costo)}/kg contra ${$(b.costo)} del costo actual · ${M.deBase(k).length} cortes relacionados`, '#precios', 'Revisar']); });
      if (pend.length) alertas.push(['b', 'tag', `${pend.length} cortes con precio nuevo sin publicar`, 'Revisá y aplicá desde Precios', '#precios', 'Ver']);
    }
    if (M.edita('erp')) {
      if (S.erp.preciosPend) alertas.push(['b', 'link', 'Listas nuevas sin pasar a SisGes', 'Exportalas para que SisGes facture con los precios nuevos', '#erp', 'Exportar']);
      const pu = S.pedidos.filter((p) => p.erp === 'pend');
      if (pu.length) alertas.push(['b', 'link', `${pu.length} pedido${pu.length > 1 ? 's' : ''} armado${pu.length > 1 ? 's' : ''} para pasar a SisGes`, 'Con el peso real, para el remito y la factura', '#erp', 'Ver']);
    }
    if (vSal && M.extra('autorizar')) sinAut.forEach((x) => alertas.push(['c', 'door', `Salida sin pedido sin autorizar (${x.tipo === 'merma' ? 'merma' : x.tipo})`, `${resumenItems(x.detalle)} · ${hora(x.fecha)} · ${x.controlo}`, '#salidas', 'Ver']));
    if (vCli && M.extra('saldos')) ex.forEach((c) => alertas.push(['w', 'money', `${c.nombre} superó su límite de crédito`, `Saldo ${$(c.saldo)} · límite ${$(c.limite)}`, '#clientes', 'Ver']));
    if (vSt && bajos.length) alertas.push(['w', 'boxes', `${bajos.length} cortes bajo el mínimo de stock`, bajos.slice(0, 4).map((c) => c.nombre).join(', ') + (bajos.length > 4 ? '…' : ''), '#stock', 'Ver']);
    if (vSal && listos.length) alertas.push(['o', 'truck', `${listos.length} pedido${listos.length > 1 ? 's' : ''} listo${listos.length > 1 ? 's' : ''} para salir`, listos.map((p) => cli(p.cli).nombre).join(', '), '#salidas', 'Controlar']);
    if (vPed && !M.edita('precios')) { const pp = S.pedidos.filter((p) => p.estado === 'pendiente'); if (pp.length) alertas.push(['o', 'clip', `${pp.length} pedidos cargados esperando armado`, 'Seguí el estado de cada uno en Carga de pedidos', '#pedidos', 'Ver']); }

    const kpis = [];
    if (vPed || vArm) kpis.push(`<div class="kpi"><div class="k">${I('money')}Pedidos para hoy</div><div class="v">${vPed ? $(totHoy) : deHoy.length}</div><div class="s"><b>${deHoy.length}</b> pedidos · ${kg(deHoy.reduce((a, p) => a + kgPed(p, true), 0), 0)}</div></div>`);
    if (vPed) kpis.push(`<div class="kpi"><div class="k">${I('pct')}Mayorista / minorista hoy</div><div class="v">${totHoy ? Math.round(may / totHoy * 100) : 0} % <span style="font-size:15px;color:var(--muted)">/ ${totHoy ? 100 - Math.round(may / totHoy * 100) : 0} %</span></div><div class="s">${$(may)} mayorista · ${$(totHoy - may)} minorista</div></div>`);
    if (vArm) kpis.push(`<div class="kpi"><div class="k">${I('box')}Por armar</div><div class="v">${porArmar.length}</div><div class="s"><b>${listos.length}</b> listos para salir · ${kg(porArmar.reduce((a, p) => a + kgPed(p), 0), 0)} a pesar</div></div>`);
    if (vSt) kpis.push(`<div class="kpi"><div class="k">${I('boxes')}En cámara</div><div class="v">${kg(Object.values(S.cortes).reduce((a, c) => a + c.stock, 0), 0)}</div><div class="s"><b>${bajos.length}</b> cortes bajo el mínimo</div></div>`);
    if (vCli && !vArm) kpis.push(`<div class="kpi"><div class="k">${I('users')}Clientes con pedido</div><div class="v">${new Set(S.pedidos.filter((p) => p.estado !== 'despachado').map((p) => p.cli)).size}</div><div class="s">de ${S.clientes.length - 1} clientes</div></div>`);
    if (vPre && !vSt) kpis.push(`<div class="kpi"><div class="k">${I('tag')}Listas de precios</div><div class="v">${Object.keys(S.cortes).length}</div><div class="s">cortes · actualizadas ${fechaHora(S.historial[0].fecha)}</div></div>`);

    const bloqueAlertas = `<div class="card">
          <h2>Para resolver hoy <span class="r badge b-n">${alertas.length}</span></h2>
          <div class="list" style="margin-top:6px">${alertas.length ? alertas.map(([t, ic, a, b, href, btn]) => `<div class="li"><div class="ic ${t}">${I(ic)}</div><div class="tx"><b>${a}</b><span>${esc(b)}</span></div><a class="btn sm" href="${href}">${btn}</a></div>`).join('') : '<div class="empty">Nada pendiente para tu puesto.</div>'}</div>
        </div>`;
    const bloquePedidos = (vPed || vArm) ? `<div class="card" style="padding:0;overflow:hidden">
          <div style="padding:18px 18px 10px"><h2>Pedidos de hoy <a class="r btn sm ghost" href="#${vPed ? 'pedidos' : 'armado'}">Ver todos ${I('arrow')}</a></h2></div>
          <div style="overflow-x:auto"><table class="t"><thead><tr><th>N°</th><th>Cliente</th><th>Entrega</th>${vPed ? '<th class="r">Total</th>' : '<th class="r">Kg</th>'}<th>Estado</th></tr></thead><tbody>
          ${deHoy.sort((a, b) => a.entrega.turno.localeCompare(b.entrega.turno)).map((p) => `<tr class="click" data-p="${p.id}"><td class="mono">#${p.id}</td><td><b>${esc(cli(p.cli).nombre)}</b><div>${canalBadge(p.canal)}</div></td><td>${p.entrega.turno}<div class="muted" style="font-size:12px">${p.entrega.modo === 'reparto' ? 'Reparto' : 'Retira'}</div></td><td class="r num"><b>${vPed ? $(totPed(p)) : kg(kgPed(p, true), 1)}</b></td><td>${estadoBadge(p.estado)}</td></tr>`).join('')}
          </tbody></table></div>
        </div>` : '';
    const bloquePrecios = vPre ? `<div class="card">
          <h2>Últimos cambios de precio</h2>
          <div class="list" style="margin-top:6px">${S.historial.slice(0, 4).map((x) => `<div class="li"><div class="ic">${I('clock')}</div><div class="tx"><b>${esc(x.motivo)}</b><span>${fechaHora(x.fecha)} · ${x.cortes} cortes · ${esc(x.usuario)}</span></div><div class="r delta up">${pct(x.prom)}</div></div>`).join('')}</div>
        </div>` : '';
    const grafico = vPed ? `<div class="card">
          <h2>Ventas de los últimos 7 días <span class="r muted" style="font-size:12px">millones de $</span></h2>
          <div class="legend"><span><i style="background:var(--may)"></i>Mayorista</span><span><i style="background:var(--min)"></i>Minorista</span></div>
          <div class="chart" id="ch"></div>
        </div>` : '';
    const fila = (a, b) => (a && b) ? `<div class="cols">${a}${b}</div>` : (a || b);

    return {
      title: 'Panel', sub: `Buen día, ${M.U().nombre} · ${fecha(new Date().toISOString())}`,
      acts: M.edita('pedidos') ? `<a class="btn pri" href="#pedidos/nuevo">${I('plus')}<span class="t">Nuevo pedido</span></a>` : '',
      html: `
      ${kpis.length ? `<div class="kpis">${kpis.slice(0, 4).join('')}</div>` : ''}
      ${fila(grafico, bloqueAlertas)}
      ${fila(bloquePedidos, bloquePrecios)}`,
      mount(el) {
        const ch = el.querySelector('#ch'); if (ch) barChart(ch, S.ventas7);
        el.querySelectorAll('[data-p]').forEach((r) => r.onclick = () => detallePedido(+r.dataset.p));
      },
    };
  };

  function barChart(box, data) {
    const W = 640, H = 250, pl = 34, pr = 6, pt = 10, pb = 28;
    const max = Math.ceil(Math.max(...data.map((d) => Math.max(d.may, d.min))) / 2) * 2;
    const gw = (W - pl - pr) / data.length, bw = Math.min(22, gw * 0.3);
    const y = (v) => pt + (H - pt - pb) * (1 - v / max);
    const bar = (x, v, color) => { const yy = y(v), hh = H - pb - yy, r = Math.min(4, hh); return `<path d="M${x},${H - pb} V${yy + r} Q${x},${yy} ${x + r},${yy} H${x + bw - r} Q${x + bw},${yy} ${x + bw},${yy + r} V${H - pb} Z" fill="${color}"/>`; };
    let g = '';
    for (let v = 0; v <= max; v += 2) g += `<line class="gl" x1="${pl}" x2="${W - pr}" y1="${y(v)}" y2="${y(v)}"/><text class="ax" x="${pl - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    data.forEach((d, i) => {
      const cx = pl + gw * i + gw / 2;
      g += bar(cx - bw - 1, d.may, 'var(--may)') + bar(cx + 1, d.min, 'var(--min)');
      const lab = i === data.length - 1 ? 'Hoy' : dia(d.d);
      g += `<text class="ax" x="${cx}" y="${H - 8}" text-anchor="middle">${lab}</text>`;
      g += `<rect class="hit" data-i="${i}" x="${pl + gw * i}" y="${pt}" width="${gw}" height="${H - pt - pb}" rx="6"/>`;
    });
    box.innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Ventas de los últimos 7 días, mayorista y minorista">${g}</svg><div class="tip"></div>`;
    const tip = box.querySelector('.tip');
    box.querySelectorAll('.hit').forEach((h) => {
      h.addEventListener('mouseenter', () => {
        const d = data[+h.dataset.i], i = +h.dataset.i;
        tip.innerHTML = `<div class="tt">${i === data.length - 1 ? 'Hoy (parcial)' : dia(d.d)}</div>
          <div class="tr"><span><i style="background:var(--may)"></i>Mayorista</span><b>${$(d.may * 1e6)}</b></div>
          <div class="tr"><span><i style="background:var(--min)"></i>Minorista</span><b>${$(d.min * 1e6)}</b></div>
          <div class="tr" style="margin-top:4px;border-top:1px solid var(--line);padding-top:4px"><span>Total</span><b>${$((d.may + d.min) * 1e6)}</b></div>`;
        const bb = box.getBoundingClientRect(), hb = h.getBoundingClientRect();
        let left = hb.left - bb.left + hb.width / 2 - 80; left = Math.max(0, Math.min(bb.width - 170, left));
        tip.style.left = left + 'px'; tip.style.top = '6px'; tip.classList.add('on');
      });
      h.addEventListener('mouseleave', () => tip.classList.remove('on'));
    });
  }

  /* ================= PRECIOS ================= */
  const PF = { cat: 'todas', q: '', soloPend: false };
  VIEWS.precios = () => {
    const S = window.S, ed = puede('precios'), vc = ed || M.extra('costos'), pend = M.pendientes(), pendIds = new Set(pend.map((c) => c.id));
    const snapB = S.snap ? S.snap.bases : null;
    const compras = Object.entries(S.bases).filter(([, b]) => b.ultimaCompra && b.ultimaCompra.costo !== b.costo);
    let lista = cortesOrd();
    if (PF.cat !== 'todas') lista = lista.filter((c) => c.cat === PF.cat);
    if (PF.q) lista = lista.filter((c) => c.nombre.toLowerCase().includes(PF.q.toLowerCase()));
    if (PF.soloPend) lista = lista.filter((c) => pendIds.has(c.id));
    const precioCell = (c, k) => {
      const nv = M.propuesto(c)[k], ov = c.pv[k];
      return nv !== ov ? `<span class="old num">${$(ov)}</span><span class="new num">${$(nv)}</span>` : `<b class="num">${$(ov)}</b>`;
    };
    let rows = '';
    catOrder().forEach((ct) => {
      const g = lista.filter((c) => c.cat === ct); if (!g.length) return;
      const m = S.margenes[ct];
      rows += `<tr class="grp"><td colspan="${vc ? 6 : 3}">${cat(ct).nombre}${vc ? ` <span class="muted" style="letter-spacing:.04em;text-transform:none;font-family:var(--f)">· margen ${Math.round(m.min * 100)} % minorista / ${Math.round(m.may * 100)} % mayorista</span>` : ''}</td></tr>`;
      g.forEach((c) => {
        const nv = M.propuesto(c).min, v = (nv / c.pv.min - 1) * 100;
        rows += `<tr class="click" data-c="${c.id}"><td><b>${esc(c.nombre)}</b> ${c.fijo ? `<span class="lock" title="Precio fijado a mano">${I('lock')}</span>` : ''}${M.hijos(c.id).length ? `<div class="muted" style="font-size:11.5px">${M.descendientes(c.id).length} relacionado${M.descendientes(c.id).length > 1 ? 's' : ''}</div>` : ''}</td>${vc ? `<td>${c.fijo ? '<span class="ref">Precio fijo</span>' : refBadge(c)}</td><td class="r num">${$(M.costo(c.id))}</td>` : ''}<td class="r">${vc ? precioCell(c, 'min') : `<b class="num">${$(c.pv.min)}</b>`}</td><td class="r">${vc ? precioCell(c, 'may') : `<b class="num">${$(c.pv.may)}</b>`}</td>${vc ? `<td class="r">${Math.abs(v) > 0.05 ? `<span class="delta ${v > 0 ? 'up' : 'dn'}">${pct(v)}</span>` : '<span class="muted">—</span>'}</td>` : ''}</tr>`;
      });
    });
    return {
      title: 'Precios', sub: 'Costos base, cortes relacionados y listas mayorista / minorista',
      acts: `<button class="btn" data-a="hist">${I('clock')}<span class="t">Historial</span></button><button class="btn" data-a="wa">${I('chat')}<span class="t">Lista por WhatsApp</span></button><button class="btn" data-a="piz">${I('print')}<span class="t">Pizarra</span></button>${ed ? `<button class="btn pri" data-a="masivo">${I('pct')}<span class="t">Ajuste masivo</span></button>` : ''}`,
      html: `
      ${!ed ? `<div class="banner info"><div class="ic">${I('eye')}</div><div><b>Modo consulta</b><span>Con tu usuario ves los precios vigentes${vc ? '' : ' de venta (sin costos ni márgenes)'}. Los cambios los hacen los dueños.</span></div></div>` : ''}
      ${ed ? compras.map(([k, b]) => { const v = (b.ultimaCompra.costo / b.costo - 1) * 100; return `<div class="banner info"><div class="ic">${I('truck')}</div><div><b>La última compra de ${b.nombre.toLowerCase()} vino a ${$(b.ultimaCompra.costo)}/kg (${pct(v)})</b><span>${esc(b.ultimaCompra.prov)} · ${dia(b.ultimaCompra.fecha)}. Hoy el costo cargado es ${$(b.costo)}/kg y lo siguen ${M.deBase(k).length} cortes.</span></div><div class="acts"><button class="btn sm pri" data-uc="${k}">Usar este costo</button></div></div>`; }).join('') : ''}
      ${pend.length ? `<div class="banner"><div class="ic">${I('tag')}</div><div><b>${pend.length} cortes con precio nuevo, sin publicar</b><span>${esc(S.cambiosPend.join(' · ') || 'Cambios de costos')}. Los pedidos ya cargados mantienen su precio.</span></div><div class="acts"><button class="btn sm" data-a="ver">Ver cambios</button>${ed ? `<button class="btn sm ghost" data-a="desc">Descartar</button><button class="btn sm pri" data-a="aplicar">${I('check')}Aplicar precios</button>` : ''}</div></div>` : ''}
      ${ed && S.erp.preciosPend ? `<div class="banner info"><div class="ic">${I('link')}</div><div><b>Precios publicados: falta pasarlos a SisGes</b><span>Exportá las listas para que SisGes facture con los precios nuevos.</span></div><div class="acts"><button class="btn sm pri" data-a="experp">${I('arrow')}Exportar a SisGes</button></div></div>` : ''}
      ${vc ? `<div>
        <div class="row" style="margin-bottom:10px"><b style="font-size:14px">Costos base</b><span class="muted" style="font-size:12.5px">Cambiá el costo de compra y se recalculan todos los cortes que lo siguen.</span>${ed ? `<button class="btn sm ghost" data-a="marg" style="margin-left:auto">${I('pct')}Márgenes y redondeo</button>` : ''}</div>
        <div class="bases">${Object.entries(S.bases).map(([k, b]) => `<div class="base ${snapB && snapB[k] !== b.costo ? 'cambio' : ''}"><div class="n">${b.nombre}</div><div class="cost"><span>$</span><input class="in num" data-b="${k}" type="number" step="10" value="${b.costo}" ${ed ? '' : 'disabled'} aria-label="Costo por kg de ${b.nombre}"><span style="font-size:12px">/kg</span></div><div class="af">Lo siguen <b style="color:var(--text2)">${M.deBase(k).length} cortes</b>${snapB && snapB[k] !== b.costo ? ` · antes ${$(snapB[k])}` : ''}</div></div>`).join('')}</div>
      </div>` : ''}
      <div class="row">
        <div class="chips"><button class="chip ${PF.cat === 'todas' ? 'on' : ''}" data-cat="todas">Todos</button>${S.categorias.map((c) => `<button class="chip ${PF.cat === c.id ? 'on' : ''}" data-cat="${c.id}">${c.nombre}</button>`).join('')}</div>
        <label class="chip ${PF.soloPend ? 'on' : ''}" style="display:inline-flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" data-sp ${PF.soloPend ? 'checked' : ''} style="display:none">Solo con cambios <span class="c">${pend.length}</span></label>
        <div style="margin-left:auto;position:relative;min-width:200px;flex:1;max-width:280px"><input class="in" data-q placeholder="Buscar corte" value="${esc(PF.q)}" style="padding-left:36px"><span style="position:absolute;left:11px;top:11px;color:var(--muted)">${I('search')}</span></div>
      </div>
      <div class="tw"><table class="t"><thead><tr><th>Corte</th>${vc ? '<th>Sigue a</th><th class="r">Costo / kg</th>' : ''}<th class="r">Minorista</th><th class="r">Mayorista</th>${vc ? '<th class="r">Var.</th>' : ''}</tr></thead><tbody>${rows || '<tr><td colspan="6" class="empty">No hay cortes con ese filtro.</td></tr>'}</tbody></table></div>`,
      mount(el) {
        el.querySelectorAll('[data-cat]').forEach((b) => b.onclick = () => { PF.cat = b.dataset.cat; refresh(); });
        const sp = el.querySelector('[data-sp]'); sp.onchange = () => { PF.soloPend = sp.checked; refresh(); };
        const q = el.querySelector('[data-q]'); q.oninput = () => { PF.q = q.value; clearTimeout(q._t); q._t = setTimeout(() => { refresh(); const n = document.querySelector('[data-q]'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
        if (vc) el.querySelectorAll('[data-c]').forEach((r) => r.onclick = () => drawerCorte(r.dataset.c));
        el.querySelectorAll('[data-b]').forEach((inp) => inp.onchange = () => cambiarBase(inp.dataset.b, +inp.value));
        el.querySelectorAll('[data-uc]').forEach((b) => b.onclick = () => cambiarBase(b.dataset.uc, window.S.bases[b.dataset.uc].ultimaCompra.costo));
        const A = (a, fn) => { document.querySelectorAll(`[data-a="${a}"]`).forEach((b) => b.onclick = fn); };
        A('hist', historialPrecios); A('wa', listaWhatsApp); A('piz', pizarra); A('masivo', ajusteMasivo); A('ver', verCambios); A('marg', margenesModal);
        A('desc', () => { M.descartar(); toast('Cambios descartados', 'Se mantienen los precios vigentes.'); refresh(); });
        A('aplicar', aplicarPrecios); A('experp', exportarListas);
      },
    };
  };
  function cambiarBase(k, v) {
    const S = window.S, b = S.bases[k];
    if (!(v > 0) || v === b.costo) return;
    M.snapshot();
    const antes = S.snap.bases[k];
    S.cambiosPend = S.cambiosPend.filter((t) => !t.startsWith(b.nombre + ':'));
    if (v !== antes) S.cambiosPend.push(`${b.nombre}: ${$(antes)} → ${$(v)} / kg`);
    b.costo = v;
    const n = M.pendientes().length;
    toast('Costo actualizado', `${n} cortes con precio nuevo. Revisalos y aplicá.`);
    refresh();
  }
  function aplicarPrecios() {
    const n = M.aplicar();
    toast('Precios publicados', `${n} cortes actualizados. Falta exportarlos a SisGes.`);
    refresh();
  }
  function verCambios() {
    const pend = M.pendientes(), ed = puede('precios');
    const rows = pend.map((c) => { const p = M.propuesto(c); return `<tr><td><b>${esc(c.nombre)}</b><div class="muted" style="font-size:11.5px">${cat(c.cat).nombre}</div></td><td class="r"><span class="old">${$(c.pv.min)}</span><span class="new">${$(p.min)}</span></td><td class="r"><span class="old">${$(c.pv.may)}</span><span class="new">${$(p.may)}</span></td><td class="r"><span class="delta ${p.min > c.pv.min ? 'up' : 'dn'}">${pct((p.min / c.pv.min - 1) * 100)}</span></td></tr>`; }).join('');
    modal({
      title: 'Cambios para revisar', sub: `${pend.length} cortes · ${esc(window.S.cambiosPend.join(' · '))}`, cls: 'wide',
      body: `<div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">Minorista</th><th class="r">Mayorista</th><th class="r">Var.</th></tr></thead><tbody>${rows}</tbody></table></div><div class="alert w">${I('warn')}<div>Los pedidos ya cargados mantienen el precio con el que se tomaron. Los nuevos usan la lista publicada.</div></div>`,
      foot: ed ? `<button class="btn ghost" data-x>Seguir editando</button><button class="btn pri" data-ok>${I('check')}Aplicar ${pend.length} precios</button>` : '<button class="btn" data-x>Cerrar</button>',
      mount(m) { const b = m.q('[data-ok]'); if (b) b.onclick = () => { m.close(); aplicarPrecios(); }; },
    });
  }
  function drawerCorte(id) {
    const S = window.S, c = corte(id), ed = puede('precios');
    const prohibidos = new Set([id, ...M.descendientes(id).map((x) => x.id)]);
    const opts = `<optgroup label="Costos base">${Object.entries(S.bases).map(([k, b]) => `<option value="${k}" ${c.ref === k ? 'selected' : ''}>${b.nombre}</option>`).join('')}</optgroup><optgroup label="Otro corte (relacionado)">${cortesOrd().filter((x) => !prohibidos.has(x.id)).map((x) => `<option value="${x.id}" ${c.ref === x.id ? 'selected' : ''}>${esc(x.nombre)}</option>`).join('')}</optgroup>`;
    const m0 = M.margen(c);
    // árbol: cadena hasta la base + descendientes
    const cadena = []; let r = c.ref; while (r && !M.esBase(r)) { cadena.unshift(corte(r)); r = corte(r).ref; }
    const sub = (x) => { const hs = M.hijos(x.id); return hs.length ? `<div class="ch">${hs.map((h) => `<div class="n">${I('link')}${esc(h.nombre)}<span class="p">${$(h.pv.min)}</span></div>${sub(h)}`).join('')}</div>` : ''; };
    let tree = `<div class="n">${I('truck')}<b>${esc(S.bases[M.raiz(id)].nombre)}</b><span class="p">${$(S.bases[M.raiz(id)].costo)}/kg</span></div>`;
    let close = '';
    cadena.forEach((x) => { tree += `<div class="ch"><div class="n">${I('link')}${esc(x.nombre)}<span class="p">${$(x.pv.min)}</span></div>`; close += '</div>'; });
    tree += `<div class="ch"><div class="n me">${I('tag')}<b>${esc(c.nombre)}</b><span class="p">${$(c.pv.min)}</span></div>${sub(c)}</div>` + close;
    const herm = Object.values(S.cortes).filter((x) => x.ref === c.ref && x.id !== id);
    modal({
      title: c.nombre, sub: `${cat(c.cat).nombre} · Cód. SisGes ${c.cod} · stock ${kg(c.stock)}`, drawer: true,
      body: `
        <div class="grid3"><div class="box"><div class="k">Costo / kg</div><div class="v" data-pv="k">${$(M.costo(id))}</div></div><div class="box"><div class="k">Minorista</div><div class="v" data-pv="min">${$(c.pv.min)}</div></div><div class="box"><div class="k">Mayorista</div><div class="v" data-pv="may">${$(c.pv.may)}</div></div></div>
        <label class="f">Sigue al costo de<select class="in" data-f="ref" ${ed ? '' : 'disabled'}>${opts}</select></label>
        <label class="f">Coeficiente<input class="in num" data-f="coef" type="number" step="0.01" min="0.1" value="${c.coef}" ${ed ? '' : 'disabled'}><span style="font-weight:500">El costo del corte = costo de <b data-rn>${esc(refNombre(c.ref))}</b> × coeficiente. Si sube lo que sigue, este corte sube solo.</span></label>
        <div class="grid2">
          <label class="f">Margen minorista %<input class="in num" data-f="mmin" type="number" step="1" value="${Math.round(m0.min * 100)}" ${ed ? '' : 'disabled'}></label>
          <label class="f">Margen mayorista %<input class="in num" data-f="mmay" type="number" step="1" value="${Math.round(m0.may * 100)}" ${ed ? '' : 'disabled'}></label>
        </div>
        <label class="row" style="font-size:13px;gap:8px;cursor:pointer"><input type="checkbox" data-f="fijo" ${c.fijo ? 'checked' : ''} ${ed ? '' : 'disabled'}> Fijar el precio a mano (deja de seguir al costo)</label>
        <div class="grid2" data-fijo style="${c.fijo ? '' : 'display:none'}">
          <label class="f">Precio minorista fijo<input class="in num" data-f="fmin" type="number" step="50" value="${(c.fijo || c.pv).min}" ${ed ? '' : 'disabled'}></label>
          <label class="f">Precio mayorista fijo<input class="in num" data-f="fmay" type="number" step="10" value="${(c.fijo || c.pv).may}" ${ed ? '' : 'disabled'}></label>
        </div>
        <div class="alert o" data-prev style="display:none"></div>
        <div><b style="font-size:13.5px">Cortes relacionados</b><p class="muted" style="font-size:12.5px;margin:2px 0 10px">Cadena de costos: si cambia algo de arriba, se recalcula todo lo de abajo.</p><div class="tree">${tree}</div>
        ${herm.length ? `<p class="muted" style="font-size:12.5px;margin-top:12px">También siguen a <b style="color:var(--text2)">${esc(refNombre(c.ref))}</b>: ${herm.map((x) => esc(x.nombre)).join(', ')}.</p>` : ''}</div>`,
      foot: ed ? `<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>${I('check')}Guardar</button>` : '<button class="btn" data-x>Cerrar</button>',
      mount(m) {
        const f = (n) => m.q(`[data-f="${n}"]`);
        const calc = () => {
          if (f('fijo').checked) return { k: M.costo(id), min: +f('fmin').value, may: +f('fmay').value };
          const k = M.refCosto(f('ref').value) * (+f('coef').value || 0), R = window.S.redondeo;
          return { k, min: M.rnd(k * (1 + f('mmin').value / 100), R.min), may: M.rnd(k * (1 + f('mmay').value / 100), R.may) };
        };
        const upd = () => {
          m.q('[data-fijo]').style.display = f('fijo').checked ? '' : 'none';
          m.q('[data-rn]').textContent = refNombre(f('ref').value);
          const p = calc();
          m.q('[data-pv="k"]').textContent = $(p.k); m.q('[data-pv="min"]').textContent = $(p.min); m.q('[data-pv="may"]').textContent = $(p.may);
          const pr = m.q('[data-prev]'), cambia = p.min !== c.pv.min || p.may !== c.pv.may;
          pr.style.display = cambia ? '' : 'none';
          const nd = M.descendientes(id).length;
          if (cambia) pr.innerHTML = `${I('up')}<div>Nuevo precio: minorista <b>${$(p.min)}</b> (${pct((p.min / c.pv.min - 1) * 100)}), mayorista <b>${$(p.may)}</b>.${nd ? ` Se recalcula${nd > 1 ? 'n' : ''} también <b>${nd}</b> corte${nd > 1 ? 's' : ''} relacionado${nd > 1 ? 's' : ''}.` : ''}</div>`;
        };
        m.qa('[data-f]').forEach((x) => x.addEventListener('input', upd));
        const ok = m.q('[data-ok]');
        if (ok) ok.onclick = () => {
          M.snapshot();
          const cat0 = window.S.margenes[c.cat];
          c.ref = f('ref').value; c.coef = +f('coef').value || c.coef;
          const mmin = f('mmin').value / 100, mmay = f('mmay').value / 100;
          if (Math.abs(mmin - cat0.min) > 0.001 || Math.abs(mmay - cat0.may) > 0.001) c.mg = { min: mmin, may: mmay }; else delete c.mg;
          if (f('fijo').checked) c.fijo = { min: +f('fmin').value, may: +f('fmay').value }; else delete c.fijo;
          const n = M.pendientes().length;
          if (n) window.S.cambiosPend = window.S.cambiosPend.filter((t) => t !== `Ajuste de ${c.nombre}`).concat(`Ajuste de ${c.nombre}`);
          m.close(); toast('Corte guardado', n ? `${n} cortes con precio nuevo para aplicar.` : 'Sin cambios de precio.'); refresh();
        };
      },
    });
  }
  function ajusteMasivo() {
    const S = window.S;
    modal({
      title: 'Ajuste masivo', sub: 'Subí o bajá un grupo de cortes. Los relacionados se mueven solos.',
      body: `
        <div class="grid2">
          <label class="f">Qué cortes<select class="in" data-f="al"><option value="todos">Todos los cortes</option><optgroup label="Por categoría">${S.categorias.map((c) => `<option value="cat:${c.id}">${c.nombre}</option>`).join('')}</optgroup><optgroup label="Por costo base">${Object.entries(S.bases).map(([k, b]) => `<option value="base:${k}">Todo lo que sigue a ${b.nombre.toLowerCase()}</option>`).join('')}</optgroup></select></label>
          <label class="f">Ajuste %<input class="in num" data-f="p" type="number" step="0.5" value="5"></label>
        </div>
        <div class="alert o" data-prev></div>`,
      foot: '<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>Preparar ajuste</button>',
      mount(m) {
        const sel = () => {
          const al = m.q('[data-f="al"]').value; let set = cortesOrd();
          if (al.startsWith('cat:')) set = set.filter((c) => c.cat === al.slice(4));
          if (al.startsWith('base:')) set = M.deBase(al.slice(5));
          const ids = new Set(set.map((c) => c.id));
          const raices = set.filter((c) => !ids.has(c.ref));
          const arrastra = new Set(); raices.forEach((r) => M.descendientes(r.id).forEach((d) => { if (!ids.has(d.id)) arrastra.add(d.id); }));
          return { set, raices, arrastra: [...arrastra].map(corte) };
        };
        const upd = () => { const s = sel(), p = +m.q('[data-f="p"]').value || 0; m.q('[data-prev]').innerHTML = `${I('up')}<div>Cambian <b>${s.set.length}</b> cortes ${pct(p)}.${s.arrastra.length ? ` Por estar relacionados, también se mueven: <b>${s.arrastra.map((c) => esc(c.nombre)).join(', ')}</b>.` : ''} Nada se publica hasta que lo apliques.</div>`; };
        m.qa('[data-f]').forEach((x) => x.addEventListener('input', upd)); upd();
        m.q('[data-ok]').onclick = () => {
          const s = sel(), p = +m.q('[data-f="p"]').value || 0; if (!p) return;
          M.snapshot();
          s.raices.forEach((c) => { c.coef = +(c.coef * (1 + p / 100)).toFixed(4); });
          const al = m.q('[data-f="al"]'); window.S.cambiosPend.push(`${al.options[al.selectedIndex].text} ${pct(p)}`);
          m.close(); toast('Ajuste preparado', `${M.pendientes().length} cortes para revisar y aplicar.`); refresh();
        };
      },
    });
  }
  function margenesModal() {
    const S = window.S;
    modal({
      title: 'Márgenes y redondeo', sub: 'El margen se suma sobre el costo de cada corte. Cada lista tiene el suyo.',
      body: `<div class="tw"><table class="t"><thead><tr><th>Categoría</th><th class="r">Minorista %</th><th class="r">Mayorista %</th></tr></thead><tbody>${S.categorias.map((c) => `<tr><td><b>${c.nombre}</b></td><td class="r"><input class="in num" style="width:90px;text-align:right" type="number" data-mn="${c.id}" value="${Math.round(S.margenes[c.id].min * 100)}"></td><td class="r"><input class="in num" style="width:90px;text-align:right" type="number" data-my="${c.id}" value="${Math.round(S.margenes[c.id].may * 100)}"></td></tr>`).join('')}</tbody></table></div>
      <div class="grid2"><label class="f">Redondeo lista minorista<select class="in" data-r="min">${[10, 50, 100].map((v) => `<option value="${v}" ${S.redondeo.min === v ? 'selected' : ''}>A $ ${v}</option>`).join('')}</select></label><label class="f">Redondeo lista mayorista<select class="in" data-r="may">${[10, 50, 100].map((v) => `<option value="${v}" ${S.redondeo.may === v ? 'selected' : ''}>A $ ${v}</option>`).join('')}</select></label></div>`,
      foot: '<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>Guardar</button>',
      mount(m) {
        m.q('[data-ok]').onclick = () => {
          M.snapshot(); const cambios = [];
          S.categorias.forEach((c) => { const mn = m.q(`[data-mn="${c.id}"]`).value / 100, my = m.q(`[data-my="${c.id}"]`).value / 100, o = S.margenes[c.id]; if (Math.abs(mn - o.min) > 0.001 || Math.abs(my - o.may) > 0.001) { cambios.push(`Margen ${c.nombre.toLowerCase()} ${Math.round(mn * 100)} / ${Math.round(my * 100)} %`); S.margenes[c.id] = { min: mn, may: my }; } });
          S.redondeo = { min: +m.q('[data-r="min"]').value, may: +m.q('[data-r="may"]').value };
          S.cambiosPend.push(...cambios);
          m.close(); toast('Márgenes guardados', `${M.pendientes().length} cortes con precio nuevo.`); refresh();
        };
      },
    });
  }
  function historialPrecios() {
    modal({
      title: 'Historial de precios', sub: 'Cada publicación queda registrada con quién la hizo y por qué.',
      body: `<div class="list">${window.S.historial.map((x) => `<div class="li"><div class="ic">${I('clock')}</div><div class="tx"><b>${esc(x.motivo)}</b><span>${fechaHora(x.fecha)} · ${x.cortes} cortes · ${esc(x.usuario)}</span></div><div class="r delta up">${pct(x.prom)}</div></div>`).join('')}</div>`,
      foot: '<button class="btn" data-x>Cerrar</button>',
    });
  }
  function textoLista(canal) {
    const S = window.S;
    let t = `*CARNES DEL VALLE · Carnicería*\nLista ${canal === 'may' ? 'mayorista' : 'de precios'} · ${fecha(new Date().toISOString())}\n`;
    S.categorias.forEach((ct) => { t += `\n*${ct.nombre.toUpperCase()}*\n`; cortesOrd().filter((c) => c.cat === ct.id).forEach((c) => { t += `${c.nombre}: ${$(c.pv[canal])} /kg\n`; }); });
    t += canal === 'may' ? '\nPedidos hasta las 18 h para el reparto del día siguiente.' : '\nPrecios por kg. Consultá por pedidos para retirar.';
    return t;
  }
  function listaWhatsApp() {
    modal({
      title: 'Lista de precios por WhatsApp', sub: 'Siempre con los precios publicados. Se copia y se pega en un chat o en una lista de difusión.',
      body: `<div class="tabs"><button class="on" data-l="may">Mayorista</button><button data-l="min">Minorista</button></div><textarea class="in mono" rows="16" data-t readonly style="font-size:12.5px"></textarea>`,
      foot: `<button class="btn" data-copy>${I('list')}Copiar</button><a class="btn pri" data-wa target="_blank" rel="noopener">${I('chat')}Abrir WhatsApp</a>`,
      mount(m) {
        const set = (l) => { m.qa('[data-l]').forEach((b) => b.classList.toggle('on', b.dataset.l === l)); const t = textoLista(l); m.q('[data-t]').value = t; m.q('[data-wa]').href = 'https://wa.me/?text=' + encodeURIComponent(t); };
        m.qa('[data-l]').forEach((b) => b.onclick = () => set(b.dataset.l)); set('may');
        m.q('[data-copy]').onclick = () => { const ta = m.q('[data-t]'); ta.select(); try { navigator.clipboard.writeText(ta.value); } catch (e) { document.execCommand('copy'); } toast('Lista copiada', 'Pegala en WhatsApp.'); };
      },
    });
  }
  function pizarra() {
    const S = window.S;
    modal({
      title: 'Pizarra de mostrador', sub: 'Lista minorista vigente, lista para imprimir o mostrar en una pantalla.', cls: 'wide',
      body: `<div class="pizarra" data-pz>${S.categorias.map((ct) => `<div><h5>${ct.nombre}</h5>${cortesOrd().filter((c) => c.cat === ct.id).map((c) => `<div class="pr"><span>${esc(c.nombre)}</span><b>${$(c.pv.min)}</b></div>`).join('')}</div>`).join('')}</div>`,
      foot: `<span class="l">Precios por kg · actualizada ${fechaHora(new Date().toISOString())}</span><button class="btn pri" data-pr>${I('print')}Imprimir</button>`,
      mount(m) { m.q('[data-pr]').onclick = () => { const p = m.q('[data-pz]'); p.classList.add('print-area'); window.print(); p.classList.remove('print-area'); }; },
    });
  }

  /* ================= PEDIDOS ================= */
  const PE = { est: 'activos', canal: 'todos', q: '' };
  VIEWS.pedidos = (arg) => {
    const S = window.S, h = hoy();
    let l = S.pedidos.slice().sort((a, b) => (a.entrega.fecha + a.entrega.turno).localeCompare(b.entrega.fecha + b.entrega.turno) || b.id - a.id);
    if (PE.est === 'activos') l = l.filter((p) => p.estado !== 'despachado'); else if (PE.est !== 'todos') l = l.filter((p) => p.estado === PE.est);
    if (PE.canal !== 'todos') l = l.filter((p) => p.canal === PE.canal);
    if (PE.q) l = l.filter((p) => (cli(p.cli).nombre + ' ' + p.id).toLowerCase().includes(PE.q.toLowerCase()));
    const deHoy = S.pedidos.filter((p) => p.entrega.fecha === h), manana = S.pedidos.filter((p) => p.entrega.fecha > h);
    const est = [['activos', 'Activos'], ['pendiente', 'Pendientes'], ['armado', 'En armado'], ['listo', 'Listos'], ['despachado', 'Despachados'], ['todos', 'Todos']];
    const carga = M.edita('pedidos');
    return {
      title: 'Carga de pedidos', sub: 'Mayoristas y minoristas, con la lista de precios que corresponde a cada uno',
      acts: carga ? `<button class="btn pri" data-a="nuevo">${I('plus')}<span class="t">Nuevo pedido</span></button>` : '',
      html: `
      <div class="kpis">
        <div class="kpi"><div class="k">${I('cal')}Para hoy</div><div class="v">${deHoy.length}</div><div class="s">${$(deHoy.reduce((a, p) => a + totPed(p), 0))}</div></div>
        <div class="kpi"><div class="k">${I('cal')}Para mañana</div><div class="v">${manana.length}</div><div class="s">${kg(manana.reduce((a, p) => a + kgPed(p), 0), 0)} a preparar</div></div>
        <div class="kpi"><div class="k">${I('truck')}Con reparto hoy</div><div class="v">${deHoy.filter((p) => p.entrega.modo === 'reparto').length}</div><div class="s">${deHoy.filter((p) => p.entrega.modo === 'retira').length} retiran en el local</div></div>
        <div class="kpi"><div class="k">${I('users')}Mayoristas con pedido</div><div class="v">${new Set(S.pedidos.filter((p) => p.canal === 'may' && p.estado !== 'despachado').map((p) => p.cli)).size}</div><div class="s">de ${S.clientes.filter((c) => c.tipo === 'may').length} clientes mayoristas</div></div>
      </div>
      <div class="row">
        <div class="chips">${est.map(([k, t]) => `<button class="chip ${PE.est === k ? 'on' : ''}" data-e="${k}">${t}</button>`).join('')}</div>
        <div class="chips" style="margin-left:6px">${[['todos', 'Todos'], ['may', 'Mayorista'], ['min', 'Minorista']].map(([k, t]) => `<button class="chip ${PE.canal === k ? 'on' : ''}" data-cn="${k}">${t}</button>`).join('')}</div>
        <div style="margin-left:auto;position:relative;min-width:200px;flex:1;max-width:280px"><input class="in" data-q placeholder="Buscar cliente o N°" value="${esc(PE.q)}" style="padding-left:36px"><span style="position:absolute;left:11px;top:11px;color:var(--muted)">${I('search')}</span></div>
      </div>
      <div class="tw"><table class="t"><thead><tr><th>N°</th><th>Cliente</th><th>Entrega</th><th>Detalle</th><th class="r">Kg</th><th class="r">Total</th><th>Estado</th></tr></thead><tbody>
      ${l.length ? l.map((p) => `<tr class="click" data-p="${p.id}"><td class="mono">#${p.id}</td><td><b>${esc(cli(p.cli).nombre)}</b><div>${canalBadge(p.canal)}</div></td><td><b>${dia(p.entrega.fecha)}</b> · ${p.entrega.turno}<div class="muted" style="font-size:12px">${p.entrega.modo === 'reparto' ? 'Reparto · ' + esc(cli(p.cli).zona) : 'Retira en el local'}</div></td><td class="muted" style="font-size:12.5px;max-width:260px">${p.items.map((it) => esc(corte(it.c).nombre)).join(', ')}</td><td class="r num">${kg(kgPed(p, true), 1)}</td><td class="r num"><b>${$(totPed(p))}</b>${p.estado === 'pendiente' || p.estado === 'armado' ? '<div class="muted" style="font-size:11px">estimado</div>' : ''}</td><td>${estadoBadge(p.estado)}</td></tr>`).join('') : '<tr><td colspan="7" class="empty">No hay pedidos con ese filtro.</td></tr>'}
      </tbody></table></div>`,
      mount(el) {
        el.querySelectorAll('[data-e]').forEach((b) => b.onclick = () => { PE.est = b.dataset.e; refresh(); });
        el.querySelectorAll('[data-cn]').forEach((b) => b.onclick = () => { PE.canal = b.dataset.cn; refresh(); });
        const q = el.querySelector('[data-q]'); q.oninput = () => { PE.q = q.value; clearTimeout(q._t); q._t = setTimeout(() => { refresh(); const n = document.querySelector('[data-q]'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
        el.querySelectorAll('[data-p]').forEach((r) => r.onclick = () => detallePedido(+r.dataset.p));
        const n = document.querySelector('[data-a="nuevo"]'); if (n) n.onclick = () => nuevoPedido();
        if (arg === 'nuevo' && carga) { history.replaceState(null, '', '#pedidos'); nuevoPedido(); }
      },
    };
  };
  function nuevoPedido(cliId) {
    const S = window.S;
    const items = [{ c: '', kg: '', nota: '' }];
    const maniana = new Date(); maniana.setDate(maniana.getDate() + 1);
    const optCli = `<optgroup label="Mayoristas">${S.clientes.filter((c) => c.tipo === 'may').map((c) => `<option value="${c.id}">${esc(c.nombre)}</option>`).join('')}</optgroup><optgroup label="Minoristas">${S.clientes.filter((c) => c.tipo === 'min').map((c) => `<option value="${c.id}">${esc(c.nombre)}</option>`).join('')}</optgroup>`;
    modal({
      title: 'Nuevo pedido', sub: `Pedido #${S.pedidoSig} · el precio sale de la lista del cliente`, cls: 'wide',
      body: `
        <div class="grid2">
          <label class="f">Cliente<select class="in" data-f="cli">${optCli}</select></label>
          <div class="box" data-info style="padding:10px 14px"></div>
        </div>
        <div class="grid3">
          <label class="f">Entrega<select class="in" data-f="modo"><option value="reparto">Reparto</option><option value="retira">Retira en el local</option></select></label>
          <label class="f">Día<select class="in" data-f="fecha"><option value="${hoy()}">Hoy</option><option value="${M.ymd(maniana)}" selected>Mañana</option>${[2, 3].map((n) => { const x = new Date(); x.setDate(x.getDate() + n); return `<option value="${M.ymd(x)}">${dia(M.ymd(x))}</option>`; }).join('')}</select></label>
          <label class="f">Turno<select class="in" data-f="turno"><option>Mañana</option><option>Tarde</option></select></label>
        </div>
        <div>
          <div class="row" style="margin-bottom:8px"><b style="font-size:14px">Cortes</b><button class="btn sm ghost" data-rep style="margin-left:auto">${I('reset')}Repetir último pedido</button></div>
          <div class="itrow ithead" style="margin-bottom:4px"><span>Corte</span><span>Kg</span><span>Indicación para el armado</span><span style="text-align:right">Subtotal</span><span></span></div>
          <div class="items" data-items></div>
          <button class="btn sm" data-add style="margin-top:10px">${I('plus')}Agregar corte</button>
        </div>
        <div data-al style="display:grid;gap:8px"></div>
        <div class="sumbox"><div><div class="muted" style="font-size:12px">Total estimado</div><div class="muted" style="font-size:12px" data-kg></div></div><div class="v" data-tot>$ 0</div></div>
        <p class="muted" style="font-size:12px;margin-top:-6px">El total final se calcula con el peso real que se carga en el armado.</p>`,
      foot: '<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>' + I('check') + 'Cargar pedido</button>',
      mount(m) {
        const f = (n) => m.q(`[data-f="${n}"]`);
        if (cliId) f('cli').value = cliId; else f('cli').value = 'plancha';
        const canal = () => cli(f('cli').value).tipo;
        const drawItems = () => {
          m.q('[data-items]').innerHTML = items.map((it, i) => `<div class="itrow" data-i="${i}"><select class="in" data-k="c"><option value="">Elegí un corte…</option>${optCortes(it.c, canal())}</select><input class="in num" data-k="kg" type="number" step="0.1" min="0" placeholder="0" value="${it.kg}"><input class="in" data-k="nota" placeholder="Ej.: bifes de 2 cm" value="${esc(it.nota)}"><div class="p" data-sub>—</div><button class="iconbtn" data-del title="Quitar">${I('x')}</button></div>`).join('');
          m.qa('.itrow[data-i]').forEach((row) => {
            const i = +row.dataset.i;
            row.querySelectorAll('[data-k]').forEach((x) => x.addEventListener('input', () => { items[i][x.dataset.k] = x.dataset.k === 'kg' ? x.value : x.value; upd(); }));
            row.querySelector('[data-del]').onclick = () => { items.splice(i, 1); if (!items.length) items.push({ c: '', kg: '', nota: '' }); drawItems(); };
          });
          upd();
        };
        const upd = () => {
          const c = cli(f('cli').value), cn = c.tipo;
          m.q('[data-info]').innerHTML = `<div class="row" style="gap:8px">${canalBadge(cn)}<span class="muted" style="font-size:12px">Lista ${cn === 'may' ? 'mayorista' : 'minorista'} · ${esc(c.cond)}</span></div>${c.limite ? `<div style="font-size:12.5px;margin-top:4px">Saldo <b>${$(c.saldo)}</b> de ${$(c.limite)} de límite</div>` : `<div style="font-size:12.5px;margin-top:4px" class="muted">${esc(c.zona)} · ${esc(c.dir)}</div>`}`;
          let tot = 0, tkg = 0; const al = [];
          m.qa('.itrow[data-i]').forEach((row) => {
            const it = items[+row.dataset.i];
            if (it.c && +it.kg > 0) {
              const ct = corte(it.c), sub = ct.pv[cn] * it.kg; tot += sub; tkg += +it.kg;
              row.querySelector('[data-sub]').innerHTML = `${$(sub)}<div class="muted" style="font-size:11px;font-weight:500">${$(ct.pv[cn])}/kg</div>`;
              const disp = ct.stock - reservado(ct.id);
              if (+it.kg > disp) al.push(`<div class="alert w">${I('warn')}<div><b>${esc(ct.nombre)}</b>: quedan ${kg(Math.max(0, disp), 1)} disponibles (${kg(ct.stock, 1)} en cámara, ${kg(reservado(ct.id), 1)} comprometidos en otros pedidos).</div></div>`);
            } else row.querySelector('[data-sub]').textContent = '—';
          });
          if (c.limite && c.saldo + tot > c.limite) al.push(`<div class="alert c">${I('warn')}<div>Con este pedido, <b>${esc(c.nombre)}</b> queda en ${$(c.saldo + tot)} y supera su límite de ${$(c.limite)}. Se carga igual, pero queda marcado para que lo autoricen los dueños.</div></div>`);
          m.q('[data-al]').innerHTML = al.join('');
          m.q('[data-tot]').textContent = $(tot); m.q('[data-kg]').textContent = kg(tkg, 1);
          f('modo').value = f('modo').value || 'reparto';
        };
        f('cli').addEventListener('change', () => { f('modo').value = cli(f('cli').value).tipo === 'min' ? 'retira' : 'reparto'; drawItems(); });
        ['modo', 'fecha', 'turno'].forEach((k) => f(k).addEventListener('change', upd));
        m.q('[data-add]').onclick = () => { items.push({ c: '', kg: '', nota: '' }); drawItems(); m.qa('.itrow[data-i]')[items.length - 1].querySelector('select').focus(); };
        m.q('[data-rep]').onclick = () => {
          const ult = window.S.pedidos.filter((p) => p.cli === f('cli').value).sort((a, b) => b.id - a.id)[0];
          if (!ult) { toast('Sin pedidos anteriores', 'Este cliente todavía no tiene pedidos.', 'w'); return; }
          items.length = 0; ult.items.forEach((it) => items.push({ c: it.c, kg: String(it.kg), nota: it.nota })); drawItems();
          toast('Pedido repetido', `Se copiaron los ${ult.items.length} cortes del pedido #${ult.id}.`);
        };
        drawItems();
        m.q('[data-ok]').onclick = () => {
          const ok = items.filter((it) => it.c && +it.kg > 0);
          if (!ok.length) { toast('Faltan cortes', 'Agregá al menos un corte con sus kilos.', 'w'); return; }
          const S = window.S, cn = canal(), id = S.pedidoSig++;
          S.pedidos.push({ id, cli: f('cli').value, canal: cn, entrega: { fecha: f('fecha').value, turno: f('turno').value, modo: f('modo').value }, estado: 'pendiente', items: ok.map((it) => ({ c: it.c, kg: +it.kg, nota: it.nota, real: null, p: corte(it.c).pv[cn] })), creado: new Date().toISOString(), remito: null });
          m.close(); toast(`Pedido #${id} cargado`, 'Ya aparece en el panel de armado del depósito.'); refresh();
        };
      },
    });
  }
  function detallePedido(id) {
    const S = window.S, p = S.pedidos.find((x) => x.id === id), c = cli(p.cli);
    const conPeso = p.items.some((it) => it.real != null);
    const sal = S.salidas.find((x) => x.pedido === id);
    const tl = [['Cargado', fechaHora(p.creado), true], ['En armado', p.estado !== 'pendiente' ? 'Pesando en depósito' : '', p.estado !== 'pendiente'], ['Listo · hoja de carga', p.remito || '', p.estado === 'listo' || p.estado === 'despachado'], ['Pasado a SisGes', p.erp === 'ok' ? 'Para remito y factura' : '', p.erp === 'ok'], ['Salió del depósito', sal ? `${hora(sal.fecha)} · controló ${sal.controlo}` : '', p.estado === 'despachado']];
    modal({
      title: `Pedido #${p.id} · ${esc(c.nombre)}`, sub: `${dia(p.entrega.fecha)} · ${p.entrega.turno} · ${p.entrega.modo === 'reparto' ? 'Reparto a ' + esc(c.dir) : 'Retira en el local'}`, cls: 'wide',
      body: `
        <div class="row">${canalBadge(p.canal)}${estadoBadge(p.estado)}<span class="muted" style="font-size:12.5px">${esc(c.cond)}</span></div>
        <div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">Pedido</th><th class="r">Pesado</th><th class="r">Precio / kg</th><th class="r">Subtotal</th></tr></thead><tbody>${p.items.map((it) => `<tr><td><b>${esc(corte(it.c).nombre)}</b>${it.nota ? `<div style="font-size:12px;color:var(--warn)">${esc(it.nota)}</div>` : ''}</td><td class="r num">${kg(it.kg, 1)}</td><td class="r num">${it.real != null ? kg(it.real, 2) : '<span class="muted">—</span>'}</td><td class="r num">${$(it.p)}</td><td class="r num"><b>${$((it.real != null ? it.real : it.kg) * it.p)}</b></td></tr>`).join('')}</tbody></table></div>
        <div class="sumbox"><div class="muted" style="font-size:12.5px">${conPeso ? 'Total con peso real' : 'Total estimado'} · ${kg(kgPed(p, true), 2)}</div><div class="v">${$(totPed(p))}</div></div>
        <div class="tl5">${tl.map(([t, s, on]) => `<div class="box" style="${on ? 'border-color:rgba(63,178,127,.45)' : 'opacity:.55'}"><div class="k" style="display:flex;gap:6px;align-items:center;color:${on ? '#7fe0b2' : 'var(--muted)'}">${I(on ? 'check' : 'clock')}${t}</div><div style="font-size:12px;margin-top:3px">${s || '—'}</div></div>`).join('')}</div>`,
      foot: `${p.estado === 'pendiente' && M.edita('pedidos') ? '<button class="btn danger" data-del>Eliminar pedido</button>' : ''}<span class="l"></span>${p.remito ? `<button class="btn" data-rem>${I('print')}Hoja de carga</button>` : ''}${(p.estado === 'pendiente' || p.estado === 'armado') && M.edita('armado') ? `<button class="btn pri" data-arm>${I('scale')}Armar pedido</button>` : ''}`,
      mount(m) {
        const d = m.q('[data-del]'); if (d) d.onclick = () => { S.pedidos.splice(S.pedidos.indexOf(p), 1); m.close(); toast(`Pedido #${p.id} eliminado`, ''); refresh(); };
        const r = m.q('[data-rem]'); if (r) r.onclick = () => { m.close(); verRemito(p.id); };
        const a = m.q('[data-arm]'); if (a) a.onclick = () => { m.close(); go('#armado/' + p.id); };
      },
    });
  }

  /* ================= ARMADO ================= */
  VIEWS.armado = (arg) => {
    if (arg) return pantallaArmado(+arg);
    const S = window.S, h = hoy();
    const cols = [['pendiente', 'Pendientes', 'var(--warn)'], ['armado', 'En armado', 'var(--info)'], ['listo', 'Listos para salir', 'var(--ok)'], ['despachado', 'Despachados hoy', 'var(--muted)']];
    const ord = (a, b) => (a.entrega.fecha + a.entrega.turno).localeCompare(b.entrega.fecha + b.entrega.turno);
    const card = (p) => {
      const c = cli(p.cli), hechos = p.items.filter((it) => it.real != null).length;
      const btn = !M.edita('armado') && p.estado !== 'listo' ? '' : p.estado === 'pendiente' ? `<button class="btn sm pri" data-go="${p.id}">${I('scale')}Empezar a armar</button>` : p.estado === 'armado' ? `<button class="btn sm" data-go="${p.id}">Seguir · ${hechos}/${p.items.length}</button>` : p.estado === 'listo' ? `<button class="btn sm" data-rem="${p.id}">${I('print')}Hoja de carga</button>` : '';
      return `<div class="pc" data-p="${p.id}"><div class="h"><span class="mono">#${p.id}</span>${canalBadge(p.canal)}</div><b>${esc(c.nombre)}</b>
        <div class="meta"><span>${I('cal')}${dia(p.entrega.fecha)} · ${p.entrega.turno}</span><span>${I(p.entrega.modo === 'reparto' ? 'truck' : 'pin')}${p.entrega.modo === 'reparto' ? esc(c.zona) : 'Retira'}</span><span>${I('scale')}${kg(kgPed(p, true), 1)}</span></div>
        <div class="muted" style="font-size:12px">${p.items.map((it) => esc(corte(it.c).nombre)).join(' · ')}</div>
        ${p.items.some((it) => it.nota) ? `<div style="font-size:12px;color:var(--warn);display:flex;gap:6px;align-items:center">${I('knife')}Con indicaciones de corte</div>` : ''}
        ${p.estado === 'armado' ? `<div class="progress" style="height:6px"><i style="width:${hechos / p.items.length * 100}%"></i></div>` : ''}${btn ? `<div>${btn}</div>` : ''}</div>`;
    };
    return {
      title: 'Armado de pedidos', sub: 'Lo que hay que preparar, en orden de entrega',
      acts: `<button class="btn" data-a="hoja">${I('list')}<span class="t">Hoja de preparación</span></button>`,
      html: `<div class="kanban">${cols.map(([e, t, col]) => { const l = S.pedidos.filter((p) => p.estado === e && (e !== 'despachado' || p.entrega.fecha <= h)).sort(ord); return `<div class="col"><h3><i style="background:${col}"></i>${t}<span class="c">${l.length}</span></h3>${l.map(card).join('') || '<div class="empty" style="padding:20px 10px;font-size:12.5px">Nada por acá.</div>'}</div>`; }).join('')}</div>`,
      mount(el) {
        el.querySelectorAll('[data-go]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); go('#armado/' + b.dataset.go); });
        el.querySelectorAll('[data-rem]').forEach((b) => b.onclick = (e) => { e.stopPropagation(); verRemito(+b.dataset.rem); });
        el.querySelectorAll('.pc[data-p]').forEach((c) => c.onclick = () => detallePedido(+c.dataset.p));
        document.querySelector('[data-a="hoja"]').onclick = hojaPreparacion;
      },
    };
  };
  function hojaPreparacion() {
    const S = window.S, tot = {};
    S.pedidos.filter((p) => p.estado === 'pendiente').forEach((p) => p.items.forEach((it) => { tot[it.c] = (tot[it.c] || 0) + it.kg; }));
    const rows = Object.entries(tot).sort((a, b) => corte(a[0]).orden - corte(b[0]).orden);
    modal({
      title: 'Hoja de preparación', sub: 'Todo lo que hay que sacar de cámara para los pedidos pendientes, sumado por corte.',
      body: `<div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">A preparar</th><th class="r">En cámara</th><th>Estado</th></tr></thead><tbody>${rows.map(([id, k]) => { const c = corte(id), falta = k > c.stock; return `<tr><td><b>${esc(c.nombre)}</b></td><td class="r num"><b>${kg(k, 1)}</b></td><td class="r num">${kg(c.stock, 1)}</td><td>${falta ? `<span class="badge b-crit">Faltan ${kg(k - c.stock, 1)}</span>` : '<span class="badge b-ok">Alcanza</span>'}</td></tr>`; }).join('')}</tbody></table></div>`,
      foot: `<span class="l">${S.pedidos.filter((p) => p.estado === 'pendiente').length} pedidos pendientes</span><button class="btn" data-x>Cerrar</button>`,
    });
  }
  function pantallaArmado(id) {
    const S = window.S, p = S.pedidos.find((x) => x.id === id);
    if (!p) return { title: 'Pedido no encontrado', html: '<div class="empty">Ese pedido no existe.</div>' };
    if (!M.edita('armado')) return { title: 'Sin permiso', html: `<div class="empty">${I('lock')}<br>Tu usuario puede ver el tablero de armado, pero no pesar ni cerrar pedidos.</div>` };
    if (p.estado === 'pendiente') { p.estado = 'armado'; M.save(); }
    const c = cli(p.cli), hechos = p.items.filter((it) => it.real != null).length, todo = hechos === p.items.length;
    return {
      title: `Armando #${p.id}`, sub: `${c.nombre} · ${dia(p.entrega.fecha)} ${p.entrega.turno.toLowerCase()}`,
      acts: `<a class="btn ghost" href="#armado">Volver</a>`,
      html: `
      <div class="card">
        <div class="row"><div><div style="font-size:18px;font-weight:800">${esc(c.nombre)}</div><div class="muted" style="font-size:12.5px">${p.entrega.modo === 'reparto' ? 'Reparto · ' + esc(c.dir) + ' (' + esc(c.zona) + ')' : 'Retira en el local'}</div></div><div style="margin-left:auto" class="row">${canalBadge(p.canal)}<span class="badge b-info">${hechos} de ${p.items.length} cortes pesados</span></div></div>
        <div class="progress" style="margin-top:14px"><i style="width:${hechos / p.items.length * 100}%"></i></div>
      </div>
      <div class="arm">${p.items.map((it, i) => { const dif = it.real != null ? it.real - it.kg : null; return `<div class="arm-item ${it.real != null ? 'done' : ''}" data-i="${i}">
        <div><div class="nm">${esc(corte(it.c).nombre)}</div>${it.nota ? `<div class="nt">${I('knife')}${esc(it.nota)}</div>` : ''}</div>
        <div class="ped">Pedido<b>${kg(it.kg, 1)}</b></div>
        <div><div class="balanza"><input class="in big" type="number" step="0.01" inputmode="decimal" placeholder="0,00" value="${it.real != null ? it.real : ''}" aria-label="Peso real de ${esc(corte(it.c).nombre)}"><button class="btn" data-bal title="Tomar el peso de la balanza" style="height:56px">${I('scale')}</button></div>${dif != null ? `<div class="dif" style="color:${Math.abs(dif) / it.kg > 0.05 ? 'var(--warn)' : 'var(--muted)'}">${dif >= 0 ? '+' : ''}${dif.toLocaleString('es-AR', { maximumFractionDigits: 2 })} kg contra lo pedido</div>` : '<div class="dif muted">Cargá el peso o tomalo de la balanza</div>'}</div>
        <button class="check" data-ck aria-label="Marcar pesado">${I('check')}</button>
      </div>`; }).join('')}</div>
      <div class="sumbox"><div><div class="muted" style="font-size:12px">Total con lo pesado hasta ahora</div><div class="muted" style="font-size:12px">${kg(kgPed(p, true), 2)}</div></div><div class="v">${$(totPed(p))}</div></div>
      <div class="row" style="justify-content:flex-end"><a class="btn lg ghost" href="#armado">Guardar y seguir después</a><button class="btn lg pri" data-cerrar ${todo ? '' : 'disabled'}>${I('check')}Cerrar armado</button></div>`,
      mount(el) {
        el.querySelectorAll('.arm-item').forEach((row) => {
          const it = p.items[+row.dataset.i], inp = row.querySelector('input');
          const setv = (v) => { it.real = v > 0 ? +(+v).toFixed(2) : null; refresh(); };
          inp.addEventListener('change', () => setv(+inp.value));
          inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') inp.blur(); });
          row.querySelector('[data-bal]').onclick = () => { setv(it.kg * (0.96 + Math.random() * 0.09)); toast('Peso tomado de la balanza', `${corte(it.c).nombre}: ${kg(it.real, 2)}`); };
          row.querySelector('[data-ck]').onclick = () => setv(it.real != null ? 0 : (+inp.value || it.kg));
        });
        el.querySelector('[data-cerrar]').onclick = () => {
          const S = window.S;
          p.items.forEach((it) => { const ct = corte(it.c); ct.stock = +(Math.max(0, ct.stock - it.real)).toFixed(2); });
          p.estado = 'listo'; p.remito = 'HC ' + String(S.remitoSig++).padStart(6, '0'); p.erp = 'pend';
          S.movimientos.unshift({ fecha: new Date().toISOString(), tipo: 'pedido', detalle: `Armado del pedido #${p.id} (${cli(p.cli).nombre}) · ${p.remito}`, kg: -kgPed(p, true), usuario: M.U().nombre });
          M.save(); toast('Pedido listo para salir', `Hoja de carga ${p.remito}. El stock ya se descontó y el pedido queda listo para pasar a SisGes.`);
          go('#armado'); setTimeout(() => verRemito(p.id), 120);
        };
      },
    };
  }
  function verRemito(id) {
    const S = window.S, p = S.pedidos.find((x) => x.id === id), c = cli(p.cli);
    modal({
      title: `Hoja de carga ${p.remito}`, sub: `Pedido #${p.id} · ${esc(c.nombre)}`, cls: 'wide',
      body: `<div class="paper" data-rm>
        <div class="hd"><div><h4>CARNES DEL VALLE</h4><div style="color:#6b5f63">Carnicería · Venta mayorista y minorista<br>Dirección de ejemplo</div></div><div style="text-align:right"><b style="font-size:15px">HOJA DE CARGA ${p.remito.replace('HC ', 'N° ')}</b><br>${new Date().toLocaleDateString('es-AR')}<br><span style="color:#6b5f63">Documento interno · el remito y la factura salen de SisGes</span></div></div>
        <div style="display:flex;justify-content:space-between;gap:20px;margin-top:12px;flex-wrap:wrap"><div><b>${esc(c.nombre)}</b><br>${esc(c.dir)} · ${esc(c.zona)}<br>Tel. ${esc(c.tel)}</div><div style="text-align:right">${p.entrega.modo === 'reparto' ? 'Reparto' : 'Retira en el local'} · ${p.entrega.turno}<br>${esc(c.cond)}<br>Lista ${p.canal === 'may' ? 'mayorista' : 'minorista'}</div></div>
        <table><thead><tr><th>Corte</th><th class="r">Kg</th><th class="r">Precio / kg</th><th class="r">Importe</th></tr></thead><tbody>${p.items.map((it) => `<tr><td>${esc(corte(it.c).nombre)}</td><td class="r">${(it.real != null ? it.real : it.kg).toLocaleString('es-AR', { minimumFractionDigits: 2 })}</td><td class="r">${$(it.p)}</td><td class="r">${$((it.real != null ? it.real : it.kg) * it.p)}</td></tr>`).join('')}</tbody></table>
        <div class="tot"><span>Total kg: <b>${kgPed(p, true).toLocaleString('es-AR', { minimumFractionDigits: 2 })}</b></span><span>Total: <b>${$(totPed(p))}</b></span></div>
        <div class="sig"><div>Entregó · Carnes Del Valle</div><div>Recibí conforme · firma y aclaración</div></div>
      </div>`,
      foot: `<button class="btn" data-pr>${I('print')}Imprimir</button>${p.estado === 'listo' && M.edita('salidas') ? `<button class="btn pri" data-sal>${I('door')}Controlar salida</button>` : ''}`,
      mount(m) {
        m.q('[data-pr]').onclick = () => { const r = m.q('[data-rm]'); r.classList.add('print-area'); window.print(); r.classList.remove('print-area'); };
        const s = m.q('[data-sal]'); if (s) s.onclick = () => { m.close(); controlSalida(p.id); };
      },
    });
  }

  /* ================= STOCK ================= */
  const ST = { tab: 'exist', cat: 'todas', q: '', ing: 'desposte', cuadreCat: 'vacuno' };
  VIEWS.stock = () => {
    const S = window.S, cs = cortesOrd();
    const total = cs.reduce((a, c) => a + c.stock, 0), val = cs.reduce((a, c) => a + c.stock * M.costo(c.id), 0);
    const bajos = cs.filter((c) => c.stock < c.minimo), res = cs.reduce((a, c) => a + reservado(c.id), 0);
    const tabs = [['exist', 'Existencias'], ['ingreso', 'Ingreso de mercadería'], ['mov', 'Movimientos'], ['cuadre', 'Cuadre de cámara']];
    let body = '';
    if (ST.tab === 'exist') {
      let l = cs; if (ST.cat !== 'todas') l = l.filter((c) => c.cat === ST.cat); if (ST.q) l = l.filter((c) => c.nombre.toLowerCase().includes(ST.q.toLowerCase()));
      body = `<div class="row"><div class="chips"><button class="chip ${ST.cat === 'todas' ? 'on' : ''}" data-cat="todas">Todos</button>${S.categorias.map((c) => `<button class="chip ${ST.cat === c.id ? 'on' : ''}" data-cat="${c.id}">${c.nombre}</button>`).join('')}</div></div>
      <div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">En cámara</th><th class="r">Comprometido</th><th class="r">Disponible</th><th class="r">Mínimo</th><th style="min-width:150px">Estado</th></tr></thead><tbody>${l.map((c) => { const r = reservado(c.id), e = stockEstado(c), w = Math.min(100, c.stock / (c.minimo * 2.5) * 100); return `<tr><td><b>${esc(c.nombre)}</b><div class="muted" style="font-size:11.5px">${cat(c.cat).nombre}</div></td><td class="r num"><b>${kg(c.stock, 1)}</b></td><td class="r num">${r ? kg(r, 1) : '<span class="muted">—</span>'}</td><td class="r num">${kg(c.stock - r, 1)}</td><td class="r num muted">${kg(c.minimo, 0)}</td><td><div class="row" style="gap:8px;flex-wrap:nowrap"><div class="bar" style="flex:1"><i style="width:${w}%;background:${e[2]}"></i></div><span class="badge ${e[1]}">${e[0]}</span></div></td></tr>`; }).join('')}</tbody></table></div>`;
    } else if (ST.tab === 'ingreso') {
      body = formIngreso();
    } else if (ST.tab === 'mov') {
      const TIP = { ingreso: ['Ingreso', 'b-ok'], desposte: ['Desposte', 'b-info'], pedido: ['Pedido', 'b-may'], salida: ['Salida', 'b-warn'], ajuste: ['Ajuste', 'b-crit'] };
      body = `<div class="tw"><table class="t"><thead><tr><th>Fecha</th><th>Tipo</th><th>Detalle</th><th class="r">Kg</th><th>Usuario</th></tr></thead><tbody>${S.movimientos.map((x) => `<tr><td class="num" style="white-space:nowrap">${fechaHora(x.fecha)}</td><td><span class="badge ${TIP[x.tipo][1]}">${TIP[x.tipo][0]}</span></td><td style="font-size:13px">${esc(x.detalle)}</td><td class="r num"><b>${x.kg > 0 ? '+' : ''}${kg(x.kg, 1)}</b></td><td>${esc(x.usuario)}</td></tr>`).join('')}</tbody></table></div>`;
    } else {
      const l = cs.filter((c) => c.cat === ST.cuadreCat);
      body = `<div class="banner info"><div class="ic">${I('snow')}</div><div><b>Lo que dice el sistema contra lo que hay en la cámara</b><span>El sistema calcula el stock con ingresos, desposte, pedidos armados y salidas. Si al contar falta mercadería, se ve acá en kilos y en pesos.</span></div></div>
      <div class="chips">${S.categorias.map((c) => `<button class="chip ${ST.cuadreCat === c.id ? 'on' : ''}" data-cc="${c.id}">${c.nombre}</button>`).join('')}</div>
      <div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">Según sistema</th><th class="r" style="width:150px">Contado</th><th class="r">Diferencia</th><th class="r">Valor al costo</th></tr></thead><tbody>${l.map((c) => `<tr data-cu="${c.id}"><td><b>${esc(c.nombre)}</b></td><td class="r num">${kg(c.stock, 1)}</td><td class="r"><input class="in num" type="number" step="0.1" style="width:120px;text-align:right;height:36px" placeholder="${c.stock.toLocaleString('es-AR')}"></td><td class="r num" data-d><span class="muted">—</span></td><td class="r num" data-v><span class="muted">—</span></td></tr>`).join('')}</tbody></table></div>
      <div class="sumbox"><div><div class="muted" style="font-size:12px">Diferencia total contada</div><div class="muted" style="font-size:12px" data-tk>0 kg</div></div><div class="v" data-tv>$ 0</div></div>
      <div class="row" style="justify-content:flex-end"><button class="btn" data-sim>${I('eye')}Simular un conteo</button><button class="btn pri" data-reg>${I('check')}Registrar cuadre</button></div>`;
    }
    return {
      title: 'Stock', sub: 'Cámara, ingresos de mercadería, desposte y cuadre',
      acts: ST.tab !== 'ingreso' && M.edita('stock') ? `<button class="btn pri" data-a="ing">${I('plus')}<span class="t">Ingreso de mercadería</span></button>` : '',
      html: `
      <div class="kpis">
        <div class="kpi"><div class="k">${I('snow')}En cámara</div><div class="v">${kg(total, 0)}</div><div class="s">${cs.length} cortes y productos</div></div>
        <div class="kpi"><div class="k">${I('money')}Valorizado al costo</div>${M.extra('costos') ? `<div class="v">${$M(val)}</div><div class="s">con los costos base actuales</div>` : `<div class="v muted">${I('lock')}</div><div class="s">tu usuario no ve costos</div>`}</div>
        <div class="kpi"><div class="k">${I('clip')}Comprometido</div><div class="v">${kg(res, 0)}</div><div class="s">en pedidos sin armar</div></div>
        <div class="kpi"><div class="k">${I('warn')}Bajo mínimo</div><div class="v">${bajos.length}</div><div class="s">${bajos.slice(0, 3).map((c) => esc(c.nombre)).join(', ') || 'Todo en orden'}</div></div>
      </div>
      <div class="tabs">${tabs.filter(([k]) => (k !== 'ingreso' && k !== 'cuadre') || M.edita('stock')).map(([k, t]) => `<button class="${ST.tab === k ? 'on' : ''}" data-t="${k}">${t}</button>`).join('')}</div>
      ${body}`,
      mount(el) {
        el.querySelectorAll('[data-t]').forEach((b) => b.onclick = () => { ST.tab = b.dataset.t; refresh(); });
        el.querySelectorAll('[data-cat]').forEach((b) => b.onclick = () => { ST.cat = b.dataset.cat; refresh(); });
        const ai = document.querySelector('[data-a="ing"]'); if (ai) ai.onclick = () => { ST.tab = 'ingreso'; refresh(); };
        if (ST.tab === 'ingreso') mountIngreso(el);
        if (ST.tab === 'cuadre') mountCuadre(el);
      },
    };
  };
  function formIngreso() {
    const S = window.S, b = S.bases.NOV;
    return `<div class="card" style="display:grid;gap:14px">
      <div class="tabs"><button class="${ST.ing === 'desposte' ? 'on' : ''}" data-ing="desposte">Medias reses y cajones</button><button class="${ST.ing === 'prod' ? 'on' : ''}" data-ing="prod">Por producto</button></div>
      ${ST.ing === 'desposte' ? `
      <div class="grid3">
        <label class="f">Qué entra<select class="in" data-f="base">${['NOV', 'CER', 'POL'].map((k) => `<option value="${k}">${S.bases[k].nombre}</option>`).join('')}</select></label>
        <label class="f">Proveedor<input class="in" data-f="prov" value="${esc(b.ultimaCompra.prov)}"></label>
        <label class="f">Remito del proveedor<input class="in" data-f="rem" placeholder="0004-00118812"></label>
        <label class="f"><span>Cantidad (<span data-un>medias reses</span>)</span><input class="in num" data-f="cant" type="number" value="4"></label>
        <label class="f">Kilos totales<input class="in num" data-f="kg" type="number" step="0.1" value="458"></label>
        <label class="f">Costo por kg<input class="in num" data-f="costo" type="number" step="10" value="${b.ultimaCompra.costo}"></label>
      </div>
      <label class="row" data-troz style="display:none;font-size:13px;gap:8px;cursor:pointer"><input type="checkbox" data-f="trozar"> Trozar los pollos (si no, entran como pollo entero)</label>
      <div><b style="font-size:13.5px">Desposte estimado</b><p class="muted" style="font-size:12.5px;margin:2px 0 10px">Con el rendimiento de cada corte. Después del desposte real se ajustan los kilos.</p><div class="tw"><table class="t"><thead><tr><th>Corte</th><th class="r">Rendimiento</th><th class="r">Kg que entran</th></tr></thead><tbody data-desp></tbody></table></div></div>
      <div data-costo-al></div>` : `
      <div class="grid2">
        <label class="f">Producto<select class="in" data-f="corte">${optCortes('chorizo')}</select></label>
        <label class="f">Proveedor<input class="in" data-f="prov" value="Fábrica Don Pepe"></label>
        <label class="f">Kilos<input class="in num" data-f="kg" type="number" step="0.1" value="20"></label>
        <label class="f">Remito del proveedor<input class="in" data-f="rem" placeholder="0001-00004512"></label>
      </div>`}
      <div class="row" style="justify-content:flex-end"><button class="btn pri lg" data-ok>${I('check')}Registrar ingreso</button></div>
    </div>`;
  }
  function mountIngreso(el) {
    const S = window.S, f = (n) => el.querySelector(`[data-f="${n}"]`);
    el.querySelectorAll('[data-ing]').forEach((b) => b.onclick = () => { ST.ing = b.dataset.ing; refresh(); });
    const calc = () => {
      const k = f('base').value, tot = +f('kg').value || 0, troz = f('trozar').checked;
      let l = Object.values(S.cortes).filter((c) => c.ref === k && c.rend > 0);
      if (k === 'POL' && !troz) l = [];
      const rows = l.map((c) => [c, tot * c.rend / 100]);
      if (k === 'POL' && !troz) rows.push([corte('pollo'), tot]);
      const usado = rows.reduce((a, r) => a + r[1], 0);
      return { k, tot, rows, merma: tot - usado };
    };
    const upd = () => {
      if (ST.ing !== 'desposte') return;
      const k = f('base').value, b = S.bases[k];
      el.querySelector('[data-un]').textContent = k === 'POL' ? 'cajones' : 'medias reses';
      el.querySelector('[data-troz]').style.display = k === 'POL' ? '' : 'none';
      const r = calc();
      el.querySelector('[data-desp]').innerHTML = r.rows.map(([c, v]) => `<tr><td>${esc(c.nombre)}</td><td class="r num muted">${c.rend ? c.rend.toLocaleString('es-AR') + ' %' : '100 %'}</td><td class="r num"><b>${kg(v, 1)}</b></td></tr>`).join('') + (r.merma > 0.01 ? `<tr><td class="muted">Hueso, grasa y merma</td><td class="r num muted">${(r.merma / r.tot * 100).toLocaleString('es-AR', { maximumFractionDigits: 1 })} %</td><td class="r num muted">${kg(r.merma, 1)}</td></tr>` : '');
      const cst = +f('costo').value, al = el.querySelector('[data-costo-al]');
      al.innerHTML = cst && cst !== b.costo ? `<label class="alert w" style="cursor:pointer">${I('tag')}<div><input type="checkbox" data-f="upd" checked style="margin-right:6px">Actualizar el costo de <b>${b.nombre.toLowerCase()}</b> de ${$(b.costo)} a <b>${$(cst)}</b>/kg (${pct((cst / b.costo - 1) * 100)}). Se recalculan ${M.deBase(k).length} cortes relacionados; los revisás en Precios antes de publicar.</div></label>` : `<div class="alert o">${I('check')}<div>El costo coincide con el cargado (${$(b.costo)}/kg). No cambia ningún precio.</div></div>`;
    };
    if (ST.ing === 'desposte') {
      f('base').addEventListener('change', () => { const b = S.bases[f('base').value]; f('prov').value = b.ultimaCompra.prov; f('costo').value = b.ultimaCompra.costo; f('cant').value = f('base').value === 'POL' ? 10 : 4; f('kg').value = f('base').value === 'POL' ? 180 : f('base').value === 'CER' ? 190 : 458; upd(); });
      ['kg', 'costo', 'trozar', 'cant'].forEach((n) => f(n).addEventListener('input', upd));
      upd();
    }
    el.querySelector('[data-ok]').onclick = () => {
      const S = window.S, u = M.U().nombre, now = new Date().toISOString();
      if (ST.ing === 'desposte') {
        const r = calc(), b = S.bases[r.k], cst = +f('costo').value;
        if (!r.tot) { toast('Faltan los kilos', '', 'w'); return; }
        r.rows.forEach(([c, v]) => { c.stock = +(c.stock + v).toFixed(2); });
        S.movimientos.unshift({ fecha: now, tipo: 'ingreso', detalle: `${f('cant').value} ${r.k === 'POL' ? 'cajones de pollo' : 'medias reses ' + (r.k === 'NOV' ? 'novillo' : 'cerdo')} · ${kg(r.tot, 1)} · ${f('prov').value}${f('rem').value ? ' (remito ' + f('rem').value + ')' : ''}`, kg: r.tot, usuario: u });
        if (r.rows.length > 1) S.movimientos.unshift({ fecha: now, tipo: 'desposte', detalle: `Desposte: ${kg(r.tot - r.merma, 1)} en ${r.rows.length} cortes, ${kg(r.merma, 1)} de hueso, grasa y merma`, kg: r.tot - r.merma, usuario: u });
        b.ultimaCompra = { costo: cst, fecha: hoy(), prov: f('prov').value };
        const up = el.querySelector('[data-f="upd"]');
        if (up && up.checked && puede('precios')) { M.snapshot(); const antes = S.snap.bases[r.k]; S.cambiosPend = S.cambiosPend.filter((t) => !t.startsWith(b.nombre + ':')); S.cambiosPend.push(`${b.nombre}: ${$(antes)} → ${$(cst)} / kg`); b.costo = cst; }
        M.save();
        toast('Ingreso registrado', up && up.checked ? `Stock actualizado. ${M.pendientes().length} precios para revisar en Precios.` : `Stock actualizado: ${r.rows.length} cortes.`);
      } else {
        const c = corte(f('corte').value), v = +f('kg').value;
        if (!v) { toast('Faltan los kilos', '', 'w'); return; }
        c.stock = +(c.stock + v).toFixed(2);
        S.movimientos.unshift({ fecha: now, tipo: 'ingreso', detalle: `${c.nombre} · ${kg(v, 1)} · ${f('prov').value}${f('rem').value ? ' (remito ' + f('rem').value + ')' : ''}`, kg: v, usuario: u });
        M.save(); toast('Ingreso registrado', `${c.nombre}: +${kg(v, 1)}`);
      }
      ST.tab = 'mov'; refresh();
    };
  }
  function mountCuadre(el) {
    el.querySelectorAll('[data-cc]').forEach((b) => b.onclick = () => { ST.cuadreCat = b.dataset.cc; refresh(); });
    const upd = () => {
      let tk = 0, tv = 0;
      el.querySelectorAll('[data-cu]').forEach((r) => {
        const c = corte(r.dataset.cu), v = r.querySelector('input').value;
        if (v === '') { r.querySelector('[data-d]').innerHTML = '<span class="muted">—</span>'; r.querySelector('[data-v]').innerHTML = '<span class="muted">—</span>'; return; }
        const d = +v - c.stock, val = d * M.costo(c.id); tk += d; tv += val;
        const col = d < -0.05 ? 'var(--crit)' : d > 0.05 ? 'var(--ok)' : 'var(--muted)';
        r.querySelector('[data-d]').innerHTML = `<b style="color:${col}">${d > 0 ? '+' : ''}${kg(d, 1)}</b>`;
        r.querySelector('[data-v]').innerHTML = `<span style="color:${col}">${$(val)}</span>`;
      });
      el.querySelector('[data-tk]').textContent = (tk > 0 ? '+' : '') + kg(tk, 1);
      el.querySelector('[data-tv]').textContent = $(tv);
      el.querySelector('[data-tv]').style.color = tv < 0 ? 'var(--crit)' : '';
    };
    el.querySelectorAll('[data-cu] input').forEach((i) => i.addEventListener('input', upd));
    el.querySelector('[data-sim]').onclick = () => {
      el.querySelectorAll('[data-cu]').forEach((r, i) => { const c = corte(r.dataset.cu); const f = i % 4 === 1 ? 0.93 : i % 5 === 3 ? 0.97 : 1; r.querySelector('input').value = +(c.stock * f).toFixed(1); });
      upd();
    };
    el.querySelector('[data-reg]').onclick = () => {
      const S = window.S; let n = 0, tk = 0;
      el.querySelectorAll('[data-cu]').forEach((r) => { const c = corte(r.dataset.cu), v = r.querySelector('input').value; if (v === '') return; const d = +v - c.stock; if (Math.abs(d) > 0.001) { n++; tk += d; c.stock = +(+v).toFixed(2); } });
      if (!n) { toast('Sin diferencias', 'Cargá lo contado en al menos un corte.', 'w'); return; }
      S.movimientos.unshift({ fecha: new Date().toISOString(), tipo: 'ajuste', detalle: `Cuadre de cámara · ${cat(ST.cuadreCat).nombre}: ${n} cortes con diferencia`, kg: tk, usuario: M.U().nombre });
      M.save(); toast('Cuadre registrado', `${n} cortes ajustados (${kg(tk, 1)}).`); ST.tab = 'mov'; refresh();
    };
  }

  /* ================= SALIDAS ================= */
  const TIPOS_SAL = { pedido: 'Pedido', traslado: 'Traslado a mostrador', merma: 'Merma', decomiso: 'Decomiso', devolucion: 'Devolución a proveedor', interno: 'Consumo interno' };
  VIEWS.salidas = () => {
    const S = window.S, h = hoy();
    const hoyS = S.salidas.filter((x) => M.ymd(x.fecha) === h);
    const listos = S.pedidos.filter((p) => p.estado === 'listo');
    const sinAut = S.salidas.filter((x) => x.estado === 'sinautorizar');
    const kgS = hoyS.reduce((a, x) => a + x.detalle.reduce((b, d) => b + d[1], 0), 0);
    const conRem = hoyS.filter((x) => x.tipo === 'pedido').length;
    return {
      title: 'Salidas de depósito', sub: 'Todo lo que sale de la cámara queda registrado, con quién lo controló',
      acts: M.edita('salidas') ? `<button class="btn" data-a="sin">${I('plus')}<span class="t">Salida sin pedido</span></button>` : '',
      html: `
      <div class="kpis">
        <div class="kpi"><div class="k">${I('door')}Salidas de hoy</div><div class="v">${hoyS.length}</div><div class="s"><b>${conRem}</b> de pedidos · ${hoyS.length - conRem} sin pedido</div></div>
        <div class="kpi"><div class="k">${I('scale')}Kilos que salieron</div><div class="v">${kg(kgS, 0)}</div><div class="s">hoy, entre reparto, retiros y mostrador</div></div>
        <div class="kpi"><div class="k">${I('truck')}Listos para salir</div><div class="v">${listos.length}</div><div class="s">esperando control en el portón</div></div>
        <div class="kpi"><div class="k">${I('warn')}Sin autorizar</div><div class="v" style="color:${sinAut.length ? 'var(--crit)' : ''}">${sinAut.length}</div><div class="s">salidas sin pedido para revisar</div></div>
      </div>
      <div class="cols">
        <div class="card">
          <h2>Control de salida <span class="r muted" style="font-size:12px;font-weight:500">Se controla contra la hoja de carga antes de cargar</span></h2>
          <div class="list" style="margin-top:6px">${listos.length ? listos.map((p) => `<div class="li"><div class="ic o">${I('truck')}</div><div class="tx"><b>#${p.id} · ${esc(cli(p.cli).nombre)}</b><span>${p.remito} · ${kg(kgPed(p, true), 1)} · ${p.entrega.modo === 'reparto' ? 'Reparto ' + esc(cli(p.cli).zona) : 'Retira'} · ${p.entrega.turno}</span></div>${M.edita('salidas') ? `<button class="btn sm pri" data-ctl="${p.id}">Controlar</button>` : ''}</div>`).join('') : '<div class="empty">No hay pedidos listos para salir. Aparecen acá al cerrar el armado.</div>'}</div>
        </div>
        <div class="card">
          <h2>Por qué importa</h2>
          <div class="list" style="margin-top:6px">
            <div class="li"><div class="ic b">${I('clip')}</div><div class="tx"><b>Nada sale sin papel</b><span>Cada salida tiene un pedido, con su remito de SisGes, o un motivo (mostrador, merma, decomiso).</span></div></div>
            <div class="li"><div class="ic b">${I('user')}</div><div class="tx"><b>Siempre hay un responsable</b><span>Quién armó, quién controló y en qué vehículo salió.</span></div></div>
            <div class="li"><div class="ic b">${I('lock')}</div><div class="tx"><b>Las salidas sin pedido se autorizan</b><span>Mermas y decomisos quedan pendientes hasta que los dueños las aprueban.</span></div></div>
          </div>
        </div>
      </div>
      <div class="tw"><table class="t"><thead><tr><th>Hora</th><th>Tipo</th><th>Referencia</th><th>Detalle</th><th class="r">Kg</th><th>Vehículo</th><th>Controló</th><th>Estado</th></tr></thead><tbody>
      ${S.salidas.slice().sort((a, b) => b.fecha.localeCompare(a.fecha)).map((x) => `<tr><td class="num" style="white-space:nowrap">${fechaHora(x.fecha)}</td><td><span class="badge ${x.tipo === 'pedido' ? 'b-may' : x.tipo === 'traslado' ? 'b-info' : 'b-warn'}">${TIPOS_SAL[x.tipo]}</span></td><td class="mono" style="white-space:nowrap">${esc(x.ref)}${x.erpDoc ? `<div class="muted" style="font-size:11px;font-family:var(--f)">SisGes ${esc(x.erpDoc)}</div>` : ''}</td><td style="font-size:12.5px;max-width:280px">${esc(resumenItems(x.detalle))}${x.motivo ? `<div class="muted">${esc(x.motivo)}</div>` : ''}</td><td class="r num"><b>${kg(x.detalle.reduce((a, d) => a + d[1], 0), 1)}</b></td><td style="font-size:12.5px">${x.chofer ? esc(S.choferes.find((c) => c.id === x.chofer).nombre) : '<span class="muted">—</span>'}</td><td>${esc(x.controlo)}</td><td>${x.estado === 'ok' ? '<span class="badge b-ok"><i></i>Controlada</span>' : `<span class="badge b-crit"><i></i>Sin autorizar</span>${puede('autorizar') ? ` <button class="btn sm" data-aut="${x.id}" style="margin-top:4px">Autorizar</button>` : ''}`}</td></tr>`).join('')}
      </tbody></table></div>`,
      mount(el) {
        el.querySelectorAll('[data-ctl]').forEach((b) => b.onclick = () => controlSalida(+b.dataset.ctl));
        el.querySelectorAll('[data-aut]').forEach((b) => b.onclick = () => { const x = window.S.salidas.find((s) => s.id === +b.dataset.aut); x.estado = 'ok'; x.autorizo = M.U().nombre; toast('Salida autorizada', `${TIPOS_SAL[x.tipo]} · ${resumenItems(x.detalle)}`); refresh(); });
        const sn = document.querySelector('[data-a="sin"]'); if (sn) sn.onclick = salidaSinPedido;
      },
    };
  };
  function controlSalida(id) {
    const S = window.S, p = S.pedidos.find((x) => x.id === id), c = cli(p.cli);
    modal({
      title: `Control de salida · ${p.remito}`, sub: `#${p.id} · ${esc(c.nombre)} · ${p.entrega.modo === 'reparto' ? 'Reparto ' + esc(c.zona) : 'Retira en el local'}`,
      body: `<p class="muted" style="font-size:12.5px">Tildá cada bulto a medida que se carga. Si algo no coincide con la hoja de carga, no se despacha.</p>
        <div class="list">${p.items.map((it, i) => `<label class="li" style="cursor:pointer"><input type="checkbox" data-ck="${i}" style="width:20px;height:20px;accent-color:#3FB27F"><div class="tx"><b>${esc(corte(it.c).nombre)}</b><span>${it.nota ? esc(it.nota) : 'Sin indicaciones'}</span></div><div class="r num"><b>${kg(it.real, 2)}</b></div></label>`).join('')}</div>
        <label class="f">Vehículo<select class="in" data-f="ch">${S.choferes.map((x) => `<option value="${x.id}" ${p.entrega.modo === 'retira' ? (x.id === 'retira' ? 'selected' : '') : (x.id === 'gus' ? 'selected' : '')}>${esc(x.nombre)}${x.vehiculo !== '—' ? ' · ' + esc(x.vehiculo) : ''}</option>`).join('')}</select></label>
        <label class="f">Remito o factura de SisGes<input class="in" data-f="ud" placeholder="Ej.: R 0003-00012458"></label>
        <label class="f">Observaciones<input class="in" data-f="obs" placeholder="Opcional"></label>`,
      foot: `<span class="l" data-cnt>0 de ${p.items.length} controlados</span><button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok disabled>${I('check')}Confirmar salida</button>`,
      mount(m) {
        const upd = () => { const n = [...m.qa('[data-ck]')].filter((x) => x.checked).length; m.q('[data-cnt]').textContent = `${n} de ${p.items.length} controlados`; m.q('[data-ok]').disabled = n !== p.items.length; };
        m.qa('[data-ck]').forEach((x) => x.addEventListener('change', upd));
        m.q('[data-ok]').onclick = () => {
          const S = window.S, tot = totPed(p);
          p.estado = 'despachado';
          S.salidas.push({ id: S.salidas.length + 1, fecha: new Date().toISOString(), tipo: 'pedido', ref: p.remito, pedido: p.id, detalle: p.items.map((it) => [it.c, it.real]), chofer: m.q('[data-f="ch"]').value, controlo: M.U().nombre, estado: 'ok', motivo: m.q('[data-f="obs"]').value, erpDoc: m.q('[data-f="ud"]').value.trim() });
          M.save(); m.close();
          const ud = m.q('[data-f="ud"]').value.trim(); toast('Salida registrada', `${p.remito} · ${$(tot)}${ud ? ' · remito de SisGes ' + ud : ''}. El saldo del cliente lo lleva SisGes.`);
          refresh();
        };
      },
    });
  }
  function salidaSinPedido() {
    const S = window.S, items = [{ c: 'asado', kg: '' }], aut = puede('autorizar');
    modal({
      title: 'Salida sin pedido', sub: 'Reposición de mostrador, mermas, decomisos y devoluciones.',
      body: `<label class="f">Tipo<select class="in" data-f="tipo">${Object.entries(TIPOS_SAL).filter(([k]) => k !== 'pedido').map(([k, t]) => `<option value="${k}">${t}</option>`).join('')}</select></label>
        <div class="items" data-items></div><button class="btn sm" data-add>${I('plus')}Agregar corte</button>
        <label class="f">Motivo<input class="in" data-f="mot" placeholder="Ej.: reposición de la vitrina de la tarde"></label>
        <div class="alert ${aut ? 'o' : 'w'}">${I(aut ? 'check' : 'lock')}<div>${aut ? 'Como dueño, la salida queda autorizada al registrarla.' : 'Las mermas, decomisos, devoluciones y consumos internos quedan <b>pendientes de autorización</b> de los dueños. Los traslados a mostrador salen controlados.'}</div></div>`,
      foot: `<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>${I('check')}Registrar salida</button>`,
      mount(m) {
        const draw = () => {
          m.q('[data-items]').innerHTML = items.map((it, i) => `<div class="row" data-i="${i}" style="flex-wrap:nowrap"><select class="in" data-k="c" style="flex:1">${optCortes(it.c)}</select><input class="in num" data-k="kg" type="number" step="0.1" placeholder="Kg" value="${it.kg}" style="width:100px"><button class="iconbtn" data-del>${I('x')}</button></div>`).join('');
          m.qa('[data-i]').forEach((r) => { const i = +r.dataset.i; r.querySelectorAll('[data-k]').forEach((x) => x.addEventListener('input', () => { items[i][x.dataset.k] = x.value; })); r.querySelector('[data-del]').onclick = () => { items.splice(i, 1); if (!items.length) items.push({ c: 'asado', kg: '' }); draw(); }; });
        };
        draw();
        m.q('[data-add]').onclick = () => { items.push({ c: 'vacio', kg: '' }); draw(); };
        m.q('[data-ok]').onclick = () => {
          const ok = items.filter((it) => +it.kg > 0); if (!ok.length) { toast('Faltan los kilos', '', 'w'); return; }
          const S = window.S, tipo = m.q('[data-f="tipo"]').value;
          ok.forEach((it) => { const c = corte(it.c); c.stock = +(Math.max(0, c.stock - it.kg)).toFixed(2); });
          const estado = aut || tipo === 'traslado' ? 'ok' : 'sinautorizar';
          S.salidas.push({ id: S.salidas.length + 1, fecha: new Date().toISOString(), tipo, ref: tipo === 'traslado' ? 'Mostrador' : 'Sin pedido', detalle: ok.map((it) => [it.c, +it.kg]), chofer: null, controlo: M.U().nombre, estado, motivo: m.q('[data-f="mot"]').value });
          S.movimientos.unshift({ fecha: new Date().toISOString(), tipo: 'salida', detalle: `${TIPOS_SAL[tipo]}: ${ok.map((it) => corte(it.c).nombre + ' ' + kg(+it.kg, 1)).join(', ')}`, kg: -ok.reduce((a, it) => a + +it.kg, 0), usuario: M.U().nombre });
          M.save(); m.close(); toast('Salida registrada', estado === 'ok' ? 'Stock descontado.' : 'Quedó pendiente de autorización de los dueños.', estado === 'ok' ? '' : 'w'); refresh();
        };
      },
    });
  }

  /* ================= CLIENTES ================= */
  const CL = { f: 'todos', q: '' };
  VIEWS.clientes = () => {
    const S = window.S;
    let l = S.clientes.filter((c) => c.id !== 'cf');
    if (CL.f === 'may' || CL.f === 'min') l = l.filter((c) => c.tipo === CL.f);
    if (CL.f === 'ex' && M.extra('saldos')) l = l.filter((c) => c.limite > 0 && c.saldo > c.limite * 0.85);
    if (CL.q) l = l.filter((c) => c.nombre.toLowerCase().includes(CL.q.toLowerCase()));
    const may = S.clientes.filter((c) => c.tipo === 'may'), deuda = may.reduce((a, c) => a + c.saldo, 0);
    const ult = (id) => S.pedidos.filter((p) => p.cli === id).sort((a, b) => b.id - a.id)[0];
    return {
      title: 'Clientes', sub: 'Vienen de SisGes con su lista, condición de pago y saldo',
      acts: M.edita('clientes') ? `<button class="btn" data-a="sync">${I('reset')}<span class="t">Actualizar desde SisGes</span></button>` : '',
      html: `
      <div class="kpis">
        <div class="kpi"><div class="k">${I('users')}Mayoristas</div><div class="v">${may.length}</div><div class="s">${may.filter((c) => c.cond.startsWith('Cuenta')).length} con cuenta corriente</div></div>
        <div class="kpi"><div class="k">${I('money')}A cobrar</div><div class="v">${M.extra('saldos') ? $M(deuda) : I('lock')}</div><div class="s">según SisGes · ${fechaHora(S.erp.sync)}</div></div>
        <div class="kpi"><div class="k">${I('warn')}Sobre el límite</div>${M.extra('saldos') ? `<div class="v">${may.filter((c) => c.limite && c.saldo > c.limite).length}</div><div class="s">${may.filter((c) => c.limite && c.saldo > c.limite * 0.85 && c.saldo <= c.limite).length} cerca del límite</div>` : `<div class="v">${I('lock')}</div><div class="s">tu usuario no ve saldos</div>`}</div>
        <div class="kpi"><div class="k">${I('user')}Minoristas frecuentes</div><div class="v">${S.clientes.filter((c) => c.tipo === 'min' && c.id !== 'cf').length}</div><div class="s">piden por WhatsApp o retiran</div></div>
      </div>
      <div class="row"><div class="chips">${[['todos', 'Todos'], ['may', 'Mayoristas'], ['min', 'Minoristas']].concat(M.extra('saldos') ? [['ex', 'Cerca o sobre el límite']] : []).map(([k, t]) => `<button class="chip ${CL.f === k ? 'on' : ''}" data-fl="${k}">${t}</button>`).join('')}</div>
      <div style="margin-left:auto;position:relative;min-width:200px;flex:1;max-width:280px"><input class="in" data-q placeholder="Buscar cliente" value="${esc(CL.q)}" style="padding-left:36px"><span style="position:absolute;left:11px;top:11px;color:var(--muted)">${I('search')}</span></div></div>
      <div class="tw"><table class="t"><thead><tr><th>Cliente</th><th>Zona</th><th>Condición</th><th class="r">Saldo</th><th style="min-width:150px">Uso del límite</th><th>Último pedido</th></tr></thead><tbody>
      ${l.map((c) => { const u = ult(c.id), pc = c.limite ? c.saldo / c.limite : 0, col = pc > 1 ? 'var(--crit)' : pc > 0.85 ? 'var(--warn)' : 'var(--ok)'; return `<tr class="click" data-c="${c.id}"><td><b>${esc(c.nombre)}</b><div>${canalBadge(c.tipo)}</div></td><td>${esc(c.zona)}</td><td style="font-size:12.5px">${esc(c.cond)}</td><td class="r num"><b>${!M.extra('saldos') ? '<span class="muted">•••</span>' : c.saldo ? $(c.saldo) : '<span class="muted">—</span>'}</b></td><td>${!M.extra('saldos') ? '<span class="muted" style="font-size:12.5px">Sin permiso</span>' : c.limite ? `<div class="row" style="gap:8px;flex-wrap:nowrap"><div class="bar" style="flex:1"><i style="width:${Math.min(100, pc * 100)}%;background:${col}"></i></div><span class="mono" style="font-size:11.5px;color:${col}">${Math.round(pc * 100)} %</span></div>` : '<span class="muted" style="font-size:12.5px">Sin crédito</span>'}</td><td style="font-size:12.5px">${u ? `#${u.id} · ${dia(u.entrega.fecha)}` : '<span class="muted">—</span>'}</td></tr>`; }).join('')}
      </tbody></table></div>`,
      mount(el) {
        el.querySelectorAll('[data-fl]').forEach((b) => b.onclick = () => { CL.f = b.dataset.fl; refresh(); });
        const q = el.querySelector('[data-q]'); q.oninput = () => { CL.q = q.value; clearTimeout(q._t); q._t = setTimeout(() => { refresh(); const n = document.querySelector('[data-q]'); n.focus(); n.setSelectionRange(n.value.length, n.value.length); }, 250); };
        el.querySelectorAll('[data-c]').forEach((r) => r.onclick = () => drawerCliente(r.dataset.c));
        const sy = document.querySelector('[data-a="sync"]'); if (sy) sy.onclick = () => sincronizar('Clientes y saldos actualizados desde SisGes');
      },
    };
  };
  function drawerCliente(id) {
    const S = window.S, c = cli(id);
    const movs = [...S.pedidos.filter((p) => p.cli === id).map((p) => ({ f: p.creado, t: `Pedido #${p.id}${p.remito ? ' · ' + p.remito : ''}`, s: M.ESTADOS[p.estado][0], m: totPed(p), tipo: 'cargo', est: p.estado })), ...S.pagos.filter((x) => x.cli === id).map((x) => ({ f: x.fecha, t: `Pago · ${x.medio}`, s: 'Acreditado', m: -x.monto, tipo: 'pago' }))].sort((a, b) => b.f.localeCompare(a.f));
    modal({
      title: c.nombre, sub: `${c.tipo === 'may' ? 'Mayorista' : 'Minorista'} · Cód. SisGes ${c.cod} · ${esc(c.zona)} · ${esc(c.dir)} · Tel. ${esc(c.tel)}`, drawer: true,
      body: `
        ${M.extra('saldos') ? '' : '<!--'}<div class="grid2"><div class="box"><div class="k">Saldo en SisGes</div><div class="v" style="color:${c.limite && c.saldo > c.limite ? 'var(--crit)' : ''}">${$(c.saldo)}</div></div><div class="box"><div class="k">Límite de crédito</div><div class="v">${c.limite ? $(c.limite) : 'Sin crédito'}</div></div></div>${M.extra('saldos') ? '' : '-->'}
        <div class="box"><div class="k">Condiciones</div><div style="font-size:13.5px;margin-top:2px">${canalBadge(c.tipo)} Lista ${c.tipo === 'may' ? 'mayorista' : 'minorista'} · ${esc(c.cond)}</div></div>
        <div class="alert o">${I('link')}<div>El saldo y los pagos se registran en <b>SisGes</b>. Acá se ven para avisar al cargar un pedido. Actualizado ${fechaHora(S.erp.sync)}.</div></div>
        <div><b style="font-size:13.5px">Movimientos</b><div class="list" style="margin-top:4px">${movs.length ? movs.map((x) => `<div class="li"><div class="ic ${x.tipo === 'pago' ? 'o' : 'b'}">${I(x.tipo === 'pago' ? 'money' : 'clip')}</div><div class="tx"><b>${esc(x.t)}</b><span>${fechaHora(x.f)} · ${x.s}</span></div><div class="r num"><b style="color:${x.m < 0 ? '#7fe0b2' : ''}">${x.m < 0 ? '− ' + $(-x.m) : $(x.m)}</b></div></div>`).join('') : '<div class="empty">Sin movimientos todavía.</div>'}</div></div>`,
      foot: `${M.edita('pedidos') ? `<button class="btn" data-wa>${I('chat')}Mandarle la lista</button><button class="btn pri" data-np>${I('plus')}Nuevo pedido</button>` : '<button class="btn" data-x>Cerrar</button>'}`,
      mount(m) {
        const np = m.q('[data-np]'); if (np) np.onclick = () => { m.close(); setTimeout(() => nuevoPedido(id), 200); };
        const wa = m.q('[data-wa]'); if (wa) wa.onclick = () => { window.open('https://wa.me/?text=' + encodeURIComponent(textoLista(c.tipo)), '_blank', 'noopener'); };
      },
    });
  }
  /* ================= CONEXIÓN CON SISGES ================= */
  function logSisGes(dir, txt) { const U = window.S.erp; U.log.unshift({ fecha: new Date().toISOString(), dir, txt }); U.log = U.log.slice(0, 12); }
  function sincronizar(msg) {
    const S = window.S; S.erp.sync = new Date().toISOString();
    logSisGes('in', `Artículos y clientes actualizados desde SisGes (${Object.keys(S.cortes).length} artículos, ${S.clientes.length} clientes con saldo)`);
    M.save(); toast(msg || 'Datos actualizados desde SisGes', 'Artículos, clientes, condiciones y saldos al día.'); refresh();
  }
  function exportarListas() {
    const S = window.S, f = hoy();
    const filas = [['Código SisGes', 'Artículo', 'Categoría', 'Lista minorista ($/kg)', 'Lista mayorista ($/kg)']].concat(cortesOrd().map((c) => [c.cod, c.nombre, cat(c.cat).nombre, c.pv.min, c.pv.may]));
    M.descargar(`listas-precios-erp-${f}.csv`, filas);
    S.erp.preciosPend = false; S.erp.expListas = new Date().toISOString();
    logSisGes('out', `Listas de precios mayorista y minorista exportadas a SisGes (${filas.length - 1} artículos)`);
    M.save(); toast('Listas exportadas', 'El archivo queda listo para importar en SisGes.'); refresh();
  }
  function exportarPedidos() {
    const S = window.S, pend = S.pedidos.filter((p) => p.erp === 'pend');
    if (!pend.length) { toast('No hay pedidos para pasar', 'Aparecen acá al cerrar el armado.', 'w'); return; }
    const filas = [['Pedido', 'Hoja de carga', 'Cód. cliente', 'Cliente', 'Lista', 'Cód. artículo', 'Artículo', 'Kg reales', 'Precio $/kg', 'Importe']];
    pend.forEach((p) => p.items.forEach((it) => { const c = cli(p.cli), k = it.real != null ? it.real : it.kg; filas.push([p.id, p.remito, c.cod, c.nombre, p.canal === 'may' ? 'Mayorista' : 'Minorista', corte(it.c).cod, corte(it.c).nombre, k, it.p, Math.round(k * it.p)]); }));
    M.descargar(`pedidos-para-erp-${hoy()}.csv`, filas);
    pend.forEach((p) => { p.erp = 'ok'; });
    logSisGes('out', `${pend.length} pedido${pend.length > 1 ? 's' : ''} armado${pend.length > 1 ? 's' : ''} enviado${pend.length > 1 ? 's' : ''} a SisGes con el peso real, para remito y factura`);
    M.save(); toast('Pedidos exportados', `${pend.length} pedido${pend.length > 1 ? 's' : ''} con el peso real, listo${pend.length > 1 ? 's' : ''} para facturar en SisGes.`); refresh();
  }
  VIEWS.erp = () => {
    const S = window.S, U = S.erp, pend = S.pedidos.filter((p) => p.erp === 'pend');
    const fila = (n, dir, cuando, ok, txtOk, txtPend, btn, act) => `<tr><td><b>${n}</b></td><td><span class="badge ${dir === 'in' ? 'b-info' : 'b-may'}">${dir === 'in' ? '← Desde SisGes' : '→ A SisGes'}</span></td><td class="num" style="white-space:nowrap">${cuando}</td><td>${ok ? `<span class="badge b-ok"><i></i>${txtOk}</span>` : `<span class="badge b-warn"><i></i>${txtPend}</span>`}</td><td class="r">${M.edita('erp') ? `<button class="btn sm ${ok ? '' : 'pri'}" data-act="${act}">${btn}</button>` : ''}</td></tr>`;
    return {
      title: 'Conexión con SisGes', sub: 'SisGes sigue siendo el sistema central. Este sistema lo complementa.',
      acts: M.edita('erp') ? `<button class="btn" data-act="sync">${I('reset')}<span class="t">Actualizar desde SisGes</span></button>` : '',
      html: `
      <div class="banner info"><div class="ic">${I('link')}</div><div><b>No reemplaza a SisGes: trabaja al lado</b><span>Facturación, remitos oficiales, clientes, cuentas corrientes y contabilidad siguen en SisGes. Este sistema resuelve el día a día de precios, pedidos, armado, cámara y salidas, y le pasa los datos.</span></div></div>
      <div class="cols eq">
        <div class="card"><h2>${I('back')}Lo que trae de SisGes</h2>
          <div class="list" style="margin-top:6px">
            <div class="li"><div class="ic b">${I('tag')}</div><div class="tx"><b>Artículos con su código</b><span>Cada corte usa el mismo código que en SisGes.</span></div></div>
            <div class="li"><div class="ic b">${I('users')}</div><div class="tx"><b>Clientes</b><span>Lista que les corresponde, condición de pago, límite y saldo de cuenta corriente.</span></div></div>
            <div class="li"><div class="ic b">${I('money')}</div><div class="tx"><b>Saldos al día</b><span>Para avisar al cargar un pedido si el cliente pasa su límite.</span></div></div>
          </div></div>
        <div class="card"><h2>${I('arrow')}Lo que le pasa a SisGes</h2>
          <div class="list" style="margin-top:6px">
            <div class="li"><div class="ic b">${I('list')}</div><div class="tx"><b>Listas de precios</b><span>Mayorista y minorista, recalculadas con los cortes relacionados.</span></div></div>
            <div class="li"><div class="ic b">${I('scale')}</div><div class="tx"><b>Pedidos armados con el peso real</b><span>Para que SisGes haga el remito y la factura sin volver a tipear.</span></div></div>
            <div class="li"><div class="ic b">${I('boxes')}</div><div class="tx"><b>Ajustes de cámara</b><span>Mermas, decomisos y diferencias del cuadre, si se quieren reflejar en SisGes.</span></div></div>
          </div></div>
      </div>
      <div class="tw"><table class="t"><thead><tr><th>Dato</th><th>Sentido</th><th>Último intercambio</th><th>Estado</th><th></th></tr></thead><tbody>
        ${fila('Artículos y códigos', 'in', fechaHora(U.sync), true, 'Al día', '', 'Actualizar', 'sync')}
        ${fila('Clientes y saldos', 'in', fechaHora(U.sync), true, 'Al día', '', 'Actualizar', 'sync')}
        ${fila('Listas de precios', 'out', fechaHora(U.expListas), !U.preciosPend, 'Al día', 'Hay precios nuevos', 'Exportar', 'listas')}
        ${fila('Pedidos armados para facturar', 'out', pend.length ? pend.map((p) => '#' + p.id).join(', ') : '—', !pend.length, 'Al día', `${pend.length} para pasar`, 'Exportar', 'pedidos')}
      </tbody></table></div>
      <div class="card"><h2>Historial de intercambios</h2><div class="list" style="margin-top:6px">${U.log.map((x) => `<div class="li"><div class="ic ${x.dir === 'in' ? '' : 'b'}">${I(x.dir === 'in' ? 'reset' : 'arrow')}</div><div class="tx"><b>${esc(x.txt)}</b><span>${fechaHora(x.fecha)}</span></div></div>`).join('')}</div></div>
      <p class="nota" style="background:var(--card);border:1px dashed var(--line2);border-radius:12px;padding:12px 16px;color:var(--muted);font-size:12.5px">En la demo, el intercambio se hace con archivos (Excel / CSV) que SisGes importa y exporta. Si SisGes habilita su módulo de Integraciones, pasa a ser automático.</p>`,
      mount(el) {
        document.querySelectorAll('[data-act="sync"]').forEach((b) => b.onclick = () => sincronizar());
        const l1 = el.querySelector('[data-act="listas"]'); if (l1) l1.onclick = exportarListas;
        const l2 = el.querySelector('[data-act="pedidos"]'); if (l2) l2.onclick = exportarPedidos;
      },
    };
  };

  /* ================= USUARIOS Y PERMISOS ================= */
  const UV = { sel: 'ventas' };
  const NIVELES = [['no', 'Sin acceso'], ['ver', 'Ver'], ['editar', 'Editar']];
  function logPerm(txt) { const S = window.S; S.logPermisos = S.logPermisos || []; S.logPermisos.unshift({ fecha: new Date().toISOString(), usuario: M.U().nombre, txt }); S.logPermisos = S.logPermisos.slice(0, 15); }
  function resumenPermisos(uid) {
    const p = window.S.permisos[uid];
    const ed = M.MODULOS.filter(([m]) => p[m] === 'editar').map(([, n]) => n), ve = M.MODULOS.filter(([m]) => p[m] === 'ver').map(([, n]) => n);
    return { ed, ve, n: ed.length + ve.length };
  }
  VIEWS.usuarios = () => {
    const S = window.S, ed = M.edita('usuarios');
    if (!S.usuarios[UV.sel]) UV.sel = Object.keys(S.usuarios)[0];
    const uid = UV.sel, u = S.usuarios[uid], p = S.permisos[uid], duenio = uid === 'admin';
    const lista = Object.entries(S.usuarios).map(([id, x]) => { const r = resumenPermisos(id); return `<button class="ucard ${id === uid ? 'on' : ''} ${x.activo === false ? 'off' : ''}" data-u="${id}"><div class="avatar">${x.inicial}</div><div class="tx"><b>${esc(x.nombre)}</b><span>${esc(x.rol)}</span></div><span class="badge ${x.activo === false ? 'b-n' : 'b-ok'}">${x.activo === false ? 'Inactivo' : r.n + ' módulos'}</span></button>`; }).join('');
    const fila = ([m, nombre, desc]) => {
      const opts = m === 'panel' ? NIVELES.filter(([v]) => v !== 'editar') : NIVELES;
      return `<tr><td><b>${nombre}</b><div class="muted" style="font-size:12px">${desc}</div></td><td class="r"><div class="seg" data-m="${m}">${opts.map(([v, t]) => `<button data-v="${v}" class="${p[m] === v ? 'on' : ''}" ${!ed || duenio ? 'disabled' : ''}>${t}</button>`).join('')}</div></td></tr>`;
    };
    const sw = (k, t, d) => `<label class="sw ${!ed || duenio ? 'dis' : ''}"><input type="checkbox" data-x="${k}" ${p.x[k] ? 'checked' : ''} ${!ed || duenio ? 'disabled' : ''}><span class="tr"></span><div><b>${t}</b><span>${d}</span></div></label>`;
    return {
      title: 'Usuarios y permisos', sub: 'Qué ve y qué puede hacer cada persona',
      acts: ed ? `<button class="btn pri" data-a="nuevo">${I('plus')}<span class="t">Nuevo usuario</span></button>` : '',
      html: `
      <div class="ugrid">
        <div class="ulist">${lista}</div>
        <div style="display:grid;gap:16px;min-width:0">
          <div class="card">
            <div class="row" style="gap:14px">
              <div class="avatar" style="width:48px;height:48px;font-size:15px">${u.inicial}</div>
              <div><div style="font-size:18px;font-weight:800">${esc(u.nombre)}</div><div class="muted" style="font-size:12.5px">${esc(u.rol)} · PIN •••• · ${u.activo === false ? 'inactivo' : 'activo'}</div></div>
              <div class="row" style="margin-left:auto">
                ${!duenio && ed ? `<select class="in" data-plant style="width:auto;height:36px"><option value="">Aplicar plantilla…</option>${Object.entries(M.PLANTILLAS).map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join('')}</select>` : ''}
                ${!duenio && ed ? `<button class="btn sm" data-act="activo">${u.activo === false ? 'Activar' : 'Desactivar'}</button>` : ''}
                ${u.activo !== false ? `<button class="btn sm pri" data-act="probar">${I('eye')}Probar como ${esc(u.nombre)}</button>` : ''}
              </div>
            </div>
            ${duenio ? `<div class="alert o" style="margin-top:14px">${I('lock')}<div>Los dueños siempre tienen acceso completo. Así nadie puede quedarse afuera de la administración.</div></div>` : ''}
          </div>
          <div class="tw"><table class="t"><thead><tr><th>Módulo</th><th class="r">Acceso</th></tr></thead><tbody>${M.MODULOS.map(fila).join('')}</tbody></table></div>
          <div class="card" style="display:grid;gap:12px">
            <h2>Permisos especiales</h2>
            ${sw('costos', 'Ver costos y márgenes', 'Costo de la media res, coeficientes, márgenes y stock valorizado. Sin esto, en Precios solo ve las listas de venta.')}
            ${sw('saldos', 'Ver saldos y límites de clientes', 'Saldo de cuenta corriente y límite de crédito que vienen de SisGes.')}
            ${sw('autorizar', 'Autorizar salidas sin pedido', 'Aprobar mermas, decomisos, devoluciones y consumo interno.')}
          </div>
          <div class="card"><h2>Cambios de permisos</h2><div class="list" style="margin-top:6px">${(S.logPermisos || []).length ? S.logPermisos.map((x) => `<div class="li"><div class="ic">${I('lock')}</div><div class="tx"><b>${esc(x.txt)}</b><span>${fechaHora(x.fecha)} · ${esc(x.usuario)}</span></div></div>`).join('') : '<div class="empty" style="padding:14px">Todavía no hubo cambios. Cada cambio queda registrado con quién lo hizo.</div>'}</div></div>
        </div>
      </div>`,
      mount(el) {
        el.querySelectorAll('[data-u]').forEach((b) => b.onclick = () => { UV.sel = b.dataset.u; refresh(); });
        el.querySelectorAll('.seg button').forEach((b) => b.onclick = () => {
          const m = b.parentElement.dataset.m, v = b.dataset.v; if (p[m] === v) return;
          p[m] = v;
          if (m === 'precios' && v === 'editar') p.x.costos = true;
          const nm = M.MODULOS.find((x) => x[0] === m)[1];
          logPerm(`${u.nombre}: ${nm} → ${NIVELES.find((x) => x[0] === v)[1].toLowerCase()}`);
          M.save(); toast('Permiso actualizado', `${u.nombre} · ${nm}: ${NIVELES.find((x) => x[0] === v)[1].toLowerCase()}`); refresh();
        });
        el.querySelectorAll('[data-x]').forEach((c) => c.onchange = () => {
          const k = c.dataset.x; p.x[k] = c.checked;
          const t = { costos: 'ver costos y márgenes', saldos: 'ver saldos de clientes', autorizar: 'autorizar salidas sin pedido' }[k];
          logPerm(`${u.nombre}: ${c.checked ? 'puede' : 'ya no puede'} ${t}`);
          M.save(); toast('Permiso actualizado', `${u.nombre} ${c.checked ? 'puede' : 'ya no puede'} ${t}.`); refresh();
        });
        const pl = el.querySelector('[data-plant]'); if (pl) pl.onchange = () => {
          const k = pl.value; if (!k) return;
          window.S.permisos[uid] = JSON.parse(JSON.stringify(M.PLANTILLAS[k].p)); u.rol = M.PLANTILLAS[k].nombre;
          logPerm(`${u.nombre}: plantilla «${M.PLANTILLAS[k].nombre}»`);
          M.save(); toast('Plantilla aplicada', `${u.nombre} ahora tiene los permisos de ${M.PLANTILLAS[k].nombre.toLowerCase()}.`); refresh();
        };
        const ac = el.querySelector('[data-act="activo"]'); if (ac) ac.onclick = () => {
          u.activo = u.activo === false; logPerm(`${u.nombre}: usuario ${u.activo ? 'activado' : 'desactivado'}`);
          M.save(); toast(u.activo ? 'Usuario activado' : 'Usuario desactivado', u.activo ? `${u.nombre} puede volver a entrar.` : `${u.nombre} ya no puede entrar al sistema.`); refresh();
        };
        const pr = el.querySelector('[data-act="probar"]'); if (pr) pr.onclick = () => M.entrarComo(uid);
        const nu = document.querySelector('[data-a="nuevo"]'); if (nu) nu.onclick = nuevoUsuario;
      },
    };
  };
  function nuevoUsuario() {
    modal({
      title: 'Nuevo usuario', sub: 'Elegí una plantilla de permisos; después la podés ajustar módulo por módulo.',
      body: `<div class="grid2"><label class="f">Nombre<input class="in" data-f="n" placeholder="Ej.: Sergio"></label><label class="f">PIN de 4 dígitos<input class="in num" data-f="pin" inputmode="numeric" maxlength="4" placeholder="••••"></label></div>
        <label class="f">Plantilla de permisos<select class="in" data-f="pl">${Object.entries(M.PLANTILLAS).filter(([k]) => k !== 'duenios').map(([k, t]) => `<option value="${k}">${t.nombre}</option>`).join('')}</select></label>
        <div class="alert o" data-prev></div>`,
      foot: '<button class="btn ghost" data-x>Cancelar</button><button class="btn pri" data-ok>Crear usuario</button>',
      mount(m) {
        const f = (n) => m.q(`[data-f="${n}"]`);
        const upd = () => { const t = M.PLANTILLAS[f('pl').value]; m.q('[data-prev]').innerHTML = `${I('eye')}<div>Va a ver: <b>${M.MODULOS.filter(([k]) => t.p[k] !== 'no').map(([, n]) => n).join(', ')}</b>.</div>`; };
        f('pl').onchange = upd; upd();
        m.q('[data-ok]').onclick = () => {
          const n = f('n').value.trim(); if (!n) { toast('Falta el nombre', '', 'w'); return; }
          const S = window.S, id = 'u' + Date.now(), k = f('pl').value;
          S.usuarios[id] = { nombre: n, rol: M.PLANTILLAS[k].nombre, inicial: n.slice(0, 2).toUpperCase(), activo: true };
          S.permisos[id] = JSON.parse(JSON.stringify(M.PLANTILLAS[k].p));
          logPerm(`Alta de ${n} con la plantilla «${M.PLANTILLAS[k].nombre}»`);
          UV.sel = id; M.save(); m.close(); toast('Usuario creado', `${n} ya puede entrar con su PIN.`); refresh();
        };
      },
    });
  }

  window.VIEWS = VIEWS;
})();
