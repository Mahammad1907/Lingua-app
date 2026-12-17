#!/usr/bin/env python3
"""Where the head sits in a “talk” pose compared with the same person's neutral pose (V2 L1, owner 17 Dec 2026: the
reaction pose must not make the person jump). Measured in the pictures' own pixels, never by eye:
  scale — the head's width (the figure's widest span over the head rows) in talk / neutral: 1.00 = drawn at the same size;
  shift — how far the head's centre line lies from the picture's centre, talk minus neutral, in neutral-picture pixels.
The app draws the talk picture at the neutral pose's pixel scale, bottoms together, and moves it by -shift so the head
stays where it was (src/data/screens/giveArt.ts GIVE_TALK_SHIFT).
  python3 scripts/measure-talk-poses.py          print the values
  python3 scripts/measure-talk-poses.py --check  fail when giveArt.ts does not hold them (check-screens runs this)
"""
import os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
POSES = {'bun': 'assets/screens/r1/bun_{}.webp', 'lamir': 'assets/screens/l1/lamir_{}.webp'}
HEAD = (60, 140)  # head rows (below the top of the hair, above the shoulders) in every pose of this set

def head(path):
    im = Image.open(os.path.join(ROOT, path)).convert('RGBA'); w, h = im.size; a = im.split()[3].load()
    centres, widths = [], []
    for y in range(*HEAD):
        xs = [x for x in range(w) if a[x, y] > 128]
        if xs: centres.append((xs[0] + xs[-1]) / 2); widths.append(xs[-1] - xs[0])
    if len(centres) < (HEAD[1] - HEAD[0]) * 0.9: sys.exit(f'measure-talk-poses: {path}: no head in rows {HEAD}')
    return w, h, sum(centres) / len(centres) - w / 2, sum(widths) / len(widths)

def values():
    out = {}
    for k, p in POSES.items():
        nw, nh, nc, nwd = head(p.format('neutral')); tw, th, tc, twd = head(p.format('talk'))
        scale = twd / nwd
        if not 0.95 <= scale <= 1.05: sys.exit(f'measure-talk-poses: {k}: talk head drawn at {scale:.2f}× — not the same size, decide with the owner')
        out[k] = round(tc - nc)
    return out

if __name__ == '__main__':
    v = values()
    if '--check' in sys.argv:
        src = open(os.path.join(ROOT, 'src/data/screens/giveArt.ts'), encoding='utf8').read()
        m = re.search(r'GIVE_TALK_SHIFT[^=]*=\s*\{([^}]*)\}', src)
        have = dict((k, int(n)) for k, n in re.findall(r'(\w+):\s*(-?\d+)', m.group(1))) if m else {}
        if have != v: sys.exit(f'measure-talk-poses: giveArt.ts GIVE_TALK_SHIFT {have} ≠ measured {v}')
        print('measure-talk-poses: OK', v)
    else: print(v)
