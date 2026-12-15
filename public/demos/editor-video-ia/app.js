/* microeditor · demo recreada. El "video" es una escena generativa en canvas; la IA y ffmpeg se simulan. */
(() => {
  const PFX = 'demo-editor-video-ia-';
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
  const L = (es, en) => ({ es, en });
  const T = (v) => (v && typeof v === 'object' && 'es' in v ? v[lang] : v);
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const wait = (ms) => new Promise((r) => setTimeout(r, RM ? Math.min(ms, 60) : ms));
  const store = {
    get(k, d) { try { const v = localStorage.getItem(PFX + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
    set(k, v) { try { localStorage.setItem(PFX + k, JSON.stringify(v)); } catch { /* sin storage */ } },
  };
  const num = (n, d = 1) => n.toLocaleString(lang === 'es' ? 'es-AR' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
  const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  const hash = (i) => { const x = Math.sin(i * 12.9898) * 43758.5453; return x - Math.floor(x); };

  const UI = {
    es: {
      projects: 'Proyectos', reset: 'Reiniciar demo', seal: 'Demo recreada · datos de ejemplo',
      viewEdit: 'Editado', viewOrig: 'Original', transcript: 'Transcripción', toolCut: '✂ Cortar', toolHi: '★ Destacar', toolSeek: '▶ Ir a',
      cutSil: 'Cortar silencios', clearEdits: 'Deshacer todo', fillers: 'Quitar muletillas', timeline: 'Línea de tiempo',
      hint: 'Clic en una palabra para marcarla · Shift+clic marca un tramo · doble clic salta a ese momento · la tijera de cada frase la corta entera.',
      meta: (n, f, r, s) => `faster-whisper · medium · español · ${n} palabras · ${f} muletillas · ${r} tomas falladas · ${s} silencios`,
      stats: (o, e, p, c) => `${o} → <b>${e}</b> · −${p} % · ${c} cortes`,
      lgKeep: 'tramo que queda', lgCut: 'corte', lgSil: 'silencio', lgHi: 'destacado',
      aiTitle: 'Edición automática con IA', aiDesc: 'El modelo lee la transcripción con índices y pausas, y devuelve los cortes como JSON validado con un esquema.',
      aiRun: '✦ Edición automática con IA', aiAgain: '✦ Volver a proponer', aiBusy: 'Pensando…',
      ai1: (n) => `Transcripción enviada · ${n} palabras con índice y pausas`, ai2: 'Propuesta del modelo (salida estructurada)', ai3: 'Validada contra el esquema «Propuesta» · 0 errores', ai4: 'Cortes aplicados en la transcripción',
      usage: (i, o, c) => `entrada ${i} tok · salida ${o} tok · costo USD ${c}`,
      aiDone: (a, b) => `Edición aplicada: ${a} → ${b}`,
      styleTitle: 'Subtítulos de marca', hookLabel: 'Gancho en pantalla (primeros 2,5 s)', hookPh: 'Ej: LOS *3 ERRORES* DE TUS REELS',
      render: '⬢ Renderizar', renders: 'Renders', noRenders: 'Todavía no hay renders.', origRender: 'sin editar',
      rTitle: (f) => `Renderizando ${f}`, rCancel: 'Cancelar', rDone: 'Ver resultado', rCancelled: 'Render cancelado',
      rs1: 'Cortes', rs2: 'Subtítulos ASS', rs3: 'Motion', rs4: 'Encode H.264',
      st_tr: 'Transcripto', st_ed: 'En edición', st_ai: 'Editado con IA', st_rd: 'Renderizado',
      watch: 'Ver', busy: 'Esperá a que termine el proceso en curso.', reset_ok: 'Demo reiniciada', original: 'ORIGINAL',
      reasons: { intro: 'arranque sin contenido', retake: 'toma fallida', filler: 'muletilla', outro: 'despedida de relleno' },
      summary: 'Tres errores al grabar reels: el saludo inicial, los silencios y los subtítulos ilegibles.', clipName: '3 errores en reels',
      hook: 'LOS *3 ERRORES* QUE MATAN TUS REELS', pos: 'arriba',
    },
    en: {
      projects: 'Projects', reset: 'Reset demo', seal: 'Recreated demo · sample data',
      viewEdit: 'Edited', viewOrig: 'Original', transcript: 'Transcript', toolCut: '✂ Cut', toolHi: '★ Highlight', toolSeek: '▶ Jump',
      cutSil: 'Cut silences', clearEdits: 'Undo all', fillers: 'Remove filler words', timeline: 'Timeline',
      hint: 'Click a word to mark it · Shift+click marks a range · double click jumps there · each phrase\'s scissors cut the whole phrase.',
      meta: (n, f, r, s) => `faster-whisper · medium · English · ${n} words · ${f} fillers · ${r} retakes · ${s} silences`,
      stats: (o, e, p, c) => `${o} → <b>${e}</b> · −${p} % · ${c} cuts`,
      lgKeep: 'kept segment', lgCut: 'cut', lgSil: 'silence', lgHi: 'highlight',
      aiTitle: 'Automatic AI edit', aiDesc: 'The model reads the indexed transcript with pauses and returns the cuts as JSON validated against a schema.',
      aiRun: '✦ Automatic AI edit', aiAgain: '✦ Propose again', aiBusy: 'Thinking…',
      ai1: (n) => `Transcript sent · ${n} indexed words with pauses`, ai2: 'Model proposal (structured output)', ai3: 'Validated against the «Proposal» schema · 0 errors', ai4: 'Cuts applied to the transcript',
      usage: (i, o, c) => `input ${i} tok · output ${o} tok · cost USD ${c}`,
      aiDone: (a, b) => `Edit applied: ${a} → ${b}`,
      styleTitle: 'Brand captions', hookLabel: 'On-screen hook (first 2.5 s)', hookPh: 'E.g. THE *3 MISTAKES* IN YOUR REELS',
      render: '⬢ Render', renders: 'Renders', noRenders: 'No renders yet.', origRender: 'unedited',
      rTitle: (f) => `Rendering ${f}`, rCancel: 'Cancel', rDone: 'Watch result', rCancelled: 'Render cancelled',
      rs1: 'Cuts', rs2: 'ASS captions', rs3: 'Motion', rs4: 'H.264 encode',
      st_tr: 'Transcribed', st_ed: 'Editing', st_ai: 'AI edited', st_rd: 'Rendered',
      watch: 'Watch', busy: 'Wait for the current process to finish.', reset_ok: 'Demo reset', original: 'ORIGINAL',
      reasons: { intro: 'opening with no content', retake: 'failed take', filler: 'filler word', outro: 'filler goodbye' },
      summary: 'Three mistakes when recording reels: the opening greeting, silences and unreadable captions.', clipName: '3 reel mistakes',
      hook: 'THE *3 MISTAKES* KILLING YOUR REELS', pos: 'top',
    },
  };
  const t = (k) => UI[lang][k];

  /* -------------------------------------------------------------- guion (voz ficticia) */
  const SCRIPT = {
    es: [
      { g: 0.7, t: '~Eh… bueno, hola, ¿cómo están?', cut: 'intro' },
      { g: 1.1, t: 'Estos son los *3 errores* que hacen que nadie mire tus reels.' },
      { g: 0.45, t: 'El primero: [arrancar con…] arrancar con un saludo.' },
      { g: 0.35, t: 'Tenés *dos segundos* para frenar el dedo, ~eh, y los gastás diciendo hola.' },
      { g: 0.9, t: 'El segundo: los ~mmm silencios.' },
      { g: 1.5, t: 'Cada pausa larga es una invitación a *seguir de largo*.' },
      { g: 0.4, t: 'Cortalos todos, aunque sientas que queda acelerado.' },
      { g: 1.0, t: '[Y el tercero… ~eh…] El tercero: subtítulos que no se leen.' },
      { g: 0.5, t: 'Mucha gente mira sin sonido, así que tienen que ser *grandes* y seguir tu voz.' },
      { g: 0.8, t: 'Guardá este video para tu próxima grabación.' },
      { g: 1.2, t: 'Bueno, ~eh, nada, chau.', cut: 'outro' },
    ],
    en: [
      { g: 0.7, t: '~Uh… so, hi, how are you all?', cut: 'intro' },
      { g: 1.1, t: 'These are the *3 mistakes* that make nobody watch your reels.' },
      { g: 0.45, t: 'The first one: [starting with…] starting with a greeting.' },
      { g: 0.35, t: 'You have *two seconds* to stop the scroll, ~uh, and you spend them saying hi.' },
      { g: 0.9, t: 'The second one: the ~umm silences.' },
      { g: 1.5, t: 'Every long pause is an invitation to *keep scrolling*.' },
      { g: 0.4, t: 'Cut them all, even if it feels too fast.' },
      { g: 1.0, t: '[And the third… ~uh…] The third one: captions nobody can read.' },
      { g: 0.5, t: 'Lots of people watch with the sound off, so captions must be *big* and follow your voice.' },
      { g: 0.8, t: 'Save this video for your next recording.' },
      { g: 1.2, t: 'So, ~uh, yeah, bye.', cut: 'outro' },
    ],
  };
  function parse(lg) {
    const words = []; const phrases = []; let tm = 0; let inRet = false; let inHi = false;
    SCRIPT[lg].forEach((ph, pi) => {
      tm += ph.g; const start = words.length;
      for (let tok of ph.t.split(' ')) {
        if (tok.startsWith('[')) { inRet = true; tok = tok.slice(1); }
        let closeRet = false; if (tok.endsWith(']')) { closeRet = true; tok = tok.slice(0, -1); }
        let filler = false; if (tok.startsWith('~')) { filler = true; tok = tok.slice(1); }
        if (tok.startsWith('*')) { inHi = true; tok = tok.slice(1); }
        let closeHi = false; if (tok.includes('*')) { closeHi = true; tok = tok.replace('*', ''); }
        const letters = tok.replace(/[^\p{L}\d]/gu, '').length;
        const dur = filler ? 0.4 : 0.11 + 0.052 * letters;
        words.push({ i: words.length, w: tok, t0: +tm.toFixed(3), t1: +(tm + dur).toFixed(3), filler, retake: inRet, hi: inHi, ph: pi, pcut: ph.cut || null });
        tm += dur + 0.06 + (/,$/.test(tok) ? 0.14 : 0) + (/…$/.test(tok) ? 0.45 : 0) + (/:$/.test(tok) ? 0.2 : 0);
        if (closeHi) inHi = false;
        if (closeRet) inRet = false;
      }
      phrases.push({ start, end: words.length - 1, cut: ph.cut || null });
    });
    const D = words[words.length - 1].t1 + 0.9;
    const sils = [];
    words.forEach((w, k) => { const prev = words[k - 1]; const a = prev ? prev.t1 : 0; if (w.t0 - a > 0.6) sils.push({ a, b: w.t0, before: k }); });
    return { words, phrases, D, sils };
  }

  /* -------------------------------------------------------------- estilos */
  const STYLES = [
    { id: 'karaoke', name: L('Karaoke dorado', 'Golden karaoke'), pv: L('TUS <em>REELS</em>', 'YOUR <em>REELS</em>'), n: 3 },
    { id: 'caja', name: L('Caja lima (marca)', 'Lime box (brand)'), pv: L('<em>FRENÁ</em> EL DEDO', '<em>STOP</em> THE SCROLL'), n: 3 },
    { id: 'minimal', name: L('Minúscula limpia', 'Clean lowercase'), pv: L('tus <em>reels</em>', 'your <em>reels</em>'), n: 2 },
    { id: 'titular', name: L('Titular amarillo', 'Yellow headline'), pv: L('3 <em>ERRORES</em>', '3 <em>MISTAKES</em>'), n: 3 },
    { id: 'dos', name: L('Dos niveles', 'Two levels'), pv: L('<small>LOS TRES</small><b>ERRORES</b>', '<small>THE THREE</small><b>MISTAKES</b>'), n: 3 },
  ];

  /* -------------------------------------------------------------- estado */
  let TR = parse(lang);
  const G = {
    style: store.get('style', 'karaoke'), fmt: store.get('fmt', 'v'), view: store.get('view', 'edit'),
    renders: store.get('renders', null),
  };
  if (!G.renders) G.renders = [{ name: 'reel-demo-03_9x16_v1.mp4', dur: parse('es').D, fmt: 'v', style: 'karaoke', orig: true, n: 1 }];
  let E = loadE();
  function loadE() {
    const e = store.get('edits-' + lang, null) || {};
    return { cuts: new Set(e.cuts || []), hi: new Set(e.hi || []), sil: !!e.sil, ai: !!e.ai, hook: e.hook || '', rendered: !!e.rendered };
  }
  function saveAll() {
    store.set('edits-' + lang, { cuts: [...E.cuts], hi: [...E.hi], sil: E.sil, ai: E.ai, hook: E.hook, rendered: E.rendered });
    store.set('style', G.style); store.set('fmt', G.fmt); store.set('view', G.view); store.set('renders', G.renders);
  }
  const P = { playing: false, src: 0, last: 0, dirty: true, busy: false, tool: 'cut', lastClick: null, nowWord: -1 };

  /* -------------------------------------------------------------- tramos que quedan */
  let KEEP = [];
  function computeKeep() {
    const W = TR.words; const kept = W.filter((w) => !E.cuts.has(w.i));
    const out = [];
    if (!kept.length) { KEEP = []; return; }
    let cur = null;
    kept.forEach((w, k) => {
      const a = w.t0 - 0.06, b = w.t1 + 0.06;
      if (!cur) { cur = [k === 0 && w.i === 0 && !E.sil ? 0 : Math.max(0, a), b]; return; }
      const prev = kept[k - 1];
      const adjacent = w.i === prev.i + 1;
      const silence = w.t0 - prev.t1 > 0.6;
      if (adjacent && (!silence || !E.sil)) cur[1] = b;
      else { out.push(cur); cur = [a, b]; }
    });
    const last = kept[kept.length - 1];
    if (last.i === W.length - 1 && !E.sil) cur[1] = TR.D;
    out.push(cur);
    KEEP = out.map(([a, b]) => [+a.toFixed(3), +b.toFixed(3)]);
  }
  const editedDur = () => KEEP.reduce((s, [a, b]) => s + (b - a), 0);
  function srcToEdit(src) { let acc = 0; for (const [a, b] of KEEP) { if (src >= b) acc += b - a; else { if (src > a) acc += src - a; break; } } return acc; }
  function editToSrc(e) { let acc = 0; for (const [a, b] of KEEP) { if (e <= acc + (b - a)) return a + (e - acc); acc += b - a; } return KEEP.length ? KEEP[KEEP.length - 1][1] : 0; }
  const removedRanges = () => { const R = []; let p = 0; for (const [a, b] of KEEP) { if (a - p > 0.02) R.push([p, a]); p = b; } if (TR.D - p > 0.02) R.push([p, TR.D]); return R; };
  function cutRuns() { const runs = []; let cur = null; for (const w of TR.words) { if (E.cuts.has(w.i)) { if (cur && cur[1] === w.i - 1) cur[1] = w.i; else { cur = [w.i, w.i]; runs.push(cur); } } } return runs; }

  /* -------------------------------------------------------------- propuesta de la IA */
  function proposal() {
    const W = TR.words; const R = UI[lang].reasons; const quitar = [];
    let run = null;
    W.forEach((w) => {
      const why = w.pcut || (w.retake ? 'retake' : w.filler ? 'filler' : null);
      if (why) { if (run && run.why === why && run.to === w.i - 1) run.to = w.i; else { run = { from: w.i, to: w.i, why }; quitar.push(run); } } else run = null;
    });
    const hiRuns = []; let hr = null;
    W.forEach((w) => { if (w.hi) { if (hr && hr.to === w.i - 1) { hr.to = w.i; } else { hr = { from: w.i, to: w.i }; hiRuns.push(hr); } } });
    const kept = W.filter((w) => !(w.pcut || w.retake || w.filler));
    const big = (r) => { const ws = W.slice(r.from, r.to + 1).map((w) => w.w.replace(/[.,:¿?¡!…]/g, '').toUpperCase()); ws[ws.length - 1] = `*${ws[ws.length - 1]}*`; return ws.join(' '); };
    const es = lang === 'es';
    const k = es ? { resumen: 'resumen', pos: 'pos_textos', clips: 'clips', nombre: 'nombre', desde: 'desde', hasta: 'hasta', quitar: 'quitar', motivo: 'motivo', gancho: 'gancho', titulos: 'titulos', chico: 'chico', grande: 'grande', zooms: 'zooms', enfasis: 'enfasis' }
      : { resumen: 'summary', pos: 'text_position', clips: 'clips', nombre: 'name', desde: 'from', hasta: 'to', quitar: 'remove', motivo: 'reason', gancho: 'hook', titulos: 'titles', chico: 'small', grande: 'big', zooms: 'zooms', enfasis: 'emphasis' };
    const json = {
      [k.resumen]: t('summary'), [k.pos]: t('pos'),
      [k.clips]: [{
        [k.nombre]: t('clipName'), [k.desde]: kept[0].i, [k.hasta]: kept[kept.length - 1].i,
        [k.quitar]: quitar.map((q) => ({ [k.desde]: q.from, [k.hasta]: q.to, [k.motivo]: R[q.why] })),
        [k.gancho]: t('hook'),
        [k.titulos]: hiRuns.map((r) => ({ [k.desde]: r.from, [k.hasta]: r.to, [k.chico]: '', [k.grande]: big(r) })),
        [k.zooms]: hiRuns.slice(-2).map((r) => ({ [k.desde]: r.from, [k.hasta]: r.to })),
        [k.enfasis]: hiRuns.map((r) => r.to),
      }],
    };
    return { json, quitar, hiRuns };
  }

  /* -------------------------------------------------------------- canvas */
  const cv = $('#screen'); const ctx = cv.getContext('2d');
  function sizeCanvas() { if (G.fmt === 'v') { cv.width = 540; cv.height = 960; } else { cv.width = 960; cv.height = 540; } P.dirty = true; }

  function activeWordAt(src) {
    const W = TR.words; let found = null;
    for (const w of W) { if (w.t0 <= src && src < w.t1) return w; if (w.t0 > src) break; found = w; }
    return found && src - found.t1 < 0.35 ? found : null;
  }
  function visibleWords() { return G.view === 'edit' ? TR.words.filter((w) => !E.cuts.has(w.i)) : TR.words; }
  function groupFor(word, size) {
    const vis = visibleWords().filter((w) => w.ph === word.ph);
    const k = vis.findIndex((w) => w.i === word.i); if (k < 0) return null;
    const g0 = Math.floor(k / size) * size; return vis.slice(g0, g0 + size);
  }
  function amplitude(src) {
    for (const w of TR.words) { if (w.t0 <= src && src < w.t1) return 0.45 + 0.55 * Math.abs(Math.sin(src * 17 + w.i)); if (w.t0 > src) break; }
    return 0.04;
  }

  function scene(W, H, tm, amp, zoom) {
    const base = Math.min(W, H);
    const hue = 255 + Math.sin(tm * 0.15) * 18;
    const g = ctx.createLinearGradient(0, 0, W * 0.35, H);
    g.addColorStop(0, `hsl(${hue} 45% 17%)`); g.addColorStop(1, `hsl(${hue - 60} 50% 6%)`);
    ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.translate(W / 2, H / 2); ctx.scale(zoom, zoom); ctx.translate(-W / 2, -H / 2);
    [[0.22, 0.28, '215,255,58', 0.10], [0.82, 0.22, '169,139,255', 0.24], [0.6, 0.78, '99,199,255', 0.16]].forEach(([x, y, c, a], k) => {
      const bx = W * (x + 0.08 * Math.sin(tm * 0.3 + k * 2)), by = H * (y + 0.05 * Math.cos(tm * 0.25 + k)); const r = base * 0.75;
      const rg = ctx.createRadialGradient(bx, by, 0, bx, by, r); rg.addColorStop(0, `rgba(${c},${a})`); rg.addColorStop(1, `rgba(${c},0)`);
      ctx.fillStyle = rg; ctx.fillRect(0, 0, W, H);
    });
    const hy = H * 0.64; ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(215,255,58,.12)';
    for (let i = -12; i <= 12; i++) { ctx.beginPath(); ctx.moveTo(W / 2 + i * base * 0.03, hy); ctx.lineTo(W / 2 + i * base * 0.42, H); ctx.stroke(); }
    const off = (tm * 0.35) % 1;
    for (let j = 0; j < 10; j++) { const p = (j + off) / 10; const y = hy + (H - hy) * p * p; ctx.globalAlpha = p * 0.9; ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke(); }
    ctx.globalAlpha = 1;
    const cx = W / 2, cy = G.fmt === 'v' ? H * 0.43 : H * 0.42, R = base * (G.fmt === 'v' ? 0.2 : 0.17) * (1 + amp * 0.1);
    for (let k = 0; k < 3; k++) {
      const ph = (tm * 0.55 + k / 3) % 1; ctx.strokeStyle = `rgba(215,255,58,${(1 - ph) * 0.32 * (0.4 + amp)})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(cx, cy, R * (1 + ph * 1.5), 0, Math.PI * 2); ctx.stroke();
    }
    const og = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    og.addColorStop(0, '#f4ffc2'); og.addColorStop(0.45, '#b9e33a'); og.addColorStop(1, '#4a3b9a');
    ctx.fillStyle = og; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(14,16,24,.75)';
    const bars = 9; const bw = R * 0.09;
    for (let i = 0; i < bars; i++) {
      const hgt = R * (0.12 + amp * 0.7 * Math.abs(Math.sin(tm * 9 + i * 1.7)) * (1 - Math.abs(i - 4) / 6));
      const x = cx - (bars * bw * 1.7) / 2 + i * bw * 1.7; ctx.fillRect(x, cy - hgt / 2, bw, hgt);
    }
    for (let i = 0; i < 36; i++) {
      const sp = 14 + hash(i + 7) * 24; const x = hash(i) * W + Math.sin(tm * 0.4 + i) * 10;
      const y = H - ((tm * sp + hash(i + 3) * H) % H);
      ctx.fillStyle = `rgba(${i % 3 ? '255,255,255' : '215,255,58'},${0.18 + hash(i + 11) * 0.3})`;
      ctx.beginPath(); ctx.arc(x, y, 1.2 + hash(i + 5) * 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    const vg = ctx.createRadialGradient(W / 2, H / 2, base * 0.35, W / 2, H / 2, Math.max(W, H) * 0.75);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,.55)'); ctx.fillStyle = vg; ctx.fillRect(0, 0, W, H);
  }

  const clean = (s) => s.replace(/[“”"]/g, '');
  function fitFont(texts, weight, family, size, maxW, gap) {
    let fs = size;
    for (let k = 0; k < 8; k++) { ctx.font = `${weight} ${fs}px ${family}`; const w = texts.reduce((a, x) => a + ctx.measureText(x).width, 0) + gap * fs * (texts.length - 1); if (w <= maxW) break; fs *= 0.9; }
    return fs;
  }
  function wordLine(items, y, opt) {
    // items: [{text, active}]
    const W = cv.width; const texts = items.map((x) => x.text);
    const fs = fitFont(texts, opt.weight, opt.family, opt.size, W * 0.84, 0.4);
    ctx.font = `${opt.weight} ${fs}px ${opt.family}`; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    const widths = texts.map((x) => ctx.measureText(x).width); const gap = fs * 0.4;
    let x = (W - (widths.reduce((a, b) => a + b, 0) + gap * (texts.length - 1))) / 2;
    items.forEach((it, k) => { opt.draw(it, x, y, widths[k], fs); x += widths[k] + gap; });
    return fs;
  }
  function roundRect(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function drawCaption(word, src) {
    const st = STYLES.find((s) => s.id === G.style) || STYLES[0];
    const grp = groupFor(word, st.n); if (!grp) return;
    const W = cv.width, H = cv.height; const base = Math.min(W, H);
    const yy = G.fmt === 'v' ? H * 0.7 : H * 0.8;
    const pop = Math.min(1, (src - word.t0) / 0.12);
    const items = grp.map((w) => ({ text: clean(w.w), active: w.i === word.i, w }));
    if (G.style === 'karaoke') {
      items.forEach((x) => (x.text = x.text.toUpperCase()));
      wordLine(items, yy, { weight: 700, family: 'Grotesk, sans-serif', size: base * 0.095, draw: (it, x, y, w, fs) => {
        ctx.save(); const s = it.active ? 1 + 0.06 * pop : 1; ctx.translate(x + w / 2, y); ctx.scale(s, s);
        ctx.lineJoin = 'round'; ctx.lineWidth = fs * 0.16; ctx.strokeStyle = 'rgba(0,0,0,.9)'; ctx.strokeText(it.text, -w / 2, 0);
        ctx.fillStyle = it.active ? '#ffc53d' : '#fff'; ctx.fillText(it.text, -w / 2, 0); ctx.restore();
      } });
    } else if (G.style === 'caja') {
      items.forEach((x) => (x.text = x.text.toUpperCase()));
      wordLine(items, yy, { weight: 700, family: 'Grotesk, sans-serif', size: base * 0.085, draw: (it, x, y, w, fs) => {
        if (it.active) { ctx.save(); ctx.globalAlpha = 0.4 + 0.6 * pop; ctx.fillStyle = '#d7ff3a'; roundRect(x - fs * 0.18, y - fs * 0.62, w + fs * 0.36, fs * 1.22, fs * 0.2); ctx.fill(); ctx.restore(); ctx.fillStyle = '#111'; ctx.fillText(it.text, x, y); }
        else { ctx.lineJoin = 'round'; ctx.lineWidth = fs * 0.14; ctx.strokeStyle = 'rgba(0,0,0,.85)'; ctx.strokeText(it.text, x, y); ctx.fillStyle = '#fff'; ctx.fillText(it.text, x, y); }
      } });
    } else if (G.style === 'minimal') {
      items.forEach((x) => (x.text = x.text.toLowerCase()));
      wordLine(items, G.fmt === 'v' ? H * 0.64 : yy, { weight: 600, family: 'InterV, sans-serif', size: base * 0.07, draw: (it, x, y) => {
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.75)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 3; ctx.globalAlpha = it.active ? 1 : 0.55; ctx.fillStyle = '#fff'; ctx.fillText(it.text, x, y); ctx.restore();
      } });
    } else if (G.style === 'titular') {
      wordLine(items, yy, { weight: 'italic 600', family: 'InterV, sans-serif', size: base * 0.06, draw: (it, x, y) => {
        ctx.save(); ctx.shadowColor = 'rgba(0,0,0,.8)'; ctx.shadowBlur = 10; ctx.fillStyle = it.active ? '#ffe14d' : '#fff'; ctx.fillText(it.text, x, y); ctx.restore();
      } });
    } else {
      const small = items.filter((x) => !x.active).map((x) => x.text.toUpperCase()).join('  ') || ' ';
      const big = (items.find((x) => x.active) || items[0]).text.toUpperCase();
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      const fsS = base * 0.038; ctx.font = `700 ${fsS}px Grotesk, sans-serif`; if ('letterSpacing' in ctx) ctx.letterSpacing = `${fsS * 0.35}px`;
      ctx.shadowColor = 'rgba(0,0,0,.7)'; ctx.shadowBlur = 10; ctx.fillStyle = '#e8ebf2'; ctx.fillText(small, W / 2, yy - base * 0.07);
      if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
      const fsB = fitFont([big], 700, 'Grotesk, sans-serif', base * 0.15, W * 0.88, 0); ctx.font = `700 ${fsB}px Grotesk, sans-serif`;
      ctx.translate(W / 2, yy + base * 0.035); const s = 0.85 + 0.15 * pop; ctx.scale(s, s); ctx.fillStyle = '#d7ff3a'; ctx.fillText(big, 0, 0); ctx.restore();
    }
  }
  function hiRunOf(word) {
    if (!E.hi.has(word.i)) return null;
    let a = word.i, b = word.i;
    while (E.hi.has(a - 1) && !E.cuts.has(a - 1)) a--; while (E.hi.has(b + 1) && !E.cuts.has(b + 1)) b++;
    return TR.words.slice(a, b + 1);
  }
  function drawTitle(run, src) {
    const W = cv.width, H = cv.height; const base = Math.min(W, H);
    const pop = Math.min(1, Math.max(0, (src - run[0].t0) / 0.2)); const e = 1 - Math.pow(1 - pop, 3);
    const words = run.map((w) => w.w.replace(/[.,:¿?¡!…]/g, '').toUpperCase());
    const y = G.fmt === 'v' ? H * 0.19 : H * 0.17;
    ctx.save(); ctx.globalAlpha = e; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const fs = fitFont([words.join(' ')], 700, 'Grotesk, sans-serif', base * 0.13, W * 0.86, 0);
    ctx.font = `700 ${fs}px Grotesk, sans-serif`;
    ctx.translate(W / 2, y + (1 - e) * 20); ctx.scale(0.9 + 0.1 * e, 0.9 + 0.1 * e);
    const txt = words.join(' '); const tw = ctx.measureText(txt).width;
    if (G.style === 'caja') { ctx.fillStyle = '#d7ff3a'; roundRect(-tw / 2 - fs * 0.25, -fs * 0.65, tw + fs * 0.5, fs * 1.3, fs * 0.2); ctx.fill(); ctx.fillStyle = '#111'; ctx.fillText(txt, 0, 0); }
    else {
      const color = { karaoke: '#ffc53d', titular: '#ffe14d', minimal: '#ffffff', dos: '#d7ff3a' }[G.style] || '#fff';
      ctx.lineJoin = 'round'; ctx.lineWidth = fs * 0.14; ctx.strokeStyle = 'rgba(0,0,0,.85)';
      if (G.style === 'titular' && words.length > 1) {
        const first = words.slice(0, -1).join(' ') + ' '; const fw = ctx.measureText(first).width; ctx.textAlign = 'left';
        ctx.strokeText(first, -tw / 2, 0); ctx.fillStyle = '#fff'; ctx.fillText(first, -tw / 2, 0);
        ctx.strokeText(words[words.length - 1], -tw / 2 + fw, 0); ctx.fillStyle = color; ctx.fillText(words[words.length - 1], -tw / 2 + fw, 0);
      } else { ctx.strokeText(txt, 0, 0); ctx.fillStyle = color; ctx.fillText(txt, 0, 0); }
      if (G.style === 'minimal') { ctx.fillStyle = '#d7ff3a'; ctx.fillRect(-tw / 2, fs * 0.55, tw * e, fs * 0.08); }
    }
    ctx.restore();
  }
  function drawHook(text, et) {
    const W = cv.width, H = cv.height; const base = Math.min(W, H);
    const a = Math.min(1, et / 0.25, (2.6 - et) / 0.3); if (a <= 0) return;
    const parts = text.split(/(\*[^*]+\*)/).filter(Boolean).flatMap((p) => p.startsWith('*') ? p.slice(1, -1).split(' ').map((w) => ({ w, hl: true })) : p.trim().split(/\s+/).filter(Boolean).map((w) => ({ w, hl: false })));
    let fs = base * (G.fmt === 'v' ? 0.068 : 0.06); ctx.font = `700 ${fs}px Grotesk, sans-serif`;
    const maxW = W * 0.8; const lines = [[]]; let lw = 0; const sp = fs * 0.28;
    for (const p of parts) { const w = ctx.measureText(p.w).width; if (lw + w > maxW && lines[lines.length - 1].length) { lines.push([]); lw = 0; } lines[lines.length - 1].push({ ...p, wd: w }); lw += w + sp; }
    const y0 = G.fmt === 'v' ? H * 0.12 : H * 0.12; const lh = fs * 1.18;
    const boxW = Math.max(...lines.map((l) => l.reduce((s, p) => s + p.wd + sp, -sp))) + fs * 0.9; const boxH = lh * lines.length + fs * 0.6;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(0, (1 - a) * -12);
    ctx.fillStyle = 'rgba(10,11,14,.82)'; roundRect((W - boxW) / 2, y0 - fs * 0.3 - lh / 2, boxW, boxH, fs * 0.3); ctx.fill();
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    lines.forEach((l, k) => {
      const lw2 = l.reduce((s, p) => s + p.wd + sp, -sp); let x = (W - lw2) / 2; const y = y0 + k * lh;
      for (const p of l) { ctx.fillStyle = p.hl ? '#d7ff3a' : '#fff'; ctx.fillText(p.w, x, y); x += p.wd + sp; }
    });
    ctx.restore();
  }
  function draw() {
    const W = cv.width, H = cv.height; const src = P.src;
    const word = activeWordAt(src);
    const isEdit = G.view === 'edit';
    const run = isEdit && word && !E.cuts.has(word.i) ? hiRunOf(word) : null;
    const zoom = run ? 1.07 : 1;
    scene(W, H, src, amplitude(src), zoom);
    if (word && (!isEdit || !E.cuts.has(word.i))) drawCaption(word, src);
    const et = isEdit ? srcToEdit(src) : src;
    const hookOn = isEdit && E.hook.trim() && et < 2.6;
    if (run && !hookOn) drawTitle(run, src);
    if (hookOn) drawHook(E.hook.trim(), et);
    const total = isEdit ? editedDur() : TR.D;
    ctx.fillStyle = 'rgba(255,255,255,.18)'; ctx.fillRect(0, H - 5, W, 5);
    ctx.fillStyle = '#d7ff3a'; ctx.fillRect(0, H - 5, W * Math.min(1, et / (total || 1)), 5);
    if (!isEdit) {
      const base = Math.min(W, H); ctx.font = `700 ${base * 0.03}px InterV, sans-serif`; const tx = t('original'); const tw = ctx.measureText(tx).width;
      ctx.fillStyle = 'rgba(0,0,0,.6)'; roundRect(base * 0.04, base * 0.04, tw + base * 0.04, base * 0.055, base * 0.012); ctx.fill();
      ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(tx, base * 0.06, base * 0.0675);
    }
  }

  /* -------------------------------------------------------------- reproducción */
  const ICON_PLAY = '<svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>';
  const ICON_PAUSE = '<svg viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/></svg>';
  function setPlaying(on) {
    if (on) {
      const end = G.view === 'edit' ? (KEEP.length ? KEEP[KEEP.length - 1][1] : 0) : TR.D;
      if (P.src >= end - 0.05) P.src = G.view === 'edit' && KEEP.length ? KEEP[0][0] : 0;
      if (G.view === 'edit' && !KEEP.length) return;
    }
    P.playing = on; P.last = performance.now();
    $('#play').innerHTML = on ? ICON_PAUSE : ICON_PLAY; $('#play').setAttribute('aria-label', on ? 'Pause' : 'Play');
    $('#playerWrap').classList.toggle('playing', on); P.dirty = true;
  }
  function seekSrc(src) {
    src = Math.max(0, Math.min(TR.D, src));
    if (G.view === 'edit' && KEEP.length) { const inside = KEEP.find(([a, b]) => src >= a && src < b); if (!inside) { const nxt = KEEP.find(([a]) => a > src); src = nxt ? nxt[0] : KEEP[KEEP.length - 1][1] - 0.01; } }
    P.src = src; P.dirty = true; updateUI(true);
  }
  function tick(now) {
    if (P.playing) {
      const dt = Math.min(0.1, (now - P.last) / 1000); P.last = now; let s = P.src + dt;
      if (G.view === 'edit') {
        const inside = KEEP.find(([a, b]) => s >= a && s < b);
        if (!inside) { const nxt = KEEP.find(([a]) => a > s - 0.001); if (nxt) s = nxt[0]; else { s = KEEP.length ? KEEP[KEEP.length - 1][1] : 0; setPlaying(false); } }
      } else if (s >= TR.D) { s = TR.D; setPlaying(false); }
      P.src = s; P.dirty = true;
    }
    if (P.dirty) { draw(); updateUI(); P.dirty = false; }
    requestAnimationFrame(tick);
  }
  function updateUI() {
    const isEdit = G.view === 'edit'; const total = isEdit ? editedDur() : TR.D; const cur = isEdit ? srcToEdit(P.src) : P.src;
    $('#clock').textContent = `${mmss(cur)} / ${mmss(total)}`;
    if (document.activeElement !== $('#scrub')) $('#scrub').value = Math.round((cur / (total || 1)) * 1000);
    const tl = $('#timeline'); $('#playhead').style.transform = `translateX(${(P.src / TR.D) * tl.clientWidth}px)`;
    const w = activeWordAt(P.src); const id = w && P.src < w.t1 + 0.05 ? w.i : -1;
    if (id !== P.nowWord) {
      const old = document.querySelector('.w.now'); if (old) old.classList.remove('now');
      if (id >= 0) { const el = document.querySelector(`.w[data-i="${id}"]`); if (el) { el.classList.add('now'); if (P.playing) { const box = $('#transcript'); const r = el.offsetTop - box.offsetTop; if (r < box.scrollTop || r > box.scrollTop + box.clientHeight - 40) box.scrollTop = r - 60; } } }
      P.nowWord = id;
    }
  }

  /* -------------------------------------------------------------- transcripción */
  const SCISSORS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/></svg>';
  function renderTranscript() {
    const silBefore = new Map(TR.sils.map((s) => [s.before, s]));
    $('#transcript').innerHTML = TR.phrases.map((ph, pi) => {
      const ws = TR.words.slice(ph.start, ph.end + 1).map((w) => {
        const s = silBefore.get(w.i); const chip = s && w.i !== ph.start ? `<span class="sil" data-sil>⏸ ${num(s.b - s.a)} s</span>` : '';
        return `${chip}<span class="w${w.filler ? ' filler' : ''}" data-i="${w.i}">${esc(w.w)}</span>`;
      }).join(' ');
      const s = silBefore.get(ph.start); const pre = s ? `<span class="sil" data-sil>⏸ ${num(s.b - s.a)} s</span> ` : '';
      return `<div class="ph" data-ph="${pi}"><button class="ts" data-seek="${TR.words[ph.start].t0}">${mmss(TR.words[ph.start].t0)}</button><div class="words">${pre}${ws}</div><button class="ph-cut" data-phcut="${pi}" aria-label="Cortar frase" title="✂">${SCISSORS}</button></div>`;
    }).join('');
    paintTranscript();
  }
  function paintTranscript() {
    document.querySelectorAll('.w').forEach((el) => { const i = +el.dataset.i; el.classList.toggle('cut', E.cuts.has(i)); el.classList.toggle('hi', E.hi.has(i)); });
    document.querySelectorAll('[data-sil]').forEach((el) => el.classList.toggle('on', E.sil));
  }
  $('#transcript').addEventListener('click', (e) => {
    const ts = e.target.closest('[data-seek]'); if (ts) { seekSrc(+ts.dataset.seek); return; }
    const pc = e.target.closest('[data-phcut]');
    if (pc) { if (P.busy) return toast(t('busy')); const ph = TR.phrases[+pc.dataset.phcut]; const all = range(ph.start, ph.end).every((i) => E.cuts.has(i)); range(ph.start, ph.end).forEach((i) => (all ? E.cuts.delete(i) : E.cuts.add(i))); edited(); return; }
    const wEl = e.target.closest('.w'); if (!wEl) return;
    if (P.busy) return toast(t('busy'));
    const i = +wEl.dataset.i;
    if (P.tool === 'seek') { seekSrc(TR.words[i].t0); return; }
    const set = P.tool === 'cut' ? E.cuts : E.hi;
    if (e.shiftKey && P.lastClick != null) { const on = set.has(P.lastClick); range(Math.min(P.lastClick, i), Math.max(P.lastClick, i)).forEach((k) => (on ? set.add(k) : set.delete(k))); }
    else { set.has(i) ? set.delete(i) : set.add(i); P.lastClick = i; }
    edited();
  });
  $('#transcript').addEventListener('dblclick', (e) => { const wEl = e.target.closest('.w'); if (wEl) { seekSrc(TR.words[+wEl.dataset.i].t0); } });
  const range = (a, b) => Array.from({ length: b - a + 1 }, (_, k) => a + k);
  function edited() { computeKeep(); paintTranscript(); renderTimeline(); renderStats(); renderStatus(); saveAll(); seekSrc(P.src); P.dirty = true; }

  function renderStats() {
    const ed = editedDur(); const pct = Math.max(0, Math.round((1 - ed / TR.D) * 100));
    const runs = cutRuns().length + (E.sil ? TR.sils.length : 0);
    $('#stats').innerHTML = t('stats')(mmss(TR.D), mmss(ed), pct, runs);
    const nf = TR.words.filter((w) => w.filler).length; const nr = new Set(TR.words.filter((w) => w.retake).map((w) => w.ph)).size;
    $('#trMeta').textContent = t('meta')(TR.words.length, nf, nr, TR.sils.length);
    $('#fillerBtn').textContent = `${t('fillers')} (${nf})`;
    $('#silToggle').checked = E.sil;
  }

  /* -------------------------------------------------------------- timeline */
  const wave = $('#wave');
  function drawWave() {
    const r = wave.getBoundingClientRect(); const dpr = Math.min(2, devicePixelRatio || 1);
    wave.width = Math.max(1, Math.round(r.width * dpr)); wave.height = Math.round(54 * dpr);
    const c = wave.getContext('2d'); c.clearRect(0, 0, wave.width, wave.height);
    const n = Math.floor(r.width / 3); const mid = wave.height / 2;
    for (let k = 0; k < n; k++) {
      const s = (k / n) * TR.D; let a = 0.05 + hash(k) * 0.05;
      const w = TR.words.find((x) => x.t0 <= s && s < x.t1); if (w) a = (w.filler ? 0.3 : 0.4) + 0.55 * Math.abs(Math.sin(s * 11 + w.i)) * (0.6 + hash(k) * 0.4);
      const h = a * wave.height * 0.9; c.fillStyle = w ? (E.cuts.has(w.i) ? 'rgba(255,93,93,.55)' : 'rgba(215,255,58,.75)') : 'rgba(143,151,168,.35)';
      c.fillRect(k * 3 * dpr, mid - h / 2, 2 * dpr, h);
    }
  }
  function renderTimeline() {
    const pct = (s) => (s / TR.D) * 100;
    let ru = ''; for (let s = 0; s <= TR.D; s += 5) ru += `<span style="left:${pct(s)}%">${mmss(s)}</span>`;
    $('#ruler').innerHTML = ru;
    let ov = TR.sils.map((s) => `<div class="ov silence ${E.sil ? 'on' : ''}" style="left:${pct(s.a)}%;width:${pct(s.b - s.a)}%"></div>`).join('');
    ov += cutRuns().map(([a, b]) => { const x0 = TR.words[a].t0 - 0.03, x1 = TR.words[b].t1 + 0.03; return `<div class="ov cut" style="left:${pct(x0)}%;width:${pct(x1 - x0)}%"></div>`; }).join('');
    ov += TR.words.filter((w) => E.hi.has(w.i) && !E.cuts.has(w.i)).map((w) => `<div class="ov hi" style="left:${pct(w.t0)}%;width:${pct(w.t1 - w.t0)}%"></div>`).join('');
    $('#ovWave').innerHTML = ov;
    let acc = 0;
    $('#clipTrack').innerHTML = removedRanges().map(([a, b]) => `<div class="seg-x" style="left:${pct(a)}%;width:${pct(b - a)}%"></div>`).join('') +
      KEEP.map(([a, b], k) => { const lab = `${k + 1} · ${mmss(acc)}`; acc += b - a; return `<div class="seg-k" style="left:${pct(a)}%;width:${pct(b - a)}%" title="${lab}">${b - a > 1.6 ? lab : ''}</div>`; }).join('');
    $('#tlLegend').innerHTML = [['linear-gradient(180deg,rgba(215,255,58,.5),rgba(215,255,58,.25))', 'lgKeep'], ['repeating-linear-gradient(135deg,rgba(255,93,93,.6) 0 3px,transparent 3px 6px)', 'lgCut'], ['repeating-linear-gradient(135deg,rgba(99,199,255,.5) 0 3px,transparent 3px 6px)', 'lgSil'], ['#d7ff3a', 'lgHi']].map(([b, k]) => `<span><i style="background:${b}"></i>${t(k)}</span>`).join('');
    drawWave();
  }
  $('#timeline').addEventListener('click', (e) => { const r = $('#timeline').getBoundingClientRect(); seekSrc(((e.clientX - r.left) / r.width) * TR.D); });

  /* -------------------------------------------------------------- IA */
  function hlJson(obj) {
    return esc(JSON.stringify(obj, null, 2)).replace(/&quot;(?:\\(?:&quot;|.)|[^&\\]|&(?!quot;))*&quot;(\s*:)?|\b(true|false|null)\b|-?\b\d+(?:\.\d+)?\b/g, (m, colon, b) => {
      if (m.startsWith('&quot;')) return colon ? `<span class="k">${m.slice(0, m.length - colon.length)}</span>${colon}` : `<span class="s">${m}</span>`;
      if (b) return `<span class="b">${m}</span>`; return `<span class="n">${m}</span>`;
    });
  }
  function aiSteps(state) {
    const labels = [t('ai1')(TR.words.length), t('ai2'), t('ai3'), t('ai4')];
    return labels.map((l, k) => `<div class="ai-step ${state[k] || ''}"><span class="dot">${state[k] === 'done' ? '✓' : ''}</span>${esc(l)}</div>`).join('');
  }
  const usageLine = () => { const i = 1480 + TR.words.length * 9; const o = 410; return t('usage')(i.toLocaleString(lang === 'es' ? 'es-AR' : 'en-US'), o, num(i * 4e-6 + o * 2e-5, 3)); };
  function renderAiStatic() {
    const out = $('#aiOut');
    $('#aiBtn').textContent = E.ai ? t('aiAgain') : t('aiRun');
    if (!E.ai) { out.hidden = true; return; }
    out.hidden = false;
    out.innerHTML = aiSteps(['done', 'done', 'done', 'done']) + `<pre class="code">${hlJson(proposal().json)}</pre><div class="valid">✓ ${esc(t('ai3'))}</div><div class="usage">${usageLine()}</div>`;
  }
  async function runAI() {
    if (P.busy) return toast(t('busy'));
    P.busy = true; setPlaying(false); setBusy();
    E.cuts.clear(); E.hi.clear(); E.sil = false; E.hook = ''; $('#hookIn').value = ''; edited();
    const out = $('#aiOut'); out.hidden = false; $('#aiBtn').textContent = t('aiBusy');
    const st = ['run'];
    const paint = (extra = '') => (out.innerHTML = aiSteps(st) + extra);
    paint(); await wait(700); st[0] = 'done'; st[1] = 'run'; paint();
    await wait(900);
    const { json, quitar, hiRuns } = proposal();
    const full = JSON.stringify(json, null, 2);
    paint('<pre class="code" id="aiCode"></pre>');
    const code = $('#aiCode');
    if (RM) code.innerHTML = hlJson(json);
    else { for (let k = 0; k <= full.length; k += 14) { code.textContent = full.slice(0, k); code.scrollTop = code.scrollHeight; await wait(16); } code.innerHTML = hlJson(json); }
    st[1] = 'done'; st[2] = 'run';
    out.querySelectorAll('.ai-step').forEach((el, k) => { el.className = `ai-step ${st[k] || ''}`; el.querySelector('.dot').textContent = st[k] === 'done' ? '✓' : ''; });
    await wait(600); st[2] = 'done'; st[3] = 'run';
    out.querySelectorAll('.ai-step').forEach((el, k) => { el.className = `ai-step ${st[k] || ''}`; el.querySelector('.dot').textContent = st[k] === 'done' ? '✓' : ''; });
    const before = editedDur();
    for (const q of quitar) {
      for (const i of range(q.from, q.to)) { E.cuts.add(i); const el = document.querySelector(`.w[data-i="${i}"]`); if (el) { el.classList.add('cut', 'strike'); } }
      computeKeep(); renderTimeline(); renderStats(); await wait(160);
    }
    hiRuns.forEach((r) => range(r.from, r.to).forEach((i) => E.hi.add(i)));
    E.sil = true; E.ai = true; E.hook = t('hook'); $('#hookIn').value = E.hook;
    edited();
    document.querySelectorAll('.w.strike').forEach((el) => el.classList.remove('strike'));
    st[3] = 'done'; renderAiStatic();
    toast(t('aiDone')(mmss(before), mmss(editedDur())));
    P.busy = false; setBusy(); seekSrc(KEEP.length ? KEEP[0][0] : 0); G.view = 'edit'; renderSegs();
  }

  /* -------------------------------------------------------------- render simulado */
  let cancelRender = false;
  async function runRender() {
    if (P.busy) return toast(t('busy'));
    if (!KEEP.length) return;
    P.busy = true; setPlaying(false); setBusy(); cancelRender = false;
    const n = Math.max(...G.renders.map((r) => r.n || 1), 0) + 1;
    const fmtTag = G.fmt === 'v' ? '9x16' : '16x9'; const res = G.fmt === 'v' ? '1080x1920' : '1920x1080';
    const file = `reel-demo-03_${fmtTag}_v${n}.mp4`;
    const dur = editedDur(); const frames = Math.round(dur * 30); const st = STYLES.find((s) => s.id === G.style);
    $('#renderModal').hidden = false; $('#rTitle').textContent = t('rTitle')(file);
    $('#rCancel').textContent = t('rCancel'); $('#rCancel').hidden = false; $('#rDone').hidden = true; $('#rDone').textContent = t('rDone');
    const log = $('#rLog'); log.innerHTML = '';
    const steps = ['rs1', 'rs2', 'rs3', 'rs4']; const ss = [];
    const paintSteps = () => ($('#rSteps').innerHTML = steps.map((k, i) => `<div class="ai-step ${ss[i] || ''}"><span class="dot">${ss[i] === 'done' ? '✓' : ''}</span>${t(k)}</div>`).join(''));
    const setPct = (p) => { $('#rBar').style.transform = `scaleX(${p})`; $('#rPct').textContent = `${Math.round(p * 100)} %`; };
    const line = (txt, cls = '') => { log.insertAdjacentHTML('beforeend', `<span class="${cls}">${esc(txt)}</span>\n`); log.scrollTop = log.scrollHeight; };
    setPct(0);
    const stop = () => { if (!cancelRender) return false; $('#renderModal').hidden = true; P.busy = false; setBusy(); toast(t('rCancelled')); return true; };
    ss[0] = 'run'; paintSteps();
    const trims = KEEP.map(([a, b], k) => `[0:v]trim=${a.toFixed(2)}:${b.toFixed(2)},setpts=PTS-STARTPTS[v${k}];[0:a]atrim=${a.toFixed(2)}:${b.toFixed(2)},asetpts=PTS-STARTPTS[a${k}]`);
    line(`$ python editor.py cortar --plan plan-${fmtTag}.json  # ${KEEP.length} ${lang === 'es' ? 'tramos' : 'segments'}`, 'cmd');
    for (const [k, [a, b]] of KEEP.entries()) { line(`  ${lang === 'es' ? 'tramo' : 'segment'} ${String(k + 1).padStart(2, '0')}  ${a.toFixed(2)}s → ${b.toFixed(2)}s  (${(b - a).toFixed(2)}s)`, 'dim'); await wait(70); if (stop()) return; }
    setPct(0.08); ss[0] = 'done'; ss[1] = 'run'; paintSteps();
    line(`$ python editor.py subtitulos --estilo ${G.style} --palabra-por-palabra -o subs.ass`, 'cmd');
    line(`  [ass] ${lang === 'es' ? 'estilo' : 'style'} «${T(st.name)}» · ${visibleWords().length} ${lang === 'es' ? 'palabras' : 'words'} · ${G.fmt === 'v' ? 'PlayResY=1920' : 'PlayResY=1080'}`, 'dim');
    await wait(500); if (stop()) return;
    setPct(0.15); ss[1] = 'done'; ss[2] = 'run'; paintSteps();
    const nTit = new Set([...E.hi].filter((i) => !E.cuts.has(i))).size;
    line(`$ node motion/render.js --gancho --titulos ${nTit} --fps 30`, 'cmd');
    line(`  [motion] ${E.hook.trim() ? (lang === 'es' ? 'gancho 2,5 s · ' : 'hook 2.5 s · ') : ''}${nTit} ${lang === 'es' ? 'títulos animados → overlay.mov (alpha)' : 'animated titles → overlay.mov (alpha)'}`, 'dim');
    await wait(600); if (stop()) return;
    setPct(0.25); ss[2] = 'done'; ss[3] = 'run'; paintSteps();
    line(`$ ffmpeg -hide_banner -i proxy.mp4 -i overlay.mov -filter_complex "${trims.slice(0, 2).join(';')};…;concat=n=${KEEP.length}:v=1:a=1[v][a];[v]scale=${res.replace('x', ':')},ass=subs.ass[vs];[vs][1:v]overlay[vo]" -map "[vo]" -map "[a]" -c:v libx264 -crf 23 -preset medium -c:a aac -b:a 160k ${file}`, 'cmd');
    line(`Input #0, mov,mp4,m4a,3gp,3g2,mj2, from 'proxy.mp4':\n  Duration: 00:00:${TR.D.toFixed(2).padStart(5, '0')}, start: 0.000000, bitrate: 2874 kb/s\n  Stream #0:0(und): Video: h264 (High), yuv420p(progressive), ${res}, 30 fps\n  Stream #0:1(und): Audio: aac (LC), 48000 Hz, stereo, fltp, 128 kb/s`, 'dim');
    line(`Stream mapping:\n  Stream #0:0 (h264) -> trim:default … concat → libx264\n  Stream #0:1 (aac) -> atrim:default … concat → aac\nPress [q] to stop, [?] for help`, 'dim');
    const steps2 = 14;
    for (let k = 1; k <= steps2; k++) {
      await wait(230); if (stop()) return;
      const f = Math.round((frames * k) / steps2); const time = f / 30; const size = Math.round(time * 270);
      line(`frame=${String(f).padStart(5)} fps= ${(52 + hash(k) * 12).toFixed(0)} q=23.0 size=${String(size).padStart(7)}kB time=00:00:${time.toFixed(2).padStart(5, '0')} bitrate=2211.6kbits/s speed=${(1.7 + hash(k + 3) * 0.6).toFixed(2)}x`);
      setPct(0.25 + 0.75 * (k / steps2));
    }
    const mb = (dur * 0.27);
    line(`[libx264 @ 0x55d1c2] frame I:${Math.ceil(frames / 60)}  Avg QP:19.84  size: 84211\n[libx264 @ 0x55d1c2] kb/s:2208.31\nvideo:${Math.round(mb * 940)}kB audio:${Math.round(mb * 58)}kB subtitle:0kB other streams:0kB global headers:0kB muxing overhead: 0.214%`, 'dim');
    line(`✓ ${file} · ${mmss(dur)} · ${num(mb)} MB`, 'ok');
    ss[3] = 'done'; paintSteps(); setPct(1);
    G.renders.unshift({ name: file, dur, fmt: G.fmt, style: G.style, n, fresh: true }); E.rendered = true; saveAll();
    renderRenders(); renderStatus();
    $('#rCancel').hidden = true; $('#rDone').hidden = false; $('#rDone').focus();
    P.busy = false; setBusy();
  }
  $('#rCancel').onclick = () => { cancelRender = true; };
  $('#rDone').onclick = () => { $('#renderModal').hidden = true; G.view = 'edit'; renderSegs(); seekSrc(KEEP[0][0]); setPlaying(true); };
  function renderRenders() {
    const ul = $('#renders');
    if (!G.renders.length) { ul.innerHTML = `<li class="empty">${t('noRenders')}</li>`; return; }
    ul.innerHTML = G.renders.map((r, k) => {
      const st = STYLES.find((s) => s.id === r.style);
      return `<li class="rd ${r.fresh ? 'new' : ''}"><span class="thumb ${r.fmt === 'h' ? 'h' : ''}"></span><div><b title="${esc(r.name)}">${esc(r.name)}</b><small>${mmss(r.dur)} · ${num(r.dur * 0.27)} MB · ${r.orig ? t('origRender') : esc(T(st.name))}</small></div><button class="btn sm" data-watch="${k}">${t('watch')}</button></li>`;
    }).join('');
    G.renders.forEach((r) => delete r.fresh);
    ul.querySelectorAll('[data-watch]').forEach((b) => (b.onclick = () => {
      const r = G.renders[+b.dataset.watch]; if (P.busy) return toast(t('busy'));
      G.view = r.orig ? 'orig' : 'edit'; if (!r.orig) { G.style = r.style; renderStyles(); }
      if (r.fmt !== G.fmt) { G.fmt = r.fmt; applyFmt(); }
      renderSegs(); seekSrc(G.view === 'edit' && KEEP.length ? KEEP[0][0] : 0); setPlaying(true); saveAll();
    }));
  }

  /* -------------------------------------------------------------- controles */
  function renderStyles() {
    $('#styles').innerHTML = STYLES.map((s) => `<button class="style ${s.id === G.style ? 'on' : ''}" data-style="${s.id}" aria-pressed="${s.id === G.style}"><span class="pv"><span class="pv-${s.id}">${T(s.pv)}</span></span><span class="nm">${esc(T(s.name))}</span></button>`).join('');
    $('#styles').querySelectorAll('[data-style]').forEach((b) => (b.onclick = () => { G.style = b.dataset.style; saveAll(); renderStyles(); P.dirty = true; }));
  }
  function renderSegs() {
    document.querySelectorAll('[data-view]').forEach((b) => b.classList.toggle('on', b.dataset.view === G.view));
    document.querySelectorAll('[data-fmt]').forEach((b) => b.classList.toggle('on', b.dataset.fmt === G.fmt));
    document.querySelectorAll('[data-tool]').forEach((b) => b.classList.toggle('on', b.dataset.tool === P.tool));
    P.dirty = true;
  }
  function applyFmt() { $('#editor').classList.toggle('fmt-h', G.fmt === 'h'); sizeCanvas(); requestAnimationFrame(() => { renderTimeline(); updateUI(); }); }
  function renderStatus() { const k = E.rendered ? 'st_rd' : E.ai ? 'st_ai' : E.cuts.size || E.hi.size || E.sil ? 'st_ed' : 'st_tr'; $('#statusPill').textContent = t(k); }
  function setBusy() { ['#aiBtn', '#renderBtn', '#fillerBtn', '#clearBtn'].forEach((s) => ($(s).disabled = P.busy)); $('#silToggle').disabled = P.busy; }

  document.querySelectorAll('[data-view]').forEach((b) => (b.onclick = () => { G.view = b.dataset.view; saveAll(); renderSegs(); seekSrc(P.src); }));
  document.querySelectorAll('[data-fmt]').forEach((b) => (b.onclick = () => { G.fmt = b.dataset.fmt; saveAll(); renderSegs(); applyFmt(); }));
  document.querySelectorAll('[data-tool]').forEach((b) => (b.onclick = () => { P.tool = b.dataset.tool; renderSegs(); }));
  $('#play').onclick = () => setPlaying(!P.playing);
  $('#bigPlay').onclick = () => setPlaying(true);
  cv.addEventListener('click', () => setPlaying(!P.playing));
  $('#scrub').addEventListener('input', (e) => { const total = G.view === 'edit' ? editedDur() : TR.D; const v = (+e.target.value / 1000) * total; seekSrc(G.view === 'edit' ? editToSrc(v) : v); });
  $('#silToggle').addEventListener('change', (e) => { if (P.busy) return; E.sil = e.target.checked; edited(); });
  $('#fillerBtn').onclick = () => { if (P.busy) return; TR.words.filter((w) => w.filler).forEach((w) => E.cuts.add(w.i)); edited(); };
  $('#clearBtn').onclick = () => { if (P.busy) return; E.cuts.clear(); E.hi.clear(); E.sil = false; E.ai = false; E.hook = ''; E.rendered = false; $('#hookIn').value = ''; renderAiStatic(); edited(); };
  $('#hookIn').addEventListener('input', (e) => { E.hook = e.target.value; saveAll(); P.dirty = true; });
  $('#aiBtn').onclick = runAI;
  $('#renderBtn').onclick = runRender;
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !/INPUT|TEXTAREA|BUTTON|SELECT/.test(document.activeElement.tagName)) { e.preventDefault(); setPlaying(!P.playing); }
    if (e.key === 'Escape' && !$('#renderModal').hidden && !P.busy) $('#renderModal').hidden = true;
  });
  $('#reset').onclick = () => { Object.keys(localStorage).filter((k) => k.startsWith(PFX)).forEach((k) => localStorage.removeItem(k)); toast(t('reset_ok')); setTimeout(() => location.reload(), 300); };
  document.querySelectorAll('[data-lang]').forEach((b) => (b.onclick = () => {
    if (P.busy) return toast(t('busy'));
    if (b.dataset.lang === lang) return;
    setPlaying(false); lang = b.dataset.lang; const u = new URL(location.href);
    if (lang === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang');
    history.replaceState(null, '', u); TR = parse(lang); E = loadE(); P.src = 0; P.nowWord = -1; init();
  }));

  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2600); }

  function init() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-t]').forEach((el) => { const v = t(el.dataset.t); if (typeof v === 'string') el.textContent = v; });
    document.querySelectorAll('[data-lang]').forEach((b) => b.classList.toggle('on', b.dataset.lang === lang));
    $('#renderBtn').textContent = t('render'); $('#hookIn').placeholder = t('hookPh'); $('#hookIn').value = E.hook;
    $('#play').innerHTML = ICON_PLAY;
    computeKeep(); renderTranscript(); renderStats(); renderStyles(); renderSegs(); renderAiStatic(); renderRenders(); renderStatus(); applyFmt(); setBusy();
    const fh = TR.words.find((w) => w.hi); seekSrc(fh.t0 + 0.15);
  }
  new ResizeObserver(() => { drawWave(); updateUI(); }).observe($('#timeline'));
  init();
  if (document.fonts) Promise.all(['700 40px Grotesk', '600 40px InterV', 'italic 600 40px InterV'].map((f) => document.fonts.load(f))).then(() => { P.dirty = true; }, () => {});
  requestAnimationFrame(tick);
})();
