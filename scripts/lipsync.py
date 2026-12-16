#!/usr/bin/env python3
"""Mouth timeline from a voice recording (lip sync, 16 Dec 2026) — our own tool, nothing new inside the app.

The owner asked for mouths that follow the voice, “öz imkanlarımızla” (no Rive, no new app package). This script runs
on the computer when audio is made, never in the app. For each .m4a it writes a short text such as “X2B1A3O2X1”:
a mouth shape letter and how many 40 ms steps it lasts. The app (later) swaps the mouth picture by this text while
the sound plays. One line is ~30–80 bytes, so the app does not grow (AGENTS 16).

Six mouth shapes (the pictures come from SEKIL_PROMPTLARI_4_AGIZ.txt):
  X  closed, rest (silence, and m / b / p)          B  slightly open (soft sounds, s / t / n, quiet vowels)
  A  wide open (a in “fine”, “hi”)                  E  wide, teeth (i / e: “meet”, “yes”)
  O  round (o / u: “who”, “no”, “you”)              F  lower lip under the teeth (f / v) — only when the text has f/v
How: the sound is cut into 10 ms frames. Quiet frames are X. Frames with mostly high-frequency hiss are consonants (B,
or F when the line contains f/v). For voiced frames the first two formants (F1 = how open the jaw is, F2 = how far
forward the tongue is / how spread the lips are) are estimated with LPC and give A / E / O / B. Labels are smoothed
(no shape shorter than 80 ms except a closing X) and grouped into 40 ms steps.

Usage:
  python3 scripts/lipsync.py <file.m4a> [...]                 print the timeline of each file
  python3 scripts/lipsync.py --text "Hello!" <file.m4a>      the line's text (enables F)
  python3 scripts/lipsync.py --json out.json <files...>       write {file name: timeline}
Needs ffmpeg and numpy.
"""
import json
import os
import subprocess
import sys

import numpy as np

SR = 16000
HOP = 160            # 10 ms
WIN = 400            # 25 ms
STEP = 4             # output step = 4 frames = 40 ms
FEMALE = ('girl', 'mascot', 'strangerF', 'friend', 'narrator')  # voices with higher formants (role from the file name)


def decode(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 's16le', '-'],
                         check=True, capture_output=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64) / 32768.0


def formants(frame):
    """F1, F2 in Hz from a 16th-order LPC of one frame (autocorrelation method), or (0, 0)."""
    x = np.append(frame[0], frame[1:] - 0.97 * frame[:-1]) * np.hamming(len(frame))
    order = 16
    r = np.correlate(x, x, 'full')[len(x) - 1:len(x) + order]
    if r[0] <= 1e-9:
        return 0.0, 0.0
    a = np.zeros(order + 1); a[0] = 1.0; err = r[0]          # Levinson-Durbin
    for i in range(1, order + 1):
        k = -(r[i] + np.dot(a[1:i], r[i - 1:0:-1])) / err
        a[1:i] = a[1:i] + k * a[i - 1:0:-1]
        a[i] = k
        err *= (1 - k * k)
        if err <= 0:
            return 0.0, 0.0
    roots = [z for z in np.roots(a) if np.imag(z) > 0.01]
    found = []
    for z in roots:
        f = np.angle(z) * SR / (2 * np.pi)
        bw = -np.log(abs(z)) * SR / np.pi
        if 200 < f < 4000 and bw < 800:
            found.append(f)
    found.sort()
    return (found[0], found[1]) if len(found) >= 2 else ((found[0], 0.0) if found else (0.0, 0.0))


def label_frames(sig, female, has_fv):
    n = max(0, (len(sig) - WIN) // HOP + 1)
    if n == 0:
        return []
    frames = np.stack([sig[i * HOP:i * HOP + WIN] for i in range(n)])
    rms = np.sqrt((frames ** 2).mean(axis=1)) + 1e-9
    db = 20 * np.log10(rms)
    top = np.percentile(db, 95)
    spec = np.abs(np.fft.rfft(frames * np.hanning(WIN), axis=1)) ** 2
    freqs = np.fft.rfftfreq(WIN, 1 / SR)
    hf = spec[:, freqs >= 3500].sum(axis=1) / (spec.sum(axis=1) + 1e-12)
    k = 1.15 if female else 1.0                       # female formants are ~15 % higher
    # F only near an f/v of the text: a letter's share of the text ≈ its share of the spoken span
    # (without this every s / th / t hiss of a line with one f got the f/v mouth)
    loud = np.where(db >= max(top - 20, -50))[0]
    a, b = (loud[0], loud[-1]) if len(loud) > 1 else (0, max(1, n - 1))

    def near_fv(i):
        pos = (i - a) / max(1, b - a)
        return any(abs(pos - p) < 0.07 for p in has_fv)

    out = []
    for i in range(n):
        if db[i] < max(top - 20, -50):        # silence, breath, room tone
            out.append('X'); continue
        if hf[i] > 0.45:                              # hiss: s, f, sh, t release
            out.append('F' if near_fv(i) and db[i] < top - 6 else 'B'); continue
        if db[i] < top - 14:                 # quiet voiced: nasals m/n, weak syllables
            out.append('B'); continue
        f1, f2 = formants(frames[i])
        if not f1:
            out.append(out[-1] if out and out[-1] != 'X' else 'B'); continue   # no clear formant: keep the shape
        f1, f2 = f1 / k, (f2 or 1500 * k) / k
        if f1 > 620:
            out.append('A')
        elif f1 < 480 and f2 > 1850:
            out.append('E')
        elif f2 < 1250:
            out.append('O')
        else:
            out.append('B')
    return out


def smooth(labels):
    """Mode filter, then drop shapes shorter than 80 ms (a closing X of 40 ms stays: it is m / b / p).
    A tie goes to the shape heard first (dict.fromkeys keeps the order): with set() the winner followed Python's random
    string hash, so every build wrote a slightly different table (found 16 Dec 2026, Codex R1 Q4)."""
    if not labels:
        return []
    n = len(labels)
    lab = []
    for i in range(n):
        w = labels[max(0, i - 2):i + 3]
        lab.append(max(dict.fromkeys(w), key=w.count) if labels[i] != 'X' else 'X')
    steps = []                                        # 40 ms steps: the most common label in each step
    for i in range(0, n, STEP):
        w = lab[i:i + STEP]
        steps.append('X' if w.count('X') * 2 > len(w) else max(dict.fromkeys(x for x in w if x != 'X'), key=w.count))
    runs = []
    for s in steps:
        if runs and runs[-1][0] == s:
            runs[-1][1] += 1
        else:
            runs.append([s, 1])
    changed = True
    while changed and len(runs) > 1:                  # merge one-step blips (not X) into the longer neighbour
        changed = False
        for i, (s, c) in enumerate(runs):
            if c == 1 and s != 'X':
                left = runs[i - 1] if i > 0 else None
                right = runs[i + 1] if i + 1 < len(runs) else None
                target = max([r for r in (left, right) if r and r[0] != 'X'], key=lambda r: r[1], default=None)
                if target:
                    target[1] += 1; del runs[i]; changed = True; break
        merged = []
        for s, c in runs:
            if merged and merged[-1][0] == s:
                merged[-1][1] += c
            else:
                merged.append([s, c])
        runs = merged
    if runs and runs[0][0] != 'X':                    # start and end with a closed mouth
        runs.insert(0, ['X', 1])
    if runs and runs[-1][0] != 'X':
        runs.append(['X', 1])
    return runs


def timeline(path, text=''):
    role = os.path.basename(path).split('_')[0]
    letters = ''.join(ch for ch in text.lower() if ch.isalpha())
    has_fv = [i / max(1, len(letters) - 1) for i, ch in enumerate(letters)
              if ch in 'fv' or (ch == 'p' and letters[i + 1:i + 2] == 'h')]   # where f / v / ph sit (0..1)
    runs = smooth(label_frames(decode(path), role in FEMALE, has_fv))
    return ''.join(f'{s}{c}' for s, c in runs)


def main(argv):
    text, out, files = '', None, []
    i = 0
    while i < len(argv):
        if argv[i] == '--text':
            text = argv[i + 1]; i += 2
        elif argv[i] == '--json':
            out = argv[i + 1]; i += 2
        else:
            files.append(argv[i]); i += 1
    if not files:
        print(__doc__); return 1
    result = {}
    for f in files:
        result[os.path.basename(f)] = timeline(f, text)
        if not out:
            print(os.path.basename(f), result[os.path.basename(f)])
    if out:
        with open(out, 'w', encoding='utf-8') as fh:
            json.dump(result, fh, ensure_ascii=False, indent=0)
        print(f'{len(result)} files → {out}')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
