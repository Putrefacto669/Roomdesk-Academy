/* Episodio 007: ¡El cierre del mes! (final de temporada)
   Para calibrar sobre otras capturas cambia solo config.ui (abre la página con ?calibrar para sacar los números). */
import { crearMarcas, crearEspirales } from './piezas.js';

const config = {
  numero: '007', titulo: '¡El cierre del mes!',
  duracion: 92,
  escenas: [
    [0, 'El día más temido'], [11, 'El recuerdo del caos'], [25.2, 'De novato a experto'], [38.5, 'El resumen en un clic'],
    [47.6, 'Cerrando el mes en RoomDesk'], [74, 'Graduado de RoomDesk Academy'], [86, 'Cierre de temporada'],
  ],
  // Tres pantallas reales del mismo tamaño: Dashboard, sección Reportes y vista previa del reporte de ingresos
  captura: 'roomdesk_ui.png', pantallas: { reportes: 'roomdesk_reportes.png', reporte: 'roomdesk_reporte.png' },
  // ---- COORDENADAS SOBRE LAS CAPTURAS: fracciones 0..1, x e y desde arriba a la izquierda ----
  ui: {
    // vistas = a dónde mira la cámara: centro (x, y) y zoom (1 = captura completa)
    vistas: {
      ocupacion: { x: 0.345, y: 0.270, zoom: 2.9 },    // Dashboard: tarjeta OCUPACIÓN HOY
      ingresos:  { x: 0.860, y: 0.260, zoom: 3.1 },    // Dashboard: tarjeta INGRESOS DEL MES
      menu:      { x: 0.195, y: 0.360, zoom: 2.6 },    // menú izquierdo: Reportes
      generador: { x: 0.597, y: 0.350, zoom: 1.41 },   // Reportes: tipo de reporte y fechas
      reporte:   { x: 0.597, y: 0.480, zoom: 1.41 },   // vista previa completa
      total:     { x: 0.780, y: 0.560, zoom: 2.6 },    // vista previa: montos y total
    },
    // marcas = recuadros luminosos: rect + color + etiqueta opcional (lado: 'der' | 'arriba' | 'abajo')
    marcas: {
      ocupacion: { x: 0.2365, y: 0.1930, w: 0.1785, h: 0.1565, color: '#46d7ff' },
      detalle:   { x: 0.2455, y: 0.3085, w: 0.1140, h: 0.0245, color: '#46d7ff' },
      ingresos:  { x: 0.7920, y: 0.1930, w: 0.1810, h: 0.1565, color: '#ffd23f' },
      monto:     { x: 0.8010, y: 0.2620, w: 0.1190, h: 0.0490, color: '#ffd23f' },
      consumos:  { x: 0.8010, y: 0.3085, w: 0.0950, h: 0.0245, color: '#46e08a', etiqueta: 'Consumos', lado: 'abajo' },
      reportes:  { x: 0.0177, y: 0.3660, w: 0.1727, h: 0.0445, color: '#ffd23f' },
      opciones:  { x: 0.2660, y: 0.3150, w: 0.4400, h: 0.0690, color: '#46d7ff' },
      vista:     { x: 0.8405, y: 0.3430, w: 0.0888, h: 0.0400, color: '#ffd23f' },
      total:     { x: 0.2695, y: 0.6680, w: 0.6580, h: 0.0440, color: '#46e08a' },
    },
  },
  fondo: 'lobby_llaves.png',
  ventanal: { x0: 0.169, y0: 0.213, x1: 0.574, y1: 0.506 },   // solo si tu fondo no tiene vidrios transparentes
  companeroPorPartes: true,
  idioma: 'en',                                               // voces al abrir: 'en' o 'es'. Subtítulos siempre en español
  audio: { carpetas: { es: './audio/ep7/es/', en: './audio/ep7/en/' }, musica: 'musica.mp3', volMusica: 0.5, volVoces: 1, volEfectos: 0.8, balbuceo: true },
  grabacion: { fps: 30, bitrate: 12_000_000 },
};
const [DASH, REPORTES, REPORTE] = [0, 1, 2];                  // valores de S.pantalla

// [inicio, fin, personaje, subtítulo, mp3]
const dialogos = [
  [1.2, 8, 'GERENTE (Tel.)', '¡Hola! Ya cerramos el mes. ¿Me puedes pasar el resumen de ocupación, los ingresos totales y cuánto hicimos en consumos?', '01_gerente.mp3'],
  [8, 10.9, 'YETI', '¡C-claro que sí! ¡Ahora mismo se lo preparo!', '02_yeti.mp3'],
  [10.9, 17.1, 'NARRADOR', 'Llega el cierre de mes, el momento que antes significaba horas de hojas de cálculo, facturas regadas y café extra.', '03_narrador.mp3'],
  [17.1, 21.4, 'YETI', 'Antes me habría tardado toda la noche sumando cuadernos y recibos...', '04_yeti.mp3'],
  [21.8, 25.2, 'YETI', '¡Espera! ¡Ya no tengo que hacer nada de eso a mano!', '05_yeti.mp3'],
  [26, 29.8, 'COMPAÑERO', '¿Todo bien? Pensé que estarías en pánico por el reporte del mes.', '06_companero.mp3'],
  [29.8, 32.4, 'YETI', '¡Para nada! Esta vez yo tengo el control.', '07_yeti.mp3'],
  [32.4, 38.6, 'NARRADOR', 'Cuando toda la operación diaria está organizada en un solo sistema, cerrar el mes deja de ser un dolor de cabeza.', '08_narrador.mp3'],
  [38.6, 43.2, 'YETI', '¡Solo tengo que revisar nuestro panel y la sección de reportes en RoomDesk!', '09_yeti.mp3'],
  [43.2, 46.8, 'COMPAÑERO', 'Vaya, sí que aprendiste rápido. A ver, muéstrame.', '10_companero.mp3'],
  [47.8, 56.3, 'YETI', 'Primero, aquí arriba veo al instante nuestra ocupación y los ingresos acumulados del mes, incluyendo exactamente cuánto entró por consumos.', '11_yeti.mp3'],
  [56.3, 65, 'NARRADOR', 'Y desde el menú izquierdo, en la sección de Reportes, puedes consultar el desempeño general de tu hotel sin perder horas cuadrando cuentas manualmente.', '12_narrador.mp3'],
  [65, 69.6, 'COMPAÑERO', 'Datos claros, decisiones rápidas y cero estrés al final del mes.', '13_companero.mp3'],
  [70, 73.8, 'YETI', '¡Reporte listo en segundos!', '14_yeti.mp3'],
  [74.3, 78.2, 'COMPAÑERO', 'Felicidades. Ya eres oficialmente un recepcionista experto.', '15_companero.mp3'],
  [78.6, 81.8, 'YETI', '¡Con RoomDesk cualquiera puede lograrlo!', '16_yeti.mp3'],
  [82, 86, 'NARRADOR', 'De papeles perdidos a una recepción moderna y ordenada.', '17_narrador.mp3'],
  [86.2, 92, 'NARRADOR', '¡Esto fue la primera temporada de RoomDesk Academy! ¡Nos vemos muy pronto con más episodios!', '18_narrador.mp3'],
];

// [segundo, pose del Yeti] (archivos de /assets/yeti/)
const poses = [
  [0, 'calma'], [.5, 'panico'], [1.2, 'timido'], [3.4, 'nervioso'], [5.8, 'timido'], [8, 'nervioso'], [9.6, 'saluda'],
  [11, 'pensando'], [14.2, 'agotado'], [17.1, 'pensando'], [19.6, 'agotado'], [21.6, 'panico'], [22.6, 'saluda'], [24.6, 'feliz'],
  [29.8, 'guino'], [31.2, 'saluda'], [32.6, 'feliz'], [35.6, 'timido'], [38.6, 'saluda'], [44, 'feliz'], [45.6, 'saluda'],
  [69, 'guino'], [70, 'saluda'], [72.4, 'feliz'],
  [74.2, 'timido'], [76, 'panico'], [77.2, 'saluda'], [80.2, 'guino'], [82, 'feliz'], [83.6, 'risa'],
  [86, 'saluda'], [88.4, 'baila'], [90.4, 'feliz'],
];
// altura de la cabeza en cada pose (para que el birrete siempre quede puesto)
const CABEZA = { saluda: 122, feliz: 118, guino: 132, risa: 118, baila: 132, timido: 112, panico: 208 };

// Lo que este episodio agrega o cambia del estado inicial del motor
const estado = {
  yeti: { x: 500, k: .86 }, monitor: { x: 118, k: .56 }, taza: { x: 262, k: .5 }, tel: { x: 880, k: .72, vibra: 0, oido: 0 }, riing: { k: 0 },
  nube: { k: 0, drama: 0 }, foco: { k: 0, luz: 0 }, pantalla: DASH, clic: { x: 0, y: 0, f: 0 }, check: { k: 0 },
  confeti: 0, birrete: { k: 0, alto: 0 }, choque: { f: 0 }, vet: { frente: 0 },
  marcas: Object.fromEntries(Object.keys(config.ui.marcas).map(k => [k, 0])),
};

let dibMarcas, dibEspirales;
const NX = 540, NY = 430;                                     // centro de la nube de pensamiento

async function construir(kit) {
  const { THREE, T, O, CONFIG, mundo, plano, capa, cargar, texLienzo, texTexto } = kit;
  const en = (m, z = 0) => { m.position.z = z; mundo.add(m); return m; };
  const [d1, n101, calc, ...pant] = await Promise.all([cargar('props/llave_D1.png', 400, 520), cargar('props/llave_101.png', 400, 520), cargar('props/calculadora.png', 340, 430), ...Object.values(CONFIG.pantallas).map(r => cargar(r, 1920, 1200))]);
  O.pantallas = [T.ui, ...pant]; dibMarcas = crearMarcas(kit, CONFIG.ui.marcas, T.ui.image); dibEspirales = crearEspirales(kit, 40.6);
  [[d1, 936], [n101, 534]].forEach(([tex, y]) => { const m = en(plano(tex, 86, 112, 4), -420); m.position.x = 1001 - 740; m.position.y = 1315 - y; });   // llaves colgadas en el casillero
  O.riing = en(plano(texTexto('¡RIIING!', 170, ['#ffe98a', '#ff8a3d'], '#7a1f1a', 900, 300), 560, 187, 45), 60);

  // Nube de pensamiento y su mini recuerdo: Yeti agobiado, calculadora con humo y papeles volando
  const bolas = [[190, 300, 130], [330, 190, 150], [520, 150, 160], [710, 190, 150], [850, 300, 132], [720, 400, 140], [520, 430, 150], [320, 400, 142]];
  O.nube = en(plano(texLienzo(1040, 600, c => {
    const traza = (r, col) => { c.fillStyle = col; bolas.forEach(([x, y, q]) => { c.beginPath(); c.arc(x, y, q + r, 0, 7); c.fill(); }); }; traza(9, '#4a352b'); traza(0, '#fff'); c.fillRect(250, 200, 540, 220);
    c.globalAlpha = .5; c.fillStyle = '#e3ecfa'; c.beginPath(); c.ellipse(520, 470, 300, 70, 0, 0, 7); c.fill();
  }), 960, 554, 39), 60);
  O.burbujas = [[62, 0], [40, 1], [24, 2]].map(([d]) => en(plano(texLienzo(128, 128, c => { c.beginPath(); c.arc(64, 64, 54, 0, 7); c.fillStyle = '#fff'; c.fill(); c.lineWidth = 10; c.strokeStyle = '#4a352b'; c.stroke(); }), d, d, 39), 60));
  O.miniYeti = en(plano(T.poses.panico, 1200, 1080, 40), 60); O.miniCalc = en(plano(calc, 340, 430, 40.2), 60);
  const humo = texLienzo(128, 128, c => { const g = c.createRadialGradient(64, 64, 8, 64, 64, 62); g.addColorStop(0, 'rgba(96,88,104,.85)'); g.addColorStop(1, 'rgba(96,88,104,0)'); c.fillStyle = g; c.fillRect(0, 0, 128, 128); });
  O.humo = Array.from({ length: 6 }, () => en(plano(humo, 90, 90, 40.3), 60));
  O.miniHojas = Array.from({ length: 9 }, (_, i) => en(plano(O.hojas[i].material.map, 58, 77, 40.1 + (i % 2) * .3, { side: THREE.DoubleSide }), 60));

  // Foco dorado de la idea, con rayos que giran
  O.rayos = en(plano(texLienzo(512, 512, c => { c.translate(256, 256); for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); const g = c.createLinearGradient(0, -90, 0, -250); g.addColorStop(0, 'rgba(255,226,110,.95)'); g.addColorStop(1, 'rgba(255,226,110,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(-13, -90); c.lineTo(-34, -250); c.lineTo(34, -250); c.lineTo(13, -90); c.fill(); } }), 620, 620, 39), 60);
  O.foco = en(plano(texLienzo(260, 360, c => {
    c.lineJoin = c.lineCap = 'round'; c.lineWidth = 11; c.strokeStyle = '#4a352b';
    c.beginPath(); c.moveTo(92, 244); c.bezierCurveTo(88, 196, 24, 180, 24, 116); c.arc(130, 116, 106, Math.PI, 0); c.bezierCurveTo(236, 180, 172, 196, 168, 244); c.closePath(); const g = c.createRadialGradient(108, 92, 14, 130, 116, 130); g.addColorStop(0, '#fffbe0'); g.addColorStop(.5, '#ffe066'); g.addColorStop(1, '#f7a928'); c.fillStyle = g; c.fill(); c.stroke();
    c.lineWidth = 8; c.strokeStyle = '#c26a12'; c.beginPath(); c.moveTo(106, 238); c.lineTo(94, 150); c.lineTo(118, 170); c.lineTo(130, 146); c.lineTo(142, 170); c.lineTo(166, 150); c.lineTo(154, 238); c.stroke();
    c.lineWidth = 10; c.strokeStyle = '#4a352b'; for (const [y, w] of [[250, 84], [280, 78], [308, 62]]) { c.beginPath(); c.roundRect(130 - w / 2, y, w, 28, 11); c.fillStyle = '#b9c4d2'; c.fill(); c.stroke(); }
    c.lineWidth = 15; c.strokeStyle = 'rgba(255,255,255,.95)'; c.beginPath(); c.arc(130, 116, 74, 3.5, 4.35); c.stroke();
  }), 210, 291, 40), 60);
  O.idea = en(plano(texTexto('¡IDEA!', 170, ['#fff3a8', '#ffb02e'], '#5a2e12', 760, 300), 480, 190, 41), 60);

  O.clic = [0, 1].map(() => capa(texLienzo(256, 256, c => { c.lineWidth = 14; c.strokeStyle = '#ffe27a'; c.beginPath(); c.arc(128, 128, 112, 0, 7); c.stroke(); }), 1, 1, 14));
  O.check = en(plano(texLienzo(160, 160, c => {
    c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
  }), 180, 180, 38), 131);

  // Birrete de graduación: va pegado al Yeti, así salta y gira con él
  O.birrete = plano(texLienzo(480, 300, c => {
    c.lineJoin = c.lineCap = 'round'; c.lineWidth = 12; c.strokeStyle = '#141b2d'; c.fillStyle = '#263a63';
    c.beginPath(); c.moveTo(130, 150); c.lineTo(130, 226); c.quadraticCurveTo(240, 276, 350, 226); c.lineTo(350, 150); c.closePath(); c.fill(); c.stroke();
    c.beginPath(); c.moveTo(240, 26); c.lineTo(462, 116); c.lineTo(240, 206); c.lineTo(18, 116); c.closePath(); c.fillStyle = '#35528c'; c.fill(); c.stroke();
    c.strokeStyle = '#ffd23f'; c.lineWidth = 9; c.beginPath(); c.moveTo(240, 114); c.lineTo(414, 146); c.lineTo(414, 214); c.stroke(); c.fillStyle = '#ffd23f'; c.beginPath(); c.arc(240, 114, 13, 0, 7); c.fill(); c.beginPath(); c.moveTo(402, 210); c.lineTo(426, 210); c.lineTo(436, 268); c.lineTo(392, 268); c.closePath(); c.fill();
  }), 430, 269, 24); O.yeti.add(O.birrete);
  O.estallido = en(plano(texLienzo(400, 400, c => { c.translate(200, 200); for (const [r, col] of [[1, '#4a352b'], [.93, '#ffd23f'], [.62, '#fff']]) { c.beginPath(); for (let i = 0; i < 24; i++) { const q = (i % 2 ? 112 : 192) * r, a = i * Math.PI / 12; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.closePath(); c.fillStyle = col; c.fill(); } }), 330, 330, 44), 60);

  // Confeti: cada papelito cae y gira en 3D
  const blanco = texLienzo(8, 8, c => { c.fillStyle = '#fff'; c.fillRect(0, 0, 8, 8); }), colores = ['#ff5d6c', '#ffd23f', '#46e08a', '#46d7ff', '#a97bff', '#ff9d4d', '#ff8fd0'];
  O.confeti = Array.from({ length: 130 }, (_, i) => { const m = plano(blanco, 1, 1, i % 3 ? 7 : 46, { side: THREE.DoubleSide, color: colores[i % 7] }); m.userData.c = new THREE.Color(colores[i % 7]); return en(m); });
}

/* a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
function coreografia({ a, pop, salto, aplasta, tl, S, prop, u }) {
  const { cam, yeti, vet, monitor, taza, tel, ui, cursor, nube, foco, marcas, clic, check, birrete } = S, V = u.vistas;
  const golpe = (t, fuerza, dur = .6) => { a(cam, t, .04, { sacudida: fuerza }); a(cam, t + .15, dur, { sacudida: 0 }); };
  const vista = (t, dur, v, extra = {}, e = 'power2.inOut') => a(ui, t, dur, { cx: v.x, cy: v.y, zoom: v.zoom, ...extra }, e);
  const marca = (t, id, fin) => { a(marcas, t, .32, { [id]: 1 }, 'back.out(1.8)'); if (fin) a(marcas, fin, .18, { [id]: 0 }); };
  const centro = (id, f = .6) => ({ x: u.marcas[id].x + u.marcas[id].w * f, y: u.marcas[id].y + u.marcas[id].h * .6 });
  const pulsa = (t, id) => { a(cursor, t, .1, { k: .78 }); a(cursor, t + .1, .3, { k: 1 }, 'back.out(3)'); a(clic, t, .001, centro(id)); tl.fromTo(clic, { f: 0 }, { f: 1, duration: .8, ease: 'power1.out', immediateRender: false }, t + .05); };
  // cambia de pantalla con un parpadeo de la tarjeta y aparece ya enfocada en la vista v
  const cambia = (t, pantalla, v) => { a(ui, t, .12, { a: .06 }, 'power2.in'); a(S, t + .12, .001, { pantalla }); a(ui, t + .121, .001, { cx: v.x, cy: v.y, zoom: v.zoom * .92 }); a(ui, t + .14, .2, { a: 1 }, 'power2.out'); a(ui, t + .14, .6, { zoom: v.zoom }, 'power2.out'); };

  // ESCENA 1: El día más temido (0-11)
  a(S, .05, .35, { chip: 1 }, 'back.out(1.7)'); a(S, 3.6, .35, { chip: 0 }, 'back.in(1.7)');
  pop(S.riing, .4); a(tel, .4, .05, { vibra: 1 }); a(tel, 1, .1, { vibra: 0 }); a(S.riing, 1.4, .22, { k: 0 }, 'back.in(2)'); golpe(.4, 10, .5); salto(yeti, .5, 90, .5); aplasta(yeti, 1, .82);
  a(tel, 1, .3, { oido: 1 }, 'back.out(1.4)'); a(cam, 4.2, 6, { zoom: 1.08, y: 925 }, 'sine.inOut'); salto(yeti, 3.4, 80, .45); a(yeti, 3.4, .3, { temblor: .45 }); a(S, 3.4, .5, { sudor: .5 });
  a(yeti, 9.4, .4, { temblor: 0 }); a(S, 9.6, .5, { sudor: 0 }); salto(yeti, 8.1, 60);

  // ESCENA 2: El recuerdo del caos (11-25.2)
  a(cam, 10.7, .7, { zoom: 1, y: 960 }); a(tel, 10.7, .3, { oido: 0 }); [monitor, taza, tel].forEach(o => a(o, 11, .25, { k: 0 }, 'back.in(1.7)')); a(yeti, 10.8, .6, { x: 540, y: 1410, k: .7 }); a(S, 11, .5, { destellos: 0 });
  a(nube, 11.4, .8, { k: 1 }, 'elastic.out(1,.6)'); a(nube, 11.8, .6, { drama: 1 }); a(S, 14, .6, { frio: .14 }); a(yeti, 14.2, .5, { rot: -.06 }); a(yeti, 17.1, .4, { rot: .04 }); a(S, 19.4, .5, { sudor: .4 });
  a(nube, 21.35, .1, { k: 1.14 }, 'power2.out'); a(nube, 21.45, .13, { k: 0 }, 'power2.in'); a(S, 21.4, .3, { frio: 0, sudor: 0 }); a(yeti, 21.4, .3, { rot: 0 });
  pop(foco, 21.65); a(foco, 21.65, .4, { luz: 1 }); salto(yeti, 21.7, 130, .6); aplasta(yeti, 22.3, .76); golpe(21.65, 8, .3); a(yeti, 21.7, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 22.5, .1, { estrellas: 0 }); a(S, 21.7, .3, { destellos: 1.4 }); salto(yeti, 23.4, 60); a(foco, 25.3, .3, { k: 0, luz: 0 }, 'back.in(2)');

  // ESCENA 3: De novato a experto (25.2-38.5). El pingüino llega corriendo y frena
  a(yeti, 25.2, .6, { x: 290, y: 1375, k: .76 }); a(S, 25.2, .5, { destellos: 1.2, calor: 1 });
  a(vet, 25.3, .75, { x: 800, rot: -.12 }, 'power2.out'); a(vet, 25.3, .1, { anda: 1.7 }); a(vet, 25.95, .1, { anda: 0 }); a(vet, 26.05, .5, { x: 855, rot: 0 }, 'back.out(3)'); aplasta(vet, 26.05, .8); golpe(26.05, 9, .3); salto(vet, 26.15, 60, .45);
  a(vet, 28, .4, { rot: .05 }, 'sine.inOut'); a(vet, 29.6, .4, { rot: 0 }, 'sine.inOut'); salto(yeti, 29.9, 55); salto(yeti, 31.3, 55); a(vet, 31.6, .3, { feliz: 1 }); a(vet, 37.8, .2, { feliz: 0 }); a(cam, 32.6, 5.6, { zoom: 1.07, y: 930 }, 'sine.inOut');
  for (let i = 0; i < 5; i++) { salto(yeti, 33 + i * 1.05, 26, .5); salto(vet, 33.2 + i * 1.05, 18, .5); }

  // ESCENA 4: El resumen en un clic (38.5-47.6). Ahora es el Yeti quien señala el monitor
  a(cam, 38.3, .6, { zoom: 1, y: 960 }); a(yeti, 38.3, .5, { x: 236, k: .74, y: 1370 }); a(yeti, 38.55, .12, { giro: -1 }); a(yeti, 43.9, .12, { giro: 1 }); a(yeti, 45.55, .12, { giro: -1 }); a(monitor, 38.5, .001, { x: 540 }); pop(monitor, 38.7, { k: .7 }); salto(yeti, 38.8, 60); a(monitor, 40.6, .5, { luz: 1 }, 'back.out(2)'); salto(yeti, 41.4, 45);
  for (let i = 0; i < 3; i++) { a(vet, 43.3 + i * .6, .3, { rot: .05 }); a(vet, 43.6 + i * .6, .3, { rot: -.02 }); } a(vet, 43.2, .2, { feliz: 1 }); a(vet, 45.1, .2, { feliz: 0, rot: 0 });
  a(cam, 41, 4.4, { zoom: 1.12, y: 1000 }, 'sine.inOut'); a(cam, 45.9, 1.3, { zoom: 5.4, x: 540, y: 1029 }, 'power3.in');
  a(S, 46.7, .45, { destello: 1 }, 'power2.in'); a(S.marca, 46.8, .35, { k: 1, a: 1 }, 'back.out(1.8)'); a(S.marca, 47.55, .3, { k: 1.5, a: 0 }, 'power2.in');
  a(cam, 47.25, .001, { zoom: 1, x: 540, y: 960 }); a(S, 47.25, .001, { velo: .93 }); a(ui, 47.25, .001, { a: 1 }); a(S, 47.5, .45, { destello: 0 }); a(yeti, 47.3, .001, { giro: 1, x: 262 });

  // ESCENA 5: Cerrando el mes en RoomDesk (47.6-74)
  // tarjetas de arriba: ocupación, ingresos del mes y cuánto es de consumos
  vista(48.1, 1.3, V.ocupacion, { h: 1040, y: 740 }); marca(49.3, 'ocupacion', 51); marca(50.2, 'detalle', 51.6); vista(51.5, 1.1, V.ingresos); marca(52.4, 'ingresos', 53.5); marca(53.4, 'monto', 54.6);
  marca(54.5, 'consumos', 56.2); vista(54.4, .9, { ...V.ingresos, y: V.ingresos.y + .035, zoom: V.ingresos.zoom * 1.25 }, {}, 'power2.out');
  // menú izquierdo: clic en Reportes
  vista(56.3, 1.3, V.menu); a(cursor, 56.9, .001, { x: .33, y: .56 }); a(cursor, 57, .3, { a: 1 }); a(cursor, 57.3, .9, centro('reportes')); marca(58, 'reportes', 59.5); pulsa(58.9, 'reportes');
  // sección Reportes: tipo, fechas y vista previa con el total
  cambia(59.3, REPORTES, V.generador); a(cursor, 59.4, .001, { x: .5, y: .5 }); marca(60, 'opciones', 61.3); a(cursor, 60.4, .9, centro('vista')); marca(61.2, 'vista', 62.2); pulsa(61.6, 'vista');
  cambia(62, REPORTE, V.reporte); a(cursor, 62, .1, { a: 0 }); vista(63.1, 1.3, V.total, {}, 'power2.inOut'); marca(64.3, 'total', 68.2); a(ui, 65, 3, { zoom: V.total.zoom * 1.07 }, 'sine.inOut'); a(monitor, 60, .001, { ui: 1 });
  cambia(68.2, DASH, { x: .5, y: .5, zoom: 1 }); a(ui, 68.6, .9, { w: 640, h: 640 / prop, y: 292 }); a(S, 68.7, .8, { velo: 0, calor: .9 }); a(vet, 69, .3, { feliz: 1 });
  salto(yeti, 69.95, 130, .7); aplasta(yeti, 70.65, .74); golpe(70.65, 9, .3); a(yeti, 70, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 71.8, .1, { estrellas: 0 }); a(S, 70, .2, { destellos: 1.5 }); a(check, 70.3, .5, { k: 1 }, 'back.out(3)'); salto(yeti, 71.7, 70); salto(yeti, 72.5, 55); salto(vet, 71.8, 35);

  // ESCENA 6: Graduado de RoomDesk Academy (74-86)
  a(ui, 73.6, .5, { a: 0, y: 60 }, 'power2.in'); a(check, 73.6, .25, { k: 0 }, 'back.in(2)'); a(monitor, 73.6, .3, { k: 0 }, 'back.in(1.7)'); a(cam, 73.7, .6, { zoom: 1.06, y: 975 }); a(cam, 79, 6.5, { zoom: 1, y: 960 }, 'sine.inOut'); a(yeti, 73.8, .6, { x: 262, k: .7, y: 1375 });
  a(S, 74.2, 3, { confeti: .7 }, 'none'); a(S, 74, .5, { destellos: 1.2, calor: 1 });
  a(birrete, 75.5, .001, { k: 1, alto: 1200 }); a(birrete, 75.5, .7, { alto: 0 }, 'bounce.out'); aplasta(yeti, 75.78, .8); salto(yeti, 76.4, 60);           // le cae el birrete
  // choque de aletas
  a(yeti, 77.1, .12, { giro: -1 }); a(yeti, 77.3, .5, { x: 272 }); a(vet, 77.3, .5, { brazo: -1.9, x: 862 }, 'back.out(1.6)'); salto(vet, 78, 120, .7); salto(yeti, 78, 40, .7); tl.fromTo(S.choque, { f: 0 }, { f: 1, duration: .7, ease: 'power1.out', immediateRender: false }, 78.28); golpe(78.3, 14, .35);
  a(vet, 78.9, .4, { brazo: 0 }); a(yeti, 80.1, .12, { giro: 1 }); for (let i = 0; i < 4; i++) { salto(yeti, 79.1 + i * .62, 50, .5); salto(vet, 79.1 + i * .62, 34, .5); } for (let i = 0; i < 5; i++) { salto(yeti, 82.6 + i * .6, 50, .5); salto(vet, 82.6 + i * .6, 34, .5); }
  a(S, 85.6, .4, { destello: 1 }, 'power2.in');

  // ESCENA 7: Cierre de temporada (86-92). Los dos juntos frente a cámara
  a(yeti, 86, .001, { x: 300, y: 1385, k: .6, frente: 1 }); a(vet, 86, .001, { x: 795, y: 1368, k: .4, frente: 1, feliz: 1 }); a(S, 86.02, .5, { destello: 0 }); a(S, 86, .2, { destellos: 1.6 }); a(S, 86, 1, { confeti: 1 }, 'none');
  a(S.titulo, 86.3, 1.1, { k: 1 }, 'elastic.out(1,.45)'); a(S.titulo, 87.05, .6, { sub: 1 }, 'back.out(1.8)');
  for (let i = 0; i < 10; i++) { const t = 86.2 + i * .56; salto(yeti, t, i % 2 ? 60 : 90, .49); aplasta(yeti, t + .49, .9); salto(vet, t, i % 2 ? 75 : 45, .49); aplasta(vet, t + .49, .93); }
  a(vet, 86.3, .4, { brazo: -1.7 }, 'back.out(1.6)'); for (let i = 0; i < 6; i++) a(vet, 86.9 + i * .4, .4, { brazo: i % 2 ? -1.8 : -1.35 }, 'sine.inOut'); a(vet, 89.4, .5, { brazo: 0 });
  a(yeti, 86.6, .3, { estrellas: 1 }, 'back.out(2)'); a(yeti, 87.8, .15, { estrellas: 0 }); a(cam, 86, 6, { zoom: 1.04 }, 'none');
}

function dibujar({ THREE, O, S, poner, X, Y, rnd, lim, frac }, t) {
  const y = S.yeti, tic = Math.floor(t * 30); poner(O.riing, 700, 760, S.riing.k, .08 + Math.sin(t * 60) * .03 * S.tel.vibra);
  // Nube de pensamiento con el recuerdo adentro
  const n = S.nube, bx = NX, by = NY + Math.sin(t * 1.7) * 10, pr = (x, yy) => [bx + (x - NX) * n.k, by + (yy - NY) * n.k];
  poner(O.nube, bx, by, n.k, Math.sin(t * 1.1) * .012);
  O.burbujas.forEach((m, i) => poner(m, 640 - i * 22, 732 + i * 40 + Math.sin(t * 2.4 + i) * 5, lim(n.k * 1.4 - i * .15)));
  poner(O.miniYeti, ...pr(430 + (rnd(tic) - .5) * 9 * n.drama, 470), n.k * .3, Math.sin(t * 9) * .04);
  const cl = Math.floor(t / .2), g = Math.exp(-(t / .2 - cl) * 5) * n.drama; poner(O.miniCalc, ...pr(672, 470 - g * 9), n.k * .44 * (1 + g * .05), (rnd(cl) - .5) * .2 * n.drama);
  O.humo.forEach((m, i) => { const f = frac(t * .55 + i / 6); poner(m, ...pr(672 + Math.sin(t * 2 + i * 2) * 18 + (i % 2 ? 22 : -22), 385 - f * 110), n.k * n.drama * (.5 + f)); m.material.opacity = Math.sin(f * Math.PI) * .9; });
  O.miniHojas.forEach((m, i) => { const f = frac(t * (.22 + rnd(i) * .12) + rnd(i + 5)), an = f * 6.283 + i; poner(m, ...pr(540 + Math.cos(an) * (250 + rnd(i + 9) * 60), 425 + Math.sin(an) * (110 + rnd(i + 3) * 35)), n.k * n.drama, t * (1 + rnd(i))); m.rotation.y = t * 2.4 + i; });
  dibEspirales(n.k * n.drama * .62, { x: bx - 105, y: by + 225, k: .4 }, t);
  // Foco de la idea
  const f = S.foco, fy = 400 + Math.sin(t * 3) * 10; poner(O.rayos, 540, fy - 20, f.luz * f.k * (1 + .06 * Math.sin(t * 9)), t * .7); poner(O.foco, 540, fy, f.k * (1 + .03 * Math.sin(t * 11)), Math.sin(t * 4) * .07); poner(O.idea, 540, fy + 218, f.k, Math.sin(t * 5) * .03);
  // Birrete, check y choque de aletas
  const b = S.birrete; O.birrete.visible = b.k > .01; if (O.birrete.visible) { const pose = poses.findLast(p => t >= p[0])[1]; O.birrete.position.set(4, 1040 - (CABEZA[pose] ?? 120) + 34 + b.alto, 0); O.birrete.rotation.z = -.06 + b.alto * .0006; O.birrete.renderOrder = y.frente > .5 ? 124 : b.alto > 60 ? 40 : 24; }
  poner(O.check, S.monitor.x + 40, 905 + Math.sin(t * 2.4) * 6, S.check.k * (1 + .05 * Math.sin(t * 5)), .06);
  const q = S.choque.f; poner(O.estallido, 585, 705, q > 0 && q < 1 ? Math.min(1, q * 5) * (1.05 + q * .35) : 0, q * .5); O.estallido.material.opacity = 1 - lim(q * 1.8 - .8);
  // El pingüino también pasa delante del mostrador en el cierre
  O.vet.traverse(m => { if (!m.isMesh) return; const base = m.userData.base ??= m.renderOrder; if (S.vet.frente > .5) m.renderOrder = base + 108; else if (m !== O.vAleta) m.renderOrder = base; });
  // Confeti: caída en bucle con balanceo y giro en 3D
  O.confeti.forEach((m, i) => {
    const s = j => rnd(i * 17 + j), tau = t - 74.2 - s(1) * 5; m.visible = S.confeti > 0 && i / 130 < S.confeti && tau > 0; if (!m.visible) return;
    const z = m.renderOrder > 40 ? 130 + s(2) * 220 : -260 + s(2) * 200, alto = 2500, yy = (tau * (210 + s(3) * 190)) % alto - 260;
    m.position.set(X(-120 + s(4) * 1320 + Math.sin(tau * (1.2 + s(5)) + i) * 60), Y(yy), z); m.rotation.set(tau * (2 + s(6) * 4), tau * (1.5 + s(7) * 3), i); m.scale.set(20 + s(8) * 14, 30 + s(9) * 20, 1);
    m.material.color.copy(m.userData.c).multiplyScalar(.72 + .28 * Math.abs(Math.cos(m.rotation.x) * Math.cos(m.rotation.y)));
  });
  // Pantallas, marcas y onda del clic
  O.ui.material.uniforms.map.value = O.pantallas[Math.round(S.pantalla)]; dibMarcas(S.marcas, t);
  const L = S.clic, V = O.vista; O.clic.forEach((m, i) => { m.visible = false; if (!V || S.ui.a < .5) return; const f = lim(L.f * 1.3 - i * .3), d = 30 + f * 230; poner(m, V.px(L.x), V.py(L.y), 1); m.scale.set(d, d, 1); m.material.opacity = (1 - f) * .95; m.visible = f > 0 && f < 1; });
}

function musica({ tramo, feliz, tenso }) {
  tramo(1.5, 10.8, .25, tenso, .1, [0, 2, 1, 2, 0, 3, 1, 2]); tramo(11.4, 21.3, .1875, tenso, .12, [0, 0, 2, 0, 1, 0, 3, 2]); tramo(22.2, 38.4, .25, feliz, .14, [0, 2, 3, 2, 1, 2, 3, 1]); tramo(38.6, 45.9, .25, feliz, .15, [0, 1, 2, 1, 3, 1, 2, 1]);
  tramo(47.6, 69.6, .25, feliz, .13, [0, 2, 3, 2, 1, 2, 3, 2]); tramo(70.6, 85.9, .25, feliz, .19, [0, 2, 1, 2, 3, 2, 1, 2]); tramo(86, 91.3, .2, feliz, .26, [0, 1, 2, 3, 2, 3, 1, 2]);
}

function efectos({ brillo, boing, clic, barrido, nota, ruido, rnd }) {
  const hoja = (t, v = .3) => { for (let i = 0; i < 4; i++) ruido(t + i * .03 + rnd(i + t) * .02, .04, v * (.5 + rnd(i * 3 + t)), 2000 + rnd(i * 7 + t) * 3000); };
  const ding = (t, v = .2) => [[2093, 1.9, 1], [4186, 1.1, .4], [5588, .7, .22]].forEach(([f, d, k]) => nota(t, f, d, v * k));
  const fanfarria = (t, v = .12) => [[0, 523], [.14, 659], [.28, 784], [.46, 1047], [.46, 784], [.46, 659]].forEach(([d, f]) => { nota(t + d, f, d < .4 ? .16 : .9, v, 'triangle'); nota(t + d, f, d < .4 ? .14 : .6, v * .3, 'square'); });
  const confeti = t => { ruido(t, .09, .6, 1200); for (let i = 0; i < 12; i++) nota(t + .05 + rnd(i + t) * .7, 1600 + rnd(i * 3 + t) * 2400, .12, .035, 'sine'); };
  for (let i = 0; i < 24; i++) nota(.4 + i * .025, i % 2 ? 1250 : 1010, .06, .1, 'square'); boing(.5); ruido(1, .05, .5, 1400); boing(3.4); boing(8.1); ruido(10.95, .05, .5, 1100);
  for (let i = 0; i < 3; i++) nota(11.3 + i * .12, 420 + i * 160, .16, .1, 'sine', 700 + i * 200); for (let i = 0; i < 4; i++) nota(11.7 + i * .16, 1047 / 1.122 ** i, .5, .05, 'triangle');          // recuerdo
  for (let i = 0; i < 45; i++) if (i % 8 !== 7) { ruido(12 + i * .2, .02, .28, 2600); nota(12 + i * .2, 1300 + rnd(i) * 500, .04, .018, 'square'); } for (let i = 0; i < 9; i++) hoja(12.2 + i, .2);
  ruido(21.45, .06, .6, 1500); nota(21.45, 900, .12, .16, 'sine', 260); ding(21.65); boing(21.7, .2); brillo(21.8, .12); boing(23.4);
  for (let i = 0; i < 5; i++) ruido(25.35 + i * .13, .05, .55, 340); barrido(25.95, .35, .4); boing(26.15); boing(29.9); boing(31.3);
  boing(38.7); boing(41.4); brillo(40.6, .08); nota(45.8, 120, 1.4, .16, 'sawtooth', 900); brillo(46.8, .12);
  nota(49.3, 880, .25, .09, 'triangle', 1175); nota(50.2, 1047, .25, .07, 'triangle'); nota(52.4, 880, .25, .09, 'triangle', 1175); nota(53.4, 988, .25, .09, 'triangle'); nota(54.5, 1319, .16, .11, 'triangle'); nota(54.64, 1760, .45, .11, 'triangle');
  nota(58, 880, .25, .09, 'triangle', 1175); clic(58.9); nota(59.4, 660, .22, .08, 'triangle', 1100); nota(60, 880, .25, .08, 'triangle'); nota(61.2, 988, .2, .08, 'triangle'); clic(61.6); nota(62.05, 660, .22, .08, 'triangle', 1100); nota(64.3, 1047, .18, .12, 'triangle'); nota(64.45, 1568, .5, .12, 'triangle'); brillo(64.5, .07);
  boing(69.95, .22); nota(70.3, 1047, .18, .13, 'triangle'); nota(70.45, 1568, .5, .14, 'triangle'); brillo(70.4, .12); boing(71.7);
  confeti(74.2); fanfarria(74.3, .07); nota(75.5, 1500, .3, .07, 'sine', 500); nota(75.78, 240, .2, .2, 'sine', 120); boing(76.4); ruido(78.3, .06, .95, 1900); nota(78.3, 220, .14, .22, 'triangle', 120); brillo(78.35, .12); confeti(78.4);
  boing(79.1); boing(82.6); confeti(82.2); brillo(86.1, .1); confeti(86.1); fanfarria(86.25, .1); boing(86.3, .2); brillo(87.05, .1); confeti(88.6); brillo(89.6, .08);
}

export default { config, dialogos, poses, estado, construir, coreografia, dibujar, musica, efectos };
