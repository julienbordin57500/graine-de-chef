/* ===== v9 : les animaux de la ferme, en léger : de vrais cris à la récolte et une basse-cour qui vit au potager ===== */
const ANIS={oeuf:'cluck',viande:'moo',fromage:'moo',truffe:'oink'};
const _harvest2=harvest;harvest=function(id,el,e){const a=S.inv[id];_harvest2(id,el,e);if(ANIS[id]&&S.inv[id]>a)Snd[ANIS[id]](.8);};
let aniT=0;
setInterval(()=>{if(tab!=='potager'||document.hidden||!Audio9.on||TALK)return;aniT++;if(aniT<12)return;
  const L=Object.keys(ANIS).filter(k=>S.unlockedItems[k]);if(!L.length||Math.random()>.08)return;aniT=0;Snd[ANIS[L[Math.random()*L.length|0]]](.45);},1000);
