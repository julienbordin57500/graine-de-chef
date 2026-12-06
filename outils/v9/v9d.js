/* ===== v9 : le service en plein écran, le passe (le bon plat au bon client), clients pressés et indécis ===== */
let salleSub='salle',PASS={d:null,c:null};
/* Dessin d'un plat sans l'ombre par masque : dans Safari, le masque ratait parfois et laissait un carré sombre derrière les bulles */
const artF=id=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ART[id]}</svg>`;
function salleSeg(){const svc=S.phase==='soir',L=[['salle',svc?'Le service':'La salle','cloche'],['carte','La carte','list']];if(shopOpen())L.push(['amen','Aménager','deco']);
  return `<div class="pseg sseg">${L.map(([k,n,i])=>`<button class="${salleSub===k?'on':''}" data-act="ssub:${k}">${ik(i)}<span>${n}</span>${k==='carte'?'<i class="sdot" data-u="odot"></i>':''}</button>`).join('')}</div>`;}
function boardHTML(){let h=`<div class="board"><div class="bt">La carte<small>${S.carte.length} / ${slots()} plats</small></div>`;
  for(const id of S.carte)h+=`<div class="brow"><div class="row"><div class="dish">${art(id)}</div><div class="grow"><div class="bn">${REC[id].n}</div><div class="bs">Stock <b data-u="inv:${id}"></b> · vaut ${eur(fairOf(id))}</div></div><button class="xbtn" data-act="carteDel:${id}" aria-label="Retirer de la carte">${li('x')}</button></div>`+
    `<div class="prow"><span class="pl" data-u="plabel:${id}"></span><div class="stepper"><button class="sbtn" data-act="pminus:${id}" data-can="pminus:${id}" aria-label="Baisser le prix">${li('minus')}</button><b data-u="price:${id}"></b><button class="sbtn" data-act="pplus:${id}" data-can="pplus:${id}" aria-label="Monter le prix">${li('plus')}</button></div></div></div>`;
  if(!S.carte.length)h+=`<p class="bs" style="text-align:center;margin:12px 0">Ta carte est vide : les clients repartent sans rien.</p>`;
  if(S.carte.length<slots())h+=`<button class="addb" data-act="carteAdd" data-can="add">${li('plus')}Ajouter un plat</button>`;
  return h+`</div>`;}
function hallHTML(){return `<div class="hall go">${hallBG()}${decoLayer()}`+SEATP.map(([x,y],i)=>`<div class="chr${i<nSeats()?'':' off'}" style="left:${x}%;top:${y}%">${chairSVG()}</div>`).join('')+
  SEATP.map(([x,y],i)=>`<div class="tbl${i<nSeats()?'':' off'}" data-seat="${i}" style="left:${x}%;top:${y}%;z-index:${2+2*(i>>1)}">${tableSVG()}${centreArt()}<div class="plate"></div><svg class="hands" viewBox="0 0 92 50" aria-hidden="true"></svg><button class="coins" data-coin="${i}" aria-label="Ramasser les pièces"></button></div>`).join('')+`</div>`;}
function passHTML(){const ds=S.carte;if(ds.length===1)PASS.d=ds[0];if(PASS.d&&!ds.includes(PASS.d))PASS.d=null;
  return `<div class="pass2"><div class="p2h"><span class="p2t o2">Le passe</span><span class="p2s">${ds.length>1?'Touche un plat, puis le client qui le veut':'Touche un client assis pour le servir'}</span></div><div class="p2k">`+
    ds.map(d=>`<button class="tok2${PASS.d===d?' sel':''}" data-act="pick:${d}" data-dish="${d}" aria-label="${REC[d].n}">${artF(d)}<b data-u="tok:${d}"></b></button>`).join('')+`</div></div>`;}
function salleView(){const svc=S.phase==='soir';if(salleSub==='amen'&&!shopOpen())salleSub='salle';let h=salleSeg();
  if(salleSub==='carte')return h+(svc?`<p class="note c pill">Le service est en pause pendant que tu règles ta carte.</p>`:'')+orderCard()+boardHTML();
  if(salleSub==='amen')return h+(svc?`<p class="note c pill">Le service est en pause pendant que tu aménages.</p>`:'')+`<div class="list">${upgRow('tables')}${upgRow('serveur')}${upgRow('deco')}${upgRow('vitrine')}</div>`+secT(S.palier<3?'Agrandir':'Nouveau resto')+palierCard();
  if(svc){if(S.night){const N=NIGHTS[S.night.k];h+=`<div class="nban" style="--nc:${N.c}">${ik(N.ic)}<span data-u="night"></span></div>`;}
    h+=`<div class="svc2"><span class="o2" data-u="cpm"></span><span class="chipx" data-u="combo"></span><span class="chipx rush" data-u="rush"></span><div class="fv"><i data-bar="fever"></i></div></div>`;
    return h+hallHTML()+passHTML();}
  return h+title(restoName(S.palier),`<p class="cpm o2" data-u="cpm"></p>`)+goalBar()+`<div class="frame"><div class="scene">${sceneSVG()}</div></div>`+
    pill(S.carte.length?'Les clients arrivent pendant le service du soir. La carte et les prix se règlent dans « La carte ».':'Ajoute au moins un plat à ta carte, dans « La carte ».')+orderCard()+(shopOpen()?'':shopPill());}
VIEWS.salle=salleView;
function svcSync(){document.body.classList.toggle('svcfull',S.phase==='soir'&&tab==='salle'&&salleSub==='salle');}
const _renderTab=renderTab;renderTab=function(a){_renderTab(a);svcSync();};
const _renderPhase=renderPhase;renderPhase=function(){_renderPhase();svcSync();};
const _startPhase=startPhase;startPhase=function(p){if(p==='soir'){salleSub='salle';PASS={d:null,c:null};}_startPhase(p);svcSync();};
const _phaseStep=phaseStep;phaseStep=function(dt){if(S.phase==='soir'&&tab==='salle'&&salleSub!=='salle'&&!document.hidden)return;_phaseStep(dt);};
const _U=U;U=function(k){if(k==='odot')return CAN('ord')?'1':'';if(k==='pt'&&S.phase==='soir'&&tab==='salle'&&salleSub!=='salle')return 'Pause';return _U(k);};
/* Le passe : on choisit le plat, puis le client (ou l'inverse). Avec un seul plat à la carte, on touche juste le client. */
function passSync(){document.querySelectorAll('.tok2').forEach(b=>b.classList.toggle('sel',b.dataset.dish===PASS.d));
  document.querySelectorAll('.hall .cust[data-cid]').forEach(el=>{const c=qFind(+el.dataset.cid);const sit=!!c&&c.st==='sit';
    el.classList.toggle('want',sit&&!!PASS.d&&S.carte.length>1&&c.d===PASS.d);el.classList.toggle('pick',sit&&PASS.c===c.id);});}
/* Ce qui est devant passe devant : le client d'une rangée passe au-dessus de la table de la rangée d'avant (petits écrans) */
function custZ(){const h=$('.hall');if(!h)return;for(const c of S.queue){const el=h.querySelector(`.cust[data-cid="${c.id}"]`);if(el)el.style.zIndex=(c.st==='sit'||c.st==='eat')&&c.seat!=null?1+2*(c.seat>>1):1;}}
const _hallSync=hallSync;hallSync=function(g,i){_hallSync(g,i);custZ();passSync();};
function wrongDish(c){hallFx(c,'wrong');Snd.no();S.combo=0;c.t=Math.max(.6,c.t-1.5);PASS.c=null;passSync();}
hallTap=function(e){if(S.phase!=='soir')return;const tg=dropTarget(e.clientX,e.clientY);if(!tg)return;const c=qFind(+tg.dataset.cid);if(!c||c.st!=='sit')return;
  if(S.carte.length===1||PASS.d===c.d){serveSit(c,true);PASS.c=null;passSync();return;}
  if(!PASS.d){PASS.c=c.id;passSync();Snd.tap();const t=document.querySelector(`.tok2[data-dish="${c.d}"]`);if(t)t.animate([{transform:'none'},{transform:'translateY(-10px)'},{transform:'none'}],{duration:320,easing:'ease-out'});return;}
  wrongDish(c);};
ACT9.pick=d=>{if(PASS.c){const c=qFind(PASS.c);PASS.c=null;if(c&&c.st==='sit'&&S.phase==='soir'){PASS.d=d;if(c.d===d)serveSit(c,true);else wrongDish(c);passSync();return;}}
  PASS.d=PASS.d===d&&S.carte.length>1?null:d;Snd.plate(.5);passSync();const b=document.querySelector(`.tok2[data-dish="${d}"]`);if(b)b.animate([{transform:'translateY(0)'},{transform:'translateY(-8px) scale(1.06)'},{transform:'translateY(-6px)'}],{duration:220,easing:'ease-out'});};
ACT9.ssub=k=>{if(k!==salleSub)Snd.tab();salleSub=k;renderTab();};
/* Nouveaux clients : pressés (gros pourboire, peu de patience) et indécis (changent d'avis une fois) */
PAT.presse=5.5;PAT.indecis=10;TAG.presse='Pressé';TAG.indecis='Hésite';
const _serviceStep=serviceStep;serviceStep=function(dt){_serviceStep(dt);
  for(const c of S.queue){if(c.k!=='indecis'||c.st!=='sit'||c.ch||c.max-c.t<2.6)continue;c.ch=1;
    const alt=S.carte.filter(d=>d!==c.d&&inSeason(d)&&(S.inv[d]||0)>=1);if(!alt.length)continue;const d2=alt[Math.random()*alt.length|0];
    S.inv[c.d]=(S.inv[c.d]||0)+1;S.inv[d2]-=1;c.d=d2;c.price=priceOf(d2);c.t=Math.min(c.max,c.t+2.5);
    const el=custEl(c);if(el){const b=el.querySelector('.bub>svg');if(b)b.outerHTML=artF(d2);const bb=el.querySelector('.bub');if(bb)bb.animate([{transform:'rotateY(0)'},{transform:'rotateY(90deg)'},{transform:'rotateY(0)'}],{duration:360});
      const r=el.getBoundingClientRect();flyText(r.left+r.width/2,r.top-6,'Finalement…','good');}
    passSync();}};
TUT.soir=['Le soir, les clients arrivent. Chacun montre dans sa bulle le plat qu\'il veut.','Touche le plat au passe, en bas, puis le client qui le veut. Avec un seul plat à la carte, touche juste le client.','Plus tu sers vite, plus le pourboire est gros. Et ramasse les pièces sur les tables !'];
SIGN.soir={k:'Soir',ic:'moon',c:'#B9C2F2',t:'Le coup de feu',b:'Ouvrir le resto',l:[['cloche','Au passe, touche un plat, puis le client qui le veut. Servi vite : gros pourboire.'],['clock','Les clients pressés paient plus. Les indécis changent d\'avis : regarde bien les bulles.','defis'],['cafe','Une tasse sur les pièces ? Touche-les vite : le café rapporte en plus.','cafe'],['coin','Ramasse vite les pièces laissées sur les tables.','!cafe'],['fire','Enchaîne 8 clients sans erreur : coup de feu, tout rapporte double.']]};
CARNET[4][2]='Chaque client montre son plat dans une bulle. Au passe, touche le plat, puis le client (ou l\'inverse). Mauvais plat : le client s\'impatiente et ta série repart à zéro. Huit clients d\'affilée lancent un coup de feu. Les clients pressés paient plus, les indécis changent d\'avis une fois.';
