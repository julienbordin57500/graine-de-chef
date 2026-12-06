/* ===== v9 : petits rappels (tableau du matin, cuisine, barre du haut) ===== */
NAPPES.push(['noir','Noir','#3A2E25']);
function reqMini(){const r=S.req;if(!r)return '';const V=VIL[r.v],left=r.until-S.day;
  return `<div class="pev rqp"><div class="pev-ic">${art(r.d)}</div><div class="grow"><div class="nm">La demande de ${V.n}</div><div class="ds">${REC[r.d].n} × ${r.q} · ${left<=0?'dernier jour':`encore ${left+1} jours`} · à livrer depuis la salle</div></div></div>`;}
const _wxCard=wxCard;wxCard=function(){return _wxCard()+reqMini()+cntCard();};
/* En cuisine pendant la production : où en est la demande */
const _vCui9=VIEWS.cuisine;VIEWS.cuisine=function(){const h=_vCui9(),r=S.req;if(!r||S.phase!=='matin')return h;
  const m=`<div class="rqmini">${art(r.d)}<span>Pour ${VIL[r.v].n} : <b data-u="req"></b> ${REC[r.d].n.toLowerCase()}</span></div>`;
  const i=h.indexOf('</div>',h.indexOf('class="pseg"'));const j=h.indexOf('</div>',i+6);return i>0?h.slice(0,i+6)+m+h.slice(i+6):m+h;};
/* La météo du jour en petit dans la barre du haut */
function phWx(){const pn=document.querySelector('.ph .pn');if(!pn||pn.querySelector('.phwx')||!WX[S.wx])return;pn.insertAdjacentHTML('beforeend',`<i class="phwx" aria-label="Météo : ${WX[S.wx].n}">${wxIco(S.wx)}</i>`);}
const _renderPhase9=renderPhase;renderPhase=function(){_renderPhase9();phWx();};
setTimeout(phWx,50);
