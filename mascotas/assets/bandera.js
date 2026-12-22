// Bandera argentina flameando (canvas chico, sin imágenes). Se detiene fuera de pantalla y si se pidió menos movimiento.
(function () {
  const c = document.getElementById('bandera'); if (!c) return;
  const AN = 76, AL = 48, ONDA = 5, MASTIL = 4, D = Math.min(3, Math.max(2, window.devicePixelRatio || 1));
  const W = AN + MASTIL + 3, H = 78;
  c.width = W * D; c.height = H * D; c.style.width = W + 'px'; c.style.height = H + 'px';
  const g = c.getContext('2d');

  // el paño plano
  const p = document.createElement('canvas'); p.width = AN * D; p.height = AL * D;
  const f = p.getContext('2d'); f.scale(D, D);
  f.fillStyle = '#74ACDF'; f.fillRect(0, 0, AN, AL);
  f.fillStyle = '#fff'; f.fillRect(0, AL / 3, AN, AL / 3);
  f.save(); f.translate(AN / 2, AL / 2); f.fillStyle = '#F6B40E'; f.strokeStyle = '#85340A';
  for (let i = 0; i < 32; i++) { // 16 rayos rectos y 16 ondulados
    f.save(); f.rotate(i * Math.PI / 16); f.beginPath();
    if (i % 2) { f.moveTo(-0.45, 3); f.quadraticCurveTo(0.7, 4.6, -0.1, 6.6); f.quadraticCurveTo(1, 4.8, 0.45, 3); } else { f.moveTo(-0.55, 3); f.lineTo(0, 7.2); f.lineTo(0.55, 3); }
    f.fill(); f.restore();
  }
  f.beginPath(); f.arc(0, 0, 3.4, 0, Math.PI * 2); f.fill(); f.lineWidth = 0.35; f.stroke();
  f.fillStyle = '#85340A'; [-1.15, 1.15].forEach(x => { f.beginPath(); f.arc(x, -0.6, 0.35, 0, Math.PI * 2); f.fill(); });
  f.lineWidth = 0.3; f.beginPath(); f.arc(0, 0.7, 1, 0.3, Math.PI - 0.3); f.stroke();
  f.restore();

  function dibujar(t) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, c.width, c.height);
    const x0 = (MASTIL - 1) * D, y0 = 9 * D;
    for (let x = 0; x < p.width; x++) {
      const u = x / p.width, fase = u * 7.5 - t * 3.6, k = Math.min(1, u * 1.6);
      const y = y0 + (Math.sin(fase) * ONDA * k + Math.sin(fase * 0.55 + 1) * 1.6 * k) * D;
      g.drawImage(p, x, 0, 1, p.height, x0 + x, y, 1, p.height);
      const luz = Math.cos(fase) * k; // sombra en los pliegues
      g.fillStyle = luz > 0 ? `rgba(20,40,70,${luz * 0.2})` : `rgba(255,255,255,${-luz * 0.22})`;
      g.fillRect(x0 + x, y, 1, p.height);
    }
    g.fillStyle = '#8A6B4A'; g.fillRect(D, 5 * D, 2 * D, c.height - 5 * D);
    g.fillStyle = '#F6B40E'; g.beginPath(); g.arc(2 * D, 4 * D, 2 * D, 0, Math.PI * 2); g.fill();
  }

  const quieto = window.matchMedia('(prefers-reduced-motion: reduce)');
  let pide = 0, visible = true;
  const paso = ms => { dibujar(ms / 1000); pide = visible && !quieto.matches ? requestAnimationFrame(paso) : 0; };
  const seguir = () => { if (!pide) pide = requestAnimationFrame(paso); };
  dibujar(0.6); seguir();
  if (window.IntersectionObserver) new IntersectionObserver(e => { visible = e[e.length - 1].isIntersecting; if (visible) seguir(); }).observe(c);
})();
