const ROUTINE={
 lunes:{name:'EMPUJE · PECHO Y HOMBROS',nutrition:'Fuerza · objetivos según JC Nutrition',ex:[['Press de banca plano con barra',3,8,120],['Press inclinado mancuernas',3,10,120],['Elevaciones laterales',4,12,75],['Press militar máquina/Smith',2,10,120],['Tríceps cuerda',3,12,75],['Tríceps sobre cabeza',2,12,75]]},
 martes:{name:'TRACCIÓN · ESPALDA Y BÍCEPS',nutrition:'Fuerza · objetivos según JC Nutrition',ex:[['Jalón pronado abierto',3,10,120],['Remo con pecho apoyado',3,10,120],['Jalón brazos rectos',3,12,75],['Reverse peck-deck',3,15,75],['Curl inclinado',3,10,75],['Curl martillo',3,12,75],['Crunch en polea',3,15,75]]},
 miércoles:{name:'PIERNA A · CUÁDRICEPS',nutrition:'Fuerza · objetivos según JC Nutrition',ex:[['Prensa',3,10,120],['Hack squat',3,10,120],['Extensión cuádriceps',3,12,75],['Curl femoral sentado',3,12,90],['Gemelos en máquina',4,15,75]]},
 jueves:{name:'TORSO · EQUILIBRIO',nutrition:'Fuerza · objetivos según JC Nutrition',ex:[['Press plano mancuernas',3,10,120],['Jalón neutro/cerrado',3,10,120],['Remo con pecho apoyado',3,10,120],['Elevaciones laterales',3,15,75],['Curl bíceps',3,12,75],['Tríceps cuerda',3,12,75],['Flexión lateral en polea',3,12,75]]},
 viernes:{name:'PIERNA B · FEMORAL Y GLÚTEOS',nutrition:'Fuerza · objetivos según JC Nutrition',ex:[['Hip thrust',3,10,120],['Peso muerto rumano con mancuernas',3,10,120],['Curl femoral tumbado',3,12,90],['Extensión cuádriceps',2,15,75],['Gemelos sentado',3,15,75],['Elevación de rodillas en silla romana',3,12,75]]},
 sábado:{name:'DESCANSO / CARRERA OPCIONAL',nutrition:'Actividad suave opcional',ex:[]},
 domingo:{name:'DESCANSO / CARRERA OPCIONAL',nutrition:'Actividad suave opcional',ex:[]}
};
// Variantes de ejercicios: se conserva la clave histórica para no perder registros previos.
const EXERCISE_VARIANTS={
 'lunes|Elevaciones laterales':['Elevaciones laterales en polea unilateral','Elevaciones laterales con mancuernas'],
 'martes|Curl inclinado':['Curl inclinado con mancuernas','Curl unilateral en polea'],
 'jueves|Elevaciones laterales':['Elevaciones laterales con mancuernas','Elevaciones laterales en polea unilateral']
};
const VARIANT_KEY='jcTrainingExerciseVariantsV110';
function chosenVariant(day,name){const options=EXERCISE_VARIANTS[day+'|'+name];if(!options)return name;const saved=JSON.parse(localStorage.getItem(VARIANT_KEY)||'{}');return options.includes(saved[day+'|'+name])?saved[day+'|'+name]:options[0]}
function setChosenVariant(day,name,value){const options=EXERCISE_VARIANTS[day+'|'+name];if(!options||!options.includes(value))return;const saved=JSON.parse(localStorage.getItem(VARIANT_KEY)||'{}');saved[day+'|'+name]=value;localStorage.setItem(VARIANT_KEY,JSON.stringify(saved))}
const TECHNIQUE={
 'Peso muerto rumano con mancuernas':'Solo si tu médico o fisioterapeuta confirma que puedes volver a trabajar la bisagra de cadera con carga, dada tu lesión lumbar previa. Primero practica la bisagra sin peso. Usa mancuernas muy ligeras, pies a la anchura de caderas, rodillas ligeramente flexionadas y abdomen firme. Lleva caderas atrás, mantén espalda neutra y mancuernas cerca de las piernas. Baja solo hasta notar tensión de isquiotibiales sin perder la postura; no busques tocar el suelo. Vuelve extendiendo caderas sin arquear la espalda. 3 × 10, RIR 3 o más, 120 s. Si aparece dolor lumbar, dolor irradiado, hormigueo o debilidad, suspende y consulta. Si hay pádel o fatiga, puedes omitirlo. No progreses de carga hasta tolerarlo bien y revisarlo.',
 'Press inclinado mancuernas':'Banco con inclinación moderada. Escápulas estables, pies firmes y bajada controlada. Empuja sin perder la posición del hombro.',
 'Press de banca plano con barra':'Banco plano, pies firmes y escápulas estables. Baja la barra con control hacia la zona media-inferior del pecho, con antebrazos aproximadamente verticales; empuja sin rebotar ni perder el apoyo. Evita un arco lumbar exagerado. Haz 1–2 series de calentamiento, 3 series efectivas de 6–8 repeticiones con RIR 2 y 2–3 min de descanso. Usa topes de seguridad o un compañero; no busques máximos ni entrenes con dolor.',
 'Press convergente máquina':'Ajusta el asiento para empujar a la altura del pecho. Espalda apoyada, hombros bajos y recorrido controlado.',
 'Press militar máquina/Smith':'Tronco estable y abdomen firme. Empuja sin arquear en exceso la zona lumbar y baja con control.',
 'Elevaciones laterales':'Brazos ligeramente hacia delante. Lidera con los codos, no encojas hombros, sube hasta aprox. altura de hombros y baja en ~2 s sin balanceo.',
 'Aperturas peck-deck/polea':'Preferencia peck-deck. Espalda apoyada, codos ligeramente flexionados. Cierra pensando en juntar los bíceps, 1 s de contracción y sin forzar el estiramiento atrás.',
 'Tríceps polea':'Codos pegados al cuerpo y hombros estables. Extiende sin balancear el tronco y controla la vuelta.',
 'Tríceps sobre cabeza':'Codos orientados al frente y tronco estable. Busca recorrido cómodo sin arquear la zona lumbar.',
 'Jalón pronado abierto':'Pecho alto y hombros lejos de las orejas. Lleva los codos hacia abajo sin impulsarte con el tronco.',
 'Remo con pecho apoyado':'Pecho apoyado todo el tiempo. Inicia llevando los codos atrás y evita encoger los hombros.',
 'Jalón neutro/cerrado':'Torso estable. Lleva el agarre hacia la parte alta del pecho guiando con los codos.',
 'Jalón brazos rectos':'Codos casi fijos. Lleva la barra/cuerda hacia los muslos usando dorsales, sin convertirlo en un tríceps.',
 'Reverse peck-deck':'Pecho apoyado y hombros bajos. Abre con los codos sin arquear la espalda ni encoger trapecios.',
 'Curl inclinado':'Hombros atrás y brazos quietos. Flexiona el codo sin adelantarlo y baja controlado.',
 'Curl Scott':'Axilas apoyadas y brazo estable. No rebotes abajo; controla especialmente la bajada.',
 'Hack / prensa':'Apoyo completo de espalda y pelvis. Rodillas siguen la línea de los pies y usa un rango cómodo sin despegar la pelvis.',
 'Búlgara':'Paso suficientemente largo, pie delantero estable y tronco controlado. Baja sin perder alineación de rodilla.',
 'Extensión cuádriceps':'Alinea la rodilla con el eje de la máquina. Extiende con control y evita golpear el tope.',
 'Curl femoral':'SENTADO (preferente): ajusta el asiento y el rodillo cerca de los tobillos. Mantén espalda y pelvis apoyadas; flexiona las rodillas sin despegar las caderas y vuelve en 2–3 segundos hasta una extensión cómoda. TUMBADO (alternativa): alinea las rodillas con el eje de la máquina, mantén pelvis y abdomen apoyados, lleva los talones hacia los glúteos sin arquear la zona lumbar y desciende lentamente. En ambas variantes evita rebotes, usa RIR 1–2 y detente si aparece dolor lumbar.',
 'Hip thrust':'Barbilla ligeramente recogida, costillas controladas. Termina con glúteos sin hiperextender la zona lumbar.',
 'Gemelos':'Recorrido completo y controlado. Pausa arriba y deja bajar el talón sin rebotes.',
 'Rueda abdominal':'Glúteos y abdomen firmes. Avanza solo hasta donde puedas mantener la zona lumbar estable.',
 'Press plano mancuernas':'Escápulas estables, pies firmes y antebrazos controlados. Baja con control y empuja sin despegar hombros.',
 'Jalón':'Pecho alto y hombros bajos. Lleva los codos hacia abajo sin balancear el tronco.',
 'Press inclinado/convergente':'Espalda apoyada y hombros estables. Empuja siguiendo el recorrido de la máquina sin encoger hombros.',
 'Remo máquina/polea':'Torso estable. Lleva los codos atrás, pausa brevemente y controla la vuelta.',
 'Curl bíceps':'Codos estables junto al cuerpo. Evita balanceo y controla la fase de bajada.',
 'Prensa':'Espalda y pelvis apoyadas. Rodillas alineadas con los pies y recorrido cómodo sin despegar la pelvis.',
 'Curl martillo':'Muñecas neutras y codos quietos. Sube sin balancearte y baja controlado.',
 'Tríceps cuerda':'Codos fijos junto al cuerpo. Extiende y separa ligeramente la cuerda al final sin mover los hombros.',
 'Crunch en polea':'Arrodíllate ante una polea alta con cuerda. Mantén la cadera casi fija y flexiona suavemente el tronco acercando las costillas a la pelvis. Exhala al bajar, vuelve lentamente sin tirar con los brazos. Si molesta la espalda, reduce recorrido o cambia el ejercicio.',
 'Crunch abdominal en máquina':'Ajusta el asiento y el eje a tu altura. Acerca las costillas a la pelvis flexionando el tronco sin tirar con los brazos ni impulsarte. Exhala al contraer, vuelve controlado y usa una carga moderada. Evita si aparece dolor lumbar.',
 'Pallof press':'Coloca la polea a la altura del pecho. Ponte de lado a la máquina, pies separados y rodillas suaves. Sujeta el agarre con ambas manos frente al esternón. Aprieta abdomen y glúteos, extiende los brazos hacia delante sin permitir que el tronco gire hacia la polea. Mantén 1–2 segundos y regresa despacio. Haz 12 repeticiones por lado, cambia de lado y repite. No arquees la zona lumbar ni bloquees la respiración; usa poca carga al empezar.'
};
TECHNIQUE['Hack squat']='Espalda y pelvis apoyadas. Desciende solo hasta donde puedas mantener la posición lumbar y no aparezcan síntomas. Si molesta, sustituye por otra variante tolerable.';
TECHNIQUE['Curl femoral sentado']='Ajusta el asiento, mantén la pelvis apoyada y flexiona las rodillas sin impulsarte. Regresa controladamente.';
TECHNIQUE['Curl femoral tumbado']='Mantén pelvis y abdomen apoyados, sin arquear la zona lumbar. Flexiona las rodillas y vuelve lentamente.';
TECHNIQUE['Gemelos en máquina']='Apoya el antepié de forma estable; sube controlado, pausa arriba y baja sin rebotes.';
TECHNIQUE['Gemelos sentado']='Ajusta el apoyo sobre los muslos y realiza el recorrido de tobillo de forma controlada, sin rebotes.';
TECHNIQUE['Flexión lateral en polea']='De pie, de lado a una polea baja, sujeta el asa con la mano más próxima a la máquina. Inclina lateralmente el tronco con recorrido pequeño y controlado, sin girarlo. Haz 12 repeticiones por lado; si provoca molestias lumbares, suspende.';
TECHNIQUE['Elevación de rodillas en silla romana']='Antebrazos apoyados y tronco estable. Sube las rodillas y realiza una pequeña retroversión de pelvis al final sin balanceo. Si aparecen molestias lumbares, reduce el recorrido o sustituye el ejercicio.';
TECHNIQUE['Elevaciones laterales en polea unilateral']='Polea baja con asa individual. Codo ligeramente flexionado, brazo en plano escapular, eleva sin encoger el hombro y controla el descenso. Mantén el tronco estable.';
TECHNIQUE['Elevaciones laterales con mancuernas']=TECHNIQUE['Elevaciones laterales'];
TECHNIQUE['Curl inclinado con mancuernas']=TECHNIQUE['Curl inclinado'];
TECHNIQUE['Curl unilateral en polea']='Coloca la polea baja, mantén el codo estable y flexiona sin balancear el tronco. Desciende lentamente; ajusta la posición para un recorrido cómodo.';
const CUSTOM_KEY='jcTrainingCustomExercisesV1';
const ONEOFF_KEY='jcTrainingOneOffExercisesV1';
const CATALOG_KEY='jcTrainingCustomCatalogV1';
const loadCustom=()=>JSON.parse(localStorage.getItem(CUSTOM_KEY)||'{}');
const loadOneOff=()=>JSON.parse(localStorage.getItem(ONEOFF_KEY)||'{}');
const loadCatalog=()=>JSON.parse(localStorage.getItem(CATALOG_KEY)||'{}');
const safeText=x=>String(x??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
// V1.11: planes editables. Los datos históricos permanecen en sus claves originales.
const PLAN_KEY='jcTrainingWeeklyPlansV111';
const PLAN_ONCE_KEY='jcTrainingOneWeekPlansV111';
const planLoad=(key)=>JSON.parse(localStorage.getItem(key)||'{}');
function planFor(day,date=iso()){
 const once=planLoad(PLAN_ONCE_KEY);if(Object.prototype.hasOwnProperty.call(once?.[date]||{},day))return once[date][day];
 return planLoad(PLAN_KEY)[day]||null;
}
// V1.16: actualiza únicamente la prescripción anterior exacta, sin tocar pesos ni historial.
const RDL='Peso muerto rumano con mancuernas';
function migrateFridayV116(){
 const flag='jcTrainingFridayV116';
 if(localStorage.getItem(flag))return;
 const today=iso(),weekly=planLoad(PLAN_KEY),once=planLoad(PLAN_ONCE_KEY);
 const replace=arr=>{
  if(!Array.isArray(arr)||arr.some(e=>e[0]===RDL))return false;
  const i=arr.findIndex(e=>e[0]==='Prensa'&&Number(e[1])===3&&Number(e[2])===12&&Number(e[3])===120);
  if(i<0)return false;
  arr[i]=[RDL,3,10,120];return true;
 };
 // Si ya se empezó el viernes de hoy, conserva su sesión y su plan.
 if(days[new Date().getDay()]==='viernes'&&Object.keys(load()?.[today]?.ex||{}).length&&!once[today]?.viernes){
  once[today]??={};
  once[today].viernes=weekly.viernes?weekly.viernes.map(e=>e.slice()):legacyExercises('viernes',today).map(e=>e[0]===RDL?['Prensa',3,12,120]:e);
 }
 if(replace(weekly.viernes))localStorage.setItem(PLAN_KEY,JSON.stringify(weekly));
 for(const [date,plans] of Object.entries(once)){
  if(date>=today&&!Object.keys(load()?.[date]?.ex||{}).length)replace(plans.viernes);
 }
 if(Object.keys(once).length)localStorage.setItem(PLAN_ONCE_KEY,JSON.stringify(once));
 localStorage.setItem(flag,'1');
}
function legacyExercises(day,date){const out=[...ROUTINE[day].ex.map(e=>e.slice())];
 [...(loadCustom()[day]||[]),...(loadOneOff()?.[date]?.[day]||[])].forEach(e=>{if(!out.some(x=>x[0]===e[0]))out.push(e.slice())});return out;}
function allExercises(day,date=iso()){const plan=planFor(day,date);return plan?plan.map(e=>e.slice()):legacyExercises(day,date)}
function persistPlan(day,date,exercises,scope){
 const key=scope==='once'?PLAN_ONCE_KEY:PLAN_KEY,data=planLoad(key);
 if(scope==='once'){data[date]??={};data[date][day]=exercises.map(e=>e.slice())}
 else data[day]=exercises.map(e=>e.slice());
 localStorage.setItem(key,JSON.stringify(data));
}
function clearPlan(day,date,scope){const key=scope==='once'?PLAN_ONCE_KEY:PLAN_KEY,data=planLoad(key);if(scope==='once'){if(data[date])delete data[date][day]}else delete data[day];localStorage.setItem(key,JSON.stringify(data))}
function addExercise(day,e,scope,date=iso(),tech=''){
 if(allExercises(day,date).some(x=>x[0].toLowerCase()===e[0].toLowerCase()))return false;
 const key=scope==='once'?ONEOFF_KEY:CUSTOM_KEY;
 const data=JSON.parse(localStorage.getItem(key)||'{}');
 if(scope==='once'){data[date]??={};data[date][day]??=[];data[date][day].push(e)}
 else {data[day]??=[];data[day].push(e)}
 localStorage.setItem(key,JSON.stringify(data));
 if(tech.trim()){const cat=loadCatalog();cat[e[0]]=tech.trim();localStorage.setItem(CATALOG_KEY,JSON.stringify(cat))}
 return true;
}
function removeExercise(day,name,scope,date=iso()){
 const key=scope==='once'?ONEOFF_KEY:CUSTOM_KEY;
 const data=JSON.parse(localStorage.getItem(key)||'{}');
 const arr=scope==='once'?data?.[date]?.[day]:data?.[day];
 if(!arr)return;
 const ix=arr.findIndex(e=>e[0]===name);if(ix<0)return;
 arr.splice(ix,1);localStorage.setItem(key,JSON.stringify(data));
}
function weekDate(day){const today=new Date(),current=(today.getDay()+6)%7,target=(days.indexOf(day)+6)%7;today.setDate(today.getDate()+target-current);today.setMinutes(today.getMinutes()-today.getTimezoneOffset());return today.toISOString().slice(0,10)}
const NOTES_KEY='jcTrainingExerciseNotesV1';
const ORDER_KEY='jcTrainingSessionOrderV1';
const REST_KEY='jcTrainingExerciseRestV1';
const days=['domingo','lunes','martes','miércoles','jueves','viernes','sábado'];
let view='today',selected=days[new Date().getDay()];
const HISTORY_KEY='jcTrainingHistoryV1';
const load=()=>JSON.parse(localStorage.getItem(HISTORY_KEY)||'{}');
const save=x=>localStorage.setItem(HISTORY_KEY,JSON.stringify(x));
// V1.12: cargas previstas por serie, independientes del historial realizado.
const PLANNED_WEIGHT_KEY='jcTrainingPlannedWeightsV112';
const loadPlannedWeights=()=>JSON.parse(localStorage.getItem(PLANNED_WEIGHT_KEY)||'{}');
function plannedWeights(day,name,sets){
 const saved=loadPlannedWeights()?.[day]?.[name];
 if(Array.isArray(saved))return Array.from({length:sets},(_,i)=>saved[i]??'');
 const last=lastFor(name);return weightArray(last?.[1],sets);
}
function savePlannedWeights(day,name,weights){const all=loadPlannedWeights();all[day]??={};all[day][name]=weights;localStorage.setItem(PLANNED_WEIGHT_KEY,JSON.stringify(all))}

const loadNotes=()=>JSON.parse(localStorage.getItem(NOTES_KEY)||'{}');
const saveNote=(name,text)=>{const n=loadNotes();n[name]=text;localStorage.setItem(NOTES_KEY,JSON.stringify(n))};
const loadOrders=()=>JSON.parse(localStorage.getItem(ORDER_KEY)||'{}');
function orderedExercises(day,date){const base=allExercises(day,date),orders=loadOrders(),names=planFor(day,date)?null:orders?.[date]?.[day];if(!Array.isArray(names))return base.slice();const map=new Map(base.map(e=>[e[0],e]));const out=names.map(n=>map.get(n)).filter(Boolean);base.forEach(e=>{if(!out.some(x=>x[0]===e[0]))out.push(e)});return out}
function saveOrder(day,date,exs){const o=loadOrders();if(!o[date])o[date]={};o[date][day]=exs.map(e=>e[0]);localStorage.setItem(ORDER_KEY,JSON.stringify(o))}
const loadRests=()=>JSON.parse(localStorage.getItem(REST_KEY)||'{}');
function restFor(name,def){const r=Number(loadRests()[name]);return Number.isFinite(r)&&r>=30?r:def}
function saveRest(name,sec){const r=loadRests();r[name]=sec;localStorage.setItem(REST_KEY,JSON.stringify(r))}

const iso=()=>{const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());return d.toISOString().slice(0,10)};
function allFor(name){const h=load(),all=[];Object.entries(h).forEach(([d,s])=>Object.entries(s.ex||{}).forEach(([n,v])=>{if(n===name&&v.completed)all.push([d,v])}));all.sort((a,b)=>a[0].localeCompare(b[0]));return all}
function lastFor(name){const a=allFor(name);return a.length?a[a.length-1]:null}
function weightArray(v,sets){if(Array.isArray(v?.weights))return Array.from({length:sets},(_,i)=>v.weights[i]??v.weights[0]??'');const old=v?.weight??'';return Array(sets).fill(old)}
function displayWeights(v){const w=(v.weights||[]).filter(x=>String(x).trim()!=='');if(!w.length&&v.weight)return `${v.weight}`;if(!w.length)return'-';return w.every(x=>String(x)===String(w[0]))?`${w[0]}`:w.join('/')}
function topWeight(v){const w=(v.weights||[]).map(Number).filter(Number.isFinite);if(w.length)return Math.max(...w);const x=Number(v.weight);return Number.isFinite(x)?x:0}
const COMPOUNDS=new Set(['Press de banca plano con barra','Press inclinado mancuernas','Press convergente máquina','Press militar máquina/Smith','Jalón pronado abierto','Remo con pecho apoyado','Jalón neutro/cerrado','Hack / prensa','Búlgara','Hip thrust','Press plano mancuernas','Jalón','Press inclinado/convergente','Remo máquina/polea','Prensa','Hack squat']);
const ABS=new Set(['Crunch en polea','Crunch abdominal en máquina','Pallof press','Rueda abdominal','Flexión lateral en polea','Elevación de rodillas en silla romana']);
function suggestedRir(name){
 if(name===RDL)return '3+';
 const custom=planLoad('jcTrainingSuggestedRirV1')[name];
 if(custom)return String(custom);
 return COMPOUNDS.has(name)?'2':ABS.has(name)?'1–2':Object.hasOwn(TECHNIQUE,name)?'1':'1–2';
}
function repRange(reps){const n=Number(reps);return [Math.max(1,n-(n>=15?3:2)),n]}
function advice(ex,last,currentVariant){
 const [name,sets,reps]=ex,[lo,hi]=repRange(reps),rir=suggestedRir(name);
 if(name===RDL)return 'Introducción conservadora: carga muy ligera, RIR 3 o más. No aumentes la carga hasta tolerar bien el movimiento y revisarlo. Si molesta la zona lumbar o aparecen síntomas en la pierna, suspende.';
 if(last&&currentVariant&&currentVariant!==name&&last[1].variantName!==currentVariant)last=null;
 const threshold=Number(rir.match(/\d+/)?.[0]||1);
 if(!last)return 'Primera sesión: elige una carga que permita '+lo+'–'+hi+' repeticiones con RIR '+rir+'. Objetivo: '+hi+' en cada serie.';
 const v=last[1],recorded=String(v.rir??'').trim(),r=Number(recorded);
 const ok=recorded!==''&&Number.isFinite(r)&&r>=threshold&&(v.reps||[]).length>=sets&&(v.reps||[]).every(x=>Number(x)>=hi);
 if(ok)return '✓ Si todas las series fueron técnicamente buenas y sin dolor, prueba el menor incremento de carga; vuelve al rango '+lo+'–'+hi+' con RIR '+rir+'.';
 if(recorded!==''&&Number.isFinite(r)&&r<threshold)return '→ No subas la carga. Recupera el RIR '+rir+'; reduce el peso si lo necesitas.';
 return '→ Mantén la carga y suma repeticiones hasta '+hi+' en todas las series con RIR '+rir+'.';
}
function progressionGuide(){return "<details class='tech'><summary>📈 Regla de progresión y descarga</summary><p>Compuestos: RIR 2. Aislamientos: RIR 1. Abdomen: RIR 1–2. Rumano: RIR 3 o más al introducirlo y sin subir carga hasta revisar tolerancia. RIR = repeticiones que aún podrías hacer con buena técnica.</p><p>Doble progresión: primero completa todas las series en el extremo superior del rango (6–8, 8–10, 10–12 o 12–15, según objetivo). Después prueba el menor incremento disponible y vuelve a la parte baja del rango, manteniendo técnica y RIR. No se cambia ningún peso automáticamente.</p><p>Cada 6–8 semanas valora recuperación, rendimiento, sueño y molestias. Si hay fatiga acumulada, reduce durante una semana las series y cargas según tolerancia; no es obligatorio descargar por calendario.</p></details>"}
let timerInt=null;
let activeTimer=null;
function timerText(t){return `${Math.floor(Math.max(0,t)/60)}:${String(Math.max(0,t)%60).padStart(2,'0')}`}
function timerDraw(){if(!activeTimer)return;const el=document.getElementById(activeTimer.id);if(el)el.textContent=`⏱ ${timerText(activeTimer.remaining)} · descansado ${timerText(activeTimer.elapsed)}`;const p=document.querySelector(`[data-tpause=\"${activeTimer.i}\"]`);if(p)p.textContent=activeTimer.paused?'▶ Reanudar':'⏸ Pausa'}
function storeRestElapsed(){if(!activeTimer||activeTimer.saved)return;const {date,day,name,setIndex,elapsed}=activeTimer;if(date&&name&&Number.isInteger(setIndex)){const e=allExercises(day,date).find(x=>x[0]===name);if(e){const st=exerciseState(date,day,name,e[1],e[2]);st.rests=Array.isArray(st.rests)?st.rests:Array(e[1]).fill(null);st.rests[setIndex]=elapsed;storeExercise(date,day,name,st)}}activeTimer.saved=true}
function stopTimer(label=''){if(activeTimer){storeRestElapsed();const el=document.getElementById(activeTimer.id);if(el&&label)el.textContent=label}clearInterval(timerInt);timerInt=null;activeTimer=null}
function startTimer(sec,id,i,date,day,name,setIndex){stopTimer();activeTimer={remaining:sec,elapsed:0,paused:false,id,i,date,day,name,setIndex,saved:false};timerDraw();timerInt=setInterval(()=>{if(!activeTimer||activeTimer.paused)return;activeTimer.remaining--;activeTimer.elapsed++;timerDraw();if(activeTimer.remaining<=0){const el=document.getElementById(activeTimer.id);storeRestElapsed();clearInterval(timerInt);timerInt=null;if(el)el.textContent=`✓ Descanso terminado · ${timerText(activeTimer.elapsed)}`;navigator.vibrate?.(250);activeTimer=null}},1000)}
function adjustTimer(delta){if(!activeTimer)return;activeTimer.remaining=Math.max(0,activeTimer.remaining+delta);timerDraw();if(activeTimer.remaining===0)stopTimer('✓ Listo para la siguiente serie')}
function togglePause(){if(!activeTimer)return;activeTimer.paused=!activeTimer.paused;timerDraw()}
function exerciseState(date,day,name,sets,target){const h=load(),saved=h?.[date]?.ex?.[name];if(saved){sets=Math.max(sets,Number(saved.extraSets||0)+sets);return {...saved,weights:weightArray(saved,sets),reps:Array.from({length:sets},(_,i)=>saved.reps?.[i]??target),done:Array.from({length:sets},(_,i)=>!!saved.done?.[i]),rests:Array.from({length:sets},(_,i)=>saved.rests?.[i]??null)};}const last=lastFor(name);return {weights:plannedWeights(day,name,sets),reps:Array(sets).fill(target),done:Array(sets).fill(false),rests:Array(sets).fill(null),rir:'',completed:false}}
function storeExercise(date,day,name,state){const h=load();if(!h[date])h[date]={day,ex:{}};h[date].day=day;h[date].ex[name]=state;save(h)}
function sessionProgress(day,date){const exs=allExercises(day,date),h=load(),s=h?.[date]?.ex||{};const done=exs.filter(e=>s[e[0]]?.completed).length;return {done,total:exs.length}}
function renderToday(day=selected){selected=day;const r=ROUTINE[day],date=iso(),exs=orderedExercises(day,date),prog=sessionProgress(day,date);setTitle('Hoy');let html=`<section class='hero'><div class='eyebrow'>${day.toUpperCase()}</div><h2>${r.name}</h2><p>${r.nutrition}</p><div class='sessionbar'><span>${prog.done}/${prog.total} ejercicios guardados</span><i style='width:${prog.total?Math.round(prog.done/prog.total*100):0}%'></i></div></section>`;
 if(!exs.length){html+=`<div class='card'><b>Día de descanso.</b><p class='muted'>Recuperación, paseo o LISS suave si corresponde.</p></div>`}
 const notes=loadNotes();
 html+=progressionGuide();
 exs.forEach((e,i)=>{const [name,baseSets,reps,baseRest]=e,sets=baseSets+Math.max(0,Number(load()?.[date]?.ex?.[name]?.extraSets||0)),rest=restFor(name,baseRest),last=lastFor(name),cur=exerciseState(date,day,name,sets,reps),displayName=chosenVariant(day,name),tech=TECHNIQUE[displayName]||TECHNIQUE[name]||loadCatalog()[name]||'Prioriza técnica estable, recorrido cómodo y control de la fase de bajada.';html+=`<div class='exercise ${cur.completed?'completed':''}' data-ex='${i}'><div class='exhead'><div><h3>${safeText(displayName)}</h3><div class='target'>Objetivo · ${sets} × ${reps}${['Flexión lateral en polea'].includes(name)?' por lado':''} · RIR ${safeText(suggestedRir(name))}</div></div>${cur.completed?'<span class="badge">HECHO</span>':''}</div>${EXERCISE_VARIANTS[day+'|'+name]?`<div class='variantbox'><label for='exerciseVariant${i}'>Variante del ejercicio</label><select id='exerciseVariant${i}' data-exvariant='${i}'>${EXERCISE_VARIANTS[day+'|'+name].map(v=>`<option value='${safeText(v)}' ${v===displayName?'selected':''}>${safeText(v)}</option>`).join('')}</select><small class='muted'>Se mantiene el registro histórico de este ejercicio. Elige la variante que usarás hoy.</small></div>`:''}${name==='Curl femoral'?`<div class='variantbox'><label for='femoralVariant${i}'>Variante de hoy</label><select id='femoralVariant${i}' data-femoral='${i}'><option value='sentado' ${cur.variant!=='tumbado'?'selected':''}>Sentado (preferente)</option><option value='tumbado' ${cur.variant==='tumbado'?'selected':''}>Tumbado</option></select><small class='muted'>Se guarda con la sesión. Consulta «💡 Técnica» para ambas variantes.</small></div>`:''}<div class='restline'><span class='muted'>Descanso habitual ${Math.floor(rest/60)}:${String(rest%60).padStart(2,'0')}</span><button class='tinyrest' data-restedit='${i}'>⚙️ Cambiar</button></div><div class='movebar'><button data-moveup='${i}' ${i===0?'disabled':''}>↑ Antes</button><button data-movedown='${i}' ${i===exs.length-1?'disabled':''}>↓ Después</button><button data-movelast='${i}' ${i===exs.length-1?'disabled':''}>↧ Al final</button></div><details class='tech'><summary>💡 Técnica</summary><p>${safeText(tech)}</p></details><div class='notesbox'><label>📝 Mis notas <span>se guardan para próximas semanas</span></label><textarea data-note='${i}' placeholder='Ej.: asiento 4, agarre neutro, 12 kg demasiado...'>${(notes[name]||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}</textarea></div>${last?`<div class='hist'>Anterior: <b>${displayWeights(last[1])} kg</b> · ${(last[1].reps||[]).join('/')||'-'} · RIR ${last[1].rir||'-'}</div>`:''}<div class='series'><div class='serieslabels'><span>Serie</span><span>Peso kg</span><span>Reps</span><span></span></div>${Array.from({length:sets},(_,ss)=>`<div class='seriesrow ${cur.done[ss]?'seriesdone':''}'><b>S${ss+1}</b><input class='seriesinput' inputmode='decimal' data-weight='${i}:${ss}' value='${cur.weights[ss]??''}' placeholder='kg'><input class='seriesinput' inputmode='numeric' data-rep='${i}:${ss}' value='${cur.reps[ss]}'><button data-setdone='${i}:${ss}' class='setbtn'>${cur.done[ss]?'✓':'Hecha'}</button></div>`).join('')}<div class='seriesactions'><button class='secondary' data-addset='${i}'>＋ Añadir serie</button><button class='secondary' data-removeset='${i}' ${sets<=baseSets?'disabled':''}>− Quitar última serie</button></div></div><div class='row finishrow'><label>RIR final <input inputmode='numeric' data-rir='${i}' value='${cur.rir}' placeholder='${safeText(suggestedRir(name))}'></label><button data-timer='${i}' class='secondary'>⏱ Iniciar descanso</button></div><div class='timerpanel'><span class='timer' id='timer${i}'>Descanso preparado: ${Math.floor(rest/60)}:${String(rest%60).padStart(2,'0')}</span><div class='timercontrols'><button data-tminus='${i}'>−30 s</button><button data-tpause='${i}'>⏸ Pausa</button><button data-tplus='${i}'>+30 s</button><button data-tnext='${i}' class='nextset'>▶ Siguiente serie</button></div></div><button data-saveex='${i}' class='primary wide'>Guardar ejercicio</button><div class='advice'>${advice(e,last,displayName)}</div></div>`});html+=cardioPanel(day,'today',date);document.getElementById('app').innerHTML=html;bind(day,date,exs);cardioBind(day,'today',date)}
function bind(day,date,exs=orderedExercises(day,date)){function getState(i){const e=exs[i];return exerciseState(date,day,e[0],e[1],e[2])}function put(i,st){st.variantName=chosenVariant(day,exs[i][0]);storeExercise(date,day,exs[i][0],st)}
 document.querySelectorAll('[data-exvariant]').forEach(x=>x.onchange=()=>{const i=Number(x.dataset.exvariant),name=exs[i][0];setChosenVariant(day,name,x.value);const st=getState(i);st.variantName=x.value;put(i,st);renderToday(day)});
 document.querySelectorAll('[data-femoral]').forEach(x=>x.onchange=()=>{const i=Number(x.dataset.femoral),st=getState(i);st.variant=x.value;put(i,st)});
 document.querySelectorAll('[data-addset]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.addset),st=getState(i);if(st.weights.length>=20){alert('Máximo 20 series por ejercicio.');return}st.extraSets=Number(st.extraSets||0)+1;st.weights.push(st.weights.at(-1)??'');st.reps.push(exs[i][2]);st.done.push(false);st.rests.push(null);st.completed=false;put(i,st);renderToday(day)});
 document.querySelectorAll('[data-removeset]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.removeset),st=getState(i);if(!st.extraSets)return;const n=st.weights.length-1;if(st.done[n]&&!confirm('La última serie está marcada como hecha. ¿Quieres quitarla de esta sesión?'))return;st.extraSets--;st.weights.pop();st.reps.pop();st.done.pop();st.rests.pop();st.completed=false;put(i,st);renderToday(day)});
 document.querySelectorAll('[data-weight]').forEach(x=>x.onchange=()=>{const [i,s]=x.dataset.weight.split(':').map(Number),st=getState(i);st.weights[s]=x.value;if(s===0){for(let j=1;j<st.weights.length;j++){if(!String(st.weights[j]??'').trim()){st.weights[j]=x.value;const other=document.querySelector(`[data-weight=\"${i}:${j}\"]`);if(other)other.value=x.value}}}put(i,st)});
 document.querySelectorAll('[data-rir]').forEach(x=>x.onchange=()=>{const i=Number(x.dataset.rir),st=getState(i);st.rir=x.value;put(i,st)});
 document.querySelectorAll('[data-rep]').forEach(x=>x.onchange=()=>{const [i,s]=x.dataset.rep.split(':').map(Number),st=getState(i);st.reps[s]=x.value;put(i,st)});
 document.querySelectorAll('[data-setdone]').forEach(x=>x.onclick=()=>{const [i,s]=x.dataset.setdone.split(':').map(Number),e=exs[i],st=getState(i);if(!String(st.weights[s]??'').trim()){alert('Introduce el peso de esta serie.');return}st.done[s]=!st.done[s];if(st.done[s]&&!st.reps[s])st.reps[s]=e[2];put(i,st);x.textContent=st.done[s]?'✓':'Hecha';x.closest('.seriesrow')?.classList.toggle('seriesdone',st.done[s]);if(st.done[s])startTimer(restFor(e[0],e[3]),`timer${i}`,i,date,day,e[0],s)});
 document.querySelectorAll('[data-timer]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.timer),e=exs[i];startTimer(restFor(e[0],e[3]),`timer${i}`,i,date,day,e[0],-1)});
 document.querySelectorAll('[data-tminus]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.tminus);if(activeTimer?.i!==i){const e=exs[i];startTimer(restFor(e[0],e[3]),`timer${i}`,i,date,day,e[0],-1)}adjustTimer(-30)});
 document.querySelectorAll('[data-tplus]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.tplus);if(activeTimer?.i!==i){const e=exs[i];startTimer(restFor(e[0],e[3]),`timer${i}`,i,date,day,e[0],-1)}adjustTimer(30)});
 document.querySelectorAll('[data-tpause]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.tpause);if(activeTimer?.i===i)togglePause()});
 document.querySelectorAll('[data-tnext]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.tnext);if(activeTimer?.i===i)stopTimer('▶ Descanso finalizado antes · listo para la siguiente serie')});
 document.querySelectorAll('[data-restedit]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.restedit),e=exs[i],cur=restFor(e[0],e[3]);const v=prompt('Descanso habitual en segundos (mínimo 30)',String(cur));if(v===null)return;const n=Math.round(Number(v));if(!Number.isFinite(n)||n<30){alert('Introduce al menos 30 segundos.');return}saveRest(e[0],n);renderToday(day)});
 document.querySelectorAll('[data-saveex]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.saveex),e=exs[i],st=getState(i);if(st.weights.some(v=>!String(v??'').trim())){alert('Introduce el peso de todas las series.');return}if(st.reps.some(v=>!String(v??'').trim())){alert('Completa las repeticiones de todas las series.');return}if(!String(st.rir).trim()){alert('Introduce el RIR final.');return}st.completed=true;st.done=Array(st.weights.length).fill(true);put(i,st);renderToday(day)});
 document.querySelectorAll('[data-note]').forEach(x=>{x.oninput=()=>{const i=Number(x.dataset.note);saveNote(exs[i][0],x.value)}});
 const move=(i,to)=>{const arr=exs.slice(),item=arr.splice(i,1)[0];arr.splice(to,0,item);if(planFor(day,date))persistPlan(day,date,arr,'always');else saveOrder(day,date,arr);renderToday(day)};
 document.querySelectorAll('[data-moveup]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.moveup);if(i>0)move(i,i-1)});
 document.querySelectorAll('[data-movedown]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.movedown);if(i<exs.length-1)move(i,i+1)});
 document.querySelectorAll('[data-movelast]').forEach(x=>x.onclick=()=>{const i=Number(x.dataset.movelast);if(i<exs.length-1)move(i,exs.length-1)});
}
// Cardio opcional: listas compatibles con los registros individuales V1.14.
const CARDIO_KEY='jcTrainingCardioPlanV114', CARDIO_LOG='jcTrainingCardioLogV114';
const CARDIO_TYPES=['Cinta – caminar','Cinta – correr','Elíptica','Remo','Bicicleta estática','Escaladora','Caminar al aire libre','Carrera exterior','Pádel','Bicicleta / MTB','Natación','Otro cardio'];
function cardioRead(key){try{return JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{return {}}}
function cardioList(key,id){const x=cardioRead(key)[id];return Array.isArray(x)?x:x?[x]:[]}
function cardioWrite(key,id,list){const x=cardioRead(key);if(list.length)x[id]=list;else delete x[id];localStorage.setItem(key,JSON.stringify(x))}
function cardioClock(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
let cardioTicker=null;
function cardioStopClock(){clearInterval(cardioTicker);cardioTicker=null}
function cardioPanel(day,mode,date){const week=mode==='week',plans=cardioList(CARDIO_KEY,day),logs=cardioList(CARDIO_LOG,date+'|'+day),list=week?plans:logs;
return `<section class="card cardio-block"><div class="section-title"><h2>Cardio · opcional</h2><span>Siempre al final</span></div>${!week&&plans.length?`<p class="muted">Previsto: ${plans.map(x=>safeText(x.type)+' · '+x.minutes+' min').join(' / ')}</p>`:''}${list.map((x,i)=>`<div class="weekex"><b>${safeText(x.type)}</b><div class="weekcompact">${safeText(x.minutes)} min${x.distance?' · '+safeText(x.distance)+' km':''}${x.hr?' · '+safeText(x.hr)+' ppm':''}</div>${x.notes?`<div class="weeknote">${safeText(x.notes)}</div>`:''}<button class="secondary" data-cardioedit="${i}">Editar</button> <button class="secondary" data-cardiodel="${i}">Quitar</button></div>`).join('')}<button id="cardioAdd" class="secondary wide">＋ Añadir cardio</button><div id="cardioEditor"></div></section>`}
function cardioBind(day,mode,date){cardioStopClock();const week=mode==='week',key=week?CARDIO_KEY:CARDIO_LOG,id=week?day:date+'|'+day,list=cardioList(key,id),plans=cardioList(CARDIO_KEY,day);const refresh=()=>week?renderDayPreview():renderToday(day);
function edit(i){cardioStopClock();const x=list[i]||{},types=[...new Set([...CARDIO_TYPES,...(x.type?[x.type]:[])])];const panel=document.getElementById('cardioEditor');panel.innerHTML=`<form id="cardioForm" class="addform"><label>Actividad<select id="cardioType">${types.map(t=>`<option ${t===x.type?'selected':''}>${safeText(t)}</option>`).join('')}</select></label>${!week&&plans.length?`<label>Usar actividad prevista<select id="cardioPreset"><option value="">Elegir…</option>${plans.map((p,j)=>`<option value="${j}">${safeText(p.type)} · ${p.minutes} min</option>`).join('')}</select></label>`:''}<label>Minutos ${week?'previstos':'realizados'}<input id="cardioMinutes" type="number" min="0.1" max="600" step="0.1" required value="${safeText(x.minutes??(week?20:''))}"></label>${week?'':`<div class="cardio-clock" id="cardioClock">0:00</div><div class="row"><button type="button" id="cardioStart">Iniciar</button><button type="button" id="cardioPause">Pausar</button><button type="button" id="cardioReset">Reiniciar</button></div><label>Distancia (km)<input id="cardioDistance" type="number" min="0" step="0.01" value="${safeText(x.distance??'')}"></label><label>Pulso medio<input id="cardioHR" type="number" min="0" max="250" value="${safeText(x.hr??'')}"></label>`}<label>Notas (velocidad, inclinación, resistencia…)<textarea id="cardioNotes">${safeText(x.notes||'')}</textarea></label><button class="primary wide" type="submit">Guardar cardio</button><button type="button" id="cardioCancel" class="secondary wide">Cancelar</button></form>`;
const get=n=>document.getElementById(n),mins=get('cardioMinutes');let elapsed=Math.round(Number(mins.value||0)*60),started=0;const draw=()=>{if(get('cardioClock'))get('cardioClock').textContent=cardioClock(elapsed)};const tick=()=>{if(!get('cardioClock')){cardioStopClock();return}elapsed=Math.round((Date.now()-started)/1000);mins.value=(elapsed/60).toFixed(1);draw()};if(!week){draw();get('cardioStart').onclick=()=>{if(cardioTicker)return;started=Date.now()-elapsed*1000;cardioTicker=setInterval(tick,250)};get('cardioPause').onclick=()=>{if(cardioTicker)tick();cardioStopClock()};get('cardioReset').onclick=()=>{cardioStopClock();elapsed=0;mins.value='';draw()};mins.oninput=()=>{cardioStopClock();elapsed=Math.round(Number(mins.value||0)*60);draw()};if(get('cardioPreset'))get('cardioPreset').onchange=e=>{if(e.target.value==='')return;const p=plans[Number(e.target.value)];if(!types.includes(p.type))get('cardioType').add(new Option(p.type,p.type));get('cardioType').value=p.type;get('cardioNotes').value=p.notes||'';}}get('cardioCancel').onclick=()=>{cardioStopClock();panel.innerHTML=''};get('cardioForm').onsubmit=e=>{e.preventDefault();cardioStopClock();const minutes=Number(mins.value);if(!Number.isFinite(minutes)||minutes<=0||minutes>600)return;const obj={type:get('cardioType').value,minutes,notes:get('cardioNotes').value};if(!week){obj.distance=get('cardioDistance').value;obj.hr=get('cardioHR').value}const next=list.slice();if(i<0)next.push(obj);else next[i]=obj;cardioWrite(key,id,next);refresh()};}
document.getElementById('cardioAdd').onclick=()=>edit(-1);document.querySelectorAll('[data-cardioedit]').forEach(b=>b.onclick=()=>edit(Number(b.dataset.cardioedit)));document.querySelectorAll('[data-cardiodel]').forEach(b=>b.onclick=()=>{if(confirm('¿Quitar esta actividad?')){cardioWrite(key,id,list.filter((_,i)=>i!==Number(b.dataset.cardiodel)));refresh()}})}
function renderWeek(){setTitle('Semana');document.getElementById('app').innerHTML=`<div class='card'><div class='section-title'><h2>Semana</h2><span>elige día</span></div><div class='daygrid'>${Object.entries(ROUTINE).map(([d,r])=>`<button class='daybtn ${d===selected?'active':''}' data-day='${d}'>${d}: ${r.name}</button>`).join('')}</div></div><div id='day'></div>`;document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{selected=b.dataset.day;renderWeek()});renderDayPreview()}
function renderDayPreview(){
 const r=ROUTINE[selected],el=document.getElementById('day'),date=weekDate(selected),exs=allExercises(selected,date);
 const notes=loadNotes();
 el.innerHTML=`<div class='card'><div class='section-title'><h2>${r.name}</h2><span>${r.nutrition}</span></div>
 ${progressionGuide()}
 <p class='muted weekhint'>Prepara aquí tu rutina. Los cambios permanentes se aplican a las próximas semanas; los puntuales solo a esta fecha.</p>
 ${exs.map((e,i)=>{const prev=lastFor(e[0]),previous=prev?weightArray(prev[1],e[1]):[],planned=plannedWeights(selected,e[0],e[1]);const compact=Array.from({length:e[1]},(_,ss)=>{const v=planned[ss]!==''&&planned[ss]!=null?planned[ss]:previous[ss];return v!==''&&v!=null?String(v):'—'}).join(' / ');return `<div class='weekex weekedit'><div class='weekmain'><b>${i+1}. ${safeText(chosenVariant(selected,e[0]))}</b><div class='weekcompact'>${e[1]} × ${e[2]} · ${safeText(compact)} kg · ${e[3]} s · RIR ${safeText(suggestedRir(e[0]))}</div>${notes[e[0]]?`<div class='weeknote'>📝 ${safeText(notes[e[0]])}</div>`:''}</div><div class='weekactions'><button data-weekup='${i}' ${i===0?'disabled':''} aria-label='Subir ejercicio'>↑</button><button data-weekdown='${i}' ${i===exs.length-1?'disabled':''} aria-label='Bajar ejercicio'>↓</button><button data-weekedit='${i}' aria-expanded='false'>Editar</button></div><div class='weekinlineeditor' id='weekEditor${i}'></div></div>`}).join('')||'<p class="muted">Descanso. Puedes añadir ejercicios.</p>'}
 <button id='addExercise' class='secondary wide'>＋ Añadir ejercicio</button>
 <div id='addPanel'></div>${cardioPanel(selected,'week',date)}<button id='resetPlan' class='secondary wide'>↺ Restaurar rutina original</button>
 <button id='trainSelected' class='primary wide'>Registrar este entrenamiento</button></div>`;
 cardioBind(selected,'week',date);document.getElementById('trainSelected').onclick=()=>{view='today';renderToday(selected);syncNav()};
 const saveChanged=(arr)=>{persistPlan(selected,date,arr,confirm('¿Guardar el nuevo orden para todas las semanas?\nAceptar: todas las semanas.\nCancelar: solo esta semana.')?'always':'once');renderDayPreview()};
 document.querySelectorAll('[data-weekup],[data-weekdown]').forEach(b=>b.onclick=()=>{const i=Number(b.dataset.weekup??b.dataset.weekdown),delta=b.hasAttribute('data-weekup')?-1:1,arr=exs.map(e=>e.slice());if(i+delta<0||i+delta>=arr.length)return;[arr[i],arr[i+delta]]=[arr[i+delta],arr[i]];saveChanged(arr)});
 document.querySelectorAll('[data-planweight]').forEach(input=>input.onchange=()=>{const [i,ss]=input.dataset.planweight.split(':').map(Number),e=exs[i];if(!e)return;const value=input.value.trim().replace(',','.');if(value!==''&&(!Number.isFinite(Number(value))||Number(value)<0)){alert('Introduce un peso válido.');input.value=plannedWeights(selected,e[0],e[1])[ss]??'';return}const arr=plannedWeights(selected,e[0],e[1]);arr[ss]=value;savePlannedWeights(selected,e[0],arr)});
 document.querySelectorAll('[data-weekedit]').forEach(b=>b.onclick=()=>showWeekEditor(Number(b.dataset.weekedit),date));
 document.getElementById('addExercise').onclick=()=>showAddForm(date);
 document.getElementById('resetPlan').onclick=()=>{if(!confirm('¿Restaurar los ejercicios y su orden original? No se borrarán los registros históricos ni las notas.'))return;const scope=prompt('¿Restaurar todas las semanas o solo esta? Escribe: todas / esta','todas');if(scope===null)return;clearPlan(selected,date,scope.trim().toLowerCase()==='esta'?'once':'always');renderDayPreview()};
}
function showWeekEditor(index,date){
 const exs=allExercises(selected,date),e=exs[index];if(!e)return;
 const names=[...new Set([...Object.values(ROUTINE).flatMap(r=>r.ex.map(e=>e[0])),...Object.keys(TECHNIQUE),...Object.keys(loadCatalog()),...exs.map(x=>x[0])])].sort((a,b)=>a.localeCompare(b,'es'));
 const panel=document.getElementById('weekEditor'+index),savedNote=loadNotes()[e[0]]||'';
 if(panel.querySelector('form')){panel.innerHTML='';return}
 document.querySelectorAll('.weekinlineeditor').forEach(el=>{if(el!==panel)el.innerHTML=''});
 panel.innerHTML=`<form id='weekEditForm' class='addform'><h3>Editar ejercicio ${index+1}</h3>
 <label>Elegir otro ejercicio del catálogo<select id='weekCatalog'><option value=''>Mantener o escribir nombre…</option>${names.map(n=>`<option value='${safeText(n)}'>${safeText(n)}</option>`).join('')}</select></label>
 <label>Ejercicio<input id='weekName' maxlength='90' required value='${safeText(e[0])}'></label>
 <div class='addgrid'><label>Series<input id='weekSets' type='number' min='1' max='12' required value='${e[1]}'></label><label>Repeticiones<input id='weekReps' type='number' min='1' max='50' required value='${e[2]}'></label><label>Descanso (s)<input id='weekRest' type='number' min='30' max='600' step='5' required value='${e[3]}'></label></div>
 ${EXERCISE_VARIANTS[selected+'|'+e[0]]?`<label>Variante habitual<select id='weekVariant'>${EXERCISE_VARIANTS[selected+'|'+e[0]].map(v=>`<option value='${safeText(v)}' ${chosenVariant(selected,e[0])===v?'selected':''}>${safeText(v)}</option>`).join('')}</select></label>`:''}
 <div class='weekweights'><strong>Pesos por serie (kg)</strong><div class='weekweightgrid'>${Array.from({length:e[1]},(_,ss)=>{const prev=lastFor(e[0]),last=prev?weightArray(prev[1],e[1])[ss]:'';const planned=plannedWeights(selected,e[0],e[1])[ss];return `<label class='weekweightcell'><span>Serie ${ss+1} · anterior: ${last!==''?safeText(last)+' kg':'—'}</span><input type='number' min='0' step='any' inputmode='decimal' aria-label='Peso previsto serie ${ss+1}' data-planweight='${index}:${ss}' value='${safeText(planned)}' placeholder='kg'></label>`}).join('')}</div><small class='muted'>Los pesos se guardan por serie al salir de cada campo.</small></div>
 <label>Notas personales<textarea id='weekNote' rows='3' placeholder='Agarre, asiento, técnica, sensaciones…'>${safeText(savedNote)}</textarea></label>
 <label>Aplicar modificación a<select id='weekScope'><option value='always'>Todas las semanas</option><option value='once'>Solo esta semana</option></select></label>
 <div class='row'><button class='primary' type='submit'>Guardar cambios</button><button class='secondary' id='weekCancel' type='button'>Cancelar</button><button class='secondary' id='weekDelete' type='button'>Eliminar ejercicio</button></div></form>`;
 panel.scrollIntoView({block:'nearest',behavior:'smooth'});
 panel.querySelectorAll('[data-planweight]').forEach(input=>input.onchange=()=>{const ss=Number(input.dataset.planweight.split(':')[1]);const value=input.value.trim().replace(',','.');if(value!==''&&(!Number.isFinite(Number(value))||Number(value)<0)){alert('Introduce un peso válido.');input.value=plannedWeights(selected,e[0],e[1])[ss]??'';return}const arr=plannedWeights(selected,e[0],e[1]);arr[ss]=value;savePlannedWeights(selected,e[0],arr);const compact=panel.closest('.weekex').querySelector('.weekcompact');if(compact){const vals=plannedWeights(selected,e[0],e[1]);compact.textContent=`${e[1]} × ${e[2]} · ${vals.map(v=>v===''?'—':v).join(' / ')} kg · ${e[3]} s`}});
 document.getElementById('weekCatalog').onchange=ev=>{if(ev.target.value)document.getElementById('weekName').value=ev.target.value};
 document.getElementById('weekCancel').onclick=()=>panel.innerHTML='';
 document.getElementById('weekDelete').onclick=()=>{if(!confirm('¿Eliminar este ejercicio de la planificación? El historial seguirá intacto.'))return;exs.splice(index,1);persistPlan(selected,date,exs,document.getElementById('weekScope').value);renderDayPreview()};
 document.getElementById('weekEditForm').onsubmit=ev=>{ev.preventDefault();const name=document.getElementById('weekName').value.trim(),sets=Number(document.getElementById('weekSets').value),reps=Number(document.getElementById('weekReps').value),rest=Number(document.getElementById('weekRest').value),scope=document.getElementById('weekScope').value;
 if(!name||sets<1||sets>12||reps<1||reps>50||rest<30||rest>600){alert('Comprueba los valores del ejercicio.');return}
 if(exs.some((x,i)=>i!==index&&x[0].toLowerCase()===name.toLowerCase())){alert('Ese ejercicio ya está en este día.');return}
 saveNote(name,document.getElementById('weekNote').value);
 const variant=document.getElementById('weekVariant');if(variant)setChosenVariant(selected,e[0],variant.value);
 exs[index]=[name,sets,reps,rest];persistPlan(selected,date,exs,scope);renderDayPreview()};
}
function showAddForm(date){
 const panel=document.getElementById('addPanel');
 const names=[...new Set([...Object.values(ROUTINE).flatMap(r=>r.ex.map(e=>e[0])),...Object.keys(TECHNIQUE),...Object.keys(loadCatalog())])].sort((a,b)=>a.localeCompare(b,'es'));
 panel.innerHTML=`<form id='exerciseForm' class='addform'><h3>Nuevo ejercicio · ${selected}</h3>
 <label>Elegir del catálogo<select id='exCatalog'><option value=''>Crear ejercicio nuevo…</option>${names.map(n=>`<option value='${safeText(n)}'>${safeText(n)}</option>`).join('')}</select></label>
 <label>Nombre del ejercicio<input id='exName' maxlength='90' required placeholder='Ej.: Crunch en polea'></label>
 <div class='addgrid'><label>Series<input id='exSets' type='number' min='1' max='12' value='3' required></label><label>Reps (por lado si procede)<input id='exReps' type='number' min='1' max='50' value='12' required></label><label>Descanso (seg.)<input id='exRest' type='number' min='30' max='600' step='5' value='90' required></label></div>
 <label>RIR recomendado<input id='exRir' value='1–2' maxlength='12'></label>
 <label>Técnica / indicaciones<textarea id='exTech' rows='4' placeholder='Cómo realizarlo correctamente'></textarea></label>
 <label>Aplicar a<select id='exScope'><option value='always'>Todas las semanas</option><option value='once'>Solo esta semana</option></select></label>
 <div class='row'><button type='submit' class='primary'>Guardar ejercicio</button><button type='button' id='cancelAdd' class='secondary'>Cancelar</button></div></form>`;
 document.getElementById('cancelAdd').onclick=()=>panel.innerHTML='';
 document.getElementById('exCatalog').onchange=e=>{const n=e.target.value;document.getElementById('exName').value=n;document.getElementById('exTech').value=TECHNIQUE[n]||loadCatalog()[n]||''};
 document.getElementById('exerciseForm').onsubmit=e=>{e.preventDefault();const name=document.getElementById('exName').value.trim(),sets=Number(document.getElementById('exSets').value),reps=Number(document.getElementById('exReps').value),rest=Number(document.getElementById('exRest').value),scope=document.getElementById('exScope').value,tech=document.getElementById('exTech').value.trim(),rir=document.getElementById('exRir').value.trim();if(!name||sets<1||sets>12||reps<1||reps>50||rest<30||rest>600){alert('Comprueba nombre, series, repeticiones y descanso.');return}if(allExercises(selected,date).some(x=>x[0].toLowerCase()===name.toLowerCase())){alert('Este ejercicio ya figura en el día seleccionado.');return}const updated=allExercises(selected,date);updated.push([name,sets,reps,rest]);persistPlan(selected,date,updated,scope);if(tech){const catalog=loadCatalog();catalog[name]=tech;localStorage.setItem(CATALOG_KEY,JSON.stringify(catalog))}if(rir){const cat=JSON.parse(localStorage.getItem('jcTrainingSuggestedRirV1')||'{}');cat[name]=rir;localStorage.setItem('jcTrainingSuggestedRirV1',JSON.stringify(cat))}renderDayPreview()};
}
function renderHistory(){cardioStopClock();setTitle('Historial');const h=load(),logs=cardioRead(CARDIO_LOG),dates=[...new Set([...Object.keys(h),...Object.keys(logs).map(k=>k.split('|')[0])])].sort().reverse();document.getElementById('app').innerHTML=`<div class="card"><div class="section-title"><h2>Historial</h2><span>${dates.length} días</span></div>${dates.map(d=>`<div class="hist block"><b>${safeText(d)} · ${safeText(h[d]?.day||'Cardio')}</b>${Object.entries(h[d]?.ex||{}).filter(([,v])=>v.completed).map(([n,v])=>`<div>${safeText(v.variantName||n)}: ${displayWeights(v)} kg · ${(v.reps||[]).join('/')} · RIR ${safeText(v.rir||'-')}</div>`).join('')}${Object.keys(logs).filter(k=>k.split('|')[0]===d).flatMap(k=>cardioList(CARDIO_LOG,k)).map(x=>`<div>Cardio: ${safeText(x.type)} · ${safeText(x.minutes)} min${x.distance?' · '+safeText(x.distance)+' km':''}${x.hr?' · '+safeText(x.hr)+' ppm':''}${x.notes?' · '+safeText(x.notes):''}</div>`).join('')}</div>`).join('')||'<p class="muted">Todavía no hay entrenamientos guardados.</p>'}</div>`}
function renderProgress(){setTitle('Progreso');const names=[...new Set([...Object.keys(TECHNIQUE),...Object.values(ROUTINE).flatMap(d=>d.ex.map(e=>e[0])),...Object.values(loadCustom()).flatMap(a=>a.map(e=>e[0])),...Object.values(loadOneOff()).flatMap(v=>Object.values(v).flatMap(a=>a.map(e=>e[0])))])];const cards=names.map(n=>{const a=allFor(n);if(!a.length)return'';const last=a[a.length-1],first=a[0],delta=topWeight(last[1])-topWeight(first[1]),recent=a.slice(-6).reverse();return `<div class='card'><div class='exhead'><h3>${n}</h3><span class='badge'>${topWeight(last[1])||'-'} kg</span></div><p class='muted'>Cambio desde el primer registro: ${delta>0?'+':''}${delta.toFixed(1)} kg</p>${recent.map(([d,v])=>`<div class='progressrow'><span>${d}</span><b>${displayWeights(v)} kg · ${(v.reps||[]).join('/')}</b></div>`).join('')}</div>`}).join('');document.getElementById('app').innerHTML=`<section class='hero'><div class='eyebrow'>EVOLUCIÓN</div><h2>Progreso</h2><p>Cargas y repeticiones por ejercicio</p></section>${cards||'<div class="card"><p class="muted">Guarda tu primer entrenamiento para ver la evolución.</p></div>'}`}
function setTitle(t){const el=document.getElementById('pageTitle');if(el)el.textContent=t}
function syncNav(){document.querySelectorAll('nav button[data-v]').forEach(b=>b.classList.toggle('active',b.dataset.v===view))}
function render(){cardioStopClock();if(view==='today'){selected=days[new Date().getDay()];renderToday(selected)}else if(view==='week')renderWeek();else if(view==='history')renderHistory();else if(view==='progress')renderProgress();syncNav()}
document.querySelectorAll('nav button[data-v]').forEach(b=>b.onclick=()=>{view=b.dataset.v;render()});
const NUTRITION_URL='https://joaquincabral-wq.github.io/Nutrition/';
const nutritionBtn=document.getElementById('openNutrition');if(nutritionBtn)nutritionBtn.onclick=()=>{window.location.href=NUTRITION_URL};
migrateFridayV116();
render();
