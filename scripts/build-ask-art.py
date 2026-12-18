#!/usr/bin/env python3
"""The V2 S2 “Soruş və hazırla” pictures (owner 18 Dec 2026) → images-remote/shared/*.webp + src/data/screens/askArt.ts.

Owner's rule (18 Dec 2026, AGENTS 12): no code-drawn things on a lesson screen — the cups, the milk jug and the sugar bowl
are the approved illustrations, cut from the owner's ChatGPT sheet docs/ekran-v2/vizual/chatgpt/props_coffee.webp (its
background is already transparent: the crops are the sheet's own pixels, trimmed to their alpha box, never redrawn).
The tea cup is the app's own assets/screens/l1/tea_cup.webp (L1, inside the app), not a new file. The new pictures are
Bölmə 6's, so they are NOT inside the app (AGENTS 16, SAHIB_QERARLARI §7): images-remote/shared/ — the one library of every
course language (no words in them), downloaded when the unit opens (src/data/remoteImageFiles.ts, src/utils/remoteImages.ts).
askArt.ts names them `{ remote: id }`; a picture inside the app is its require() (a number on a phone, not on the web).
  • coffee_black / coffee_milk: the same cup, aligned to one box (measured shift, below), so milk going in is one
    picture fading into the other — the colour change is the illustration's own;
  • milk_jug, sugar_bowl: trimmed to their alpha box.
Measured points (fractions of each picture) for the effects the code draws: the drink's surface (the milk stream's end,
the sugar's ripple), the jug's spout, the bowl's opening.
Tessa's table pose (SAHIB_QERARLARI §1): the owner makes it. Drop the new picture in as
docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table_final.png (1024×1536, the same canvas and head as p2_<who>_table.png)
and run this script: it checks that the head is the talking face's (the mouth layers must fit) and writes
images-remote/shared/table_tessa.webp + ASK_POSE.F; then set table_tessa `ready: true` in src/data/remoteImageFiles.ts.
Until then ASK_POSE.F is absent and S2 shows her talking face.
  python3 scripts/build-ask-art.py          write the pictures and askArt.ts
  python3 scripts/build-ask-art.py --check  fail when askArt.ts or a picture is not what this script makes
"""
import io, os, sys
import numpy as np
from PIL import Image, ImageChops, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEET = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/props_coffee.webp')
TEA = 'assets/screens/l1/tea_cup.webp'
TESSA = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table_final.png')
OUT = 'images-remote/shared'
TS = os.path.join(ROOT, 'src/data/screens/askArt.ts')
W = 300                      # picture width in pixels: ≥ 3.9 px/pt at the largest cup (76 pt), AGENTS 16 keeps it small
Q = 82
# The sheet's cells (1536×1024, 3×2 of 512): the alpha boxes, measured 18 Dec 2026 (alpha > 8).
BLACK = (50, 81, 496, 468)   # black coffee: its own box (51,81,495,466) ∪ the milk cup's moved by MILK_DX
MILK_DX = -8 + 512           # the milk cup lies 8 px further left in its cell (best alpha overlap, 0.8 % mismatch)
JUG = (1094, 111, 1462, 458)
BOWL = (71, 561, 462, 954)
# Measured on the sheet / tea_cup (pixels): drink surfaces (centre, radii), the spout tip, the bowl's opening.
COFFEE_SURFACE = (264, 186, 126, 63)    # dark coffee inside the rim (138–390 × 123–249)
TEA_SURFACE = (128, 146, 92, 26)        # tea inside the rim (36–220 × 122–170)
SPOUT = (1096, 150)
BOWL_MOUTH = (301, 751)                 # the cubes' middle
FACE_CROP, FACE_SIZE, FACE_MAX_ERR = 1024, 600, 4.0  # as scripts/build-table-art.py
POSE_H = 700


def webp(im):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=Q, method=6); return b.getvalue()


def sized(im):
    return im.resize((W, round(im.size[1] * W / im.size[0])), Image.LANCZOS)


def build():
    sheet = Image.open(SHEET).convert('RGBA')
    if sheet.size != (1536, 1024): sys.exit(f'build-ask-art: props_coffee.webp is {sheet.size}, not (1536, 1024)')
    a = np.array(sheet)[..., 3] > 128
    # The two cups must still line up (the fade from black to milk would jump otherwise).
    b, m = a[0:512, 0:512], np.roll(a[0:512, 512:1024], 8, 1)
    if (b ^ m).sum() > 0.015 * b.sum(): sys.exit('build-ask-art: the black and the milk cup no longer line up')
    files, art = {}, {}
    x0, y0, x1, y1 = BLACK
    bw, bh = x1 - x0, y1 - y0
    for name, box in [('coffee_black', BLACK), ('coffee_milk', (x0 + MILK_DX, y0, x1 + MILK_DX, y1)), ('milk_jug', JUG), ('sugar_bowl', BOWL)]:
        im = sized(sheet.crop(box))
        files[f'{OUT}/{name}.webp'] = (webp(im), im.size)
    tea = Image.open(os.path.join(ROOT, TEA))
    r = lambda v: f'{v:.4f}'.rstrip('0').rstrip('.')
    cx, cy, rx, ry = COFFEE_SURFACE
    coffee_s = (r((cx - x0) / bw), r((cy - y0) / bh), r(rx / bw), r(ry / bh))
    tx, ty, trx, try_ = TEA_SURFACE
    tw, th = tea.size
    tea_s = (r(tx / tw), r(ty / th), r(trx / tw), r(try_ / th))
    jx0, jy0, jx1, jy1 = JUG
    bx0, by0, bx1, by1 = BOWL
    ratio = lambda n: r(files[f'{OUT}/{n}.webp'][1][0] / files[f'{OUT}/{n}.webp'][1][1])
    pose = None
    if os.path.exists(TESSA):
        t = Image.open(TESSA).convert('RGBA')
        if t.size != (1024, 1536): sys.exit(f'build-ask-art: p2_tessa_table_final.png is {t.size}, not (1024, 1536)')
        base = Image.open(os.path.join(ROOT, 'assets/characters/talk/tessa/base.webp')).convert('RGBA')
        top = Image.new('RGBA', t.size, (255, 255, 255, 255)); top.alpha_composite(t)
        top = top.convert('RGB').crop((0, 0, FACE_CROP, FACE_CROP)).resize((FACE_SIZE, FACE_SIZE), Image.LANCZOS)
        flat = Image.new('RGBA', base.size, (255, 255, 255, 255)); flat.alpha_composite(base)
        err = sum(ImageStat.Stat(ImageChops.difference(flat.convert('RGB'), top)).mean) / 3
        if err > FACE_MAX_ERR: sys.exit(f'build-ask-art: Tessa: the talking face is not this picture ({err:.1f} > {FACE_MAX_ERR}) — her head must be 09-Tessa-neutral’s')
        im = t.resize((round(1024 * POSE_H / 1536), POSE_H), Image.LANCZOS)
        files[f'{OUT}/table_tessa.webp'] = (webp(im), im.size)
        pose = 'table_tessa'
    lines = [
        '// Made by scripts/build-ask-art.py — do not edit by hand.',
        '// V2 S2 “Soruş və hazırla”: the approved illustrations (props_coffee.webp crops, the L1 tea cup) and the points the',
        '// effects need, as fractions of each picture: the drink’s surface (centre x, y; radii rx, ry), the spout, the opening.',
        '// `src`: { remote: id } is a picture downloaded with the unit (src/data/remoteImageFiles.ts); anything else is a picture',
        '// inside the app (its require()).',
        '',
        'export type ArtSrc = number | { remote: string };',
        'export interface DrinkArt { src: ArtSrc; /** with the thing added (milk), the same box */ mixed?: ArtSrc; ratio: number; surface: { x: number; y: number; rx: number; ry: number } }',
        'export const ASK_CUP: Record<\'coffee\' | \'tea\', DrinkArt> = {',
        f"  coffee: {{ src: {{ remote: 'coffee_black' }}, mixed: {{ remote: 'coffee_milk' }}, ratio: {ratio('coffee_black')}, surface: {{ x: {coffee_s[0]}, y: {coffee_s[1]}, rx: {coffee_s[2]}, ry: {coffee_s[3]} }} }},",
        f"  tea: {{ src: require('../../../{TEA}'), ratio: {r(tw / th)}, surface: {{ x: {tea_s[0]}, y: {tea_s[1]}, rx: {tea_s[2]}, ry: {tea_s[3]} }} }},",
        '};',
        '/** The thing to add; `lip`: where it pours from (the jug’s spout, the bowl’s opening). */',
        'export const ASK_ADD: Record<\'milk\' | \'sugar\', { src: ArtSrc; ratio: number; lip: { x: number; y: number } }> = {',
        f"  milk: {{ src: {{ remote: 'milk_jug' }}, ratio: {ratio('milk_jug')}, lip: {{ x: {r((SPOUT[0] - jx0) / (jx1 - jx0))}, y: {r((SPOUT[1] - jy0) / (jy1 - jy0))} }} }},",
        f"  sugar: {{ src: {{ remote: 'sugar_bowl' }}, ratio: {ratio('sugar_bowl')}, lip: {{ x: {r((BOWL_MOUTH[0] - bx0) / (bx1 - bx0))}, y: {r((BOWL_MOUTH[1] - by0) / (by1 - by0))} }} }},",
        '};',
        '/** Table poses made for S2 (the same canvas and scale as tableArt.ts). Tessa’s comes with the owner’s picture',
        ' *  (p2_tessa_table_final.png); until then she is shown by her talking face. */',
        'export const ASK_POSE: Partial<Record<\'F\', ArtSrc>> = {' + (f" F: {{ remote: '{pose}' }} " if pose else '') + '};',
        '',
    ]
    return files, '\n'.join(lines)


if __name__ == '__main__':
    files, ts = build()
    if '--check' in sys.argv:
        bad = []
        if not os.path.exists(TS) or open(TS, encoding='utf8').read() != ts: bad.append('src/data/screens/askArt.ts')
        for p in files:
            if not os.path.exists(os.path.join(ROOT, p)): bad.append(f'{p} (yoxdur)')
        if bad: sys.exit('build-ask-art: köhnədir — python3 scripts/build-ask-art.py: ' + ', '.join(bad))
        print('build-ask-art: OK')
    else:
        total = 0
        for p, (data, size) in files.items():
            os.makedirs(os.path.dirname(os.path.join(ROOT, p)), exist_ok=True)
            open(os.path.join(ROOT, p), 'wb').write(data); total += len(data)
            print(f'{p}: {size[0]}×{size[1]}, {len(data) / 1024:.1f} KB')
        open(TS, 'w', encoding='utf8').write(ts)
        print(f'cəmi: {total / 1024:.1f} KB → {os.path.relpath(TS, ROOT)}')
