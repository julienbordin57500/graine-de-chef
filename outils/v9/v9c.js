/* ===== v9 : la production (récolte + cuisine dans le même moment) et les légumes qui repoussent ===== */
/* La journée : le marché → la production (potager et cuisine ouverts, 75 s) → le service du soir. L'après-midi n'existe plus. */
PH.matin.n='La production';PH.matin.t=75;PH.matin.sub='Récolte au potager et cuisine en même temps.';
SIGN.matin={k:'Matin',ic:'sun',c:'#FFE07A',t:'La production',b:'C\'est parti',l:[['sprout','Récolte au potager : les légumes repoussent, passe d\'une parcelle à l\'autre.'],['pot','En cuisine, tapote un poste pour cuisiner plus vite. Tes commis aident tout seuls.'],['crow','Un corbeau se pose ? Chasse-le avant qu\'il vole ta récolte.','crow'],['star','Un légume brille ? Attrape-le : il vaut 20 fois plus.']]};
TUT.matin=['Le matin, on produit : on récolte au potager et on cuisine pour ce soir, en même temps.','Tapote une parcelle pour récolter. Les légumes repoussent tout seuls : passe d\'une parcelle à l\'autre.','Si un légume se met à briller, attrape-le : il vaut vingt fois plus !'];
TUT.aprem=['Ici, on transforme la récolte en plats pour ce soir.','Tapote le poste des frites : chaque tape fait avancer la cuisson. Plus tard, tes commis cuisineront tout seuls.','Il te manque des patates ? Retourne vite au potager !'];
TUTB.matin='Au potager !';
/* Chaque parcelle a des légumes mûrs qui repoussent : on ne vide plus tout en tapotant très vite */
const RIPE={cap:()=>8+2*Math.min(S.tools,12),rate:()=>.8*(1+.12*S.tools)};
if(!S.ripe)S.ripe={};
function ripeFill(){RAW.forEach(id=>S.ripe[id]=RIPE.cap());}
function ripeStep(dt){const c=RIPE.cap(),r=RIPE.rate()*dt;for(const id of RAW)if(S.unlockedItems[id])S.ripe[id]=Math.min(c,(S.ripe[id]==null?c:S.ripe[id])+r);}
let emptyT=0;
const _harvest=harvest;
harvest=function(id,el,e){
  if(S.phase==='matin'){const g=!!goldVeg&&goldVeg.id===id;
    if(!g&&bkF<=0){const r=S.ripe[id]==null?RIPE.cap():S.ripe[id];
      if(r<1){el.animate([{transform:'none'},{transform:'translateY(3px) scale(.98)'},{transform:'none'}],{duration:200});Snd.no();
        const n=Date.now();if(n-emptyT>2600){emptyT=n;toast(S.unlockedItems.tomate||S.unlockedItems.salade?'Ça repousse : récolte une autre parcelle, ou va en cuisine.':'Ça repousse : va cuisiner tes patates en attendant.');}return;}
      S.ripe[id]=r-1;}}
  _harvest(id,el,e);};
/* La cuisine : plus de mini-jeu obligatoire, on tapote le poste pour aller plus vite */
let cookMsgT=0;
function cookTap(id,el,e){
  if(S.phase!=='matin'){el.animate([{transform:'translateX(0)'},{transform:'translateX(-6px)'},{transform:'translateX(6px)'},{transform:'translateX(0)'}],{duration:220});
    const n=Date.now();if(n-cookMsgT>2500){cookMsgT=n;toast(S.phase==='plan'?'On cuisine pendant la production : lance la journée.':'Tes commis cuisinent toute la journée. Toi, tu aides pendant la production.');}return;}
  if(S.cook[id]==null){if(!canCook(id)){const miss=Object.keys(REC[id].need).filter(k=>(S.inv[k]||0)<REC[id].need[k]);
      miss.forEach(k=>{const c=el.querySelector(`[data-ko="${id}:${k}"]`);if(c)c.animate([{transform:'scale(1)',background:'#F6C3B8'},{transform:'scale(1.25)',background:'#F6C3B8'},{transform:'scale(1)'}],{duration:420});});
      Snd.no();const n=Date.now();if(n-cookMsgT>2200){cookMsgT=n;toast(`Il manque : ${miss.map(k=>nameOf(k).toLowerCase()).join(', ')}`);}return;}
    consume(id);S.cook[id]=0;}
  const r=REC[id],k=unl('coup')?2:1;S.cook[id]+=r.t*(r.t>=8?.18:.25)*k;
  const c0=S.today.cooked;cookDone(id,true);const made=S.today.cooked-c0;
  const g=MGT[id]||'cuire';if(g==='couper')Snd.chop();else if(g==='assembler')Snd.plate(.7);else{Snd.sizzle();Snd.tick();}
  const art=el.querySelector('.st-art');if(art)art.animate([{transform:'scale(1)'},{transform:'scale(1.06,.94)'},{transform:'scale(1)'}],{duration:180,easing:'ease-out'});
  if(e&&e.clientX!=null)spark(e.clientX,e.clientY,made?8:3,made?'gold':null);
  if(made){gainXP(made*2);const rc=el.getBoundingClientRect();flyText(rc.left+rc.width/2,rc.top+20,`+${made} ${made>1?'plats':'plat'}`,'good');}
  update();}
document.addEventListener('pointerdown',e=>{const st=e.target.closest('[data-cook]');if(st&&!e.target.closest('.ovb,button'))cookTap(st.dataset.cook,st,e);});
/* L'équipe fait la production à ta place (deux fois moins bien) */
function teamProd(t,T){const ids=RAW.filter(id=>S.unlockedItems[id]&&inSeason(id));
  ids.forEach(id=>{const a=tapYield(id)*(RIPE.cap()+RIPE.rate()*t)*.3;S.inv[id]+=a;S.stats.harvest+=a;T.harvest+=a;});gainXP(ids.length*3);
  const g=Math.round(t/8),ds=S.carte.filter(id=>S.unlockedRecipes[id]&&inSeason(id));
  for(let i=0;i<g;i++){const can=ds.filter(canCook).sort((a,b)=>(S.inv[a]||0)-(S.inv[b]||0));if(!can.length)break;const id=can[0];let made=0;
    for(let j=0;j<2&&canCook(id);j++){consume(id);made++;}S.inv[id]+=made;S.stats.cooked+=made;T.cooked+=made;addMast(id,made);}
  gainXP(g*2);}
/* Le bouton Potager / Cuisine pendant la production */
function prodSeg(on){return `<div class="pseg"><button class="${on==='potager'?'on':''}" data-act="tab:potager">${ik('sprout')}<span>Potager</span></button><button class="${on==='cuisine'?'on':''}" data-act="tab:cuisine">${ik('pot')}<span>Cuisine</span></button></div>`;}
VIEWS.potager=()=>(S.phase==='matin'?prodSeg('potager'):'')+vPotager();
VIEWS.cuisine=()=>(S.phase==='matin'?prodSeg('cuisine'):'')+vCuisine();
const _setTab=setTab;
setTab=function(t){_setTab(t);if(t==='cuisine'&&S.phase==='matin'&&!S.tutOff&&S.day===1&&!S.tut.aprem&&!TALK)setTimeout(()=>{if(!TALK&&tab==='cuisine')talk(TUT.aprem,()=>{S.tut.aprem=1;});},250);};
const _BAR=BAR;
BAR=function(k){if(k.startsWith('ripe:')){const v=S.ripe[k.slice(5)];return v==null?1:Math.max(0,Math.min(1,v/RIPE.cap()));}return _BAR(k);};
/* Parties en cours pendant l'ancien après-midi : on passe directement au service */
if(S.phase==='aprem'){S.phase='pause';S.next='soir';S.pt=0;}
if(S.phase==='pause'&&S.next==='aprem')S.next='soir';
CARNET[0][2]='Chaque jour : le marché (sans chrono), puis la production le matin (récolte et cuisine en même temps) et le service le soir. Le chrono ne part qu\'au bouton de la pancarte, et il s\'arrête dès qu\'une fenêtre est ouverte.';
CARNET[2][2]='Tapote les parcelles. Les légumes mûrs repoussent tout seuls (la jauge sous chaque parcelle) : passe d\'une parcelle à l\'autre. Chasse les corbeaux. Le légume en or vaut vingt fois plus.';
CARNET[3][2]='Pendant la production, tapote un poste : chaque tape fait avancer la cuisson. Tes commis cuisinent aussi tout seuls, toute la journée. Une casserole déborde ? Touche-la vite.';
