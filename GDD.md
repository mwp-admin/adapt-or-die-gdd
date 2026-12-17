# Adapt or Die — Game Design Document

**Version 0.1** · 17 Dec 2026 · Owner: Gale (Game Director) · Source: Kreso's final plan (17 Dec, 23:15)

> **How this doc works.** Kreso reads the PDF and asks for changes. Each change is its own commit, so the commit history shows how the design evolves. The changelog at the end lists every version. The parts marked **[Gale's call]** are mine, and Kreso can veto any of them.

---

## 1. Overview

| | |
|---|---|
| **Pitch** | You are a white blood cell. Germs have wrecked your home town inside the human body. Travel through the bloodstream to fight infections, bring back molecules and rebuild. |
| **Genre** | Progressive 3D action roguelite (Hades / Ember Knights combat + a hub that grows between runs) |
| **Platform** | Web, desktop browser, keyboard + mouse (gamepad nice to have) |
| **Tech** | Three.js + TypeScript + Vite, public GitHub repo, GitHub Pages |
| **Art** | **Block-out only** (simple coloured shapes) until Kreso orders art. No prototype art carries over. |
| **Story** | None. One dying NPC tells you to rebuild. That is all. |
| **Jam** | Showcase Fri 18 Dec, 23:00. Lock 21:00. |

---

## 2. Pillars

1. **Every run builds the town.** You always come home with something to spend, even after a death.
2. **Choose your fight.** The body map shows what each incursion pays and what it throws at you. You pick the risk.
3. **Weapon + skills = your build.** The sword, spear and bow each play differently. The secondary and special skills change how.
4. **Everything is data.** Buildings, costs, resources, incursions, weapons, skills, germs and bosses are JSON files. New content means a new JSON entry, not new code.

---

## 3. Core loop

**Meta loop (minutes to hours):**
Town → walk to the **Tree** → **body map** → pick an incursion → **run** → come home with resources → **build, upgrade, craft** → go again, stronger, to harder places.

**Run loop (5–8 min):**
Enter → 3–4 combat rooms → boss room → exit portal home.
Inside a room: kill germs → they drop **resources** and **DNA** → a full DNA meter offers **1 of 3 adaptations** for this run.

**What you keep:**

| Outcome | Resources | In-run adaptations |
|---|---|---|
| Boss killed | 100% + boss loot (incl. Stem Crystal) | Lost |
| Died | 50% | Lost |

**[Gale's call]** In-run DNA adaptations stay from the prototype (they are the run-to-run variety). Town upgrades are the permanent power.

---

## 4. The hub town

### 4.1 Start of the game
- You spawn in a **ruined town**: rubble, broken buildings, dim light.
- A **dying NPC cell** lies by the Tree and says three lines: *"They came through the blood... The town is gone. Rebuild it."* Then it fades out.
- A marker points to the **Tree**. Your first run gives enough to build the first building.

### 4.2 Layout
- **Fixed layout**, built from concept art (one top-down plan). Not procedural.
- **Central square** with the **Bloodstream Tree**. Five building plots in a ring around it, joined by paths.
- Each plot shows its building at its current level: **L0 = rubble**, L1–L3 = bigger and brighter versions.
- Walk up to a building and press **E** to open its panel: what it does, the next level's cost and what that level unlocks.

### 4.3 Buildings [Gale's call]

| Building | What it does | Unlocks by level |
|---|---|---|
| **Bloodstream Tree** (centre) | Opens the body map; travel | L0 Lungs · L1 Gut · L2 Bone Marrow · L3 harder tiers |
| **Bone Forge** | Crafts and upgrades weapons | L1 Spear · L2 Bow · L3 weapon tier 2 |
| **Gene Lab** | Unlocks and equips secondary and special skills; adds adaptations to the run pool | L1 1st secondary + special · L2 2nd of each · L3 rare adaptations |
| **Marrow Gym** | Upgrades your character | Max HP, damage, dash charges, DNA gain |
| **Mitochondrion** | Makes Oxygen + Glucose after every run | Output grows per level |

**Rule:** every level of every building costs resources, and the costs, effects and unlocks are data.

### 4.4 Character upgrades (Marrow Gym) [Gale's call]

| Upgrade | Per level | Max |
|---|---|---|
| Membrane (max HP) | +20 HP | 3 |
| Enzymes (damage) | +10% | 3 |
| Cilia (dash charges) | +1 charge | 2 |
| Metabolism (DNA gain) | +15% | 3 |

---

## 5. The Tree and the body map

- Interacting with the **Tree** opens the **body map**: a human silhouette with glowing **incursions** (infection sites).
- Tapping an incursion shows its card: **name, biome, threat level, enemy types, boss, loot** (resource icons). Locked ones show what unlocks them.
- **Go** starts the run there.

### 5.1 Incursions (jam set) [Gale's call]

| Incursion | Biome look | Germs | Boss | Main loot | Unlock |
|---|---|---|---|---|---|
| **Lung Infection** | airy, pale blue | Chaser, Spitter, Bloater | **Spore Queen** | Oxygen, Iron | start |
| **Gut Outbreak** | warm yellow, wet | Chaser, Lobber, Shelled | **Gut Worm** | Glucose, Calcium | Tree L1 |
| **Marrow Siege** | bone white, hard | Brute, Shelled, Spitter, Lobber | **Marrow Colossus** | Iron, Calcium, Stem Crystal | Tree L2 |

Each incursion is one JSON entry: biome, room count, enemy pool, boss, loot table, difficulty, unlock rule.

---

## 6. Runs

- **Rooms:** 3–4 combat rooms + 1 boss room. Each room is a block-out arena (walls, pillars, hazards) tinted by the biome. Doors lock until the room is cleared.
- **Waves:** each room spawns 2–3 waves from the incursion's enemy pool. Difficulty adds count and tougher germs.
- **Drops:** germs drop **resources** (by the incursion's loot table) and **DNA**. Both magnet to you.
- **Resource nodes:** some rooms have crystal nodes you break for extra or scarce resources.
- **DNA adaptations:** a full meter pauses and offers 1 of 3 (Safe or Risky), as in the prototype. Gone at run end.
- **Boss:** the boss room ends the run. Killing the boss opens the exit portal home.

---

## 7. Player

### 7.1 Camera and controls
- Fixed camera, pulled back, about 55° down, follows smoothly. No orbit. **No jump** (Kreso cut it).

| Action | Keyboard + mouse |
|---|---|
| Move | WASD |
| Aim | Mouse |
| Dash | Space |
| Primary (weapon) | LMB: tap = combo, hold = alternate |
| Secondary (skill) | RMB: tap, hold = charged |
| Special (skill) | Q, on cooldown |
| Interact | E |

### 7.2 Weapons (the primary)
Weapons are crafted at the Bone Forge. You take one into a run.

| Weapon | Tap (combo) | Hold (alternate) | Plays like |
|---|---|---|---|
| **Sword** (start) | 3-hit arc combo, finisher | Spin slash around you | Close, wide, safe |
| **Spear** | 2 thrusts + lunge finisher, long and narrow, pierces | Charged dash-thrust through a line | Mid range, lines of germs |
| **Bow** | Fast single shots | Charged piercing arrow | Long range, weak up close |

### 7.3 Skills: secondary and special
Unlocked at the Gene Lab, then you equip **one of each**. Secondary = slow and heavy. Special = a spell on a cooldown. [Gale's call]

| Slot | Skill | What it does |
|---|---|---|
| Secondary | **Heavy Slam** | Slow ground smash, hold to charge a bigger ring; breaks shells |
| Secondary | **Pseudopod Hook** | Whip that pulls a germ to you |
| Special | **Engulf** | Swallow a weakened germ: kill it, heal, double DNA |
| Special | **Cytokine Burst** | Nova around you that burns everything nearby |

### 7.4 Enemies need tools (Kreso's DOOM Eternal rule)
Each germ is weak to a specific tool, so the build matters:
- **Shelled** → Heavy Slam or dash (weapons barely scratch it)
- **Spitter / Lobber** (keep away) → bow, Pseudopod Hook
- **Swarms** → Cytokine Burst, spear lines
- **Brute** (high poise) → charged attacks to stagger it

---

## 8. Enemies and bosses

**Germs** (block-out shapes, one colour each; behaviours proven in the prototype):

| Germ | Behaviour | Weak to |
|---|---|---|
| Chaser | Walks up, telegraphs, bites | anything |
| Spitter | Keeps distance, shoots | bow, hook |
| Lobber | Lobs acid that leaves a puddle | bow, hook |
| Brute | Big, slow, high poise, smash | charged hits |
| Shelled | Shell blocks weapons | slam, dash |
| Bloater | Pops when killed, hurts germs too | ranged |

**Bosses** (one per incursion, 2 phases each):
- **Spore Queen:** floats, fires spore volleys, spawns Chasers. Phase 2: spore clouds on the floor.
- **Gut Worm:** burrows and erupts under you, charges in lines. Phase 2: splits into two halves.
- **Marrow Colossus:** shelled giant; slam it to crack the shell, then hit the core. Phase 2: bone shards rain down.

---

## 9. Resources and economy

| Resource | Rarity | Where from |
|---|---|---|
| **Oxygen** | common | Lungs germs, Mitochondrion |
| **Glucose** | common | Gut germs, Mitochondrion |
| **Iron** | uncommon | Lungs + Marrow germs, nodes |
| **Calcium** | uncommon | Gut + Marrow germs, nodes |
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

---

## 11. Data (everything is JSON)

Sketches only. The engineers own the real format.

```json
{ "id": "bone_forge", "levels": [
  { "cost": {} },
  { "cost": { "calcium": 10, "glucose": 20 }, "unlocks": ["weapon:spear"] },
  { "cost": { "iron": 15, "stem_crystal": 1 }, "unlocks": ["weapon:bow"] } ] }
```
```json
{ "id": "lungs", "name": "Lung Infection", "biome": "lungs", "rooms": 3,
  "enemies": ["chaser", "spitter", "bloater"], "boss": "spore_queen",
  "loot": { "oxygen": [3, 6], "iron": [0, 2] },
  "difficulty": 1, "requires": "tree:0" }
```
```json
{ "id": "spear", "slot": "primary",
  "combo": ["spear_thrust_1", "spear_thrust_2", "spear_lunge"],
  "hold": "spear_charge_thrust",
  "craft": { "building": "bone_forge", "level": 1 } }
```

---

## 12. Look and sound

- **Block-out:** primitives with flat, readable colours. Player = white/cyan, germs = one strong colour each, resources = coloured crystals by type, biome = floor and light tint.
- **Town:** grey and dim at L0, warm and lit as it is rebuilt (the town visibly comes back to life).
- **Sound:** town ambience, build/craft/UI sounds, a combat set, a music loop per biome.
- **Juice stays mandatory:** hitstop, shake, flashes, knockback, telegraphs. It must feel good with grey blocks.

---

## 13. Scope

**In:** town with 5 buildings (L0–L3), NPC intro, Tree + body map, 3 incursions, 3 bosses, 3 weapons, 2 secondaries + 2 specials, 6 germs, 5 resources, character upgrades, in-run adaptations, save, death and return.

**Out:** story, dialogue trees, procedural town, more than 3 incursions, inventory beyond weapon + 2 skills, shops and traders, multiplayer, final art.

**Cut order if late:** 3rd incursion → Mitochondrion → 2nd secondary/special → Bow → building L3.

---

## 14. Production

| # | By (Fri 18 Dec) | Kreso sees |
|---|---|---|
| M0 | 00:30 | New repo, CI, Pages; a capsule moves around the block-out town |
| M1 | 04:00 | **Thin full loop:** NPC → Tree → map → Lungs (2 rooms + boss) → home → build the Forge → craft the spear → run again |
| M2 | 10:00 | **Breadth:** all weapons, skills, buildings, incursions, bosses, upgrades, save |
| M3 | 16:00 | **Feel + balance:** juice, sound, UI, a 30-minute progression that feels good |
| M4 | 21:00 | **Lock:** bug fixes only, full QA pass, showcase build |

**Owners:** rex = data runtime, economy, save · ivy = weapons, skills, germ AI, bosses · kai = repo, scene flow, HUD and menus, QA · pix = town layout concept + body map image · echo = sound · Gale = this doc, content numbers, feel reviews, cuts.

---

## 15. Changelog

| Version | Date | Change |
|---|---|---|
| 0.1 | 17 Dec 23:30 | First version from Kreso's final plan |
