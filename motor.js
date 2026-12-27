/* ROOMDESK ACADEMY: motor
   ------------------------------------------------------------------
   Todo lo que comparten los episodios: escena 2.5D, personajes, subtítulos,
   calendario, audio, controles y grabación. Lo propio de cada capítulo
   (tiempos, textos, coreografía) está en episodio01.js, episodio02.js...

   Regla de oro: todo depende solo del segundo t. Por eso puedes saltar a
   cualquier punto y siempre se ve igual, y la grabación sale idéntica.

   Coordenadas: píxeles del cuadro 1080x1920, con (0,0) arriba a la izquierda. */
import * as THREE from 'three';
import gsap from 'gsap';

/* ================= 1. EPISODIO =================
   El número sale de <html data-episodio="2">. Cada episodio exporta:
     config, dialogos, poses, estado, construir(kit), coreografia(kit), dibujar(kit, t), musica(kit), efectos(kit) */
const EP = (await import(`./episodio0${document.documentElement.dataset.episodio || 1}.js`)).default;
const CONFIG = EP.config, PISTA_POSES = EP.poses;
const DIALOGOS = EP.dialogos.map(([ini, fin, quien, texto, mp3]) => ({ ini, fin, quien, texto, mp3 }));

/* ================= 2. PERSONAJES ================= */
const PERSONAJES = { // color del subtítulo y tono del balbuceo (Hz)
  'YETI':           { color: '#8fdcff', tono: 430 },
  'NARRADOR':       { color: '#ffd35c', tono: 175 },
  'COMPAÑERO':      { color: '#a9b8ff', tono: 235 },
  'HUÉSPED (Tel.)': { color: '#ffb08a', tono: 300 },
  'HUÉSPED':        { color: '#ffb08a', tono: 210 },
  'HUÉSPED 1':      { color: '#ff9fcb', tono: 350 },
  'HUÉSPED 2':      { color: '#ffb08a', tono: 210 },
  'OTRO HUÉSPED':   { color: '#ff9fcb', tono: 350 },
  'GERENTE (Tel.)': { color: '#ffb08a', tono: 160 },
};

/* ================= 3. POSES DEL YETI =================
   Archivos de /assets/yeti/, lienzo 1200x1080 con los pies en (600,1040).
   ojos: [x, y, radio] para parpadeo y estrellas. boca: [x, y, ancho, alto] para mover los labios. */
const POSES = {
  timido:     { ojos: [[472, 294, 62], [732, 294, 62]], boca: [604, 359, 176, 84] },
  pensando:   { ojos: [[468, 283, 62], [722, 284, 62]], boca: [622, 357, 64, 46] },
  saluda:     { ojos: [[494, 305, 32], [712, 304, 32]], boca: [604, 370, 116, 50] },
  calma:      { boca: [602, 317, 92, 56] },
  baila:      { ojos: [[486, 307, 62], [728, 307, 62]], boca: [631, 396, 86, 104] },
  nervioso:   { ojos: [[479, 339, 52], [729, 339, 52]], boca: [603, 417, 196, 92] },
  guino:      { boca: [614, 398, 118, 78] },
  panico:     { ojos: [[483, 395, 48], [699, 394, 48]], boca: [605, 512, 0, 0] },
  feliz:      { boca: [602, 364, 92, 48] },
  confundido: { ojos: [[462, 355, 62], [708, 350, 62]], boca: [590, 425, 128, 50] },
  agotado:    { boca: [601, 381, 172, 34] },
  risa:       {},
};
/* ================= 4. UTILIDADES Y CARGA ================= */
const W = 1080, H = 1920, TAU = Math.PI * 2;
const $ = id => document.getElementById(id);
const X = x => x - W / 2, Y = y => H / 2 - y;            // píxel del cuadro -> mundo
const lim = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mezcla = (a, b, k) => a + (b - a) * k;
const suave = (a, b, v) => { v = lim((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const frac = v => v - Math.floor(v);
const rnd = n => frac(Math.sin(n * 127.1 + 311.7) * 43758.5453); // aleatorio fijo: misma semilla, mismo valor
const ventana = (t, a, b, r = .25) => suave(a, a + r, t) * (1 - suave(b - r, b, t));

const cargador = new THREE.TextureLoader();
function preparar(tex) {
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4; tex.needsUpdate = true; return tex;
}
function lienzo(w, h, pinta) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; pinta(c.getContext('2d'), w, h); return c;
}
const texLienzo = (w, h, pinta) => preparar(new THREE.CanvasTexture(lienzo(w, h, pinta)));
const faltantes = [];
/** Carga una textura. Si falta: usa `respaldo`, o dibuja un placeholder con el nombre del archivo. */
async function cargar(ruta, w = 800, h = 800, respaldo) {
  try { return preparar(await cargador.loadAsync('./assets/' + ruta)); }
  catch {
    if (respaldo !== undefined) return respaldo;
    faltantes.push(ruta);
    return texLienzo(w, h, c => {
      c.fillStyle = '#2a3550'; c.fillRect(0, 0, w, h);
      c.setLineDash([26, 18]); c.lineWidth = 8; c.strokeStyle = '#ffc94d'; c.strokeRect(12, 12, w - 24, h - 24);
      c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = `900 ${w / 16}px Nunito, sans-serif`;
      c.fillText('Falta el asset', w / 2, h / 2 - w / 24); c.fillText(ruta, w / 2, h / 2 + w / 24);
    });
  }
}

const geo = new THREE.PlaneGeometry(1, 1);
/** Plano con textura. `orden` decide quién tapa a quién (no se usa depth test). */
function plano(tex, w, h, orden, extra = {}) {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthTest: false, depthWrite: false, ...extra }));
  m.scale.set(w, h, 1); m.renderOrder = orden; m.userData = { w, h }; return m;
}
const poner = (m, x, y, k = 1, rot = 0) => {
  m.position.x = X(x); m.position.y = Y(y); m.rotation.z = rot;
  m.scale.set(m.userData.w * k, m.userData.h * k, 1); m.visible = k > .001;
};
function rectRedondo(c, x, y, w, h, r) { c.beginPath(); c.roundRect(x, y, w, h, r); }

/** Herramientas que recibe cada episodio */
const kit = () => ({ THREE, tl, POSES, S, O, T, CONFIG, X, Y, W, H, lim, mezcla, suave, frac, rnd, ventana, plano, capa, mundo, hud, poner, cargar, lienzo, texLienzo, texTexto, texEstrella, rectRedondo, FUENTE, FUENTE_T, habla });

/* ================= 5. MUNDO 3D ================= */
const renderer = new THREE.WebGLRenderer({ canvas: $('lienzo'), antialias: true, preserveDrawingBuffer: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.setPixelRatio(1); renderer.setSize(W, H, false); renderer.autoClear = false;
const mundo = new THREE.Scene(), hud = new THREE.Scene();
mundo.background = new THREE.Color('#d9effb');
const FOV = 40, DIST = H / 2 / Math.tan(FOV * Math.PI / 360);   // a esta distancia, z=0 mide 1080x1920 exactos
const camara = new THREE.PerspectiveCamera(FOV, W / H, 10, 9000);
const camHud = new THREE.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, -10, 10);

const S = { // estado animado: GSAP solo toca estos números
  cam: { x: 540, y: 960, zoom: 1, sacudida: 0 },
  yeti: { x: 540, y: 1370, k: .92, sx: 1, sy: 1, rot: 0, salto: 0, temblor: 0, balanceo: 1, frenesi: 0, giro: 1, frente: 0, estrellas: 0 },
  vet: { x: 1500, y: 1400, k: .46, sy: 1, rot: 0, salto: 0, paso: 0, brazo: 0, senala: 0, feliz: 0, anda: 0 },
  monitor: { x: 150, k: .62, luz: 0, ui: 0 }, taza: { x: 745, k: .62 }, tel: { x: 925, k: .66, vibra: 0, oido: 0 },
  pila: { k: 0 }, planta: { k: 0 },
  sudor: 0, papeles: 0, destellos: 1, vapor: 1, calor: 1, frio: 0, lineas: 0,
  ohhh: { k: 0 },
  chip: 0, destello: 0, marca: { k: 0, a: 0 }, titulo: { k: 0, sub: 0 },
  velo: 0, ui: { a: 0, x: 540, y: 800, w: 1000, h: 625, cx: .5, cy: .5, zoom: 1 },
  cursor: { x: .5, y: .75, a: 0, k: 1 }, marco: 0, onda: 0, tip: 0, form: 0,
};

for (const [k, v] of Object.entries(EP.estado ?? {})) S[k] = typeof v === 'object' ? { ...S[k], ...v } : v;   // lo que el episodio agrega o cambia

let T = {};        // texturas
let O = {};        // objetos
const FUENTE_T = '"Lilita One", "Arial Black", sans-serif', FUENTE = 'Nunito, "Arial Black", sans-serif';

function texTexto(texto, px, relleno, borde, w, h) { // letrero manga con doble contorno
  return texLienzo(w, h, c => {
    c.font = `${px}px ${FUENTE_T}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.lineWidth = px * .3; c.strokeStyle = '#fff'; c.strokeText(texto, w / 2, h / 2);
    c.lineWidth = px * .17; c.strokeStyle = borde; c.strokeText(texto, w / 2, h / 2);
    const g = c.createLinearGradient(0, h / 2 - px / 2, 0, h / 2 + px / 2);
    relleno.forEach((k, i) => g.addColorStop(i / (relleno.length - 1), k));
    c.fillStyle = g; c.fillText(texto, w / 2, h / 2);
  });
}

function crearParticulas(n, orden, { vert, frag, uniforms = {}, blending = THREE.NormalBlending }) {
  const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) a[i] = rnd(i + orden * 991);
  g.setAttribute('position', new THREE.BufferAttribute(a, 3));  // semilla 0..1; la posición real sale en el shader
  const p = new THREE.Points(g, new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, a: { value: 1 }, ...uniforms }, vertexShader: vert, fragmentShader: frag,
    transparent: true, depthTest: false, depthWrite: false, blending,
  }));
  p.frustumCulled = false; p.renderOrder = orden; return p;
}

async function construirMundo() {
  // --- Texturas principales (las 4 del guion)
  [T.yeti, T.vet, T.lobby, T.ui] = await Promise.all([
    cargar('yeti.png', 1200, 1080), cargar('companero.png', 1400, 1700), cargar(CONFIG.fondo, 1480, 2630), cargar(CONFIG.captura ?? 'roomdesk_ui.png', 1920, 1200)]);
  // --- Poses, partes y objetos (si falta alguno se usa el principal o un placeholder)
  const partes = CONFIG.companeroPorPartes;
  const [poses, cuerpo, aleta, form, ext, most, taza, telB, telA, mon, monP, pila, planta] = await Promise.all([
    Promise.all(Object.keys(POSES).map(async p => [p, await cargar(`yeti/${p}.png`, 0, 0, T.yeti)])),
    partes ? cargar('companero_cuerpo.png', 0, 0, T.vet) : T.vet,
    partes ? cargar('companero_brazo.png', 0, 0, null) : null,
    cargar('roomdesk_form.png', 1000, 1066),
    cargar('props/exterior.png', 1500, 1200), cargar('props/mostrador.png', 1600, 1100), cargar('props/taza.png', 300, 236),
    cargar('props/telefono_base.png', 380, 256), cargar('props/telefono_auricular.png', 360, 112), cargar('props/monitor.png', 520, 470),
    cargar('props/monitor_pantalla.png', 448, 290), cargar('props/papeles.png', 300, 250), cargar('props/planta.png', 300, 320)]);
  T.poses = Object.fromEntries(poses); T.form = form;

  // --- Capas de fondo, de atrás hacia adelante
  O.ext = plano(ext, 1980, 1584, 0); O.ext.position.set(0, 420, -900); mundo.add(O.ext);
  const LW = 1480, LH = 2630, LZ = -420;
  O.lobby = plano(T.lobby, LW, LH, 2); O.lobby.position.z = LZ; mundo.add(O.lobby);
  // ¿El fondo trae vidrios transparentes? Entonces la nieve va detrás; si no, va encima y recortada al ventanal.
  const v = CONFIG.ventanal, img = T.lobby.image;
  const px = lienzo(1, 1, c => c.drawImage(img, (v.x0 + .06) * img.width, (v.y0 + .06) * img.height, 1, 1, 0, 0, 1, 1))
    .getContext('2d').getImageData(0, 0, 1, 1).data;
  const vidrioAbierto = px[3] < 128;
  const rect = new THREE.Vector4((v.x0 - .5) * LW, (.5 - v.y1) * LH, (v.x1 - .5) * LW, (.5 - v.y0) * LH);
  O.nieve = crearParticulas(260, vidrioAbierto ? 1 : 3, {
    uniforms: { r: { value: rect } },
    vert: `uniform float t; uniform vec4 r; varying float v; varying vec2 p;
      void main(){ vec3 s=position; float vel=.045+.05*s.z; float y=fract(s.y-t*vel);
        p=vec2(mix(r.x-60.,r.z+60.,s.x)+sin(t*.8+s.z*40.)*26., mix(r.y-40.,r.w+40.,y));
        v=.55+.45*s.z; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,-470.,1.); gl_PointSize=7.+13.*s.z; }`,
    frag: `uniform vec4 r; varying float v; varying vec2 p;
      void main(){ if(p.x<r.x||p.x>r.z||p.y<r.y||p.y>r.w) discard; float d=length(gl_PointCoord-.5);
        gl_FragColor=vec4(1.,1.,1.,smoothstep(.5,.2,d)*v); }`,
  });
  mundo.add(O.nieve);
  O.luz = plano(texLienzo(256, 512, (c, w, h) => { // rayos de sol matutino
    c.filter = 'blur(8px)';
    for (const [x, a] of [[40, .5], [105, .8], [170, .45]]) {
      const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, `rgba(255,232,160,${a})`); g.addColorStop(1, 'rgba(255,232,160,0)');
      c.fillStyle = g; c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 34, 0); c.lineTo(x + 70, h); c.lineTo(x - 30, h); c.fill();
    }
  }), 1300, 1500, 4, { blending: THREE.AdditiveBlending });
  O.luz.position.set(-80, 260, -300); O.luz.rotation.z = -.32; mundo.add(O.luz);

  // --- Mostrador y objetos
  O.most = plano(most, 1600, 1100, 30); O.most.position.set(0, Y(1185 + 550), 120); mundo.add(O.most);
  const obj = (tex, w, h, orden) => { const m = plano(tex, w, h, orden); m.position.z = 125; mundo.add(m); return m; };
  O.planta = obj(planta, 300, 320, 31); O.pila = obj(pila, 300, 250, 31);
  O.telB = obj(telB, 380, 256, 31); O.telA = obj(telA, 360, 112, 32);
  O.halo = obj(texLienzo(256, 256, c => {
    const g = c.createRadialGradient(128, 128, 20, 128, 128, 128); g.addColorStop(0, 'rgba(70,215,255,.95)'); g.addColorStop(1, 'rgba(70,215,255,0)');
    c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  }), 900, 760, 31);
  O.halo.material.blending = THREE.AdditiveBlending;
  O.mon = obj(mon, 520, 470, 32); O.pant = obj(monP, 448, 290, 33); O.pantUI = obj(T.ui, 448, 290, 34);
  O.taza = obj(taza, 300, 236, 35);
  O.vapor = crearParticulas(26, 37, {
    uniforms: { o: { value: new THREE.Vector3() }, k: { value: 1 } },
    vert: `uniform float t,k; uniform vec3 o; varying float v;
      void main(){ float f=fract(position.y+t*(.16+.08*position.z)); v=sin(f*3.1416);
        vec3 p=o+vec3((position.x-.5)*80.+sin(t*1.6+position.z*12.+f*5.)*22.*f, f*190., 0.)*vec3(k,k,1.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); gl_PointSize=(26.+60.*f)*k; }`,
    frag: `uniform float a; varying float v; void main(){ float d=length(gl_PointCoord-.5); gl_FragColor=vec4(1.,.99,.96,smoothstep(.5,0.,d)*v*.34*a); }`,
  });
  mundo.add(O.vapor);

  construirYeti(); construirCompanero(cuerpo, aleta); construirEfectos();
}

/* Parches: párpados y bocas que se pegan encima de la ilustración */
const CARA_YETI = '#b9d3ec', CAFE = '#3a2320';
const texBoca = () => texLienzo(160, 160, c => {
  c.beginPath(); c.ellipse(80, 80, 66, 70, 0, 0, TAU); c.fillStyle = CAFE; c.fill(); c.save(); c.clip();
  c.fillStyle = '#dc6a5e'; c.beginPath(); c.ellipse(84, 132, 46, 42, 0, 0, TAU); c.fill(); c.restore();
});
const texParche = color => texLienzo(128, 128, c => { // borde difuminado para que no se note la costura
  const g = c.createRadialGradient(64, 64, 44, 64, 64, 64); g.addColorStop(0, color); g.addColorStop(1, color + '00'); c.fillStyle = g; c.fillRect(0, 0, 128, 128);
});
const texArco = (dir, grosor = 13, color = CAFE) => texLienzo(128, 128, c => { // dir 1 = ojo cerrado, -1 = ojo feliz
  c.lineWidth = grosor; c.lineCap = 'round'; c.strokeStyle = color; c.beginPath();
  c.moveTo(18, 64 - dir * 14); c.quadraticCurveTo(64, 64 + dir * 44, 110, 64 - dir * 14); c.stroke();
});
const texEstrella = (color, borde) => texLienzo(128, 128, c => {
  c.translate(64, 64); c.beginPath();
  for (let i = 0; i < 8; i++) { const r = i % 2 ? 15 : 56, a = i * TAU / 8; c.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
  c.closePath(); c.lineJoin = 'round'; if (borde) { c.lineWidth = 12; c.strokeStyle = borde; c.stroke(); } c.fillStyle = color; c.fill();
});

function construirYeti() {
  const g = O.yeti = new THREE.Group(); mundo.add(g);
  const en = (m, x, y, z = 0) => { m.position.set(x - 600, 1040 - y, z); g.add(m); return m; }; // píxel de la pose -> grupo (pies = 0,0)
  O.yCuerpo = en(plano(T.poses.saluda, 1200, 1080, 20), 600, 540);
  O.yParO = [0, 1].map(() => en(plano(texParche(CARA_YETI), 1, 1, 21), 0, 0));
  O.yOjo = [0, 1].map(() => en(plano(texArco(1), 1, 1, 22), 0, 0));
  O.yParB = en(plano(texParche(CARA_YETI), 1, 1, 21), 0, 0);
  O.yBoca = en(plano(texBoca(), 1, 1, 22), 0, 0);
  O.yEst = [0, 1].map(() => en(plano(texEstrella('#ffd84a', '#b8741a'), 1, 1, 23), 0, 0));
}
/* Compañero pingüino: lienzo 1400x1700, patas en (700,1640) */
function construirCompanero(cuerpo, aleta) {
  const g = O.vet = new THREE.Group(); mundo.add(g);
  const en = (m, x, y) => { m.position.set(x - 700, 1640 - y, 0); g.add(m); return m; };
  O.vCuerpo = en(plano(cuerpo, 1400, 1700, 11), 700, 850);
  if (aleta) { // la aleta gira sobre el hombro (346,892)
    const h = O.vHombro = new THREE.Group(); h.position.set(346 - 700, 1640 - 892, 0); g.add(h);
    O.vAleta = plano(aleta, 1400, 1700, 14); O.vAleta.position.set(700 - 346, 892 - 850, 0); h.add(O.vAleta);
  }
  const blanco = texLienzo(128, 128, c => { c.fillStyle = '#fff'; c.beginPath(); c.ellipse(64, 64, 63, 63, 0, 0, TAU); c.fill(); });
  O.vOjos = [492, 906].map(x => ({
    piel: en(plano(blanco, 146, 158, 12), x, 540),
    cerrado: en(plano(texArco(1, 13, '#0a0a0a'), 138, 120, 13), x, 548),
    feliz: en(plano(texArco(-1, 13, '#0a0a0a'), 142, 128, 13), x, 548),
  }));
  O.vPico = en(plano(texLienzo(200, 200, c => { // parte de abajo del pico, con la boca abierta
    const f = (a, b, w) => { c.beginPath(); c.moveTo(100 - a, 12); c.quadraticCurveTo(100 - a, b, 100, b); c.quadraticCurveTo(100 + a, b, 100 + a, 12); c.closePath(); if (w) { c.lineWidth = w; c.lineJoin = 'round'; c.strokeStyle = '#060606'; c.stroke(); } };
    f(74, 178, 18); c.fillStyle = '#fdb24a'; c.fill(); f(52, 146); c.fillStyle = '#7c2230'; c.fill(); c.save(); c.clip();
    c.fillStyle = '#ee7b78'; c.beginPath(); c.ellipse(100, 140, 40, 38, 0, 0, TAU); c.fill(); c.restore();
  }), 1, 1, 12), 700, 624);
  O.vPicoSup = en(plano(texLienzo(200, 110, c => { // parte de arriba: tapa el pico cerrado mientras habla
    c.beginPath(); c.moveTo(12, 52); c.quadraticCurveTo(14, 14, 100, 12); c.quadraticCurveTo(186, 14, 188, 52); c.quadraticCurveTo(170, 82, 100, 92); c.quadraticCurveTo(30, 82, 12, 52); c.closePath();
    c.lineJoin = 'round'; c.lineWidth = 17; c.strokeStyle = '#060606'; c.stroke(); c.fillStyle = '#fdb24a'; c.fill();
  }), 172, 95, 13), 700, 606);
  O.vPielB = en(plano(blanco, 190, 180, 11.5), 700, 626);
}

function construirEfectos() {
  // Gotas de sudor
  const gota = texLienzo(96, 128, c => {
    c.beginPath(); c.moveTo(48, 8); c.bezierCurveTo(60, 44, 86, 62, 86, 84); c.arc(48, 84, 38, 0, Math.PI); c.bezierCurveTo(10, 62, 36, 44, 48, 8); c.closePath();
    c.fillStyle = '#7fd0fb'; c.fill(); c.lineWidth = 7; c.strokeStyle = '#2c5b8c'; c.stroke();
    c.beginPath(); c.arc(34, 88, 12, 1.4, 3.4); c.strokeStyle = '#fff'; c.stroke();
  });
  O.gotas = Array.from({ length: 10 }, () => { const m = plano(gota, 40, 54, 25); mundo.add(m); return m; });
  // Destellos dorados
  const e = texEstrella('#ffd24a', '#fff3c4');
  O.dest = Array.from({ length: 26 }, (_, i) => { const m = plano(e, 1, 1, i % 3 ? 24 : 38); mundo.add(m); return m; });
  // Hojas de papel
  const hojas = ['#7f93b5', '#c98a6a', '#6f9f7c'].map((col, k) => texLienzo(180, 240, (c, w, h) => {
    c.fillStyle = k === 1 ? '#fff3b8' : '#fff'; c.fillRect(4, 4, w - 8, h - 8); c.lineWidth = 6; c.strokeStyle = '#4a352b'; c.strokeRect(4, 4, w - 8, h - 8);
    c.fillStyle = col; c.fillRect(24, 26, 74, 14); c.globalAlpha = .55; for (let i = 0; i < 6; i++) c.fillRect(24, 62 + i * 26, 60 + rnd(i + k * 9) * 72, 8);
  }));
  O.hojas = Array.from({ length: 44 }, (_, i) => {
    const m = plano(hojas[i % 3], 150, 200, i % 9 === 0 ? 40 : i % 5 === 1 ? 36 : 6, { side: THREE.DoubleSide }); mundo.add(m);
    m.userData.s = Array.from({ length: 9 }, (_, j) => rnd(i * 13 + j)); return m;
  });
  // Onomatopeyas
  O.ohhh = plano(texTexto('¡OHHH!', 170, ['#fff0a0', '#ffb02e'], '#5a2e12', 800, 300), 560, 210, 45); mundo.add(O.ohhh);
}

/* ================= 6. HUD ================= */
const capa = (tex, w, h, orden, extra) => { const m = plano(tex, w, h, orden, extra); hud.add(m); return m; };
function construirHUD() {
  const liso = color => capa(null, W, H, 0, { color });
  O.frio = liso('#31406e'); O.calor = liso('#ffb347'); O.calor.material.blending = THREE.AdditiveBlending; O.calor.renderOrder = 1;
  O.vineta = capa(texLienzo(270, 480, (c, w, h) => {
    const g = c.createRadialGradient(w / 2, h * .42, w * .5, w / 2, h * .45, h * .62); g.addColorStop(0, 'rgba(40,18,8,0)'); g.addColorStop(1, 'rgba(40,18,8,.5)'); c.fillStyle = g; c.fillRect(0, 0, w, h);
  }), W, H, 2);
  O.lineas = [0, 1, 2].map(k => capa(texLienzo(540, 960, (c, w, h) => { // líneas de impacto manga
    c.fillStyle = '#fff';
    for (let i = 0; i < 90; i++) {
      const a = TAU * (i + rnd(i + k * 200)) / 90, r = 300 + rnd(i * 3 + k * 77) * 190, g = .006 + rnd(i * 7 + k) * .016, cx = w / 2, cy = h * .42;
      c.beginPath(); c.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * 1.15); c.lineTo(cx + Math.cos(a - g) * 1200, cy + Math.sin(a - g) * 1200); c.lineTo(cx + Math.cos(a + g) * 1200, cy + Math.sin(a + g) * 1200); c.fill();
    }
  }), W, H, 3));
  // --- Calendario real en una tarjeta de esquinas redondeadas
  O.velo = liso('#081226'); O.velo.renderOrder = 10;
  O.sombra = capa(texLienzo(256, 256, c => { c.shadowColor = '#22d3ee'; c.shadowBlur = 34; c.fillStyle = '#22d3ee'; rectRedondo(c, 40, 40, 176, 176, 8); c.fill(); }), 1, 1, 11);
  O.ui = new THREE.Mesh(geo, new THREE.ShaderMaterial({
    transparent: true, depthTest: false, depthWrite: false,
    uniforms: { map: { value: T.ui }, vista: { value: new THREE.Vector4() }, tam: { value: new THREE.Vector2() }, a: { value: 0 } },
    vertexShader: `varying vec2 u; void main(){ u=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
    fragmentShader: `uniform sampler2D map; uniform vec4 vista; uniform vec2 tam; uniform float a; varying vec2 u;
      void main(){ vec2 q=abs(u-.5)*tam-tam*.5+26.; float d=length(max(q,0.))+min(max(q.x,q.y),0.)-26.;
        vec3 c=texture2D(map,vista.xy+(u-.5)*vista.zw).rgb; c=mix(c,vec3(.2,.75,.9),smoothstep(-7.,-5.,d));
        gl_FragColor=vec4(c,(1.-smoothstep(-1.,1.,d))*a);
        #include <colorspace_fragment>
      }`,
  }));
  O.ui.renderOrder = 12; hud.add(O.ui);
  O.marco = capa(texLienzo(512, 128, c => { c.shadowColor = '#ffd84a'; c.shadowBlur = 22; c.strokeStyle = '#ffe27a'; c.lineWidth = 9; for (let i = 0; i < 2; i++) { rectRedondo(c, 26, 26, 460, 76, 20); c.stroke(); } }), 1, 1, 13);
  O.onda = [0, 1].map(() => capa(texLienzo(256, 256, c => { c.lineWidth = 14; c.strokeStyle = '#6fe6ff'; c.beginPath(); c.arc(128, 128, 112, 0, TAU); c.stroke(); }), 1, 1, 13));
  O.tip = capa(texLienzo(460, 150, (c, w) => {
    c.font = `900 46px ${FUENTE}`; c.fillStyle = '#06b6d4'; rectRedondo(c, 10, 34, w - 20, 98, 24); c.fill(); c.beginPath(); c.moveTo(58, 38); c.lineTo(82, 6); c.lineTo(108, 38); c.fill();
    c.fillStyle = '#04222b'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('+ ' + (CONFIG.ui.tooltip ?? ''), w / 2, 85, w - 60);
  }), 400, 130, 14);
  O.cursor = capa(texLienzo(128, 160, c => {
    c.beginPath(); [[14, 10], [14, 122], [42, 98], [62, 146], [86, 136], [66, 90], [104, 88]].forEach(p => c.lineTo(...p)); c.closePath();
    c.lineJoin = 'round'; c.lineWidth = 12; c.strokeStyle = '#1b2436'; c.stroke(); c.fillStyle = '#fff'; c.fill();
  }), 88, 110, 15);
  // --- Formulario real que RoomDesk abre al tocar un día libre
  O.sombraF = liso('#050b14'); O.sombraF.renderOrder = 16; O.form = capa(T.form, 780, 780 * T.form.image.height / T.form.image.width, 17);
  // --- Títulos
  O.chip = capa(texLienzo(980, 210, (c, w, h) => {
    c.fillStyle = '#fffaf0'; c.strokeStyle = '#4a352b'; c.lineWidth = 8; rectRedondo(c, 8, 8, w - 16, h - 16, 40); c.fill(); c.stroke();
    c.textAlign = 'center'; c.fillStyle = '#2f86c4'; c.font = `54px ${FUENTE_T}`; c.fillText(`RoomDesk Academy, episodio ${CONFIG.numero}`, w / 2, 88, w - 80);
    c.fillStyle = '#4a352b'; c.font = `900 44px ${FUENTE}`; c.fillText(CONFIG.titulo, w / 2, 156, w - 80);
  }), 900, 193, 20);
  O.marca = capa(texLienzo(1000, 300, (c, w, h) => {
    c.font = `176px ${FUENTE_T}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#22d3ee'; c.shadowBlur = 50; c.fillStyle = '#fff'; for (let i = 0; i < 3; i++) c.fillText('ROOMDESK', w / 2, h / 2, w - 90);
  }), 1000, 300, 32);
  O.destello = liso('#c9f6ff'); O.destello.renderOrder = 31;
  O.tit1 = capa(texTexto('ROOMDESK', 210, ['#bfeaff', '#3f9fdc'], '#1f3350', 1100, 340), 960, 297, 22);
  O.tit2 = capa(texTexto('ACADEMY', 200, ['#ffe27a', '#f08c1e'], '#5a2e12', 1000, 320), 860, 275, 23);
  O.titS = capa(texLienzo(900, 140, (c, w, h) => {
    c.fillStyle = '#4a352b'; rectRedondo(c, 60, 14, w - 120, h - 28, 56); c.fill(); c.font = `900 60px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fffaf0'; c.fillText('Tu hotel, bajo control.', w / 2, h / 2 + 3);
  }), 820, 128, 21);
  // --- Subtítulos
  T.subC = lienzo(1000, 400, () => {}); T.sub = preparar(new THREE.CanvasTexture(T.subC));
  T.sub.generateMipmaps = false; T.sub.minFilter = THREE.LinearFilter;
  O.sub = capa(T.sub, 1000, 400, 40);
}

/* Parte cada diálogo en frases de hasta 3 renglones: tamaños parejos, prefiere cortar en puntuación
   y evita dejar colgada una palabra corta ("de un", "y"). Luego reparte el tiempo según el largo. */
for (const d of DIALOGOS) {
  const ps = d.texto.split(' '), n = Math.ceil(d.texto.length / 74), trozos = []; let ini = 0;
  for (let k = 1; k < n; k++) {
    const meta = d.texto.length * k / n; let ac = 0, mejor = ini, nota = Infinity;
    ps.forEach((p, i) => { ac += p.length + 1; if (i < ini) return;
      const v = Math.abs(ac - meta) + (/[.!?]$/.test(p) ? -16 : /,$/.test(p) ? -12 : p.length < 4 ? 30 : 0); if (v < nota) { nota = v; mejor = i; } });
    trozos.push(ps.slice(ini, mejor + 1)); ini = mejor + 1;
  }
  trozos.push(ps.slice(ini));
  d.palabras = d.texto.split(' ').length;
  d.habla = Math.min(d.fin - d.ini - .15, d.palabras / 2.9 + .3);   // segundos que mueve la boca (con mp3 se usa su duración)
  d.trozos = trozos;
}
function repartir(d) { // tiempos de cada frase y palabra
  const total = d.trozos.flat().reduce((s, p) => s + p.length + 2, 0); let ac = 0;
  d.frases = d.trozos.map(ps => ({ ini: d.ini + ac / total * d.habla, palabras: ps.map(p => { const t = d.ini + ac / total * d.habla; ac += p.length + 2; return { p, t }; }) }));
}
DIALOGOS.forEach(repartir);
const dialogoEn = t => DIALOGOS.findLast(d => t >= d.ini && t < d.fin);

let idioma = location.hash === '#en' ? 'en' : location.hash === '#es' ? 'es' : CONFIG.idioma;
let subClave = '', conSubtitulo = true;
function dibujarSubtitulo(t) {
  const d = dialogoEn(t); O.sub.visible = !!d && conSubtitulo; if (!d) return;
  const f = d.frases.findLast(f => t >= f.ini) ?? d.frases[0], i = idioma === 'es' ? f.palabras.findLastIndex(p => t >= p.t) : -1; // doblado: sin resaltar palabra por palabra, el audio va en otro idioma
  const pop = 1 - .12 * Math.exp(-(t - f.ini) * 14); poner(O.sub, 540, 1500, pop);
  const clave = d.ini + '|' + f.ini + '|' + i; if (clave === subClave) return; subClave = clave;
  const c = T.subC.getContext('2d'), w = 1000, col = PERSONAJES[d.quien].color;
  c.clearRect(0, 0, w, 400); c.textBaseline = 'middle'; c.textAlign = 'left'; c.font = `900 50px ${FUENTE}`;
  const esp = c.measureText(' ').width, reng = [[]]; let x = 0;
  f.palabras.forEach((p, k) => { const a = c.measureText(p.p).width; if (x + a > w - 110) { reng.push([]); x = 0; } reng.at(-1).push({ ...p, a, x, k }); x += a + esp; });
  const alto = reng.length * 62 + 74, y0 = 66;
  c.fillStyle = 'rgba(24,14,20,.84)'; rectRedondo(c, 10, y0, w - 20, alto, 36); c.fill(); c.lineWidth = 6; c.strokeStyle = col; c.stroke();
  reng.forEach((r, n) => { const u = r.at(-1), ox = (w - u.x - u.a) / 2; r.forEach(p => { c.fillStyle = p.k === i ? col : '#fff'; c.fillText(p.p, ox + p.x, y0 + 72 + n * 62); }); });
  // etiqueta con el nombre y la cara
  const cara = d.quien === 'YETI' ? [T.poses.saluda.image, 380, 190, 440] : d.quien === 'COMPAÑERO' ? [T.vet.image, 230, 70, 940] : null;
  c.font = `38px ${FUENTE_T}`; const an = c.measureText(d.quien).width, dx = cara ? 76 : 0;
  c.fillStyle = col; rectRedondo(c, 44, 28, an + 56 + dx, 68, 34); c.fill(); c.fillStyle = '#23151c'; c.fillText(d.quien, 72 + dx, 64);
  if (cara) { c.save(); c.beginPath(); c.arc(84, 56, 46, 0, TAU); c.fillStyle = '#e9f5ff'; c.fill(); c.lineWidth = 7; c.stroke(); c.clip(); c.drawImage(cara[0], cara[1], cara[2], cara[3], cara[3], 38, 10, 92, 92); c.restore(); }
  T.sub.needsUpdate = true;
}

/* ================= 7. COREOGRAFÍA (GSAP) =================
   Cada llamada es: a(objeto, segundo, duración, {valores}, curva). Mueve los números y listo. */
const tl = gsap.timeline({ paused: true });
function coreografia() {
  const a = (o, t, dur, v, ease = 'power2.inOut') => tl.to(o, { ...v, duration: Math.max(dur, .001), ease }, t);
  const pop = (o, t, v = { k: 1 }) => a(o, t, .55, v, 'back.out(2.6)');
  const ui = S.ui, u = CONFIG.ui, prop = T.ui.image.width / T.ui.image.height;
  ui.h = ui.w / prop;                                       // la tarjeta empieza con la proporción de tu captura
  const salto = (o, t, alto, dur = .5) => { a(o, t, dur * .45, { salto: alto }, 'power2.out'); a(o, t + dur * .45, dur * .55, { salto: 0 }, 'power2.in'); };
  const aplasta = (o, t, k = .84) => { a(o, t, .09, { sy: k }, 'power2.out'); a(o, t + .09, .5, { sy: 1 }, 'elastic.out(1.1,.4)'); };

  EP.coreografia({ ...kit(), a, pop, salto, aplasta, prop, u });
  tl.set({}, {}, CONFIG.duracion);
}

/* ================= 8. DIBUJAR EL SEGUNDO t ================= */
const habla = (quien, t) => { // 0 = boca cerrada, 1 = muy abierta
  const d = dialogoEn(t); if (!d || d.quien !== quien || t > d.ini + d.habla) return 0;
  return lim(.45 + .5 * Math.sin(t * 21) + .35 * Math.sin(t * 33.7 + 1));
};
const parpadea = (t, s) => frac((t + s) / 3.1) > .955;

function dibujar(t) {
  tl.time(t); 
  const { cam, yeti: y, vet: v } = S, tic = Math.floor(t * 30);

  // Cámara: acercar = mover en Z, así cada capa se desplaza distinto (paralaje)
  const sx = (rnd(tic) - .5) * 2 * cam.sacudida, sy = (rnd(tic + 500) - .5) * 2 * cam.sacudida;
  const deriva = Math.sin(t * .35) * 16;
  camara.position.set(X(cam.x) + sx + deriva, Y(cam.y) + sy, DIST / cam.zoom);
  camara.rotation.z = (rnd(tic + 900) - .5) * cam.sacudida * .0012;

  O.nieve.material.uniforms.t.value = t;
  O.luz.material.opacity = .34 * S.calor * (.85 + .15 * Math.sin(t * .9));

  // --- Yeti
  const [tp, pose] = PISTA_POSES.findLast(p => t >= p[0]), P = POSES[pose], hy = habla('YETI', t);
  const cambio = Math.exp(-(t - tp) * 9) * Math.sin((t - tp) * 26) * .1;                   // rebote al cambiar de pose
  const respira = Math.sin(t * 2.6) * .012, lip = hy * .028;
  const ky = y.k, ey = y.sy * (1 + respira + lip + cambio + y.salto * .0006), ex = y.sx * (2 - ey) * .5 + .5 * y.sx;
  const tem = (rnd(tic * 2) - .5) * 16 * y.temblor, fren = Math.sin(t * 11) * 95 * y.frenesi;
  O.yeti.position.set(X(y.x + tem + fren), Y(y.y) + y.salto + Math.abs(Math.sin(t * 11)) * 26 * y.frenesi, 0);
  O.yeti.scale.set(ky * ex * y.giro, ky * ey, 1);
  O.yeti.rotation.z = y.rot + Math.sin(t * 1.9) * .028 * y.balanceo * (1 - y.frenesi) * (y.rot ? .3 : 1) - Math.cos(t * 11) * .1 * y.frenesi;
  if (O.yCuerpo.material.map !== T.poses[pose]) O.yCuerpo.material.map = T.poses[pose];
  const local = (m, x, yy, w, h) => { m.position.x = x - 600; m.position.y = 1040 - yy; m.scale.set(w, h, 1); };
  const cierra = P.ojos && y.estrellas < .1 && parpadea(t, 0) && t - tp > .2;
  [0, 1].forEach(i => {
    const o = P.ojos?.[i]; O.yParO[i].visible = O.yOjo[i].visible = !!cierra; O.yEst[i].visible = !!o && y.estrellas > .02;
    if (!o) return;
    local(O.yParO[i], o[0], o[1], o[2] * 2.5, o[2] * 2.5); local(O.yOjo[i], o[0], o[1], o[2] * 1.7, o[2] * 1.5);
    const k = Math.max(o[2], 46) * 2.5 * y.estrellas * (1 + .12 * Math.sin(t * 14)); local(O.yEst[i], o[0], o[1], k, k); O.yEst[i].rotation.z = Math.sin(t * 5) * .2;
  });
  const abre = P.boca && P.boca[2] > 0 && hy > .18; O.yParB.visible = O.yBoca.visible = !!abre;
  if (abre) { const [bx, by, bw, bh] = P.boca; local(O.yParB, bx, by, bw * 1.3, bh * 1.5); local(O.yBoca, bx, by + 6, 66 + 12 * hy, 26 + 62 * hy); }
  const fr = y.frente > .5 ? 100 : 0; // en el cierre pasa delante del mostrador
  [[O.yCuerpo, 20], ...O.yParO.map(m => [m, 21]), [O.yParB, 21], ...O.yOjo.map(m => [m, 22]), [O.yBoca, 22], ...O.yEst.map(m => [m, 23])].forEach(([m, o]) => m.renderOrder = o + fr);

  // --- Compañero pingüino: camina balanceándose de lado a lado
  const hv = habla('COMPAÑERO', t), camina = v.anda;
  const e2 = v.sy * (1 + Math.sin(t * 2.1 + 1) * .011 + hv * .02 + v.salto * .0007);
  O.vet.visible = v.x < 1450;
  O.vet.position.set(X(v.x), Y(v.y) + v.salto + Math.abs(Math.sin(t * 9)) * 18 * camina, 0);
  O.vet.scale.set(v.k * (2 - e2), v.k * e2, 1); O.vet.rotation.z = v.rot + Math.sin(t * 1.4) * .014 + Math.sin(t * 9) * .09 * camina;
  if (O.vHombro) {
    O.vHombro.rotation.z = v.brazo + Math.sin(t * 2.1) * .03 + (v.senala ? Math.sin(t * 5) * .04 : 0) - Math.abs(Math.sin(t * 9)) * .25 * camina;
    O.vHombro.scale.y = 1 - .3 * v.senala;                                // escorzo: apunta un poco hacia la cámara
    O.vAleta.renderOrder = v.senala > .5 ? 36 : 14;                       // al señalar pasa por delante del monitor
  }
  const feliz = v.feliz > .5, pest = !feliz && parpadea(t, 1.3);
  O.vOjos.forEach(o => { o.piel.visible = feliz || pest; o.cerrado.visible = pest; o.feliz.visible = feliz; });
  O.vPielB.visible = O.vPico.visible = O.vPicoSup.visible = hv > .18;
  { const a = 34 + 74 * hv; O.vPico.scale.set(138, a, 1); O.vPico.position.y = 1640 - 622 - a / 2; O.vPicoSup.position.y = 1640 - 604 + 8 * hv; }

  // --- Objetos del mostrador
  const base = 1232, sobre = (m, x, k, rot = 0) => poner(m, x, base - m.userData.h * k / 2, k, rot);
  sobre(O.taza, S.taza.x, S.taza.k); sobre(O.pila, 330, S.pila.k); sobre(O.planta, 990, S.planta.k);
  const vt = S.tel.vibra * Math.sin(t * 90); sobre(O.telB, S.tel.x + vt * 5, S.tel.k, vt * .04);
  { // auricular: de la base a la oreja del Yeti
    const k = S.tel.k, o = S.tel.oido, dentroX = S.tel.x, dentroY = base - 256 * k + 34 * k - Math.abs(vt) * 26;
    poner(O.telA, mezcla(dentroX, y.x + 292 * ky / .92 + tem, o), mezcla(dentroY, y.y - 690 * ky - y.salto, o) - Math.sin(o * Math.PI) * 60, mezcla(k, .74, o), vt * .1 - 1.35 * o);
    O.telA.renderOrder = o > .5 ? 26 : 32; if (k < .01) O.telA.visible = false;
  }
  const mk = S.monitor.k; sobre(O.mon, S.monitor.x, mk);
  const py = base - 470 * mk + 181 * mk; poner(O.pant, S.monitor.x, py, mk); O.pant.material.opacity = lim(S.monitor.luz);
  poner(O.pantUI, S.monitor.x, py, mk); O.pantUI.visible &&= S.monitor.ui > .5;
  poner(O.halo, S.monitor.x, py, mk); O.halo.material.opacity = S.monitor.luz * (.5 + .12 * Math.sin(t * 3));
  O.vapor.visible = S.taza.k > .3; Object.assign(O.vapor.material.uniforms.a, { value: lim(S.taza.k * 2 - .6) }); O.vapor.material.uniforms.t.value = t;
  O.vapor.material.uniforms.k.value = S.taza.k / .62; O.vapor.material.uniforms.o.value.set(X(S.taza.x) - 10 * S.taza.k, Y(base - 190 * S.taza.k), 125);

  // --- Gotas de sudor: salen de la cabeza en arco
  const hx = y.x + fren, hyy = y.y - 930 * ky - y.salto;
  O.gotas.forEach((m, i) => {
    const f = frac(t * 1.25 + i * .37), lado = i % 2 ? 1 : -1, act = i / 10 < S.sudor ? 1 : 0, r = 190 + f * 190 + rnd(i) * 40;
    const ang = .25 + rnd(i + 40) * .75; m.visible = act > 0;
    poner(m, hx + lado * Math.cos(ang) * r * ky * 1.25, hyy + 180 - Math.sin(ang) * r * ky + f * f * 190, act * Math.sin(f * Math.PI) * 1.15 + .001, lado * (-.9 + f * .8));
  });

  // --- Destellos
  O.dest.forEach((m, i) => {
    const per = 1.5 + rnd(i) * 1.6, n = Math.floor(t / per + rnd(i + 7)), f = frac(t / per + rnd(i + 7)), s = i + n * 31;
    const k = Math.sin(f * Math.PI) * (26 + 56 * rnd(s + 3)) * lim(S.destellos * 1.7 - i / 26);
    m.visible = k > .5 && S.velo < .5; m.scale.set(k, k, 1); m.rotation.z = f * .9;
    const ang = rnd(s) * TAU, rr = 330 + rnd(s + 1) * 210; // alrededor del Yeti
    m.position.set(X(y.x + Math.cos(ang) * rr), Y(y.y - 520 * ky - Math.sin(ang) * rr * 1.15), 60); m.renderOrder = (i % 3 ? 24 : 38);
  });

  // --- Papeles: explosión y caída con giro 3D
  const tau = t - (CONFIG.papelesDesde ?? 0), hayP = S.papeles > .001 && tau >= 0;
  O.hojas.forEach((m, i) => {
    m.visible = hayP; if (!hayP) return; const s = m.userData.s, imp = 1 - Math.exp(-tau * 3.2), ang = s[0] * TAU;
    let px = 540 + Math.cos(ang) * (200 + s[1] * 620) * imp + Math.sin(tau * (1 + s[2]) + s[3] * 9) * 70;
    let yy = 1100 - (500 + s[4] * 900) * imp + tau * (70 + s[5] * 90) + Math.sin(tau * 2.3 + s[6] * 9) * 34;
    yy = ((yy + 250) % 2300 + 2300) % 2300 - 250;                                     // al salir por abajo vuelve por arriba
    const q = S.papeles, gir = (1 - q) * 9; px = mezcla(540, px, q); yy = mezcla(960, yy, q);
    const cerca = m.renderOrder === 40 ? 420 : m.renderOrder === 36 ? 160 : -260;
    m.position.set(X(px), Y(yy), cerca);
    m.rotation.set(tau * (1.1 + s[7] * 2.4) + s[1] * 6, tau * (.9 + s[8] * 2) + s[2] * 6, tau * (s[3] - .5) * 2 + s[4] * 6 + gir);
    const k = Math.min(1, tau * 5) * q; m.scale.set(150 * k, 200 * k, 1);
    m.material.color.setScalar(.72 + .28 * Math.abs(Math.cos(m.rotation.x) * Math.cos(m.rotation.y))); // sombreado según el giro
  });

  // --- Onomatopeyas
  poner(O.ohhh, 610, 600 - Math.abs(Math.sin(t * 6)) * 16, S.ohhh.k, .1);
  O.ohhh.position.z = 60;

  // --- HUD
  const op = (m, a) => { m.material.opacity = lim(a); m.visible = a > .003; };
  op(O.frio, S.frio); op(O.calor, S.calor * .055); op(O.velo, S.velo); op(O.destello, S.destello);
  const L = Math.floor(t * 14) % 3; O.lineas.forEach((m, i) => op(m, i === L ? S.lineas * .85 : 0));
  poner(O.chip, 540, 235, S.chip); poner(O.marca, 540, 900, .001 + S.marca.k); op(O.marca, S.marca.a);
  { const k = S.titulo.k; poner(O.tit1, 540, 205, k * .88, .03); poner(O.tit2, 540, 368, lim(k * 1.15 - .15, 0, 2) * .88, -.02); poner(O.titS, 540, 508, S.titulo.sub * .9); }
  dibujarCalendario(t); EP.dibujar?.(kit(), t); dibujarSubtitulo(t);

  renderer.clear(); renderer.render(mundo, camara); renderer.render(hud, camHud);
}

function dibujarCalendario(t) {
  const c = S.ui, im = T.ui.image, prop = im.width / im.height, vis = c.a > .003;
  [O.ui, O.sombra, O.marco, O.tip, O.cursor, O.form, O.sombraF, ...O.onda].forEach(m => m.visible = vis); if (!vis) return;
  const z = Math.max(c.zoom, c.h / c.w * prop), vw = 1 / z, vh = c.h / c.w * prop / z;       // la vista nunca se sale de la captura
  const cx = lim(c.cx, vw / 2, 1 - vw / 2), cy = lim(c.cy, vh / 2, 1 - vh / 2);
  O.ui.position.set(X(c.x), Y(c.y), 0); O.ui.scale.set(c.w, c.h, 1);
  const u = O.ui.material.uniforms; u.vista.value.set(cx, 1 - cy, vw, vh); u.tam.value.set(c.w, c.h); u.a.value = c.a;
  O.sombra.position.set(X(c.x), Y(c.y), 0); O.sombra.scale.set(c.w * 256 / 176, c.h * 256 / 176, 1); O.sombra.material.opacity = .3 * c.a;
  const px = f => c.x + (f - cx) / vw * c.w, py = f => c.y + (f - cy) / vh * c.h;             // fracción de la captura -> pantalla
  O.vista = { px, py, vw, vh, w: c.w, h: c.h, a: c.a };                                      // para que el episodio pegue marcas encima
  if (!CONFIG.ui.reserva) return void ([O.marco, O.tip, O.form, O.sombraF, ...O.onda].forEach(m => m.visible = false), dibujarCursor(px, py));
  const R = CONFIG.ui.reserva, k = S.marco * (1 + .015 * Math.sin(t * 7)), rw = R.w / vw * c.w + 16, rh = R.h / vh * c.h + 16;
  O.marco.visible = S.marco > .01; O.marco.position.set(X(px(R.x + R.w / 2)), Y(py(R.y + R.h / 2)), 0); O.marco.scale.set(rw * 512 / 460 * k, rh * 128 / 76 * k, 1);
  const D = CONFIG.ui.diaLibre;
  O.onda.forEach((m, i) => { const f = lim(S.onda * 1.3 - i * .3), d = 30 + f * 210; poner(m, px(D.x), py(D.y), 1); m.scale.set(d, d, 1); m.material.opacity = (1 - f) * .95; m.visible = f > 0 && f < 1; });
  poner(O.tip, px(D.x) + 150, py(D.y) + 130, S.tip); O.tip.visible = S.tip > .01;
  poner(O.form, c.x, c.y, S.form); O.sombraF.visible = O.form.visible = S.form > .01; O.sombraF.material.opacity = .55 * lim(S.form);
  dibujarCursor(px, py);
}
function dibujarCursor(px, py) {
  const K = S.cursor; poner(O.cursor, px(K.x) + 34 * K.k, py(K.y) + 46 * K.k, K.k); O.cursor.material.opacity = K.a; O.cursor.visible = K.a > .01;
}

/* ================= 9. AUDIO =================
   Voces: /audio/01_yeti.mp3 ... 22_narrador.mp3. Música: /audio/musica.mp3 (92 s).
   Lo que no exista se sintetiza en dos pistas de 92 s ya sincronizadas. */
const audio = { ctx: null, voces: {}, musica: null, efectos: null, vivos: [], listo: null };
/** Se llama dentro de un clic (los navegadores no dejan crear sonido antes). */
function iniciarAudio() {
  if (audio.ctx) return audio.listo;
  const A = CONFIG.audio, ctx = audio.ctx = new (window.AudioContext || window.webkitAudioContext)();
  const canal = v => { const g = ctx.createGain(); g.gain.value = v; g.connect(audio.mezcla); return g; };
  audio.mezcla = ctx.createDynamicsCompressor(); audio.mezcla.connect(ctx.destination);
  audio.gM = canal(A.volMusica); audio.gV = canal(A.volVoces); audio.gE = canal(A.volEfectos);
  return audio.listo ??= prepararPistas();
}
/** Descarga los mp3 y sintetiza lo que falte. Corre en segundo plano al abrir, para que Play responda rápido. */
async function prepararPistas(lengua = idioma) {
  const A = CONFIG.audio, ctx = new OfflineAudioContext(1, 1, 44100);
  const mp3 = async n => { try { const r = await fetch(n); if (!r.ok) return null; return await ctx.decodeAudioData(await r.arrayBuffer()); } catch { return null; } };
  const [mus, ...voces] = await Promise.all([audio.musica ?? mp3(A.carpetas.es + A.musica), ...DIALOGOS.map(d => mp3(A.carpetas[lengua] + d.mp3))]);
  if (lengua !== idioma) return; // cambiaron de idioma mientras cargaba
  const largas = []; audio.voces = {};
  DIALOGOS.forEach((d, i) => { const b = voces[i]; d.habla = Math.min(d.fin - d.ini - .15, d.palabras / 2.9 + .3); repartir(d); if (!b) return;
    audio.voces[i] = b; d.habla = Math.min(b.duration, d.fin - d.ini); repartir(d); subClave = '';
    if (b.duration > d.fin - d.ini + .1) largas.push(`${d.mp3}: dura ${b.duration.toFixed(1)} s y tiene ${(d.fin - d.ini).toFixed(1)} s`);
  });
  if (largas.length) { console.warn('Voces más largas que su espacio (se enciman con la siguiente):\n' + largas.join('\n')); estado(`${$('estado').textContent} Voces que no caben en su tiempo: ${largas.map(l => l.split(':')[0]).join(', ')}. Detalle en la consola.`.trim()); }
  audio.musica = mus ?? sintetizar(pistaMusica); audio.efectos = sintetizar(pistaEfectos);
}
const FM = 44100;
/** Las pistas se calculan muestra a muestra: mucho más rápido que miles de osciladores en un teléfono. */
async function cambiarIdioma(nuevo) {
  if (nuevo === idioma || grabador) { $('sel-idioma').value = idioma; return; }
  const seguia = tocando; if (tocando) pausar(); idioma = nuevo; subClave = ''; estado('Cargando voces…');
  audio.listo = prepararPistas(nuevo); try { await audio.listo; } catch (e) { console.warn(e); }
  if (idioma !== nuevo) return; if ($('estado').textContent === 'Cargando voces…') estado(''); dibujar(t); if (seguia) tocar();
}
function sintetizar(pista) {
  const b = new AudioBuffer({ length: CONFIG.duracion * FM, numberOfChannels: 1, sampleRate: FM }); pista(b.getChannelData(0)); return b;
}
const ONDAS = { // recibe la fase en vueltas
  sine: p => Math.sin(p * TAU), triangle: p => 1 - 4 * Math.abs(frac(p + .25) - .5), square: p => frac(p) < .5 ? .7 : -.7, sawtooth: p => 1 - 2 * frac(p),
};
/** o = pista, t = segundo, f = Hz, f2 = Hz al final (opcional, para deslizar el tono) */
function nota(o, t, f, dur, vol, tipo = 'sine', f2 = f) {
  const onda = ONDAS[tipo], i0 = Math.round(t * FM), n = Math.round(dur * FM), at = .008 * FM, cae = (.0004 / vol) ** (1 / (n - at)), desl = (f2 / f) ** (1 / n);
  let env = vol, fase = 0; for (let i = 0; i < n && i0 + i < o.length; i++) { const e = i < at ? vol * i / at : (env *= cae); o[i0 + i] += onda(fase) * e; fase += f / FM; f *= desl; }
}
function ruido(o, t, dur, vol, f) { // ruido con filtro pasabanda
  const w = TAU * f / FM, al = Math.sin(w) / 2, a0 = 1 + al, i0 = Math.round(t * FM), n = Math.round(dur * FM); let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < n && i0 + i < o.length; i++) { const x = (Math.random() * 2 - 1) * (1 - i / n), y = (al * (x - x2) + 2 * Math.cos(w) * y1 - (1 - al) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; o[i0 + i] += y * vol; }
}
const midi = n => 440 * 2 ** ((n - 69) / 12);
const ACORDES = { feliz: [[60, 64, 67, 72], [57, 60, 64, 69], [65, 69, 72, 77], [55, 59, 62, 67]], tenso: [[57, 60, 63, 69], [56, 59, 62, 68]] };
function pistaMusica(o) { // marimba suave por tramos: tramo(inicio, fin, segundos por nota, acordes, volumen, patrón)
  const tramo = (ini, fin, paso, ac, vol, patron) => {
    let n = 0; for (let t = ini; t < fin - .05; t += paso, n++) {
      const c = ac[Math.floor(n / 8) % ac.length], v = vol * lim((fin - t) / .6, .25, 1); nota(o, t, midi(c[patron[n % 8]] + 12), .5, v * .5); nota(o, t, midi(c[patron[n % 8]] + 24), .16, v * .13, 'triangle');
      if (n % 4 === 0) nota(o, t, midi(c[0] - 12), .7, v * .7);
      if (n % 8 === 0) c.forEach(m => nota(o, t, midi(m), paso * 8, v * .16));
    }
  };
  EP.musica({ tramo, ...ACORDES });
  [60, 64, 67, 72, 76].forEach((m, i) => nota(o, 91 + i * .03, midi(m), .95, .1));
}
function pistaEfectos(o) {
  const brillo = (t, v = .06) => [84, 88, 91, 96].forEach((m, i) => nota(o, t + i * .06, midi(m), .5, v)), boing = (t, v = .14) => nota(o, t, 190, .26, v, 'sine', 460);
  const clic = t => { ruido(o, t, .03, .8, 3200); ruido(o, t + .09, .02, .45, 2500); }, barrido = (t, d, v = .3) => { ruido(o, t, d, v, 900); };
  EP.efectos({ brillo, boing, clic, barrido, rnd, nota: (...x) => nota(o, ...x), ruido: (...x) => ruido(o, ...x) });
  if (CONFIG.audio.balbuceo) DIALOGOS.forEach((d, i) => { // vocecita sintética solo en líneas sin mp3
    if (audio.voces[i]) return; const { tono } = PERSONAJES[d.quien]; let n = 0;
    d.frases.forEach(f => f.palabras.forEach(({ p, t }) => { const sil = lim(Math.round(p.length / 2.6), 1, 5); for (let s = 0; s < sil; s++, n++) { const fr = tono * (1 + (rnd(n + i * 50) - .5) * .34) * (/[?]/.test(p) && s === sil - 1 ? 1.3 : 1); nota(o, t + s * .085, fr, .09, .085, 'triangle', fr * 1.07); nota(o, t + s * .085, fr * 2, .06, .025, 'square'); } }));
  });
}
function sonarDesde(t) {
  callar(); const { ctx } = audio, ya = ctx.currentTime + .04;
  const pista = (b, canal, ini = 0) => { if (!b || t >= ini + b.duration) return; const s = ctx.createBufferSource(); s.buffer = b; s.connect(canal); s.start(ya + Math.max(0, ini - t), Math.max(0, t - ini)); audio.vivos.push(s); };
  pista(audio.musica, audio.gM); pista(audio.efectos, audio.gE); DIALOGOS.forEach((d, i) => pista(audio.voces[i], audio.gV, d.ini));
  return ya;
}
function callar() { audio.vivos.forEach(s => { try { s.stop(); } catch {} }); audio.vivos = []; }

/* ================= 10. CONTROLES ================= */
let t = 0, tocando = false, reloj0 = 0, t0 = 0, conAudio = false, grabador = null;
const estado = m => { $('estado').textContent = m; };
const mmss = s => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const ahora = () => conAudio ? audio.ctx.currentTime : performance.now() / 1000;  // el audio manda: imagen y voz no se desfasan

function pintarUI() {
  $('barra').value = t; $('reloj').textContent = `${mmss(t)} / ${mmss(CONFIG.duracion)}`; $('btn-play').textContent = tocando ? 'Pausa' : 'Play';
  const e = CONFIG.escenas.findLastIndex(e => t >= e[0]); if (document.activeElement !== $('sel-escena')) $('sel-escena').value = e;
}
function ir(s) { t = lim(s, 0, CONFIG.duracion - .01); if (tocando) arrancarReloj(); dibujar(t); pintarUI(); }
function arrancarReloj() { conAudio = audio.ctx?.state === 'running' && !!audio.efectos; t0 = t; reloj0 = conAudio ? sonarDesde(t) : ahora(); }
async function tocar() {
  if (tocando) return; $('portada').hidden = true;
  if (!audio.efectos) estado('Preparando audio…');
  const p = iniciarAudio(); audio.ctx?.resume(); // resume dentro del clic: lo exigen iOS y Chrome
  try { await p; await Promise.race([audio.ctx.resume(), new Promise(r => setTimeout(r, 800))]); } catch (e) { console.warn('Sin audio:', e); }
  if ($('estado').textContent === 'Preparando audio…') estado('');
  if (t >= CONFIG.duracion - .05) t = 0; tocando = true; arrancarReloj(); pintarUI(); requestAnimationFrame(cuadro);
}
function pausar() { tocando = false; callar(); pintarUI(); if (!grabador) { $('portada-texto').textContent = t > CONFIG.duracion - .05 ? 'Ver otra vez' : 'Seguir viendo'; $('portada').hidden = false; } }
function cuadro() {
  if (!tocando) return; t = Math.max(t0, t0 + ahora() - reloj0);
  if (t >= CONFIG.duracion) { t = CONFIG.duracion - .01; dibujar(t); pausar(); if (grabador) grabador.stop(); else $('portada').hidden = false; return; }
  dibujar(t); pintarUI(); if (grabador) estado(`Grabando ${mmss(t)}. Deja esta pestaña visible.`); requestAnimationFrame(cuadro);
}

async function grabar() {
  const btn = $('btn-grabar');
  if (grabador) { grabador.cancelado = true; pausar(); grabador.stop(); return; }
  const tipo = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm', 'video/mp4'].find(m => window.MediaRecorder?.isTypeSupported(m));
  if (!tipo || !$('lienzo').captureStream) { estado('Este navegador no puede grabar. Usa Chrome o Edge en computadora.'); return; }
  pausar(); btn.disabled = true; estado('Preparando grabación…');
  const p = iniciarAudio(); audio.ctx?.resume(); try { await p; } catch {} btn.disabled = false;
  ir(0);
  const flujo = $('lienzo').captureStream(CONFIG.grabacion.fps); let destino;
  if (audio.mezcla) { destino = audio.ctx.createMediaStreamDestination(); audio.mezcla.connect(destino); destino.stream.getAudioTracks().forEach(p => flujo.addTrack(p)); }
  const datos = [], g = grabador = new MediaRecorder(flujo, { mimeType: tipo, videoBitsPerSecond: CONFIG.grabacion.bitrate, audioBitsPerSecond: 192000 });
  g.ondataavailable = e => e.data.size && datos.push(e.data);
  g.onstop = async () => {
    if (destino) audio.mezcla.disconnect(destino); flujo.getTracks().forEach(p => p.stop());
    grabador = null; btn.classList.remove('grabando'); btn.textContent = 'Grabar video (.webm)';
    if (g.cancelado) { estado('Grabación cancelada.'); return; }
    const ext = tipo.includes('mp4') ? 'mp4' : 'webm', nombre = `roomdesk-academy-${CONFIG.numero}-${idioma}.${ext}`, blob = new Blob(datos, { type: tipo.split(';')[0] });
    entregar(blob, nombre);
  };
  btn.classList.add('grabando'); btn.textContent = 'Cancelar grabación'; g.start(1000); tocar();
}
async function entregar(blob, nombre) {
  const mb = (blob.size / 1e6).toFixed(0), descargas = window.claude?.use ? await Promise.race([window.claude.use('downloads'), new Promise(r => setTimeout(r, 4000, null))]) : null;
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; a.textContent = `Guardar ${nombre} (${mb} MB)`;
  if (descargas) a.onclick = async e => { e.preventDefault(); try { await descargas.save({ filename: nombre, data: blob }); } catch (err) { estado('No se pudo guardar: ' + (err.message ?? err)); } };
  $('estado').replaceChildren('Video listo. ', a); if (!descargas) a.click();
}

function calibrar() { // ?calibrar: arrastra sobre tu captura y copia los números a CONFIG.ui
  const caja = document.createElement('section'); caja.id = 'calibrador'; caja.innerHTML = `<p>Arrastra un recuadro sobre la reserva (o toca un día libre) y copia el resultado a CONFIG.ui en el archivo del episodio.</p><div><img src="./assets/${CONFIG.captura ?? 'roomdesk_ui.png'}" alt="Tu captura"><i></i></div><pre>…</pre>`; document.body.append(caja);
  const d = caja.querySelector('div'), i = caja.querySelector('i'), n = v => v.toFixed(4); let o = null;
  const pos = e => { const r = d.getBoundingClientRect(); return [lim((e.clientX - r.left) / r.width), lim((e.clientY - r.top) / r.height)]; };
  d.onpointerdown = e => { o = pos(e); d.setPointerCapture(e.pointerId); d.onpointermove(e); };
  d.onpointermove = e => { if (!o) return; const p = pos(e), x = Math.min(o[0], p[0]), y = Math.min(o[1], p[1]), w = Math.abs(o[0] - p[0]), h = Math.abs(o[1] - p[1]);
    Object.assign(i.style, { left: x * 100 + '%', top: y * 100 + '%', width: w * 100 + '%', height: h * 100 + '%' });
    caja.querySelector('pre').textContent = `reserva:  { x: ${n(x)}, y: ${n(y)}, w: ${n(w)}, h: ${n(h)} },\ndiaLibre: { x: ${n(x + w / 2)}, y: ${n(y + h / 2)} },`; };
  d.onpointerup = () => { o = null; };
}

async function arrancar() {
  if (new URLSearchParams(location.search).has('calibrar')) return calibrar();
  await Promise.all([`60px "Lilita One"`, '800 40px Nunito', '900 40px Nunito'].map(f => document.fonts.load(f, '¡Ññ!').catch(() => {})));
  await construirMundo(); construirHUD(); await EP.construir?.(kit()); coreografia();
  $('sel-escena').innerHTML = CONFIG.escenas.map((e, i) => `<option value="${i}">${i + 1}. ${e[1]}</option>`).join('');
  $('btn-play').onclick = () => tocando ? pausar() : tocar(); $('portada').onclick = tocar; $('btn-reiniciar').onclick = () => { ir(0); tocar(); };
  $('sel-escena').onchange = e => { $('portada').hidden = true; ir(CONFIG.escenas[e.target.value][0] + .001); e.target.blur(); };
  $('sel-idioma').value = idioma; $('sel-idioma').onchange = e => cambiarIdioma(e.target.value);
  $('barra').oninput = e => { $('portada').hidden = true; ir(+e.target.value); }; $('barra').onchange = () => { if (!tocando) pausar(); }; $('lienzo').onclick = () => tocando ? pausar() : tocar(); $('btn-grabar').onclick = grabar;
  addEventListener('keydown', e => { if (e.code === 'Space' && !/BUTTON|SELECT|A/.test(e.target.tagName)) { e.preventDefault(); tocando ? pausar() : tocar(); } });
  ['btn-play', 'btn-reiniciar', 'btn-grabar', 'portada'].forEach(i => { $(i).disabled = false; });
  $('portada-texto').textContent = 'Ver el episodio';
  if (faltantes.length) estado('Faltan assets (se ve un placeholder): ' + faltantes.join(', '));
  conSubtitulo = false; ir(1.6); conSubtitulo = true; t = 0; pintarUI(); // cuadro de portada
  audio.listo = prepararPistas(); audio.listo.catch(e => console.warn('Audio:', e));
  window.episodio = { ir, tocar, pausar, S, audio, listo: true };                         // para probar desde la consola
}
arrancar().catch(e => { console.error(e); $('portada-texto').textContent = 'No se pudo iniciar: ' + e.message; });
