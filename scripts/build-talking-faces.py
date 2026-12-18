"""Pictures of the talking face (16 Dec 2026) → assets/characters/talk/<who>/*.webp + src/data/talkingFaces.ts.

From the ChatGPT HD art (docs/ekran-v2/vizual/chatgpt/hd2) and the layers cut by
docs/ekran-v2/vizual/agiz/kes_qatlar.py: the calm picture (top square: head and shoulders) and, laid over it,
the mouth shapes B, A, E, O, F, the closed eyes and the smile. Sizes are small on purpose (AGENTS 16): the base is
800 px for İlora and Lamir (18 Dec 2026, MUVEQQETI_VIZUALLAR_18DEK §3 C4: the close face is drawn 1.4 × 220 = 308 pt,
600 px was 1.95 px/pt) and 600 px for Tessa (her adult redraw is coming — owner, 18 Dec 2026), the layers keep their own small boxes at the same scale; positions are written as fractions of the base, so
the component can show the face at any size.
Usage: python3 docs/ekran-v2/vizual/agiz/kes_qatlar.py && python3 scripts/build-talking-faces.py
"""
import json, os
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
HD = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt')
LAY = os.path.join(ROOT, 'docs/ekran-v2/vizual/agiz/qatlar')
OUT = os.path.join(ROOT, 'assets/characters/talk')
CROP = 1024                      # top square of the 1024×1536 picture: head and shoulders
SIZE_OF = {'G': 800, 'B': 800, 'F': 600}
WHO = {'G': 'Ilora', 'B': 'Lamir', 'F': 'Tessa'}
LAYERS = ['B', 'A', 'E', 'O', 'F', 'blink', 'smile']


def save(im, path):
    im.save(path, 'WEBP', quality=82, method=6)
    return os.path.getsize(path)


meta = json.load(open(os.path.join(LAY, 'qatlar.json')))
total, rows = 0, []
for who, name in WHO.items():
    d = os.path.join(OUT, name.lower())
    os.makedirs(d, exist_ok=True)
    m = meta[name]
    SIZE = SIZE_OF[who]
    K = SIZE / CROP
    base = Image.open(os.path.join(HD, m['neutral'])).convert('RGBA').crop((0, 0, CROP, CROP)).resize((SIZE, SIZE), Image.LANCZOS)
    total += save(base, os.path.join(d, 'base.webp'))
    parts = []
    for layer in LAYERS:
        src = os.path.join(LAY, name, f'{layer}.png')
        at = m['blink'] if layer == 'blink' else m['smile'] if layer == 'smile' else m['mouth']
        im = Image.open(src).convert('RGBA')
        x0, y0 = at['x'] * K, at['y'] * K
        w, h = max(1, round(im.width * K)), max(1, round(im.height * K))
        total += save(im.resize((w, h), Image.LANCZOS), os.path.join(d, f'{layer}.webp'))
        rect = [round(v / SIZE, 4) for v in (x0, y0, w, h)]
        parts.append(f"    {layer}: {{ src: require('../../assets/characters/talk/{name.lower()}/{layer}.webp'), x: {rect[0]}, y: {rect[1]}, w: {rect[2]}, h: {rect[3]} }},")
    rows.append(f"  {who}: {{\n    base: require('../../assets/characters/talk/{name.lower()}/base.webp'),\n" + '\n'.join(parts) + '\n  },')

ts = ['// Made by scripts/build-talking-faces.py — do not edit by hand.',
      '// The talking face (src/components/design/TalkingFace.tsx): a calm head-and-shoulders picture and the layers laid over',
      '// it — mouth shapes (lipSync.ts letters), closed eyes, smile. x, y, w, h are fractions of the base picture.',
      "export interface FaceLayer { src: number; x: number; y: number; w: number; h: number }",
      "export type FaceLayerName = 'B' | 'A' | 'E' | 'O' | 'F' | 'blink' | 'smile';",
      "export type FaceSet = { base: number } & Record<FaceLayerName, FaceLayer>;", '',
      "export const TALKING_FACES: Record<'G' | 'B' | 'F', FaceSet> = {", *rows, '};']
open(os.path.join(ROOT, 'src/data/talkingFaces.ts'), 'w', encoding='utf8').write('\n'.join(ts) + '\n')
print(f'{len(WHO)} faces, {total // 1024} KB of pictures → assets/characters/talk, src/data/talkingFaces.ts')
