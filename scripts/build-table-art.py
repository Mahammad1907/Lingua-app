#!/usr/bin/env python3
"""The V2 L1 “Kimə?” pictures (17 Dec 2026) → assets/screens/l1/*.webp + src/data/screens/tableArt.ts.

From the owner's ChatGPT Paket 2/3 art (docs/ekran-v2/vizual/chatgpt/sehne):
  • the people at the table (p2_<who>_table.png): hands and fingers on the table, the whole 1024×1536 canvas kept, so
    every person is drawn at the same pixel scale (heads at the same height, ±2 px — measured when the art came in);
  • the “Thanks!” mouth, a small layer laid over the same picture — never a second pose, so nobody jumps:
      bun, cafeman: cut from Paket 1's talk pose (p1_<who>_talk.png), which differs from the neutral pose only in the
        mouth (measured here: the difference box), and whose head is the table pose's head pixel for pixel;
      ilora, lamir: the talking face's own mouth “A” (assets/characters/talk/<who>/A.webp, no new file) — that face's
        base is the top square of this same picture (scripts/build-talking-faces.py); the check measures it;
  • the places: the course lounge (p3_course_lounge) and the café (p3_cafe_counter).
Sizes are small on purpose (AGENTS 16): people 700 px high (3 px/pt on the widest phone's column), places 1024 wide.
  python3 scripts/build-table-art.py          write the pictures and tableArt.ts
  python3 scripts/build-table-art.py --check  fail when tableArt.ts or a picture is not what this script makes
"""
import io, os, re, sys
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/sehne')
OUT = 'assets/screens/l1'
TS = os.path.join(ROOT, 'src/data/screens/tableArt.ts')
WHO = ['cafeman', 'bun', 'ilora', 'lamir']
P1 = ['cafeman', 'bun']          # talk mouth from Paket 1
FACE = ['ilora', 'lamir']        # talk mouth from the talking face
PLACES = {'course': 'course_lounge', 'cafe': 'cafe_counter'}
H = 700                          # people: picture height in pixels
BG_W = 1024                      # places: picture width in pixels
CANVAS = (1024, 1536)
PAD = 6                          # pixels (of the 1024 canvas) round the mouth's difference box
FACE_CROP, FACE_SIZE = 1024, 600 # build-talking-faces.py: the top square, at 600 px
FACE_MAX_ERR = 4.0               # mean |difference| (0–255) between the talking face's base and this picture's top square
                                 # (measured 17 Dec: aligned ilora 2.3, lamir 3.3; lamir 3 px off 5.6 — must fail)


def webp(im, q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return b.getvalue()


def load(name):
    im = Image.open(os.path.join(SRC, name)).convert('RGBA')
    if im.size != CANVAS: sys.exit(f'build-table-art: {name} is {im.size}, not {CANVAS}')
    return im


def diff_box(a, b):
    return ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 24 else 0).getbbox()


def build():
    files, art = {}, {}
    k = H / CANVAS[1]
    W = round(CANVAS[0] * k)
    for who in WHO:
        table = load(f'p2_{who}_table.png')
        files[f'{OUT}/table_{who}.webp'] = webp(table.resize((W, H), Image.LANCZOS), 80)
        if who in P1:
            neutral, talk = load(f'p1_{who}_neutral.png'), load(f'p1_{who}_talk.png')
            head = (0, 0, CANVAS[0], 700)
            if diff_box(neutral.crop(head), table.crop(head)) is not None:
                sys.exit(f'build-table-art: {who}: the table pose head is not Paket 1’s head — the mouth would not fit')
            box = diff_box(talk, neutral)
            if box is None: sys.exit(f'build-table-art: {who}: talk = neutral')
            x0, y0, x1, y1 = box[0] - PAD, box[1] - PAD, box[2] + PAD, box[3] + PAD
            # The patch at the picture's own scale, cut from a talk pose resized the same way (no seam at its edge).
            small = talk.resize((W, H), Image.LANCZOS)
            sx0, sy0, sx1, sy1 = int(x0 * k), int(y0 * k), -(-x1 * k // 1), -(-y1 * k // 1)
            sx1, sy1 = int(sx1), int(sy1)
            files[f'{OUT}/table_{who}_talk.webp'] = webp(small.crop((sx0, sy0, sx1, sy1)), 90)
            art[who] = (f'{OUT}/table_{who}_talk.webp', sx0 / W, sy0 / H, (sx1 - sx0) / W, (sy1 - sy0) / H)
        else:
            # The talking face's base must be this picture's top square (measured, not assumed).
            base = Image.open(os.path.join(ROOT, f'assets/characters/talk/{who}/base.webp')).convert('RGB')
            top = Image.new('RGBA', CANVAS, (255, 255, 255, 255)); top.alpha_composite(table)
            top = top.convert('RGB').crop((0, 0, FACE_CROP, FACE_CROP)).resize((FACE_SIZE, FACE_SIZE), Image.LANCZOS)
            flat = Image.new('RGBA', base.size, (255, 255, 255, 255))
            flat.alpha_composite(Image.open(os.path.join(ROOT, f'assets/characters/talk/{who}/base.webp')).convert('RGBA'))
            err = sum(ImageStat.Stat(ImageChops.difference(flat.convert('RGB'), top)).mean) / 3
            if err > FACE_MAX_ERR: sys.exit(f'build-table-art: {who}: the talking face is not this picture ({err:.1f} > {FACE_MAX_ERR})')
            ts = open(os.path.join(ROOT, 'src/data/talkingFaces.ts'), encoding='utf8').read()
            m = re.search(rf"talk/{who}/A\.webp'\), x: ([\d.]+), y: ([\d.]+), w: ([\d.]+), h: ([\d.]+)", ts)
            if not m: sys.exit(f'build-table-art: {who}: no mouth A in talkingFaces.ts')
            x, y, w, h = map(float, m.groups())
            f = FACE_CROP / CANVAS[1]  # a fraction of the square → a fraction of the picture's height
            art[who] = (f'assets/characters/talk/{who}/A.webp', x, y * f, w, h * f)
    for key, name in PLACES.items():
        im = Image.open(os.path.join(SRC, f'p3_{name}.png')).convert('RGB')
        files[f'{OUT}/bg_{name}.webp'] = webp(im.resize((BG_W, round(im.size[1] * BG_W / im.size[0])), Image.LANCZOS), 80)

    r = lambda v: f'{v:.4f}'.rstrip('0').rstrip('.')
    lines = [
        '// Made by scripts/build-table-art.py — do not edit by hand.',
        '// The V2 L1 “Kimə?” pictures: each person at the table (the whole canvas, so all are drawn at one pixel scale) and',
        '// the “Thanks!” mouth laid over it (x, y, w, h: fractions of the person’s picture), and the places.',
        "import type { GiveArt } from './giveArt';",
        '',
        'export interface ArtLayer { src: number; x: number; y: number; w: number; h: number }',
        f'/** Every person’s picture is {W}×{H}: width ÷ height, and the height in pixels (for the sharpness rule, fit.ts PX_TARGET). */',
        f'export const TABLE_RATIO = {r(W / H)};',
        f'export const TABLE_PX = {H};',
        'export const TABLE_ART: Record<GiveArt, { src: number; talk: ArtLayer }> = {',
    ]
    for who in WHO:
        p, x, y, w, h = art[who]
        lines.append(f"  {who}: {{ src: require('../../../{OUT}/table_{who}.webp'), talk: {{ src: require('../../../{p}'), x: {r(x)}, y: {r(y)}, w: {r(w)}, h: {r(h)} }} }},")
    lines += ['};', 'export const TABLE_PLACE = {']
    for key, name in PLACES.items():
        lines.append(f"  {key}: require('../../../{OUT}/bg_{name}.webp'),")
    lines += ['};', '']
    return files, '\n'.join(lines)


if __name__ == '__main__':
    files, ts = build()
    if '--check' in sys.argv:
        bad = []
        if not os.path.exists(TS) or open(TS, encoding='utf8').read() != ts: bad.append('src/data/screens/tableArt.ts')
        for p in files:
            if not os.path.exists(os.path.join(ROOT, p)): bad.append(f'{p} (yoxdur)')
        if bad: sys.exit('build-table-art: köhnədir — python3 scripts/build-table-art.py: ' + ', '.join(bad))
        print('build-table-art: OK')
    else:
        total = 0
        for p, data in files.items():
            os.makedirs(os.path.dirname(os.path.join(ROOT, p)), exist_ok=True)
            open(os.path.join(ROOT, p), 'wb').write(data); total += len(data)
            print(f'{p}: {len(data) / 1024:.1f} KB')
        open(TS, 'w', encoding='utf8').write(ts)
        print(f'cəmi: {total / 1024:.1f} KB → {os.path.relpath(TS, ROOT)}')
