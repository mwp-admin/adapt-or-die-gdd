# Adapt or Die — Game Design Document

**Version 0.9** · 18 Dec 2026 · Owner: Gale (Game Director) · Source: the owner's final plan (17 Dec, 23:15)

> **How this doc works.** The owner reads the PDF and asks for changes. Each change is its own commit, so the commit history shows how the design evolves. The changelog at the end lists every version. The parts marked **[Gale's call]** are mine, and the owner can veto any of them.

---

## 1. Overview

| | |
|---|---|
| **Pitch** | You are a white blood cell. Germs have wrecked your home town inside the human body. Travel through the bloodstream to fight infections, bring back molecules and rebuild. |
| **Genre** | Progressive 3D action roguelite (Hades / Ember Knights combat + a hub that grows between runs) |
| **References** | **Heroes of Hammerwatch 2** (closest to the gameplay we want: hordes, a town you upgrade between runs, per-run picks on top of permanent progress), Hades / Ember Knights (combat feel). Not copies: the gameplay should sit close to HoH2. |
| **Platform** | Web, desktop browser, keyboard + mouse (gamepad nice to have) |
| **Tech** | Three.js + TypeScript + Vite, public GitHub repo, GitHub Pages |
| **Art** | **Block-out only** (simple coloured shapes) until the owner orders art. No prototype art carries over. |
| **Story** | None. One dying NPC tells you to rebuild. That is all. |
| **Jam** | Showcase Fri 18 Dec, 23:00. Lock 21:00. |

---

## 2. Pillars

1. **Every run builds the town.** You always come home with something to spend, even after a death.
2. **Choose your fight.** The body map shows what each incursion pays and what it throws at you. You pick the risk.
3. **Your weapon is your kit, and the run evolves it.** The weapon you carry gives you your primary and secondary skills. In the run, DNA adaptations evolve them. You don't start with a special skill.
4. **Everything is data.** Buildings, costs, resources, incursions, weapons, skills, germs and bosses are JSON files. New content means a new JSON entry, not new code.

---

## 3. Core loop

**Meta loop (minutes to hours):**
Town → walk to the **Tree** → **body map** → pick an incursion → **run** → come home with resources and **blueprints** → **build, craft, research** → go again, stronger, to harder places.

**Run loop (5–8 min):**
Enter → fight through a generated level → boss arena at the end → exit portal home.
Inside a room: kill germs → they drop **resources** and **DNA** → a full DNA meter offers **1 of 3 adaptations** that evolve your weapon's skills for this run. Rare finds: **blueprints** (new adaptations to research at home) and **medicines** (short timed buffs).

**What you keep:**

| Outcome | Resources | Blueprints | In-run adaptations |
|---|---|---|---|
| Boss killed | 100% + boss loot (incl. Stem Crystal) | All | Lost |
| Died | 50% | All | Lost |

**[Gale's call]** Blueprints are always kept, even on a death. They are rare, and losing one feels terrible.

---

## 4. The hub town

### 4.1 Start of the game
- You spawn in a **ruined town**: rubble, broken buildings, dim light.
- A **dying NPC cell** lies by the Tree and says three lines: *"They came through the blood... The town is gone. Rebuild it."* Then it fades out.
- A marker points to the **Tree**. Your first run gives enough to build the first building.

### 4.2 Layout
- **Fixed layout**, built from concept art (one top-down plan). Not procedural.
- **Central square** with the **Bloodstream Tree**. Four building plots in a ring around it, joined by paths.
- **Keep it simple (owner's call):** only the Tree, the buildings and tiny scattered filler (bones, pebbles, spores). No walls, colonnades or extra props.
- Each plot shows its building at its current level: **L0 = unfinished** (bone columns + brick piles in the building's colour), **L1 = built**. L2–L3 are a bit bigger and brighter **[Gale's call]**. Looks in §12.1.
- Walk up to a building and press **E** to open its panel: what it does, the next level's cost and what that level unlocks.

### 4.3 Buildings (owner's list; names and levels are [Gale's call])

| Building | What it does | Unlocks by level |
|---|---|---|
| **Bloodstream Tree** (centre) | Opens the body map; travel | L0 Lungs · L1 Gut · L2 Brain · L3 harder tiers |
| **Armory** | Crafts and upgrades **weapons and armor** | L1 Spear + armor 1 · L2 Bow + armor 2 · L3 weapon tier 2 |
| **Marrow Gym** | **Character upgrades:** buy stat levels | Each level raises the stat caps (4.4) |
| **Adaptation Lab** | **Research what you can adapt with.** Turn blueprints from runs into adaptations | Each level allows a higher blueprint tier (4.5) |
| **Medicine Lab** | **Research exotic substances** found on runs, and upgrade their effects | Each level adds a substance or boosts one (4.6) |

**Rule:** every level of every building costs resources, and the costs, effects and unlocks are data.

### 4.4 Character upgrades (Marrow Gym) [Gale's call]

| Upgrade | Per level | Max |
|---|---|---|
| Membrane (max HP) | +20 HP | 3 |
| Enzymes (damage) | +10% | 3 |
| Cilia (dash charges) | +1 charge | 2 |
| Metabolism (DNA gain) | +15% | 3 |
| Flagellum (move speed) | +5% | 2 |

**Armor** (Armory) is a single slot: damage reduction plus one perk, e.g. *Chitin Plate*: −15% damage taken; *Spiked Membrane*: attackers take 5 damage.

### 4.5 Adaptation Lab: blueprints → adaptations
- **Blueprints drop in runs:** 1 guaranteed from each boss, a small chance from a rare elite or a resource node. Each one is an adaptation you don't own yet (e.g. *"Acid Spit"*: your secondary leaves a puddle).
- **At home:** spend resources at the Adaptation Lab to **build** the blueprint. It then joins the DNA pick pool for every run.
- **Start:** a small starter pool (about 6 adaptations) is unlocked, so run 1 already has DNA picks. [Gale's call]
- **Lab level** sets which blueprint tiers you can build (L1 common, L2 rare, L3 exotic).
- **Special skills come from here.** A special skill (Engulf, Cytokine Burst) is a rare blueprint. Once built, it can be offered as a DNA pick in a run and then fills the Q slot for that run. [Gale's call]

### 4.6 Medicine Lab: exotic substances
- **Substances** are rare in-run pickups: short timed buffs. You carry **1**, and **R** uses it. [Gale's call]
- The Medicine Lab **researches** which substances can appear in runs and **upgrades** their strength and duration.

| Substance | Effect (base) | Unlocked at |
|---|---|---|
| **Antibiotic** | Bacteria take +50% damage, 12 s | L1 |
| **Adrenaline** | +30% move + attack speed, 10 s | L2 |
| **Painkiller** | −50% damage taken, 10 s | L2 |
| (L3) | +50% duration on all researched substances | L3 |

---

## 5. The Tree and the body map

- Interacting with the **Tree** opens the **body map**: a human silhouette with glowing **incursions** (infection sites).
- Tapping an incursion shows its card: **name, biome, threat level, enemy types, boss, loot** (resource icons). Locked ones show what unlocks them.
- **Go** starts the run there.

### 5.1 Incursions (jam set)

**Body parts are themes, not enemy lists (owner's call).** A body part sets the look, the resources and the environment features. Germs from all 4 families mix in every incursion; the threat level decides which germs can appear (§8.3).

| Incursion | Biome look | Environment features | Main loot | Unlock |
|---|---|---|---|---|
| **Lung Infection** | airy, pale blue | air gusts that push you, alveoli bubble pillars | Oxygen, Iron | start |
| **Gut Outbreak** | warm yellow, wet | acid pools, slippery mucus floor | Glucose, Calcium | Tree L1 |
| **Brain Fever** | violet, glowing cyan neurons | folded walls, neuron-tree pillars, pulsing synapse lines on the floor, fluid pools | Iron, Calcium, Stem Crystal | Tree L2 |

**Boss [Gale's call]:** rolled per visit from the bosses unlocked so far and shown on the incursion card before **Go**. The first Lungs visit is always the **Colony Colossus**. Each boss guarantees its own blueprint.

Each incursion is one JSON entry: biome, room count, environment features, threat level, boss pool, loot table, unlock rule.

---

## 6. Runs

- **A run is one generated level, not an arena (owner's call).** You move through it from the **entrance** to the **end**, killing what's in the way. The layout is generated from data per visit: a winding path of open chambers joined by corridors, with side branches and dead ends that hold chests and nodes. Tinted by the biome.
- **Monsters live in the level:** packs are placed along the path when the level is generated (no waves, no locked doors). You see them ahead and choose how to engage. Each section of the level draws from **2 families** (so it reads clearly), and the pair changes along the way. Threat level adds pack count and tougher germs.
- **The end:** the last chamber is the boss arena. It seals when you enter.
- **Drops:** germs drop **resources** (by the incursion's loot table) and **DNA**. Both magnet to you.
- **Resource nodes:** some chambers have crystal nodes you break for extra or scarce resources.
- **DNA adaptations:** a full meter pauses and offers 1 of 3 (Safe or Risky), as in the prototype. They evolve your **primary and secondary** (e.g. more projectiles, a puddle on hit, a slam on dash). Only adaptations you've built at the Adaptation Lab are offered. Gone at run end.
- **Blueprints and medicines:** rare drops (bosses, elites, nodes). Blueprints go home with you; medicines are used in the run.
- **Boss:** the boss arena ends the run. Killing the boss opens the exit portal home.

**What we take from Heroes of Hammerwatch 2 [Gale's call]:**
- **Hordes, not duels.** The level is full of weak germs (Coccus in packs of 6–10) with a few strong ones mixed in. Area hits and adaptations that spread damage feel great because of it.
- **Levels have things besides germs:** 1–2 simple hazards per chamber (acid pools, spike membranes) and a breakable **chest/node** worth detouring for.
- **The town changes the next run:** building levels unlock things you see at run start (e.g. Medicine Lab buff, Armory weapon choice). Already in §4; HoH2 confirms it.
- **Not taken:** open world, quests, classes, co-op, gear enchanting. Too big for one day.

---

## 7. Player

### 7.1 Camera and controls
- Fixed camera, pulled back, about 55° down, follows smoothly. No orbit. **No jump** (owner's call).

| Action | Keyboard + mouse |
|---|---|
| Move | WASD |
| Aim | Mouse |
| Dash | Space |
| Primary (weapon) | LMB: tap = combo, hold = alternate |
| Secondary (weapon) | RMB: tap, hold = charged |
| Special | Q, on cooldown (empty until you find one in the run) |
| Medicine | R |
| Interact | E |

### 7.2 Weapons = primary + secondary
**The weapon you carry defines your primary and secondary skills.** Weapons are crafted at the Armory, and you take one into a run. In the run, DNA adaptations evolve both skills. [Gale's call for the secondaries]

| Weapon | Primary tap (combo) | Primary hold | Secondary (RMB) | Plays like |
|---|---|---|---|---|
| **Sword** (start) | 3-hit arc combo, finisher | Spin slash | **Heavy Slam:** slow smash, hold for a bigger ring | Close, wide, safe |
| **Spear** | 2 thrusts + lunge, pierces | Charged dash-thrust | **Harpoon:** throw, pulls the germ to you | Mid range, lines |
| **Bow** | Fast single shots | Charged piercing arrow | **Volley:** fan of 5 arrows, hold to widen | Long range, weak up close |

### 7.3 Special skills
- **You don't start with one.** The Q slot is empty at the start of every run.
- Specials are rare blueprints (4.5). Once built, one can show up as a DNA pick and fills Q for that run. [Gale's call]

| Special | What it does |
|---|---|
| **Engulf** | Swallow a weakened germ: kill it, heal, double DNA |
| **Cytokine Burst** | Nova around you that burns everything nearby |

### 7.4 No enemy weaknesses (owner's call)
Germs are **not** weak to specific tools. Every weapon can kill every germ. Variety comes from how germs behave, not from counters.

---

## 8. Enemies and bosses

**4 families, 3 germs + 1 boss each (owner's call).** Every family covers the same jobs (swarm / ranged / heavy or ambush) its own way, so each one reads and plays differently. Every germ has **one feature** its look is built around. No weaknesses: every weapon kills every germ.

### 8.1 Germs

| Family (shape, colour) | Germ | Role | What it does | Tell / counter | Tier |
|---|---|---|---|---|---|
| **Bacteria** (round + rod, green) | Coccus | swarm | packs of 8, rush in, bite. *Huge mouth* | floor wedge before the bite | 1 |
| | Bacillus | heavy | fat rod, charges in a straight line, high poise | glows, a line on the floor; step aside | 2 |
| | Toxin Bloater | hazard | waddles in, pops on death, hurts germs too. *Glowing sac* | swells before popping | 1 |
| **Viruses** (hard geometric, purple) | Capsid | ranged | keeps distance, aimed shots. *Big nozzle* | nozzle flashes; dash through | 1 |
| | Phage | ambush | leaps onto you on spindly legs | landing circle; dash out | 2 |
| | Replicator | support | hangs back, copies a nearby virus every few seconds | kill it first | 3 |
| **Fungi** (caps + spores, orange/pink) | Puffball | artillery | lobs spore blobs that leave puddles. *Mortar cap* | landing circle fills | 1 |
| | Hypha | turret | roots, sends a spike line along the floor | cracks race toward you | 2 |
| | Sporeling | swarm | small hoppers hatch from puddles left too long | kill fast | 3 |
| **Parasites** (segmented, red/brown) | Leech | swarm | latches on and drains you | dash to shake it off | 3 |
| | Burrower | ambush | dives, a bump tracks you, then it erupts | the bump stops and shakes | 2 |
| | Fluke | heavy | big plated segments, slow smash. *Giant head-plate* | long wind-up | 1 |

Tier 1 germs reuse the prototype's AI as data (Chaser, Spitter, Lobber, Bloater, Brute). New behaviours: line charge, leap, copy, ground spike, burrow (shared with the Gut Worm), latch.

### 8.2 Bosses (2 phases each)
- **Colony Colossus** (Bacteria): a giant of packed bacteria; slow smashes send shockwave rings you dash through. Phase 2: breaks into Coccus packs plus a small, fast core.
- **Capsid Prime** (Viruses): a floating icosahedron spinning out rotating bullet rings with gaps to dash through. Phase 2: its faces fly off as 4 mini Capsids. *Showcase boss.*
- **Spore Queen** (Fungi): floats, fires spore volleys, spawns Sporelings. Phase 2: spore clouds cover the floor and the safe spots move.
- **Gut Worm** (Parasites): burrows, erupts under you, charges in lines. Phase 2: splits into two halves.

### 8.3 Threat level [Gale's call]
- **Threat 1** (first Lungs): tier 1 germs only.
- **Threat 2:** adds tier 2. **Threat 3+:** all tiers, more elites.

**Build order:** Bacteria complete first (M1), the rest at M2. **Cut first if late:** Leech latch (becomes a plain swarm), then Sporeling hatching.

---

## 9. Resources and economy

| Resource | Rarity | Where from |
|---|---|---|
| **Oxygen** | common | Lungs |
| **Glucose** | common | Gut |
| **Iron** | uncommon | Lungs + Brain, nodes |
| **Calcium** | uncommon | Gut + Brain, nodes |
| **Stem Crystal** | scarce | bosses, rare nodes |

- Resources are shown as small coloured crystals in the world and as a counter on the HUD.
- **Pacing target:** a new building or upgrade after every run. The whole jam set is reachable in about **30 minutes** of play (so the showcase can show progression).
- Saved in the browser (localStorage). Debug panel can give resources and unlock all.

---

## 10. Character system (proven in the prototype)

The prototype's runtime is the base. Engineers may **port that code**, but no prototype art or content.
- **A character is a list of components:** Rigidbody, Model, Destructible, Input (Player or AI), ActionController, actions. Player and germs share it; only the input differs.
- **ActionController:** one action at a time, priorities (default 0, dash 1, stagger 2–9, death 10), interruptible windows, every action restores what it changed in End.
- **Skills = states + tags + effects**, all JSON. Weapons are just a primary slot loadout (combo steps + hold alternate).
- **Adaptations = rules:** Proc (on event, maybe spawn), Mod (change everything with a tag, e.g. projectiles +1), Rewrite (add tags to a skill). They combine with any weapon and skill.
- **Medicines** are timed buffs: the same Mod rules with a duration.

---

## 11. Data (everything is JSON)

Sketches only. The engineers own the real format.

```json
{ "id": "armory", "levels": [
  { "cost": {} },
  { "cost": { "calcium": 10, "glucose": 20 }, "unlocks": ["weapon:spear"] },
  { "cost": { "iron": 15, "stem_crystal": 1 }, "unlocks": ["weapon:bow"] } ] }
```
```json
{ "id": "lungs", "name": "Lung Infection", "biome": "lungs", "level": { "chambers": 6, "branches": 2, "packs": [5, 7] },
  "threat": 1, "bosses": ["colony_colossus"], "features": ["air_gust", "alveoli_pillar"],
  "loot": { "oxygen": [3, 6], "iron": [0, 2] },
  "requires": "tree:0" }
```
```json
{ "id": "spear", "slot": "primary",
  "combo": ["spear_thrust_1", "spear_thrust_2", "spear_lunge"],
  "hold": "spear_charge_thrust",
  "secondary": "harpoon",
  "craft": { "building": "armory", "level": 1 } }
```
```json
{ "id": "bp_acid_spit", "kind": "blueprint", "adaptation": "acid_spit",
  "tier": 1, "build": { "building": "adaptation_lab", "cost": { "glucose": 15, "calcium": 3 } } }
```
```json
{ "id": "antibiotic", "kind": "medicine", "duration": 12,
  "mods": [{ "targetTag": "bacteria", "stat": "damageTaken", "mul": 1.5 }],
  "requires": "medicine_lab:1" }
```

---

## 12. Look and sound

- **Block-out:** primitives with flat, readable colours. Player = white/cyan, germs = one strong colour each, resources = coloured crystals by type, biome = floor and light tint.
- **Town:** grey and dim at L0, warm and lit as it is rebuilt (the town visibly comes back to life).
- **Sound:** town ambience, build/craft/UI sounds, a combat set, a music loop per biome.
- **Juice stays mandatory:** hitstop, shake, flashes, knockback, telegraphs. It must feel good with grey blocks.

### 12.1 Concept art (the target look, not in the game yet)

The game stays block-out until the owner orders the visual pass. These images set the look we build toward. All were made with AI (fal.ai), using the town image below as the style key on every call.

**Style rules (owner's calls):**
- **Simple shapes:** 3–6 primitives per character, so we can rebuild them in 3D with better fidelity. Separable parts, nothing thin, no clothing.
- **Opaque and glossy:** no translucency, organelles or nucleus (unreadable from the top-down camera). Fidelity comes from the surface: gloss, rim light, glow.
- **Colour:** 1 main + 1 accent + 1 glow colour per character. No textures, no ink outlines.
- **Readable at game size:** every silhouette must read at 64 px. Eyes show which way a character faces.

**Style key: the town** (left) and the **body map** (right, layout reference only: it is a flat diagram, so it gets redrawn in the style at the visual pass).

<p><img src="art/town_hero.jpg" width="49%"> <img src="art/body_map.jpg" width="49%"></p>

**Player (locked, owner's pick):** a glossy mint cell with big eyes, violet hands and feet, and a cyan rim in-engine. Weapons are separate props held in the right hand.

<p><img src="art/player_final.jpg" width="40%"></p>

**Town (locked, owner's pick):** the Tree in the middle, the buildings around it, tiny filler. Left: every building **unfinished** (L0: bone columns + bricks in the building's colour). Right: every building **built** (L1+). Each building keeps one colour and a purpose icon on its roof.

<p><img src="art/town_unfinished.jpg" width="49%"> <img src="art/town_built.jpg" width="49%"></p>

**Buildings, older single-building sheets (superseded by the town images above; kept for detail only):** the Tree grows with its level (L1 → L3). The Armory, Marrow Gym, Adaptation Lab and Medicine Lab each show their ruined and rebuilt state.

<p><img src="art/cal_tree.jpg" width="49%"> <img src="art/bld_armory.jpg" width="49%"></p>
<p><img src="art/bld_marrow_gym.jpg" width="32%"> <img src="art/bld_adaptation_lab.jpg" width="32%"> <img src="art/bld_medicine_lab.jpg" width="32%"></p>

**Enemy families (first ideas):** Bacteria (green), Viruses (violet), Fungi (orange/pink), Parasites (red-brown). Each sheet shows 3 germs and the family's boss (largest). Looks follow the roles in §8 and get refined there.

<p><img src="art/fam_bacteria.jpg" width="49%"> <img src="art/fam_viruses.jpg" width="49%"></p>
<p><img src="art/fam_fungi.jpg" width="49%"> <img src="art/fam_parasites.jpg" width="49%"></p>

**Body parts:** Lungs, Gut, Brain (Brain replaced Marrow in v0.9). (Being redrawn: these show arenas. The new set shows a generated level from above, full of germs, with the path from entrance to end.)

<p><img src="art/room_lungs.jpg" width="32%"> <img src="art/room_gut.jpg" width="32%"> <img src="art/room_marrow.jpg" width="32%"></p>

**Items:** weapons (sword, spear, bow; being redrawn with simpler shapes) and resources (Oxygen, Glucose, Iron, Calcium, Stem Crystal).

<p><img src="art/items_weapons.jpg" width="49%"> <img src="art/items_resources.jpg" width="49%"></p>

**Fidelity target:** what a finished in-game frame should feel like (Lungs left, Gut right). The Gut frame is the bar for lighting and materials: warm bounce light, glossy walls, contact shadows, a lit acid pool.

<p><img src="art/target_lungs.jpg" width="49%"> <img src="art/target_gut.jpg" width="49%"></p>

**Effects:** the main combat moments (slash, thrust, slam, dash, impact, telegraph, acid, hurt, death, adapt). (Being redrawn: bigger and brighter, so each effect reads clearly.)

<p><img src="art/fx_contact.jpg" width="100%"></p>

---

## 13. Scope

**In:** Tree + 4 buildings (L0–L3), NPC intro, body map, 3 incursions, 4 bosses, 3 weapons (each with its secondary), 2 armors, 2 specials, blueprints, 3 medicines, 12 germs in 4 families, 5 resources, character upgrades, in-run adaptations, save, death and return.

**Out:** story, dialogue trees, procedural town, more than 3 incursions, inventory beyond weapon + armor + 1 medicine, shops and traders, multiplayer, final art.

**Cut order if late:** Leech latch → Sporeling hatching → 3rd incursion → armor → Medicine Lab down to Antibiotic only → 2nd special → Bow → building L3.

---

## 14. Production

| # | By (Fri 18 Dec) | Owner sees |
|---|---|---|
| M0 | 00:30 | New repo, CI, Pages; a capsule moves around the block-out town |
| M1 | 04:00 | **Thin full loop:** NPC → Tree → map → Lungs (short generated level + boss) → home → build the Armory → craft the spear → run again |
| M2 | 10:00 | **Breadth:** all weapons, skills, buildings, blueprints, medicines, incursions, bosses, upgrades, save |
| M3 | 16:00 | **Feel + balance:** juice, sound, UI, a 30-minute progression that feels good |
| M4 | 21:00 | **Lock:** bug fixes only, full QA pass, showcase build |

**Owners:** rex = data runtime, economy, blueprints, medicines, save · ivy = weapons + their secondaries, specials · vex = germs + bosses · atlas = town block-out, level generator, biome tints · nova = NPC intro, body map, building panels, resource HUD · kai = repo, scene flow, debug, QA · pix = town layout concept + body map image · echo = sound + VFX · Gale = this doc, content numbers, feel reviews, cuts.

---

## 15. Changelog

| Version | Date | Change |
|---|---|---|
| 0.1 | 17 Dec 23:30 | First version from the owner's final plan |
| 0.2 | 17 Dec 23:45 | Owner: no starting special; weapon = primary + secondary, evolved in the run. Buildings are now Armory (weapons + armor), Marrow Gym (stats), Adaptation Lab (blueprints → adaptations) and Medicine Lab (timed buffs). Gene Lab and Mitochondrion removed. |
| 0.3 | 17 Dec 23:40 | Owner: no enemy weaknesses (DOOM Eternal rule cut). Every weapon kills every germ. Shelled germ removed (5 germs); Marrow Colossus no longer needs a slam. |
| 0.4 | 18 Dec 00:00 | Owner: Heroes of Hammerwatch 2 is a reference for the gameplay. Added to Overview; §6 lists what we take (hordes, room hazards + chests, town shapes the next run) and what we don't. |
| 0.4.1 | 17 Dec 23:45 | Owner: no personal names in public docs. Names replaced with "the owner". |
| 0.5 | 18 Dec 00:00 | Owner: 4 enemy families (Bacteria, Viruses, Fungi, Parasites), 3 germs + 1 boss each (§8). Families mix in every incursion; body parts set only look, resources and environment features (§5.1). Bosses: Colony Colossus replaces Marrow Colossus, Capsid Prime added. |
| 0.6 | 18 Dec 01:05 | Owner: concept art for the whole GDD in one style. New §12.1: style rules (simple shapes, opaque glossy, no outlines), locked player, buildings L0 → rebuilt, 4 enemy family sheets, body-part rooms, items, fidelity targets, effects. The game stays block-out. |
| 0.7 | 18 Dec 01:15 | Owner: a run is a generated level you move through to the end, killing germs placed along the way, not a chain of arenas (§2, §6). Art review: buildings don't match the style, weapons need simpler shapes, effects are barely visible, levels show arenas. All four are being redrawn; monsters stay as is. |
| 0.8 | 18 Dec 01:30 | Owner: the town stays simple: Tree in the middle, buildings around it, tiny filler (§4.2). Building look locked: unfinished = bone columns + bricks in the building's colour, finished = built (§12.1, two new town images). |
| 0.9 | 18 Dec 01:35 | Owner: the body map is fine; the 3 incursions are **Lungs, Gut and Brain**. Brain replaces Bone Marrow (same unlock and loot; new look and features, §5.1). The Marrow Gym building keeps its name. Env concepts for the 3 body parts are in progress. |
