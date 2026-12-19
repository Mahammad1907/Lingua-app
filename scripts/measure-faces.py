#!/usr/bin/env python3
"""Measure the head box of every chat-avatar picture (src/data/faceBoxes.json).

BilTalk avatar standard (owner, 16 Dec 2026: nothing cropped by eye). The crop of a face is never written by hand: this
script finds, in the picture's own pixels,
  top    — the first row of the figure (top of the hair),
  widest — the widest row of face skin (ears / cheeks) in the upper half,
  chin   — the last row of face skin below it (skin is looked for only inside the widest row's span, so a raised hand
           does not count); under the chin there must be at least 2 rows with no skin (the chin's shadow line),
  axis   — the face's centre line: the middle of the widest row,
  left / right — the figure's (hair's) outer columns between top and chin, so the check can see the head fits the circle.
It FAILS LOUDLY when a picture does not look like that (no skin found, no shadow line, chin too wide, odd proportions):
then the picture needs a manual decision, never a hand-written crop.
The app turns these into the circle crop with one rule for everyone (src/components/design/avatarStandard.ts).
  python3 scripts/measure-faces.py          write faceBoxes.json (after adding or changing a face picture)
  python3 scripts/measure-faces.py --check  measure again and compare with faceBoxes.json (check-avatars runs this)
"""
import hashlib, json, os, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
FACES = {  # key → (picture, skin colour range). Add a character here, then run the script.
    # closed mouth, soft smile: a still avatar does not talk (owner)
    'bun': ('assets/screens/r1/bun_neutral.webp', {'r': (200, 256), 'g': (140, 200), 'b': (90, 160), 'rb': 60}),
    # the café's waiter (18 Dec 2026): his table pose, the same picture as the S1 / S3 scene (no second file)
    'cafeman': ('assets/screens/l1/table_cafeman.webp', {'r': (200, 256), 'g': (140, 200), 'b': (90, 160), 'rb': 60}),
    # the office colleague (S1 u6d4_c08@review, 18 Dec 2026): her table pose, the same picture as the scene
    'glasses': ('assets/screens/l1/table_glasses.webp', {'r': (200, 256), 'g': (140, 200), 'b': (90, 160), 'rb': 60}),
    # Ali, the curly face (19 Dec 2026, L1.tap d3_c05): his R1 still pose, closed mouth (as bun)
    'curly': ('assets/screens/r1/curly_neutral.webp', {'r': (200, 256), 'g': (140, 200), 'b': (90, 160), 'rb': 60}),
}

def measure(key, path, tone):
    im = Image.open(os.path.join(ROOT, path)).convert('RGBA')
    w, h = im.size
    px = im.load()
    def skin(p):
        r, g, b, a = p
        return a > 200 and tone['r'][0] <= r < tone['r'][1] and tone['g'][0] < g < tone['g'][1] and tone['b'][0] < b < tone['b'][1] and r - b > tone['rb']
    def fail(msg):
        sys.exit(f'measure-faces: {key} ({path}): {msg} — decide by hand with the owner, do not write a crop')
    top = next(y for y in range(h) if any(px[x, y][3] > 128 for x in range(w)))
    rows = []
    for y in range(h):
        xs = [x for x in range(w) if skin(px[x, y])]
        rows.append((min(xs), max(xs)) if xs else None)
    upper = [y for y in range(h // 2) if rows[y]]
    if not upper:
        fail('no face skin found (another skin tone? give the character its own range in FACES)')
    widest = max(upper, key=lambda y: rows[y][1] - rows[y][0])
    lo, hi = rows[widest]
    full = hi - lo
    def span(y, prev=None):  # skin of this row inside the widest row's span only
        xs = [x for x in range(lo, hi + 1) if skin(px[x, y])]
        if xs and prev:
            # Only the skin joined to the row above (its runs touch the row above's span): a lit edge of the neck beside
            # the chin (curly, 19 Dec 2026: x 163 / 224 under his chin) is not the face going on.
            runs, a = [], xs[0]
            for i in range(1, len(xs) + 1):
                if i == len(xs) or xs[i] != xs[i - 1] + 1:
                    runs.append((a, xs[i - 1]))
                    if i < len(xs): a = xs[i]
            xs = [v for r in runs if r[0] <= prev[1] and r[1] >= prev[0] for v in r]
        return (min(xs), max(xs)) if xs else None
    chin, s = widest, span(widest)
    while chin + 1 < h and span(chin + 1, s):
        chin += 1; s = span(chin, s)
    if any(span(y, s) for y in range(chin + 1, min(h, chin + 3))):
        fail('no clear line under the chin')
    if (s[1] - s[0]) > 0.35 * full:
        fail(f'the chin row is too wide ({s[1] - s[0]} of {full}) — the neck is not separated')
    ratio = (chin - widest) / max(1, widest - top)
    if not 0.25 <= ratio <= 0.8:
        fail(f'odd head proportions (chin below the widest row: {ratio:.2f} of the head above it)')
    axis = round((lo + hi) / 2)
    xs = [x for y in range(top, chin + 1) for x in range(w) if px[x, y][3] > 128]
    sha = hashlib.sha1(open(os.path.join(ROOT, path), 'rb').read()).hexdigest()
    return {'file': path, 'w': w, 'h': h, 'top': top, 'chin': chin, 'axis': axis, 'left': min(xs), 'right': max(xs), 'sha1': sha}

out = {k: measure(k, p, t) for k, (p, t) in FACES.items()}
dst = os.path.join(ROOT, 'src/data/faceBoxes.json')
if '--check' in sys.argv:
    saved = json.load(open(dst))
    if saved != out:
        sys.exit('measure-faces --check: faceBoxes.json differs from a fresh measurement — run python3 scripts/measure-faces.py (never edit it by hand)')
    print(f'measure-faces --check: ok ({len(out)})')
else:
    with open(dst, 'w') as f:
        json.dump(out, f, indent=2)
        f.write('\n')
    for k, v in out.items():
        print(k, v)
