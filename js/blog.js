// ===== Sección: Blog =====
const POSTS=[
 {id:'habitos',t:'5 hábitos que mejoran tu rendimiento deportivo',e:'Pequeños cambios que pueden marcar una gran diferencia en tu desempeño.',f:'2026-11-20',img:'blog1',tag:'Rendimiento',
  c:['El rendimiento no depende solo del entrenamiento: lo que haces fuera del gimnasio cuenta igual.','<ul><li>Come proteína repartida en 3 o 4 tomas al día.</li><li>Hidrátate antes de tener sed y repón electrolitos en sesiones largas.</li><li>Duerme de 7 a 9 horas: ahí ocurre la recuperación.</li><li>Incluye carbohidratos de calidad antes de entrenar.</li><li>Planea tus comidas de la semana para no improvisar.</li></ul>','Empieza con uno o dos hábitos y súmalos poco a poco.']},
 {id:'antes-despues',t:'¿Qué comer antes y después de entrenar?',e:'Guía práctica para optimizar tu energía y recuperación.',f:'2026-11-05',img:'blog2',tag:'Guías',
  c:['Antes de entrenar busca energía fácil de digerir: fruta, avena o pan con un poco de proteína, de 1 a 3 horas antes.','Después, combina proteína y carbohidratos para reponer glucógeno y reparar músculo: por ejemplo, yogur con fruta, o arroz con pollo y verduras.','Las cantidades exactas dependen de tu peso, deporte y objetivo; en consulta las ajustamos a ti.']},
 {id:'bowl-quinoa',t:'Receta: Bowl de quinoa y pollo',e:'Nutritivo, delicioso y perfecto para tu día a día.',f:'2026-10-22',img:'blog3',tag:'Recetas',
  c:['Ingredientes: 1 taza de quinoa cocida, 120 g de pechuga de pollo a la plancha, ½ aguacate, jitomates cherry, espinaca y limón.','Arma el bowl con la espinaca como base, agrega la quinoa, el pollo en tiras, el aguacate y los jitomates. Termina con limón, sal y pimienta.','Ideal como comida después de entrenar: aporta proteína, carbohidratos complejos y grasas saludables.']},
 {id:'hidratacion',t:'Hidratación: cuánta agua necesitas realmente',e:'Cómo calcular tus necesidades según tu entrenamiento y el clima.',f:'2026-10-08',img:'blog6',tag:'Rendimiento',
  c:['Una referencia práctica es observar el color de tu orina: amarillo claro indica buena hidratación.','En entrenamientos de más de una hora, o con calor, considera bebidas con electrolitos.','Pesarte antes y después de entrenar te ayuda a estimar cuánto líquido perdiste.']},
 {id:'snacks',t:'Snacks saludables para llevar al gimnasio',e:'Opciones prácticas para no llegar con hambre ni sin energía.',f:'2026-09-24',img:'blog4',tag:'Recetas',
  c:['Algunas ideas: plátano con crema de cacahuate, yogur griego con avena, hummus con zanahoria o un puñado de nueces con fruta.','Elige según el momento: antes de entrenar, más carbohidrato; después, más proteína.']},
 {id:'constancia',t:'Constancia sobre perfección: cómo sostener tu plan',e:'Por qué los pequeños hábitos ganan a las dietas estrictas.',f:'2026-09-10',img:'blog5',tag:'Hábitos',
  c:['Un plan que puedes seguir el 80 % del tiempo da mejores resultados que uno perfecto que abandonas en dos semanas.','Define metas pequeñas y medibles, y revisa tu progreso cada semana sin castigarte por los días difíciles.']}
];
const MES=['Enero','Febrero','Marzo','Abril','Mayo','Junio','Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'];
const fdate=s=>{const[y,m,d]=s.split('-').map(Number);return `${d} ${MES[m-1]}, ${y}`};
let showAll=false;
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
function renderPosts(){
 const q=norm(document.getElementById('q').value.trim());
 let list=POSTS.filter(p=>!q||norm(p.t+' '+p.e+' '+p.tag).includes(q));
 const btn=document.getElementById('allBtn');
 btn.hidden=!!q||showAll||list.length<=3;
 if(!q&&!showAll)list=list.slice(0,3);
 document.getElementById('posts').innerHTML=list.length?list.map(p=>`
  <div class="card post">
   <img src="img/${p.img}.jpg" alt="">
   <div class="txt">
    <span class="pill tag">${p.tag}</span>
    <h3>${p.t}</h3>
    <p>${p.e}</p>
    <div class="meta"><a class="link" href="#blog" data-post="${p.id}">Leer más →</a><time datetime="${p.f}">${fdate(p.f)}</time></div>
   </div>
  </div>`).join(''):'<p class="empty">No encontramos artículos con esa búsqueda.</p>';
}
function openPost(id){
 const p=POSTS.find(x=>x.id===id);if(!p)return;
 document.getElementById('blogList').hidden=true;
 const a=document.getElementById('art');
 a.innerHTML=`<button class="link" id="artBack">${ic('back','style="width:18px;height:18px"')} Volver al blog</button>
  <span class="pill" style="justify-self:start">${p.tag}</span><h2>${p.t}</h2><time datetime="${p.f}" style="color:var(--muted);font-size:14px">${fdate(p.f)}</time>
  <img src="img/${p.img}.jpg" alt=""><div class="body">${p.c.map(x=>x.startsWith('<ul')?x:`<p>${x}</p>`).join('')}</div>
  <div class="card cta-band" style="margin-top:8px"><div class="txt"><h3>¿Quieres un plan hecho para ti?</h3><p>Agenda tu consulta y lo diseñamos juntos.</p></div><a class="btn" href="${waUrl('Hola, leí el artículo "'+p.t+'" y me gustaría agendar una consulta.')}">${ic('wa')}Agenda tu cita</a></div>`;
 a.classList.add('on');scrollTo({top:0});
}
function closePost(){document.getElementById('art').classList.remove('on');document.getElementById('blogList').hidden=false}

// Búsqueda de artículos
function initBlog(){
 document.getElementById('q').addEventListener('input',renderPosts);
}
