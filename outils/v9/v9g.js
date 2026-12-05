/* ===== v9 : la météo du jour (selon la saison) : elle change un peu la journée ===== */
const WX={
  soleil:{n:'Grand soleil',d:'Il fait beau : un peu plus de clients ce soir.',svc:1.12},
  nuages:{n:'Ciel couvert',d:'Une journée comme les autres.'},
  pluie:{n:'Pluie',d:'Les légumes repoussent plus vite, mais il y a un peu moins de clients.',grow:1.35,svc:.9,amb:'pluie'},
  orage:{n:'Orage',d:'Moins de clients, mais ceux qui viennent laissent de gros pourboires.',svc:.8,tip:1.3,amb:'pluie'},
  brouillard:{n:'Brouillard',d:'Les corbeaux n\'y voient rien : pas de vol au potager.'},
  neige:{n:'Neige',d:'Les clients sont bien au chaud : ils attendent plus longtemps.',pat:1.2}
};
const WXP={hiver:{neige:30,nuages:28,brouillard:20,soleil:17,pluie:5},printemps:{soleil:32,nuages:24,pluie:26,orage:6,brouillard:12},ete:{soleil:52,nuages:18,pluie:12,orage:18},automne:{soleil:22,nuages:28,pluie:28,orage:8,brouillard:14}};
const WXI={
  soleil:`<circle cx="32" cy="32" r="13" fill="#FFD25E" ${OLd}/>${[0,45,90,135,180,225,270,315].map(a=>`<path d="M32 9v6" stroke="${O}" stroke-width="3.5" stroke-linecap="round" transform="rotate(${a} 32 32)"/>`).join('')}`,
  nuages:`<path d="M16 46a10 10 0 0 1 2-19.8A14 14 0 0 1 45 24a11 11 0 0 1 3 22z" fill="#FFF6E6" ${OLd}/>`,
  pluie:`<path d="M14 38a9 9 0 0 1 2-17.8A13 13 0 0 1 41 18a10 10 0 0 1 3 20z" fill="#D3E6F2" ${OLd}/><path d="M20 44l-3 8M32 44l-3 8M44 44l-3 8" stroke="#3E7CC9" stroke-width="3.5" stroke-linecap="round"/>`,
  orage:`<path d="M14 36a9 9 0 0 1 2-17.8A13 13 0 0 1 41 16a10 10 0 0 1 3 20z" fill="#9AA7C4" ${OLd}/><path d="M34 34l-8 12h7l-4 12 11-15h-7l4-9z" fill="#FFD25E" ${OLd}/>`,
  brouillard:`<path d="M10 22h34M18 32h38M8 42h40M16 52h30" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M10 22h34M18 32h38M8 42h40M16 52h30" stroke="#E9E1D2" stroke-width="2.5" stroke-linecap="round"/>`,
  neige:`<path d="M14 34a9 9 0 0 1 2-17.8A13 13 0 0 1 41 14a10 10 0 0 1 3 20z" fill="#FFFFFF" ${OLd}/>${[[20,44],[32,50],[44,44],[26,56],[40,57]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3" fill="#fff" stroke="${O}" stroke-width="1.8"/>`).join('')}`
};
const wxIco=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${WXI[k]||WXI.soleil}</svg>`;
const wxF=k=>{const w=WX[S.wx];return w&&w[k]||1;};
function wxRoll(){if(S.day<=2){S.wx='soleil';return;}const P=WXP[SEASON]||WXP.printemps;let t=0;for(const k in P)t+=P[k];let x=Math.random()*t;for(const k in P){x-=P[k];if(x<=0){S.wx=k;return;}}S.wx='nuages';}
if(!S.wx)S.wx='soleil';
const _rollDay=rollDay;rollDay=function(){_rollDay();wxRoll();wxSync();};
/* Effets : clients (svc), pourboires (tip), patience (pat) passent par les bonus ; repousse du potager ; corbeaux */
const _decoB=decoB;decoB=function(k){return _decoB(k)*wxF(k);};
const _ripeRate=RIPE.rate;RIPE.rate=()=>_ripeRate()*wxF('grow');
const _crowSpawn=crowSpawn;crowSpawn=function(){if(S.wx==='brouillard')return;return _crowSpawn.apply(this,arguments);};
window.weatherAmb=()=>{const w=WX[S.wx];return w&&w.amb||'';};
/* Le calque de pluie, de neige ou de brouillard, derrière l'interface */
function wxSync(){let el=document.getElementById('wx');if(!el){el=document.createElement('div');el.id='wx';el.setAttribute('aria-hidden','true');document.getElementById('tint').after(el);}
  el.className='wx-'+(S.wx||'soleil');}
setInterval(()=>{if(S.wx!=='orage'||document.hidden||Math.random()>1/28)return;Snd.thunder();const el=document.getElementById('wx');if(!el)return;
  el.animate([{backgroundColor:'rgba(255,255,255,0)'},{backgroundColor:'rgba(255,255,255,.4)',offset:.12},{backgroundColor:'rgba(255,255,255,0)',offset:.3},{backgroundColor:'rgba(255,255,255,.25)',offset:.42},{backgroundColor:'rgba(255,255,255,0)'}],{duration:900});},1000);
setTimeout(wxSync,0);
/* Au tableau du matin */
function wxCard(){const w=WX[S.wx];if(!w)return '';return `<div class="pev wxc"><div class="pev-ic">${wxIco(S.wx)}</div><div class="grow"><div class="nm">Météo : ${w.n.toLowerCase()}</div><div class="ds">${w.d}</div></div></div>`;}
CARNET.push(['sun','La météo','Chaque matin, le tableau du marché donne la météo du jour, selon la saison. La pluie fait repousser les légumes plus vite, le soleil attire du monde, l\'orage donne de gros pourboires, le brouillard cache le potager aux corbeaux, la neige rend les clients patients.']);
