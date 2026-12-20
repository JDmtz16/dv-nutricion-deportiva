# DV Nutrición Deportiva

Sitio web de una sola página (las secciones cambian con `#inicio`, `#sobre-mi`, `#servicios`, `#blog`, `#contacto`).

## Estructura

```
index.html          Esqueleto: <head>, header, footer y un <section> vacío por sección
secciones/          HTML de cada sección (se carga dentro de su <section>)
  inicio.html  sobre-mi.html  servicios.html  blog.html  contacto.html
css/
  style.css         Estilos generales: variables y colores, botones, tarjetas, header, footer
  inicio.css  sobre-mi.css  servicios.css  blog.css  contacto.css
js/
  config.js         Nombre, WhatsApp y correo (cámbialos aquí)
  iconos.js         Íconos SVG y utilidades compartidas
  inicio.js  sobre-mi.js  servicios.js  blog.js  contacto.js
  router.js         Muestra la sección según el #hash de la URL
  main.js           Carga las secciones y arranca el sitio
img/                Imágenes
```

El orden de los `<link>` y `<script>` en `index.html` importa: primero lo general y al final `main.js`.

## Probar en tu computadora

Las secciones se cargan con `fetch()`, que necesita un servidor. Abriendo `index.html` con doble clic no se ven.
Usa la extensión **Live Server** de VS Code, o en la carpeta del proyecto: `python3 -m http.server` y abre http://localhost:8000.

En Vercel y GitHub Pages funciona sin cambios.

## Publicación sin comentarios

Los archivos del repositorio conservan sus comentarios para que el código sea fácil de mantener.
Al publicar, Vercel ejecuta `node build.js` (ver `vercel.json`), que genera la carpeta `dist/` con una copia del sitio
sin comentarios de HTML, CSS y JavaScript. Eso es lo que ven los visitantes.

`dist/` no se sube al repositorio. Para generarla en tu computadora: `node build.js`.

GitHub Pages publica la raíz del repositorio tal cual, así que ahí sí se ven los comentarios.
