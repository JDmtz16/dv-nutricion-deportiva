// ===== Fechas automáticas de los artículos =====
// datos/fechas.json guarda una huella del texto de cada artículo. Al ejecutar build.js:
// - artículo nuevo: su fecha es la de hoy (o la de "f" en articulos.js, si la tiene)
// - título, resumen o texto distinto: se marca como actualizado hoy
// - sin cambios: conserva su fecha
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ARCHIVO = path.join(__dirname, 'fechas.json');

const huella = a => crypto.createHash('sha256').update(JSON.stringify([a.t, a.e, a.c])).digest('hex').slice(0, 16);
const hoyMexico = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Mexico_City' }).format(new Date());

// Regresa { id: { huella, publicado, actualizado? } } a partir del registro anterior
function calcular(articulos, registro, hoy) {
  return Object.fromEntries(articulos.map(a => {
    const h = huella(a), antes = registro[a.id];
    if (!antes) return [a.id, { huella: h, publicado: a.f || hoy }];
    if (antes.huella === h) return [a.id, antes];
    return [a.id, { huella: h, publicado: antes.publicado, actualizado: hoy }];
  }));
}

function fechas(articulos) {
  const texto = fs.existsSync(ARCHIVO) ? fs.readFileSync(ARCHIVO, 'utf8') : '{}';
  const nuevo = calcular(articulos, JSON.parse(texto), hoyMexico());
  const salida = JSON.stringify(nuevo, null, 1) + '\n';
  if (salida !== texto) {
    fs.writeFileSync(ARCHIVO, salida);
    console.log('Fechas actualizadas en datos/fechas.json: inclúyelo en tu commit.');
  }
  return nuevo;
}

module.exports = { fechas, calcular };
