# Journal des modifications — ST Hero Calculator

## v1.27.19 — 2026-12-04

- Correction du blocage de « Meilleur équipement des champions » en mode « Briseur de barrière » : chaque icône recopiait toute l'image des icônes. Le tableau des résultats dépassait la taille maximale d'un texte (environ 540 Mo) et ne s'affichait jamais. Les icônes utilisent maintenant une seule image partagée. Toutes les pages de l'outil sont aussi plus légères et plus rapides.
- Champions, « Meilleur équipement des champions » : le calcul se fait un champion à la fois. La progression s'affiche (ex. « 3/11 · Sia »). Une erreur sur un champion n'arrête plus le calcul : l'outil affiche les autres résultats et nomme le champion en erreur. Le bouton est désactivé pendant le calcul.

## v1.27.18 — 2026-12-04

- Champions, « Meilleur équipement des champions » : le calcul est environ 50 fois plus rapide (3 s au lieu de 50 s à 3 min). La page ne semble plus bloquée en mode « Briseur de barrière ». L'outil retire les combinaisons inutiles avant le calcul. Les résultats ne changent pas.

## v1.27.17 — 2026-12-03

- Icône de l'outil (le blason des héros du jeu) dans l'onglet du navigateur et devant le titre « ST Hero Calculator ».

## v1.27.16 — 2026-12-03

- Roster polyvalent : icônes du jeu devant les autres réglages (niveau de marchand, emplacements, quêtes, difficulté, Cité d'or, Tour des Titans, Tombe, priorité, bonus de quête, mes héros).

## v1.27.15 — 2026-12-03

- Équipe et quêtes, « Équipe théorique » et « Roster polyvalent » : icônes du jeu devant les réglages (niveau, classes, tier des enchantements, graines, transcendance, objets de coffre, starforge, une seule fois chaque classe).

## v1.27.14 — 2026-12-03

- Champions, « Meilleur équipement des champions » : chaque valeur du tableau a son icône (puissance, élément du champion, PV, ATK, DEF). PV, ATK et DEF sont sur 3 lignes.

## v1.27.13 — 2026-12-03

- Champions, « Meilleur équipement des champions » : icônes du jeu sur les 3 objectifs (puissance, élément, horloge), sur les colonnes du tableau (puissance, élément, PV, ATK, DEF) et choix de la qualité par icônes, comme dans l'onglet Équipe.

## v1.27.12 — 2026-12-03

- Champions : icônes du jeu devant « Rang » (livre d'histoire du champion), « Renforts » (jeton du champion) et « Niveau » (insigne de niveau).

## v1.27.11 — 2026-12-03

- Réglages, « Stats de base du héros » : icônes du jeu devant ATK, DEF et PV.

## v1.27.10 — 2026-12-03

- Mode manuel : les cases « Crit » et « Menace » ont leur icône du jeu, comme les autres stats.

## v1.27.9 — 2026-12-03

- Mode manuel : icônes du jeu devant les choix « Transcendance » (3 étoiles bleues) et « Starforge » de chaque objet. Le réglage « Transcendance des objets » a aussi son icône.

## v1.27.8 — 2026-12-03

- Héros, « Toutes les stats » : chaque stat a son icône du jeu (puissance, menace, ATQ, DEF, PV, critique, esquive).

## v1.27.7 — 2026-12-03

- Lancement : une animation « Chargement de l'outil… » s'affiche pendant que la page se prépare.

## v1.27.6 — 2026-12-03

- Correction d'affichage au lancement : la page restait visible pendant la lecture de l'horloge en ligne, avec des textes « %%icône%% » non remplacés. Elle s'affiche maintenant une fois prête.

## v1.27.5 — 2026-12-03

- Héros, « Mes héros (presets) » : au-dessus de la liste, l'icône de chaque classe enregistrée (de base ou évoluée) avec son nombre de presets.

## v1.27.4 — 2026-12-03

- Quête éclair « Reine des drakes » (événement du Nouvel An lunaire) désactivée pour l'instant : elle n'apparaît plus dans le choix de quête, le calendrier ni le roster.

## v1.27.3 — 2026-12-03

- Quête éclair « Bouffe-tout » retirée : elle venait de l'événement « SoS fantôme », qui ne revient pas. Elle n'apparaît plus dans le choix de quête, le calendrier ni le roster.

## v1.27.2 — 2026-12-03

- Roster polyvalent, enregistrement dans « Mes héros » : le roster prend les emplacements 1, 2, 3… et écrase les presets qui s'y trouvent. Une note le rappelle sous le bouton. Si des presets personnalisés vont être effacés, le 1er clic les liste en avertissement, et le 2e clic confirme.

## v1.27.1 — 2026-12-03

- Roster polyvalent : le bouton « Enregistrer ce roster dans « Mes héros » » est maintenant juste sous la liste « Héros à recruter ».

## v1.27.0 — 2026-12-03

- Roster polyvalent : nouveau bouton « Enregistrer ce roster dans « Mes héros » (onglet Héros) ». Il enregistre les héros théoriques du roster comme presets, nommés « Équipe 1.1 · Grand chef », « Équipe 1.2 · … » (équipe, puis place dans l'équipe). Vos presets déjà utilisés ne sont pas copiés.
- Un nouveau transfert remplace les presets du transfert précédent, puis remplit les emplacements vides. Vos autres presets ne sont jamais effacés. Au-delà de 41 presets, l'outil indique combien de héros n'ont pas de place.

## v1.26.8 — 2026-12-03

- Équipe et quêtes : un seul bonus de quête à la fois, comme dans le jeu. Choisir une lanterne retire le bonus d'ATQ, et l'inverse.

## v1.26.7 — 2026-12-03

- Roster polyvalent : les quêtes de la Cité d'or affichent leur difficulté T1 à T13, sans « Normal » (ce mot n'existe pas pour la Cité d'or dans le jeu).

## v1.26.6 — 2026-12-03

- Équipe théorique et roster polyvalent : nouvelle case « Objets starforgés (+25 % de stats de base) ». Avant, leurs builds n'avaient jamais le starforge. Les héros enregistrés (presets) gardent le starforge réglé dans le mode manuel, comme avant.

## v1.26.5 — 2026-12-03

- Roster polyvalent : il a maintenant ses propres réglages de builds (niveau, classes promues / de base / les deux, qualité, tier des enchantements, graines, transcendance, objets de coffre et de pack). Avant, il prenait ceux de l'équipe théorique. Les classes de base ne vont pas au-delà du niveau 50.

## v1.26.4 — 2026-12-03

- Roster polyvalent : les héros de chaque équipe sont numérotés, avec les quêtes où ils servent (ex. « quêtes à 5 places »). Le champion prend une place : dans une quête à P places, l'équipe envoie son champion + ses P − 1 premiers héros.
- Roster polyvalent, tableau par quête : chaque case montre le champion de l'équipe pour cette quête ; au survol, le champion et les héros envoyés.

## v1.26.3 — 2026-12-03

- Roster polyvalent : la Cité d'or peut compter ses 13 difficultés (normal et boss, case cochée par défaut).
- Roster polyvalent : la Tour des Titans peut être ajoutée (les 30 étages du palier choisi, d'Alpha à Terreur ; étages boss avec barrière d'un élément au hasard), ainsi que la Tombe à la profondeur choisie.

## v1.26.2 — 2026-12-03

- Roster polyvalent : nouveau réglage « Bonus de quête » (Bonus, Super bonus ou Méga bonus d'ATQ). Il s'applique à toutes les quêtes et à toutes les équipes du calcul, comme dans le jeu.

## v1.26.1 — 2026-12-03

- Roster polyvalent : nouveau réglage « Priorité ». « Quêtes les plus dures d'abord » donne à chaque quête un poids selon la force du monstre (racine de PV × dégâts) : les équipes visent d'abord les quêtes de fin de jeu (ex. Roi du Bling, Effigie Apostate).
- Roster polyvalent : l'outil liste les quêtes qu'aucune équipe ne gagne, avec un conseil.

## v1.26.0 — 2026-12-03

- Équipe et quêtes : nouveau « Roster polyvalent (niveau de marchand) ». Entrez votre niveau de marchand : l'outil lit dans le jeu le nombre d'emplacements de héros (ex. niv. 50 = 16, niv. 100 = 32) et propose les héros à recruter.
- Il construit des équipes l'une après l'autre, pour réussir le plus de quêtes possible et faire la même quête plusieurs fois en parallèle : l'équipe 1 reçoit le meilleur champion de chaque quête, l'équipe 2 le 2e, etc. (un champion ne fait qu'une quête à la fois).
- Quêtes : zones choisies, toutes les zones, ou toutes les zones + quêtes éclair, à la difficulté choisie (normal et boss). Héros : vos presets d'abord (une fois chacun), puis les builds théoriques (une classe peut revenir plusieurs fois). Champions : ceux réglés dans l'onglet Champions.
- Résultat : héros à recruter, équipes, et victoire de chaque équipe pour chaque quête.
- precalcul.bat calcule aussi les builds de l'équipe théorique avec ses réglages par défaut (niveau 50) : la recherche théorique et le roster démarrent tout de suite.

## v1.25.2 — 2026-12-03

- Meilleure équipe théorique : la recherche garde à chaque étape les équipes partielles les mieux classées ET celles qui retirent le plus de PV au monstre. Avant, une équipe partielle de tanks (qui survit) pouvait écarter une équipe de gros frappeurs, plus rapide une fois complète.

## v1.25.1 — 2026-12-03

- Équipe et quêtes, résultat : ATQ, DEF, PV, critique et esquive affichent la valeur dans la quête, avec les bonus du champion (chef et chant d'aura), du bonus de quête et du mini-boss. Entre ( ) : la valeur sans ces bonus. Le combat utilisait déjà ces bonus ; seul l'affichage change.

## v1.25.0 — 2026-12-03

- Tombe des Titans (sous-sol) : nouveaux bonus de quête « Lanterne Bénie » (−30 %), « Super Lanterne Bénie » (−50 %) et « Méga Lanterne Bénie » (−90 %). Ils affaiblissent la malédiction de la Tombe (PV, DEF et ATQ des boss), comme dans le jeu : % = arrondi(malédiction × (1 − réduction), 2 décimales). Ils s'affichent seulement pour la Tombe.

## v1.24.1 — 2026-12-03

- Objets récents : la date du jour vient maintenant d'une horloge en ligne (Cloudflare, puis timeapi.io), en UTC. Changer l'horloge de l'ordinateur ne fait plus apparaître les objets à venir. Hors ligne, l'outil prend la date de construction de la page. precalcul.bat fait de même et affiche la date utilisée.

## v1.24.0 — 2026-12-03

- Objets récents absents du Google Sheet : l'outil les ajoute lui-même, avec leurs stats lues dans les fichiers du jeu (v26.12.0). Le Sheet a été rempli avec le jeu v26.11.0.
- 17 objets sont déjà sortis et confirmés sur le site officiel (Plans → Récent), par exemple l'Arsenal d'Ivoire, le Petit Abaddon, l'Armure nacrée et le chant d'aura « Présence du monde souterrain ».
- Les objets à venir (ex. Ratatouille le 04/12, Fusil nacré le 25/12) apparaissent seuls le jour de leur sortie, selon la date de l'ordinateur. Quand le Sheet les ajoute, l'outil garde ceux du Sheet.
- Mode manuel : ces objets portent la mention « nouveau (fichiers du jeu) ».
- Les données changent : relancez precalcul.bat. Chaque nouvelle sortie change aussi les données ; sans nouveau pré-calcul, la page recalcule les builds.

## v1.23.0 — 2026-12-02

- Comparaison avec les 21 builds « HyperMax » de TitansDB (niveau 50). Quatre corrections :
- Objets à deux armes (« Dual Wield », 20 objets, ex. Pinces de Crabroyeur, Festoyeurs des Ténèbres) : ils n'étaient proposés à aucune classe. Ils vont maintenant dans l'emplacement d'arme des classes qui acceptent un de leurs types (Hache, Masse, Épée, Dague), comme dans le jeu. Mode manuel compris.
- Seigneur : sa compétence innée donne +5 % de puissance (constante du jeu), comme le Chevalier de la mort (+10 %).
- Recherche du meilleur build : nouveau départ « attaque seule ». Sans lui, la recherche glissait vers un build défense. Mercenaire niv. 50 : 750 221 → 794 767 ; Sensei niv. 50 : 1 480 473 → 1 505 340.
- Recherche : finition qui change une compétence et les enchantements des mêmes objets en même temps (Chevalier de la mort niv. 50 : 1 118 739 → 1 119 983). Le calcul prend environ 20 % de temps en plus.
- La formule change (f21) : relancez precalcul.bat pour mettre à jour les builds pré-calculés.

## v1.22.3 — 2026-12-02

- precalcul.bat : correction d'un blocage. Après la ligne « builds 168 », le calcul ne se fermait pas (un cœur de calcul restait ouvert). L'étape 2/2 (construction des pages et de precomp.js) ne démarrait donc jamais. Le calcul se ferme maintenant tout seul.

## v1.22.2 — 2026-12-02

- precalcul.bat : l'affichage des versions est corrigé. Il mélangeait la version du jeu utilisée par le Google Sheet (v26.11.0) avec la version du jeu. Il montre maintenant 3 lignes séparées : la version du pré-calcul, la version du Google Sheet (avec la version du jeu qui a servi à le remplir) et la version des fichiers du jeu (v26.12.0).

## v1.22.1 — 2026-12-02

- Recherche du meilleur build environ 2 fois plus rapide, avec les mêmes résultats (vérifié sur 12 classes et réglages) : les règles d'éligibilité des compétences sont gardées en mémoire, et les esprits « dominés » (stats, menace et effets tous plus faibles qu'un autre esprit sur le même objet) ne sont plus essayés. La page et le pré-calcul (precalcul.bat) en profitent. Les builds déjà pré-calculés en v1.22.0 restent valides.

## v1.22.0 — 2026-12-02

- Calcul en parallèle : la page répartit maintenant la recherche du meilleur build sur plusieurs cœurs du processeur (Web Workers, jusqu'à 8, un cœur reste libre). Le résultat est le même qu'avant, en moins de temps sur un PC à plusieurs cœurs.
- Le cœur du calcul est dans un fichier source à part (tools/src/core.js) : même code pour la page, ses Web Workers et le pré-calcul.
- Pré-calcul avec Node.js : precalcul.bat n'utilise plus de navigateur ni Playwright. Il lance tools/precompute.js sur tous les cœurs (moins 1), avec environ 50 Mo de mémoire par cœur. Il faut Node.js (nodejs.org) et Python (pour construire les pages).
- Meilleur build : la recherche « tout attaque » se fait aussi avec le choix glouton des compétences, puis les échanges. Exemple, Daimyo niveau 100 : 1 712 185 (au lieu de 1 682 340 en v1.21.2). Les builds pré-calculés et stockés sont recalculés.

## v1.21.2 — 2026-12-02

- Meilleur build : après le choix des compétences une par une, l'outil essaie aussi d'échanger chaque compétence contre chaque autre. Exemple, Daimyo niveau 39 (légendaire, transcendance 1, graines 80) : Attaque puissante au lieu de Forme parfaite, 574 823 au lieu de 550 744 (+4,4 %). Les builds pré-calculés et stockés sont recalculés.

## v1.21.1 — 2026-12-02

- Réglages de la page : la copie prend maintenant toute la page, avec le mode manuel (objets, qualités, éléments, esprits, transcendance et starforge par objet, compétences) et les valeurs du jeu.
- Coller les réglages : l'outil lit le presse-papiers et applique tout de suite. Si le navigateur refuse, une case s'ouvre : un Ctrl+V dans la case applique les réglages directement, sans second clic.

## v1.21.0 — 2026-12-02

- Onglet Héros : nouveaux boutons « Copier les réglages » et « Coller les réglages », en bas de la colonne de gauche. Ils copient dans le presse-papiers, puis recollent, les réglages de la page : classe, objectif, niveau, qualité, transcendance, starforge, tier des enchantements, graines, carte, bonus et sources. Si le navigateur refuse l'accès au presse-papiers, une case de texte s'ouvre pour copier ou coller à la main.

## v1.20.0 — 2026-12-02

- Les meilleurs builds pré-calculés sont maintenant dans un fichier à part, precomp.js, à garder à côté de index.html. S'il manque, l'outil calcule les builds sur l'appareil. Les pages sont plus légères (environ 90 Ko de moins chacune).
- Nouveau script Windows precalcul.bat (non publié sur GitHub) : il recalcule tous les builds avec plusieurs navigateurs en parallèle (par défaut : nombre de cœurs − 1), puis crée precomp.js. Il installe Playwright si besoin et reprend où il s'est arrêté.

## v1.19.2 — 2026-12-02

- Meilleur équipement : la recherche part aussi d'un build « tout attaque » (ATQ et critique) et d'un build « tout défense ». Avant, elle restait parfois bloquée sur un build défense. Exemple, Daimyo niveau 100 : 1 712 185 (attaque, critique, Tireur d'élite) au lieu de 1 068 647 (défense). Les builds pré-calculés et stockés sont recalculés.

## v1.19.1 — 2026-12-02

- Quête éclair Golem d'or (Tombeau doré) : nouvelle icône, la pyramide dorée du jeu (avant : une grotte de glace).

## v1.19.0 — 2026-12-02

- Équipe et quêtes : ajout de la Tour des Titans (données du jeu, 185 combats). Ses 6 paliers (Alpha, Bêta, Gamma, Delta, Epsilon, Terreur) remplacent les difficultés, avec un choix d'étage (1 à 30, avec les boss et le titan).
- Tombe des Titans (sous-sols de la tour) : ouverte aux paliers Epsilon et Terreur, comme dans le jeu. Un champ « Profondeur » applique la Malédiction de la Tombe au boss (PV, DEF et ATQ en plus, courbes du jeu). La Tombe de la Terreur a une barrière d'un élément au hasard : les 6 éléments sont au choix.

## v1.18.1 — 2026-12-02

- Barrière élémentaire : la liste est remplacée. Si la quête n'a qu'un élément possible, l'outil l'affiche en texte avec son icône. Seules les quêtes Extrêmes des zones (14 quêtes) ont 3 éléments possibles : le jeu en tire un, et vous le choisissez avec 3 boutons à icône.
- Correction : le choix de la barrière revenait au premier élément à chaque changement de réglage. Il est maintenant gardé.

## v1.18.0 — 2026-12-02

- Onglet Équipe et quêtes : nouvelle carte « Quête » en haut à droite, au-dessus du calendrier des quêtes éclair. Les zones sont des icônes côte à côte, puis le choix Normal / Boss, puis les icônes des quêtes éclair, puis les 4 difficultés en boutons. Le mini-boss et la barrière élémentaire sont sous les difficultés. Le nom de la quête choisie est dans le titre de la carte. La colonne de gauche commence maintenant par le champion.

## v1.17.11 — 2026-12-02

- Meilleur équipement : la recherche essaie maintenant l'Anneau (ou l'Amulette) de Midas avec les objets de la cité d'or en même temps. Avant, elle ratait cette paire, car un seul changement à la fois ne l'améliore pas (ex. Sorcelame niv. 39, légendaire sans transcendance : Cloche en platine + Anneau de Midas 502 367 au lieu de 497 081). Les builds pré-calculés et stockés sont recalculés.

## v1.17.10 — 2026-12-02

- Élément Or : il ne compte plus pour la valeur d'élément des héros (test en jeu le 02/12/2026 : il sert seulement au champion Roi). La case « L'élément Or compte pour tous les héros » est retirée. Les classes « tous éléments » (ex. Sorceguerre, Sage-lame) le comptent toujours. Les builds pré-calculés et stockés sont recalculés.

## v1.17.9 — 2026-12-02

- Mode manuel : la liste des objets montre seulement les objets que le héros peut équiper à son niveau (tier max du niveau, comme « Palier d'équipement max » dans le jeu). Un objet déjà choisi au-dessus de ce tier reste dans la liste, avec la mention « tier trop haut » et un avertissement.

## v1.17.8 — 2026-12-02

- Mode manuel : correction de l'affichage d'un emplacement vide (« — Aucun objet — »). La ligne gardait un décalage et la liste d'objets devenait trop étroite. Une case vide en pointillés remplace maintenant l'icône.

## v1.17.7 — 2026-12-02

- Héros : la puissance, les PV, l'ATQ et la DEF affichés sont maintenant tronqués, comme dans le jeu (avant : arrondis). Exemple, Olga (Clerc niveau 1, sans objet) : ATQ 26,25 → 26, DEF 10,5 → 10, puissance 145,7 → 145, comme le jeu. Les écarts avec le jeu utilisent aussi ces valeurs.
- Version anglaise : 4 textes de la fiche du héros et du mode manuel restaient en français. Ils sont maintenant traduits.

## v1.17.6 — 2026-12-02

- Mode manuel : nouveau choix « — Aucun objet — » pour laisser un emplacement vide. L'emplacement vide ne donne aucune stat, aucun élément et aucun esprit.

## v1.17.5 — 2026-12-02

- Mode manuel : une seule relique par héros. Quand un emplacement a déjà une relique, les autres reliques sont grisées dans les listes des autres emplacements. Les reliques ont la mention « relique » dans les listes.

## v1.17.4 — 2026-12-02

- Meilleur équipement : une seule relique par héros, comme dans le jeu. Avant, l'outil pouvait proposer deux reliques (ex. Loup solitaire et Anneau de Midas). Les builds pré-calculés et stockés sont recalculés.
- Mode manuel : un avertissement s'affiche si le héros porte plus d'une relique.

## v1.17.3 — 2026-12-02

- Icônes : corrigé des icônes d'objets fausses dans la version téléchargée (ex. Avatar, Réacteur d'aura). Les données du Google Sheet gardées dans le navigateur avaient les positions d'icônes d'une ancienne version du jeu. L'outil remet maintenant à jour les images et les données du jeu à chaque ouverture, sans nouveau téléchargement.
- Ce correctif active aussi l'effet de l'Anneau et de l'Amulette de Midas (v1.17.1) pour les données déjà téléchargées.
- Import par captures : la lecture compare toujours avec les icônes du jeu (et non celles du Fan Kit), pour garder la même précision.

## v1.17.2 — 2026-12-02

- Icônes des objets et des classes : l'outil utilise maintenant les images du Fan Kit officiel de Kabam (1 667 images). Les 151 icônes absentes du Fan Kit restent celles tirées des fichiers du jeu. Les images du Fan Kit sont plus nettes et remplissent mieux la case.

## v1.17.1 — 2026-12-02

- Anneau de Midas et Amulette de Midas : leur effet de relique « Tragédie de Midas » compte maintenant. Il donne +50 % (anneau) ou +25 % (amulette) de bonus aux objets des coffres de la mystérieuse cité d'or, l'objet lui-même compris (code du jeu). Anneau de Midas de Logan : 1 409 ATQ et 128 PV, comme le jeu (avant : 939 ATQ et 85 PV).

## v1.17.0 — 2026-12-02

- Onglet Héros, presets : nouvelle zone « Importer depuis TitansDB ». Collez le texte « Hero data Export » de titansdb.com : l'outil crée ou met à jour un preset par héros (classe, niveau, graines, objets, qualité, élément, esprit, compétences, starforge et stats). Testé sur 22 héros.
- Mode manuel et presets : transcendance (aucune, palier 1 à 3) et starforge (oui ou non) réglables pour chaque objet. Par défaut, un objet suit les réglages de gauche.
- Import TitansDB : une compétence renommée par le jeu est retrouvée par les nombres de son effet (ex. Mana Shield = Magic Shield).

## v1.16.1 — 2026-12-02

- En-tête : l'outil indique ses deux sources de données. Exemple : « Shop Titans Data Spreadsheet (client v26.11.0 · …) + fichiers du jeu (v26.12.0) ».

## v1.16.0 — 2026-12-02

- Données du jeu mises à jour avec la version 26.12.0 (fichiers lus sans lancer le jeu).
- Quêtes éclair Poussière Parangon et Sceau de transcendance : nouvelles valeurs du jeu (PV du monstre, dégâts, défense cible, barrière plus faibles).
- Nouveau chant d'aura « Présence du monde souterrain » (+8 % ATK, +2 % esquive) : son effet est prêt pour le simulateur et le meilleur équipement des champions. Il apparaît dans les listes quand le Google Sheet l'ajoute.
- 22 nouveaux objets reconnus (noms français et icônes), dont « Abaddon inférieur » et les objets de Noël. Ils apparaissent dans les listes quand le Google Sheet les ajoute.
- Code du jeu relu : le combat et la puissance n'ont pas changé. Le jeu calcule maintenant la barrière élémentaire une seule fois, avant le combat. L'outil le fait déjà depuis la v1.14.1.

## v1.15.3 — 2026-12-02

- Onglet Champions : texte d'aide des graines mis à jour. La version 26.12.0 du jeu est sortie : les champions apparaissent maintenant dans la liste des graines ouverte depuis l'inventaire. Vous pouvez y lire le compteur de graines de chaque champion.

## v1.15.2 — 2026-12-02

- Puissance des champions : les bonus de la compétence de chef ne comptent que pour les classes visées, comme le jeu. Donovan (« Pierre philosophale ») : l'ATQ compte (lanceur de sorts), mais pas les PV (combattants), l'esquive ni le crit (voleurs). Donovan : 42 479 (jeu 42 478 ; avant : 45 931). Seul Donovan a ces restrictions.

## v1.15.1 — 2026-12-02

- Onglet Champions : l'écart avec le jeu montre maintenant la différence en valeur et 2 décimales sous 1 %. Exemple : « +11 (+0,02 %) » au lieu de « +0,0 % ».

## v1.15.0 — 2026-12-02

- Onglet Champions : nouvelle case « Puissance » dans « Stats affichées dans le jeu ». L'outil montre l'écart entre sa puissance calculée et celle du jeu, dans le tableau et dans la liste des champions.
- Simulateur de quêtes : si la puissance du jeu d'un champion est entrée, la colonne « Puissance » part de cette valeur (comme pour les héros).

## v1.14.3 — 2026-12-02

- Puissance d'Ashley : +15 % de crit, pour son coup critique garanti au 1er tour, comme le Samouraï et le Daimyo. Dans la quête (Jungle antique, boss) : 71 240 dans l'outil, 71 232 dans le jeu (avant : 65 608). Hors quête : 63 140 (avant : 58 376).

## v1.14.2 — 2026-12-01

- Puissance dans la quête : le critique n'est plus plafonné à 100 %, comme le jeu (Character.CalculateRawPower). PartoutV2 avec le méga boost d'ATQ : 1 177 605 (avant : 944 923 ; jeu : 1 251 949). PassePartout, R1 et Rudo ne changent pas.

## v1.14.1 — 2026-12-01

- Combat : « Chances de critique fixées à 20 % » (artefact de Kiku-Ichimonji) et « Esquive fixée » bloquent aussi les bonus en quête, comme le jeu (Character.GetBattleCriticalRate). Le +50 % de crit du chef de Rudo et le crit des boosts ne s'ajoutent plus à ces héros. Avant, l'outil leur donnait trop de dégâts et un risque de mort trop bas.
- Combat : la barrière élémentaire est calculée une seule fois, avec tous les héros (même morts) et le bonus de barrière complet du chef, comme le jeu (QuestData.IsBarrierShattered). Avant, la mort d'un héros pouvait faire revenir la barrière.
- Risque de mort et note : comptés sur le 1er combat seulement, comme la note du jeu. Le 2e essai du Chronomancien / Tisse-Sort compte toujours pour la victoire.
- Combat : la championne Ashley fait toujours un coup critique au 1er tour, comme le jeu.

## v1.14.0 — 2026-12-01

- Simulateur de quêtes : la colonne « Puissance » affiche la puissance dans la quête, comme l'écran de quête du jeu. Elle compte la compétence de chef et le chant d'aura du champion, les boosts et le mini-boss. La puissance hors quête est affichée en dessous. Vérifié avec Rudo : PassePartout 404 597 (jeu 404 558), B1 288 885 (jeu 288 877).
- Puissance des champions : un effet à durée limitée (compétence de chef de Rudo) compte pour durée / (durée + 5), comme le jeu. Rudo : 40 028 (jeu 40 022 ; avant : 41 240).
- Combat : l'effet à durée limitée de la compétence de chef de Rudo (critique, bonus de barrière) s'arrête à la fin du tour indiqué, comme le jeu. Avant, il durait toute la quête.

## v1.13.2 — 2026-11-29

- Puissance du Chronomancien : +10 % pour sa compétence innée (2e essai de la quête), comme le jeu (constante adventurer_chronomancer_innate_power_mult = 0,1). Vérifié sur Denam : 53 077 dans l'outil, 53 074 dans le jeu (avant : 48 252, −9,1 %). Les meilleurs builds pré-calculés du Chronomancien sont recalculés ; les builds enregistrés dans votre navigateur seront recalculés une fois.

## v1.13.1 — 2026-11-29

- Import de captures (héros) : meilleure lecture des éléments. Les éléments de même forme mais de couleur différente (ex. Élément Tornade gris et Élément Gaïa vert) ne sont plus confondus : l'outil compare maintenant aussi la couleur de l'icône. Exemple : Denam (Chronomancien), 2 objets lus Tornade au lieu de Gaïa et Tornade. Les autres captures testées donnent le même résultat qu'avant.

## v1.13.0 — 2026-11-29

- Affinité des enchantements : le bonus ×2 (élément ou esprit d'affinité) s'applique seulement si l'enchantement et l'objet sont tous les deux au palier 14 ou plus. Sinon, le bonus vaut ×1,5. Vérifié sur les Poings en crocs de dragon (T13) et les Grèves de la garde vermeille (T12) : la DEF d'Aaron passe de 4 511 à 4 339 (jeu : 4 343).
- Puissance des Berserkers et des Jarls : le bonus de la compétence innée suit maintenant ses vrais seuils de PV (SkillData.GetAverageBuffMultiplier). La bête déchaînée (Jarl, 80 / 55 / 30 %) compte ×1,65 au lieu de ×1,5 : +82,5 % d'ATK et +16,5 % d'esquive dans la puissance. Le Berserker (75 / 50 / 25 %) ne change pas.
- Tous les meilleurs builds pré-calculés sont recalculés. Les builds enregistrés dans votre navigateur seront recalculés une fois.

## v1.12.0 — 2026-11-28

- Onglet Équipe et quêtes : les résultats des simulations sont maintenant enregistrés dans le navigateur (Simuler, Meilleure équipe, Meilleur champion, Meilleure équipe + champion, Équipe théorique). Si vous relancez avec exactement les mêmes données (quête, bonus, héros, champion, réglages, version de l'outil), le résultat est rechargé sans recalcul, avec la mention « Résultat déjà simulé ». Si une donnée change, l'outil recalcule. Le lien « Recalculer » force un nouveau calcul. L'outil garde les 150 derniers résultats.
- Les builds des héros étaient déjà enregistrés (onglet Héros et équipe théorique). Le cache des simulations n'est pas inclus dans « Exporter tout ».

## v1.11.0 — 2026-11-28

- Onglet Équipe et quêtes : nouveau bloc « Équipe théorique (héros non possédés) ». Vous réglez le niveau, les classes (promues ou de base), la qualité des objets, le tier max des enchantements, les graines, la transcendance et les objets de coffre ou de pack. L'outil crée le meilleur build de chaque classe (comme l'onglet Héros), puis cherche la meilleure combinaison de classes et de champion pour la quête choisie. Le tableau montre les 10 meilleures équipes, et le détail de la 1re s'affiche dans « Résultat ».
- Le 1er calcul des builds prend environ 2 minutes pour 21 classes ; les builds sont ensuite stockés et les calculs suivants durent quelques secondes.

## v1.10.1 — 2026-11-28

- Calendrier des quêtes éclair : le réglage de l'heure est maintenant replié sous une ligne « Réglage de l'heure · début à 16:00 chez vous ». Cliquez sur cette ligne pour l'ouvrir ou le fermer. Il reste ouvert tant qu'aucune heure n'a été réglée.

## v1.10.0 — 2026-11-28

- Onglet Équipe et quêtes : nouveau bouton « Meilleure équipe + champion ». Il teste chaque champion avec chaque combinaison de vos presets, puis simule de nouveau les 10 meilleures avec plus de combats. Le tableau montre le champion et les héros de chaque équipe. La meilleure équipe est ensuite placée dans le calculateur (champion et héros), et la simulation se relance.

## v1.9.9 — 2026-11-28

- Onglet Équipe et quêtes, bouton « Meilleur champion » : il fonctionne maintenant sans héros choisi. L'outil choisit d'abord la meilleure équipe parmi vos presets (avec le champion affiché, ou votre 1er champion configuré), puis classe les champions pour cette équipe et choisit le meilleur.

## v1.9.8 — 2026-11-28

- Onglet Équipe et quêtes, bouton « Meilleur champion » : le champion classé 1er est maintenant choisi dans le calculateur, et la simulation se relance avec lui, comme pour « Meilleure équipe ». Le classement reste affiché.

## v1.9.7 — 2026-11-28

- Onglet Équipe et quêtes, emplacements des héros : l'icône de classe s'affiche devant chaque preset choisi, et ses stats (PV, ATK, DEF, esquive, élément) s'affichent dessous. L'outil montre les valeurs du jeu enregistrées dans le preset ; sans elles, il montre le calcul.

## v1.9.6 — 2026-11-28

- Résumé des champions (onglet Champions et onglet Équipe et quêtes) : chaque icône reste collée à sa valeur quand la ligne passe à la suivante (avant, l'icône de DEF pouvait rester seule en fin de ligne). Les effets de compétence et de chant d'aura ne sont plus coupés au milieu (ex. « +5 PV/tour »).

## v1.9.5 — 2026-11-28

- Onglet Équipe et quêtes : le menu « Bonus de quête » devient 3 boutons avec l'icône du jeu (Bonus d'ATQ, Super bonus d'ATQ, Méga bonus d'ATQ), comme la qualité des objets. Un 2e clic sur le bouton actif retire le bonus. Le nom et l'effet s'affichent au survol.

## v1.9.4 — 2026-11-28

- Onglet Équipe et quêtes : icônes du jeu ajoutées. Les tableaux « Meilleures équipes » et « Meilleurs champions » montrent l'icône de classe de chaque héros et l'icône du champion (nouvelle colonne Champion). Les colonnes Héros, Victoire, Tours, PV du monstre retirés et Risque de mort ont leur icône, comme les cartes du résultat (avec l'icône de barrière de l'élément).

## v1.9.3 — 2026-11-28

- Calendrier des quêtes éclair : l'heure de début affichée suit maintenant l'heure d'été et l'heure d'hiver. Avant, la liste des heures utilisait toujours l'heure d'hiver ; en été, elle aurait affiché 1 heure de moins. Les dates du calendrier et les minuteurs étaient déjà justes.

## v1.9.2 — 2026-11-28

- Calendrier des quêtes éclair : l'heure de début s'affiche seulement à l'heure de chez vous, avec le nom de votre fuseau (exemple : « Europe/Paris, UTC+1 »). L'heure UTC entre parenthèses, source de confusion, n'est plus affichée.

## v1.9.1 — 2026-11-28

- Calendrier des quêtes éclair : réglage de l'heure plus simple. Entrez le temps restant affiché sur le minuteur de la quête éclair en cours (heures et minutes), puis cliquez sur « Régler » : l'outil trouve l'heure de début tout seul. La liste des heures affiche maintenant l'heure de chez vous en premier, l'heure UTC entre parenthèses.

## v1.9.0 — 2026-11-28

- Puissance des Ninjas et des Senseis : nouvelle formule, reprise du code du jeu (Character.CalculateRawEvasionPower et CalculateCriticalRatePower). Les bonus de la compétence innée « jusqu'à subir des dégâts » comptent à ×0,5 pour le Ninja et ×0,75 pour le Sensei. Exemple Sibyle (Sensei) : l'outil calcule 404 753, le jeu affiche 404 730 (avant : 455 145, +12 %).
- Esquive affichée des Ninjas et des Senseis : elle inclut maintenant le bonus d'esquive de la compétence innée, comme l'onglet Infos du jeu (Sibyle : 74 %).
- Les meilleurs builds pré-calculés des Ninjas et des Senseis sont recalculés avec la nouvelle formule. Les builds enregistrés dans votre navigateur seront recalculés une fois.

## v1.8.5 — 2026-11-28

- Onglet Équipe et quêtes, tableau du résultat : nouvelle colonne Puissance (puissance du jeu enregistrée, sinon puissance calculée précédée de « ≈ »). Chaque colonne a maintenant l'icône du jeu : puissance, ATK, DEF, PV, crit, esquive, menace, dégâts et risque de mort.

## v1.8.4 — 2026-11-28

- Onglet Équipe et quêtes : la puissance de chaque héros choisi s'affiche à côté de son preset, avec la puissance totale de l'équipe. L'outil montre la puissance du jeu enregistrée dans le preset ; sans elle, il montre la puissance calculée, précédée de « ≈ ».

## v1.8.3 — 2026-11-28

- Import de captures (héros) : l'outil trouve maintenant la fiche quand la lecture de l'esquive se trompe sur le signe « % » (exemple : « 48% » lu « 489, »). L'esquive lue est alors marquée en orange, à vérifier.

## v1.8.2 — 2026-11-28

- Champions : la puissance (étoile) s'affiche maintenant dans la liste des champions, dans la fiche du champion et dans le résumé de l'onglet Équipe et quêtes. Elle compte la compétence de chef et le chant d'aura, comme le jeu (Maladie : 35 518 contre 35 516 en jeu).

## v1.8.1 — 2026-11-28

- Meilleur équipement des champions, mode Briseur de barrière : l'outil propose maintenant une variante avec un peu moins d'élément (au plus −10) mais plus de puissance. Une affinité « tous éléments » (Cyberdragon X, Aura d'inspiration) ne donne que la moitié du bonus d'élément (+5 au lieu de +10, constante du jeu affinity_all_bonus_mult = 0,5), mais de meilleures stats.
- Le tri rapide compte maintenant les effets des esprits (+% DEF, +% crit, menace). Le résultat est plus juste : Argon passe de 105 137 à 114 199 de puissance en mode Puissance.

## v1.8.0 — 2026-11-28

- Onglet Champions : nouveau calculateur « Meilleur équipement des champions ». Pour chaque champion, l'outil cherche le meilleur familier et le meilleur chant d'aura, avec leur élément et leur esprit, selon 3 objectifs : Puissance (par défaut), Briseur de barrière (élément le plus haut) ou Rapide (chant d'aura qui réduit le plus le temps de quête). Vous choisissez la qualité des objets et le tier max des enchantements. Le bouton « Appliquer » enregistre l'équipement dans la fiche du champion.
- Puissance des champions : l'outil calcule la puissance comme le jeu, avec la compétence de chef et le chant d'aura (Maladie : 35 518 contre 35 516 en jeu).
- Les effets des chants d'aura et des compétences de chef montrent maintenant le temps de quête, le repos et l'XP (exemple : Assistant A.U.R.A., −5 % temps de quête).

## v1.7.11 — 2026-11-28

- Onglet Champions : texte d'aide des graines corrigé. La version 26.12.0 du jeu n'est pas encore sortie : elle est seulement annoncée. Avec elle, les champions apparaîtront dans la liste des graines ouverte depuis l'inventaire. En attendant, le bouton « Trouver les graines avec les stats du jeu » reste le seul moyen de connaître leurs graines.

## v1.7.10 — 2026-11-28

- Onglet Champions : texte d'aide des graines mis à jour. Depuis la version 26.12.0 du jeu, les champions apparaissent dans la liste des graines ouverte depuis l'inventaire (correction d'un bug du jeu). Le compteur de graines d'un champion y est donc visible.

## v1.7.9 — 2026-11-28

- Onglet Champions : nouveau bouton « Trouver les graines avec les stats du jeu ». Le jeu ne montre pas les graines d'un champion. L'outil les déduit des PV, de l'ATQ et de la DEF du jeu, puis remplit les 3 cases. Exemple : Maladie a 80 ATQ, 65 DEF et 74 PV en graines.

## v1.7.8 — 2026-11-28

- Onglet Champions : nouveaux boutons « Exporter tout » et « Importer ». L'export crée un fichier de sauvegarde avec tous les champions, les presets de héros et les réglages. L'import remplace les données du navigateur par celles du fichier, puis recharge la page (il accepte aussi les anciens fichiers de presets).
- Onglet Héros : le bouton « Importer » des presets accepte aussi ce fichier de sauvegarde complet.

## v1.7.7 — 2026-11-28

- Champions : correction du niveau de la compétence de chef. Le jeu ne limite pas ce niveau à 3 sans âme de titan (Hero.GetCurrentActiveSkillUid) : il vaut 1 + le nombre d'améliorations « compétence » débloquées. Au rang 11, un champion a donc sa compétence 4/5 (icône dorée), même sans âme de titan. Le simulateur utilise maintenant les bonnes valeurs (exemple Rudo : +50 % crit au lieu de +40 %).

## v1.7.6 — 2026-11-28

- Champions : le message orange « Le simulateur utilise les stats du jeu » ne s'affiche plus quand l'écart est en vert (moins de 1 %).

## v1.7.5 — 2026-11-28

- Champions : calcul au point près. L'outil reprend la courbe de niveau exacte du jeu (CharacterData.ScaleStatToLevel : +1 %, 2 %, 3 %, 4 % par niveau jusqu'au niveau 40, puis linéaire) avec la virgule fixe du jeu (0,01 vaut 0,0099945). Les améliorations de rang ne sont plus arrondies, et les stats de chaque objet sont arrondies à l'entier.
- Argon : 2 053 PV, 7 438 ATQ, 15 573 DEF, élément 135, exactement comme dans le jeu (avant : 7 440 ATQ et 15 575 DEF).

## v1.7.4 — 2026-11-28

- Champions : ajout de la carte de collection du champion (commune +5 %, rare +10 %, mythique +25 %, comme pour les héros).
- Vérifié sur Argon (rang 11 +20, niveau 50, titan, 80 graines de chaque, Avatar épique + Élément Lumière, Réacteur d'aura épique, carte rare) : 2 053 PV, 7 440 ATQ, 15 575 DEF, élément 135. Le jeu affiche 2 053, 7 438, 15 573 et 135 : écart de 0,0 %. Sans la carte, l'écart était de −9,1 % sur les 3 stats.

## v1.7.3 — 2026-11-28

- Champions : case « Âme de Parangon ». Sans elle, le niveau s'arrête à 50. Avec elle, le niveau va jusqu'à 100 (courbe Parangon du jeu) et, au niveau 100, la compétence de chef gagne 1 rang (amélioration upgPrgnlvl100 des données du jeu). Pas encore vérifié dans le jeu.
- Champions : nouveau bloc « Stats affichées dans le jeu ». L'outil compare son calcul avec les valeurs du jeu et affiche l'écart pour PV, ATQ, DEF, esquive et élément (vert sous 1 %, jaune sous 5 %, rouge au-delà). La liste des champions montre l'écart le plus grand.
- Une case choisit si le simulateur utilise les valeurs du jeu ou le calcul. Les valeurs déjà entrées restent utilisées.

## v1.7.2 — 2026-11-28

- Onglets alignés sur le contenu de la page (même largeur et même marge), avec une ligne de séparation sous les onglets.

## v1.7.1 — 2026-11-28

- Nouvel ordre des onglets : Héros, Champions, Équipe et quêtes.

## v1.7.0 — 2026-11-28

- Nouvel onglet « Champions » : configurez chaque champion une seule fois (rang, renforts, niveau, âme de titan, graines, familier, chant d'aura, stats corrigées). Tout est enregistré dans le navigateur.
- La liste montre les 11 champions avec leur rang, leur niveau et leurs stats calculées. Un champion non configuré utilise les valeurs par défaut.
- Équipe et quêtes : il suffit de choisir le champion. Le simulateur et « Meilleur champion » utilisent les réglages enregistrés. Le bouton « Modifier ce champion » ouvre l'onglet Champions.
- L'export et l'import des presets contiennent aussi la configuration des champions.

## v1.6.6 — 2026-11-28

- Champion : ajout des graines d'ATQ, de DEF et de PV (+4 ATQ, +4 DEF, +1 PV par graine, comme pour les héros : le jeu range les graines dans la même fiche pour les héros et les champions). L'outil les garde pour chaque champion.

## v1.6.5 — 2026-11-28

- Quêtes éclair : la liste montre le nom du monstre (Golem d'or, Harpie érudite…), le jour du mois et le niveau de départ, dans l'ordre du calendrier.
- Nouveau calendrier des quêtes éclair avec minuteurs : quête en cours (temps restant) et prochaines quêtes (temps avant le début). Touchez une quête pour la simuler.
- Jours du mois repris des notes de version 12.0.0 de Kabam. Donjon Parangon et Nullysium : 1 week-end sur 2 (à confirmer). L'heure de début se règle une fois.
- Icônes du jeu pour chaque quête éclair. Le Donjon Parangon a maintenant un vrai nom (le texte français du jeu était une description).

## v1.6.4 — 2026-11-28

- Équipe et quêtes : icônes du jeu pour la zone, le champion, sa compétence de chef, l'âme de titan, le familier, le chant d'aura, la qualité, l'élément et l'esprit (icônes extraites des fichiers du jeu, outil tools/teamatlas.py).
- Champion : les listes ne sont plus coupées. Chaque choix (objet, qualité, élément, esprit) a sa propre ligne, et le rang, les renforts et le niveau sont sur 2 colonnes.
- Stats calculées du champion affichées avec les icônes PV, ATQ, DEF, esquive et élément.

## v1.6.3 — 2026-11-28

- Champion : rang réel du jeu (rang 1 à 11 + renforts, par exemple 11 +18), niveau et âme de titan.
- Champion : familier et chant d'aura équipables, avec qualité, élément et esprit. L'outil calcule PV, ATQ, DEF, esquive et élément avec la règle du jeu (code Hero.GetUpgradeForStory) : base du niveau + améliorations de rang × stat d'histoire (× 1,5 avec titan), chaque renfort ajoute +5 %.
- Le chant d'aura donne aussi son bonus de quête (il remplace le choix séparé de la pierre d'aura).
- Les champs « Corriger les stats » restent disponibles et remplacent le calcul. L'outil garde tous les réglages de chaque champion.

## v1.6.2 — 2026-11-28

- Équipe et quêtes : les stats du champion (PV, ATQ, DEF, esquive, élément) sont maintenant toujours visibles. Recopiez l'onglet Infos du champion dans le jeu. L'outil les garde pour chaque champion, et « Meilleur champion » les utilise.
- Champion : ajout de l'esquive. L'estimation des stats reste disponible si les champs sont vides, mais elle ignore les renforcements et le familier.
- Premier test comparé au jeu (Elysium Difficile, boss, Yami) : les 4 visages sont identiques, et la barrière donne le même total (458 / 260).

## v1.6.1 — 2026-11-28

- Équipe et quêtes : la note de chaque héros s'affiche aussi avec le visage du jeu (violet D, rouge C, orange B, jaune A, vert S, lunettes SSS). Images extraites des fichiers du jeu (outil tools/faces.py). Le classement « Meilleure équipe » et « Meilleur champion » montre aussi le visage du héros le plus en danger.

## v1.6.0 — 2026-11-27

- Nouvel onglet « Équipe et quêtes » : simulation de combat d'une équipe de 3 ou 4 héros (vos presets) et d'un champion, contre une quête (Facile à Extrême), un boss, une quête éclair ou la Mystérieuse cité d'or. Résultat : taux de victoire, tours, risque de mort et note par héros, dégâts de chaque héros, barrière brisée ou non.
- Règles de combat reprises du code du jeu (Quest.DoCombat), lu sans lancer le jeu : ordre des attaques, attaques de zone, cible selon la menace, effet de la DEF, esquive et précision, coups critiques, barrière élémentaire (−80 %), capacités des classes (Samouraï, Daimyo, Danseur, Ninja, Sensei, Berserker, Seigneur, Clerc, Conquistador, Chevalier noir, Chronomancien), compétences de chef des champions, pierres d'aura, bonus d'ATQ et mini-boss.
- Boutons « Meilleure équipe » (toutes les combinaisons de vos presets) et « Meilleur champion » (les 11 champions pour l'équipe choisie).
- Données des quêtes, des champions et des modificateurs extraites des fichiers du jeu (outil tools/simdata.py).

## v1.5.10 — 2026-11-27

- Objets à esprit intégré (Mundra) avec un élément ajouté : l'élément compte ×1,5, et élément + esprit ne dépassent pas la stat de la fiche de l'objet (base + esprit intégré). Vérifié sur le Crâne de Mundra + Oubli : 864 DEF et 97 PV dans le jeu, 863 et 97 dans l'outil (avant : 809 et 89). Règle tirée d'un seul objet : à confirmer.
- Les meilleurs builds stockés sont recalculés.

## v1.5.9 — 2026-11-27

- Affinité, correction de la 1.5.8 : dès le tier 12, la valeur d'élément prend bien +10, mais les stats restent ×1,5 jusqu'au tier 13. Les stats ×2 commencent au tier 14. Vérifié sur la fiche de Ténèbres millénaires (Abysse T12) : 3 289 ATQ et 138 PV, comme le jeu.
- Les meilleurs builds stockés sont recalculés.

## v1.5.8 — 2026-11-27

- Affinité : le grand bonus (+10 de valeur d'élément, stats ×2) commence dès le tier 12, et non au tier 14. Vérifié avec l'Élément Abysse (T12) sur Ténèbres millénaires : élément 220 comme le jeu.
- Chevalier noir et Chevalier de la mort : la puissance compte +10 % pour « achève tout ennemi sous 10 % de PV ». Vérifié sur R1 : 138 802 contre 138 964 (avant : −9,2 %).
- Les meilleurs builds stockés sont recalculés.

## v1.5.7 — 2026-11-27

- Lecture des captures : la classe « Chevalier de la mort » était lue « Chevalier ». À égalité, la page garde maintenant le nom de classe le plus long. Avec la bonne classe, les 6 objets de la capture sont reconnus.
- Lecture des captures : la qualité est plus fiable. Un bord sombre ou la couleur propre de l'objet (épée de glace, objet de feu) n'est plus lu comme une lueur de qualité. Testé sur 10 captures : toutes les qualités connues sont justes.

## v1.5.6 — 2026-11-27

- Puissance : l'Esprit de dinosaure (+25 % d'attaque au 1er tour) compte pour 1/5, et non pour moitié. Vérifié en jeu sur une Sorceguerre (Dinosaure sur une idole : 281 326 contre 281 317) et sur un Berserker.
- Idole : effet de l'esprit doublé, vérifié en jeu (Esprit de lion : 281 365 contre 281 356).
- Berserker et Jarl : les bonus d'attaque conditionnels entrent aussi dans l'ajustement de rage de la formule de puissance.
- Optimiseur : il utilise maintenant exactement les mêmes règles de stats que le mode manuel (affinité ×2 ou ×1,5, limite élément + esprit, esprits intégrés). Avant, la recherche utilisait encore les anciennes règles.
- Version française : 24 effets restaient en anglais (Berserker, Samouraï, Tisse-Sort, esprits de requin, dinosaure et Mundra, compétences « coups critiques consécutifs »…). Ils sont traduits.
- Version française : les affinités des objets s'affichent en français (« Terre · Esprit de tigre » au lieu de « Earth · Tiger Power »).
- Les meilleurs builds stockés sont recalculés.

## v1.5.5 — 2026-11-27

- Carquois : sans arc, arbalète ou fusil, le carquois est désactivé et n'apporte rien (règle du jeu). L'outil ne propose plus un carquois avec une épée.
- Carquois avec un arc : « Synergie de l'arc », +30 % de bonus d'objet sur l'arc (valeur des fichiers du jeu).
- Idole : l'effet de l'esprit enchanté est doublé (texte du jeu).
- Esprit de dinosaure : compté pour moitié dans la puissance, comme l'Esprit de requin (même effet dans les fichiers du jeu).
- Les meilleurs builds stockés sont recalculés.

## v1.5.4 — 2026-11-24

- Affinité, élément intégré et esprit intégré : stats ×2 pour un enchantement T14 et plus, ×1,5 en dessous (vérifié sur la Racine de Mornefleche et le Décret de Mundra).
- Puissance : l'Esprit de requin (+20 % d'attaque si l'ennemi a moins de 50 % de PV) et l'Esprit de Mundra (+20 % d'attaque et de défense contre les boss) comptent pour moitié. Vérifié en jeu sur un Géomancien, avec et sans Requin : 47 688 contre 47 684, et 46 312 contre 46 307.
- L'optimiseur prend maintenant en compte ces esprits. Les meilleurs builds stockés sont recalculés.

## v1.5.3 — 2026-11-24

- Tisse-Sort : la puissance compte le bonus de +15 % de la compétence innée (« Contrôle du chaos »). Vérifié en jeu : 150 227 contre 150 211 (avant : −13 %).

## v1.5.2 — 2026-11-24

- Limite élément + esprit corrigée : au plus 2 × la stat de base de l'objet, sans la qualité. Vérifié sur un 2e héros Sorceguerre : les PV et les fiches des 6 objets correspondent au jeu.
- Les meilleurs builds stockés sont recalculés avec cette règle.

## v1.5.1 — 2026-11-24

- Calcul corrigé et vérifié sur 2 builds réels de Sorceguerre et sur la fiche de 7 objets : l'écart de puissance passe de −0,8 % à 0,0 %.
- Objets à élément intégré : le Google Sheet ajoute l'élément intégré aux stats de base de l'objet. L'outil reprend maintenant les stats du jeu, puis ajoute l'élément doublé.
- Élément + esprit : leurs stats ne dépassent pas 2 × la stat de base de l'objet.
- Sorceguerre : le bonus de +50 % multiplie tout le bonus des objets à élément intégré (×1,5).
- Les meilleurs builds stockés sont recalculés avec ces règles.
- Lecture des captures : le 7 n'est plus lu comme un 1, les cases vides sont reconnues, une fiche sans objets est lue, la rareté des compétences est plus fiable.

## v1.5.0 — 2026-11-24

- Nouveau bouton « Créer depuis des captures » dans les presets : la page lit une ou plusieurs captures du jeu et remplit le mode manuel.
- Onglet Infos : classe (aussi le nom Paragon), niveau, nom du héros, puissance, PV, ATQ, DEF, ESQ, élément, les 6 objets avec leur qualité, leur élément et leur esprit, et les compétences.
- Onglet Capacités et carte de collection : compétences et niveau de la carte.
- Les champs incertains s'affichent en orange. Vérifiez-les avant d'enregistrer.
- Tout reste dans le navigateur. Le lecteur de texte (Tesseract.js) est dans le fichier ocr.js, chargé seulement à la première lecture. Glisser-déposer et Ctrl+V acceptés.

## v1.4.0 — 2026-11-24

- Presets de héros dans le mode manuel : 41 emplacements, le nombre maximum de héros dans Shop Titans.
- Un preset garde le nom du héros, la classe, les réglages (niveau, qualité, transcendance, starforge, graines, carte, stats de base, sources), le build manuel et les valeurs du jeu.
- Valeurs du jeu (puissance, PV, ATQ, DEF, ESQ, élément) : l'écart en % s'affiche sous chaque stat du build manuel.
- Export et import de tous les presets dans un fichier .json (sauvegarde ou changement d'ordinateur).

## v1.3.1 — 2026-11-24

- Correction : une barre jaune vide s'affichait sous l'en-tête quand l'outil était à jour.

## v1.3.0 — 2026-11-24

- Mise à jour de l'outil depuis GitHub : la page compare sa version avec celle du dépôt TheLynk/ST-Hero-Calculator à l'ouverture, puis 1 fois par jour.
- Si une nouvelle version existe : bannière avec la liste des nouveautés, bouton de téléchargement du zip de la dernière release et lien vers GitHub.
- Bouton « Vérifier les mises à jour de l'outil » dans le journal des modifications, et lien GitHub dans l'en-tête.

## v1.2.0 — 2026-11-24

- Icône starforge à côté de l'option « Objets starforgés ».
- Animation pendant le calcul : étoile qui tourne, chiffres qui clignotent et barre de progression, puis effet à l'affichage du résultat. L'animation est coupée si le système demande moins de mouvements.
- Icône relique sur les objets reliques (Capuchon de réflexion, Kiku-Ichimonji…).

## v1.1.2 — 2026-11-24

- Correction : un élément intégré à un objet compte comme une affinité (+10 de valeur d'élément au tier 14, stats de l'enchantement ×2). Vérifié sur un Sorceguerre réel : écart avec le jeu de 12 % à moins de 1 %.
- Les 168 meilleurs builds stockés sont recalculés avec cette correction.

## v1.1.1 — 2026-11-24

- Mode manuel : choix de la qualité de chaque objet (normale à légendaire), avec son icône.

## v1.1.0 — 2026-11-24

- Numéro de version affiché dans l'en-tête de la page.
- Journal des modifications (français et anglais) dans la page et dans les fichiers CHANGELOG.
- Mode manuel : choix libre des objets, éléments, esprits et compétences, avec comparaison au meilleur build.

## v1.0.0 — 2026-11-24

- Outil autonome dans un zip : la page télécharge elle-même le Google Sheet officiel en 1 clic.
- Vérification de la version du sheet à l'ouverture, puis 1 fois par jour. Bouton « Mettre à jour » si une nouvelle version existe.
- Script make_release.bat pour créer le zip d'une release GitHub.

## v0.9.0 — 2026-11-24

- 168 meilleurs builds pré-calculés : résultat en moins d'une seconde.
- Builds calculés stockés dans le navigateur.
- 5e emplacement de compétence automatique au Paragon 50.

## v0.8.0 — 2026-11-24

- Icônes du jeu : puissance, PV, ATQ, DEF, ESQ, éléments, compétences, qualité, graines, XP, sources, Paragon.
- Noms et effets des compétences en français.
- Carte de collection : choix du niveau 0 à 3.

## v0.7.0 — 2026-11-24

- Version anglaise (en.html) et version française (index.html).
- Images des objets et icônes des classes.
- Sélecteur de classe par famille, avec bouton classe normale / évoluée.

## v0.6.0 — 2026-11-24

- Stats de base exactes de chaque classe (données du jeu, niveaux 1, 40, 50 et Paragon).
- Compétences des artefacts (ex. Capuchon de réflexion : XP → ATQ).
- Build du top 1 reproduit à 0,05 % près.

## v0.5.0 — 2026-11-24

- Formule exacte des stats d'objet : transcendance, starforge, affinités.
- Optimiseur amélioré (changements de 2 objets à la fois).

## v0.4.0 — 2026-11-23

- Graines, carte de collection, stats de base du héros.
- Ligne PV / ATQ / DEF / ESQ / ÉLÉMENT comme dans le jeu.

## v0.3.0 — 2026-11-23

- Objectif puissance (formule de ST Central), en plus de la menace.

## v0.1.0 — 2026-11-23

- Première version : meilleur équipement pour la menace maximale.
