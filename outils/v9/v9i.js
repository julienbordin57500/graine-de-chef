/* ===== v9 : les animaux de la ferme, en léger : de vrais cris à la récolte et une basse-cour qui vit au potager ===== */
const ANIS={oeuf:'cluck',viande:'moo',fromage:'moo',truffe:'oink'};
const _harvest2=harvest;harvest=function(id,el,e){const a=S.inv[id];_harvest2(id,el,e);if(ANIS[id]&&S.inv[id]>a)Snd[ANIS[id]](.8);};
let aniT=0;
setInterval(()=>{if(tab!=='potager'||document.hidden||!Audio9.on||TALK)return;aniT++;if(aniT<12)return;
  const L=Object.keys(ANIS).filter(k=>S.unlockedItems[k]);if(!L.length||Math.random()>.08)return;aniT=0;Snd[ANIS[L[Math.random()*L.length|0]]](.45);},1000);
/* ===== Les nouveautés de la v9, racontées une fois par Mamie aux parties déjà commencées ===== */
const NEWS9=['Du nouveau à la ferme-auberge ! Le soir, la salle prend tout l\'écran. Au passe, touche un plat, puis le client qui le veut.','Dans la salle, « Ma salle » : donne un nom à ton resto, choisis les nappes, les murs et la déco.','Les habitants vont te faire des demandes. Rends-leur service : ils t\'offriront un cadeau pour ta salle. Leur carte est dans le domaine.','Chaque matin, regarde la météo au marché. Et le dimanche, trois juges viennent goûter : vise la médaille d\'or !'];
const _startFlow=startFlow;startFlow=function(ms){if(!S.tut.v9&&S.day>2&&!DEMO&&!TESTING){S.tut.v9=1;setTimeout(()=>talk(NEWS9,()=>{save();_startFlow(200);}),(ms||0)+200);return;}_startFlow(ms);};
/* ===== Pistache, le chat du resto : il dort dans la salle pendant le service ; une caresse par soir = +1 à la série ===== */
SFX.meow=[['miaou.mp3'],.5,900,.06];Snd.meow=v=>Audio9.play('meow',v);
const catSVG=aw=>`<svg viewBox="0 0 64 44" aria-hidden="true"><ellipse cx="34" cy="40" rx="26" ry="4" fill="#000" opacity=".14"/><path d="M50 34c8 0 10-10 4-12" fill="none" stroke="${O}" stroke-width="6" stroke-linecap="round"/><path d="M50 34c8 0 10-10 4-12" fill="none" stroke="#F2A65A" stroke-width="3" stroke-linecap="round"/><ellipse cx="34" cy="30" rx="20" ry="11" fill="#F2A65A" ${OLd}/><path d="M30 21q4 8 0 18M40 20q3 9 0 19" stroke="#D9803A" stroke-width="2.5" fill="none"/><path d="M8 22l1-9 6 6M18 19l6-6 1 9" fill="#F2A65A" ${OLd}/><circle cx="16" cy="28" r="10" fill="#F2A65A" ${OLd}/>`+
  (aw?`<circle cx="12.5" cy="27" r="1.8" fill="${O}"/><circle cx="19.5" cy="27" r="1.8" fill="${O}"/>`:`<path d="M10.5 27.5q2 1.6 4 0M17.5 27.5q2 1.6 4 0" stroke="${O}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`)+`<path d="M15 31l1 1 1-1" stroke="${O}" stroke-width="1.4" fill="none"/></svg>`;
const _decoLayer2=decoLayer;decoLayer=function(){let h=_decoLayer2();if(S.day>=3&&(S.phase==='soir'||catPrev))h+=`<div class="cat9" aria-label="Pistache, le chat du resto">${catSVG(false)}</div>`;return h;};
var catPrev=0;
const _sheetDeco9=sheetDeco;sheetDeco=function(k){catPrev=1;try{_sheetDeco9(k);}finally{catPrev=0;}};
function catTap(el,e){Snd.meow();el.innerHTML=catSVG(true);clearTimeout(el._t);el._t=setTimeout(()=>{el.innerHTML=catSVG(false);},1600);
  el.animate([{transform:'none'},{transform:'translateY(-8px) scale(1.06)'},{transform:'none'}],{duration:340,easing:'cubic-bezier(.2,.9,.3,1.3)'});
  if(S.phase!=='soir')return;const r=el.getBoundingClientRect();if(!S.today.cat){S.today.cat=1;S.combo++;flyText(r.left+r.width/2,r.top,'Pistache ronronne : série +1','good');update();}else flyText(r.left+r.width/2,r.top,'Ronron…','good');}
document.addEventListener('pointerdown',e=>{const c=e.target.closest('.cat9');if(!c)return;e.stopPropagation();catTap(c,e);},true);
CARNET.push(['heart','Pistache, le chat','Le soir, Pistache dort dans la salle. Une caresse par service : il ronronne et ta série gagne un client.']);
CREDITS.push('Miaulement de Pistache : tuberatanka (Freesound, domaine public CC0).');
