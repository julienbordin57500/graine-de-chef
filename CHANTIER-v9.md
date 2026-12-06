STATUT : TERMINÉ
DERNIÈRE ACTIVITÉ : 2026-12-06 03:57 (session de 3 h 45 finie)

> **Session de 3 h 45 : si la dernière activité ci-dessus date de moins de 25 minutes, la session du soir travaille encore. Arrête-toi sans rien toucher.**

# Chantier v9 de Graine de Chef (nuit du 05 au 06/12/2026)

Note de reprise. Une session programmée à 3 h 45 la lit et continue le travail.
**Julien dort : ne pas lui poser de question, décider seul avec bon sens.**
**Arrêt au plus tard à 4 h 50 (heure de Paris).** Julien ne veut pas entamer le budget de la semaine suivante, qui repart à 5 h.

## Ce que Julien a demandé (ses mots, résumés)
« Vas-y, fais tout ça, travaille-le bien, un maximum. Publie direct. » Il a donné son accord pour publier sur `main` sans redemander.
1. **Vraie appli** : icône, plein écran, marche sans réseau (manifest + service worker). « Il faut bien que ça marche. »
   Plus une sauvegarde de la partie : un code à copier et à recoller sur un autre téléphone.
2. **Moins de tapes** après le tuto : option « Enchaîner » (pancarte à un seul bouton, petit bilan en bande), scènes facultatives.
3. **Réglages et aide** : « carnet de Mamie » (toutes les règles avec dessins), taille du texte, couper les animations, volume.
4. **Demandes des habitants** : petites histoires (Lucette veut 12 tartes pour son anniversaire…), délai, récompense
   (clés + objet de déco unique).
5. **Décorer sa salle** soi-même (« vraiment bien, tu peux même un peu le personnaliser ») : papier peint, sol, plantes,
   cadres, lampes, nappes ; chaque objet donne un petit bonus.
6. **Concours du dimanche** (vrai dimanche du calendrier) : cuisiner le plat demandé devant 3 juges, médaille, trophées dans la salle.
7. **Animaux** de la ferme, **léger** : « pas un jeu FarmVille, on reste dans la restauration ». Poules, vache, cochon : on les
   nourrit / caresse, ils donnent œufs, lait, truffes pour la cuisine.
8. **Musique lofi libre de droits** (chercher de vraies musiques) et **vrais bruitages** (pas des sons synthétisés : de vrais
   enregistrements). Julien insiste : sons très réels et personnalisés quand un dialogue s'ouvre, quand on appuie sur
   « Suivant », etc. Mettre les crédits dans le jeu (licences CC0 de préférence).
9. **Météo** : pluie (parapluies, flaques, plus de soupes), grand soleil (terrasse pleine), orage, brouillard.
10. **Carte du village** vue d'en haut, animée, on touche un lieu pour y aller.


## Nouvelles demandes de Julien (00 h 30) — PRIORITAIRES, juste après A et B
« Les menus avec les recettes, c'est hyper redondant. » Il faut que la prod soit divertissante :
- **J. Récolte + cuisine dans le même moment** (plus long). Les recettes : pas de tâche obligatoire, juste lancer la prod,
  on peut accélérer en tapotant. On choisit : récolter ou produire. Les mini-jeux peuvent partir.
  Idée retenue : la journée = marché → « la production » (≈ 75 s : potager et cuisine ouverts en même temps, les commis cuisinent seuls,
  une tape sur un poste accélère) → service du soir. Le moment « après-midi » disparaît.
- **Récolte beaucoup trop forte** : plus de 200 patates le jour 1 en tapotant vite. Rééquilibrer. Idée retenue : chaque parcelle a
  un nombre de légumes mûrs qui repoussent avec le temps (on ne peut pas tout vider en spammant).
- **K. Service du soir en plein écran** : la salle prend tout l'écran, sans descendre pour régler la carte et les prix.
  Sous-onglets (en haut ou en bas, à choisir au mieux) pour la carte et les prix.
- **Un petit twist pour le service** : « juste tapoter les clients et ramasser les pourboires, c'est nul ». Idée retenue : le passe :
  les plats prêts sont sur le comptoir en bas, chaque client montre son plat dans une bulle ; on touche le bon plat puis le bon client
  (erreur = client mécontent), séries, clients pressés, groupes, critique.
- **Bug** : parfois des clients ont des silhouettes / rectangles autour d'eux, derrière eux. Piste : l'ombre des dessins par masque
  (`shdG`, masques `sm-…`) qui ne s'applique pas dans Safari sur les éléments animés → carré sombre. Corriger (enlever le masque
  dans les clients et les bulles, ou partout).

## Ordre de travail (une publication sur `main` après chaque bloc testé)
- [x] A. Vraie appli (manifest.webmanifest, sw.js, icônes 192/512) + sauvegarde par code (Réglages)
- [x] B. Vrais bruitages (dossier `sons/`) + musique lofi (dossier `musique/`), crédits dans le carnet
- [x] J. Récolte + cuisine ensemble, récolte rééquilibrée
- [x] K. Service plein écran + le passe + bug des rectangles
- [x] C. Réglages complets + carnet de Mamie + option « Enchaîner »
- [x] D. Demandes des habitants
- [x] E. Décoration de la salle
- [x] F. Concours du dimanche
- [x] G. Animaux (léger) : vrais cris à la récolte + basse-cour au potager
- [x] H. Météo
- [x] I. Carte du village

## Bonus pour la session de 3 h 45 (tout le demandé est fait et publié)
Règles : un point à la fois ; **toutes** les suites de tests doivent passer avant chaque publication (liste dans « Comment tester ») ;
pas de changement du format de sauvegarde qui casse une partie ; rien d'interdit par la charte ; arrêt à 4 h 50 ; mettre à jour
DERNIÈRE ACTIVITÉ après chaque publication. Si un point résiste plus de 20 minutes, le laisser et passer au suivant.
- [x] B1. (fait à 01 h 05 : moyen J1 248 € N2, Bistrot J3, Brasserie J8 ; rapide Brasserie J6 : acceptable, rien changé) Équilibrage : relancer le robot (`outils/robot-equilibrage.html`, adapté v9) sur 12 jours (normal et `&skill=0.7`) ;
  le jour 1 doit donner le niveau 2, la Brasserie vers les jours 7 à 12. Ajuster doucement (`RIPE`, XP) si ça dérape.
- [x] B2. Deux histoires de demande de plus par habitant (`REQT` devient une liste par habitant, tirée au hasard).
- [x] B3. (fait : `catTap`, `sons/miaou.mp3`) Un chat dans la salle (« Pistache »), avec un vrai miaulement CC0 de Freesound (même méthode que les autres sons,
  crédit dans `CREDITS`) : il dort dans le coin pendant le service ; le toucher fait un cœur et +1 de série, une fois par soir.
- [x] B5. Pistache aussi dans l'aperçu de « Ma salle » (`sheetDeco`, `catSVG`).
- [x] B6. (fait à 3 h 45 : déco du food truck correcte ; capture `shot.sh … "test=v-hall&demo=1&pal=0&deco=ampoules,plante,bougie"`) Vérifier en capture le décor au palier 0 (food truck) : guirlande, plante et nappes s'affichent bien ; corriger si un objet flotte.
- [x] B7. (fait à 3 h 56 : rapide Brasserie J6, moyen J9 : rien changé) Robot d'équilibrage sur 15 jours (normal et `&skill=0.7`) : si la Brasserie arrive avant le jour 7 chez le joueur moyen, baisser doucement l'XP des plats (2 → 1,5).
- [x] B8. (fait à 3 h 45 : `v9k.js`, ligne `.cn` du bilan) Le dimanche, rappeler les juges dans le bilan du soir (une ligne « Concours : X étoiles »).
- [x] B4. (nappe noire faite ; objets en plus : pas fait, place limitée) Petit plus de « Ma salle » : un 6e choix de nappe (Vichy noir) et 2 objets à acheter de plus (une horloge au mur… seulement si la place le permet).

## Où j'en suis
(mis à jour à chaque étape)
- 00 h 10 : branche `v9-chantier` créée, outils de test dans `outils/tests/`. Début du bloc A.
- 00 h 25 : A, B, C, J finis et testés, publiés sur main. Tests : `e2e.sh "t9=1" inject-v9.txt 12000`, `e2e.sh "t9j=1" inject-v9.txt 9000`, e2e7, e2e8, t8. Suite : K (service plein écran + le passe + bug des rectangles).
- 00 h 40 : K fini et publié (service plein écran, le passe, sous-onglets Service / Carte / Aménager, clients pressés et indécis, bug des rectangles = dessins sans masque ; plus d'XP par récolte et par plat). Test : `WS=390,844 outils/tests/e2e.sh "t9k=1&demo=1" inject-v9.txt 9000`. Suite : D.
- 00 h 46 : D + E finis et publiés : « Ma salle » (nom du resto sur les enseignes, nappes, murs, 14 objets avec petit bonus, dont 8 cadeaux de villageois) et demandes des villageois (histoire, délai 3 jours, cadeau unique). Vrai bug des rectangles trouvé : `.k-noel` / `.k-riche` mettaient un fond aux clients dans la salle. Test : `WS=390,844 e2e.sh "t9e=1&demo=1" inject-v9.txt 9000`. Suite : F (concours du dimanche) puis H (météo).
- 00 h 49 : F fini et publié : concours du dimanche (vrai calendrier, `?dimanche=1` pour tester), 3 juges au service, 4 étoiles max chacun, médailles or 10 / argent 7 / bronze 4, accrochées au mur et listées dans la salle. Test : `WS=390,844 e2e.sh "t9f=1&demo=1&dimanche=1" inject-v9.txt 12000`. Suite : H (météo).
- 00 h 52 : H fini et publié : météo du jour selon la saison (soleil, nuages, pluie, orage, brouillard, neige), au tableau du matin, calque animé derrière l'interface, son de pluie, tonnerre. Test : `WS=390,844 e2e.sh "t9h=1&demo=1" inject-v9.txt 9000`. Suite : I (carte du village) puis G.
- 00 h 54 : I fini et publié : carte du village (Domaine → « Voir la carte du village »), 8 maisons, fiche de l'habitant, point rose = demande, météo du jour en coin. Test : `WS=390,844 e2e.sh "t9i=1&demo=1" inject-v9.txt 6000`. Suite : G (animaux légers).
- 01 h 03 : G fait (cris des animaux), Mamie présente les nouveautés aux anciennes parties (`S.tut.v9`), service sur petit iPhone corrigé (tables et clients rangés par rangée, `custZ`), B1 et B2 faits. Reste B3, B4 pour la session de 3 h 45.
- 02 h 13 : Julien réveillé (« améliore encore, publie directement »). Fait : rappels au tableau du matin et en cuisine, météo dans la barre du haut, bouton Potager/Cuisine plus lisible. Idées libres pour la suite si du crédit reste : voir « Comment travailler ».
- 02 h 18 : chasse aux bugs avec un robot qui touche tout au hasard (`outils/tests/inject-monkey.txt`, `e2e.sh "monkey=1&demo=1" inject-monkey.txt 120000`) : 0 erreur sur 40+ jours, dimanche et petit écran compris. Correctif : nouvelle partie = bonus remis à zéro. B5 fait.

- 03 h 47 : session de 3 h 45 : la branche `v9-chantier` était en retard, avancée sur `main`. B8 fait et publié (ligne « Concours » dans le bilan du soir, test t9f complété). Toutes les suites et le robot au hasard passent.
- 03:50 : B6 vérifié en capture (guirlande, plante, bougies, nappes bien placées au food truck). **Vrai bug des rectangles trouvé** : le client de passage (« Trop cher ») prenait la classe `.talk` de la fenêtre de Mamie (voile sombre, position fixe) → carré sombre autour de lui. Classe renommée `spk` (patches.py), test ajouté dans t9k. Publié.
- 03:57 : B7 fait (robot 15 jours : joueur rapide Brasserie J6, moyen J9, donc pas de baisse d'XP). Remarque pour plus tard : chez le robot rapide, la réputation plafonne vers 12-16 du jour 7 au jour 15 (l'Étoilé reste loin). CLAUDE.md et historique à jour. **Chantier terminé.** La relance de 3 h 45 était unique et est déjà désactivée.

## Comment travailler
- Lire `CLAUDE.md` (repères dans `index.html`, chercher avec `grep`, ne pas tout relire).
- Travailler sur `index.html` de la branche `v9-chantier`. Commit + push sur la branche après chaque étape.
- Tests (Chrome est sur le Mac) :
  - `outils/tests/e2e.sh "test=e2e8&demo=1"` et `outils/tests/e2e.sh "t8=1" inject-v8.txt 8000` doivent rester tout OK.
  - `outils/tests/e2e.sh "test=e2e7"` : peut échouer une fois sur « niveau après jour 1 » (hasard) ; relancer.
  - Captures : `outils/tests/shot.sh nom.png "test=v-pot" 3000` puis `board.sh planche.png a.png b.png` (images dans `outils/tests/out/`).
  - Syntaxe : extraire le dernier `<script>` dans un fichier et `node --check`.
- **Publier** un bloc fini et testé :
  `git checkout main && git checkout v9-chantier -- index.html <nouveaux fichiers> && git commit && git push origin main`,
  puis revenir sur la branche. Vérifier avec `gh api repos/julienbordin57500/graine-de-chef/pages/builds/latest`.
  Fin du message de commit : `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Mettre à jour `CLAUDE.md` (fiche courte) et `historique.md` (entrée v9 en haut) avant la dernière publication.
- Charte : couleurs en aplat, graisse 700 maxi, pas d'émojis comme icônes, pas de lueur ni de flou,
  **jamais de reflet lumineux qui balaie un bouton**. Les animations d'ambiance sont permises dans ce jeu.
- Ne jamais casser une partie en cours : format de sauvegarde `v:7`, ajouter des champs avec valeur par défaut dans `load()`.
- Quand tout est fini : écrire `STATUT : TERMINÉ` en première ligne, publier, supprimer la relance programmée si elle existe encore.
