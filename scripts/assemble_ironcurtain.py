#!/usr/bin/env python3
"""Iron Curtain hybrid: cut the cartoon-atlas map renders into the film's MAP placeholder shots, frame-exact.
Every shot in films/IronCurtain/data/shots.json (written by tools/check.js) whose name starts with 'MAP' is replaced.
  python3 scripts/assemble_ironcurtain.py maps                      render the missing map pieces (out/icmap/NN.mp4)
  python3 scripts/assemble_ironcurtain.py cut INK.mp4 OUT.mp4       cut picture and mix sound
Sound: the film's continuous mix (voice, beds, hits) plus the map SFX only inside the map ranges, then loudnorm to -15 LUFS."""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
FPS, F, D = 30, 'films/IronCurtain', 'out/icmap'
S = json.load(open(F + '/data/shots.json')); fr = lambda t: round(t * FPS)
segs = [(s['name'].startswith('MAP'), fr(s['t0']), fr(s['t1'])) for s in S]; maps = [(a, b) for m, a, b in segs if m]
run = lambda c: subprocess.run(c, check=True)
if sys.argv[1] == 'maps':
    os.makedirs(D, exist_ok=True)
    for a, b in maps:
        o = f'{D}/{a:05d}_{b:05d}.mp4'
        if not os.path.exists(o.replace('.mp4', '.silent.mp4')): run(['node', 'scripts/render.mjs', '--sample', 'ironcurtain_map', '--w', '1920', '--h', '1080', '--workers', '4', '--from', f'{a / FPS:.5f}', '--to', f'{b / FPS:.5f}', '--out', o])
        print(o, flush=True)
else:
    ink, out = sys.argv[2:4]; inp, f, v = ['-i', ink], [], []; fmt = 'fps=30,scale=1920:1080,setsar=1,format=yuv420p'
    import glob
    for i, (m, a, b) in enumerate(segs):
        if m:
            g = [p for p in glob.glob(f'{D}/{a:05d}_{b:05d}*.silent.mp4')]; assert g, f'no map piece {a}-{b}: run maps first'; inp += ['-i', g[0]]
            f.append(f'[{len(inp) // 2 - 1}:v]{fmt},trim=end_frame={b - a},setpts=PTS-STARTPTS[v{i}]')
        else: f.append(f'[0:v]{fmt},trim=start_frame={a}:end_frame={b},setpts=PTS-STARTPTS[v{i}]')
    n = len(inp) // 2; inp += ['-i', F + '/audio/mix.wav', '-i', 'out/icmap_full.wav']
    gate = '+'.join(f'between(t,{a / FPS:.3f},{b / FPS:.3f})' for a, b in maps)
    f += [''.join(f'[v{i}]' for i in range(len(segs))) + f'concat=n={len(segs)}:v=1:a=0[v]', f'[{n}:a]aresample=48000,aformat=channel_layouts=stereo,volume=0.71[ia]', f"[{n + 1}:a]aresample=48000,aformat=channel_layouts=stereo,volume='0.5*({gate})':eval=frame[sa]", '[ia][sa]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-15:TP=-1.5:LRA=9[a]']
    run(['ffmpeg', '-v', 'error', '-y', *inp, '-filter_complex', ';'.join(f), '-map', '[v]', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', out]); print('wrote', out)
