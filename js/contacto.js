// ===== Sección: Contacto =====
function initContacto(){
 document.getElementById('waTxt').textContent=CONFIG.whatsappTxt;
 document.getElementById('mailTxt').textContent=CONFIG.correo;
 document.getElementById('form').addEventListener('submit',e=>{
  e.preventDefault();
  const f=e.target,ok=document.getElementById('ok');
  const n=f.nombre.value.trim(),c=f.correo.value.trim(),w=f.whatsapp.value.trim(),m=f.mensaje.value.trim();
  if(!n||!/^\S+@\S+\.\S+$/.test(c)||!m){ok.innerHTML='Por favor completa tu nombre, un correo válido y tu mensaje.';ok.classList.add('on');return}
  const txt=`Hola, soy ${n}.\n${m}\nCorreo: ${c}${w?'\nWhatsApp: '+w:''}`;
  ok.innerHTML=`<b>¡Gracias, ${esc(n)}!</b><span>Tu mensaje está listo. Para enviarlo, ábrelo en WhatsApp:</span><a class="btn" href="${waUrl(txt)}" style="justify-self:start">${ic('wa')}Enviar por WhatsApp</a>`;
  ok.classList.add('on');f.reset();
 });
}
