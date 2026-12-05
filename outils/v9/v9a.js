/* ===== v9 : vraie appli (plein écran, hors ligne), sauvegarde par code, réglages, carnet de Mamie, « Enchaîner » ===== */
var STANDALONE=!!(navigator.standalone||(window.matchMedia&&matchMedia('(display-mode: standalone)').matches));
var TESTING=Q.has('test')||/t8=1/.test(location.search);
var NOSAVE=false,SAVECODE='',PENDING=null;
function swInit(){if(DEMO||TESTING||location.protocol!=='https:'||!('serviceWorker' in navigator))return;
  navigator.serviceWorker.register('sw.js').catch(()=>{});
  try{if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();}catch(e){}}
function startFlow(ms){setTimeout(()=>{if(giftDue())sheetGift();else if(S.phase==='plan')sheetPlan();else if(S.phase==='pause')showSign(S.next||'plan');},ms||0);}
/* Petites icônes au trait (même famille) */
const icoW=d=>`<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO={share:icoW('<path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M6 11H5v9h14v-9h-1"/>'),add:icoW('<rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M12 8v8M8 12h8"/>'),
  copy:icoW('<rect x="8.5" y="8.5" width="12" height="12" rx="3"/><path d="M15.5 8.5V6a2.5 2.5 0 0 0-2.5-2.5H6A2.5 2.5 0 0 0 3.5 6v7A2.5 2.5 0 0 0 6 15.5h2.5"/>'),
  book:icoW('<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5zM4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M9 8h7M9 11.5h5"/>'),
  back:icoW('<path d="M15 5l-7 7 7 7"/>'),reload:icoW('<path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7"/>')};
/* Code de sauvegarde : la partie compressée en texte (GDC2) ou brute (GDC1) */
const b64=u=>{let s='';for(let i=0;i<u.length;i+=8192)s+=String.fromCharCode.apply(null,u.subarray(i,i+8192));return btoa(s);};
async function makeCode(){const j=JSON.stringify(S);
  try{if(window.CompressionStream){const b=await new Response(new Blob([j]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer();return 'GDC2-'+b64(new Uint8Array(b));}}catch(e){}
  return 'GDC1-'+b64(new TextEncoder().encode(j));}
async function readCode(t){const m=String(t||'').replace(/\s+/g,'').match(/GDC([12])-([A-Za-z0-9+/=]+)/);if(!m)return null;
  try{const u=Uint8Array.from(atob(m[2]),c=>c.charCodeAt(0));let j;
    if(m[1]==='2'){if(!window.DecompressionStream)return null;j=await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text();}
    else j=new TextDecoder().decode(u);
    const s=JSON.parse(j);return s&&typeof s==='object'&&s.inv&&s.day>=1?s:null;}catch(e){return null;}}
function copyText(t){if(!t){toast('Un instant…');return;}
  const old=()=>{const a=document.createElement('textarea');a.value=t;a.setAttribute('readonly','');a.style.cssText='position:fixed;left:-999px;top:0;font-size:16px';document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);let ok=false;try{ok=document.execCommand('copy');}catch(e){}a.remove();toast(ok?'Code copié':'Touche le code et copie-le');if(ok)Snd.paper();};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>{toast('Code copié');Snd.paper();},old);else old();}
function sheetSave(){openSheet(`<h2>Sauvegarder ma partie</h2><p class="sub">Ce code contient toute ta partie. Garde-le dans tes notes : il permet de la retrouver, ou de la mettre sur un autre téléphone.</p>`+
  `<textarea class="code" id="saveCode" readonly rows="3">Préparation…</textarea><button class="btn wide" data-act="saveCopy">${ICO.copy}Copier le code</button>`+
  (navigator.share?`<button class="btn alt wide" data-act="saveShare">${ICO.share}Envoyer dans mes notes</button>`:'')+
  `<h3>Remettre une partie</h3><p class="note">Colle un code de partie ici. Ta partie actuelle sera remplacée.</p><textarea class="code" id="loadCode" rows="3" placeholder="Colle le code ici" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>`+
  `<button class="btn alt wide" data-act="loadCode">Charger cette partie</button><button class="btn alt wide" data-act="settings">${ICO.back}Retour</button>`);
  makeCode().then(c=>{SAVECODE=c;const t=$('#saveCode');if(t)t.value=c;});}
async function loadFromCode(){const t=$('#loadCode');const s=await readCode(t&&t.value);if(!s){toast('Ce code ne marche pas');Snd.no();return;}
  PENDING=s;openSheet(`<div class="center">${bigIk('chest')}<h2>Remplacer ta partie ?</h2><p class="sub">Partie du code : jour ${fmt(s.day)}, chef niveau ${s.lvl||1}, ${eur(s.money||0)}.${S.day>1||S.lvl>1?' Ta partie actuelle sera remplacée.':''}</p><button class="btn wide" data-act="loadOk">Oui, charger</button><button class="btn alt wide" data-act="close">Annuler</button></div>`);}
function applySave(s){try{const cur=localStorage.getItem(KEY);if(cur)localStorage.setItem(KEY+'-avant',cur);s.seen=true;s.pwa=1;localStorage.setItem(KEY,JSON.stringify(s));}catch(e){toast('Impossible d\'enregistrer');return;}
  NOSAVE=true;location.reload();}
/* Installer sur l'écran d'accueil (Safari) */
function sheetInstall(first){openSheet(`<div class="center"><div class="appic"><img src="apple-touch-icon.png" alt=""></div><h2>Le jeu sur ton écran d'accueil</h2><p class="sub">Il s'ouvre en plein écran comme une vraie appli, marche sans réseau, et Safari n'efface plus ta partie.</p></div>`+
  `<div class="steps"><div class="stp"><b>1</b><div class="grow"><div class="nm">Copie ta partie</div><div class="ds">L'appli démarre vide : tu y colleras ce code.</div></div><button class="btn sm" data-act="saveQuick">${ICO.copy}Copier</button></div>`+
  `<div class="stp"><b>2</b><div class="grow"><div class="nm">Touche ${ICO.share} dans Safari</div><div class="ds">Le bouton Partager, en bas de l'écran.</div></div></div>`+
  `<div class="stp"><b>3</b><div class="grow"><div class="nm">« Sur l'écran d'accueil » ${ICO.add}</div><div class="ds">Puis « Ajouter » en haut à droite.</div></div></div>`+
  `<div class="stp"><b>4</b><div class="grow"><div class="nm">Ouvre l'appli, colle le code</div><div class="ds">Elle te le demande au premier lancement.</div></div></div></div>`+
  `<button class="btn ${first?'alt ':''}wide" data-act="${first?'installLater':'close'}">${first?'Plus tard':'Fermer'}</button>`);
  makeCode().then(c=>SAVECODE=c);}
function sheetAppHello(){openSheet(`<div class="center">${logo(84)}<h2>Bienvenue dans l'appli</h2><p class="sub">Tu jouais déjà dans Safari ? Colle le code de ta partie pour la retrouver ici.</p></div>`+
  `<textarea class="code" id="loadCode" rows="3" placeholder="Colle le code ici" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></textarea>`+
  `<button class="btn wide" data-act="loadCode">Retrouver ma partie</button><button class="btn alt wide" data-act="newGame">Commencer une nouvelle partie</button>`);}
/* Réglages */
function volTxt(v){return v?v*10+NB+'%':'Coupé';}
function sheetSettings(){const o=S.opt;
  const sl=(k,n,d)=>`<div class="card"><div class="row"><div class="grow"><div class="nm">${n}</div><div class="ds">${d}</div></div><b class="vol">${volTxt(o[k])}</b></div><input type="range" min="0" max="10" step="1" value="${o[k]}" data-opt="${k}" class="rng" style="--v:${o[k]}" aria-label="${n}"></div>`;
  const sw=(k,n,d)=>`<div class="card"><div class="row"><div class="grow"><div class="nm">${n}</div><div class="ds">${d}</div></div><button class="switch${o[k]?' on':''}" data-act="opt:${k}" aria-pressed="${!!o[k]}" aria-label="${n}"></button></div></div>`;
  openSheet(`<h2>Réglages</h2><button class="btn wide" data-act="carnet">${ICO.book}Le carnet de Mamie</button>`+
  `<h3>Le son</h3><div class="list">${sl('mus','Musique','Lofi tranquille')}${sl('sfx','Bruitages','Récolte, cuisine, service, fenêtres')}${sl('amb','Ambiance','Oiseaux, cuisine, salle, grillons')}</div>`+
  `<h3>Le confort</h3><div class="list">${sw('fast','Enchaîner','Les pancartes démarrent seules, bilan du soir court')}${sw('scn','Petites scènes','Entre les moments de la journée')}${sw('calm','Moins d\'animations','Décor plus calme, effets réduits')}${sw('big','Grand texte','Dans les fenêtres et les dialogues')}</div>`+
  `<h3>Ta partie</h3>${STANDALONE?'':`<button class="btn alt wide" data-act="install">${ICO.add}Mettre sur l'écran d'accueil</button>`}<button class="btn alt wide" data-act="saveSheet">${ICO.copy}Sauvegarder ou remettre une partie</button>`+
  `<div class="card" style="margin-top:14px"><div class="ds">Saison : <b>${Z.n.replace(/^l'|^le /,'')}</b> (elle suit le calendrier)</div><div class="ds">Journées terminées : <b>${fmt(S.stats.days||0)}</b></div><div class="ds">Plats vendus : <b>${fmt(S.stats.sold)}</b></div><div class="ds">Meilleure série : <b>×${S.stats.best||0}</b></div><div class="ds">Gagné en tout : <b>${eur(S.stats.earnAll)}</b></div><div class="ds">Étoiles : <b>${S.stars}</b></div></div>`+
  `<button class="btn alt wide" data-act="reload">${ICO.reload}Recharger le jeu</button><button class="btn alt wide" data-act="reset">Recommencer à zéro</button><p class="note c" style="margin-top:12px">Graine de Chef · version 9${STANDALONE?' · appli':''}</p><button class="btn wide" data-act="close">Fermer</button>`);}
function applyOpts(){const o=S.opt;document.body.classList.toggle('calm',!!o.calm);document.body.classList.toggle('bigt',!!o.big);S.sound=o.sfx>0;S.music=o.mus>0;if(window.Audio9)Audio9.apply();}
document.addEventListener('input',e=>{const el=e.target.closest&&e.target.closest('[data-opt]');if(!el)return;const k=el.dataset.opt,v=+el.value;S.opt[k]=v;el.style.setProperty('--v',v);
  const b=el.closest('.card').querySelector('.vol');if(b)b.textContent=volTxt(v);applyOpts();if(k==='sfx')Snd.tap();});
document.addEventListener('change',e=>{if(e.target.closest&&e.target.closest('[data-opt]'))save();});
/* « Enchaîner » : la pancarte démarre seule après un petit compte à rebours (touche le fond pour l'arrêter) */
function fastSign(d,p){if(!S.opt.fast||!PH[p]||!PH[p].t||(S.day<2&&!S.tutOff))return;const b=d.querySelector('[data-act="go"]');if(!b)return;
  d.querySelector('.ps-board').classList.add('ps-fast');let n=4;const lab=b.textContent;b.innerHTML=`${lab}<i class="cd">${n}</i>`;
  const T=setInterval(()=>{if(!d.isConnected||d.id!=='psign'){clearInterval(T);return;}if($('#sheet').classList.contains('on')||$('#talk'))return;n--;const c=b.querySelector('.cd');if(c)c.textContent=n;if(n<=0){clearInterval(T);act('go');}},1000);
  d.addEventListener('click',e=>{if(e.target===d){clearInterval(T);b.textContent=lab;}});}
/* Le carnet de Mamie : toutes les règles, avec un dessin */
const CARNET=[
  ['sun','La journée','Chaque jour : le marché (sans chrono), puis la récolte le matin, la mise en place l\'après-midi et le service le soir. Le chrono ne part qu\'au bouton de la pancarte, et il s\'arrête dès qu\'une fenêtre est ouverte.'],
  ['shop','Le marché','Tous les achats se font ici : parcelles, machines, commis, recettes, salle. Tu y choisis une commande du village et tu vois les défis du jour.'],
  ['sprout','La récolte','Tapote les parcelles. Chasse les corbeaux avant qu\'ils volent ta récolte. Le légume en or vaut vingt fois plus. La marchande t\'achète parfois des produits.'],
  ['pot','La cuisine','Touche un poste pour aider ton commis : couper (glisser), cuire (arrêter dans le vert), assembler (dans l\'ordre). « Parfait » donne 4 plats. Une casserole déborde ? Vite !'],
  ['cloche','Le service','Touche un client assis pour le servir. Servi vite, il laisse un plus gros pourboire. Huit clients d\'affilée lancent un coup de feu : tout rapporte double. Ramasse les pièces sur les tables.'],
  ['star','Les étoiles du soir','Sers 90 % des clients pour 3 étoiles. Chaque étoile ajoute 5 % des ventes du jour.'],
  ['trophy','Défis et coffre','Trois défis par jour. Les trois réussis ouvrent le coffre du chef.'],
  ['house','Le domaine de Mamie','Avec tes clés, rénove la ferme. Chaque rénovation donne un bonus pour toujours. Le grenier cache des coffres.'],
  ['heart','Les habitants','Ils reviennent souvent. Sers-les vite, avec leur plat préféré, pour gagner des cœurs.'],
  ['toque','Les niveaux','Tout ce que tu fais donne de l\'expérience. Chaque niveau : une prime, une clé, et souvent quelque chose de nouveau.'],
  ['fire','Nouveau resto','Au restaurant étoilé, tu peux tout recommencer dans un nouveau resto. Tes étoiles rendent tout plus fort, pour toujours.']];
const CREDITS=[];
function sheetCarnet(){openSheet(`<div class="cn-top"><div class="cn-pic">${MAMIE()}</div><div><h2>Le carnet de Mamie</h2><p class="sub">Tout ce qu'il faut savoir pour tenir la ferme-auberge.</p></div></div><div class="list cn">`+
  CARNET.map(([i,t,x])=>`<div class="card cn-c"><div class="cn-ic">${IK[i]?ik(i):art(i)}</div><div class="grow"><div class="nm">${t}</div><div class="ds">${x}</div></div></div>`).join('')+`</div>`+
  (CREDITS.length?`<h3>Sons et musiques</h3><div class="card cred">${CREDITS.map(c=>`<div class="ds">${c}</div>`).join('')}</div>`:'')+
  `<button class="btn alt wide" data-act="settings">${ICO.back}Retour</button>`);}
/* Actions v9 (appelées avant le grand switch d'act) */
const ACT9={
  opt(b){S.opt[b]=!S.opt[b];applyOpts();save();sheetSettings();},
  carnet(){sheetCarnet();Snd.book();},
  saveSheet(){sheetSave();},saveCopy(){copyText(SAVECODE);},saveQuick(){copyText(SAVECODE);},
  saveShare(){if(SAVECODE&&navigator.share)navigator.share({title:'Ma partie Graine de Chef',text:SAVECODE}).catch(()=>{});},
  loadCode(){loadFromCode();},loadOk(){if(PENDING)applySave(PENDING);},
  install(){sheetInstall(false);},installLater(){closeSheet();save();startFlow(350);},
  newGame(){closeSheet();tutWelcome();},
  reload(){save();NOSAVE=true;location.reload();}
};
