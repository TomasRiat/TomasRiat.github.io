/* Concierge IA — simulación para la demo.
   En producción responde un modelo de IA con la base de conocimiento del salón
   y consulta la disponibilidad real; acá las respuestas salen de reglas locales.
   Contesta en el idioma en que le escriben (inglés o español). */

(function () {
  const { ico, S, save, dia, proximasLibres, fLarga, iso, hoy, addDays, parse, MESES, MONTHS, cotizar, L } = AUR;
  const T = () => S.tarifas;

  document.body.insertAdjacentHTML('beforeend', `
    <button class="chat-fab" aria-label="${L('Open concierge', 'Abrir concierge')}">
      <span class="dot">${ico('chat')}</span><span class="fab-lbl">${L('AI Concierge', 'Concierge IA')}</span>
    </button>
    <div class="chat" role="dialog" aria-label="${L('AI Concierge', 'Concierge IA')}">
      <div class="chat-h">
        <div class="av">A</div>
        <div><b>${L('Aurora Concierge', 'Concierge Aurora')}</b><small>${L('Online · replies instantly', 'En línea · responde al instante')}</small></div>
        <button class="x" aria-label="${L('Close', 'Cerrar')}">${ico('close')}</button>
      </div>
      <div class="chat-b"></div>
      <div class="chips"></div>
      <form class="chat-f"><input placeholder="${L('Type your question…', 'Escribí tu consulta…')}" aria-label="${L('Message', 'Mensaje')}"><button aria-label="${L('Send', 'Enviar')}">${ico('send')}</button></form>
      <div class="chat-note">${L('AI assistant · answers in your language · bookings are confirmed with the deposit', 'Asistente con IA · responde en tu idioma · las reservas se confirman con el depósito')}</div>
    </div>`);

  const fab = document.querySelector('.chat-fab'), box = document.querySelector('.chat'),
    body = box.querySelector('.chat-b'), form = box.querySelector('.chat-f'), inp = form.querySelector('input'), chips = box.querySelector('.chips');
  let started = false;

  const CHIPS = L(
    ['Are you available next Saturday?', 'How much is a birthday party?', 'How many guests fit?', 'Can I pay with Zelle?', 'Is catering included?', 'How late can we stay?', '¿Hablan español?'],
    ['¿Tienen libre el próximo sábado?', '¿Cuánto cuesta un cumpleaños?', '¿Cuántas personas entran?', '¿Puedo pagar con Zelle?', '¿El catering está incluido?', '¿Hasta qué hora se puede?', 'Do you speak English?']);
  chips.innerHTML = CHIPS.map(c => `<button type="button">${c}</button>`).join('');
  chips.querySelectorAll('button').forEach(b => b.onclick = () => send(b.textContent));

  function open() {
    box.classList.add('open'); fab.classList.add('hide');
    if (!started) {
      started = true;
      botSay(L(`Hi! I'm the <b>Aurora</b> concierge. I can tell you about the venue, check which dates are open or put together a quote in a minute. What are you celebrating?`,
        `¡Hola! Soy el concierge de <b>Aurora</b>. Puedo contarte sobre el salón, ver qué fechas están libres o armarte una cotización en un minuto. ¿Qué evento estás planeando?`));
    }
    setTimeout(() => inp.focus(), 300);
  }
  const close = () => { box.classList.remove('open'); fab.classList.remove('hide'); };
  fab.onclick = open;
  box.querySelector('.x').onclick = close;
  document.querySelectorAll('[data-chat]').forEach(b => b.addEventListener('click', e => { e.preventDefault(); open(); }));
  window.AURchat = { open, send: t => { open(); setTimeout(() => send(t), 350); } };

  form.onsubmit = e => { e.preventDefault(); const t = inp.value.trim(); if (t) { send(t); inp.value = ''; } };

  function add(cls, html) {
    const m = document.createElement('div'); m.className = 'msg ' + cls; m.innerHTML = html;
    body.appendChild(m); body.scrollTop = body.scrollHeight; return m;
  }
  function botSay(html, acts = []) {
    const t = add('bot typing', '<i></i><i></i><i></i>');
    setTimeout(() => {
      t.className = 'msg bot';
      t.innerHTML = html + (acts.length ? `<div class="acts">${acts.map(a => a.href ? `<a href="${a.href}">${a.t}</a>` : `<button type="button" data-q="${a.q}">${a.t}</button>`).join('')}</div>` : '');
      t.querySelectorAll('[data-q]').forEach(b => b.onclick = () => send(b.dataset.q));
      body.scrollTop = body.scrollHeight;
    }, 650 + Math.min(html.length * 4, 900));
  }
  function send(txt) {
    add('me', txt.replace(/</g, '&lt;'));
    const r = responder(txt);
    S.chats.push({ q: txt, tema: r.tema, f: new Date().toISOString() }); S.chats = S.chats.slice(-60); save();
    botSay(r.html, r.acts);
  }

  /* ---------- Idioma del mensaje ---------- */
  const norm = t => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  function idioma(q) {
    if (/[¿¡ñ]/.test(q.toLowerCase())) return 'es';
    const s = norm(q);
    const es = (s.match(/\b(hola|tienen|cuanto|cuesta|precio|fecha|libre|personas|puedo|pagar|hasta|que|el|la|los|las|de|para|con|un|una|hay|esta|incluido|cuantas|hablan|espanol|sabado|domingo|viernes|manana|gracias|quiero|evento|salon)\b/g) || []).length;
    const en = (s.match(/\b(hi|hello|do|you|are|is|the|a|an|how|much|what|can|i|we|for|available|price|cost|guests|people|pay|included|late|stay|speak|english|saturday|sunday|friday|tomorrow|thanks|want|event|venue|next)\b/g) || []).length;
    if (es === en) return AUR.lang;
    return es > en ? 'es' : 'en';
  }

  /* ---------- Interpretación de fechas (inglés y español) ---------- */
  function fechaDe(txt, lg) {
    const t = norm(txt), base = hoy();
    const futuro = d => { if (d < base) d.setFullYear(d.getFullYear() + 1); return iso(d); };
    let m = t.match(/(\d{1,2})\s*de\s*(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|setiembre|octubre|noviembre|diciembre)/);
    if (m) return futuro(new Date(base.getFullYear(), MESES.indexOf(m[2] === 'setiembre' ? 'septiembre' : m[2]), +m[1]));
    const en3 = MONTHS.map(x => x.slice(0, 3).toLowerCase());
    m = t.match(/\b(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\.?\s+(\d{1,2})(st|nd|rd|th)?\b/);
    if (m) return futuro(new Date(base.getFullYear(), en3.indexOf(m[1]), +m[2]));
    m = t.match(/\b(\d{1,2})(st|nd|rd|th)?\s+(of\s+)?(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*\b/);
    if (m) return futuro(new Date(base.getFullYear(), en3.indexOf(m[4]), +m[1]));
    m = t.match(/\b(\d{1,2})\/(\d{1,2})\b/);
    if (m) { const [d, mo] = lg === 'en' ? [+m[2], +m[1]] : [+m[1], +m[2]]; return futuro(new Date(base.getFullYear(), mo - 1, d)); }
    if (/\btomorrow\b|\bmanana\b/.test(t)) return iso(addDays(base, 1));
    const es = ['domingo', 'lunes', 'martes', 'miercoles', 'jueves', 'viernes', 'sabado'], en = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
    let dn = es.findIndex(x => t.includes(x)); if (dn < 0) dn = en.findIndex(x => t.includes(x));
    if (dn >= 0) { let k = (dn - base.getDay() + 7) % 7 || 7; if (/proximo|que viene|next/.test(t) && k < 3) k += 7; return iso(addDays(base, k)); }
    return null;
  }
  const tipoDe = t => {
    const s = norm(t);
    if (/cumple|birthday|quince|sweet 16/.test(s)) return 'cumple';
    if (/corporat|empresa|company|lanzamiento|launch|conferencia|conference|reuni|meeting|offsite/.test(s)) return 'corporativo';
    if (/vino|wine|cata|tasting|maridaje|pairing/.test(s)) return 'vinos';
    if (/yoga|wellness|bienestar|medita|retiro|retreat/.test(s)) return 'wellness';
    if (/foto|photo|video|producci|production|shoot|rodaje|contenido|content/.test(s)) return 'produccion';
    if (/aniversario|anniversary|shower|pedida|proposal|boda|wedding|casamiento|compromiso|engagement|despedida/.test(s)) return 'especial';
    if (/cena|dinner|privad|private/.test(s)) return 'privado';
    return null;
  };
  const FRASE = {
    es: { cumple: 'un cumpleaños', corporativo: 'un evento corporativo', privado: 'una cena privada', vinos: 'una wine experience', wellness: 'un encuentro de wellness', produccion: 'una producción de fotos o video', especial: 'una ocasión especial' },
    en: { cumple: 'a birthday party', corporativo: 'a corporate event', privado: 'a private dinner', vinos: 'a wine experience', wellness: 'a wellness gathering', produccion: 'a photo or video production', especial: 'a special occasion' }
  };
  const EST = {
    es: { libre: 'está <b>libre todo el día</b>', parcial: 'tiene <b>horarios disponibles</b> (ya hay otro evento ese día)', reservado: 'ya está <b>reservado</b>', bloqueado: 'está <b>cerrado</b> por mantenimiento', pasado: 'ya pasó' },
    en: { libre: 'is <b>open all day</b>', parcial: 'still has <b>time slots available</b> (there is another event that day)', reservado: 'is already <b>booked</b>', bloqueado: 'is <b>closed</b> for maintenance', pasado: 'has already passed' }
  };
  // usd y hora siguen el idioma de la página; la respuesta usa el idioma del mensaje
  const fmtUsd = (n, lg) => lg === 'es' ? 'USD ' + Math.round(n).toLocaleString('es-AR') : '$' + Math.round(n).toLocaleString('en-US');
  const fmtHora = (h, lg) => { const H = Math.floor(h) % 24; return lg === 'es' ? `${String(H).padStart(2, '0')}:00` : `${H % 12 || 12} ${H < 12 ? 'AM' : 'PM'}`; };
  const cap = s => s[0].toUpperCase() + s.slice(1);

  /* ---------- Respuestas ---------- */
  function responder(q) {
    const lg = idioma(q), X = (en, es) => lg === 'es' ? es : en;
    const s = norm(q), t = T(), f = fechaDe(q, lg), tp = tipoDe(q);
    const cot = (tipoId, fecha) => `reservar.html?${tipoId ? 'tipo=' + tipoId : ''}${fecha ? (tipoId ? '&' : '') + 'fecha=' + fecha : ''}`;
    const fl = x => fLarga(x, lg);

    if (/hablan espanol|en espanol|speak spanish|habla espanol/.test(s)) {
      return { tema: 'Idioma', html: '¡Claro que sí! Puedo atenderte en español, en inglés o en el idioma que prefieras. ¿Qué evento estás planeando?' };
    }
    if (/speak english|in english|hablan ingles/.test(s)) {
      return { tema: 'Idioma', html: 'Of course! I can help you in English, Spanish or whichever language you prefer. What are you celebrating?' };
    }
    if (f && (/libre|disponib|fecha|lugar|tienen|hay|reserv|para el|el \d|available|free|open|book|date|have/.test(s) || s.length < 30)) {
      const d = dia(f);
      if (d.estado === 'libre' || d.estado === 'parcial') {
        return { tema: X('Availability', 'Disponibilidad'), html: X(`Good news! <b>${fl(f)}</b> ${EST.en[d.estado]}. I can open the quote with that date already selected so you can book it with the deposit.`, `¡Buenas noticias! El <b>${fl(f)}</b> ${EST.es[d.estado]}. Si querés, te armo la cotización con esa fecha ya seleccionada y la podés reservar con el depósito.`), acts: [{ t: X('Quote this date', 'Cotizar esa fecha'), href: cot(tp, f) }, { t: X('See calendar', 'Ver calendario'), href: 'reservar.html' }] };
      }
      const alt = proximasLibres(3, parse(f)).map(x => fl(x.fecha));
      return { tema: X('Availability', 'Disponibilidad'), html: X(`<b>${fl(f)}</b> ${EST.en[d.estado]}. The closest weekend dates still open are: <b>${alt.join('</b>, <b>')}</b>.`, `El <b>${fl(f)}</b> ${EST.es[d.estado]}. Las fechas de fin de semana más cercanas que siguen libres son: <b>${alt.join('</b>, <b>')}</b>.`), acts: [{ t: X('See calendar', 'Ver calendario'), href: 'reservar.html' }] };
    }
    if (/disponib|libre|fechas|calendario|available|availability|open dates|calendar/.test(s)) {
      const alt = proximasLibres(4).map(x => fl(x.fecha));
      return { tema: X('Availability', 'Disponibilidad'), html: X(`These are the next Fridays and Saturdays with availability: <b>${alt.join('</b>, <b>')}</b>. Weekdays usually have more options. Tell me a specific date and I'll check it.`, `Estos son los próximos viernes y sábados con lugar: <b>${alt.join('</b>, <b>')}</b>. Entre semana suele haber más opciones. Decime una fecha puntual y la reviso.`), acts: [{ t: X('Open calendar', 'Abrir calendario'), href: 'reservar.html' }] };
    }
    if (/precio|cuesta|cotiz|cuanto|valor|tarifa|presupuesto|sale|price|cost|how much|quote|rate|pricing/.test(s)) {
      const id = tp || 'cumple';
      const ej = cotizar({ tipo: id, dur: 4, invitados: 50, extras: {} });
      return { tema: X('Pricing', 'Precios'), html: X(`<b>${cap(FRASE.en[id])}</b> of 4 hours on a weekday starts at <b>${fmtUsd(ej.total, 'en')}</b> for the venue alone (coordination, setup and cleaning included). Fridays and Saturdays have a ${t.recargoFinde}% surcharge, and then you add what you need: catering, bar, DJ… The quote tool shows your exact total instantly.`, `<b>${cap(FRASE.es[id])}</b> de 4 horas entre semana arranca en <b>${fmtUsd(ej.total, 'es')}</b> solo el salón (incluye coordinación, montaje y limpieza). Viernes y sábados tienen un ${t.recargoFinde} % adicional, y después sumás lo que quieras: catering, barra, DJ… El cotizador te muestra el total exacto al instante.`), acts: [{ t: X('Build my quote', 'Armar mi cotización'), href: cot(id) }] };
    }
    if (/capacidad|cuant(a|o)s? (personas|invitados|gente)|entran|caben|personas|invitados|capacity|how many|guests|people|fit/.test(s)) {
      return { tema: X('Capacity', 'Capacidad'), html: X(`The venue hosts <b>up to ${t.capacidad} guests</b>: about 80 seated at long or round tables, or ${t.capacidad} cocktail-style. For smaller groups (10 to 30) we create a more intimate setup.`, `El salón recibe <b>hasta ${t.capacidad} invitados</b>: unas 80 personas sentadas en mesa larga o redondas, o ${t.capacidad} en formato cóctel. Para grupos chicos (10 a 30) armamos una ambientación más íntima.`), acts: [{ t: X('Get a quote', 'Cotizar'), href: 'reservar.html' }] };
    }
    if (/apple ?pay|google ?pay/.test(s)) {
      return { tema: X('Payments', 'Pagos'), html: X(`Yes! Card payments go through Stripe's secure checkout, so you can pay the deposit with <b>Apple Pay or Google Pay</b> from your phone, as well as any credit or debit card. You can also use <b>Zelle</b>.`, `¡Sí! El pago con tarjeta se hace por el checkout seguro de Stripe, así que podés abonar el depósito con <b>Apple Pay o Google Pay</b> desde el celular, además de cualquier tarjeta de crédito o débito. También podés usar <b>Zelle</b>.`), acts: [{ t: X('Book a date', 'Reservar una fecha'), href: 'reservar.html' }] };
    }
    if (/zelle|tarjeta|deposito|sena|pago|pagar|credito|debito|card|deposit|pay|payment|credit|debit/.test(s)) {
      return { tema: X('Payments', 'Pagos'), html: X(`To book, you pay a <b>${t.deposito}% deposit</b>. You can pay by <b>credit or debit card</b> (your date is confirmed on the spot) or by <b>Zelle</b>: your date is held for ${t.retencionZelle} hours while we verify the transfer. The balance is due 7 days before the event.`, `Para reservar se abona un <b>depósito del ${t.deposito} %</b> del total. Podés pagarlo con <b>tarjeta de crédito o débito</b> (la fecha queda confirmada en el momento) o por <b>Zelle</b>: la fecha queda retenida ${t.retencionZelle} h mientras verificamos la transferencia. El saldo se abona hasta 7 días antes del evento.`), acts: [{ t: X('Book a date', 'Reservar una fecha'), href: 'reservar.html' }] };
    }
    if (/cancel|reembols|devol|reprogram|cambiar (la )?fecha|mover|refund|reschedule|change the date/.test(s)) {
      return { tema: X('Cancellations', 'Cancelaciones'), html: X(`You can <b>reschedule once at no cost</b> with at least 30 days' notice, subject to availability. If you cancel more than 60 days ahead, we refund 50% of the deposit; with less notice, the deposit stays as credit for another date within 12 months.`, `Podés <b>reprogramar sin costo</b> una vez, con al menos 30 días de aviso y sujeto a disponibilidad. Si cancelás con más de 60 días, devolvemos el 50 % del depósito; con menos, el depósito queda como crédito para otra fecha dentro de los 12 meses.`) };
    }
    if (/cater|comida|menu|chef|vegan|vegetar|gluten|tacc|cocina|pasos|finger|food|meal/.test(s)) {
      return { tema: 'Catering', html: X(`We have an <b>in-house chef and catering</b>: plated menus, food stations or finger food, with vegetarian, vegan and gluten-free options. It's priced per guest and you add it in the add-ons step. Outside catering is also possible with a kitchen fee.`, `Tenemos <b>chef y catering propio</b>: menú de pasos, estaciones o finger food, con opciones vegetarianas, veganas y sin gluten. Se cotiza por invitado y se suma en el paso de servicios extra. Si preferís traer tu propio catering, también se puede con un cargo de cocina.`), acts: [{ t: X('Add catering to my quote', 'Sumar catering a mi cotización'), href: 'reservar.html' }] };
    }
    if (/alcohol|bar|trago|bebida|barra|bartender|cocktail|coctel|champagne|drinks|liquor|byob/.test(s)) {
      return { tema: 'Bar', html: X(`Our <b>premium open bar with bartender</b> is priced per guest and includes signature cocktails, wine and sparkling. You can also bring your own drinks with a corkage fee.`, `La <b>barra libre premium con bartender</b> se cotiza por invitado e incluye coctelería de autor, vinos y espumantes. También podés traer tus propias bebidas con descorche.`) };
    }
    if (/dj|musica|sonido|banda|parlante|ruido|baile|music|sound|band|dance/.test(s)) {
      return { tema: X('Music', 'Música'), html: X(`We offer a <b>DJ with sound system and ambient lighting</b> as an add-on. If you bring your own DJ or band, the venue has a sound hookup ready. Music goes down to background level after 1 AM.`, `Ofrecemos <b>DJ con sonido e iluminación ambiental</b> como servicio extra. Si traés tu propio DJ o banda, el salón tiene conexión de sonido lista. La música se baja a volumen ambiente desde la 01:00.`) };
    }
    if (/horario|hasta que hora|cierran|abren|madrugada|tarde|noche|how late|hours|close|open until|stay/.test(s)) {
      return { tema: X('Hours', 'Horarios'), html: X(`Events can start from <b>${fmtHora(t.apertura, 'en')}</b> and must end by <b>${fmtHora(t.cierre, 'en')}</b>. The minimum is ${t.minHoras} hours, and we leave ${t.limpieza} hour between events for setup and cleaning.`, `Los eventos pueden empezar desde las <b>${fmtHora(t.apertura, 'es')}</b> y terminar como máximo a las <b>${fmtHora(t.cierre, 'es')}</b>. El mínimo es de ${t.minHoras} horas. Entre eventos dejamos ${t.limpieza} h para montaje y limpieza.`) };
    }
    if (/donde|ubicac|direcc|estacionamiento|parking|valet|llegar|where|location|address/.test(s)) {
      return { tema: X('Location', 'Ubicación'), html: X(`We're <b>downtown, in the city center</b>. There's <b>valet service</b> for your guests and parking nearby. Once your booking is confirmed we send the exact address and vendor instructions.`, `Estamos en el <b>centro de la ciudad</b>. Hay <b>servicio de valet</b> para tus invitados y estacionamiento en la zona. Cuando confirmes la reserva te mandamos la dirección exacta y las indicaciones para proveedores.`) };
    }
    if (/decor|flor|globo|ambienta|tematic|flower|balloon|theme/.test(s)) {
      return { tema: X('Decor', 'Decoración'), html: X(`The venue already has a warm ambiance (low light, candles, wood and gold). You can add <b>floral design</b> as an add-on or bring your own decorator; vendors can come in 2 hours before.`, `El salón ya tiene una ambientación cálida (luz baja, velas, madera y dorado). Podés sumar <b>ambientación floral</b> como extra o traer a tu decorador; el ingreso de proveedores es 2 horas antes.`) };
    }
    if (/visita|conocer|recorr|tour|ver el (lugar|salon)|visit|see the (place|venue)/.test(s)) {
      return { tema: X('Visits', 'Visitas'), html: X(`Of course! We schedule visits Monday to Thursday. Leave your name and phone in the contact form and we'll reach out to set it up.`, `¡Claro! Coordinamos visitas de lunes a jueves. Dejanos tu nombre y teléfono en el formulario de contacto y te escribimos para agendarla.`), acts: [{ t: X('Go to contact', 'Ir al contacto'), href: 'index.html#contacto' }] };
    }
    if (/humano|persona real|asesor|hablar con|llamar|whatsapp|telefono|human|real person|agent|call|phone/.test(s)) {
      return { tema: X('Handoff', 'Derivación'), html: X(`I'll connect you with the team. You can message us on WhatsApp or leave your details and we'll get back to you today.`, `Te paso con el equipo. Podés escribirnos por WhatsApp o dejar tus datos y te contactamos en el día.`), acts: [{ t: X('Leave my details', 'Dejar mis datos'), href: 'index.html#contacto' }] };
    }
    if (/^(hola|buenas|buen dia|buenas tardes|buenas noches|hey|hi|hello|good (morning|afternoon|evening))\b/.test(s)) {
      return { tema: X('Greeting', 'Saludo'), html: X(`Hi! What are you celebrating? Tell me the type of event, an approximate date and how many guests, and I'll tell you availability and price.`, `¡Hola! ¿Qué estás celebrando? Contame el tipo de evento, la fecha aproximada y cuántos invitados, y te digo disponibilidad y precio.`) };
    }
    if (tp) {
      return { tema: X('Event type', 'Tipo de evento'), html: X(`We'd love to host <b>${FRASE.en[tp]}</b>! Do you have a date in mind? Tell me (for example "Saturday, November 21") and I'll confirm if it's open.`, `¡Nos encanta organizar <b>${FRASE.es[tp]}</b>! ¿Tenés fecha en mente? Decímela (por ejemplo «sábado 21 de noviembre») y te confirmo si está libre.`), acts: [{ t: X('Get a quote', 'Cotizar'), href: cot(tp) }] };
    }
    return { tema: X('Other', 'Otra consulta'), html: X(`Good question. I don't want to give you the wrong answer, so I'll pass it to the team and they'll reply today. Meanwhile, I can help with dates, prices, capacity or services.`, `Buena pregunta. No quiero darte un dato equivocado, así que se la paso al equipo y te responden hoy mismo. Mientras tanto, puedo ayudarte con fechas, precios, capacidad o servicios.`), acts: [{ t: X('See dates', 'Ver fechas'), q: X('What dates are available?', '¿Qué fechas tienen libres?') }, { t: X('Prices', 'Precios'), q: X('How much does it cost?', '¿Cuánto cuesta?') }] };
  }
})();
