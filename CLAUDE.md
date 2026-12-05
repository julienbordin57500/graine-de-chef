# Graine de Chef — fiche du jeu

Jeu idle / clicker de Julien (pour lui seul pour l'instant), sur iPhone dans Safari.
- **En ligne :** https://julienbordin57500.github.io/graine-de-chef/
- **Dépôt :** `julienbordin57500/graine-de-chef`. Pousser sur `main` publie le jeu (GitHub Pages, 1 à 2 min).
- Fichiers : `index.html` (tout le jeu : HTML + CSS + JS, aucun outil à installer) et `apple-touch-icon.png` (icône d'écran d'accueil).
- Détail des versions : `historique.md`.

## Le jeu (v3, 05/12/2026)
Une **journée en trois temps** (durées dans `PH`, section « Données du jeu ») :
1. **La récolte** (matin, 40 s) : on tapote les parcelles. La **marchande du marché** propose d'acheter des produits bruts
   (bon en bas de l'écran : Vendre / Négocier / Non merci ; quantité plafonnée à 25 × (palier + 1)). Parfois un **légume en or** (×20).
2. **La mise en place** (après-midi, 70 s) : on cuisine ; chaque tape sur « Tapote pour accélérer » avance la cuisson de 7 %.
   Parfois une casserole **déborde** : bouton « Vite ! » à toucher en 3 s (+1 plat), sinon c'est brûlé.
3. **Le service** (soir, 150 s) : file de clients (3 à 5), chacun à **servir** à la main avant la fin de sa patience.
   Série de clients servis = pourboires. Clients spéciaux : généreux, critique, négociateur (Accepter / Négocier / Refuser),
   Père Noël en décembre (paie triple). Le **client en or** traverse la salle : le toucher donne un gros pourboire et un
   « coup de feu » (deux fois plus de clients pendant 20 s). Le **Serveur** (Aménager) sert tout seul.
- Entre deux moments : une fenêtre de bilan, puis « C'est parti ». Bouton « Passer » (2 tapes) pour finir un moment plus tôt.
- Machines et commis travaillent toute la journée, et aussi sans le joueur.
- Absence de plus de 2 min : l'équipe tient le resto (ventes à 15 % du rythme, 8 h maxi), puis une nouvelle journée commence.
- **Produits de saison** (récolte à la main seulement, pas de machine) : hiver châtaigne (marrons chauds, bûche),
  printemps fraise, été pastèque, automne potiron. Les plats de saison valent plus et les clients les préfèrent.
- Paliers : Food truck → Bistrot → Brasserie → Restaurant étoilé, puis **prestige** (« Nouveau resto », étoiles +10 % pour toujours).
- **Musique coupée le 05/12** (Julien trouvait le grésillement horrible) : il prépare une playlist lofi d'environ 45 min
  à mettre à la place (fichier audio). Le code de l'ancienne musique (`Music`) reste car les bruitages passent par lui.
  Bruitages et réglages dans la roue dentée.
- Partie enregistrée sur le téléphone (`localStorage`, clé `graine-de-chef-v1`). Rien sur un serveur.
- Équilibrage testé avec un joueur automatique : jour 1 ≈ 450 €, Bistrot vers le jour 4-7, Brasserie vers le jour 11 (≈ 4 min 30 par journée).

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
· État · Règles (step, journée : startPhase / endPhase / morningStep / kitchenStep / serviceStep, file des clients)
· Format · Objectif du moment · Écrans (vPotager, vMachines, vCuisine, vSalle) · Affichage · Actions
· Musique lofi · Temps qui passe · Démarrage.
Chercher avec `grep`, ne pas tout relire (le fichier est long).

## Tester
- Adresses de test : `?demo=1` (fausse partie, **jamais enregistrée**), `&phase=matin|aprem|soir`, `&tab=salle`,
  `?saison=printemps|ete|automne|hiver`, `?noel`.
- Chrome headless ne descend pas sous 500 px de large : mettre le jeu dans une `<iframe>` de 390 × 844
  (marge gauche 55 px) dans une fenêtre de 500 px, puis recadrer l'image au centre (`sips -c 1688 780` à l'échelle 2).
- `node --check` sur le script extrait pour vérifier la syntaxe ; tests de bout en bout dans le navigateur intégré
  (appeler `act('start')`, `step(dt,true)`, `serve(id)`…).

## Revenir en arrière
- Commit 1 = v1 (look « appli ») ; commit 2 = v2 (ferme douillette, sans la journée en trois temps).
