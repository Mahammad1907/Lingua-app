#!/usr/bin/env python3
"""The V2 L1 “Kimə?” pictures (17 Dec 2026) → assets/screens/l1/*.webp + src/data/screens/tableArt.ts.

From the owner's ChatGPT Paket 2/3 art (docs/ekran-v2/vizual/chatgpt/sehne):
  • the people at the table (p2_<who>_table.png): hands and fingers on the table, the whole 1024×1536 canvas kept, so
    every person is drawn at the same pixel scale (heads at the same height, ±2 px — measured when the art came in);
  • the “Thanks!” mouth, a small layer laid over the same picture — never a second pose, so nobody jumps:
      bun, cafeman, glasses: cut from Paket 1's talk pose (p1_<who>_talk.png), which differs from the neutral pose only in the
        mouth (measured here: the difference box), and whose head is the table pose's head pixel for pixel;
      ilora, lamir: the talking face's own mouth “A” (assets/characters/talk/<who>/A.webp, no new file) — that face's
        base is the top square of this same picture (scripts/build-talking-faces.py); the check measures it;
  • the places: the course lounge (p3_course_lounge), the café (p3_cafe_counter) and the office (p3_office: S1
    u6d4_c08@review, the colleague = glasses, 18 Dec 2026 — no code-drawn silhouette, AGENTS 24);
  • the R1 “Oxu və et” party (18 Dec 2026, MUVEQQETI_VIZUALLAR_18DEK §3 C2/C5/C6) → assets/screens/r1: the guests from
    Paket 1 (p1_<who>_<pose>.png, the same heads as their table poses), one crop and one scale for all (R1_GUEST_CROP),
    the room at 1024 wide (chatgpt/bg_party_room.webp), the pink sticky note recoloured from the yellow one and the pin.
Sizes are small on purpose (AGENTS 16): people 700 px high (3 px/pt on the widest phone's column; the waiter 1050, he
stands 372 pt tall on S3), places 1024 wide.
  python3 scripts/build-table-art.py          write the pictures and tableArt.ts
  python3 scripts/build-table-art.py --check  fail when tableArt.ts or a picture is not what this script makes
"""
import io, os, re, sys
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/sehne')
OUT = 'assets/screens/l1'
TS = os.path.join(ROOT, 'src/data/screens/tableArt.ts')
WHO = ['cafeman', 'bun', 'glasses', 'ilora', 'lamir']
P1 = ['cafeman', 'bun', 'glasses']          # talk mouth from Paket 1
FACE = ['ilora', 'lamir']        # talk mouth from the talking face
PLACES = {'course': 'course_lounge', 'cafe': 'cafe_counter', 'office': 'office'}
H = 700                          # people: picture height in pixels (the smallest: TABLE_PX)
H_OF = {'cafeman': 1050}         # S3 draws the waiter 372 pt tall (S3Talk FIG_SCALE): 1050 / 372 = 2.8 px/pt
BG_W = 1024                      # places: picture width in pixels
CANVAS = (1024, 1536)
PAD = 6                          # pixels (of the 1024 canvas) round the mouth's difference box
R1 = 'assets/screens/r1'
VIZ = os.path.join(ROOT, 'docs/ekran-v2/vizual')
R1_GUESTS = ['bun_talk', 'bun_neutral', 'curly_neutral', 'glasses_neutral']  # only the poses the app shows (R1Boards, W1 face)
# One crop of the 1024×1536 canvas for every guest (one pixel scale: their heights stay true to each other). Rows 19–1458:
# 4 px above the highest hair (curly, row 23) and 1439 rows, so Nora's head (rows 48–633, measure-faces) is 0.4066 of the
# picture — the same share as the old 256×413 guests, so R1Boards' figure height (1.85 × strip) shows the same head size.
R1_GUEST_CROP = (0, 19, 1024, 1458)
R1_GUEST_W = 388                 # 388×545: R1Boards draws a guest 1.85 × 98 = 181.3 pt tall → 545 / 181.3 = 3.0 px/pt (PX_TARGET)
PIN_W = 72                       # the pin is drawn 18 pt wide (R1Boards PIN_W): 4 px/pt
PINK = (249, 201, 212)           # the pink note's paper (#F9C9D4, the colour R1 drew before)
PIN_TOKEN = 'purple'             # the pin's head (owner, 18 Dec 2026: dark purple): theme.ts `d.purple`, read from the file
FACE_CROP, FACE_SIZE = 1024, 800 # build-talking-faces.py: the top square, at 800 px (İlora, Lamir)
FACE_MAX_ERR = 4.0               # mean |difference| (0–255) between the talking face's base and this picture's top square
                                 # (measured 17 Dec: aligned ilora 2.3, lamir 3.3; lamir 3 px off 5.6 — must fail)


def webp(im, q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return b.getvalue()


def load(name):
    im = Image.open(os.path.join(SRC, name)).convert('RGBA')
    if im.size != CANVAS: sys.exit(f'build-table-art: {name} is {im.size}, not {CANVAS}')
    return im


def pink(im):
    """The yellow sticky note in pink: each pixel keeps its lightness relative to the paper's own colour (the median of
    the note), so the shading, the curl and the outline stay the drawing's; alpha is untouched."""
    # Plain Python (CI has Pillow, not numpy); the same numbers as the numpy version (median, round half to even).
    px = list(getattr(im, 'get_flattened_data', im.getdata)())
    lum = [r * 0.299 + g * 0.587 + b * 0.114 for r, g, b, _ in px]
    paper = sorted(l for l, p in zip(lum, px) if p[3] > 250)
    n = len(paper)
    l0 = paper[n // 2] if n % 2 else (paper[n // 2 - 1] + paper[n // 2]) / 2
    out = Image.new('RGBA', im.size)
    out.putdata([tuple(min(255, max(0, round(l / l0 * c))) for c in PINK) + (p[3],) for l, p in zip(lum, px)])
    return out


def theme_rgb(token):
    m = re.search(rf"^\s*{token}: '#([0-9A-Fa-f]{{6}})'", open(os.path.join(ROOT, 'src/components/design/theme.ts'), encoding='utf8').read(), re.M)
    if not m: sys.exit(f'build-table-art: theme.ts has no {token}')
    return tuple(int(m.group(1)[i:i + 2], 16) for i in (0, 2, 4))


def recolor_pin(im):
    """The orange pushpin's head in the theme's purple: only the warm (orange) pixels, each keeping its lightness relative
    to the head's own median, so the shading and the highlight stay the drawing's; the steel needle and alpha untouched."""
    col = theme_rgb(PIN_TOKEN)
    px = list(getattr(im, 'get_flattened_data', im.getdata)())
    warm = lambda p: p[3] > 0 and p[0] > p[2] + 40 and p[0] >= p[1]
    lum = [r * 0.299 + g * 0.587 + b * 0.114 for r, g, b, _ in px]
    head = sorted(l for l, p in zip(lum, px) if warm(p) and p[3] > 250)
    l0 = head[len(head) // 2]
    out = Image.new('RGBA', im.size)
    out.putdata([(tuple(min(255, max(0, round(l / l0 * c))) for c in col) + (p[3],)) if warm(p) else p for l, p in zip(lum, px)])
    return out


def diff_box(a, b):
    return ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 24 else 0).getbbox()


def build():
    files, art = {}, {}
    for who in WHO:
        h_ = H_OF.get(who, H)
        k = h_ / CANVAS[1]
        W = round(CANVAS[0] * k)
        table = load(f'p2_{who}_table.png')
        files[f'{OUT}/table_{who}.webp'] = webp(table.resize((W, h_), Image.LANCZOS), 80)
        if who in P1:
            neutral, talk = load(f'p1_{who}_neutral.png'), load(f'p1_{who}_talk.png')
            head = (0, 0, CANVAS[0], 700)
            if diff_box(neutral.crop(head), table.crop(head)) is not None:
                sys.exit(f'build-table-art: {who}: the table pose head is not Paket 1’s head — the mouth would not fit')
            box = diff_box(talk, neutral)
            if box is None: sys.exit(f'build-table-art: {who}: talk = neutral')
            x0, y0, x1, y1 = box[0] - PAD, box[1] - PAD, box[2] + PAD, box[3] + PAD
            # The patch at the picture's own scale, cut from a talk pose resized the same way (no seam at its edge).
            small = talk.resize((W, h_), Image.LANCZOS)
            sx0, sy0, sx1, sy1 = int(x0 * k), int(y0 * k), -(-x1 * k // 1), -(-y1 * k // 1)
            sx1, sy1 = int(sx1), int(sy1)
            files[f'{OUT}/table_{who}_talk.webp'] = webp(small.crop((sx0, sy0, sx1, sy1)), 90)
            art[who] = (f'{OUT}/table_{who}_talk.webp', sx0 / W, sy0 / h_, (sx1 - sx0) / W, (sy1 - sy0) / h_)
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

    # R1 party (C2, C5, C6).
    for name in R1_GUESTS:
        im = load(f'p1_{name}.png').crop(R1_GUEST_CROP)
        files[f'{R1}/{name}.webp'] = webp(im.resize((R1_GUEST_W, round(im.size[1] * R1_GUEST_W / im.size[0])), Image.LANCZOS), 80)
    room = Image.open(os.path.join(VIZ, 'chatgpt/bg_party_room.webp')).convert('RGB')
    if room.size != (BG_W, 1536): sys.exit(f'build-table-art: bg_party_room is {room.size}')
    files[f'{R1}/bg_party_room.webp'] = webp(room, 80)
    files[f'{R1}/sticky_note_pink.webp'] = webp(pink(Image.open(os.path.join(VIZ, 'cut/sticky_note.webp')).convert('RGBA')), 85)
    pin = recolor_pin(Image.open(os.path.join(VIZ, 'cut/pushpin.webp')).convert('RGBA'))
    files[f'{R1}/pushpin.webp'] = webp(pin.resize((PIN_W, round(pin.size[1] * PIN_W / pin.size[0])), Image.LANCZOS), 85)

    r = lambda v: f'{v:.4f}'.rstrip('0').rstrip('.')
    W0 = round(CANVAS[0] * H / CANVAS[1])
    lines = [
        '// Made by scripts/build-table-art.py — do not edit by hand.',
        '// The V2 L1 “Kimə?” pictures: each person at the table (the whole canvas, so all are drawn at one pixel scale) and',
        '// the “Thanks!” mouth laid over it (x, y, w, h: fractions of the person’s picture), and the places.',
        "import type { GiveArt } from './giveArt';",
        '',
        'export interface ArtLayer { src: number; x: number; y: number; w: number; h: number }',
        f'/** Every person’s picture is {W0}×{H} (the waiter {round(CANVAS[0] * H_OF["cafeman"] / CANVAS[1])}×{H_OF["cafeman"]}, the same 2:3 canvas): width ÷ height, and the smallest',
        '  *  height in pixels (for the sharpness rule, fit.ts PX_TARGET). */',
        f'export const TABLE_RATIO = {r(W0 / H)};',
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
