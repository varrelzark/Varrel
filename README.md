# Mobile Legends 101

A bilingual (English / Bahasa Indonesia) study site for Mobile Legends: Bang Bang. It is plain HTML/CSS/JS with no build step, so it runs from GitHub Pages or by opening `index.html`.

## Sections
- **Guides:** Basics (interactive map), Roles (Jungle, Mid, Roam, EXP, Gold), Macro (early → late), Draft, Team Composition, Decision Making, Items & Emblems, Improve.
- **Tools:** Tactics board (animated plays + free drawing board), Tier List (ranked + pro views, editable), Draft Simulator, Counters & Synergy, Decision Quiz, Objective Timers, Build helper.

## Updating after a patch
| What | File |
|---|---|
| Tier list, patch number, sources | `js/tierlist.js` (or use the in-page **Edit** button, then **Export JSON** and paste the `lists` section) |
| Hero roster, roles, lanes, damage type | `js/heroes.js` |
| Counters & synergy | `js/counters.js` |
| Quiz scenarios | `js/scenarios.js` |
| Map layout (lanes, pits, turrets, camps) | `MAP` in `js/map.js` (1000×1000, your base bottom-left) |
| Animated plays | `PLAYS` in `js/playbook.js` |
| Build helper rules | `plan()` in `js/items.js` |
| Hero pictures | put files in `img/heroes/` and list them in `js/hero-images.js` |

## Hero pictures
By default every hero is shown as an original monogram token coloured by role. Official hero art belongs to Moonton and is not bundled. To show pictures you have the right to publish, add them to `img/heroes/` and map names to files in `js/hero-images.js`, e.g. `window.HERO_IMAGES = { "Hirara": "img/heroes/hirara.webp" };`.


Fan-made; not affiliated with Moonton.
