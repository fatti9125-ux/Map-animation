# Punic map + character skill — analysis (23 Dec 2026)

Source: the user's `punic-map-character-documentary.skill` (installed at `.claude/skills/punic-map-character-documentary/`).
It is the user's **own** written style, derived from their *Second Punic War Part 3* reference (49:05, 854×480) and a
critique of an earlier failed test ("Alpine Customs"). It **replaces the ink-puppet look** from earlier the same day: the
package says the Ink Puppet skill was only a format/workflow example, and bans paper cut-outs, 3D theatre sets, pen
hatching on every shadow, jointed realistic arms, slate tags, continuous painted scroll, generic vector avatars and
one-model-for-everyone engines.

## What is in the package
| Part | What it holds | Use here |
|---|---|---|
| `SKILL.md` | 6 non-negotiable visual rules, read-this-when table, 7-step workflow, folder contract | Rules adopted into mapline HOUSE STYLE |
| `references/style.md` | contrast roles of map, faces, graphics; model bible by role | Adopted |
| `references/characters.md` | Alpine A/B table (what was wrong → fix), role models, line weights, acting grammar, expression table, mouths, arms | Adopted; drives the `cartoon.js` fix list |
| `references/animals.md` | horse and elephant anatomy, eyes, contact, herds | Adopted |
| `references/maps.md` | map layers, source ledger, 3 scales, move recipes, camera maths, map QC | Already matches our cartoon atlas |
| `references/sets.md`, `shots.md` | staging order, set classes, angle choices, edit logic, clip-by-clip shot table | Adopted |
| `references/sound.md` | stems, cue-led SFX, −16 LUFS / −1 dBTP proof target | Adopted |
| `references/script.md`, `originality.md` | cue-sheet columns, fact ledger, originality and rights | Adopted |
| `references/review.md` | look-test gate, final QC list | Adopted as the gate before a long film |
| `references/clip-atlas.md`, `source-master.md` | earlier 326-clip study and master (same as `mapline/reference/punic_*`) | Evidence only |
| `assets/film/` + `scripts/new_film.py` | tiny SVG/browser demo player, placeholder art, Natural Earth Mediterranean SVG, structural `check.py` | Not used for production (demo; skill says no renderer is mandatory) |
| `references/pictures/character-animal-comparison.jpg` | A/B board with reference-video frames | Kept local, not committed (public repo) |

## The look in one paragraph
Real geography first, on the cartoon atlas. People are compact hand-drawn actors: big heads (≈ half the figure),
hem-ended bodies, thin curved stick arms attached under the shoulder, small dot eyes for ordinary people and narrower,
individually drawn eyes and brows for leaders, thin slightly uneven outlines (not thick sticker strokes), localized
shading on armor and folds. Animals are drawn with real anatomy. Sets are built 2D places (ground, perspective, a few
strong details), fully coloured. Acting is a few clear held poses with one accent; mouths move only for an on-screen
speaker on real audio; extreme reactions are separate drawings.

## Audit of our current work against it
- **`out/cartoon_test.mp4` (first cartoon test):** close in structure (round compact heads, dot eyes, hem bodies, stick
  arms, a separate shock close-up, map ↔ scene cuts). Fails on: thick uniform black outlines; one head template for
  everyone; toy horse with stick legs; flat costume fills; clip-art trees and hills. The fix list is in mapline
  `SKILL.md` → "What `engine/src/cartoon.js` must change".
- **`out/rubicon_ink_test.mp4` (ink-puppet test):** its maps and board pass; its river scene is now the banned look
  (paper puppets in a 3D set, slate tags). Kept only as a record.
- **Map side:** cartoon atlas already follows `maps.md` (navy sea, white coasts, restrained fills, pins, year tiles,
  map board, hard cuts, held map with graphics doing the motion).

## Conflicts with the user's standing rules (the standing rules win; told the user)
- The skill mentions **parchment/icon inserts** and **pale terrain diagrams**: the user banned off-white parchment/paper
  cards, so no parchment inserts; pale diagrams only as a terrain map mode, never a paper card.
- **White-background gag cutaways** are allowed by the skill as rare inserts. Not a plain blue/grid background, so OK
  if rare, but kept short.
- The skill drops the ink-puppet **approval script gate** (`guard.py`). Its own gate is a look test the user approves
  before a long film; we follow that.
- **Lettered speech text** is allowed by the skill where a joke needs it (no balloon, small speaker tick). The user's
  "text never overlaps" rule applies.
