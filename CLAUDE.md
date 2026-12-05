# Graine de Chef — fiche du jeu

Jeu idle / clicker de Julien (pour lui seul pour l'instant), sur iPhone dans Safari.
- **En ligne :** https://julienbordin57500.github.io/graine-de-chef/
- **Dépôt :** `julienbordin57500/graine-de-chef`. Pousser sur `main` publie le jeu (GitHub Pages, 1 à 2 min).
- Tout tient dans **un seul fichier** : `index.html` (HTML + CSS + JS, aucun outil à installer).
- Détail des versions : `historique.md`.

## Le jeu
- On récolte au **Potager** (on tape sur les parcelles), les **Machines** produisent toutes seules,
  on cuisine en **Cuisine** (les commis cuisinent tout seuls), et on vend en **Salle**.
  En Salle, on choisit la carte et les prix (de 0,5 à 2 fois le juste prix) ; certains clients marchandent (bons à accepter, négocier ou refuser).
- Paliers : Food truck → Bistrot → Brasserie → Restaurant étoilé, puis **prestige** (« Nouveau resto ») qui donne des étoiles (+10 % pour toujours).
- Le resto tourne sans le joueur jusqu'à 8 h, à moitié moins vite, et la réputation y monte 10 fois moins vite.
- Musique lofi fabriquée en direct (Web Audio), bruitages, réglages dans la roue dentée.
- Partie enregistrée sur le téléphone (`localStorage`, clé `graine-de-chef-v1`). Rien sur un serveur.

## Direction artistique (décidée avec Julien le 05/12/2026)
- Style **« ferme douillette »** : cartoon tout rond et mignon, contours encre `#2E2219`, crème `#FFF6E6`, vert `#5DB443`, bois.
  Polices : Lilita One (titres, panneaux), Fredoka (texte).
- Panneaux de bois pour les titres, objectif sur un parchemin tenu par le petit chef (mascotte), carte sur une ardoise,
  barre d'onglets en bois avec médaillons.
- **Les saisons suivent le vrai calendrier** : déc.–fév. hiver (neige, sapins, bonhomme de neige, écharpe, bonnets),
  mars–mai printemps (arbres en fleurs), juin–août été (tournesols, lunettes de soleil), sept.–nov. automne (feuilles).
  En décembre : déco de Noël (guirlande, sapin).
- Charte Double B respectée : pas de reflet qui balaie, pas d'animation en boucle (flocons une seule fois à l'ouverture,
  particules seulement quand on récolte), graisse 700 maxi, pas d'émojis comme icônes.

## Repères dans `index.html`
Le script est découpé par des titres `/* ===== … ===== */`, dans cet ordre :
Données du jeu (ITEMS, MACH, REC, PAL, UPG) · Dessins (face, ART des aliments, saisons SZ, icônes IK, clients, décors bg*, scène de la salle)
· État · Règles · Format · Objectif du moment · Écrans (vPotager, vMachines, vCuisine, vSalle) · Affichage · Actions
· Musique lofi · Temps qui passe · Icône d'écran d'accueil · Démarrage.
Chercher avec `grep`, ne pas tout relire (le fichier est long).

## Tester
- Adresses de test : `?demo=1&tab=salle` (fausse partie), `?saison=printemps|ete|automne|hiver`, `?noel`.
  Attention : `?demo=1` remplace la partie enregistrée dans ce navigateur.
- Chrome headless ne descend pas sous 500 px de large : mettre le jeu dans une `<iframe>` de 390 × 844
  (marge gauche 55 px) dans une fenêtre de 500 px, puis recadrer l'image au centre (`sips -c`).
- `node --check` sur le script extrait pour vérifier la syntaxe.

## Revenir en arrière
- Premier commit = v1 (look « appli », avant la nouvelle direction artistique).
