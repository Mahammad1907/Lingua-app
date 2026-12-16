"""Cut mouth and blink layers from the ChatGPT HD images (16 Dec 2026), own tools only.

Input: docs/ekran-v2/vizual/chatgpt/hd2 (neutral) + chatgpt/agiz (01–18 mouths, 19–21 blink).
For each character:
  - check: a shape image may change only its own area (mouth box / eye box); anything else → error;
  - mouth mask = union of the strongly changed pixels of all mouth shapes, widened 10 px, soft edge —
    every mouth patch covers the same area, so any shape can follow any other without leftovers;
  - blink mask = only the strongly changed eye pixels (the faint colour tint ChatGPT left around the eyes is not taken).
Output: agiz/qatlar/<Name>/{B,A,E,O,F,blink,smile}.png (RGBA, cropped) + agiz/qatlar/qatlar.json (x, y of each patch).
Shapes (scripts/lipsync.py): B slightly open, A wide open, E wide (i), O round, F f/v; X = the neutral image itself.
Usage: python3 docs/ekran-v2/vizual/agiz/kes_qatlar.py
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.abspath(os.path.join(HERE, '..', 'chatgpt'))
OUT = os.path.join(HERE, 'qatlar')
CHARS = {
    'Ilora': ('hd2/01-Ilora-neutral.png', 1, 'agiz/19-Ilora-blink.png', 'hd2/04-Ilora-smile.png'),
    'Lamir': ('hd2/05-Lamir-neutral.png', 7, 'agiz/20-Lamir-blink.png', 'hd2/08-Lamir-smile.png'),
    'Tessa': ('hd2/09-Tessa-neutral.png', 13, 'agiz/21-Tessa-blink.png', 'hd2/12-Tessa-smile.png'),
}
ORDER = ['X', 'B', 'A', 'E', 'O', 'F']          # agiz/NN order: closed, slightly-open, wide-open, wide, round, fv
STRONG = 60                                      # summed RGB difference that counts as "drawn differently"
# leftovers ChatGPT left in an image, painted over with the nearby skin colour: (file, box x0, y0, x1, y1)
CLEAN = [('agiz/06-Ilora-fv.png', (588, 515, 611, 530))]   # old closed-mouth corner dot above the right corner


def load(rel):
    im = Image.open(os.path.join(SRC, rel)).convert('RGBA')
    for f, (x0, y0, x1, y1) in CLEAN:
        if f == rel:
            a = np.array(im)
            skin = np.median(a[y0 - 8:y0 - 2, x0:x1].reshape(-1, 4), axis=0).astype(np.uint8)
            region = a[y0:y1, x0:x1]
            region[region[..., :3].astype(int).sum(-1) < 600] = skin
            im = Image.fromarray(a)
    return im


def flat(im):
    a = np.array(im).astype(float)
    return a[..., :3] * (a[..., 3:] / 255)


def changed(a, b):
    return np.abs(flat(a) - flat(b)).sum(-1) > STRONG


def soft(mask, grow, blur):
    m = Image.fromarray((mask * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(grow * 2 + 1))
    return np.array(m.filter(ImageFilter.GaussianBlur(blur)))


def box(m):
    ys, xs = np.where(m > 0)
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def patch(img, alpha, bb, path):
    p = np.array(img).copy()
    p[..., 3] = np.minimum(p[..., 3], alpha)
    Image.fromarray(p[bb[1]:bb[3], bb[0]:bb[2]]).save(path, optimize=True)


meta, errors = {}, []
for name, (neu, first, blink_rel, smile_rel) in CHARS.items():
    base = load(neu)
    shapes = {}
    for i, sh in enumerate(ORDER):
        rel = next(f for f in os.listdir(os.path.join(SRC, 'agiz')) if f.startswith(f'{first + i:02d}-{name}'))
        shapes[sh] = load('agiz/' + rel)
    if changed(base, shapes['X']).any():
        errors.append(f'{name}: closed mouth image differs from neutral')
    union = np.zeros(base.size[::-1], bool)
    for sh in ORDER[1:]:
        union |= changed(base, shapes[sh])
    mouth = soft(union, 10, 4)
    mb = box(mouth)
    bimg = load(blink_rel)
    eyes = changed(base, bimg)
    eye = soft(eyes, 8, 3)
    eb = box(eye)
    for sh in ORDER[1:]:                         # nothing may change outside the mouth area
        out = changed(base, shapes[sh]) & (mouth == 0)
        if out.sum() > 20:
            errors.append(f'{name} {sh}: {int(out.sum())} px changed outside the mouth')
    if eb[3] > mb[1]:
        errors.append(f'{name}: eye area overlaps the mouth area')
    d = os.path.join(OUT, name)
    os.makedirs(d, exist_ok=True)
    meta[name] = {'neutral': neu, 'mouth': {'x': mb[0], 'y': mb[1]}, 'blink': {'x': eb[0], 'y': eb[1]}}
    for sh in ORDER[1:]:
        patch(shapes[sh], mouth, mb, os.path.join(d, f'{sh}.png'))
    patch(bimg, eye, eb, os.path.join(d, 'blink.png'))
    # smile mouth: the hd2 smile image is drawn a few px off, so align it on the nose (between eyes and mouth),
    # then take only its mouth — the head of the neutral image never changes, a smile is a mouth swap like any other
    g0 = np.array(base.convert('L')).astype(float); g1 = np.array(load(smile_rel).convert('L')).astype(float)
    y0, y1, x0, x1 = eb[3], mb[1] - 4, mb[0], mb[2]
    err, dx, dy = min((np.abs(g0[y0:y1, x0:x1] - g1[y0 + dy:y1 + dy, x0 + dx:x1 + dx]).mean(), dx, dy)
                      for dx in range(-14, 15) for dy in range(-14, 15))
    if err > 4:
        print(f'{name}: smile not cut (nose does not line up, error {err:.1f})')
    else:
        sm = load(smile_rel).transform(base.size, Image.AFFINE, (1, 0, dx, 0, 1, dy), Image.NEAREST)
        lower = np.zeros(union.shape, bool); lower[mb[1] - 10:mb[3] + 30, mb[0] - 40:mb[2] + 40] = True   # mouth area down to the chin only
        smask = soft(changed(base, sm) & lower | union, 10, 4)
        sb = box(smask)
        patch(sm, smask, sb, os.path.join(d, 'smile.png'))
        meta[name]['smile'] = {'x': sb[0], 'y': sb[1], 'shift': [dx, dy], 'nose_error': round(float(err), 2)}
    print(f'{name}: mouth box {mb}, eye box {eb}, smile {meta[name].get("smile")}')

with open(os.path.join(OUT, 'qatlar.json'), 'w') as f:
    json.dump(meta, f, indent=2)
if errors:
    print('\n'.join(errors)); sys.exit(1)
print('OK', OUT)
