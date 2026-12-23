# Script

`script.txt` is the source of everything: timing, mouths, cuts, sound cues and the approval all hang on it.

## Format

```
# A line that starts with # is a note. It is never spoken.

NARRATOR: One paragraph is one recording. Two to four sentences work best.

GUARD [calling down]: Who's there?

[pause 1.2]

NARRATOR: The next paragraph.
```

- Names are in capitals. The tone in brackets stands before the colon. It is never spoken; ElevenLabs v3 uses it to act the line.
- Leave an empty line between paragraphs. A paragraph without a name belongs to the narrator.
- Add each speaker in `film.json` (voices) and in `cast.js` (`speaks`), so the right mouth moves.
- Write numbers as they are spoken: "forty", "ten sixty-six", "two and a half thousand". Computer voices read "1066" as they please.
- About 140 to 155 words a minute, so 90 seconds is roughly 220 words and ten minutes roughly 1,450.

## From topic to script

1. **One question.** A film answers one question that a viewer really has: "How do you hold a bridge alone?" Write it at the top of `sources.md`. Everything that does not help to answer it goes.
2. **Facts before sentences.** One line per claim in `sources.md`: the claim → author, title, page or address → how sure we are. Prefer the oldest account and one modern historian. Where they disagree, say so in the film; the disagreement is often the most interesting part.
3. **Find the problem.** Good stories in this style are problems that get solved: too few men, a wall too thick, two armies at once. Show the problem as a picture or a number the viewer can feel, then the first try, why it fails, the idea, the cost.
4. **Beats.** Each beat changes something: a new fact, a decision, a reversal. Join beats with "but" or "so". If two beats join only with "and then", one is probably missing its reason.
5. **Write it to be heard.** Short sentences, plain words, one idea each. Read it aloud, and cut what you stumble over.

## Openings and endings

Start inside the story, with something that can be drawn in the first second: "A town with one gate has one weak place." Leave out greetings, "in this video" and "have you ever wondered". Give a first real answer within about 30 seconds and leave a deeper question open. End by coming back to an object or a question from the opening, not with a summary.

## Dialogue

One to three short lines per minute bring the puppets to life. More, and it becomes a play.

- Give a line to someone who **wants something at that moment**: an order, a refusal, a warning. Do not let people explain history to each other.
- Keep it under about twelve words. The narrator carries the facts.
- Base it on a source where you can. When a chronicle reports a speech, shorten and translate it yourself and note the passage in `sources.md`. When you invent a line, it must be something anyone would say there ("Close it up!"), never a claim about what a real person thought.
- Tell the viewer once, on screen or in the description: "Dialogue adapted from <source>" or "Dialogue imagined".
- Check the words on both sides of each line. The narrator should not repeat what was just said.

## Length of a line

One paragraph longer than about nine seconds needs a cut inside it (`timeline.py` marks these). That is not a fault, but plan at least two pictures for it.

## Violence and living people

History has deaths in it. Say them plainly and without relish. Do not put words in the mouth of a living person, and do not name a private individual as guilty of something.

## Before you show it

- Every fact has a line in `sources.md`.
- No `[NEEDS_RESEARCH]` is left (the voice tool stops at one).
- The question is answered, and the answer is in the script, not only in the title.
- Read it aloud once from start to finish. Then continue with `originality.md`.
