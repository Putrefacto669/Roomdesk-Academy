/* Episodio 006: ¿Dónde quedó ese huésped?
   Para calibrar sobre otras capturas cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
import { crearMarcas, crearEspirales } from './piezas.js';

const config = {
  numero: '006', titulo: '¿Dónde quedó ese huésped?',
  duracion: 92,
  escenas: [
    [0, 'Una llamada inesperada'], [14.3, 'Una aguja en un pajar'], [29.2, 'El archivo interminable'], [42.2, 'La respuesta en segundos'],
    [51, 'Buscando en RoomDesk'], [75, 'Atención de cinco estrellas'], [86.4, 'Cierre'],
  ],
  // Cinco pantallas reales del mismo tamaño: Dashboard, buscador con resultados, Huéspedes, ficha del huésped e Historial
  captura: 'roomdesk_ui.png', pantallas: { buscar: 'roomdesk_buscar.png', huespedes: 'roomdesk_huespedes.png', ficha: 'roomdesk_ficha.png', historial: 'roomdesk_historial.png' },
  // ---- COORDENADAS SOBRE LAS CAPTURAS: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = captura completa)
    vistas: {
      barra:     { x: 0.476, y: 0.250, zoom: 2.0 },    // Dashboard: barra de búsqueda
      opciones:  { x: 0.476, y: 0.275, zoom: 1.98 },   // buscador: ¿Qué quiere buscar?
      resultado: { x: 0.476, y: 0.430, zoom: 1.98 },   // buscador: resultados de Carlos Ramírez
      menu:      { x: 0.195, y: 0.330, zoom: 2.6 },    // menú izquierdo: Huéspedes e Historial
      historial: { x: 0.505, y: 0.440, zoom: 1.85 },   // Historial de movimientos
      lista:     { x: 0.475, y: 0.480, zoom: 2.3 },    // Huéspedes: fila de Carlos Ramírez
      ficha:     { x: 0.5005, y: 0.357, zoom: 2.55 },  // ficha: datos de contacto y visitas
    },
    // dónde se escribe el nombre: inicio del texto, fin del nombre y bordes de la barra
    tecleo: { texto: 'Carlos Ramírez', x0: 0.2365, inicio: 0.2690, fin: 0.3500, x1: 0.7160, y: 0.1140, h: 0.0560, liso: 0.4200 },
    // marcas = recuadros luminosos: rect + color + etiqueta opcional (lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      barra:       { x: 0.2381, y: 0.1180, w: 0.4753, h: 0.0482, color: '#ffd23f' },
      oHuesped:    { x: 0.4735, y: 0.2222, w: 0.2170, h: 0.0556, color: '#46e08a' },
      oHabitacion: { x: 0.2499, y: 0.2868, w: 0.2172, h: 0.0556, color: '#46d7ff' },
      oReserva:    { x: 0.2499, y: 0.2222, w: 0.2172, h: 0.0556, color: '#ffd23f' },
      oConsumo:    { x: 0.4735, y: 0.2868, w: 0.2170, h: 0.0556, color: '#ff9d4d' },
      rReserva:    { x: 0.2470, y: 0.4270, w: 0.4400, h: 0.0430, color: '#46e08a' },
      rHuesped:    { x: 0.2470, y: 0.5190, w: 0.4400, h: 0.0430, color: '#46e08a' },
      huespedes:   { x: 0.0177, y: 0.2000, w: 0.1727, h: 0.0445, color: '#ffd23f' },
      historial:   { x: 0.0177, y: 0.4628, w: 0.1727, h: 0.0445, color: '#46d7ff' },
      fila:        { x: 0.2585, y: 0.4990, w: 0.6690, h: 0.0840, color: '#ffd23f' },
      visitas:     { x: 0.3335, y: 0.2450, w: 0.3320, h: 0.0600, color: '#46e08a' },
      contacto:    { x: 0.3300, y: 0.3160, w: 0.3390, h: 0.0960, color: '#46d7ff' },
    },
  },
  fondo: 'lobby_llaves.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep6/es/', en: './audio/ep6/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};
const PANTALLAS = ['ui', ...Object.keys(config.pantallas)];   // índice = S.pantalla
const [DASH, BUSCAR, HUESPEDES, FICHA, HISTORIAL] = [0, 1, 2, 3, 4];

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [1.3, 4.3, 'YETI', '¡Recepción, buenos días! ¿En qué puedo ayudarle?', '01_yeti.mp3'],
  [4.3, 11.3, 'HUÉSPED (Tel.)', 'Hola, me hospedé con ustedes la semana pasada. Soy Carlos Ramírez y necesito confirmar los datos de mi última estadía.', '02_huesped.mp3'],
  [11.3, 14.3, 'YETI', '¡Claro que sí, señor Ramírez! Permítame un segundo...', '03_yeti.mp3'],
  [14.3, 19.6, 'NARRADOR', 'Atender bien a un huésped que regresa o consulta una estadía anterior habla muy bien de tu hotel.', '04_narrador.mp3'],
  [19.6, 25.3, 'YETI', 'A ver... ¿en qué habitación estuvo? ¿Fue el martes o el viernes? ¡Hay demasiados nombres!', '05_yeti.mp3'],
  [25.3, 26.7, 'HUÉSPED (Tel.)', '¿Sigue ahí?', '06_huesped.mp3'],
  [26.7, 29.1, 'YETI', '¡Sí, sí, ya casi lo encuentro!', '07_yeti.mp3'],
  [29.5, 33.3, 'COMPAÑERO', '¿De verdad estás buscando a un huésped revisando semana por semana?', '08_companero.mp3'],
  [33.3, 36, 'YETI', '¡Es que no recuerdo ni su número de habitación!', '09_yeti.mp3'],
  [36, 42.2, 'NARRADOR', 'Cuando necesitas datos de un cliente o una reserva pasada, buscar manualmente hace perder tiempo valioso al teléfono.', '10_narrador.mp3'],
  [42.2, 44.7, 'COMPAÑERO', 'No hace falta que te sepas todo de memoria.', '11_companero.mp3'],
  [44.7, 47.2, 'YETI', '¿Puedo encontrarlo con solo escribir su nombre?', '12_yeti.mp3'],
  [47.2, 51, 'COMPAÑERO', 'Exacto. RoomDesk tiene buscador rápido e historial completo. Mira.', '13_companero.mp3'],
  [51, 57.8, 'COMPAÑERO', 'Arriba tienes la barra de búsqueda global: solo escribe el nombre del huésped, la habitación, la reserva o hasta un consumo.', '14_companero.mp3'],
  [57.8, 66.5, 'NARRADOR', 'Y en el menú lateral izquierdo tienes acceso directo a la sección de Huéspedes y al Historial, para consultar estadías pasadas y datos de contacto en segundos.', '15_narrador.mp3'],
  [66.5, 71, 'COMPAÑERO', 'Así respondes cualquier consulta al instante, sin dejar esperando a nadie en la línea.', '16_companero.mp3'],
  [71, 75, 'YETI', '¡Ohhh! ¡Lo encontré en dos segundos!', '17_yeti.mp3'],
  [75, 80.4, 'YETI', '¡Listo, señor Ramírez! Aquí tengo su estadía en la 302, ya mismo le confirmo todos los datos.', '18_yeti.mp3'],
  [80.4, 82.8, 'COMPAÑERO', 'Eso sí es atención rápida y profesional.', '19_companero.mp3'],
  [82.8, 86.6, 'NARRADOR', 'Porque conocer a tus huéspedes hace que siempre quieran volver.', '20_narrador.mp3'],
  [86.6, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '21_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'calma'], [.5, 'panico'], [1.2, 'saluda'], [4.3, 'timido'], [6.6, 'pensando'], [9.4, 'timido'], [11.3, 'guino'], [12.8, 'saluda'],
  [14.3, 'timido'], [16.8, 'nervioso'], [19.6, 'pensando'], [21.4, 'confundido'], [23.6, 'panico'], [24.6, 'nervioso'], [25.3, 'panico'], [26.7, 'nervioso'],
  [29.2, 'agotado'], [33.3, 'confundido'], [36, 'agotado'], [42.8, 'timido'], [44.7, 'pensando'], [47.4, 'saluda'],
  [69, 'pensando'], [70.9, 'panico'], [72.6, 'saluda'], [74.2, 'feliz'],
  [75, 'saluda'], [77.6, 'guino'], [80.3, 'feliz'], [81.4, 'risa'], [82.8, 'calma'], [84.5, 'risa'],
  [86.4, 'saluda'],   // la lupa va en la pata levantada de esta pose
];

// Lo que este episodio agrega o cambia del estado inicial del motor
const estado = {
  yeti: { x: 500, k: .86 }, monitor: { x: 118, k: .56 }, taza: { x: 262, k: .5 }, tel: { x: 880, k: .72, vibra: 0, oido: 0 }, riing: { k: 0 },
  carpetas: { k: 0, avance: 0, quietas: 0, atras: 0 }, pop: Object.fromEntries(Array.from({ length: 8 }, (_, i) => ['c' + i, 1])),
  dudas: 0, espirales: 0, pantalla: DASH, tecleo: { f: 0, a: 0 }, clic: { x: 0, y: 0, f: 0 }, check: { k: 0 }, lupa: { k: 0 },
  marcas: Object.fromEntries(Object.keys(config.ui.marcas).map(k => [k, 0])),
};

let dibMarcas, dibEspirales;
// dónde descansan las carpetas cuando el Yeti se rinde: [x, y, giro]
const PILAS = [[105, 1120, -.12], [120, 1035, .1], [98, 952, -.06], [560, 1125, .1], [575, 1040, -.1], [330, 1165, .04], [555, 955, .14], [112, 868, .12]];

async function construir(kit) {
  const { T, O, CONFIG, mundo, plano, capa, cargar, texLienzo, texTexto, rectRedondo, FUENTE } = kit;
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  const [d1, n101, ...pant] = await Promise.all([cargar('props/llave_D1.png', 400, 520), cargar('props/llave_101.png', 400, 520), ...Object.values(CONFIG.pantallas).map(r => cargar(r, 1920, 1200))]);
  O.pantallas = [T.ui, ...pant]; dibMarcas = crearMarcas(kit, CONFIG.ui.marcas, T.ui.image); dibEspirales = crearEspirales(kit);
  [[d1, 936], [n101, 534]].forEach(([tex, y]) => { const m = en(plano(tex, 86, 112, 4), -420); m.position.x = 1001 - 740; m.position.y = 1315 - y; });   // llaves colgadas en el casillero
  O.riing = en(plano(texTexto('¡RIIING!', 170, ['#ffe98a', '#ff8a3d'], '#7a1f1a', 900, 300), 560, 187, 45), 60);

  // Carpetas manila: cada una con su etiqueta
  const tapa = [['#f3d08a', '#e6b85f'], ['#f0c679', '#dca94f'], ['#f7dba0', '#e9c06e']];
  O.carpetas = ['Lunes', 'Ramírez?', 'Sept.', 'Martes', 'R. Carlos', 'Viernes', 'Hab. ???', 'Varios'].map((nombre, i) => en(plano(texLienzo(440, 340, c => {
    const [a, b] = tapa[i % 3]; c.lineJoin = 'round'; c.lineWidth = 9; c.strokeStyle = '#4a352b';
    c.beginPath(); c.moveTo(16, 60); c.lineTo(16, 34); c.quadraticCurveTo(18, 18, 36, 18); c.lineTo(168, 18); c.lineTo(196, 56); c.lineTo(406, 56); c.quadraticCurveTo(424, 58, 424, 76); c.lineTo(424, 322); c.lineTo(16, 322); c.closePath(); c.fillStyle = b; c.fill(); c.stroke();
    c.save(); c.translate(220, 190); c.rotate(-.02); c.fillStyle = '#fff'; c.fillRect(-184, -122, 368, 200); c.strokeRect(-184, -122, 368, 200); c.fillStyle = '#b9c4d6'; for (let r = 0; r < 3; r++) c.fillRect(-160, -100 + r * 16, 210 + (i * 41 + r * 53) % 100, 7); c.restore();
    rectRedondo(c, 16, 116, 408, 208, 16); c.fillStyle = a; c.fill(); c.stroke();
    rectRedondo(c, 78, 168, 284, 92, 12); c.fillStyle = '#fffdf7'; c.fill(); c.lineWidth = 6; c.stroke(); c.font = `900 52px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a352b'; c.fillText(nombre, 220, 216, 262);
  }), 250, 193, 36)));
  const duda = texTexto('?', 170, ['#fff', '#ffd1a1'], '#8d3f25', 200, 240); O.dudas = Array.from({ length: 6 }, () => en(plano(duda, 105, 126, 38), 60));

  // Tecleo: el nombre se destapa letra por letra con tu propia captura del buscador (tres recortes: escrito, vacío y borde derecho)
  const recorte = () => { const m = pant[0].clone(); m.needsUpdate = true; return capa(m, 1, 1, 12.5); };
  O.tecleo = [recorte(), recorte(), recorte()]; O.caret = capa(texLienzo(8, 8, c => { c.fillStyle = '#f7efdc'; c.fillRect(0, 0, 8, 8); }), 1, 1, 12.6);
  O.clic = [0, 1].map(() => capa(texLienzo(256, 256, c => { c.lineWidth = 14; c.strokeStyle = '#ffe27a'; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke(); }), 1, 1, 14));
  O.check = en(plano(texLienzo(160, 160, c => {
    c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
  }), 210, 210, 38), 60);
  O.lupa = en(plano(texLienzo(400, 640, c => {
    c.lineCap = 'round'; c.strokeStyle = '#4a352b'; c.lineWidth = 74; c.beginPath(); c.moveTo(200, 400); c.lineTo(200, 590); c.stroke(); c.strokeStyle = '#d9803a'; c.lineWidth = 52; c.stroke(); c.strokeStyle = '#f0a765'; c.lineWidth = 12; c.beginPath(); c.moveTo(188, 420); c.lineTo(188, 575); c.stroke();
    c.beginPath(); c.arc(200, 200, 160, 0, 7); c.fillStyle = 'rgba(190,232,255,.55)'; c.fill(); c.lineWidth = 58; c.strokeStyle = '#4a352b'; c.stroke(); c.lineWidth = 36; c.strokeStyle = '#ffd35c'; c.stroke();
    c.strokeStyle = 'rgba(255,255,255,.95)'; c.lineWidth = 20; c.beginPath(); c.arc(200, 200, 104, 3.5, 4.5); c.stroke(); c.beginPath(); c.arc(200, 200, 104, 4.75, 4.95); c.stroke();
  }), 250, 400, 137), 6);
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, prop, u }) {
  const { cam, yeti, vet, monitor, taza, tel, ui, cursor, carpetas, marcas, clic, check, tecleo } = S, V = u.vistas;
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };
  const vista = (t, dur, v, extra = {}, e = 'power2.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const marca = (t, id, fin) => { a(marcas, t, .32, { [id]: 1 }, 'back.out(1.8)'); if (fin) a(marcas, fin, .18, { [id]: 0 }); };
  const centro = (id, f = .6) => ({ x: u.marcas[id].x + u.marcas[id].w * f, y: u.marcas[id].y + u.marcas[id].h * .6 });
  const pulsa = (t, id, f) => { a(cursor, t, .1, { k: .78 }); a(cursor, t + .1, .3, { k: 1 }, 'back.out(3)'); a(clic, t, .001, centro(id, f)); tl.fromTo(clic, { f: 0 }, { f: 1, duration: .8, ease: 'power1.out', immediateRender: false }, t + .05); };
  // cambia de pantalla con un parpadeo de la tarjeta y aparece ya enfocada en la vista v
  const cambia = (t, pantalla, v, extra = {}) => { a(ui, t, .12, { a: .06 }, 'power2.in'); a(S, t + .12, .001, { pantalla }); a(ui, t + .121, .001, { cx: v.x, cy: v.y, zoom: v.zoom * .92, ...extra }); a(ui, t + .14, .2, { a: 1 }, 'power2.out'); a(ui, t + .14, .6, { zoom: v.zoom }, 'power2.out'); };

  // ESCENA 1: Una llamada inesperada (0-14.3)
  a(S, .05, .35, { chip: 1 }, 'back.out(1.7)'); a(S, 3.4, .35, { chip: 0 }, 'back.in(1.7)');
  pop(S.riing, .45); a(tel, .45, .05, { vibra: 1 }); a(tel, 1.1, .1, { vibra: 0 }); a(S.riing, 1.5, .22, { k: 0 }, 'back.in(2)'); golpe(.45, 9, .5); salto(yeti, .5, 90, .5); aplasta(yeti, 1, .82);
  a(tel, 1.1, .32, { oido: 1 }, 'back.out(1.4)'); a(cam, 4.4, 6.6, { zoom: 1.08, y: 925 }, 'sine.inOut');
  for (let i = 0; i < 7; i++) a(yeti, 4.4 + i, 1, { rot: i % 2 ? -.045 : .045 }, 'sine.inOut'); a(yeti, 11.3, .3, { rot: 0 }); salto(yeti, 11.4, 60); salto(yeti, 12.9, 40);

  // ESCENA 2: Una aguja en un pajar (14.3-29.2). Las carpetas desfilan de izquierda a derecha
  a(cam, 13.9, .7, { zoom: 1, y: 960 }); a(yeti, 13.9, .5, { x: 540, k: .82, y: 1385 }); [monitor, taza].forEach(o => a(o, 13.9, .25, { k: 0 }, 'back.in(1.7)'));
  a(carpetas, 14.4, .5, { k: 1 }, 'back.out(1.6)'); a(carpetas, 14.4, 5.2, { avance: 2.2 }, 'none'); a(carpetas, 19.6, 5.7, { avance: 6.8 }, 'none'); a(carpetas, 25.3, 3.7, { avance: 9 }, 'none');
  a(S, 16.8, .5, { sudor: .5, destellos: 0 }); a(S, 19.8, .5, { dudas: 1 }); a(S, 21.2, .5, { espirales: 1, sudor: 1, frio: .12 }); a(yeti, 21.2, .4, { temblor: .4 });
  for (let i = 0; i < 11; i++) a(yeti, 19.9 + i * .48, .12, { giro: i % 2 ? 1 : -1 }, 'power1.inOut'); a(yeti, 25.2, .1, { giro: 1 });
  a(cam, 23.6, .3, { zoom: 1.12, y: 910 }, 'power4.out'); a(S, 23.6, .1, { lineas: .8 }); a(S, 24.4, .4, { lineas: 0 }); golpe(23.6, 16); salto(yeti, 23.6, 70);
  a(S, 25.2, .15, { espirales: 0, dudas: 0 }); golpe(25.35, 22, .5); salto(yeti, 25.35, 130, .55); a(yeti, 25.35, .1, { temblor: 1.1 }); a(yeti, 27, .4, { temblor: .5 }); a(cam, 28.8, .6, { zoom: 1, y: 960 });

  // ESCENA 3: El archivo interminable (29.2-42.2). El Yeti se desploma entre carpetas
  a(tel, 29, .3, { oido: 0 }); a(tel, 29.35, .25, { k: 0 }, 'back.in(1.7)'); a(carpetas, 29, .8, { quietas: 1 }, 'back.out(1.1)'); a(yeti, 29.1, .5, { x: 330, y: 1500, k: .76, temblor: 0 }, 'bounce.out'); a(yeti, 29.2, .5, { sy: .9 }); a(S, 29.4, .4, { dudas: 1, sudor: .4 }); golpe(29.4, 10, .35);
  a(vet, 29.1, 1.4, { x: 855 }, 'power1.out'); a(vet, 29.1, .15, { anda: 1 }); a(vet, 30.35, .15, { anda: 0 }); a(vet, 31, .4, { rot: .06 }, 'sine.inOut'); a(vet, 32.6, .4, { rot: 0 }, 'sine.inOut');
  a(yeti, 33.2, .3, { y: 1440, sy: 1, temblor: .5 }, 'back.out(2)'); salto(yeti, 33.4, 50); a(yeti, 35.9, .5, { y: 1500, sy: .9, temblor: 0 }, 'bounce.out'); a(cam, 36.2, 5.6, { zoom: 1.07, y: 990 }, 'sine.inOut');

  // ESCENA 4: La respuesta en segundos (42.2-51)
  a(cam, 42, .7, { zoom: 1, y: 960 }); a(vet, 42.2, .3, { feliz: 1 }); a(vet, 44.4, .2, { feliz: 0 });
  for (let i = 0; i < 8; i++) { a(S.pop, 42.4 + i * .07, .1, { ['c' + i]: 1.22 }, 'power2.out'); a(S.pop, 42.5 + i * .07, .14, { ['c' + i]: 0 }, 'power2.in'); }
  a(S, 42.4, .4, { dudas: 0, sudor: 0, frio: 0, calor: .8, destellos: .8 }); a(yeti, 42.9, .5, { x: 262, y: 1370, k: .74, sy: 1 }, 'back.out(1.6)');
  a(monitor, 43.7, .001, { x: 505 }); pop(monitor, 43.8, { k: .7 }); a(yeti, 44.7, .5, { rot: -.08 }); a(yeti, 47.2, .4, { rot: 0 }); salto(yeti, 47.5, 45);
  a(monitor, 45.4, .5, { luz: 1 }, 'back.out(2)'); a(vet, 47.2, .45, { x: 862, brazo: -.78, senala: 1, rot: .03 }, 'back.out(1.6)');
  a(cam, 44.6, 4.4, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 49.3, 1.3, { zoom: 5.4, x: 505, y: 1029 }, 'power3.in');
  a(S, 50.1, .45, { destello: 1 }, 'power2.in'); a(S.marca, 50.2, .35, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 50.9, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 50.65, .001, { zoom: 1, x: 540, y: 960 }); a(S, 50.65, .001, { velo: .93 }); a(ui, 50.65, .001, { a: 1 }); a(S, 50.9, .45, { destello: 0 }); a(vet, 50.65, .001, { brazo: 0, senala: 0, rot: 0, x: 850 });

  // ESCENA 5: Buscando en RoomDesk (51-75)
  // barra de búsqueda: clic y nombre letra por letra
  vista(51.1, 1.1, V.barra, { h: 1040, y: 740 }); marca(52, 'barra', 54.9); a(cursor, 51.6, .3, { a: 1 }); tl.fromTo(cursor, { x: .56, y: .36 }, { ...centro('barra', .3), duration: .7, ease: 'power2.inOut', immediateRender: false }, 51.7); pulsa(52.45, 'barra', .3); a(cursor, 52.7, .4, { x: .52, y: .20 });
  a(tecleo, 52.5, .08, { a: 1 }); a(tecleo, 52.75, 1.6, { f: 1 }, 'none');
  // los resultados reales; cada tipo se ilumina al nombrarlo
  a(S, 54.55, .001, { pantalla: BUSCAR }); a(tecleo, 54.56, .001, { a: 0 }); a(cursor, 54.4, .2, { a: 0 }); vista(54.5, .5, V.opciones);
  marca(54.95, 'oHuesped', 56.7); marca(55.35, 'oHabitacion', 56.7); marca(55.75, 'oReserva', 56.7); marca(56.15, 'oConsumo', 56.7); vista(56.6, .6, V.resultado); marca(57.1, 'rReserva', 58.9); marca(57.4, 'rHuesped', 58.9);
  // menú izquierdo: Huéspedes e Historial
  cambia(59, DASH, V.menu); a(cursor, 59.2, .001, { x: .3, y: .5 }); a(cursor, 59.6, .25, { a: 1 }); a(cursor, 60.2, .8, centro('huespedes')); marca(61.1, 'huespedes', 62.9); a(cursor, 61.8, .5, centro('historial')); marca(62.1, 'historial', 62.9); pulsa(62.45, 'historial');
  cambia(62.75, HISTORIAL, V.historial); a(cursor, 62.75, .1, { a: 0 });
  // Huéspedes: la fila de Carlos y su ficha
  cambia(64.05, HUESPEDES, V.lista); a(cursor, 64.1, .001, { x: .5, y: .66 }); a(cursor, 64.3, .2, { a: 1 }); marca(64.45, 'fila', 65.45); a(cursor, 64.4, .55, centro('fila', .15)); pulsa(65.05, 'fila', .15);
  cambia(65.35, FICHA, V.ficha, { h: 880, y: 690 }); a(cursor, 65.35, .1, { a: 0 }); marca(65.85, 'visitas', 68.6); marca(66.3, 'contacto', 68.6); a(ui, 66.4, 2.2, { zoom: V.ficha.zoom * 1.04 }, 'sine.inOut'); a(monitor, 60, .001, { ui: 1 });
  cambia(68.7, DASH, { x: .5, y: .5, zoom: 1 }); a(ui, 69, 1, { w: 640, h: 640 / prop, y: 292 }); a(S, 69.1, .8, { velo: 0, calor: .9 });
  salto(yeti, 70.95, 115, .7); aplasta(yeti, 71.65, .74); a(yeti, 71, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 72.5, .1, { estrellas: 0 });
  a(S, 71, .2, { destellos: 1.4 }); pop(S.ohhh, 71); a(S.ohhh, 73.7, .25, { k: 0 }, 'back.in(2)'); a(vet, 72, .3, { feliz: 1 }); salto(yeti, 72.7, 55); salto(yeti, 73.4, 55);

  // ESCENA 6: Atención de cinco estrellas (75-86.4). De vuelta al teléfono
  a(ui, 74.2, .5, { a: 0, y: 60 }, 'power2.in'); a(monitor, 74.2, .3, { k: 0 }, 'back.in(1.7)'); a(tel, 74.4, .001, { x: 560 }); pop(tel, 74.5, { k: .62 }); a(tel, 74.85, .3, { oido: 1 }, 'back.out(1.4)');
  a(cam, 74.3, .6, { zoom: 1.1, y: 985 }); a(cam, 76, 9, { zoom: 1, y: 960 }, 'sine.inOut'); a(S, 75, .5, { destellos: 1, calor: 1 }); salto(yeti, 75.1, 70); aplasta(yeti, 75.6); salto(yeti, 77.7, 45);
  a(check, 77.5, .5, { k: 1 }, 'back.out(3)'); golpe(77.55, 7, .25); a(check, 82.6, .3, { k: 0 }, 'back.in(2)'); a(tel, 80.3, .3, { oido: 0 }); a(vet, 79.8, .2, { feliz: 0 });
  for (let i = 0; i < 3; i++) { a(vet, 80.5 + i * .6, .3, { rot: .05 }); a(vet, 80.8 + i * .6, .3, { rot: -.02 }); } a(vet, 82.4, .3, { rot: 0 }); a(vet, 82.7, .3, { feliz: 1 });
  for (let i = 0; i < 3; i++) { salto(yeti, 81.4 + i * .45, 45, .4); salto(yeti, 84.5 + i * .45, 55, .4); salto(vet, 82.8 + i * .45, 26, .4); salto(vet, 84.5 + i * .45, 32, .4); }
  a(S, 86, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (86.4-92), con la lupa en la pata
  a(yeti, 86.4, .001, { x: 560, y: 1362, k: .68, frente: 1 }); a(vet, 86.4, .001, { x: 1700, feliz: 0 }); a(tel, 86.4, .001, { k: 0 }); a(S.lupa, 86.4, .001, { k: 1 });
  a(S, 86.42, .5, { destello: 0 }); a(S, 86.4, .2, { destellos: 1.6 });
  a(S.titulo, 86.7, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.45, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 9; i++) { salto(yeti, 86.6 + i * .58, i % 2 ? 45 : 70, .5); aplasta(yeti, 87.1 + i * .58, .92); }
  a(yeti, 86.9, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 88, .15, { estrellas: 0 }); a(cam, 86.4, 5.6, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, CONFIG, poner, X, Y, rnd, lim, mezcla, frac }, t) {
  const y = S.yeti, tel = S.tel; poner(O.riing, 700, 760, S.riing.k, .08 + Math.sin(t * 60) * .03 * tel.vibra);
  // Carpetas: desfilan de izquierda a derecha y luego caen en montones
  const c = S.carpetas; O.carpetas.forEach((m, i) => {
    const f = frac(i / 8 + c.avance * .42), fx = -220 + f * 1520, fy = [560, 1010, 760, 1100, 640, 920, 500, 1060][i] + Math.sin(f * 9 + i) * 36, [px, py, pr] = PILAS[i], q = c.quietas;
    poner(m, mezcla(fx, px, q), mezcla(fy, py, q) + Math.sin(t * 2 + i) * 3 * q, c.k * S.pop['c' + i] * mezcla(1, .84, q), mezcla(Math.sin(f * 14 + i * 2) * .22 + .12, pr, q));
    m.renderOrder = q > .5 ? [36, 36.2, 36.4, 36, 36.2, 36.6, 36.4, 36.6][i] : i % 2 ? 36 + i * .05 : 12 + i * .05;
  });
  O.dudas.forEach((m, i) => { const f = frac(t * .32 + i / 6), l = i % 2 ? 1 : -1; poner(m, y.x + l * (110 + (i * 47) % 150) * y.k * 1.2 + Math.sin(t * 2 + i) * 16, y.y - 830 * y.k - f * 230, S.dudas * Math.sin(f * Math.PI) * (.75 + (i % 3) * .2), l * .16 + Math.sin(t * 3 + i) * .1); });
  dibEspirales(S.espirales, y, t);
  poner(O.check, 560, 690 + Math.sin(t * 2.4) * 8, S.check.k * (1 + .05 * Math.sin(t * 5)), .08);
  poner(O.lupa, y.x - 541 * y.k, y.y - 1130 * y.k * y.sy - y.salto, S.lupa.k * .75, .35 + Math.sin(t * 3.2) * .07);
  // Pantallas, tecleo, marcas y onda del clic
  O.ui.material.uniforms.map.value = O.pantallas[Math.round(S.pantalla)]; dibMarcas(S.marcas, t);
  const V = O.vista, k = CONFIG.ui.tecleo, visible = !!V && S.tecleo.a > .5 && S.ui.a > .5, n = k.texto.length, letras = Math.round(S.tecleo.f * n), xt = k.inicio + (k.fin - k.inicio) * letras / n;
  const parche = (m, x0, x1, u0, u1) => { m.visible = visible && x1 > x0; if (!m.visible) return; const a = V.px(x0), b = V.px(x1), h = V.py(k.y + k.h) - V.py(k.y); m.position.set(X((a + b) / 2), Y(V.py(k.y) + h / 2), 0); m.scale.set(b - a, h, 1); m.material.map.repeat.set(u1 - u0, k.h); m.material.map.offset.set(u0, 1 - k.y - k.h); };
  const fin = .655; parche(O.tecleo[0], k.x0, xt, k.x0, xt); parche(O.tecleo[1], xt, fin, k.liso, k.liso + .02); parche(O.tecleo[2], fin, k.x1, fin, k.x1);
  O.caret.visible = visible && (letras < n && letras > 0 || (t * 2.4) % 1 < .6); if (O.caret.visible) { O.caret.position.set(X(V.px(xt + .0008)), Y(V.py(k.y + k.h / 2)), 0); O.caret.scale.set(4, (V.py(k.y + k.h) - V.py(k.y)) * .4, 1); }
  const L = S.clic; O.clic.forEach((m, i) => { m.visible = false; if (!V || S.ui.a < .5) return; const f = lim(L.f * 1.3 - i * .3), d = 30 + f * 230; poner(m, V.px(L.x), V.py(L.y), 1); m.scale.set(d, d, 1); m.material.opacity = (1 - f) * .95; m.visible = f > 0 && f < 1; });
}

function musica({ tramo, feliz, tenso }) {
  tramo(1.6, 14.2, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 1]); tramo(14.4, 19.6, .1875, tenso, .11, [0, 2, 1, 3, 0, 2, 3, 1]); tramo(19.6, 25.2, .1875, tenso, .13, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(26.8, 29, .1875, tenso, .12, [0, 0, 2, 0, 1, 0, 3, 2]);
  tramo(29.5, 42, .25, tenso, .1, [0, 2, 1, 2, 0, 3, 1, 2]); tramo(42.6, 49.3, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]); tramo(51, 70.8, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]);
  tramo(71.6, 86.3, .25, feliz, .18, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(86.4, 91.2, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const hoja = (t, v = .3) => { for (let i = 0; i < 4; i++) ruido(t + i * .03 + rnd(i + t) * .02, .04, v * (.5 + rnd(i * 3 + t)), 2000 + rnd(i * 7 + t) * 3000); }, tecla = t => { ruido(t, .022, .5, 2600); nota(t, 1300 + rnd(Math.round(t * 50)) * 500, .04, .03, 'square'); };
  for (let i = 0; i < 26; i++) nota(.45 + i * .025, i % 2 ? 1250 : 1010, .06, .1, 'square'); boing(.5); ruido(1.1, .05, .5, 1400); boing(11.4); boing(12.9);
  for (let i = 0; i < 12; i++) hoja(14.5 + i * .43, .2); for (let i = 0; i < 26; i++) hoja(19.7 + i * .215, .26); for (let i = 0; i < 9; i++) hoja(25.4 + i * .4, .18); for (let i = 0; i < 4; i++) nota(21.3 + i * 1.05, 300 + rnd(i) * 80, 1, .035, 'sine', 620);
  nota(23.6, 170, .7, .24, 'sawtooth', 60); boing(25.35, .2); nota(25.35, 880, .1, .1, 'square'); hoja(29.1, .45); hoja(29.3, .4); nota(29.45, 140, .35, .3, 'sine', 55); for (let i = 0; i < 4; i++) ruido(29.2 + i * .3, .05, .5, 320); boing(33.4); nota(35.9, 380, .8, .11, 'triangle', 140);
  for (let i = 0; i < 8; i++) { ruido(42.5 + i * .07, .03, .5, 1500); nota(42.5 + i * .07, 860 - i * 45, .09, .11, 'sine', 300); } brillo(43.1, .08); boing(43.8); brillo(45.4, .08); nota(49.2, 120, 1.4, .16, 'sawtooth', 900); brillo(50.2, .12);
  nota(52, 880, .25, .09, 'triangle', 1175); clic(52.45); for (let i = 0; i < 14; i++) tecla(52.78 + i * 1.6 / 14); nota(54.55, 1047, .18, .1, 'triangle'); nota(54.68, 1568, .4, .1, 'triangle'); [54.95, 55.35, 55.75, 56.15].forEach((t, i) => nota(t, 784 * [1, 1.122, 1.26, 1.5][i], .22, .08, 'triangle')); nota(57, 1175, .3, .08, 'triangle');
  nota(61.1, 880, .25, .09, 'triangle', 1175); nota(62.1, 988, .25, .09, 'triangle', 1319); clic(62.45); nota(62.8, 660, .22, .08, 'triangle', 1100); nota(64.1, 660, .22, .08, 'triangle', 1100); nota(64.45, 880, .25, .08, 'triangle'); clic(65.05); nota(65.4, 1047, .18, .1, 'triangle'); nota(65.53, 1568, .4, .1, 'triangle'); brillo(65.85, .06); nota(66.3, 1175, .3, .08, 'triangle');
  boing(70.95, .22); brillo(71.05, .13); brillo(71.5, .09); boing(74.5); ruido(74.85, .05, .5, 1400); boing(75.1); nota(77.5, 1047, .18, .13, 'triangle'); nota(77.65, 1568, .5, .14, 'triangle'); brillo(77.7, .09); ruido(80.55, .05, .5, 1100);
  boing(81.4); boing(84.5); brillo(86.5, .1); boing(86.7, .2); brillo(87.45, .1); brillo(89.6, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
