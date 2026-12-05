/* ===== v9 : le concours du dimanche (vrai calendrier) : 3 juges au service du soir, une médaille ===== */
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();};
const isSunday=()=>new Date().getDay()===0||/[?&]dimanche=1/.test(location.search);
const MED=[['or','Médaille d\'or','#F2B90F',10],['argent','Médaille d\'argent','#C9D2D8',7],['bronze','Médaille de bronze','#D98A4E',4]];
var JUDGE=0;
const _custSVG=custSVG;custSVG=function(s,t,m){return _custSVG(s,t==='juge'?'critique':t,m);};
if(!S.cnt)S.cnt={last:'',on:null,med:{}};
function cntOpen(){return isSunday()&&S.day>=3&&S.cnt.last!==dayKey();}
const medSVG=c=>`<svg viewBox="0 0 64 64" aria-hidden="true"><path d="M20 4h10l4 20h-10zM44 4H34l-4 20h10z" fill="#3E7CC9" ${OLd}/><circle cx="32" cy="40" r="18" fill="${c}" ${OLd}/><circle cx="32" cy="40" r="11" fill="none" stroke="${O}" stroke-width="2" opacity=".45"/><path d="M32 32l2.6 5.4 5.9.8-4.3 4.1 1 5.8-5.2-2.8-5.2 2.8 1-5.8-4.3-4.1 5.9-.8z" fill="#FFF6E6" stroke="${O}" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
/* Le concours démarre avec le service du dimanche */
const _startPhase3=startPhase;startPhase=function(p){if(p==='soir'){if(cntOpen()){S.cnt.on={n:0,done:0,pts:0,list:[]};JUDGE=0;}else S.cnt.on=null;}_startPhase3(p);
  if(p==='soir'&&S.cnt.on)setTimeout(()=>toast('Concours du dimanche : trois juges viennent goûter ce soir. Sers-les vite, à prix juste.'),1200);};
const _serviceStep2=serviceStep;serviceStep=function(dt){const C=S.cnt.on;
  if(C&&C.n<3){const T=phT('soir'),at=[.85,.6,.35][C.n];if(S.pt<=T*at){C.n++;JUDGE=1;}}
  _serviceStep2(dt);};
PAT.juge=9;TAG.juge='Juge';
function judgeDone(c,pts){const C=S.cnt.on;if(!C||c._jd)return;c._jd=1;C.done++;C.pts+=pts;C.list.push(pts);
  const el=custEl(c);if(el){const r=el.getBoundingClientRect();flyText(r.left+r.width/2,r.top-10,pts?`${'★'.repeat(pts)}`:'Parti…',pts?'good':'bad');}
  if(pts>=3)Snd.cheer();
  if(C.done>=3)setTimeout(judgeEnd,900);}
function judgeEnd(quiet){const C=S.cnt.on;if(!C)return;S.cnt.on=null;S.cnt.last=dayKey();const m=MED.find(x=>C.pts>=x[3]);
  const rw=m?{or:1500,argent:800,bronze:400}[m[0]]*(1+S.palier):0;if(m){S.cnt.med[m[0]]=(S.cnt.med[m[0]]||0)+1;S.money+=rw;S.keys+=m[0]==='or'?2:1;S.rep+=m[0]==='or'?5:m[0]==='argent'?3:1;Snd.fanfare();}
  renderTop();save();
  if(quiet){toast(m?`Concours du dimanche : ${m[1].toLowerCase()} (${C.pts} étoiles sur 12) !`:`Concours du dimanche : ${C.pts} étoiles sur 12, pas de médaille cette fois.`);return;}
  openSheet(`<div class="cn-top"><div class="cn-pic jmed">${m?medSVG(m[2]):medSVG('#EADFCB')}</div><div><h2>${m?m[1]:'Pas de médaille'}</h2><p class="sub">Concours du dimanche · ${C.pts} étoiles sur 12</p></div></div>`+
    `<div class="card"><div class="row jrow">${C.list.map((p,i)=>`<div class="jj"><b>Juge ${i+1}</b><span>${p?'★'.repeat(p)+'<i>'+'★'.repeat(4-p)+'</i>':'Parti sans manger'}</span></div>`).join('')}</div></div>`+
    (m?`<p class="note c">Tu gagnes ${eur(rw)}, ${m[0]==='or'?'2 clés':'1 clé'} et de la réputation. Ta médaille est accrochée dans la salle.</p>`:`<p class="note c">Pour une médaille : sers les juges vite, à prix juste. Revanche dimanche prochain.</p>`)+
    `<button class="btn wide" data-act="close">${m?'Génial':'D\'accord'}</button>`);}
/* Les points d'un juge : 1 pour le plat, jusqu'à 2 pour la vitesse, 1 si le prix est juste */
const _serveSit2=serveSit;serveSit=function(c,fly){if(c.k==='juge'&&c.st==='sit'){const f=c.t/c.max,sp=f>.72?2:f>.4?1:0,r=S.prices[c.d]||1;_serveSit2(c,fly);judgeDone(c,1+sp+(r<=1.05?1:0));return;}_serveSit2(c,fly);};
const _leave=leave;leave=function(c){if(c.k==='juge')judgeDone(c,0);_leave(c);};
/* Fin du service avant que tous les juges soient passés : on compte ce qu'on a */
const _endPhase2=endPhase;endPhase=function(){const C=S.cnt.on;if(S.phase==='soir'&&C){while(C.done<3){C.done++;C.list.push(0);}judgeEnd(true);_endPhase2();return;}_endPhase2();};
const _U3=U;U=function(k){if(k==='judges'){const C=S.cnt.on;return C&&S.phase==='soir'?`Juges ${C.done}/3`:'';}return _U3(k);};
/* Les médailles gagnées, accrochées au mur et dans la salle */
function medRow(){const M=S.cnt.med;const L=MED.filter(m=>M[m[0]]);if(!L.length)return '';
  return `<div class="card meds"><div class="row"><div class="grow"><div class="nm">Tes médailles du dimanche</div><div class="ds">${L.map(m=>`${M[m[0]]} ${m[0]}`).join(' · ')}</div></div><div class="mrow">${L.map(m=>`<i>${medSVG(m[2])}</i>`).join('')}</div></div></div>`;}
function cntCard(){if(!cntOpen())return '';return `<div class="card cntc"><div class="row"><div class="dic">${medSVG('#F2B90F')}</div><div class="grow"><div class="nm">Concours du dimanche</div><div class="ds">Ce soir, trois juges viennent goûter. Sers-les vite, à prix juste : médaille d'or à 10 étoiles sur 12.</div></div></div></div>`;}
const _decoLayer=decoLayer;decoLayer=function(){let h=_decoLayer();const L=MED.filter(m=>S.cnt&&S.cnt.med[m[0]]);
  if(L.length&&S.palier>=1)h+=`<svg class="hb hdc" viewBox="0 0 390 430" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${L.map((m,i)=>`<svg x="${302+i*21}" y="64" width="22" height="22" viewBox="0 0 64 64">${medSVG(m[2]).replace(/^<svg[^>]*>|<\/svg>$/g,'')}</svg>`).join('')}</svg>`;
  return h;};
const _salleView2=VIEWS.salle;VIEWS.salle=function(){let h=_salleView2();if(S.phase==='soir'&&salleSub==='salle')return h.replace('<span class="chipx rush"','<span class="chipx jg" data-u="judges"></span><span class="chipx rush"');
  if(salleSub==='salle')return h.replace('<div class="frame">',cntCard()+'<div class="frame">')+medRow();return h;};
CARNET.push(['trophy','Le concours du dimanche','Chaque dimanche (le vrai), trois juges viennent au service du soir. Chacun donne jusqu\'à 4 étoiles : 1 pour le plat, 2 si tu sers vite, 1 si le prix est juste. 10 étoiles : l\'or. Les médailles s\'accrochent dans la salle.']);
