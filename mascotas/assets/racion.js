// küme · calculadora de ración
// ESTOS NÚMEROS SON DE EJEMPLO, no son los de küme. Para poner los reales alcanza con cambiar este archivo:
//  - tramos: [hasta cuántos kg pesa, gramos por día]. El último va con Infinity («más de…»).
//  - edad y actividad: cuánto se suma o se resta, en porcentaje.
//  - ejemplo: pasar a false cuando los números sean los definitivos (saca los carteles de ejemplo).
// Si la fórmula de küme no es una tabla, se cambia solo gramosPorDia().
window.RACION = {
  ejemplo: true,
  perro: {
    producto: 'küme Perros', foto: '../assets/img/pack-perros.webp', bolsas: [3, 15],
    tramos: [[5, 100], [10, 200], [20, 300], [30, 400], [45, 500], [Infinity, 600]],
    edad: { cachorro: 50, adulto: 0, mayor: -10 },
    actividad: { tranquila: -10, normal: 0, intensa: 20 },
  },
  gato: {
    producto: 'küme Gatos', foto: '../assets/img/pack-gatos.webp', bolsas: [1.5, 10],
    tramos: [[3, 40], [5, 60], [7, 80], [Infinity, 100]],
    edad: { cachorro: 50, adulto: 0, mayor: -10 },
    actividad: { tranquila: -10, normal: 0, intensa: 20 },
  },
};
window.gramosPorDia = function (especie, kg, edad, actividad) {
  const t = RACION[especie], tramo = t.tramos.find(x => kg <= x[0]);
  const g = tramo[1] * (1 + t.edad[edad] / 100) * (1 + t.actividad[actividad] / 100);
  return Math.max(5, Math.round(g / 5) * 5);
};
