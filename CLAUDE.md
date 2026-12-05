# Graine de Chef — fiche du jeu

Jeu idle / clicker de Julien (pour lui seul pour l'instant), sur iPhone dans Safari.
- **En ligne :** https://julienbordin57500.github.io/graine-de-chef/
- **Dépôt :** `julienbordin57500/graine-de-chef`. Pousser sur `main` publie le jeu (GitHub Pages, 1 à 2 min).
- Fichiers : `index.html` (tout le jeu : HTML + CSS + JS, aucun outil à installer) et `apple-touch-icon.png` (icône d'écran d'accueil).
- Détail des versions : `historique.md`.

## Le jeu (v4, 05/12/2026)
Chaque journée commence par **le tableau du matin**, puis trois temps chronométrés (durées dans `PH`, section « Données du jeu ») :
0. **Le tableau du matin** (`S.phase='plan'`, sans chrono ; le jour 1 commence directement par la récolte) :
   évènement du jour (`EVENTS` : fête, pluie, soleil, critique, touristes, foire aux machines, pénurie),
   3 **commandes du village** (en choisir une, à livrer avant la fin du service avec le bouton « Livrer », sinon −2 de réputation),
   **affaire du jour** à −30 % (`S.deal`, s'applique partout où l'objet est en vente), 3 **bons placements**
   (« ≈ +X € par jour · rentabilisé en N jours », calcul dans `perDay`). Bouton « Récolter » pour lancer la journée.
1. **La récolte** (matin, 40 s) : on tapote les parcelles. La **marchande du marché** propose d'acheter des produits bruts
   (Vendre / Négocier / Non merci ; quantité plafonnée à 25 × (palier + 1)). Parfois un **légume en or** (×20).
2. **La mise en place** (après-midi, 70 s) : la cuisine en scène, un poste par recette avec son commis animé.
   Toucher un poste ouvre un **mini-jeu** (type par recette dans `MGT`) : **couper** (glisser le doigt sur les légumes, 4 s),
   **cuire** (arrêter le curseur dans le vert, le jaune = parfait), **assembler** (toucher les ingrédients dans l'ordre, 6 s).
   Raté = 1 plat, bien = 3 (2 pour les gros plats), parfait = 4 (3) ; une réussite fait aussi cuisiner le commis ×2 pendant 12 s.
   Parfois une casserole **déborde** : bouton « Vite ! » à toucher en 3 s (+1 plat), sinon c'est brûlé.
3. **Le service** (soir, 150 s) : la salle vue d'en haut. Les clients entrent, attendent à la porte (2 maxi), s'assoient
   (3 tables au départ, jusqu'à 6 avec l'amélioration Tables), une bulle montre le plat voulu avec la patience.
   On **glisse le plat depuis le passe** jusqu'à la table (ou on touche le plat puis la table). Mauvais plat = −0,2 de réputation.
   Ils mangent, puis laissent des **pièces** à toucher (la table reste prise tant qu'elles y sont ; ramassées seules après 9 s).
   Série = pourboires. Clients spéciaux : généreux, critique, négociateur, Père Noël en décembre (paie triple).
   Le **client en or** traverse la salle (pourboire + « coup de feu »). Le **Serveur** sert tout seul.
- **Négociation au curseur** (client négociateur le soir, marchande le matin) : on choisit son prix, le visage réagit
  en direct (content, hésitant, fâché), 3 essais ; au-delà de sa limite il contre-propose, trop loin il s'en va.
- Entre deux moments : une fenêtre de bilan. Bouton « Passer » (2 tapes) pour finir un moment plus tôt.
- Machines et commis travaillent toute la journée, et aussi sans le joueur.
- Absence de plus de 2 min : l'équipe tient le resto (ventes à 15 % du rythme, 8 h maxi), puis une nouvelle journée commence.
- **Produits de saison** (récolte à la main seulement, pas de machine) : hiver châtaigne (marrons chauds, bûche),
  printemps fraise, été pastèque, automne potiron. Les plats de saison valent plus et les clients les préfèrent.
- Paliers : Food truck → Bistrot → Brasserie → Restaurant étoilé, puis **prestige** (« Nouveau resto », étoiles +10 % pour toujours).
- **Musique coupée le 05/12** (Julien trouvait le grésillement horrible) : il prépare une playlist lofi d'environ 45 min
  à mettre à la place (fichier audio). Le code de l'ancienne musique (`Music`) reste car les bruitages passent par lui.
  Bruitages et réglages dans la roue dentée.
- Partie enregistrée sur le téléphone (`localStorage`, clé `graine-de-chef-v1`, format `v:4`). Rien sur un serveur.
- Équilibrage testé avec un joueur automatique (v4) : jour 1 ≈ 300 €, Bistrot vers le jour 5, Brasserie vers le jour 13
  (≈ 4 min 30 par journée, plus le tableau du matin). Sans commis, on plafonne vers 45 plats par jour : c'est voulu.

## Direction artistique (décidée avec Julien le 05/12/2026)
- Style **« ferme douillette »** : cartoon tout rond et mignon, contours encre `#2E2219`, crème `#FFF6E6`, vert `#5DB443`, bois.
  Polices : Lilita One (titres, panneaux), Fredoka (texte).
- Panneaux de bois pour les titres, objectif sur un parchemin tenu par le petit chef, carte sur une ardoise, onglets en bois.
- **Les saisons suivent le vrai calendrier** (neige en hiver, fleurs au printemps, tournesols en été, feuilles en automne ; Noël en décembre).
- Le ciel change avec la journée : normal le matin, plus chaud l'après-midi, nuit pendant le service (calque `#tint`).
- **Mouvement : Julien veut un jeu vivant** (demandé le 05/12) : légumes qui se balancent, machines qui travaillent,
  vapeur en cuisine, nuages, fumée, neige ou pétales en fond, cartes qui arrivent en rebondissant, icônes d'onglet qui gigotent.
  C'est voulu pour ce jeu, malgré la règle « pas d'animation en boucle » de la charte. Toujours **jamais de reflet qui balaie**.
- Pas d'émojis comme icônes ; graisse 700 maxi.
- En plein moment de la journée, l'onglet concerné passe en « mode concentré » (sans titre ni objectif).

## Repères dans `index.html`
Le script est découpé par des titres `/* ===== … ===== */`, dans cet ordre :
Données du jeu (ITEMS, MACH, REC, PAL, UPG, PH) · Dessins (ART, saisons SZ, icônes IK, clients custSVG, décors bg*, sceneSVG)
· État · Règles (step, tableau du matin : rollDay / orderTake / orderDeliver ; journée : startPhase / endPhase /
  morningStep / kitchenStep / serviceStep ; salle : arrive / seatCust / deliver / collect ; négociation : openNego / negPropose)
· Format · Objectif du moment · Écrans (vPotager, vMachines, vCuisine avec station / cookSVG, vSalle avec hallBG)
· Affichage (dont la salle du soir : hallSync, glisser-déposer dragMove / dragEnd) · Mini-jeux (mgOpen, MGF)
· Fenêtres (sheetPlan, sheetNego…) · Actions
· Musique lofi · Temps qui passe · Démarrage.
Chercher avec `grep`, ne pas tout relire (le fichier est long).

## Tester
- Adresses de test : `?demo=1` (fausse partie, **jamais enregistrée**), `&phase=matin|aprem|soir`, `&tab=salle`,
  `?saison=printemps|ete|automne|hiver`, `?noel`.
- Chrome headless ne descend pas sous 500 px de large : mettre le jeu dans une `<iframe>` de 390 × 844
  (marge gauche 55 px) dans une fenêtre de 500 px, puis recadrer l'image au centre (`sips -c 1688 780` à l'échelle 2).
- `node --check` sur le script extrait pour vérifier la syntaxe ; tests de bout en bout dans le navigateur intégré
  (appeler `act('start')`, `step(dt,true)`, `mgOpen('frites')`, `deliver(id,plat)`, `openNego('q',id)`…).
- Le navigateur intégré ne recharge pas une page déjà ouverte à la même adresse : fermer l'onglet puis rouvrir.

## Revenir en arrière
- Commit 1 = v1 (look « appli ») ; commit 2 = v2 (ferme douillette, sans la journée en trois temps) ;
  `a592b9c` = v4 (avant le nouveau look v4.1).
  `6545a1c` = v3 sans musique (file de clients à servir, tapoter pour cuisiner), juste avant la v4.
