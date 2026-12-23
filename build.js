// Genera la carpeta dist/ que publica Vercel: una página HTML completa por sección y por artículo,
// con sus títulos, datos estructurados y sitemap, y sin comentarios.
// Los archivos del repositorio conservan sus comentarios; solo se quitan en lo publicado.
// Uso: node build.js
const fs = require('fs');
const path = require('path');
const CONFIG = require('./datos/config');
const PAGINAS = require('./datos/paginas');
const SERVICIOS = require('./datos/servicios');
const { fechas } = require('./datos/fechas');
const IMAGENES = require('./datos/imagenes');
const { ic } = require('./datos/iconos');

const DESTINO = path.join(__dirname, 'dist');
const leer = f => fs.readFileSync(path.join(__dirname, f), 'utf8');
const escribir = (f, t) => {
  const a = path.join(DESTINO, f);
  fs.mkdirSync(path.dirname(a), { recursive: true });
  fs.writeFileSync(a, t);
};

// ===== Limpieza de comentarios =====
const sinHtml = t => t.replace(/<!--[\s\S]*?-->\s*\n?/g, '');
const sinCss = t => t.replace(/\/\*[\s\S]*?\*\/\s*\n?/g, '');
// Solo líneas que empiezan con // (así no se tocan URLs como https://)
const sinJs = t => t.split('\n').filter(l => !l.trim().startsWith('//')).join('\n');

// ===== Utilidades =====
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const desesc = s => s.replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const waUrl = msg => `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg)}`;
const MES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const fecha = s => { const [y, m, d] = s.split('-').map(Number); return `${d} de ${MES[m - 1]} de ${y}`; };

// Etiqueta <img> con medidas y versión chica. tam: ancho en pantalla (atributo sizes).
// Las imágenes cargan al acercarse a ellas, salvo la principal de cada página.
function img(nombre, alt, tam, principal) {
  const [w, h, chica] = IMAGENES[nombre];
  const srcset = chica ? ` srcset="/img/${nombre}-${chica}.webp ${chica}w, /img/${nombre}.webp ${w}w" sizes="${tam}"` : '';
  return `<img src="/img/${nombre}.webp"${srcset} width="${w}" height="${h}" alt="${esc(alt)}"${principal ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
}

// Reemplaza {{clave}}; si falta una clave, detiene la publicación
const poner = (t, datos) => t.replace(/\{\{([\w.-]+)\}\}/g, (_, k) => {
  if (!(k in datos)) throw new Error(`Falta el dato {{${k}}}`);
  return datos[k];
});

// Dibuja los íconos y completa los enlaces de WhatsApp
const completar = t => t
  .replace(/<svg class="i" data-i="(\w+)"([^>]*)><\/svg>/g, (_, n, resto) => ic(n, resto.trim()))
  .replace(/<svg class="i wa-i"><\/svg>/g, () => ic('wa'))
  .replace(/<a [^>]*data-msg="([^"]*)"[^>]*>/g, (a, msg) => a.replace('href="#"', `href="${waUrl(desesc(msg))}"`).replace(/ data-msg="[^"]*"/, ''));

// ===== Artículos con su fecha, del más reciente al más antiguo =====
const crudos = require('./datos/articulos');
const FECHAS = fechas(crudos);
const ARTICULOS = crudos
  .map(a => ({ ...a, ...FECHAS[a.id], dia: FECHAS[a.id].actualizado || FECHAS[a.id].publicado }))
  .sort((x, y) => y.dia.localeCompare(x.dia));

// ===== Listas que salen de datos/ =====
const comunes = {
  nombre: CONFIG.nombre, whatsapp: CONFIG.whatsapp, whatsappTxt: CONFIG.whatsappTxt,
  correo: CONFIG.correo, ciudad: CONFIG.ciudad, anio: new Date().getFullYear(),
  'img.logo': img('logo', 'DV Nutrición Deportiva').replace(' loading="lazy"', ''),
  'img.hero': img('hero', 'Bowl de verduras, garbanzos, aguacate y jitomates', '(max-width:900px) 92vw, 600px', true),
  'img.retrato': img('retrato', 'Ilustración de un nutriólogo sonriente trabajando en su consultorio', '(max-width:900px) 90vw, 520px', true),
  'img.cta': img('blog1', 'Persona sosteniendo un bowl de comida saludable', '(max-width:900px) 92vw, 540px'),
  tarjetasServicios: SERVICIOS.map(s => `
    <a class="card" href="/servicios#${s.id}">${img(s.img, '', '(max-width:520px) 92vw, 360px')}<div class="b"><h3>${s.t}</h3><span>Ver servicio →</span></div></a>`).join(''),
  listaServicios: SERVICIOS.map(s => `
  <div class="card${s.wide ? ' wide' : ''}" id="${s.id}">
   <div class="txt">
    ${s.tag ? `<span class="pill">${s.tag}</span>` : ''}
    <div class="t"><span class="ico">${ic(s.i)}</span><h3>${s.t}</h3></div>
    <p>${s.d}</p>
    <div class="more">${s.m}</div>
    <button class="link" data-more="${s.id}" aria-expanded="false" aria-label="Más información sobre ${s.t}">Más información →</button>
   </div>
   ${img(s.img, s.t, '(max-width:760px) 92vw, 620px')}
  </div>`).join(''),
  listaArticulos: ARTICULOS.map(p => `
  <div class="card post" data-buscar="${esc(`${p.t} ${p.e} ${p.tag}`)}">
   ${img(p.img, '', '150px')}
   <div class="txt">
    <span class="pill tag">${p.tag}</span>
    <h3><a href="/blog/${p.id}">${p.t}</a></h3>
    <p>${p.e}</p>
    <div class="meta"><a class="link" href="/blog/${p.id}" aria-label="Leer más: ${esc(p.t)}">Leer más →</a><time datetime="${p.dia}">${fecha(p.dia)}</time></div>
   </div>
  </div>`).join(''),
};

// ===== Datos estructurados (Schema.org) =====
// PENDIENTE: con el domicilio confirmado, cambiar Organization por LocalBusiness y agregar address
const abs = ruta => CONFIG.url + ruta;
const PERSONA = {
  '@type': 'Person', '@id': abs('/sobre-mi#daniel'), name: CONFIG.nombre, url: abs('/sobre-mi'),
  jobTitle: 'Licenciado en Nutrición y entrenador certificado', sameAs: [CONFIG.instagram],
};
const NEGOCIO = {
  '@type': 'Organization', '@id': abs('/#negocio'), name: 'DV Nutrición Deportiva', url: abs('/'),
  logo: abs('/img/icono-192.png'), telephone: '+' + CONFIG.whatsapp, founder: { '@id': PERSONA['@id'] }, sameAs: [CONFIG.instagram],
};
// Nombre del sitio que Google muestra arriba del enlace; va solo en el Inicio.
// alternateName: opciones de respaldo en orden de preferencia (Google pide incluir el dominio).
const SITIO = {
  '@type': 'WebSite', '@id': abs('/#sitio'), name: NEGOCIO.name, url: abs('/'), inLanguage: 'es-MX',
  alternateName: ['DV Nutrición', new URL(CONFIG.url).hostname], publisher: { '@id': NEGOCIO['@id'] },
};
const migas = pasos => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Inicio', '/'], ...pasos].map(([name, ruta], k) => ({ '@type': 'ListItem', position: k + 1, name, item: abs(ruta) })),
});
function esquema(p) {
  const pagina = { '@type': p.tipo, '@id': abs(p.ruta) + '#pagina', url: abs(p.ruta), name: p.titulo, description: p.desc, inLanguage: 'es-MX' };
  if (p.tipo === 'ProfilePage') pagina.mainEntity = { '@id': PERSONA['@id'] };
  const g = [pagina, PERSONA, NEGOCIO];
  if (p.ruta === '/') g.unshift(SITIO);
  else g.push(migas([[p.nombre, p.ruta]]));
  if (p.archivo === 'servicios') {
    SERVICIOS.forEach(s => g.push({ '@type': 'Service', name: s.t, description: s.d, url: abs('/servicios#' + s.id), provider: { '@id': NEGOCIO['@id'] } }));
  }
  return g;
}

// ===== Armado de cada página =====
const plantilla = leer('plantilla.html');
function pagina(p, contenido, grafo) {
  const og = abs(p.og || '/img/compartir.jpg');
  const cabeza = [
    `<title>${esc(p.titulo)}</title>`,
    `<meta name="description" content="${esc(p.desc)}">`,
    ...(p.ruta === '/' ? [].concat(CONFIG.googleVerificacion).map(c => `<meta name="google-site-verification" content="${c}">`) : []),
    ...(p.oculta ? ['<meta name="robots" content="noindex">'] : [
      `<link rel="canonical" href="${abs(p.ruta)}">`,
      `<meta property="og:type" content="${p.articulo ? 'article' : 'website'}">`,
      '<meta property="og:site_name" content="DV Nutrición Deportiva">',
      '<meta property="og:locale" content="es_MX">',
      `<meta property="og:title" content="${esc(p.titulo)}">`,
      `<meta property="og:description" content="${esc(p.desc)}">`,
      `<meta property="og:url" content="${abs(p.ruta)}">`,
      `<meta property="og:image" content="${og}">`,
      '<meta name="twitter:card" content="summary_large_image">',
      `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replace(/</g, '\\u003c')}</script>`,
    ]),
  ].join('\n');
  const activos = {};
  for (const v of ['inicio', 'sobre-mi', 'servicios', 'blog', 'contacto']) {
    activos['activo.' + v] = v !== p.menu ? '' : p.articulo ? 'class="on"' : 'class="on" aria-current="page"';
  }
  const cuerpo = `<section id="v-${p.menu || p.archivo}">\n${contenido}</section>`;
  const html = completar(poner(sinHtml(plantilla), { ...comunes, ...activos, cabeza, contenido: cuerpo }));
  if (html.includes('href="#"')) throw new Error(`${p.ruta}: quedó un enlace vacío`);
  escribir((p.ruta === '/' ? 'index' : p.ruta.slice(1)) + '.html', html);
}

fs.rmSync(DESTINO, { recursive: true, force: true });

for (const p of PAGINAS) {
  pagina({ ...p, menu: p.archivo }, poner(sinHtml(leer(`secciones/${p.archivo}.html`)), comunes), p.oculta ? [] : esquema(p));
}

const buscar = (lista, id) => {
  const x = lista.find(e => e.id === id);
  if (!x) throw new Error('No existe: ' + id);
  return x;
};
const plantillaArticulo = sinHtml(leer('secciones/articulo.html'));
for (const a of ARTICULOS) {
  const ruta = '/blog/' + a.id, serv = buscar(SERVICIOS, a.serv);
  const contenido = poner(plantillaArticulo, {
    ...comunes, titulo: a.t, etiqueta: a.tag, fecha: (a.actualizado ? 'Actualizado el ' : '') + fecha(a.dia), fechaISO: a.dia,
    foto: img(a.img, '', '(max-width:800px) 92vw, 760px', true),
    cuerpo: a.c.map(x => x.startsWith('<ul') ? x : `<p>${x}</p>`).join(''),
    relacionados: a.rel.map(id => buscar(ARTICULOS, id)).map(r => `<li><a href="/blog/${r.id}">${r.t}</a></li>`).join(''),
    servId: serv.id, servNombre: serv.t.toLowerCase(),
  });
  // A los buscadores solo se les dan fechas registradas por el sitio, no las escritas a mano en "f"
  const fechasSchema = { ...(a.f ? {} : { datePublished: a.publicado }), ...(a.actualizado ? { dateModified: a.actualizado } : {}) };
  pagina({ ruta, menu: 'blog', articulo: true, titulo: `${a.t} | DV`, desc: a.e, og: `/img/${a.img}.webp` }, contenido, [
    { '@type': 'BlogPosting', headline: a.t, description: a.e, image: abs(`/img/${a.img}.webp`), url: abs(ruta), mainEntityOfPage: abs(ruta), inLanguage: 'es-MX', ...fechasSchema, author: { '@id': PERSONA['@id'] }, publisher: { '@id': NEGOCIO['@id'] } },
    PERSONA, NEGOCIO, migas([['Blog', '/blog'], [a.t, ruta]]),
  ]);
}

// ===== Estilos y scripts en un solo archivo; imágenes, tipografía y archivos para buscadores =====
const CSS = ['style', 'inicio', 'sobre-mi', 'servicios', 'blog', 'contacto', 'movil'];
escribir('css/sitio.css', CSS.map(f => sinCss(leer(`css/${f}.css`))).join('\n'));
escribir('js/sitio.js', sinJs(leer('js/sitio.js')));
for (const f of ['img', 'fuentes', 'favicon.ico']) fs.cpSync(path.join(__dirname, f), path.join(DESTINO, f), { recursive: true });
const rutas = [...PAGINAS.filter(p => !p.oculta).map(p => p.ruta), ...ARTICULOS.map(a => '/blog/' + a.id)];
escribir('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${rutas.map(r => ` <url><loc>${abs(r)}</loc></url>`).join('\n')}\n</urlset>\n`);
escribir('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${abs('/sitemap.xml')}\n`);
console.log(`Listo: dist/ con ${rutas.length} páginas y la página de error.`);
