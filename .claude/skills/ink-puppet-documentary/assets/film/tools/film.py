"""Shared by the voice, timeline and mix tools: where things are, how script.txt is read, how sound is loaded."""
import hashlib, json, os, re, shutil, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR = 48000
P = lambda *a: os.path.join(ROOT, *a)


def film():
    with open(P("film.json"), encoding="utf-8") as f:
        return json.load(f)


def load(path, default=None):
    if not os.path.exists(P(path)):
        return default
    with open(P(path), encoding="utf-8") as f:
        return json.load(f)


def save(path, data):
    os.makedirs(os.path.dirname(P(path)), exist_ok=True)
    with open(P(path), "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=1)


def script_sha():
    with open(P("script.txt"), "rb") as f:
        return hashlib.sha256(f.read()).hexdigest()


HEAD = re.compile(r"^([A-Z][A-Z0-9 .'-]*?)\s*(?:\[([^\]]*)\])?\s*:\s*(.*)$", re.S)


def script():
    """script.txt -> [{n, who, tone, text, pause, key}]. Paragraphs are separated by an empty line; each one is one recording.
    'NARRATOR: text', 'GUARD [calling]: text', or just text (= narrator). '[pause 1.2]' alone adds silence. Lines that start with # are notes."""
    with open(P("script.txt"), encoding="utf-8-sig") as f:
        text = re.sub(r"(?m)^[ \t]*#.*$", "", f.read().replace("\r\n", "\n"))
    out, pause = [], 0.0
    for para in re.split(r"\n\s*\n", text):
        para = re.sub(r"\s+", " ", para).strip()
        if not para:
            continue
        m = re.fullmatch(r"\[pause\s+([\d.]+)\s*s?\]", para, re.I)
        if m:
            pause += float(m.group(1))
            continue
        m = HEAD.match(para)
        who, tone, words = (m.group(1).strip(), (m.group(2) or "").strip(), m.group(3).strip()) if m else ("NARRATOR", "", para)
        if re.search(r"\[NEEDS_RESEARCH", words):
            sys.exit(f"script.txt still has an open fact: {words[:90]}")
        if re.search(r"\[[^\]]*\]", words):
            sys.exit(f"Put the tone before the colon, as in GUARD [calling]: ... Found a bracket inside the spoken words: {words[:90]}")
        key = hashlib.sha1(f"{who}|{tone}|{words}".encode()).hexdigest()[:10]
        out.append({"n": len(out) + 1, "who": who, "tone": tone, "text": words, "pause": pause, "key": key})
        pause = 0.0
    if not out:
        sys.exit("script.txt is empty")
    return out


def tool(name):
    p = os.environ.get(name.upper()) or shutil.which(name)
    if not p:
        sys.exit(f"{name} was not found. See references/setup.md in the skill.")
    return p


def audio(path, ch=1, start=0.0, length=None, af=None):
    import numpy as np
    cmd = [tool("ffmpeg"), "-v", "error", "-ss", str(start), "-i", path] + (["-t", str(length)] if length else []) + (["-af", af] if af else []) + ["-ac", str(ch), "-ar", str(SR), "-f", "f32le", "-"]
    x = np.frombuffer(subprocess.run(cmd, capture_output=True, check=True).stdout, np.float32).copy()
    return x if ch == 1 else x.reshape(-1, ch)


def gate():
    """True only when the human editor has approved this exact script (tools/guard.py)."""
    r = subprocess.run([sys.executable, P("tools", "guard.py"), "gate"], capture_output=True, text=True)
    return r.returncode == 0, (r.stdout + r.stderr).strip()
