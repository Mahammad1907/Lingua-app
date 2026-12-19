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
Tessa's table pose (SAHIB_QERARLARI §1; the owner's pictures, 18 Dec 2026, docs/ekran-v2/vizual/chatgpt/yeni/):
table_tessa.png (1024×1536, the canvas and scale of the other table poses: hands on the table at the bottom), with
table_tessa_talk.png (only the mouth differs) and table_tessa_blink.png (only the eyes differ). Her head is NOT the
talking face's (measured: 39.6 mean difference), so she gets the strangers' two layers (as build-table-art.py): the
open mouth (shown while her own recording plays) and the closed eyes (the blinks). Only the layers are kept, at the
pose's own scale (AGENTS 16): the mouth from the strongly changed pixels (> 24 on a channel), 2 px round them, feathered
over 2 px more; the closed eyes the same way (the blink picture's faint re-drawn lighter skin, ≤ 24, stays out). All three are Bölmə 6's: images-remote/shared/table_tessa*.webp (ASK_POSE.F).
The sugar cube (sugar_cube.png): trimmed to its alpha box; S2 drops it from the bowl into the tea (the motion is code).
L1 “Hazırla” (u6d5_c08): salad_bowl.png and sandwich_plate.png (owner, 19 Dec 2026) trimmed to their alpha box, W wide.
  python3 scripts/build-ask-art.py          write the pictures and askArt.ts
  python3 scripts/build-ask-art.py --check  fail when askArt.ts or a picture is not what this script makes
"""
import io, os, sys
from PIL import Image, ImageChops, ImageFilter

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHEET = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/props_coffee.webp')
TEA = 'assets/screens/l1/tea_cup.webp'
NEW = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/yeni')
TESSA = os.path.join(NEW, 'table_tessa.png')
CUBE = os.path.join(NEW, 'sugar_cube.png')
PREP = ('salad_bowl', 'sandwich_plate')   # L1 “Hazırla”'s downloaded things (prepArt.ts)
CUBE_W = 96                  # the cube is drawn ≤ 0.2 of the cup (≤ 16 pt): 96 px is ≥ 6 px/pt
CHANGED, GROW, FEATHER = 24, 5, 5   # a changed pixel (> 24 on a channel); the layer: 2 px round it (MaxFilter 5), 2 px feathered
# Where the two layers may differ from the pose (measured 18 Dec 2026, owner's files): anything outside is an error.
MOUTH_BOX, EYES_BOX = (440, 470, 620, 600), (380, 340, 690, 480)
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
POSE_H = 700                 # as the other table poses (tableArt.ts TABLE_PX)


def fingertips(im):
    """The row under the lowest skin pixel (the hands' outline included): warm, red over blue, opaque — the skirt and
    the vest are blue-purple (measured: skirt ≈ 68,40,77; the fingertips' outline ≈ 135–150,68–82,42–60)."""
    px, (w, h) = im.load(), im.size
    for y in range(h - 1, -1, -1):
        for x in range(w):
            r, g, b, a = px[x, y]
            if a > 200 and r > 110 and r - b > 60 and r > g:
                # Sanity (measured 1476 of 1536): the hands rest in the lowest fifth, above the bottom edge; anything
                # else means a knee or a warm shadow was found, not the fingertips.
                if not h * 0.8 < y + 1 < h - 10: sys.exit(f'build-ask-art: fingertips at row {y + 1} of {h} — not the hands')
                return y + 1
    sys.exit('build-ask-art: no hands found in table_tessa.png')


def table_art():
    """build-table-art.py as a module (its listen_layers: one method for every table pose)."""
    import importlib.util
    spec = importlib.util.spec_from_file_location('build_table_art', os.path.join(ROOT, 'scripts/build-table-art.py'))
    mod = importlib.util.module_from_spec(spec); spec.loader.exec_module(mod)
    return mod


def webp(im, q=Q):
    b = io.BytesIO(); im.save(b, 'WEBP', quality=q, method=6); return b.getvalue()


def changed(a, b):
    """The pixels where `b` differs from `a` by more than CHANGED on a channel (white), as an L image."""
    d = ImageChops.difference(a, b).split(); m = d[0]
    for c in d[1:]: m = ImageChops.lighter(m, c)
    return m.point(lambda v: 255 if v > CHANGED else 0)


def inside(got, box):
    return got[0] >= box[0] and got[1] >= box[1] and got[2] <= box[2] and got[3] <= box[3]


def change_layer(a, b):
    """The open mouth (the closed eyes) over the pose `a`: `b`'s pixels where it changed strongly, 2 px round them,
    feathered out over 2 px more; transparent elsewhere (the pose's own skin shows through, so nothing shifts). The blink
    picture's faint re-drawn lighter skin round the eyes (≤ 24) stays out but for that thin ring. Alpha follows the pose's.
    (build-table-art.py's eye_layer refills the skin from light neighbours — it finds none on Tessa's darker skin.)"""
    hard = changed(a, b).filter(ImageFilter.MaxFilter(GROW))
    soft = ImageChops.lighter(hard, hard.filter(ImageFilter.MaxFilter(FEATHER)).filter(ImageFilter.GaussianBlur(1.2)))
    out = b.copy(); out.putalpha(ImageChops.multiply(soft, a.getchannel('A')))
    return out


def skin_matched(a, b, box):
    """The blink picture with its re-drawn skin brought to the pose's own skin tone: where the open eyes were, the owner's
    blink picture has lighter skin (the faint circles). Inside `box`: the pose's local skin (a normalised blur of its
    unchanged pixels) minus the blink's local skin (a normalised blur of its light pixels where it changed), added to
    every pixel in proportion to how light it is — the lash line (dark) keeps its own colour. Pillow only."""
    a_, b_ = a.crop(box), b.crop(box)
    ch = changed(a_, b_)
    lum = lambda im: im.convert('L')
    la, lb = lum(a_), lum(b_)
    # Skin = not a line: lighter than the darkest third of the eye area (hair, brows, lashes are dark).
    lv = sorted(la.tobytes()); line = lv[len(lv) // 3]
    near = ImageChops.lighter(ch.filter(ImageFilter.MaxFilter(GROW + 2 * FEATHER)), Image.new('L', ch.size, 0))
    known_a = ImageChops.multiply(ImageChops.invert(near), la.point(lambda v: 255 if v > line else 0))
    known_b = ImageChops.multiply(ch, lb.point(lambda v: 255 if v > line else 0))
    def local(img, known, r=14):
        w = known.filter(ImageFilter.GaussianBlur(r))
        out = []
        for c in img.convert('RGB').split():
            out.append(ImageChops.multiply(c, known).filter(ImageFilter.GaussianBlur(r)))
        return out, w
    # The pose's skin over the whole hole (an open eye is ~50 px across): a near estimate, and a wide one in the middle.
    (ra, wa), (rw, ww), (rb, wb) = local(a_, known_a), local(a_, known_a, 40), local(b_, known_b)
    PA, PW, PB = [c.load() for c in ra], [c.load() for c in rw], [c.load() for c in rb]; WA, WW, WB = wa.load(), ww.load(), wb.load()
    B, LB, CH = b_.load(), lb.load(), ch.filter(ImageFilter.MaxFilter(GROW + 2 * FEATHER)).load()
    dark = sorted(v for v, m in zip(lb.tobytes(), ch.tobytes()) if m and v <= line); lc = dark[len(dark) // 2] if dark else 40
    out = b_.copy(); O = out.load()
    for y in range(out.size[1]):
        for x in range(out.size[0]):
            if not CH[x, y] or WB[x, y] < 4: continue
            P, Wt = (PA, WA) if WA[x, y] >= 40 else (PW, WW)
            if Wt[x, y] < 1: continue
            sa = [P[i][x, y] / Wt[x, y] * 255 for i in range(3)]   # normalised (the blur of known·colour ÷ blur of known)
            sb = [PB[i][x, y] / WB[x, y] * 255 for i in range(3)]
            sl = (sb[0] * .299 + sb[1] * .587 + sb[2] * .114)
            k = min(1, max(0, (LB[x, y] - lc) / max(1, sl - lc)))
            p = B[x, y]
            O[x, y] = tuple(max(0, min(255, round(p[i] * (1 - k) + sa[i] * k))) for i in range(3)) + (p[3],)
    full = b.copy(); full.paste(out, box[:2])
    return full


def sized(im):
    return im.resize((W, round(im.size[1] * W / im.size[0])), Image.LANCZOS)


def build():
    sheet = Image.open(SHEET).convert('RGBA')
    if sheet.size != (1536, 1024): sys.exit(f'build-ask-art: props_coffee.webp is {sheet.size}, not (1536, 1024)')
    # The two cups must still line up (the fade from black to milk would jump otherwise). Pillow only (CI has no numpy).
    al = sheet.getchannel('A').point(lambda v: 255 if v > 128 else 0)
    b = al.crop((0, 0, 512, 512))
    m = ImageChops.offset(al.crop((512, 0, 1024, 512)), 8, 0)    # np.roll by 8 columns
    count = lambda im: im.histogram()[255]
    if count(ImageChops.logical_xor(b.convert('1'), m.convert('1')).convert('L')) > 0.015 * count(b):
        sys.exit('build-ask-art: the black and the milk cup no longer line up')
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
        talk = Image.open(os.path.join(NEW, 'table_tessa_talk.png')).convert('RGBA')
        shut = Image.open(os.path.join(NEW, 'table_tessa_blink.png')).convert('RGBA')
        for n, im in (('table_tessa', t), ('table_tessa_talk', talk), ('table_tessa_blink', shut)):
            if im.size != (1024, 1536): sys.exit(f'build-ask-art: {n}.png is {im.size}, not (1024, 1536)')
        for n, im, box in (('talk', talk, MOUTH_BOX), ('blink', shut, EYES_BOX)):
            got = changed(t, im).getbbox()
            if not got or not inside(got, box): sys.exit(f'build-ask-art: table_tessa_{n}.png differs from the pose at {got}, not only in {box}')
        # The owner's corrected picture (f8960b9b, 18 Dec 2026): the body and skirt run on behind the hands to the bottom
        # edge — nothing cut flat. Her fingertips end above that edge (row 1476 of 1536, measured: the lowest skin or
        # skin-outline pixel), where İlora's and Lamir's reach their bottom row: the pose ends at the fingertips, as
        # askStage and tableUnder expect (the table's edge just under them; review 18 Dec: else the hands hang ~4 pt over the
        # wood); the skirt below them is behind the table. Same scale as the other poses; only the height (and ratio) shrink.
        foot = fingertips(t)
        k = POSE_H / 1536; pw = round(1024 * k); ph = round(foot * k)
        im = t.crop((0, 0, 1024, foot)).resize((pw, ph), Image.LANCZOS)
        files[f'{OUT}/table_tessa.webp'] = (webp(im), im.size)
        layers = {'ratio': r(pw / ph)}
        for name, layer in (('talk', change_layer(t, talk)), ('blink', change_layer(t, skin_matched(t, shut, EYES_BOX)))):
            small = layer.crop((0, 0, 1024, foot)).resize((pw, ph), Image.LANCZOS)
            x0, y0, x1, y1 = small.getchannel('A').getbbox()
            cut = small.crop((x0, y0, x1, y1))
            files[f'{OUT}/table_tessa_{name}.webp'] = (webp(cut, 90), cut.size)
            layers[name] = (r(x0 / pw), r(y0 / ph), r((x1 - x0) / pw), r((y1 - y0) / ph))
        # Her listening face (owner, 18 Dec 2026: table_tessa_listen.png, the same canvas; budget 300 KB approved): the
        # same method as the other table poses — build-table-art.py's listen_layers (`listen` the brows + mouth,
        # `listenEyes` the open listening eyes, only the strongly changed pixels; anything outside the face stops the build),
        # cut and scaled as the pose.
        lp = os.path.join(NEW, 'table_tessa_listen.png')
        if os.path.exists(lp):
            li = Image.open(lp).convert('RGBA')
            if li.size != (1024, 1536): sys.exit(f'build-ask-art: table_tessa_listen.png is {li.size}, not (1024, 1536)')
            for name, layer in zip(('listen', 'listen_eyes'), table_art().listen_layers(t, li)):
                small = layer.crop((0, 0, 1024, foot)).resize((pw, ph), Image.LANCZOS)
                x0, y0, x1, y1 = small.getchannel('A').getbbox()
                cut = small.crop((x0, y0, x1, y1))
                files[f'{OUT}/table_tessa_{name}.webp'] = (webp(cut, 90), cut.size)
                layers[name] = (r(x0 / pw), r(y0 / ph), r((x1 - x0) / pw), r((y1 - y0) / ph))
        pose = layers
    cube = Image.open(CUBE).convert('RGBA')
    cube = cube.crop(cube.getchannel('A').getbbox())
    cube = cube.resize((CUBE_W, round(cube.size[1] * CUBE_W / cube.size[0])), Image.LANCZOS)
    files[f'{OUT}/sugar_cube.webp'] = (webp(cube, 90), cube.size)
    # L1 “Hazırla” (Faza 1, u6d5_c08; the owner's pictures, 19 Dec 2026): the salad bowl and the sandwich plate on the café
    # counter, trimmed to their alpha box (their bottom is the bowl's / plate's own foot: no shadow drawn in, the contact
    # shadow is code) and sized as the cups. prepArt.ts takes their ratio from these sizes.
    for name in PREP:
        im = Image.open(os.path.join(NEW, f'{name}.png')).convert('RGBA')
        if im.size != (1024, 1024): sys.exit(f'build-ask-art: {name}.png is {im.size}, not (1024, 1024)')
        im = sized(im.crop(im.getchannel('A').getbbox()))
        files[f'{OUT}/{name}.webp'] = (webp(im), im.size)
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
        '/** The sugar cube that falls from the bowl into the tea (width ÷ height). */',
        f"export const ASK_CUBE = {{ src: {{ remote: 'sugar_cube' }} as ArtSrc, ratio: {ratio('sugar_cube')} }};",
        '/** A layer over a table pose (fractions of the pose): `talk` the open mouth, `blink` the closed eyes, `listen` the listening brows + mouth, `listenEyes` the listening eyes. */',
        'export interface PoseLayer { src: ArtSrc; x: number; y: number; w: number; h: number }',
        '/** Table poses made for S2 (the scale of tableArt.ts; cut at the fingertips, so `ratio` is the pose’s own width ÷ height): Tessa’s (the owner’s pictures, 18 Dec 2026). */',
        'export const ASK_POSE: Partial<Record<\'F\', { src: ArtSrc; ratio: number; talk: PoseLayer; blink: PoseLayer; listen?: PoseLayer; listenEyes?: PoseLayer }>> = {' + (
          f" F: {{ src: {{ remote: 'table_tessa' }}, ratio: {pose['ratio'] if pose else 0}, talk: " + f"{{ src: {{ remote: 'table_tessa_talk' }}, x: {pose['talk'][0]}, y: {pose['talk'][1]}, w: {pose['talk'][2]}, h: {pose['talk'][3]} }}" + ", blink: " + f"{{ src: {{ remote: 'table_tessa_blink' }}, x: {pose['blink'][0]}, y: {pose['blink'][1]}, w: {pose['blink'][2]}, h: {pose['blink'][3]} }}" + ''.join(f", {key}: {{ src: {{ remote: 'table_tessa_{name}' }}, x: {pose[name][0]}, y: {pose[name][1]}, w: {pose[name][2]}, h: {pose[name][3]} }}" for key, name in (('listen', 'listen'), ('listenEyes', 'listen_eyes')) if name in pose) + " } " if pose else '') + '};',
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
