# À tester et à vérifier

Ce fichier donne les règles de calcul que l'outil n'a pas encore vérifiées dans le jeu.
Chaque test dit quoi préparer, quoi faire, quoi noter et comment lire le résultat.

Mise à jour : 27/11/2026 · version 1.5.6 · tests 1 à 7 faits · version 1.5.8

---

## Règles communes à tous les tests

1. Utilisez un héros **au repos**. Il ne doit pas être en quête.
2. Changez **une seule chose** entre la capture « avant » et la capture « après ».
3. Pour chaque capture, notez ou capturez :
   - l'onglet **Infos** du héros : puissance, PV, ATQ, DEF, ESQ, élément ;
   - l'**info-bulle de l'ATQ** (touchez « ATQ ») : chances et dégâts critiques ;
   - la **fiche de l'objet testé** (touchez l'objet équipé) : ATQ, DEF, PV, élément.
4. Donnez aussi les réglages invisibles : **graines** (le « + » à côté de PV, ATQ et DEF), **niveau de la carte de collection**, **transcendance** et **starforge** de chaque objet.
5. Remettez ensuite le héros comme avant.

Le plus simple : exportez le preset du héros (bouton « Exporter ») et envoyez le fichier avec les captures.

---

## Tests prioritaires

### Test 1 — Idole : effet de l'esprit doublé ✅ VÉRIFIÉ le 27/11/2026

Vérifié sur PartoutV2 avec l'Idole primitive (T5), sans esprit puis avec un Esprit de lion :
- l'effet est doublé : +10 % ATQ et +2 % ESQ au lieu de +5 % et +1 % ;
- les stats de l'esprit (DEF, PV) ne sont pas doublées.

Outil : 275 073 → 281 365. Jeu : 275 065 → 281 356.

---

### Test 2 — Esprit de dinosaure dans la puissance ✅ VÉRIFIÉ le 27/11/2026

Le Dinosaure ne change pas l'ATQ affichée. Il compte pour **1/5** de son effet dans la puissance (pas pour moitié comme le Requin).
- PartoutV2, Idole primitive sans esprit puis avec Dinosaure (effet doublé par l'idole) : outil 281 326, jeu 281 317.
- Berserker Samson, Dinosaure sur le Canon tue-wyrm : écart de puissance outil +561, jeu +546.

À vérifier plus tard : les stats de Samson (PV et DEF trop bas dans l'outil, sans doute un esprit ou une qualité mal lus à l'import). Il faut les fiches des Poings croc-de-dragon, de l'Armure BIT.Runner et des Jambières feu-maudit.

---

### Test 3 — Synergie de l'arc (carquois + arc) ✅ VÉRIFIÉ le 27/11/2026

Vérifié sur Agatha (Baladin niv. 39), Grand Monarque (arc T13, supérieur) + Sac à cadeaux du Père Noël (carquois) :
- fiche de l'arc sans carquois : 1 745 ATQ = 930 × 1,25 × (1 + 0,50 « Maître archer ») ;
- fiche de l'arc avec carquois : 2 093 ATQ = 930 × 1,25 × (1 + 0,50 + **0,30**).

Le +30 % s'ajoute aux autres bonus d'objet de l'arc. Les stats du héros correspondent aussi (ATQ +916, DEF avec +90 % de défense).

Reste à tester : la même chose avec une **arbalète** (l'outil ne donne pas le +30 %).

---

### Test 4 — Carquois désactivé ✅ VÉRIFIÉ le 27/11/2026

Vérifié sur Agatha (Baladin niv. 39) avec un instrument (pas d'arc, d'arbalète ni de fusil), avec puis sans le Sac à cadeaux du Père Noël enchanté (élément Air) :
- puissance 20 713, PV 303, ATQ 2 898, DEF 8 404, ESQ 35 % : identiques dans les 2 captures ;
- **valeur d'élément 70 identique** : l'élément du carquois désactivé ne compte pas non plus.

L'outil fait exactement cela : un carquois désactivé ne donne ni stats, ni élément, ni effet d'esprit.

---

### Test 5 — Esprit né de la tombe ✅ VÉRIFIÉ le 27/11/2026

Vérifié sur R1 (Chevalier de la mort) avec le Manteau royal de Sia (T15, normal, Oubli), sans esprit puis avec l'Esprit né de la tombe :

| Fiche du manteau | Outil | Jeu |
|---|---|---|
| Sans esprit | 1 039 DEF · 91 PV | 1 039 · 91 ✓ |
| Avec l'Esprit né de la tombe | 1 406 DEF · 157 PV | 1 406 · 157 ✓ |

- Les stats de l'esprit sont bien 200 / 133 / 40 (fichiers du jeu).
- Son +20 % agit sur toute la stat de l'objet (base + élément + esprit) et s'ajoute aux autres bonus d'objet.
- Puissance du héros : écart outil +2 610, jeu +2 604.

**Reste inexpliqué (priorité basse) :** sur les Sabots du père Fouettard de PassePartout, la fiche montre 1 611 DEF et l'outil 1 592. L'ATQ de la même fiche est juste. À revoir si un autre objet donne un écart.

---

### Test 6 — Esprit de Kirin ✅ VÉRIFIÉ le 27/11/2026

Vérifié sur Albin (Géomancien) avec le Chapeau de tacticien (T7, normal), sans esprit puis avec l'Esprit de Kirin (T12) :
- fiche du chapeau : 120 → 189 DEF (+69, la DEF de l'esprit) ;
- héros : DEF 3 479 → 3 578, ATQ et PV identiques ;
- puissance : 45 287 → 45 422 (+135). Les +99 DEF expliquent seuls ces +135.

Le bonus d'attaque conditionnel du Kirin (présent dans les fichiers du jeu) **ne compte pas** dans la puissance. L'outil l'ignore déjà : rien à changer.

---

### Test 7 — Esprit intégré ✅ FAIT le 27/11/2026 (Crâne de Mundra corrigé en 1.5.10)

Dans le jeu, **tous** les esprits intégrés sont l'Esprit de Mundra (T9), sur 10 objets. Il n'existe aucun esprit intégré T12 ou plus : la règle « ×2 dès T12 » ne s'applique jamais aux esprits intégrés.

Objets T14 à T16 avec l'Esprit de Mundra intégré :

| Objet | Type · Tier | ATQ | DEF | PV |
|---|---|---|---|---|
| Crâne de Mundra | Casque · T14 | 0 | 699 | 56 |
| Décret de Mundra | Parchemin · T15 | 2 205 | 475 | 0 |
| Lance de Cristal de Mundra | Lance · T16 | 1 405 | 0 | 0 |

(Stats du Google Sheet : elles contiennent déjà l'esprit ×1,5.)

Le Décret de Mundra (T15) est déjà vérifié : esprit ×1,5 (Albin).

**Résultat du 27/11/2026 — écart trouvé :** fiche du Crâne de Mundra de R1 (normal, Oubli) : **864 DEF et 97 PV**. L'outil donne 809 DEF et 89 PV (+55 DEF et +8 PV dans le jeu).

- Ces +55 DEF expliquent presque toute la DEF qui manque à R1 (environ 57, test 9b).
- Aucune règle simple ne donne en même temps 864 et 97 : ×1,5 sur l'élément et l'esprit donne bien 864 DEF, mais 106 PV.
- Sur le Décret de Mundra (T15), l'esprit intégré est exact (×1,5). Le Crâne (T14) ne suit pas la même règle.

**Suite (27/11) :** la fiche de Ténèbres millénaires (3 289 ATQ, 138 PV) montre que l'Abysse T12 donne +10 de valeur mais seulement ×1,5 sur les stats. Corrigé en 1.5.9.

Avec les vraies stats du Crâne (864 DEF, 97 PV), R1 devient exact en PV (1 556 contre 1 554) et en DEF (10 480 contre 10 485). **Le Crâne de Mundra est donc la seule cause.**

**Suite (27/11, site officiel) :** le site officiel donne 699 DEF et 56 PV pour le Crâne. Ce sont les mêmes valeurs que les données de l'outil. L'hypothèse « stats de base changées » est donc **fausse**. L'écart vient d'une règle du jeu.

Calcul (base 650 DEF / 41 PV, Oubli T14 : 109 DEF / 33 PV, Esprit de Mundra ×1,5 : 49,5 DEF / 15 PV) :

| Hypothèse | DEF | PV |
|---|---|---|
| Outil (Oubli ×1) | 809 | 89 |
| Oubli ×1,5 | 863 ✓ | 105,5 ✗ |
| Oubli ×1,5, et l'élément ne dépasse pas la base de l'objet (PV : 41) | 863 ✓ | 97 ✓ |
| Jeu | 864 | 97 |

Seule la 3e ligne donne les 2 chiffres. Mais elle utilise 2 règles inconnues, sur 1 seul objet. Je ne change pas l'outil avant un 2e exemple.

**27/11 — fiches des plans de 8 objets de Mundra (sans élément) :** toutes égales aux données de l'outil, à 1 point près (arrondi : Égide 560/559, Tabard 136/135, Amulette 106/105). L'esprit intégré ×1,5 est donc juste sur tous les objets de Mundra. Ces fiches ne testent pas un élément ajouté.

**Test 7b ✅ (27/11) :** fiche du Crâne **ordinaire sans élément** : 700 DEF, 56 PV (= données). Avec Oubli : 864 DEF, 97 PV. L'Oubli ajoute donc +164 DEF (109 × 1,5) et +41 PV (et non 49,5).

- La règle « élément ≤ base » est fausse : elle casse les Sabots du père Fouettard de PartoutV2 (vérifiés).
- Règle retenue en **1.5.10**, seulement pour les objets à esprit intégré (Mundra) : élément ajouté ×1,5, et élément + esprit ≤ stat de la fiche (base + esprit intégré). Résultat : 863 DEF / 97 PV.
- Héros déjà vérifiés : inchangés (PartoutV2, idole, Albin, Tisse-Sort).
- **Reste à confirmer :** un 2e objet de Mundra fabriqué avec un élément (Égide, Lance, Remède…), si vous en avez un un jour.

**ATQ de R1 (−242) :** l'écart correspond exactement à 10 graines d'ATQ. Vérifier si R1 a 50 graines d'ATQ au lieu de 40.

---

## Tests de priorité moyenne

### Test 8 — Transcendance et limite élément + esprit

**Ce que l'outil fait :** élément + esprit ne dépassent pas 2 × (stat de base + bonus fixes de transcendance), sans la qualité.

**Préparer :** un objet **transcendé** avec une **petite** stat de base dans une stat (ex. bottes avec peu d'ATQ), avec un élément en affinité.

**Étapes :** capture de la fiche de l'objet. Indiquez le **niveau de transcendance**.

---

### Test 9 — Starforge

**Ce que l'outil fait :** le starforge ajoute un % à toute la stat de l'objet (base + enchantements).

**Étapes :** fiche d'un objet starforgé. Indiquez son % de starforge. Une 2e fiche du même objet non starforgé aide beaucoup.

---

### Test 9b — Chevalier de la mort R1 : DEF trop basse (−1,3 %)

**Constat :** avec le preset de R1 (niveau 39, 40 graines partout, carte niveau 1), l'outil donne DEF 10 353, le jeu 10 485. PV et ATQ sont justes (±0,3 %). Il manque environ 57 DEF « brute » (avant les % de défense).

**Causes possibles :** la DEF de base d'une classe promue au niveau 39, ou l'Esprit de Mundra intégré au Crâne de Mundra.

**Test :** déséquipez tous les objets de R1, capture de l'onglet Infos (comme le test sans objets de PartoutV2). Puis, si la base est juste, la fiche du Crâne de Mundra.

**Aussi à tester :** le seuil exact du grand bonus d'affinité (T10 ou T11 ? Vérifié : T9 = petit bonus, T12 = grand bonus).

---

### Test 10 — Classes avec ajustement de puissance

**Ce que l'outil fait :** la formule de puissance de ST Central a un ajustement pour ces classes : Ninja, Sensei, Samouraï, Daimyo, Baladin, Acrobate, Conquistador, Berserker, Jarl. Aucune n'est vérifiée.

**Étapes :** pour chaque classe disponible, une capture de l'onglet Infos + l'info-bulle de l'ATQ + le preset exporté.

**Ce que je vérifie :** si les stats sont justes et la puissance fausse, l'ajustement de cette classe est faux.

---

### Test 11 — Niveaux Paragon (51 à 100)

**Ce que l'outil fait :** les stats de base montent en ligne droite du niveau 50 au niveau 100.

**Étapes :** un héros Paragon, **sans aucun objet** (comme le test de PartoutV2 sans objets). Capture de l'onglet Infos. Indiquez son **niveau Paragon exact** : la fiche montre seulement 50.

---

### Test 12 — Niveaux bas

**Info (28/11, code du jeu) :** la vraie courbe de niveau est en paliers (+1 %, 2 %, 3 %, 4 % par niveau de 1 à 40), pas la courbe ((L−1)/39)^1,55 utilisée pour les héros. Les champions utilisent déjà la vraie courbe (v1.7.5). Pour les héros, l'écart n'existe que sous le niveau 40.


**Ce que l'outil fait :** courbe des fichiers du jeu du niveau 1 au niveau 40. Vérifiée seulement au niveau 39 (Albin) et 40.

**Étapes :** un héros de niveau 10 à 30, **sans aucun objet**. Capture de l'onglet Infos + son niveau + les graines + la carte.

---

### Test 13 — Bonus d'XP de guilde

**Ce que l'outil fait :** il l'ignore. Le test de PartoutV2 l'a confirmé : le Capuchon de réflexion change seulement les +300 % de « Super génie » en ATQ.

**À refaire seulement si** le jeu change le Capuchon de réflexion ou les bonus de guilde.

---

### Test 14 — Simulation de quête (onglet « Équipe et quêtes », v1.6.0)

**Ce que l'outil fait :** il rejoue le combat avec les règles du code du jeu (`Quest.DoCombat`, lu sans lancer le jeu), 1 000 fois. Le jeu fait la même chose 50 fois pour la note de la quête.

**Règles reprises du jeu :**

- Le monstre attaque en premier, puis les héros dans l'ordre de l'équipe.
- Attaque de zone (si l'équipe a 2 héros vivants ou plus) : chance « aoeOdds » ; sinon une cible tirée au sort selon la menace.
- Dégâts reçus × multiplicateur de DEF : 1 + (DEF cible − DEF) / (2 × DEF cible), entre 0,5 et 2. Au-delà de 2 × la DEF cible : 50 % → 30 % → 25 %. Un coup critique ne descend jamais sous ×1.
- Esquive : esquive − précision de la quête, 75 % max (78 % Éclaireur).
- Barrière non brisée : −80 % de dégâts. Calculée une seule fois, avec tous les héros, même morts (v1.14.1, QuestData.IsBarrierShattered).
- Critique ou esquive « fixé à X % » (artefact, ex. Kiku-Ichimonji) : aucun bonus de quête ne s'ajoute (v1.14.1, SkillData.CriticalRateOverride).
- Effet à durée limitée (chef de Rudo) : s'arrête à la fin du tour indiqué (v1.14.0).
- Risque de mort : 1er combat seulement (le jeu ne fait pas de 2e essai pour la note).
- Classes : Samouraï et Daimyo (1er tour), Danseur et Acrobate (critique après une esquive), Ninja et Sensei, Berserker et Jarl, Seigneur (protège un allié), Clerc et Évêque (survit une fois), Conquistador, Chevalier noir et de la mort (achève sous 10 %), Chronomancien et Tisse-Sort (2e essai).
- Champion : compétence de chef selon le rang, Mercenaire +25 %, Bjorn ×2 en quête éclair, Ashley ×2 contre un boss et critique au 1er tour, Hemma (absorbe des PV).

**Comparaison du 01/12/2026 (Jungle antique difficile, Rudo + PassePartout + B1 + R1, v1.14.1) :**
- Jeu : Rudo B (40–60 %), PassePartout, B1 et R1 A (15–40 %). Le jeu fait 50 combats : la note peut varier.
- Outil v1.14.0 : 0,6 à 11 % (trop optimiste : crit des héros à Kiku compté à 47 % au lieu de 20 %).
- Outil v1.14.1 (presets du 28/11) : Rudo 68 %, PassePartout 55 %, B1 63 %, R1 62 %. Rudo est bon ; les héros sont encore trop pessimistes d'environ 20 points.
- ✅ Vérifié par l'utilisateur le 01/12/2026 : avec la v1.14.1, les résultats de l'outil sont similaires à ceux du jeu.

**Ce qui n'est pas encore vérifié :**

1. Les stats des champions : l'outil ne sait pas les calculer (renforcements, familier). Recopiez l'onglet Infos du champion.
4. Le bouclier de mana des objets n'est pas compté.

**Étapes :**

1. Dans le jeu, préparez une quête avec 3 ou 4 héros enregistrés en presets dans l'outil.
2. Faites une capture de l'écran de préparation de la quête, avec la note de chaque héros (les visages de couleur).
3. Dans l'outil, ouvrez « Équipe et quêtes ». Choisissez la même zone, la même difficulté, le même champion (rang, niveau) et les mêmes héros.
4. Envoyez-moi la capture du jeu et la capture du résultat de l'outil.

**Ce que je vérifie :** la note de chaque héros dans le jeu doit correspondre au risque de mort de l'outil.

**Résultat 1 (28/11, Elysium Difficile, boss Avatar, champion Yami) : ✅ 4 visages sur 4 identiques**, avec les vraies stats de Yami.

| Héros | Jeu | Outil |
|---|---|---|
| B1 (Tisse-Sort) | vert | S (7 %) |
| PartoutV2 (Sorceguerre) | jaune | A (35 %) |
| Yami | vert | S (1 %) |
| PassePartout (Sorceguerre) | vert | S (2 %) |

- Barrière : le jeu affiche 458 / 260. L'outil trouve 263 pour les héros + 195 pour Yami = 458. ✓ Les Sorceguerres (« tous éléments ») comptent bien pour 50 %, et l'élément du champion compte en entier.
- Les stats estimées des champions étaient fausses (Yami : 7 134 ATK au lieu de 13 546). Elles dépendent des renforcements et du familier. Depuis la 1.6.2, recopiez l'onglet Infos du champion.
- Encore utile : une quête où un héros a un visage orange, rouge ou violet. Une quête facile (tous verts) et une quête difficile (au moins un héros en danger) sont les plus utiles.

### Test 15 — Stats des champions ✅ VÉRIFIÉ le 28/11/2026 sur Argon (v1.7.4)

**Ce que l'outil calcule** (code du jeu, `Hero.GetUpgradeForStory`) :

- base du niveau (même courbe que les héros) ;
- + somme des améliorations de rang × stat d'histoire du champion, × 1,5 avec l'âme de titan ;
- au-delà du rang 11, chaque renfort (+N) répète la dernière amélioration (+5 %) ;
- + familier et chant d'aura, avec qualité, élément et esprit (mêmes règles que les objets des héros) ;
- élément = valeur du rang (125 dès le rang 20) + éléments des objets.

**Âme de Parangon (v1.7.3, pas encore testable) :** niveaux 51 à 100 et +1 rang de compétence de chef au niveau 100. À vérifier quand un champion aura l'âme.

**Comparaison :** entrez les stats du jeu dans « Stats affichées dans le jeu » : l'outil affiche l'écart pour chaque stat.

**Résultat (28/11, Argon rang 11 +20, niveau 50, titan, 80/80/80 graines, Avatar épique + Lumière, Réacteur d'aura épique, carte rare) :** outil (v1.7.5) 2 053 PV / 7 438 ATQ / 15 573 DEF / élément 135 ; jeu 2 053 / 7 438 / 15 573 / 135, au point près. ✓ La carte de collection du champion compte comme pour les héros (rare ×1,10).

**Déjà juste :** élément de Lilu (125) et niveau de compétence (4/5 au rang 11 avec titan).

**Étapes :**

1. Ouvrez un champion dans le jeu, onglet Infos.
2. Touchez le familier et le chant d'aura. Notez l'objet, la qualité, l'élément et l'esprit.
3. Entrez la même chose dans l'onglet « Champions » (rang, renforts, niveau, titan, graines, familier, chant d'aura).
4. Comparez la ligne « Calcul » avec PV, ATQ, DEF, ESQ et élément du jeu.

**Ce que je vérifie :** les 5 valeurs doivent être égales à ±1 %. Lilu (Avatar seul) : 887 PV et 8 594 DEF sans le chant d'aura, contre 916 et 10 359 dans le jeu. Il manque donc le chant d'aura et les enchantements.

### Test 16 — Minuteurs des quêtes éclair (v1.6.5)

**Ce qui est sûr :** les jours du mois (notes de version 12.0.0 de Kabam) et le niveau de départ (données du jeu).

**Ce qui est à confirmer :**

1. L'heure de début. Elle n'est pas dans les fichiers du jeu. L'outil prend 00:00 UTC (01:00 en France en hiver).
2. Donjon Parangon et Nullysium : 1 week-end sur 2, dès le 14/11/2026, 48 h (source : Gemini).

**Étapes :**

1. Dans le jeu, ouvrez la quête éclair en cours (aujourd'hui : Champion d'Anubis, ou le Roi du Bling).
2. Notez le temps restant.
3. Comparez avec le minuteur de l'outil. S'il y a un écart d'heures entières, changez « Heure de début » et dites-moi la bonne valeur.
4. Pour le Donjon Parangon : notez le jour et l'heure de fin.

### Test 17 — Puissance des champions et meilleur équipement (v1.8.0)

La puissance d'un champion suit la formule des héros, avec sa compétence de chef et son chant d'aura comme modificateurs (Hero.get_Power → Character.CalculatePower).

- ✅ Maladie (rang 11 +4, niveau 40, Xzyurnip + Assistant A.U.R.A.) : l'outil calcule 35 518, le jeu affiche 35 516.
- À vérifier : la puissance d'un autre champion, surtout avec un chant d'aura qui donne des PV % (Aura de transmutation, Aura d'inspiration).
- À vérifier : la menace des esprits (Mammouth, Père Fouettard) compte-t-elle dans la puissance d'un champion ? L'outil la compte, comme pour les héros.
- À vérifier : les effets des esprits (ex. Tarasque, +% DEF) s'appliquent-ils aux stats d'un champion ? L'outil les applique, comme pour les héros (l'esquive d'Hemma avec l'esprit de griffon le confirme en partie).
- ✅ Affinité « tous éléments » : bonus d'élément ×0,5 (constante du jeu affinity_all_bonus_mult).

### Test 18 — Puissance Ninja / Sensei (v1.9.0)

- ✅ Sibyle (Sensei, niveau 50) : 404 753 dans l'outil, 404 730 en jeu. Esquive 74 % (49 % + 25 % de la compétence innée).
- Attention aux graines : Sibyle a 40 graines par stat, pas 80. Avec 80, l'outil donnait +5 % de PV et +3 % de DEF.
- À vérifier : un Ninja (bonus compté à ×0,5).

### Test 19 — Puissance de chaque classe : liste à vérifier

**But :** vérifier que la puissance calculée par l'outil est la même que dans le jeu, pour chaque classe.

**Ce qu'il faut envoyer, pour 1 héros de la classe :**
1. une capture de l'onglet **Infos** du héros (puissance, PV, ATQ, DEF, ESQ, élément) ;
2. le **preset exporté** de ce héros, avec les bonnes graines (souvent 40, pas 80).

**Légende :** ✅ vérifiée · 🔶 règle spéciale, à vérifier en priorité · ⬜ formule standard, à vérifier une fois.

**Ce que le code du jeu dit (Adventurer.CalculateRawEvasionPower et CalculateCriticalRatePower) :**
- Daimyo : +15 % d'esquive dans la puissance.
- Samouraï et Daimyo : +15 % de chance de critique dans la puissance.
- Conquistador : chance de critique ×1,15 dans la puissance.
- Baladin et Acrobate : une partie de l'esquive compte comme chance de critique.
- Ninja et Sensei : bonus « jusqu'à subir des dégâts » comptés à ×0,5 (Ninja) ou ×0,75 (Sensei).
- Berserker et Jarl : aucune règle propre dans ce code ; leur bonus passe par la moyenne des bonus de la compétence innée (SkillData.GetAverageBuffMultiplier). ✅ L'ajustement de l'outil (ST Central) donne le bon résultat pour le Berserker (Vivy, 29/11/2026).

| Classe de base | Classe promue | État |
|---|---|---|
| Soldat | Mercenaire | ⬜ · ⬜ |
| Voleur | Aigrefin | ⬜ · ⬜ |
| Mage | Archimage | ⬜ · ⬜ |
| Barbare | Grand chef | ⬜ · ⬜ |
| Moine | Grand maître | ⬜ · ⬜ |
| Clerc | Évêque | ⬜ · ⬜ |
| Chevalier | Seigneur | ⬜ · ⬜ |
| Mousquetaire | Conquistador | ⬜ · 🔶 (crit ×1,15) |
| Druide | Archidruide | ⬜ · ⬜ |
| Forestier | Guetteur | ⬜ · ⬜ |
| Vagabond | Guidepas | ⬜ · 🔶 (esquive max 78 %) |
| Sorcelleur | Malesort | ⬜ · ⬜ |
| Samouraï | Daimyo | 🔶 (crit +15 %) · 🔶 (crit +15 %, esquive +15 %) |
| Ninja | Sensei | 🔶 (bonus ×0,5) · ✅ Sibyle (404 753 / 404 730) |
| Sorcelame | Sorceguerre | ⬜ · ✅ PartoutV2 |
| Berserker | Jarl | ✅ Vivy (47 526 / 47 532) · 🔶 Aaron : à revérifier après la v1.13.0 (compétence innée ×1,65 au lieu de ×1,5) |
| Baladin | Acrobate | 🔶 (esquive → crit) · 🔶 (esquive → crit) |
| Géomancien | Astromancien | ✅ Albin · ✅ Astromancien top 1 |
| Chevalier noir | Chevalier de la mort | ⬜ (achève sous 10 % de PV, comme le Chevalier de la mort) · ✅ R1 |
| Velite | Prétorien | ⬜ · ⬜ (G1 : capture lue, puissance pas encore comparée) |
| Chronomancien | Tisse-Sort | ✅ Denam (53 077 / 53 074, puissance ×1,10) · ✅ B1 |

**Champions :** ✅ Maladie (35 518 / 35 516). Les autres champions : ⬜ (comparez l'étoile de l'onglet Champions avec le jeu).

**Total :** 9 classes vérifiées sur 42. 9 classes ont une règle spéciale à vérifier en priorité.

### Test 20 — Affinité selon le palier de l'objet (v1.13.0)

- ✅ Le bonus d'affinité (élément ou esprit) vaut ×2 seulement si l'enchantement **et** l'objet sont au palier 14 ou plus. Sinon, il vaut ×1,5.
  - Poings en crocs de dragon (T13) + Élément Géhenne (T14) : +164 DEF (×1,5). + Esprit de bahamut (T14) : +163 DEF (×1,5).
  - Grèves de la garde vermeille (T12) + Élément Géhenne (T14) : +164 DEF (×1,5).
- ✅ Objets de Mundra (Égide, Remède) : l'élément ×1,5 est plafonné à la stat brute de l'objet (sans l'esprit). L'outil trouve 723 / 386 de DEF, le jeu 724 / 387 (arrondi).
- Aaron (Jarl) : DEF 4 339 dans l'outil, 4 343 dans le jeu (avant : 4 511).
- À vérifier : l'Ambroisie de Vivy (T12, affinité Feu) avec l'Élément Géhenne (T14). Avec la nouvelle règle, son bonus de PV passe de ×2 à ×1,5. Comparez les PV de Vivy dans l'outil et dans le jeu, et envoyez la fiche de l'Ambroisie.

### Test 21 — Puissance dans l'écran de quête (v1.14.0)

**Ce que l'outil fait :** la colonne « Puissance » du simulateur suit le jeu (QuestSetupPartyControl.CalculateValuesForCharacter → Character.CalculatePower(ModifiersInfo, QuestData)).
- ATQ × multiplicateur d'ATQ × (1 + bonus d'attaque aléatoire / 2), DEF × multiplicateur, PV (+ bonus) × multiplicateur, crit +, dégâts crit +, esquive +.
- Les modificateurs viennent de toute l'équipe : chef et chant d'aura du champion, boosts, mini-boss.
- Un effet à durée limitée (chef de Rudo, 6 tours au rang 4) compte × durée / (durée + 5) (Quest.GetModifiersForPowerCalculation).

**Vérifié le 01/12/2026 (Jungle antique, Rudo rang 4/5 + Aura de tempêtes) :**
- PassePartout : 404 597 dans l'outil, 404 558 dans le jeu.
- B1 : 288 885 dans l'outil, 288 877 dans le jeu.
- Rudo (champion) : 40 028 dans l'outil, 40 022 dans le jeu (avant : 41 240).

**À vérifier :**
1. 🔶 Aaron (Jarl) dans la même équipe : le jeu affiche 76 337.
2. Méga boost d'ATQ (01/12/2026, Rudo + PartoutV2 + PassePartout + R1) :
   - ✅ Rudo 63 956 / 63 947 ; PassePartout 1 062 535 / 1 062 373 ; R1 542 551 / 542 846 (outil / jeu).
   - 🔶 PartoutV2 : 1 177 605 dans l'outil (v1.14.2, crit non plafonné), 1 251 949 dans le jeu (−5,9 %). Son crit dépasse 100 % dans la quête (72 + 30 + 27 %).
   - À faire : la puissance de PartoutV2 dans la quête SANS boost (l'outil prévoit 515 773).
3. Ashley + PassePartout + B1 + Aaron, sans boost (02/12/2026, v1.14.3) :
   - ✅ PassePartout 329 663 / 329 661 ; B1 241 845 / 241 845 ; Aaron 83 320 / 83 192 ; Ashley 71 240 / 71 232 (outil / jeu).
   - Notes : jeu Ashley S, les 3 héros A ; outil Ashley A (21 %), les 3 héros A. Écart de note faible (le jeu fait 50 combats).
   - ✅ Puissance d'Ashley hors quête (fiche du champion) : 63 140 dans l'outil, 63 132 dans le jeu (02/12/2026).
   - ✅ Puissance de Donovan (fiche du champion, v1.15.2) : 42 479 dans l'outil, 42 478 dans le jeu (02/12/2026). Bonus du chef limités aux classes visées.
   - ✅ Puissance d'Argon (fiche du champion) : 66 980 dans l'outil, 66 969 dans le jeu (02/12/2026).
   - ✅ Les 11 champions (sauvegarde du 02/12/2026, v1.15.2, rang 11, graines 80/80/80) : écart de puissance entre 0,00 % et +0,02 %.
   - 🔶 Sia (Cyberdragon X commun + esprit de Tarasque) : stats calculées un peu hautes (PV 765 / 758, ATK 12 130 / 12 095, DEF 14 872 / 14 807). Les autres champions sont à ±1 point.

### Test 22 — Import TitansDB (v1.17.0, 02/12/2026)

**Format lu :** « Hero data Export » de titansdb.com (22 héros). Le drapeau Oui/Non de chaque objet est le starforge : vérifié par les stats (écart total 222 % sans, 64 % avec). Les graines sont dans l'ordre PV, ATQ, DEF (vérifié sur R1 et PassePartout). L'export ne donne pas la transcendance.

**Résultat (outil / stats de TitansDB) :** 15 héros à moins de 1 % sur PV, ATQ et DEF.

**Écarts restants :**
1. Aaron, R1 : TitansDB donne moins de PV et de DEF que le jeu. L'outil suit le jeu (captures vérifiées). Les stats de TitansDB ne sont donc pas toujours celles du jeu.
2. Denam, Paola : TitansDB compte 5 d'élément de moins que l'outil. Pour Denam, l'outil suivait le jeu (105).
3. ✅ Logan : corrigé en v1.17.1. L'écart venait de l'Anneau de Midas. Son effet de relique « Tragédie de Midas » donne +50 % de bonus aux objets des coffres de la cité d'or, l'anneau compris. Le jeu affiche 1 409 ATQ et 128 PV (capture du 02/12/2026). Logan : ATQ 22 518 / 22 525, PV 547 / 547.
   - Note : sur la page Heroes, TitansDB ajoute les bonus des compétences aux stats des objets (Maintenance +10 % sur tous les objets de Paola et Beowulf).
4. 🔶 Paola : ATQ +12,5 %, esquive 5 % contre 3 %. À vérifier avec une capture.
5. 🔶 Beowulf, Joppo : PV +3 %. Albin : ATQ +2 %. À vérifier avec une capture.

### Test 23 — Anneau de Midas contre Marée sereine (v1.17.10, 02/12/2026)

Natalya (Sorcelame niv. 39, compétences Chausse-trappes, Maître-archer, Filet antimagie, Attaque puissante, rang 3). Mêmes objets, seul l'anneau change. Cloche en platine (coffre de la cité d'or) + Élément Platine.

| | Jeu | Outil (qualité normale, sans graines) |
|---|---|---|
| Midas : puissance / ATQ / PV | 48 235 / 37 752 / 637 | 47 002 / 37 076 / 593 |
| Marée : puissance / ATQ / PV | 39 277 / 30 118 / 366 | 38 028 / 29 443 / 324 |
| Rapport ATQ Midas / Marée | 1,2535 | 1,259 |

✅ L'effet de Midas (+50 % sur l'anneau et la Cloche, ajouté au +20 % de l'innée) est juste. L'écart absolu (≈ 2-3 %, DEF 1 771 contre 1 938) vient des qualités et des graines non connues.

### Test 24 — Tour et Tombe des Titans (v1.19.0, 02/12/2026)

À vérifier dans le jeu :
1. 🔶 Tombe : malédiction = stat × (1 + % de la courbe). Courbes du jeu (`tomb_curse_*_percentage`), linéaires entre les points et prolongées après le dernier point (hypothèse : `isClamped = False`). Exemple Tombe de la Terreur, profondeur 20 : PV +200 %, DEF +30 %, ATQ +60 % → PV 1 500 000, dégâts 480, DEF cible 16 640. Comparer avec le bulle d'aide « Malédiction de la Tombe » du jeu.
2. 🔶 Arrondi des stats maudites (tronqué dans l'outil).
3. 🔶 La malédiction touche aussi les dégâts de zone (l'outil : oui, même % que l'ATQ).
4. 🔶 Les modificateurs aléatoires de la Tombe (Puissant, Blindé, Embusqué…) ne sont pas encore simulés.

### Test 25 — Comparaison avec les builds « HyperMax » de TitansDB (v1.23.0, 02/12/2026)

21 classes promues, niveau 50 (captures TitansDB). L'outil fait aussi bien ou mieux sur 18 classes. À vérifier dans le jeu :
1. 🔶 **Grand maître, critique des anneaux.** TitansDB affiche 99 % de critique avec 2 Baisers de Ronce. L'outil calcule 87 % avec les mêmes objets et compétences. TitansDB semble appliquer le bonus de la compétence innée (« +125 % de stats avec un anneau ») au critique des anneaux. Le code du jeu (`GetCriticalForItem`) ne l'applique que si la compétence a `affectSecStat`, et la compétence du Grand maître ne l'a pas. **Test :** un Grand maître avec 1 ou 2 anneaux à critique ; noter le critique de l'onglet Info.
2. 🔶 **Seigneur : puissance ×1,05** (constante du jeu `adventurer_lord_innate_power_mult` = 0,05). TitansDB l'applique aussi. **Test :** la puissance d'un Seigneur dans le jeu, comparée à l'outil.
3. 🔶 **Objets à deux armes** (ex. Pinces de Crabroyeur = Hache + Masse) : proposés aux classes qui acceptent l'un de ces types (code du jeu : `multiType`). Les compétences « Maître de la hache / masse… » comptent aussi ces objets (hypothèse).
4. 🔶 **Écart de 0,3 % sur le Daimyo et l'Évêque** : mêmes objets, enchantements et compétences que TitansDB, mais l'ATQ de TitansDB est 0,3 % plus haute (Daimyo : 169 631 contre 169 142). Cause inconnue.
5. 🔶 **Festoyeurs des Ténèbres** (deux armes, type Épée seulement, coffre de la Tombe) : l'outil les met sur le Daimyo, le Sensei et le Conquistador (Daimyo niv. 50 : 1 332 271 contre 1 208 321 chez TitansDB). TitansDB ne les utilise pas. **Test :** vérifier dans le jeu que le Daimyo peut les équiper.
6. ✅ **Nouveaux objets absents du Google Sheet** : depuis la v1.24.0, l'outil les ajoute depuis les fichiers du jeu, le jour de leur sortie. Les 17 objets sortis au 03/12/2026 sont confirmés sur playshoptitans.com (Plans → Récent). 🔶 La source (pack / coffre / fabrication) vient du champ `excl` du jeu ; pour 8 des 54 objets récents déjà dans le Sheet, le Sheet classe autrement.

## Lecture des captures (import)

| # | Test | Quoi envoyer |
|---|---|---|
| 14 | Jeu en **anglais** | 1 capture de l'onglet Info et 1 de l'onglet Abilities, jeu réglé en anglais |
| 15 | Qualité **Impeccable** (bleu) et **Épique** (violet) | 1 capture d'un héros avec ces qualités. Dites quelle qualité a chaque objet |
| 16 | Objet de **feu** ou de **glace** lu avec une fausse qualité | Corrigé en 1.5.7 (Couronne pyroclastique, Kiku-Ichimonji). Envoyez une capture si le problème revient |
| 17 | **Esprits** presque identiques | Connu : l'Esprit de lion sur l'idole de PartoutV2 est lu « Bélier ». Si un esprit est mal lu : la capture et le bon esprit |
| 18b | **Traductions** : textes anglais restants dans la version française | Signalez la phrase et l'endroit (capture). Contrôle automatique fait le 27/11/2026 sur tous les effets |
| 18 | **Page publiée** en ligne | Ouvrez la page publiée, cliquez sur « Créer depuis des captures », et dites si un message d'erreur apparaît |

---

## Déjà vérifié dans le jeu

| Règle | Héros de test |
|---|---|
| Formule de puissance (ST Central) | Astromancien top 1, Sorceguerre PartoutV2 |
| Stats de base (fichiers du jeu, niveau 40) | Sorceguerre sans objets |
| Élément intégré : le Sheet ajoute déjà l'élément aux stats de base (106 stats) | Fichiers du jeu |
| Élément intégré et affinité T14+ : stats ×2 | 6 fiches d'objets de PartoutV2 |
| Affinité et intégré en dessous de T14 : ×1,5 | Racine de Mornefleche, Décret de Mundra (Albin) |
| Sorceguerre : ×1,5 sur tout le bonus des objets à élément intégré | PartoutV2 |
| Limite élément + esprit : 2 × la stat de base, sans la qualité | Sabots du père Fouettard, Couronne pyroclastique, Kiku-Ichimonji |
| Objet à esprit intégré + élément : élément ×1,5, élément + esprit ≤ stat de la fiche | Crâne de Mundra + Oubli (1 seul objet) |
| Esprit né de la tombe : +20 % ajouté aux autres bonus d'objet (ATQ) | Sabots de PassePartout |
| « Dieu de la guerre ancien » : +250 % sur l'arme seulement | Kiku-Ichimonji de PassePartout |
| Capuchon de réflexion : 50 % de l'XP en ATQ, sans le bonus de guilde | PartoutV2 |
| Tisse-Sort : +15 % de puissance | Tisse-Sort B1 |
| Requin et Mundra : comptés pour moitié dans la puissance | Albin, avec et sans Requin |
| Carte de collection : niveau 1, 2 et 3 (×1,05, ×1,10, ×1,25) | Albin (niveau 2), PartoutV2 (niveau 1) |
| Graines : +4 ATQ par graine | PassePartout (12 graines) |
| Stats de base au niveau 39 | Albin |
| Affinité T12 : valeur d'élément +10, stats ×1,5 (stats ×2 seulement dès T14) | R1, fiche de Ténèbres millénaires (Abysse T12) |
| Chevalier de la mort : +10 % de puissance (achève sous 10 % de PV) | R1 |
| Idole : effet de l'esprit doublé, stats de l'esprit non doublées | PartoutV2 + Idole primitive + Esprit de lion |
| Dinosaure : 1/5 de son effet dans la puissance | PartoutV2 (idole), Berserker Samson |
| Carquois + arc : +30 % de bonus d'objet sur l'arc, ajouté aux autres bonus | Agatha (Baladin), Grand Monarque |
| Carquois sans arc, arbalète ou fusil : aucune stat, aucune valeur d'élément | Agatha (Baladin) avec un instrument |
| Esprit né de la tombe : 133 DEF, 40 PV, +20 % sur toute la stat de l'objet | R1, Manteau royal de Sia |
| Esprit de Kirin : seulement ses stats, aucun bonus d'attaque dans la puissance | Albin, Chapeau de tacticien |
