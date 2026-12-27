/* Episodio 001: ¡Un día complicado en recepción!
   dialogos: [inicio, fin, personaje, texto, mp3]. poses: [segundo, pose del Yeti] (archivos de /assets/yeti/). */
const config = {
  numero: '001', titulo: '¡Un día complicado en recepción!',
  duracion: 92,
  fondo: 'lobby_bg.png',
  papelesDesde: 27,                                          // segundo de la explosión de papeles
  escenas: [
    [0, 'Un nuevo día'], [12, 'El primer problema'], [27, 'El caos'], [39, 'Conociendo RoomDesk'],
    [51, 'Gestionar reservas'], [76, 'Un final tranquilo'], [87, 'Cierre'],
  ],
  // Calendario (escena 5). Todo en fracciones 0..1 de roomdesk_ui.png: x e y desde arriba a la izquierda.
  // Para sacar los números de TU captura abre la página con ?calibrar y arrastra un recuadro.
  ui: {
    filas:     { x: 0.62, y: 0.68, zoom: 1.75 },               // hacia dónde va el paneo inicial
    reserva:   { x: 0.5325, y: 0.5604, w: 0.1324, h: 0.0385 }, // barra de reserva que se resalta (hab. 102)
    diaLibre:  { x: 0.5771, y: 0.6784 },                       // centro del día libre donde hace clic (hab. 201, día 30)
    zoomReserva: 2.9,
    zoomClic: 3.1,
    tooltip: 'Crear reserva',
  },
  // Rectángulo del ventanal dentro de lobby_bg.png (fracciones 0..1).
  // Solo se usa si tu fondo NO tiene los vidrios transparentes: la nieve se recorta ahí.
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.831, y1: 0.506 },
  // false = usa companero.png completo, sin aleta móvil (ponlo así si cambias companero.png)
  companeroPorPartes: true,
  // Idioma de las voces al abrir: 'es' o 'en'. Los subtítulos siempre van en español.
  // También se elige con el selector de la página o agregando #en a la dirección.
  idioma: 'es',
  audio: { carpetas: { es: './audio/', en: './audio/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};

const dialogos = [
  [0, 4.7, 'YETI', '¡Qué bonito día! Hoy será una jornada tranquila. ¡Estoy preparado para todo!', '01_yeti.mp3'],
  [4.7, 12, 'NARRADOR', 'Nuestro pequeño amigo comienza su jornada en la recepción de un hotel. Organiza las reservaciones y ayuda a que todo funcione.', '02_narrador.mp3'],
  [12, 15, 'YETI', '¡Recepción, buenos días! ¿En qué puedo ayudarle?', '03_yeti.mp3'],
  [15, 19.4, 'HUÉSPED (Tel.)', 'Hola, quisiera saber si tienen una habitación disponible para este fin de semana.', '04_huesped.mp3'],
  [19.4, 21.9, 'YETI', '¡Por supuesto! Permítame un momento...', '05_yeti.mp3'],
  [21.9, 25, 'OTRO HUÉSPED', '¡Hola! Tengo una reservación y quisiera confirmar mi habitación.', '06_otro_huesped.mp3'],
  [25, 27, 'YETI', '¡¿Una reservación más?!', '07_yeti.mp3'],
  [27, 31.4, 'YETI', 'A ver... ¿qué habitaciones están ocupadas? ¿Cuáles disponibles? ¿Dónde anoté aquella reservación?', '08_yeti.mp3'],
  [31.4, 36, 'NARRADOR', 'Con la información dispersa en papeles y notas, organizar reservaciones es todo un desafío.', '09_narrador.mp3'],
  [36, 39, 'COMPAÑERO', '¿Todavía estás organizando todo con esos papeles?', '10_companero.mp3'],
  [39, 42, 'YETI', '¡Es que tengo demasiadas cosas que organizar!', '11_yeti.mp3'],
  [42, 45.2, 'COMPAÑERO', 'Tranquilo. Para eso tenemos RoomDesk.', '12_companero.mp3'],
  [45.2, 51, 'NARRADOR', 'RoomDesk reúne las herramientas de gestión hotelera en una misma plataforma. Vamos a ver cómo funciona.', '13_narrador.mp3'],
  [51, 54, 'COMPAÑERO', 'Primero, vamos al calendario de reservaciones.', '14_companero.mp3'],
  [54, 59.9, 'NARRADOR', 'Desde aquí podemos consultar las reservaciones y visualizar las estadías organizadas por habitación y fecha.', '15_narrador.mp3'],
  [59.9, 66.1, 'COMPAÑERO', 'Por ejemplo, si un huésped desea reservar, consultamos las fechas solicitadas y verificamos la disponibilidad.', '16_companero.mp3'],
  [66.1, 72, 'NARRADOR', 'Así podemos mantener organizada la información de nuestras reservas y tener una visión más clara de la ocupación del hotel.', '17_narrador.mp3'],
  [72, 76, 'YETI', '¡Ohhh! ¡Ahora entiendo!', '18_yeti.mp3'],
  [76, 79, 'YETI', '¡Esto es muchísimo más fácil!', '19_yeti.mp3'],
  [79, 83, 'COMPAÑERO', 'Te dije que no necesitabas pelearte con todos esos papeles.', '20_companero.mp3'],
  [83, 87, 'NARRADOR', 'Porque administrar un hotel no debería ser complicado.', '21_narrador.mp3'],
  [87, 92, 'NARRADOR', '¡Esto fue RoomDesk Academy! Nos vemos en el próximo episodio.', '22_narrador.mp3'],
];

const poses = [ // [segundo, pose]
  [0, 'saluda'], [2.7, 'guino'], [4.3, 'saluda'], [5.2, 'calma'], [8.4, 'saluda'], [10.4, 'feliz'],
  [12, 'panico'], [12.8, 'saluda'], [15, 'timido'], [17.2, 'pensando'], [19, 'guino'], [21.8, 'panico'], [22.6, 'nervioso'], [25, 'panico'],
  [27, 'confundido'], [29.2, 'nervioso'], [31, 'panico'], [32.4, 'confundido'], [33.8, 'agotado'], [37.4, 'confundido'],
  [39, 'nervioso'], [42.4, 'pensando'], [45.6, 'saluda'],
  [70, 'pensando'], [71.9, 'panico'], [73.6, 'feliz'],
  [76, 'feliz'], [79.4, 'risa'], [81.4, 'timido'], [83, 'calma'], [85, 'risa'],
  [87, 'saluda'], [88.6, 'baila'], [90.2, 'feliz'],
];

const estado = { riing: { k: 0 }, bip: { k: 0 } };

function construir({ T, O, mundo, plano, texLienzo, texTexto, FUENTE_T }) {
  const TAU = Math.PI * 2;
  O.riing = [0, 1].map(() => { const m = plano(T.riing ??= texTexto('¡RIIING!', 170, ['#ffe98a', '#f7a531'], '#5a2e12', 900, 300), 540, 180, 45); mundo.add(m); return m; });
  O.bip = plano(texLienzo(560, 380, c => {
    c.lineWidth = 9; c.lineJoin = 'round'; c.strokeStyle = '#33506f'; c.fillStyle = '#fff';
    c.beginPath(); c.roundRect(20, 70, 470, 200, 34); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(90, 266); c.lineTo(76, 350); c.lineTo(180, 266); c.fill(); c.beginPath(); c.moveTo(90, 270); c.lineTo(76, 350); c.lineTo(180, 270); c.stroke();
    c.fillStyle = '#ffd65c'; c.beginPath(); c.roundRect(52, 118, 134, 100, 12); c.fill(); c.lineWidth = 7; c.stroke(); c.beginPath(); c.moveTo(56, 126); c.lineTo(119, 178); c.lineTo(182, 126); c.stroke();
    c.font = `96px ${FUENTE_T}`; c.fillStyle = '#27405c'; c.textBaseline = 'middle'; c.fillText('¡BIP!', 212, 174);
    c.beginPath(); c.arc(486, 76, 62, 0, TAU); c.fillStyle = '#e9384a'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#fff'; c.stroke();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `92px ${FUENTE_T}`; c.fillText('!', 486, 82);
  }), 430, 292, 45); mundo.add(O.bip);
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, prop, u }) {
  const { cam, yeti, vet, monitor, taza, tel, ui, cursor } = S;
  // ESCENA 1: Un nuevo día (0-12)
  a(S, .3, .6, { chip: 1 }, 'back.out(1.7)'); a(S, 4.2, .4, { chip: 0 }, 'back.in(1.7)');
  a(cam, 0, 11.6, { zoom: 1.22, y: 880 }, 'sine.inOut');
  salto(yeti, .6, 60); aplasta(yeti, 1.1); salto(yeti, 3.0, 80); aplasta(yeti, 3.5);
  a(yeti, 2.9, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 4.2, .2, { estrellas: 0 });
  salto(yeti, 10.4, 70); aplasta(yeti, 10.9);

  // ESCENA 2: El primer problema (12-27)
  a(cam, 12, .25, { zoom: 1, y: 960 }, 'power4.out'); a(cam, 12, .05, { sacudida: 26 }); a(cam, 12.3, .7, { sacudida: 0 });
  a(S, 12, .4, { destellos: 0, calor: .15 }); a(S, 12, .1, { lineas: .8 }); a(S, 12.6, .3, { lineas: 0 });
  pop(S.riing, 12); a(tel, 12, .05, { vibra: 1 }); a(tel, 12.75, .1, { vibra: 0 }); a(S.riing, 13.6, .25, { k: 0 }, 'back.in(2)');
  salto(yeti, 12, 150, .6); aplasta(yeti, 12.6, .76);
  a(tel, 12.75, .35, { oido: 1 }, 'back.out(1.4)'); a(yeti, 14.8, .4, { temblor: .35 }); a(S, 14.6, .4, { sudor: .6 });
  a(cam, 15, 3.6, { zoom: 1.12, y: 900 }, 'sine.inOut');
  a(S, 18.9, .3, { sudor: 0 }); a(yeti, 18.9, .2, { temblor: 0 }); salto(yeti, 19.1, 50);
  a(tel, 21.5, .3, { oido: 0 });
  pop(S.bip, 21.8); a(cam, 21.8, .05, { sacudida: 20 }); a(cam, 22, .6, { sacudida: 0 }); salto(yeti, 21.8, 110); aplasta(yeti, 22.3);
  a(S.bip, 22.7, .16, { k: 1.16 }, 'power2.out'); a(S.bip, 22.86, .4, { k: 1 }, 'bounce.out');
  pop(S.pila, 22.1); a(S, 22.2, .4, { sudor: 1, frio: .22 }); a(yeti, 22.4, .3, { temblor: .7 });
  a(S.bip, 24.7, .2, { k: 0 }, 'back.in(2)');
  a(cam, 25, .45, { zoom: 1.75, y: 760 }, 'power4.out'); a(cam, 25.45, 1.45, { zoom: 1.9 }, 'none'); a(cam, 25, .05, { sacudida: 12 });
  a(S, 25, .15, { lineas: 1 }); a(yeti, 25, .1, { temblor: 1 });

  // ESCENA 3: El caos (27-39)
  a(cam, 27, .35, { zoom: 1, y: 960, sacudida: 30 }, 'power4.out'); a(cam, 27.4, 1, { sacudida: 0 });
  a(S, 27, .001, { papeles: 1 }); a(S, 27.4, .4, { lineas: 0 }); a(yeti, 27, .3, { frenesi: 1, temblor: .5 });
  a(cam, 28, 5.5, { zoom: 1.08, y: 920 }, 'sine.inOut');
  a(yeti, 33.4, .4, { frenesi: 0, temblor: 0 }); a(yeti, 33.8, .7, { rot: -.13, sy: .9 }, 'bounce.out'); a(S, 34, .6, { sudor: .25 });
  a(tel, 34.4, .3, { k: 0 }, 'back.in(1.7)'); a(taza, 34.4, .3, { k: 0 }, 'back.in(1.7)'); a(monitor, 34.4, .3, { k: 0 }, 'back.in(1.7)'); a(S.pila, 34.4, .3, { k: 0 }, 'back.in(1.7)');
  a(yeti, 34.7, .9, { x: 262, k: .74 }); a(cam, 34.7, 1, { zoom: 1, y: 960 });
  a(vet, 35, 1.5, { x: 830 }, 'power1.out'); a(vet, 35, .15, { anda: 1 }); a(vet, 36.35, .15, { anda: 0 }); a(vet, 36.6, .3, { rot: .035 }); a(vet, 38.6, .3, { rot: 0 });

  // ESCENA 4: Conociendo RoomDesk (39-51)
  a(S, 39, .8, { papeles: 0 }, 'power2.in'); a(S, 39.2, .8, { frio: 0, calor: .6, sudor: 0 }); a(yeti, 39, .4, { rot: 0, sy: 1 }, 'back.out(2)');
  a(yeti, 39.1, .2, { temblor: .3 }); a(yeti, 41.8, .3, { temblor: 0 });
  a(monitor, 40, .001, { x: 478 }); pop(monitor, 40, { k: .7 });
  a(vet, 41.2, .4, { x: 862 }); a(vet, 42.1, .45, { brazo: -.72, senala: 1, rot: .03 }, 'back.out(1.6)'); a(monitor, 42.5, .5, { luz: 1 }, 'back.out(2)');
  a(cam, 42.2, 3, { zoom: 1.14, y: 1000 }, 'sine.inOut'); salto(yeti, 43.6, 40); salto(yeti, 45.7, 45);
  a(cam, 48, 1.7, { zoom: 5.4, x: 478, y: 1029 }, 'power3.in'); a(S, 49.1, .6, { destello: 1 }, 'power2.in');
  a(S.marca, 49.5, .5, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 50.7, .4, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 50, .001, { zoom: 1, x: 540, y: 960 }); a(S, 50, .001, { velo: .93 }); a(ui, 50, .001, { a: 1 }); a(S, 50.6, .7, { destello: 0 });
  a(vet, 50, .001, { brazo: 0, senala: 0, rot: 0 });

  // ESCENA 5: Aprendiendo a gestionar reservas (51-76)
  a(ui, 52.2, 3, { h: 1040, zoom: u.filas.zoom, cx: u.filas.x, cy: u.filas.y, y: 740 }, 'sine.inOut');
  a(ui, 55.4, 2.6, { cx: u.reserva.x + .1, cy: u.reserva.y + .06 }, 'sine.inOut');
  const rx = u.reserva.x + u.reserva.w / 2, ry = u.reserva.y + u.reserva.h / 2;
  a(ui, 58, 1.8, { zoom: u.zoomReserva, cx: rx, cy: ry + .03 });
  a(cursor, 58, .3, { a: 1 }); tl.fromTo(cursor, { x: .8, y: .62 }, { x: rx, y: ry, duration: 1.6, ease: 'power2.inOut', immediateRender: false }, 58.1);
  a(S, 59.8, .35, { marco: 1 }, 'back.out(1.8)'); a(S, 63.4, .25, { marco: 0 });
  a(cursor, 63.7, 1.6, { x: u.diaLibre.x, y: u.diaLibre.y }); a(ui, 63.7, 1.8, { zoom: u.zoomClic, cx: u.diaLibre.x, cy: u.diaLibre.y + .02 });
  a(cursor, 65.7, .1, { k: .78 }); a(cursor, 65.8, .3, { k: 1 }, 'back.out(3)'); tl.fromTo(S, { onda: 0 }, { onda: 1, duration: 1, ease: 'power1.out', immediateRender: false }, 65.8);
  a(S, 65.1, .3, { tip: 1 }, 'back.out(2)'); a(S, 65.95, .15, { tip: 0 }); a(S, 66.1, .5, { form: 1 }, 'back.out(1.5)'); a(S, 69.7, .3, { form: 0 }, 'back.in(1.6)'); a(cursor, 66.1, .2, { a: 0 });
  a(monitor, 60, .001, { ui: 1 });
  a(ui, 70, 1.1, { zoom: 1, cx: .5, cy: .5, w: 640, h: 640 / prop, y: 292 }); a(S, 70.2, .9, { velo: 0, calor: .8 });
  salto(yeti, 71.95, 115, .7); aplasta(yeti, 72.65, .74); a(yeti, 72, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 73.4, .15, { estrellas: 0 });
  a(S, 72, .2, { destellos: 1.4 }); pop(S.ohhh, 72); a(S.ohhh, 74.9, .25, { k: 0 }, 'back.in(2)');
  a(vet, 73.2, .3, { feliz: 1 }); salto(yeti, 73.7, 60); salto(yeti, 74.3, 60);

  // ESCENA 6: Un final tranquilo (76-87)
  a(cam, 75.9, .001, { zoom: 1 }); a(ui, 75.6, .5, { a: 0, y: 60 }, 'power2.in');
  a(cam, 75.6, .7, { zoom: 1.2, y: 1010 }); a(cam, 76.5, 9.5, { zoom: 1, y: 960 }, 'sine.inOut');
  a(S, 76, 1, { destellos: .5, calor: 1 }); a(taza, 74, .001, { x: 175 }); pop(taza, 76.2, { k: .55 });
  for (let i = 0; i < 4; i++) { salto(yeti, 79.6 + i * .38, 34, .34); salto(vet, 80 + i * .5, 16, .42); }
  for (let i = 0; i < 4; i++) { a(vet, 79 + i * .8, .4, { brazo: -.75 }); a(vet, 79.4 + i * .8, .4, { brazo: -.35 }); } a(vet, 82.4, .4, { brazo: 0 });
  for (let i = 0; i < 3; i++) { salto(yeti, 85 + i * .4, 40, .36); salto(vet, 85.1 + i * .4, 24, .36); }
  a(S, 86.6, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre (87-92)
  a(yeti, 87, .001, { x: 540, y: 1362, k: .68, frente: 1 }); a(vet, 87, .001, { x: 1700 }); a(monitor, 87, .001, { k: 0 }); a(taza, 87, .001, { k: 0 });
  a(S, 87.02, .5, { destello: 0 }); a(S, 87, .2, { destellos: 1.6 });
  a(S.titulo, 87.35, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 88.1, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 9; i++) { salto(yeti, 87.2 + i * .52, i % 2 ? 60 : 95, .46); aplasta(yeti, 87.66 + i * .52, .9); }
  a(yeti, 87.5, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 88.4, .15, { estrellas: 0 });
  a(cam, 87, 5, { zoom: 1.05 }, 'none');
}

function dibujar({ O, S, poner }, t) {
  const vib = Math.sin(t * 70);
  poner(O.riing[0], 285 + vib * 5, 470, S.riing.k, .2 + vib * .03); poner(O.riing[1], 800 - vib * 5, 395, S.riing.k * .86, -.14 - vib * .03);
  poner(O.bip, 800, 420 + Math.sin(t * 5) * 8, S.bip.k, .06 + Math.sin(t * 9) * .025);
  [O.riing[0], O.riing[1], O.bip].forEach(m => m.position.z = 60);
}

function musica({ tramo, feliz, tenso }) {
  tramo(0, 12, .25, feliz, .2, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(13.5, 25, .1875, tenso, .13, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(27, 33.8, .125, tenso, .15, [0, 3, 1, 2, 0, 3, 2, 1]);
  tramo(36, 48.5, .25, feliz, .14, [0, 1, 2, 1, 3, 1, 2, 1]); tramo(51, 71.8, .25, feliz, .14, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(72.6, 87, .25, feliz, .19, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(87, 91, .2, feliz, .24, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  brillo(.4); brillo(3); boing(.6); boing(3); boing(10.4);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 14; i++) nota(12 + r * .42 + i * .025, i % 2 ? 1250 : 1010, .06, .1, 'square');   // teléfono
  clic(12.8); clic(21.6);
  [21.8, 21.98].forEach(t => nota(t, 1760, .16, .2, 'triangle')); boing(21.8); nota(25, 110, .9, .3, 'sawtooth', 55);           // ¡BIP! y zoom dramático
  barrido(27, .9, .9); for (let i = 0; i < 22; i++) ruido(27.2 + i * .27, .07, .22, 1800 + rnd(i) * 2500);                             // papeles
  nota(33.8, 420, .9, .14, 'triangle', 130); for (let i = 0; i < 4; i++) ruido(35.1 + i * .35, .05, .5, 320);                      // desinfle y pasos
  barrido(39, .6, .5); boing(40); brillo(42.5, .08); nota(48, 120, 1.7, .16, 'sawtooth', 900); brillo(49.6, .12);
  brillo(59.8, .05); clic(65.75); nota(66, 880, .3, .1, 'triangle', 1320); boing(71.95, .22); brillo(72.05, .13); brillo(72.5, .09); clic(76.3);
  brillo(87.1, .1); boing(87.35, .2); brillo(88.1, .1); brillo(90.4, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
