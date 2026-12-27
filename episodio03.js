/* Episodio 003: ¡Hora pico en recepción!
   Para calibrar sobre otra captura cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
import { crearLlave, crearCampanilla, crearMarcas } from './piezas.js';

const config = {
  numero: '003', titulo: '¡Hora pico en recepción!',
  duracion: 92,
  escenas: [
    [0, 'Mediodía en recepción'], [11, '¿Quién entra y quién sale?'], [25, 'El enredo del día'], [38.5, 'La vista del día'],
    [49, 'Movimientos de hoy'], [75, 'A toda velocidad'], [86, 'Cierre'],
  ],
  // Captura larga del Dashboard: tarjetas + calendario + tabla "Movimientos de hoy" en una sola imagen
  captura: 'roomdesk_dia.png',
  // ---- COORDENADAS SOBRE LA CAPTURA: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    primerPantallazo: 0.5355,                         // qué parte del alto ocupa lo que se ve al abrir RoomDesk
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = todo el ancho)
    vistas: {
      tarjetas: { x: 0.605, y: 0.165, zoom: 2.35 },   // LLEGADAS HOY y SALIDAS HOY
      tabla:    { x: 0.437, y: 0.728, zoom: 2.5 },    // Movimientos de hoy: huésped, habitación y movimiento
      acciones: { x: 0.755, y: 0.728, zoom: 2.5 },    // Movimientos de hoy: saldo, canal y botones
    },
    // marcas = recuadros luminosos: rect + color + etiqueta opcional (lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      llegadas: { x: 0.4215, y: 0.1035, w: 0.1795, h: 0.0840, color: '#46e08a', etiqueta: 'Llegadas: 2', lado: 'abajo' },
      salidas:  { x: 0.6070, y: 0.1035, w: 0.1795, h: 0.0840, color: '#ff6b6b', etiqueta: 'Salidas: 1', lado: 'abajo' },
      fila101:  { x: 0.2575, y: 0.6925, w: 0.6940, h: 0.0285, color: '#46e08a' },
      fila201:  { x: 0.2575, y: 0.7227, w: 0.6940, h: 0.0285, color: '#ff6b6b' },
      fila302:  { x: 0.2575, y: 0.7529, w: 0.6940, h: 0.0285, color: '#5ab4ff' },
      filaD1:   { x: 0.2575, y: 0.7831, w: 0.6940, h: 0.0285, color: '#46e08a' },
      checkin:  { x: 0.8595, y: 0.6985, w: 0.0620, h: 0.0160, color: '#46e08a' },
      checkout: { x: 0.8595, y: 0.7287, w: 0.0685, h: 0.0160, color: '#5ab4ff' },
    },
  },
  fondo: 'lobby_mediodia.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep3/es/', en: './audio/ep3/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [0.2, 4, 'YETI', '¡Mediodía! Todo bajo control... por ahora.', '01_yeti.mp3'],
  [4.9, 11, 'NARRADOR', 'En cualquier hotel hay un momento crítico del día: cuando las salidas y las llegadas ocurren al mismo tiempo.', '02_narrador.mp3'],
  [11, 15, 'HUÉSPED 1', '¡Hola! Vengo a entregar la llave de la 201, ya hago mi check-out.', '03_huesped1.mp3'],
  [15, 19, 'HUÉSPED 2', '¡Buenas! Tengo reserva para hoy en la 101, ¿ya puedo ingresar?', '04_huesped2.mp3'],
  [19, 25.1, 'YETI', '¡Claro! Usted entra a la 201... digo, ¡no! ¡Usted sale de la 101! ¡Esperen, ya me hice bolas!', '05_yeti.mp3'],
  [25.1, 29.2, 'YETI', 'A ver... ¿quién sale hoy? ¿Quién llega? ¿Y quién ya estaba hospedado?', '06_yeti.mp3'],
  [29.2, 32.9, 'COMPAÑERO', 'Oye, en hora pico no tienes que buscar reserva por reserva en todo el mes.', '07_companero.mp3'],
  [32.9, 38.6, 'NARRADOR', 'Cuando hay varios movimientos simultáneos, perder tiempo buscando datos genera filas y errores en recepción.', '08_narrador.mp3'],
  [38.6, 42, 'YETI', '¿Hay una forma de ver solo lo que pasa hoy?', '09_yeti.mp3'],
  [42, 47.6, 'COMPAÑERO', 'Por supuesto. En el Dashboard de RoomDesk tienes el resumen exacto del día.', '10_companero.mp3'],
  [49, 55.5, 'COMPAÑERO', 'Arriba tienes tus tarjetas rápidas: cuántas llegadas tienes hoy y cuántas salidas están programadas.', '11_companero.mp3'],
  [55.5, 65.2, 'NARRADOR', 'Y justo debajo del calendario, la tabla de Movimientos de hoy te muestra en una sola lista cada huésped, su habitación y si es entrada, salida o si ya está alojado.', '12_narrador.mp3'],
  [65.2, 71, 'COMPAÑERO', 'Así despachas check-ins y check-outs en segundos, sin confundir a ningún huésped.', '13_companero.mp3'],
  [71, 75, 'YETI', '¡Ohhh! ¡Todo ordenado en una sola lista!', '14_yeti.mp3'],
  [75, 79.4, 'YETI', '¡Check-out de la 201 listo y bienvenido a la 101! ¡Qué rápido!', '15_yeti.mp3'],
  [79.4, 82.4, 'COMPAÑERO', 'Viste, hasta la hora pico se vuelve pan comido.', '16_companero.mp3'],
  [82.4, 86, 'NARRADOR', 'Porque una recepción ágil comienza con información clara.', '17_narrador.mp3'],
  [86, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '18_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'saluda'], [2.6, 'calma'], [4, 'panico'], [4.9, 'timido'], [7, 'pensando'], [9.4, 'saluda'],
  [11, 'saluda'], [13, 'guino'], [15, 'saluda'], [17, 'guino'], [19, 'saluda'], [21, 'nervioso'], [22.6, 'confundido'], [23.6, 'panico'], [24.2, 'nervioso'],
  [25.1, 'confundido'], [27.6, 'nervioso'], [29.4, 'timido'], [32.9, 'nervioso'], [35.4, 'agotado'],
  [38.4, 'pensando'], [42.2, 'timido'], [44.4, 'pensando'], [46, 'saluda'],
  [69, 'pensando'], [70.9, 'panico'], [72.6, 'saluda'], [74.2, 'feliz'],
  [75, 'saluda'], [77, 'guino'], [79, 'feliz'], [80.4, 'risa'], [82.4, 'calma'], [84.2, 'risa'],
  [86, 'saluda'], [87.6, 'baila'], [89.4, 'feliz'],
];

// Lo que este episodio agrega o cambia del estado inicial del motor
const llave = { x: 0, y: 1050, k: 0, rot: 0, vuelta: 0, brillo: 0, check: 0 };
const estado = {
  yeti: { x: 385, k: .86 }, monitor: { x: 118, k: .56 }, taza: { x: 262, k: .5 }, tel: { k: 0 },
  campana: { x: 742, k: .78, vibra: 0, onda: 0 }, ding: { a: 0, b: 0 }, minutero: -1,
  burbujas: { izq: 0, der: 0, late: 0, cerca: 0 },          // CHECK-OUT 201 y CHECK-IN 101; late 1 = izquierda, 2 = derecha
  mareo: 0, espirales: 0, dudas: 0,               // ojos en espiral, espirales sobre la cabeza, signos ? !
  k201: { ...llave, x: -260 }, k101: { ...llave, x: 760, y: 290 }, cuelga: { n101: 1, n201: 0 },
  marcas: { llegadas: 0, salidas: 0, fila101: 0, fila201: 0, fila302: 0, filaD1: 0, checkin: 0, checkout: 0 },
};

let dibLlave201, dibLlave101, dibCampana, dibMarcas;

async function construir(kit) {
  const { T, O, mundo, plano, cargar, texLienzo, texTexto, rectRedondo, FUENTE_T, CONFIG } = kit;
  const [d1, n101, n201, camp] = await Promise.all(['llave_D1', 'llave_101', 'llave_201', 'campanilla'].map(n => cargar(`props/${n}.png`, 400, 520)));
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  dibLlave201 = crearLlave(kit, n201, 37); dibLlave101 = crearLlave(kit, n101, 38); dibCampana = crearCampanilla(kit, camp); dibMarcas = crearMarcas(kit, CONFIG.ui.marcas, T.ui.image);
  // En la pared (píxeles de lobby_mediodia.png): llaves colgadas y minutero del reloj
  const pared = (tex, w, h, x, y) => { const m = en(plano(tex, w, h, 4), -420); m.position.x = x - 740; m.position.y = 1315 - y; return m; };
  pared(d1, 86, 112, 1001, 936); O.cuelga101 = pared(n101, 86, 112, 1001, 534); O.cuelga201 = pared(n201, 86, 112, 1001, 668);
  const manecilla = (largo, ancho) => texLienzo(40, 160, c => { c.lineCap = 'round'; c.lineWidth = ancho; c.strokeStyle = '#4a352b'; c.beginPath(); c.moveTo(20, 80); c.lineTo(20, 80 - largo); c.stroke(); c.beginPath(); c.arc(20, 80, 9, 0, 7); c.fillStyle = '#e2563f'; c.fill(); });
  O.horario = pared(manecilla(38, 11), 40, 160, 1137, 1190); O.minutero = pared(manecilla(60, 7), 40, 160, 1137, 1190);
  // El monitor solo muestra el primer pantallazo de la captura larga
  const pant = T.ui.clone(); pant.repeat.set(1, CONFIG.ui.primerPantallazo); pant.offset.set(0, 1 - CONFIG.ui.primerPantallazo); pant.needsUpdate = true; O.pantUI.material.map = pant;
  // ¡DING! ¡DING!
  const ding = texTexto('¡DING!', 170, ['#ffe98a', '#f7a531'], '#5a2e12', 760, 300); O.ding = [0, 1].map(() => en(plano(ding, 460, 181, 45), 60));
  // Burbujas manga de los huéspedes
  const burbuja = (arriba, num, color, dir) => texLienzo(620, 420, c => {
    c.lineJoin = 'round'; c.lineWidth = 13; c.strokeStyle = '#2b2230'; c.fillStyle = '#fff';
    const cola = () => { c.beginPath(); dir < 0 ? (c.moveTo(150, 290), c.quadraticCurveTo(110, 370, 16, 398), c.quadraticCurveTo(180, 396, 262, 300)) : (c.moveTo(470, 290), c.quadraticCurveTo(510, 370, 604, 398), c.quadraticCurveTo(440, 396, 358, 300)); };
    cola(); c.stroke(); rectRedondo(c, 24, 24, 572, 290, 96); c.stroke(); c.fill(); cola(); c.fill();
    rectRedondo(c, 74, 58, 472, 104, 40); c.fillStyle = color; c.fill(); c.textAlign = 'center'; c.textBaseline = 'middle';
    c.font = `78px ${FUENTE_T}`; c.fillStyle = '#fff'; c.fillText(arriba, 310, 113); c.font = `128px ${FUENTE_T}`; c.fillStyle = '#2b2230'; c.fillText(num, 310, 234);
  });
  O.burIzq = en(plano(burbuja('CHECK-OUT', '201', '#e2495b', -1), 470, 318, 44), 60); O.burDer = en(plano(burbuja('CHECK-IN', '101', '#27a862', 1), 470, 318, 44), 60);
  // Confusión: espirales y signos
  const espiral = (color, borde, fondo) => texLienzo(160, 160, c => {
    if (fondo) { c.beginPath(); c.arc(80, 80, 74, 0, 7); c.fillStyle = fondo; c.fill(); }
    c.lineCap = 'round'; c.beginPath(); for (let a = 0; a < 17; a += .15) c.lineTo(80 + Math.cos(a) * a * 3.8, 80 + Math.sin(a) * a * 3.8);
    if (borde) { c.lineWidth = 19; c.strokeStyle = borde; c.stroke(); } c.lineWidth = 9; c.strokeStyle = color; c.stroke();
  });
  const esp = espiral('#7a5bd6', '#fff'); O.espirales = [0, 1, 2].map(() => en(plano(esp, 130, 130, 25), 0));
  const ojo = espiral('#3a2320', null, '#fff'); O.ojos = [0, 1].map(() => { const m = plano(ojo, 1, 1, 23); O.yeti.add(m); return m; });
  O.dudas = ['?', '!', '?', '?!', '?'].map(s => en(plano(texTexto(s, 150, ['#fff', '#bfe4ff'], '#27405c', 260, 260), 170, 170, 26), 40));
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, u }) {
  const { cam, yeti, vet, monitor, taza, ui, cursor, campana, burbujas, k201, k101, cuelga, marcas, ding } = S, V = u.vistas, F = u.primerPantallazo;
  ui.h = 738; ui.cy = F / 2;                                                       // empieza mostrando el primer pantallazo
  const vista = (t, dur, v, extra = {}, e = 'sine.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };
  const voltea = (t, g, dur = .2) => a(yeti, t, dur, { giro: g });

  // ESCENA 1: Mediodía en recepción (0-11)
  a(S, .5, .35, { minutero: 0 }, 'back.out(3)'); a(S, .1, .5, { chip: 1 }, 'back.out(1.7)'); a(S, 3.6, .4, { chip: 0 }, 'back.in(1.7)');
  a(cam, .5, 3.4, { zoom: 1.06, y: 930 }, 'sine.inOut'); salto(yeti, .5, 50); salto(yeti, 1.6, 35);
  [4, 4.42].forEach((t, i) => {
    a(campana, t, .04, { vibra: 1 }); a(campana, t + .14, i ? 1 : .2, { vibra: 0 }); tl.fromTo(campana, { onda: 0 }, { onda: 1, duration: i ? 1.4 : .4, ease: 'none', immediateRender: false }, t);
    a(ding, t, .4, { [i ? 'b' : 'a']: 1 }, 'back.out(2.6)');
  });
  a(ding, 5.8, .25, { a: 0, b: 0 }, 'back.in(2)'); golpe(4, 10, .3); golpe(4.42, 12, .4); salto(yeti, 4.02, 95, .4); aplasta(yeti, 4.42, .84); salto(yeti, 4.5, 60, .4);
  a(S, 4, .3, { destellos: .2 }); a(cam, 6, 4.8, { zoom: 1.1, y: 920 }, 'sine.inOut');

  // ESCENA 2: ¿Quién entra y quién sale? (11-25). giro 1 = mira a la izquierda, -1 = a la derecha
  a(cam, 10.7, .5, { zoom: 1, y: 960 }); a(yeti, 10.7, .5, { x: 540, y: 1390, k: .82 }); [monitor, taza, campana].forEach(o => a(o, 10.6, .25, { k: 0 }, 'back.in(1.7)'));
  a(burbujas, 11, .6, { izq: 1, late: 1 }, 'back.out(2)'); salto(yeti, 11.1, 50); voltea(13.2, -1); voltea(13.7, 1);
  a(burbujas, 11.5, .6, { der: 1 }, 'back.out(2)'); a(burbujas, 15, .15, { late: 2 }); voltea(15, -1); salto(yeti, 15.1, 50); voltea(17.3, 1); voltea(17.8, -1);
  a(burbujas, 19, .1, { late: 0 }); [19, 19.9, 20.5, 21, 21.4, 21.7, 22, 22.25, 22.5].forEach((t, i) => voltea(t, i % 2 ? -1 : 1, Math.max(.1, .22 - i * .015))); a(yeti, 22.8, .1, { giro: 1 });
  a(S, 20.6, .5, { sudor: .6 }); a(yeti, 20.6, .4, { temblor: .4 }); a(S, 21.6, .5, { espirales: 1, dudas: .5 }); a(S, 22.6, .25, { mareo: 1 }); a(S, 22.4, .6, { sudor: 1, frio: .14 });
  a(cam, 22.6, 1.1, { zoom: 1.28, y: 860 }, 'power3.out'); a(burbujas, 22.6, 1.1, { cerca: 1 }, 'power3.out'); a(S, 23.5, .1, { lineas: .8 }); golpe(23.6, 20, .5); a(S, 24.4, .4, { lineas: 0 }); salto(yeti, 23.6, 70); a(burbujas, 24.6, .3, { izq: 0, der: 0 }, 'back.in(2)');

  // ESCENA 3: El enredo del día (25-38.5)
  a(cam, 25, .5, { zoom: 1, y: 960 }); a(yeti, 25, .5, { x: 455, k: .8 }); a(monitor, 25, .001, { x: 170 }); pop(monitor, 25.1, { k: .62 }); a(monitor, 25.5, .3, { luz: .55 });
  a(S, 25.1, .3, { mareo: 0 }); a(S, 25.2, .4, { dudas: 1, espirales: .7 }); a(yeti, 25.2, .3, { frenesi: .45, temblor: .6 });
  [25.9, 26.5, 27, 27.6, 28.1].forEach((t, i) => voltea(t, i % 2 ? 1 : -1, .16)); a(yeti, 28.4, .1, { giro: 1 }); a(yeti, 28.9, .5, { frenesi: 0, x: 262, k: .74, y: 1370 }); a(monitor, 28.8, .25, { k: 0 }, 'back.in(1.7)'); a(monitor, 29.1, .001, { luz: 0 });
  a(vet, 28.8, 1.5, { x: 835 }, 'power1.out'); a(vet, 28.8, .15, { anda: 1 }); a(vet, 30.15, .15, { anda: 0 }); a(vet, 30.6, .4, { rot: .035 }); a(vet, 32.6, .4, { rot: 0 });
  a(cam, 33, 5, { zoom: 1.09, y: 935 }, 'sine.inOut'); a(yeti, 35.4, .5, { temblor: .15, rot: -.08 }); a(S, 35.4, .5, { sudor: .4, dudas: .5 });

  // ESCENA 4: La vista del día (38.5-49)
  a(cam, 38.4, .6, { zoom: 1, y: 960 }); a(S, 38.3, .5, { espirales: 0, dudas: 0, sudor: 0, frio: 0 }); a(yeti, 38.4, .4, { temblor: 0, rot: 0 }, 'back.out(2)'); a(yeti, 39, .5, { rot: -.07 }); a(yeti, 41.8, .4, { rot: 0 }); salto(yeti, 38.7, 40);
  a(vet, 40.6, .25, { rot: .05 }); a(vet, 40.85, .25, { rot: -.02 }); a(vet, 41.1, .25, { rot: .05 }); a(vet, 41.35, .25, { rot: 0 });      // asiente
  a(monitor, 41.6, .001, { x: 505 }); pop(monitor, 41.7, { k: .7 }); a(monitor, 43, .5, { luz: 1 }, 'back.out(2)'); a(vet, 42.9, .45, { x: 862, brazo: -.72, senala: 1, rot: .03 }, 'back.out(1.6)'); salto(yeti, 46.1, 45);
  a(cam, 42.6, 4.2, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 47, 1.4, { zoom: 5.4, x: 505, y: 1029 }, 'power3.in');
  a(S, 47.9, .45, { destello: 1 }, 'power2.in'); a(S.marca, 48.05, .4, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 48.85, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 48.5, .001, { zoom: 1, x: 540, y: 960 }); a(S, 48.5, .001, { velo: .93 }); a(ui, 48.5, .001, { a: 1 }); a(S, 48.8, .5, { destello: 0 }); a(vet, 48.5, .001, { brazo: 0, senala: 0, rot: 0, x: 850 });

  // ESCENA 5: Movimientos de hoy (49-75)
  vista(49.6, 1.6, V.tarjetas, { h: 1040, y: 740 }, 'power2.inOut');
  a(marcas, 51.2, .35, { llegadas: 1 }, 'back.out(1.8)'); a(marcas, 53.1, .25, { llegadas: 0 }); a(marcas, 53.2, .35, { salidas: 1 }, 'back.out(1.8)'); a(marcas, 55.2, .25, { salidas: 0 });
  // baja por el calendario hasta la tabla
  a(ui, 55.5, 2.9, { cy: V.tabla.y }, 'power2.inOut'); a(ui, 56.4, 2, { cx: V.tabla.x, zoom: V.tabla.zoom }, 'sine.inOut');
  const fila = (id, x = .425) => ({ x, y: u.marcas[id].y + u.marcas[id].h * .55 });
  a(cursor, 58.4, .3, { a: 1 }); tl.fromTo(cursor, { x: .52, y: V.tabla.y + .1 }, { ...fila('fila101'), duration: .9, ease: 'power2.inOut', immediateRender: false }, 58.4);
  // entrada (verde), salida (rojo), alojado (azul)
  a(marcas, 59.2, .3, { fila101: 1 }, 'back.out(1.6)'); a(cursor, 60.5, .8, fila('filaD1')); a(marcas, 61.1, .3, { filaD1: 1 }, 'back.out(1.6)');
  a(cursor, 62, .6, fila('fila201')); a(marcas, 62.4, .3, { fila201: 1 }, 'back.out(1.6)'); a(cursor, 63.4, .5, fila('fila302')); a(marcas, 63.8, .3, { fila302: 1 }, 'back.out(1.6)');
  a(marcas, 65.2, .3, { fila101: 0, fila201: 0, fila302: 0, filaD1: 0 });
  // botones de check-in y check-out
  a(ui, 65.2, 1.1, { cx: V.acciones.x }, 'power2.inOut'); a(cursor, 65.3, 1, fila('checkin', u.marcas.checkin.x + .035)); a(marcas, 66.3, .3, { checkin: 1 }, 'back.out(1.8)'); a(cursor, 66.5, .1, { k: .8 }); a(cursor, 66.6, .25, { k: 1 }, 'back.out(3)');
  a(cursor, 67.2, .5, fila('checkout', u.marcas.checkout.x + .035)); a(marcas, 67.6, .3, { checkout: 1 }, 'back.out(1.8)'); a(cursor, 67.8, .1, { k: .8 }); a(cursor, 67.9, .25, { k: 1 }, 'back.out(3)');
  a(marcas, 68.8, .2, { checkin: 0, checkout: 0 }); a(cursor, 68.7, .2, { a: 0 }); a(monitor, 60, .001, { ui: 1 });
  a(ui, 69, 1, { zoom: 1, cx: .5, cy: F / 2, w: 640, h: 472, y: 292 }); a(S, 69.1, .8, { velo: 0, calor: .9 });
  salto(yeti, 70.95, 115, .7); aplasta(yeti, 71.65, .74); a(yeti, 71, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 72.5, .1, { estrellas: 0 });
  a(S, 71, .2, { destellos: 1.4 }); pop(S.ohhh, 71); a(S.ohhh, 73.7, .25, { k: 0 }, 'back.in(2)'); a(vet, 72, .3, { feliz: 1 }); salto(yeti, 72.7, 55); salto(yeti, 73.4, 55);

  // ESCENA 6: Recepción a toda velocidad (75-86)
  a(ui, 74.4, .5, { a: 0, y: 60 }, 'power2.in'); a(monitor, 74.5, .3, { k: 0 }, 'back.in(1.7)'); a(cam, 74.4, .6, { zoom: 1.12, y: 990 }); a(cam, 76, 9, { zoom: 1, y: 960 }, 'sine.inOut'); a(S, 75, .5, { destellos: .6, calor: 1 });
  // la 201 llega por la izquierda, recibe su check y vuelve al casillero
  a(k201, 74.9, .55, { x: 400, y: 1050, k: .85, vuelta: 1 }, 'back.out(1.3)'); a(k201, 75.6, .4, { check: 1 }, 'back.out(2.6)'); salto(yeti, 75.1, 70); aplasta(yeti, 75.6);
  a(k201, 76.8, .1, { check: 0 }); a(k201, 76.85, .55, { x: 762, y: 404, k: .24, vuelta: 2 }, 'power2.inOut'); a(k201, 77.42, .001, { k: 0 }); a(cuelga, 77.42, .001, { n201: 1 });
  // la 101 sale del casillero y se va con su huésped por la derecha
  a(cuelga, 76.9, .001, { n101: 0 }); a(k101, 76.9, .001, { k: .24, x: 762, y: 290 }); a(k101, 76.95, .65, { x: 560, y: 1050, k: 1, vuelta: 1 }, 'power2.inOut'); a(k101, 77.4, .3, { brillo: 1 }); salto(yeti, 77.4, 70); aplasta(yeti, 77.9);
  a(k101, 78.5, .75, { x: 1360, rot: -.35 }, 'back.in(1.2)'); a(k101, 79.4, .001, { k: 0, brillo: 0 });
  for (let i = 0; i < 3; i++) { a(vet, 79.5 + i * .6, .3, { rot: .05 }); a(vet, 79.8 + i * .6, .3, { rot: -.02 }); } a(vet, 81.4, .3, { rot: 0 });
  for (let i = 0; i < 3; i++) { salto(yeti, 80.5 + i * .45, 45, .4); salto(vet, 80.5 + i * .45, 26, .4); salto(yeti, 84.2 + i * .45, 55, .4); salto(vet, 84.2 + i * .45, 32, .4); }
  a(S, 85.6, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (86-92)
  a(yeti, 86, .001, { x: 540, y: 1362, k: .68, frente: 1 }); a(vet, 86, .001, { x: 1700, feliz: 0 });
  a(S, 86.02, .5, { destello: 0 }); a(S, 86, .2, { destellos: 1.6 });
  a(S.titulo, 86.35, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.1, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 11; i++) { salto(yeti, 86.2 + i * .52, i % 2 ? 60 : 95, .46); aplasta(yeti, 86.66 + i * .52, .9); }
  a(yeti, 86.5, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 87.4, .15, { estrellas: 0 }); a(cam, 86, 6, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, POSES, poner, X, Y }, t) {
  const vib = dibCampana(S.campana, t), c = S.campana, y = S.yeti, b = S.burbujas;
  poner(O.ding[0], c.x - 60 + vib * 5, 930, S.ding.a * .92, .12 + vib * .03); poner(O.ding[1], c.x + 70 - vib * 5, 800, S.ding.b, -.08 - vib * .03);
  O.minutero.rotation.z = -S.minutero * -.1047; O.cuelga101.visible = S.cuelga.n101 > .5; O.cuelga201.visible = S.cuelga.n201 > .5;
  const late = n => (b.late === n ? 1 + .05 * Math.sin(t * 13) : .92) * (1 - .16 * b.cerca);
  poner(O.burIzq, 262 + 62 * b.cerca - (1 - b.izq) * 420, 420 + Math.sin(t * 2.2) * 7, b.izq * late(1), -.05 + Math.sin(t * 2.7) * .02); poner(O.burDer, 818 - 62 * b.cerca + (1 - b.der) * 420, 420 + Math.sin(t * 2.2 + 2) * 7, b.der * late(2), .05 + Math.sin(t * 2.7 + 1) * .02);
  // espirales en órbita sobre la cabeza
  const cx = y.x, cy = y.y - 1010 * y.k - y.salto;
  O.espirales.forEach((m, i) => { const g = t * 2.6 + i * 2.094; poner(m, cx + Math.cos(g) * 215 * y.k / .8, cy + 10 + Math.sin(g) * 44, S.espirales * (.85 + .2 * Math.sin(g)), -t * 5); m.renderOrder = Math.sin(g) > 0 ? 25 : 19; });
  O.dudas.forEach((m, i) => { const lado = i % 2 ? 1 : -1, f = (t * .55 + i * .23) % 1; poner(m, cx + lado * (330 + (i * 37) % 60) * y.k / .8 + Math.sin(t * 2 + i) * 16, cy + 330 - f * 330, S.dudas * Math.sin(f * Math.PI) * .95, Math.sin(t * 3 + i * 2) * .25); });
  // ojos en espiral, pegados a la pose actual
  const pose = poses.findLast(p => t >= p[0])[0 + 1], ojos = POSES[pose].ojos;
  O.ojos.forEach((m, i) => { const o = ojos?.[i]; m.visible = !!o && S.mareo > .02; if (!m.visible) return; const d = Math.max(o[2], 50) * 2.35 * S.mareo; m.position.set(o[0] - 600, 1040 - o[1], 0); m.scale.set(d, d, 1); m.rotation.z = (i ? 1 : -1) * t * 7; });
  dibLlave201(S.k201, t); dibLlave101(S.k101, t); dibMarcas(S.marcas, t);
}

function musica({ tramo, feliz, tenso }) {
  tramo(0, 3.9, .25, feliz, .16, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(5.8, 11, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]); tramo(11, 19, .1875, tenso, .11, [0, 0, 2, 0, 1, 0, 3, 2]);
  tramo(19, 25, .125, tenso, .14, [0, 3, 1, 2, 0, 3, 2, 1]); tramo(25.5, 38.3, .1875, tenso, .11, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(38.8, 47.2, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]);
  tramo(49, 70.8, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(71.6, 75, .25, feliz, .17, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(75, 86, .1875, feliz, .18, [0, 2, 1, 3, 2, 3, 1, 2]); tramo(86, 91, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const ding = (t, v = .2) => [[2093, 1.7, 1], [4186, 1, .4], [5588, .7, .22], [6270, .4, .14]].forEach(([f, d, k]) => nota(t, f, d, v * k));
  const chispa = (t, v = .1) => { brillo(t, v); nota(t + .24, 2637, .6, v * .7); }, voltea = t => ruido(t, .1, .35, 1500);
  clic(.55); boing(.5); clic(4); ding(4); clic(4.42); ding(4.42, .23); boing(4.05);
  boing(11, .18); nota(11.02, 520, .16, .1, 'triangle', 780); boing(11.5, .18); nota(11.52, 660, .16, .1, 'triangle', 990); [13.2, 13.7, 15, 17.3, 17.8, 19, 19.9, 20.5, 21, 21.4, 21.7, 22, 22.25, 22.5, 25.9, 26.5, 27, 27.6, 28.1].forEach(voltea);
  // mareo: tono que sube y baja en espiral
  for (let i = 0; i < 14; i++) nota(21.6 + i * .17, 520 + 210 * Math.sin(i * 1.1), .2, .07, 'triangle', 520 + 210 * Math.sin((i + 1) * 1.1)); nota(23.55, 160, .5, .3, 'sawtooth', 60);
  for (let i = 0; i < 8; i++) nota(25.5 + i * .42, 700 + rnd(i) * 400, .12, .05, 'triangle', 1000 + rnd(i + 9) * 300); for (let i = 0; i < 4; i++) ruido(28.95 + i * .35, .05, .5, 320);
  nota(35.4, 380, .8, .11, 'triangle', 140); boing(38.7); boing(41.7); brillo(43, .08); nota(47, 120, 1.4, .16, 'sawtooth', 900); brillo(48.1, .12);
  nota(51.2, 880, .25, .09, 'triangle', 1175); nota(53.2, 880, .25, .09, 'triangle', 660); barrido(55.6, 1.4, .18);
  clic(59.2); nota(59.25, 1047, .3, .1, 'triangle', 1319); clic(61.1); nota(61.15, 1047, .3, .1, 'triangle', 1319); clic(62.4); nota(62.45, 784, .3, .1, 'triangle', 622); clic(63.8); nota(63.85, 880, .35, .1, 'triangle'); clic(66.5); nota(66.55, 1319, .25, .09, 'triangle'); clic(67.8); nota(67.85, 1047, .25, .09, 'triangle');
  boing(70.95, .22); chispa(71.05, .13); brillo(71.5, .09);
  barrido(74.9, .3, .5); boing(75.1); nota(75.6, 1047, .18, .13, 'triangle'); nota(75.75, 1568, .4, .13, 'triangle'); barrido(76.85, .3, .4); clic(77.42); chispa(77.4); barrido(78.7, .5, .6); chispa(79, .08);
  boing(80.5); boing(84.2); brillo(86.1, .1); boing(86.35, .2); brillo(87.1, .1); brillo(89.4, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
