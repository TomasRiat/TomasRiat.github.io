/* Centro Brío · Gestión de socios — demo recreada (datos de ejemplo) */
(() => {
'use strict';
const P = 'demo-gestion-escritorio-';
const params = new URLSearchParams(location.search);
let L = params.get('lang') === 'en' ? 'en' : 'es';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ───────── textos ───────── */
const T = {
es: {
  reset: 'Reiniciar demo', stamp: 'Demo recreada · datos de ejemplo', winTitle: 'Centro Brío — Gestión de socios', logoSub: 'Gimnasio · gestión', mode: 'Modo oscuro · Windows',
  nav_socios: 'Socios', nav_avisos: 'Avisos', nav_rutinas: 'Rutinas', nav_fuerza: 'Dinamometría', nav_imprimir: 'Imprimir tarjeta', nav_importar: 'Importar Excel', nav_backups: 'Backups',
  st_db: 'Base local:', st_n: (n) => `${n} socios`, st_off: 'Sin conexión · funciona offline', st_bk: (s) => `Último backup: ${s}`, today: 'hoy', yesterday: 'ayer',
  winMin: 'Es una demo web: la ventana no se minimiza.', winClose: 'En la PC del gimnasio, al cerrar se hace el backup del día.',
  s_title: 'Socios', s_sub: (n) => `${n} socios en la base local`, search_ph: 'Buscar por nombre, apellido o N°…',
  f_all: 'Todos', f_al: 'Con avisos', f_imp: 'Importados', count: (a, b) => `${a} de ${b} socios`, new: 'Nuevo socio', no_res: 'Sin resultados. Probá con el apellido o el N°.',
  tab_datos: 'Datos personales', tab_salud: 'Salud', tab_med: 'Medición', tab_fz: 'Fuerza', tab_hist: 'Historial', tab_rt: 'Rutinas',
  edit: 'Editar', save: 'Guardar', cancel: 'Cancelar', back: 'Volver', print: 'Imprimir tarjeta', close: 'Cerrar',
  l_n: 'Nombre', l_a: 'Apellido', l_nac: 'Fecha de nacimiento', l_sx: 'Sexo', l_alta: 'Fecha de alta', l_alt: 'Altura (cm)', l_cond: 'Condición física', l_tipo: 'Tipo de rutina', l_via: '¿Cómo llegaste?', l_obj: 'Objetivo',
  years: (n) => `${n} años`, date_hint: 'Tipeá 03061985 y se formatea solo', req: 'Completá nombre, apellido y fechas válidas (dd/mm/aaaa).',
  saved: 'Socio guardado', created: (n) => `Socio N° ${n} creado`, edit_hint: 'Hacé clic en Editar para modificar los datos.', editing: 'Editando · los cambios se guardan en brio.db', newTitle: 'Nuevo socio',
  p_cert_bad: (d) => `Certificado vencido hace ${d} días`, p_cert_soon: (d) => d === 0 ? 'Certificado vence hoy' : `Certificado vence en ${d} días`, p_cert_ok: 'Certificado al día', p_cert_none: 'Sin certificado',
  p_plan_old: (d) => `Plan de hace ${d} días`, p_plan_none: 'Sin plan', p_imp: 'Importado de Excel', since: 'Socio desde',
  l_cert: 'Vence el certificado médico', l_les: 'Lesiones / patologías', l_obs: 'Observaciones', renew: 'Renovar 1 año', renewed: (s) => `Certificado renovado hasta el ${s}`, health_saved: 'Ficha de salud guardada', none: 'Ninguna',
  m_w: 'Peso actual', m_bmi: 'IMC', m_var: 'Desde el alta', m_f: 'Grasa corporal', th_date: 'Fecha', th_w: 'Peso (kg)', th_fat: '% grasa', add_med: 'Agregar medición', med_added: 'Medición agregada', w_series: 'Peso', bad_num: 'Revisá los valores', no_meds: 'Sin mediciones todavía.',
  fz_r: 'Derecha', fz_l: 'Izquierda', fz_last: 'Última evaluación', fz_prog: 'Progreso mano derecha', fz_asym: 'Asimetría', open_fz: 'Abrir dinamometría', fz_add: 'Registrar evaluación', fz_added: 'Evaluación registrada', asym_flag: 'Asimetría > 10 %', th_diff: 'Diferencia', fz_one: 'Registrá otra evaluación para ver la evolución.', no_fz: 'Sin evaluaciones todavía.',
  h_alta: 'Alta como socio', h_re: 'Reingreso', h_plan: (n) => `Plan N° ${n} armado`, h_med: (s) => `Medición: ${s} kg`, h_fz: (d, i) => `Dinamometría: D ${d} · I ${i} kg`, h_imp: 'Importado desde la planilla Excel', reing: 'Registrar reingreso', reing_ok: 'Reingreso registrado',
  plan_n: (n) => `Plan N° ${n}`, exs: (n) => `${n} ejercicios`, open_rt: 'Abrir en el editor', no_plans: 'Todavía no tiene planes.',
  a_title: 'Avisos', a_sub: 'Se calculan al abrir la app, sin conexión', a_exp: 'Certificados vencidos', a_soon: 'Vencen en 30 días', a_old: 'Planes de más de 60 días', a_none: 'Nada pendiente', open: 'Abrir', renew_s: 'Renovar', newplan: 'Nuevo plan',
  a_exp_l: (s, d) => `Venció el ${s} · hace ${d} días`, a_soon_l: (s, d) => `Vence el ${s} · en ${d} días`, a_old_l: (n, d) => `Plan N° ${n} · hace ${d} días`, a_noplan: 'Todavía sin plan',
  r_title: 'Rutinas', r_sub: 'Planes numerados de 10 ejercicios por socio', l_member: 'Socio', th_ex: 'Ejercicio', th_rep: 'Rep', th_ser: 'Ser', th_kg: 'Pesos',
  dup: 'Duplicar plan', save_plan: 'Guardar plan', unsaved: 'Cambios sin guardar', plan_saved: (n) => `Plan N° ${n} guardado`, plan_new: (n) => `Plan N° ${n} creado`, plan_dup: (a, b) => `Plan N° ${a} duplicado como N° ${b}`,
  lib: 'Ejercicios A–Z', lib_hint: 'Clic para cargarlo en la próxima fila libre', lib_full: 'Las 10 filas ya están completas', ex_ph: 'Escribí y elegí…', autosaved: 'Se guardaron los cambios del plan anterior', rt_empty: 'Este socio todavía no tiene planes. Creá el primero.',
  fzv_title: 'Dinamometría', fzv_sub: 'Fuerza de agarre por lado · se resaltan asimetrías mayores al 10 %',
  pr_title: 'Imprimir tarjeta', pr_sub: 'Medio A4 apaisado, en el formato de siempre', pr_plan: 'Plan', pr_blank: 'Agregar al lado una tarjeta en blanco', pr_printer: 'Impresora',
  p1: 'Impresora del mostrador (USB)', p2: 'Guardar como PDF', pr_go: 'Imprimir', pr_sending: 'Enviando a la impresora…', pr_done: (s) => `Tarjeta enviada a «${s}»`, pr_pdf: 'PDF guardado en Documentos\\CentroBrio', pr_note: 'Vista previa a escala · se imprime en blanco y negro',
  c_name: 'NOMBRE', c_sur: 'APELLIDO', c_date: 'FECHA', c_num: 'N°', c_ex: 'EJERCICIOS', c_rep: 'REP', c_ser: 'SER', c_kg: 'PESOS', c_foot: 'Centro Brío · completar pesos a mano', pr_noplan: 'Sin plan: se imprime la tarjeta vacía',
  i_title: 'Importar desde Excel', i_sub: 'Migración de la planilla con macros (.xlsm) a la base local', i_s1: 'Archivo', i_s2: 'Hoja', i_s3: 'Revisión', i_s4: 'Importación',
  i_drop: 'Arrastrá la planilla acá o elegí un archivo', i_drop2: 'Acepta .xlsm y .xlsx · el archivo original no se modifica', i_sample: 'Usar la planilla de ejemplo', i_fname: 'Socios gimnasio 2019-2026.xlsm', i_fmeta: 'Libro con macros · 4 hojas · 1,3 MB',
  i_choose: 'Elegir archivo…', i_choose_t: 'En la demo se usa la planilla de ejemplo', i_next: 'Siguiente', i_prev: 'Atrás', i_sheets: 'Hojas del libro', i_detected: 'Se detectó la hoja «BaseDatos» por sus encabezados.',
  sh_menu: 'menú', sh_rows: (n) => `${n} filas`, sh_vba: 'VBA', sh_list: 'listas', i_raw: 'Así viene la planilla', i_more: (n) => `… y ${n} filas más`, i_conv: 'Cómo se convierte',
  i_rows: 'Filas', i_new: 'Socios nuevos', i_dup: 'Duplicados', i_warn: 'Con aviso',
  w_dup: (r, n, nm) => `Fila ${r}: ${nm} ya está en la base (N° ${n}) → se omite.`, w_noa: (r) => `Fila ${r}: sin apellido → se importa y queda para revisar.`, w_date: (r, v) => `Fila ${r}: fecha «${v}» inválida → queda vacía.`,
  w_info: 'Las mediciones del Excel no tienen fecha: se fechan cada 60 días hacia atrás.', w_all: 'Todos los socios de esta planilla ya están en la base: no se duplica nada.',
  i_bk: 'Hacer un backup antes de importar', i_run: 'Importar socios', i_running: 'Importando…', i_done: 'Importación terminada',
  r_mem: 'socios', r_med: 'mediciones', r_fz: 'evaluaciones de fuerza', r_rt: 'planes', i_see: 'Ver socios importados', i_again: 'Volver a empezar',
  lg_bk: (s) => `Backup previo: ${s}`, lg_open: 'Abriendo «BaseDatos» en solo lectura…', lg_row: (r, nm) => `Fila ${r} · ${nm} ✓`, lg_skip: (r) => `Fila ${r} · duplicado, se omite`, lg_end: 'Transacción confirmada en brio.db',
  cv_serial: 'Fecha serial de Excel', cv_hist: 'Historial separado por « | »', cv_rt: 'Rutina en una sola celda', cv_n: (n) => `${n} mediciones`, cv_e: (n) => `${n} ejercicios → Plan N° 1`, cv_fz: (n) => `${n} evaluaciones`,
  b_title: 'Backups', b_sub: 'Uno automático por día · se guardan los últimos 14', b_now: 'Crear backup ahora', th_file: 'Archivo', th_when: 'Fecha y hora', th_size: 'Tamaño', th_type: 'Tipo', th_mem: 'Socios',
  auto: 'Automático', manual: 'Manual', pre: 'Antes de restaurar', preimp: 'Antes de importar', restore: 'Restaurar', b_folder: 'Carpeta', b_used: (n) => `${n} de 14 lugares usados`, b_rot: 'Cuando hay 14, el más viejo se borra solo.',
  b_made: (s) => `Backup creado: ${s}`, b_rotated: (s) => `Se borró el más viejo (${s}) para mantener 14`, rs_title: 'Restaurar backup', rs_q: (s, n) => `Vas a reemplazar la base actual por la del ${s} (${n} socios).`,
  rs_safe: 'Antes se guarda una copia de la base actual, por las dudas.', rs_ok: (s) => `Base restaurada al ${s}`, b_info: 'Cómo funciona',
  b_i1: 'Al abrir la app se copia brio.db a la carpeta de backups, una vez por día.', b_i2: 'Antes de importar o restaurar se hace una copia extra.', b_i3: 'Todo queda en la PC: no hace falta internet.',
  confirm_reset: 'Se borran los cambios y vuelve la base de ejemplo.', reset_ok: 'Demo reiniciada',
},
en: {
  reset: 'Reset demo', stamp: 'Recreated demo · sample data', winTitle: 'Centro Brío — Member management', logoSub: 'Gym · management', mode: 'Dark mode · Windows',
  nav_socios: 'Members', nav_avisos: 'Alerts', nav_rutinas: 'Routines', nav_fuerza: 'Dynamometry', nav_imprimir: 'Print card', nav_importar: 'Import Excel', nav_backups: 'Backups',
  st_db: 'Local database:', st_n: (n) => `${n} members`, st_off: 'No connection · works offline', st_bk: (s) => `Last backup: ${s}`, today: 'today', yesterday: 'yesterday',
  winMin: 'This is a web demo: the window can’t be minimized.', winClose: 'On the gym PC, closing the app runs the daily backup.',
  s_title: 'Members', s_sub: (n) => `${n} members in the local database`, search_ph: 'Search by name, surname or No.…',
  f_all: 'All', f_al: 'With alerts', f_imp: 'Imported', count: (a, b) => `${a} of ${b} members`, new: 'New member', no_res: 'No results. Try the surname or the number.',
  tab_datos: 'Personal data', tab_salud: 'Health', tab_med: 'Measurements', tab_fz: 'Strength', tab_hist: 'History', tab_rt: 'Routines',
  edit: 'Edit', save: 'Save', cancel: 'Cancel', back: 'Back', print: 'Print card', close: 'Close',
  l_n: 'First name', l_a: 'Surname', l_nac: 'Date of birth', l_sx: 'Sex', l_alta: 'Join date', l_alt: 'Height (cm)', l_cond: 'Fitness level', l_tipo: 'Routine type', l_via: 'How did you find us?', l_obj: 'Goal',
  years: (n) => `${n} years old`, date_hint: 'Type 03061985 and it formats itself', req: 'Fill in first name, surname and valid dates (dd/mm/yyyy).',
  saved: 'Member saved', created: (n) => `Member No. ${n} created`, edit_hint: 'Click Edit to change the details.', editing: 'Editing · changes are saved to brio.db', newTitle: 'New member',
  p_cert_bad: (d) => `Certificate expired ${d} days ago`, p_cert_soon: (d) => d === 0 ? 'Certificate expires today' : `Certificate expires in ${d} days`, p_cert_ok: 'Certificate up to date', p_cert_none: 'No certificate',
  p_plan_old: (d) => `Plan is ${d} days old`, p_plan_none: 'No plan', p_imp: 'Imported from Excel', since: 'Member since',
  l_cert: 'Medical certificate expires', l_les: 'Injuries / conditions', l_obs: 'Notes', renew: 'Renew 1 year', renewed: (s) => `Certificate renewed until ${s}`, health_saved: 'Health record saved', none: 'None',
  m_w: 'Current weight', m_bmi: 'BMI', m_var: 'Since joining', m_f: 'Body fat', th_date: 'Date', th_w: 'Weight (kg)', th_fat: '% fat', add_med: 'Add measurement', med_added: 'Measurement added', w_series: 'Weight', bad_num: 'Check the values', no_meds: 'No measurements yet.',
  fz_r: 'Right', fz_l: 'Left', fz_last: 'Latest test', fz_prog: 'Right hand progress', fz_asym: 'Asymmetry', open_fz: 'Open dynamometry', fz_add: 'Record test', fz_added: 'Test recorded', asym_flag: 'Asymmetry > 10%', th_diff: 'Difference', fz_one: 'Record another test to see progress.', no_fz: 'No tests yet.',
  h_alta: 'Joined the gym', h_re: 'Rejoined', h_plan: (n) => `Plan No. ${n} created`, h_med: (s) => `Measurement: ${s} kg`, h_fz: (d, i) => `Dynamometry: R ${d} · L ${i} kg`, h_imp: 'Imported from the Excel spreadsheet', reing: 'Record rejoin', reing_ok: 'Rejoin recorded',
  plan_n: (n) => `Plan No. ${n}`, exs: (n) => `${n} exercises`, open_rt: 'Open in editor', no_plans: 'No plans yet.',
  a_title: 'Alerts', a_sub: 'Calculated when the app opens, offline', a_exp: 'Expired certificates', a_soon: 'Expiring within 30 days', a_old: 'Plans older than 60 days', a_none: 'Nothing pending', open: 'Open', renew_s: 'Renew', newplan: 'New plan',
  a_exp_l: (s, d) => `Expired ${s} · ${d} days ago`, a_soon_l: (s, d) => `Expires ${s} · in ${d} days`, a_old_l: (n, d) => `Plan No. ${n} · ${d} days ago`, a_noplan: 'No plan yet',
  r_title: 'Routines', r_sub: 'Numbered 10-exercise plans per member', l_member: 'Member', th_ex: 'Exercise', th_rep: 'Reps', th_ser: 'Sets', th_kg: 'Weight',
  dup: 'Duplicate plan', save_plan: 'Save plan', unsaved: 'Unsaved changes', plan_saved: (n) => `Plan No. ${n} saved`, plan_new: (n) => `Plan No. ${n} created`, plan_dup: (a, b) => `Plan No. ${a} duplicated as No. ${b}`,
  lib: 'Exercises A–Z', lib_hint: 'Click to fill the next empty row', lib_full: 'All 10 rows are already filled', ex_ph: 'Type and pick…', autosaved: 'Changes to the previous plan were saved', rt_empty: 'This member has no plans yet. Create the first one.',
  fzv_title: 'Dynamometry', fzv_sub: 'Grip strength per side · asymmetries over 10% are highlighted',
  pr_title: 'Print card', pr_sub: 'Half A4 landscape, in the usual format', pr_plan: 'Plan', pr_blank: 'Add a blank card next to it', pr_printer: 'Printer',
  p1: 'Front desk printer (USB)', p2: 'Save as PDF', pr_go: 'Print', pr_sending: 'Sending to the printer…', pr_done: (s) => `Card sent to “${s}”`, pr_pdf: 'PDF saved to Documents\\CentroBrio', pr_note: 'Scaled preview · prints in black and white',
  c_name: 'NAME', c_sur: 'SURNAME', c_date: 'DATE', c_num: 'No.', c_ex: 'EXERCISES', c_rep: 'REPS', c_ser: 'SETS', c_kg: 'WEIGHT', c_foot: 'Centro Brío · fill in weights by hand', pr_noplan: 'No plan: an empty card is printed',
  i_title: 'Import from Excel', i_sub: 'Migrating the macro spreadsheet (.xlsm) to the local database', i_s1: 'File', i_s2: 'Sheet', i_s3: 'Review', i_s4: 'Import',
  i_drop: 'Drag the spreadsheet here or choose a file', i_drop2: 'Accepts .xlsm and .xlsx · the original file is never modified', i_sample: 'Use the sample spreadsheet', i_fname: 'Gym members 2019-2026.xlsm', i_fmeta: 'Macro-enabled workbook · 4 sheets · 1.3 MB',
  i_choose: 'Choose file…', i_choose_t: 'The demo uses the sample spreadsheet', i_next: 'Next', i_prev: 'Back', i_sheets: 'Workbook sheets', i_detected: 'The “BaseDatos” sheet was detected from its headers.',
  sh_menu: 'menu', sh_rows: (n) => `${n} rows`, sh_vba: 'VBA', sh_list: 'lists', i_raw: 'What the spreadsheet looks like', i_more: (n) => `… and ${n} more rows`, i_conv: 'How it is converted',
  i_rows: 'Rows', i_new: 'New members', i_dup: 'Duplicates', i_warn: 'With warnings',
  w_dup: (r, n, nm) => `Row ${r}: ${nm} is already in the database (No. ${n}) → skipped.`, w_noa: (r) => `Row ${r}: no surname → imported and flagged for review.`, w_date: (r, v) => `Row ${r}: invalid date “${v}” → left empty.`,
  w_info: 'Excel measurements have no dates: they are dated every 60 days going back.', w_all: 'Every member in this spreadsheet is already in the database: nothing will be duplicated.',
  i_bk: 'Back up before importing', i_run: 'Import members', i_running: 'Importing…', i_done: 'Import finished',
  r_mem: 'members', r_med: 'measurements', r_fz: 'strength tests', r_rt: 'plans', i_see: 'View imported members', i_again: 'Start over',
  lg_bk: (s) => `Backup first: ${s}`, lg_open: 'Opening “BaseDatos” read-only…', lg_row: (r, nm) => `Row ${r} · ${nm} ✓`, lg_skip: (r) => `Row ${r} · duplicate, skipped`, lg_end: 'Transaction committed to brio.db',
  cv_serial: 'Excel serial date', cv_hist: 'History separated by “ | ”', cv_rt: 'Routine in a single cell', cv_n: (n) => `${n} measurements`, cv_e: (n) => `${n} exercises → Plan No. 1`, cv_fz: (n) => `${n} tests`,
  b_title: 'Backups', b_sub: 'One automatic backup per day · the last 14 are kept', b_now: 'Back up now', th_file: 'File', th_when: 'Date and time', th_size: 'Size', th_type: 'Type', th_mem: 'Members',
  auto: 'Automatic', manual: 'Manual', pre: 'Before restore', preimp: 'Before import', restore: 'Restore', b_folder: 'Folder', b_used: (n) => `${n} of 14 slots used`, b_rot: 'When there are 14, the oldest is deleted automatically.',
  b_made: (s) => `Backup created: ${s}`, b_rotated: (s) => `The oldest one (${s}) was deleted to keep 14`, rs_title: 'Restore backup', rs_q: (s, n) => `You are about to replace the current database with the one from ${s} (${n} members).`,
  rs_safe: 'A copy of the current database is saved first, just in case.', rs_ok: (s) => `Database restored to ${s}`, b_info: 'How it works',
  b_i1: 'When the app opens, brio.db is copied to the backups folder once a day.', b_i2: 'An extra copy is made before importing or restoring.', b_i3: 'Everything stays on the PC: no internet needed.',
  confirm_reset: 'Your changes are cleared and the sample database comes back.', reset_ok: 'Demo reset',
},
};
const t = (k, ...a) => { const v = T[L][k] ?? T.es[k] ?? k; return typeof v === 'function' ? v(...a) : v; };
const tx = (v) => (v && typeof v === 'object' ? v[L] : v || '');
const nf = (x, d = 1) => (x == null || x === '' ? '—' : Number(x).toLocaleString(L === 'en' ? 'en-US' : 'es-AR', { minimumFractionDigits: 0, maximumFractionDigits: d }));
const parseNum = (s) => { s = String(s ?? '').trim(); if (!s) return NaN; if (L === 'en') s = s.replace(/,/g, ''); else s = s.replace(/\./g, '').replace(',', '.'); return Number(s); };

const DICT = {
  sx: { F: ['Femenino', 'Female'], M: ['Masculino', 'Male'], X: ['Otro', 'Other'] },
  cond: { sed: ['Sedentario', 'Sedentary'], mod: ['Moderado', 'Moderate'], bueno: ['Bueno', 'Good'], dep: ['Deportista', 'Athlete'] },
  tipo: { salud: ['Salud', 'Health'], fit: ['Fitness', 'Fitness'] },
  via: { redes: ['Redes', 'Social media'], reco: ['Recomendación', 'Referral'], cartel: ['Cartel', 'Street sign'], otros: ['Otros', 'Other'] },
  obj: { baja: ['Bajar de peso', 'Lose weight'], ton: ['Tonificar', 'Tone up'], fza: ['Ganar fuerza', 'Build strength'], salud: ['Salud y movilidad', 'Health and mobility'], rehab: ['Rehabilitación', 'Rehab'], dep: ['Rendimiento deportivo', 'Sports performance'] },
};
const dk = (g, k) => (DICT[g][k] ? DICT[g][k][L === 'en' ? 1 : 0] : k || '—');
const LES = {
  rodilla: { es: 'Cirugía de ligamento cruzado, rodilla derecha (2023)', en: 'ACL surgery, right knee (2023)' },
  lumbar: { es: 'Lumbalgia crónica: evitar carga axial pesada', en: 'Chronic low back pain: avoid heavy axial loading' },
  hombro: { es: 'Tendinitis en hombro izquierdo', en: 'Left shoulder tendinitis' },
  hta: { es: 'Hipertensión controlada con medicación', en: 'Hypertension, controlled with medication' },
  muneca: { es: 'Fractura de muñeca izquierda (2025), en recuperación', en: 'Left wrist fracture (2025), recovering' },
};

/* ───────── ejercicios ───────── */
const EX = {
  cinta: ['Cinta (caminata)', 'Treadmill walk'], bici: ['Bicicleta fija', 'Stationary bike'], eliptico: ['Elíptico', 'Elliptical'], remoerg: ['Remo ergómetro', 'Rowing machine'],
  sentadilla: ['Sentadilla', 'Squat'], prensa: ['Prensa 45°', '45° leg press'], sillon: ['Sillón de cuádriceps', 'Leg extension'], camilla: ['Camilla femoral', 'Lying leg curl'],
  estocada: ['Estocadas', 'Lunges'], pmuerto: ['Peso muerto rumano', 'Romanian deadlift'], hip: ['Hip thrust', 'Hip thrust'], gemelos: ['Gemelos de pie', 'Standing calf raise'],
  banca: ['Press de banca', 'Bench press'], inclinado: ['Press inclinado con mancuernas', 'Incline dumbbell press'], aperturas: ['Aperturas', 'Dumbbell flyes'], fondos: ['Fondos en paralelas', 'Parallel bar dips'],
  dominadas: ['Dominadas asistidas', 'Assisted pull-ups'], polea: ['Polea al pecho', 'Lat pulldown'], remobajo: ['Remo bajo', 'Seated cable row'], serrucho: ['Remo serrucho', 'One-arm dumbbell row'],
  militar: ['Press militar', 'Overhead press'], vuelos: ['Vuelos laterales', 'Lateral raises'], facepull: ['Face pull', 'Face pull'], biceps: ['Curl de bíceps', 'Biceps curl'],
  martillo: ['Curl martillo', 'Hammer curl'], triceps: ['Tríceps en polea', 'Triceps pushdown'], frances: ['Press francés', 'Skull crushers'], plancha: ['Plancha', 'Plank'],
  crunch: ['Abdominales crunch', 'Crunches'], bicho: ['Bicho muerto', 'Dead bug'], movilidad: ['Movilidad de cadera', 'Hip mobility'], banda: ['Rotación externa con banda', 'Band external rotation'],
};
const exName = (k) => (EX[k] ? EX[k][L === 'en' ? 1 : 0] : k || '');
const exKey = (name) => { const n = String(name || '').trim().toLowerCase(); if (!n) return ''; for (const k in EX) if (EX[k][0].toLowerCase() === n || EX[k][1].toLowerCase() === n) return k; return String(name).trim(); };
const TPL = {
  salud: [['cinta', "10'", '1', ''], ['bici', "10'", '1', ''], ['prensa', '12', '3', 40], ['polea', '12', '3', 20], ['remobajo', '12', '3', 20], ['vuelos', '12', '3', 3], ['sillon', '15', '3', 15], ['camilla', '15', '3', 15], ['plancha', "30''", '3', ''], ['movilidad', '10', '2', '']],
  fa: [['bici', "8'", '1', ''], ['sentadilla', '10', '4', 40], ['banca', '10', '4', 30], ['polea', '10', '4', 35], ['estocada', '12', '3', 8], ['militar', '10', '3', 20], ['hip', '12', '3', 50], ['biceps', '12', '3', 10], ['triceps', '12', '3', 15], ['crunch', '20', '3', '']],
  fb: [['eliptico', "10'", '1', ''], ['pmuerto', '10', '4', 40], ['inclinado', '10', '3', 14], ['serrucho', '10', '3', 16], ['prensa', '12', '4', 80], ['aperturas', '12', '3', 8], ['facepull', '15', '3', 12], ['martillo', '12', '3', 10], ['frances', '12', '3', 12], ['bicho', '12', '3', '']],
  dep: [['remoerg', "8'", '1', ''], ['sentadilla', '6', '5', 70], ['banca', '6', '5', 55], ['dominadas', '8', '4', ''], ['pmuerto', '6', '4', 80], ['militar', '8', '4', 35], ['hip', '8', '4', 90], ['fondos', '10', '3', ''], ['gemelos', '15', '4', 40], ['plancha', "45''", '3', '']],
};

/* ───────── fechas ───────── */
const DAY = 864e5;
const T0 = (() => { const d = new Date(); d.setHours(12, 0, 0, 0); return d; })();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const rel = (n) => iso(new Date(T0.getTime() + n * DAY));
const pd = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d, 12); };
const dd = (s) => Math.round((pd(s) - T0) / DAY);
const dmy = (s) => (s ? `${s.slice(8, 10)}/${s.slice(5, 7)}/${s.slice(0, 4)}` : '—');
const short = (s) => (s ? `${s.slice(8, 10)}/${s.slice(5, 7)}` : '');
const parseDmy = (v) => { const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(String(v || '').trim()); if (!m) return null; const d = +m[1], mo = +m[2], y = +m[3]; const dt = new Date(y, mo - 1, d, 12); if (dt.getMonth() !== mo - 1 || dt.getDate() !== d || y < 1900 || y > 2100) return null; return iso(dt); };
const age = (s) => { if (!s) return null; const b = pd(s); let a = T0.getFullYear() - b.getFullYear(); const m = T0.getMonth() - b.getMonth(); if (m < 0 || (m === 0 && T0.getDate() < b.getDate())) a--; return a; };
const autoDate = (v) => { const d = v.replace(/\D/g, '').slice(0, 8); if (d.length > 4) return `${d.slice(0, 2)}/${d.slice(2, 4)}/${d.slice(4)}`; if (d.length > 2) return `${d.slice(0, 2)}/${d.slice(2)}`; return d; };
const serialOf = (s) => { const [y, m, d] = s.split('-').map(Number); return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(1899, 11, 30)) / DAY); };
const fromSerial = (n) => { const d = new Date(Date.UTC(1899, 11, 30) + n * DAY); return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`; };
const nowHM = () => { const d = new Date(); return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`; };

/* ───────── datos de ejemplo ───────── */
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
const r05 = (x) => Math.round(x * 2) / 2;
const r25 = (x) => Math.round(x / 2.5) * 2.5;
const HUES = ['#34d399', '#60a5fa', '#f5b84b', '#f472b6', '#a78bfa', '#fb923c', '#2dd4bf', '#facc15', '#93c5fd', '#fca5a5'];
// n, a, sexo, edad, días desde el alta, condición, tipo, vía, objetivo, lesión, vto. certificado (días), último plan (días atrás), planes, plantilla, altura
const SEED = [
  ['Valentina', 'Ríos', 'F', 29, 620, 'mod', 'fit', 'redes', 'ton', '', 210, 12, 3, 'fa', 165],
  ['Joaquín', 'Paz', 'M', 34, 410, 'bueno', 'fit', 'reco', 'fza', '', 150, 20, 3, 'fb', 178],
  ['Camila', 'Ortega', 'F', 24, 300, 'mod', 'fit', 'redes', 'baja', '', 95, 33, 2, 'fa', 160],
  ['Bruno', 'Medina', 'M', 41, 900, 'bueno', 'fit', 'cartel', 'fza', 'lumbar', 260, 8, 4, 'fb', 182],
  ['Florencia', 'Luna', 'F', 37, 520, 'sed', 'salud', 'reco', 'salud', '', 180, 41, 3, 'salud', 163],
  ['Matías', 'Herrera', 'M', 27, 760, 'dep', 'fit', 'redes', 'dep', 'rodilla', 300, 15, 4, 'dep', 180],
  ['Agustina', 'Molina', 'F', 31, 350, 'mod', 'fit', 'redes', 'ton', '', 120, 26, 2, 'fa', 168],
  ['Facundo', 'Castro', 'M', 45, 1100, 'mod', 'salud', 'otros', 'salud', 'hta', 70, 74, 4, 'salud', 175],
  ['Julieta', 'Navarro', 'F', 22, 200, 'bueno', 'fit', 'redes', 'ton', '', 5, 18, 2, 'fa', 158],
  ['Lautaro', 'Benítez', 'M', 19, 140, 'dep', 'fit', 'redes', 'dep', '', 330, 9, 2, 'dep', 184],
  ['Micaela', 'Romero', 'F', 33, 480, 'mod', 'fit', 'reco', 'baja', '', 240, 37, 3, 'fb', 166],
  ['Santiago', 'Vera', 'M', 38, 690, 'bueno', 'fit', 'cartel', 'fza', 'hombro', -3, 22, 3, 'fb', 177],
  ['Rocío', 'Domínguez', 'F', 44, 820, 'sed', 'salud', 'reco', 'salud', 'lumbar', 150, 66, 3, 'salud', 161],
  ['Franco', 'Ibarra', 'M', 30, 260, 'bueno', 'fit', 'redes', 'fza', '', 200, 14, 2, 'fa', 179],
  ['Carolina', 'Méndez', 'F', 36, 590, 'mod', 'fit', 'otros', 'ton', 'muneca', 170, 28, 3, 'fa', 164],
  ['Gonzalo', 'Acosta', 'M', 52, 1000, 'mod', 'salud', 'reco', 'salud', 'hta', 12, 45, 4, 'salud', 172],
  ['Paula', 'Sánchez', 'F', 28, 230, 'bueno', 'fit', 'redes', 'baja', '', 21, 30, 2, 'fb', 167],
  ['Ezequiel', 'Godoy', 'M', 35, 450, 'mod', 'fit', 'cartel', 'baja', '', -12, 40, 3, 'fa', 176],
  ['Natalia', 'Quiroga', 'F', 40, 700, 'mod', 'salud', 'reco', 'rehab', 'rodilla', 110, 61, 3, 'salud', 162],
  ['Ramiro', 'Peralta', 'M', 48, 1250, 'sed', 'salud', 'otros', 'salud', 'lumbar', 90, 120, 4, 'salud', 174],
  ['Sofía', 'Cabrera', 'F', 21, 10, 'sed', 'fit', 'redes', 'ton', '', 355, 6, 1, 'fa', 159],
  ['Diego', 'Ferreyra', 'M', 33, 380, 'bueno', 'fit', 'reco', 'fza', '', 28, 19, 2, 'fb', 181],
  ['Marta', 'Villalba', 'F', 63, 1400, 'sed', 'salud', 'reco', 'salud', 'hta', -40, 95, 4, 'salud', 158],
  ['Héctor', 'Correa', 'M', 67, 5, 'sed', 'salud', 'reco', 'rehab', 'hombro', 360, 3, 1, 'salud', 170],
];
const REING = { 1008: [-400], 1013: [-300], 1020: [-700, -200] };
function mkPlan(n, f, tpl, scale) { return { n, f, ej: TPL[tpl].map(([e, r, s, p]) => ({ e, r, s, p: typeof p === 'number' ? r25(p * scale) || p : p })) }; }
function seedMembers() {
  const R = rng(20261215);
  return SEED.map((s, i) => {
    const [n, a, sx, ag, altaAgo, cond, tipo, via, obj, les, certOff, planAgo, nPlans, tpl, alt] = s;
    const id = 1001 + i;
    const nac = rel(-Math.round(ag * 365.25 + 30 + R() * 300));
    const m = { id, n, a, nac, sx, alta: rel(-altaAgo), alt, cond, tipo, via, obj, cert: rel(certOff), les: les ? LES[les] : '', obs: '', med: [], fz: [], planes: [], reing: (REING[id] || []).map(rel), hue: HUES[i % HUES.length] };
    // planes
    const dates = []; for (let k = 0; k < nPlans; k++) { const d = -planAgo - k * 52; if (d >= -altaAgo) dates.unshift(d); }
    const older = ag > 55 ? 0.6 : sx === 'F' ? 0.75 : 1;
    dates.forEach((d, k) => m.planes.push(mkPlan(k + 1, rel(d), tpl, older * (1 + 0.08 * k))));
    // mediciones
    let w = sx === 'F' ? 58 + R() * 14 : 74 + R() * 18, fat = sx === 'F' ? 27 + R() * 6 : 19 + R() * 6;
    const trend = obj === 'baja' ? -0.9 : obj === 'fza' || obj === 'dep' ? 0.35 : -0.25;
    const md = []; for (let d = -altaAgo + 2; d <= -4; d += 60) md.push(d); if (!md.length) md.push(-Math.max(1, altaAgo - 1));
    md.slice(-8).forEach((d) => { m.med.push({ f: rel(d), w: Math.round(w * 10) / 10, fat: Math.round(fat * 10) / 10 }); w += trend + (R() - 0.5) * 0.8; fat += -0.35 + (R() - 0.5) * 0.4; });
    // dinamometría
    let right = sx === 'F' ? 22 + R() * 6 : 36 + R() * 8; if (ag > 60) right -= 6;
    const fd = []; for (let d = -altaAgo + 5; d <= -2; d += 50) fd.push(d); if (!fd.length) fd.push(-Math.max(1, altaAgo - 2));
    fd.slice(-7).forEach((d, k) => {
      let lf = 0.92 + R() * 0.05;
      if (les === 'muneca') lf = 0.74 + k * 0.02;
      if (les === 'hombro' && k === fd.slice(-7).length - 1) lf = 0.87;
      m.fz.push({ f: rel(d), d: r05(right), i: r05(right * lf) });
      right += 0.8 + (R() - 0.35) * 1.1;
    });
    return m;
  });
}
// planilla .xlsm de ejemplo (hoja BaseDatos)
const IMPORT = [
  [1101, 'Andrea', 'Suárez', -12460, -1500, 120, '64,5 | 63 | 62,2', '24 | 25 | 26', '23 | 24 | 25', 'fa', -18],
  [1102, 'Pablo', 'Rinaldi', -15800, -1320, 64, '88 | 86,5 | 85', '41 | 43 | 44', '39 | 41 | 42', 'fb', -25],
  [1103, 'Lorena', 'Giménez', -18300, -1210, -20, '70,2 | 69 | 68,4', '22 | 23', '21 | 22', 'salud', -70],
  [1104, 'Nicolás', 'Ponce', -9900, -980, 210, '77 | 78,5 | 79', '38 | 40 | 42', '37 | 38 | 40', 'dep', -11],
  [1105, 'Verónica', 'Toledo', -16600, -900, 18, '61 | 60,4', '21 | 22', '20 | 21', 'salud', -33],
  [1106, 'Emiliano', 'Ruiz', -11200, -860, 140, '92,4 | 90 | 88,2 | 87', '44 | 45 | 47', '42 | 44 | 45', 'fa', -41],
  [1107, 'Agustina', 'Molina', -11400, -350, 120, '63 | 62,5', '25 | 26', '24 | 25', 'fa', -26],
  [1108, 'Daniela', 'Ojeda', -13700, -780, 75, '58,6 | 58 | 57,1', '23 | 24', '22 | 23', 'fb', -14],
  [1109, 'Cristian', 'Maldonado', -20100, -740, 33, '96 | 94,5 | 93', '40 | 41', '38 | 39', 'salud', -88],
  [1110, 'Silvina', 'Arce', -14900, -700, 260, '67 | 66', '24 | 24,5', '22 | 23', 'fa', -9],
  [1111, 'Brenda', '', -8800, -610, 190, '55,4 | 55', '20 | 21', '19 | 20', 'fa', -21],
  [1112, 'Federico', 'Lucero', -12800, -560, 300, '81 | 80 | 79,5', '42 | 44', '41 | 42', 'fb', -16],
  [1113, 'Mariana', 'Coronel', -17200, -500, 45, '72 | 71 | 70,2', '23 | 24 | 25', '22 | 23 | 23', 'salud', -52],
  [1114, 'Leandro', 'Funes', '31/02/1999', -430, 95, '84 | 83', '43 | 45', '42 | 43', 'dep', -30],
  [1115, 'Gabriela', 'Sosa', -15300, -360, 9, '69 | 68,2', '22 | 23', '21 | 22', 'fb', -63],
  [1116, 'Hernán', 'Blanco', -19400, -300, 150, '90 | 89', '39 | 40', '37 | 38', 'salud', -27],
  [1117, 'Celeste', 'Vázquez', -10300, -240, 220, '60 | 59,2', '23 | 24', '22 | 23', 'fa', -12],
  [1118, 'Iván', 'Montes', -9400, -150, 330, '75,5 | 76', '39 | 41', '38 | 40', 'dep', -7],
];
const dec = (v) => (L === 'en' ? String(v).replace(/,/g, '.') : String(v).replace('.', ','));
const rtCell = (tpl) => TPL[tpl].slice(0, 6).map(([e, r, s, p]) => `${exName(e)} ${s}x${r}${p ? ' ' + dec(p) : ''}`).join(' | ');
const XH = () => (L === 'en' ? ['No.', 'NAME', 'SURNAME', 'BIRTH', 'JOINED', 'CERT_EXP', 'WEIGHTS', 'GRIP_R', 'GRIP_L', 'ROUTINE'] : ['N°', 'NOMBRE', 'APELLIDO', 'F_NAC', 'ALTA', 'VTO_CERT', 'PESOS', 'DINAMO_D', 'DINAMO_I', 'RUTINA']);
const rawRows = () => IMPORT.map(([num, n, a, nac, alta, cert, pesos, dd_, di, tpl, plan]) => ({ num, n, a, nac: typeof nac === 'number' ? serialOf(rel(nac)) : nac, alta: serialOf(rel(alta)), cert: serialOf(rel(cert)), pesos: dec(pesos), dd: dec(dd_), di: dec(di), rt: rtCell(tpl), plan: serialOf(rel(plan)) }));
const splitHist = (s) => String(s).split('|').map((x) => Number(x.trim().replace(',', '.'))).filter((x) => !isNaN(x));
function parseRt(cell) { return cell.split('|').map((x) => { const m = /^(.*?)\s+(\d+)x(\S+)(?:\s+([\d.,]+))?$/.exec(x.trim()); return m ? { e: exKey(m[1]), r: m[3], s: m[2], p: m[4] ? Number(m[4].replace(',', '.')) : '' } : { e: exKey(x), r: '', s: '', p: '' }; }); }

function seedBackups(members) {
  const list = [];
  for (let k = 0; k < 14; k++) {
    const f = rel(-k); const n = members.filter((m) => dd(m.alta) <= -k).length;
    list.push({ id: 'b' + k, f, h: `08:0${(k * 3) % 10}`, kb: 212 + n * 7 - k, tipo: 'auto', n, seed: -k });
  }
  return list;
}
function fresh() { const members = seedMembers(); return { v: 3, members, backups: seedBackups(members), imported: false }; }

/* ───────── estado ───────── */
let S;
try { S = JSON.parse(localStorage.getItem(P + 'state')); } catch (e) { S = null; }
if (!S || S.v !== 3 || !Array.isArray(S.members)) S = fresh();
let saveT = 0;
function save() { clearTimeout(saveT); saveT = setTimeout(() => { try { localStorage.setItem(P + 'state', JSON.stringify(S)); } catch (e) { /* lleno */ } }, 150); }
const U = { view: 'socios', sel: 1015, open: false, tab: 'datos', edit: false, draft: null, filter: 'all', q: '', sg: 0, focusQ: false,
  rt: { mid: 1015, n: null, draft: null, dirty: false }, fzm: 1015, pr: { mid: 1015, n: null, blank: false, printer: 'p1' }, imp: { step: 0 }, freshBk: null, lastView: null };
try { const u = JSON.parse(localStorage.getItem(P + 'ui') || '{}'); if (u.view) U.view = u.view; if (u.sel) U.sel = u.sel; } catch (e) { /* nada */ }
if (typeof U.rt !== 'object' || !U.rt) U.rt = { mid: U.sel || 1015, n: null, draft: null, dirty: false };
const saveUi = () => { try { localStorage.setItem(P + 'ui', JSON.stringify({ view: U.view, sel: U.sel })); } catch (e) { /* nada */ } };

const byId = (id) => S.members.find((m) => m.id === +id);
const full = (m) => `${m.n} ${m.a}`.trim();
const sorted = () => [...S.members].sort((x, y) => (x.a || '~').localeCompare(y.a || '~', 'es') || x.n.localeCompare(y.n, 'es'));
const lastPlan = (m) => m.planes[m.planes.length - 1];
const initials = (m) => ((m.n[0] || '') + (m.a[0] || m.n[1] || '')).toUpperCase();
const avatar = (m, cls = '') => `<span class="avatar ${cls}" style="background:${m.hue}">${esc(initials(m))}</span>`;
function flags(m) {
  const c = m.cert ? dd(m.cert) : null; const lp = lastPlan(m); const pa = lp ? -dd(lp.f) : null;
  return { exp: c != null && c < 0, soon: c != null && c >= 0 && c <= 30, c, old: lp ? pa > 60 : false, pa, noplan: !lp };
}
const alertCount = () => S.members.reduce((s, m) => { const f = flags(m); return s + (f.exp ? 1 : 0) + (f.soon ? 1 : 0) + (f.old ? 1 : 0); }, 0);
const fmtWhen = (f, h) => { const d = dd(f); return (d === 0 ? t('today') : d === -1 ? t('yesterday') : dmy(f)) + ' ' + h; };

/* ───────── íconos ───────── */
const I = {
  socios: '<path d="M8.5 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2 20c.6-3.4 3.2-5.5 6.5-5.5S14.4 16.6 15 20M16 4.6a3.5 3.5 0 0 1 0 6.3M18 14.8c2 .8 3.3 2.6 3.8 5.2"/>',
  avisos: '<path d="M6 17h12l-1.5-2v-4a4.5 4.5 0 0 0-9 0v4L6 17Zm4 2.5a2 2 0 0 0 4 0"/>',
  rutinas: '<path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01"/>',
  fuerza: '<path d="M3 12h4l3-7 4 14 3-7h4"/>',
  imprimir: '<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',
  importar: '<path d="M14 3H6v18h12V7l-4-4Zm0 0v4h4M9 13l3 3 3-3M12 9v7"/>',
  backups: '<ellipse cx="12" cy="5.5" rx="7.5" ry="2.5"/><path d="M4.5 5.5v13c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-13M4.5 12c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>', search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>', back: '<path d="M15 5l-7 7 7 7"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>', save: '<path d="M5 4h11l3 3v13H5zM8 4v5h8V4M8 20v-6h8v6"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4"/>', file: '<path d="M14 3H6v18h12V7l-4-4Zm0 0v4h4"/>', restore: '<path d="M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4"/>',
};
const ic = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;
const VIEWS = ['socios', 'avisos', 'rutinas', 'fuerza', 'imprimir', 'importar', 'backups'];

/* ───────── shell ───────── */
function renderShell() {
  document.documentElement.lang = L;
  document.title = L === 'en' ? 'Centro Brío · Member management · Demo' : 'Centro Brío · Gestión de socios · Demo';
  $$('[data-i]').forEach((el) => { el.textContent = t(el.dataset.i); });
  $('#winTitle').textContent = t('winTitle'); $('#stamp').textContent = t('stamp');
  $$('[data-action="lang"]').forEach((b) => b.classList.toggle('on', b.dataset.lang === L));
  const ac = alertCount();
  $('#nav').innerHTML = VIEWS.map((v) => `<button type="button" data-action="go" data-view="${v}" class="${U.view === v ? 'on' : ''}">${ic(v)}<span>${t('nav_' + v)}</span>${v === 'avisos' && ac ? `<span class="n">${ac}</span>` : ''}</button>`).join('');
  const b = S.backups[0];
  $('#status').innerHTML = `<span><span class="dot ok"></span>${t('st_db')} <b>brio.db</b></span><span>${t('st_n', S.members.length)}</span><span>${t('st_off')}</span><span class="grow">${b ? t('st_bk', fmtWhen(b.f, b.h)) : ''}</span>`;
}
function render() {
  renderShell();
  const v = $('#view'); const changed = U.lastView !== U.view;
  v.innerHTML = ({ socios: vSocios, avisos: vAvisos, rutinas: vRutinas, fuerza: vFuerza, imprimir: vImprimir, importar: vImportar, backups: vBackups }[U.view])();
  if (changed) { v.classList.remove('anim'); void v.offsetWidth; v.classList.add('anim'); $('#main').scrollTop = 0; window.scrollTo(0, 0); }
  U.lastView = U.view; saveUi();
}

/* ───────── gráfico de líneas ───────── */
function lineChart(series, o = {}) {
  const W = o.w || 720, H = o.h || 260, pl = 40, pr = 22, pt = 14, pb = 28;
  const all = series.flatMap((s) => s.pts); if (!all.length) return '';
  const xs = all.map((p) => pd(p.f).getTime()); let x0 = Math.min(...xs), x1 = Math.max(...xs); if (x0 === x1) { x0 -= 15 * DAY; x1 += 15 * DAY; }
  const vs = all.map((p) => p.v); const step = o.step || 5;
  let y0 = Math.floor((Math.min(...vs) - step * 0.6) / step) * step, y1 = Math.ceil((Math.max(...vs) + step * 0.6) / step) * step; if (y0 < 0) y0 = 0;
  const X = (f) => pl + ((pd(f).getTime() - x0) / (x1 - x0)) * (W - pl - pr), Y = (v) => pt + (1 - (v - y0) / (y1 - y0)) * (H - pt - pb);
  let g = '';
  const lines = Math.round((y1 - y0) / step); const st = lines > 6 ? step * 2 : step;
  for (let v = y0; v <= y1 + 0.001; v += st) g += `<line x1="${pl}" x2="${W - pr}" y1="${Y(v)}" y2="${Y(v)}" stroke="#3a3a3a"/><text x="${pl - 8}" y="${Y(v) + 4}" fill="#8a929a" font-size="11" text-anchor="end">${nf(v, 0)}</text>`;
  const ref = series[0].pts; const every = Math.ceil(ref.length / 7);
  ref.forEach((p, k) => { if (k % every === 0 || k === ref.length - 1) g += `<text x="${X(p.f)}" y="${H - 8}" fill="#8a929a" font-size="11" text-anchor="${k === ref.length - 1 && ref.length > 1 ? 'end' : k === 0 && ref.length > 1 ? 'start' : 'middle'}">${short(p.f)}/${p.f.slice(2, 4)}</text>`; });
  series.forEach((s) => {
    if (s.pts.length > 1) g += `<path d="${s.pts.map((p, k) => (k ? 'L' : 'M') + X(p.f).toFixed(1) + ' ' + Y(p.v).toFixed(1)).join('')}" fill="none" stroke="${s.color}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>`;
  });
  series.forEach((s) => s.pts.forEach((p) => { g += `<circle class="pt" cx="${X(p.f).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="4.5" fill="#242424" stroke="${s.color}" stroke-width="2.2" data-tip="${esc(`<b>${dmy(p.f)}</b>${s.name}: ${nf(p.v)} ${o.unit || ''}${p.extra || ''}`)}"/>`; }));
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(o.label || '')}">${g}</svg>`;
}
const asym = (e) => (Math.abs(e.d - e.i) / Math.max(e.d, e.i)) * 100;
function fzChart(m, o = {}) {
  return lineChart([
    { name: t('fz_r'), color: '#34d399', pts: m.fz.map((e) => ({ f: e.f, v: e.d, extra: asym(e) > 10 ? ` · ${t('fz_asym')} ${nf(asym(e), 0)} %` : '' })) },
    { name: t('fz_l'), color: '#60a5fa', pts: m.fz.map((e) => ({ f: e.f, v: e.i, extra: asym(e) > 10 ? ` · ${t('fz_asym')} ${nf(asym(e), 0)} %` : '' })) },
  ], { unit: 'kg', label: t('fzv_title'), ...o });
}
const legend = () => `<div class="legend"><span><i style="background:#34d399"></i>${t('fz_r')}</span><span><i style="background:#60a5fa"></i>${t('fz_l')}</span></div>`;

/* ───────── socios ───────── */
const norm = (s) => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function matches(m, q) { if (!q) return true; const nq = norm(q).trim(); return norm(full(m)).includes(nq) || norm(`${m.a} ${m.n}`).includes(nq) || String(m.id).includes(nq); }
function hl(text, q) { if (!q.trim()) return esc(text); const nt = norm(text), nq = norm(q).trim(); const i = nt.indexOf(nq); if (i < 0) return esc(text); return esc(text.slice(0, i)) + '<mark>' + esc(text.slice(i, i + nq.length)) + '</mark>' + esc(text.slice(i + nq.length)); }
function filtered() {
  return sorted().filter((m) => { const f = flags(m); if (U.filter === 'al' && !(f.exp || f.soon || f.old)) return false; if (U.filter === 'imp' && !m.imp) return false; return matches(m, U.q); });
}
function listRows() {
  const list = filtered();
  const rows = list.map((m) => { const f = flags(m); return `<button type="button" class="row ${m.id === U.sel ? 'on' : ''}" data-action="sel" data-id="${m.id}">${avatar(m)}<span class="nm"><strong>${hl(`${m.a ? m.a + ', ' : ''}${m.n}`, U.q)}</strong><span>N° ${hl(String(m.id), U.q)} · ${dk('tipo', m.tipo)}</span></span><span class="dots">${f.exp ? '<i class="dot-bad"></i>' : f.soon ? '<i class="dot-warn"></i>' : ''}${f.old ? '<i class="dot-blue"></i>' : ''}</span></button>`; }).join('');
  return { html: rows || `<div class="empty">${t('no_res')}</div>`, n: list.length };
}
function suggHtml() {
  if (!U.q.trim() || !U.focusQ) return '';
  const list = filtered().slice(0, 6); if (!list.length) return '';
  if (U.sg >= list.length) U.sg = 0;
  return `<div class="sugg" id="sugg">${list.map((m, k) => `<button type="button" class="${k === U.sg ? 'on' : ''}" data-action="pick" data-id="${m.id}"><span class="avatar" style="width:24px;height:24px;font-size:10px;background:${m.hue}">${esc(initials(m))}</span><span>${hl(full(m), U.q)}</span><small>N° ${m.id}</small></button>`).join('')}</div>`;
}
function refreshList() {
  const r = listRows(); const rows = $('#rows'); if (!rows) return;
  rows.innerHTML = r.html; $('#lcount').textContent = t('count', r.n, S.members.length);
  const sg = $('#sugg'); if (sg) sg.remove(); const h = suggHtml(); if (h) $('#searchBox').insertAdjacentHTML('beforeend', h);
}
function vSocios() {
  const r = listRows(); const anyImp = S.members.some((m) => m.imp);
  const m = U.draft || byId(U.sel);
  return `<div class="socios ${U.open || U.draft ? 'has-sel' : ''}">
    <section class="frame list">
      <div class="search" id="searchBox">${ic('search')}<input class="in" id="q" type="search" autocomplete="off" placeholder="${esc(t('search_ph'))}" value="${esc(U.q)}" aria-label="${esc(t('search_ph'))}">${suggHtml()}</div>
      <div class="chips">${['all', 'al'].concat(anyImp ? ['imp'] : []).map((f) => `<button type="button" class="chip ${U.filter === f ? 'on' : ''}" data-action="filter" data-f="${f}">${t('f_' + f)}</button>`).join('')}<button type="button" class="btn sm" style="margin-left:auto" data-action="newMember">${ic('plus')}${t('new')}</button></div>
      <div class="rows" id="rows">${r.html}</div>
      <div class="count" id="lcount">${t('count', r.n, S.members.length)}</div>
    </section>
    <section class="frame detail">${m ? detail(m) : `<div class="empty">${t('no_res')}</div>`}</section>
  </div>`;
}
function certPill(m) { const f = flags(m); if (!m.cert) return `<span class="pill">${t('p_cert_none')}</span>`; if (f.exp) return `<span class="pill bad">${t('p_cert_bad', -f.c)}</span>`; if (f.soon) return `<span class="pill warn">${t('p_cert_soon', f.c)}</span>`; return `<span class="pill ok">${t('p_cert_ok')}</span>`; }
function planPill(m) { const f = flags(m); if (f.noplan) return `<span class="pill">${t('p_plan_none')}</span>`; if (f.old) return `<span class="pill blue">${t('p_plan_old', f.pa)}</span>`; return ''; }
function detail(m) {
  const isNew = !!U.draft; const a = age(m.nac);
  const head = isNew
    ? `<div class="d-head"><button type="button" class="btn ghost sm back" data-action="closeDetail">${ic('back')}${t('back')}</button>${avatar({ ...m, n: m.n || '+', a: m.a || '' }, 'lg')}<div><h2>${t('newTitle')}</h2><div class="sub">N° ${m.id}</div></div></div>`
    : `<div class="d-head"><button type="button" class="btn ghost sm back" data-action="closeDetail">${ic('back')}${t('back')}</button>${avatar(m, 'lg')}<div><h2>${esc(full(m))}</h2><div class="sub">N° ${m.id}${a != null ? ' · ' + t('years', a) : ''} · ${t('since')} ${dmy(m.alta)}</div><div class="pills">${certPill(m)}${planPill(m)}${m.imp ? `<span class="pill">${t('p_imp')}</span>` : ''}</div></div>
      <div class="acts"><button type="button" class="btn sec sm" data-action="toPrint" data-id="${m.id}">${ic('imprimir')}${t('print')}</button><button type="button" class="btn sm" data-action="toRt" data-id="${m.id}">${ic('rutinas')}${t('newplan')}</button></div></div>`;
  const tabs = isNew ? ['datos'] : ['datos', 'salud', 'med', 'fz', 'hist', 'rt'];
  const tab = isNew ? 'datos' : U.tab;
  return `${head}<div class="tabs"><div class="seg" role="tablist">${tabs.map((k) => `<button type="button" role="tab" class="${tab === k ? 'on' : ''}" data-action="tab" data-tab="${k}">${t('tab_' + k)}</button>`).join('')}</div></div>
    <div class="pane">${({ datos: pDatos, salud: pSalud, med: pMed, fz: pFz, hist: pHist, rt: pRt }[tab])(m, isNew)}</div>`;
}
const opt = (g, sel) => Object.keys(DICT[g]).map((k) => `<option value="${k}" ${k === sel ? 'selected' : ''}>${dk(g, k)}</option>`).join('');
function pDatos(m, isNew) {
  const en = isNew || U.edit; const dis = en ? '' : 'disabled'; const a = age(m.nac);
  return `<form id="mform" autocomplete="off" onsubmit="return false"><div class="grid g3">
    <label class="f"><span>${t('l_n')}</span><input class="in" name="n" value="${esc(m.n)}" ${dis}></label>
    <label class="f"><span>${t('l_a')}</span><input class="in" name="a" value="${esc(m.a)}" ${dis}></label>
    <label class="f"><span>${t('l_nac')} <em id="ageOut">${a != null ? t('years', a) : ''}</em></span><input class="in mono" name="nac" data-date="age" inputmode="numeric" placeholder="dd/mm/aaaa" value="${m.nac ? dmy(m.nac) : ''}" ${dis} title="${esc(t('date_hint'))}"></label>
    <label class="f"><span>${t('l_sx')}</span><select class="in" name="sx" ${dis}>${opt('sx', m.sx)}</select></label>
    <label class="f"><span>${t('l_alta')}</span><input class="in mono" name="alta" data-date="1" inputmode="numeric" placeholder="dd/mm/aaaa" value="${dmy(m.alta)}" ${dis}></label>
    <label class="f"><span>${t('l_alt')}</span><input class="in" name="alt" inputmode="numeric" value="${esc(m.alt || '')}" ${dis}></label>
    <label class="f"><span>${t('l_cond')}</span><select class="in" name="cond" ${dis}>${opt('cond', m.cond)}</select></label>
    <label class="f"><span>${t('l_tipo')}</span><select class="in" name="tipo" ${dis}>${opt('tipo', m.tipo)}</select></label>
    <label class="f"><span>${t('l_via')}</span><select class="in" name="via" ${dis}>${opt('via', m.via)}</select></label>
    <label class="f"><span>${t('l_obj')}</span><select class="in" name="obj" ${dis}>${opt('obj', m.obj)}</select></label>
  </div>
  <div class="formbar">${en ? `<span class="muted">${t('date_hint')}</span><button type="button" class="btn ghost" data-action="cancelEdit">${t('cancel')}</button><button type="button" class="btn" data-action="saveMember">${ic('save')}${t('save')}</button>` : `<span class="muted">${t('edit_hint')}</span><button type="button" class="btn sec" data-action="editMember">${ic('edit')}${t('edit')}</button>`}</div></form>`;
}
function pSalud(m) {
  return `<form id="sform" autocomplete="off" onsubmit="return false"><div class="grid g2">
    <label class="f"><span>${t('l_cert')}</span><input class="in mono" name="cert" data-date="1" inputmode="numeric" placeholder="dd/mm/aaaa" value="${m.cert ? dmy(m.cert) : ''}"></label>
    <div style="display:flex;align-items:flex-end;gap:8px;flex-wrap:wrap">${certPill(m)}<button type="button" class="btn sec sm" data-action="renew" data-id="${m.id}">${t('renew')}</button></div>
    <label class="f"><span>${t('l_les')}</span><textarea class="in" name="les" placeholder="${esc(t('none'))}">${esc(tx(m.les))}</textarea></label>
    <label class="f"><span>${t('l_obs')}</span><textarea class="in" name="obs">${esc(tx(m.obs))}</textarea></label>
  </div><div class="formbar"><button type="button" class="btn" data-action="saveHealth" data-id="${m.id}">${ic('save')}${t('save')}</button></div></form>`;
}
function pMed(m) {
  const meds = m.med; const last = meds[meds.length - 1], first = meds[0];
  const bmi = last && m.alt ? last.w / ((m.alt / 100) ** 2) : null; const dv = last && first ? last.w - first.w : null;
  return `${meds.length ? `<div class="kv"><div><small>${t('m_w')}</small><b>${nf(last.w)} kg</b></div><div><small>${t('m_bmi')}</small><b>${bmi ? nf(bmi) : '—'}</b></div><div><small>${t('m_var')}</small><b class="${dv <= 0 ? 'up' : 'dn'}">${dv > 0 ? '+' : ''}${nf(dv)} kg</b></div></div>
    <div class="frame pad mini-chart" style="background:var(--fr2)">${lineChart([{ name: t('w_series'), color: '#34d399', pts: meds.map((x) => ({ f: x.f, v: x.w })) }], { h: 200, unit: 'kg', step: 2, label: t('w_series') })}</div>` : `<div class="empty">${t('no_meds')}</div>`}
    <div class="grid g4" style="margin-top:14px;align-items:end">
      <label class="f"><span>${t('th_date')}</span><input class="in mono" id="mdF" data-date="1" inputmode="numeric" value="${dmy(rel(0))}"></label>
      <label class="f"><span>${t('th_w')}</span><input class="in" id="mdW" inputmode="decimal" placeholder="${last ? nf(last.w) : ''}"></label>
      <label class="f"><span>${t('th_fat')}</span><input class="in" id="mdP" inputmode="decimal" placeholder="${last ? nf(last.fat) : ''}"></label>
      <button type="button" class="btn" data-action="addMed" data-id="${m.id}">${ic('plus')}${t('add_med')}</button>
    </div>
    ${meds.length ? `<div class="scroll" style="margin-top:12px"><table class="t"><thead><tr><th>${t('th_date')}</th><th class="r">${t('th_w')}</th><th class="r">${t('m_bmi')}</th><th class="r">${t('th_fat')}</th></tr></thead><tbody>${[...meds].reverse().map((x) => `<tr><td class="mono">${dmy(x.f)}</td><td class="r">${nf(x.w)}</td><td class="r">${m.alt ? nf(x.w / ((m.alt / 100) ** 2)) : '—'}</td><td class="r">${x.fat != null ? nf(x.fat) : '—'}</td></tr>`).join('')}</tbody></table></div>` : ''}`;
}
function fzKv(m) {
  const e = m.fz[m.fz.length - 1], f = m.fz[0]; if (!e) return '';
  const g = e.d - f.d; const as = asym(e);
  return `<div class="kv"><div><small>${t('fz_last')}</small><b>${nf(e.d)} / ${nf(e.i)} kg</b></div><div><small>${t('fz_prog')}</small><b class="${g >= 0 ? 'up' : 'dn'}">${g >= 0 ? '+' : ''}${nf(g)} kg</b></div><div><small>${t('fz_asym')}</small><b class="${as > 10 ? 'dn' : 'up'}">${nf(as, 1)} %</b></div></div>`;
}
function pFz(m) {
  if (!m.fz.length) return `<div class="empty">${t('no_fz')}</div><div class="formbar"><button type="button" class="btn" data-action="toFz" data-id="${m.id}">${t('open_fz')}</button></div>`;
  return `${fzKv(m)}<div class="frame pad chart" style="background:var(--fr2)">${legend()}${fzChart(m, { h: 220 })}</div>${m.fz.length < 2 ? `<p class="muted">${t('fz_one')}</p>` : ''}<div class="formbar"><button type="button" class="btn sec" data-action="toFz" data-id="${m.id}">${ic('fuerza')}${t('open_fz')}</button></div>`;
}
function pHist(m) {
  const ev = [{ f: m.alta, c: 'g', s: t('h_alta') }];
  if (m.imp) ev.push({ f: m.impF || rel(0), c: 'w', s: t('h_imp') });
  m.reing.forEach((f) => ev.push({ f, c: 'w', s: t('h_re') }));
  m.planes.forEach((p) => ev.push({ f: p.f, c: 'b', s: t('h_plan', p.n) }));
  m.med.forEach((x) => ev.push({ f: x.f, c: '', s: t('h_med', nf(x.w)) }));
  m.fz.forEach((x) => ev.push({ f: x.f, c: '', s: t('h_fz', nf(x.d), nf(x.i)) }));
  ev.sort((a, b) => (a.f < b.f ? 1 : -1));
  return `<div class="formbar" style="margin:0 0 8px"><button type="button" class="btn sec sm" data-action="reing" data-id="${m.id}">${ic('plus')}${t('reing')}</button></div><ul class="timeline">${ev.map((e) => `<li><span class="d">${dmy(e.f)}</span><i class="${e.c}"></i><span>${esc(e.s)}</span></li>`).join('')}</ul>`;
}
function pRt(m) {
  if (!m.planes.length) return `<div class="empty">${t('no_plans')}</div><div class="formbar"><button type="button" class="btn" data-action="toRt" data-id="${m.id}">${t('newplan')}</button></div>`;
  return `<div class="scroll"><table class="t"><thead><tr><th>${t('pr_plan')}</th><th>${t('th_date')}</th><th>${t('th_ex')}</th><th></th></tr></thead><tbody>${[...m.planes].reverse().map((p) => `<tr><td><b>${t('plan_n', p.n)}</b></td><td class="mono">${dmy(p.f)}</td><td class="muted">${esc(p.ej.filter((e) => e.e).slice(0, 3).map((e) => exName(e.e)).join(', '))}…</td><td class="r"><button type="button" class="btn ghost sm" data-action="openPlan" data-id="${m.id}" data-n="${p.n}">${t('open_rt')}</button> <button type="button" class="btn ghost sm" data-action="printPlan" data-id="${m.id}" data-n="${p.n}">${ic('imprimir')}</button></td></tr>`).join('')}</tbody></table></div>`;
}

/* ───────── avisos ───────── */
function vAvisos() {
  const ms = sorted(); const exp = [], soon = [], old = [];
  ms.forEach((m) => { const f = flags(m); if (f.exp) exp.push([m, f]); if (f.soon) soon.push([m, f]); if (f.old) old.push([m, f]); });
  exp.sort((a, b) => a[1].c - b[1].c); soon.sort((a, b) => a[1].c - b[1].c); old.sort((a, b) => b[1].pa - a[1].pa);
  const row = (m, sub, act) => `<div class="al-row">${avatar(m)}<span class="nm"><strong>${esc(full(m))}</strong><span>${sub}</span></span><span class="ac">${act}<button type="button" class="btn ghost sm" data-action="openMember" data-id="${m.id}">${t('open')}</button></span></div>`;
  const box = (title, cls, items, fn) => `<section class="frame pad"><div class="al-h"><h3>${title}</h3><span class="pill ${items.length ? cls : 'ok'}">${items.length}</span></div>${items.length ? items.map(fn).join('') : `<div class="empty" style="padding:24px 0">${t('a_none')}</div>`}</section>`;
  return `<div class="head"><div><h1>${t('a_title')}</h1><p>${t('a_sub')}</p></div></div>
  <div class="alerts">
    ${box(t('a_exp'), 'bad', exp, ([m, f]) => row(m, t('a_exp_l', dmy(m.cert), -f.c), `<button type="button" class="btn sm" data-action="renew" data-id="${m.id}">${t('renew_s')}</button>`))}
    ${box(t('a_soon'), 'warn', soon, ([m, f]) => row(m, t('a_soon_l', dmy(m.cert), f.c), `<button type="button" class="btn sec sm" data-action="renew" data-id="${m.id}">${t('renew_s')}</button>`))}
    ${box(t('a_old'), 'blue', old, ([m, f]) => row(m, t('a_old_l', lastPlan(m).n, f.pa), `<button type="button" class="btn sec sm" data-action="toRt" data-id="${m.id}">${t('newplan')}</button>`))}
  </div>`;
}

/* ───────── rutinas ───────── */
const memberSelect = (id, act) => `<select class="in" data-ch="${act}">${sorted().map((m) => `<option value="${m.id}" ${m.id === id ? 'selected' : ''}>${esc(m.a ? `${m.a}, ${m.n}` : m.n)} · N° ${m.id}</option>`).join('')}</select>`;
function ensureDraft() {
  const m = byId(U.rt.mid) || sorted()[0]; U.rt.mid = m.id;
  if (U.rt.n == null || !m.planes.find((p) => p.n === U.rt.n)) { const lp = lastPlan(m); U.rt.n = lp ? lp.n : null; U.rt.draft = null; U.rt.dirty = false; }
  if (U.rt.n != null && !U.rt.draft) { const p = m.planes.find((x) => x.n === U.rt.n); U.rt.draft = p.ej.map((e) => ({ ...e })); while (U.rt.draft.length < 10) U.rt.draft.push({ e: '', r: '', s: '', p: '' }); }
  return m;
}
const pVal = (p) => (typeof p === 'number' ? nf(p) : p || '');
function libUses() { const c = {}; S.members.forEach((m) => m.planes.forEach((p) => p.ej.forEach((e) => { if (e.e) c[e.e] = (c[e.e] || 0) + 1; }))); return c; }
function vRutinas() {
  const m = ensureDraft(); const p = m.planes.find((x) => x.n === U.rt.n);
  const uses = libUses();
  const names = Object.keys(EX).map((k) => [k, exName(k)]).sort((a, b) => a[1].localeCompare(b[1], L));
  let lib = '', letter = '';
  names.forEach(([k, n]) => { const l = norm(n[0]).toUpperCase(); if (l !== letter) { letter = l; lib += `<h4>${l}</h4>`; } lib += `<button type="button" data-action="libAdd" data-k="${k}">${esc(n)}<small>${uses[k] ? '×' + uses[k] : ''}</small></button>`; });
  return `<div class="head"><div><h1>${t('r_title')}</h1><p>${t('r_sub')}</p></div></div>
  <div class="rt"><section class="frame pad">
    <div class="rt-top"><label class="f"><span>${t('l_member')}</span>${memberSelect(m.id, 'rtMember')}</label>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-left:auto"><button type="button" class="btn sec" data-action="planNew">${ic('plus')}${t('newplan')}</button>${p ? `<button type="button" class="btn sec" data-action="planDup">${ic('copy')}${t('dup')}</button>` : ''}</div></div>
    ${m.planes.length ? `<div class="plans">${m.planes.map((x) => { const old = -dd(x.f) > 60 && x === lastPlan(m); return `<button type="button" class="plan ${x.n === U.rt.n ? 'on' : ''} ${old ? 'old' : ''}" data-action="planSel" data-n="${x.n}">${t('plan_n', x.n)}<small>${dmy(x.f)}</small></button>`; }).join('')}</div>` : ''}
    ${p ? `<table class="ed"><thead><tr><th></th><th>${t('th_ex')}</th><th>${t('th_rep')}</th><th>${t('th_ser')}</th><th>${t('th_kg')}</th></tr></thead><tbody>
      ${U.rt.draft.map((e, k) => `<tr><td class="n">${k + 1}</td><td><input class="in" list="exl" data-in="rt" data-k="${k}" data-f="e" value="${esc(exName(e.e))}" placeholder="${k === U.rt.draft.findIndex((x) => !x.e) ? esc(t('ex_ph')) : ''}"></td><td class="sm"><input class="in" data-in="rt" data-k="${k}" data-f="r" value="${esc(e.r)}"></td><td class="sm"><input class="in" data-in="rt" data-k="${k}" data-f="s" value="${esc(e.s)}"></td><td class="md"><input class="in" data-in="rt" data-k="${k}" data-f="p" value="${esc(pVal(e.p))}"></td></tr>`).join('')}
    </tbody></table>
    <datalist id="exl">${names.map(([, n]) => `<option value="${esc(n)}">`).join('')}</datalist>
    <div class="formbar"><span class="muted" id="dirtyBox">${U.rt.dirty ? `<span class="dirty">${t('unsaved')}</span>` : `${t('plan_n', p.n)} · ${dmy(p.f)}`}</span><button type="button" class="btn ghost" data-action="printPlan" data-id="${m.id}" data-n="${p.n}">${ic('imprimir')}${t('print')}</button><button type="button" class="btn" data-action="planSave">${ic('save')}${t('save_plan')}</button></div>`
    : `<div class="empty">${t('rt_empty')}</div>`}
  </section>
  <aside class="frame pad"><h3>${t('lib')}</h3><p class="muted" style="margin:-4px 0 6px;font-size:12px">${t('lib_hint')}</p><div class="lib">${lib}</div></aside></div>`;
}
function commitDraft(silent) {
  const m = byId(U.rt.mid); if (!m || U.rt.n == null || !U.rt.draft) return;
  const p = m.planes.find((x) => x.n === U.rt.n); if (!p) return;
  p.ej = U.rt.draft.map((e) => { const pn = parseNum(e.p); return { e: exKey(e.e) || '', r: String(e.r || '').trim(), s: String(e.s || '').trim(), p: e.p === '' || e.p == null ? '' : typeof e.p === 'number' ? e.p : isNaN(pn) ? String(e.p).trim() : pn }; });
  U.rt.dirty = false; U.rt.draft = null; save(); if (!silent) toast(t('plan_saved', p.n));
}
const switchGuard = () => { if (U.rt.dirty) { commitDraft(true); toast(t('autosaved')); } };

/* ───────── dinamometría ───────── */
function vFuerza() {
  const m = byId(U.fzm) || sorted()[0]; U.fzm = m.id;
  const rows = [...m.fz].reverse().map((e) => { const a = asym(e); return `<tr class="${a > 10 ? 'hl' : ''}"><td class="mono">${dmy(e.f)}</td><td class="r">${nf(e.d)}</td><td class="r">${nf(e.i)}</td><td class="r">${nf(a, 1)} %</td><td>${a > 10 ? `<span class="pill warn">${t('asym_flag')}</span>` : ''}</td></tr>`; }).join('');
  return `<div class="head"><div><h1>${t('fzv_title')}</h1><p>${t('fzv_sub')}</p></div><div class="acts"><label class="f" style="width:280px"><span>${t('l_member')}</span>${memberSelect(m.id, 'fzMember')}</label></div></div>
  <div class="fz"><section class="frame pad chart">${fzKv(m)}${m.fz.length ? legend() + fzChart(m) : `<div class="empty">${t('no_fz')}</div>`}${m.fz.length === 1 ? `<p class="muted">${t('fz_one')}</p>` : ''}</section>
    <aside class="frame pad"><h3>${t('fz_add')}</h3>
      <div class="grid" style="gap:10px">
        <label class="f"><span>${t('th_date')}</span><input class="in mono" id="fzF" data-date="1" inputmode="numeric" value="${dmy(rel(0))}"></label>
        <div class="grid g2" style="gap:10px"><label class="f"><span>${t('fz_r')} (kg)</span><input class="in" id="fzD" inputmode="decimal"></label><label class="f"><span>${t('fz_l')} (kg)</span><input class="in" id="fzI" inputmode="decimal"></label></div>
        <button type="button" class="btn" data-action="addFz">${ic('plus')}${t('fz_add')}</button>
      </div></aside></div>
  ${m.fz.length ? `<section class="frame pad" style="margin-top:14px"><div class="scroll"><table class="t"><thead><tr><th>${t('th_date')}</th><th class="r">${t('fz_r')}</th><th class="r">${t('fz_l')}</th><th class="r">${t('th_diff')}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></section>` : ''}`;
}

/* ───────── imprimir ───────── */
function cardHtml(m, p, blank) {
  if (!m) return '<div class="card none"></div>';
  const ej = blank || !p ? Array(10).fill(null) : p.ej;
  const logo = '<svg viewBox="0 0 40 40"><path d="M7 17h3v6H7zM30 17h3v6h-3zM10 14h3v12h-3zM27 14h3v12h-3zM13 19h14v2H13z" fill="#111"/></svg>';
  return `<div class="card ${blank ? 'blank' : ''}"><div class="c-head"><div class="c-logo">${logo}</div><div class="c-fields">
      <div><b>${t('c_name')}</b>${blank ? '' : esc(m.n)}</div><div><b>${t('c_num')}</b>${blank ? '' : m.id}</div>
      <div><b>${t('c_sur')}</b>${blank ? '' : esc(m.a)}</div><div><b>${t('c_date')}</b>${blank ? '' : p ? dmy(p.f) : dmy(rel(0))}</div></div></div>
    <table class="c-tbl"><colgroup><col class="e"><col><col><col></colgroup><thead><tr><th>${t('c_ex')}</th><th>${t('c_rep')}</th><th>${t('c_ser')}</th><th>${t('c_kg')}</th></tr></thead>
    <tbody>${ej.map((e) => `<tr><td>${e ? esc(exName(e.e)) : ''}</td><td>${e ? esc(e.r) : ''}</td><td>${e ? esc(e.s) : ''}</td><td>${e ? esc(pVal(e.p)) : ''}</td></tr>`).join('')}</tbody></table>
    <div class="c-foot"><span>${t('c_foot')}</span><span>${!blank && p ? t('c_plan', p.n) : ''}</span></div></div>`;
}
T.es.c_plan = (n) => `Plan N° ${n}`; T.en.c_plan = (n) => `Plan No. ${n}`;
function vImprimir() {
  const m = byId(U.pr.mid) || sorted()[0]; U.pr.mid = m.id;
  if (U.pr.n == null || !m.planes.find((p) => p.n === U.pr.n)) U.pr.n = lastPlan(m) ? lastPlan(m).n : null;
  const p = m.planes.find((x) => x.n === U.pr.n);
  return `<div class="head"><div><h1>${t('pr_title')}</h1><p>${t('pr_sub')}</p></div></div>
  <div class="pr"><aside class="frame pad pr-ctl">
    <label class="f"><span>${t('l_member')}</span>${memberSelect(m.id, 'prMember')}</label>
    <label class="f"><span>${t('pr_plan')}</span>${m.planes.length ? `<select class="in" data-ch="prPlan">${[...m.planes].reverse().map((x) => `<option value="${x.n}" ${x.n === U.pr.n ? 'selected' : ''}>${t('plan_n', x.n)} · ${dmy(x.f)}</option>`).join('')}</select>` : `<input class="in" disabled value="${esc(t('pr_noplan'))}">`}</label>
    <label class="check"><input type="checkbox" data-ch="prBlank" ${U.pr.blank ? 'checked' : ''}>${t('pr_blank')}</label>
    <label class="f"><span>${t('pr_printer')}</span><select class="in" data-ch="prPrinter"><option value="p1" ${U.pr.printer === 'p1' ? 'selected' : ''}>${t('p1')}</option><option value="p2" ${U.pr.printer === 'p2' ? 'selected' : ''}>${t('p2')}</option></select></label>
    <button type="button" class="btn" data-action="doPrint">${ic('imprimir')}${t('pr_go')}</button>
  </aside>
  <section><div class="paper-wrap"><div class="paper">${cardHtml(m, p, false)}${U.pr.blank ? cardHtml(m, null, true) : '<div class="card none"></div>'}</div></div><p class="pr-note">${t('pr_note')}</p></section></div>`;
}

/* ───────── importar ───────── */
function analyze() {
  const rows = rawRows(); const res = { rows, ok: [], dup: [], warns: [] };
  rows.forEach((r, k) => {
    const rn = k + 2; const ex = byId(r.num) || S.members.find((m) => norm(full(m)) === norm(`${r.n} ${r.a}`));
    if (ex) { res.dup.push(rn); res.warns.push(['d', t('w_dup', rn, ex.id, full(ex))]); return; }
    if (!r.a) res.warns.push(['w', t('w_noa', rn)]);
    if (typeof r.nac !== 'number') res.warns.push(['w', t('w_date', rn, r.nac)]);
    res.ok.push(r);
  });
  return res;
}
function vImportar() {
  const st = U.imp.step; const steps = ['i_s1', 'i_s2', 'i_s3', 'i_s4'];
  const bar = `<div class="steps">${steps.map((s, k) => `<div class="${k === st ? 'on' : k < st ? 'done' : ''}"><b>${k < st ? '✓' : k + 1}</b><span>${t(s)}</span></div>`).join('')}</div>`;
  let body = '';
  if (st === 0) {
    body = `<div class="drop"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6v18h12V7l-4-4Zm0 0v4h4M12 17v-6M9 14l3-3 3 3"/></svg><b style="color:var(--tx)">${t('i_drop')}</b><div style="font-size:12.5px;margin-top:4px">${t('i_drop2')}</div>
      <div class="file"><span class="xl">XLSM</span><span class="nm"><strong>${t('i_fname')}</strong><span>${t('i_fmeta')}</span></span><button type="button" class="btn" data-action="impPick">${t('i_sample')}</button></div>
      <div style="margin-top:12px"><button type="button" class="btn ghost sm" data-action="impChoose">${ic('file')}${t('i_choose')}</button></div></div>`;
  } else if (st === 1) {
    const rows = rawRows();
    body = `<h3 style="margin:0 0 8px;font-size:14px">${t('i_sheets')}</h3><div class="sheets"><span class="sheet">Inicio <small>${t('sh_menu')}</small></span><span class="sheet on">BaseDatos <small>${t('sh_rows', rows.length)}</small></span><span class="sheet">Macros <small>${t('sh_vba')}</small></span><span class="sheet">Listas <small>${t('sh_list')}</small></span></div>
      <ul class="warns"><li class="info"><b>i</b>${t('i_detected')}</li></ul>
      <h3 style="margin:16px 0 8px;font-size:14px">${t('i_raw')}</h3>
      <div class="scroll"><table class="t xls"><thead><tr>${XH().map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>
      ${rows.slice(0, 7).map((r) => `<tr><td>${r.num}</td><td>${esc(r.n)}</td><td>${esc(r.a)}</td><td class="raw">${esc(r.nac)}</td><td class="raw">${r.alta}</td><td class="raw">${r.cert}</td><td class="raw">${esc(r.pesos)}</td><td class="raw">${esc(r.dd)}</td><td class="raw">${esc(r.di)}</td><td class="raw" style="max-width:260px;overflow:hidden;text-overflow:ellipsis">${esc(r.rt)}</td></tr>`).join('')}
      </tbody></table></div><p class="muted" style="font-size:12px">${t('i_more', rows.length - 7)}</p>
      <div class="nav-btns"><button type="button" class="btn ghost" data-action="impStep" data-s="0">${t('i_prev')}</button><button type="button" class="btn" data-action="impStep" data-s="2">${t('i_next')}</button></div>`;
  } else if (st === 2) {
    const a = analyze(); const r0 = a.rows[0];
    const warnN = a.warns.filter((w) => w[0] === 'w').length;
    body = `<div class="result"><div><b>${a.rows.length}</b><small>${t('i_rows')}</small></div><div><b style="color:var(--acc)">${a.ok.length}</b><small>${t('i_new')}</small></div><div><b>${a.dup.length}</b><small>${t('i_dup')}</small></div><div><b style="color:var(--warn)">${warnN}</b><small>${t('i_warn')}</small></div></div>
      <h3 style="margin:14px 0 8px;font-size:14px">${t('i_conv')}</h3>
      <div class="scroll"><table class="t conv"><tbody>
        <tr><td class="muted">${t('cv_serial')}</td><td class="mono raw" style="color:#f3d58b">${XH()[3]} ${r0.nac}</td><td class="arrow">→</td><td class="mono">${dmy(fromSerial(r0.nac))}</td></tr>
        <tr><td class="muted">${t('cv_serial')}</td><td class="mono" style="color:#f3d58b">${XH()[5]} ${r0.cert}</td><td class="arrow">→</td><td class="mono">${dmy(fromSerial(r0.cert))}</td></tr>
        <tr><td class="muted">${t('cv_hist')}</td><td class="mono" style="color:#f3d58b">"${esc(r0.pesos)}"</td><td class="arrow">→</td><td>${t('cv_n', splitHist(r0.pesos).length)}</td></tr>
        <tr><td class="muted">${t('cv_hist')}</td><td class="mono" style="color:#f3d58b">"${esc(r0.dd)}"</td><td class="arrow">→</td><td>${t('cv_fz', splitHist(r0.dd).length)}</td></tr>
        <tr><td class="muted">${t('cv_rt')}</td><td class="mono" style="color:#f3d58b;max-width:300px;overflow:hidden;text-overflow:ellipsis">"${esc(r0.rt)}"</td><td class="arrow">→</td><td>${t('cv_e', parseRt(r0.rt).length)}</td></tr>
      </tbody></table></div>
      <ul class="warns">${a.ok.length ? '' : `<li class="info"><b>i</b>${t('w_all')}</li>`}${a.warns.map(([c, s]) => `<li class="${c === 'i' ? 'info' : ''}"><b>!</b>${esc(s)}</li>`).join('')}<li class="info"><b>i</b>${t('w_info')}</li></ul>
      <label class="check" style="margin-top:14px"><input type="checkbox" id="impBk" ${U.imp.bk === false ? '' : 'checked'}>${t('i_bk')}</label>
      <div class="nav-btns"><button type="button" class="btn ghost" data-action="impStep" data-s="1">${t('i_prev')}</button><button type="button" class="btn" data-action="impRun">${t('i_run')}</button></div>`;
  } else {
    const im = U.imp; const pct = im.total ? im.k / im.total : 0;
    body = `<h3 style="margin:0;font-size:15px">${im.done ? t('i_done') : t('i_running')}</h3><div class="bar"><i id="impBar" style="transform:scaleX(${pct})"></i></div>
      ${im.done ? `<div class="result"><div><b style="color:var(--acc)">${im.res.mem}</b><small>${t('r_mem')}</small></div><div><b>${im.res.med}</b><small>${t('r_med')}</small></div><div><b>${im.res.fz}</b><small>${t('r_fz')}</small></div><div><b>${im.res.rt}</b><small>${t('r_rt')}</small></div></div>` : ''}
      <div class="log" id="impLog">${im.logs.map((l) => `<div class="${l[0]}">${esc(l[1])}</div>`).join('')}</div>
      ${im.done ? `<div class="nav-btns"><button type="button" class="btn ghost" data-action="impStep" data-s="0">${t('i_again')}</button>${im.res.mem ? `<button type="button" class="btn" data-action="impSee">${t('i_see')}</button>` : ''}</div>` : ''}`;
  }
  return `<div class="head"><div><h1>${t('i_title')}</h1><p>${t('i_sub')}</p></div></div><section class="frame pad">${bar}${body}</section>`;
}
let impTimer = 0;
function runImport() {
  const a = analyze(); const im = U.imp; const bk = $('#impBk') ? $('#impBk').checked : true; im.bk = bk;
  Object.assign(im, { step: 3, k: 0, total: a.rows.length, logs: [], done: false, res: { mem: 0, med: 0, fz: 0, rt: 0 } });
  if (bk) { const b = makeBackup('preimp'); im.logs.push(['ok', t('lg_bk', b.file)]); }
  im.logs.push(['', t('lg_open')]);
  render();
  const dup = new Set(a.dup);
  clearInterval(impTimer);
  impTimer = setInterval(() => {
    if (U.imp !== im) { clearInterval(impTimer); return; }
    const r = a.rows[im.k]; const rn = im.k + 2; im.k++;
    if (dup.has(rn)) im.logs.push(['w', t('lg_skip', rn)]);
    else {
      const meds = splitHist(r.pesos), d = splitHist(r.dd), i = splitHist(r.di);
      const m = { id: r.num, n: r.n, a: r.a, nac: typeof r.nac === 'number' ? fromSerial(r.nac) : null, sx: /a$/.test(r.n) || ['Celeste', 'Brenda', 'Silvina', 'Lorena', 'Verónica', 'Mariana', 'Gabriela', 'Andrea', 'Daniela'].includes(r.n) ? 'F' : 'M', alta: fromSerial(r.alta), alt: '', cond: 'mod', tipo: 'fit', via: 'otros', obj: 'ton', cert: fromSerial(r.cert), les: '', obs: '', imp: true, impF: rel(0), hue: HUES[(r.num * 7) % HUES.length], reing: [],
        med: meds.map((w, k) => ({ f: rel(-30 - (meds.length - 1 - k) * 60), w, fat: null })), fz: d.map((x, k) => ({ f: rel(-30 - (d.length - 1 - k) * 60), d: x, i: i[k] ?? x })), planes: [{ n: 1, f: fromSerial(r.plan), ej: parseRt(r.rt) }] };
      while (m.planes[0].ej.length < 10) m.planes[0].ej.push({ e: '', r: '', s: '', p: '' });
      S.members.push(m); im.res.mem++; im.res.med += m.med.length; im.res.fz += m.fz.length; im.res.rt++;
      im.logs.push(['', t('lg_row', rn, full(m))]);
    }
    if (im.k >= im.total) { clearInterval(impTimer); im.done = true; im.logs.push(['ok', t('lg_end')]); S.imported = true; save(); render(); toast(`${t('i_done')} · ${im.res.mem} ${t('r_mem')}`); return; }
    const bar = $('#impBar'); if (bar) bar.style.transform = `scaleX(${im.k / im.total})`;
    const log = $('#impLog'); if (log) { const l = im.logs[im.logs.length - 1]; log.insertAdjacentHTML('beforeend', `<div class="${l[0]}">${esc(l[1])}</div>`); log.scrollTop = log.scrollHeight; }
  }, 130);
}

/* ───────── backups ───────── */
const bkFile = (b) => `brio_${b.f}${b.tipo === 'auto' ? '' : '_' + b.h.replace(':', '') + (b.tipo === 'preimp' ? '_preimport' : b.tipo === 'pre' ? '_prerestore' : '')}.db`;
function makeBackup(tipo) {
  const b = { id: 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), f: rel(0), h: nowHM(), kb: 212 + S.members.length * 7 + Math.round(Math.random() * 4), tipo, n: S.members.length, snap: JSON.parse(JSON.stringify(S.members)) };
  b.file = bkFile(b);
  S.backups.unshift(b);
  // solo las 3 copias manuales más nuevas guardan el contenido completo
  let c = 0; S.backups.forEach((x) => { if (x.snap) { c++; if (c > 3) delete x.snap; } });
  let removed = null; while (S.backups.length > 14) removed = S.backups.pop();
  U.freshBk = b.id; save();
  if (removed) setTimeout(() => toast(t('b_rotated', bkFile(removed)), 'warn'), 400);
  return b;
}
function restoreBackup(id) {
  const b = S.backups.find((x) => x.id === id); if (!b) return;
  let mem;
  if (b.snap) mem = JSON.parse(JSON.stringify(b.snap));
  else {
    const day = b.seed ?? dd(b.f); const cut = rel(day);
    mem = seedMembers().filter((m) => m.alta <= cut).map((m) => ({ ...m, med: m.med.filter((x) => x.f <= cut), fz: m.fz.filter((x) => x.f <= cut), planes: m.planes.filter((x) => x.f <= cut), reing: m.reing.filter((x) => x <= cut) }));
  }
  const when = fmtWhen(b.f, b.h);
  makeBackup('pre');
  S.members = mem; S.imported = mem.some((m) => m.imp);
  if (!byId(U.sel)) U.sel = sorted()[0].id;
  U.rt = { mid: U.sel, n: null, draft: null, dirty: false };
  save(); closeOverlay(); render(); toast(t('rs_ok', when));
}
function vBackups() {
  const used = S.backups.length;
  const rows = S.backups.map((b) => `<tr class="bk-row ${U.freshBk === b.id ? 'fresh' : ''}"><td class="mono">${bkFile(b)}</td><td>${fmtWhen(b.f, b.h)}</td><td class="r">${nf(b.kb, 0)} KB</td><td class="r">${b.n}</td><td><span class="pill ${b.tipo === 'auto' ? '' : b.tipo === 'manual' ? 'ok' : 'blue'}">${t(b.tipo)}</span></td><td class="r"><button type="button" class="btn ghost sm" data-action="askRestore" data-id="${b.id}">${ic('restore')}${t('restore')}</button></td></tr>`).join('');
  U.freshBk = null;
  return `<div class="head"><div><h1>${t('b_title')}</h1><p>${t('b_sub')}</p></div><div class="acts"><button type="button" class="btn" data-action="backupNow">${ic('backups')}${t('b_now')}</button></div></div>
  <div class="bk"><section class="frame pad"><div class="scroll"><table class="t"><thead><tr><th>${t('th_file')}</th><th>${t('th_when')}</th><th class="r">${t('th_size')}</th><th class="r">${t('th_mem')}</th><th>${t('th_type')}</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></section>
  <aside class="frame pad"><h3>${t('b_folder')}</h3><div class="path">C:\\CentroBrio\\backups\\</div>
    <div class="meter">${Array.from({ length: 14 }, (_, k) => `<i class="${k < used ? 'f' : ''}"></i>`).join('')}</div><div class="muted" style="font-size:12px">${t('b_used', used)} · ${t('b_rot')}</div>
    <h3 style="margin-top:18px">${t('b_info')}</h3><ul class="timeline">${['b_i1', 'b_i2', 'b_i3'].map((k) => `<li style="grid-template-columns:16px minmax(0,1fr)"><i class="g" style="margin-top:6px"></i><span>${t(k)}</span></li>`).join('')}</ul>
  </aside></div>`;
}

/* ───────── overlay / toasts / tooltip ───────── */
function dialog(title, body, foot) {
  const o = $('#overlay'); o.hidden = false;
  o.innerHTML = `<div class="dlg" role="dialog" aria-modal="true"><div class="dlg-t">${ic('backups').replace('<svg', '<svg style="color:var(--acc)"')}<span>${esc(title)}</span></div><div class="dlg-b">${body}</div><div class="dlg-f">${foot}</div></div>`;
}
function closeOverlay() { const o = $('#overlay'); o.hidden = true; o.innerHTML = ''; }
function toast(msg, kind = '') {
  const el = document.createElement('div'); el.className = 'toast ' + kind; el.textContent = msg; $('#toasts').appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 260); }, 3200);
}
function flash(el) { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); }

/* ───────── acciones ───────── */
function go(v) { if (U.view === 'rutinas' && v !== 'rutinas') switchGuard(); U.view = v; U.edit = false; render(); }
function readMemberForm(m) {
  const f = $('#mform'); const g = (n) => f.elements[n].value.trim();
  const nac = parseDmy(g('nac')), alta = parseDmy(g('alta'));
  let ok = true;
  ['n', 'a'].forEach((n) => { const bad = !g(n); f.elements[n].classList.toggle('err', bad); if (bad) ok = false; });
  [['nac', nac], ['alta', alta]].forEach(([n, v]) => { const bad = !v; f.elements[n].classList.toggle('err', bad); if (bad) ok = false; });
  if (!ok) { toast(t('req'), 'warn'); flash(f); return false; }
  Object.assign(m, { n: g('n'), a: g('a'), nac, alta, sx: g('sx'), cond: g('cond'), tipo: g('tipo'), via: g('via'), obj: g('obj'), alt: parseInt(g('alt'), 10) || '' });
  return true;
}
function newDraft() {
  const id = Math.max(...S.members.map((m) => m.id)) + 1;
  return { id, n: '', a: '', nac: null, sx: 'F', alta: rel(0), alt: '', cond: 'sed', tipo: 'salud', via: 'redes', obj: 'salud', cert: null, les: '', obs: '', med: [], fz: [], planes: [], reing: [], hue: HUES[id % HUES.length] };
}
function openMember(id) { switchGuard(); U.view = 'socios'; U.sel = +id; U.open = true; U.draft = null; U.edit = false; U.tab = 'datos'; render(); }

document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-action]');
  if (!el) { if (!ev.target.closest('#searchBox') && U.focusQ) { U.focusQ = false; const s = $('#sugg'); if (s) s.remove(); } return; }
  const a = el.dataset.action, id = el.dataset.id;
  switch (a) {
    case 'lang': { if (U.view === 'rutinas') switchGuard(); L = el.dataset.lang; const u = new URL(location.href); if (L === 'en') u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u); render(); break; }
    case 'reset': dialog(t('reset'), `<p>${t('confirm_reset')}</p>`, `<button type="button" class="btn ghost" data-action="closeDlg">${t('cancel')}</button><button type="button" class="btn" data-action="doReset">${t('reset')}</button>`); break;
    case 'doReset': Object.keys(localStorage).filter((k) => k.startsWith(P)).forEach((k) => localStorage.removeItem(k)); clearInterval(impTimer); S = fresh(); Object.assign(U, { view: 'socios', sel: 1015, open: false, tab: 'datos', edit: false, draft: null, filter: 'all', q: '', rt: { mid: 1015, n: null, draft: null, dirty: false }, fzm: 1015, pr: { mid: 1015, n: null, blank: false, printer: 'p1' }, imp: { step: 0 } }); closeOverlay(); save(); render(); toast(t('reset_ok')); break;
    case 'closeDlg': closeOverlay(); break;
    case 'winMin': toast(t('winMin')); break;
    case 'winClose': toast(t('winClose')); break;
    case 'winMax': $('#desk').classList.toggle('max'); $('#win').classList.toggle('max'); break;
    case 'go': go(el.dataset.view); break;
    case 'sel': U.sel = +id; U.open = true; U.draft = null; U.edit = false; render(); break;
    case 'pick': U.sel = +id; U.open = true; U.draft = null; U.edit = false; U.focusQ = false; render(); break;
    case 'closeDetail': U.open = false; U.draft = null; U.edit = false; render(); break;
    case 'filter': U.filter = el.dataset.f; refreshList(); $$('.chip').forEach((c) => c.classList.toggle('on', c.dataset.f === U.filter)); break;
    case 'tab': U.tab = el.dataset.tab; U.edit = false; render(); break;
    case 'newMember': U.draft = newDraft(); U.open = true; U.tab = 'datos'; render(); { const f = $('#mform'); if (f) f.elements.n.focus(); } break;
    case 'editMember': U.edit = true; render(); { const f = $('#mform'); if (f) f.elements.n.focus(); } break;
    case 'cancelEdit': U.edit = false; if (U.draft) { U.draft = null; U.open = false; } render(); break;
    case 'saveMember': {
      if (U.draft) { const m = U.draft; if (!readMemberForm(m)) return; S.members.push(m); U.sel = m.id; U.draft = null; U.edit = false; U.q = ''; U.filter = 'all'; save(); render(); toast(t('created', m.id)); }
      else { const m = byId(U.sel); if (!readMemberForm(m)) return; U.edit = false; save(); render(); toast(t('saved')); }
      break;
    }
    case 'renew': { const m = byId(id); const base = m.cert && dd(m.cert) > 0 ? pd(m.cert) : T0; const n = new Date(base); n.setFullYear(n.getFullYear() + 1); m.cert = iso(n); save(); render(); toast(t('renewed', dmy(m.cert))); break; }
    case 'saveHealth': {
      const m = byId(id); const f = $('#sform'); const v = f.elements.cert.value.trim(); const c = v ? parseDmy(v) : null;
      if (v && !c) { f.elements.cert.classList.add('err'); flash(f.elements.cert); toast(t('req'), 'warn'); return; }
      m.cert = c; m.les = f.elements.les.value.trim(); m.obs = f.elements.obs.value.trim(); save(); render(); toast(t('health_saved')); break;
    }
    case 'addMed': {
      const m = byId(id); const f = parseDmy($('#mdF').value), w = parseNum($('#mdW').value), p = $('#mdP').value.trim() ? parseNum($('#mdP').value) : null;
      if (!f || !(w > 20 && w < 300) || (p != null && !(p > 2 && p < 70))) { toast(t('bad_num'), 'warn'); flash($('#mdW')); return; }
      m.med.push({ f, w, fat: p }); m.med.sort((x, y) => (x.f < y.f ? -1 : 1)); save(); render(); toast(t('med_added')); break;
    }
    case 'reing': { const m = byId(id); m.reing.push(rel(0)); save(); render(); toast(t('reing_ok')); break; }
    case 'toPrint': U.pr.mid = +id; U.pr.n = null; go('imprimir'); break;
    case 'printPlan': if (U.view === 'rutinas') switchGuard(); U.pr.mid = +id; U.pr.n = +el.dataset.n; go('imprimir'); break;
    case 'toFz': U.fzm = +id; go('fuerza'); break;
    case 'openMember': openMember(id); break;
    case 'toRt': { switchGuard(); const m = byId(id); U.rt = { mid: m.id, n: null, draft: null, dirty: false }; U.view = 'rutinas'; ensureDraft(); planNew(m, true); break; }
    case 'openPlan': U.rt = { mid: +id, n: +el.dataset.n, draft: null, dirty: false }; go('rutinas'); break;
    case 'planSel': switchGuard(); U.rt.n = +el.dataset.n; U.rt.draft = null; render(); break;
    case 'planNew': planNew(byId(U.rt.mid), false); break;
    case 'planDup': { switchGuard(); const m = byId(U.rt.mid); const p = m.planes.find((x) => x.n === U.rt.n); const n = lastPlan(m).n + 1; m.planes.push({ n, f: rel(0), ej: p.ej.map((e) => ({ ...e })) }); U.rt.n = n; U.rt.draft = null; save(); render(); toast(t('plan_dup', p.n, n)); break; }
    case 'planSave': commitDraft(false); render(); break;
    case 'libAdd': {
      if (!U.rt.draft) return; const k = U.rt.draft.findIndex((x) => !String(x.e || '').trim());
      if (k < 0) { toast(t('lib_full'), 'warn'); return; }
      U.rt.draft[k] = { e: el.dataset.k, r: '12', s: '3', p: '' }; U.rt.dirty = true; render();
      const inp = $(`[data-in="rt"][data-k="${k}"][data-f="p"]`); if (inp) inp.focus();
      break;
    }
    case 'addFz': {
      const m = byId(U.fzm); const f = parseDmy($('#fzF').value), d = parseNum($('#fzD').value), i = parseNum($('#fzI').value);
      if (!f || !(d > 3 && d < 120) || !(i > 3 && i < 120)) { toast(t('bad_num'), 'warn'); flash(!(d > 3 && d < 120) ? $('#fzD') : $('#fzI')); return; }
      m.fz.push({ f, d, i }); m.fz.sort((x, y) => (x.f < y.f ? -1 : 1)); save(); render();
      toast(asym({ d, i }) > 10 ? `${t('fz_added')} · ${t('asym_flag')}` : t('fz_added'), asym({ d, i }) > 10 ? 'warn' : ''); break;
    }
    case 'doPrint': {
      const pn = U.pr.printer; const name = t(pn);
      dialog(t('pr_go'), `<p>${t('pr_sending')}</p><div class="bar"><i id="prBar"></i></div><p class="muted" style="font-size:12px">${esc(name)}</p>`, '');
      requestAnimationFrame(() => requestAnimationFrame(() => { const b = $('#prBar'); if (b) { b.style.transition = 'transform 1.3s ease'; b.style.transform = 'scaleX(1)'; } }));
      setTimeout(() => { closeOverlay(); toast(pn === 'p2' ? t('pr_pdf') : t('pr_done', name)); }, 1500);
      break;
    }
    case 'impPick': U.imp = { step: 1 }; render(); break;
    case 'impChoose': toast(t('i_choose_t')); U.imp = { step: 1 }; render(); break;
    case 'impStep': clearInterval(impTimer); U.imp = { step: +el.dataset.s, bk: U.imp.bk }; render(); break;
    case 'impRun': runImport(); break;
    case 'impSee': U.view = 'socios'; U.filter = 'imp'; U.q = ''; U.open = false; U.sel = S.members.filter((m) => m.imp).sort((x, y) => (x.a || '~').localeCompare(y.a || '~', 'es'))[0].id; render(); break;
    case 'backupNow': { const b = makeBackup('manual'); render(); toast(t('b_made', b.file)); break; }
    case 'askRestore': { const b = S.backups.find((x) => x.id === id); dialog(t('rs_title'), `<h3>${esc(bkFile(b))}</h3><p>${t('rs_q', fmtWhen(b.f, b.h), b.n)}</p><p class="muted">${t('rs_safe')}</p>`, `<button type="button" class="btn ghost" data-action="closeDlg">${t('cancel')}</button><button type="button" class="btn" data-action="doRestore" data-id="${b.id}">${t('restore')}</button>`); break; }
    case 'doRestore': restoreBackup(id); break;
    default: break;
  }
});
function planNew(m, fromAlert) {
  switchGuard();
  const lp = lastPlan(m); const n = lp ? lp.n + 1 : 1;
  // el plan nuevo arranca como copia del anterior para ajustar cargas (como en la planilla)
  const ej = lp && fromAlert ? lp.ej.map((e) => ({ ...e, p: typeof e.p === 'number' ? r25(e.p * 1.08) || e.p : e.p })) : Array.from({ length: 10 }, () => ({ e: '', r: '', s: '', p: '' }));
  m.planes.push({ n, f: rel(0), ej }); U.rt = { mid: m.id, n, draft: null, dirty: false }; U.view = 'rutinas'; save(); render(); toast(t('plan_new', n));
}
document.addEventListener('change', (ev) => {
  const el = ev.target; const c = el.dataset && el.dataset.ch; if (!c) return;
  if (c === 'rtMember') { switchGuard(); U.rt = { mid: +el.value, n: null, draft: null, dirty: false }; render(); }
  else if (c === 'fzMember') { U.fzm = +el.value; render(); }
  else if (c === 'prMember') { U.pr.mid = +el.value; U.pr.n = null; render(); }
  else if (c === 'prPlan') { U.pr.n = +el.value; render(); }
  else if (c === 'prBlank') { U.pr.blank = el.checked; render(); }
  else if (c === 'prPrinter') { U.pr.printer = el.value; }
});
document.addEventListener('input', (ev) => {
  const el = ev.target;
  if (el.id === 'q') { U.q = el.value; U.focusQ = true; U.sg = 0; refreshList(); return; }
  if (el.dataset.date) {
    const pos = el.value.length; el.value = autoDate(el.value); el.classList.remove('err');
    if (el.dataset.date === 'age') { const d = parseDmy(el.value); const o = $('#ageOut'); if (o) o.textContent = d ? t('years', age(d)) : ''; }
    void pos; return;
  }
  if (el.dataset.in === 'rt' && U.rt.draft) {
    const k = +el.dataset.k, f = el.dataset.f; U.rt.draft[k][f] = f === 'e' ? exKey(el.value) || el.value : el.value;
    if (!U.rt.dirty) { U.rt.dirty = true; const b = $('#dirtyBox'); if (b) b.innerHTML = `<span class="dirty">${t('unsaved')}</span>`; }
  }
});
document.addEventListener('focusin', (ev) => { if (ev.target.id === 'q') { U.focusQ = true; if (U.q.trim() && !$('#sugg')) refreshList(); } });
document.addEventListener('keydown', (ev) => {
  if (ev.key === 'Escape') { if (!$('#overlay').hidden) closeOverlay(); else if ($('#sugg')) { U.focusQ = false; $('#sugg').remove(); } return; }
  if (ev.target.id !== 'q') return;
  const list = filtered().slice(0, 6); if (!list.length) return;
  if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') { ev.preventDefault(); U.sg = (U.sg + (ev.key === 'ArrowDown' ? 1 : list.length - 1)) % list.length; $$('#sugg button').forEach((b, k) => b.classList.toggle('on', k === U.sg)); }
  else if (ev.key === 'Enter') { ev.preventDefault(); const m = list[U.sg] || list[0]; U.sel = m.id; U.open = true; U.draft = null; U.focusQ = false; render(); }
});
document.addEventListener('mouseover', (ev) => {
  const el = ev.target.closest && ev.target.closest('[data-tip]'); const tip = $('#tip');
  if (!el) { tip.hidden = true; return; }
  tip.innerHTML = el.getAttribute('data-tip'); tip.hidden = false;
  const r = el.getBoundingClientRect(); const w = tip.offsetWidth;
  tip.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; tip.style.top = (r.top - tip.offsetHeight - 10) + 'px';
});
document.addEventListener('scroll', () => { $('#tip').hidden = true; }, true);
document.addEventListener('click', (ev) => { if (ev.target.id === 'overlay' && !$('.dlg-f:empty')) closeOverlay(); });

/* backup automático del día al abrir la app */
if (!S.backups.some((b) => b.f === rel(0) && b.tipo === 'auto')) {
  const n = S.members.length; S.backups.unshift({ id: 'a' + Date.now().toString(36), f: rel(0), h: nowHM(), kb: 212 + n * 7, tipo: 'auto', n, seed: 0 });
  while (S.backups.length > 14) S.backups.pop();
}
if (!byId(U.sel)) U.sel = sorted()[0].id;
if (!VIEWS.includes(U.view)) U.view = 'socios';
save();
render();
})();
