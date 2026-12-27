/* Episodio 004: ¿Y cuánto era del café?
   Para calibrar sobre otras capturas cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
import { crearCampanilla, crearMarcas } from './piezas.js';

const config = {
  numero: '004', titulo: '¿Y cuánto era del café?',
  duracion: 92,
  escenas: [
    [0, 'Extras en el hotel'], [11, 'El misterio de los papelitos'], [26, 'Fugas de dinero'], [39.6, 'Todo en un mismo lugar'],
    [49, 'Consumos en RoomDesk'], [75, 'Cuentas claras'], [86, 'Cierre'],
  ],
  // Dos pantallas reales del mismo tamaño: el Dashboard y la sección Consumo (la que se abre con el clic)
  captura: 'roomdesk_ui.png', pantallaConsumo: 'roomdesk_consumo.png',
  // ---- COORDENADAS SOBRE LAS CAPTURAS: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = captura completa)
    vistas: {
      menu:     { x: 0.17, y: 0.36, zoom: 3.0 },      // Dashboard: menú izquierdo
      anadir:   { x: 0.82, y: 0.22, zoom: 2.7 },      // Consumo: botón Añadir Registro
      tabla:    { x: 0.685, y: 0.74, zoom: 2.45 },    // Consumo: concepto, categoría e importe
      ingresos: { x: 0.86, y: 0.26, zoom: 3.1 },      // Dashboard: tarjeta INGRESOS DEL MES
      cuenta:   { x: 0.604, y: 0.40, zoom: 2.9 },     // Consumo: cuenta abierta de la 302
    },
    // marcas = recuadros luminosos: rect + color + etiqueta opcional (lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      menu:     { x: 0.0165, y: 0.4130, w: 0.1755, h: 0.0465, color: '#ffd23f' },
      anadir:   { x: 0.8420, y: 0.0900, w: 0.1310, h: 0.0430, color: '#46d7ff' },
      filas:    { x: 0.4980, y: 0.7625, w: 0.3750, h: 0.2340, color: '#46e08a' },
      tarjeta:  { x: 0.7920, y: 0.1930, w: 0.1810, h: 0.1565, color: '#ffd23f' },
      monto:    { x: 0.8010, y: 0.2620, w: 0.1190, h: 0.0490, color: '#ffd23f' },
      extras:   { x: 0.8010, y: 0.3085, w: 0.0950, h: 0.0245, color: '#46e08a', etiqueta: 'Consumos', lado: 'abajo' },
      cuenta:   { x: 0.4900, y: 0.2395, w: 0.2290, h: 0.3355, color: '#46d7ff' },
      linea:    { x: 0.4980, y: 0.3625, w: 0.2120, h: 0.0225, color: '#46e08a' },
      checkout: { x: 0.6055, y: 0.4530, w: 0.1005, h: 0.0405, color: '#ffd23f' },
    },
  },
  fondo: 'lobby_llaves.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep4/es/', en: './audio/ep4/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [1, 7.4, 'HUÉSPED', '¡Hola! Ya vengo a hacer mi check-out de la 302. ¿Me puedes dar el total con los cafés y las aguas que pedí ayer?', '01_huesped.mp3'],
  [7.4, 9.8, 'YETI', '¡Con mucho gusto! Déjeme sumar sus extras...', '02_yeti.mp3'],
  [9.8, 16, 'NARRADOR', 'En un hotel, los ingresos no vienen solo de las habitaciones: bebidas, snacks y servicios adicionales también cuentan.', '03_narrador.mp3'],
  [16, 22.9, 'YETI', 'A ver... aquí dice “dos cafés”... ¿o dice “dos camas”? ¿Y este recibo de agua era de la 302 o de la 101?', '04_yeti.mp3'],
  [22.9, 26, 'YETI', '¡Ay no! ¡Creo que perdí la nota del desayuno!', '05_yeti.mp3'],
  [26, 29.4, 'COMPAÑERO', '¿Sigues anotando los consumos en papelitos sueltos?', '06_companero.mp3'],
  [29.4, 31.8, 'YETI', '¡Es que fueron solo un par de cafés!', '07_yeti.mp3'],
  [31.8, 39.6, 'NARRADOR', 'Cuando los consumos extra no se registran al momento, se pierden cobros, se retrasa el check-out y las cuentas del mes nunca cuadran.', '08_narrador.mp3'],
  [39.6, 44.2, 'COMPAÑERO', 'En RoomDesk puedes llevar el control de cada consumo ligado directamente al sistema.', '09_companero.mp3'],
  [44.2, 46.4, 'YETI', '¿Sin papelitos ni calculadora?', '10_yeti.mp3'],
  [46.4, 49, 'COMPAÑERO', 'Sin papelitos. Mira qué fácil es.', '11_companero.mp3'],
  [49, 57.3, 'COMPAÑERO', 'En el menú izquierdo tienes la sección de Consumo, donde registras cada bebida, snack o servicio extra en el instante en que el huésped lo pide.', '12_companero.mp3'],
  [57.3, 65.7, 'NARRADOR', 'Cada extra queda guardado y se refleja automáticamente en el resumen de ingresos del mes, mostrando exactamente cuánto corresponde a consumos.', '13_narrador.mp3'],
  [65.7, 71, 'COMPAÑERO', 'Así, cuando llega la hora del check-out, ya tienes el monto claro y sin errores.', '14_companero.mp3'],
  [71, 75, 'YETI', '¡Ohhh! ¡Adiós a los papelitos perdidos!', '15_yeti.mp3'],
  [75, 79.5, 'YETI', '¡Listo! Su cuenta total con los cafés y las aguas, exacta al centavo.', '16_yeti.mp3'],
  [79.5, 82.4, 'COMPAÑERO', 'Así se cuida cada ingreso del hotel.', '17_companero.mp3'],
  [82.4, 86, 'NARRADOR', 'Porque cada detalle suma para que tu negocio crezca.', '18_narrador.mp3'],
  [86, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '19_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'calma'], [1.05, 'saluda'], [2.6, 'timido'], [4.6, 'pensando'], [7.4, 'saluda'], [8.8, 'guino'], [9.8, 'feliz'],
  [11.2, 'pensando'], [13.4, 'confundido'], [15.8, 'pensando'], [18.2, 'confundido'], [20.4, 'nervioso'], [22.8, 'panico'], [24, 'nervioso'],
  [26.2, 'timido'], [29.4, 'nervioso'], [31.8, 'timido'], [35, 'agotado'],
  [39.6, 'pensando'], [42, 'timido'], [44.2, 'pensando'], [46.6, 'saluda'],
  [69, 'pensando'], [70.9, 'panico'], [72.6, 'saluda'], [74.2, 'feliz'],
  [75, 'saluda'], [76.8, 'guino'], [79.3, 'feliz'], [80.4, 'risa'], [82.4, 'calma'], [84.2, 'risa'],
  [86, 'timido'], [89, 'calma'], [90.4, 'timido'],
];

// Lo que este episodio agrega o cambia del estado inicial del motor
const nota = (x, y, rot) => ({ x, y, rot, k: 0, tiembla: 0 });
const estado = {
  yeti: { x: 400, k: .86 }, monitor: { x: 118, k: .56 }, taza: { x: 262, k: .5 }, tel: { k: 0 },
  campana: { x: 742, k: .78, vibra: 0, onda: 0 }, ding: { k: 0 },
  n0: nota(178, 1010, -.12), n1: nota(905, 640, .1), n2: nota(160, 610, .14), n3: nota(912, 985, -.08), papelesAtras: 0,
  calc: { x: 540, y: 1140, k: 0, rot: 0, loca: 0, atras: 0 },
  pantalla: 0,                                                 // 0 = Dashboard, 1 = Consumo
  clic: { x: 0, y: 0, f: 0 }, cuenta: { x: 540, y: 1050, k: 0, rot: 0, check: 0 }, tazaMano: 0,
  marcas: Object.fromEntries(Object.keys(config.ui.marcas).map(k => [k, 0])),
};

let dibCampana, dibMarcas;
const PANTALLA_CALC = ['888?', 'ERR', '7x9=?', '0.0?', '???', '$%&!', '12+?', '-888'];

async function construir(kit) {
  const { T, O, mundo, plano, capa, cargar, texLienzo, texTexto, CONFIG } = kit;
  const [cafes, agua, mancha, desayuno, calc, cuenta, camp, taza, d1, n101, consumo] = await Promise.all([
    cargar('props/nota_cafes.png', 260, 240), cargar('props/nota_agua.png', 250, 290), cargar('props/nota_mancha.png', 270, 250), cargar('props/nota_desayuno.png', 270, 220), cargar('props/calculadora.png', 340, 430),
    cargar('props/cuenta.png', 384, 450), cargar('props/campanilla.png', 300, 220), cargar('props/taza.png', 300, 236), cargar('props/llave_D1.png', 400, 520), cargar('props/llave_101.png', 400, 520), cargar(CONFIG.pantallaConsumo, 1920, 1200)]);
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  T.consumo = consumo; dibCampana = crearCampanilla(kit, camp); dibMarcas = crearMarcas(kit, CONFIG.ui.marcas, T.ui.image);
  [[d1, 936], [n101, 534]].forEach(([tex, y]) => { const m = en(plano(tex, 86, 112, 4), -420); m.position.x = 1001 - 740; m.position.y = 1315 - y; });   // llaves colgadas en el casillero
  O.notas = [[cafes, 260, 240], [agua, 250, 290], [mancha, 270, 250], [desayuno, 270, 220]].map(([tex, w, h]) => en(plano(tex, w, h, 36), 90));
  O.calc = en(plano(calc, 340, 430, 37), 130);
  O.calcTxt = PANTALLA_CALC.map(s => en(plano(texLienzo(248, 82, c => { c.font = '900 66px Nunito, monospace'; c.textAlign = 'right'; c.textBaseline = 'middle'; c.fillStyle = '#22362b'; c.fillText(s, 236, 45); }), 248, 82, 37.5), 131));
  O.saltan = ['888?', 'ERR', '?', '7x9', '?!', '%'].map((s, i) => en(plano(texTexto(s, 120, ['#fff', i % 2 ? '#ffc6b8' : '#cfeec0'], i % 2 ? '#8d2f25' : '#23503f', 420, 220), 210, 110, 38), 132));
  O.ding = en(plano(texTexto('¡DING!', 170, ['#ffe98a', '#f7a531'], '#5a2e12', 760, 300), 500, 197, 45), 60);
  O.cuenta = en(plano(cuenta, 384, 450, 37), 130);
  O.sello = en(plano(texLienzo(160, 160, c => {
    c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
  }), 150, 150, 38), 131);
  O.tazaMano = en(plano(taza, 300, 236, 135), 6);
  O.clic = [0, 1].map(() => capa(texLienzo(256, 256, c => { c.lineWidth = 14; c.strokeStyle = '#ffe27a'; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke(); }), 1, 1, 14));
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, prop, u }) {
  const { cam, yeti, vet, monitor, taza, ui, cursor, campana, calc, cuenta, marcas, clic } = S, V = u.vistas, notas = [S.n0, S.n1, S.n2, S.n3];
  const vista = (t, dur, v, extra = {}, e = 'sine.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };
  const centro = id => ({ x: u.marcas[id].x + u.marcas[id].w * .6, y: u.marcas[id].y + u.marcas[id].h * .6 });
  const pulsa = (t, id) => { a(cursor, t, .1, { k: .78 }); a(cursor, t + .1, .3, { k: 1 }, 'back.out(3)'); a(clic, t, .001, centro(id)); tl.fromTo(clic, { f: 0 }, { f: 1, duration: .8, ease: 'power1.out', immediateRender: false }, t + .05); };
  // cambia de pantalla con un parpadeo de la tarjeta y aparece ya enfocada en la vista v
  const cambia = (t, pantalla, v) => { a(ui, t, .14, { a: .06 }, 'power2.in'); a(S, t + .14, .001, { pantalla }); if (v) a(ui, t + .141, .001, { cx: v.x, cy: v.y, zoom: v.zoom * .9 }); a(ui, t + .16, .22, { a: 1 }, 'power2.out'); if (v) a(ui, t + .16, .7, { zoom: v.zoom }, 'power2.out'); };

  // ESCENA 1: Extras en el hotel (0-11)
  a(S, .1, .5, { chip: 1 }, 'back.out(1.7)'); a(S, 4.2, .4, { chip: 0 }, 'back.in(1.7)');
  a(campana, 1, .04, { vibra: 1 }); a(campana, 1.2, 1, { vibra: 0 }); tl.fromTo(campana, { onda: 0 }, { onda: 1, duration: 1.5, ease: 'none', immediateRender: false }, 1);
  pop(S.ding, 1); a(S.ding, 2.5, .25, { k: 0 }, 'back.in(2)'); salto(yeti, 1.05, 110, .6); aplasta(yeti, 1.65, .8); a(cam, 1.6, 8.6, { zoom: 1.08, y: 925 }, 'sine.inOut');
  salto(yeti, 7.4, 70); aplasta(yeti, 7.9); salto(yeti, 8.9, 45);

  // ESCENA 2: El misterio de los papelitos (11-26)
  a(cam, 10.6, .6, { zoom: 1, y: 960 }); a(yeti, 10.6, .5, { x: 540, y: 1390, k: .8 }); [monitor, taza, campana].forEach(o => a(o, 10.5, .25, { k: 0 }, 'back.in(1.7)'));
  notas.forEach((n, i) => { const t = 11.2 + i * .55; tl.fromTo(n, { k: 0, rot: n.rot + (i % 2 ? 1.4 : -1.4) }, { k: 1, rot: n.rot, duration: .6, ease: 'back.out(2)', immediateRender: false }, t); });
  a(S, 13, .5, { sudor: .4, destellos: 0 }); a(yeti, 15.8, .3, { rot: -.05 }); a(S.n0, 16, .3, { k: 1.25 }, 'back.out(2)'); a(S.n0, 19, .3, { k: 1 });
  pop(calc, 17, { k: .76 }); a(calc, 17.3, .3, { loca: 1 }); salto(yeti, 17, 45); a(yeti, 17.4, .5, { temblor: .35, rot: 0 });
  a(S.n1, 19.4, .3, { k: 1.25 }, 'back.out(2)'); a(S.n1, 22.2, .3, { k: 1 }); a(S, 20.4, .5, { sudor: 1, frio: .15 }); a(yeti, 20.4, .4, { temblor: .7 }); notas.forEach(n => a(n, 20.4, .5, { tiembla: 1 }));
  a(cam, 22.8, .4, { zoom: 1.32, y: 860 }, 'power4.out'); golpe(22.8, 24); a(S, 22.8, .1, { lineas: .9 }); a(S, 23.7, .4, { lineas: 0 }); salto(yeti, 22.8, 80); a(S.n3, 23, .35, { k: 1.1, x: 812, y: 985 }, 'back.out(2.4)');

  // ESCENA 3: Fugas de dinero (26-39.6)
  a(cam, 25.8, .5, { zoom: 1, y: 960 }); a(yeti, 25.8, .6, { x: 262, k: .74, y: 1370, temblor: .15 }); a(calc, 25.8, .6, { x: 500, y: 1125, k: .6, loca: .35 });
  [[118, 1085], [560, 560], [112, 540], [545, 790]].forEach(([x, y], i) => a(notas[i], 25.8, .7, { x, y, k: i ? .72 : .66, tiembla: .3 }, 'back.out(1.2)'));
  a(vet, 25.9, 1.2, { x: 850 }, 'power1.out'); a(vet, 25.9, .15, { anda: 1 }); a(vet, 26.95, .15, { anda: 0 });
  for (let i = 0; i < 3; i++) { a(vet, 27.2 + i * .5, .25, { rot: .085 }, 'sine.inOut'); a(vet, 27.45 + i * .5, .25, { rot: -.085 }, 'sine.inOut'); } a(vet, 28.7, .3, { rot: 0 });     // niega con la cabeza
  salto(yeti, 29.5, 60); a(yeti, 29.5, .3, { temblor: .5 }); a(cam, 32, 6.6, { zoom: 1.08, y: 930 }, 'sine.inOut'); a(yeti, 35, .5, { rot: -.09, temblor: 0 }); a(S, 35, .6, { sudor: .4 }); a(calc, 35, .4, { loca: 0 });

  // ESCENA 4: Todo en un mismo lugar (39.6-49)
  a(cam, 39.3, .7, { zoom: 1, y: 960 }); a(S, 39.5, .6, { sudor: 0, frio: 0, calor: .7 }); a(yeti, 39.5, .4, { rot: 0 }, 'back.out(2)'); a(vet, 39.4, .3, { feliz: 1 }); a(vet, 43.6, .2, { feliz: 0 });
  a(S, 39.7, .001, { papelesAtras: 1 }); a(calc, 39.7, .001, { atras: 1 }); notas.forEach((n, i) => { a(n, 39.7 + i * .1, .7, { y: 1500, rot: n.rot + (i % 2 ? 1.2 : -1.2) }, 'back.in(1.4)'); a(n, 40.5 + i * .1, .001, { k: 0 }); }); a(calc, 39.9, .7, { y: 1560, rot: .4 }, 'back.in(1.4)'); a(calc, 40.7, .001, { k: 0 });
  a(monitor, 40.8, .001, { x: 505 }); pop(monitor, 41, { k: .7 }); a(monitor, 42.4, .5, { luz: 1 }, 'back.out(2)'); a(vet, 42.3, .45, { x: 862, brazo: -.72, senala: 1, rot: .03 }, 'back.out(1.6)');
  a(yeti, 42.6, .5, { rot: -.07 }); a(yeti, 46.4, .4, { rot: 0 }); salto(yeti, 44.3, 45); salto(yeti, 46.7, 45);
  a(cam, 42.4, 4.4, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 47.1, 1.3, { zoom: 5.4, x: 505, y: 1029 }, 'power3.in');
  a(S, 47.9, .45, { destello: 1 }, 'power2.in'); a(S.marca, 48.05, .4, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 48.85, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 48.5, .001, { zoom: 1, x: 540, y: 960 }); a(S, 48.5, .001, { velo: .93 }); a(ui, 48.5, .001, { a: 1 }); a(S, 48.8, .5, { destello: 0 }); a(vet, 48.5, .001, { brazo: 0, senala: 0, rot: 0, x: 850 });

  // ESCENA 5: Consumos en RoomDesk (49-75)
  // menú izquierdo: clic en Consumo
  vista(49.4, 1.5, V.menu, { h: 1040, y: 740 }, 'power2.inOut'); a(cursor, 50.4, .3, { a: 1 }); tl.fromTo(cursor, { x: .27, y: .58 }, { ...centro('menu'), duration: 1.1, ease: 'power2.inOut', immediateRender: false }, 50.5);
  a(marcas, 51.4, .35, { menu: 1 }, 'back.out(1.8)'); pulsa(52.5, 'menu'); a(marcas, 52.8, .1, { menu: 0 }); cambia(52.75, 1, V.anadir);
  // sección Consumo: Añadir Registro y la lista de extras
  a(cursor, 53, .001, { x: .72, y: .3 }); a(cursor, 53.1, .8, centro('anadir')); a(marcas, 53.7, .35, { anadir: 1 }, 'back.out(1.8)'); pulsa(54.3, 'anadir'); a(marcas, 54.9, .2, { anadir: 0 });
  vista(54.9, 1.2, V.tabla, {}, 'power2.inOut'); a(cursor, 55, 1, { x: .60, y: .80 }); a(marcas, 56, .4, { filas: 1 }, 'back.out(1.6)'); a(cursor, 56.2, 2.2, { y: .955 }, 'sine.inOut'); a(marcas, 59.6, .2, { filas: 0 });
  // de vuelta al Dashboard: INGRESOS DEL MES y cuánto es de consumos
  a(cursor, 59.5, .2, { a: 0 }); cambia(59.7, 0, V.ingresos); a(marcas, 60.5, .35, { tarjeta: 1 }, 'back.out(1.8)'); a(marcas, 61.7, .2, { tarjeta: 0 }); a(marcas, 61.75, .35, { monto: 1 }, 'back.out(1.8)'); a(marcas, 63, .2, { monto: 0 });
  a(marcas, 63.1, .4, { extras: 1 }, 'back.out(2.4)'); a(ui, 63, 1, { zoom: V.ingresos.zoom * 1.25, cx: V.ingresos.x - .005, cy: V.ingresos.y + .035 }, 'power2.out'); a(marcas, 65.6, .15, { extras: 0 });
  // la cuenta abierta de la 302, lista para el check-out
  cambia(65.7, 1, V.cuenta); a(marcas, 66.4, .35, { cuenta: 1 }, 'back.out(1.6)'); a(marcas, 67.3, .35, { linea: 1 }, 'back.out(1.8)'); a(cursor, 67.4, .001, { x: .75, y: .55 }); a(cursor, 67.4, .25, { a: 1 }); a(cursor, 67.5, .8, centro('checkout'));
  a(marcas, 68, .3, { checkout: 1 }, 'back.out(1.8)'); pulsa(68.3, 'checkout'); a(marcas, 68.9, .15, { cuenta: 0, linea: 0, checkout: 0 }); a(cursor, 68.8, .15, { a: 0 }); a(monitor, 60, .001, { ui: 1 });
  a(ui, 69, 1, { zoom: 1, cx: .5, cy: .5, w: 640, h: 640 / prop, y: 292 }); a(S, 69.1, .8, { velo: 0, calor: .9 });
  salto(yeti, 70.95, 115, .7); aplasta(yeti, 71.65, .74); a(yeti, 71, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 72.5, .1, { estrellas: 0 });
  a(S, 71, .2, { destellos: 1.4 }); pop(S.ohhh, 71); a(S.ohhh, 73.7, .25, { k: 0 }, 'back.in(2)'); a(vet, 72, .3, { feliz: 1 }); salto(yeti, 72.7, 55);

  // ESCENA 6: Cuentas claras (75-86). Los papelitos vuelan en arco fuera de cuadro
  a(ui, 74.2, .5, { a: 0, y: 60 }, 'power2.in'); a(monitor, 74.3, .3, { k: 0 }, 'back.in(1.7)'); a(cam, 74.3, .6, { zoom: 1.1, y: 985 }); a(cam, 77, 8, { zoom: 1, y: 960 }, 'sine.inOut'); a(S, 73.2, .001, { papelesAtras: 0 });
  notas.forEach((n, i) => {
    const t = 75.15 + i * .16, d = i % 2 ? 1 : -1; a(n, 74.5, .001, { x: 262 + (i - 1.5) * 26, y: 1030, k: 0, rot: i * .4, tiembla: 0 }); a(n, 74.55 + i * .05, .3, { k: .8 }, 'back.out(2)');
    a(n, t, 1.15, { x: 540 + d * (780 + i * 40), rot: d * 9 }, 'none'); a(n, t, .5, { y: 300 + i * 50 }, 'power2.out'); a(n, t + .5, .65, { y: 1150 }, 'power2.in'); a(n, t + 1.16, .001, { k: 0 });
  });
  salto(yeti, 75.1, 90); aplasta(yeti, 75.6); a(cuenta, 76.3, .001, { x: 300, y: 1130 }); a(cuenta, 76.3, .6, { x: 548, y: 1085, k: .74, rot: -.04 }, 'back.out(1.7)'); a(cuenta, 77.3, .45, { check: 1 }, 'back.out(3)'); golpe(77.35, 8, .25); a(S, 76.3, .4, { destellos: 1 });
  for (let i = 0; i < 3; i++) { a(vet, 79.6 + i * .6, .3, { rot: .05 }); a(vet, 79.9 + i * .6, .3, { rot: -.02 }); } a(vet, 81.5, .3, { rot: 0 });
  for (let i = 0; i < 3; i++) { salto(yeti, 80.5 + i * .45, 45, .4); salto(vet, 80.5 + i * .45, 26, .4); salto(yeti, 84.2 + i * .45, 55, .4); salto(vet, 84.2 + i * .45, 32, .4); }
  a(S, 85.6, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (86-92), con su taza de café entre las patas
  a(yeti, 86, .001, { x: 540, y: 1362, k: .68, frente: 1 }); a(vet, 86, .001, { x: 1700, feliz: 0 }); a(cuenta, 86, .001, { k: 0, check: 0 }); a(S, 86, .001, { tazaMano: 1 });
  a(S, 86.02, .5, { destello: 0 }); a(S, 86, .2, { destellos: 1.6 });
  a(S.titulo, 86.35, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.1, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 9; i++) { salto(yeti, 86.2 + i * .62, i % 2 ? 40 : 62, .56); aplasta(yeti, 86.76 + i * .62, .93); }
  a(yeti, 86.5, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 87.6, .15, { estrellas: 0 }); a(cam, 86, 6, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, T, X, Y, poner, rnd, lim }, t) {
  const vib = dibCampana(S.campana, t), tic = Math.floor(t * 30), y = S.yeti;
  poner(O.ding, S.campana.x + 20 + vib * 5, 905, S.ding.k, .1 + vib * .03);
  // Papelitos
  O.notas.forEach((m, i) => {
    const n = S['n' + i], tem = (rnd(tic + i * 71) - .5) * 14 * n.tiembla;
    poner(m, n.x + tem, n.y + Math.sin(t * 1.9 + i * 1.7) * 13 * Math.min(1, n.k), n.k, n.rot + Math.sin(t * 2.3 + i * 2) * .05 + tem * .006); m.renderOrder = S.papelesAtras > .5 ? 28 + i * .1 : 36 + i * .1;
  });
  // Calculadora: rebota con cada clic y la pantalla se vuelve loca
  const c = S.calc, clicK = Math.floor(t / .22), golpe = Math.exp(-(t / .22 - clicK) * 5) * c.loca, rot = c.rot + (rnd(clicK) - .5) * .13 * c.loca, cx = c.x + (rnd(tic + 9) - .5) * 12 * c.loca, cy = c.y - golpe * 14, k = c.k * (1 + golpe * .035);
  poner(O.calc, cx, cy, k, rot); O.calc.renderOrder = c.atras > .5 ? 28.6 : 37;
  const idx = c.loca > .05 ? clicK % PANTALLA_CALC.length : 1, dx = 0, dy = 114 * k;                 // texto dentro de la pantalla verde
  O.calcTxt.forEach((m, i) => { poner(m, cx + dx - Math.sin(rot) * dy, cy - Math.cos(rot) * dy, k, rot); m.visible &&= i === idx; m.renderOrder = O.calc.renderOrder + .3; });
  O.saltan.forEach((m, i) => { const f = (t * .8 + i / 6) % 1, lado = i % 2 ? 1 : -1; poner(m, c.x + lado * (70 + f * 190 + i * 8) * c.k, c.y - 190 * c.k - Math.sin(f * Math.PI * .62) * 330 * c.k, c.loca * c.k * Math.sin(f * Math.PI), lado * f * .5); });
  // Cuenta limpia con su check
  const q = S.cuenta, qy = q.y + Math.sin(t * 2.4) * 8; poner(O.cuenta, q.x, qy, q.k, q.rot + Math.sin(t * 1.8) * .025); poner(O.sello, q.x - 178 * q.k, qy + 205 * q.k, q.check * q.k * (1 + .05 * Math.sin(t * 5)), .1);
  // Taza en las patas del Yeti, con vapor
  const kt = S.tazaMano, tx = y.x + 6 * y.k, ty = y.y - 385 * y.k * y.sy - y.salto; poner(O.tazaMano, tx + 14, ty, kt * y.k * .98, Math.sin(t * 1.9) * .03);
  if (kt > .5) { const v = O.vapor, u = v.material.uniforms; v.visible = true; v.renderOrder = 136; u.t.value = t; u.a.value = 1.3; u.k.value = .95; u.o.value.set(X(tx) - 6, Y(ty - 85 * y.k), 8); } else O.vapor.renderOrder = 37;
  // Pantallas, marcas y onda del clic
  O.ui.material.uniforms.map.value = S.pantalla > .5 ? T.consumo : T.ui; dibMarcas(S.marcas, t);
  const L = S.clic, V = O.vista; O.clic.forEach((m, i) => { m.visible = false; if (!V || S.ui.a < .5) return; const f = lim(L.f * 1.3 - i * .3), d = 30 + f * 230; poner(m, V.px(L.x), V.py(L.y), 1); m.scale.set(d, d, 1); m.material.opacity = (1 - f) * .95; m.visible = f > 0 && f < 1; });
}

function musica({ tramo, feliz, tenso }) {
  tramo(0, 1, .25, feliz, .12, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(2.2, 11, .25, feliz, .15, [0, 2, 3, 2, 1, 2, 3, 1]); tramo(11.2, 17, .25, tenso, .12, [0, 2, 1, 3, 0, 2, 3, 1]);
  tramo(17, 26, .1875, tenso, .12, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(26.5, 39.3, .25, tenso, .11, [0, 2, 1, 2, 0, 3, 1, 2]); tramo(39.8, 47.2, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]);
  tramo(49, 70.8, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(71.6, 86, .25, feliz, .18, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(86, 91, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const ding = (t, v = .2) => [[2093, 1.9, 1], [4186, 1.1, .4], [5588, .7, .22], [6270, .4, .14]].forEach(([f, d, k]) => nota(t, f, d, v * k));
  const chispa = (t, v = .1) => { brillo(t, v); nota(t + .24, 2637, .6, v * .7); }, arruga = (t, v = .3) => { for (let i = 0; i < 7; i++) ruido(t + i * .045 + rnd(i + t) * .03, .04, v * (.5 + rnd(i * 3 + t)), 2200 + rnd(i * 7 + t) * 3500); };
  const tecla = t => { ruido(t, .022, .5, 2600); nota(t, 1300 + rnd(Math.round(t * 50)) * 500, .04, .035, 'square'); };
  clic(1); ding(1); boing(1.05); boing(7.4); boing(8.9);
  for (let i = 0; i < 4; i++) arruga(11.2 + i * .55); boing(17, .16);
  for (let i = 0; 17.38 + i * .22 < 25.8; i++) if (i % 7 !== 6) tecla(17.38 + i * .22); [19.4, 21.8].forEach(t => { nota(t, 220, .16, .1, 'square'); nota(t + .18, 175, .26, .1, 'square'); });   // ERR
  nota(22.8, 170, .7, .3, 'sawtooth', 60); arruga(23, .35); for (let i = 0; i < 4; i++) ruido(26 + i * .3, .05, .5, 320); [27.2, 27.7, 28.2].forEach(t => nota(t, 330, .14, .07, 'triangle', 260)); boing(29.5);
  nota(35, 380, .8, .11, 'triangle', 140); barrido(39.8, .6, .35); arruga(40.2); nota(40.3, 500, .5, .1, 'triangle', 120); boing(41); brillo(42.4, .08); nota(47, 120, 1.4, .16, 'sawtooth', 900); brillo(48.1, .12);
  nota(51.4, 880, .25, .09, 'triangle', 1175); clic(52.5); nota(52.8, 660, .22, .08, 'triangle', 1100); clic(54.3); nota(54.35, 1047, .25, .09, 'triangle', 1319); for (let i = 0; i < 4; i++) nota(56.1 + i * .16, 784 * 1.122 ** i, .2, .07, 'triangle');
  nota(59.8, 660, .22, .08, 'triangle', 1100); nota(60.5, 880, .25, .09, 'triangle', 1175); nota(61.75, 988, .25, .09, 'triangle'); nota(63.1, 1319, .16, .11, 'triangle'); nota(63.24, 1760, .45, .11, 'triangle'); brillo(63.3, .06);
  nota(65.8, 660, .22, .08, 'triangle', 1100); nota(66.4, 880, .25, .08, 'triangle'); nota(67.3, 1175, .25, .08, 'triangle'); clic(68.3);
  boing(70.95, .22); chispa(71.05, .13); brillo(71.5, .09);
  arruga(74.6); for (let i = 0; i < 4; i++) { barrido(75.15 + i * .16, .45, .5); nota(75.15 + i * .16, 500 + i * 90, .5, .07, 'sine', 1500 + i * 150); } boing(76.3); nota(77.3, 1047, .18, .13, 'triangle'); nota(77.45, 1568, .5, .14, 'triangle'); chispa(77.5, .09);
  boing(80.5); boing(84.2); brillo(86.1, .1); boing(86.35, .2); brillo(87.1, .1); brillo(89.4, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
