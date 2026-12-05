/* ===== v9 : vrais bruitages (enregistrements CC0), ambiances et musique lofi ===== */
/* nom : [fichiers (un au hasard), volume, écart mini entre deux sons en ms, variation de hauteur] */
const SFX={
  tap:[['clic.mp3'],.55,60,.06], tab:[['clic.mp3'],.45,80,.1],
  page:[['page1.mp3','page2.mp3'],.8,120,.05], book:[['livre.mp3'],.8,250,0], bookc:[['livre-ferme.mp3'],.7,250,0],
  sheet:[['papier1.mp3'],.65,200,.05], shut:[['papier2.mp3'],.45,200,.05], paper:[['papier1.mp3'],.6,150,0],
  sign:[['toc.mp3'],.8,250,.04], no:[['erreur.mp3'],.7,200,0],
  pop:[['recolte1.mp3','recolte1.mp3','recolte2.mp3'],.6,45,.12], coins:[['pieces.mp3'],.6,90,.08], ding:[['pieces.mp3'],.5,140,.1],
  buy:[['caisse.mp3'],.55,300,0], bell:[['cloche.mp3'],.5,250,0], chime:[['fee.mp3'],.5,300,.03], sparkle:[['fee.mp3'],.55,200,.08],
  alarm:[['minuteur.mp3'],.5,500,0], tick:[['clic.mp3'],.25,400,.2], plate:[['assiette.mp3'],.55,90,.07],
  chop:[['couteau1.mp3','couteau2.mp3'],.6,70,.1], sizzle:[['friture.mp3'],.4,600,.05], door:[['porte.mp3'],.4,2500,.03],
  rooster:[['coq.mp3'],.55,3000,0], crow:[['corbeau.mp3'],.5,700,.08], cluck:[['poule.mp3'],.5,500,.08], moo:[['vache.mp3'],.5,1500,.04], oink:[['cochon.mp3'],.5,700,.08],
  cork:[['bouchon.mp3'],.6,200,.05], cheer:[['bravo.mp3'],.5,1500,0], fanfare:[['banjo.mp3'],.45,1500,0], thunder:[['tonnerre.mp3'],.6,4000,0], voice:[[],0,0,0]
};
const AMBS={oiseaux:['amb-oiseaux.m4a',.5],cuisine:['amb-cuisine.m4a',.45],salle:['amb-salle.m4a',.28],grillons:['amb-grillons.m4a',.7],pluie:['amb-pluie.m4a',.55]};
const MUSIQUE=['lofi-1.m4a','lofi-2.m4a','lofi-3.m4a','lofi-4.m4a','lofi-5.m4a','lofi-6.m4a','lofi-7.m4a'];
const MUSN=['Poor, But Happy','Blue Skies','Letting Go Of The Past','Puppy Love','Clouds','Happy, but a little off','New Shoes'];
var Audio9={buf:{},wait:{},t:{},ready:false,ambK:'',ambN:null,ambB:{},mus:null,musI:-1,on:false,
  init(){if(this.ready||!Music.ctx)return;const c=Music.ctx;this.ready=true;
    try{if(navigator.audioSession)navigator.audioSession.type='ambient';}catch(e){}
    this.sfxG=c.createGain();this.sfxG.connect(Music.out);this.ambG=c.createGain();this.ambG.connect(Music.out);this.musG=c.createGain();this.musG.connect(c.destination);
    this.apply();const all=new Set();for(const k in SFX)SFX[k][0].forEach(f=>all.add(f));all.forEach(f=>this.load(f));},
  apply(){if(!this.ready)return;const o=S.opt,c=Music.ctx,t=c.currentTime,set=(g,v)=>{g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(v,t,.08);};
    set(this.sfxG,(o.sfx/10)*1.6);set(this.ambG,(o.amb/10)*.9);set(this.musG,(o.mus/10)*.5);
    if(this.mus)this.mus.volume=this.musDirect?Math.min(1,o.mus/10*.6):1;
    if(o.mus>0)this.musPlay();else this.musPause();this.ambSync(true);},
  load(f){if(this.buf[f]||this.wait[f])return this.wait[f];
    return this.wait[f]=fetch('sons/'+f).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer();}).then(b=>new Promise((ok,ko)=>Music.ctx.decodeAudioData(b,ok,ko))).then(b=>{this.buf[f]=b;return b;}).catch(()=>{delete this.wait[f];return null;});},
  play(k,vol=1){const L=SFX[k];if(!L)return false;if(!L[0].length)return true;if(!this.ready||!S.opt.sfx||document.hidden||Music.ctx.state!=='running')return true;
    const now=performance.now();if(now-(this.t[k]||0)<L[2])return true;this.t[k]=now;
    const f=L[0][Math.random()*L[0].length|0],b=this.buf[f];if(!b)return false;
    const c=Music.ctx,s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.playbackRate.value=1+(Math.random()*2-1)*L[3];g.gain.value=L[1]*vol;s.connect(g);g.connect(this.sfxG);s.start();return true;},
  /* Ambiance : boucle qui change selon l'onglet et le moment */
  ambWant(){if(!S.opt.amb||document.hidden)return '';if(window.weatherAmb){const w=weatherAmb();if(w&&tab!=='cuisine'&&tab!=='salle')return w;}
    if(tab==='cuisine')return 'cuisine';if(tab==='salle')return S.phase==='soir'?'salle':'';return tod()==='soir'?'grillons':'oiseaux';},
  ambSync(force){if(!this.ready||Music.ctx.state!=='running')return;const k=this.ambWant();if(k===this.ambK&&!force)return;if(k===this.ambK&&this.ambN)return;this.ambK=k;
    const c=Music.ctx,old=this.ambN;this.ambN=null;if(old){const t=c.currentTime;old.g.gain.setTargetAtTime(0,t,.4);setTimeout(()=>{try{old.s.stop()}catch(e){}},2000);}
    if(!k)return;const A=AMBS[k];this.load(A[0]).then(b=>{if(!b||this.ambK!==k||this.ambN)return;const s=c.createBufferSource(),g=c.createGain();s.buffer=b;s.loop=true;
      g.gain.value=0;g.gain.setTargetAtTime(A[1],c.currentTime,.5);s.connect(g);g.connect(this.ambG);s.start(0,Math.random()*b.duration*.8);this.ambN={s,g};});},
  /* Musique : les morceaux lofi à la suite, dans un ordre mélangé */
  musPlay(){if(!this.on||!S.opt.mus||document.hidden)return;if(!this.mus){const a=this.mus=new Audio();a.preload='auto';a.addEventListener('ended',()=>this.musNext());
      a.addEventListener('error',()=>setTimeout(()=>this.musNext(),3000));try{Music.ctx.createMediaElementSource(a).connect(this.musG);}catch(e){this.musDirect=true;}
      this.order=MUSIQUE.map((_,i)=>i).sort(()=>Math.random()-.5);this.musNext();this.apply();return;}
    if(this.mus.paused)this.mus.play().catch(()=>{});},
  musNext(){if(!this.mus)return;this.musI=(this.musI+1)%this.order.length;this.mus.src='musique/'+MUSIQUE[this.order[this.musI]];if(S.opt.mus&&!document.hidden)this.mus.play().catch(()=>{});},
  musPause(){if(this.mus&&!this.mus.paused)this.mus.pause();},
  start(){if(!Music.ctx||Music.ctx.state!=='running')return;this.init();this.on=true;this.musPlay();this.ambSync();}
};
/* Les anciens sons synthétisés restent en secours tant que le vrai son n'est pas chargé */
['pop','ding','chime','buy','no','tap','bell','sparkle','alarm','tick','voice','fanfare'].forEach(k=>{const old=Snd[k];Snd[k]=function(){if(!Audio9.play(k))old.apply(Snd,arguments);};});
['tab','page','book','bookc','sheet','shut','paper','sign','coins','plate','chop','sizzle','door','rooster','crow','cluck','moo','oink','cork','cheer','thunder'].forEach(k=>{Snd[k]=v=>Audio9.play(k,v);});
Snd.scene=p=>{if(p==='matin')setTimeout(()=>Snd.rooster(),250);else if(p==='aprem')Snd.sizzle();else if(p==='soir')setTimeout(()=>Snd.door(),500);};
Music.start=()=>{};Music.stop=()=>{};
setInterval(()=>{if(Audio9.on)Audio9.ambSync();},800);
document.addEventListener('visibilitychange',()=>{if(document.hidden)Audio9.musPause();else setTimeout(()=>{Audio9.musPlay();Audio9.ambSync(true);},300);});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled&&!b.matches('.tk-skip,[data-act="talkn"],[data-act^="tab:"]'))Snd.tap();},true);
CREDITS.push('Musique : HoliznaCC0, album « Happy Lo-Fi » ('+MUSN.join(', ')+'), domaine public (CC0), via OpenGameArt.');
CREDITS.push('Bruitages : vrais enregistrements du domaine public (CC0), sur Freesound : page (esperri, LilMati) ; livre (mateusboga, qubodup) ; clic en bois (BenjaminNelan) ; toc sur bois (NoisyRedFox) ; papier (Atrius1, Korczu) ; pièces (Anthousai) ; caisse enregistreuse (Zott820) ; cloche de comptoir (tonmayster) ; minuteur (knufds) ; couteau (BenParamoreAudio, egomassive) ; friture (magnuswaker) ; assiettes (Glitchedtones) ; clochette de porte (ryuuzan) ; coq (BenjaminNelan) ; corbeau (Jofae) ; poule (MBPL) ; vache (Zozzy) ; cochon (qubodup) ; carillon (Qvantor) ; bouchon (milcahrawr) ; applaudissements (Breviceps) ; bruit sourd (Breviceps) ; oiseaux du matin (TRP) ; friture en cuisine (SignatureSoundsOrg) ; salle de restaurant (BenDrain) ; grillons (Refrain) ; pluie sur le toit (Duasun) ; tonnerre (Fission9) ; plante arrachée (Jofae) ; terre (f3bbbo) ; banjo (Fupicat).');
