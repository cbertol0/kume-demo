// küme · calculadora de ración
// ESTOS NÚMEROS SON DE EJEMPLO, no son los de küme.
// ¡NO PONER ACÁ LOS NÚMEROS REALES! La fórmula es exclusiva de Sandra y este archivo lo puede abrir cualquiera.
// En el sitio real la tabla queda en la base de datos, la cuenta se hace en el servidor y el navegador recibe solo el resultado.
//  - tramos: [hasta cuántos kg pesa, gramos por día]. El último va con Infinity («más de…»).
//  - edad y actividad: cuánto se suma o se resta, en porcentaje.
window.RACION = {
  ejemplo: true,
  perro: {
    producto: 'küme Perros', bolsas: [3, 15],
    // qué bolsa se muestra: cachorro, mordida pequeña; adulto y mayor, croqueta standard
    bolsa: edad => edad === 'cachorro' ? { foto: 'assets/bolsa-perros-mordida-pequena.webp', tipo: 'Mordida pequeña' } : { foto: 'assets/bolsa-perros-standard.webp', tipo: 'Croqueta standard' },
    tramos: [[5, 100], [10, 200], [20, 300], [30, 400], [45, 500], [Infinity, 600]],
    edad: { cachorro: 50, adulto: 0, mayor: -10 },
    actividad: { tranquila: -10, normal: 0, intensa: 20 },
  },
  gato: {
    producto: 'küme Gatos', bolsas: [1.5, 10],
    bolsa: () => ({ foto: '../assets/img/pack-gatos.webp', tipo: '' }),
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
