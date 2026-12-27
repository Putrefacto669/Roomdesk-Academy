/* Episodio 005: ¿Booking, Airbnb o directo?
   Para calibrar sobre otra captura cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
import { crearMarcas } from './piezas.js';

const config = {
  numero: '005', titulo: '¿Booking, Airbnb o directo?',
  duracion: 92,
  escenas: [
    [0, 'Lluvia de notificaciones'], [11, 'El miedo al overbooking'], [26, 'Pestañas por todos lados'], [39.8, 'Todo en una sola pantalla'],
    [50, 'Canales en RoomDesk'], [75, 'Cero estrés, cero overbooking'], [86.3, 'Cierre'],
  ],
  // Captura larga del Dashboard: tarjetas + calendario + tabla "Movimientos de hoy" en una sola imagen
  captura: 'roomdesk_dia.png',
  // ---- COORDENADAS SOBRE LA CAPTURA: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    primerPantallazo: 0.5355,                         // qué parte del alto ocupa lo que se ve al abrir RoomDesk
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = todo el ancho)
    vistas: {
      tabla:  { x: 0.604, y: 0.728, zoom: 1.34 },     // tabla "Movimientos de hoy" completa
      canal:  { x: 0.768, y: 0.738, zoom: 3.1 },      // columna CANAL de cerca
      estado: { x: 0.624, y: 0.738, zoom: 2.55 },     // habitación + movimiento + saldo + canal
    },
    // marcas = recuadros luminosos: rect + color + etiqueta opcional (lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      tabla:      { x: 0.2564, y: 0.6680, w: 0.6956, h: 0.1442, color: '#46d7ff' },
      canal:      { x: 0.7225, y: 0.6705, w: 0.1080, h: 0.1395, color: '#ffd23f' },
      room101:    { x: 0.7305, y: 0.6987, w: 0.0902, h: 0.0152, color: '#35e0d0', etiqueta: 'Directa', lado: 'der' },
      roomD1:     { x: 0.7305, y: 0.7895, w: 0.0902, h: 0.0152, color: '#35e0d0', etiqueta: 'Directa', lado: 'der' },
      booking201: { x: 0.7305, y: 0.7290, w: 0.0870, h: 0.0152, color: '#6fa8ff' },
      airbnb302:  { x: 0.7305, y: 0.7592, w: 0.0596, h: 0.0152, color: '#ff7a70' },
      habitacion: { x: 0.4445, y: 0.6705, w: 0.0640, h: 0.1395, color: '#ffd23f' },
      movimiento: { x: 0.5345, y: 0.6705, w: 0.0840, h: 0.1395, color: '#46e08a' },
    },
  },
  fondo: 'lobby_llaves.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep5/es/', en: './audio/ep5/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};

// Las tres ventanas de reserva y las diez pestañas del caos: [texto, color]
const CANALES = [['Booking.com', '#12397f'], ['Airbnb', '#f2565b'], ['Web Directa', '#19a9b8']];
const PESTANAS = [['Booking.com', '#12397f'], ['Airbnb', '#f2565b'], ['Web Directa', '#19a9b8'], ['Correo (37)', '#7a5bc7'], ['Calendario', '#2e9e5b'],
  ['reservas_v7', '#4d6b3c'], ['Mensajes', '#d98324'], ['¿Cuál es?', '#6a5a52'], ['Sin conexión', '#8b2f3b'], ['Reserva ???', '#3f5d8c']];

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [2.9, 5.2, 'YETI', '¡Uy! ¡Hoy sí que estamos populares!', '01_yeti.mp3'],
  [5.2, 12.4, 'NARRADOR', 'Hoy en día, los viajeros reservan desde múltiples plataformas. Pero si no las controlas en un solo lugar, el caos está garantizado.', '02_narrador.mp3'],
  [12.4, 18.6, 'YETI', '¡A ver! Entró una por Booking... ¡otra por Airbnb!... ¡y una directa por nuestra web!', '03_yeti.mp3'],
  [18.6, 25, 'YETI', '¡Ay no! ¡¿Y si dos huéspedes reservaron la misma habitación?! ¡Vamos a tener overbooking!', '04_yeti.mp3'],
  [26.4, 29.7, 'COMPAÑERO', '¿Por qué tienes diez pestañas abiertas al mismo tiempo?', '05_companero.mp3'],
  [29.7, 33.6, 'YETI', '¡Porque ya no sé de dónde vino cada reserva ni cuál es la real!', '06_yeti.mp3'],
  [33.6, 39.8, 'NARRADOR', 'Saltar de una plataforma a otra para revisar reservas quita tiempo y aumenta el riesgo de duplicar habitaciones.', '07_narrador.mp3'],
  [39.8, 43.7, 'COMPAÑERO', 'Tranquilo. No necesitas adivinar ni revisar cinco páginas distintas.', '08_companero.mp3'],
  [43.7, 47, 'YETI', '¿En RoomDesk puedo ver de qué canal llegó cada huésped?', '09_yeti.mp3'],
  [47, 50.1, 'COMPAÑERO', 'Exacto. Mira cómo se organiza todo en una sola vista.', '10_companero.mp3'],
  [50.1, 54.9, 'COMPAÑERO', 'En la tabla de Movimientos de hoy, fíjate en la columna de la derecha: Canal.', '11_companero.mp3'],
  [54.9, 65, 'NARRADOR', 'Aquí identificas al instante qué reservas llegaron de forma directa por RoomBooking y cuáles entraron desde Booking.com o Airbnb, todo centralizado junto a su habitación y estado.', '12_narrador.mp3'],
  [65, 71, 'COMPAÑERO', 'Así llevas el control de tus canales en un solo panel y evitas confusiones o reservas duplicadas.', '13_companero.mp3'],
  [71, 75, 'YETI', '¡Ohhh! ¡Adiós a las diez pestañas abiertas!', '14_yeti.mp3'],
  [75, 78.7, 'YETI', '¡Booking, Airbnb o directo... todo clarísimo en un solo lugar!', '15_yeti.mp3'],
  [78.7, 82.3, 'COMPAÑERO', 'Así es. Cuando centralizas tus canales, trabajas con tranquilidad.', '16_companero.mp3'],
  [82.3, 86.9, 'NARRADOR', 'Porque tu recepción debe enfocarse en los huéspedes, no en perseguir notificaciones.', '17_narrador.mp3'],
  [86.9, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '18_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'calma'], [2, 'panico'], [2.9, 'saluda'], [5.2, 'feliz'], [7.4, 'timido'], [9.6, 'pensando'],
  [12.4, 'saluda'], [14.6, 'nervioso'], [16.4, 'confundido'], [18.6, 'panico'], [20, 'nervioso'], [22.6, 'panico'], [24.2, 'nervioso'],
  [26, 'confundido'], [29.7, 'nervioso'], [31.6, 'confundido'], [35.6, 'agotado'],
  [40.9, 'panico'], [41.8, 'timido'], [43.7, 'pensando'], [47.2, 'saluda'],
  [69, 'pensando'], [70.9, 'panico'], [72.6, 'saluda'], [74.2, 'feliz'],
  [75, 'saluda'], [77.4, 'guino'], [79.2, 'feliz'], [80.6, 'risa'], [82.4, 'calma'], [84.4, 'risa'],
  [86.3, 'saluda'], [88, 'baila'], [89.8, 'feliz'],
];

// Lo que este episodio agrega o cambia del estado inicial del motor
const ventanita = (x, y, rot) => ({ x, y, rot, k: 0, bip: 0, ok: 0 });
const estado = {
  yeti: { x: 540, k: .84 }, monitor: { x: 118, k: .56 }, taza: { x: 935, k: .55 }, tel: { k: 0 },
  c0: ventanita(222, 560, -.06), c1: ventanita(858, 560, .06), c2: ventanita(540, 330, .02), alerta: 0,
  orb: { x: 540, y: 850, rx: 400, ry: 250, v: 0 }, tabs: Object.fromEntries(PESTANAS.map((_, i) => ['p' + i, 0])),
  espirales: 0, check: { k: 0 },
  marcas: Object.fromEntries(Object.keys(config.ui.marcas).map(k => [k, 0])),
};

let dibMarcas;

async function construir(kit) {
  const { T, O, CONFIG, mundo, plano, texLienzo, texTexto, rectRedondo, FUENTE, FUENTE_T, cargar } = kit;
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  dibMarcas = crearMarcas(kit, CONFIG.ui.marcas, T.ui.image);
  const pant = T.ui.clone(); pant.repeat.set(1, CONFIG.ui.primerPantallazo); pant.offset.set(0, 1 - CONFIG.ui.primerPantallazo); pant.needsUpdate = true; O.pantUI.material.map = pant;
  const [d1, n101] = await Promise.all([cargar('props/llave_D1.png', 400, 520), cargar('props/llave_101.png', 400, 520)]);
  [[d1, 936], [n101, 534]].forEach(([tex, y]) => { const m = en(plano(tex, 86, 112, 4), -420); m.position.x = 1001 - 740; m.position.y = 1315 - y; });   // llaves colgadas en el casillero

  // Marco de ventana: barra de color con tres puntos. pinta(c) dibuja el contenido
  const marco = (c, w, h, barra, color, borde, fondo, r) => {
    rectRedondo(c, 8, 8, w - 16, h - 16, r); c.fillStyle = fondo; c.fill(); c.save(); c.clip(); c.fillStyle = color; c.fillRect(0, 0, w, barra); c.restore();
    for (let i = 0; i < 3; i++) { c.beginPath(); c.arc(42 + i * 34, 8 + (barra - 8) / 2, 10, 0, 7); c.fillStyle = 'rgba(255,255,255,.85)'; c.fill(); }
    rectRedondo(c, 8, 8, w - 16, h - 16, r); c.lineWidth = 10; c.strokeStyle = borde; c.stroke();
  };
  const texto = (c, s, x, y, px, color, max, f = FUENTE_T, peso = '') => { c.font = `${peso} ${px}px ${f}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = color; c.fillText(s, x, y, max); };
  // Tres ventanas de reserva, cada una con su versión de alerta
  O.canales = CANALES.map(([nombre, color], i) => ({
    normal: en(plano(texLienzo(640, 400, (c, w, h) => {
      marco(c, w, h, 74, '#2b2230', '#2b2230', color, 40); texto(c, nombre, w / 2, i === 2 ? 170 : 190, 92, '#fff', w - 70);
      if (i === 2) texto(c, 'RoomBooking', w / 2, 246, 44, '#d9fbff', w - 80, FUENTE, 900);
      rectRedondo(c, 110, 290, w - 220, 68, 34); c.fillStyle = 'rgba(255,255,255,.94)'; c.fill(); texto(c, '¡Nueva reserva!', w / 2, 326, 42, '#2b2230', 380, FUENTE, 900);
    }), 400, 250, 36), 60),
    alerta: en(plano(texLienzo(640, 400, (c, w, h) => {
      marco(c, w, h, 74, '#5c0f16', '#5c0f16', '#e5323d', 40); texto(c, '¿OVERBOOKING?', w / 2, 210, 82, '#fff', w - 60); texto(c, nombre, w / 2, 316, 48, '#ffd9d9', w - 80, FUENTE, 900);
    }), 400, 250, 36.2), 60),
    bip: en(plano(texTexto('¡BIP!', 150, ['#fff3a8', '#ffb02e'], '#5a2e12', 520, 260), 250, 125, 38), 62),
    ok: en(plano(texLienzo(160, 160, c => {
      c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
      c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
    }), 100, 100, 37), 61),
  }));
  O.check = en(plano(O.canales[0].ok.material.map, 170, 170, 38), 131);
  // Diez pestañas del caos
  O.tabs = PESTANAS.map(([nombre, color], i) => en(plano(texLienzo(480, 330, (c, w, h) => {
    marco(c, w, h, 104, color, '#2b2230', '#fffdf7', 30); texto(c, nombre, w / 2 + 52, 58, 44, '#fff', w - 170, FUENTE, 900);
    c.fillStyle = color; c.globalAlpha = .28; for (let r = 0; r < 4; r++) { rectRedondo(c, 40, 134 + r * 42, 110 + ((i * 37 + r * 71) % 130), 22, 11); c.fill(); }
    c.globalAlpha = 1; texto(c, '?!…'[i % 3], w - 104, 214, 130, color, 120);
  }), 250, 172, 36)));
  // Espirales de confusión
  const esp = texLienzo(200, 200, c => { c.lineCap = 'round'; for (const [g, col] of [[24, '#fff'], [12, '#5a4a86']]) { c.beginPath(); for (let a = 0; a < 15; a += .15) c.lineTo(100 + Math.cos(a) * a * 5.4, 100 + Math.sin(a) * a * 5.4); c.lineWidth = g; c.strokeStyle = col; c.stroke(); } });
  O.espirales = [0, 1, 2, 3].map(() => en(plano(esp, 120, 120, 26)));
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, u }) {
  const { cam, yeti, vet, monitor, taza, ui, cursor, orb, tabs, marcas, check } = S, V = u.vistas, F = u.primerPantallazo, canales = [S.c0, S.c1, S.c2];
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };
  const vista = (t, dur, v, extra = {}, e = 'power2.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const marca = (t, id, fin) => { a(marcas, t, .35, { [id]: 1 }, 'back.out(1.8)'); if (fin) a(marcas, fin, .2, { [id]: 0 }); };
  const en = (id, fx = .8) => ({ x: u.marcas[id].x + u.marcas[id].w * fx, y: u.marcas[id].y + u.marcas[id].h * .6 });
  const toca = t => { a(cursor, t, .1, { k: .8 }); a(cursor, t + .1, .28, { k: 1 }, 'back.out(3)'); };
  ui.h = 738; ui.cy = F / 2;                                                       // empieza mostrando el primer pantallazo

  // ESCENA 1: Lluvia de notificaciones (0-11)
  a(S, .1, .45, { chip: 1 }, 'back.out(1.7)'); a(S, 1.6, .3, { chip: 0 }, 'back.in(1.7)');
  canales.forEach((c, i) => { const t = 2 + i * .32; a(c, t, .9, { k: 1 }, 'elastic.out(1,.5)'); a(c, t, .3, { bip: 1 }, 'back.out(3)'); a(c, t + 1.1, .2, { bip: 0 }, 'back.in(2)'); golpe(t, 9, .16); });
  salto(yeti, 2.05, 110, .55); aplasta(yeti, 2.6, .8); a(yeti, 2.9, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 4.4, .15, { estrellas: 0 }); salto(yeti, 3.2, 60); salto(yeti, 3.8, 45);
  a(cam, 5.4, 5.4, { zoom: 1.05, y: 940 }, 'sine.inOut'); a(yeti, 8.4, .6, { rot: -.05 });

  // ESCENA 2: El miedo al overbooking (11-26)
  a(cam, 11, .6, { zoom: 1, y: 960 }); a(yeti, 11, .4, { rot: 0 }); [monitor, taza].forEach(o => a(o, 11, .25, { k: 0 }, 'back.in(1.7)'));
  a(S.c0, 11.2, .6, { x: 215, y: 640 }, 'back.out(1.6)'); a(S.c1, 11.2, .6, { x: 865, y: 640 }, 'back.out(1.6)'); a(S.c2, 11.2, .6, { y: 360 }, 'back.out(1.6)');
  [[S.c0, 13.7, 15], [S.c1, 15, 16.6], [S.c2, 16.7, 18.4]].forEach(([c, t, fin]) => { a(c, t, .3, { k: 1.16 }, 'back.out(3)'); a(c, fin, .3, { k: .96 }); });   // cada una crece al nombrarla
  for (let i = 0; i < 11; i++) a(yeti, 13.4 + i * .48, .12, { giro: i % 2 ? 1 : -1 }, 'power1.inOut'); a(yeti, 18.6, .1, { giro: 1 });                        // gira de un lado a otro
  a(S, 13.6, .5, { sudor: .5, destellos: 0 }); a(S, 18.6, .3, { sudor: 1, frio: .2 }); a(yeti, 18.6, .3, { temblor: .6 }); salto(yeti, 18.6, 70);
  a(S, 21, .05, { alerta: 1 }); golpe(21, 26, .9); a(S, 21, .1, { lineas: .9 }); a(S, 22, .4, { lineas: 0 }); a(cam, 21, .3, { zoom: 1.05, y: 930 }, 'power4.out'); golpe(22.7, 20, .7); salto(yeti, 22.7, 80);
  canales.forEach((c, i) => a(c, 21, .3, { k: .95, x: [238, 842, 540][i], rot: [-.08, .08, .04][i] }, 'back.out(3)'));

  // ESCENA 3: Pestañas por todos lados (26-39.8)
  a(S, 25.5, .1, { alerta: 0 }); canales.forEach(c => a(c, 25.5, .3, { k: 0 }, 'back.in(2)')); a(cam, 25.4, .6, { zoom: 1, y: 960 });
  a(orb, 25.5, .001, { v: 0 }); a(orb, 25.5, 15.5, { v: 1 }, 'none'); for (let i = 0; i < 10; i++) a(tabs, 25.6 + i * .06, .45, { ['p' + i]: 1 }, 'back.out(2.2)');
  a(yeti, 25.7, .8, { x: 325, k: .7, y: 1370 }); a(orb, 25.7, .8, { x: 318, y: 900, rx: 250, ry: 290 }); a(S, 25.8, .5, { espirales: 1, sudor: .8, frio: .1 });
  a(vet, 26, 1.4, { x: 850 }, 'power1.out'); a(vet, 26, .15, { anda: 1 }); a(vet, 27.25, .15, { anda: 0 });
  a(vet, 27.6, .4, { rot: .06 }, 'sine.inOut'); a(vet, 29, .4, { rot: -.03 }, 'sine.inOut'); a(vet, 30.4, .4, { rot: 0 }, 'sine.inOut');                    // mira el desorden con calma
  salto(yeti, 29.8, 70); a(yeti, 29.7, .3, { temblor: .9 }); a(cam, 33.8, 5.4, { zoom: 1.07, y: 930 }, 'sine.inOut'); a(yeti, 35.6, .5, { rot: -.08, temblor: .15 });

  // ESCENA 4: Todo en una sola pantalla (39.8-50)
  a(cam, 39.6, .7, { zoom: 1, y: 960 }); a(vet, 40.2, .4, { brazo: -.95, senala: 1, rot: .04 }, 'back.out(2)'); a(vet, 41.7, .4, { brazo: 0, senala: 0, rot: 0 });
  for (let i = 0; i < 10; i++) { a(tabs, 40.6 + i * .06, .1, { ['p' + i]: 1.25 }, 'power2.out'); a(tabs, 40.7 + i * .06, .14, { ['p' + i]: 0 }, 'power2.in'); }  // pop-out
  a(S, 40.9, .3, { espirales: 0, sudor: 0, frio: 0, calor: .8, destellos: .8 }); a(yeti, 40.8, .3, { temblor: 0, rot: 0 }); salto(yeti, 40.95, 60); a(yeti, 41.6, .5, { x: 262, k: .74 });
  a(monitor, 42.4, .001, { x: 505 }); pop(monitor, 42.5, { k: .7 }); a(yeti, 43.6, .5, { rot: -.08 }); a(yeti, 46.9, .4, { rot: 0 }); salto(yeti, 47.3, 45);
  a(monitor, 44.4, .5, { luz: 1 }, 'back.out(2)'); a(vet, 46.6, .45, { x: 862, brazo: -.72, senala: 1, rot: .03 }, 'back.out(1.6)');
  a(cam, 43.6, 4.6, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 48.3, 1.3, { zoom: 5.4, x: 505, y: 1029 }, 'power3.in');
  a(S, 49.1, .45, { destello: 1 }, 'power2.in'); a(S.marca, 49.2, .35, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 49.95, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 49.65, .001, { zoom: 1, x: 540, y: 960 }); a(S, 49.65, .001, { velo: .93 }); a(ui, 49.65, .001, { a: 1 }); a(S, 49.9, .45, { destello: 0 }); a(vet, 49.65, .001, { brazo: 0, senala: 0, rot: 0, x: 850 });

  // ESCENA 5: Los canales en RoomDesk (50-75)
  // baja por el Dashboard hasta "Movimientos de hoy" y se acerca a la columna CANAL
  vista(50.5, 1.5, V.tabla, { h: 1040, y: 740 }); marca(51.9, 'tabla', 53); vista(52.9, 1.1, V.canal); marca(53.8, 'canal', 56.8);
  a(cursor, 54, .3, { a: 1 }); tl.fromTo(cursor, { x: .69, y: .80 }, { x: .79, y: .688, duration: .9, ease: 'power2.inOut', immediateRender: false }, 54); a(cursor, 55.2, 1.4, { y: .80 }, 'sine.inOut');
  // etiqueta por etiqueta: directas, Booking.com y Airbnb
  a(cursor, 56.9, .6, en('room101')); marca(57.4, 'room101'); toca(57.5); a(cursor, 58.3, .7, en('roomD1')); marca(58.9, 'roomD1'); toca(59);
  a(marcas, 60.1, .2, { room101: 0, roomD1: 0 }); a(cursor, 59.8, .6, en('booking201')); marca(60.3, 'booking201'); toca(60.4); a(cursor, 61.2, .5, en('airbnb302')); marca(61.6, 'airbnb302'); toca(61.7);
  a(marcas, 62.6, .2, { booking201: 0, airbnb302: 0 }); a(cursor, 62.4, .25, { a: 0 }); vista(62.5, .9, V.estado); marca(63.2, 'habitacion', 65.2); marca(63.8, 'movimiento', 65.2);
  // todo junto en un solo panel
  vista(65.2, 1.2, V.canal); ['room101', 'booking201', 'airbnb302', 'roomD1'].forEach((id, i) => marca(66.2 + i * .28, id, 68.9)); a(monitor, 60, .001, { ui: 1 });
  a(ui, 69, 1, { zoom: 1, cx: .5, cy: F / 2, w: 640, h: 472, y: 292 }); a(S, 69.1, .8, { velo: 0, calor: .9 });
  salto(yeti, 70.95, 115, .7); aplasta(yeti, 71.65, .74); a(yeti, 71, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 72.5, .1, { estrellas: 0 });
  a(S, 71, .2, { destellos: 1.4 }); pop(S.ohhh, 71); a(S.ohhh, 73.7, .25, { k: 0 }, 'back.in(2)'); a(vet, 72, .3, { feliz: 1 }); salto(yeti, 72.7, 55); salto(yeti, 73.4, 55);

  // ESCENA 6: Cero estrés, cero overbooking (75-86.3). Las tres reservas llegan en fila, con su check, y entran al monitor
  a(ui, 74.4, .5, { a: 0, y: 60 }, 'power2.in'); a(cam, 74.4, .6, { zoom: 1.08, y: 980 }); a(cam, 76, 9, { zoom: 1, y: 960 }, 'sine.inOut'); a(S, 75, .5, { destellos: 1, calor: 1 });
  canales.forEach((c, i) => {
    a(c, 74.8, .001, { x: 228 + i * 312, y: 560, rot: 0, ok: 0 }); a(c, 75.1 + i * .7, .5, { k: .74 }, 'back.out(2.2)'); a(c, 75.6 + i * .7, .35, { ok: 1 }, 'back.out(3)');
    a(c, 78.2 + i * .15, .5, { x: 505, y: 1010, k: .06, rot: .5 }, 'power2.in'); a(c, 78.7 + i * .15, .001, { k: 0 });
  });
  salto(yeti, 75.1, 60); salto(yeti, 77.4, 50); aplasta(yeti, 77.9); a(check, 79.1, .5, { k: 1 }, 'back.out(3)'); a(vet, 79, .2, { feliz: 0 });
  for (let i = 0; i < 3; i++) { a(vet, 79.1 + i * .6, .3, { rot: .05 }); a(vet, 79.4 + i * .6, .3, { rot: -.02 }); } a(vet, 81, .3, { rot: 0 }); a(vet, 82.2, .3, { feliz: 1 });
  for (let i = 0; i < 3; i++) { salto(yeti, 80.7 + i * .45, 45, .4); salto(yeti, 84.4 + i * .45, 55, .4); salto(vet, 82.4 + i * .45, 26, .4); salto(vet, 84.4 + i * .45, 32, .4); }
  a(S, 85.9, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (86.3-92)
  a(yeti, 86.3, .001, { x: 540, y: 1362, k: .68, frente: 1 }); a(vet, 86.3, .001, { x: 1700, feliz: 0 }); a(check, 86.3, .001, { k: 0 }); a(monitor, 86.3, .001, { k: 0 });
  a(S, 86.32, .5, { destello: 0 }); a(S, 86.3, .2, { destellos: 1.6 });
  a(S.titulo, 86.6, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.35, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 10; i++) { salto(yeti, 86.5 + i * .54, i % 2 ? 60 : 95, .47); aplasta(yeti, 86.97 + i * .54, .9); }
  a(yeti, 86.8, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 87.8, .15, { estrellas: 0 }); a(cam, 86.3, 5.7, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, poner, rnd }, t) {
  const tic = Math.floor(t * 30), y = S.yeti, rojo = S.alerta > .5 && (t * 2.6) % 1 < .62;
  // Ventanas de reserva: flotan, y en alerta parpadean en rojo y tiemblan
  O.canales.forEach((m, i) => {
    const c = S['c' + i], tem = S.alerta * (rnd(tic + i * 71) - .5) * 14, x = c.x + tem, cy = c.y + Math.sin(t * 2.1 + i * 2) * 10 * Math.min(1, c.k), rot = c.rot + Math.sin(t * 1.7 + i) * .025;
    poner(m.normal, x, cy, c.k, rot); poner(m.alerta, x, cy, c.k * 1.03, rot); m.normal.visible &&= !rojo; m.alerta.visible &&= rojo;
    poner(m.bip, x + (i === 1 ? -120 : 120) * c.k, cy - 150 * c.k, c.bip, .12 * Math.sin(t * 24)); poner(m.ok, x + 165 * c.k, cy + 95 * c.k, c.ok * c.k * 1.2);
  });
  // Pestañas en órbita: las de atrás pasan por detrás de la cabeza y las de adelante frente a la panza
  const o = S.orb;
  O.tabs.forEach((m, i) => {
    const g = i * Math.PI * .2 + o.v * 11, f = Math.sin(g), delante = f > 0, k = S.tabs['p' + i] * (.84 + .2 * f);
    poner(m, o.x + Math.cos(g) * o.rx, o.y + f * o.ry + Math.sin(t * 3 + i * 1.9) * 16, k, Math.sin(t * 2.2 + i * 2.4) * .2); m.renderOrder = delante ? 36 + i * .05 : 9 + i * .05; m.material.color.setScalar(delante ? 1 : .86);
  });
  O.espirales.forEach((m, i) => poner(m, y.x + [-250, 235, -120, 130][i] * y.k * 1.25, y.y - [820, 850, 1010, 1040][i] * y.k + Math.sin(t * 2.6 + i) * 14, S.espirales * [.95, .85, .7, .8][i], -t * (3 + i * .4)));
  poner(O.check, S.monitor.x, 1035 + Math.sin(t * 2.4) * 6, S.check.k * (1 + .05 * Math.sin(t * 5)), .06);
  dibMarcas(S.marcas, t);
}

function musica({ tramo, feliz, tenso }) {
  tramo(0, 1.9, .25, feliz, .13, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(3, 11, .25, feliz, .15, [0, 2, 3, 2, 1, 2, 3, 1]); tramo(11.2, 18.6, .1875, tenso, .12, [0, 2, 1, 3, 0, 2, 3, 1]);
  tramo(18.6, 25.4, .1875, tenso, .13, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(25.6, 40.4, .25, tenso, .11, [0, 2, 1, 2, 0, 3, 1, 2]); tramo(41.2, 48.2, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]);
  tramo(50.1, 70.8, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(71.6, 86.2, .25, feliz, .18, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(86.3, 91.2, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const bip = (t, f = 1568) => { nota(t, f, .09, .13, 'square'); nota(t + .1, f * 1.335, .16, .13, 'square'); };
  const abre = (t, i = 0) => { ruido(t, .05, .35, 1800); nota(t, 420 + i * 45, .12, .09, 'triangle', 760 + i * 60); };
  [0, 1, 2].forEach(i => bip(2 + i * .32, 1568 * [1, 1.122, 1.26][i])); boing(2.05); boing(3.2); boing(3.8);
  [13.7, 15, 16.7].forEach((t, i) => bip(t, 1175 + i * 130)); for (let i = 0; i < 11; i++) ruido(13.4 + i * .48, .1, .16, 700);
  boing(18.6); for (let i = 0; i < 9; i++) nota(21 + i * .5, i % 2 ? 494 : 659, .24, .1, 'square'); nota(21, 170, .8, .28, 'sawtooth', 60); nota(22.7, 170, .6, .22, 'sawtooth', 60);     // alerta
  for (let i = 0; i < 10; i++) abre(25.6 + i * .06, i); for (let i = 0; i < 6; i++) nota(26.6 + i * 1.1, 300 + rnd(i) * 80, 1, .035, 'sine', 620 + rnd(i + 9) * 120);                     // espiral de confusión
  for (let i = 0; i < 4; i++) ruido(26.1 + i * .3, .05, .5, 320); boing(29.8); nota(35.6, 380, .8, .11, 'triangle', 140);
  barrido(40.2, .4, .3); for (let i = 0; i < 10; i++) { ruido(40.7 + i * .06, .03, .5, 1500); nota(40.7 + i * .06, 900 - i * 45, .09, .11, 'sine', 300); } brillo(41.3, .08);              // pop, pop, pop
  boing(42.5); brillo(44.4, .08); nota(48.2, 120, 1.4, .16, 'sawtooth', 900); brillo(49.2, .12); barrido(50.5, 1.2, .18); nota(51.9, 880, .25, .08, 'triangle', 1175); nota(53.8, 988, .25, .09, 'triangle', 1319);
  [57.5, 59, 60.4, 61.7].forEach((t, i) => { clic(t); nota(t + .04, [1175, 1175, 988, 1319][i], .3, .1, 'triangle'); }); nota(63.2, 880, .25, .08, 'triangle'); nota(63.8, 1047, .25, .08, 'triangle');
  for (let i = 0; i < 4; i++) nota(66.2 + i * .28, 784 * [1, 1.26, 1.5, 2][i], .35, .09, 'triangle'); boing(70.95, .22); brillo(71.05, .13); brillo(71.5, .09);
  [0, 1, 2].forEach(i => { bip(75.1 + i * .7, 1175 + i * 130); nota(75.6 + i * .7, 1568, .3, .09, 'triangle'); barrido(78.2 + i * .15, .4, .25); }); nota(79.1, 1047, .18, .13, 'triangle'); nota(79.25, 1568, .5, .14, 'triangle'); brillo(79.3, .09);
  boing(80.7); boing(84.4); brillo(86.4, .1); boing(86.6, .2); brillo(87.35, .1); brillo(89.6, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
