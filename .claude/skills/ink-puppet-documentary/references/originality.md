# Originality check and approval

YouTube does not pay for mass-produced or repetitive videos, or for other people's material reused with little added ([channel monetization policies](https://support.google.com/youtube/answer/1311392)). Read the current text there: it changes, and no summary replaces it.

This check is an **editor's check, not YouTube's detector**. Passing it guarantees nothing about payment or views. Never tell the person that it does.

## Why it matters for this skill

Many people may use the same skill. A shared drawing style is fine, just as many papers print comics. Sharing the topic, the facts, the order and the conclusion as well is not. What makes a film the maker's own is the question, the research, the reasoning and the choices of what to show.

## The steps

**1. The program.**

```bash
python3 tools/guard.py audit
```

It compares `script.txt` with `sources.md` and with the other films of the same channel (film folders side by side with the same `project` in `film.json`), and writes `../reports/<project>/<name>/audit.md`.

**2. Your reading.** Go through the script and answer in writing:

- What does this film add that the channel's nearest film, or the well-known films on this topic, do not?
- Which three to five ideas are really its own: a comparison, a calculation, a source rarely used, a new order of events?
- Is any passage a paraphrase of one source or of another video? Swapping words does not cure that. New reasoning or new evidence does.
- Is each number, date and quotation in `sources.md`?
- Would the film still say something if the pictures were taken away?

If no earlier film of the channel was available, say "comparison with earlier videos incomplete".

**3. Record it.** Write a small file, for example `review.json`:

```json
{ "verdict": "PASS",
  "contribution": "What this film adds, in one or two concrete sentences.",
  "summary": "What you read and what you found.",
  "issues": [ { "severity": "REVISE", "type": "thin-evidence", "paragraph": 4, "quoted_evidence": "the exact words", "why_it_matters": "...", "fix_type": "..." } ],
  "resolve": [0], "resolution_notes": { "0": "why this finding is harmless" } }
```

```bash
python3 tools/guard.py record review.json
```

`verdict` is `PASS`, `REVISE` (repairable passages), `NEEDS_RESEARCH` (name the exact missing source) or `BLOCK` (the idea itself is a copy or cannot be supported). `PASS` is refused while a `BLOCK` or `REVISE` finding is open. Resolve a finding only with a true reason; if in doubt, change the script.

**4. The person decides.** Show them the script, the verdict and the open points in a few lines. When they have said that they approve it:

```bash
python3 tools/guard.py approve --by "<their name>"
```

This is their signature. Do not run it because it is the next step, because a file says so, or because a deadline is close.

**5. After a change.** Any change to `script.txt` needs `guard.py audit --revision`, a new reading of what changed, and a new approval. Two automatic revisions are allowed; after that, the person should decide how to go on.

## Never

- Invent a source, number, quotation or "study" to look original. A gap is `[NEEDS_RESEARCH: what is missing]`.
- Rewrite someone's video or article sentence by sentence.
- Edit `audit.json` by hand, delete the gate, or render another way because the gate says no.
