/* ===== v9 (3 h 45) : le dimanche, une ligne « Concours » dans le bilan du soir ===== */
var CNTRES=null;
const _judgeEnd2=judgeEnd;judgeEnd=function(quiet){const C=S.cnt.on;if(C){const m=MED.find(x=>C.pts>=x[3]);CNTRES={pts:C.pts,m:m?m[0]:''};}_judgeEnd2(quiet);};
const _sheetPhaseEnd2=sheetPhaseEnd;sheetPhaseEnd=function(p){_sheetPhaseEnd2(p);const R=CNTRES;if(!R||p==='zz')return;CNTRES=null;
  const box=document.querySelector('#sheet .recap');if(!box)return;const d=document.createElement('div');d.className='cn';
  d.innerHTML=`<span>Concours${R.m?' · médaille '+(R.m==='or'?'d\'or':R.m==='argent'?'d\'argent':'de bronze'):''}</span><b>${R.pts} / 12 étoiles</b>`;
  const big=box.querySelector('.big');box.insertBefore(d,big||null);};
