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
from PIL import Image, ImageChops, ImageFilter, ImageStat

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/sehne')
OUT = 'assets/screens/l1'
TS = os.path.join(ROOT, 'src/data/screens/tableArt.ts')
WHO = ['cafeman', 'bun', 'glasses', 'ilora', 'lamir', 'curly']
P1 = ['cafeman', 'bun', 'glasses', 'curly']  # talk mouth from Paket 1
# Ali (curly, owner 19 Dec 2026: S2.sec d3_c10@review): his table pose differs from Paket 1's neutral pose from row 663 down
# (the body), the head above it is the same pixel for pixel (measured) and his talk mouth lies at rows 507–556 — so the
# head check for him covers rows 0–663, everyone else's 0–700.
HEAD_ROWS = {'curly': 663}
# Ali's listening picture (owner, 19 Dec 2026) changes only his brows and mouth — his eyes stay the pose's own, so it gives
# only `listen` (no `listenEyes`). Only the faces named here may do that, and only when nothing changed inside their eyes
# (the box where their blink picture differs); every other face still needs the brow / eye / mouth bands.
NO_LISTEN_EYES = {'curly'}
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

# Faza 0 props (owner's PNGs, 18 Dec 2026, docs/ekran-v2/vizual/chatgpt/yeni; SEKIL_SORGUSU_FAZA0 N1, N3–N8) → the shared,
# language-free library assets/art (MUVEQQETI_VIZUALLAR_18DEK §7). Each at its source size or 3 px/pt of the largest size it
# is drawn at, whichever is smaller (AGENTS 16: nothing bigger than the screen needs).
NEW = os.path.join(VIZ, 'chatgpt/yeni')
ART_OUT = 'assets/art'
# N1 the table's near part: the middle half of the 1536 drawing (x 384–1152) spans the scene's width — its edge drops 24 px
# from the middle to the sides (≈12 pt on a 390 pt phone; the whole drawing would drop 115 px, a round table seen up close).
# 768 px over a 328–398 pt scene = 1.9–2.3 px/pt (the drawing's own pixels; nothing is enlarged).
TABLE_X = (384, 1152)
TABLE_SAMPLES = 32               # the edge measured at 33 points across (every 24 px)
# N3 the learner's plate, drawn 128 pt wide (L1Boards tray): 384 px = 3 px/pt; the drawing's box (alpha) only.
PLATE_W = 384
# N4 the cork board: the whole 1024 width (a board is ≤ 398 pt wide: 2.6 px/pt), its top rows only — the board is at most
# 206 pt tall (R1 SCENE_H 350 − strip 132 − 12) on a scene ≥ 312 pt wide: 0.66 of its width → 1024 × 676 rows.
CORK_ROWS = 676
# N7 the desk under the phone: the whole 1024 square (the desk is ≤ 398 pt wide; most of it lies under the phone).
# N5 the doorway behind a guest who arrives or leaves: a guest card is ≤ 124 × 92 pt (R1 strip) → 372 × 276 px (3 px/pt),
# cut from the 768 square at that ratio (rows 30–600: the door's top frame and lamp, the floor under the guest).
DOOR_SIZE, DOOR_ROWS = (372, 276), (30, 600)
# N6 the blank name badge on a guest's chest, drawn 24 pt wide: 72 px.
BADGE_W = 72
# N8 the phone's body round the chat (≤ 320 pt wide): the drawing’s box (949 px = 3.0 px/pt), in three parts so the chat
# can be any height — the top and the bottom with their round corners, and between them PHONE_MID rows of the straight
# sides (measured: x 38–93 and 932–986 on every row 240–1830), stretched. Measured once more here (the check below).
PHONE_BOX = (37, 39, 986, 2017)
PHONE_TOP, PHONE_BOT, PHONE_MID = 240, 1830, (1000, 1008)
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


def edge_rows(im, xs):
    """Where the table's top edge is at each column: the first row whose alpha reaches 128, to a tenth of a pixel (the
    row before it read linearly)."""
    a = im.getchannel('A').load(); out = []
    for x in xs:
        x = min(x, im.size[0] - 1)
        y = next(y for y in range(im.size[1]) if a[x, y] >= 128)
        prev = a[x, y - 1] if y else 0
        out.append(y - (a[x, y] - 128) / max(1, a[x, y] - prev))
    return out


def props(files):
    """The Faza 0 props (N1, N3–N8): pictures, and the numbers the screens place them by."""
    out = {}
    t = Image.open(os.path.join(NEW, 'table_front_wood.png')).convert('RGBA')
    if t.size != (1536, 384): sys.exit(f'build-table-art: table_front_wood is {t.size}')
    x0, x1 = TABLE_X
    edge = edge_rows(t, [x0 + round(k * (x1 - x0) / TABLE_SAMPLES) for k in range(TABLE_SAMPLES + 1)])
    top = int(min(edge)) - 4                         # 4 rows of transparency over the highest point of the edge
    crop = t.crop((x0, top, x1, t.size[1]))
    files[f'{ART_OUT}/props/table_front_wood.webp'] = webp(crop, 80)
    lo = min(edge)
    out['table'] = dict(w=crop.size[0], h=crop.size[1], edge=round(lo - top, 1), dip=[round(e - lo, 1) for e in edge])

    pl = Image.open(os.path.join(NEW, 'tray_plate.png')).convert('RGBA')
    pl = pl.crop(pl.getchannel('A').getbbox())
    ph = round(pl.size[1] * PLATE_W / pl.size[0])
    files[f'{ART_OUT}/props/tray_plate.webp'] = webp(pl.resize((PLATE_W, ph), Image.LANCZOS), 85)
    out['plate'] = dict(w=PLATE_W, h=ph)

    cork = Image.open(os.path.join(NEW, 'corkboard.png')).convert('RGB')
    files[f'{ART_OUT}/places/corkboard.webp'] = webp(cork.crop((0, 0, cork.size[0], CORK_ROWS)), 80)
    desk = Image.open(os.path.join(NEW, 'desk_top_wood.png')).convert('RGB')
    files[f'{ART_OUT}/places/desk_top_wood.webp'] = webp(desk, 80)
    door = Image.open(os.path.join(NEW, 'doorway_night.png')).convert('RGB')
    r0, r1 = DOOR_ROWS
    dw = round((r1 - r0) * DOOR_SIZE[0] / DOOR_SIZE[1])  # the columns at the card's ratio, round the doorway's middle
    c0 = (door.size[0] - dw) // 2
    files[f'{ART_OUT}/places/doorway_night.webp'] = webp(door.crop((c0, r0, c0 + dw, r1)).resize(DOOR_SIZE, Image.LANCZOS), 80)

    bd = Image.open(os.path.join(NEW, 'name_tag_blank.png')).convert('RGBA')
    bd = bd.crop(bd.getchannel('A').getbbox())
    bh = round(bd.size[1] * BADGE_W / bd.size[0])
    files[f'{ART_OUT}/props/name_tag_blank.webp'] = webp(bd.resize((BADGE_W, bh), Image.LANCZOS), 85)
    out['badge'] = dict(w=BADGE_W, h=bh)

    ph_ = Image.open(os.path.join(NEW, 'phone_frame.png')).convert('RGBA')
    if ph_.getchannel('A').getbbox() != PHONE_BOX: sys.exit(f'build-table-art: phone_frame box is {ph_.getchannel("A").getbbox()}')
    a = ph_.getchannel('A').load()
    runs = lambda y: [x for x in range(1, ph_.size[0]) if (a[x, y] >= 128) != (a[x - 1, y] >= 128)]
    side = runs(PHONE_MID[0])
    if any(len(runs(y)) != 4 or abs(runs(y)[1] - side[1]) > 1 for y in range(PHONE_TOP, PHONE_BOT, 10)):
        sys.exit('build-table-art: phone_frame sides are not straight between the caps')
    bx0, by0, bx1, by1 = PHONE_BOX
    col = [a[(bx0 + bx1) // 2, y] >= 128 for y in range(ph_.size[1])]
    first = next(y for y in range(by0, by1) if col[y]); last = next(y for y in range(by1 - 1, by0, -1) if col[y])
    inner_top = next(y for y in range(first, by1) if not col[y])            # the screen's top: the body's top border ends
    inner_bot = next(y for y in range(last, by0, -1) if not col[y]) + 1     # and its bottom border begins
    # The screen's corner: the row where the inner side becomes straight, measured from the inner top.
    straight = next(y for y in range(inner_top, PHONE_TOP + 1) if runs(y)[1:2] and abs(runs(y)[1] - side[1]) <= 1 and len(runs(y)) == 4)
    files[f'{ART_OUT}/props/phone_frame_top.webp'] = webp(ph_.crop((bx0, by0, bx1, PHONE_TOP)), 85)
    files[f'{ART_OUT}/props/phone_frame_mid.webp'] = webp(ph_.crop((bx0, PHONE_MID[0], bx1, PHONE_MID[1])), 85)
    files[f'{ART_OUT}/props/phone_frame_bot.webp'] = webp(ph_.crop((bx0, PHONE_BOT, bx1, by1)), 85)
    out['phone'] = dict(w=bx1 - bx0, top=PHONE_TOP - by0, bot=by1 - PHONE_BOT, side=side[1] - bx0,
                        inTop=inner_top - by0, inBot=by1 - inner_bot, radius=straight - inner_top)
    return out


lum = lambda p: p[0] * .299 + p[1] * .587 + p[2] * .114


def eye_layer(a, b, thr=24, same=6):
    """The closed eyes (owner's blink pictures, 18 Dec 2026) as a layer over the open-eyed pose `a`, without the blink
    picture's own re-drawn skin (its faint lighter circles round the eyes, seen on bun): the layer covers the eyes (the
    pixels where `b` differs from `a` by more than `thr` on a channel) and 2 px round them, then feathers out over 2 px
    more. Its skin is the pose's own: filled from the nearest unchanged skin in 8 directions (never across a line — the
    glasses' frame, the hair), smoothed inside the eye area only; the lash line is the blink picture's, its darkness kept
    against that skin. Outside the layer the pose is untouched, so nothing shifts."""
    d = ImageChops.difference(a, b); ch = d.split(); m = ch[0]
    for c in ch[1:]: m = ImageChops.lighter(m, c)
    core = m.point(lambda v: 255 if v > thr else 0)
    hard = core.filter(ImageFilter.MaxFilter(5))                      # the eye and 2 px round it: fully the layer
    soft = hard.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.5))
    mask = soft.point(lambda v: 255 if v > 0 else 0)
    x0, y0, x1, y1 = mask.getbbox()
    A, B, M, D = a.load(), b.load(), mask.load(), m.load()
    skin = lambda x, y: D[x, y] <= same and A[x, y][3] > 250 and lum(A[x, y]) > 140
    def scan(x, y, dx, dy, n=60):
        for k in range(1, n):
            xx, yy = x + dx * k, y + dy * k
            if M[xx, yy] or D[xx, yy] > same: continue      # the eye, or the blink's re-drawn skin round it
            if A[xx, yy][3] > 250 and lum(A[xx, yy]) > 140: return (k, A[xx, yy])
            return None                                      # a line (the glasses' frame, hair): not across it
        return None
    F = {}
    for y in range(y0, y1):
        for x in range(x0, x1):
            if not M[x, y]: continue
            got = [s for s in (scan(x, y, dx, dy) for dx, dy in ((-1, 0), (1, 0), (0, -1), (0, 1), (-1, -1), (1, -1), (-1, 1), (1, 1))) if s]
            wsum = sum(1 / k for k, _ in got)
            F[x, y] = tuple(sum(p[i] / k for k, p in got) / wsum for i in range(3))
    # Smooth the fill inside the eye area only (normalised blur: the frame or hair outside never bleeds in).
    fimg = Image.new('RGB', a.size); wimg = Image.new('L', a.size); FP, WP = fimg.load(), wimg.load()
    for (x, y), f in F.items(): FP[x, y] = tuple(round(v) for v in f); WP[x, y] = 255
    num = [ImageChops.multiply(c, wimg).filter(ImageFilter.GaussianBlur(4)).load() for c in fimg.split()]
    den = wimg.filter(ImageFilter.GaussianBlur(4)).load()
    for (x, y) in F: F[x, y] = tuple(num[i][x, y] * 255 / max(1, den[x, y]) for i in range(3))
    dark = sorted((B[x, y] for (x, y) in F if lum(B[x, y]) < 60), key=lum)
    C = dark[len(dark) // 2] if dark else (30, 20, 20, 255)
    out = Image.new('RGBA', a.size, (0, 0, 0, 0)); O = out.load()
    hl = hard.load(); sl = soft.load()
    for (x, y), f in F.items():
        ls, lb, lc = lum(f), lum(B[x, y]), lum(C)
        al = min(1, max(0, (ls - lb) / max(1, ls - lc)))
        O[x, y] = tuple(round(f[i] * (1 - al) + C[i] * al) for i in range(3)) + (round((255 if hl[x, y] else sl[x, y]) * A[x, y][3] / 255),)
    return out


# The listening face (owner's pictures, 18 Dec 2026, docs/ekran-v2/vizual/chatgpt/yeni/p2_<who>_table_listen.png): the
# same canvas with only the brows, the eyes and the mouth changed. Kept as two layers of only the strongly changed pixels
# (> 24 on a channel), 2 px round them, feathered over 2 px more — outside them the pose's own skin shows through, so
# nothing shifts: `listen` (the brows and the mouth) and `listenEyes` (the open listening eyes, the band between the two
# widest unchanged row gaps). While the person blinks, the listening eyes give way to the closed-eye layer (made for the
# pose's own eyes) and the brows and mouth stay — never two eye drawings at once. Anything changed outside LISTEN_BOX
# (the face, measured 18 Dec: all six inside x 362–696, y 276–561) stops the build — a head or body that moved would jump.
# Pillow only (CI has no numpy); build-ask-art.py makes Tessa's the same way.
LISTEN_BOX = (340, 250, 720, 600)


def listen_layers(a, b, eyes=None):
    """(`listen` brows + mouth, `listenEyes`) over the pose `a`, from the listening picture `b` (full canvas, RGBA).
    A listening picture whose eyes are the pose's own (curly, owner 19 Dec 2026: only the brows and the mouth change —
    two bands, one gap) gives only (`listen`,): the pose's eyes stay, and its blink still closes them. Only with `eyes`
    (NO_LISTEN_EYES: the face's blink box), and only when nothing changed inside it."""
    d = ImageChops.difference(a, b).split(); m = d[0]
    for c in d[1:]: m = ImageChops.lighter(m, c)
    core = m.point(lambda v: 255 if v > 24 else 0)
    got = core.getbbox()
    if not got or not (got[0] >= LISTEN_BOX[0] and got[1] >= LISTEN_BOX[1] and got[2] <= LISTEN_BOX[2] and got[3] <= LISTEN_BOX[3]):
        sys.exit(f'build-table-art: the listen picture differs at {got}, not only in the face {LISTEN_BOX}')
    rows = [y for y in range(got[1], got[3]) if core.crop((0, y, core.size[0], y + 1)).getbbox()]
    gaps = sorted(((rows[i + 1] - rows[i], rows[i], rows[i + 1]) for i in range(len(rows) - 1)), reverse=True)[:2]
    def layer(part):
        hard = part.filter(ImageFilter.MaxFilter(5))
        soft = ImageChops.lighter(hard, hard.filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2)))
        lay = b.copy(); lay.putalpha(ImageChops.multiply(soft, a.getchannel('A'))); return lay
    if eyes and gaps and gaps[0][0] >= 10 and (len(gaps) < 2 or gaps[1][0] < 10):
        if core.crop(eyes).getbbox(): sys.exit(f'build-table-art: the listen picture changes the eyes {eyes} but has no eye band')
        return [layer(core)]                                # brows | mouth, the eyes unchanged
    if len(gaps) < 2 or gaps[1][0] < 10: sys.exit(f'build-table-art: no brow / eye / mouth bands in the listen picture ({gaps})')
    (_, g0a, g0b), (_, g1a, g1b) = sorted(gaps, key=lambda g: g[1])
    cut0, cut1 = (g0a + g0b) // 2, (g1a + g1b) // 2        # brows | eyes | mouth
    band = Image.new('L', core.size, 0); band.paste(255, (0, cut0, core.size[0], cut1))
    return [layer(part) for part in (ImageChops.subtract(core, band), ImageChops.multiply(core, band))]


def diff_box(a, b):
    return ImageChops.difference(a, b).convert('L').point(lambda v: 255 if v > 24 else 0).getbbox()


def build():
    files, art, blink, listen = {}, {}, {}, {}
    for who in WHO:
        h_ = H_OF.get(who, H)
        k = h_ / CANVAS[1]
        W = round(CANVAS[0] * k)
        table = load(f'p2_{who}_table.png')
        files[f'{OUT}/table_{who}.webp'] = webp(table.resize((W, h_), Image.LANCZOS), 80)
        if who in P1:
            neutral, talk = load(f'p1_{who}_neutral.png'), load(f'p1_{who}_talk.png')
            head = (0, 0, CANVAS[0], HEAD_ROWS.get(who, 700))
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
            # The blink (owner, 18 Dec 2026): only the eye layer is kept (AGENTS 16), at the picture's own scale.
            bl = Image.open(os.path.join(NEW, f'p2_{who}_table_blink.png')).convert('RGBA')
            if bl.size != CANVAS: sys.exit(f'build-table-art: p2_{who}_table_blink is {bl.size}')
            eyes = eye_layer(table, bl).resize((W, h_), Image.LANCZOS)
            ex0, ey0, ex1, ey1 = eyes.getchannel('A').getbbox()
            files[f'{OUT}/table_{who}_blink.webp'] = webp(eyes.crop((ex0, ey0, ex1, ey1)), 90)
            blink[who] = (f'{OUT}/table_{who}_blink.webp', ex0 / W, ey0 / h_, (ex1 - ex0) / W, (ey1 - ey0) / h_)
        lp = os.path.join(NEW, f'p2_{who}_table_listen.png')
        if os.path.exists(lp):
            li = Image.open(lp).convert('RGBA')
            if li.size != CANVAS: sys.exit(f'build-table-art: p2_{who}_table_listen is {li.size}')
            listen[who] = []
            eyes = diff_box(table, Image.open(os.path.join(NEW, f'p2_{who}_table_blink.png')).convert('RGBA')) if who in NO_LISTEN_EYES else None
            for part, lay in zip(('listen', 'listen_eyes'), listen_layers(table, li, eyes)):
                lay = lay.resize((W, h_), Image.LANCZOS)
                lx0, ly0, lx1, ly1 = lay.getchannel('A').getbbox()
                files[f'{OUT}/table_{who}_{part}.webp'] = webp(lay.crop((lx0, ly0, lx1, ly1)), 90)
                listen[who].append((f'{OUT}/table_{who}_{part}.webp', lx0 / W, ly0 / h_, (lx1 - lx0) / W, (ly1 - ly0) / h_))
        if who not in P1:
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

    pr = props(files)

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
        '/** `blink`: the closed eyes (cafeman, bun, glasses, curly — İlora and Lamir blink with their talking face’s layers);',
        ' *  `listen` (brows, mouth) + `listenEyes`: the listening face, shown while someone else speaks; while it blinks the',
        ' *  closed eyes replace `listenEyes` (TalkingFace ListenLayers). No `listenEyes` (curly): his listening picture keeps',
        ' *  the pose’s own eyes, so only `listen` shows. */',
    'export const TABLE_ART: Record<GiveArt, { src: number; talk: ArtLayer; blink?: ArtLayer; listen?: ArtLayer; listenEyes?: ArtLayer }> = {',
    ]
    lay = lambda l: f"{{ src: require('../../../{l[0]}'), x: {r(l[1])}, y: {r(l[2])}, w: {r(l[3])}, h: {r(l[4])} }}"
    for who in WHO:
        eyes = (f', blink: {lay(blink[who])}' if who in blink else '') + (f', listen: {lay(listen[who][0])}' if who in listen else '') + (f', listenEyes: {lay(listen[who][1])}' if len(listen.get(who, [])) > 1 else '')
        lines.append(f"  {who}: {{ src: require('../../../{OUT}/table_{who}.webp'), talk: {lay(art[who])}{eyes} }},")
    lines += ['};', 'export const TABLE_PLACE = {']
    for key, name in PLACES.items():
        lines.append(f"  {key}: require('../../../{OUT}/bg_{name}.webp'),")
    tb, pl, bd, ph = pr['table'], pr['plate'], pr['badge'], pr['phone']
    lines += ['};', '',
        '// Faza 0 props (owner, 18 Dec 2026; shared library assets/art, any course): pictures and the numbers they are placed by.',
        f'/** N1 the table’s near part, {tb["w"]}×{tb["h"]}: drawn as wide as the scene. `edge`: the row (px) of its top edge’s highest',
        f' *  point; `dip`: how far (px) the edge lies under that point at {TABLE_SAMPLES + 1} even steps from the left side to the right. */',
        f"export const TABLE_FRONT = {{ src: require('../../../{ART_OUT}/props/table_front_wood.webp'), w: {tb['w']}, h: {tb['h']}, edge: {tb['edge']}, dip: [{', '.join(str(v) for v in tb['dip'])}] }};",
        f"/** N3 the learner’s plate ({pl['w']}×{pl['h']}). */",
        f"export const TRAY_PLATE = {{ src: require('../../../{ART_OUT}/props/tray_plate.webp'), ratio: {r(pl['h'] / pl['w'])} }};",
        '/** R1: N4 the cork board, N7 the desk, N5 the doorway, N6 the blank name badge (height ÷ width), N8 the phone’s body in',
        ' *  three parts (px of the drawing, `w` wide: the caps’ heights, the side and the screen’s top/bottom border, its corner). */',
        'export const R1_PROPS = {',
        f"  cork: require('../../../{ART_OUT}/places/corkboard.webp'),",
        f"  desk: require('../../../{ART_OUT}/places/desk_top_wood.webp'),",
        f"  door: require('../../../{ART_OUT}/places/doorway_night.webp'),",
        f"  badge: require('../../../{ART_OUT}/props/name_tag_blank.webp'), badgeRatio: {r(bd['h'] / bd['w'])},",
        f"  phone: {{ top: require('../../../{ART_OUT}/props/phone_frame_top.webp'), mid: require('../../../{ART_OUT}/props/phone_frame_mid.webp'), bot: require('../../../{ART_OUT}/props/phone_frame_bot.webp'),",
        f"    w: {ph['w']}, topH: {ph['top']}, botH: {ph['bot']}, side: {ph['side']}, inTop: {ph['inTop']}, inBot: {ph['inBot']}, radius: {ph['radius']} }},",
        '};', '']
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
