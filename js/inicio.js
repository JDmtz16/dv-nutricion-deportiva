// ===== Sección: Inicio =====
// Vista previa de servicios en Inicio (usa SERV de servicios.js)
function renderInicio(){
 document.getElementById('teaser').innerHTML=SERV.map(x=>`<a class="card" href="#servicios"><img src="img/${x.img}.jpg" alt=""><div class="b"><h3>${x.t}</h3><span>Ver servicio →</span></div></a>`).join('');
}
