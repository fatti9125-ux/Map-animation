"""One recording for every paragraph of script.txt, kept in voice/ under a name made from its words: change a line and only that line needs a new take.

  python3 tools/voice.py list                  the lines, their numbers and what they are spoken by now
  python3 tools/voice.py standin               free computer voices for every line that has no recording (macOS, Windows, or espeak-ng on Linux)
  python3 tools/voice.py use 5 my_take.wav     your own recording for line 5
  python3 tools/voice.py folder recordings/    your own recordings for many lines: 01.wav, 02.wav, 03.m4a ... (the numbers from 'list')
  python3 tools/voice.py eleven                ElevenLabs: shows which lines would be recorded and how many characters that costs. Records nothing yet
  python3 tools/voice.py eleven --go           records them. Only after the script is approved (tools/guard.py gate)
  python3 tools/voice.py eleven --go --again 5 a new take of line 5; the old one is kept in voice/old/
  python3 tools/voice.py voices                the voices in your ElevenLabs account, with their ids for film.json

Stand-in voices are for timing and drafts, not for publishing. Then run tools/timeline.py.
The ElevenLabs key is read from ELEVENLABS_API_KEY, or from the file named in ELEVENLABS_KEY_FILE. It is never printed or saved here."""
import json, os, platform, re, shutil, subprocess, sys, urllib.error, urllib.request
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from film import P, film, gate, load, save, script

TAKES = load("voice/takes.json", {})
EXT = (".wav", ".mp3", ".m4a", ".aiff", ".aif", ".flac", ".ogg")


def put(line, src, source, move=False):
    os.makedirs(P("voice"), exist_ok=True)
    old = TAKES.get(line["key"])
    if old and old["source"] not in ("standin", "silence") and os.path.exists(P("voice", old["file"])):
        os.makedirs(P("voice", "old"), exist_ok=True)
        i = 1
        while os.path.exists(P("voice", "old", f"{i}_{old['file']}")):
            i += 1
        shutil.move(P("voice", old["file"]), P("voice", "old", f"{i}_{old['file']}"))
    name = f"{re.sub(r'[^A-Za-z0-9]+', '_', line['who'])}_{line['key']}{os.path.splitext(src)[1].lower()}"
    (shutil.move if move else shutil.copy2)(src, P("voice", name))
    TAKES[line["key"]] = {"file": name, "source": source, "who": line["who"], "text": line["text"]}
    save("voice/takes.json", TAKES)


def need(lines):
    return [l for l in lines if l["key"] not in TAKES or not os.path.exists(P("voice", TAKES[l["key"]]["file"]))]


# ---------- free stand-ins
def mac_voices():
    out = subprocess.run(["say", "-v", "?"], capture_output=True, text=True).stdout
    return [m.group(1).strip() for m in re.finditer(r"(?m)^(.+?)\s+en[_-]\w+\s+#", out)]


def standin(lines):
    todo, cfg, osname = need(lines), film().get("voices", {}), platform.system()
    if not todo:
        return print("every line already has a take")
    have = mac_voices() if osname == "Darwin" else []
    pool = [v for v in ("Daniel", "Karen", "Fred", "Moira", "Ralph", "Rishi", "Tessa", "Samantha") if v in have] or have[:8]
    cast = list(dict.fromkeys(l["who"] for l in lines if l["who"] != "NARRATOR"))
    esp = shutil.which("espeak-ng") or shutil.which("espeak")
    kinds = set()
    for l in todo:
        c, i = cfg.get(l["who"], {}), 0 if l["who"] == "NARRATOR" else 1 + cast.index(l["who"])
        rate, tmp = int(c.get("rate", 165)), P("voice", "_tmp.wav")
        os.makedirs(P("voice"), exist_ok=True)
        if osname == "Darwin" and pool:
            v = c.get("computer") if c.get("computer") in have else pool[i % len(pool)]
            tmp = P("voice", "_tmp.aiff")
            subprocess.run(["say", "-v", v, "-r", str(rate), "-o", tmp, l["text"]], check=True)
            kind = "standin"
        elif osname == "Windows":
            ps = ("Add-Type -AssemblyName System.Speech;$s=New-Object System.Speech.Synthesis.SpeechSynthesizer;$v=@($s.GetInstalledVoices()|%{$_.VoiceInfo.Name});"
                  f"$s.SelectVoice($v[{i}%$v.Count]);$s.Rate={max(-10, min(10, round((rate - 180) / 15)))};$s.SetOutputToWaveFile($env:VO_OUT);$s.Speak($env:VO_TEXT);$s.Dispose()")
            subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=True, env={**os.environ, "VO_OUT": tmp, "VO_TEXT": l["text"]})
            kind = "standin"
        elif esp:
            subprocess.run([esp, "-v", ["en-gb", "en-us+f3", "en-gb+m3", "en-us+m7", "en-gb+f2"][i % 5], "-s", str(rate), "-w", tmp, "--", l["text"]], check=True)
            kind = "standin"
        else:   # no computer voice here: silence of about the right length, so the pictures can still be timed
            import wave
            with wave.open(tmp, "wb") as w:
                w.setnchannels(1); w.setsampwidth(2); w.setframerate(16000)
                w.writeframes(b"\0\0" * int(16000 * (len(l["text"].split()) / 2.6 + .3)))
            kind = "silence"
        put(l, tmp, kind, move=True)
        kinds.add(kind)
    print(f"{len(todo)} line(s) now have a stand-in" + (" (silent: no computer voice was found on this machine)" if "silence" in kinds else "") + ". Next: python3 tools/timeline.py")


# ---------- your own recordings
def use(lines, n, path):
    if not (1 <= n <= len(lines)):
        sys.exit(f"there is no line {n}; the script has {len(lines)}")
    if not os.path.exists(path) or not path.lower().endswith(EXT):
        sys.exit(f"{path} is not a sound file I can find ({', '.join(EXT)})")
    put(lines[n - 1], path, "recorded")
    print(f"line {n} ({lines[n - 1]['who']}): {os.path.basename(path)}")


# ---------- ElevenLabs
def key():
    k = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    f = os.environ.get("ELEVENLABS_KEY_FILE", "").strip()
    if not k and f and os.path.exists(os.path.expanduser(f)):
        with open(os.path.expanduser(f), encoding="utf-8") as fh:
            body = fh.read().strip()
        m = re.search(r"(?m)^\s*(?:export\s+)?ELEVENLABS_API_KEY\s*=\s*[\"']?([^\"'\s]+)", body)
        k = m.group(1) if m else body.split()[0] if body else ""
    if not k:
        sys.exit("No ElevenLabs key. Set ELEVENLABS_API_KEY yourself in your terminal, or put the key in a file outside this folder and set ELEVENLABS_KEY_FILE to its path. Do not paste it into a chat.")
    return k


def ask(path, body=None):
    q = urllib.request.Request("https://api.elevenlabs.io" + path, data=json.dumps(body).encode() if body else None, headers={"xi-api-key": key(), "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(q, timeout=120) as r:
            return r.read()
    except urllib.error.HTTPError as e:
        sys.exit(f"ElevenLabs answered {e.code}: {e.read().decode(errors='replace')[:300]}")


def eleven(lines, go, again):
    cfg = film().get("voices", {})
    todo = [lines[n - 1] for n in again if 1 <= n <= len(lines)] if again else [l for l in lines if TAKES.get(l["key"], {}).get("source") in (None, "standin", "silence") or not os.path.exists(P("voice", TAKES[l["key"]]["file"]))]
    if not todo:
        return print("nothing to record: every line has a real take")
    lack = sorted({l["who"] for l in todo if not cfg.get(l["who"], {}).get("eleven")})
    total = sum(len(l["text"]) for l in todo)
    for l in todo:
        print(f"{l['n']:3}  {l['who']:12} {len(l['text']):5} characters  {l['text'][:70]}")
    print(f"{len(todo)} line(s), about {total} characters of ElevenLabs credit")
    if lack:
        sys.exit("No voice chosen for: " + ", ".join(lack) + '. Add it in film.json, e.g. "voices": {"' + lack[0] + '": {"eleven": "<voice id>"}} (tools/voice.py voices lists yours).')
    ok, msg = gate()
    if not ok:
        sys.exit("Not recording: the script is not approved.\n" + msg)
    if not go:
        return print("Nothing recorded yet. Add --go to record them.")
    for l in todo:
        c = cfg[l["who"]]
        model = c.get("model", "eleven_multilingual_v2" if l["who"] == "NARRATOR" else "eleven_v3")
        text = f"[{l['tone']}] {l['text']}" if l["tone"] and "v3" in model else l["text"]
        body = {"text": text, "model_id": model, "voice_settings": c.get("settings", {"stability": .5, "similarity_boost": .75})}
        data = ask(f"/v1/text-to-speech/{c['eleven']}?output_format=mp3_44100_128", body)
        with open(P("voice", "_tmp.mp3"), "wb") as f:
            f.write(data)
        put(l, P("voice", "_tmp.mp3"), "elevenlabs", move=True)
        print(f"recorded line {l['n']} ({l['who']})")
    print("Next: python3 tools/timeline.py, and listen to every new line")


def main(a):
    lines = script()
    if not a or a[0] == "list":
        for l in lines:
            t = TAKES.get(l["key"])
            print(f"{l['n']:3}  {l['who']:12} {(t or {}).get('source', 'NOTHING YET'):11} {('[' + l['tone'] + '] ') if l['tone'] else ''}{l['text'][:90]}")
    elif a[0] == "standin":
        standin(lines)
    elif a[0] == "use" and len(a) == 3:
        use(lines, int(a[1]), a[2])
    elif a[0] == "folder" and len(a) == 2:
        got = [(int(re.match(r"\d+", f).group()), f) for f in sorted(os.listdir(a[1])) if re.match(r"\d+", f) and f.lower().endswith(EXT)]
        for n, f in got:
            use(lines, n, os.path.join(a[1], f))
        print(f"{len(got)} recording(s) taken in")
    elif a[0] == "eleven":
        eleven(lines, "--go" in a, [int(x) for x in a[a.index("--again") + 1:] if x.isdigit()] if "--again" in a else [])
    elif a[0] == "voices":
        for v in json.loads(ask("/v1/voices"))["voices"]:
            print(f"{v['voice_id']}  {v['name']}  {', '.join(str(x) for x in (v.get('labels') or {}).values())}")
    else:
        sys.exit(__doc__)


if __name__ == "__main__":
    main(sys.argv[1:])
