{
// ---------- datos de prueba (viven solo en esta pestaña) ----------
const hoyISO = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const haceDias = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const S = {
  usuario: null,
  mascotas: [
    { id: 1, codigo: 'yfyxhg3', nombre: 'Goyo', apellido: 'El Teckel de Pelo Duro', especie: 'perro', sexo: 'macho', nac: '2021-05-14', foto: 'assets/goyo-foto.jpg', peso: '8,2', forma: 'salchicha con pelos y chalequito', pelo: 'Colorado, de pelo duro', senas: 'Es chueco de atrás', actividades: 'Subirse a la mesada, vigilar los cuervos negros, dormir panza arriba y pedir küme', leGusta: 'Los paseos largos', noLeGusta: 'La aspiradora', plato: 'küme perros', come: 'si', bolsa: { kg: 3, desde: haceDias(9) }, perdido: false, mensaje: 'Es amigable pero se asusta con las motos.' },
    { id: 2, codigo: 'yqzc22k', nombre: 'Francesca', apellido: 'La Capo de la Casa', especie: 'gato', sexo: 'hembra', nac: '2022-08-20', foto: 'assets/francesca-foto.jpg', peso: '4,3', forma: 'jarrón cuando se sienta', pelo: 'Blanca, negra y naranja', senas: 'Antifaz negro y cola rayada', actividades: 'Esconderse, hacerse buscar por Goyo, repartir cachetazos y pedir küme', leGusta: 'Los escondites', noLeGusta: 'Que la encuentren', plato: 'küme gatos', come: 'si', bolsa: { kg: 1.5, desde: haceDias(3) }, perdido: false, mensaje: '' },
  ],
  medallas: [{ codigo: 'A68W2J', lote: 1, mascota: null }, { codigo: '44FZJ7', lote: 1, mascota: null }, { codigo: 'JKE9EF', lote: 1, mascota: null }],
  lotes: [{ id: 1, cantidad: 3, nota: 'Prueba de tamaños Via 3D Funes', fecha: hoyISO() }],
  avisos: 0, sigId: 3, correo: null, editar: null, ver: null, medallaEscaneada: null, pendiente: null, docTipo: 'dni', docId: 1, racionId: null,
  quiereDni: false, propia: false, bolsaId: null, primeras: 0, perdidoId: null,
};
const CLIENTES = [ // ejemplo para el panel de Sandra
  ['10/12/2026', 'Mariana', 'mariana@ejemplo.com', 'CABA', 1, 0, 'Sí', 'Sí'],
  ['09/12/2026', 'Jorge', 'jorge@ejemplo.com', 'Rosario', 2, 1, 'Sí', 'Todavía no'],
  ['07/12/2026', 'Lucía', 'lucia@ejemplo.com', 'CABA', 0, 2, 'No', 'Sí'],
  ['05/12/2026', 'Pedro', 'pedro@ejemplo.com', 'Córdoba', 1, 0, 'Sí', 'Primera bolsa'],
  ['02/12/2026', 'Sofía', 'sofia@ejemplo.com', 'La Plata', 1, 1, 'Sí', 'Todavía no'],
];
const ABC = 'abcdefghjkmnpqrstuvwxyz23456789';
const nuevoCodigo = (n, may) => { let c = ''; for (let i = 0; i < n; i++) c += ABC[Math.floor(Math.random() * ABC.length)]; return may ? c.toUpperCase().replace(/[^A-Z0-9]/g, 'X') : c; };
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];

// ---------- utilidades ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ir = v => { if (location.hash === '#' + v) render(); else location.hash = v; };
const mascota = id => S.mascotas.find(m => m.id === id);
const TIENDA = 'https://tienda.kume.com.ar/';
const abrirTienda = () => window.open(TIENDA, '_blank', 'noopener');
const esCliente = m => m.come === 'si' || !!m.bolsa;
const fechaLarga = d => `${d.getDate()} de ${MESES[d.getMonth()]}`;
const qrTexto = c => 'HTTPS://KUME.COM.AR/M/' + c.toUpperCase();
const lista = a => a.length > 1 ? a.slice(0, -1).join(', ') + ' y ' + a[a.length - 1] : a[0] || '';
function edad(f) {
  if (!f) return '';
  const a = new Date(f + 'T12:00'), h = new Date();
  let m = (h.getFullYear() - a.getFullYear()) * 12 + h.getMonth() - a.getMonth();
  if (h.getDate() < a.getDate()) m--;
  return m >= 12 ? Math.floor(m / 12) + (m < 24 ? ' año' : ' años') : m >= 1 ? m + (m === 1 ? ' mes' : ' meses') : 'Recién llegado';
}
const especieTxt = m => m.especie === 'gato' ? (m.sexo === 'hembra' ? 'Gata' : 'Gato') : (m.sexo === 'hembra' ? 'Perra' : 'Perro');
function qrSVG(texto) {
  const q = qrcode(0, 'Q'); q.addData(texto, /^[0-9A-Z $%*+\-.\/:]*$/.test(texto) ? 'Alphanumeric' : 'Byte'); q.make();
  const n = q.getModuleCount(); let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (q.isDark(y, x)) d += `M${x + 2} ${y + 2}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n + 4} ${n + 4}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#231F20"/></svg>`;
}
function bajar(blob, nombre) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = nombre; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); }
let toastT;
function aviso(t) { let e = $('.toast'); if (!e) { e = document.createElement('div'); e.className = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = t; clearTimeout(toastT); toastT = setTimeout(() => e.remove(), 4200); }
let flash = null;
const flashHTML = () => { const f = flash; flash = null; return f ? `<p class="aviso ${f[0]}" role="status">${esc(f[1])}</p>` : ''; };

function menu() {
  $('#menu').innerHTML = S.usuario ? `<a href="#panel">Mis mascotas</a><a href="#calculadora">Calculadora</a><a href="#cuenta">Mi cuenta</a>` : `<a href="#ingreso">Ingresar</a>`;
  const v = (location.hash || '#inicio').slice(1);
  document.querySelectorAll('#atajos button').forEach(b => b.setAttribute('aria-current', String(b.dataset.ir === v)));
}

// ---------- vistas ----------
const V = {};

// ---------- clave (en el demo no se guarda ni se compara: sirve cualquiera) ----------
const campoClave = (id, texto, auto = 'new-password') => `<label for="${id}">${texto}</label>
    <div class="clave"><input id="${id}" type="password" required ${auto === 'new-password' ? 'minlength="8"' : ''} maxlength="72" autocomplete="${auto}"><button type="button" class="ver" data-ver="${id}" aria-label="Mostrar la clave">Ver</button></div>`;
const clavesNuevas = () => campoClave('k-nueva', 'Elija una clave <span class="opc">(8 caracteres o más)</span>') + campoClave('k-otra', 'Repita la clave');
const notaClave = '<p class="nota-demo">En este demo sirve cualquier clave y no se guarda. No ponga una que use de verdad.</p>';
document.addEventListener('click', e => {
  const b = e.target.closest('[data-ver]'); if (!b) return;
  const i = document.getElementById(b.dataset.ver), ver = i.type === 'password'; i.type = ver ? 'text' : 'password'; b.textContent = ver ? 'Ocultar' : 'Ver';
});
// ---------- entrar: con la cuenta de prueba, o con una nueva (que empieza vacía) ----------
function entrarPrueba(email) {
  if (S.propia) { S.mascotas = JSON.parse(INICIALES); S.medallas.forEach(x => { x.mascota = null; }); S.propia = false; S.docId = 1; }
  S.usuario = { email: email || 'sandra@ejemplo.com', nombre: 'Sandra', localidad: 'CABA', novedades: true, avisoBolsa: true };
}
// el DNI se hace siempre con cuenta: primero ingresa (o la crea) y después sigue acá
function hacerDni() {
  if (!S.usuario) { S.quiereDni = true; ir('ingreso'); return; }
  S.quiereDni = false; S.editar = null;
  if (!S.mascotas.length) { ir('mascota'); return; }
  flash = ['ok', 'Toque «Su DNI» en la mascota que quiera, o agregue otra.']; ir('panel');
}
function clavesIguales() { const a = $('#k-nueva'), b = $('#k-otra'); b.setCustomValidity(a.value === b.value ? '' : 'Las dos claves tienen que ser iguales.'); return b.reportValidity(); }

V.inicio = () => `
  ${flashHTML()}<section class="hero hero-dni">
    <p class="volanta">Para perros y gatos</p>
    <h1>Su mascota, con los papeles en regla</h1>
    <p class="bajada">Con su foto, su nombre y todas sus mañas.</p>
    <div class="dni-muestra"><div class="dni-gira">
      <img src="assets/dni-ejemplo.webp" width="1000" height="631" alt="DNI küme de Goyo, un teckel de pelo duro">
      <img src="assets/dni-ejemplo-gato.webp" width="1000" height="631" alt="DNI küme de Francesca, una gata blanca, negra y naranja">
    </div></div>
    <ul class="trio">
      <li><span class="cuadro"><img src="assets/pasaporte-ejemplo.webp" width="420" height="597" alt=""></span><b>Su pasaporte</b><span>Con los destinos que usted elija</span></li>
      <li><span class="cuadro"><span class="qr-muestra">${qrSVG(qrTexto(JSON.parse(INICIALES)[0].codigo))}</span></span><b>Su QR</b><span>Si se pierde, le avisan a usted</span></li>
      <li><span class="cuadro"><img src="assets/bolsa-perros-standard.webp" alt=""></span><b>La calculadora</b><span>Cuánto come y cuánto dura la bolsa</span></li>
    </ul>
    <button class="boton" type="button" id="hacer-dni">Empezar por su DNI</button>
    <p class="centrado"><button type="button" class="link" id="ya-tengo">Ya tengo mi cuenta</button></p>
  </section>`;
V.inicio.listo = () => { $('#hacer-dni').addEventListener('click', hacerDni); $('#ya-tengo').addEventListener('click', () => { S.quiereDni = false; ir('ingreso'); }); };

V.ingreso = () => `${flashHTML()}
  <form class="tarjeta" id="f-ingreso">
    <h1>Ingrese a su cuenta</h1>
    ${S.quiereDni ? '<p>Y enseguida hacemos el DNI de su mascota.</p>' : ''}
    <label for="email">Su correo electrónico</label>
    <input id="email" type="email" required placeholder="nombre@correo.com" value="sandra@ejemplo.com">
    ${campoClave('clave', 'Su clave', 'current-password')}
    <p class="chico olvido"><button type="button" class="link" id="olvido">Olvidé mi clave</button></p>
    <button class="boton" type="submit">Ingresar</button>
    <p class="chico centrado" style="margin:18px 0 8px">¿Es la primera vez?</p>
    <button class="boton secundario" type="button" id="crear" style="width:100%">Crear mi cuenta</button>
  </form>
  ${notaClave}
  <p class="centrado chico">O, para ir directo: <button type="button" class="link" id="atajo-cuenta">entrar con la cuenta de prueba (Goyo y Francesca)</button></p>`;
V.ingreso.listo = () => {
  const correoOk = () => { const i = $('#email'); if (!i.value.trim()) { i.reportValidity(); return ''; } return i.reportValidity() ? i.value.trim().toLowerCase() : ''; };
  $('#f-ingreso').addEventListener('submit', e => {
    e.preventDefault(); const email = correoOk(); if (!email) return;
    entrarPrueba(email);
    if (S.pendiente) { ir('activar'); return; }
    if (S.quiereDni) hacerDni(); else ir('panel');
  });
  $('#crear').addEventListener('click', () => ir('crear'));
  $('#olvido').addEventListener('click', () => {
    const email = correoOk(); if (!email) return;
    S.correo = { para: email, asunto: 'Elija una clave nueva', titulo: '¿Olvidó su clave?', texto: ['No pasa nada. Toque el botón y elija una nueva.'], boton: 'Elegir una clave nueva', accion: 'clave', nota: 'El enlace vale por 30 minutos y se usa una sola vez. Si usted no lo pidió, ignore este correo: su clave sigue siendo la misma.' };
    ir('correo');
  });
  $('#atajo-cuenta').addEventListener('click', () => { entrarPrueba(); if (S.quiereDni) hacerDni(); else ir('panel'); });
};

V.crear = () => `
  <form class="tarjeta" id="f-crear">
    <h1>Cree su cuenta</h1>
    <p>Le enviamos un correo para confirmar que es suyo${S.quiereDni ? ', y seguimos con el DNI' : ''}.</p>
    <label for="n-email">Su correo electrónico</label>
    <input id="n-email" type="email" required placeholder="nombre@correo.com" autocomplete="email">
    <button class="boton" type="submit">Crear mi cuenta</button>
    <p class="chico centrado" style="margin:14px 0 0"><a href="#ingreso">Ya tengo mi cuenta</a></p>
  </form>
  <p class="nota-demo">En este demo puede poner cualquier correo: no se guarda ni se envía nada.</p>`;
V.crear.listo = () => $('#f-crear').addEventListener('submit', e => {
  e.preventDefault(); const email = $('#n-email').value.trim().toLowerCase(); S.emailNuevo = email;
  S.correo = { para: email, asunto: 'Confirme su correo para crear su cuenta de küme', titulo: 'Le damos la bienvenida a küme', texto: ['Para confirmar que este correo es suyo y elegir su clave, toque el botón.'], boton: 'Confirmar mi correo', accion: 'bienvenida', nota: 'El enlace vale por 30 minutos y se usa una sola vez. Si usted no lo pidió, ignore este correo: no pasa nada.' };
  ir('correo');
});

V.correo = () => {
  const c = S.correo; if (!c) return V.inicio();
  return `<p class="nota-demo">Así le llega el correo a la persona. En el sitio real se envía de verdad desde no-responder@kume.com.ar.</p>
  <div class="correo">
    <div class="cab"><b>De:</b> küme &lt;no-responder@kume.com.ar&gt;<br><b>Para:</b> ${esc(c.para)}<br><b>Asunto:</b> ${esc(c.asunto)}</div>
    <div class="cuerpo">
      <img src="assets/logo-kume.png" alt="küme" style="height:34px;width:auto;margin:4px 0 14px">
      ${c.foto ? `<img src="${esc(c.foto)}" alt="" class="foto-correo">` : ''}
      <h2>${esc(c.titulo)}</h2>
      ${c.texto.map(t => `<p style="white-space:pre-line">${esc(t)}</p>`).join('')}
      ${c.boton ? `<button class="boton" id="btn-correo" type="button" style="width:auto">${esc(c.boton)}</button>` : ''}
      <p class="chico">${esc(c.nota || '')}</p>
      <p class="chico" style="border-top:1px solid #EBEDED;padding-top:10px">El primer alimento holístico de Latinoamérica, orgullosamente argentino.</p>
      ${c.baja ? '<p class="chico">¿No quiere recibir más este tipo de correos? <button type="button" class="link" id="baja">Darme de baja</button></p>' : ''}
    </div>
  </div>
  ${c.volver ? `<p class="centrado"><button class="boton secundario" id="btn-volver" type="button">${esc(c.volver[0])}</button></p>` : ''}`;
};
V.correo.listo = () => {
  const b = $('#btn-correo'), c = S.correo;
  if (b) b.addEventListener('click', () => { if (c.accion === 'wa') aviso('En el celular abre WhatsApp con el número que dejó quien lo encontró.'); else if (c.accion === 'tienda') abrirTienda(); else ir(c.accion); });
  const q = $('#baja'); if (q) q.addEventListener('click', () => aviso('Con un toque queda dado de baja, sin tener que ingresar a la cuenta.'));
  const v = $('#btn-volver'); if (v) v.addEventListener('click', () => ir(c.volver[1]));
};

V.bienvenida = () => `
  <form class="tarjeta" id="f-bien">
    <h1>Le damos la bienvenida</h1>
    <p class="chico">Su correo es <b>${esc(S.emailNuevo || 'sandra@ejemplo.com')}</b>. Elija su clave y empezamos.</p>
    <label for="nombre">Su nombre</label><input id="nombre" required maxlength="80" >
    <label for="localidad">Localidad <span class="opc">(optativo)</span></label><input id="localidad" maxlength="80" placeholder="Por ejemplo: Rosario" >
    ${clavesNuevas()}
    <label class="check"><input type="checkbox" id="acepta" required> <span>Leí y acepto la <a href="#privacidad" target="_blank">política de privacidad</a>.</span></label>
    <label class="check"><input type="checkbox" id="novedades"> <span>Quiero que küme salude a mi mascota en su cumpleaños y me mande consejos y novedades por correo. <span class="opc">(Optativo, se puede dar de baja cuando quiera.)</span></span></label>
    <button class="boton" type="submit">Crear mi cuenta</button>
  </form>
  ${notaClave}`;
V.clave = () => `
  <form class="tarjeta" id="f-clave">
    <h1>Elija una clave nueva</h1>
    ${clavesNuevas()}
    <button class="boton" type="submit">Guardar la clave</button>
  </form>
  ${notaClave}`;
V.clave.listo = () => {
  $('#k-otra').addEventListener('input', e => e.target.setCustomValidity(''));
  $('#f-clave').addEventListener('submit', e => { e.preventDefault(); if (!clavesIguales()) return; flash = ['ok', 'Listo: ya puede ingresar con su clave nueva.']; ir('ingreso'); });
};
V.bienvenida.listo = () => { $('#k-otra').addEventListener('input', e => e.target.setCustomValidity('')); $('#f-bien').addEventListener('submit', e => {
  e.preventDefault(); if (!clavesIguales()) return;
  S.usuario = { email: S.emailNuevo || 'sandra@ejemplo.com', nombre: $('#nombre').value.trim() || 'Sandra', localidad: $('#localidad').value.trim(), novedades: $('#novedades').checked, avisoBolsa: false, nueva: true };
  S.mascotas = []; S.propia = true; S.quiereDni = false; S.medallas.forEach(x => { x.mascota = null; }); // la cuenta nueva empieza vacía
  ir(S.pendiente ? 'activar' : 'mascota');
}); };

function requiereCuenta() { if (!S.usuario) entrarPrueba(); }

// ---------- la bolsa: cuándo la abrió y para cuántos días le queda ----------
function quedan(m) {
  const kg = parseFloat(String(m.peso || '').replace(',', '.')); if (!m.bolsa || !(kg > 0)) return null;
  const total = dura(m.bolsa.kg, gramosPorDia(m.especie, kg, etapaDe(m), 'normal')), abrio = new Date(m.bolsa.desde + 'T12:00'), hoy = new Date(hoyISO() + 'T12:00');
  const fin = new Date(abrio); fin.setDate(fin.getDate() + total);
  return { total, dias: total - Math.round((hoy - abrio) / 864e5), fin };
}
function bolsaHTML(m) {
  const n = esc(m.nombre), q = quedan(m), boton = t => `<button type="button" class="boton secundario" data-bolsa="${m.id}">${t}</button>`;
  if (q) {
    const pocos = q.dias <= 7, pc = Math.max(0, Math.min(100, Math.round(q.dias / q.total * 100)));
    return `<div class="bolsa ${pocos ? 'pocos' : ''}">
      <p>${q.dias > 0 ? `A ${n} le queda küme para <b>${q.dias === 1 ? '1 día' : q.dias + ' días'}</b>` : `La bolsa de ${n} ya tendría que haberse terminado`}</p>
      <div class="nivel" aria-hidden="true"><i style="width:${pc}%"></i></div>
      ${RACION.ejemplo ? '<p class="chico">Estimado con números de ejemplo.</p>' : ''}
      ${pocos ? `<a class="boton" href="${TIENDA}" target="_blank" rel="noopener">Pedir otra bolsa</a>` : ''}
      ${boton('Abrí una bolsa nueva')}</div>`;
  }
  return esCliente(m) ? `<div class="bolsa"><p>¿Abrió una bolsa hace poco? Le avisamos antes de que se termine.</p>${boton('Abrí una bolsa')}</div>`
    : `<div class="bolsa"><p>¿${n} ya probó küme? Con su primera bolsa gana un sello exclusivo en el pasaporte.</p>${boton('Abrí mi primera bolsa')}</div>`;
}
V.bolsa = () => {
  requiereCuenta(); const m = mascota(S.bolsaId) || S.mascotas[0]; if (!m) return sinMascotas;
  const t = RACION[m.especie], sinPeso = !(parseFloat(String(m.peso || '').replace(',', '.')) > 0);
  return `<form class="tarjeta" id="f-bolsa">
    <h1>${esCliente(m) ? 'Una bolsa nueva para' : 'La primera bolsa de'} <span class="nombre">${esc(m.nombre)}</span></h1>
    <fieldset class="opciones"><legend>¿De cuántos kilos?</legend>${t.bolsas.map((b, i) => `<label><input type="radio" name="kg" value="${b}" ${i ? '' : 'checked'}> ${numero(b)} kg</label>`).join('')}</fieldset>
    <label for="b-desde">¿Cuándo la abrió?</label><input id="b-desde" type="date" required max="${hoyISO()}" value="${hoyISO()}">
    ${sinPeso ? `<label for="b-peso">¿Cuánto pesa ${esc(m.nombre)}? <span class="opc">(en kg, para calcular cuánto le dura)</span></label><input id="b-peso" inputmode="decimal" required maxlength="5" placeholder="8,2">` : ''}
    <label class="check"><input type="checkbox" id="b-aviso" ${S.usuario.avisoBolsa ? 'checked' : ''}> <span>Avísenme por correo antes de que se termine. <span class="opc">(Optativo, se puede dar de baja cuando quiera.)</span></span></label>
    <button class="boton" type="submit">Guardar</button>
  </form>`;
};
V.bolsa.listo = () => {
  const f = $('#f-bolsa'); if (!f) return; const m = mascota(S.bolsaId) || S.mascotas[0], p = $('#b-peso');
  if (p) p.addEventListener('input', () => p.setCustomValidity(''));
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (p) { const kg = parseFloat(p.value.replace(',', '.')), tope = m.especie === 'gato' ? 15 : 100; if (!(kg > 0) || kg > tope) { p.setCustomValidity(`Escriba el peso en kilos, hasta ${tope}.`); p.reportValidity(); return; } m.peso = p.value.trim().replace('.', ','); }
    const primera = !esCliente(m); m.bolsa = { kg: +f.kg.value, desde: $('#b-desde').value }; m.come = 'si'; S.usuario.avisoBolsa = $('#b-aviso').checked;
    const q = quedan(m), hasta = q.dias > 0 ? ` La bolsa le alcanza hasta el ${fechaLarga(q.fin)}, más o menos.` : '';
    if (primera) S.primeras++;
    flash = ['ok', primera ? `¡${m.nombre} ya es de la Comunidad küme! Ganó un sello exclusivo en su pasaporte.${hasta}` : `Anotado.${hasta}`]; ir('panel');
  });
};

V.panel = () => {
  requiereCuenta();
  const tarjetas = S.mascotas.map(m => {
    const meds = S.medallas.filter(x => x.mascota === m.id).map(x => x.codigo);
    return `<article class="ficha-mini es-${m.especie} ${m.perdido ? 'perdida' : ''}">
      <img src="${esc(m.foto || 'assets/sin-foto.svg')}" alt="" class="foto">
      <div class="datos">
        <h2 class="nombre">${esc(m.nombre)}</h2>
        <p class="chico">${especieTxt(m)}${m.nac ? ' · ' + edad(m.nac) : ''}</p>
        ${m.forma ? `<p class="forma">Tiene forma de ${esc(m.forma)}.</p>` : ''}
        ${m.perdido ? '<p class="etiqueta-perdido">Me perdí: activo</p>' : ''}
        ${meds.length ? `<p class="chico">Medalla küme: <b>${meds.join(', ')}</b></p>` : ''}
        <div class="acciones"><a href="#" data-ficha="${m.id}">Ver ficha</a><a href="#" data-editar="${m.id}">Editar</a></div>
        <div class="documentos">
          <button class="boton secundario" data-doc="dni" data-id="${m.id}">Su DNI</button>
          <button class="boton secundario" data-doc="pasaporte" data-id="${m.id}">Su pasaporte</button>
          <button class="boton" data-racion="${m.id}">¿Cuánto come?</button>
        </div>
      </div>
      ${bolsaHTML(m)}
      <div class="qr-caja"><div class="qr">${qrSVG(qrTexto(m.codigo))}</div>
        <div class="qr-botones"><span class="chico">Para llevar siempre en el collar.</span><button type="button" class="link" data-bajarqr>Bajar QR (SVG)</button></div></div>
      <div class="perdido-form">${m.perdido
        ? `${m.wa ? `<p class="chico">Su WhatsApp (<b>${esc(m.wa.visto)}</b>) se puede usar desde la ficha hasta el ${fechaLarga(new Date(m.wa.hasta + 'T12:00'))}. <button type="button" class="link" data-sin-wa="${m.id}">Quitar mi número</button></p>` : ''}<button class="boton secundario" data-perdido="${m.id}">¡Ya apareció!</button>`
        : `<button class="boton discreto" data-perdido="${m.id}">¿Se perdió? Active «Me perdí»</button>`}</div>
    </article>`;
  }).join('');
  return `${flashHTML()}
  <div class="titulo-fila"><div><h1>Hola, ${esc(S.usuario.nombre)}</h1>${S.mascotas.length ? `<p class="bajada">Acá ${S.mascotas.length > 1 ? 'están' : 'está'} ${esc(lista(S.mascotas.map(m => m.nombre)))}.</p>` : ''}</div><button class="boton" id="agregar" style="width:auto;margin:0">+ Agregar mascota</button></div>
  <div class="grilla">${tarjetas || '<p>Todavía no cargó ninguna mascota.</p>'}</div>
  <form class="tarjeta vincular" id="f-vincular">
    <h2>¿Tiene una medalla küme?</h2>
    <p class="chico">Escanéela con la cámara del celular o escriba el código que tiene impreso al lado del QR. Para probar: <b>A68W2J</b>.</p>
    <div class="fila-input"><label class="sr" for="cod">Código de la medalla</label>
      <input id="cod" maxlength="12" autocomplete="off" placeholder="K7M2QX"><button class="boton" type="submit">Activar</button></div>
  </form>`;
};
V.panel.ancho = true;
V.panel.listo = () => {
  $('#agregar').addEventListener('click', () => { if (S.mascotas.length >= 10) return aviso('Hasta 10 mascotas por cuenta.'); S.editar = null; ir('mascota'); });
  document.querySelectorAll('[data-ficha]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); S.ver = +a.dataset.ficha; ir('ficha'); }));
  document.querySelectorAll('[data-editar]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); S.editar = +a.dataset.editar; ir('mascota'); }));
  document.querySelectorAll('[data-doc]').forEach(b => b.addEventListener('click', () => { S.docTipo = b.dataset.doc; S.docId = +b.dataset.id; ir('documento'); }));
  document.querySelectorAll('[data-bolsa]').forEach(b => b.addEventListener('click', () => { S.bolsaId = +b.dataset.bolsa; ir('bolsa'); }));
  document.querySelectorAll('[data-racion]').forEach(b => b.addEventListener('click', () => { S.racionId = +b.dataset.racion; ir('calculadora'); }));
  document.querySelectorAll('[data-bajarqr]').forEach(b => b.addEventListener('click', () => {
    const m = mascota(+b.closest('article').querySelector('[data-ficha]').dataset.ficha);
    bajar(new Blob([qrSVG(qrTexto(m.codigo))], { type: 'image/svg+xml' }), 'QR ' + m.nombre + ' kume.svg');
  }));
  document.querySelectorAll('[data-sin-wa]').forEach(b => b.addEventListener('click', () => {
    const m = mascota(+b.dataset.sinWa); delete m.wa; flash = ['ok', `Borramos su número. «Me perdí» sigue activo y le avisan por correo.`]; ir('panel');
  }));
  document.querySelectorAll('[data-perdido]').forEach(b => b.addEventListener('click', () => {
    const m = mascota(+b.dataset.perdido); if (!m.perdido) { S.perdidoId = m.id; ir('perdido'); return; }
    const tenia = !!m.wa; m.perdido = false; delete m.wa; // el número se borra, no se guarda para otra vez
    flash = ['ok', `Qué alegría. Desactivamos «Me perdí» para ${m.nombre}${tenia ? ' y borramos su número' : ''}.`];
    render();
  }));
  $('#f-vincular').addEventListener('submit', e => { e.preventDefault(); S.medallaEscaneada = $('#cod').value.trim().toUpperCase(); ir('activar'); });
};

// ---------- alta y edición con encuadre de foto ----------
let recorte = null;
const primeraVez = () => S.propia && !S.mascotas.length && !S.editar; // la primera mascota de una cuenta nueva: formulario corto y directo al DNI
V.mascota = () => {
  requiereCuenta();
  const inv = primeraVez(), m = S.editar ? mascota(S.editar) : { come: '', nombre: '', apellido: '', especie: '', sexo: '', nac: '', peso: '', forma: '', pelo: '', senas: '', actividades: '', leGusta: '', noLeGusta: '', plato: '', mensaje: '', foto: null };
  const ch = (a, b) => a === b ? 'checked' : '';
  return `<form class="tarjeta ${inv ? 'corta' : ''}" id="f-mascota">
    <h1>${S.editar ? 'Editar a ' + esc(m.nombre) : inv ? 'Hagamos su DNI' : 'Cuéntenos de su mascota'}</h1>
    <p class="chico">Solo hacen falta el nombre y si es perro o gato. Todo lo demás es optativo.</p>
    <fieldset class="opciones"><legend>Es un…</legend>
      <label><input type="radio" name="especie" value="perro" required ${ch(m.especie, 'perro')}> Perro</label>
      <label><input type="radio" name="especie" value="gato" ${ch(m.especie, 'gato')}> Gato</label></fieldset>
    <div class="dos">
      <div><label for="m-nombre">Nombre</label><input id="m-nombre" required maxlength="40" value="${esc(m.nombre)}"></div>
      <div><label for="m-apellido">Apellido <span class="opc">(el de la familia)</span></label><input id="m-apellido" maxlength="40" value="${esc(m.apellido)}"></div>
    </div>
    <div class="dos">
      <div><label for="m-nac">Fecha de nacimiento <span class="opc">(aproximada sirve)</span></label><input id="m-nac" type="date" max="${hoyISO()}" value="${esc(m.nac)}"></div>
      <fieldset class="opciones"><legend>Sexo</legend>
        <label><input type="radio" name="sexo" value="macho" ${ch(m.sexo, 'macho')}> Macho</label>
        <label><input type="radio" name="sexo" value="hembra" ${ch(m.sexo, 'hembra')}> Hembra</label></fieldset>
    </div>
    <fieldset class="opciones"><legend>¿Ya come küme? <span class="opc">(optativo)</span></legend>
      <label><input type="radio" name="come" value="si" ${ch(m.come, 'si')}> Sí</label>
      <label><input type="radio" name="come" value="no" ${ch(m.come, 'no')}> Todavía no</label></fieldset>
    <div class="extra"><div class="dos">
      <div><label for="m-pelo">Color de pelo</label><input id="m-pelo" maxlength="60" placeholder="Atigrado gris, colorado, negro con blanco…" value="${esc(m.pelo)}"></div>
      <div><label for="m-senas">Característica distintiva</label><input id="m-senas" maxlength="160" placeholder="Es chueco de atrás, antifaz negro y cola rayada…" value="${esc(m.senas)}"></div>
    </div>
    <p class="chico">Lo que lo distingue a simple vista. Si algún día se pierde, ayuda a que lo reconozcan.</p></div>
    <label for="m-foto">Foto <span class="opc">${m.foto ? '(subir otra la reemplaza)' : '(de frente y con buena luz sale mejor)'}</span></label>
    ${m.foto ? `<img class="foto-previa" src="${esc(m.foto)}" alt="">` : ''}
    <input id="m-foto" type="file" accept="image/jpeg,image/png,image/webp">
    <div id="recorte" class="recorte" hidden>
      <p class="chico">Acomode la foto: arrástrela para moverla y use la barra (o los dedos) para acercar. Así va a salir en la ficha, el DNI y el pasaporte.</p>
      <canvas aria-label="Vista previa del encuadre"></canvas>
      <label class="zoom"><span>Alejar</span><input type="range" min="1" max="4" step="0.01" value="1" aria-label="Acercar o alejar"><span>Acercar</span></label>
    </div>
    <div class="dos">
      <div><label for="m-peso">Peso en kg</label><input id="m-peso" inputmode="decimal" maxlength="5" placeholder="8,2" value="${esc(m.peso)}"></div>
      <div><label for="m-forma">Tiene forma de… <span class="opc">(para el DNI)</span></label><input id="m-forma" maxlength="80" placeholder="salchicha con pelos y chalequito" value="${esc(m.forma)}"></div>
    </div>
    <label for="m-act">Actividades diarias</label><input id="m-act" maxlength="160" placeholder="Dormir, esperar y volver a dormir" value="${esc(m.actividades)}">
    <div class="extra"><label for="m-gusta">Le gusta</label><input id="m-gusta" maxlength="160" value="${esc(m.leGusta)}">
    <label for="m-nogusta">No le gusta</label><input id="m-nogusta" maxlength="160" value="${esc(m.noLeGusta)}">
    <label for="m-plato">Plato favorito</label><input id="m-plato" maxlength="160" value="${esc(m.plato)}">
    <h2 class="seccion">Si se pierde</h2>
    <label for="m-msj">Mensaje para quien lo encuentre <span class="opc">(se muestra solo con «Me perdí» activo)</span></label>
    <textarea id="m-msj" maxlength="300" rows="3" placeholder="Es miedoso: acérquese despacio y háblele bajito.">${esc(m.mensaje)}</textarea>
    <p class="chico">No ponga su dirección ni su teléfono: quien lo encuentre le escribe por el botón «Avisar a mi familia» y a usted le llega por correo.</p></div>
    <button class="boton" type="submit">${inv ? 'Ver su DNI' : 'Guardar'}</button>
  </form>
  ${S.editar ? `<details class="tarjeta zona-peligro">
    <summary>Quitar a ${esc(m.nombre)} de mi cuenta</summary>
    <p>Se borran su ficha, su foto, su DNI y su pasaporte, y su QR deja de funcionar. Si tiene una medalla, queda libre para otra mascota. No se puede deshacer.</p>
    <label class="check"><input type="checkbox" id="m-seguro"> <span>Entiendo que se borra la ficha de ${esc(m.nombre)}.</span></label>
    <button class="boton alerta" id="m-quitar" type="button" disabled>Quitar a ${esc(m.nombre)}</button>
  </details>` : ''}`;
};
V.mascota.listo = () => {
  if (S.editar) {
    $('#m-seguro').addEventListener('change', e => { $('#m-quitar').disabled = !e.target.checked; });
    $('#m-quitar').addEventListener('click', () => {
      const m = mascota(S.editar);
      S.mascotas = S.mascotas.filter(x => x !== m);
      S.medallas.forEach(x => { if (x.mascota === m.id) x.mascota = null; });
      S.editar = null; flash = ['ok', `Quitamos la ficha de ${m.nombre} de su cuenta.`]; ir('panel');
    });
  }
  recorte = null;
  const input = $('#m-foto'), caja = $('#recorte'), lienzo = caja.querySelector('canvas'), g = lienzo.getContext('2d'), zoom = caja.querySelector('input[type=range]');
  let img = null, escMin = 1, esc2 = 1, ox = 0, oy = 0, L = 300;
  const medir = () => { L = Math.min(caja.clientWidth || 300, 340); const d = devicePixelRatio || 1; lienzo.style.width = lienzo.style.height = L + 'px'; lienzo.width = lienzo.height = Math.round(L * d); g.setTransform(d, 0, 0, d, 0, 0); };
  const dibujar = () => {
    if (!img) return;
    ox = Math.min(0, Math.max(L - img.width * esc2, ox)); oy = Math.min(0, Math.max(L - img.height * esc2, oy));
    g.clearRect(0, 0, L, L); g.drawImage(img, ox, oy, img.width * esc2, img.height * esc2);
    g.setLineDash([4, 4]); g.strokeStyle = 'rgba(255,255,255,.5)'; g.beginPath();
    [1, 2].forEach(k => { g.moveTo(L * k / 3, 0); g.lineTo(L * k / 3, L); g.moveTo(0, L * k / 3); g.lineTo(L, L * k / 3); }); g.stroke(); g.setLineDash([]);
    recorte = () => { const c = document.createElement('canvas'); c.width = c.height = 900; const k = 900 / L, cg = c.getContext('2d'); cg.fillStyle = '#fff'; cg.fillRect(0, 0, 900, 900); cg.drawImage(img, ox * k, oy * k, img.width * esc2 * k, img.height * esc2 * k); return c.toDataURL('image/jpeg', 0.88); };
  };
  const zoomA = (n, cx = L / 2, cy = L / 2) => { n = Math.max(escMin, Math.min(escMin * 4, n)); ox = cx - (cx - ox) * n / esc2; oy = cy - (cy - oy) * n / esc2; esc2 = n; zoom.value = String(esc2 / escMin); dibujar(); };
  input.addEventListener('change', () => {
    const f = input.files[0]; if (!f) return;
    const i = new Image(); i.onload = () => { img = i; caja.hidden = false; medir(); escMin = Math.max(L / i.width, L / i.height); esc2 = escMin; ox = (L - i.width * esc2) / 2; oy = (L - i.height * esc2) / 2; zoom.value = '1'; dibujar(); };
    i.src = URL.createObjectURL(f);
  });
  zoom.addEventListener('input', () => zoomA(escMin * parseFloat(zoom.value)));
  lienzo.addEventListener('wheel', e => { if (!img) return; e.preventDefault(); const r = lienzo.getBoundingClientRect(); zoomA(esc2 * (e.deltaY < 0 ? 1.08 : 0.93), e.clientX - r.left, e.clientY - r.top); }, { passive: false });
  const P = {}; let ult = null, d0 = 0, e0 = 1;
  lienzo.addEventListener('pointerdown', e => { lienzo.setPointerCapture(e.pointerId); P[e.pointerId] = [e.clientX, e.clientY]; ult = null; d0 = 0; });
  lienzo.addEventListener('pointermove', e => {
    if (!img || !P[e.pointerId]) return; P[e.pointerId] = [e.clientX, e.clientY]; const ps = Object.values(P);
    if (ps.length === 2) { const d = Math.hypot(ps[0][0] - ps[1][0], ps[0][1] - ps[1][1]); if (!d0) { d0 = d; e0 = esc2; return; } const r = lienzo.getBoundingClientRect(); zoomA(e0 * d / d0, (ps[0][0] + ps[1][0]) / 2 - r.left, (ps[0][1] + ps[1][1]) / 2 - r.top); return; }
    if (ult) { ox += e.clientX - ult[0]; oy += e.clientY - ult[1]; dibujar(); } ult = [e.clientX, e.clientY];
  });
  const soltar = e => { delete P[e.pointerId]; ult = null; d0 = 0; };
  lienzo.addEventListener('pointerup', soltar); lienzo.addEventListener('pointercancel', soltar);

  $('#f-mascota').addEventListener('submit', e => {
    e.preventDefault();
    const val = s => $(s).value.trim(), radio = n => (document.querySelector(`input[name=${n}]:checked`) || {}).value || '';
    const datos = { nombre: val('#m-nombre'), apellido: val('#m-apellido'), especie: radio('especie'), sexo: radio('sexo'), nac: val('#m-nac'), peso: val('#m-peso').replace('.', ','), forma: val('#m-forma'), pelo: val('#m-pelo'), senas: val('#m-senas'), actividades: val('#m-act'), leGusta: val('#m-gusta'), noLeGusta: val('#m-nogusta'), plato: val('#m-plato'), mensaje: val('#m-msj'), come: radio('come') };
    if (recorte) datos.foto = recorte();
    let m; const inv = primeraVez();
    if (S.editar) { m = Object.assign(mascota(S.editar), datos); flash = ['ok', `Guardamos los cambios de ${m.nombre}.`]; }
    else {
      m = Object.assign({ id: S.sigId++, codigo: nuevoCodigo(7), perdido: false, foto: null }, datos); S.mascotas.push(m);
      const med = S.pendiente && S.medallas.find(x => x.codigo === S.pendiente && !x.mascota);
      if (med) { med.mascota = m.id; flash = ['ok', `¡${m.nombre} ya tiene su ficha y la medalla ${med.codigo} quedó activada!`]; S.pendiente = null; }
      else if (inv) { S.docId = m.id; S.docTipo = 'dni'; flash = ['ok', `¡Listo! ${m.nombre} ya tiene su DNI, y su QR ya funciona.`]; ir('documento'); return; }
      else flash = ['ok', `¡${m.nombre} ya tiene su ficha! Abajo están su QR, su DNI y su pasaporte.`];
    }
    ir('panel');
  });
};

// ---------- «Me perdí»: el WhatsApp es optativo, se ve solo mientras dura la búsqueda y se borra al terminar ----------
const DIAS_WA = 30;
function numeroWa(texto) { // devuelve el número como lo pide WhatsApp, o '' si no está completo
  let n = texto.replace(/\D/g, ''); if (/^\s*\+/.test(texto) && !n.startsWith('54')) return n.length >= 8 && n.length <= 15 ? n : '';
  n = n.replace(/^0+/, ''); if (n.length > 10 && n.startsWith('54')) n = n.slice(2); if (n.length === 11 && n.startsWith('9')) n = n.slice(1); n = n.replace(/^0/, '');
  return /^(11|2|3)/.test(n) && n.length === 10 ? '549' + n : ''; // las áreas argentinas empiezan con 11, 2 o 3: así no se cuela el 15
}
V.perdido = () => {
  requiereCuenta(); const m = mascota(S.perdidoId) || S.mascotas[0]; if (!m) return sinMascotas; const n = esc(m.nombre);
  return `<form class="tarjeta" id="f-perdido" novalidate>
    <h1>¿Se perdió <span class="nombre">${n}</span>?</h1>
    <p>Active el aviso: quien escanee su QR va a saber que lo están buscando, y a usted le llega un correo apenas alguien escriba.</p>
    <label class="check"><input type="checkbox" id="p-wa"> <span>Quiero que también puedan escribirme por WhatsApp. <span class="opc">(Optativo)</span></span></label>
    <div id="p-mas" hidden>
      <label for="p-num">Su WhatsApp</label><input id="p-num" type="tel" inputmode="tel" autocomplete="tel" maxlength="25" placeholder="11 5555-1234">
      <ul class="cuidados">
        <li><b>Su número queda a la vista</b> de quien abra la ficha, mientras dure la búsqueda.</li>
        <li><b>Lo borramos</b> cuando toque «¡Ya apareció!» y, si se olvida, a los ${DIAS_WA} días.</li>
        <li><b>Nunca envíe dinero por adelantado.</b> Pida una foto de ${n} y encuéntrense en un lugar público.</li>
      </ul>
      <p class="chico">küme solo los pone en contacto: no verifica quién escribe ni participa del encuentro.</p>
    </div>
    <button class="boton alerta" type="submit">Activar «Me perdí»</button>
    <p class="centrado chico" style="margin:14px 0 0"><a href="#panel">Volver</a></p>
  </form>`;
};
V.perdido.listo = () => {
  const f = $('#f-perdido'); if (!f) return; const m = mascota(S.perdidoId) || S.mascotas[0], c = $('#p-wa'), num = $('#p-num');
  c.addEventListener('change', () => { $('#p-mas').hidden = !c.checked; if (c.checked) num.focus(); });
  num.addEventListener('input', () => num.setCustomValidity(''));
  f.addEventListener('submit', e => {
    e.preventDefault();
    if (c.checked) {
      const wa = numeroWa(num.value); if (!wa) { num.setCustomValidity('Escriba el código de área sin 0 y el número sin 15. Por ejemplo: 11 5555-1234.'); num.reportValidity(); return; }
      m.wa = { numero: wa, visto: num.value.trim(), hasta: haceDias(-DIAS_WA) };
    } else delete m.wa;
    m.perdido = true; flash = ['ok', `Activamos «Me perdí» para ${m.nombre}. Quien escanee su QR va a ver el aviso. Pruebe «Ver ficha».`]; ir('panel');
  });
};

// ---------- ficha pública (lo que ve quien escanea el QR) ----------
const sinMascotas = `<div class="tarjeta centrado"><h1>Todavía no hay mascotas</h1><p>Cargue a la primera y acá va a ver su ficha, su DNI, su pasaporte y cuánto come.</p><a class="boton" href="#panel">Ir a mis mascotas</a></div>`;
V.ficha = () => {
  const m = mascota(S.ver) || S.mascotas[0]; if (!m) return sinMascotas;
  const campos = [['Color de pelo', m.pelo], ['Característica distintiva', m.senas], ['Actividades diarias', m.actividades], ['Le gusta', m.leGusta], ['No le gusta', m.noLeGusta], ['Plato favorito', m.plato]].filter(c => c[1]);
  return `<p class="nota-demo">Esto es lo que ve quien escanea el QR de ${esc(m.nombre)} con su celular. ${m.perdido ? '' : 'Para ver el aviso de perdido, active «Me perdí» desde «Mis mascotas».'}</p>
  <div class="celu"><div class="celu-cab">kume.com.ar/M/${esc(m.codigo.toUpperCase())}</div><main>
  ${m.perdido ? `<div class="banda-perdido" role="alert"><b>Me perdí</b><span>Mi familia me está buscando. Si me encontró, avísele con el botón de abajo.</span></div>` : ''}
  ${m.perdido && m.wa ? `<section class="tarjeta centrado"><h2>¿Me encontró?</h2><p>Mande una foto y diga dónde está.</p><button type="button" class="boton wa" id="por-wa">Escribirle a mi familia por WhatsApp</button></section>` : ''}
  <article class="ficha"><img class="ficha-foto" src="${esc(m.foto || 'assets/sin-foto.svg')}" alt="Foto de ${esc(m.nombre)}">
    <h1>Hola, soy <span class="nombre">${esc(m.nombre)}</span>${m.apellido ? ` <span class="apellido">${esc(m.apellido)}</span>` : ''}</h1>
    <p class="ficha-sub">${especieTxt(m)}${m.nac ? ' · ' + edad(m.nac) : ''}</p>
    ${m.perdido && m.mensaje ? `<p class="mensaje-perdido">${esc(m.mensaje)}</p>` : ''}
    ${campos.length ? `<dl class="campos">${campos.map(c => `<dt>${c[0]}</dt><dd>${esc(c[1])}</dd>`).join('')}</dl>` : ''}
  </article>
  <form class="tarjeta avisar" id="f-avisar">
    <h2>${m.perdido && m.wa ? 'O deje un aviso' : '¿Me encontró? Avise a mi familia'}</h2>
    <p class="chico">Le llega por correo a mi familia. Usamos sus datos solo para eso y no se publican. <a href="#privacidad" target="_blank">Política de privacidad</a></p>
    <label for="a-nombre">Su nombre <span class="opc">(optativo)</span></label><input id="a-nombre" maxlength="80" value="Ana">
    <label for="a-tel">Su teléfono o WhatsApp</label><input id="a-tel" type="tel" required maxlength="40" value="11 5555-1234">
    <label for="a-msj">¿Dónde está o dónde lo vio? <span class="opc">(optativo)</span></label><textarea id="a-msj" rows="3" maxlength="600">Está conmigo, en la plaza de Paraguay y Gallo.</textarea>
    <button class="boton ${m.perdido ? 'alerta' : ''}" type="submit">Avisar a mi familia</button>
  </form>
  ${m.perdido ? '<p class="ficha-pie">Ficha creada con küme.</p>' : `<section class="tarjeta centrado invita"><h2>¿Y el suyo?</h2><p>${esc(m.nombre)} ya tiene su DNI. Haga el de su perro o su gato.</p><button type="button" class="boton" id="invita">Haga el de su mascota</button></section>`}</main></div>`;
};
V.ficha.listo = () => { $('#por-wa')?.addEventListener('click', () => { const m = mascota(S.ver) || S.mascotas[0]; aviso(`En el sitio real se abre WhatsApp con el mensaje: «Hola, encontré a ${m.nombre}».`); }); $('#invita')?.addEventListener('click', () => { S.usuario = null; hacerDni(); setTimeout(() => aviso('Ahora ve el sitio como alguien que escaneó el QR y todavía no tiene cuenta.'), 60); }); $('#f-avisar')?.addEventListener('submit', e => {
  e.preventDefault(); const m = mascota(S.ver) || S.mascotas[0]; S.avisos++;
  S.correo = { para: S.usuario ? S.usuario.email : 'sandra@ejemplo.com', asunto: `Aviso por ${m.nombre}: alguien escaneó su QR`, titulo: `Hay novedades de ${m.nombre}`,
    texto: [`Alguien escaneó el QR de ${m.nombre} y le dejó este aviso:`, `Nombre: ${$('#a-nombre').value || 'no lo dejó'}\nTeléfono: ${$('#a-tel').value}\nMensaje: ${$('#a-msj').value}`, `Le recomendamos comunicarse cuanto antes. Si ${m.nombre} ya está con usted, recuerde desactivar «Me perdí» en su cuenta.`],
    boton: 'Escribirle por WhatsApp', accion: 'wa', nota: 'Por seguridad, si van a encontrarse, háganlo en un lugar público.', volver: ['Volver a mis mascotas', 'panel'] };
  aviso('Listo: a quien lo encontró le aparece «¡Gracias! Ya le avisamos a mi familia».');
  ir('correo');
}); };

// ---------- medallas ----------
V.medalla = () => {
  const libre = S.medallas.find(x => !x.mascota);
  if (!libre) return `<div class="tarjeta centrado"><h1>No quedan medallas de prueba sin activar</h1><p>Cree un lote nuevo desde el panel de Sandra.</p></div>`;
  S.medallaEscaneada = libre.codigo;
  return `<p class="nota-demo">Simula que alguien recibió la medalla con su compra y la escanea por primera vez (medalla ${libre.codigo}, del lote de prueba de Via 3D Funes).</p>
  <div class="celu"><div class="celu-cab">kume.com.ar/M/${libre.codigo}</div><main>
  <div class="tarjeta centrado">
    <p class="volanta">Medalla küme · ${libre.codigo}</p>
    <h1>Esta medalla todavía no está activada</h1>
    <p>Si es suya, actívela: elige a qué mascota corresponde y desde ese momento, quien la escanee va a ver su ficha.</p>
    <button class="boton" id="activar" type="button">Activar mi medalla</button>
    <p class="chico">Si encontró a un perro o gato con esta medalla, todavía no tiene una ficha cargada. Una veterinaria cercana puede ayudarle a buscar a su familia.</p>
  </div></main></div>`;
};
V.medalla.listo = () => { const b = $('#activar'); if (b) b.addEventListener('click', () => { if (!S.usuario) { S.pendiente = S.medallaEscaneada; flash = ['ok', `Para activar la medalla ${S.pendiente}, ingrese a su cuenta. Si todavía no tiene, créela en el momento.`]; ir('ingreso'); } else ir('activar'); }); };

V.activar = () => {
  requiereCuenta();
  const cod = S.pendiente || S.medallaEscaneada, med = S.medallas.find(x => x.codigo === cod);
  if (!med) { flash = ['error', `No encontramos la medalla ${cod}. Revise el código impreso al lado del QR.`]; setTimeout(() => ir('panel')); return ''; }
  if (med.mascota) { flash = ['ok', `Esta medalla ya está activada para ${mascota(med.mascota)?.nombre || 'otra mascota'}.`]; setTimeout(() => ir('panel')); return ''; }
  S.pendiente = cod;
  return `<form class="tarjeta" id="f-activar">
    <p class="volanta">Medalla küme · ${esc(cod)}</p>
    <h1>¿De quién es esta medalla?</h1>
    <fieldset class="opciones lista"><legend class="sr">Elija la mascota</legend>
      ${S.mascotas.map((m, i) => `<label><input type="radio" name="cual" value="${m.id}" ${i ? '' : 'checked'}> ${esc(m.nombre)}</label>`).join('')}
      <label><input type="radio" name="cual" value="nueva" ${S.mascotas.length ? '' : 'checked'}> Es de una mascota que todavía no cargué</label>
    </fieldset>
    <button class="boton" type="submit">Activar la medalla</button>
  </form>`;
};
V.activar.listo = () => { const f = $('#f-activar'); if (f) f.addEventListener('submit', e => {
  e.preventDefault(); const v = document.querySelector('input[name=cual]:checked').value;
  if (v === 'nueva') { S.editar = null; ir('mascota'); return; }
  const med = S.medallas.find(x => x.codigo === S.pendiente), m = mascota(+v); med.mascota = m.id;
  flash = ['ok', `¡Listo! La medalla ${med.codigo} ya muestra la ficha de ${m.nombre}.`]; S.pendiente = null; ir('panel');
}); };

// ---------- DNI y pasaporte (el mismo dibujo que el sitio real) ----------
const MAX_DESTINOS = 9;
const DESTINOS = ['Argentina · Ezeiza', 'Brasil · Río de Janeiro', 'Uruguay · Colonia', 'Chile · Santiago', 'España · Madrid', 'Estados Unidos · Miami', 'México · Cancún', 'Colombia · Bogotá', 'Islas Malvinas · Argentina'].map(lugar => ({ lugar, fecha: '' }));
const IDEAS = { perro: ['Mar del Plata', 'Bariloche', 'La plaza del barrio', 'La casa de la abuela', 'El sillón prohibido', 'El quincho'], gato: ['Arriba de la heladera', 'El balcón', 'La caja vacía', 'La casa de la abuela', 'El sillón prohibido', 'Mar del Plata'] };
const filaDestino = (v, nac) => `<div class="destino">
    <input class="d-lugar" aria-label="Destino" maxlength="28" placeholder="Mar del Plata" value="${esc(v.lugar)}">
    <button type="button" class="d-quitar" aria-label="Quitar este destino">×</button>
    ${v.fecha ? '' : '<button type="button" class="d-poner enlace">Poner la fecha</button>'}
    <input class="d-fecha" type="date" aria-label="Fecha del viaje" min="${esc(nac)}" value="${esc(v.fecha)}" ${v.fecha ? '' : 'hidden'}>
  </div>`;
V.documento = () => {
  const m = mascota(S.docId) || S.mascotas[0]; if (!m) return sinMascotas;
  const dni = S.docTipo === 'dni', titulo = (dni ? 'DNI küme de ' : 'Pasaporte küme de ') + m.nombre;
  const [a, mm, d] = (m.nac || '').split('-');
  window.DOC = { tipo: S.docTipo, nombre: m.nombre, apellido: m.apellido || '', especie: m.especie || 'perro', especieTxt: especieTxt(m),
    sexo: m.sexo ? (m.sexo === 'hembra' ? 'Hembra' : 'Macho') : '', nacimiento: m.nac ? `${d}/${mm}/${a}` : '', nacimientoLargo: m.nac ? `${+d} de ${MESES[+mm - 1]} de ${a}` : '', anio: a || '',
    peso: m.peso ? m.peso + ' kg' : '', forma: m.forma || '', pelo: m.pelo || '', senas: m.senas || '', actividades: m.actividades || '', leGusta: m.leGusta || '', noLeGusta: m.noLeGusta || '', plato: m.plato || '',
    sellos: m.sellos || DESTINOS, cliente: esCliente(m), codigo: m.codigo.toUpperCase(), qr: qrTexto(m.codigo), foto: m.foto || 'assets/sin-foto.svg', emision: new Date().toLocaleDateString('es-AR', { day: '2-digit', month: '2-digit', year: 'numeric' }) };
  return `${flashHTML()}<div class="titulo-fila"><h1>${dni ? 'El DNI de' : 'El pasaporte de'} <span class="nombre">${esc(m.nombre)}</span></h1><a href="#panel">Volver a mis mascotas</a></div>
  <p class="chico">${dni ? 'Un documento de fantasía del tamaño de una tarjeta (85,6 × 54 mm), con frente y dorso para doblar y plastificar. El QR del dorso lleva a la ficha.' : 'Una libreta de 88 × 125 mm con tapa, contratapa, datos y sellos, en una sola hoja A4. Se recortan las dos piezas, se doblan al medio y se pegan una dentro de la otra.'}</p>
  <div class="botones">
    <button type="button" class="boton" id="imprimir">Imprimir</button>
    <button type="button" class="boton secundario" id="bajar">Bajar imagen para compartir</button>
    <button type="button" class="boton secundario" id="otro">${dni ? 'Ver el pasaporte' : 'Ver el DNI'}</button>
    ${dni ? '' : '<button type="button" class="boton secundario" id="ir-destinos">Elegir sus destinos</button>'}
  </div>
  <div id="hojas" class="hojas ${S.docTipo}"></div>
  ${!dni && !esCliente(m) ? '<p class="nota-sello">El lugar libre es para el sello exclusivo de la Comunidad küme. Se gana con la primera bolsa.</p>' : ''}
  ${dni ? '' : `<form class="tarjeta destinos" id="f-destinos">
    <h2>¿Por dónde anduvo ${esc(m.nombre)}?</h2>
    <p class="chico">Cada destino es un sello del pasaporte: un viaje de verdad, uno soñado o el sillón del living. Entran hasta ${MAX_DESTINOS}. Si no pone la fecha, la inventamos.</p>
    <div id="d-filas">${(m.sellos || DESTINOS).map(v => filaDestino(v, m.nac)).join('')}</div>
    <p class="d-acciones"><button type="button" class="enlace" id="d-sumar">+ Agregar destino</button><button type="button" class="enlace" id="d-vaciar">Empezar de cero</button></p>
    <p class="chico">Algunas ideas:</p>
    <p class="ideas">${IDEAS[m.especie === 'gato' ? 'gato' : 'perro'].map(t => `<button type="button" data-idea="${esc(t)}">${esc(t)}</button>`).join('')}</p>
    <button class="boton" type="submit">Sellar el pasaporte</button>
  </form>`}
  <style>@page { size: A4 portrait; margin: 10mm; }</style>`;
};
V.documento.ancho = true;
V.documento.listo = () => {
  if (!$('#hojas')) return;
  $('#otro').addEventListener('click', () => { S.docTipo = S.docTipo === 'dni' ? 'pasaporte' : 'dni'; render(); });
  const f = $('#f-destinos');
  if (f) {
    const m = mascota(S.docId) || S.mascotas[0], filas = $('#d-filas');
    const sumar = lugar => {
      const libre = lugar && [...filas.querySelectorAll('.d-lugar')].find(i => !i.value.trim());
      if (libre) { libre.value = lugar; return; }
      if (filas.children.length >= MAX_DESTINOS) return aviso(`Ya hay ${MAX_DESTINOS} destinos: quite uno para sumar otro.`);
      filas.insertAdjacentHTML('beforeend', filaDestino({ lugar: lugar || '', fecha: '' }, m.nac));
      if (!lugar) filas.lastElementChild.querySelector('.d-lugar').focus();
    };
    $('#ir-destinos').addEventListener('click', () => f.scrollIntoView({ behavior: 'smooth' }));
    $('#d-sumar').addEventListener('click', () => sumar(''));
    $('#d-vaciar').addEventListener('click', () => { filas.innerHTML = ''; sumar(''); });
    f.querySelectorAll('[data-idea]').forEach(b => b.addEventListener('click', () => sumar(b.dataset.idea)));
    filas.addEventListener('click', e => {
      const fila = e.target.closest('.destino');
      if (e.target.matches('.d-quitar')) fila.remove();
      if (e.target.matches('.d-poner')) { e.target.remove(); const i = fila.querySelector('.d-fecha'); i.hidden = false; i.focus(); }
    });
    f.addEventListener('submit', e => {
      e.preventDefault();
      m.sellos = [...filas.children].map(x => ({ lugar: x.querySelector('.d-lugar').value.trim(), fecha: x.querySelector('.d-fecha').value })).filter(v => v.lugar);
      render(); scrollTo(0, 0); aviso(m.sellos.length ? `¡Sellado! ${m.nombre} ya tiene ${m.sellos.length === 1 ? 'su destino' : 'sus ' + m.sellos.length + ' destinos'}.` : 'El pasaporte quedó solo con el sello de küme.');
    });
  }
  const s = document.createElement('script'); s.src = 'assets/documentos.js?v=' + Date.now();
  const h = $('#hojas-script'); h.innerHTML = ''; h.appendChild(s);
};

// ---------- calculadora de ración (los números están en assets/racion.js) ----------
const ETAPAS = { cachorro: 'Cachorro', adulto: 'Adulto', mayor: 'Mayor' };
const RITMOS = { tranquila: 'Tranquila', normal: 'Normal', intensa: 'Intensa' };
const RITMO_TXT = { tranquila: 'Duerme mucho y sale poco.', normal: 'Pasea y juega todos los días.', intensa: 'Corre, entrena o trabaja.' };
const numero = n => n.toLocaleString('es-AR');
const meses = f => { const a = new Date(f + 'T12:00'), h = new Date(); return (h.getFullYear() - a.getFullYear()) * 12 + h.getMonth() - a.getMonth(); };
const etapaDe = m => !m.nac ? 'adulto' : meses(m.nac) < 12 ? 'cachorro' : meses(m.nac) >= (m.especie === 'gato' ? 120 : 96) ? 'mayor' : 'adulto';
const dura = (bolsa, g) => Math.floor(bolsa * 1000 / g);

V.calculadora = () => {
  if (!S.usuario) return `<div class="tarjeta centrado"><p class="volanta">Con su cuenta</p><h1>¿Cuánto come y cuánto le dura la bolsa?</h1>
    <p>La calculadora usa la fórmula exclusiva de küme, así que es solo para quienes tienen su cuenta.</p>
    <button type="button" class="boton" id="ir-crear">Crear mi cuenta</button><p><a href="#ingreso">Ya tengo mi cuenta</a></p></div>`;
  const m = mascota(S.racionId) || S.mascotas[0]; if (!m) return sinMascotas;
  const op = (n, o, el) => Object.entries(o).map(([k, t]) => `<label><input type="radio" name="${n}" value="${k}" ${k === el ? 'checked' : ''}><span>${t}</span></label>`).join('');
  return `<h1>¿Cuánto come por día?</h1>
  ${RACION.ejemplo ? '<p class="nota-demo"><b>Números de ejemplo.</b> Muestran cómo funciona, pero todavía no son los de küme: no los use para alimentar a su mascota.</p>' : ''}
  <div class="calc">
    <form class="tarjeta" id="f-racion">
      <label for="r-masc">Mascota</label>
      <select id="r-masc">${S.mascotas.map(x => `<option value="${x.id}" ${x.id === m.id ? 'selected' : ''}>${esc(x.nombre)} (${especieTxt(x).toLowerCase()})</option>`).join('')}</select>
      <label for="r-peso">Peso en kg</label>
      <input id="r-peso" inputmode="decimal" maxlength="5" autocomplete="off" value="${esc(m.peso)}" aria-describedby="r-error">
      <p class="calc-error" id="r-error" role="alert" hidden></p>
      <fieldset class="tramos"><legend>Etapa</legend>${op('etapa', ETAPAS, etapaDe(m))}</fieldset>
      <fieldset class="tramos"><legend>Actividad</legend>${op('ritmo', RITMOS, 'normal')}</fieldset>
      <p class="chico" id="r-ritmo"></p>
    </form>
    <section class="calc-res" id="r-res" aria-live="polite"></section>
  </div>
  <p class="chico centrado">Ante cualquier duda, consulte con su Médico Veterinario.</p>`;
};
V.calculadora.ancho = true;
V.calculadora.listo = () => {
  $('#ir-crear')?.addEventListener('click', () => { S.quiereDni = false; ir('crear'); });
  if (!S.mascotas.length) return;
  const f = $('#f-racion'); if (!f) return;
  const m = mascota(+$('#r-masc').value), t = RACION[m.especie || 'perro'];
  const calcular = () => {
    const kg = parseFloat($('#r-peso').value.replace(',', '.')), et = f.etapa.value, ri = f.ritmo.value, tope = m.especie === 'gato' ? 15 : 100;
    $('#r-ritmo').textContent = RITMO_TXT[ri];
    const mal = !(kg > 0) ? 'Escriba el peso para ver la ración.' : kg > tope ? `Revise el peso: puede ser de hasta ${tope} kg.` : '';
    $('#r-error').hidden = !mal; $('#r-error').textContent = mal; $('#r-res').hidden = !!mal;
    if (mal) return;
    const g = gramosPorDia(m.especie, kg, et, ri), veces = et === 'cachorro' ? 3 : 2, bo = t.bolsa(et);
    $('#r-res').innerHTML = `<div class="calc-num">
        <p><span class="nombre">${esc(m.nombre)}</span> come</p>
        <p class="calc-g"><b>${numero(g)}</b> g por día</p>
        <p>En ${veces} comidas de ${numero(Math.round(g / veces))} g.</p>
        ${RACION.ejemplo ? '<p class="calc-ej">Ejemplo</p>' : ''}
      </div>
      <div class="calc-prod"><img src="${bo.foto}" alt="Bolsa de ${t.producto}${bo.tipo ? ', ' + bo.tipo.toLowerCase() : ''}">
        <div><h2>${t.producto}</h2>${bo.tipo ? `<p class="calc-tipo">${bo.tipo}</p>` : ''}<h3 class="calc-dura">Duración de la bolsa</h3><dl>${t.bolsas.map(b => `<dt>Bolsa de ${numero(b)} kg</dt><dd>${dura(b, g) === 1 ? '1 día' : numero(dura(b, g)) + ' días'}</dd>`).join('')}</dl></div></div>`;
  };
  $('#r-masc').addEventListener('change', e => { S.racionId = +e.target.value; render(); });
  f.addEventListener('input', e => { if (e.target.id !== 'r-masc') calcular(); });
  f.addEventListener('submit', e => e.preventDefault());
  calcular();
};

// tablas editables para el panel de Sandra
const tablaRacion = esp => {
  const t = RACION[esp], inp = (ruta, v, et) => `<input type="number" class="celda" data-ruta="${esp}.${ruta}" value="${v}" aria-label="${et}">`;
  const desde = i => i ? t.tramos[i - 1][0] : 0;
  return `<div class="tarjeta"><h2>${t.producto}</h2>
    <table class="t-racion"><thead><tr><th>Peso</th><th>Gramos por día</th></tr></thead><tbody>
    ${t.tramos.map((x, i) => { const n = x[0] === Infinity ? `Más de ${numero(desde(i))} kg` : i ? `De ${numero(desde(i))} a ${numero(x[0])} kg` : `Hasta ${numero(x[0])} kg`; return `<tr><td>${n}</td><td>${inp('tramos.' + i + '.1', x[1], t.producto + ', ' + n + ', gramos por día')}</td></tr>`; }).join('')}
    </tbody></table>
    <table class="t-racion"><thead><tr><th>Se suma o se resta</th><th>%</th></tr></thead><tbody>
    ${Object.entries(ETAPAS).map(([k, n]) => `<tr><td>${n}</td><td>${inp('edad.' + k, t.edad[k], t.producto + ', ' + n + ', porcentaje')}</td></tr>`).join('')}
    ${Object.entries(RITMOS).map(([k, n]) => `<tr><td>Actividad ${n.toLowerCase()}</td><td>${inp('actividad.' + k, t.actividad[k], t.producto + ', actividad ' + n.toLowerCase() + ', porcentaje')}</td></tr>`).join('')}
    </tbody></table></div>`;
};

// ---------- correos automáticos (ejemplos) ----------
const VETE = 'Ante cualquier duda, consulte con su Médico Veterinario.';
const PERMISO = { cuenta: 'No necesita permiso: es de la cuenta', nov: 'Solo a quienes aceptaron novedades', bolsa: 'Solo a quienes pidieron el aviso de la bolsa' };
const CORREOS = [
  { g: 0, cuando: 'Al hacer su primer DNI', p: 'cuenta', asunto: 'El DNI de Simón ya está listo', titulo: 'Simón ya tiene documentos', texto: ['Imprima su DNI, dóblelo al medio y, si quiere, plastifíquelo para que no se moje.', 'Y ponga su QR en el collar: Si un día se pierde, quien lo encuentre lo escanea y le avisa a usted.'], boton: 'Ver el DNI de Simón', accion: 'panel' },
  { g: 0, cuando: 'A los 5 días', p: 'nov', asunto: 'Dé vuelta la bolsa', titulo: 'Dos números que conviene mirar', texto: ['Tome la bolsa del alimento que come Simón, dela vuelta y busque: Proteína bruta y extracto etéreo, que es la grasa.', 'En küme Perros son 28 % y 16 %, como mínimo. Compare.', VETE], boton: 'Calcular cuánto comería Simón', accion: 'calculadora' },
  { g: 0, cuando: 'A los 12 días, y es el último', p: 'nov', asunto: 'Quiénes están detrás de küme', titulo: 'Dos veterinarios y una fórmula', texto: ['küme está formulado por los Dres. Sandra Rivadulla y Daniel Pampin, médicos veterinarios con más de 30 años de trayectoria.', 'Si quiere preguntarnos algo sobre küme, escríbanos a info@kume.com.ar.'], boton: 'Conocer küme', accion: 'tienda' },
  { g: 1, cuando: 'Al anotar la primera bolsa', p: 'cuenta', asunto: 'Goyo ya es de la Comunidad küme', titulo: '¡Un sello nuevo para Goyo!', foto: 'assets/goyo-foto.jpg', texto: ['Con su primera bolsa, Goyo se ganó el sello exclusivo de la Comunidad küme. Ya está estampado en su pasaporte.'], boton: 'Ver su pasaporte', accion: 'panel' },
  { g: 1, cuando: '7 días antes de que se termine la bolsa', p: 'bolsa', asunto: 'A Goyo le queda küme para una semana', titulo: 'A Goyo le queda küme para una semana', foto: 'assets/goyo-foto.jpg', texto: ['Lo calculamos con su peso, su edad y el día en que usted abrió la bolsa.', 'Si ya tiene otra, avísenos cuando la abra y volvemos a contar.'], boton: 'Pedir otra bolsa', accion: 'tienda' },
  { g: 1, cuando: 'El día de su cumpleaños', p: 'nov', asunto: '¡Feliz cumpleaños, Francesca!', titulo: 'Hoy cumple Francesca', foto: 'assets/francesca-foto.jpg', texto: ['Que lo festeje a su manera: Escondida, y con todos buscándola.', 'Un gracias inmenso por dejarnos ser parte.'], boton: 'Compartir su DNI', accion: 'panel' },
  { g: 1, cuando: 'Cuando cambia de etapa', p: 'nov', asunto: 'Simón ya es adulto', titulo: 'Simón creció, y su ración también cambia', texto: ['Entre a la calculadora y mire cuánto le toca ahora por día.', VETE], boton: 'Ver su ración nueva', accion: 'calculadora' },
  { g: 1, cuando: '30 días después, si no anotó otra bolsa', p: 'nov', asunto: '¿Cómo anda Goyo?', titulo: '¿Cómo anda Goyo?', foto: 'assets/goyo-foto.jpg', texto: ['Hace un tiempo que no sabemos de él. Si algo de küme no le cayó bien, nos gustaría saberlo: Escríbanos a info@kume.com.ar y lo leemos nosotros.', 'Y si ya abrió otra bolsa, avísenos así seguimos la cuenta.'], boton: 'Abrí una bolsa nueva', accion: 'panel' },
];
V.correos = () => `<p class="nota-demo">Ejemplos para revisar con Sandra. Se envían solos, como mucho dos por mes a cada persona, y todos se pueden dejar de recibir.</p>
  <h1>Los correos automáticos</h1>
  ${[['Para quien todavía no come küme', 'Tres correos y no se insiste más. El objetivo es que conozca küme y se anime a probar.'], ['Para quien ya come küme', 'Le sirven a la familia y hacen que siga con nosotros.']].map(([t, d], g) => `<section class="grupo-correos ${g ? '' : 'nuevos'}"><h2>${t}</h2><p class="chico">${d}</p>
    ${CORREOS.map((c, i) => c.g !== g ? '' : `<button type="button" class="fila-correo" data-correo="${i}"><span class="cuando">${c.cuando}</span><b>${esc(c.asunto)}</b><span class="chico">${PERMISO[c.p]}</span></button>`).join('')}</section>`).join('')}`;
V.correos.listo = () => document.querySelectorAll('[data-correo]').forEach(b => b.addEventListener('click', () => {
  const c = CORREOS[+b.dataset.correo]; S.correo = { ...c, para: c.g ? 'sandra@ejemplo.com' : 'sofia@ejemplo.com', baja: c.p !== 'cuenta', volver: ['Volver a los correos', 'correos'] }; ir('correo');
}));
const comeUsuario = () => S.primeras ? 'Primera bolsa' : S.mascotas.some(esCliente) ? 'Sí' : 'Todavía no';

// ---------- panel de Sandra ----------
V.admin = () => {
  const perros = S.mascotas.filter(m => m.especie === 'perro').length, gatos = S.mascotas.filter(m => m.especie === 'gato').length;
  const fil = [...CLIENTES]; if (S.usuario) fil.unshift(['Hoy', S.usuario.nombre, S.usuario.email, S.usuario.localidad || '', perros, gatos, S.usuario.novedades ? 'Sí' : 'No', comeUsuario()]);
  const cuantos = t => fil.filter(f => f[7] === t).length;
  const nums = [[fil.length, 'registrados'], [cuantos('Todavía no'), 'todavía no comen küme'], [cuantos('Primera bolsa'), 'abrieron su primera bolsa'], [cuantos('Sí'), 'ya eran clientes'], [fil.filter(f => f[6] === 'Sí').length, 'aceptan novedades'], [fil.reduce((a, f) => a + f[4], 0), 'perros'], [fil.reduce((a, f) => a + f[5], 0), 'gatos'], [S.mascotas.filter(m => m.perdido).length, 'perdidos ahora'], [S.avisos, 'avisos recibidos']];
  return `${flashHTML()}<p class="nota-demo">Panel de Sandra (kume.com.ar/mascotas/admin, con usuario y clave). Las personas de la tabla son de ejemplo.</p>
  <div class="titulo-fila"><h1>Personas registradas</h1></div>
  <div class="numeros">${nums.map(n => `<div><b>${n[0]}</b><span>${n[1]}</span></div>`).join('')}</div>
  <p class="botones"><button class="boton" data-excel>Bajar todos (Excel)</button><button class="boton secundario" data-excel>Bajar solo los que aceptan novedades</button></p>
  <p class="chico">A quienes no aceptaron novedades no se les puede mandar publicidad: solo los avisos de su cuenta y, si lo pidieron, el de la bolsa. <a href="#correos">Ver los correos automáticos</a></p>
  <div class="tabla-caja"><table><thead><tr><th>Alta</th><th>Nombre</th><th>Correo</th><th>Localidad</th><th>Mascotas</th><th>¿Come küme?</th><th>Novedades</th></tr></thead>
  <tbody>${fil.map(f => `<tr><td>${esc(f[0])}</td><td>${esc(f[1])}</td><td>${esc(f[2])}</td><td>${esc(f[3])}</td><td>${f[4] ? f[4] + ' perro' + (f[4] > 1 ? 's' : '') + ' ' : ''}${f[5] ? f[5] + ' gato' + (f[5] > 1 ? 's' : '') : ''}</td><td>${f[7]}</td><td>${f[6]}</td></tr>`).join('')}</tbody></table></div>
  <h2 class="seccion">Medallas küme</h2>
  <p class="chico">Cada medalla lleva un código propio. Se entrega sin activar; el cliente la escanea, ingresa con su correo y elige a qué mascota corresponde.</p>
  <form class="tarjeta" id="f-lote"><h2>Lote nuevo</h2>
    <div class="dos"><div><label for="l-cant">Cantidad de medallas</label><input id="l-cant" type="number" min="1" max="300" value="20"></div>
    <div><label for="l-nota">Nota <span class="opc">(optativa)</span></label><input id="l-nota" maxlength="160" placeholder="Via 3D Funes, enero"></div></div>
    <button class="boton" type="submit">Crear lote</button></form>
  <div class="tabla-caja"><table><thead><tr><th>Lote</th><th>Fecha</th><th>Nota</th><th>Medallas</th><th>Activadas</th><th></th></tr></thead>
  <tbody>${S.lotes.map(l => `<tr><td>${l.id}</td><td>${l.fecha.split('-').reverse().join('/')}</td><td>${esc(l.nota)}</td><td>${l.cantidad}</td><td>${S.medallas.filter(x => x.lote === l.id && x.mascota).length}</td><td><button class="link" data-zip>Bajar para Via 3D (ZIP)</button></td></tr>`).join('')}</tbody></table></div>
  <h2 class="seccion" id="racion">Calculadora de ración</h2>
  <p class="nota-demo"><b>Números de ejemplo, para reemplazar por los de küme.</b> Cambie cualquiera y pruebe la calculadora: usa el valor nuevo. En este demo, los cambios se pierden al recargar la página. En el sitio real la fórmula queda guardada en el servidor: el cliente ve solo el resultado.</p>
  <div class="dos">${tablaRacion('perro')}${tablaRacion('gato')}</div>
  <p class="botones"><button class="boton" type="button" id="probar-racion">Probar la calculadora</button></p>`;
};
V.admin.ancho = true;
V.admin.listo = () => {
  document.querySelectorAll('[data-excel]').forEach((b, i) => b.addEventListener('click', () => {
    const fil = [...CLIENTES]; if (S.usuario) fil.unshift(['Hoy', S.usuario.nombre, S.usuario.email, S.usuario.localidad || '', S.mascotas.filter(m => m.especie === 'perro').length, S.mascotas.filter(m => m.especie === 'gato').length, S.usuario.novedades ? 'Sí' : 'No', comeUsuario()]);
    const filas = fil.filter(f => i === 0 || f[6] === 'Sí').map(f => [f[2], f[1], f[3], f[6], f[7], f[4] + f[5], f[4], f[5], f[0]].join(';'));
    bajar(new Blob(['\ufeffCorreo;Nombre;Localidad;Acepta novedades;Come küme;Mascotas;Perros;Gatos;Alta\r\n' + filas.join('\r\n')], { type: 'text/csv' }), 'kume clientes (ejemplo).csv');
  }));
  document.querySelectorAll('[data-zip]').forEach(b => b.addEventListener('click', () => aviso('En el sitio real baja un ZIP con un SVG por medalla, la hoja de prueba y la lista de códigos, listo para mandarle a Pablo.')));
  document.querySelectorAll('[data-ruta]').forEach(c => c.addEventListener('change', () => {
    const r = c.dataset.ruta.split('.'), k = r.pop(), obj = r.reduce((o, x) => o[x], RACION), gramos = c.dataset.ruta.includes('tramos'), v = parseFloat(c.value);
    if (!isFinite(v) || (gramos ? v <= 0 : v <= -100)) { c.value = obj[k]; return aviso(gramos ? 'Los gramos tienen que ser más de cero.' : 'El porcentaje no puede ser menor que -99.'); }
    obj[k] = v; aviso('Listo: la calculadora ya usa el valor nuevo.');
  }));
  $('#probar-racion').addEventListener('click', () => ir('calculadora'));
  $('#f-lote').addEventListener('submit', e => {
    e.preventDefault(); const n = Math.max(1, Math.min(300, +$('#l-cant').value || 1)), id = S.lotes.length + 1;
    S.lotes.push({ id, cantidad: n, nota: $('#l-nota').value.trim(), fecha: hoyISO() });
    for (let i = 0; i < n; i++) S.medallas.push({ codigo: nuevoCodigo(6, true), lote: id, mascota: null });
    flash = ['ok', `Lote ${id} creado con ${n} medallas. Ya lo puede bajar para Via 3D Funes.`]; render();
  });
};

// ---------- mi cuenta ----------
const INICIALES = JSON.stringify(S.mascotas); // Goyo y Francesca, para dejar la demo como al principio al borrar la cuenta
V.cuenta = () => {
  requiereCuenta();
  const u = S.usuario, meds = S.medallas.filter(x => x.mascota).map(x => `${x.codigo} (${esc((mascota(x.mascota) || {}).nombre)})`);
  return `${flashHTML()}<h1>Mi cuenta</h1>
  <form class="tarjeta" id="f-cuenta">
    <h2>Sus datos</h2>
    <label for="c-email">Correo electrónico</label>
    <input id="c-email" type="email" value="${esc(u.email)}" readonly aria-describedby="c-email-n">
    <p class="chico" id="c-email-n">Con este correo entra a su cuenta y recibe los avisos si su mascota se pierde.</p>
    <div class="dos">
      <div><label for="c-nombre">Nombre</label><input id="c-nombre" required maxlength="80" value="${esc(u.nombre)}"></div>
      <div><label for="c-loc">Localidad <span class="opc">(optativo)</span></label><input id="c-loc" maxlength="80" value="${esc(u.localidad)}"></div>
    </div>
    <label class="check"><input type="checkbox" id="c-nov" ${u.novedades ? 'checked' : ''}> <span>Quiero que küme salude a mi mascota en su cumpleaños y me mande consejos y novedades por correo.</span></label>
    <label class="check"><input type="checkbox" id="c-bolsa" ${u.avisoBolsa ? 'checked' : ''}> <span>Avísenme antes de que se termine la bolsa.</span></label>
    <button class="boton" type="submit">Guardar los cambios</button>
  </form>
  <details class="tarjeta cambiar-clave">
    <summary>Cambiar mi clave</summary>
    <form id="f-cambio">
      ${campoClave('k-actual', 'Su clave actual', 'current-password')}
      ${clavesNuevas()}
      <button class="boton" type="submit">Cambiar la clave</button>
    </form>
  </details>
  <section class="tarjeta">
    <h2>Resumen</h2>
    <dl class="resumen">
      <dt>Cuenta desde</dt><dd>${u.nueva ? hoyISO().split('-').reverse().join('/') : '14/12/2026'}</dd>
      <dt>Mascotas</dt><dd>${esc(lista(S.mascotas.map(m => m.nombre))) || 'Ninguna todavía'}</dd>
      <dt>Medallas activas</dt><dd>${meds.join(', ') || 'Ninguna todavía'}</dd>
    </dl>
    <button class="boton secundario" id="salir" type="button">Cerrar sesión</button>
  </section>
  <details class="tarjeta zona-peligro">
    <summary>Borrar mi cuenta</summary>
    <p>Se borran sus datos, las fichas y las fotos de ${S.mascotas.length === 1 ? 'su mascota' : 'sus mascotas'}. Los QR que haya impreso dejan de funcionar y las medallas quedan libres para volver a activarse. No se puede deshacer.</p>
    <label class="check"><input type="checkbox" id="c-seguro"> <span>Entiendo que se borra todo.</span></label>
    <button class="boton alerta" id="c-borrar" type="button" disabled>Borrar mi cuenta</button>
  </details>`;
};
V.cuenta.listo = () => {
  $('#f-cuenta').addEventListener('submit', e => {
    e.preventDefault(); const nombre = $('#c-nombre').value.trim();
    if (!nombre) { $('#c-nombre').value = ''; $('#c-nombre').reportValidity(); return; }
    Object.assign(S.usuario, { nombre, localidad: $('#c-loc').value.trim(), novedades: $('#c-nov').checked, avisoBolsa: $('#c-bolsa').checked });
    flash = ['ok', 'Guardamos los cambios de su cuenta.']; render();
  });
  $('#k-otra').addEventListener('input', e => e.target.setCustomValidity(''));
  $('#f-cambio').addEventListener('submit', e => { e.preventDefault(); if (!clavesIguales()) return; flash = ['ok', 'Cambiamos su clave.']; render(); });
  $('#salir').addEventListener('click', () => { S.usuario = null; flash = ['ok', 'Cerró la sesión.']; ir('inicio'); });
  $('#c-seguro').addEventListener('change', e => { $('#c-borrar').disabled = !e.target.checked; });
  $('#c-borrar').addEventListener('click', () => {
    S.usuario = null; S.propia = false; S.primeras = 0; S.mascotas = JSON.parse(INICIALES); S.medallas.forEach(x => { x.mascota = null; });
    S.editar = S.ver = S.racionId = S.pendiente = null; S.docId = 1;
    flash = ['ok', 'Borramos su cuenta y todos sus datos. (En este demo, Goyo y Francesca vuelven como ejemplo.)']; ir('inicio');
  });
};

// ---------- política de privacidad (borrador: lo resaltado falta completar) ----------
const falta = t => `<mark>[${t}]</mark>`;
V.privacidad = () => `<div class="titulo-fila"><h1>Política de privacidad</h1><a href="#${S.usuario ? 'panel' : 'inicio'}">Volver</a></div>
  <p class="nota-demo"><b>Borrador.</b> En amarillo, lo que falta completar.</p>
  <article class="tarjeta legal">
    <p class="intro">Guardamos lo justo para que su mascota tenga su ficha y pueda volver a casa si se pierde.</p>
    <ul>
      <li><b>Obligatorio:</b> su correo, su nombre y una clave, y de la mascota, el nombre y si es perro o gato. Sin eso no hay ficha, y si el correo está mal no podemos avisarle.</li>
      <li><b>Optativo:</b> todo lo demás, incluidas su localidad, la foto, si ya come küme, cuándo abrió la bolsa y los correos de novedades o de aviso de la bolsa.</li>
      <li><b>Quien escanea el QR</b> ve la ficha de la mascota con lo que usted cargó. No ve su nombre, su correo ni su localidad, y su teléfono tampoco, salvo que usted decida mostrarlo.</li>
      <li><b>Si alguien la encuentra,</b> deja su teléfono y, si quiere, su nombre y un mensaje. Eso le llega a usted por correo.</li>
      <li><b>Su WhatsApp es optativo.</b> Si lo pone al activar «Me perdí», lo ve quien abra la ficha mientras dure la búsqueda. Lo borramos cuando la mascota aparece, cuando usted lo quite o a los ${DIAS_WA} días. No lo usamos para ninguna otra cosa. küme no verifica quién escribe ni participa del encuentro.</li>
      <li><b>No vendemos sus datos</b> ni se los pasamos a otras empresas para publicidad. Solo los ven el equipo de küme y los servicios que alojan el sitio y envían los correos.</li>
      <li><b>Puede corregir o borrar todo</b> cuando quiera, desde «Mi cuenta».</li>
    </ul>
    <div class="leyenda">
      <p>Responsable de los datos: ${falta('razón social')}, ${falta('domicilio')}, ${falta('CUIT: optativo')}, ${falta('N.º de inscripción en la AAIP: optativo')}. Ley 25.326: puede pedir acceso a sus datos, gratis cada seis meses o antes si acredita un interés legítimo, y su corrección, su borrado o la baja de la publicidad en cualquier momento, en info@kume.com.ar. Respondemos el acceso en 10 días corridos y el resto en 5 hábiles.</p>
      <p>LA AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N° 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.</p>
      <p>Vigente desde ${falta('fecha')}.</p>
    </div>
  </article>`;

// ---------- enrutador ----------
function render() {
  const v = (location.hash || '#inicio').slice(1), f = V[v] || V.inicio;
  const t = $('.toast'); if (t) t.remove();
  const main = $('#vista'); main.className = f.ancho ? 'ancho' : 'angosto';
  main.innerHTML = f();
  const actual = v === 'ficha' ? mascota(S.ver) : v === 'documento' ? mascota(S.docId) : v === 'calculadora' ? mascota(S.racionId) || S.mascotas[0] : null;
  const esGato = !!(actual && actual.especie === 'gato');
  $('#logo').src = $('#logo-pie').src = esGato ? 'assets/logo-kume-verde.png' : 'assets/logo-kume.png';
  document.body.classList.toggle('gato', esGato);
  document.body.classList.toggle('con-hojas', ['inicio', 'ingreso', 'crear', 'bienvenida'].includes(v) || f === V.inicio); // los logos que caen: solo en la entrada
  menu();
  if (f.listo) f.listo();
  scrollTo(0, 0);
}
document.querySelectorAll('#atajos button').forEach(b => b.addEventListener('click', () => { if (['panel', 'calculadora'].includes(b.dataset.ir) && !S.usuario) entrarPrueba(); ir(b.dataset.ir); }));
addEventListener('hashchange', render);
render();
}
