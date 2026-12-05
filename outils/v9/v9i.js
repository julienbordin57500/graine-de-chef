/* ===== v9 : les animaux de la ferme, en léger : de vrais cris à la récolte et une basse-cour qui vit au potager ===== */
const ANIS={oeuf:'cluck',viande:'moo',fromage:'moo',truffe:'oink'};
const _harvest2=harvest;harvest=function(id,el,e){const a=S.inv[id];_harvest2(id,el,e);if(ANIS[id]&&S.inv[id]>a)Snd[ANIS[id]](.8);};
let aniT=0;
setInterval(()=>{if(tab!=='potager'||document.hidden||!Audio9.on||TALK)return;aniT++;if(aniT<12)return;
  const L=Object.keys(ANIS).filter(k=>S.unlockedItems[k]);if(!L.length||Math.random()>.08)return;aniT=0;Snd[ANIS[L[Math.random()*L.length|0]]](.45);},1000);
/* ===== Les nouveautés de la v9, racontées une fois par Mamie aux parties déjà commencées ===== */
const NEWS9=['Du nouveau à la ferme-auberge ! Le soir, la salle prend tout l\'écran. Au passe, touche un plat, puis le client qui le veut.','Dans la salle, « Ma salle » : donne un nom à ton resto, choisis les nappes, les murs et la déco.','Les habitants vont te faire des demandes. Rends-leur service : ils t\'offriront un cadeau pour ta salle. Leur carte est dans le domaine.','Chaque matin, regarde la météo au marché. Et le dimanche, trois juges viennent goûter : vise la médaille d\'or !'];
const _startFlow=startFlow;startFlow=function(ms){if(!S.tut.v9&&S.day>2&&!DEMO&&!TESTING){S.tut.v9=1;setTimeout(()=>talk(NEWS9,()=>{save();_startFlow(200);}),(ms||0)+200);return;}_startFlow(ms);};
