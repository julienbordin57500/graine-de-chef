# Graine de Chef — fiche du jeu

Jeu idle / clicker de Julien (pour lui seul pour l'instant), sur iPhone dans Safari.
- **En ligne :** https://julienbordin57500.github.io/graine-de-chef/
- **Dépôt :** `julienbordin57500/graine-de-chef`. Pousser sur `main` publie le jeu (GitHub Pages, 1 à 2 min).
- Fichiers : `index.html` (tout le jeu), `apple-touch-icon.png`, `icone-192.png`, `icone-512.png`, `manifest.webmanifest` et `sw.js`
  (vraie appli hors ligne), `sons/` (bruitages), `musique/` (lofi).
- **Depuis la v9, `index.html` est construit** par `outils/v9/build.py` : `base-v8.html` + retouches `patches.py` (chacune vérifiée)
  + morceaux `v9*.js` / `v9*.css`. Modifier les morceaux, puis lancer `outils/v9/chk.sh` (construit, écrit `sw.js`, vérifie la syntaxe).
  Tests : `outils/tests/` (voir « Tester »).
- Détail des versions : `historique.md`.

## v9 (nuit du 05 au 06/12/2026, demandé par Julien : « vas-y, fais tout ça, publie direct »)
- **Vraie appli** : manifeste + `sw.js` (plein écran, marche sans réseau ; la page se recharge du réseau d'abord, la musique se met
  en cache à la première écoute). Barre d'état transparente. Fenêtre « Le jeu sur ton écran d'accueil » une fois dans Safari (`sheetInstall`).
  **L'appli de l'écran d'accueil ne voit pas la partie de Safari** : on copie un code dans Safari, l'appli le demande au premier lancement (`sheetAppHello`).
- **Sauvegarde par code** (`makeCode` / `readCode` ; `GDC2-` = partie compressée gzip en base64) : Réglages › Sauvegarder ou remettre une partie.
- **Réglages refaits** (`sheetSettings`, `S.opt` : musique, bruitages, ambiance de 0 à 10 ; Enchaîner ; petites scènes ; moins d'animations ;
  grand texte) + **carnet de Mamie** (`CARNET`, crédits des sons `CREDITS`). **Enchaîner** (`fastSign`) : la pancarte démarre seule après 4 s
  (toucher le fond l'arrête), bilan du soir court.
- **Vrais sons** (`Audio9`, `SFX`, `AMBS`) : enregistrements CC0 de Freesound dans `sons/` (page qui se tourne, livre, toc sur bois, cloche
  de comptoir, caisse, coq…), ambiances en boucle selon l'onglet et le moment (oiseaux, cuisine, salle, grillons), musique lofi HoliznaCC0
  (CC0, 7 morceaux) dans `musique/`. Les anciens sons synthétisés ne servent que de secours.
- **La production** (Julien : « les recettes, c'est hyper redondant ») : l'après-midi disparaît. Le matin = récolte et cuisine en même temps
  (75 s, bouton Potager / Cuisine `prodSeg`). **Les légumes mûrs repoussent** (`S.ripe`, `RIPE` : 8 + 2 par niveau d'outil, 0,8 par seconde ;
  jauge sur chaque bac) : fini les 200 patates le jour 1. **Cuisine sans mini-jeu** : on tapote un poste (`cookTap`, 4 tapes par plat simple),
  les commis cuisinent seuls. Niveau 9 : « Le coup de main » (tape double) remplace les séries « Parfait ».
- Correctif : deux fermetures de fenêtre coup sur coup vidaient la fenêtre suivante (`closeSheet`).
- **Service du soir plein écran** (`v9d.js`) : pendant le service, la barre du bas disparaît (`body.svcfull`), sous-onglets
  Le service / La carte / Aménager (`salleSub`, `salleSeg`) ; la carte et l'aménagement **mettent le service en pause**.
  **Le passe** (`passHTML`, `PASS`) : toucher un plat puis le client qui le veut (ou l'inverse) ; un seul plat = toucher le client ;
  mauvais plat (`wrongDish`) = série à zéro et patience −1,5 s. Clients **pressés** (pourboire ×2) et **indécis** (changent d'avis une fois).
- **Bug des rectangles** derrière les clients : c'étaient les styles `.k-noel` / `.k-riche` (fond des fiches) appliqués aux clients de la salle
  → `.cust.k-noel,.cust.k-riche{background:none}`. Les plats des bulles sont dessinés sans masque (`artF`).
  Et le client de passage (« Trop cher », `visitor`) prenait la classe `.talk` de la fenêtre de Mamie (voile sombre) : renommée `spk` (06/12, 3 h 45).
- Le dimanche, le bilan du soir a une ligne « Concours » (`v9k.js`).
- **Ma salle** (`v9e.js`, `sheetDeco`, `S.look`, `S.own`) : nom du resto sur toutes les enseignes (`restoName`), nappes, murs ;
  14 objets (`DECO`) sur les tables / dans le coin / au plafond, chacun un petit bonus (passe par `bon()` → `decoB`).
- **Demandes des villageois** (`S.req`, `reqRoll`, `reqCard`) : une histoire, 3 jours de délai, livrée depuis la salle ; récompense =
  argent, amitié, et un **cadeau unique** pour la salle (`GIFT`, un par habitant ; une clé s'il est déjà reçu).
- **Concours du dimanche** (`v9f.js`, vrai calendrier ; `?dimanche=1` pour tester) : 3 juges au service (bulle dorée), jusqu'à 4 étoiles
  chacun ; or 10 / argent 7 / bronze 4 sur 12 (`MED`) ; médailles au mur de la salle et dans `S.cnt.med`.
- **Météo** (`v9g.js`, `S.wx`, `WX`, tirée chaque matin selon la saison, au tableau du marché) : soleil (+ clients), pluie (repousse
  ×1,35, − clients, son de pluie), orage (pourboires ×1,3, tonnerre), brouillard (pas de corbeaux), neige (patience ×1,2). Calque `#wx`.
- **Carte du village** (`v9h.js`, Domaine › « Voir la carte du village », `sheetMap`) : 8 maisons, fiche de l'habitant, point rose = demande.
- **Animaux** (léger, `v9i.js`) : vrais cris à la récolte des œufs, de la viande, du fromage, des truffes, et basse-cour au potager.
- **Pistache, le chat du resto** (`v9i.js`, `catTap`, son `sons/miaou.mp3` CC0) : dort dans la salle pendant le service (dès le jour 3) ;
  une caresse par soir = +1 à la série (`S.today.cat`). **Mamie présente les nouveautés** une fois aux parties déjà commencées (`NEWS9`, `S.tut.v9`).
- Rappels (`v9j.js`) : demande en cours et concours du dimanche au tableau du matin (`reqMini`, `cntCard`), demande rappelée en cuisine
  pendant la production (`.rqmini`), météo du jour en petit dans la barre du haut (`phWx`). Nappe noire ajoutée.
- Petits iPhone : service compact sous 720 px de haut ; tables et clients rangés par rangée (`custZ`) pour toucher le bon client.
- XP : la récolte donne 0,6 par tape, chaque plat cuisiné 2 (la récolte étant plus rare, le niveau 2 reste atteint le jour 1).
- Tests : `outils/tests/e2e.sh "t9k=1&demo=1"` (service), `t9e` (déco, demandes), `t9f` (+`&dimanche=1`), `t9h` (météo), `t9i` (carte),
  avec `WS=390,844` devant et `inject-v9.txt 9000` derrière.

## Le jeu (v8, 05/12/2026)
Chaque journée = **le marché** (sans chrono), puis trois temps courts (durées dans `PH`, section « Données du jeu »).
**Une pancarte en bois** (`SIGN`, `showSign`) ouvre chaque moment : ce qu'il faut faire en 3 lignes, bouton pour démarrer ;
le chrono ne part qu'au bouton. Elle rappelle aussi le résultat du moment d'avant (« 42 plats préparés »).
0. **Le marché** (`S.phase='plan'` ; le jour 1 = journée tuto, voir v7, et commence directement par la récolte) : **tous les achats se font ici**
   (parcelles, outils, machines, commis, recettes, salle, agrandir : `shopOpen()`). Pendant la journée, les achats sont cachés.
   Le tableau (`sheetPlan`) : évènement du jour (`EVENTS`), **3 défis du jour**, 3 **commandes du village** (en choisir une,
   à livrer avant la fin du service, sinon −2 de réputation), **affaire du jour** à −30 % (`S.deal`), 3 **bons placements**
   (calcul dans `perDay`). Bouton « Lancer la journée ».
1. **La récolte** (matin, 40 s) : on tapote les parcelles. La **marchande** propose d'acheter des produits bruts
   (Vendre / Non merci). Parfois un **légume en or** (×20).
2. **La mise en place** (après-midi, 60 s) : un poste par recette avec son commis animé. Toucher un poste ouvre un
   **mini-jeu** (`MGT`) : **couper** (glisser), **cuire** (arrêter le curseur dans le vert), **assembler** (ordre des ingrédients).
   Raté = 1 plat, bien = 3 (2 gros plats), parfait = 4 (3) ; une réussite fait cuisiner le commis ×2 pendant 12 s.
   Parfois une casserole **déborde** : « Vite ! » en 3 s (+1 plat), sinon c'est brûlé.
3. **Le coup de feu** (soir, 60 s) : la salle vue d'en haut. **On touche un client assis pour le servir** (plus de glisser :
   Julien trouvait ça ennuyant). Servi vite = pourboire « Rapide » ou « Éclair ». **Série** : tous les 8 clients d'affilée,
   coup de feu de 8 s (tout rapporte double, jauge sous les compteurs). Pièces à toucher sur les tables (seules après 3,5 s).
   Clients spéciaux : généreux, critique, Père Noël en décembre. Client en or : coup de feu de 20 s. Le Serveur sert tout seul.
   Bilan du soir : **1 à 3 étoiles** selon la part de clients assis servis (90 % = 3), bonus de 5 % des ventes par étoile.
- **Défis du jour** (`DEFT`, `rollDefis`, à partir du jour 2 et du niveau 3) : récolter, légume en or, « Parfait », plats, clients servis,
  série, 3 étoiles, commande. Les objectifs suivent la veille (+10 %). Bouton coupe en haut (point rouge = à récupérer).
  Les trois récupérés ouvrent le **coffre du chef** (+50 % et +3 de réputation). Oubliés : encaissés au marché suivant.
- **Cadeau du jour** (`sheetGift`, vrais jours d'affilée, 7 cases, le 7e = gros lot) à l'ouverture du jeu.
- **Négociation supprimée** le 05/12 (Julien : « ça sert à rien »). Plus de client négociateur.
- **Progression (v6)** : **niveau de chef** (bouton rond en haut à droite, à la place de la roue ; `gainXP`, `xpNeed`) :
  récolte 0,25 par tape, mini-jeu 2 / 5 / 8, client servi 3 (5 si « Éclair »), corbeau 4, défi 15, commande 20 ;
  chaque niveau donne une prime, tous les 5 niveaux +5 de réputation. Les réglages sont dans la fenêtre du chef.
  **Carnet de recettes** (`S.mast`, `MST` = 20, 60, 150, 400, 1000 plats) : jusqu'à 5 étoiles par plat, +10 % de prix chacune.
  **Machines** ×2 aux niveaux 10, 25, 50 et 100 (`machMult`).
- **Matin (v6)** : **corbeaux** (`crowSpawn`, 2,8 s pour le chasser, sinon il vole ≈ 10 tapes de récolte) ;
  **panier** (40 tapes rapides = récolte folle 6 s, tapes ×3). **Après-midi** : série de « Parfait » = jusqu'à +3 plats.
  **Soir** : 35 % des pièces ont une tasse de café, +50 % si on les touche avant qu'elles soient ramassées seules.
- **v7 (05/12, demandé par Julien : « le jeu perd vite son intérêt »)** :
  - **Tuto avec Mamie Odette** (grand-mère qui confie sa ferme-auberge ; `talk`, `TUT`, `custSVG(7,'mamie')`) : jour 1 aux durées
    divisées par 2 (`phT`), argent gagné gardé, lien « Passer le tuto » (`S.tutOff`), 2 clés offertes en fin de jour 1,
    présentation du marché au jour 2. Anciennes parties (jour > 1) : pas de tuto.
  - **Chrono en pause** dès qu'une fenêtre, une pancarte ou Mamie est à l'écran (`paused()`) ; le compteur affiche « Pause ».
  - **Un déblocage par niveau** (`LVU`, `unl(k)`) : 2 domaine, 3 défis, 4 corbeaux, 5 habitants, 6 panier, 7 soirées spéciales,
    8 café, 9 séries « Parfait », 10 client en or, 11 soirée match, 13 chandelles (+ chapitres du domaine aux niveaux 5, 9, 13).
    Chaque niveau : prime, 1 clé (3 tous les 5 niveaux), +1 % sur le prix des plats. Grand écran de niveau (`sheetLevel`,
    montré après la phase en cours via `lvQ`), barre « Prochain niveau » au marché et au bilan (`lvStrip`), « La route du chef » (`routeHTML`).
  - **Domaine de Mamie** (5e onglet, `vDomaine`, `RENO`) : 4 chapitres × 4 rénovations payées en **clés** (`S.keys`), bonus
    permanents (`bon(k)` : récolte, machines, prix, patience, pourboires, clients, commis). Rénovations seulement hors chrono.
    Clés : coffre du chef 2, service 3★ 1, niveau 1 (3 tous les 5), commande 1, soirée réussie 2, cœur d'habitant 1.
  - **Habitants** (`VIL`, 8 personnages, 12 % des clients) : amitié `S.vil` (+1, +2 si plat préféré, +1 si « Éclair »), 5 cœurs.
  - **Soirées spéciales** (`NIGHTS`, `rollNight`, 45 % des jours) : mariage, fête des habitants, match (2 buts = coup de feu), chandelles.
  - **« Laisser l'équipe faire »** sur les pancartes (`teamPlay`) : la phase est faite à 50 % d'efficacité (soir = 1 étoile).
  - La partie garde niveau, clés, domaine et habitants au prestige.
  - **Parties commencées avant la v7** (`S.legacy`) : défis, corbeaux, panier, café, séries « Parfait » et client en or
    restent ouverts quel que soit le niveau (`V6K`), pour ne rien retirer à Julien.
- **v7.2 (05/12, demandé par Julien)** :
  - **Main du tuto** (`HAND`, `handTarget`, `handSync` appelé à la fin de `update()`) : au jour 1 seulement, elle tapote la
    parcelle (jusqu'à 8 récoltes), le poste de cuisine (jusqu'au 1er plat), puis un client assis (jusqu'à 2 servis).
  - **Grenier de Mamie** (onglet Domaine, ouvert quand le chapitre 1 est fini ; `grenier`, `sheetChest`, `GREN` = 3 clés le coffre) :
    45 % argent (30 % des ventes de la veille, 150 € mini), 25 % coup de feu d'ouverture (`S.feu` : 20 s au début du prochain soir),
    18 % expérience de recette, 12 % +8 de réputation. Point rouge sur l'onglet si 6 clés et rien à rénover (`domDot`).
  - **Habitants reconnaissables** : chaque habitant a son look fixe dans `custSVG` (types `v0` à `v7`), visible même en hiver.
  - **Pancarte plus basse** (`.psign`, marge haute + 104 px) : le médaillon ne cache plus les pièces et les cœurs.
- Machines et commis travaillent toute la journée, et aussi sans le joueur.
- Absence de plus de 2 min : l'équipe tient le resto (ventes à 15 % du rythme, 8 h maxi), puis une nouvelle journée commence.
- **Produits de saison** (récolte à la main seulement, pas de machine) : hiver châtaigne (marrons chauds, bûche),
  printemps fraise, été pastèque, automne potiron. Les plats de saison valent plus et les clients les préfèrent.
- Paliers : Food truck → Bistrot → Brasserie → Restaurant étoilé, puis **prestige** (« Nouveau resto », étoiles +10 % pour toujours).
- **Musique coupée le 05/12** (Julien trouvait le grésillement horrible) : il prépare une playlist lofi d'environ 45 min
  à mettre à la place (fichier audio). Le code de l'ancienne musique (`Music`) reste car les bruitages passent par lui.
  Bruitages et réglages dans la roue dentée.
- Partie enregistrée sur le téléphone (`localStorage`, clé `graine-de-chef-v1`, format `v:7`). Rien sur un serveur.
- Bouton « Passer » (2 tapes) pour finir un moment plus tôt. Une journée ≈ 2 min 40, plus le marché.
- **Équilibrage v7.1** (robot `outils/robot-equilibrage.html`, 05/12) : jour 1 (tuto) ≈ 215 €, Bistrot jour 4,
  Brasserie jour 7 (joueur rapide) à 12 (joueur moyen, `&skill=0.7`), domaine fini vers le jour 15, Étoilé après le jour 20.
  **v9 (06/12, robot adapté)** : jour 1 ≈ 250 € (moyen) à 560 € (rapide), niveau 2 atteint ; Bistrot jour 3 ; Brasserie jour 6 (rapide)
  à 8 (moyen). Un peu plus rapide qu'en v7.1 (cuisine en tapotant, plus d'XP), jugé acceptable.
  Gains en plus, en part des ventes de la veille : défis 6 à 10 % chacun, coffre 50 % des défis, bonus 5 % par étoile,
  prime de niveau 12 %, fin de chapitre du domaine 50 %, soirée 25 %. Cœur d'habitant = 3 × prix du plat × cœurs.
  Niveaux : `xpNeed` = 60 × 1,38^(niveau − 1). Avant la v7.1, la v6 allait déjà trop vite (1 500 € le jour 1, Bistrot jour 3).

## Direction artistique (décidée avec Julien le 05/12/2026)
- Style **« ferme douillette »** : cartoon tout rond et mignon, contours encre `#2E2219`, crème `#FFF6E6`, vert `#5DB443`, bois.
  Polices : Lilita One (titres, panneaux), Fredoka (texte).
- Panneaux de bois pour les titres, objectif sur un parchemin tenu par le petit chef, carte sur une ardoise, onglets en bois.
- **Les saisons suivent le vrai calendrier** (neige en hiver, fleurs au printemps, tournesols en été, feuilles en automne ; Noël en décembre).
- **Le ciel suit le moment de la journée (v8, `skyT`, `tod()`)** : aube en bandes pêche le matin (et au marché), plein jour
  l'après-midi, nuit étoilée avec lune pendant le service et après. Dehors (potager, machines, domaine) le décor fait la nuit lui-même
  (`nightL`, fenêtres allumées) ; `#tint` ne sert plus qu'à l'intérieur (cuisine, salle). Le décor `#bg` n'est redessiné que si
  l'onglet, le moment, le palier ou les rénovations changent (`renderBg`, clé `bgK`).
- **Le domaine se voit (v8)** : `farm()` dessine l'auberge de Mamie avec chaque rénovation (fenêtres condamnées → rideaux, orties → pavés,
  grange délavée → rouge, puits, four à pain, pergola, fontaine, lampions, kiosque). Elle est en bas du potager (avec des poules)
  et en grande image en haut de l'onglet Domaine (`domHero`). La cuisine montre le chapitre « cuisines » (`kitchenProps` :
  buffet → four à pain, petite cuisinière → piano, frigo → chambre froide, herbes) ; la salle montre le chapitre « salle »
  (parquet, poêle, nappes à carreaux, plaque « Chez Odette »).
- **Une salle par palier (v8, `hallBG`, `tableSVG`, `chairSVG`)** : food truck sous les étoiles sur des pavés, bistrot (store rouge),
  brasserie (lustres, banquette en cuir, boiseries), étoilé (bleu nuit et or, nappes blanches, rose). Vue sur la rue du village.
- **Effets (v8)** : légume qui saute et terre (`popVeg`), pièces qui volent au compteur (`coinFly`), étoiles sur « Parfait » (`starBurst`),
  cœurs et grand bond sur « Éclair » (`heartPop`), vapeur sur les assiettes.
- **Petites scènes entre les moments (v8, `sceneGo`, `SCENES`)** : 1,5 s au bouton de la pancarte (lever du soleil et coq ;
  feux qui s'allument ; soleil couchant, « Fermé » → « Ouvert », lampions). Une tape pour passer, chrono en pause (`paused()`),
  rien avec « Laisser l'équipe faire », rien si l'iPhone demande moins d'animations, rien dans les tests `?test=e2e…`.
- **Dessins plus fins (v8)** : parcelles en bacs de planches (`plotSVG` ; paille pour œufs, viande, fromage), ombre et reflet fixes
  sur chaque légume et plat (masque à la forme du dessin, `shdInit` + `shdG`, appelé dans `art` et `nestArt`), ombres sur les
  visages et les corps (`cres`), machines en petite scène (`machScene`).
- **Mouvement : Julien veut un jeu vivant** (demandé le 05/12) : légumes qui se balancent, machines qui travaillent,
  vapeur en cuisine, nuages, fumée, neige ou pétales en fond, cartes qui arrivent en rebondissant, icônes d'onglet qui gigotent.
  C'est voulu pour ce jeu, malgré la règle « pas d'animation en boucle » de la charte. Toujours **jamais de reflet qui balaie**.
- Pas d'émojis comme icônes ; graisse 700 maxi.
- En plein moment de la journée, l'onglet concerné passe en « mode concentré » (sans titre ni objectif).

## Repères dans `index.html`
Le script est découpé par des titres `/* ===== … ===== */`, dans cet ordre :
Données du jeu (ITEMS, MACH, REC, PAL, UPG, PH) · Dessins (ART, saisons SZ, icônes IK, clients custSVG, décors bg*, sceneSVG)
· État · Règles (step, tableau du matin : rollDay / orderTake / orderDeliver ; journée : startPhase / endPhase /
  morningStep / kitchenStep / serviceStep ; salle : arrive / seatCust / serveSit / collect ; défis : DEFT / rollDefis / defCheck ; cadeau : giftClaim ; v7 : LVU / RENO / NIGHTS / VIL / bon ; progression : gainXP / lvQ / giveKeys / addMast ; corbeaux : crowSpawn)
· Format · Objectif du moment · Écrans (vPotager, vMachines, vCuisine avec station / cookSVG, vSalle avec hallBG)
· Affichage (dont la salle du soir : hallSync, hallTap) · Mini-jeux (mgOpen, MGF)
· Domaine (vDomaine, RART, renoBuy, grenier, sheetChest) · Mamie (talk, TUT, main du tuto handSync)
· v8 : décors vivants (skyT, farm, domHero, kitchenProps, bgDomaine) juste avant « Le resto, vu de l'intérieur » ; salles hallBG ; effets et scènes (popVeg, coinFly, sceneGo) juste avant `restT` ; dessins (shdInit, plotSVG, machScene) juste avant custSVG · Équipe (teamPlay) · Niveaux (sheetLevel, lvStrip, routeHTML)
· Fenêtres (pancartes SIGN / showSign, sheetPlan, sheetDefis, sheetGift, sheetChef, bilan sheetPhaseEnd) · Actions
· Musique lofi · Temps qui passe · Démarrage.
Chercher avec `grep`, ne pas tout relire (le fichier est long).

## Tester
- Adresses de test : `?demo=1` (fausse partie niveau 10, **jamais enregistrée**), `&night=mariage|match|chandelles|habitants`, `&tab=domaine`, `&phase=matin|aprem|soir`, `&tab=salle`,
  `?saison=printemps|ete|automne|hiver`, `?noel`.
- Chrome headless ne descend pas sous 500 px de large : mettre le jeu dans une `<iframe>` de 390 × 844
  (marge gauche 55 px) dans une fenêtre de 500 px, puis recadrer l'image au centre (`sips -c 1688 780` à l'échelle 2).
- `node --check` sur le script extrait pour vérifier la syntaxe ; tests de bout en bout dans le navigateur intégré
  (appeler `act('start')` puis `act('go')`, `step(dt,true)`, `mgOpen('frites')`, `serveSit(client,true)`, `endPhase()`…).
  Autre façon rapide : un script de test qui écrit ses résultats dans `document.title`, lu avec `--dump-dom` en headless.
- **Robot d'équilibrage** : coller `outils/robot-equilibrage.html` juste avant `</body>` d'une copie, ouvrir avec
  `?test=bot&days=20` (`&skill=0.7` pour un joueur moyen), `--virtual-time-budget=40000` ; une ligne par jour dans le titre.
- Captures headless : les transitions CSS restent figées (fenêtre à moitié montée, salle invisible). Pour une capture,
  ajouter `<style>*{transition:none!important}</style>` et couper les bruitages (`Snd`) dans le script injecté.
  Pour figer une scène ou un effet : `window.SCNHOLD=1` puis `document.getAnimations().forEach(a=>{a.pause();a.currentTime=1200})`.
- Le navigateur intégré ne recharge pas une page déjà ouverte à la même adresse : fermer l'onglet puis rouvrir.

## Revenir en arrière
- `e4deed7` = v8 (juste avant la v9 : appli, sons, production).
- Commit 1 = v1 (look « appli ») ; commit 2 = v2 (ferme douillette, sans la journée en trois temps) ;
  `01104e3` = v7.2 (juste avant la v8 : décors vivants, salles par palier, scènes, nouveaux dessins) ;
  `b90fba7` = v7.1 (juste avant la v7.2 : main du tuto, grenier, looks des habitants) ; `d1d3428` = v7 ;
  `034e4db` = v6 (juste avant la v7 : tuto Mamie, déblocages par niveau, domaine, habitants, soirées, équipe).
  `e22d234` = v5 (juste avant la v6 : niveau de chef, étoiles de recettes, corbeaux, panier, café).
  `f665f2c` = v4.1 (nouveau look, juste avant la v5 : marché, pancartes, défis, coup de feu).
  `a592b9c` = v4 (avant le nouveau look v4.1).
  `6545a1c` = v3 sans musique (file de clients à servir, tapoter pour cuisiner), juste avant la v4.
