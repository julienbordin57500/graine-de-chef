# --- v9 bloc A : vraie appli, sauvegarde, réglages ---
rep('<meta name="apple-mobile-web-app-status-bar-style" content="default">','<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">\n<link rel="manifest" href="manifest.webmanifest">')
rep('music:false,sound:true,seen:false,last:Date.now()};','music:false,sound:true,seen:false,opt:{mus:6,sfx:8,amb:5,fast:false,scn:true,calm:false,big:false},pwa:0,last:Date.now()};')
rep('function save(){if(DEMO)return;','function save(){if(DEMO||NOSAVE)return;')
rep("k={stars:S.stars+g,music:S.music,sound:S.sound}","k={stars:S.stars+g,music:S.music,sound:S.sound,opt:S.opt,pwa:S.pwa}")
rep("Object.assign(S,kp,{tutOff:true,stars:k.stars,music:k.music,sound:k.sound,seen:true});","Object.assign(S,kp,{tutOff:true,stars:k.stars,music:k.music,sound:k.sound,opt:k.opt,pwa:k.pwa,seen:true});")
rep("case'resetOk':{const m=S.music,s=S.sound;S=fresh();Object.assign(S,{music:m,sound:s,seen:true});","case'resetOk':{const m=S.music,s=S.sound,o=S.opt;S=fresh();Object.assign(S,{music:m,sound:s,opt:o,pwa:1,seen:true});")
rep("const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),b=i<0?'':k.slice(i+1);","const i=k.indexOf(':'),a=i<0?k:k.slice(0,i),b=i<0?'':k.slice(i+1);\n  if(ACT9[a]){ACT9[a](b,el);return;}")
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
