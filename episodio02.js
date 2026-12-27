/* Episodio 002: ¡Esa habitación no está lista!
   Para calibrar sobre otra captura cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
const config = {
  numero: '002', titulo: '¡Esa habitación no está lista!',
  duracion: 92,
  escenas: [
    [0, 'Un check-in prometedor'], [12, 'La llave equivocada'], [26, '¡Alto ahí!'], [38, 'Más que solo fechas'],
    [50, 'Estados en RoomDesk'], [75, 'Check-in sin sorpresas'], [86, 'Cierre'],
  ],
  // ---- COORDENADAS SOBRE roomdesk_ui.png: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = captura completa)
    vistas: {
      llegadas: { x: 0.512, y: 0.27, zoom: 2.9 },     // tarjeta LLEGADAS HOY
      columna:  { x: 0.40, y: 0.745, zoom: 2.75 },    // columna de habitaciones
      franja:   { x: 0.64, y: 0.70, zoom: 1.55 },     // fila 202 completa
    },
    // marcas = recuadros luminosos: rect + color + etiqueta (opcional; lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      tarjeta:  { x: 0.4215, y: 0.1935, w: 0.1795, h: 0.1555, color: '#ffd23f' },
      aviso:    { x: 0.4325, y: 0.3085, w: 0.1010, h: 0.0245, color: '#ffd23f' },
      limpia:   { x: 0.2860, y: 0.5105, w: 0.0700, h: 0.0245, color: '#46e08a', etiqueta: 'Limpia', lado: 'der' },
      sucia:    { x: 0.2850, y: 0.5620, w: 0.0430, h: 0.0215, color: '#ffd23f', etiqueta: 'Sucia', lado: 'der' },
      suciaD1:  { x: 0.2835, y: 0.9570, w: 0.0430, h: 0.0215, color: '#ffd23f', etiqueta: 'Sucia', lado: 'der' },
      mant:     { x: 0.2580, y: 0.7030, w: 0.6950, h: 0.0495, color: '#ff5d5d', etiqueta: 'En mantenimiento', lado: 'arriba' },
    },
  },
  fondo: 'lobby_llaves.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep2/es/', en: './audio/ep2/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [1, 5, 'HUÉSPED', '¡Buenos días! Tengo una reservación para hoy y vengo a hacer mi check-in.', '01_huesped.mp3'],
  [5, 8, 'YETI', '¡Bienvenido! ¡Ahora soy todo un experto, permítame un segundo!', '02_yeti.mp3'],
  [8, 14.6, 'NARRADOR', 'Nuestro pequeño amigo ya domina el calendario de reservaciones. Pero en recepción, saber quién llega es solo la mitad del trabajo.', '03_narrador.mp3'],
  [14.8, 22, 'YETI', '¡Aquí está su reserva! Su habitación es la D1. ¡Pase adelante, ya mismo le entrego su llave!', '04_yeti.mp3'],
  [26, 29.8, 'COMPAÑERO', '¡Espera un segundo! ¿Ya revisaste si esa habitación está limpia?', '05_companero.mp3'],
  [29.8, 32.5, 'YETI', '¿Eh? ¡¿No estaban todas listas desde temprano?!', '06_yeti.mp3'],
  [32.5, 38, 'NARRADOR', 'Entregar una habitación sin limpiar o en mantenimiento puede arruinar la primera impresión de cualquier huésped.', '07_narrador.mp3'],
  [38, 43, 'COMPAÑERO', 'Tranquilo, por suerte no tienes que adivinar ni salir corriendo a revisar pasillo por pasillo.', '08_companero.mp3'],
  [43, 46, 'YETI', '¿También podemos ver eso en RoomDesk?', '09_yeti.mp3'],
  [46, 50, 'COMPAÑERO', 'Claro. Mira las alertas y los estados de cada habitación.', '10_companero.mp3'],
  [50, 56.6, 'COMPAÑERO', 'Primero, fíjate en la tarjeta de llegadas de hoy. Aquí mismo te avisa si una habitación aún está sin limpiar.', '11_companero.mp3'],
  [56.6, 65.7, 'NARRADOR', 'En la columna de habitaciones podemos ver al instante qué cuartos están limpios en verde, cuáles siguen sucios en amarillo y cuáles están bloqueados en mantenimiento.', '12_narrador.mp3'],
  [65.7, 71, 'COMPAÑERO', 'Así confirmas el estado real antes de entregar cualquier llave y coordinas limpieza a tiempo.', '13_companero.mp3'],
  [71, 75, 'YETI', '¡Ohhh! ¡Eso sí que me salvó de un buen apuro!', '14_yeti.mp3'],
  [75, 78.8, 'YETI', '¡Ahora sí! Habitación confirmada y cien por ciento lista.', '15_yeti.mp3'],
  [78.8, 83, 'COMPAÑERO', 'Así se hace. Un buen recepcionista siempre revisa el estado antes del check-in.', '16_companero.mp3'],
  [83, 86, 'NARRADOR', 'Porque los pequeños detalles hacen una gran experiencia.', '17_narrador.mp3'],
  [86, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '18_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'calma'], [1.1, 'saluda'], [2.6, 'timido'], [5, 'guino'], [6.4, 'saluda'], [8, 'feliz'], [10.2, 'baila'], [12.2, 'saluda'],
  [16.8, 'guino'], [18.6, 'saluda'], [21.4, 'feliz'], [24, 'panico'],
  [26.8, 'nervioso'], [29.7, 'confundido'], [31.2, 'nervioso'], [35.2, 'timido'],
  [38, 'agotado'], [40.6, 'timido'], [43, 'pensando'], [46.4, 'saluda'],
  [69, 'pensando'], [70.9, 'panico'], [72.6, 'saluda'], [74, 'feliz'],
  [75, 'saluda'], [77.4, 'guino'], [79, 'feliz'], [80.8, 'risa'], [82.4, 'calma'], [84.4, 'feliz'],
  [86, 'saluda'], [87.6, 'baila'], [89.4, 'feliz'],
];

// Lo que este episodio agrega o cambia del estado inicial del motor
const estado = {
  yeti: { x: 420, k: .86 }, monitor: { x: 118, k: .56 }, taza: { x: 262, k: .5 }, tel: { k: 0 },
  campana: { x: 742, k: .78, vibra: 0, onda: 0 }, ding: { k: 0 }, alto: { k: 0 },
  // llave: num 0 = D1, 1 = 101. detras 1 = pasa por atrás del Yeti. enTablero: cuáles siguen colgadas
  llave: { x: 760, y: 640, k: 0, rot: 0, vuelta: 0, num: 0, brillo: 0, detras: 0, tiembla: 0, check: 0 }, cuelga: { d1: 1, n101: 1 },
  mano: { x: 1750, y: 925, k: 1.35 },
  marcas: { tarjeta: 0, aviso: 0, limpia: 0, sucia: 0, suciaD1: 0, mant: 0 },
};

async function construir({ T, O, X, Y, mundo, hud, plano, capa, cargar, texLienzo, texTexto, texEstrella, rectRedondo, FUENTE, CONFIG }) {
  const [d1, n101, camp] = await Promise.all([cargar('props/llave_D1.png', 400, 520), cargar('props/llave_101.png', 400, 520), cargar('props/campanilla.png', 300, 220)]);
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  // Llaves colgadas en el casillero: viven en el plano de la pared (píxeles de lobby_llaves.png)
  O.cuelgan = [[d1, 995, 872 + 64], [n101, 995, 470 + 64]].map(([tex, x, y]) => { const m = en(plano(tex, 86, 112, 4), -420); m.position.x = x - 740 + 6; m.position.y = 1315 - y; return m; });
  O.llaves = [d1, n101].map(tex => en(plano(tex, 300, 390, 37), 130));
  O.resplandor = en(plano(texLienzo(256, 256, c => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(255,236,150,.95)'); g.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), 560, 560, 36), 129);
  const est = texEstrella('#fff3b0', '#e9a321'); O.giran = Array.from({ length: 8 }, () => en(plano(est, 54, 54, 38), 131));
  O.check = en(plano(texLienzo(160, 160, c => {
    c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
  }), 120, 120, 39), 132);
  // Campanilla, ondas y letreros
  O.camp = en(plano(camp, 300, 220, 34), 125);
  const onda = texLienzo(256, 256, c => { c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = '#ffcf4a'; for (const a of [-2.75, -1.95, -1.2]) { c.beginPath(); c.arc(128, 128, 112, a, a + .62); c.stroke(); } });
  O.ondas = [0, 1, 2].map(() => en(plano(onda, 1, 1, 33), 126));
  O.ding = en(plano(texTexto('¡DING!', 170, ['#ffe98a', '#f7a531'], '#5a2e12', 760, 300), 500, 197, 45), 60);
  O.alto = capa(texTexto('¡ALTO!', 210, ['#ff9a8a', '#e2293b'], '#4a0f18', 900, 340), 900, 340, 25);
  // Aleta del pingüino en primer plano, la que frena la llave
  O.mano = en(plano(O.vAleta ? O.vAleta.material.map : T.vet, 1400, 1700, 39), 140);
  // Marcas de color sobre el calendario: cada recuadro se dibuja con su propia proporción
  const cap = T.ui.image;
  O.marcas = Object.entries(CONFIG.ui.marcas).map(([id, m]) => {
    const pw = m.w * cap.width, ph = m.h * cap.height, f = 2.2, g = 26, w = Math.min(2000, pw * f) + g * 2, h = ph * f + g * 2;
    const rec = capa(texLienzo(Math.round(w), Math.round(h), c => {
      c.shadowColor = m.color; c.shadowBlur = 18; c.lineWidth = 7; c.strokeStyle = m.color; rectRedondo(c, g - 8, g - 8, w - 2 * g + 16, h - 2 * g + 16, Math.min(24, h / 4)); c.fillStyle = m.color + '22'; c.fill(); c.stroke(); c.stroke();
    }), 1, 1, 13);
    rec.userData.esc = [w / (w - 2 * g), h / (h - 2 * g)];
    const eti = m.etiqueta && capa(texLienzo(m.etiqueta.length * 25 + 70, 76, (c, w) => {
      rectRedondo(c, 4, 4, w - 8, 68, 34); c.fillStyle = m.color; c.fill(); c.fillStyle = '#14202c'; c.font = `900 42px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.etiqueta, w / 2, 41);
    }), m.etiqueta.length * 25 + 70, 76, 14);
    return { id, ...m, rec, eti };
  });
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, prop, u }) {
  const { cam, yeti, vet, monitor, taza, ui, cursor, campana, llave, mano, marcas, cuelga } = S, V = u.vistas;
  const vista = (t, dur, v, extra = {}, e = 'sine.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };

  // ESCENA 1: Un check-in prometedor (0-12)
  a(S, .1, .5, { chip: 1 }, 'back.out(1.7)'); a(S, 4.4, .4, { chip: 0 }, 'back.in(1.7)');
  a(cam, 1.6, 10, { zoom: 1.08, y: 925 }, 'sine.inOut');
  a(campana, 1, .04, { vibra: 1 }); a(campana, 1.2, 1, { vibra: 0 }); tl.fromTo(campana, { onda: 0 }, { onda: 1, duration: 1.5, ease: 'none', immediateRender: false }, 1);
  pop(S.ding, 1); a(S.ding, 2.5, .25, { k: 0 }, 'back.in(2)');
  salto(yeti, 1.05, 110, .6); aplasta(yeti, 1.65, .8); salto(yeti, 5.1, 70); aplasta(yeti, 5.6); salto(yeti, 6.6, 45);
  a(yeti, 6.9, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 8, .2, { estrellas: 0 });

  // ESCENA 2: La llave equivocada (12-26). giro -1 = el Yeti voltea al casillero
  a(cam, 11.8, .6, { zoom: 1, y: 960 });
  a(yeti, 12.2, .28, { giro: -1 }); a(yeti, 12.6, .5, { x: 500, rot: -.05 }); salto(yeti, 13, 60);
  a(cuelga, 13.25, .001, { d1: 0 }); a(llave, 13.25, .001, { k: .24, x: 762, y: 632 });
  a(llave, 13.3, .9, { x: 640, y: 1020, k: .9, vuelta: 1 }, 'power2.inOut'); a(yeti, 13.9, .3, { giro: 1, rot: 0 }); a(yeti, 14, .6, { x: 470 });
  a(llave, 14.1, .4, { brillo: 1 }); a(S, 14, .4, { destellos: 1.3 }); aplasta(yeti, 14.3); salto(yeti, 14.9, 60); salto(yeti, 16.9, 50);
  a(llave, 18.7, 1.4, { k: 1.2, y: 1040, x: 610 }, 'back.out(1.4)'); a(cam, 18.6, 4.6, { zoom: 1.16, x: 575, y: 985 }, 'sine.inOut'); salto(yeti, 20.2, 45);
  // la aleta entra desde la derecha y la frena en seco
  a(mano, 23.72, .26, { x: 1115 }, 'power4.in'); golpe(23.98, 22, .5); a(S, 23.96, .05, { lineas: .55 }); a(S, 24.2, .4, { lineas: 0 });
  a(llave, 23.98, .08, { x: 570, rot: .22 }, 'power4.out'); a(llave, 24.06, .7, { x: 590, rot: 0 }, 'elastic.out(1.2,.35)'); a(llave, 24, .25, { brillo: 0 }); a(S, 24, .3, { destellos: 0 });
  a(yeti, 24, .1, { sy: .86 }); a(yeti, 24.1, .6, { sy: 1 }, 'elastic.out(1.1,.4)');

  // ESCENA 3: ¡Alto ahí! (26-38)
  a(cam, 25.9, .22, { zoom: 1, x: 540, y: 960 }, 'power4.out'); golpe(26, 34, .8); a(S, 26, .05, { lineas: 1, destello: .7 }); a(S, 26.06, .25, { destello: 0 }); a(S, 26.7, .4, { lineas: 0 });
  pop(S.alto, 26); a(S.alto, 27.3, .22, { k: 0 }, 'back.in(2)');
  a(mano, 26, .3, { x: 1750 }, 'power2.in'); a(yeti, 25.95, .4, { x: 262, k: .74 }, 'power3.out'); a(llave, 25.95, .4, { x: 520, y: 1060, k: .62 }, 'power3.out');
  [[campana, 25.9], [taza, 25.9], [monitor, 25.9]].forEach(([o, t]) => a(o, t, .2, { k: 0 }, 'back.in(1.7)'));
  a(vet, 26, .55, { x: 835 }, 'back.out(1.3)'); a(vet, 26, .1, { anda: 1 }); a(vet, 26.45, .15, { anda: 0 }); aplasta(vet, 26.55, .88); salto(vet, 27.4, 26);
  a(yeti, 26.7, .5, { sy: .88, temblor: .7 }); a(S, 26.9, .4, { sudor: 1, frio: .2, calor: .3 }); a(llave, 26.8, .3, { tiembla: 1 });
  a(yeti, 29.7, .25, { sy: 1, temblor: .3 }, 'back.out(2)'); salto(yeti, 29.8, 70); a(yeti, 31.3, .4, { sy: .9, temblor: .8 });
  a(cam, 32.6, 5, { zoom: 1.1, y: 930 }, 'sine.inOut'); a(S, 35.4, .6, { sudor: .5 }); a(yeti, 35.4, .5, { temblor: .35 });

  // ESCENA 4: Más que solo fechas (38-50)
  a(cam, 37.9, .7, { zoom: 1, y: 960 }); a(S, 38, .7, { sudor: 0, frio: 0, calor: .7 }); a(yeti, 38, .5, { temblor: 0, rot: -.1, sy: .94 }); a(llave, 38, .2, { tiembla: 0 });
  a(llave, 38.3, .35, { y: 1000, x: 440 }, 'power2.out'); a(llave, 38.65, .001, { detras: 1 }); a(llave, 38.66, .6, { x: 262, y: 1260, k: .3 }, 'power2.in'); a(llave, 39.3, .001, { k: 0 });
  a(vet, 38.4, .3, { feliz: 1 }); a(vet, 42.9, .2, { feliz: 0 }); a(vet, 38.6, 1, { rot: -.04 }, 'sine.inOut'); a(vet, 39.6, 1.2, { rot: .04 }, 'sine.inOut'); a(vet, 40.8, 1, { rot: 0 }, 'sine.inOut');
  a(yeti, 40.6, .5, { rot: 0, sy: 1 }, 'back.out(2)');
  a(monitor, 41, .001, { x: 505 }); pop(monitor, 41.4, { k: .7 }); a(monitor, 43.6, .5, { luz: 1 }, 'back.out(2)');
  salto(yeti, 43.2, 45); a(vet, 45.8, .45, { x: 862, brazo: -.72, senala: 1, rot: .03 }, 'back.out(1.6)'); salto(yeti, 46.6, 45);
  a(cam, 43, 4.6, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 48, 1.3, { zoom: 5.4, x: 505, y: 1029 }, 'power3.in');
  a(S, 48.8, .45, { destello: 1 }, 'power2.in'); a(S.marca, 48.95, .4, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 49.75, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 49.4, .001, { zoom: 1, x: 540, y: 960 }); a(S, 49.4, .001, { velo: .93 }); a(ui, 49.4, .001, { a: 1 }); a(S, 49.7, .5, { destello: 0 }); a(vet, 49.4, .001, { brazo: 0, senala: 0, rot: 0, x: 850 });

  // ESCENA 5: Revisando estados (50-75)
  vista(50.6, 1.7, V.llegadas, { h: 1040, y: 740 }, 'power2.inOut');
  a(marcas, 52.2, .35, { tarjeta: 1 }, 'back.out(1.8)'); a(marcas, 54, .3, { tarjeta: 0 }); a(marcas, 54.1, .35, { aviso: 1 }, 'back.out(1.8)'); a(ui, 54, 1, { zoom: V.llegadas.zoom * 1.2, cx: V.llegadas.x - .01, cy: V.llegadas.y + .02 }, 'sine.inOut'); a(marcas, 57, .25, { aviso: 0 });
  vista(57.2, 1.6, V.columna);
  const punto = id => ({ x: u.marcas[id].x + u.marcas[id].w * .5, y: u.marcas[id].y + u.marcas[id].h * .6 });
  a(cursor, 58, .3, { a: 1 }); tl.fromTo(cursor, { x: V.columna.x + .1, y: V.columna.y + .1 }, { ...punto('limpia'), duration: 1.1, ease: 'power2.inOut', immediateRender: false }, 58.2);
  a(marcas, 59.2, .35, { limpia: 1 }, 'back.out(1.8)'); a(cursor, 60.6, .7, punto('sucia')); a(marcas, 61.2, .35, { sucia: 1 }, 'back.out(1.8)');
  a(cursor, 61.9, .8, punto('suciaD1')); a(marcas, 62.6, .35, { suciaD1: 1 }, 'back.out(1.8)');
  a(marcas, 63.5, .25, { limpia: 0, sucia: 0, suciaD1: 0 }); vista(63.4, 1.1, V.franja); a(cursor, 63.5, 1, { x: u.marcas.mant.x + .12, y: u.marcas.mant.y + .025 });
  a(marcas, 64.3, .4, { mant: 1 }, 'back.out(1.6)'); a(cursor, 64.6, 1.6, { x: u.marcas.mant.x + .5 }, 'sine.inOut'); a(marcas, 66.3, .3, { mant: 0 });
  // vuelve a la D1 mientras el compañero cierra la idea
  vista(66.3, 1.2, V.columna); a(cursor, 66.4, 1.1, punto('suciaD1')); a(marcas, 67.3, .35, { suciaD1: 1 }, 'back.out(1.8)'); a(marcas, 68.9, .2, { suciaD1: 0 }); a(cursor, 68.8, .2, { a: 0 });
  a(monitor, 60, .001, { ui: 1 });
  a(ui, 69, 1, { zoom: 1, cx: .5, cy: .5, w: 640, h: 640 / prop, y: 292 }); a(S, 69.1, .8, { velo: 0, calor: .9 });
  salto(yeti, 70.95, 115, .7); aplasta(yeti, 71.65, .74); a(yeti, 71, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 72.5, .1, { estrellas: 0 });
  a(S, 71, .2, { destellos: 1.4 }); pop(S.ohhh, 71); a(S.ohhh, 73.7, .25, { k: 0 }, 'back.in(2)'); a(vet, 72, .3, { feliz: 1 }); salto(yeti, 72.7, 55); salto(yeti, 73.4, 55);

  // ESCENA 6: Un check-in sin sorpresas (75-86)
  a(ui, 74.5, .5, { a: 0, y: 60 }, 'power2.in'); a(monitor, 74.6, .3, { k: 0 }, 'back.in(1.7)');
  a(cam, 74.5, .6, { zoom: 1.16, y: 1000 }); a(cam, 76, 9, { zoom: 1, y: 960 }, 'sine.inOut'); a(S, 75, .5, { destellos: .6, calor: 1 });
  a(cuelga, 75, .001, { n101: 0 }); a(llave, 75, .001, { num: 1, detras: 0, x: 330, y: 1120, k: .1, vuelta: 0, rot: 0 });
  a(llave, 75.05, .7, { x: 520, y: 1010, k: .95, vuelta: 1 }, 'back.out(1.5)'); a(llave, 75.5, .4, { brillo: 1 }); a(llave, 76.9, .5, { check: 1 }, 'back.out(2.6)'); a(llave, 77, .5, { k: 1.1 }, 'back.out(2)');
  salto(yeti, 75.2, 80); aplasta(yeti, 75.7); a(vet, 75, .2, { feliz: 1 });
  for (let i = 0; i < 4; i++) { a(vet, 78.9 + i * .7, .35, { brazo: -.7, rot: -.03 }); a(vet, 79.25 + i * .7, .35, { brazo: -.3, rot: .02 }); } a(vet, 81.8, .3, { brazo: 0, rot: 0 });
  salto(yeti, 82, 90, .6); salto(vet, 82, 90, .6); aplasta(yeti, 82.6); aplasta(vet, 82.6, .88); salto(yeti, 84.2, 70, .55); salto(vet, 84.2, 70, .55);
  a(S, 85.6, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (86-92)
  a(yeti, 86, .001, { x: 500, y: 1362, k: .68, frente: 1 }); a(vet, 86, .001, { x: 1700, feliz: 0 }); a(llave, 86, .001, { x: 850, y: 1090, k: .85, check: 0, vuelta: 0 });
  a(S, 86.02, .5, { destello: 0 }); a(S, 86, .2, { destellos: 1.6 });
  a(S.titulo, 86.35, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.1, .6, { sub: 1 }, 'back.out(1.8)'); a(llave, 88.4, .9, { vuelta: 1 }, 'power2.inOut');
  for (let i = 0; i < 11; i++) { salto(yeti, 86.2 + i * .52, i % 2 ? 60 : 95, .46); aplasta(yeti, 86.66 + i * .52, .9); }
  a(yeti, 86.5, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 87.4, .15, { estrellas: 0 }); a(cam, 86, 6, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, X, Y, poner, rnd, lim }, t) {
  // Campanilla con ondas
  const c = S.campana, vib = c.vibra * Math.sin(t * 95), base = 1232;
  poner(O.camp, c.x + vib * 6, base - 110 * c.k, c.k, vib * .07);
  O.ondas.forEach((m, i) => { const f = lim(c.onda * 1.5 - i * .25), d = 170 + f * 330; poner(m, c.x, base - 100 * c.k, 1); m.scale.set(d, d, 1); m.material.opacity = 1 - f; m.visible = f > 0 && f < 1 && c.k > .1; });
  poner(O.ding, c.x + 20 + vib * 5, 905, S.ding.k, .1 + vib * .03); poner(O.alto, 540, 420 + Math.sin(t * 60) * 5, S.alto.k, -.07 + Math.sin(t * 47) * .012);
  // Llaves
  O.cuelgan[0].visible = S.cuelga.d1 > .5; O.cuelgan[1].visible = S.cuelga.n101 > .5;
  const L = S.llave, flota = Math.sin(t * 2.7) * 10 * L.k * (1 - L.tiembla), tem = (rnd(Math.floor(t * 30)) - .5) * 16 * L.tiembla, lx = L.x + tem, ly = L.y + flota;
  O.llaves.forEach((m, i) => { poner(m, lx, ly, L.k, L.rot + Math.sin(t * 2) * .06); m.visible = L.k > .01 && Math.round(L.num) === i; m.scale.x *= Math.cos(L.vuelta * Math.PI * 2); m.renderOrder = L.detras > .5 ? 19 : 37; m.position.z = L.detras > .5 ? 0 : 130; });
  poner(O.resplandor, lx, ly, L.k * (1 + .06 * Math.sin(t * 5))); O.resplandor.material.opacity = .8 * L.brillo; O.resplandor.visible &&= L.brillo > .01;
  O.giran.forEach((m, i) => { const g = t * 1.7 + i * Math.PI / 4, r = 1 + .1 * Math.sin(t * 3 + i * 2); poner(m, lx + Math.cos(g) * 235 * L.k * r, ly + Math.sin(g) * 240 * L.k * r, L.k * L.brillo * (.65 + .45 * Math.sin(t * 6 + i * 1.7)), g); });
  poner(O.check, lx - 105 * L.k, ly + 130 * L.k, L.check * L.k, Math.sin(t * 3) * .06);
  // Aleta que frena la llave: S.mano es el hombro, la punta queda a la izquierda
  const M = S.mano, ang = -1.02, dx = (700 - 346) * M.k, dy = (850 - 892) * M.k;
  O.mano.visible = M.x < 1740; O.mano.rotation.z = ang; O.mano.scale.set(1400 * M.k, 1700 * M.k, 1);
  O.mano.position.x = X(M.x) + dx * Math.cos(ang) + dy * Math.sin(ang); O.mano.position.y = Y(M.y) + dx * Math.sin(ang) - dy * Math.cos(ang);
  // Marcas de color sobre el calendario, siempre dentro de la tarjeta
  const v = O.vista, ui = S.ui, x0 = ui.x - ui.w / 2 + 14, x1 = ui.x + ui.w / 2 - 14;
  O.marcas.forEach(m => {
    const k = S.marcas[m.id]; m.rec.visible = k > .01 && ui.a > .01; if (m.eti) m.eti.visible = m.rec.visible; if (!m.rec.visible) return;
    const a = Math.max(x0, v.px(m.x)), b = Math.min(x1, v.px(m.x + m.w)), y = v.py(m.y + m.h / 2), h = m.h / v.vh * v.h, p = k * (1 + .018 * Math.sin(t * 7));
    m.rec.position.set(X((a + b) / 2), Y(y), 0); m.rec.scale.set((b - a) * m.rec.userData.esc[0] * p, h * m.rec.userData.esc[1] * p, 1); m.rec.material.opacity = .82 + .18 * Math.sin(t * 7);
    if (m.eti) m.lado === 'der' ? poner(m.eti, b + 18 + m.eti.userData.w / 2, y, k) : poner(m.eti, (a + b) / 2, y + (m.lado === 'abajo' ? 1 : -1) * (h / 2 + 58), k);
  });
}

function musica({ tramo, feliz, tenso }) {
  tramo(0, 1, .25, feliz, .12, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(2.2, 23.8, .25, feliz, .17, [0, 2, 3, 2, 1, 2, 3, 1]);
  tramo(27, 37.8, .1875, tenso, .13, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(38.4, 48, .25, feliz, .13, [0, 1, 2, 1, 3, 1, 2, 1]);
  tramo(50, 70.8, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(71.6, 86, .25, feliz, .18, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(86, 91, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const ding = (t, v = .2) => [[2093, 1.9, 1], [4186, 1.1, .4], [5588, .7, .22], [6270, .4, .14]].forEach(([f, d, k]) => nota(t, f, d, v * k));
  const chispa = (t, v = .1) => { brillo(t, v); nota(t + .24, 2637, .6, v * .7); };
  clic(1); ding(1); boing(1.05); boing(5.1); brillo(6.9, .07);
  boing(13); for (let i = 0; i < 4; i++) nota(13.25 + i * .07, 2400 + rnd(i) * 1500, .16, .06, 'triangle'); chispa(14.1); chispa(18.8, .08);        // tintineo de la llave
  barrido(23.7, .28, .8); nota(23.98, 150, .22, .5, 'sine', 55); ruido(23.98, .12, .9, 500);                                                      // golpe seco
  nota(25.75, 1500, .42, .13, 'sawtooth', 620); nota(25.78, 1530, .4, .1, 'square', 640); ruido(25.75, .45, .5, 2600);                              // frenazo
  nota(26.02, 120, .5, .5, 'sine', 45); ruido(26.02, .3, 1, 700); boing(29.8); nota(31.3, 420, .6, .1, 'triangle', 190);
  nota(38.2, 380, .8, .12, 'triangle', 140); for (let i = 0; i < 3; i++) nota(39.2 + i * .08, 1900 - i * 300, .14, .05, 'triangle'); boing(41.4); brillo(43.6, .08);
  nota(48, 120, 1.3, .16, 'sawtooth', 900); brillo(49, .12); nota(52.2, 880, .25, .09, 'triangle', 1175); nota(54.1, 880, .14, .12, 'triangle'); nota(54.28, 880, .2, .12, 'triangle');
  clic(59.2); nota(59.25, 1047, .3, .1, 'triangle', 1319); clic(61.2); nota(61.25, 784, .3, .1, 'triangle'); clic(62.6); nota(62.65, 784, .3, .1, 'triangle'); clic(64.3); nota(64.35, 330, .45, .14, 'triangle', 262); clic(67.3);
  boing(70.95, .22); chispa(71.05, .13); brillo(71.5, .09); boing(75.1); chispa(75.5); nota(76.9, 1047, .18, .13, 'triangle'); nota(77.05, 1568, .4, .13, 'triangle');
  boing(82, .18); boing(84.2, .18); brillo(86.1, .1); boing(86.35, .2); brillo(87.1, .1); chispa(89.4, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
