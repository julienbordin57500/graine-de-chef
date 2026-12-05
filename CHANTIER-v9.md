STATUT : EN COURS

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

## Ordre de travail (une publication sur `main` après chaque bloc testé)
- [ ] A. Vraie appli (manifest.webmanifest, sw.js, icônes 192/512) + sauvegarde par code (Réglages)
- [ ] B. Vrais bruitages (dossier `sons/`) + musique lofi (dossier `musique/`), crédits dans le carnet
- [ ] C. Réglages complets + carnet de Mamie + option « Enchaîner »
- [ ] D. Demandes des habitants
- [ ] E. Décoration de la salle
- [ ] F. Concours du dimanche
- [ ] G. Animaux (léger)
- [ ] H. Météo
- [ ] I. Carte du village

## Où j'en suis
(mis à jour à chaque étape)
- 00 h 10 : branche `v9-chantier` créée, outils de test dans `outils/tests/`. Début du bloc A.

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
