// ===== Arranque del sitio =====
// 1) Carga el HTML de cada sección desde secciones/<nombre>.html
// 2) Cuando todas están listas, conecta eventos y dibuja el contenido.
// Nota: fetch() necesita un servidor (Vercel, GitHub Pages o Live Server en VS Code);
// abriendo index.html con doble clic (file://) las secciones no cargan.

function cargarSecciones(){
 return Promise.all(VIEWS.map(v=>
  fetch(`secciones/${v}.html`).then(r=>{if(!r.ok)throw new Error(v);return r.text()})
   .then(html=>{document.querySelector(`main>section[data-view="${v}"]`).innerHTML=html})
 ));
}

function iniciar(){
 document.documentElement.classList.remove('cargando');
 renderServicios();
 addEventListener('hashchange',show);

 // ===== Eventos =====
 document.addEventListener('click',e=>{
  const t=e.target.closest('[data-more],[data-post],#artBack,#allBtn,#menuBtn');if(!t)return;
  if(t.dataset.more){const c=document.getElementById('serv-'+t.dataset.more),o=c.classList.toggle('open');t.setAttribute('aria-expanded',o);t.textContent=o?'Ver menos ↑':'Más información →'}
  else if(t.dataset.post){e.preventDefault();openPost(t.dataset.post)}
  else if(t.id==='artBack'){closePost();scrollTo({top:0})}
  else if(t.id==='allBtn'){showAll=true;renderPosts()}
  else if(t.id==='menuBtn'){const o=document.getElementById('nav').classList.toggle('open');t.setAttribute('aria-expanded',o)}
 });
 initBlog();
 initContacto();

 // ===== Init (header, footer y datos de CONFIG) =====
 document.querySelectorAll('a.wa[data-msg]').forEach(a=>a.href=waUrl(a.dataset.msg));
 renderSobreMi();
 document.getElementById('yr').textContent=new Date().getFullYear();
 renderInicio();
 document.getElementById('fWa').textContent='WhatsApp: '+CONFIG.whatsappTxt;
 document.getElementById('fMail').textContent=CONFIG.correo;
 document.querySelectorAll('a.wa[data-msg]').forEach(a=>a.href=waUrl(a.dataset.msg));
 const hdr=document.querySelector('header');
 addEventListener('scroll',()=>hdr.classList.toggle('sc',scrollY>8),{passive:true});
 const revealIO='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');revealIO.unobserve(e.target)}}),{threshold:.12}):null;
 const reveal=()=>document.querySelectorAll('main .card:not(.rv),.pillars>div:not(.rv),.head:not(.rv),.bigcta:not(.rv)').forEach((el,k)=>{el.classList.add('rv');el.style.transitionDelay=(k%4)*70+'ms';revealIO?revealIO.observe(el):el.classList.add('in')});
 fill();renderPosts();show();reveal();
 addEventListener('hashchange',reveal);

 window.DVSite={show,CONFIG};
}

cargarSecciones().then(iniciar).catch(err=>{
 console.error('No se pudo cargar la sección:',err);
 document.documentElement.classList.remove('cargando');
 document.querySelector('main').innerHTML='<div class="wrap pad" style="text-align:center"><p>No se pudo cargar el contenido. Si abriste el archivo directamente, ábrelo con un servidor local (por ejemplo Live Server en VS Code).</p></div>';
});
