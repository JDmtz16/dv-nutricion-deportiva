// ===== Sección: Servicios =====
const SERV=[
 {t:'Consulta nutricional',i:'clip',img:'serv_consulta',d:'Evaluación completa de tu estado de salud, hábitos y objetivos para diseñar tu plan personalizado.',m:'Incluye historia clínica y alimentaria, medidas antropométricas y un plan de acción con metas claras.'},
 {t:'Nutrición deportiva',i:'dumbbell',img:'serv_deportiva',d:'Planes enfocados en mejorar tu rendimiento, recuperación y composición corporal.',m:'Estrategias para entrenamiento y competencia: timing de nutrientes, hidratación y suplementación basada en evidencia.'},
 {t:'Control de peso',i:'scale',img:'serv_peso',d:'Programas sostenibles para bajar de peso, perder grasa o aumentar masa muscular.',m:'Sin dietas extremas: ajustes progresivos y seguimiento para que los resultados se mantengan.'},
 {t:'Planes en línea',i:'phone',img:'serv_linea',d:'Planes prácticos, recetas y seguimiento desde la comodidad de tu casa.',m:'Consultas por videollamada, plan en PDF y seguimiento por WhatsApp, estés donde estés.'},
 {t:'Entrenamiento personalizado',i:'timer',img:'serv_entrenamiento',wide:1,tag:'Entrenador certificado',d:'Rutinas diseñadas para tu objetivo y tu nivel, coordinadas con tu plan de alimentación para que nutrición y entrenamiento trabajen juntos.',m:'Evaluación física inicial, programa de fuerza y acondicionamiento por fases, corrección de técnica y ajustes según tu progreso. Disponible presencial o en línea.'}
];

// Dibuja las tarjetas de la sección Servicios
function renderServicios(){
 document.getElementById('servList').innerHTML=SERV.map((s,k)=>`
  <div class="card${s.wide?' wide':''}" id="serv-${k}">
   <div class="txt">
    ${s.tag?`<span class="pill">${s.tag}</span>`:''}
    <div class="t"><span class="ico">${ic(s.i)}</span><h3>${s.t}</h3></div>
    <p>${s.d}</p>
    <div class="more">${s.m}</div>
    <button class="link" data-more="${k}" aria-expanded="false">Más información →</button>
   </div>
   <img src="img/${s.img}.jpg" alt="${s.t}">
  </div>`).join('');
}
