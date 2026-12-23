"""Is this computer ready to make a film?   python3 tools/doctor.py
Lists what is there, what is missing and how to get it. It installs nothing."""
import importlib.util, os, platform, shutil, subprocess, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from film import P, film
mac, win = platform.system() == "Darwin", platform.system() == "Windows"
pick = lambda m, w, l: m if mac else w if win else l
bad = 0


def row(ok, what, fix="", must=True):
    global bad
    bad += (not ok and must)
    print(f"  {'ok     ' if ok else 'MISSING' if must else 'not yet'}  {what}" + (f"\n             -> {fix}" if not ok and fix else ""))


def ver(cmd):
    try:
        return subprocess.run(cmd, capture_output=True, text=True, timeout=30).stdout.strip().splitlines()[0]
    except Exception:
        return ""


print("Needed")
row(sys.version_info >= (3, 9), f"Python {platform.python_version()}", "install Python 3.9 or newer from python.org")
row(importlib.util.find_spec("numpy") is not None, "numpy", f'"{sys.executable}" -m pip install numpy')
n = ver(["node", "-v"])
row(bool(n) and tuple(map(int, n.lstrip("v").split(".")[:2])) >= (22, 12), f"Node.js {n}", "install the current LTS version (22.12 or newer) from nodejs.org")
row(os.path.isdir(P("node_modules", "puppeteer-core")), "puppeteer-core (drives the browser)", "run in the film folder: npm install")
row(bool(os.environ.get("FFMPEG") or shutil.which("ffmpeg")), "ffmpeg", pick("brew install ffmpeg", "winget install Gyan.FFmpeg   (then open a new terminal)", "sudo apt install ffmpeg"))
js = "const b=require('./tools/browser.js').findBrowser();process.stdout.write(b||'')"
b = subprocess.run(["node", "-e", js], cwd=P(), capture_output=True, text=True).stdout.strip() if n else ""
row(bool(b), "Chrome, Edge or Chromium" + (f"  ({os.path.basename(b)})" if b else ""), "install Google Chrome, or set CHROME to the program file of a Chromium browser")
print("Good to have")
row(importlib.util.find_spec("faster_whisper") is not None, "faster-whisper (hears when each word is spoken, and catches a wrong word)", f'"{sys.executable}" -m pip install faster-whisper   (the first run also downloads a speech model, about 500 MB)', False)
row(mac or win or bool(shutil.which("espeak-ng") or shutil.which("espeak")), "a free computer voice for drafts", "sudo apt install espeak-ng", False)
key = bool(os.environ.get("ELEVENLABS_API_KEY") or os.path.exists(os.path.expanduser(os.environ.get("ELEVENLABS_KEY_FILE") or "/-")))
row(key, "an ElevenLabs key (only if you want ElevenLabs voices; your own recordings work just as well)", "references/setup.md, 'Voices'", False)
row(film().get("project") not in ("", None, "My Channel"), "your channel's name in film.json", 'set "project" in film.json: only films of the same project are compared with each other', False)
print("\nReady." if not bad else f"\n{bad} thing(s) to install first.")
sys.exit(1 if bad else 0)
