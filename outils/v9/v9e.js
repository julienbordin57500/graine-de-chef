/* ===== v9 : Ma salle (nom, nappes, murs, objets) et les demandes des villageois ===== */
const NAPPES=[['','D\'origine',''],['rouge','Rouge','#E5483B'],['bleu','Bleu','#3E7CC9'],['vert','Vert','#4E9F3D'],['jaune','Jaune','#F2A516'],['rose','Rose','#D9418C']];
const PEINT=[['','D\'origine',''],['creme','Crème','#FFF1D6'],['sauge','Sauge','#D5E6C8'],['ciel','Ciel','#D3E6F2'],['brique','Brique','#F2C2A8'],['nuit','Nuit','#3A4870']];
const lookN=()=>{const n=NAPPES.find(x=>x[0]===(S.look&&S.look.nappe));return n?n[2]:'';};
const lookW=()=>{const n=PEINT.find(x=>x[0]===(S.look&&S.look.mur));return n?n[2]:'';};
const escH=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function restoName(p){const n=S.look&&S.look.nom;return n?escH(n):PAL[p].n;}
/* Les objets : g = cadeau du villageois n° g (on ne peut pas l'acheter) */
const DECO={
  bougie:{s:'centre',n:'Bougies',b:'pat',v:.04,c:600},
  corbeille:{s:'centre',n:'Corbeille de pain',b:'tip',v:.05,c:2500},
  confiture:{s:'centre',n:'Les confitures de Lucette',b:'pat',v:.1,g:0},
  ardoise:{s:'centre',n:'L\'ardoise d\'Inès',b:'price',v:.04,g:3},
  bouquet:{s:'centre',n:'Le bouquet de Rosa',b:'tip',v:.1,g:7},
  plante:{s:'coin',n:'Plante verte',b:'pat',v:.05,c:900},
  citron:{s:'coin',n:'Citronnier',b:'tip',v:.07,c:6000},
  dessin:{s:'coin',n:'Le dessin de Jojo',b:'tip',v:.08,g:4},
  ficus:{s:'coin',n:'Le ficus de Fatou',b:'pat',v:.1,g:5},
  bouee:{s:'coin',n:'La bouée de Gégé',b:'price',v:.04,g:6},
  ampoules:{s:'plafond',n:'Guirlande d\'ampoules',b:'tip',v:.05,c:1500},
  lampions:{s:'plafond',n:'Lampions',b:'pat',v:.07,c:8000},
  fanions:{s:'plafond',n:'Les fanions du maire',b:'price',v:.05,g:1},
  cartes:{s:'plafond',n:'Les cartes postales de Paulo',b:'tip',v:.08,g:2}
};
const SLOTN={centre:'Sur les tables',coin:'Dans le coin',plafond:'Au plafond'};
const GIFT=['confiture','fanions','cartes','ardoise','dessin','ficus','bouee','bouquet'];
function decoB(k){if(!S||!S.look)return 1;let m=1;for(const s of ['centre','coin','plafond']){const d=DECO[S.look[s]];if(d&&d.b===k&&S.own[S.look[s]])m*=1+d.v;}return m;}
const OLd=`stroke="${O}" stroke-width="2.5" stroke-linejoin="round"`;
/* Petits dessins (64 × 64) */
const DART={
  bougie:`<ellipse cx="32" cy="54" rx="22" ry="6" fill="#C9D2D8" ${OLd}/><rect x="19" y="26" width="9" height="26" rx="2" fill="#FFF6E6" ${OLd}/><rect x="36" y="18" width="9" height="34" rx="2" fill="#FFF6E6" ${OLd}/><path d="M23.5 14q-5 7 0 10q5-3 0-10z" fill="#F7B32F" stroke="${O}" stroke-width="2"/><path d="M40.5 6q-5 7 0 10q5-3 0-10z" fill="#F7B32F" stroke="${O}" stroke-width="2"/>`,
  corbeille:`<path d="M12 34h40l-5 20H17z" fill="#C98A4B" ${OLd}/><path d="M14 42h36M16 49h32" stroke="${O}" stroke-width="1.6" opacity=".5"/><ellipse cx="24" cy="31" rx="10" ry="7" fill="#E9B872" ${OLd}/><ellipse cx="40" cy="30" rx="11" ry="8" fill="#D9A05B" ${OLd}/><path d="M36 27l3 4M41 25l3 4" stroke="${O}" stroke-width="1.6"/>`,
  confiture:`<rect x="10" y="28" width="20" height="26" rx="4" fill="#D9418C" ${OLd}/><path d="M9 28h22l-2-7H11z" fill="#FFF6E6" ${OLd}/><path d="M11 22l20 0" stroke="#E5483B" stroke-width="2" stroke-dasharray="3 3"/><rect x="34" y="32" width="20" height="22" rx="4" fill="#F2A516" ${OLd}/><path d="M33 32h22l-2-6H35z" fill="#FFF6E6" ${OLd}/><rect x="14" y="36" width="12" height="8" rx="2" fill="#FFF6E6"/><rect x="38" y="39" width="12" height="7" rx="2" fill="#FFF6E6"/>`,
  ardoise:`<path d="M18 58L24 18M46 58L40 18" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M18 58L24 18M46 58L40 18" stroke="#C98A4B" stroke-width="2" stroke-linecap="round"/><rect x="12" y="10" width="40" height="32" rx="4" fill="#2F3A34" ${OLd}/><path d="M19 20h18M19 27h24M19 34h14" stroke="#FFF6E6" stroke-width="2.4" stroke-linecap="round"/>`,
  bouquet:`<path d="M32 40V22M32 40L22 24M32 40l11-15" stroke="#4E9F3D" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="18" r="7" fill="#D9418C" ${OLd}/><circle cx="20" cy="22" r="6" fill="#F7B32F" ${OLd}/><circle cx="44" cy="22" r="6" fill="#E5483B" ${OLd}/><circle cx="32" cy="18" r="2.4" fill="#FFF6E6"/><path d="M22 38h20l-3 18H25z" fill="#8ED1F2" ${OLd}/>`,
  plante:`<path d="M32 40C20 34 14 22 18 12C26 18 30 28 32 40C34 28 38 16 46 12C50 22 44 34 32 40Z" fill="#5DB443" ${OLd}/><path d="M32 40C26 30 20 28 10 30C14 38 24 42 32 40ZM32 40C38 30 44 28 54 30C50 38 40 42 32 40Z" fill="#4E9F3D" ${OLd}/><path d="M20 40h24l-4 18H24z" fill="#C9653A" ${OLd}/><path d="M18 40h28" stroke="${O}" stroke-width="2.5" stroke-linecap="round"/>`,
  citron:`<path d="M32 44V28" stroke="${O}" stroke-width="5" stroke-linecap="round"/><path d="M32 44V28" stroke="#8A5634" stroke-width="2.5"/><circle cx="32" cy="20" r="16" fill="#4E9F3D" ${OLd}/><circle cx="24" cy="18" r="3.6" fill="#F7E15A" stroke="${O}" stroke-width="1.6"/><circle cx="38" cy="14" r="3.6" fill="#F7E15A" stroke="${O}" stroke-width="1.6"/><circle cx="36" cy="26" r="3.6" fill="#F7E15A" stroke="${O}" stroke-width="1.6"/><path d="M20 44h24l-4 16H24z" fill="#E9E1D2" ${OLd}/>`,
  dessin:`<path d="M16 60L22 12M48 60L42 12M32 12v46" stroke="${O}" stroke-width="4" stroke-linecap="round"/><path d="M16 60L22 12M48 60L42 12" stroke="#C98A4B" stroke-width="2" stroke-linecap="round"/><rect x="11" y="8" width="42" height="34" rx="2" fill="#fff" ${OLd}/><circle cx="43" cy="16" r="4.5" fill="#F7B32F"/><path d="M18 36V26l8-6 8 6v10z" fill="#E5483B" stroke="${O}" stroke-width="1.6"/><path d="M14 38h36" stroke="#5DB443" stroke-width="3"/><path d="M38 36q2-8 4 0" stroke="#3E7CC9" stroke-width="2" fill="none"/>`,
  ficus:`<path d="M32 46V12" stroke="#8A5634" stroke-width="3"/><g fill="#4E9F3D" ${OLd}><ellipse cx="22" cy="18" rx="8" ry="5" transform="rotate(-30 22 18)"/><ellipse cx="42" cy="14" rx="8" ry="5" transform="rotate(30 42 14)"/><ellipse cx="22" cy="32" rx="8" ry="5" transform="rotate(-20 22 32)"/><ellipse cx="42" cy="28" rx="8" ry="5" transform="rotate(25 42 28)"/><ellipse cx="32" cy="8" rx="5" ry="7"/></g><path d="M20 46h24l-3 14H23z" fill="#3E7CC9" ${OLd}/>`,
  bouee:`<circle cx="32" cy="30" r="20" fill="#FFF6E6" ${OLd}/><circle cx="32" cy="30" r="9" fill="${O}" opacity=".18" ${OLd}/><path d="M32 10A20 20 0 0 1 52 30H41A9 9 0 0 0 32 21Z M32 50A20 20 0 0 1 12 30H23A9 9 0 0 0 32 39Z" fill="#E5483B" ${OLd}/><path d="M10 54q22 10 44 0" stroke="#C98A4B" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  ampoules:`<path d="M4 18Q32 34 60 18" fill="none" stroke="${O}" stroke-width="2"/>${[14,32,50].map((x,i)=>`<rect x="${x-3}" y="${i===1?24:20}" width="6" height="5" fill="${O}"/><circle cx="${x}" cy="${i===1?34:30}" r="6" fill="#FFE07A" ${OLd}/>`).join('')}`,
  lampions:`<path d="M4 14Q32 28 60 14" fill="none" stroke="${O}" stroke-width="2"/>${[16,32,48].map((x,i)=>`<ellipse cx="${x}" cy="${i===1?32:28}" rx="8" ry="10" fill="${['#E5483B','#F7B32F','#D9418C'][i]}" ${OLd}/><path d="M${x-5} ${i===1?24:20}h10M${x-5} ${i===1?40:36}h10" stroke="${O}" stroke-width="2"/>`).join('')}`,
  fanions:`<path d="M2 14Q32 26 62 14" fill="none" stroke="${O}" stroke-width="2"/>${[10,24,40,54].map((x,i)=>`<path d="M${x-6} ${16+(i%3?4:1)}h12l-6 14z" fill="${['#3E7CC9','#FFF6E6','#E5483B','#3E7CC9'][i]}" ${OLd}/>`).join('')}`,
  cartes:`<path d="M2 14Q32 26 62 14" fill="none" stroke="${O}" stroke-width="2"/>${[12,32,52].map((x,i)=>`<g transform="rotate(${[-8,4,10][i]} ${x} 30)"><rect x="${x-9}" y="${20+(i===1?4:0)}" width="18" height="13" rx="1.5" fill="${['#8ED1F2','#FFE07A','#C7EDAE'][i]}" ${OLd}/><path d="M${x-5} ${25+(i===1?4:0)}h6" stroke="${O}" stroke-width="1.6"/></g>`).join('')}`
};
const dIco=id=>`<svg viewBox="0 0 64 64" aria-hidden="true">${DART[id]}</svg>`;
/* Le décor posé dans la salle : guirlande au plafond (dans le même repère que le fond) et objet dans le coin */
function decoLayer(){if(!S.look)return '';let h='';const pl=S.own[S.look.plafond]&&S.look.plafond,co=S.own[S.look.coin]&&S.look.coin;
  if(pl){let g='';for(let i=0;i<4;i++)g+=`<svg x="${i*98-2}" y="88" width="102" height="60" viewBox="0 6 64 37" preserveAspectRatio="none">${DART[pl]}</svg>`;
    h+=`<svg class="hb hdc" viewBox="0 0 390 430" preserveAspectRatio="xMidYMin slice" aria-hidden="true">${g}</svg>`;}
  if(co)h+=`<div class="hcoin">${dIco(co)}</div>`;
  return h;}
function centreArt(){const c=S.look&&S.own[S.look.centre]&&S.look.centre;return c?`<i class="cpc">${dIco(c)}</i>`:'';}
/* La fenêtre « Ma salle » */
let decoPrevT=0;
function sheetDeco(keep){const sc=keep?$('#sheet').scrollTop:0,p=S.palier;
  const sw=(L,k)=>`<div class="dsw">${L.map(([id,n,c])=>`<button class="${(S.look[k]||'')===id?'on':''}" data-act="dlook:${k}:${id}" aria-label="${n}"><i style="background:${c||'transparent'}">${c?'':li('x')}</i><span>${n}</span></button>`).join('')}</div>`;
  let h=`<h2>Ma salle</h2><p class="sub">Donne ton style au resto. Les objets aident aussi un peu.</p>`+
    `<div class="hall dprev">${hallBG()}${decoLayer()}`+[[30,62],[72,62]].map(([x,y])=>`<div class="tbl" style="left:${x}%;top:${y}%">${tableSVG()}${centreArt()}</div>`).join('')+`</div>`+
    `<h3>Le nom du resto</h3><div class="dname"><input id="dnom" maxlength="16" value="${escH(S.look.nom||'')}" placeholder="${PAL[p].n}" autocomplete="off" enterkeyhint="done"><button class="btn" data-act="dnom">OK</button></div>`+
    `<h3>Les nappes</h3>${sw(NAPPES,'nappe')}`+(p>=1?`<h3>Les murs</h3>${sw(PEINT,'mur')}`:'');
  for(const s of ['centre','coin','plafond']){h+=`<h3>${SLOTN[s]}</h3><div class="list">`;
    for(const id in DECO){const d=DECO[id];if(d.s!==s)continue;const own=!!S.own[id],on=S.look[s]===id&&own,gift=d.g!=null;
      const btn=on?`<button class="btn alt" data-act="duse:${id}">Ranger</button>`:own?`<button class="btn" data-act="duse:${id}">Mettre</button>`:gift?`<span class="dgift">${ik('heart')}Cadeau</span>`:`<button class="btn" data-act="dbuy:${id}" data-can="dbuy:${id}">${ik('coin')}<span>${fmt(d.c)}</span></button>`;
      h+=`<div class="card${on?' dsel':''}${!own&&gift?' dlock':''}"><div class="row"><div class="dic">${dIco(id)}</div><div class="grow"><div class="nm">${d.n}</div><div class="ds">${BONT[d.b]} +${Math.round(d.v*100)}${NB}%${!own&&gift?` · une demande de ${VIL[d.g].n}`:''}</div></div>${btn}</div></div>`;}
    h+=`</div>`;}
  openSheet(h);$('#sheet').scrollTop=sc;}
ACT9.deco=()=>sheetDeco();
ACT9.dlook=b=>{const [k,id]=b.split(':');S.look[k]=id;Snd.paper();save();sheetDeco(true);if(tab==='salle')renderTab();};
ACT9.dnom=()=>{const v=($('#dnom').value||'').replace(/\s+/g,' ').trim().slice(0,16);S.look.nom=v;Snd.sign();save();toast(v?`Ton resto s'appelle « ${v} »`:'Le nom d\'origine est revenu');sheetDeco(true);if(tab==='salle')renderTab();};
ACT9.dbuy=id=>{const d=DECO[id];if(!d||S.own[id]||d.g!=null||S.money<d.c)return;S.money-=d.c;S.own[id]=1;S.look[d.s]=id;BONC=null;Snd.buy();renderTop();save();sheetDeco(true);if(tab==='salle')renderTab();};
ACT9.duse=id=>{const d=DECO[id];if(!d||!S.own[id])return;S.look[d.s]=S.look[d.s]===id?'':id;BONC=null;Snd.plate(.6);save();sheetDeco(true);if(tab==='salle')renderTab();};
document.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='dnom'){e.preventDefault();ACT9.dnom();}});
/* ===== Les demandes des villageois : une histoire, un délai, un cadeau unique pour ta salle ===== */
const REQT=[
  ['Ma petite-fille vient manger dimanche. Tu me prépares {q} {d} ?','Le club de belote se réunit chez moi. Il me faudrait {q} {d}.','J\'ai le dos en compote, je ne peux pas cuisiner. {q} {d}, mon petit ?'],
  ['C\'est le conseil municipal ce soir. Il me faut {q} {d} pour tout le monde.','On inaugure le nouveau banc de la place ! {q} {d} pour le pot ?','Le préfet passe demain. Montrons-lui notre cuisine : {q} {d}.'],
  ['Ma tournée est longue cette semaine. {q} {d} pour tenir le coup ?','Les collègues de la poste fêtent un départ. {q} {d} ?','Il pleut des cordes sur ma tournée. {q} {d} pour me réchauffer ?'],
  ['Sortie scolaire demain ! Il me faudrait {q} {d} pour la classe.','Kermesse de l\'école samedi : {q} {d} pour le stand ?','Réunion des parents ce soir. {q} {d} pour les accueillir ?'],
  ['C\'est mon anniversaire ! Je voudrais {q} {d}, s\'il te plaît.','On fait une cabane avec les copains. {q} {d} pour le goûter ?','J\'ai eu une bonne note ! Maman dit que j\'ai droit à {q} {d}.'],
  ['Garde de nuit au cabinet : {q} {d} pour l\'équipe ?','Journée de vaccins demain, on n\'aura pas le temps de manger. {q} {d} ?','Une collègue part à la retraite. {q} {d} pour fêter ça ?'],
  ['Je pars pêcher à l\'aube. {q} {d} pour le bateau ?','Concours de pêche au lac ce week-end ! {q} {d} pour les pêcheurs ?','J\'ai raté le gros brochet. Console-moi avec {q} {d}.'],
  ['Un mariage à fleurir samedi : {q} {d} pour les fleuristes ?','La boutique fête ses dix ans ! {q} {d} pour les clientes ?','Grosse livraison de fleurs demain matin. {q} {d} pour l\'équipe ?']
];
function reqRoll(){const r=S.req;
  if(r&&S.day>r.until){const V=VIL[r.v];S.req=null;setTimeout(()=>toast(`${V.n} a fait sans toi cette fois. Une autre demande viendra.`),900);}
  if(S.req||!unl('vil')||S.day<3||Math.random()>.65)return;
  const met=VIL.map((v,i)=>i).filter(i=>(S.vil[i]||0)>0);if(!met.length)return;
  const fresh=met.filter(i=>!S.own[GIFT[i]]),pool=fresh.length?fresh:met,v=pool[Math.random()*pool.length|0];
  const ok=DISHES.filter(id=>S.unlockedRecipes[id]&&inSeason(id)&&REC[id].p<=S.palier);if(!ok.length)return;
  const f=vilFav(VIL[v]),d=ok.includes(f)?f:ok[Math.random()*ok.length|0];
  const q=Math.max(3,Math.round((4+Math.min(S.day,30)*.45)*Math.min(1.5,4/REC[d].t)));
  S.req={v,d,q,until:S.day+2,reward:Math.round(q*fairOf(d)*2),t:Math.random()*3|0};}
function reqCard(){const r=S.req;if(!r)return '';const V=VIL[r.v],g=GIFT[r.v],left=r.until-S.day;
  const dn=REC[r.d].n.toLowerCase(),txt=REQT[r.v][r.t||0].replace('{q} {d}',`${r.q} portions ${/^[aeéèiouyh]/.test(dn)?'d\'':'de '}${dn}`);
  return `<div class="card req"><div class="row"><div class="rq-pic">${custSVG(V.seed,'v'+r.v)}</div><div class="grow"><div class="nm">La demande de ${V.n}</div><div class="ds">« ${txt} »</div></div></div>`+
    `<div class="row rq-b"><div class="dish">${art(r.d)}</div><div class="grow"><div class="nm"><b data-u="req"></b> ${REC[r.d].n}</div><div class="ds">${left<=0?'Dernier jour':`Encore ${left+1} jours`} · ${eur(r.reward)}${S.own[g]?' et une clé':` et ${DECO[g].n.toLowerCase()}`}</div></div><button class="btn" data-act="reqGive" data-can="req">Donner</button></div></div>`;}
ACT9.reqGive=()=>{const r=S.req;if(!r||(S.inv[r.d]||0)<r.q)return;const V=VIL[r.v],g=GIFT[r.v],had=!!S.own[g];
  S.inv[r.d]-=r.q;S.money+=r.reward;S.stats.money=(S.stats.money||0)+r.reward;S.vil[r.v]=(S.vil[r.v]||0)+4;S.req=null;gainXP(15);
  if(had)S.keys++;else S.own[g]=1;Snd.cheer();renderTop();save();renderTab();
  openSheet(`<div class="cn-top"><div class="cn-pic">${custSVG(V.seed,'v'+r.v)}</div><div><h2>Merci !</h2><p class="sub">${V.n} est ravi${[0,3,5,7].includes(r.v)?'e':''}. Tu gagnes ${eur(r.reward)} et son amitié grandit.</p></div></div>`+
    (had?`<div class="card"><div class="row"><div class="dic">${ik('key')}</div><div class="grow"><div class="nm">Une clé du domaine</div><div class="ds">Tu as déjà son cadeau : voici une clé.</div></div></div></div><button class="btn wide" data-act="close">Super</button>`:
    `<div class="card dsel"><div class="row"><div class="dic">${dIco(g)}</div><div class="grow"><div class="nm">${DECO[g].n}</div><div class="ds">Un cadeau pour ta salle · ${BONT[DECO[g].b]} +${Math.round(DECO[g].v*100)}${NB}%</div></div></div></div><button class="btn wide" data-act="dgiftUse:${g}">Le mettre dans la salle</button><button class="btn alt wide" data-act="close">Plus tard</button>`));};
ACT9.dgiftUse=g=>{S.look[DECO[g].s]=g;BONC=null;save();sheetDeco();if(tab==='salle')renderTab();};
const _CAN=CAN;CAN=function(k){if(k==='req')return !!S.req&&(S.inv[S.req.d]||0)>=S.req.q;if(k.startsWith('dbuy:')){const d=DECO[k.slice(5)];return !!d&&S.money>=d.c;}return _CAN(k);};
const _U2=U;U=function(k){if(k==='req')return S.req?`${fmt(Math.min(S.inv[S.req.d]||0,S.req.q))}/${S.req.q}`:'';return _U2(k);};
const _startPhase2=startPhase;startPhase=function(p){if(p==='plan'){try{reqRoll();}catch(e){}}_startPhase2(p);};
/* La salle : la demande en haut, le bouton « Ma salle », et le décor dans le service */
const _salleView=salleView;VIEWS.salle=function(){let h=_salleView();
  const rc=reqCard(),dk=`<button class="btn alt wide dbtn" data-act="deco">${ik('deco')}Ma salle : nom, nappes, déco</button>`;
  if(S.phase==='soir'&&salleSub==='salle')return h;
  if(salleSub==='carte')return h.replace('<div class="board">',rc+'<div class="board">');
  if(salleSub==='amen')return h.replace('<div class="list">',dk+'<div class="list">');
  return h.replace('<div class="frame">',rc+'<div class="frame">').replace(/(<div class="frame">[\s\S]*?<\/div><\/div>)/,'$1'+dk);};
CARNET.push(['deco','Ma salle','Dans la salle, « Ma salle » : choisis le nom de ton resto, la couleur des nappes et des murs. Les objets (sur les tables, dans le coin, au plafond) donnent un petit bonus. Certains sont des cadeaux des villageois.']);
CARNET.push(['heart','Les demandes','De temps en temps, un villageois te demande des plats, avec un délai. Livre-les depuis la salle : il te remercie avec de l\'argent, de l\'amitié et un objet unique pour ta salle.']);
