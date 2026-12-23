# Setup

Run `python3 tools/doctor.py` in the film folder. It lists what is there and what is missing and installs nothing. Tell the person what you are about to install and why before you install it.

On Windows, write `python` instead of `python3` if `python3` is not found.

| Needed for | Mac | Windows | Linux (Debian, Ubuntu) |
|---|---|---|---|
| Node.js 22.12 or newer | nodejs.org, or `brew install node` | nodejs.org, or `winget install OpenJS.NodeJS.LTS` | nodejs.org |
| Python 3.9 or newer | python.org, or `brew install python` | python.org, or `winget install Python.Python.3.12` | usually there |
| ffmpeg | `brew install ffmpeg` | `winget install Gyan.FFmpeg`, then a new terminal | `sudo apt install ffmpeg` |
| Chrome or Edge | google.com/chrome | Edge is already there | `sudo apt install chromium` |
| a draft voice | built in | built in | `sudo apt install espeak-ng` |

Then:

```bash
python3 -m pip install numpy faster-whisper
```

If pip answers "externally managed environment", make a separate one and use its Python for all tools of the film:

```bash
python3 -m venv ~/film-python
~/film-python/bin/python -m pip install numpy faster-whisper
```

`faster-whisper` is optional but worth it. With it, `timeline.py` listens to every recording, so cuts land on the real word and a wrong word is noticed. Its first run downloads a speech model of about 500 MB (`WHISPER_MODEL=base.en` is smaller and less exact). Without it, word times are estimated and can be off by a few tenths of a second.

Inside each film folder, once: `npm install`. It fetches one package, `puppeteer-core`, which drives the Chrome that is already on the computer.

## Programs in unusual places

`FFMPEG` and `CHROME` can hold the full path of the program to use.

## Voices

**Your own voice** costs nothing and is the most personal. Record each paragraph as one file named with its number from `python3 tools/voice.py list` (01.wav, 02.wav …) and run `python3 tools/voice.py folder <folder>`.

**ElevenLabs** needs a paid or free account of the person's own. The key is a password:

- They create it themselves on the ElevenLabs website, and restrict it to text to speech if the account allows that.
- They put it in a file outside the film folder and point to it: `export ELEVENLABS_KEY_FILE=~/.config/elevenlabs.env` (the file holds `ELEVENLABS_API_KEY=...`). `voice.py voices` also needs permission to read the voice list.
- Never ask them to paste the key into the chat, never print it, and never write it into a file of the film.

`python3 tools/voice.py voices` lists their voices. Put the chosen ids in `film.json`:

```json
"voices": { "NARRATOR": { "eleven": "<voice id>" }, "GUARD": { "eleven": "<voice id>", "model": "eleven_v3" } }
```

Use only voices the account may use, and clone a real person's voice only with that person's consent.

## `film.json`

```json
{ "name": "Bridge1066", "title": "The man on the bridge", "project": "Old Roads", "guard_root": "..", "language": "en",
  "voices": { "NARRATOR": { "computer": "Daniel", "rate": 165, "eleven": "" } },
  "timing": { "lead": 0.8, "gap": 0.4, "turn": 0.5, "tail": 2.4 } }
```

- `computer` and `rate` (words a minute) choose the free draft voice. On a Mac `say -v '?'` lists the names. A name that does not exist is replaced, and on Windows and Linux the tool picks voices itself. Give each speaker another one, so that you can tell them apart.
- `timing` may be left out. Seconds before the first word, between two paragraphs, when the speaker changes, and after the last word.
- `guard_root` is the folder in which the reports about all films of the channel are kept; `..` is the parent folder.

## When something does not start

| You see | Do this |
|---|---|
| "These words from shots.js are not in the script" | The script changed. Correct the phrase in `at(...)`, or run `timeline.py` again |
| "puppeteer-core is missing" | `npm install` in the film folder |
| "No Chrome, Edge or Chromium found" | Install one, or set `CHROME` |
| "a script file has an error" | The line above it names the file and the line number. Repair that one first |
| "Truncating packet of size …" during the render | Harmless: ffmpeg says it once for every two-second piece. Every frame is there |
| A black page in the browser | Open the browser console, or run `node tools/check.js`, which prints the reason |
| Everything is very slow | No graphics card is being used (common on servers and virtual machines). It works, only slower |
