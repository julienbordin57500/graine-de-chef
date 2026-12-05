/* ===== v9 : la carte du village : chaque maison ouvre la fiche de l'habitant ===== */
const VMAP=[
  {x:96,y:268,w:'#F6C9A0',r:'#C9653A',l:'Chez Lucette',k:'fleur'},
  {x:178,y:84,w:'#FFF6E6',r:'#3E7CC9',l:'La mairie',k:'drapeau'},
  {x:268,y:150,w:'#FFE07A',r:'#C98A10',l:'La poste',k:'lettre'},
  {x:92,y:120,w:'#F2C2A8',r:'#A63D2F',l:'L\'école',k:'cloche'},
  {x:290,y:262,w:'#C7EDAE',r:'#4E9F3D',l:'Chez Jojo',k:'ballon'},
  {x:186,y:184,w:'#FFFFFF',r:'#5B6BD6',l:'Le cabinet',k:'croix'},
  {x:300,y:356,w:'#D3E6F2',r:'#2B5590',l:'La cabane',k:'barque'},
  {x:58,y:196,w:'#F9D3E3',r:'#D9418C',l:'La fleuriste',k:'fleur'}
];
let vmSel=-1;
function vmHouse(i){const H=VMAP[i],met=(S.vil[i]||0)>0,sel=vmSel===i,req=S.req&&S.req.v===i;
  const ex={drapeau:`<path d="M20 -26v-14" stroke="${O}" stroke-width="2"/><path d="M20 -40h10l-3 4 3 4H20z" fill="#E5483B" stroke="${O}" stroke-width="1.6"/>`,cloche:`<rect x="15" y="-30" width="10" height="9" fill="${H.w}" stroke="${O}" stroke-width="2"/><circle cx="20" cy="-25" r="2.6" fill="#F7B32F"/>`,
    croix:`<rect x="15" y="4" width="10" height="10" rx="2" fill="#fff" stroke="${O}" stroke-width="1.6"/><path d="M20 6v6M17 9h6" stroke="#4E9F3D" stroke-width="2.4"/>`,lettre:`<rect x="13" y="5" width="14" height="9" rx="1.5" fill="#fff" stroke="${O}" stroke-width="1.6"/><path d="M13 5l7 5 7-5" fill="none" stroke="${O}" stroke-width="1.4"/>`,
    fleur:`<circle cx="2" cy="26" r="3.4" fill="#D9418C" stroke="${O}" stroke-width="1.3"/><circle cx="38" cy="26" r="3.4" fill="#F7B32F" stroke="${O}" stroke-width="1.3"/>`,ballon:`<circle cx="44" cy="24" r="5" fill="#E5483B" stroke="${O}" stroke-width="1.6"/>`,
    barque:`<path d="M30 30h22l-4 6H34z" fill="#C98A4B" stroke="${O}" stroke-width="1.6"/>`}[H.k]||'';
  return `<g class="vmh${met?'':' unk'}${sel?' sel':''}" data-act="vmap:${i}" transform="translate(${H.x-20} ${H.y-14})">`+
    `<ellipse cx="20" cy="30" rx="${sel?28:24}" ry="${sel?9:7}" fill="${sel?'#FFE07A':'#000'}" opacity="${sel?.9:.12}"/>`+
    `<rect x="2" y="0" width="36" height="28" rx="3" fill="${met?H.w:'#E3D6BF'}" ${OLd}/><path d="M-3 2L20 -18L43 2Z" fill="${met?H.r:'#BFB29C'}" ${OLd}/><rect x="16" y="14" width="9" height="14" rx="2" fill="${met?'#8A5634':'#A89A84'}" stroke="${O}" stroke-width="2"/>`+
    (H.k==='croix'||H.k==='lettre'?'':`<rect x="6" y="6" width="8" height="7" rx="1.5" fill="#8ED1F2" stroke="${O}" stroke-width="1.8"/><rect x="27" y="6" width="8" height="7" rx="1.5" fill="#8ED1F2" stroke="${O}" stroke-width="1.8"/>`)+(met?ex:'')+
    (req?`<g transform="translate(36 -26)"><circle r="9" fill="#D9418C" ${OLd}/><path d="M0 -4v4M0 3.4v.2" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`:'')+
    `<text x="20" y="44" text-anchor="middle" font-family="Lilita One,ui-rounded,sans-serif" font-size="11" fill="${O}" stroke="#FFF6E6" stroke-width="3" paint-order="stroke">${met?VIL[i].n:'???'}</text></g>`;}
function vmapSVG(){const p=S.palier,sn=SEASON==='hiver',gr=sn?'#EEF4F8':'#BFE3A0',gr2=sn?'#DDE9F1':'#A9D68A';
  let s=`<svg class="vmap" viewBox="0 0 360 410" aria-label="Carte du village"><rect width="360" height="410" rx="18" fill="${gr}"/>`;
  s+=[[30,30],[330,40],[24,360],[150,30],[340,210],[200,380]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${14+i%3*4}" fill="${gr2}"/>`).join('');
  s+=`<path d="M300 0C290 70 330 110 320 170C312 220 270 240 280 300C286 340 320 360 330 410" fill="none" stroke="${O}" stroke-width="22" stroke-linecap="round"/><path d="M300 0C290 70 330 110 320 170C312 220 270 240 280 300C286 340 320 360 330 410" fill="none" stroke="${sn?'#CFE3F0':'#8ED1F2'}" stroke-width="17" stroke-linecap="round"/>`;
  s+=`<path d="M180 400V250M180 250C150 230 110 240 96 268M180 250C182 220 186 200 186 184M186 184C184 150 180 120 178 84M180 250C230 240 260 250 290 262M186 184C220 170 250 160 268 150M178 84C140 90 110 100 92 120M120 210C100 205 80 200 58 196" fill="none" stroke="#E9D3A8" stroke-width="13" stroke-linecap="round"/>`;
  s+=`<rect x="146" y="220" width="70" height="40" rx="10" fill="#E9D3A8"/><text x="181" y="244" text-anchor="middle" font-family="Lilita One,ui-rounded,sans-serif" font-size="9.5" fill="#9A7A4A">La place</text>`;
  s+=[[40,80],[130,150],[240,110],[250,330],[60,320],[230,40],[350,120]].map(([x,y])=>`<g transform="translate(${x} ${y})"><path d="M0 8v6" stroke="${O}" stroke-width="3"/>${sn?`<path d="M0 -14L11 8H-11Z" fill="#2F5A45" ${OLd}/><path d="M0 -14L5 -4H-5Z" fill="#fff"/>`:`<circle cy="0" r="10" fill="#5DB443" ${OLd}/>`}</g>`).join('');
  s+=`<g transform="translate(150 316)"><rect x="0" y="0" width="62" height="42" rx="4" fill="${SCN[p]?SCN[p].trim:'#E5483B'}" ${OLd}/><path d="M-6 3L31 -22L68 3Z" fill="#A63D2F" ${OLd}/><rect x="25" y="20" width="12" height="22" rx="2" fill="#8A5634" stroke="${O}" stroke-width="2"/><rect x="6" y="10" width="13" height="10" rx="2" fill="#FFE07A" stroke="${O}" stroke-width="2"/><rect x="43" y="10" width="13" height="10" rx="2" fill="#FFE07A" stroke="${O}" stroke-width="2"/>`+
    `<text x="31" y="60" text-anchor="middle" font-family="Lilita One,ui-rounded,sans-serif" font-size="12" fill="${O}" stroke="#FFF6E6" stroke-width="3" paint-order="stroke">${restoName(p)}</text></g>`;
  s+=VMAP.map((_,i)=>vmHouse(i)).join('');
  s+=`<g transform="translate(14 14)"><rect width="40" height="40" rx="12" fill="#FFF6E6" ${OLd}/><svg x="4" y="4" width="32" height="32" viewBox="0 0 64 64">${WXI[S.wx]||WXI.soleil}</svg></g>`;
  return s+`</svg>`;}
function vmInfo(){if(vmSel<0)return `<p class="note c">Touche une maison pour voir qui y habite.</p>`;
  const i=vmSel,V=VIL[i],met=(S.vil[i]||0)>0,H=VMAP[i];
  if(!met)return `<div class="card vmi"><div class="row"><div class="grow"><div class="nm">${H.l}</div><div class="ds">Tu ne connais pas encore l'habitant. Il passera peut-être manger un soir.</div></div></div></div>`;
  const h=vilH(i),g=GIFT[i],req=S.req&&S.req.v===i;
  return `<div class="card vmi"><div class="row"><div class="rq-pic">${custSVG(V.seed,'v'+i)}</div><div class="grow"><div class="nm">${V.n} <small>${V.j}</small></div><div class="vl-h">${[0,1,2,3,4].map(k=>hsv(k<h)).join('')}</div><div class="ds">Aime ${REC[vilFav(V)].n.toLowerCase()}</div></div></div>`+
    `<div class="ds vmd">${req?`Elle a une demande pour toi : ${REC[S.req.d].n} × ${S.req.q}. Livre-la depuis la salle.`.replace(/^Elle/,[0,3,5,7].includes(i)?'Elle':'Il'):S.own[g]?`Son cadeau est déjà chez toi : ${DECO[g].n.toLowerCase()}.`:`Rends-lui service un jour : son cadeau, ${DECO[g].n.toLowerCase()}, ira dans ta salle.`}</div></div>`;}
function sheetMap(keep){const sc=keep?$('#sheet').scrollTop:0;openSheet(`<h2>Le village</h2><p class="sub">Les habitants, leurs maisons, et ce qu'ils attendent de toi.</p>${vmapSVG()}${vmInfo()}<button class="btn alt wide" data-act="close">Fermer</button>`);$('#sheet').scrollTop=sc;}
ACT9.map=()=>{vmSel=S.req?S.req.v:-1;sheetMap();};
ACT9.vmap=b=>{vmSel=+b;Snd.tap();sheetMap(true);};
const _domV=VIEWS.domaine;VIEWS.domaine=function(){const h=_domV();return unl('vil')?h.replace('<div class="vils">',`<button class="btn wide vmb" data-act="map">${ik('house')}Voir la carte du village</button><div class="vils">`):h;};
CARNET.push(['house','La carte du village','Dans le domaine, « Voir la carte du village » : chaque maison ouvre la fiche de son habitant (amitié, plat préféré, demande en cours, cadeau). Un point rose signale une demande.']);
