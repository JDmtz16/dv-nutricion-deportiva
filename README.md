# DV Nutrición Deportiva

Sitio web con una página por sección (`/`, `/sobre-mi`, `/servicios`, `/blog`, `/contacto`), una por artículo (`/blog/<id>`), aviso de privacidad y página de error.
`build.js` arma cada página completa a partir de estos archivos y la deja en `dist/`, que es lo que publica Vercel.

## Dónde se cambia cada cosa

```
datos/
  config.js         Nombre, WhatsApp, correo, ciudad y dirección del sitio
  paginas.js        Título y descripción de cada página para Google
  servicios.js      Tarjetas de servicios
  articulos.js      Artículos del blog
  fechas.js / .json Fecha de cada artículo (automática, no editar el .json)
  imagenes.js       Medidas de cada foto
  iconos.js         Íconos SVG
plantilla.html      <head>, header y footer comunes
secciones/          Contenido de cada página y plantilla de los artículos
css/                style.css (general), uno por sección y movil.css (al final)
js/sitio.js         Menú, buscador del blog, formulario y animaciones
img/  fuentes/      Fotos en WebP y tipografía
build.js            Genera dist/, los datos estructurados, sitemap.xml y robots.txt
index.html          Solo redirige la copia de GitHub Pages al sitio de Vercel
```

`{{clave}}` dentro de un HTML se reemplaza al generar el sitio. Si falta un dato, `build.js` se detiene con un error y no publica nada.

## Tareas comunes

- **Agregar un artículo:** copia un bloque en `datos/articulos.js` y cambia sus datos. Su página, la lista del blog y el sitemap se actualizan solos.
- **Editar un artículo:** cambia su texto en `datos/articulos.js`. Se marcará como «Actualizado el…» y subirá al inicio del blog.
- **Guardar las fechas:** después de agregar o editar un artículo, ejecuta `node build.js` e incluye `datos/fechas.json` en el commit. Si no lo haces, el sitio mostrará el día de la última publicación hasta que lo guardes.
- **Cambiar una foto:** guárdala en `img/` con el mismo nombre y medidas. Si tiene versión chica (`hero-640.webp`), cámbiala también.
- **Usar un dominio propio:** cambia `url` en `datos/config.js` y las direcciones de `index.html`.

## Pendientes

Foto real de Daniel, correo, ciudad y domicilio, universidad y número de cédula. Busca `PENDIENTE` en el código para ver dónde va cada uno.

El correo, la ubicación y los horarios están ocultos por ahora en `secciones/contacto.html` y en el pie de `plantilla.html`. Busca `OCULTO` para volver a mostrarlos. Al mostrar los horarios del pie, cambia las columnas de `.fgrid` a `1.4fr 1fr 1.2fr 1.2fr` en `css/style.css`.

## Probar en tu computadora

```
node build.js
npx serve dist
```

## Publicación sin comentarios

Los archivos del repositorio conservan sus comentarios. `build.js` los quita de lo que ven los visitantes.
`dist/` no se sube al repositorio. En JavaScript, escribe cada comentario en su propia línea.
