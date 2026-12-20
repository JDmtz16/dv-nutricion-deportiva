// Genera la carpeta dist/ que publica Vercel: una copia del sitio sin comentarios.
// Los archivos del repositorio conservan sus comentarios; solo se quitan en lo publicado.
// Uso: node build.js
const fs = require('fs');
const path = require('path');

const ORIGEN = __dirname;
const DESTINO = path.join(__dirname, 'dist');
const INCLUIR = ['index.html', 'secciones', 'css', 'js', 'img'];

const limpiar = {
  // <!-- comentario -->
  '.html': t => t.replace(/<!--[\s\S]*?-->\s*\n?/g, ''),
  // /* comentario */
  '.css': t => t.replace(/\/\*[\s\S]*?\*\/\s*\n?/g, ''),
  // Solo líneas que empiezan con // (así no se tocan URLs como https://)
  '.js': t => t.split('\n').filter(l => !l.trim().startsWith('//')).join('\n'),
};

function copiar(rel) {
  const de = path.join(ORIGEN, rel), a = path.join(DESTINO, rel);
  if (fs.statSync(de).isDirectory()) {
    fs.mkdirSync(a, { recursive: true });
    for (const f of fs.readdirSync(de)) copiar(path.join(rel, f));
    return;
  }
  const fn = limpiar[path.extname(rel)];
  if (fn) fs.writeFileSync(a, fn(fs.readFileSync(de, 'utf8')));
  else fs.copyFileSync(de, a);
}

fs.rmSync(DESTINO, { recursive: true, force: true });
fs.mkdirSync(DESTINO);
INCLUIR.forEach(copiar);
console.log('Listo: dist/ generado sin comentarios.');
