# Expressions in the Punic Part 3 reference: what moves, and how fast

Studied 24 Dec 2026 on 32 dialogue and reaction clips (contact strips), 18 large face stills, and consecutive-frame strips of six
expression changes (clips 0028, 0030, 0095, 0096, 0269; 854×480, 29.97 fps). We copy the *method*. All faces in our kit are our own drawings.

## How a face changes
| What | Seen in | Measured / observed |
|---|---|---|
| The whole face is **swapped like a new drawing**, not morphed | 0095, 0096, 0269 | new brows + eyes + mouth inside 1–2 frames |
| Then it is **held dead still**; only the caption changes | 0095 (2.5 s+), 0096, 0035 | the next change comes with the next line |
| **Crash-in on the reaction** | 0030 (9.0 s), 0096 (8.4 s) | 5–7 blurred frames from two-shot to face; the new face appears *during* the blur |
| **Escalation in steps** | 0269 (36–39 s) | calm side-eye → clenched teeth → teeth + pink face + lean → red, huge open mouth, arms out, smear |
| **One extreme, the rest plain** | 0030, 0095, 0162, 0279 | the neighbour keeps dot eyes and no mouth; the contrast is the joke |
| **Eyes lead** | 0319, 0168 | dots shift inside the face toward the thing before anything else moves |
| Body supports the face | 0096, 0265, 0269 | hands go to the cheeks, both arms fly out, head tips back about 20–30° on a scream |
| Crowds vary | 0017, 0028, 0162 | in one frame some shout, some only frown, one is crying |

## The drawings
- **Plain:** two dots, two small brows, *no mouth*. This is the default, also while a caption shows speech.
- **Angry:** brows become wedges that touch the dots. The mouth is absent or a wide open D with pink tongue (0017).
- **Worried / sad:** the outer ends of the brows drop, the inner ends rise; a small line mouth (0197, 0319).
- **Joy:** eyes close into two upward arcs, open D mouth (0028).
- **Gasp:** dots stay, brows jump, small dark oval mouth (0096). **Lead's shock:** one eye opens to a white with a small pupil, mouth opens inside the beard (0030).
- **Panic:** two big whites that touch, tiny pupils pointing different ways, a tall mouth with red lips and teeth that **sticks out past the face outline** (0167, 0232).
- **Moved to tears:** huge glossy black pupils with highlights, pink cheeks, tiny wobbling mouth, tears, both hands on the cheeks (0096).
- **Rage:** squared clenched teeth, skin flushing from pink to red, forehead lines (0269, 0279).
- **Knocked out:** small x / arrow eyes (0017). **Horses:** two whites looking different ways, whatever the drama (0256, 0279).

## What we built (`films/IronCurtain/engine/faces.js`, also in the ink-puppet skill template)
22 moods for people *and* leads, on their own layer between head and hat; eyes-only moods for horse, elephant and pig. On a change:
one closed-eye frame → new drawing + a head pop that settles in about 0.3 s → hold. People blink on their own. Tremble, sweat, tears and
clattering teeth run on 4 small in-between drawings at 9 a second. `crash()` + `rush()` give the 6-frame blurred crash-in.

## Second study: how the bodies act (Rome and Persia v2, 28 Dec 2026)
The first version of that film had calm faces on standing figures; the user's answer was "characters showing no expression, and not properly
animated". The clips showed what was missing:

| What moves | Clips | How |
|---|---|---|
| Body | all | one stiff paper piece: it rocks, hops, leans and squashes **from the feet**; it never bends |
| Walking crowd | 0017, 0293 | everyone glides, each on another beat of a left-right tilt with a small hop |
| Panic | 0166, 0232 | both arms up and waving, mouths open, bodies leaning away |
| Joy | 0028 | arms in a V, hopping, open red mouths |
| Talking | 0095, 0298 | the speaker moves a hand and the head; the listener stays plain |
| Anger in steps | 0269 | still → clenched teeth → leans forward with a red face, held |
| Battle faces | 0293 | almost every soldier has angry brows; captors laugh while the prisoner rages (0273) |
| Camera helps | 0166, 0028, 0264 | crash-in with 2–3 blurred frames onto the shock face; whip-pan between places; fade out of white after a map pin |

Built as `engine/samples/rp/act.js`: `face`, `do` and `gaze` tracks per actor, moods for crowds, and automatic blink, glance, breath, pop and tremble.
