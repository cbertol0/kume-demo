// DNI y pasaporte küme de fantasía, dibujados en canvas a partir de la ficha.
// Todo se mide en milímetros: S píxeles por mm (12 px/mm ≈ 300 dpi).
(function () {
  var D = window.DOC, A = window.ARTE, S = 12;
  var NARANJA = '#ED6E00', VERDE = '#8FD400', NEGRO = '#231F20', GRIS = '#63666A', BLANCO = '#FFFFFF';
  var AZUL = '#1B3A5C', CELESTE = '#74ACDF', CELESTE_CL = '#A9CBEB', CREMA = '#FBF6EA', MARRON = '#8A5A36';
  var gato = D.especie === 'gato';
  var ACENTO = gato ? VERDE : NARANJA;
  var ACENTO_OSC = gato ? '#6FA800' : '#C85A00';
  var SOBRE_ACENTO = gato ? NEGRO : BLANCO;           // texto legible sobre el color de la especie
  var ACENTO_TXT = gato ? '#4E7A00' : '#B85500';      // versión oscura para etiquetas sobre blanco
  var LETRA = 'kHelv, Helvetica, "Helvetica Neue", Arial, sans-serif';
  var FIRMA = 'kFirma, "Brush Script MT", cursive';
  var MONO = '"Courier New", Courier, monospace';

  // ---------- utilidades ----------
  function lienzo(wmm, hmm) {
    var c = document.createElement('canvas');
    c.width = Math.round(wmm * S); c.height = Math.round(hmm * S);
    var g = c.getContext('2d'); g.scale(S, S);
    g.textBaseline = 'alphabetic';
    c.mm = [wmm, hmm];
    return { c: c, g: g };
  }
  function fuente(g, mm, peso, fam, estilo) { g.font = (estilo || '') + ' ' + (peso || 400) + ' ' + mm + 'px ' + (fam || LETRA); }
  function texto(g, t, x, y, mm, op) {
    op = op || {};
    var tam = mm;
    fuente(g, tam, op.peso, op.fam, op.estilo);
    if (op.max) while (g.measureText(t).width > op.max && tam > mm * 0.5) { tam -= mm * 0.04; fuente(g, tam, op.peso, op.fam, op.estilo); }
    g.fillStyle = op.color || NEGRO;
    g.textAlign = op.align || 'left';
    if (op.espaciado && g.letterSpacing !== undefined) g.letterSpacing = op.espaciado + 'px';
    g.fillText(t, x, y);
    var w = g.measureText(t).width;
    if (g.letterSpacing !== undefined) g.letterSpacing = '0px';
    g.textAlign = 'left';
    return w;
  }
  // Corta en renglones; si no entra en "lineas", achica la letra.
  function parrafo(g, t, x, y, ancho, mm, lineas, op) {
    op = op || {};
    if (!t) return y;
    var tam = mm, r;
    for (var i = 0; i < 8; i++) {
      fuente(g, tam, op.peso, op.fam, op.estilo);
      r = renglones(g, t, ancho);
      if (r.length <= lineas) break;
      tam *= 0.92;
    }
    if (r.length > lineas) { r = r.slice(0, lineas); r[lineas - 1] = r[lineas - 1].replace(/\s*\S*$/, '') + '…'; }
    g.fillStyle = op.color || NEGRO;
    var inter = op.inter || 1.2;
    r.forEach(function (l, k) { g.fillText(l, x, y + k * tam * inter); });
    return y + r.length * tam * inter;
  }
  function renglones(g, t, ancho) {
    var pal = String(t).split(/\s+/), out = [], l = '';
    pal.forEach(function (p) {
      var prueba = l ? l + ' ' + p : p;
      if (g.measureText(prueba).width <= ancho || !l) l = prueba; else { out.push(l); l = p; }
    });
    if (l) out.push(l);
    return out;
  }
  function etiqueta(g, t, x, y, op) { texto(g, t, x, y, (op && op.mm) || 1.75, { peso: 700, color: (op && op.color) || ACENTO_TXT, espaciado: 0.12 }); }
  function redondeado(g, x, y, w, h, r) {
    var rr = typeof r === 'number' ? [r, r, r, r] : r; // [arriba-izq, arriba-der, abajo-der, abajo-izq]
    g.beginPath(); g.moveTo(x + rr[0], y);
    g.arcTo(x + w, y, x + w, y + h, rr[1]); g.arcTo(x + w, y + h, x, y + h, rr[2]);
    g.arcTo(x, y + h, x, y, rr[3]); g.arcTo(x, y, x + w, y, rr[0]); g.closePath();
  }
  function foto(g, img, x, y, w, h, r) {
    g.save(); redondeado(g, x, y, w, h, r || 0); g.clip();
    g.fillStyle = '#DCE9F6'; g.fillRect(x, y, w, h);
    if (img) {
      var k = Math.max(w / img.width, h / img.height), iw = img.width * k, ih = img.height * k;
      g.drawImage(img, x + (w - iw) / 2, y + (h - ih) / 2, iw, ih);
    }
    g.restore();
  }
  function huella(g, cx, cy, t, color) {
    g.fillStyle = color;
    g.beginPath(); g.ellipse(cx, cy + t * 0.18, t * 0.34, t * 0.28, 0, 0, Math.PI * 2); g.fill();
    [[-0.36, -0.2, -0.35], [-0.13, -0.42, -0.1], [0.13, -0.42, 0.1], [0.36, -0.2, 0.35]].forEach(function (d) {
      g.beginPath(); g.ellipse(cx + d[0] * t, cy + d[1] * t, t * 0.12, t * 0.16, d[2], 0, Math.PI * 2); g.fill();
    });
  }
  function qrDibujo(g, x, y, lado, fondo) {
    var q = qrcode(0, 'Q');
    q.addData(D.qr, /^[0-9A-Z $%*+\-.\/:]*$/.test(D.qr) ? 'Alphanumeric' : 'Byte'); q.make();
    var n = q.getModuleCount(), m = lado / (n + 2);
    if (fondo !== false) { g.fillStyle = BLANCO; g.fillRect(x, y, lado, lado); }
    g.fillStyle = NEGRO;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++)
      if (q.isDark(r, c)) g.fillRect(x + (c + 1) * m, y + (r + 1) * m, m + 0.01, m + 0.01);
  }
  // pseudoazar estable por mascota
  var semilla = 0; for (var i = 0; i < D.codigo.length; i++) semilla = (semilla * 31 + D.codigo.charCodeAt(i)) >>> 0;
  function azar() { semilla = (semilla * 1664525 + 1013904223) >>> 0; return semilla / 4294967296; }
  function fondoHuellas(g, w, h, alfa, color) {
    g.save(); g.globalAlpha = alfa;
    for (var y = 3; y < h; y += 9) for (var x = (y / 9) % 2 ? 2 : 7; x < w; x += 10) {
      g.save(); g.translate(x, y); g.rotate(-0.35); huella(g, 0, 0, 3.2, color || ACENTO); g.restore();
    }
    g.restore();
  }
  function mrzLimpio(s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, '<'); }

  // ---------- logo real de küme (trazos del SVG del sitio) ----------
  // Partes del SVG: 0 cuadro de la K, 1 K, 2 puntos de la K, 3 "küme", 4 ®, 5-6 puntos de la ü, 7 "ALIMENTO HOLÍSTICO"
  var LP = A.logo.paths.map(function (d) { return new Path2D(d); });
  function logo(g, x, y, alto, c) {
    var vb = A.logo.vb, m = A.logo.m, s = alto / vb[3];
    var cols = [c.cuadro, c.k, c.k, c.palabra, c.reg || c.palabra, c.puntos || c.palabra, c.puntos || c.palabra, c.bajada || c.palabra];
    g.save(); g.translate(x, y); g.scale(s, s); g.translate(-vb[0], -vb[1]); g.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
    LP.forEach(function (p, i) { if (c.sinBajada && i === 7) return; g.fillStyle = cols[i]; g.fill(p); });
    g.restore();
    return alto * vb[2] / vb[3];
  }
  var LOGO_SOBRE_ACENTO = gato
    ? { cuadro: BLANCO, k: VERDE, palabra: NEGRO }
    : { cuadro: BLANCO, k: NARANJA, palabra: BLANCO };
  var LOGO_SOBRE_BLANCO = { cuadro: ACENTO, k: BLANCO, palabra: NEGRO, puntos: ACENTO, reg: ACENTO };
  // compatibilidad con el pasaporte: "marca" dibuja el logo con la base en y
  function marca(g, x, y, mm, color, align) {
    var alto = mm * 1.2, ancho = alto * A.logo.vb[2] / A.logo.vb[3];
    var x0 = align === 'center' ? x - ancho / 2 : align === 'right' ? x - ancho : x;
    var sobreAcento = color === SOBRE_ACENTO;
    logo(g, x0, y - alto * 0.86, alto, sobreAcento ? LOGO_SOBRE_ACENTO : LOGO_SOBRE_BLANCO);
  }

  // ---------- elementos del DNI ----------
  function guilloche(g, W, H) {
    g.save();
    g.lineWidth = 0.08; g.strokeStyle = CELESTE;
    // red de líneas onduladas
    g.globalAlpha = 0.28;
    for (var k = 0; k < 34; k++) {
      g.beginPath();
      for (var x = 0; x <= W; x += 0.8) {
        var y = -4 + k * 1.9 + Math.sin(x / 7 + k * 0.45) * 2.2 + Math.sin(x / 2.3 + k) * 0.35;
        x ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
    // rosetas
    g.globalAlpha = 0.35;
    [[50, 36, 15], [8, 44, 11], [70, 12, 10]].forEach(function (r) {
      for (var j = 0; j < 7; j++) {
        g.beginPath();
        for (var t = 0; t <= Math.PI * 2 + 0.01; t += 0.02) {
          var rad = r[2] - j * 1.2 + Math.sin(t * 18 + j * 0.6) * 0.9;
          var px = r[0] + Math.cos(t) * rad, py = r[1] + Math.sin(t) * rad;
          t ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke();
      }
    });
    g.restore();
  }
  function bandera(g, W, x0, h) {
    // ondas celeste y blanca, que se desvanecen hacia la izquierda
    var grad = g.createLinearGradient(x0, 0, W, 0);
    grad.addColorStop(0, 'rgba(116,172,223,0)'); grad.addColorStop(0.45, 'rgba(116,172,223,.55)'); grad.addColorStop(1, 'rgba(116,172,223,.85)');
    function onda(y0, alto, fase) {
      g.beginPath(); g.moveTo(x0, y0);
      for (var x = x0; x <= W; x += 0.5) g.lineTo(x, y0 + Math.sin((x - x0) / 9 + fase) * 1.1);
      for (x = W; x >= x0; x -= 0.5) g.lineTo(x, y0 + alto + Math.sin((x - x0) / 9 + fase + 0.4) * 1.1);
      g.closePath(); g.fill();
    }
    g.fillStyle = grad; onda(-1.5, h * 0.33, 0); onda(h * 0.66, h * 0.36, 0.3);
  }
  // Texto sobre un arco: arriba se lee de izquierda a derecha por fuera; abajo, por dentro.
  function textoEnArco(g, t, cx, cy, r, mm, color, abajo) {
    var sep = mm * 0.12, tam = mm, total;
    for (var k = 0; k < 10; k++) {
      fuente(g, tam, 700);
      total = 0; for (var i = 0; i < t.length; i++) total += g.measureText(t[i]).width + sep;
      if (total / r <= Math.PI * (abajo ? 0.95 : 0.82)) break;
      tam *= 0.92; sep = tam * 0.12;
    }
    g.fillStyle = color; g.textAlign = 'center';
    var ang = total / r, a = abajo ? Math.PI / 2 + ang / 2 : -Math.PI / 2 - ang / 2;
    for (i = 0; i < t.length; i++) {
      var paso = (g.measureText(t[i]).width + sep) / r, aa = abajo ? a - paso / 2 : a + paso / 2;
      g.save(); g.translate(cx + Math.cos(aa) * r, cy + Math.sin(aa) * r);
      g.rotate(abajo ? aa - Math.PI / 2 : aa + Math.PI / 2);
      g.fillText(t[i], 0, abajo ? tam * 0.75 : 0);
      g.restore();
      a = abajo ? a - paso : a + paso;
    }
    g.textAlign = 'left';
  }
  function sello(g, cx, cy, r) {
    var claro = gato ? '#B7E35A' : '#F7A04A';
    // cintas
    g.fillStyle = ACENTO_OSC;
    [[-1, -0.35], [1, 0.35]].forEach(function (d) {
      g.save(); g.translate(cx + d[0] * r * 0.38, cy + r * 0.55); g.rotate(d[1]);
      g.beginPath(); g.moveTo(-r * 0.3, 0); g.lineTo(r * 0.3, 0); g.lineTo(r * 0.3, r * 1.15); g.lineTo(0, r * 0.9); g.lineTo(-r * 0.3, r * 1.15); g.closePath(); g.fill();
      g.restore();
    });
    // borde festoneado
    g.beginPath();
    for (var t = 0; t <= Math.PI * 2 + 0.01; t += 0.01) {
      var rr = r * (1 + 0.045 * Math.cos(t * 28));
      t ? g.lineTo(cx + Math.cos(t) * rr, cy + Math.sin(t) * rr) : g.moveTo(cx + rr, cy);
    }
    var grad = g.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r * 1.05);
    grad.addColorStop(0, claro); grad.addColorStop(1, ACENTO);
    g.fillStyle = grad; g.fill();
    g.lineWidth = 0.18; g.strokeStyle = ACENTO_OSC;
    g.beginPath(); g.arc(cx, cy, r * 0.8, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(cx, cy, r * 0.5, 0, Math.PI * 2); g.stroke();
    var tc = gato ? NEGRO : '#5A2A00';
    textoEnArco(g, gato ? '100% FELINO FELIZ' : '100% CANINO FELIZ', cx, cy, r * 0.6, r * 0.17, tc, false);
    textoEnArco(g, 'ORGULLOSAMENTE ARGENTINO', cx, cy, r * 0.6, r * 0.13, tc, true);
    huella(g, cx, cy + r * 0.04, r * 0.55, gato ? '#4E7A00' : '#A84A00');
  }
  function mapa(g, x, y, alto) {
    var s = alto / A.mapa.h;
    g.save(); g.translate(x, y); g.scale(s, s);
    g.fillStyle = 'rgba(169,203,235,.75)'; g.strokeStyle = CELESTE; g.lineWidth = 0.35 / s;
    var a = new Path2D(A.mapa.arg), m = new Path2D(A.mapa.malv);
    g.fill(a); g.stroke(a); g.fill(m); g.stroke(m);
    g.restore();
    texto(g, 'Islas Malvinas', x + A.mapa.w * s * 0.80, y + alto + 0.9, 1.0, { color: AZUL, align: 'center' });
  }
  function laurel(g, x0, y0, x1, y1) {
    g.save(); g.strokeStyle = CELESTE; g.fillStyle = 'rgba(116,172,223,.55)'; g.lineWidth = 0.28;
    var cx = x0 + (x1 - x0) * 0.1 + 4, cy = y0 + (y1 - y0) * 0.5;
    g.beginPath(); g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
    for (var i = 1; i <= 9; i++) {
      var t = i / 10, px = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, py = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1;
      [-1, 1].forEach(function (lado) {
        g.save(); g.translate(px, py); g.rotate(-0.9 * lado - 0.25);
        g.beginPath(); g.ellipse(lado * 1.3, 0, 1.45, 0.62, 0, 0, Math.PI * 2); g.fill(); g.stroke(); g.restore();
      });
    }
    g.restore();
  }
  function plato(g, cx, cy, w) {
    g.fillStyle = '#7A4A26';
    for (var i = 0; i < 9; i++) { g.beginPath(); g.ellipse(cx - w * 0.3 + i * w * 0.075, cy - w * 0.1 - (i % 3) * 0.25, w * 0.09, w * 0.07, 0, 0, Math.PI * 2); g.fill(); }
    g.fillStyle = ACENTO; g.beginPath(); g.moveTo(cx - w / 2, cy - w * 0.08); g.lineTo(cx + w / 2, cy - w * 0.08);
    g.lineTo(cx + w * 0.38, cy + w * 0.3); g.lineTo(cx - w * 0.38, cy + w * 0.3); g.closePath(); g.fill();
    huella(g, cx, cy + w * 0.12, w * 0.22, BLANCO);
  }
  function codigoBarras(g, x, y, w, h) {
    g.fillStyle = NEGRO;
    var px = x, fin = x + w;
    while (px < fin) {
      var bw = [0.18, 0.18, 0.3, 0.45][Math.floor(azar() * 4)], hueco = [0.16, 0.25, 0.32][Math.floor(azar() * 3)];
      if (px + bw > fin) break;
      g.fillRect(px, y, bw, h); px += bw + hueco;
    }
  }

  // ---------- DNI: frente ----------
  function dniFrente(img) {
    var L = lienzo(85.6, 54), g = L.g, W = 85.6, H = 54;
    g.save(); redondeado(g, 0, 0, W, H, 3); g.clip();
    g.fillStyle = CREMA; g.fillRect(0, 0, W, H);
    guilloche(g, W, H);
    bandera(g, W, 44, 13);

    // bloque del logo
    g.fillStyle = ACENTO; redondeado(g, -1, -1, 26, 10, [0, 0, 2.6, 0]); g.fill();
    logo(g, 2.1, 1.3, 6.4, LOGO_SOBRE_ACENTO);

    texto(g, 'DOCUMENTO DE IDENTIDAD', 27.2, 4.6, 2.75, { peso: 700, color: AZUL, max: 42 });
    texto(g, 'COMUNIDAD küme · IDENTIDAD ' + (gato ? 'FELINA' : 'CANINA'), 27.2, 7.6, 1.75, { color: AZUL, max: 42 });

    sello(g, 77.2, 7.6, 6.2);
    mapa(g, 70.4, 17.6, 21);
    laurel(g, 81.6, 45.5, 85.2, 24);
    plato(g, 73.4, 42, 4.2);

    // foto con marco y firma
    g.fillStyle = BLANCO; redondeado(g, 2.2, 10.6, 32.6, 37.4, 1.6); g.fill();
    g.lineWidth = 0.35; g.strokeStyle = '#5E8FC2'; g.stroke();
    foto(g, img, 2.9, 11.3, 31.2, 29.4, [1.1, 1.1, 0, 0]);
    huella(g, 8.2, 44.3, 3.3, MARRON);
    texto(g, D.nombre, 11.4, 45.6, 4.4, { fam: FIRMA, peso: 700, max: 21.5 });

    // datos
    var x = 37, ancho = 33.5;
    etiqueta(g, 'NOMBRE', x, 12.4, { color: AZUL, mm: 1.85 });
    var wn = texto(g, D.nombre, x, 18.2, 5.6, { fam: FIRMA, peso: 700, max: ancho - 5 });
    huella(g, x + wn + 3, 15.9, 3, MARRON);
    etiqueta(g, 'APELLIDO', x, 21.9, { color: AZUL, mm: 1.85 });
    texto(g, D.apellido || '—', x, 25.4, 2.85, { max: ancho });
    etiqueta(g, 'FECHA DE NACIMIENTO', x, 28.9, { color: AZUL, mm: 1.85 });
    texto(g, D.nacimientoLargo || '—', x, 32.4, 2.85, { max: ancho });
    etiqueta(g, 'PESO', x, 35.9, { color: AZUL, mm: 1.85 });
    var wp = texto(g, D.peso || '—', x, 39.4, 2.85, { max: 14 });
    if (D.forma) parrafo(g, '(tiene forma de ' + D.forma + ')', x + wp + 1.6, 37.5, 68.6 - (x + wp + 1.6), 1.45, 2, { estilo: 'italic', inter: 1.15 });
    etiqueta(g, 'ACTIVIDADES DIARIAS', x, 42.9, { color: AZUL, mm: 1.85 });
    parrafo(g, D.actividades || D.leGusta || '—', x, 45.9, 40.5, 2.05, 2, { inter: 1.17 });

    // franja del claim
    g.fillStyle = ACENTO;
    g.beginPath(); g.moveTo(-1, 49.4); g.lineTo(37.5, 49.4); g.quadraticCurveTo(39.3, 49.4, 40, 51); g.lineTo(42, 55); g.lineTo(-1, 55); g.closePath(); g.fill();
    texto(g, 'El primer alimento holístico de Latinoamérica,', 2.4, 51.6, 1.6, { peso: 700, color: SOBRE_ACENTO, max: 36 });
    texto(g, 'orgullosamente argentino.', 2.4, 53.4, 1.6, { peso: 700, color: SOBRE_ACENTO, max: 36 });

    // código de barras
    g.fillStyle = BLANCO; redondeado(g, 44, 49.2, 37, 6, [1.2, 1.2, 0, 0]); g.fill();
    codigoBarras(g, 46.2, 49.9, 32.6, 2.3);
    var pie = D.nombre.toUpperCase() + (D.anio ? ' · ' + D.anio : '') + ' · N.º ' + D.codigo;
    huella(g, 47.2, 53.2, 1.4, NEGRO); huella(g, 77.8, 53.2, 1.4, NEGRO);
    texto(g, pie, 62.5, 53.75, 1.35, { fam: MONO, peso: 700, align: 'center', max: 27 });
    g.restore();
    return L.c;
  }

  // ---------- DNI: dorso ----------
  function dniDorso() {
    var L = lienzo(85.6, 54), g = L.g, W = 85.6, H = 54;
    g.save(); redondeado(g, 0, 0, W, H, 3); g.clip();
    g.fillStyle = CREMA; g.fillRect(0, 0, W, H);
    guilloche(g, W, H);
    bandera(g, W, 40, 13);
    g.fillStyle = ACENTO; redondeado(g, -1, -1, 26, 10, [0, 0, 2.6, 0]); g.fill();
    logo(g, 2.1, 1.3, 6.4, LOGO_SOBRE_ACENTO);
    texto(g, 'COMUNIDAD küme', 27.2, 6.2, 2.2, { peso: 700, color: AZUL });

    texto(g, '¿Me encontró?', 4, 16, 4.3, { peso: 700, color: AZUL, max: 42 });
    parrafo(g, 'Escanee el QR con la cámara del celular y avísele a mi familia. Sus datos no se publican.', 4, 20.4, 42, 1.95, 3, { color: '#3B4A57' });
    etiqueta(g, 'ME LLAMO', 4, 30.4, { color: AZUL, mm: 1.75 });
    var wn = texto(g, D.nombre, 4, 35.6, 4.8, { fam: FIRMA, peso: 700, max: 34 });
    huella(g, 4 + wn + 3, 33.6, 2.8, MARRON);
    etiqueta(g, 'PELO', 4, 38.8, { color: AZUL, mm: 1.6 });
    parrafo(g, D.pelo || '—', 4, 41.4, 12.5, 1.85, 3, { inter: 1.13 });
    etiqueta(g, 'SEÑAS PARTICULARES', 17.5, 38.8, { color: AZUL, mm: 1.6 });
    parrafo(g, D.senas || '—', 17.5, 41.4, 29, 1.85, 3, { inter: 1.13 });

    // QR
    g.fillStyle = BLANCO; redondeado(g, 50.5, 11.2, 31, 31, 1.6); g.fill();
    g.lineWidth = 0.35; g.strokeStyle = '#5E8FC2'; g.stroke();
    qrDibujo(g, 51.5, 12.2, 29, false);
    var corto = D.qr.replace(/^https?:\/\//i, '').split('/'); corto[0] = corto[0].toLowerCase();
    texto(g, corto.join('/'), 66, 45, 1.5, { align: 'center', color: AZUL, fam: MONO, peso: 700, max: 31 });

    g.fillStyle = ACENTO; g.fillRect(0, 48.2, W, 6);
    texto(g, 'El primer alimento holístico de Latinoamérica, orgullosamente argentino.', W / 2, 51.9, 1.85, { align: 'center', color: SOBRE_ACENTO, peso: 700, max: W - 8 });
    g.restore();
    return L.c;
  }

  // ---------- Pasaporte: libro con páginas verticales de 88 × 125 mm ----------
  var PW = 88, PH = 125;
  var MESES = ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'];

  function emblema(g, cx, cy, r, colorLaurel, soloLaurel) {
    // laurel en círculo con la K de küme al centro (en lugar de un escudo oficial)
    g.save(); g.strokeStyle = colorLaurel; g.fillStyle = colorLaurel; g.lineWidth = r * 0.035;
    [-1, 1].forEach(function (lado) {
      for (var i = 0; i < 9; i++) {
        var a = Math.PI / 2 + lado * (0.35 + i * 0.27), px = cx + Math.cos(a) * r * 0.86, py = cy + Math.sin(a) * r * 0.86;
        g.save(); g.translate(px, py); g.rotate(a + lado * 1.15);
        g.beginPath(); g.ellipse(0, 0, r * 0.2, r * 0.085, 0, 0, Math.PI * 2); g.globalAlpha *= 0.85; g.fill(); g.restore();
      }
      g.beginPath(); g.arc(cx, cy, r * 0.86, Math.PI / 2 + lado * 0.3, Math.PI / 2 + lado * 2.55, lado < 0); g.stroke();
    });
    g.restore();
    if (soloLaurel) return;
    // la K sola (cuadro + K + puntos) del logo
    var vb = A.logo.vb, m = A.logo.m, lado = r * 1.05, s = lado / 75;
    g.save(); g.translate(cx - lado / 2, cy - lado / 2); g.scale(s, s); g.translate(-333, -378.9); g.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
    g.fillStyle = ACENTO; g.fill(LP[0]); g.fillStyle = gato ? NEGRO : BLANCO; g.fill(LP[1]); g.fill(LP[2]);
    g.restore();
  }

  function papel(g, w, h) {
    g.fillStyle = '#F7F2E6'; g.fillRect(0, 0, w, h);
    g.save(); g.globalAlpha = 0.22; g.strokeStyle = CELESTE; g.lineWidth = 0.07;
    for (var k = 0; k < 60; k++) {
      g.beginPath();
      for (var x = 0; x <= w; x += 0.8) { var y = k * 2.2 + Math.sin(x / 9 + k * 0.5) * 2.4; x ? g.lineTo(x, y) : g.moveTo(x, y); }
      g.stroke();
    }
    g.restore();
  }

  function etiquetaDoble(g, es, en, x, y, mm) {
    var w = texto(g, es + ' / ', x, y, mm, { color: '#3B4A57' });
    texto(g, en, x + w, y, mm, { estilo: 'italic', color: '#3B4A57' });
  }

  function pasTapa() {
    var L = lienzo(PW, PH), g = L.g;
    g.fillStyle = ACENTO; g.fillRect(0, 0, PW, PH);
    g.save(); g.globalAlpha = 0.1; g.strokeStyle = SOBRE_ACENTO; g.lineWidth = 0.3;
    for (var r = 8; r < 90; r += 5) { g.beginPath(); g.arc(PW / 2, 58, r, 0, Math.PI * 2); g.stroke(); }
    g.restore();
    texto(g, 'PASAPORTE', PW / 2, 22, 6.2, { peso: 700, color: SOBRE_ACENTO, align: 'center', espaciado: 1 });
    texto(g, gato ? 'FELINO · FELINE PASSPORT' : 'CANINO · CANINE PASSPORT', PW / 2, 29, 2.4, { peso: 700, color: SOBRE_ACENTO, align: 'center', espaciado: 0.3 });
    g.fillStyle = SOBRE_ACENTO; g.beginPath(); g.arc(PW / 2, 58, 17, 0, Math.PI * 2); g.fill();
    emblema(g, PW / 2, 58, 15, ACENTO_OSC);
    marca(g, PW / 2, 96, 9, SOBRE_ACENTO, 'center');
    texto(g, 'Válido para recorrer el mundo entero:', PW / 2, 108, 2.4, { color: SOBRE_ACENTO, align: 'center', max: PW - 16 });
    texto(g, 'el patio, la cocina y la cama.', PW / 2, 111.4, 2.4, { color: SOBRE_ACENTO, align: 'center', max: PW - 16 });
    return L.c;
  }

  function pasContratapa() {
    var L = lienzo(PW, PH), g = L.g;
    g.fillStyle = ACENTO; g.fillRect(0, 0, PW, PH);
    g.save(); g.globalAlpha = 0.1; g.strokeStyle = SOBRE_ACENTO; g.lineWidth = 0.3;
    for (var r = 8; r < 90; r += 5) { g.beginPath(); g.arc(PW / 2, 58, r, 0, Math.PI * 2); g.stroke(); }
    g.restore();
    texto(g, 'Este pasaporte es de', PW / 2, 20, 2.8, { color: SOBRE_ACENTO, align: 'center' });
    texto(g, D.nombre, PW / 2, 31, 9, { fam: FIRMA, peso: 700, color: SOBRE_ACENTO, align: 'center', max: PW - 20 });
    g.fillStyle = BLANCO; redondeado(g, PW / 2 - 18, 41, 36, 36, 1.6); g.fill();
    qrDibujo(g, PW / 2 - 17, 42, 34, false);
    texto(g, '¿Me encontró? Escanee el QR', PW / 2, 84, 2.6, { peso: 700, color: SOBRE_ACENTO, align: 'center' });
    texto(g, 'y avísele a mi familia.', PW / 2, 87.6, 2.6, { peso: 700, color: SOBRE_ACENTO, align: 'center' });
    marca(g, PW / 2, 103, 6, SOBRE_ACENTO, 'center');
    texto(g, 'El primer alimento holístico de Latinoamérica,', PW / 2, 112, 2.2, { color: SOBRE_ACENTO, align: 'center' });
    texto(g, 'orgullosamente argentino.', PW / 2, 115.1, 2.2, { color: SOBRE_ACENTO, align: 'center' });
    return L.c;
  }

  function holograma(g, x, y, w, h) {
    g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
    var cols = ['rgba(255,120,200,.22)', 'rgba(120,200,255,.22)', 'rgba(150,255,170,.2)', 'rgba(255,220,120,.2)'];
    for (var k = 0; k < 14; k++) {
      g.strokeStyle = cols[k % 4]; g.lineWidth = 0.18; g.beginPath();
      for (var t = 0; t <= 1; t += 0.02) {
        var px = x + w * 0.92 + Math.cos(t * 4 + k * 0.4) * (3 + k * 0.6), py = y + h * 0.62 + t * h * 0.36 + Math.sin(t * 9 + k) * 1.0;
        t ? g.lineTo(px, py) : g.moveTo(px, py);
      }
      g.stroke();
    }
    g.restore();
  }

  function pasDatos(img) {
    var L = lienzo(PW, PH), g = L.g;
    papel(g, PW, PH);
    g.save(); g.globalAlpha = 0.09; emblema(g, 62, 72, 26, CELESTE, true); g.restore();
    texto(g, 'COMUNIDAD küme', 6, 11, 3.8, { peso: 700, color: ACENTO_TXT, max: 76 });
    var w = texto(g, 'PASAPORTE ' + (gato ? 'FELINO' : 'CANINO') + ' · ', 6, 16.6, 3, { peso: 700, color: AZUL });
    texto(g, gato ? 'FELINE PASSPORT' : 'CANINE PASSPORT', 6 + w, 16.6, 3, { peso: 700, estilo: 'italic', color: AZUL, max: 76 - w });

    emblema(g, 15, 29, 8.2, '#5C8A4A');
    function arriba(es, en, val, x) { texto(g, es + ' /', x, 25.4, 1.55, { color: '#3B4A57' }); texto(g, en, x, 27.6, 1.55, { estilo: 'italic', color: '#3B4A57' }); texto(g, val, x, 31.4, 2.5, { peso: 700, color: NEGRO, max: 30 }); }
    arriba('Tipo', 'Type', 'P', 28);
    arriba('Código de país', 'Country code', 'ARG', 40);
    arriba('Pasaporte N.º', 'Passport No.', 'K-' + D.codigo, 59);

    foto(g, img, 6, 39, 27, 34, 1.5);
    holograma(g, 6, 39, 27, 34);

    var x = 37, y = 40.5, paso = 6;
    function campo(es, en, val, op) {
      etiquetaDoble(g, es, en, x, y, 1.6);
      if (op && op.parrafo) parrafo(g, val, x, y + 2.9, 47, op.mm || 2.2, op.lineas || 2, { peso: op.peso || 700, inter: 1.12 });
      else texto(g, val, x, y + 3.2, 2.45, { peso: 700, max: 47 });
      y += (op && op.alto) || paso;
    }
    campo('Apellidos', 'Surnames', (D.apellido || '—').toUpperCase());
    campo('Nombres', 'Given names', D.nombre.toUpperCase());
    campo('Fecha de nacimiento', 'Date of birth', D.nacimiento ? D.nacimiento.replace(/\//g, ' / ') : '—');
    // sexo y nacionalidad en la misma fila
    etiquetaDoble(g, 'Sexo', 'Sex', x, y, 1.6);
    texto(g, D.sexo ? (D.sexo === 'Hembra' ? 'F (HEMBRA)' : 'M (MACHO)') : '—', x, y + 3.2, 2.45, { peso: 700, max: 20 });
    etiquetaDoble(g, 'Nacionalidad', 'Nationality', x + 23, y, 1.6);
    texto(g, 'ARGENTINA', x + 23, y + 3.2, 2.45, { peso: 700, max: 24 });
    y += paso;
    campo('Color del pelo', 'Coat color', (D.pelo || '—').toUpperCase());
    var peso = D.peso ? D.peso + (D.forma ? ' (forma de ' + D.forma + ')' : '') : '—';
    campo('Peso', 'Weight', peso, { parrafo: true, mm: 2.1, lineas: 2, alto: 8.2 });
    campo('Señas particulares', 'Distinguishing marks', D.senas || '—', { parrafo: true, mm: 2.1, lineas: 2, alto: 8.2 });
    campo('Autoridad', 'Authority', 'COMUNIDAD küme · ALIMENTO HOLÍSTICO');
    campo('Actividades diarias', 'Daily activities', D.actividades || D.leGusta || '—', { parrafo: true, mm: 1.9, lineas: 2, peso: 400, alto: 9 });

    texto(g, 'Firma del portador /', 19.5, 78.6, 1.6, { color: '#3B4A57', align: 'center' });
    texto(g, 'Bearer’s signature', 19.5, 80.8, 1.6, { color: '#3B4A57', align: 'center', estilo: 'italic' });
    huella(g, 9, 87, 3.4, NEGRO);
    texto(g, D.nombre, 13, 88.6, 5, { fam: FIRMA, peso: 700, max: 20 });
    g.strokeStyle = NEGRO; g.lineWidth = 0.2; g.beginPath(); g.moveTo(8, 90.6); g.quadraticCurveTo(20, 89.4, 33, 89.8); g.stroke();

    // zona de lectura mecánica (de fantasía)
    var nac = (D.nacimiento || '00/00/0000').split('/'), yymmdd = nac[2].slice(2) + nac[1] + nac[0];
    var l1 = ('P<ARG' + mrzLimpio(D.apellido || D.nombre) + '<<' + mrzLimpio(D.nombre) + '<'.repeat(44)).slice(0, 44);
    var l2 = ('K' + D.codigo + '<' + 'ARG' + yymmdd + (D.sexo === 'Hembra' ? 'F' : D.sexo === 'Macho' ? 'M' : '<') + (gato ? 'GATO' : 'PERRO') + '<CON<HAMBRE' + '<'.repeat(44)).slice(0, 44);
    texto(g, l1, 5, 106, 3.05, { fam: MONO, peso: 700, max: PW - 10 });
    texto(g, l2, 5, 112, 3.05, { fam: MONO, peso: 700, max: PW - 10 });
    texto(g, '02', 5, 120.5, 1.9, { color: GRIS });
    return L.c;
  }

  // sellos
  function tinta(g, color) { g.fillStyle = color; g.strokeStyle = color; }
  function desgaste(g, x, y, w, h) {
    // puntitos sin tinta, para que parezca sellado a mano
    g.save(); g.globalCompositeOperation = 'destination-out';
    for (var i = 0; i < w * h * 0.5; i++) { g.globalAlpha = 0.25 + azar() * 0.5; g.fillRect(x + azar() * w, y + azar() * h, 0.15 + azar() * 0.3, 0.15 + azar() * 0.25); }
    g.restore();
  }
  function fechaSello(d) { return String(d.getDate()).padStart(2, '0') + ' ' + MESES[d.getMonth()] + ' ' + d.getFullYear(); }
  function cajaFecha(g, t, y, w, mm) {
    g.lineWidth = 0.3; g.strokeRect(-w / 2, y - mm * 1.05, w, mm * 1.45);
    texto(g, t, 0, y, mm, { peso: 700, align: 'center', color: g.fillStyle, max: w - 1.5 });
  }

  function pasSellos() {
    var L = lienzo(PW, PH), g = L.g;
    papel(g, PW, PH);
    g.save(); g.globalAlpha = 0.1; emblema(g, PW / 2, 66, 30, CELESTE, true); g.restore();
    var w1 = texto(g, 'VISADOS / ', 10, 11, 3.2, { peso: 700, color: AZUL });
    var w2 = texto(g, 'VISAS', 10 + w1, 11, 3.2, { peso: 700, estilo: 'italic', color: AZUL });
    var w3 = texto(g, ' · SELLOS / ', 10 + w1 + w2, 11, 3.2, { peso: 700, color: AZUL });
    texto(g, 'STAMPS', 10 + w1 + w2 + w3, 11, 3.2, { peso: 700, estilo: 'italic', color: AZUL });

    // fechas: entre los 6 meses de vida y hoy, en orden
    var hoy = new Date(), desde = D.nacimiento ? new Date(+D.nacimiento.slice(6), +D.nacimiento.slice(3, 5) - 1 + 6, 1) : new Date(hoy.getFullYear() - 3, 0, 1);
    if (desde > hoy) desde = new Date(hoy.getFullYear() - 1, 0, 1);
    var fechas = []; for (var i = 0; i < 10; i++) fechas.push(new Date(desde.getTime() + azar() * (hoy - desde)));
    fechas.sort(function (a, b) { return a - b; });
    var F = fechas.map(fechaSello);
    var g2 = gato;
    var S = [
      { f: 'ovalo', c: '#2B3F9E', x: 24, y: 30, t1: 'ARGENTINA · EZEIZA', t2: 'ENTRADA', t3: g2 ? 'CONTROL FELINO' : 'CONTROL CANINO', r: -0.12 },
      { f: 'rect', c: '#2E8B3E', x: 64, y: 28, t1: 'BRASIL · RÍO DE JANEIRO', t2: 'ADMITIDO', t3: 'PET VISA', r: 0.06 },
      { f: 'redondo', c: '#B83227', x: 24, y: 51, t1: 'URUGUAY · COLONIA', t2: 'ENTRADA', t3: g2 ? 'APTO PARA SIESTAS' : 'APTO PARA PASEOS', r: -0.08 },
      { f: 'estrellas', c: '#1F3A7A', x: 64, y: 50, t1: 'CHILE · SANTIAGO', t2: 'ENTRADA', t3: g2 ? 'ADMISIÓN GATUNA' : 'ADMISIÓN PERRUNA', r: -0.05 },
      { f: 'octogono', c: '#6A3D9A', x: 24, y: 72, t1: 'ESPAÑA · MADRID', t2: 'ADMITIDO', t3: g2 ? 'CONTROL DE BIGOTES' : 'CONTROL DE OLFATEO', r: -0.1 },
      { f: 'circulo', c: '#C0392B', x: 67, y: 72, t1: 'ESTADOS UNIDOS · MIAMI', t2: 'ADMITTED', t3: g2 ? 'FELINE VISA' : 'CANINE VISA', r: 0.12 },
      { f: 'ovalo', c: '#2E8B3E', x: 44, y: 90, t1: 'MÉXICO · CANCÚN', t2: 'ADMITIDO', t3: g2 ? 'INSPECCIÓN DE MIMOS' : 'INSPECCIÓN DE CARICIAS', r: 0.1 },
      { f: 'rect', c: '#6A3D9A', x: 20, y: 104, t1: 'COLOMBIA · BOGOTÁ', t2: 'ENTRADA', t3: g2 ? 'APTO FELINO' : 'APTO CANINO', r: -0.06 },
      { f: 'malvinas', c: '#2F6DB5', x: 51, y: 111, t1: 'ISLAS MALVINAS · ARGENTINA', t2: g2 ? 'VISITA GATUNA' : 'VISITA PERRUNA', r: 0.02 },
      { f: 'kume', c: ACENTO_OSC, x: 75, y: 100, r: -0.15 },
    ];
    // destinos elegidos por la familia: D.sellos = [{ lugar, fecha: 'AAAA-MM-DD' o '' }], hasta 9; el de küme va siempre
    if (D.sellos) S = S.filter(function (s, i) {
      if (s.f === 'kume') return D.cliente !== false; // sello exclusivo: se gana con la primera bolsa
      var v = D.sellos[i]; if (!v) return false;
      var malv = /malvinas/i.test(v.lugar);
      if (malv && s.f !== 'malvinas') { s.f = 'malvinas'; s.t2 = g2 ? 'VISITA GATUNA' : 'VISITA PERRUNA'; }
      else if (!malv && s.f === 'malvinas') { s.f = 'rect'; s.t2 = 'ENTRADA'; s.t3 = g2 ? 'VISITA GATUNA' : 'VISITA PERRUNA'; }
      else if (s.f === 'circulo' && !/miami/i.test(v.lugar)) { s.t2 = 'ADMITIDO'; s.t3 = g2 ? 'VISA FELINA' : 'VISA CANINA'; }
      s.t1 = v.lugar.toUpperCase().replace(/KÜME/g, 'küme');
      if (v.fecha) { var p = v.fecha.split('-'); F[i] = fechaSello(new Date(+p[0], +p[1] - 1, +p[2])); }
      return true;
    });
    S.forEach(function (s, i) {
      g.save(); g.translate(s.x, s.y); g.rotate(s.r + (azar() - 0.5) * 0.08); g.globalAlpha = 0.86; tinta(g, s.c); g.lineWidth = 0.45;
      var w = 34, h = 15;
      if (s.f === 'ovalo') {
        g.beginPath(); g.ellipse(0, 0, 18, 10, 0, 0, Math.PI * 2); g.stroke();
        g.lineWidth = 0.2; g.beginPath(); g.ellipse(0, 0, 16.6, 8.7, 0, 0, Math.PI * 2); g.stroke();
        texto(g, s.t1, 0, -4.8, 1.75, { peso: 700, align: 'center', color: s.c, max: 27 });
        texto(g, s.t2, 0, -2.3, 1.45, { peso: 700, align: 'center', color: s.c });
        cajaFecha(g, F[i], 1.8, 20, 2.3);
        texto(g, s.t3, 0, 6.3, 1.5, { peso: 700, align: 'center', color: s.c, max: 25 });
        desgaste(g, -18, -10, 36, 20);
      } else if (s.f === 'rect' || s.f === 'estrellas') {
        g.strokeRect(-w / 2, -h / 2, w, h); g.lineWidth = 0.2; g.strokeRect(-w / 2 + 1, -h / 2 + 1, w - 2, h - 2);
        texto(g, s.t1, 0, -3.6, 1.75, { peso: 700, align: 'center', color: s.c, max: w - 4 });
        texto(g, s.t2, 0, -1.4, 1.4, { peso: 700, align: 'center', color: s.c });
        cajaFecha(g, F[i], 2.6, 19, 2.3);
        texto(g, s.t3, 0, 6.1, 1.6, { peso: 700, align: 'center', color: s.c, max: w - 4 });
        if (s.f === 'estrellas') { texto(g, '★', -13.5, 2.6, 2.4, { color: s.c, align: 'center' }); texto(g, '★', 13.5, 2.6, 2.4, { color: s.c, align: 'center' }); }
        else { huella(g, -13.3, 1.6, 2.4, s.c); huella(g, 13.3, 1.6, 2.4, s.c); }
        desgaste(g, -w / 2, -h / 2, w, h);
      } else if (s.f === 'redondo') {
        redondeado(g, -w / 2, -h / 2, w, h, 4); g.stroke(); g.lineWidth = 0.2; redondeado(g, -w / 2 + 1, -h / 2 + 1, w - 2, h - 2, 3.2); g.stroke();
        texto(g, s.t1, 0, -3.5, 1.75, { peso: 700, align: 'center', color: s.c, max: w - 5 });
        texto(g, s.t2, 0, -1.3, 1.4, { peso: 700, align: 'center', color: s.c });
        texto(g, F[i], 0, 2.6, 2.6, { peso: 700, align: 'center', color: s.c });
        texto(g, s.t3, 0, 6, 1.55, { peso: 700, align: 'center', color: s.c, max: w - 5 });
        huella(g, -13, 1.2, 2.2, s.c); huella(g, 13, 1.2, 2.2, s.c);
        desgaste(g, -w / 2, -h / 2, w, h);
      } else if (s.f === 'octogono') {
        g.beginPath(); [[-17, -3], [-12, -8], [12, -8], [17, -3], [17, 3], [12, 8], [-12, 8], [-17, 3]].forEach(function (p, k) { k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.stroke();
        texto(g, s.t1, 0, -4.2, 1.75, { peso: 700, align: 'center', color: s.c, max: 25 });
        texto(g, s.t2, 0, -1.9, 1.4, { peso: 700, align: 'center', color: s.c });
        texto(g, F[i], 0, 2.2, 2.6, { peso: 700, align: 'center', color: s.c });
        texto(g, s.t3, 0, 5.9, 1.5, { peso: 700, align: 'center', color: s.c, max: 25 });
        desgaste(g, -17, -8, 34, 16);
      } else if (s.f === 'circulo') {
        g.beginPath(); g.arc(0, 0, 11, 0, Math.PI * 2); g.stroke(); g.lineWidth = 0.2; g.beginPath(); g.arc(0, 0, 9.8, 0, Math.PI * 2); g.stroke();
        textoEnArco(g, s.t1, 0, 0, 8.7, 1.4 * Math.min(1, 22 / s.t1.length), s.c, false);
        textoEnArco(g, s.t3, 0, 0, 8.6, 1.5, s.c, true);
        texto(g, s.t2, 0, -2.2, 1.35, { peso: 700, align: 'center', color: s.c });
        texto(g, F[i], 0, 1.4, 2.1, { peso: 700, align: 'center', color: s.c, max: 15 });
        huella(g, 0, 4.4, 2.2, s.c);
        desgaste(g, -11, -11, 22, 22);
      } else if (s.f === 'malvinas') {
        w = 33; h = 17;
        g.strokeRect(-w / 2, -h / 2, w, h);
        texto(g, s.t1, 0, -5, 1.6, { peso: 700, align: 'center', color: s.c, max: w - 3 });
        texto(g, s.t2, 0, -2.8, 1.35, { peso: 700, align: 'center', color: s.c });
        var mb = new Path2D(A.mapa.malv), sc = 0.9;
        g.save(); g.translate(-4.5, -3.8); g.scale(sc * 2.2, sc * 2.2); g.translate(-33.5, -87.6); g.fill(mb); g.restore();
        texto(g, F[i], 0, 7, 2.1, { peso: 700, align: 'center', color: s.c });
        desgaste(g, -w / 2, -h / 2, w, h);
      } else if (s.f === 'kume') {
        g.beginPath(); g.arc(0, 0, 10.5, 0, Math.PI * 2); g.stroke(); g.lineWidth = 0.2; g.beginPath(); g.arc(0, 0, 9.3, 0, Math.PI * 2); g.stroke();
        textoEnArco(g, 'küme TRAVEL APPROVED', 0, 0, 8.1, 1.45, s.c, false);
        textoEnArco(g, 'VIAJERO FRECUENTE', 0, 0, 8.1, 1.45, s.c, true);
        var vb = A.logo.vb, m = A.logo.m, lado = 9, sk = lado / 75;
        g.save(); g.translate(-lado / 2, -lado / 2); g.scale(sk, sk); g.translate(-333, -378.9); g.transform(m[0], m[1], m[2], m[3], m[4], m[5]);
        g.fill(LP[0]); g.fillStyle = '#F7F2E6'; g.fill(LP[1]); g.fill(LP[2]); g.restore();
        desgaste(g, -11, -11, 22, 22);
      }
      g.restore();
    });
    texto(g, '03', PW - 5, 120.5, 1.9, { color: GRIS, align: 'right' });
    return L.c;
  }

  // Las dos páginas juntas, para imprimir (176 × 125 mm)
  function pasPliego(datos, sellos) {
    var L = lienzo(PW * 2, PH), g = L.g;
    g.drawImage(datos, 0, 0, PW, PH); g.drawImage(sellos, PW, 0, PW, PH);
    var sombra = g.createLinearGradient(PW - 6, 0, PW + 6, 0);
    sombra.addColorStop(0, 'rgba(0,0,0,0)'); sombra.addColorStop(0.5, 'rgba(0,0,0,.14)'); sombra.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = sombra; g.fillRect(PW - 6, 0, 12, PH);
    return L.c;
  }

  // Imagen para compartir: el pasaporte abierto sobre la mesa
  function pasLibro(pliego) {
    var M = 9, L = lienzo(PW * 2 + M * 2, PH + M * 2), g = L.g, W = PW * 2 + M * 2, H = PH + M * 2;
    g.fillStyle = '#EFE6D6'; g.fillRect(0, 0, W, H);
    g.save(); g.shadowColor = 'rgba(0,0,0,.35)'; g.shadowBlur = 4 * S; g.shadowOffsetY = 1.2 * S;
    g.fillStyle = '#1F3B4D'; redondeado(g, M - 3.2, M - 2.6, PW * 2 + 6.4, PH + 5.4, 3.5); g.fill(); g.restore();
    g.fillStyle = '#E9E2D2'; redondeado(g, M - 1.1, M - 0.8, PW * 2 + 2.2, PH + 1.8, 1.5); g.fill();
    g.drawImage(pliego, M, M, PW * 2, PH);
    return L.c;
  }

  // ---------- armado de la página ----------
  function cargar(src) {
    return new Promise(function (ok) {
      var i = new Image(); i.onload = function () { ok(i); }; i.onerror = function () { ok(null); }; i.src = src;
    });
  }
  var hojas = document.getElementById('hojas'), principales = [];
  var fuentes = ['400 10px kHelv', '700 10px kHelv', 'italic 400 10px kHelv', '700 10px kFirma'];
  var listas = document.fonts ? Promise.all(fuentes.map(function (f) { return document.fonts.load(f).catch(function () {}); })) : Promise.resolve();
  Promise.all([cargar(D.foto), listas]).then(function (r) {
    var img = r[0];
    var piezas, pliego;
    if (D.tipo === 'dni') {
      piezas = [['Frente', dniFrente(img)], ['Dorso', dniDorso()]];
      principales = [piezas[0][1]];
    } else {
      pliego = pasPliego(pasDatos(img), pasSellos());
      piezas = [['Contratapa y tapa', pasPliego(pasContratapa(), pasTapa())], ['Páginas 2 y 3', pliego]];
      principales = [pasLibro(pliego)];
    }
    piezas.forEach(function (p) {
      var fig = document.createElement('figure');
      var im = document.createElement('img');
      im.src = p[1].toDataURL('image/png');
      im.alt = p[0]; im.style.width = p[1].mm[0] + 'mm';
      im.dataset.mm = p[1].mm[0];
      fig.appendChild(im);
      var cap = document.createElement('figcaption'); cap.textContent = p[0]; fig.appendChild(cap);
      hojas.appendChild(fig);
    });
  }).catch(function (e) { console.error('küme documentos:', e); hojas.textContent = 'No se pudo armar el documento. Recargue la página.'; });

  document.getElementById('imprimir').addEventListener('click', function () { window.print(); });
  document.getElementById('bajar').addEventListener('click', function () {
    var c = principales[0]; if (!c) return;
    var nombre = (D.tipo === 'dni' ? 'DNI kume ' : 'Pasaporte kume ') + D.nombre.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-zA-Z0-9 _-]/g, '');
    c.toBlob(function (b) {
      var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nombre + '.png';
      document.body.appendChild(a); a.click(); a.remove();
    }, 'image/png');
  });
})();
