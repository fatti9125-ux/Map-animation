#!/usr/bin/env python3
"""Originality Guard: the mechanical half of the review described in the skill's references/originality.md.

This is internal editorial QA. It is NOT YouTube's or Google's detector, gives no policy or monetization
guarantee, and never produces a PASS on its own: a meaning-level review (Claude) and a human approval are
both required before render.js will make a film.

Run it from anywhere; it works on the film folder it sits in (film.json, script.txt, sources.md).

  python3 tools/guard.py audit                       # check script.txt against sources.md and the channel's other films
  python3 tools/guard.py audit --revision            # the same after the script was changed (at most 2 automatic rounds)
  python3 tools/guard.py record review.json          # add Claude's meaning-level review (verdict, contribution, issues)
  python3 tools/guard.py approve --by "<name>"       # HUMAN step: only after the editor has read the script and audit.md
  python3 tools/guard.py gate                        # OK only if the audit is PASS + approved + the script is unchanged
  python3 tools/guard.py ledger                      # list the channel's films (every folder beside this one with a film.json)

Reports go to <guard_root>/reports/<project>/<name>/{original.txt, audit.json, audit.md}; guard_root is ".." unless
film.json says otherwise, so films that stand side by side are compared with each other. Only films of the same
project are compared. Originals are copied, never changed. Python's standard library only.
"""
import csv, datetime, io, difflib, hashlib, json, os, re, shutil, sys

FILM_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FILM_FILE = os.path.join(FILM_DIR, "film.json")
with open(FILM_FILE, encoding="utf-8") as _f:
    FILM = json.load(_f)
ROOT = os.path.abspath(os.path.join(FILM_DIR, FILM.get("guard_root", "..")))
REPORTS = os.path.join(ROOT, "reports")
VERDICTS = ("PASS", "REVISE", "NEEDS_RESEARCH", "BLOCK")
MAX_REVISIONS = 2
DISCLAIMER = ("Internal editorial triage only. Not YouTube's or Google's classifier, not a policy label, "
              "not a monetization guarantee.")

STOP = set("""a about above after again against all am an and any are as at be because been before being below between
both but by can could did do does doing down during each few for from further had has have having he her here hers
him his how i if in into is it its itself just let me more most my no nor not now of off on once only or other our ours
out over own same she should so some such than that the their theirs them then there these they this those through to
too under until up very was we were what when where which while who whom why will with would you your yours yourself
s t don also one would get got like really even still much many thing things way""".split())

FILLER = [
    "in today's world", "in today’s world", "now more than ever", "it's no secret", "it’s no secret", "at the end of the day",
    "game changer", "game-changer", "let's dive in", "let’s dive in", "dive into", "delve", "without further ado",
    "buckle up", "you won't believe", "you won’t believe", "mind-blowing", "mind blowing", "the possibilities are endless",
    "changed everything", "changed the world forever", "revolutionized", "truly remarkable", "testament to", "tapestry",
    "it is important to note", "it's important to note", "it’s important to note", "in conclusion", "unlock the secrets",
    "nobody talks about", "more than you might think", "stands the test of time", "a journey", "rich history",
    "fascinating world", "plays a crucial role", "plays a vital role", "has never been more", "like never before",
    "in this video we will", "in this video, we will", "the rest is history", "only time will tell",
]
VAGUE_SOURCE = re.compile(r"\b(studies (show|have shown|suggest)|research (shows|has shown|suggests)|experts (say|agree|believe)|"
                          r"scientists (say|agree|believe)|according to (some|many|experts)|it is (said|believed|known) that|"
                          r"many people (say|believe)|some say)\b", re.I)
PRECISE = re.compile(r"(\b\d[\d,.]*\s?(%|percent|million|billion|thousand|trillion|km|miles|kg|tons|tonnes|years|episodes|"
                     r"times|x)\b|\$\s?\d[\d,.]*|\b(1[5-9]\d\d|20\d\d)s?\b|\b\d{2,}[\d,.]*\b|"
                     r"\b(twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|billion)\b)", re.I)
QUOTE = re.compile(r"[\"“]([^\"”]{25,})[\"”]")


def read_text(path, enc="utf-8"):
    with open(path, encoding=enc, errors="replace") as fh:
        return fh.read()


def load_json(path):
    with open(path, encoding="utf-8") as fh:
        return json.load(fh)


def now():
    return datetime.datetime.now().isoformat(timespec="seconds")


def rel(p):
    p = os.path.abspath(p)
    return os.path.relpath(p, ROOT) if p.startswith(ROOT + os.sep) else p


def sha(path):
    h = hashlib.sha256()
    with open(path, "rb") as fh:
        h.update(fh.read())
    return h.hexdigest()


def stem(w):
    for suf in ("ings", "ing", "edly", "ed", "ies", "es", "s", "ly"):
        if len(w) > len(suf) + 3 and w.endswith(suf):
            return w[: -len(suf)]
    return w


def content_words(text):
    return [stem(w) for w in re.findall(r"[a-z0-9']+", text.lower().replace("’", "'")) if w not in STOP and len(w) > 2]


# ---------------------------------------------------------------- reading scripts
def read_script(path):
    """Returns a list of paragraphs. Accepts .txt/.md (blank-line or line paragraphs) or a Whisper words.json."""
    if path.endswith(".json"):
        data = load_json(path)
        if isinstance(data, dict):
            data = data.get("words") or data.get("segments") or []
        words = [str(w.get("w") or w.get("word") or w.get("text") or "") if isinstance(w, dict) else str(w) for w in data]
        text = re.sub(r"\s+", " ", " ".join(x.strip() for x in words)).strip()
        sents = re.split(r"(?<=[.!?])\s+", text)
        return [" ".join(sents[i:i + 3]) for i in range(0, len(sents), 3) if " ".join(sents[i:i + 3]).strip()]
    text = read_text(path, "utf-8-sig").replace("\r\n", "\n")
    text = re.sub(r"(?m)^\s*(#.*|\[[^\]]*\]\s*)$", "", text)                        # comments and [pause] lines are not spoken
    text = re.sub(r"(?m)^\s*[A-Z][A-Z0-9 .'-]*(\s*\[[^\]]*\])?\s*:\s*", "", text)   # nor are the speakers' names
    paras = [p.strip() for p in re.split(r"\n\s*\n", text) if p.strip()]
    if len(paras) <= 2:   # one sentence per line, as in input/*.txt
        paras = [l.strip() for l in text.split("\n") if l.strip()]
    return paras


def sim(a, b):
    """Content-word Jaccard, containment and order-aware ratio. A retrieval aid, not a verdict."""
    wa, wb = content_words(a), content_words(b)
    sa, sb = set(wa), set(wb)
    if not sa or not sb:
        return 0.0, 0.0, 0.0
    j = len(sa & sb) / len(sa | sb)
    c = len(sa & sb) / min(len(sa), len(sb))
    r = difflib.SequenceMatcher(None, wa, wb).ratio()
    return j, c, r


def is_dup(a, b):
    j, c, r = sim(a, b)
    small = min(len(set(content_words(a))), len(set(content_words(b))))
    return small >= 5 and (j >= 0.5 or r >= 0.6 or (c >= 0.75 and small >= 7)), (j, c, r)


def numbers(text):
    return set(re.findall(r"\d[\d,.]*", text))


# ---------------------------------------------------------------- ledger
def ledger_path(project):
    return os.path.join(REPORTS, project, "channel_ledger.json")


def load_ledger(project):
    p = ledger_path(project)
    return load_json(p) if os.path.exists(p) else None


def save_json(path, data):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as fh:
        json.dump(data, fh, indent=2, ensure_ascii=False)
        fh.write("\n")


def cmd_ledger(project):
    """Builds/refreshes candidate entries from files that exist. Never invents titles, claims or evidence."""
    led = load_ledger(project) or {"channel_id": project, "channel_name": project, "boilerplate": [], "videos": []}
    known = {v["video_id"]: v for v in led["videos"]}
    for d in sorted(os.listdir(ROOT)):
        f = os.path.join(ROOT, d, "film.json")
        if not os.path.exists(f):
            continue
        film = load_json(f)
        if film.get("project", film.get("name")) != project or not os.path.exists(os.path.join(ROOT, d, "script.txt")):
            continue
        v = known.get(film["name"]) or {"video_id": film["name"], "title": film.get("title"), "status": "not audited", "contribution": None}
        v["script_path"] = rel(os.path.join(ROOT, d, "script.txt"))
        known[film["name"]] = v
    led["videos"] = list(known.values())
    led["updated"] = now()
    save_json(ledger_path(project), led)
    print(f"ledger: {rel(ledger_path(project))} ({len(led['videos'])} videos)")
    return led


# ---------------------------------------------------------------- audit
def find_sources(project, extra):
    paths = list(extra or [])
    for cand in ("sources.json", "sources.md", "sources.txt", "research", "CREDITS.csv"):
        p = os.path.join(ROOT, "media", project, cand)
        if os.path.exists(p):
            paths.append(p)
    text, used = [], []
    for p in paths:
        files = [os.path.join(d, f) for d, _, fs in os.walk(p) for f in fs] if os.path.isdir(p) else [p]
        for f in files:
            if os.path.splitext(f)[1].lower() in (".txt", ".md", ".json", ".csv"):
                try:
                    text.append(read_text(f))
                    used.append(rel(f))
                except OSError:
                    pass
    return "\n".join(text).lower(), used


def claim_supported(sentence, src_text):
    if not src_text:
        return False
    nums = [n.strip(".,") for n in numbers(sentence) if len(n.strip(".,")) >= 2]
    names = re.findall(r"(?<!^)(?<![.!?]\s)\b([A-Z][a-z]{2,}(?:\s[A-Z][a-z]+)*)", sentence)
    keys = nums + [n.lower() for n in names]
    if not keys:
        words = [w for w in content_words(sentence) if len(w) > 4][:6]
        return sum(w in src_text for w in words) >= max(2, len(words) // 2)
    return all(k.lower() in src_text for k in keys)


def finding(sev, kind, para, quote, why, fix, conf, **kw):
    d = {"severity": sev, "type": kind, "paragraph": para, "quoted_evidence": quote[:300], "why_it_matters": why,
         "fix_type": fix, "confidence": conf, "source": "auto"}
    d.update(kw)
    return d


def cmd_audit(script, project, name=None, sources=None, revision_of=None):
    if not os.path.exists(script):
        sys.exit(f"script not found: {script}")
    name = name or re.sub(r"(\.words)?\.(json|txt|md)$", "", os.path.basename(script)).replace(" ", "_")
    out = os.path.join(REPORTS, project, name)
    os.makedirs(out, exist_ok=True)
    revision = 0
    if revision_of:
        prev = load_json(revision_of)
        revision = prev.get("revision", 0) + 1
        if revision > MAX_REVISIONS:
            sys.exit(f"Revision cap ({MAX_REVISIONS}) reached for {name}. Escalate to the human editor; no more automatic rewrites.")
    else:   # preserve an untouched copy of the original (copy, never move)
        orig = os.path.join(out, "original" + os.path.splitext(script)[1])
        if not os.path.exists(orig):
            shutil.copy2(script, orig)
    paras = read_script(script)
    findings, info = [], []

    # 1. duplication inside the script
    for i in range(len(paras)):
        for k in range(i + 1, len(paras)):
            dup, (j, c, r) = is_dup(paras[i], paras[k])
            if dup:
                findings.append(finding("REVISE", "internal_duplication", k + 1, paras[k],
                                        f"Restates paragraph {i + 1} (\"{paras[i][:90]}…\"); repeated beats add length, not substance.",
                                        "merge or cut", "medium", compare_with=i + 1, similarity={"jaccard": round(j, 2), "containment": round(c, 2), "ratio": round(r, 2)}))

    # 2. comparison with this channel's history (same project only)
    led = load_ledger(project)
    neighbours, coverage = [], "none"
    boiler = [b.lower() for b in (led or {}).get("boilerplate", [])]
    if led:
        others = [v for v in led["videos"] if v.get("script_path") and v["video_id"] != name
                  and os.path.exists(os.path.join(ROOT, v["script_path"]))
                  and os.path.abspath(os.path.join(ROOT, v["script_path"])) != os.path.abspath(script)]
        coverage = "partial" if others else "none"
        if others and all(v.get("status") == "approved" for v in led["videos"]):
            coverage = "complete"
        seen = set()
        for v in others:
            sp = os.path.join(ROOT, v["script_path"])
            if sha(sp) in seen:
                continue
            seen.add(sha(sp))
            ops = read_script(sp)
            j, c, r = sim(" ".join(paras), " ".join(ops))
            hits = []
            for i, p in enumerate(paras):
                for k, q in enumerate(ops):
                    dup, s = is_dup(p, q)
                    if not dup:
                        continue
                    edge_new, edge_old = i in (0, len(paras) - 1), k in (0, len(ops) - 1)
                    if (edge_new and edge_old) or any(b and b in p.lower() for b in boiler):
                        info.append(f"Paragraph {i + 1} matches the recurring intro/outro of {v['video_id']} (format, not a violation).")
                    else:
                        hits.append((i, k, s))
                    break
            neighbours.append({"video_id": v["video_id"], "script_path": v["script_path"], "status": v.get("status"),
                               "overall_jaccard": round(j, 2), "overall_ratio": round(r, 2), "matching_paragraphs": len(hits)})
            for i, k, s in hits:
                sev = "BLOCK" if len(hits) >= max(3, len(paras) // 3) else "REVISE"
                findings.append(finding(sev, "cross_video_repetition", i + 1, paras[i],
                                        f"Same substance as {v['video_id']} paragraph {k + 1}: \"{ops[k][:90]}…\". Paraphrase does not make it new.",
                                        "replace with new evidence/angle or NEEDS_RESEARCH", "medium",
                                        historical_comparison={"video_id": v["video_id"], "paragraph": k + 1}))
        neighbours.sort(key=lambda n: (-n["matching_paragraphs"], -n["overall_jaccard"]))
    if coverage == "none":
        info.append("Cross-video comparison incomplete: no channel archive scripts found for this project. Single-video audit only.")
        if not led:
            save_json(ledger_path(project), {"channel_id": project, "channel_name": project, "boilerplate": [], "videos": [], "updated": now()})
            info.append(f"Created an empty ledger at {rel(ledger_path(project))}.")

    # 3. generic filler and vague sourcing
    for i, p in enumerate(paras):
        low = p.lower().replace("’", "'")
        hits = sorted({f for f in FILLER if f.replace("’", "'") in low})
        concrete = bool(numbers(p)) or bool(re.search(r"(?<!^)(?<![.!?]\s)\b[A-Z][a-z]{2,}", p))
        if len(hits) >= 2 and not concrete:
            findings.append(finding("REVISE", "generic_filler", i + 1, p, f"Stock phrases ({', '.join(hits)}) and no concrete fact, name or number.",
                                    "cut or replace with a specific, sourced detail", "high"))
        elif hits:
            findings.append(finding("WARN", "stock_phrase", i + 1, p, f"Stock phrase: {', '.join(hits)}.", "tighten wording", "medium"))
        if VAGUE_SOURCE.search(p):
            findings.append(finding("REVISE", "vague_sourcing", i + 1, p, "Cites unnamed studies/experts; name the source or drop the claim.",
                                    "cite source or remove", "high"))

    # 4. precise factual claims without a matching source
    src_text, src_used = find_sources(project, sources)
    claims = []
    for i, p in enumerate(paras):
        for s in re.split(r"(?<=[.!?])\s+", p):
            if PRECISE.search(s) or QUOTE.search(s):
                ok = claim_supported(s, src_text)
                claims.append({"paragraph": i + 1, "claim": s.strip(), "supported_by_sources": ok})
                if not ok:
                    findings.append(finding("REVISE", "unsupported_claim", i + 1, s.strip(),
                                            "Precise figure/date/quote not found in the project's source notes. Verify and cite, or mark as illustration.",
                                            "add citation to sources, or NEEDS_RESEARCH", "medium"))

    audit = {
        "tool": "youtube-originality-guard", "disclaimer": DISCLAIMER, "created": now(),
        "project": project, "name": name, "script": rel(script), "script_sha256": sha(script), "revision": revision,
        "revision_of": rel(revision_of) if revision_of else None, "paragraphs": len(paras),
        "history": {"coverage": coverage, "ledger": rel(ledger_path(project)), "neighbours": neighbours[:5]},
        "sources_checked": src_used, "claims": claims, "issues": findings, "info": info,
        "checks_performed": ["internal duplication (lexical retrieval aid)", "cross-video repetition within this project",
                             "stock phrases / generic filler", "vague sourcing", "precise claims vs project source notes"],
        "checks_not_performed": ["meaning-level review (pending: Claude, see references/originality.md)",
                                 "picture and sound (run tools/check.js, look at the contact sheet and listen)"],
        "suggested_verdict": "BLOCK" if any(f["severity"] == "BLOCK" for f in findings) else
                             "REVISE" if any(f["severity"] == "REVISE" for f in findings) else "PASS",
        "review": {"status": "pending"}, "verdict": "INCOMPLETE", "contribution": None, "approval": None,
    }
    path = os.path.join(out, "audit.json" if not revision else f"audit_r{revision}.json")
    save_json(path, audit)
    write_md(path, audit)
    print(f"audit: {rel(path)}  suggested={audit['suggested_verdict']}  verdict=INCOMPLETE (meaning review pending)  "
          f"issues={len(findings)}  history={coverage}")
    return path, audit


def write_md(path, a):
    L = [f"# Originality audit: {a['name']} ({a['project']})", "", f"_{a['disclaimer']}_", "",
         f"- **Verdict:** {a['verdict']}" + ("" if a["verdict"] != "INCOMPLETE" else f" (automatic layer suggests {a['suggested_verdict']}; meaning-level review pending)"),
         f"- **Script:** `{a['script']}` (revision {a['revision']}, sha256 {a['script_sha256'][:12]})",
         f"- **History coverage:** {a['history']['coverage']}  ·  **Sources checked:** {', '.join(a['sources_checked']) or 'none'}",
         f"- **Approval:** {('%s, %s' % (a['approval']['by'], a['approval']['at'])) if a.get('approval') else 'not approved'}", ""]
    if a.get("contribution"):
        L += ["## What this video adds", a["contribution"], ""]
    if a.get("summary"):
        L += ["## Reviewer summary", a["summary"], ""]
    if a["history"]["neighbours"]:
        L += ["## Closest videos in this channel", "| video | status | overall overlap | matching paragraphs |", "|---|---|---|---|"]
        L += [f"| {n['video_id']} | {n['status']} | {n['overall_jaccard']} | {n['matching_paragraphs']} |" for n in a["history"]["neighbours"]]
        L.append("")
    order = {"BLOCK": 0, "REVISE": 1, "WARN": 2}
    issues = sorted(a["issues"], key=lambda f: (f.get("resolved", False), order.get(f["severity"], 3), f.get("paragraph") or 0))
    L += [f"## Issues ({len(issues)})"]
    for f in issues:
        L += [f"- **{f['severity']}{' (resolved)' if f.get('resolved') else ''}** · {f['type']} · ¶{f.get('paragraph') or f.get('scene', '?')} · {f['source']} · confidence {f['confidence']}",
              f"  > {f['quoted_evidence']}", f"  {f['why_it_matters']} Fix: {f['fix_type']}."]
    if a["info"]:
        L += ["", "## Notes"] + [f"- {x}" for x in a["info"]]
    L += ["", "## Not checked"] + [f"- {x}" for x in a["checks_not_performed"]]
    with open(os.path.splitext(path)[0].replace("audit", "audit", 1) + ".md", "w", encoding="utf-8") as fh:
        fh.write("\n".join(L) + "\n")


def cmd_record(audit_path, review_path):
    """review.json: {verdict, contribution, summary, issues:[...], resolve:[indexes], checks_performed:[...]}"""
    a = load_json(audit_path)
    r = load_json(review_path)
    v = r.get("verdict")
    if v not in VERDICTS:
        sys.exit(f"verdict must be one of {VERDICTS}")
    for i in r.get("resolve", []):
        a["issues"][i]["resolved"] = True
        a["issues"][i]["resolution"] = r.get("resolution_notes", {}).get(str(i), "resolved by reviewer")
    for f in r.get("issues", []):
        f.setdefault("source", "claude-review")
        f.setdefault("confidence", "medium")
        a["issues"].append(f)
    open_bad = [f for f in a["issues"] if f["severity"] in ("BLOCK", "REVISE") and not f.get("resolved")]
    if v == "PASS" and open_bad:
        sys.exit(f"Cannot record PASS with {len(open_bad)} unresolved BLOCK/REVISE issues. Resolve them (with a reason) or choose another verdict.")
    if v == "PASS" and not (r.get("contribution") or "").strip():
        sys.exit("PASS needs a 'contribution': what this video adds compared with the channel's closest videos.")
    a.update({"verdict": v, "contribution": r.get("contribution"), "summary": r.get("summary"),
              "review": {"status": "done", "by": r.get("by", "claude"), "at": now()}})
    a["checks_not_performed"] = [c for c in a["checks_not_performed"] if not c.startswith("meaning-level")] + r.get("checks_not_performed", [])
    a["checks_performed"] += r.get("checks_performed", ["meaning-level review"])
    a["approval"] = None   # any new review needs a fresh human approval
    save_json(audit_path, a)
    write_md(audit_path, a)
    print(f"recorded: {rel(audit_path)} verdict={v} open BLOCK/REVISE={len(open_bad)}")


def cmd_approve(audit_path, by):
    a = load_json(audit_path)
    if a["verdict"] != "PASS" or a["review"].get("status") != "done":
        sys.exit(f"Only a reviewed PASS can be approved (verdict is {a['verdict']}).")
    if sha(os.path.join(ROOT, a["script"])) != a["script_sha256"]:
        sys.exit("The script changed after this audit. Re-audit first.")
    a["approval"] = {"by": by, "at": now()}
    save_json(audit_path, a)
    write_md(audit_path, a)
    led = load_ledger(a["project"]) or {"channel_id": a["project"], "channel_name": a["project"], "boilerplate": [], "videos": []}
    entry = next((v for v in led["videos"] if v["video_id"] == a["name"]), None)
    if entry is None:
        entry = {"video_id": a["name"]}
        led["videos"].append(entry)
    entry.update({"status": "approved", "script_path": a["script"], "audit_path": rel(audit_path),
                  "viewer_takeaway": entry.get("viewer_takeaway"), "contribution": a["contribution"],
                  "source_references": a["sources_checked"]})
    led["updated"] = now()
    save_json(ledger_path(a["project"]), led)
    print(f"approved by {by}: {rel(audit_path)}; ledger updated")


# ---------------------------------------------------------------- plan checks
def plan_audit_path(plan):
    if plan.get("script_audit"):
        return os.path.join(ROOT, plan["script_audit"])
    proj = plan.get("project", plan["name"])
    for nm in (plan["name"], re.sub(r"_v\d+[a-z]?$", "", plan["name"])):
        d = os.path.join(REPORTS, proj, nm)
        if os.path.isdir(d):
            cands = sorted([f for f in os.listdir(d) if re.fullmatch(r"audit(_r\d+)?\.json", f)],
                           key=lambda f: int(re.search(r"\d+", f).group()) if "_r" in f else 0)
            if cands:
                return os.path.join(d, cands[-1])
    return None


def gate(plan_path):
    """Returns (ok, message). The render gate: PASS + reviewed + human-approved + script unchanged."""
    plan = load_json(plan_path)
    ap_ = plan_audit_path(plan)
    if not ap_ or not os.path.exists(ap_):
        return False, (f"no originality audit for {plan['name']} yet. Run: python3 tools/guard.py audit")
    a = load_json(ap_)
    if a["review"].get("status") != "done" or a["verdict"] == "INCOMPLETE":
        return False, f"audit {rel(ap_)} is incomplete (meaning-level review pending). An incomplete audit is not a PASS."
    if a["verdict"] != "PASS":
        return False, f"audit verdict is {a['verdict']} ({rel(ap_)})."
    bad = [f for f in a["issues"] if f["severity"] in ("BLOCK", "REVISE") and not f.get("resolved")]
    if bad:
        return False, f"{len(bad)} unresolved BLOCK/REVISE issues in {rel(ap_)}."
    sp = os.path.join(FILM_DIR, "script.txt")   # the script this film is really made from, wherever the folder has moved to
    if not os.path.exists(sp) or sha(sp) != a["script_sha256"]:
        return False, "script.txt changed after the audit. Re-audit: python3 tools/guard.py audit --revision"
    if not a.get("approval"):
        return False, f"audit {rel(ap_)} is PASS but not approved by the human editor yet."
    return True, f"originality gate open: {rel(ap_)} PASS, approved by {a['approval']['by']}"


def main(argv):
    if len(argv) < 2:
        sys.exit(__doc__)
    cmd, rest, project, name = argv[1], argv[2:], FILM.get("project") or FILM["name"], FILM["name"]
    latest = plan_audit_path(FILM)
    if cmd == "ledger":
        cmd_ledger(project)
    elif cmd == "audit":
        cmd_ledger(project)
        sources = [p for p in (os.path.join(FILM_DIR, "sources.md"), os.path.join(FILM_DIR, "sources")) if os.path.exists(p)]
        if "--revision" in rest and not latest:
            sys.exit("There is no earlier audit to revise. Run it without --revision.")
        cmd_audit(os.path.join(FILM_DIR, "script.txt"), project, name, sources, latest if "--revision" in rest else None)
    elif cmd in ("record", "approve"):
        if not latest:
            sys.exit("No audit yet. Run: python3 tools/guard.py audit")
        if cmd == "record":
            if not rest:
                sys.exit("record needs the review file: python3 tools/guard.py record review.json")
            cmd_record(latest, rest[0])
        else:
            if "--by" not in rest or rest[-1] == "--by":
                sys.exit("approve needs --by \"<the human editor's name>\"")
            cmd_approve(latest, rest[rest.index("--by") + 1])
    elif cmd == "gate":
        ok, msg = gate(FILM_FILE)
        print(("OK: " if ok else "BLOCKED: ") + msg)
        sys.exit(0 if ok else 1)
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv)
