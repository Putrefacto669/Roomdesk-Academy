/* Piezas reutilizables para los episodios. Cada crear...(kit) arma los objetos una vez
   y devuelve una función que los dibuja a partir de un estado que mueve GSAP. */

/** Llave grande con brillo, estrellas girando y check. estado: { x, y, k, rot, vuelta, brillo, check } */
export function crearLlave({ mundo, plano, poner, texLienzo, texEstrella }, tex, orden = 37) {
  const en = (m, z) => { m.position.z = z; mundo.add(m); return m; };
  const luz = en(plano(texLienzo(256, 256, c => { const g = c.createRadialGradient(128, 128, 10, 128, 128, 128); g.addColorStop(0, 'rgba(255,236,150,.95)'); g.addColorStop(1, 'rgba(255,236,150,0)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256); }), 560, 560, orden - .5), 129);
  const llave = en(plano(tex, 300, 390, orden), 130), est = texEstrella('#fff3b0', '#e9a321');
  const giran = Array.from({ length: 8 }, () => en(plano(est, 54, 54, orden + .3), 131));
  const check = en(plano(texLienzo(160, 160, c => {
    c.beginPath(); c.arc(80, 80, 66, 0, 7); c.fillStyle = '#2fbf6b'; c.fill(); c.lineWidth = 12; c.strokeStyle = '#fff'; c.stroke();
    c.beginPath(); c.moveTo(48, 82); c.lineTo(72, 106); c.lineTo(114, 56); c.lineWidth = 17; c.lineCap = c.lineJoin = 'round'; c.stroke();
  }), 120, 120, orden + .4), 132);
  return (L, t) => {
    const y = L.y + Math.sin(t * 2.7 + L.x * .01) * 10 * L.k; poner(llave, L.x, y, L.k, L.rot + Math.sin(t * 2) * .06); llave.scale.x *= Math.cos(L.vuelta * Math.PI * 2);
    poner(luz, L.x, y, L.k * (1 + .06 * Math.sin(t * 5))); luz.material.opacity = .8 * L.brillo; luz.visible &&= L.brillo > .01;
    giran.forEach((m, i) => { const g = t * 1.7 + i * Math.PI / 4, r = 1 + .1 * Math.sin(t * 3 + i * 2); poner(m, L.x + Math.cos(g) * 235 * L.k * r, y + Math.sin(g) * 240 * L.k * r, L.k * L.brillo * (.65 + .45 * Math.sin(t * 6 + i * 1.7)), g); });
    poner(check, L.x - 105 * L.k, y + 130 * L.k, L.check * L.k, Math.sin(t * 3) * .06);
  };
}

/** Campanilla con ondas. estado: { x, k, vibra, onda } */
export function crearCampanilla({ mundo, plano, poner, texLienzo, lim }, tex) {
  const en = (m, z) => { m.position.z = z; mundo.add(m); return m; }, camp = en(plano(tex, 300, 220, 34), 125);
  const onda = texLienzo(256, 256, c => { c.lineWidth = 15; c.lineCap = 'round'; c.strokeStyle = '#ffcf4a'; for (const a of [-2.75, -1.95, -1.2]) { c.beginPath(); c.arc(128, 128, 112, a, a + .62); c.stroke(); } });
  const ondas = [0, 1, 2].map(() => en(plano(onda, 1, 1, 33), 126));
  return (c, t) => {
    const vib = c.vibra * Math.sin(t * 95); poner(camp, c.x + vib * 6, 1232 - 110 * c.k, c.k, vib * .07);
    ondas.forEach((m, i) => { const f = lim(c.onda * 1.5 - i * .25), d = 170 + f * 330; poner(m, c.x, 1232 - 100 * c.k, 1); m.scale.set(d, d, 1); m.material.opacity = 1 - f; m.visible = f > 0 && f < 1 && c.k > .1; });
    return vib;
  };
}

/** Recuadros luminosos sobre la captura. marcas: config.ui.marcas; estado: { id: 0..1 } */
export function crearMarcas({ capa, poner, texLienzo, rectRedondo, FUENTE, X, Y, O, S }, marcas, captura) {
  const lista = Object.entries(marcas).map(([id, m]) => {
    const g = 26, f = 2.2, w = Math.min(2000, m.w * captura.width * f) + g * 2, h = m.h * captura.height * f + g * 2;
    const rec = capa(texLienzo(Math.round(w), Math.round(h), c => {
      c.shadowColor = m.color; c.shadowBlur = 18; c.lineWidth = 7; c.strokeStyle = m.color; rectRedondo(c, g - 8, g - 8, w - 2 * g + 16, h - 2 * g + 16, Math.min(24, h / 4)); c.fillStyle = m.color + '22'; c.fill(); c.stroke(); c.stroke();
    }), 1, 1, 13);
    const largo = (m.etiqueta?.length ?? 0) * 25 + 70, eti = m.etiqueta && capa(texLienzo(largo, 76, (c, w) => {
      rectRedondo(c, 4, 4, w - 8, 68, 34); c.fillStyle = m.color; c.fill(); c.fillStyle = '#14202c'; c.font = `900 42px ${FUENTE}`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.etiqueta, w / 2, 41);
    }), largo, 76, 14);
    return { id, ...m, rec, eti, esc: [w / (w - 2 * g), h / (h - 2 * g)] };
  });
  return (estado, t) => {
    const v = O.vista, ui = S.ui, x0 = ui.x - ui.w / 2 + 14, x1 = ui.x + ui.w / 2 - 14;
    lista.forEach(m => {
      const k = estado[m.id]; m.rec.visible = k > .01 && ui.a > .01; if (m.eti) m.eti.visible = m.rec.visible; if (!m.rec.visible) return;
      const a = Math.max(x0, v.px(m.x)), b = Math.min(x1, v.px(m.x + m.w)), y = v.py(m.y + m.h / 2), h = m.h / v.vh * v.h, p = k * (1 + .014 * Math.sin(t * 7));
      m.rec.position.set(X((a + b) / 2), Y(y), 0); m.rec.scale.set((b - a) * m.esc[0] * p, h * m.esc[1] * p, 1); m.rec.material.opacity = .82 + .18 * Math.sin(t * 7);
      if (m.eti) m.lado === 'der' ? poner(m.eti, b + 18 + m.eti.userData.w / 2, y, k) : poner(m.eti, (a + b) / 2, y + (m.lado === 'abajo' ? 1 : -1) * (h / 2 + 52), k);
    });
  };
}

/** Espirales de confusión alrededor de la cabeza del Yeti. fuerza: 0..1 */
export function crearEspirales({ mundo, plano, poner, texLienzo }, orden = 26) {
  const tex = texLienzo(200, 200, c => { c.lineCap = 'round'; for (const [g, col] of [[24, '#fff'], [12, '#5a4a86']]) { c.beginPath(); for (let a = 0; a < 15; a += .15) c.lineTo(100 + Math.cos(a) * a * 5.4, 100 + Math.sin(a) * a * 5.4); c.lineWidth = g; c.strokeStyle = col; c.stroke(); } });
  const lista = [0, 1, 2, 3].map(() => { const m = plano(tex, 120, 120, orden); mundo.add(m); return m; });
  return (fuerza, y, t) => lista.forEach((m, i) => poner(m, y.x + [-250, 235, -120, 130][i] * y.k * 1.25, y.y - [820, 850, 1010, 1040][i] * y.k + Math.sin(t * 2.6 + i) * 14, fuerza * [.95, .85, .7, .8][i], -t * (3 + i * .4)));
}
