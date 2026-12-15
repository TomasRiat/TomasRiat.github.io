/* Datos de ejemplo de la demo — Carnicería de ejemplo (demo de portfolio).
   Precios, clientes, stock y movimientos son ilustrativos: todo es ficticio. */
window.SEED = (function () {
  const hoy = new Date();
  const d = (n) => { const x = new Date(hoy); x.setDate(x.getDate() + n); return x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0') + '-' + String(x.getDate()).padStart(2, '0'); };
  const h = (n, hh, mm) => { const x = new Date(hoy); x.setDate(x.getDate() + n); x.setHours(hh, mm, 0, 0); return x.toISOString(); };

  const categorias = [
    { id: 'vacuno', nombre: 'Vacuno' },
    { id: 'cerdo', nombre: 'Cerdo' },
    { id: 'pollo', nombre: 'Pollo' },
    { id: 'achuras', nombre: 'Achuras' },
    { id: 'embutidos', nombre: 'Embutidos' },
    { id: 'elaborados', nombre: 'Elaborados' },
  ];

  // Costos base: lo que se compra. Cada corte "sigue" a una base o a otro corte con un coeficiente.
  const bases = {
    NOV: { nombre: 'Media res novillo', unidad: 'kg', costo: 7900, ultimaCompra: { costo: 8250, fecha: d(-1), prov: 'Frigorífico La Pradera' } },
    CER: { nombre: 'Media res cerdo', unidad: 'kg', costo: 4200, ultimaCompra: { costo: 4200, fecha: d(-3), prov: 'Granja Los Aromos' } },
    POL: { nombre: 'Pollo entero (cajón)', unidad: 'kg', costo: 2900, ultimaCompra: { costo: 2950, fecha: d(-2), prov: 'Avícola del Sur' } },
    ACH: { nombre: 'Achuras (frigorífico)', unidad: 'kg', costo: 3000, ultimaCompra: { costo: 3000, fecha: d(-4), prov: 'Frigorífico La Pradera' } },
    EMB: { nombre: 'Chorizo de proveedor', unidad: 'kg', costo: 4500, ultimaCompra: { costo: 4500, fecha: d(-5), prov: 'Fábrica Don Pepe' } },
  };

  // [id, nombre, categoría, ref (base o corte), coef, stock kg, mínimo kg, rendimiento % en el desposte]
  const raw = [
    ['asado', 'Asado', 'vacuno', 'NOV', 1.45, 86, 40, 10.5],
    ['vacio', 'Vacío', 'vacuno', 'NOV', 1.55, 34, 20, 4.2],
    ['matambre', 'Matambre', 'vacuno', 'NOV', 1.6, 12, 8, 1.5],
    ['entrana', 'Entraña', 'vacuno', 'NOV', 1.75, 4.5, 5, 0.6],
    ['colita', 'Colita de cuadril', 'vacuno', 'NOV', 1.95, 7, 5, 0.9],
    ['cuadril', 'Cuadril', 'vacuno', 'NOV', 1.7, 22, 12, 3.0],
    ['nalga', 'Nalga', 'vacuno', 'NOV', 1.7, 41, 25, 5.5],
    ['bola', 'Bola de lomo', 'vacuno', 'NOV', 1.55, 27, 15, 3.6],
    ['cuadrada', 'Cuadrada', 'vacuno', 'NOV', 1.55, 24, 15, 3.4],
    ['peceto', 'Peceto', 'vacuno', 'NOV', 1.75, 11, 8, 1.8],
    ['lomo', 'Lomo', 'vacuno', 'NOV', 2.55, 9, 6, 1.6],
    ['bife', 'Bife de chorizo', 'vacuno', 'NOV', 1.85, 19, 12, 3.2],
    ['ojo', 'Ojo de bife', 'vacuno', 'NOV', 1.95, 8, 6, 2.0],
    ['roast', 'Roast beef', 'vacuno', 'NOV', 1.25, 26, 15, 4.0],
    ['paleta', 'Paleta', 'vacuno', 'NOV', 1.3, 31, 15, 5.0],
    ['tapa', 'Tapa de asado', 'vacuno', 'NOV', 1.35, 14, 8, 2.5],
    ['tortuguita', 'Tortuguita', 'vacuno', 'NOV', 1.2, 9, 5, 1.5],
    ['osobuco', 'Osobuco', 'vacuno', 'NOV', 0.85, 18, 10, 3.0],
    ['falda', 'Falda', 'vacuno', 'NOV', 0.8, 21, 10, 4.0],
    ['picada', 'Carne picada común', 'vacuno', 'NOV', 0.8, 38, 20, 8.0],
    ['picadaesp', 'Carne picada especial', 'vacuno', 'cuadrada', 0.92, 17, 12, 0],

    ['bondiola', 'Bondiola', 'cerdo', 'CER', 1.75, 16, 8, 9],
    ['pechito', 'Pechito de cerdo', 'cerdo', 'CER', 1.45, 22, 10, 14],
    ['matcerdo', 'Matambre de cerdo', 'cerdo', 'CER', 1.85, 6, 5, 3],
    ['carre', 'Carré de cerdo', 'cerdo', 'CER', 1.55, 14, 8, 12],
    ['solomillo', 'Solomillo', 'cerdo', 'CER', 1.95, 5, 4, 2],
    ['paletacerdo', 'Paleta de cerdo', 'cerdo', 'CER', 1.15, 19, 10, 16],
    ['costilla', 'Costilla de cerdo', 'cerdo', 'CER', 1.3, 12, 8, 10],

    ['pollo', 'Pollo entero', 'pollo', 'POL', 1.0, 64, 30, 0],
    ['pechuga', 'Pechuga', 'pollo', 'POL', 1.75, 23, 12, 30],
    ['patamuslo', 'Pata muslo', 'pollo', 'POL', 1.25, 31, 15, 38],
    ['alitas', 'Alitas', 'pollo', 'POL', 0.9, 9, 6, 10],

    ['chinchu', 'Chinchulines', 'achuras', 'ACH', 1.0, 8, 6, 0],
    ['molleja', 'Molleja', 'achuras', 'ACH', 3.2, 3, 4, 0],
    ['rinon', 'Riñón', 'achuras', 'ACH', 0.75, 5, 3, 0],
    ['higado', 'Hígado', 'achuras', 'ACH', 0.6, 7, 4, 0],
    ['mondongo', 'Mondongo', 'achuras', 'ACH', 0.95, 6, 4, 0],

    ['chorizo', 'Chorizo puro cerdo', 'embutidos', 'EMB', 1.0, 28, 15, 0],
    ['morcilla', 'Morcilla', 'embutidos', 'EMB', 0.75, 14, 8, 0],
    ['parrillera', 'Salchicha parrillera', 'embutidos', 'EMB', 0.95, 11, 6, 0],
    ['bombon', 'Chorizo bombón', 'embutidos', 'EMB', 1.1, 6, 5, 0],

    ['milanalga', 'Milanesa de nalga', 'elaborados', 'nalga', 1.18, 18, 10, 0],
    ['milapeceto', 'Milanesa de peceto', 'elaborados', 'peceto', 1.15, 7, 5, 0],
    ['milapollo', 'Milanesa de pollo', 'elaborados', 'pechuga', 1.2, 12, 8, 0],
    ['milacerdo', 'Milanesa de cerdo', 'elaborados', 'paletacerdo', 1.25, 6, 5, 0],
    ['arrollado', 'Matambre arrollado', 'elaborados', 'matambre', 1.25, 4, 3, 0],
    ['hamburguesa', 'Hamburguesa casera', 'elaborados', 'picadaesp', 1.2, 15, 10, 0],
    ['brochette', 'Brochette de cuadril', 'elaborados', 'cuadril', 1.15, 5, 4, 0],
  ];
  const cortes = {};
  raw.forEach(([id, nombre, cat, ref, coef, stock, minimo, rend], i) => {
    cortes[id] = { id, nombre, cat, ref, coef, stock, minimo, rend, orden: i, cod: String(1001 + i) };
  });

  const margenes = {
    vacuno: { min: 0.45, may: 0.22 },
    cerdo: { min: 0.45, may: 0.22 },
    pollo: { min: 0.40, may: 0.18 },
    achuras: { min: 0.50, may: 0.25 },
    embutidos: { min: 0.40, may: 0.20 },
    elaborados: { min: 0.50, may: 0.28 },
  };

  const clientes = [
    { id: 'fogon', nombre: 'Parrilla El Fogón', tipo: 'may', zona: 'Zona Norte', dir: 'Av. Principal 1450', tel: '555-0101', cond: 'Cuenta corriente 7 días', limite: 2500000, saldo: 1180000 },
    { id: 'estancia', nombre: 'Restaurante La Estancia', tipo: 'may', zona: 'Centro', dir: 'Calle 9 n.º 2280', tel: '555-0102', cond: 'Cuenta corriente 15 días', limite: 3500000, saldo: 2940000 },
    { id: 'tito', nombre: 'Almacén Don Tito', tipo: 'may', zona: 'Zona Oeste', dir: 'Calle 14 n.º 3920', tel: '555-0103', cond: 'Contado contra entrega', limite: 0, saldo: 0 },
    { id: 'sabores', nombre: 'Rotisería Sabores del Oeste', tipo: 'may', zona: 'Zona Oeste', dir: 'Av. de Ejemplo 8150', tel: '555-0104', cond: 'Cuenta corriente 7 días', limite: 1500000, saldo: 1620000 },
    { id: 'puerto', nombre: 'Bodegón La Esquina Vieja', tipo: 'may', zona: 'Centro', dir: 'Av. Central 640', tel: '555-0105', cond: 'Cuenta corriente 15 días', limite: 2000000, saldo: 640000 },
    { id: 'plancha', nombre: 'Hamburguesería La Plancha', tipo: 'may', zona: 'Centro', dir: 'Calle 3 n.º 1120', tel: '555-0106', cond: 'Cuenta corriente 7 días', limite: 1800000, saldo: 420000 },
    { id: 'esquina', nombre: 'Carnicería La Esquina', tipo: 'may', zona: 'Afueras', dir: 'Ruta 5 km 12', tel: '555-0107', cond: 'Contado contra entrega', limite: 0, saldo: 0 },
    { id: 'cantina', nombre: 'Cantina Club Social', tipo: 'may', zona: 'Zona Sur', dir: 'Calle 21 n.º 7250', tel: '555-0108', cond: 'Cuenta corriente 15 días', limite: 1200000, saldo: 310000 },
    { id: 'cf', nombre: 'Consumidor final', tipo: 'min', zona: 'Mostrador', dir: '—', tel: '—', cond: 'Contado', limite: 0, saldo: 0 },
    { id: 'laura', nombre: 'Laura Gómez', tipo: 'min', zona: 'Zona Norte', dir: 'Pasaje 7 n.º 1850', tel: '555-0201', cond: 'Contado', limite: 0, saldo: 0 },
    { id: 'martin', nombre: 'Martín Ruiz', tipo: 'min', zona: 'Zona Norte', dir: 'Calle 11 n.º 1300', tel: '555-0202', cond: 'Contado', limite: 0, saldo: 0 },
    { id: 'sofia', nombre: 'Sofía Herrera', tipo: 'min', zona: 'Zona Sur', dir: 'Calle 30 n.º 980', tel: '555-0203', cond: 'Contado', limite: 0, saldo: 0 },
  ];

  clientes.forEach((c, i) => { c.cod = String(201 + i); });

  const P = (id, cli, canal, dia, turno, modo, estado, items, creado) => ({ id, cli, canal, entrega: { fecha: d(dia), turno, modo }, estado, items: items.map(([c, kg, nota]) => ({ c, kg, nota: nota || '', real: null })), creado, remito: null });
  const pedidos = [
    P(1051, 'estancia', 'may', 0, 'Mañana', 'reparto', 'listo', [['lomo', 6], ['ojo', 8, 'Bifes de 3 cm'], ['vacio', 10], ['molleja', 2]], h(-1, 18, 10)),
    P(1052, 'fogon', 'may', 0, 'Mañana', 'reparto', 'armado', [['asado', 24, 'Tira de 4 costillas'], ['vacio', 12], ['chorizo', 8], ['morcilla', 4], ['chinchu', 3]], h(-1, 19, 2)),
    P(1053, 'plancha', 'may', 0, 'Mañana', 'reparto', 'pendiente', [['picadaesp', 18, 'Picada 2 veces'], ['hamburguesa', 6]], h(0, 7, 40)),
    P(1054, 'puerto', 'may', 0, 'Tarde', 'reparto', 'pendiente', [['nalga', 8, 'Para milanesa, fetas finas'], ['bola', 6], ['osobuco', 5], ['pollo', 10]], h(0, 8, 5)),
    P(1055, 'tito', 'may', 0, 'Tarde', 'retira', 'pendiente', [['picada', 10], ['milanalga', 6], ['patamuslo', 8], ['chorizo', 5]], h(0, 8, 30)),
    P(1056, 'laura', 'min', 0, 'Tarde', 'retira', 'pendiente', [['vacio', 1.5], ['chorizo', 1], ['morcilla', 0.5]], h(0, 9, 12)),
    P(1057, 'cantina', 'may', 1, 'Mañana', 'reparto', 'pendiente', [['asado', 18], ['chorizo', 10], ['pechito', 6], ['parrillera', 4]], h(0, 9, 40)),
    P(1058, 'martin', 'min', 0, 'Tarde', 'reparto', 'pendiente', [['milanalga', 2], ['cuadril', 1.2]], h(0, 10, 3)),
    P(1059, 'sabores', 'may', 1, 'Mañana', 'reparto', 'pendiente', [['pechuga', 12], ['milapollo', 6], ['roast', 8, 'Para horno'], ['paleta', 6]], h(0, 10, 25)),
    P(1048, 'esquina', 'may', 0, 'Mañana', 'retira', 'despachado', [['asado', 20], ['vacio', 8], ['matambre', 4], ['chorizo', 6]], h(-1, 16, 0)),
    P(1049, 'sofia', 'min', 0, 'Mañana', 'retira', 'despachado', [['lomo', 1.2], ['bife', 1.5]], h(-1, 17, 20)),
  ];

  const choferes = [
    { id: 'gus', nombre: 'Gustavo', vehiculo: 'Kangoo refrigerada · AB 123 CD' },
    { id: 'leo', nombre: 'Leo', vehiculo: 'Fiorino refrigerada · AE 456 FG' },
    { id: 'retira', nombre: 'Retira el cliente', vehiculo: '—' },
  ];

  const usuarios = {
    admin: { nombre: 'Del Valle', rol: 'Dueños', inicial: 'DV', plantilla: 'duenios', activo: true },
    ventas: { nombre: 'Carla', rol: 'Ventas y mostrador', inicial: 'CA', plantilla: 'ventas', activo: true },
    deposito: { nombre: 'Ramón', rol: 'Depósito y armado', inicial: 'RA', plantilla: 'deposito', activo: true },
    porton: { nombre: 'Sergio', rol: 'Control de portón', inicial: 'SE', plantilla: 'porton', activo: true },
  };

  // Ventas de los últimos 7 días en millones de pesos (ejemplo), para el gráfico del panel
  const ventas7 = [
    { d: d(-6), may: 3.9, min: 1.6 }, { d: d(-5), may: 4.4, min: 1.8 }, { d: d(-4), may: 3.6, min: 2.1 },
    { d: d(-3), may: 5.2, min: 2.6 }, { d: d(-2), may: 6.1, min: 3.4 }, { d: d(-1), may: 4.8, min: 1.9 }, { d: d(0), may: 2.7, min: 0.9 },
  ];

  const salidas = [
    { id: 1, fecha: h(0, 7, 5), tipo: 'traslado', ref: 'Mostrador', detalle: [['asado', 14], ['vacio', 6], ['milanalga', 5], ['picada', 8]], chofer: null, controlo: 'Ramón', estado: 'ok', motivo: 'Reposición de mostrador' },
    { id: 2, fecha: h(0, 7, 40), tipo: 'pedido', ref: 'HC 000731', pedido: 1048, detalle: [['asado', 20.4], ['vacio', 7.9], ['matambre', 4.1], ['chorizo', 6]], chofer: 'retira', controlo: 'Ramón', estado: 'ok', erpDoc: 'R 0003-00012451' },
    { id: 3, fecha: h(0, 8, 15), tipo: 'pedido', ref: 'HC 000732', pedido: 1049, detalle: [['lomo', 1.25], ['bife', 1.46]], chofer: 'retira', controlo: 'Carla', estado: 'ok', erpDoc: 'R 0003-00012452' },
    { id: 4, fecha: h(0, 8, 50), tipo: 'merma', ref: 'Sin pedido', detalle: [['higado', 1.2]], chofer: null, controlo: 'Ramón', estado: 'sinautorizar', motivo: 'Corte en mal estado' },
  ];

  const historial = [
    { fecha: h(-6, 9, 0), usuario: 'Del Valle', motivo: 'Subió media res de cerdo: $4.000 → $4.200 / kg', cortes: 14, prom: 5.0 },
    { fecha: h(-13, 9, 20), usuario: 'Del Valle', motivo: 'Ajuste de margen mayorista en elaborados: 25 % → 28 %', cortes: 7, prom: 2.4 },
    { fecha: h(-20, 8, 45), usuario: 'Del Valle', motivo: 'Subió media res novillo: $7.500 → $7.900 / kg', cortes: 28, prom: 5.3 },
  ];

  const movimientos = [
    { fecha: h(-1, 6, 30), tipo: 'ingreso', detalle: '8 medias reses novillo · 912 kg · Frigorífico La Pradera (remito 0004-118730)', kg: 912, usuario: 'Ramón' },
    { fecha: h(-1, 7, 10), tipo: 'desposte', detalle: 'Desposte de 4 medias reses novillo (456 kg): 342 kg en cortes, 114 kg de hueso y grasa', kg: 342, usuario: 'Ramón' },
    { fecha: h(-2, 6, 50), tipo: 'ingreso', detalle: '12 cajones de pollo · 216 kg · Avícola del Sur', kg: 216, usuario: 'Ramón' },
  ];

  const pagos = [
    { cli: 'estancia', fecha: h(-4, 12, 0), monto: 1800000, medio: 'Transferencia' },
    { cli: 'fogon', fecha: h(-3, 11, 0), monto: 950000, medio: 'Efectivo' },
    { cli: 'sabores', fecha: h(-9, 15, 0), monto: 700000, medio: 'Transferencia' },
  ];

  return { categorias, bases, cortes, margenes, clientes, pedidos, choferes, usuarios, ventas7, salidas, historial, movimientos, pagos, redondeo: { min: 50, may: 10 }, remitoSig: 733, pedidoSig: 1060,
    erp: { sync: h(0, 7, 0), expListas: h(-6, 9, 5), preciosPend: false, log: [
      { fecha: h(0, 7, 0), dir: 'in', txt: 'Artículos y clientes actualizados desde SisGes (48 artículos, 12 clientes con saldo)' },
      { fecha: h(-1, 18, 30), dir: 'out', txt: '2 pedidos armados enviados a SisGes con el peso real, para remito y factura' },
      { fecha: h(-6, 9, 5), dir: 'out', txt: 'Listas de precios mayorista y minorista exportadas a SisGes' },
    ] } };
})();
