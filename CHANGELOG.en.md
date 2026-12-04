# Changelog — ST Hero Calculator

## v1.27.19 — 2026-12-04

- Fix for the freeze of « Best champion gear » in « Barrier breaker » mode: each icon copied the full icon image. The result table went over the maximum text size (about 540 MB) and never showed. The icons now use one shared image. All the pages of the tool are also lighter and faster.
- Champions, « Best champion gear »: the calculation runs one champion at a time. The progress shows (e.g. « 3/11 · Sia »). An error on one champion no longer stops the calculation: the tool shows the other results and names the champion with the error. The button is disabled during the calculation.

## v1.27.18 — 2026-12-04

- Champions, « Best champion gear »: the calculation is about 50 times faster (3 s instead of 50 s to 3 min). The page no longer seems frozen in « Barrier breaker » mode. The tool removes useless combinations before the calculation. The results do not change.

## v1.27.17 — 2026-12-03

- Tool icon (the game's hero crest) in the browser tab and in front of the « ST Hero Calculator » title.

## v1.27.16 — 2026-12-03

- Versatile roster: game icons in front of the other settings (merchant level, slots, quests, difficulty, Golden City, Titan Tower, Tomb, priority, quest booster, my heroes).

## v1.27.15 — 2026-12-03

- Team & quests, « Theoretical team » and « Versatile roster »: game icons in front of the settings (level, classes, enchantment tier, seeds, transcendence, chest items, starforge, each class only once).

## v1.27.14 — 2026-12-03

- Champions, « Best champion gear »: each value of the table has its icon (power, champion element, HP, ATK, DEF). HP, ATK and DEF are on 3 lines.

## v1.27.13 — 2026-12-03

- Champions, « Best champion gear »: game icons on the 3 goals (power, element, clock), on the table columns (power, element, HP, ATK, DEF) and quality chosen with icons, like in the Team tab.

## v1.27.12 — 2026-12-03

- Champions: game icons in front of « Rank » (champion story book), « Reinforcements » (champion token) and « Level » (level badge).

## v1.27.11 — 2026-12-03

- Settings, « Hero base stats »: game icons in front of ATK, DEF and HP.

## v1.27.10 — 2026-12-03

- Manual mode: the « Crit » and « Threat » boxes have their game icon, like the other stats.

## v1.27.9 — 2026-12-03

- Manual mode: game icons in front of the « Transcendence » (3 blue stars) and « Starforge » choices of each item. The « Item transcendence » setting also has its icon.

## v1.27.8 — 2026-12-03

- Hero, « All stats »: each stat has its game icon (power, threat, ATK, DEF, HP, crit, evasion).

## v1.27.7 — 2026-12-03

- Start: a « Loading the tool… » animation shows while the page gets ready.

## v1.27.6 — 2026-12-03

- Display fix at start: the page was visible while the online clock was read, with « %%icon%% » texts not replaced yet. It now shows once ready.

## v1.27.5 — 2026-12-03

- Hero, « My heroes (presets) »: above the list, the icon of each saved class (base or promoted) with its number of presets.

## v1.27.4 — 2026-12-03

- « Drake Queen » flash quest (Lunar New Year event) disabled for now: it no longer shows in the quest choice, the calendar or the roster.

## v1.27.3 — 2026-12-03

- « Bouffe-tout » flash quest removed: it came from the « Ghost SOS » event, which does not come back. It no longer shows in the quest choice, the calendar or the roster.

## v1.27.2 — 2026-12-03

- Versatile roster, saving in « My heroes »: the roster takes slots 1, 2, 3… and overwrites the presets there. A note says so below the button. If custom presets would be erased, the 1st click lists them as a warning, and the 2nd click confirms.

## v1.27.1 — 2026-12-03

- Versatile roster: the « Save this roster in « My heroes » » button is now right below the « Heroes to recruit » list.

## v1.27.0 — 2026-12-03

- Versatile roster: new button « Save this roster in « My heroes » (Hero tab) ». It saves the roster theoretical heroes as presets, named « Team 1.1 · Chieftain », « Team 1.2 · … » (team, then place in the team). Your presets already used are not copied.
- A new transfer replaces the presets of the previous transfer, then fills the empty slots. Your other presets are never erased. Beyond 41 presets, the tool tells how many heroes have no slot.

## v1.26.8 — 2026-12-03

- Team & quests: only one quest booster at a time, as in the game. Choosing a lantern removes the ATK booster, and the other way round.

## v1.26.7 — 2026-12-03

- Versatile roster: Golden City quests show their difficulty T1 to T13, without « Normal » (this word does not exist for the Golden City in the game).

## v1.26.6 — 2026-12-03

- Theoretical team and versatile roster: new « Starforged items (+25% base stats) » box. Before, their builds never had starforge. Saved heroes (presets) keep the starforge set in manual mode, as before.

## v1.26.5 — 2026-12-03

- Versatile roster: it now has its own build settings (level, promoted / base / both classes, quality, enchantment tier, seeds, transcendence, chest and pack items). Before, it used the theoretical team ones. Base classes do not go above level 50.

## v1.26.4 — 2026-12-03

- Versatile roster: the heroes of each team are numbered, with the quests where they are used (e.g. « quests with 5 slots »). The champion takes one slot: in a quest with P slots, the team sends its champion + its first P − 1 heroes.
- Versatile roster, table by quest: each cell shows the team champion for this quest; on hover, the champion and the heroes sent.

## v1.26.3 — 2026-12-03

- Versatile roster: the Golden City can count its 13 difficulties (normal and boss, box checked by default).
- Versatile roster: the Titan Tower can be added (the 30 floors of the chosen tier, from Alpha to Terror; boss floors with a random element barrier), and the Tomb at the chosen depth.

## v1.26.2 — 2026-12-03

- Versatile roster: new « Quest booster » setting (ATK Booster, Super or Mega). It applies to every quest and every team of the computation, as in the game.

## v1.26.1 — 2026-12-03

- Versatile roster: new « Priority » setting. « Hardest quests first » weights each quest by the monster strength (square root of HP × damage): teams aim first at late-game quests (e.g. Bling King, Apostate Effigy).
- Versatile roster: the tool lists the quests that no team wins, with a tip.

## v1.26.0 — 2026-12-03

- Team & quests: new « Versatile roster (merchant level) ». Enter your merchant level: the tool reads the number of hero slots from the game (e.g. lv 50 = 16, lv 100 = 32) and suggests the heroes to recruit.
- It builds teams one after another, to succeed in as many quests as possible and run the same quest several times in parallel: team 1 gets the best champion for each quest, team 2 the second one, etc. (a champion does only one quest at a time).
- Quests: chosen areas, all areas, or all areas + flash quests, at the chosen difficulty (normal and boss). Heroes: your presets first (once each), then the theoretical builds (a class can come back several times). Champions: the ones set in the Champions tab.
- Result: heroes to recruit, teams, and the win rate of each team for each quest.
- precalcul.bat also computes the theoretical team builds with their default settings (level 50): the theoretical search and the roster start at once.

## v1.25.2 — 2026-12-03

- Best theoretical team: at each step, the search keeps the best-ranked partial teams AND the ones that remove the most monster HP. Before, a partial team of tanks (which survives) could push out a team of heavy hitters, faster once complete.

## v1.25.1 — 2026-12-03

- Team & quests, result: ATK, DEF, HP, crit and evasion show the value in the quest, with the champion bonuses (leader and aurasong), the quest booster and the miniboss. In ( ): the value without these bonuses. The fight already used these bonuses; only the display changes.

## v1.25.0 — 2026-12-03

- Tomb of Titans (basement): new quest boosters « Blessed Lantern » (−30%), « Super Blessed Lantern » (−50%) and « Mega Blessed Lantern » (−90%). They weaken the Tomb curse (boss HP, DEF and ATK), as in the game: % = round(curse × (1 − reduction), 2 decimals). They show only for the Tomb.

## v1.24.1 — 2026-12-03

- Recent items: today's date now comes from an online clock (Cloudflare, then timeapi.io), in UTC. Changing the computer clock no longer shows upcoming items. Offline, the tool uses the page build date. precalcul.bat does the same and shows the date it uses.

## v1.24.0 — 2026-12-03

- Recent items missing from the Google Sheet: the tool now adds them itself, with their stats read from the game files (v26.12.0). The Sheet was filled with game v26.11.0.
- 17 items are already out and confirmed on the official site (Blueprints → Recent), e.g. Ivory Arsenal, Lesser Abaddon, Pearlescent Armor and the « Underworld Presence » aurasong.
- Upcoming items (e.g. Ratatouille on 04/12, Pearlescent Rifle on 25/12) appear by themselves on their release day, from the computer date. When the Sheet adds them, the tool keeps the Sheet ones.
- Manual mode: these items show « new (game files) ».
- The data changes: run precalcul.bat again. Each new release also changes the data; without a new precompute, the page computes the builds again.

## v1.23.0 — 2026-12-02

- Comparison with the 21 TitansDB « HyperMax » builds (level 50). Four fixes:
- Dual wield items (20 items, e.g. Crushtacean Pincers, Feasters of Unlight): no class got them. They now go in the weapon slot of the classes that accept one of their types (Axe, Mace, Sword, Dagger), as in the game. Manual mode included.
- Lord: its innate skill gives +5% power (game constant), like the Death Knight (+10%).
- Best build search: new « attack only » start. Without it, the search drifted to a defense build. Mercenary lv 50: 750,221 → 794,767; Sensei lv 50: 1,480,473 → 1,505,340.
- Search: final step that changes one skill and the enchantments of the same items together (Death Knight lv 50: 1,118,739 → 1,119,983). The computation takes about 20% more time.
- The formula changes (f21): run precalcul.bat again to update the precomputed builds.

## v1.22.3 — 2026-12-02

- precalcul.bat: fixed a hang. After the « builds 168 » line, the computation did not close (one computing core stayed open). So step 2/2 (building the pages and precomp.js) never started. The computation now closes by itself.

## v1.22.2 — 2026-12-02

- precalcul.bat: the version display is fixed. It mixed the game version used by the Google Sheet (v26.11.0) with the game version. It now shows 3 separate lines: the precompute version, the Google Sheet version (with the game version used to fill it) and the game files version (v26.12.0).

## v1.22.1 — 2026-12-02

- Best build search about 2 times faster, with the same results (checked on 12 classes and settings): the skill eligibility rules are kept in memory, and « dominated » spirits (stats, threat and effects all lower than another spirit on the same item) are no longer tried. The page and the precompute (precalcul.bat) benefit from it. Builds already precomputed in v1.22.0 stay valid.

## v1.22.0 — 2026-12-02

- Parallel computing: the page now spreads the best build search over several processor cores (Web Workers, up to 8, one core stays free). The result is the same as before, in less time on a PC with several cores.
- The computing core is in a separate source file (tools/src/core.js): same code for the page, its Web Workers and the precompute.
- Precompute with Node.js: precalcul.bat no longer uses a browser or Playwright. It runs tools/precompute.js on all cores (minus 1), with about 50 MB of memory per core. It needs Node.js (nodejs.org) and Python (to build the pages).
- Best build: the « all attack » search is also done with the greedy skill choice, then the swaps. Example, level 100 Daimyo: 1,712,185 (instead of 1,682,340 in v1.21.2). Precomputed and stored builds are computed again.

## v1.21.2 — 2026-12-02

- Best build: after choosing the skills one by one, the tool also tries to swap each skill with each other one. Example, level 39 Daimyo (legendary, transcendence 1, seeds 80): Power Attack instead of Perfect Form, 574,823 instead of 550,744 (+4.4%). Precomputed and stored builds are computed again.

## v1.21.1 — 2026-12-02

- Page settings: the copy now takes the whole page, with manual mode (items, qualities, elements, spirits, transcendence and starforge per item, skills) and the game values.
- Paste settings: the tool reads the clipboard and applies at once. If the browser refuses, a box opens: a Ctrl+V in the box applies the settings directly, with no second click.

## v1.21.0 — 2026-12-02

- Hero tab: new « Copy settings » and « Paste settings » buttons, at the bottom of the left column. They copy to the clipboard, then paste back, the page settings: class, goal, level, quality, transcendence, starforge, enchantment tier, seeds, card, bonuses and sources. If the browser refuses clipboard access, a text box opens to copy or paste by hand.

## v1.20.0 — 2026-12-02

- The precomputed best builds are now in a separate file, precomp.js, to keep next to index.html. If it is missing, the tool computes the builds on the device. The pages are lighter (about 90 KB less each).
- New Windows script precalcul.bat (not published on GitHub): it computes all builds again with several browsers in parallel (default: number of cores − 1), then creates precomp.js. It installs Playwright if needed and resumes where it stopped.

## v1.19.2 — 2026-12-02

- Best gear: the search also starts from an « all attack » build (ATK and crit) and an « all defense » build. Before, it sometimes got stuck on a defense build. Example, level 100 Daimyo: 1,712,185 (attack, crit, Marksman) instead of 1,068,647 (defense). Precomputed and stored builds are computed again.

## v1.19.1 — 2026-12-02

- Gold Golem flash quest (Gilded Tomb): new icon, the game's golden pyramid (before: an ice cave).

## v1.19.0 — 2026-12-02

- Team & quests: added the Tower of Titans (game data, 185 fights). Its 6 tiers (Alpha, Beta, Gamma, Delta, Epsilon, Terror) replace the difficulties, with a floor choice (1 to 30, with the bosses and the titan).
- Tomb of Titans (tower basements): open for the Epsilon and Terror tiers, like in the game. A « Depth » field applies the Tomb curse to the boss (more HP, DEF and ATK, game curves). The Terror Tomb has a barrier of a random element: all 6 elements can be chosen.

## v1.18.1 — 2026-12-02

- Elemental barrier: the list is replaced. If the quest has only one possible element, the tool shows it as text with its icon. Only the Extreme area quests (14 quests) have 3 possible elements: the game draws one, and you choose it with 3 icon buttons.
- Fix: the barrier choice went back to the first element at each setting change. It is now kept.

## v1.18.0 — 2026-12-02

- Team & quests tab: new « Quest » card at the top right, above the flash quest calendar. Areas are icons side by side, then the Normal / Boss choice, then the flash quest icons, then the 4 difficulties as buttons. The mini-boss and the elemental barrier are below the difficulties. The chosen quest name is in the card title. The left column now starts with the champion.

## v1.17.11 — 2026-12-02

- Best gear: the search now tries the Ring (or Amulet) of Midas together with the Lost City of Gold items. Before, it missed this pair, because one change at a time does not improve it (e.g. level 39 Spellblade, legendary without transcendence: Platinum Bell + Ring of Midas 502,367 instead of 497,081). Precomputed and stored builds are computed again.

## v1.17.10 — 2026-12-02

- Gold element: it no longer counts for the heroes' element value (in-game test on 2026-12-02: it is only for the King champion). The « Gold element counts for all heroes » box is removed. « All elements » classes (e.g. Spellknight) still count it. Precomputed and stored builds are computed again.

## v1.17.9 — 2026-12-02

- Manual mode: the item list shows only the items the hero can equip at his level (max tier for the level, like « Max equipment tier » in the game). An item already chosen above this tier stays in the list, with « tier too high » and a warning.

## v1.17.8 — 2026-12-02

- Manual mode: fixed the layout of an empty slot (« — No item — »). The row was shifted and the item list became too narrow. A dashed empty box now replaces the icon.

## v1.17.7 — 2026-12-02

- Heroes: the shown power, HP, ATK and DEF are now truncated, like in the game (before: rounded). Example, Olga (level 1 Cleric, no item): ATK 26.25 → 26, DEF 10.5 → 10, power 145.7 → 145, like the game. Gaps with the game also use these values.
- English version: 4 texts of the hero sheet and manual mode stayed in French. They are now translated.

## v1.17.6 — 2026-12-02

- Manual mode: new « — No item — » choice to leave a slot empty. An empty slot gives no stats, no element and no spirit.

## v1.17.5 — 2026-12-02

- Manual mode: only one relic per hero. When a slot already has a relic, the other relics are greyed out in the lists of the other slots. Relics show « relic » in the lists.

## v1.17.4 — 2026-12-02

- Best gear: only one relic per hero, like in the game. Before, the tool could suggest two relics (e.g. Lone Wolf and Ring of Midas). Precomputed and stored builds are computed again.
- Manual mode: a warning shows if the hero wears more than one relic.

## v1.17.3 — 2026-12-02

- Icons: fixed wrong item icons in the downloaded version (e.g. Avatar, Aura Reactor). The Google Sheet data kept in the browser had the icon positions of an old game version. The tool now refreshes the game images and data each time it opens, with no new download.
- This fix also enables the Ring and Amulet of Midas effect (v1.17.1) for data already downloaded.
- Screenshot import: reading still compares with the game icons (not the Fan Kit ones), to keep the same accuracy.

## v1.17.2 — 2026-12-02

- Item and class icons: the tool now uses the images of Kabam's official Fan Kit (1,667 images). The 151 icons missing from the Fan Kit stay the ones taken from the game files. Fan Kit images are sharper and fill the box better.

## v1.17.1 — 2026-12-02

- Ring of Midas and Amulet of Midas: their relic effect “Midas' Tragedy” now counts. It gives +50% (ring) or +25% (amulet) bonus to the items from the Lost City of Gold chests, the item itself included (game code). Logan's Ring of Midas: 1,409 ATK and 128 HP, like the game (before: 939 ATK and 85 HP).

## v1.17.0 — 2026-12-02

- Hero tab, presets: new “Import from TitansDB” box. Paste the titansdb.com “Hero data Export” text: the tool creates or updates one preset per hero (class, level, seeds, items, quality, element, spirit, skills, starforge and stats). Tested on 22 heroes.
- Manual mode and presets: transcendence (none, level 1 to 3) and starforge (yes or no) can be set for each item. By default, an item follows the settings on the left.
- TitansDB import: a skill renamed by the game is found from the numbers of its effect (e.g. Mana Shield = Magic Shield).

## v1.16.1 — 2026-12-02

- Header: the tool shows its two data sources. Example: “Shop Titans Data Spreadsheet (client v26.11.0 · …) + game files (v26.12.0)”.

## v1.16.0 — 2026-12-02

- Game data updated to version 26.12.0 (files read without running the game).
- Paragon Dust and Transcendence Seal flash quests: new game values (lower monster HP, damage, target defense and barrier).
- New aurasong “Underworld Presence” (+8% ATK, +2% evasion): its effect is ready for the simulator and the champion best gear. It appears in the lists when the Google Sheet adds it.
- 22 new items recognized (French names and icons), including “Lesser Abaddon” and the Christmas items. They appear in the lists when the Google Sheet adds them.
- Game code checked again: combat and power did not change. The game now computes the elemental barrier once, before the fight. The tool already does so since v1.14.1.

## v1.15.3 — 2026-12-02

- Champions tab: seed help text updated. Game version 26.12.0 is out: champions now appear in the seed list opened from the inventory. You can read each champion's seed counter there.

## v1.15.2 — 2026-12-02

- Champion power: leader skill bonuses only count for the target classes, like the game. Donovan (“Philosopher's Stone”): ATK counts (spellcaster), but not HP (fighters), evasion or crit (rogues). Donovan: 42,479 (game 42,478; before: 45,931). Only Donovan has these restrictions.

## v1.15.1 — 2026-12-02

- Champions tab: the gap with the game now shows the difference in value and 2 decimals below 1%. Example: “+11 (+0.02%)” instead of “+0.0%”.

## v1.15.0 — 2026-12-02

- Champions tab: new “Power” box in “Stats shown in the game”. The tool shows the gap between its computed power and the game power, in the table and in the champion list.
- Quest simulator: if a champion's game power is entered, the “Power” column starts from this value (like for heroes).

## v1.14.3 — 2026-12-02

- Ashley's power: +15% crit, for her guaranteed critical hit on round 1, like the Samurai and the Daimyo. In the quest (Ancient Jungle, boss): 71,240 in the tool, 71,232 in game (before: 65,608). Outside the quest: 63,140 (before: 58,376).

## v1.14.2 — 2026-12-01

- Power in the quest: crit is no longer capped at 100%, like the game (Character.CalculateRawPower). PartoutV2 with the Mega Power Booster: 1,177,605 (before: 944,923; game: 1,251,949). PassePartout, R1 and Rudo do not change.

## v1.14.1 — 2026-12-01

- Combat: “Critical Hit Chance is set to 20%” (Kiku-Ichimonji artifact) and “Evasion is set” also block quest bonuses, like the game (Character.GetBattleCriticalRate). Rudo's +50% leader crit and booster crit no longer add to these heroes. Before, the tool gave them too much damage and a too low death risk.
- Combat: the elemental barrier is computed once, with all heroes (even dead) and the full leader barrier bonus, like the game (QuestData.IsBarrierShattered). Before, a hero's death could bring the barrier back.
- Death risk and rating: counted on the 1st fight only, like the game rating. The Chronomancer / Fateweaver 2nd attempt still counts for the win.
- Combat: the champion Ashley always lands a critical hit on round 1, like the game.

## v1.14.0 — 2026-12-01

- Quest simulator: the “Power” column shows the power in the quest, like the game quest screen. It counts the champion leader skill and aurasong, boosts and the miniboss. The power outside the quest is shown below. Verified with Rudo: PassePartout 404,597 (game 404,558), B1 288,885 (game 288,877).
- Champion power: a time-limited effect (Rudo's leader skill) counts for duration / (duration + 5), like the game. Rudo: 40,028 (game 40,022; before: 41,240).
- Combat: the time-limited effect of Rudo's leader skill (crit, barrier bonus) ends at the end of the given round, like the game. Before, it lasted the whole quest.

## v1.13.2 — 2026-11-29

- Chronomancer power: +10% for its innate skill (2nd quest attempt), like the game (constant adventurer_chronomancer_innate_power_mult = 0.1). Verified on Denam: 53,077 in the tool, 53,074 in game (before: 48,252, −9.1%). The Chronomancer precomputed best builds are recomputed; builds stored in your browser will be recomputed once.

## v1.13.1 — 2026-11-29

- Screenshot import (heroes): better element reading. Elements with the same shape but a different colour (e.g. grey Tornado Element and green Gaia Element) are no longer mixed up: the tool now also compares the icon colour. Example: Denam (Chronomancer), 2 items read as Tornado instead of Gaia and Tornado. The other tested screenshots give the same result as before.

## v1.13.0 — 2026-11-29

- Enchantment affinity: the ×2 bonus (affinity element or spirit) applies only if the enchantment and the item are both tier 14 or higher. Otherwise the bonus is ×1.5. Verified on Dragonfang Fists (T13) and Vermilion Guard Greaves (T12): Aaron's DEF goes from 4,511 to 4,339 (game: 4,343).
- Berserker and Jarl power: the innate skill bonus now follows its real HP thresholds (SkillData.GetAverageBuffMultiplier). The Beast Unleashed (Jarl, 80 / 55 / 30%) counts ×1.65 instead of ×1.5: +82.5% ATK and +16.5% evasion in power. The Berserker (75 / 50 / 25%) does not change.
- All precomputed best builds are recomputed. Builds stored in your browser will be recomputed once.

## v1.12.0 — 2026-11-28

- Team and quests tab: simulation results are now saved in the browser (Simulate, Best team, Best champion, Best team + champion, Theoretical team). If you run again with exactly the same data (quest, booster, heroes, champion, settings, tool version), the result is loaded without recomputing, with the note “Already simulated”. If any data changes, the tool recomputes. The “Recompute” link forces a new computation. The tool keeps the last 150 results.
- Hero builds were already saved (Hero tab and theoretical team). The simulation cache is not included in “Export all”.

## v1.11.0 — 2026-11-28

- Team and quests tab: new “Theoretical team (heroes you do not own)” block. You set the level, the classes (promoted or base), item quality, max enchantment tier, seeds, transcendence and chest or pack items. The tool creates the best build of each class (like the Hero tab), then looks for the best combination of classes and champion for the chosen quest. The table shows the top 10 teams, and the details of the 1st one show in “Result”.
- The first build computation takes about 2 minutes for 21 classes; builds are then stored and later runs take a few seconds.

## v1.10.1 — 2026-11-28

- Flash quest calendar: the time setting is now folded under a line “Time setting · start at 16:00 your time”. Click this line to open or close it. It stays open until a time has been set.

## v1.10.0 — 2026-11-28

- Team and quests tab: new “Best team + champion” button. It tests every champion with every combination of your presets, then simulates the top 10 again with more fights. The table shows the champion and the heroes of each team. The best team is then placed in the calculator (champion and heroes), and the simulation runs again.

## v1.9.9 — 2026-11-28

- Team and quests tab, “Best champion” button: it now works with no hero chosen. The tool first picks the best team from your presets (with the displayed champion, or your first configured champion), then ranks the champions for this team and selects the best one.

## v1.9.8 — 2026-11-28

- Team and quests tab, “Best champion” button: the top-ranked champion is now selected in the calculator, and the simulation runs again with it, like “Best team”. The ranking stays on screen.

## v1.9.7 — 2026-11-28

- Team and quests tab, hero slots: the class icon shows in front of each chosen preset, with its stats (HP, ATK, DEF, evasion, element) below. The tool shows the game values saved in the preset; without them, it shows the computed values.

## v1.9.6 — 2026-11-28

- Champion summary (Champions tab and Team and quests tab): each icon stays next to its value when the line wraps (before, the DEF icon could stay alone at the end of a line). Skill and aurasong effects are no longer cut in the middle (e.g. “+5 HP/round”).

## v1.9.5 — 2026-11-28

- Team and quests tab: the “Quest booster” menu becomes 3 buttons with the game icon (Power Booster, Super Power Booster, Mega Power Booster), like item quality. A 2nd click on the active button removes the booster. Name and effect show on hover.

## v1.9.4 — 2026-11-28

- Team and quests tab: game icons added. The “Best teams” and “Best champions” tables show each hero's class icon and the champion icon (new Champion column). The Heroes, Win, Rounds, Monster HP removed and Death risk columns have their icon, like the result cards (with the element barrier icon).

## v1.9.3 — 2026-11-28

- Flash quest calendar: the displayed start time now follows daylight saving time. Before, the hour list always used winter time; in summer it would have shown 1 hour less. Calendar dates and timers were already correct.

## v1.9.2 — 2026-11-28

- Flash quest calendar: the start time now shows only in your local time, with your time zone name (example: “Europe/Paris, UTC+1”). The confusing UTC time in brackets is no longer shown.

## v1.9.1 — 2026-11-28

- Flash quest calendar: simpler time setting. Enter the time left shown on the timer of the current flash quest (hours and minutes), then click “Set”: the tool finds the start time by itself. The hour list now shows your local time first, with UTC in brackets.

## v1.9.0 — 2026-11-28

- Ninja and Sensei power: new formula, taken from the game code (Character.CalculateRawEvasionPower and CalculateCriticalRatePower). The “until damaged” innate skill bonuses count ×0.5 for the Ninja and ×0.75 for the Sensei. Example Sibyle (Sensei): the tool computes 404,753, the game shows 404,730 (before: 455,145, +12%).
- Ninja and Sensei displayed evasion: it now includes the innate evasion bonus, like the game Info tab (Sibyle: 74%).
- The precomputed best builds of Ninjas and Senseis are recomputed with the new formula. Builds stored in your browser will be recomputed once.

## v1.8.5 — 2026-11-28

- Team and quests tab, result table: new Power column (saved game power, otherwise computed power with “≈” in front). Each column now has the game icon: power, ATK, DEF, HP, crit, evasion, threat, damage and death risk.

## v1.8.4 — 2026-11-28

- Team and quests tab: the power of each chosen hero shows next to its preset, with the total team power. The tool shows the game power saved in the preset; without it, it shows the computed power, with “≈” in front.

## v1.8.3 — 2026-11-28

- Screenshot import (heroes): the tool now finds the sheet when the evasion reading gets the “%” sign wrong (example: “48%” read as “489,”). The evasion is then marked in orange, to check.

## v1.8.2 — 2026-11-28

- Champions: power (star) now shows in the champion list, in the champion sheet and in the summary of the Team and quests tab. It counts the leader skill and the aurasong, like the game (Malady: 35,518 vs 35,516 in game).

## v1.8.1 — 2026-11-28

- Best champion gear, Barrier breaker mode: the tool now shows a variant with a little less element (at most −10) but more power. An “all elements” affinity (Cyberdragon X, Aura of Inspiration) gives only half the element bonus (+5 instead of +10, game constant affinity_all_bonus_mult = 0.5), but better stats.
- The fast ranking now counts spirit effects (+% DEF, +% crit, threat). The result is more accurate: Argon goes from 105,137 to 114,199 power in Power mode.

## v1.8.0 — 2026-11-28

- Champions tab: new “Best champion gear” calculator. For each champion, the tool looks for the best familiar and the best aurasong, with their element and spirit, for 3 goals: Power (default), Barrier breaker (highest element) or Fast (aurasong that cuts quest time the most). You choose the item quality and the max enchantment tier. The “Apply” button saves the gear in the champion sheet.
- Champion power: the tool computes power like the game, with the leader skill and the aurasong (Malady: 35,518 vs 35,516 in game).
- Aurasong and leader skill effects now show quest time, rest and XP (example: A.U.R.A. Assistant, −5% quest time).

## v1.7.11 — 2026-11-28

- Champions tab: seed help text fixed. Game version 26.12.0 is not out yet: it is only announced. With it, champions will appear in the seed list opened from the inventory. Until then, the “Find the seeds from the game stats” button is the only way to know their seeds.

## v1.7.10 — 2026-11-28

- Champions tab: seed help text updated. Since game version 26.12.0, champions appear in the seed list opened from the inventory (game bug fix). The seed counter of a champion is visible there.

## v1.7.9 — 2026-11-28

- Champions tab: new “Find the seeds from the game stats” button. The game does not show the seeds of a champion. The tool deduces them from the game HP, ATK and DEF, then fills the 3 fields. Example: Malady has 80 ATK, 65 DEF and 74 HP seeds.

## v1.7.8 — 2026-11-28

- Champions tab: new “Export all” and “Import” buttons. Export creates a backup file with all champions, hero presets and settings. Import replaces the browser data with the file data, then reloads the page (it also accepts old preset files).
- Heroes tab: the preset “Import” button also accepts this full backup file.

## v1.7.7 — 2026-11-28

- Champions: leader skill level fixed. The game does not cap this level at 3 without a titan soul (Hero.GetCurrentActiveSkillUid): it is 1 + the number of unlocked skill upgrades. At rank 11 a champion has skill 4/5 (gold icon), even without a titan soul. The simulator now uses the correct values (Rudo example: +50% crit instead of +40%).

## v1.7.6 — 2026-11-28

- Champions: the orange message “The simulator uses the game stats” no longer shows when the gap is green (under 1%).

## v1.7.5 — 2026-11-28

- Champions: exact computation. The tool uses the exact game level curve (CharacterData.ScaleStatToLevel: +1%, 2%, 3%, 4% per level up to level 40, then linear) with the game fixed-point numbers (0.01 is 0.0099945). Rank upgrades are no longer rounded, and the stats of each item are rounded to a whole number.
- Argon: 2,053 HP, 7,438 ATK, 15,573 DEF, element 135, exactly as in game (before: 7,440 ATK and 15,575 DEF).

## v1.7.4 — 2026-11-28

- Champions: champion collection card added (common +5%, rare +10%, mythic +25%, as for heroes).
- Checked on Argon (rank 11 +20, level 50, titan, 80 seeds of each, epic Avatar + Light Element, epic Aura Reactor, rare card): 2,053 HP, 7,440 ATK, 15,575 DEF, element 135. The game shows 2,053, 7,438, 15,573 and 135: 0.0% gap. Without the card, the gap was −9.1% on the 3 stats.

## v1.7.3 — 2026-11-28

- Champions: “Paragon soul” box. Without it, the level stops at 50. With it, the level goes up to 100 (game Paragon curve) and, at level 100, the leader skill gains 1 rank (upgPrgnlvl100 upgrade from the game data). Not checked in game yet.
- Champions: new “Stats shown in game” block. The tool compares its result with the game values and shows the gap for HP, ATK, DEF, evasion and element (green under 1%, yellow under 5%, red above). The champion list shows the largest gap.
- A box chooses whether the simulator uses the game values or the computed ones. Values already entered are still used.

## v1.7.2 — 2026-11-28

- Tabs aligned with the page content (same width and margin), with a separator line under the tabs.

## v1.7.1 — 2026-11-28

- New tab order: Hero, Champions, Team & quests.

## v1.7.0 — 2026-11-28

- New “Champions” tab: set each champion once (rank, reinforcements, level, titan soul, seeds, familiar, aurasong, corrected stats). Everything is saved in the browser.
- The list shows the 11 champions with their rank, level and computed stats. A champion that is not set uses the default values.
- Team & quests: just choose the champion. The simulator and “Best champion” use the saved settings. The “Edit this champion” button opens the Champions tab.
- Preset export and import also contain the champion settings.

## v1.6.6 — 2026-11-28

- Champion: ATK, DEF and HP seeds added (+4 ATK, +4 DEF, +1 HP per seed, as for heroes: the game stores seeds in the same record for heroes and champions). The tool keeps them for each champion.

## v1.6.5 — 2026-11-28

- Flash quests: the list shows the monster name (Gold Golem, Scholarly Harpy…), the day of the month and the starting level, in calendar order.
- New flash quest calendar with timers: live quest (time left) and next quests (time before the start). Tap a quest to simulate it.
- Days of the month taken from Kabam's version 12.0.0 release notes. Paragon Dungeon and Nullysium: every other weekend (to be confirmed). The start time is set once.
- Game icons for each flash quest. The Paragon Dungeon now has a real name (the French game text was a description).

## v1.6.4 — 2026-11-28

- Team & quests: game icons for the area, the champion, its leader skill, the titan soul, the familiar, the aurasong, the quality, the element and the spirit (icons extracted from the game files, tools/teamatlas.py tool).
- Champion: the lists are no longer cut. Each choice (item, quality, element, spirit) has its own line, and rank, reinforcements and level are on 2 columns.
- Computed champion stats shown with the HP, ATK, DEF, evasion and element icons.

## v1.6.3 — 2026-11-28

- Champion: real game rank (rank 1 to 11 + reinforcements, for example 11 +18), level and titan soul.
- Champion: familiar and aurasong can be equipped, with quality, element and spirit. The tool computes HP, ATK, DEF, evasion and element with the game rule (Hero.GetUpgradeForStory code): level base + rank upgrades × story stat (× 1.5 with titan), each reinforcement adds +5%.
- The aurasong also gives its quest bonus (it replaces the separate aurastone choice).
- The “Correct the stats” fields are still available and replace the computed values. The tool keeps all the settings of each champion.

## v1.6.2 — 2026-11-28

- Team & quests: the champion stats (HP, ATK, DEF, evasion, element) are now always visible. Copy the champion Info tab from the game. The tool keeps them for each champion, and “Best champion” uses them.
- Champion: evasion added. The stat estimate is still used when the fields are empty, but it ignores reinforcements and the familiar.
- First test compared with the game (Elysium Hard, boss, Yami): the 4 faces are the same, and the barrier gives the same total (458 / 260).

## v1.6.1 — 2026-11-28

- Team & quests: each hero's rating is also shown with the game face (purple D, red C, orange B, yellow A, green S, sunglasses SSS). Images extracted from the game files (tools/faces.py tool). The “Best team” and “Best champion” rankings also show the face of the hero most at risk.

## v1.6.0 — 2026-11-27

- New “Team & quests” tab: combat simulation of a team of 3 or 4 heroes (your presets) and a champion, against a quest (Easy to Extreme), a boss, a flash quest or the Lost City of Gold. Result: win rate, rounds, death risk and rating per hero, damage of each hero, barrier shattered or not.
- Combat rules taken from the game code (Quest.DoCombat), read without running the game: attack order, area attacks, target by threat, DEF effect, evasion and accuracy, critical hits, elemental barrier (−80%), class abilities (Samurai, Daimyo, Dancer, Ninja, Sensei, Berserker, Lord, Cleric, Conquistador, Dark Knight, Chronomancer), champion leader skills, aurastones, ATK boosters and mini-bosses.
- “Best team” (all combinations of your presets) and “Best champion” (the 11 champions for the chosen team) buttons.
- Quest, champion and modifier data extracted from the game files (tools/simdata.py tool).

## v1.5.10 — 2026-11-27

- Items with a built-in spirit (Mundra) with an added element: the element counts ×1.5, and element + spirit do not go above the item's sheet stat (base + built-in spirit). Checked on Mundra's Skull + Oblivion: 864 DEF and 97 HP in game, 863 and 97 in the tool (before: 809 and 89). Rule taken from one item only: to be confirmed.
- The stored best builds are recalculated.

## v1.5.9 — 2026-11-27

- Affinity, fix of 1.5.8: from tier 12 the element value does get +10, but stats stay ×1.5 up to tier 13. Stats ×2 start at tier 14. Checked on the Darkness Millennium sheet (Abyssal T12): 3,289 ATK and 138 HP, like the game.
- The stored best builds are recalculated.

## v1.5.8 — 2026-11-27

- Affinity: the big bonus (+10 element value, stats ×2) starts at tier 12, not tier 14. Checked with the Abyssal Element (T12) on Darkness Millennium: element 220 like the game.
- Dark Knight and Death Knight: power counts +10% for “defeat any enemy below 10% HP”. Checked on R1: 138,802 vs 138,964 (before: −9.2%).
- The stored best builds are recalculated.

## v1.5.7 — 2026-11-27

- Screenshot reading: the “Death Knight” class was read as “Knight”. On a tie, the page now keeps the longest class name. With the right class, the 6 items are recognized.
- Screenshot reading: quality is more reliable. A dark edge or the item's own color (ice sword, fire item) is no longer read as a quality glow. Tested on 10 screenshots: all known qualities are right.

## v1.5.6 — 2026-11-27

- Power: Dinosaur Spirit (+25% Attack on the first round) counts at 1/5, not at half. Checked in game on a Spellknight (Dinosaur on an idol: 281,326 vs 281,317) and on a Berserker.
- Idol: spirit effect doubled, checked in game (Lion Spirit: 281,365 vs 281,356).
- Berserker and Jarl: conditional attack bonuses also enter the rage adjustment of the power formula.
- Optimizer: it now uses exactly the same stat rules as the manual mode (affinity ×2 or ×1.5, element + spirit limit, built-in spirits). Before, the search still used the old rules.
- French version: 24 effects were still in English. They are translated.
- French version: item affinities show in French.
- The stored best builds are recalculated.

## v1.5.5 — 2026-11-27

- Quiver: without a bow, crossbow or gun, the quiver is disabled and gives nothing (game rule). The tool no longer suggests a quiver with a sword.
- Quiver with a bow: “Bow Synergy”, +30% item bonus on the bow (value from the game files).
- Idol: the effect of the enchanted spirit is doubled (game text).
- Dinosaur Spirit: counted at half in power, like Shark Spirit (same effect in the game files).
- The stored best builds are recalculated.

## v1.5.4 — 2026-11-24

- Affinity, built-in element and built-in spirit: stats ×2 for a T14+ enchantment, ×1.5 below (checked on Bleakspire Roots and Mundra's Decree).
- Power: Shark Spirit (+20% Attack when the enemy is below 50% HP) and Mundra's Spirit (+20% Attack and Defense against bosses) count at half. Checked in game on a Geomancer, with and without Shark: 47,688 vs 47,684, and 46,312 vs 46,307.
- The optimizer now takes these spirits into account. The stored best builds are recalculated.

## v1.5.3 — 2026-11-24

- Fateweaver: power now includes the +15% bonus of the innate skill (“Chaos Control”). Checked in game: 150,227 vs 150,211 (before: −13%).

## v1.5.2 — 2026-11-24

- Element + spirit limit fixed: at most 2 × the item base stat, without quality. Checked on a 2nd Spellknight hero: HP and the sheets of the 6 items match the game.
- The stored best builds are recalculated with this rule.

## v1.5.1 — 2026-11-24

- Calculation fixed and checked on 2 real Spellknight builds and on the sheet of 7 items: the power gap goes from −0.8% to 0.0%.
- Items with a built-in element: the Google Sheet adds the built-in element to the item base stats. The tool now uses the game stats, then adds the doubled element.
- Element + spirit: their stats do not go above 2 × the item base stat.
- Spellknight: the +50% bonus multiplies the whole bonus of items with a built-in element (×1.5).
- The stored best builds are recalculated with these rules.
- Screenshot reading: 7 is no longer read as 1, empty slots are detected, a sheet without items is read, skill rarity is more reliable.

## v1.5.0 — 2026-11-24

- New “Create from screenshots” button in presets: the page reads one or more game screenshots and fills the manual mode.
- Info tab: class (Paragon name too), level, hero name, power, HP, ATK, DEF, EVA, element, the 6 items with their quality, element and spirit, and the skills.
- Abilities tab and collection card: skills and card level.
- Uncertain fields show in orange. Check them before you save.
- Everything stays in the browser. The text reader (Tesseract.js) is in the ocr.js file, loaded only at the first reading. Drag and drop and Ctrl+V work.

## v1.4.0 — 2026-11-24

- Hero presets in manual mode: 41 slots, the maximum number of heroes in Shop Titans.
- A preset keeps the hero name, the class, the settings (level, quality, transcendence, starforge, seeds, card, base stats, sources), the manual build and the game values.
- Game values (power, HP, ATK, DEF, EVA, element): the % gap shows under each stat of the manual build.
- Export and import of all presets in a .json file (backup or computer change).

## v1.3.1 — 2026-11-24

- Fix: an empty yellow bar was shown under the header when the tool was up to date.

## v1.3.0 — 2026-11-24

- Tool update from GitHub: the page compares its version with the TheLynk/ST-Hero-Calculator repository at start-up, then once a day.
- When a new version exists: banner with the list of changes, download button for the latest release zip and link to GitHub.
- "Check for tool updates" button in the changelog, and GitHub link in the header.

## v1.2.0 — 2026-11-24

- Starforge icon next to the "Starforged items" option.
- Animation during the calculation: spinning star, blinking numbers and progress bar, then an effect when the result appears. The animation is off if the system asks for reduced motion.
- Artifact icon on artifact items (Thinkin' Cap, Kiku-Ichimonji…).

## v1.1.2 — 2026-11-24

- Fix: an element built into an item counts as an affinity (+10 element value at tier 14, enchantment stats ×2). Checked on a real Spellknight: gap with the game from 12% to less than 1%.
- The 168 stored best builds are recomputed with this fix.

## v1.1.1 — 2026-11-24

- Manual mode: quality choice for each item (normal to legendary), with its icon.

## v1.1.0 — 2026-11-24

- Version number shown in the page header.
- Changelog (French and English) in the page and in the CHANGELOG files.
- Manual mode: free choice of items, elements, spirits and skills, compared with the best build.

## v1.0.0 — 2026-11-24

- Standalone tool in a zip: the page downloads the official Google Sheet itself in 1 click.
- Sheet version check at start-up, then once a day. "Update" button when a new version exists.
- make_release.bat script to create the zip of a GitHub release.

## v0.9.0 — 2026-11-24

- 168 precomputed best builds: result in less than one second.
- Computed builds stored in the browser.
- 5th skill slot added automatically at Paragon 50.

## v0.8.0 — 2026-11-24

- Game icons: power, HP, ATK, DEF, EVA, elements, skills, quality, seeds, XP, sources, Paragon.
- French skill names and effects.
- Collection card: choice of level 0 to 3.

## v0.7.0 — 2026-11-24

- English version (en.html) and French version (index.html).
- Item images and class icons.
- Class picker by family, with base / promoted class button.

## v0.6.0 — 2026-11-24

- Exact base stats of each class (game data, levels 1, 40, 50 and Paragon).
- Artifact skills (e.g. Thinkin' Cap: XP → ATK).
- Top 1 build reproduced within 0.05%.

## v0.5.0 — 2026-11-24

- Exact item stat formula: transcendence, starforge, affinities.
- Better optimizer (changes of 2 items at a time).

## v0.4.0 — 2026-11-23

- Seeds, collection card, hero base stats.
- HP / ATK / DEF / EVA / ELEMENT row like in the game.

## v0.3.0 — 2026-11-23

- Power objective (ST Central formula), in addition to threat.

## v0.1.0 — 2026-11-23

- First version: best gear for maximum threat.
