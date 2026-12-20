// ===== Router (hash simple: #inicio, #sobre-mi, #servicios, #blog, #contacto) =====
const VIEWS=['inicio','sobre-mi','servicios','blog','contacto'];
function show(){
 let v=location.hash.slice(1);if(!VIEWS.includes(v))v='inicio';
 document.querySelectorAll('main>section').forEach(s=>s.classList.toggle('on',s.dataset.view===v));
 const navV=v;
 document.querySelectorAll('nav.main a').forEach(a=>{const on=a.dataset.v===navV;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 if(v!=='blog')closePost();
 document.getElementById('nav').classList.remove('open');document.getElementById('menuBtn').setAttribute('aria-expanded','false');
 document.title=v==='inicio'?'DV Nutrición Deportiva':`${document.querySelector(`nav.main a[data-v="${navV}"]`).textContent} · DV Nutrición Deportiva`;
 scrollTo({top:0});
}
