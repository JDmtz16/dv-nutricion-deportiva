// ===== Comportamiento del sitio en el navegador =====
// El contenido ya viene en el HTML (lo genera build.js); aquí solo va la interacción.
const $=id=>document.getElementById(id);

// Enlaces antiguos (/#servicios) hacia las páginas nuevas (/servicios)
if(location.pathname==='/'&&['#sobre-mi','#servicios','#blog','#contacto'].includes(location.hash))location.replace('/'+location.hash.slice(1));

// ===== Header: menú móvil y sombra al bajar =====
$('menuBtn').addEventListener('click',e=>{
 const o=$('nav').classList.toggle('open');
 e.currentTarget.setAttribute('aria-expanded',o);
 e.currentTarget.setAttribute('aria-label',o?'Cerrar menú':'Abrir menú');
});
const hdr=document.querySelector('header');
addEventListener('scroll',()=>hdr.classList.toggle('sc',scrollY>8),{passive:true});

// ===== Servicios: "Más información" =====
document.querySelectorAll('[data-more]').forEach(b=>b.addEventListener('click',()=>{
 const o=$(b.dataset.more).classList.toggle('open');
 b.setAttribute('aria-expanded',o);
 b.textContent=o?'Ver menos ↑':'Más información →';
 b.removeAttribute('aria-label');
}));

// ===== Blog: búsqueda y "Ver todos los artículos" =====
if($('posts')){
 const VISIBLES=3,posts=[...document.querySelectorAll('.post')],q=$('q');
 const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
 let todos=false;
 const filtrar=()=>{
  const t=norm(q.value.trim());
  const hay=posts.filter(p=>!t||norm(p.dataset.buscar).includes(t));
  const ver=t||todos?hay:hay.slice(0,VISIBLES);
  posts.forEach(p=>{p.hidden=!ver.includes(p)});
  $('sinResultados').hidden=hay.length>0;
  $('allBtn').hidden=!!t||todos||posts.length<=VISIBLES;
 };
 q.addEventListener('input',filtrar);
 $('allBtn').addEventListener('click',()=>{todos=true;filtrar();posts[VISIBLES].querySelector('a').focus()});
 // Búsqueda que llega desde la página de error: /blog?q=…
 q.value=new URLSearchParams(location.search).get('q')||'';
 filtrar();
}

// ===== Contacto: prepara el mensaje y lo abre en WhatsApp =====
if($('form')){
 $('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,ok=$('ok'),v=n=>f.elements[n].value.trim();
  const n=v('nombre'),c=v('correo'),w=v('whatsapp'),m=v('mensaje');
  ok.classList.add('on');
  if(!n||!/^\S+@\S+\.\S+$/.test(c)||!m){ok.textContent='Por favor completa tu nombre, un correo válido y tu mensaje.';return}
  const txt=`Hola, soy ${n}.\n${m}\nCorreo: ${c}${w?'\nWhatsApp: '+w:''}`;
  const b=document.createElement('b'),s=document.createElement('span'),a=document.createElement('a');
  b.textContent=`¡Gracias, ${n}!`;
  s.textContent='Tu mensaje está listo. Para enviarlo, ábrelo en WhatsApp:';
  a.className='btn';a.style.justifySelf='start';a.textContent='Enviar por WhatsApp';
  a.href=`https://wa.me/${f.dataset.wa}?text=${encodeURIComponent(txt)}`;
  ok.replaceChildren(b,s,a);
 });
}

// ===== Aparición al bajar: solo lo que aún no está en pantalla =====
if('IntersectionObserver' in window){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
 [...document.querySelectorAll('main .card,.pillars>div,.head,.bigcta')].filter(el=>el.getBoundingClientRect().top>innerHeight).forEach((el,k)=>{
  el.classList.add('rv');el.style.transitionDelay=(k%4)*70+'ms';io.observe(el);
 });
}
