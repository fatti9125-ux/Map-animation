# Checking and repairing

`node tools/check.js` writes `check/report.txt`, picture sheets `check/sheet_1.jpg …` (one picture per shot) and `data/shots.json`.

## The order

1. Clear **TO FIX** completely.
2. Go through **LOOK AT THESE** one by one. Some are meant (a long shot with a lot happening, a speaker who is heard from outside the picture). Decide each one.
3. **Open every sheet and look at every picture.** Read the words of the shot, then look. Use the questions below.
4. For anything that moves in a special way, look at several moments: `node tools/check.js shot "The rider"` gives six moments of a shot, `node tools/check.js at 12.4 12.5 12.6` any moments you like. The result is `check/at.jpg`. For one large picture: `node render.js snap 12.4` writes `snaps/12.4.jpg`.
5. Repair the cause, not the frame, and run the check again.

## Questions for each picture

- Can you say in two seconds who this is about and what is going on?
- Does it show what is being **said at that moment**?
- Does everybody look the right way: at the enemy, the speaker, the road?
- Is a face covered, a head cut off, somebody inside a wall or floating above the ground?
- Is it nearly the same as the picture before?
- Can you tell the two sides apart when the picture is as small as on a telephone?
- If deaths were mentioned: can you see that with dignity, or are the same men still fighting?

## Common faults

| Fault | Cause and cure |
|---|---|
| "walks or runs on the spot" | The position does not depend on `u`. Add `+ u * 1.3`, or take a standing action |
| "slides along in a standing pose" | Moving with `Hold`, `st()` or `Fight`. Use `Walk`, `March` or `Run`, or stop |
| "moves backwards" | `keep: 1`, or a rider placed by hand. Let the engine turn them |
| Everybody looks the same wrong way | `1` or `-1` was used although they look **at** something. Use `[dx, dz]` |
| Two speakers change sides | The camera crossed the line between them. Put it back on the first side |
| A weapon lies across a face | The arm moved and the weapon with it. Set its direction with `aim` |
| A dead man stands upright | `Fallen` in crowds, `pose.lying` or `fall` for one person; no other pose lies down |
| A person cannot be seen on a wall | The parapet hides them. `y: SETS.TOWN_WALL + .5`, or look from the inside |
| Fog of dust over everything | Too many or too large puffs. n 20 to 30, `s` .5 to .8 |
| Something jumps in one frame | A switch at a fixed second. Use `ss(a, b, …)`, or put a cut there |
| "looks different the second time" | `Math.random`, `Date`, a counter, or a set changed by hand in one shot and never put back. Use `hash(i)`; put switches into `S.reset` |
| Text covers text | Two name plates at the same time. Give the first one an `end` |
| The cut comes too late | Start .1 to .3 s before the word: `at('word', -.2)` |
| The mouth does not move | The name is missing in `speaks`, or the person wears a closed helmet |
| A voice says a wrong word | `LISTEN` in the timeline report. Record that line again; the script can be right and the voice wrong |

## Before you call it finished

- The check reports nothing to fix, and you have looked at every sheet since the last change.
- You have listened to the whole mix once from start to finish, or asked the person to do so. You cannot hear; say that, and do not claim that it sounds good.
- The person has seen the film in `index.html` or in VideoHub.
- The script is approved, `sources.md` is complete, and no stand-in voice is left.
- After the render: look at a few frames of the MP4 (beginning, middle, end), and check its length against `data/timeline.json`.

Tell the person plainly what you checked and what you did not.
