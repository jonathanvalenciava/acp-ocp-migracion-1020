const H={
 "1315697":{t:"Análisis de sincronización de ambientes en 1018",c:"1018",e:"chg",f:"F0 · habilitador",d:"Ejecutada: análisis documentado en sus comentarios (11 nov). Sin ajustes en el tablero; el responsable actualiza el estado. Su ruta (develop → quality) ya la siguió el PR 373843."},
 "1315670":{t:"Clasificación del prestador para medicamentos (OCP)",c:"1020",e:"chg",f:"Entrada · OCP",d:"Los dos procesos; va junto con M-OCP-1. Confirmar si se exige CUM en Reclamaciones."},
 "1320786":{t:"Clasificación del prestador para medicamentos (ACP)",c:"1020",e:"chg",f:"Entrada · ACP",d:"Igual que 1315670; va junto con M-ACP-1."},
 "1315674":{t:"Fecha en grupo de prestaciones (OCP)",c:"1020",e:"chg",f:"Grupo · OCP",d:"Retroactividad en los dos procesos. Usa la regla de 1320778. El criterio de Reclamaciones espera a M-OCP-2."},
 "1320778":{t:"Fecha en grupo de prestaciones (ACP)",c:"1020",e:"chg",f:"Grupo · ACP",w:1,d:"Solo Cuentas Médicas (R-17). La pieza es neutral al proceso; su verificación en Reclamaciones pasa a M-12. Su rama da origen a la rama de integración de la retroactividad, que no se integra en develop hasta M-11 (R-16)."},
 "1315695":{t:"Fecha y valor en manual tarifario (OCP)",c:"1020",e:"chg",f:"Manual · OCP",d:"Los dos procesos; espera a M-OCP-3. Las 6 fallas de la regla de 1018 sirven de casos de prueba."},
 "1320782":{t:"Fecha y valor en manual tarifario (ACP)",c:"1020",e:"chg",f:"Manual · ACP",d:"Los dos procesos; espera a M-ACP-3. Busca y actualiza la línea existente."},
 "1315687":{t:"Fecha en línea de borrador o contrato (OCP)",c:"1020",e:"chg",f:"Línea · OCP",d:"Los dos procesos; espera a M-OCP-4."},
 "1315643":{t:"Valorización OCP por clase de servicio urgencia",c:"1020",e:"chg",f:"Línea · OCP",d:"Agrega la clase de servicio urgencias (HT-949976) a la política de cada proceso (DEC-1); en Reclamaciones aplica cuando el front envíe la clase. Preguntas de negocio en DEC-11. Espera a M-OCP-4."},
 "1320780":{t:"Fecha en línea de borrador o contrato (ACP)",c:"1020",e:"chg",f:"Línea · ACP",d:"Los dos procesos; espera a M-ACP-4. Actualiza y activa la línea existente."},
 "1315638":{t:"Fecha de inicio del prestador (OCP)",c:"1020",e:"chg",f:"Prestador posterior · OCP",d:"Los dos procesos; espera a que el flujo OCP esté completo (M-OCP-4)."},
 "1320785":{t:"Fecha de inicio del prestador (ACP)",c:"1020",e:"chg",f:"Prestador posterior · ACP",d:"Los dos procesos; espera a M-ACP-4."},
 "1315657":{t:"Campos de creación del prestador OCP",c:"1018",e:"rev",f:"—",d:"Revisar el alcance: trata la creación del prestador (POST /prestador), que no se migra. Se mantiene solo la referencia; se evaluará más adelante (1 dic)."},
 "1315680":{t:"Fecha en grupo de prestaciones (OCP)",c:"1018",e:"del",w:1,f:"—",d:"Se descarta: ya no se implementa en 1018 (R-19). El work item se reutiliza para una historia de 1020."},
 "1315690-ant":{n:"1315690",t:"Fecha en línea de borrador o contrato (OCP)",c:"1018",e:"del",f:"—",d:"Su contenido sale del plan (la cubre 1315687). El work item se reutilizó el 30 nov para el backport de los hotfixes (antes M-01)."},
 "1315696":{t:"Fecha y valor en manual tarifario (OCP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1315695."},
 "1315635":{t:"Fecha de inicio del prestador (OCP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1315638."},
 "1323241":{t:"Valorización OCP por clase de servicio urgencia",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1315643. Depende de DEC-1."},
 "1320779":{t:"Fecha en grupo de prestaciones (ACP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1320778."},
 "1320781":{t:"Fecha en línea de borrador o contrato (ACP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1320780."},
 "1320783":{t:"Fecha y valor en manual tarifario (ACP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1320782."},
 "1320784":{t:"Fecha de inicio del prestador (ACP)",c:"1018",e:"del",f:"—",d:"Cerrar; la cubre 1320785."},
 "M-OCP-1":{t:"Migrar OCP de Reclamaciones: entrada, prestador y encabezado",c:"1020",e:"new",f:"Entrada · OCP",dep:["DEC-3"],o:"M-02, M-03",d:"Ruta POST /v1/salud/autorizaciones/crear-convenio con el JSON de 1018 en PDN (alias manual → definicion). Validaciones 400 con los mensajes del front: prestador inexistente, manual no soportado, fecha dd/MM/yyyy y especialidad CUPS. Códigos y hoja de precios. Paridad de la entidad con 1018."},
 "M-OCP-2":{t:"Migrar OCP de Reclamaciones: grupo de prestaciones",c:"1020",e:"new",f:"Grupo · OCP",dep:["M-OCP-1"],o:"M-06",d:"Encabezado y detalle del grupo; prestación quirúrgica; grupos de zona especial 125 y 115; grupo de beneficios OCP; idempotencia. Paridad del grupo con 1018."},
 "M-OCP-3":{t:"Migrar OCP de Reclamaciones: manual tarifario",c:"1020",e:"new",f:"Manual · OCP",dep:["M-OCP-2","DEC-1"],o:"M-05, M-06",d:"Decisión SOAT o precios propios como en PDN (tarifa 0 es SOAT), como política del proceso. Manual y su línea solo con precios propios; sufijos MED y MYM; tarifa nula como 0. Paridad del manual."},
 "M-OCP-4":{t:"Migrar OCP de Reclamaciones: línea de borrador y activación",c:"1020",e:"new",f:"Línea · OCP",dep:["M-OCP-3"],o:"M-06",d:"Búsqueda de la misma línea que 1018; POST o PUT sin nulos; cláusula activa (PUT providerpricingclauses y build); /build; 201 sin cuerpo. Paridad de punta a punta del flujo OCP."},
 "M-ACP-1":{t:"Migrar ACP de Reclamaciones: entrada, prestador y encabezado",c:"1020",e:"new",f:"Entrada · ACP",dep:["DEC-2"],o:"M-02, M-03, M-04",d:"Ruta POST /v1/salud/autorizaciones/crear-prestacion-acp con el JSON de 1018 en PDN y las validaciones 400 comunes. Manual referente, contrato 10-9-1 y numeroContrato resueltos en OHI si no llegan; red del prestador; contrato sin convenio vigente; porcentaje; definiciones según DEC-2. Códigos y hoja de precios."},
 "M-ACP-2":{t:"Migrar ACP de Reclamaciones: grupo de prestaciones",c:"1020",e:"new",f:"Grupo · ACP",dep:["M-ACP-1"],o:"M-06",d:"Grupo y detalle con la marca prestacionACP=S; prestación quirúrgica; búsqueda del grupo en el convenio vigente; idempotencia. Paridad del grupo con 1018."},
 "M-ACP-3":{t:"Migrar ACP de Reclamaciones: manual tarifario",c:"1020",e:"new",f:"Manual · ACP",dep:["M-ACP-2"],o:"M-06",d:"Línea del manual cuando hay tarifa sin manual (precios propios); sufijos MED y MYM. Paridad del manual."},
 "M-ACP-4":{t:"Migrar ACP de Reclamaciones: línea de borrador y activación",c:"1020",e:"new",f:"Línea · ACP",dep:["M-ACP-3"],o:"M-04, M-06",d:"Línea con providerGroup y C_PRESTADOR_EXISTE_RED; búsqueda de la misma línea que 1018; /build; 201 sin cuerpo. Paridad de punta a punta del flujo ACP."},
 "1315690":{t:"Backport de los hotfixes de PDN a develop y quality",c:"1018",e:"new",f:"F1 · transversal",dep:["1315697"],o:"Artefacto (M-01)",d:"Antes M-01; cargada en el tablero el 30 nov reutilizando el work item. El merge de master en develop ya se hizo (PR 373843, 30 nov). Falta: verificar la integración, decidir el token hacia OHI y la rama de paginación pendiente, promover a quality, regresión en laboratorio y rotar la clave del repositorio de artefactos. Refinada, estimada y aprobada: 3 puntos."},
 "M-07":{t:"Resiliencia y observabilidad",c:"1020",e:"new",f:"F2 · transversal",dep:["DEC-5"],o:"Artefacto",d:"Timeouts hacia OHI; reintentos según DEC-5; límite de concurrencia por proceso; proceso y consumidor en logs y métricas."},
 "M-08":{t:"Exposición y configuración por ambiente",c:"1020",e:"new",f:"F2 · transversal",dep:["DEC-4"],o:"Artefacto",d:"Ruta del gateway para Reclamaciones con su propia cuota y acceso por consumidor; configuración por ambiente, con los ajustes de seguridad del detalle interno."},
 "M-09":{t:"Toggle por ambiente en el front de reclamaciones",c:"Front",e:"new",f:"F3 · transversal",dep:["M-OCP-1","M-ACP-1","M-08"],o:"Artefacto",d:"Apagado: llama a 1018 como hoy. Prendido: llama a las rutas de Reclamaciones de 1020 con el mismo request y manejo de errores. Un solo valor por ambiente."},
 "M-10":{t:"Matriz de paridad entre 1018 y 1020",c:"QA",e:"new",f:"F4 · transversal",dep:["M-OCP-4","M-ACP-4","M-07","M-08","M-09"],o:"Artefacto",d:"Todos los casos con el toggle apagado y prendido, comparando en OHI entidad por entidad. Regresión de 937-ms: radicación RIPS y carga masiva."},
 "M-11":{t:"Activación en PDN",c:"Operación",e:"new",f:"F4 · transversal",dep:["M-10"],o:"Artefacto",d:"Prender el toggle en PDN y vigilar errores y latencia. Plan de reversa: apagarlo."},
 "M-12":{t:"Integración y validación de la retroactividad",c:"QA",e:"new",f:"F5 · transversal",dep:["M-11"],o:"Artefacto",d:"Integrar en develop de 1020 la rama de integración de la retroactividad (R-16). Escenarios de Cuentas Médicas y de Reclamaciones, incluida la del grupo ACP de 1320778, con el toggle prendido sobre las HT de retroactividad de 1020, con base en las HU 1114190 y 1114194. La retroactividad sale a PDN solo después de M-11."},
 "M-13":{t:"Retiro de ACP/OCP en 1018",c:"1018",e:"new",f:"F6 · transversal",dep:["Toggle estable en PDN"],o:"Artefacto",d:"Mover direct:encabezadosParaConsumirOHI a RutaComun antes de borrar; eliminar 62 clases y 50 de test. Se conservan las consultas de pre-decisión y POST /prestador."}};
const DECP=new Set(["DEC-4","DEC-5","DEC-6","DEC-9","DEC-10","DEC-11","DEC-12"]);
const REF={"1315638": {"puntos": "5", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315643": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315670": {"puntos": "1", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315674": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315687": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315690": {"puntos": "3", "revision": "Cargada en el tablero el 2026-11-30 (1315690)"}, "1315695": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "1315697": {"puntos": "2", "revision": "Ejecutada: sin ajustes en el tablero (2026-11-30); el responsable actualiza el estado"}, "1320778": {"puntos": "5", "revision": "Aprobada por el usuario el 2026-11-30"}, "1320780": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "1320782": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "1320785": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "1320786": {"puntos": "1", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-07": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-08": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-09": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-12-01 (toggle por variable de entorno)"}, "M-10": {"puntos": "5", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-11": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-12": {"puntos": "5", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-13": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-12-01"}, "M-ACP-1": {"puntos": "5", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-ACP-2": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-ACP-3": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-ACP-4": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-OCP-1": {"puntos": "3", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-OCP-2": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-OCP-3": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}, "M-OCP-4": {"puntos": "2", "revision": "Aprobada por el usuario el 2026-11-30"}};
const MAPA={"fecha": "2026-12-01", "carriles": [{"id": "amb", "t": "Ambientes 1018", "d": "Laboratorio igual a producción: base de toda comparación de paridad"}, {"id": "seg", "t": "Exposición y seguridad", "d": "Rutas de Reclamaciones en el gateway y ajustes de configuración"}, {"id": "ocp", "t": "OCP · migración", "d": "Ruta de Reclamaciones en 1020, entidad por entidad"}, {"id": "acp", "t": "ACP · migración", "d": "Ruta de Reclamaciones en 1020, entidad por entidad"}, {"id": "rbase", "t": "Retroactividad · pieza base", "d": "Cuentas Médicas; crea la regla y la pieza que reutilizan las demás"}, {"id": "rocp", "t": "OCP · retroactividad y reglas", "d": "Rama de integración de la retroactividad (R-16)"}, {"id": "racp", "t": "ACP · retroactividad y reglas", "d": "Rama de integración de la retroactividad (R-16)"}, {"id": "res", "t": "Resiliencia 1020", "d": "Tiempos, reintentos, concurrencia, trazas y métricas"}, {"id": "front", "t": "Front", "d": "Toggle por variable de entorno"}, {"id": "qa", "t": "Validación y operación", "d": "Paridad, activación y retroactividad desde Reclamaciones"}, {"id": "ret", "t": "Retiro 1018", "d": "Una sola implementación de ACP/OCP"}], "historias": {"1315697": {"c": "amb", "dep": [], "dec": [], "hecha": true}, "1315690": {"c": "amb", "dep": ["1315697"], "dec": []}, "M-08": {"c": "seg", "dep": [], "dec": ["DEC-4"], "nota": "Los ajustes de seguridad se hacen ya; solo la publicación en el gateway espera DEC-4"}, "M-OCP-1": {"c": "ocp", "dep": ["1315690"], "dec": []}, "1315670": {"c": "ocp", "dep": ["M-OCP-1"], "dec": []}, "M-OCP-2": {"c": "ocp", "dep": ["M-OCP-1"], "dec": []}, "M-OCP-3": {"c": "ocp", "dep": ["M-OCP-2"], "dec": []}, "M-OCP-4": {"c": "ocp", "dep": ["M-OCP-3"], "dec": []}, "M-ACP-1": {"c": "acp", "dep": ["M-OCP-1"], "dec": []}, "1320786": {"c": "acp", "dep": ["M-ACP-1", "1315670"], "dec": []}, "M-ACP-2": {"c": "acp", "dep": ["M-ACP-1"], "dec": []}, "M-ACP-3": {"c": "acp", "dep": ["M-ACP-2"], "dec": []}, "M-ACP-4": {"c": "acp", "dep": ["M-ACP-3"], "dec": []}, "1320778": {"c": "rbase", "dep": [], "dec": [], "prog": true, "nota": "En progreso; su rama da origen a la rama de integración de la retroactividad"}, "1315674": {"c": "rocp", "dep": ["M-OCP-2", "1320778"], "dec": []}, "1315695": {"c": "rocp", "dep": ["M-OCP-3", "1320778"], "dec": ["DEC-9"]}, "1315687": {"c": "rocp", "dep": ["M-OCP-4", "1320778"], "dec": ["DEC-10"]}, "1315643": {"c": "rocp", "dep": ["M-OCP-4"], "dec": ["DEC-11"]}, "1315638": {"c": "rocp", "dep": ["M-OCP-4"], "dec": ["DEC-12"]}, "1320782": {"c": "racp", "dep": ["M-ACP-3", "1315695"], "dec": ["DEC-9"]}, "1320780": {"c": "racp", "dep": ["M-ACP-4", "1315687"], "dec": ["DEC-10"]}, "1320785": {"c": "racp", "dep": ["M-ACP-4"], "dec": ["DEC-12"]}, "M-07": {"c": "res", "dep": ["M-OCP-1"], "dec": ["DEC-5"], "nota": "DEC-5 solo bloquea los reintentos (CA-02)"}, "M-09": {"c": "front", "dep": ["M-OCP-1", "M-ACP-1", "M-08"], "dec": []}, "M-10": {"c": "qa", "dep": ["M-OCP-4", "M-ACP-4", "M-07", "M-08", "M-09"], "dec": [], "nota": "La matriz (CA-01) se puede preparar antes"}, "M-11": {"c": "qa", "dep": ["M-10"], "dec": []}, "M-12": {"c": "qa", "dep": ["M-11", "1315674", "1315695", "1315687", "1315643", "1315638", "1320782", "1320780", "1320785"], "dec": []}, "M-13": {"c": "ret", "dep": ["M-11"], "dec": ["DEC-6"], "nota": "DEC-6 no bloquea el retiro: M-13 borra la retroactividad parcial de 1018"}}, "fuera": [{"id": "1315657", "t": "Campos de creación del prestador OCP", "d": "Se mantiene solo la referencia; se evaluará más adelante"}], "piezas": [{"id": "proceso", "t": "Proceso de la solicitud (ProcesoConvenio) y política por proceso", "crea": "M-OCP-1", "usan": ["1315670", "M-ACP-1", "M-OCP-3", "M-ACP-2", "M-ACP-3", "1315643", "1315638", "M-07"]}, {"id": "errores", "t": "Rutas de Reclamaciones, validaciones 400 y contrato de errores de 1018", "crea": "M-OCP-1", "usan": ["M-ACP-1"]}, {"id": "clasif", "t": "Regla de clasificación del prestador por flujo y proceso", "crea": "1315670", "usan": ["1320786"]}, {"id": "reglasManual", "t": "Lista de reglas del manual tarifario por proceso", "crea": "M-OCP-3", "usan": ["M-ACP-3", "1315643"]}, {"id": "tipoFecha", "t": "TipoFechaPrestacion y pieza de retroactividad del grupo", "crea": "1320778", "usan": ["1315674", "1315687", "1320782", "1320780"]}, {"id": "fechaValor", "t": "Regla de fecha y valor del manual tarifario", "crea": "1315695", "usan": ["1320782"]}, {"id": "fechaLinea", "t": "Regla de fechas de la línea de borrador", "crea": "1315687", "usan": ["1320780"]}, {"id": "miniConvenio", "t": "Mini convenio por fecha de inicio del prestador (si DEC-12 lo lleva a ACP)", "crea": "1315638", "usan": ["1320785"]}, {"id": "script", "t": "Script de comparación de entidades en OHI", "crea": "M-10", "usan": ["M-11", "M-12"]}]};
const FAM={amb:"op",qa:"op",ret:"op",ocp:"o",rocp:"o",acp:"a",racp:"a",rbase:"t",seg:"t",res:"t",front:"t"};
const FAMTXT={o:"OCP",a:"ACP",t:"Transversal",op:"Ambientes, validación y operación"};
const NODOS=MAPA.historias,IDS=Object.keys(NODOS),CAR=MAPA.carriles;
const esc=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
const pts=id=>{const r=REF[id];return r&&/^\d+$/.test(r.puntos)?+r.puntos:0};
const tit=id=>(H[id]&&H[id].t)||id;
const HURL=(document.querySelector('nav.switch a[href*="historias"]')||{getAttribute:()=>"../historias/"}).getAttribute("href");
const nivel={};
const calc=id=>nivel[id]||(nivel[id]=1+Math.max(0,...NODOS[id].dep.map(calc)));
IDS.forEach(calc);
const NOLAS=Math.max(...Object.values(nivel));
const hijos={};IDS.forEach(i=>hijos[i]=[]);IDS.forEach(i=>NODOS[i].dep.forEach(d=>hijos[d].push(i)));
const REUSO=[];MAPA.piezas.forEach(p=>p.usan.forEach(u=>REUSO.push({de:p.crea,a:u,p:p.id})));
const dist={},prev={};
const dcalc=id=>{if(id in dist)return dist[id];let b=0,bp=null;NODOS[id].dep.forEach(d=>{const v=dcalc(d);if(v>b){b=v;bp=d}});prev[id]=bp;return dist[id]=b+pts(id)};
IDS.forEach(dcalc);
const CRIT=new Set();{let n=IDS.reduce((a,b)=>dist[b]>dist[a]?b:a);while(n){CRIT.add(n);n=prev[n]}}
const anc=(id,s=new Set())=>{NODOS[id].dep.forEach(d=>{if(!s.has(d)){s.add(d);anc(d,s)}});return s};
const des=(id,s=new Set())=>{hijos[id].forEach(d=>{if(!s.has(d)){s.add(d);des(d,s)}});return s};
const estado=id=>{const n=NODOS[id];if(n.hecha)return["Ejecutada","eje"];if(n.prog)return["En progreso","prog"];return n.dec.some(d=>DECP.has(d))?["Con decisión pendiente","blq"]:["Por implementar","pend"]};

function card(id){
 const n=NODOS[id],e=estado(id),p=pts(id);
 const decs=n.dec.map(d=>`<span class="mdec"><i aria-hidden="true">!</i>${d}</span>`).join("");
 const ext=n.hecha?'<span class="mst eje">Ejecutada</span>':n.prog?'<span class="mst prog">En progreso</span>':"";
 return `<button class="mn f-${FAM[n.c]}${CRIT.has(id)?" crit":""}" data-id="${id}" aria-label="${esc(id+" · "+tit(id))}"><span class="mh"><b>${id}</b>${p?`<span class="mp">${p} pts</span>`:""}</span><span class="mt">${esc(tit(id))}</span>${ext||decs?`<span class="mf">${ext}${decs}</span>`:""}</button>`;
}
function render(){
 const g=document.getElementById("mgrid");
 g.style.gridTemplateColumns=`150px repeat(${NOLAS},152px)`;
 let h='<div class="mc mhd mcorner">Carril</div>';
 for(let c=1;c<=NOLAS;c++){const ids=IDS.filter(i=>nivel[i]===c);h+=`<div class="mc mhd"><b>Ola ${c}</b><span>${ids.length} ${ids.length===1?"historia":"historias"} · ${ids.reduce((a,i)=>a+pts(i),0)} pts</span></div>`}
 CAR.forEach((r,ri)=>{
  h+=`<div class="mc mlane f-${FAM[r.id]}" style="grid-row:${ri+2}"><b>${esc(r.t)}</b><span>${esc(r.d)}</span></div>`;
  for(let c=1;c<=NOLAS;c++){const ids=IDS.filter(i=>NODOS[i].c===r.id&&nivel[i]===c);h+=`<div class="mc mcell" style="grid-row:${ri+2};grid-column:${c+1}">${ids.map(card).join("")}</div>`}
 });
 g.innerHTML=h+'<svg id="medges" aria-hidden="true"><defs><marker id="ah-dep" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker><marker id="ah-reu" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z"/></marker></defs><g id="mgE"></g></svg>';
 dibujar();
}
function dibujar(){
 const g=document.getElementById("mgrid"),svg=document.getElementById("medges"),gb=g.getBoundingClientRect();
 svg.setAttribute("width",g.scrollWidth);svg.setAttribute("height",g.scrollHeight);
 const pos={};g.querySelectorAll(".mn").forEach(b=>{const r=b.getBoundingClientRect();pos[b.dataset.id]={x1:r.right-gb.left,x2:r.left-gb.left,y:r.top-gb.top+r.height/2}});
 const camino=(a,b,k,extra)=>{const s=pos[a],t=pos[b];if(!s||!t)return"";const dx=Math.max(28,(t.x2-s.x1)/2);const off=k==="reu"?6:0;return `<path class="me ${k}${extra||""}" data-a="${a}" data-b="${b}" d="M${s.x1} ${s.y+off}C${s.x1+dx} ${s.y+off},${t.x2-dx} ${t.y+off},${t.x2-2} ${t.y+off}" marker-end="url(#ah-${k})"/>`};
 let h="";
 if(document.getElementById("tDep").checked)IDS.forEach(i=>NODOS[i].dep.forEach(d=>h+=camino(d,i,"dep",CRIT.has(d)&&CRIT.has(i)&&prev[i]===d?" crit":"")));
 if(document.getElementById("tReu").checked)REUSO.forEach(r=>h+=camino(r.de,r.a,"reu"," p-"+r.p));
 document.getElementById("mgE").innerHTML=h;
 aplicarFoco();
}
let fijo=null,piezaSel=null;
function relacion(id){const s=new Set([id,...anc(id),...des(id)]);REUSO.forEach(r=>{if(r.de===id)s.add(r.a);if(r.a===id)s.add(r.de)});return s}
function aplicarFoco(sobre){
 const g=document.getElementById("mgrid"),id=sobre||fijo;
 let s=null,aristas=null;
 if(id){s=relacion(id);aristas=e=>s.has(e.dataset.a)&&s.has(e.dataset.b)}
 else if(piezaSel){const p=MAPA.piezas.find(x=>x.id===piezaSel);s=new Set([p.crea,...p.usan]);aristas=e=>e.classList.contains("p-"+p.id)}
 g.classList.toggle("foco",!!s);
 g.querySelectorAll(".mn").forEach(b=>{b.classList.toggle("hl",!!s&&s.has(b.dataset.id));b.classList.toggle("sel",b.dataset.id===id)});
 g.querySelectorAll(".me").forEach(e=>e.classList.toggle("on",!!s&&aristas(e)));
 g.classList.toggle("vcrit",document.getElementById("tCrit").checked);
}
const lista=(ids,vacio)=>ids.length?ids.map(i=>`<button class="mlink" data-go="${i}">${i}</button>`).join(" "):`<span class="muted">${vacio}</span>`;
function detalle(id){
 const el=document.getElementById("mdet");
 if(!id){el.innerHTML='<p class="muted">Pasa el cursor o selecciona una historia para ver lo que necesita, lo que habilita y el código que comparte. Esc para limpiar.</p>';return}
 const n=NODOS[id],e=estado(id),car=CAR.find(c=>c.id===n.c);
 const usa=MAPA.piezas.filter(p=>p.usan.includes(id)),aporta=MAPA.piezas.filter(p=>p.crea===id);
 const az=/^\d+$/.test(id)?` · <a href="${AZ}${id}" target="_blank" rel="noopener">Abrir en Azure DevOps</a>`:"";
 el.innerHTML=`<div class="mdh"><span class="idp">${id}</span><b>${esc(tit(id))}</b></div>
 <div class="mdg">
  <div><span class="ml">Carril</span>${esc(car.t)} · ${FAMTXT[FAM[n.c]]}</div>
  <div><span class="ml">Ola</span>${nivel[id]} de ${NOLAS}${CRIT.has(id)?' · <b>en la ruta crítica</b>':""}</div>
  <div><span class="ml">Estado</span>${e[0]}${pts(id)?` · ${pts(id)} pts`:""}</div>
  <div><span class="ml">Necesita</span>${lista(n.dep,"Nada: se puede empezar ya")}</div>
  <div><span class="ml">Habilita</span>${lista(hijos[id],"Ninguna historia")}</div>
  <div><span class="ml">Decisiones</span>${n.dec.length?n.dec.map(d=>`<span class="mdec"><i aria-hidden="true">!</i>${d}</span>`).join(" "):'<span class="muted">Ninguna</span>'}</div>
  <div class="w"><span class="ml">Reutiliza</span>${usa.length?usa.map(p=>`${esc(p.t)} (de <button class="mlink" data-go="${p.crea}">${p.crea}</button>)`).join("; "):'<span class="muted">Nada de otras historias</span>'}</div>
  <div class="w"><span class="ml">Aporta</span>${aporta.length?aporta.map(p=>`${esc(p.t)} → ${lista(p.usan,"")}`).join("; "):'<span class="muted">No crea piezas que otras reutilicen</span>'}</div>
  ${n.nota?`<div class="w"><span class="ml">Nota</span>${esc(n.nota)}</div>`:""}
 </div>
 <p class="small"><a href="${HURL}#h-${id}">Ver la historia refinada</a>${az}</p>`;
}
function seleccionar(id){fijo=id===fijo?null:id;piezaSel=null;document.querySelectorAll(".mpz button").forEach(b=>b.classList.remove("on"));detalle(fijo);aplicarFoco()}
document.getElementById("mgrid").addEventListener("mouseover",e=>{const b=e.target.closest(".mn");if(b&&!fijo){aplicarFoco(b.dataset.id);detalle(b.dataset.id)}});
document.getElementById("mgrid").addEventListener("mouseleave",()=>{if(!fijo){aplicarFoco();detalle(null)}});
document.getElementById("mgrid").addEventListener("focusin",e=>{const b=e.target.closest(".mn");if(b&&!fijo){aplicarFoco(b.dataset.id);detalle(b.dataset.id)}});
document.getElementById("mgrid").addEventListener("click",e=>{const b=e.target.closest(".mn");if(b)seleccionar(b.dataset.id)});
document.getElementById("mdet").addEventListener("click",e=>{const b=e.target.closest(".mlink");if(!b)return;fijo=null;seleccionar(b.dataset.go);const c=document.querySelector(`.mn[data-id="${b.dataset.go}"]`);if(c)c.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){fijo=null;piezaSel=null;document.querySelectorAll(".mpz button").forEach(b=>b.classList.remove("on"));detalle(null);aplicarFoco()}});
["tDep","tReu","tCrit"].forEach(i=>document.getElementById(i).onchange=dibujar);
document.getElementById("mpz").innerHTML=MAPA.piezas.map(p=>`<button data-p="${p.id}">${esc(p.t)} <span class="muted">· ${p.crea} → ${p.usan.length}</span></button>`).join("");
document.getElementById("mpz").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;piezaSel=piezaSel===b.dataset.p?null:b.dataset.p;fijo=null;detalle(null);document.querySelectorAll(".mpz button").forEach(x=>x.classList.toggle("on",x.dataset.p===piezaSel));if(piezaSel&&!document.getElementById("tReu").checked){document.getElementById("tReu").checked=true;dibujar()}else aplicarFoco()});
document.addEventListener("click",e=>{const a=e.target.closest("a.wi");if(a&&a.closest(".mn,.mlink"))e.preventDefault()},true);
addEventListener("resize",()=>{clearTimeout(window._rz);window._rz=setTimeout(dibujar,120)});

const maxPar=Math.max(...Array.from({length:NOLAS},(_,c)=>IDS.filter(i=>nivel[i]===c+1).length));
document.getElementById("kOlas").textContent=NOLAS;
document.getElementById("kPar").textContent=maxPar;
document.getElementById("kCrit").textContent=[...CRIT].reduce((a,i)=>a+pts(i),0);
document.getElementById("kPz").textContent=MAPA.piezas.length;

document.getElementById("tolas").innerHTML=Array.from({length:NOLAS},(_,k)=>{
 const c=k+1,ids=IDS.filter(i=>nivel[i]===c),car=new Set(ids.map(i=>NODOS[i].c)),decs=[...new Set(ids.flatMap(i=>NODOS[i].dec))];
 return `<tr><td><b>Ola ${c}</b></td><td>${ids.map(i=>`<span class="idp" title="${esc(tit(i))}">${i}</span>`).join(" ")}</td><td>${[...car].map(x=>esc(CAR.find(r=>r.id===x).t)).join(", ")}</td><td class="num">${ids.reduce((a,i)=>a+pts(i),0)}</td><td>${decs.length?decs.join(", "):'<span class="muted">—</span>'}</td></tr>`;
}).join("");
document.getElementById("tpz").innerHTML=MAPA.piezas.map(p=>`<tr><td>${esc(p.t)}</td><td><span class="idp">${p.crea}</span></td><td>${p.usan.map(u=>`<span class="idp">${u}</span>`).join(" ")}</td></tr>`).join("");
const porDec={};IDS.forEach(i=>NODOS[i].dec.forEach(d=>(porDec[d]=porDec[d]||[]).push(i)));
document.getElementById("tdec").innerHTML=Object.keys(porDec).sort((a,b)=>+a.split("-")[1]-+b.split("-")[1]).map(d=>`<tr><td><span class="mdec"><i aria-hidden="true">!</i>${d}</span></td><td>${porDec[d].map(i=>`<span class="idp">${i}</span>`).join(" ")}</td><td>${porDec[d].map(i=>NODOS[i].nota||"").filter(Boolean).map(esc).join(" ")||'<span class="muted">Bloquea los criterios que dependen de la respuesta</span>'}</td></tr>`).join("");
document.getElementById("mfuera").innerHTML=MAPA.fuera.map(f=>`<span class="idp">${f.id}</span> ${esc(f.t)} · <span class="muted">${esc(f.d)}</span>`).join("<br>");
render();detalle(null);
