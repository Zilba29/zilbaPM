{
const $=i=>document.getElementById(i);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=(n,d=0)=>Number(n).toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const sum=items=>{const t={k:0,p:0,c:0,f:0};for(const[id,g]of items){const x=FOODS[id];for(const q in t)t[q]+=x[q]*g/100}return t};
const unit=id=>FOODS[id].u||'g';
const itemsTxt=items=>items.filter(x=>x[1]>0).map(([id,g])=>`${g} ${unit(id)} ${FOODS[id].n.toLowerCase()}`).join(' · ');
const COL={Musculation:'var(--gym)',Padel:'var(--pad)',Repos:'var(--rep)'};
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const dateOf=s=>new Date(s+'T12:00');
const dayIdx=s=>(dateOf(s).getDay()+6)%7;
const addDays=(s,n)=>{const d=dateOf(s);d.setDate(d.getDate()+n);return iso(d)};
const TODAY=iso(new Date());

/* ---------- état ---------- */
let days=store.get('days',{}); // {date:{d,m:[],w,cr,sl}}
let log=store.get('log',[]);   // pesées
let db=null,uid=null,ready=false;
const dget=d=>days[d]||{d,m:[],w:0,cr:0,sl:0};

/* ---------- XP & niveaux ---------- */
const NAMES=["Brindille","Recrue","Gratteur de kcal","Mangeur assidu","Machine à riz","Avaleur de pâtes","Bulldozer","Gros bras","Smasheur","Titan du padel","Colosse","Montagne","Mass Monster","Boss final","Légende"];
const THR=NAMES.map((_,i)=>Math.round(150*i**1.9/50)*50);
function dayXP(s){const d=dget(s),n=DAYS[dayIdx(s)].meals.length;const perfect=d.m.length>=n&&d.w>=10&&d.sl;
  return d.m.length*10+(d.w>=10?10:0)+(d.cr?5:0)+(d.sl?10:0)+(perfect?25:0)}
const ratio=s=>dget(s).m.length/DAYS[dayIdx(s)].meals.length;
function sortedLog(){return [...log].sort((a,b)=>a.d<b.d?-1:1)}
function weighXP(){const L=sortedLog();let x=0;L.forEach((e,i)=>{x+=30;if(i>0){const wk=Math.max(1,(dateOf(e.d)-dateOf(L[i-1].d))/6048e5);const r=(e.w-L[i-1].w)/wk;if(r>=0.1&&r<=0.35)x+=20}});return x}
function totalXP(){return Object.keys(days).reduce((a,s)=>a+dayXP(s),0)+weighXP()+seXP()}
function level(xp){let l=0;while(l+1<THR.length&&xp>=THR[l+1])l++;return l}
function streak(){let s=TODAY,n=0;if(ratio(s)<0.8)s=addDays(s,-1);while(ratio(s)>=0.8){n++;s=addDays(s,-1)}return n}
function bestStreak(){const ds=Object.keys(days).filter(s=>ratio(s)>=0.8).sort();let best=0,run=0,prev=null;for(const s of ds){run=prev&&addDays(prev,1)===s?run+1:1;best=Math.max(best,run);prev=s}return best}
const curW=()=>{const L=sortedLog();return L.length?+L[L.length-1].w:62};
/* ---------- feuille de route 6 mois ---------- */
const GOAL=70,WEEKS=26,MS=[63.5,65,66.5,67.5,68.5,69.5];
const MSW=MS.map((_,i)=>(i+1)*WEEKS/6);
const PH=[{n:'Phase 1 · Mois 1–2',t:'Prise de rythme',k:0,a:'Le plan tel quel (~3 050 kcal). Objectif : valider tes repas tous les jours, habituer ton estomac.'},
 {n:'Phase 2 · Mois 3–4',t:'Montée en charge',k:120,a:'+120 kcal/jour : +30 g de riz ou pâtes crus au déjeuner. Recalcule tes besoins à ~65 kg dans le Guide.'},
 {n:'Phase 3 · Mois 5–6',t:'Dernière ligne droite',k:250,a:'+250 kcal/jour : +30 g de riz au déjeuner et +20 g de beurre de cacahuète au petit-déj. Bilan complet à la fin.'}];
const earliest=()=>[...Object.keys(days),...log.map(l=>l.d)].sort()[0]||TODAY;
let start=store.get('start',null)||earliest();
const wkSince=d=>(dateOf(d)-dateOf(start))/6048e5;
const weekNo=()=>Math.min(WEEKS,Math.max(1,Math.floor(wkSince(TODAY))+1));
const phaseOf=w=>w<=MSW[1]?0:w<=MSW[3]?1:2;
/* ---------- Musculation PPL ---------- */
const EX={
 bench:{n:"Développé couché (barre)",eq:'barre',m:"Pecs, triceps",sets:4,r:[5,8],rest:"2–3 min",up:2.5,tip:"Omoplates serrées, pieds ancrés, barre au bas des pecs, descente contrôlée."},
 incline:{n:"Développé incliné haltères",eq:'halt',m:"Haut des pecs",sets:3,r:[8,12],rest:"2 min",up:2,tip:"Banc à 30°. Descends en 2–3 s, poids par haltère."},
 ohp:{n:"Développé militaire haltères assis",eq:'halt',m:"Épaules",sets:3,r:[8,12],rest:"2 min",up:2,tip:"Gainé, pas de cambrure. Poids par haltère."},
 dips:{n:"Dips",eq:'pdc',m:"Triceps, pecs",sets:3,r:[8,12],rest:"2 min",up:2.5,tip:"Note le lest en kg (0 = poids du corps). Douleur d'épaule : remplace par extension triceps à la poulie."},
 lat:{n:"Élévations latérales",eq:'halt',m:"Épaules (côté)",sets:3,r:[12,20],rest:"1 min",up:1,iso:1,tip:"Monte jusqu'à l'horizontale, sans élan. Dernière série jusqu'à l'échec."},
 squat:{n:"Squat (barre)",eq:'barre',m:"Quadriceps, fessiers",sets:4,r:[5,8],rest:"3 min",up:5,tip:"Dos neutre, genoux dans l'axe des pieds, descends au moins à la parallèle."},
 rdl:{n:"Soulevé de terre roumain",eq:'barre',m:"Ischios, fessiers",sets:3,r:[6,10],rest:"2–3 min",up:5,tip:"Hanches en arrière, dos plat, barre collée aux jambes. Tu dois sentir l'étirement derrière les cuisses."},
 press:{n:"Presse à cuisses",eq:'machine',m:"Quadriceps",sets:4,r:[10,15],rest:"2 min",up:10,tip:"Amplitude complète, ne verrouille pas les genoux en haut."},
 legcurl:{n:"Leg curl",eq:'machine',m:"Ischios",sets:3,r:[10,15],rest:"1 min 30",up:2.5,iso:1,tip:"Contrôle la descente. Dernière série jusqu'à l'échec."},
 calf:{n:"Mollets debout",eq:'machine',m:"Mollets",sets:3,r:[10,15],rest:"1 min",up:5,iso:1,tip:"Pause 1 s en bas, montée complète. Utile aussi pour tes appuis au padel."},
 pullup:{n:"Tractions",eq:'pdc',m:"Dos (largeur), biceps",sets:4,r:[6,10],rest:"2–3 min",up:2.5,tip:"Note le lest en + ou l'assistance en − (ex : −20 sur machine). Menton au-dessus de la barre, descente complète."},
 row:{n:"Rowing barre",eq:'barre',m:"Dos (épaisseur)",sets:4,r:[6,10],rest:"2 min",up:2.5,tip:"Buste penché à ~45°, dos plat, tire vers le nombril, sans élan."},
 cable:{n:"Tirage horizontal poulie",eq:'poulie',m:"Milieu du dos",sets:3,r:[10,12],rest:"1 min 30",up:2.5,tip:"Serre les omoplates 1 s en fin de mouvement."},
 curl:{n:"Curl barre EZ",eq:'barre',m:"Biceps",sets:3,r:[8,12],rest:"1 min 30",up:2.5,iso:1,tip:"Coudes collés, pas de balancier. Dernière série jusqu'à l'échec."},
 face:{n:"Face pull",eq:'poulie',m:"Arrière d'épaules",sets:3,r:[12,20],rest:"1 min",up:2.5,iso:1,tip:"Tire la corde vers le front, coudes hauts. Protège tes épaules pour le padel."}
};
const SESS={push:{n:'Push',sub:'Pecs · épaules · triceps',day:0,ex:['bench','incline','ohp','dips','lat']},
 legs:{n:'Legs',sub:'Quadriceps · ischios · fessiers · mollets',day:3,ex:['squat','rdl','press','legcurl','calf']},
 pull:{n:'Pull',sub:'Dos · biceps · arrière d\'épaules',day:5,ex:['pullup','row','cable','curl','face']}};
const SKEYS=['push','legs','pull'];
const TPH=[{n:'Fondations',w:'Mois 1–2',rir:'2',a:"Trouve tes charges de travail la 1re semaine. Toutes les séries à ~2 reps de l'échec (RIR 2). Technique parfaite avant tout."},
 {n:'Intensification',w:'Mois 3–4',rir:'1 (0 sur la dernière série)',a:"+1 série sur le 1er exercice. Dernière série de chaque exercice jusqu'à l'échec ou à 1 rep."},
 {n:'Volume max',w:'Mois 5–6',rir:'0–1',a:"+1 série sur les 2 premiers exercices. Sur la dernière série des exercices d'isolation : dégressive (−25 % de charge, enchaîne jusqu'à l'échec)."}];
const DELOAD=[8,16,24];
const isDeload=()=>DELOAD.includes(weekNo());
const tphase=()=>phaseOf(wkSince(TODAY));
function setsFor(id,i){const ph=tphase();let n=EX[id].sets+(ph>=1&&i===0?1:0)+(ph>=2&&i===1?1:0);return isDeload()?Math.max(2,Math.ceil(n*0.6)):n}
let seances=store.get('seances',{}); // {clé:{k,d,s,bw,x:{id:[[kg,reps]]},at}}
const load=(id,kg,bw)=>EX[id].eq==='pdc'?(bw||curW())+kg:kg;
const sortedSe=()=>Object.values(seances).sort((a,b)=>(a.d+a.at)<(b.d+b.at)?-1:1);
const e1rm=(kg,r)=>kg*(1+r/30);
const bestOf=(id,sets,bw)=>Math.max(0,...(sets||[]).filter(x=>x[1]>0&&load(id,+x[0],bw)>0).map(([k,r])=>e1rm(load(id,+k,bw),+r)));
function prList(){const best={},out=[];for(const s of sortedSe())for(const[id,sets]of Object.entries(s.x||{})){const b=bestOf(id,sets,s.bw);if(!b)continue;if(best[id]!=null&&b>best[id]+0.01)out.push({d:s.d,id,v:b});if(best[id]==null||b>best[id])best[id]=b}return out}
function seXP(){return Object.keys(seances).length*40+prList().length*15}
function lastFor(id,before){const L=sortedSe().filter(s=>s.x&&s.x[id]&&s.x[id].length&&(!before||s.k!==before));return L.length?L[L.length-1]:null}
function suggest(id){const l=lastFor(id);if(!l)return {txt:"1re fois : prends une charge que tu fais proprement dans le bas de la fourchette.",kg:''};
  const sets=l.x[id],top=Math.max(...sets.map(x=>+x[0])),r=EX[id].r,all=sets.every(x=>+x[1]>=r[1]);
  if(isDeload())return {txt:`Semaine de décharge : garde ${fmt(top,1)} kg, moins de séries, 3 reps en réserve.`,kg:top};
  return all?{txt:`Toutes tes séries à ${r[1]} reps : monte à <b>${fmt(top+EX[id].up,1)} kg</b>.`,kg:top+EX[id].up}:{txt:`Garde <b>${fmt(top,1)} kg</b> et vise +1 rep sur au moins une série.`,kg:top};}
const EQ={barre:`<svg viewBox="0 0 64 40"><rect x="4" y="18" width="56" height="4" rx="2" fill="#e9edf8"/><rect x="10" y="6" width="8" height="28" rx="3" fill="#ff5a4e"/><rect x="46" y="6" width="8" height="28" rx="3" fill="#ff5a4e"/><rect x="4" y="11" width="6" height="18" rx="2" fill="#ff7a6e"/><rect x="54" y="11" width="6" height="18" rx="2" fill="#ff7a6e"/></svg>`,
 halt:`<svg viewBox="0 0 64 40"><g transform="rotate(-20 32 20)"><rect x="18" y="17" width="28" height="6" rx="3" fill="#e9edf8"/><rect x="10" y="9" width="10" height="22" rx="4" fill="#5b85ff"/><rect x="44" y="9" width="10" height="22" rx="4" fill="#5b85ff"/></g></svg>`,
 poulie:`<svg viewBox="0 0 64 40"><rect x="8" y="2" width="6" height="36" fill="#8d95c6"/><circle cx="14" cy="6" r="4" fill="#e9edf8"/><path d="M14 6L50 22" stroke="#e9edf8" stroke-width="2"/><rect x="44" y="20" width="14" height="5" rx="2.5" fill="#ff5a4e"/><rect x="3" y="24" width="16" height="12" rx="2" fill="#5b85ff"/></svg>`,
 machine:`<svg viewBox="0 0 64 40"><rect x="8" y="30" width="48" height="6" rx="3" fill="#8d95c6"/><path d="M14 30V12l10 4v14" fill="#5b85ff"/><rect x="34" y="8" width="20" height="18" rx="3" fill="#ff5a4e"/><rect x="38" y="12" width="12" height="3" fill="#fff" opacity=".6"/></svg>`,
 pdc:`<svg viewBox="0 0 64 40"><rect x="6" y="4" width="52" height="4" rx="2" fill="#e9edf8"/><circle cx="32" cy="15" r="5" fill="#f2b58f"/><path d="M22 8l6 14h8l6-14" stroke="#f2b58f" stroke-width="4" fill="none" stroke-linecap="round"/><rect x="27" y="21" width="10" height="13" rx="4" fill="#ff5a4e"/></svg>`};
const plannedSess=s=>{const i=dayIdx(s);return SKEYS.find(k=>SESS[k].day===i)};
function nextSess(){for(let n=0;n<7;n++){const k=plannedSess(addDays(TODAY,n));if(k)return k}return 'push'}
let cs=store.get('draft',{}).s||plannedSess(TODAY)||nextSess();
let draft=store.get('draft',{});
function drawMuscu(){
  const ph=tphase(),P=TPH[ph],S=SESS[cs],dl=isDeload();
  $('m-week').innerHTML=DAYS.map((d,i)=>{const k=SKEYS.find(x=>SESS[x].day===i);return `<div class="mw ${i===dayIdx(TODAY)?'td':''}"><b>${d.d.slice(0,3)}</b><span class="tag" style="--c:${k?'var(--blue)':d.type==='Padel'?'var(--red)':'var(--pan2)'}">${k?SESS[k].n:d.type==='Padel'?'Padel':'Repos'}</span></div>`}).join('');
  $('m-phase').innerHTML=`<div><b style="font:400 20px Bungee">${P.w} · ${P.n}</b><p style="margin:.3em 0 0">${P.a} <b>Reps en réserve (RIR) : ${P.rir}.</b></p>${dl?`<p class="warn" style="margin:10px 0 0"><b>Semaine ${weekNo()} = décharge.</b> Mêmes charges, ~40 % de séries en moins, arrête-toi à 3 reps de l'échec. C'est là que tu récupères et que tu reviens plus fort.</p>`:''}</div>`;
  $('m-chips').innerHTML=SKEYS.map(k=>`<button data-s="${k}" class="btn ${k===cs?'on':''}">${SESS[k].n} · ${DAYS[SESS[k].day].d}</button>`).join('');
  $('m-title').textContent=`Séance ${S.n}`;$('m-sub').textContent=S.sub;
  if(draft.s!==cs)draft={s:cs,d:TODAY,v:{}};draft.v=draft.v||{};if(!Object.values(draft.v).some(v=>v!==''))draft.d=TODAY;
  $('m-date').value=draft.d||TODAY;
  $('m-sess').innerHTML=S.ex.map((id,i)=>{const e=EX[id],n=setsFor(id,i),l=lastFor(id),sg=suggest(id);
    return `<div class="exo"><div class="eh"><div class="eq">${EQ[e.eq]}</div><div><b>${i+1}. ${e.n}</b><div class="note">${e.m} · <b style="color:var(--ink)">${n} × ${e.r[0]}–${e.r[1]}</b> · repos ${e.rest}${e.iso&&ph>=2?' · dégressive sur la dernière':''}</div></div></div>
    <p class="note" style="margin:6px 0">${e.tip}</p>
    <p style="margin:4px 0 8px;font-size:15px">${l?`Dernière fois (${dateOf(l.d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}) : ${l.x[id].map(x=>`${fmt(+x[0],1)}×${+x[1]}`).join(' · ')}<br>`:''}${sg.txt}</p>
    <div class="sets">${Array.from({length:n},(_,j)=>`<div class="set"><span>S${j+1}</span><input id="w-${id}-${j}" type="number" inputmode="decimal" step="0.5" placeholder="${sg.kg!==''?fmt(sg.kg,1).replace(',','.'):'kg'}" value="${esc(draft.v[`w-${id}-${j}`]??'')}" aria-label="${e.n} série ${j+1} charge en kg"><em>kg ×</em><input id="r-${id}-${j}" type="number" inputmode="numeric" placeholder="reps" value="${esc(draft.v[`r-${id}-${j}`]??'')}" aria-label="${e.n} série ${j+1} répétitions"></div>`).join('')}</div></div>`}).join('');
  const done=Object.values(seances).filter(x=>x.s===cs).length;
  $('m-save').textContent=`Valider la séance ${S.n}  +40 XP`;
  $('m-count').textContent=`${Object.keys(seances).length} séance${Object.keys(seances).length>1?'s':''} validée${Object.keys(seances).length>1?'s':''} · ${done} ${S.n} · ${prList().length} record${prList().length>1?'s':''} perso`;
  drawProg();
}
$('m-chips').addEventListener('click',e=>{const b=e.target.closest('button[data-s]');if(!b)return;cs=b.dataset.s;draft={s:cs,d:$('m-date').value||TODAY,v:{}};store.set('draft',draft);drawMuscu()});
$('m-sess').addEventListener('input',e=>{if(!e.target.id)return;draft.v[e.target.id]=e.target.value;draft.s=cs;store.set('draft',draft)});
$('m-date').addEventListener('change',e=>{draft.d=e.target.value;store.set('draft',draft)});
$('m-save').addEventListener('click',()=>{
  const S=SESS[cs],d=$('m-date').value||TODAY,x={};
  S.ex.forEach((id,i)=>{const n=setsFor(id,i),sets=[];for(let j=0;j<n;j++){const w=$(`w-${id}-${j}`).value,r=$(`r-${id}-${j}`).value;if(r!==''&&+r>0)sets.push([w===''?0:+w,+r])}if(sets.length)x[id]=sets});
  if(!Object.keys(x).length){$('m-st').textContent="Remplis au moins une série (charge et reps) avant de valider.";return}
  const before=prList().length,k=`${d}_${cs}`,isNew=!seances[k];
  seances[k]={k,d,s:cs,bw:curW(),x,at:Date.now()};store.set('seances',seances);
  const nPR=prList().length-before;
  if(db&&ready)db.doc(`data/users/${uid}/lists/seances/${k}`).set(seances[k]).then(()=>{$('m-st').textContent='Séance enregistrée dans ton compte.'}).catch(()=>{$('m-st').textContent="Échec de l'enregistrement en ligne, gardée sur cet appareil."});
  else $('m-st').textContent='Séance enregistrée sur cet appareil.';
  draft={s:cs,d:TODAY,v:{}};store.set('draft',draft);
  pop(nPR>0?`${nPR} record${nPR>1?'s':''} ! +${(isNew?40:0)+nPR*15} XP`:isNew?'Séance validée +40 XP':'Séance mise à jour');
  drawMuscu();drawDay();drawBadges();
});
function drawProg(){
  const sel=$('m-ex'),cur=sel.value||'bench';
  sel.innerHTML=SKEYS.map(k=>`<optgroup label="${SESS[k].n}">${SESS[k].ex.map(id=>`<option value="${id}" ${id===cur?'selected':''}>${EX[id].n}</option>`).join('')}</optgroup>`).join('');
  const pts=sortedSe().filter(s=>s.x&&s.x[cur]).map(s=>({d:s.d,v:bestOf(cur,s.x[cur],s.bw),top:Math.max(...s.x[cur].map(x=>+x[0]))})).filter(p=>p.v>0);
  const svg=$('m-chart'),W=svg.clientWidth||600,H=200,p={l:44,r:16,t:16,b:26};let g='';
  if(pts.length){const vs=pts.map(x=>x.v),lo=Math.floor(Math.min(...vs)*0.95),hi=Math.ceil(Math.max(...vs)*1.05)||1;
    const y=v=>p.t+(hi-v)/(hi-lo||1)*(H-p.t-p.b),x=i=>p.l+(pts.length>1?i/(pts.length-1):.5)*(W-p.l-p.r);
    const step=Math.max(1,Math.round((hi-lo)/4));for(let v=lo;v<=hi;v+=step)g+=`<line x1="${p.l}" x2="${W-p.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${p.l-6}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
    g+=`<polyline fill="none" stroke="#ff5a4e" stroke-width="3" points="${pts.map((q,i)=>x(i)+','+y(q.v)).join(' ')}"/>`+pts.map((q,i)=>`<circle cx="${x(i)}" cy="${y(q.v)}" r="5" fill="#ff5a4e"/>`).join('');
    g+=`<text x="${p.l}" y="${H-6}">${esc(dateOf(pts[0].d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))}</text><text x="${W-p.r}" y="${H-6}" text-anchor="end">${esc(dateOf(pts[pts.length-1].d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'}))}</text>`;
    const gain=pts[pts.length-1].v-pts[0].v;
    $('m-pinfo').innerHTML=`Force estimée (1RM) : <b>${fmt(pts[pts.length-1].v,1)} kg</b> · ${pts.length} séance${pts.length>1?'s':''} · <b style="color:${gain>=0?'#8fb0ff':'var(--red)'}">${gain>=0?'+':''}${fmt(gain,1)} kg</b> depuis le début`;
  }else{g=`<text x="${W/2}" y="${H/2}" text-anchor="middle">Ta progression apparaîtra ici après ta 1re séance</text>`;$('m-pinfo').textContent='';}
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;
  const rows=Object.keys(EX).map(id=>{const P=sortedSe().filter(s=>s.x&&s.x[id]);if(!P.length)return'';let best=null;for(const s of P)for(const st of s.x[id]){const v=e1rm(load(id,+st[0],s.bw),+st[1]);if(!best||v>best.v)best={v,k:+st[0],r:+st[1],d:s.d}}
    const first=bestOf(id,P[0].x[id],P[0].bw);const pd=EX[id].eq==='pdc';return `<tr><td>${EX[id].n}</td><td class="n">${pd?(best.k>=0?'lest +':'aide ')+fmt(Math.abs(best.k),1):fmt(best.k,1)} kg × ${best.r}</td><td class="n">${fmt(best.v,1)} kg</td><td class="n">${best.v-first>=0?'+':''}${fmt(best.v-first,1)} kg</td></tr>`}).join('');
  $('m-rec').innerHTML=rows?`<thead><tr><th>Exercice</th><th class="n">Meilleure série</th><th class="n">1RM estimé</th><th class="n">Progrès</th></tr></thead><tbody>${rows}</tbody>`:'';
}
$('m-ex').addEventListener('change',drawProg);
const roM=new ResizeObserver(()=>{if($('s-muscu').classList.contains('on'))drawProg()});roM.observe($('m-chart'));
function trainBox(s){const k=plannedSess(s);const el=$('todaytrain');if(!el)return;
  if(!k){el.innerHTML=`<h3>Séance du jour</h3><p class="note" style="margin:0">${DAYS[dayIdx(s)].type==='Padel'?'Padel aujourd\'hui : pas de muscu. Profites-en.':'Repos : tes muscles grandissent maintenant. Prochaine séance : '+SESS[nextSess()].n+'.'}</p>`;return}
  const ok=seances[`${s}_${k}`];
  el.innerHTML=`<h3>Séance du jour : ${SESS[k].n}</h3><p class="note">${SESS[k].sub} · 5 exercices · ~60–70 min</p><button class="btn ${ok?'ok':'go'}" data-go="muscu">${ok?'Séance validée ✓ (voir)':'Lancer la séance  +40 XP'}</button>`;}
$('todaytrain').addEventListener('click',e=>{if(e.target.closest('[data-go]'))location.hash='muscu'});
const planned=w=>{const X=[0,...MSW],Y=[62,...MS];if(w<=0)return 62;for(let i=1;i<X.length;i++)if(w<=X[i])return Y[i-1]+(Y[i]-Y[i-1])*(w-X[i-1])/(X[i]-X[i-1]);return MS[5]};
const endDate=()=>addDays(start,WEEKS*7);
function drawRoad(){
  const wk=weekNo(),ph=phaseOf(wkSince(TODAY)),w=curW(),exp=planned(Math.max(0,wkSince(TODAY))),diff=w-exp;
  const left=Math.max(0,Math.round((dateOf(endDate())-dateOf(TODAY))/864e5));
  $('r-start').value=start;
  $('r-head').innerHTML=`<div class="stat"><div><b>${wk} / ${WEEKS}</b><span>semaine du programme</span></div></div><div class="stat"><div><b>J-${left}</b><span>fin le ${dateOf(endDate()).toLocaleDateString('fr-FR')}</span></div></div><div class="stat"><div><b>${diff>=0?'+':''}${fmt(diff,1)} kg</b><span>${diff>=0.3?'en avance':diff<=-0.5?'en retard':'pile dans les temps'} vs. la feuille de route (${fmt(exp,1)} kg prévus)</span></div></div>`;
  $('r-phases').innerHTML=PH.map((p,i)=>`<div class="step ${i===ph?'cur':''}" style="--c:${i===ph?'var(--red)':'var(--line)'}"><b>${p.n}</b><span class="tag" style="--c:${i===ph?'var(--red)':'var(--pan2)'}">${i<ph?'Terminée':i===ph?'En cours':'À venir'}</span><p style="margin:.5em 0 0"><b>${p.t}.</b> ${p.a}</p></div>`).join('');
  $('r-ms').innerHTML=MS.map((m,i)=>{const d=addDays(start,Math.round(MSW[i]*7)),ok=w>=m,curM=!ok&&wkSince(TODAY)<=MSW[i]&&(i===0||wkSince(TODAY)>MSW[i-1]);
    return `<div class="ms ${ok?'ok':curM?'now':''}"><span class="mn">Mois ${i+1}</span><b>${fmt(m,1)} kg</b><span class="note">${dateOf(d).toLocaleDateString('fr-FR',{day:'numeric',month:'short'})}</span><span class="tag" style="--c:${ok?'var(--blue)':curM?'var(--red)':'var(--pan2)'}">${ok?'Atteint ✓':curM?'En cours':'À venir'}</span></div>`}).join('');
}

let lastLvl=null;

function hud(){
  const xp=totalXP(),l=level(xp),lo=THR[l],hi=THR[l+1]||lo;
  $('h-lvl').textContent=`Niveau ${l+1}`;$('h-name').textContent=NAMES[l];
  $('h-xpbar').style.width=(hi>lo?(xp-lo)/(hi-lo)*100:100)+'%';
  $('h-xp').textContent=hi>lo?`${fmt(xp)} / ${fmt(hi)} XP`:`${fmt(xp)} XP · niveau max`;
  $('h-streak').textContent=streak();
  const r=Math.round(ratio(TODAY)*100);$('h-today').textContent=r+' %';$('h-ringc').setAttribute('stroke-dasharray',`${r} 101`);
  const w=curW(),p=Math.min(1,Math.max(0,(w-62)/(GOAL-62)));
  $('h-kg').textContent=fmt(w,1);$('h-qbar').style.width=p*100+'%';$('h-qtxt').textContent=`Sem. ${weekNo()}/${WEEKS} · ${Math.round(p*100)} %`;
  $('avatar').innerHTML=ART.avatar(p,l+1);
  if(lastLvl!==null&&l>lastLvl)pop(`Niveau ${l+1} !`);
  lastLvl=l;
}
function pop(t){const e=$('pop');e.textContent=t;e.classList.remove('show');void e.offsetWidth;e.classList.add('show');clearTimeout(pop.t);pop.t=setTimeout(()=>e.classList.remove('show'),1100)}

/* ---------- sauvegarde ---------- */
const timers={};
function saveDay(s){days[s]=dget(s);days[s].at=Date.now();store.set('days',days);
  if(db&&ready){clearTimeout(timers[s]);timers[s]=setTimeout(()=>db.doc(`data/users/${uid}/lists/jours/${s}`).set(days[s]).catch(()=>{}),500)}}

/* ---------- Aujourd'hui ---------- */
let off=0;
function drawDay(){
  const s=addDays(TODAY,off),di=dayIdx(s),D=DAYS[di],d=dget(s);
  $('d-label').textContent=off===0?"Aujourd'hui":off===-1?'Hier':dateOf(s).toLocaleDateString('fr-FR',{weekday:'long',day:'numeric'});
  $('d-next').disabled=off>=0;$('d-prev').disabled=off<=-6;
  const P=PH[phaseOf(wkSince(s))];$('d-sub').innerHTML=`${D.d} · <span class="tag" style="--c:${COL[D.type]}">${D.type}</span> · ${D.meals.length} quêtes repas · ${P.n}${P.k?`<br><b style="color:var(--ink)">Boost ${P.t.toLowerCase()} : ${P.a.split(' : ')[1].split('.')[0]}.</b>`:''}`;
  const tot=sum(D.meals.flatMap(m=>m.items)),got=sum(D.meals.filter((m,i)=>d.m.includes(i)).flatMap(m=>m.items));
  const pc=Math.min(100,got.k/tot.k*100),C=2*Math.PI*48;
  $('ring').innerHTML=`<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="48" fill="none" stroke="#2c3263" stroke-width="14"/><circle cx="60" cy="60" r="48" fill="none" stroke="#ff5a4e" stroke-width="14" stroke-linecap="round" stroke-dasharray="${C*pc/100} ${C}" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle">${Math.round(pc)}%</text></svg>
  <div><b style="font:400 22px Bungee">${fmt(got.k)} / ${fmt(tot.k)} kcal</b><small>Protéines : ${fmt(got.p)} / ${fmt(tot.p)} g · XP du jour : ${dayXP(s)}</small><small style="margin-top:6px">${pc>=100?'Journée repas bouclée. Énorme.':pc>=60?'Plus que quelques repas, tiens bon.':'Chaque repas validé = +10 XP et un pas vers 70 kg.'}</small></div>`;
  $('meals').innerHTML=D.meals.map((m,i)=>{const t=sum(m.items),ok=d.m.includes(i);
    return `<div class="meal ${ok?'done':''}"><div class="art">${ART.dish(m.n)}</div><div class="bd"><span class="t">${m.t} · ${m.h}</span><h4>${m.n}</h4><span class="it">${itemsTxt(m.items)}</span>${m.note?`<span class="note">${m.note}</span>`:''}<div class="mc"><span>${fmt(t.k)} kcal</span><span>${fmt(t.p)} g prot.</span></div><button class="${ok?'ok':'go'}" data-m="${i}">${ok?'Validé ✓ (annuler)':'Valider  +10 XP'}</button></div></div>`}).join('');
  $('water').innerHTML=Array.from({length:10},(_,i)=>`<button data-w="${i+1}" aria-label="${i+1} verre${i?'s':''}" aria-pressed="${i<d.w}">${ART.glassIcon(i<d.w)}</button>`).join('');
  $('bonus').innerHTML=[['cr','Créatine prise (3–5 g)','+5 XP'],['sl','Au moins 8 h de sommeil','+10 XP']].map(([k,l,x])=>`<button data-b="${k}" class="${d[k]?'on':''}" aria-pressed="${!!d[k]}"><span>${d[k]?'✓ ':''}${l}</span><em>${x}</em></button>`).join('')+`<p class="note" style="margin:4px 0 0">Journée parfaite (tous les repas + eau + sommeil) : +25 XP bonus.</p>`;
  trainBox(s);hud();
}
function perfectNow(s){const d=dget(s);return d.m.length>=DAYS[dayIdx(s)].meals.length&&d.w>=10&&d.sl}
function change(fn,gain){const s=addDays(TODAY,off);const was=perfectNow(s);days[s]=dget(s);fn(days[s]);saveDay(s);
  const now=perfectNow(s);if(now&&!was)pop('Journée parfaite +25');else if(gain)pop(gain);drawDay()}
$('meals').addEventListener('click',e=>{const b=e.target.closest('button[data-m]');if(!b)return;const i=+b.dataset.m;let add;
  change(d=>{add=!d.m.includes(i);d.m=add?[...d.m,i]:d.m.filter(x=>x!==i)},null);if(add&&!perfectNow(addDays(TODAY,off)))pop('+10 XP')});
$('water').addEventListener('click',e=>{const b=e.target.closest('button[data-w]');if(!b)return;const n=+b.dataset.w;
  change(d=>{d.w=d.w===n?n-1:n},n===10&&dget(addDays(TODAY,off)).w<10?'Eau +10 XP':null)});
$('bonus').addEventListener('click',e=>{const b=e.target.closest('button[data-b]');if(!b)return;const k=b.dataset.b;const on=!dget(addDays(TODAY,off))[k];
  change(d=>{d[k]=on?1:0},on?(k==='cr'?'+5 XP':'+10 XP'):null)});
$('d-prev').addEventListener('click',()=>{off=Math.max(-6,off-1);drawDay()});
$('d-next').addEventListener('click',()=>{off=Math.min(0,off+1);drawDay()});

/* ---------- Calculateur (Guide) ---------- */
let target=3050;
function calc(){
  const w=+$('c-w').value||62,h=+$('c-h').value||185,a=+$('c-a').value||22,f=+$('c-f').value,s=+$('c-s').value;
  const bmr=10*w+6.25*h-5*a+5,tdee=bmr*f,tgt=tdee+s;target=Math.round(tgt/50)*50;
  const p=Math.round(w*2.2),fat=Math.round(tgt*0.25/9),c=Math.round((tgt-p*4-fat*9)/4);
  const avg=DAYS.reduce((a,d)=>a+sum(d.meals.flatMap(m=>m.items)).k,0)/7;
  $('calc').innerHTML=`<div class="bar" style="--c:var(--rep)"><span>Métabolisme de base</span><div><i style="width:${bmr/tgt*100}%"></i></div><b>${fmt(bmr)}</b></div>
  <div class="bar"><span>Dépense totale</span><div><i style="width:${tdee/tgt*100}%"></i></div><b>${fmt(tdee)}</b></div>
  <div class="bar" style="--c:var(--red)"><span>Cible</span><div><i style="width:100%"></i></div><b>${fmt(tgt)}</b></div>
  <p class="note">IMC : ${fmt(w/((h/100)**2),1)} · Le plan 7 jours apporte en moyenne <b>${fmt(avg)} kcal</b> (${avg>=tgt-150&&avg<=tgt+150?'aligné avec la cible':avg<tgt?'en dessous : ajoute '+fmt(tgt-avg)+' kcal/jour':'au-dessus : retire '+fmt(avg-tgt)+' kcal/jour'}).</p>`;
  const rows=[['Protéines',p,4,'var(--gym)',`${fmt(p/w,1)} g/kg`],['Glucides',c,4,'var(--red)',`${fmt(c/w,1)} g/kg`],['Lipides',fat,9,'var(--rep)','25 % des kcal']];
  $('macros').innerHTML=`<div class="scroll"><table><thead><tr><th>Macro</th><th class="n">g/jour</th><th class="n">kcal</th><th class="n">Repère</th></tr></thead><tbody>${rows.map(r=>`<tr><td><span class="dot" style="--c:${r[3]}"></span>${r[0]}</td><td class="n"><b>${fmt(r[1])}</b></td><td class="n">${fmt(r[1]*r[2])}</td><td class="n">${r[4]}</td></tr>`).join('')}</tbody></table></div>
  ${rows.map(r=>`<div class="bar" style="--c:${r[3]}"><span>${r[0]}</span><div><i style="width:${r[1]*r[2]/tgt*100}%"></i></div><b>${Math.round(r[1]*r[2]/tgt*100)} %</b></div>`).join('')}
  <p class="note">Jour muscu ≈ cible +100, padel ≈ +150, repos ≈ −250 : la moyenne de la semaine est ce qui compte.</p>`;
  store.set('calc',{w,h,a,f,s});
}
const sv=store.get('calc',null);
if(sv){$('c-w').value=sv.w;$('c-h').value=sv.h;$('c-a').value=sv.a;$('c-f').value=sv.f;$('c-s').value=sv.s}
['c-w','c-h','c-a','c-f','c-s'].forEach(i=>$(i).addEventListener('input',calc));
calc();

/* ---------- Semaine ---------- */
let cur=dayIdx(TODAY);
function drawPlan(){
  $('days').innerHTML=DAYS.map((d,i)=>`<button data-i="${i}" class="${i===cur?'on':''}"><span class="dot" style="--c:${COL[d.type]}"></span>${d.d} · ${d.type}</button>`).join('');
  const d=DAYS[cur];let T={k:0,p:0,c:0,f:0};
  const rows=d.meals.map(m=>{const t=sum(m.items);for(const q in T)T[q]+=t[q];
    return `<tr><td class="th">${ART.dish(m.n)}</td><td><b>${m.t}</b><br><span class="note">${m.h}</span></td><td><b>${m.n}</b><br>${itemsTxt(m.items)}${m.note?`<br><span class="note">${m.note}</span>`:''}</td><td class="n">${fmt(t.k)}</td><td class="n">${fmt(t.p)}</td><td class="n">${fmt(t.c)}</td><td class="n">${fmt(t.f)}</td></tr>`}).join('');
  $('tplan').innerHTML=`<thead><tr><th>Plat</th><th>Moment</th><th>Repas et quantités</th><th class="n">kcal</th><th class="n">Prot. g</th><th class="n">Gluc. g</th><th class="n">Lip. g</th></tr></thead><tbody>${rows}<tr class="tot"><td></td><td>Total</td><td>${d.d} · ${d.type}</td><td class="n">${fmt(T.k)}</td><td class="n">${fmt(T.p)}</td><td class="n">${fmt(T.c)}</td><td class="n">${fmt(T.f)}</td></tr></tbody>`;
}
$('days').addEventListener('click',e=>{const b=e.target.closest('button');if(b){cur=+b.dataset.i;drawPlan()}});
drawPlan();

/* ---------- Répartition protéines (Guide) ---------- */
const pd=DAYS[0].meals.map(m=>[m.t,sum(m.items).p]).filter(x=>x[1]>3);
const pmax=Math.max(...pd.map(x=>x[1]));
if($('pdist'))$('pdist').innerHTML=pd.map(([t,p])=>`<div class="bar" style="--c:${p>=20?'var(--gym)':'var(--rep)'}"><span>${t}</span><div><i style="width:${p/pmax*100}%"></i></div><b>${fmt(p)} g</b></div>`).join('')+`<p class="note">Bleu = repas à ≥ 20 g, le seuil utile pour stimuler la synthèse musculaire<sup><a href="#sources">[11]</a></sup>.</p>`;

/* ---------- Courses ---------- */
const EXTRA=[{id:'creatine',n:"Créatine monohydrate (500 g ≈ 20 €, 5 g/j)",ray:"Compléments",cost:1.4,buy:20,pk:'1 pot / 100 jours'},{id:'epices',n:"Sel, épices, sauce soja, ail (réserve)",ray:"Épicerie",cost:1,buy:3,pk:'réserve'}];
const STOCK=new Set(['huile','miel','cacahuete','amandes','choco']);
const need={};for(const d of DAYS)for(const m of d.meals)for(const[id,g]of m.items)need[id]=(need[id]||0)+g;
const lines=Object.entries(need).filter(([,g])=>g>0).map(([id,g])=>{const x=FOODS[id];const packs=Math.ceil(g/x.pk);return{id,n:x.n,ray:x.ray,g,pk:`${packs} × ${x.pk>=1000?fmt(x.pk/1000,x.pk%1000?1:0)+(x.u?' L':' kg'):x.pk+' '+unit(id)}`,cost:g/1000*x.pr,buy:packs*x.pk/1000*x.pr,stock:STOCK.has(id)}}).concat(EXTRA);
const avgCost=lines.reduce((a,l)=>a+l.cost,0),firstWeek=lines.reduce((a,l)=>a+l.buy,0);
$('c-title').textContent=`Le butin de la semaine : ≈ ${fmt(Math.round(avgCost))} €`;
$('c-sub').innerHTML=`Coût moyen au prorata de ce que tu consommes : <b>${fmt(avgCost,2)} €</b>, soit ~${fmt(80-avgCost)} € de marge sur tes 80 €. <b>Attention :</b> la 1<sup>re</sup> semaine, avec les paquets entiers (créatine, huile, miel…), le ticket monte à ~<b>${fmt(Math.round(firstWeek))} €</b>. Astuce : achète la créatine la semaine 2 pour lisser. La marge peut aller à plus de fruits, des légumes frais ou du poisson (sardines, maquereau).`;
const RAY=["Viande & poisson","Frais & laitier","Fruits & légumes","Surgelés","Épicerie","Boulangerie","Protéines & sport","Plaisir","Compléments"];
let ticks=store.get('ticks',{});
function drawShop(){
  $('shop').innerHTML=RAY.map(r=>{const L=lines.filter(l=>l.ray===r);if(!L.length)return'';const c=L.reduce((a,l)=>a+l.cost,0);
    return `<div class="box"><h3>${r} <span class="note">≈ ${fmt(c,2)} €</span></h3>${L.map(l=>`<label class="chk ${ticks[l.id]?'done':''}"><input type="checkbox" data-k="${l.id}" ${ticks[l.id]?'checked':''}>${ART.PROD[l.id]||''}<span><b>${l.n}</b><br><span class="note">${l.g?fmt(l.g)+' '+unit(l.id)+' · ':''}acheter ${l.pk}${l.stock?' (dure plusieurs semaines)':''}</span></span><em>${ticks[l.id]?'✓':fmt(l.cost,2)+' €'}</em></label>`).join('')}</div>`}).join('');
  const n=lines.filter(l=>ticks[l.id]).length,p=Math.round(n/lines.length*100);
  $('c-count').textContent=`${n} / ${lines.length}`;$('c-bar').style.width=p+'%';$('c-pct').textContent=p+' %';
}
$('shop').addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;ticks[k]=e.target.checked;store.set('ticks',ticks);drawShop();
  if(lines.every(l=>ticks[l.id])){pop('Butin complet !');store.set('lootDone',1);drawBadges()}});
$('c-reset').addEventListener('click',()=>{ticks={};store.set('ticks',ticks);drawShop()});
drawShop();
addEventListener('claude:export',e=>e.detail.setRows('#shop',lines.map(l=>({Rayon:l.ray,Article:l.n,'Quantité':l.g?fmt(l.g)+' '+unit(l.id):'','À acheter':l.pk,'Coût moyen (€)':fmt(l.cost,2),'Coché':ticks[l.id]?'oui':'non'}))));


/* ---------- Arsenal protéiné ---------- */
const PROT=[
 {id:'barre',n:"Barre protéinée",por:"1 barre (60 g)",p:20,k:216,e:1.10,v:"Dans ton plan les jours muscu. Le goût d'une barre chocolatée, avec 20 g de protéines. 1 par jour max : beaucoup contiennent des polyols (maltitol…) qui ballonnent.",ok:2},
 {id:'thon',n:"Thon au naturel",por:"1 boîte égouttée (100 g)",p:25,k:110,e:1.20,v:"Le roi du rapport prix/protéines. Pâtes, wraps, riz.",ok:2},
 {id:'sardines',n:"Sardines à l'huile",por:"1 boîte égouttée (95 g)",p:23,k:200,e:1.00,v:"Protéines + oméga-3 + calories. Sur du pain grillé, c'est prêt en 1 min.",ok:2},
 {id:'dinde',n:"Blanc de dinde en tranches",por:"4 tranches (100 g)",p:21,k:110,e:1.30,v:"Alternative au jambon, moins gras. Sandwichs et wraps.",ok:2},
 {id:'cacahuetes',n:"Cacahuètes grillées",por:"1 poignée (30 g)",p:8,k:180,e:0.20,v:"Pas énorme en protéines, mais 180 kcal pour 0,20 € : parfait pour un hardgainer.",ok:2},
 {id:'poischiches',n:"Pois chiches grillés (snack)",por:"1 sachet (40 g)",p:8,k:150,e:0.50,v:"Croustillants, salés, version apéro qui nourrit.",ok:1},
 {id:'edamame',n:"Edamame surgelés",por:"1 bol (100 g)",p:11,k:120,e:0.60,v:"Fèves de soja : 2 min au micro-ondes + sel. Protéine végétale complète.",ok:1},
 {id:'emmental',n:"Emmental",por:"30 g",p:8.4,k:114,e:0.27,v:"Déjà dans ton plan. Fond dans tout : pâtes, croques, wraps.",ok:2},
 {id:'lentilles',n:"Lentilles (conserve)",por:"150 g égouttées",p:12,k:158,e:0.62,v:"Protéines + fibres + glucides, pour presque rien.",ok:2},
 {id:'cookie',n:"Cookie protéiné",por:"1 cookie (60 g)",p:12,k:250,e:1.80,v:"Bon mais cher, et moins de protéines qu'on croit. Plaisir occasionnel.",ok:1},
 {id:'jerky',n:"Bœuf séché (jerky)",por:"1 sachet (25 g)",p:12,k:70,e:1.50,v:"Très protéiné mais très cher et très salé. En dépannage seulement.",ok:0},
 {id:'hipro',n:"Boisson yaourt HiPRO",por:"1 bouteille (300 g)",p:25,k:141,e:1.95,v:"Dans ton plan juste après chaque séance (5/sem). 25 g de protéines à boire en 30 s, pratique en sortant de la salle. C'est un produit laitier (lait écrémé + protéines de lait), un peu sucré selon le parfum.",ok:2},
 {id:'pudding',n:"Pudding / skyr protéiné",por:"1 pot (200 g)",p:20,k:150,e:1.00,v:"Bon rapport, MAIS c'est un laitage à texture de fromage blanc. Probablement pas pour toi, à tester une fois si tu veux.",ok:0}
];
const VER=['Bof','Bon plan','Top'];
const prow=PROT.map(x=>({...x,c20:x.e/x.p*20})).sort((a,b)=>a.c20-b.c20);
const cmax=Math.max(...prow.map(x=>x.c20));
$('prot').innerHTML=prow.map(x=>`<div class="pcard"><div class="pimg">${ART.PROD[x.id]||''}</div><div><div class="ph"><b>${x.n}</b><span class="tag" style="--c:${['var(--rep)','var(--blue)','var(--red)'][x.ok]}">${VER[x.ok]}</span></div><div class="note">${x.por} · <b style="color:var(--ink)">${fmt(x.p,x.p%1?1:0)} g prot.</b> · ${fmt(x.k)} kcal · ~${fmt(x.e,2)} €</div><div class="bar" style="--c:${x.c20<0.6?'var(--blue)':x.c20<1.2?'var(--rep)':'var(--red)'}"><span>€ / 20 g prot.</span><div><i style="width:${x.c20/cmax*100}%"></i></div><b>${fmt(x.c20,2)} €</b></div><p class="note" style="margin:0">${x.v}</p></div></div>`).join('');

/* ---------- Recettes ---------- */
const REC=[
 {n:"Croque-monsieur jambon-emmental",cat:"rapide",t:"8 min",items:[["pain",100],["jambon",80],["emmental",30],["huile",5]],s:["Monte 2 croques : pain de mie, jambon, emmental.","Badigeonne l'extérieur d'un peu d'huile (ou de beurre).","Poêle 3 min par face à feu moyen, ou 6 min au four à 220 °C."],tip:"Plus de protéines qu'un shake, et c'est chaud et croustillant."},
 {n:"Pâtes thon-tomate one-pot",cat:"repas",t:"15 min",items:[["pates",120],["tomate",200],["thon",100],["huile",10],["emmental",15]],s:["Dans une casserole : pâtes, tomates concassées, 300 ml d'eau, sel, ail, origan.","Cuire 10–12 min en remuant jusqu'à absorption.","Ajoute le thon égoutté, l'huile et l'emmental, mélange."],tip:"Se garde 2 jours au frigo : fais-en double."},
 {n:"Wraps poulet-carottes croustillants",cat:"repas",t:"15 min",items:[["wrap",124],["poulet",120],["carotte",100],["emmental",20],["huile",5]],s:["Coupe le poulet en lamelles, poêle 6–7 min avec huile, paprika, sel.","Râpe les carottes (elles remplacent la salade).","Garnis 2 tortillas, ajoute l'emmental, roule et passe 1 min à la poêle."],tip:"Ajoute ketchup ou sauce barbecue si tu veux."},
 {n:"Chili express bœuf-lentilles",cat:"repas",t:"18 min",items:[["boeuf",120],["lentilles",130],["tomate",200],["riz",90],["huile",5]],s:["Lance le riz (ou riz micro-ondable).","Fais revenir le bœuf haché 5 min avec cumin, paprika, piment.","Ajoute lentilles égouttées et tomates, mijote 8 min. Sers sur le riz."],tip:"Le plat le plus rentable du plan : ~2,10 € la portion."},
 {n:"Barres avoine-cacahuète-choco (sans cuisson)",cat:"sucre",t:"10 min + frigo",items:[["avoine",40],["cacahuete",30],["miel",20],["choco",10]],s:["Pour 4 barres : 160 g de flocons, 120 g de beurre de cacahuète, 80 g de miel, 40 g de chocolat.","Chauffe 30 s cacahuète + miel au micro-ondes, mélange avec les flocons.","Tasse dans un plat, fais fondre le chocolat dessus, 1 h au frigo, coupe en 4."],tip:"Macros pour 2 barres. Ton côté gourmand, version qui fait grossir en muscle : idéal en collation."},
 {n:"Bowl poulet teriyaki express",cat:"repas",t:"15 min",items:[["riz",90],["poulet",140],["poelee",150],["miel",15],["huile",5]],s:["Lance le riz. Coupe le poulet en dés, poêle 6 min dans l'huile.","Ajoute la poêlée surgelée, 4 min à feu vif.","Sauce : 2 c. à soupe de sauce soja + le miel + ail, verse et laisse caraméliser 1 min. Sers sur le riz."],tip:"Le goût d'un resto asiatique pour ~2 €. Double les quantités pour le lendemain midi."},
 {n:"Quesadillas bœuf-emmental",cat:"repas",t:"12 min",items:[["wrap",124],["boeuf",120],["emmental",30],["tomate",100],["huile",5]],s:["Fais revenir le bœuf haché 5 min avec cumin, paprika, sel.","Ajoute les tomates concassées, 2 min pour réduire.","Garnis une moitié de chaque tortilla (bœuf + emmental), plie, dore 2 min par face à la poêle."],tip:"Coupe en triangles : ça se mange à la main, parfait devant un match."},
 {n:"Pâtes « carbo » sans œuf, jambon-emmental",cat:"repas",t:"12 min",items:[["pates",120],["jambon",80],["emmental",30],["huile",10]],s:["Cuis les pâtes, garde un demi-verre d'eau de cuisson.","Poêle le jambon en lanières 2 min dans l'huile.","Hors du feu : pâtes + jambon + emmental + l'eau de cuisson, mélange vite : ça fait une sauce crémeuse. Poivre."],tip:"L'amidon de l'eau de cuisson + le fromage remplacent l'œuf et la crème."},
 {n:"Tartines sardines-tomate grillées",cat:"rapide",t:"5 min",items:[["pain",100],["sardines",95],["tomate",80]],s:["Fais griller 4 tranches de pain.","Écrase les sardines égouttées à la fourchette avec un filet de citron, sel, poivre.","Étale sur le pain, ajoute un peu de tomate concassée, un tour de poivre."],tip:"La recette la plus rapide de l'appli, et des oméga-3 en bonus."},
 {n:"Pommes de terre jambon-emmental au micro-ondes",cat:"repas",t:"18 min",items:[["pdt",350],["jambon",80],["emmental",30],["huile",5]],s:["Coupe les pommes de terre en rondelles fines, dans un plat avec 3 c. à soupe d'eau, filmé.","Micro-ondes 10–12 min à pleine puissance.","Ajoute jambon en dés, emmental, huile, poivre, 2 min de plus pour faire fondre."],tip:"Un gratin version express, sans four ni crème."},
 {n:"Riz sauté bœuf-haricots verts",cat:"repas",t:"15 min",items:[["riz",90],["boeuf",120],["haricots",150],["huile",10]],s:["Riz cuit (ou reste de la veille, encore mieux).","Poêle le bœuf haché 4 min, ajoute les haricots surgelés 5 min.","Ajoute le riz, 2 c. à soupe de sauce soja, saute 2 min à feu vif."],tip:"Le meilleur moyen de finir le riz de la veille."},
 {n:"Wraps dinde sauce cacahuète",cat:"rapide",t:"8 min",items:[["wrap",124],["dinde",100],["carotte",100],["cacahuete",20]],s:["Sauce : beurre de cacahuète + 1 c. à soupe de sauce soja + 2 c. à soupe d'eau chaude, mélange.","Râpe les carottes.","Tartine les tortillas de sauce, ajoute dinde et carottes, roule."],tip:"Pas de cuisson : idéal à emporter au travail ou à la fac."},
 {n:"Pâtes lentilles-tomate (sans viande)",cat:"repas",t:"15 min",items:[["pates",100],["lentilles",150],["tomate",200],["emmental",20],["huile",10]],s:["Cuis les pâtes.","En parallèle, chauffe tomates + lentilles égouttées + ail, origan, sel, 8 min.","Mélange avec les pâtes, huile et emmental par-dessus."],tip:"Le plat le moins cher de l'appli (~1,20 €), et quand même ~30 g de protéines."},
 {n:"Porridge brownie choco-cacahuète",cat:"sucre",t:"5 min",items:[["avoine",80],["banane",100],["choco",20],["cacahuete",20],["miel",10]],s:["Flocons + 200 ml d'eau + banane écrasée, micro-ondes 2 min.","Ajoute le chocolat en morceaux, mélange : il fond.","Termine avec le beurre de cacahuète et le miel."],tip:"Petit-déj qui a le goût d'un dessert, sans lait."},
 {n:"Mug cake banane-choco (sans œuf ni lait)",cat:"sucre",t:"4 min",items:[["avoine",50],["banane",120],["cacahuete",15],["choco",15],["miel",10]],s:["Écrase la banane dans un grand mug, ajoute les flocons mixés, le miel, ½ c. à café de levure et 2 c. à soupe d'eau.","Enfonce les carrés de chocolat.","Micro-ondes 90 s à 800 W, nappe de beurre de cacahuète."],tip:"Ton envie de gâteau, version qui nourrit."},
 {n:"Cookies avoine-banane (3 ingrédients)",cat:"sucre",t:"15 min",items:[["avoine",80],["banane",120],["choco",15]],s:["Four à 180 °C. Écrase la banane, mélange avec les flocons et le chocolat haché.","Forme 6 cookies sur une plaque.","12 min au four, laisse refroidir 5 min."],tip:"Macros pour les 6 cookies. Se gardent 3 jours dans une boîte."},
];
const RCAT=[['tout','Toutes'],['repas','Repas'],['rapide','Express (≤ 10 min)'],['sucre','Sucré']];
let rcat='tout';
function drawRec(){
  $('rcats').innerHTML=RCAT.map(([k,l])=>`<button data-c="${k}" class="${k===rcat?'on':''}">${l} · ${k==='tout'?REC.length:REC.filter(r=>r.cat===k).length}</button>`).join('');
  $('rec').innerHTML=REC.filter(r=>rcat==='tout'||r.cat===rcat).map(r=>{const t=sum(r.items);return `<div class="recipe"><div class="art">${ART.dish(r.n)}</div><div class="bd"><h3 style="margin-top:0">${r.n}</h3><div class="mac">${fmt(t.k)} <span>kcal</span> ${fmt(t.p)} g <span>prot.</span> ${fmt(t.c)} g <span>gluc.</span> ${fmt(t.f)} g <span>lip.</span> <span>· ${r.t}</span></div><p class="note" style="margin:0">${itemsTxt(r.items)}</p><ol>${r.s.map(x=>`<li>${x}</li>`).join('')}</ol><p class="note" style="margin:0">${r.tip}</p></div></div>`}).join('');
}
$('rcats').addEventListener('click',e=>{const b=e.target.closest('button');if(b){rcat=b.dataset.c;drawRec()}});
drawRec();

/* ---------- Boss : pesée ---------- */
$('bossart').innerHTML=ART.boss();
$('f-d').value=TODAY;
function verdict(){
  const L=sortedLog();
  if(L.length<2){$('verdict').innerHTML=`<div class="big">${L.length?fmt(L[0].w,1)+' kg':'—'}</div><p>Entre au moins 2 semaines pour obtenir un verdict. Départ : 62 kg, cible ~${fmt(target)} kcal/jour.</p>`;return}
  const last=L[L.length-1],ref=L[Math.max(0,L.length-3)];
  const weeks=Math.max(1,(dateOf(last.d)-dateOf(ref.d))/6048e5),rate=(last.w-ref.w)/weeks;
  let msg,act,c='#8fb0ff';
  if(rate<0.1){msg='Le boss résiste : gain trop lent';act='Ajoute <b>+200 kcal/jour</b> (ex : +30 g de riz ou pâtes au déjeuner et +15 g de beurre de cacahuète). Vérifie que tu valides vraiment tous tes repas, surtout les collations.';c='var(--red)'}
  else if(rate<=0.35){msg='Coup critique : rythme idéal';act='<b>Ne change rien.</b> Continue exactement comme ça.'}
  else{msg='Trop rapide';act=L.length<=4?'Normal le 1er mois (eau, créatine, glycogène). Attends encore 2 semaines avant de toucher aux calories.':'Retire <b>150 kcal/jour</b>, en commençant par la part plaisir du soir.';c='var(--red)'}
  if(+last.p<0)act+=' Ta force baisse : regarde ton sommeil et ton volume d\'entraînement.';
  if(last.t&&ref.t&&last.t-ref.t>=1&&last.w-ref.w<1)act+=' Tour de taille +'+fmt(last.t-ref.t,1)+' cm pour moins de 1 kg : surveille le gras.';
  const total=last.w-62;
  $('verdict').innerHTML=`<div class="big" style="color:${c}">${rate>=0?'+':''}${fmt(rate,2)} kg/sem</div><p><b>${msg}.</b> ${act}</p><p class="note">${fmt(last.w,1)} kg · ${total>=0?'+':''}${fmt(total,1)} kg depuis le départ · encore ${fmt(Math.max(0,GOAL-last.w),1)} kg jusqu'à ${GOAL} kg${rate>0.05?', soit ~'+fmt(Math.max(0,GOAL-last.w)/rate)+' semaines à ce rythme':''} · feuille de route : ${fmt(planned(Math.max(0,wkSince(last.d))),1)} kg prévus à cette date.</p>`;
}
function drawLog(){
  const L=sortedLog();
  $('tlog').innerHTML=L.length?`<thead><tr><th>Semaine du</th><th class="n">Poids</th><th class="n">Taille</th><th>Force</th><th>Énergie</th><th></th></tr></thead><tbody>${L.slice().reverse().map(e=>`<tr><td>${esc(dateOf(e.d).toLocaleDateString('fr-FR'))}</td><td class="n">${esc(fmt(e.w,1))} kg</td><td class="n">${e.t?esc(fmt(e.t,1))+' cm':''}</td><td>${['En baisse','Stable','En hausse'][(+e.p||0)+1]||''}</td><td>${['Mauvaise','Moyenne','Bonne'][+e.e||0]||''}</td><td><button data-del="${esc(e.d)}">Supprimer</button></td></tr>`).join('')}</tbody>`:'';
  drawChart();verdict();hud();drawBadges();if($('r-ms'))drawRoad();
}
function drawChart(){
  const svg=$('chart'),W=svg.clientWidth||600,H=240,p={l:44,r:16,t:16,b:28};
  const L=sortedLog();
  const ws=L.map(e=>+e.w).concat([62,GOAL]);const lo=Math.floor(Math.min(...ws))-1,hi=Math.ceil(Math.max(...ws))+1;
  const span=Math.max(WEEKS,...L.map(e=>wkSince(e.d)));
  const y=v=>p.t+(hi-v)/(hi-lo)*(H-p.t-p.b),x=w=>p.l+Math.max(0,w)/span*(W-p.l-p.r);
  let g='';for(let v=lo;v<=hi;v+=2)g+=`<line x1="${p.l}" x2="${W-p.r}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)"/><text x="${p.l-8}" y="${y(v)+4}" text-anchor="end">${v}</text>`;
  [0,1,2,3,4,5,6].forEach(m=>{const xx=x(m*WEEKS/6);g+=`<text x="${xx}" y="${H-8}" text-anchor="middle">${m?'M'+m:'Départ'}</text>`});
  g+=`<polyline fill="none" stroke="var(--red)" stroke-width="2" stroke-dasharray="6 5" points="${[0,...MSW].map((w,i)=>x(w)+','+y(i?MS[i-1]:62)).join(' ')}"/>`+MSW.map((w,i)=>`<circle cx="${x(w)}" cy="${y(MS[i])}" r="4" fill="var(--bg)" stroke="var(--red)" stroke-width="2"/>`).join('')+`<text x="${W-p.r}" y="${y(MS[5])-10}" text-anchor="end" style="fill:var(--red)">feuille de route</text>`;
  if(L.length){g+=`<polyline fill="none" stroke="#5b85ff" stroke-width="3" points="${L.map(e=>x(wkSince(e.d))+','+y(e.w)).join(' ')}"/>`+L.map(e=>`<circle cx="${x(wkSince(e.d))}" cy="${y(e.w)}" r="5" fill="#5b85ff"/>`).join('')}
  else g+=`<text x="${W/2}" y="${H/2}" text-anchor="middle">Ta courbe apparaîtra ici dès la première pesée</text>`;
  svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.innerHTML=g;
}
const ro=new ResizeObserver(drawChart);ro.observe($('chart'));
$('tlog').addEventListener('click',async e=>{const d=e.target.dataset.del;if(!d)return;log=log.filter(x=>x.d!==d);store.set('log',log);
  if(db)try{await db.doc(`data/users/${uid}/lists/pesees/${d}`).delete()}catch(err){}drawLog()});
$('f').addEventListener('submit',async e=>{e.preventDefault();
  const en={d:$('f-d').value,w:+$('f-w').value,t:+$('f-t').value||0,p:+$('f-p').value,e:+$('f-e').value,at:Date.now()};
  if(!en.d||!en.w)return;const before=weighXP();log=log.filter(x=>x.d!==en.d).concat(en);store.set('log',log);drawLog();pop(`+${weighXP()-before} XP`);
  if(db){try{await db.doc(`data/users/${uid}/lists/pesees/${en.d}`).set(en);$('f-st').textContent='Enregistré dans ton compte.'}catch(err){$('f-st').textContent='Échec de l\'enregistrement en ligne, gardé sur cet appareil.'}}
  else $('f-st').textContent='Enregistré sur cet appareil.';
  $('f-w').value='';$('f-t').value='';});

/* ---------- Trophées ---------- */
function drawBadges(){
  const ks=Object.keys(days),meals=ks.reduce((a,s)=>a+dget(s).m.length,0),perf=ks.filter(perfectNow).length,best=Math.max(bestStreak(),streak());
  const water=ks.filter(s=>dget(s).w>=10).length,w=curW(),lv=level(totalXP())+1;
  const ns=Object.keys(seances).length,npr=prList().length,bb=Math.max(0,...sortedSe().filter(s=>s.x&&s.x.bench).map(s=>bestOf('bench',s.x.bench,s.bw))),sq=Math.max(0,...sortedSe().filter(s=>s.x&&s.x.squat).map(s=>bestOf('squat',s.x.squat,s.bw)));
  const fullW=[0,1,2,3,4,5,6,7].some(n=>{const m=addDays(TODAY,-dayIdx(TODAY)-7*n);return SKEYS.every(k=>seances[`${addDays(m,SESS[k].day)}_${k}`])});
  const B=[
    ['#3d6bff','fork','Première bouchée','Valider 1 repas',meals>=1],
    ['#3d6bff','fork','Gros mangeur','100 repas validés',meals>=100],
    ['#ff5a4e','star','Journée parfaite','1 journée parfaite',perf>=1],
    ['#ff5a4e','star','Perfectionniste','10 journées parfaites',perf>=10],
    ['#ff8a3d','fire','En feu','Série de 3 jours',best>=3],
    ['#ff8a3d','fire','Semaine solide','Série de 7 jours',best>=7],
    ['#ff8a3d','fire','Inarrêtable','Série de 30 jours',best>=30],
    ['#2f7be0','drop','Bien hydraté','7 jours à 2,5 L',water>=7],
    ['#8d95c6','scale','Premier boss','1re pesée',log.length>=1],
    ['#5b85ff','arm','Premier rep','Valider 1 séance de muscu',ns>=1],
    ['#5b85ff','arm','Semaine PPL complète','Push + Legs + Pull la même semaine',fullW],
    ['#5b85ff','arm','Habitué de la salle','25 séances',ns>=25],
    ['#ff5a4e','crown','Machine de guerre','70 séances (le programme complet)',ns>=70],
    ['#ff8a3d','star','Record perso','Battre 1 record',npr>=1],
    ['#ff8a3d','star','Chasseur de records','25 records battus',npr>=25],
    ['#ff5a4e','arm','Club poids du corps','1RM estimé au couché ≥ ton poids',bb>0&&bb>=w],
    ['#ff5a4e','arm','Jambes de padel','1RM estimé au squat ≥ 1,5 × ton poids',sq>0&&sq>=1.5*w],
    ...MS.map((m,i)=>[i<5?'#3d6bff':'#ff5a4e',i<5?'arm':'crown',`Palier ${i+1}`,`${fmt(m,1)} kg (mois ${i+1})`,w>=m]),
    ['#ff5a4e','crown','Objectif 70','70 kg atteints',w>=GOAL],
    ['#8d95c6','star','6 mois bouclés','Aller au bout du programme',TODAY>=endDate()],
    ['#8d95c6','star','Niveau 5','Atteindre le niveau 5',lv>=5],
    ['#2f7be0','cart','Butin complet','Cocher toute la liste de courses',!!store.get('lootDone',0)]
  ];
  $('badges').innerHTML=B.map(([c,i,n,d,ok])=>`<div class="badge ${ok?'':'lock'}">${ART.medal(c,ART.ICON[i])}<b>${n}</b><span>${ok?'Débloqué':d}</span></div>`).join('');
  const xp=totalXP(),l=level(xp);
  $('levels').innerHTML=NAMES.map((n,i)=>`<div class="${i===l?'me':''}"><span>Niv. ${i+1} · ${n}</span><span>${fmt(THR[i])} XP</span></div>`).join('');
}

$('r-start').addEventListener('change',e=>{const v=e.target.value;if(!v)return;start=v;store.set('start',v);if(db&&ready)db.doc(`data/users/${uid}/reglages`).set({start:v}).catch(()=>{});drawRoad();drawDay();drawChart();hud();drawBadges()});
/* ---------- chargement compte ---------- */
function mergeDay(a,b){return{d:a.d,m:[...new Set([...(a.m||[]),...(b.m||[])])],w:Math.max(a.w||0,b.w||0),cr:(a.cr||b.cr)?1:0,sl:(a.sl||b.sl)?1:0}}
(async()=>{
  const local=msg=>{$('f-st').textContent=msg||'Données gardées sur cet appareil uniquement.'};
  const timer=setTimeout(()=>{if(!ready)local()},10000);
  try{
    const c=window.claude;if(!c||!c.use){clearTimeout(timer);local();return}
    const [d,u]=await Promise.all([c.use('db'),c.use('user')]);
    if(!d||!u){clearTimeout(timer);local();return}
    uid=await u.id();db=d;
    let firstJ=true,firstP=true,firstS=true;
    db.doc(`data/users/${uid}/reglages`).get().then(sn=>{const v=sn.exists&&sn.data().start;if(v){start=v;store.set('start',v)}else if(store.get('start',null))db.doc(`data/users/${uid}/reglages`).set({start}).catch(()=>{});drawRoad();drawDay();drawChart();hud()}).catch(()=>{});
    db.collection(`data/users/${uid}/lists/jours`).onSnapshot(s=>{clearTimeout(timer);
      if(s.metadata&&s.metadata.fromCache&&!s.docs.length)return;
      const remote={};s.docs.forEach(x=>{const v=x.data();if(v&&v.d)remote[v.d]=v});
      if(firstJ){firstJ=false;ready=true;
        for(const [k,v] of Object.entries(days)){const m=remote[k]?mergeDay(remote[k],v):v;
          if(!remote[k]||JSON.stringify(mergeDay(remote[k],m))!==JSON.stringify(mergeDay(remote[k],remote[k]))){remote[k]=m;db.doc(`data/users/${uid}/lists/jours/${k}`).set({...m,at:Date.now()}).catch(()=>{})}}}
      days=remote;store.set('days',days);drawDay();drawBadges();
    },()=>{clearTimeout(timer);db=null;local()});
    db.collection(`data/users/${uid}/lists/pesees`).onSnapshot(s=>{
      if(s.metadata&&s.metadata.fromCache&&!s.docs.length)return;
      const remote=s.docs.map(x=>x.data()).filter(v=>v&&v.d);
      if(firstP){firstP=false;const ids=new Set(remote.map(r=>r.d));log.filter(l=>!ids.has(l.d)).forEach(m=>{remote.push(m);db.doc(`data/users/${uid}/lists/pesees/${m.d}`).set(m).catch(()=>{})})}
      log=remote;store.set('log',log);drawLog();
      $('f-st').textContent='Tes repas et pesées sont enregistrés dans ton compte (privés).';
    },()=>{});
    db.collection(`data/users/${uid}/lists/seances`).onSnapshot(s=>{
      if(s.metadata&&s.metadata.fromCache&&!s.docs.length)return;
      const r={};s.docs.forEach(x=>{const v=x.data();if(v&&v.k)r[v.k]=v});
      if(firstS){firstS=false;for(const k in seances)if(!r[k]){r[k]=seances[k];db.doc(`data/users/${uid}/lists/seances/${k}`).set(seances[k]).catch(()=>{})}}
      seances=r;store.set('seances',seances);if($('s-muscu').classList.contains('on'))drawMuscu();drawDay();drawBadges();
    },()=>{});
  }catch(err){clearTimeout(timer);db=null;local()}
})();

/* ---------- navigation ---------- */
const TABS=['jour','muscu','programme','semaine','recettes','courses','proteines','boss','trophees','guide'];
const GSUB=['besoins','timing','hydratation','supplements','sources'];
function route(){const h=location.hash.slice(1);const t=TABS.includes(h)?h:GSUB.includes(h)?'guide':'jour';
  TABS.forEach(x=>$('s-'+x).classList.toggle('on',x===t));
  document.querySelectorAll('#nav a').forEach(a=>{const on=a.getAttribute('href')==='#'+t;a.classList.toggle('on',on);if(on&&h)a.scrollIntoView({block:'nearest',inline:'nearest'})});
  if(t==='boss')drawChart();
  if(t==='muscu')drawMuscu();
  if(GSUB.includes(h))$('g-'+h).scrollIntoView({block:'start'});else if(h)$('nav').scrollIntoView({block:'start'});
}
addEventListener('hashchange',route);
drawRoad();drawDay();drawLog();route();
}
