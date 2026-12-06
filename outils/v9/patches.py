# --- v9 bloc A : vraie appli, sauvegarde, réglages ---
rep('<meta name="apple-mobile-web-app-status-bar-style" content="default">','<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<link rel="manifest" href="manifest.webmanifest">')
rep('music:false,sound:true,seen:false,last:Date.now()};','music:false,sound:true,seen:false,opt:{mus:6,sfx:8,amb:5,fast:false,scn:true,calm:false,big:false},pwa:0,ripe:{},last:Date.now()};')
rep('function save(){if(DEMO)return;','function save(){if(DEMO||NOSAVE)return;')
rep("k={stars:S.stars+g,music:S.music,sound:S.sound}","k={stars:S.stars+g,music:S.music,sound:S.sound,opt:S.opt,pwa:S.pwa}")
rep("Object.assign(S,kp,{tutOff:true,stars:k.stars,music:k.music,sound:k.sound,seen:true});","Object.assign(S,kp,{tutOff:true,stars:k.stars,music:k.music,sound:k.sound,opt:k.opt,pwa:k.pwa,seen:true});")
rep("case'resetOk':{const m=S.music,s=S.sound;S=fresh();Object.assign(S,{music:m,sound:s,seen:true});","case'resetOk':{const m=S.music,s=S.sound,o=S.opt;S=fresh();Object.assign(S,{music:m,sound:s,opt:o,pwa:1,seen:true});")
rep("function act(k,el){\n  const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),b=i<0?'':k.slice(i+1);","function act(k,el){\n  const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),b=i<0?'':k.slice(i+1);\n  if(ACT9[a]){ACT9[a](b,el);return;}")
rep("document.body.appendChild(d);\n  d.querySelector('.ps-board')","document.body.appendChild(d);fastSign(d,p);\n  d.querySelector('.ps-board')")
rep('<div class="recap">${row(\'Clients servis\'','<div class="recap${S.opt.fast?\' short\':\'\'}">${row(\'Clients servis\'')
rep("if(!SCENES[p]||NOSCN||","if(!SCENES[p]||NOSCN||!S.opt.scn||S.opt.calm||")
rep("""if(!S.seen){S.seen=true;tutWelcome();}
else if(giftDue())setTimeout(sheetGift,400);
else if(S.phase==='plan')setTimeout(sheetPlan,400);
else if(S.phase==='pause')setTimeout(()=>showSign(S.next||'plan'),400);""","""swInit();applyOpts();
if(!S.seen){S.seen=true;if(STANDALONE&&!DEMO&&!TESTING)setTimeout(sheetAppHello,300);else tutWelcome();}
else if(!STANDALONE&&!DEMO&&!TESTING&&!S.pwa){S.pwa=1;setTimeout(()=>sheetInstall(true),400);}
else startFlow(400);""")
# --- v9 bloc B : vrais bruitages branchés aux bons moments ---
rep("function unlockAudio(){Music.init();if(!Music.ctx)return;if(Music.ctx.state!=='running')Music.ctx.resume();}","function unlockAudio(){Music.init();if(!Music.ctx)return;if(Music.ctx.state!=='running')Music.ctx.resume();Audio9.start();}")
rep("document.body.appendChild(d);\n  d.querySelector('.tk-box').animate(","document.body.appendChild(d);Snd.book();\n  d.querySelector('.tk-box').animate(")
rep("if(TALK.i<TALK.lines.length-1){TALK.i++;talkShow();return;}const f=TALK.done;hideTalk();if(f)f();}","if(TALK.i<TALK.lines.length-1){TALK.i++;Snd.page();talkShow();return;}const f=TALK.done;Snd.bookc();hideTalk();if(f)f();}")
rep("function openSheet(html){clearTimeout(sheetT);","function openSheet(html){clearTimeout(sheetT);if(!$('#sheet').classList.contains('on'))Snd.sheet();")
rep("function closeSheet(){$('#sheet').classList.remove('on');","function closeSheet(){if($('#sheet').classList.contains('on'))Snd.shut();$('#sheet').classList.remove('on');")
rep("d.animate([{opacity:0},{opacity:1}],{duration:200});Snd.pop();","d.animate([{opacity:0},{opacity:1}],{duration:200});Snd.sign();")
rep("d.id='scn';","d.id='scn';Snd.scene(p);")
rep("tab=t;document.body.dataset.tab=t;","if(t!==tab)Snd.tab();tab=t;document.body.dataset.tab=t;")
rep("  served(c,pay,tip,rep,sp===2","  Snd.plate();served(c,pay,tip,rep,sp===2")
rep("if(b){const r=b.getBoundingClientRect();if(!auto){flyText(","if(b){const r=b.getBoundingClientRect();if(!auto){Snd.coins();flyText(")
rep("function arrive(){\n  S.stats.customers++;","function arrive(){\n  S.stats.customers++;if(tab==='salle'&&S.phase==='soir')Snd.door();")
rep("const id=ids[Math.random()*ids.length|0],el=document.querySelector(`.plot[data-tap=\"${id}\"]`);if(!el)return;","const id=ids[Math.random()*ids.length|0],el=document.querySelector(`.plot[data-tap=\"${id}\"]`);if(!el)return;Snd.crow();")
# --- v9 bloc J : la production (récolte + cuisine ensemble), récolte qui repousse ---
rep("S.phase=p;S.pt=phT(p);","S.phase=p;S.pt=phT(p);if(p==='matin')ripeFill();")
rep("if(S.phase==='matin')morningStep(dt);","if(S.phase==='matin'){morningStep(dt);ripeStep(dt);kitchenStep(dt);}")
rep("if(p==='aprem')overEv=null;","if(p==='aprem'||p==='matin')overEv=null;")
rep("S.next=p==='matin'?'aprem':p==='aprem'?'soir':'plan';","S.next=p==='soir'?'plan':'soir';")
rep("if(p==='matin')showSign('aprem',`Récolte finie : ${fmt(T.harvest)} produit${T.harvest>=2?'s':''}${T.market?` · ${eur(T.market)} au marché`:''}`);","if(p==='matin')showSign('soir',`Production finie : ${fmt(T.harvest)} récolté${T.harvest>=2?'s':''} · ${fmt(T.cooked)} plat${T.cooked>=2?'s':''} préparé${T.cooked>=2?'s':''}`);")
rep("<span class=\"gb o2\">${ik('star')}En or</span>","${focus?`<i class=\"rp\"><i data-bar=\"ripe:${id}\"></i></i>`:''}<span class=\"gb o2\">${ik('star')}En or</span>")
rep("const focus=S.phase==='aprem',ids=DISHES","const focus=S.phase==='matin',ids=DISHES")
rep("La cuisine ouvre à la mise en place, l\\'après-midi. Tes commis, eux, cuisinent toute la journée.","On cuisine pendant la production, le matin. Tes commis, eux, cuisinent toute la journée.")
rep("Touche un poste : réussis le mini-jeu et les plats sortent tout de suite. « Parfait » en donne encore plus.","Tapote un poste pour cuisiner plus vite. Il te manque des légumes ? Retourne au potager.")
rep('data-act="mg:${id}" data-card="${id}"','data-cook="${id}" data-card="${id}"')
rep("""  if(S.phase==='aprem'&&T.cooked<1&&tab==='cuisine')return $('#screen [data-act^="mg:"]');""","""  if(S.phase==='matin'&&T.harvest>=8&&T.cooked<1)return tab==='cuisine'?$('#screen [data-cook]'):$('#nav [data-act="tab:cuisine"]');""")
rep("if(p==='matin'){const ids=RAW.filter(id=>S.unlockedItems[id]&&inSeason(id)),taps=Math.round(t*3.5*.5);\n    ids.forEach(id=>{const a=tapYield(id)*taps/ids.length;S.inv[id]+=a;S.stats.harvest+=a;T.harvest+=a;});gainXP(taps*.12);}","if(p==='matin')teamProd(t,T);")
rep("pick(['perfect','cooked'])","'cooked'")
rep("{l:9,k:'pfs',ic:'knife',n:'Les séries « Parfait »',d:'Enchaîne les « Parfait » : des plats en plus à chaque fois.'}","{l:9,k:'coup',ic:'knife',n:'Le coup de main',d:'En cuisine, chaque tape compte double.'}")
rep("const V6K=new Set(['defis','crow','panier','cafe','pfs','gold']);","const V6K=new Set(['defis','crow','panier','cafe','coup','gold']);")
rep("if(bkF>0)a*=3;else if(unl('panier')&&++bk>=40){bk=0;bkF=6;Snd.fanfare();toast('Récolte folle ! Chaque tape compte triple pendant 6 s');}","if(bkF>0)a*=2;else if(unl('panier')&&++bk>=40){bk=0;bkF=6;Snd.fanfare();toast('Récolte folle ! Pendant 6 s, rien ne s\\'épuise et chaque tape compte double');}")
rep("{l:6,k:'panier',ic:'sprout',n:'La récolte folle',d:'Remplis le panier en récoltant : chaque tape compte triple.'}","{l:6,k:'panier',ic:'sprout',n:'La récolte folle',d:'Remplis le panier en récoltant : 6 secondes où rien ne s\\'épuise.'}")
# --- correctif : deux fermetures de fenêtre de suite pouvaient vider la fenêtre suivante ---
rep("sheetT=setTimeout(()=>{$('#sheet').innerHTML='';cacheRefs();},300);}","clearTimeout(sheetT);sheetT=setTimeout(()=>{if($('#sheet').classList.contains('on'))return;$('#sheet').innerHTML='';cacheRefs();},300);}")
# --- v9 bloc K : service plein écran, le passe, bug des rectangles (dessins sans masque dans les bulles) ---
rep('<div class="bub">${art(c.d)}','<div class="bub">${artF(c.d)}')
rep("pl.innerHTML=eat?art(eat.d)+","pl.innerHTML=eat?artF(eat.d)+")
rep("f.className='flyd';f.innerHTML=art(d);","f.className='flyd';f.innerHTML=artF(d);")
rep('const tk=document.querySelector(`.tok[data-dish="${c.d}"]`),ce=custEl(c);','const tk=document.querySelector(`.tok2[data-dish="${c.d}"],.tok[data-dish="${c.d}"]`),ce=custEl(c);')
rep("if(S.rush>0){tip*=2;pay*=2;}\n","if(c.k==='presse'&&sp)tip=Math.round(tip*2+pay*.2);if(S.rush>0){tip*=2;pay*=2;}\n")
rep("    if(price>max){S.rep=Math.max(0,S.rep-.2);visitor('Trop cher',k);return;}}\n  S.inv[d]-=1;","    if(price>max){S.rep=Math.max(0,S.rep-.2);visitor('Trop cher',k);return;}}\n  if(v<0&&k==='normal'&&unl('defis')){const y=Math.random();if(y<.12)k='presse';else if(y<.2&&avail.length>1)k='indecis';}\n  S.inv[d]-=1;")
rep(".cust.mad .cs{filter:saturate(.5)}",".cust.mad .cs{opacity:.82}")
# --- v9 : la récolte est plus rare, chaque tape rapporte plus d'expérience ---
rep("S.today.harvest+=a;Snd.pop();gainXP(.25);","S.today.harvest+=a;Snd.pop();gainXP(.6);")
# --- v9 blocs D + E : Ma salle (nom, nappes, murs, objets) et demandes des villageois ---
rep("pwa:0,ripe:{},","pwa:0,ripe:{},look:{},own:{},req:null,")
rep("return BONC[k]||1;};","return (BONC[k]||1)*decoB(k);};")
rep("gc=p===0?'#E5483B':P.trim","gc=lookN()||(p===0?'#E5483B':P.trim)")
rep("const g=c&&p<2,sk=g?'url(#ging)'","const g=(c&&p<2)||!!lookN(),sk=g?'url(#ging)'")
rep("if(p===0&&!c)s+=`<path d=\"M46 24v18\"","if(p===0&&!c&&!lookN())s+=`<path d=\"M46 24v18\"")
rep('height="92" fill="${P.wall}"','height="92" fill="${lookW()||P.wall}"')
rep('font-size="12" fill="#FFF6E6">${PAL[p].n}</text>','font-size="12" fill="#FFF6E6">${restoName(p)}</text>')
rep("fill=\"${p===3?'#F2D27A':'#FFF6E6'}\">${PAL[p].n}</text>","fill=\"${p===3?'#F2D27A':'#FFF6E6'}\">${restoName(p)}</text>")
rep('font-size="17" fill="#FFF6E6">${PAL[S.palier].n}</text>','font-size="17" fill="#FFF6E6">${restoName(S.palier)}</text>')
rep('font-size="19" fill="#FFF6E6">${PAL[S.palier].n}</text>','font-size="19" fill="#FFF6E6">${restoName(S.palier)}</text>')
# --- v9 bloc F : concours du dimanche ---
rep("look:{},own:{},req:null,","look:{},own:{},req:null,cnt:{last:'',on:null,med:{}},")
rep("  if(v<0&&k==='normal'&&unl('defis')){","  if(JUDGE){k='juge';v=-1;JUDGE=0;}else if(v<0&&k==='normal'&&unl('defis')){")
# --- v9 bloc H : météo ---
rep("cnt:{last:'',on:null,med:{}},","cnt:{last:'',on:null,med:{}},wx:'soleil',")
rep("'Rien de spécial au village aujourd\\'hui.'}</div></div></div>`;","'Rien de spécial au village aujourd\\'hui.'}</div></div></div>`+wxCard();")
# --- correctif : nouvelle partie = bonus de rénovation remis à zéro, météo et décor rafraîchis ---
rep("S=fresh();Object.assign(S,{music:m,sound:s,opt:o,pwa:1,seen:true}","S=fresh();BONC=null;setTimeout(()=>{try{wxSync();}catch(e){}},0);Object.assign(S,{music:m,sound:s,opt:o,pwa:1,seen:true}")
# --- correctif (3 h 45) : le client de passage (« Trop cher ») prenait la classe .talk de la fenêtre de Mamie = carré sombre ---
rep("setTimeout(()=>el.classList.add('talk'),700);","setTimeout(()=>el.classList.add('spk'),700);")
rep("el.classList.remove('talk');walkEl(el)","el.classList.remove('spk');walkEl(el)")
rep(".cust.talk .say{display:block}",".cust.spk .say{display:block}")
