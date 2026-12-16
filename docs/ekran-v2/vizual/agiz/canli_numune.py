"""“Canlı personaj” demo video v2 (16 Dec 2026): İlora HD with light animation, own tools only.

v2 uses the real ChatGPT mouth and blink images (layers cut by kes_qatlar.py) and Gemini's review points:
  - mouth: timeline from scripts/lipsync.py; each shape is a real drawn layer (agiz/qatlar/Ilora/B, A, E, O, F);
    shapes switch on a frame with no cross-fade (a cross-fade of two different mouths showed a "double mouth");
    İlora's f/v image (06) is drawn in another lip style — until it is redrawn, B stands in for F;
  - blink: the real closed-eyes layer, at random 2.5–5 s gaps (fixed seed, so every render is the same),
    about one in four is a double blink; closing 50 ms, closed 40 ms, opening 70 ms;
  - breathing: body scaleY 1.000 → 1.010, anchored at the bottom, 3.6 s cycle;
  - idle sway: whole figure rotates ±0.6° around the waist, 7 s cycle;
  - head while speaking: the head layer (cut above the neck, soft edge) tilts up to ±1° and nods up to 3 px with the voice;
  - neutral → smile: 180 ms cross-fade with a small anticipation; the brows rise 3 px with it;
    at the end the smile settles back to the calm closed smile (250 ms), and a blink always falls inside the smile.
The background is a separate still layer: only the figure breathes and sways (measured: background pixels do not move).
Head tilt stays at ±1° (not Gemini's ±2°): the head layer is cut from one flat image, more turns would show the seam.
Usage: python3 docs/ekran-v2/vizual/agiz/kes_qatlar.py && python3 docs/ekran-v2/vizual/agiz/canli_numune.py
       → docs/ekran-v2/vizual/agiz/ilora_canli_numune.mp4
"""
import json, math, os, random, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import lipsync as L

HD = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/hd2')
LAY = os.path.join(HERE, 'qatlar')
FPS, DUR, W, H = 30, 10.0, 720, 1080
LINES = [(1.4, 'girl_66a9dd8c11', 'Hello! How are you?'), (4.1, 'girl_589f935fbe', "I'm fine, thanks. And you?")]
SMILE_AT = 6.9
SMILE_END = 9.2                                 # back to the calm closed smile
SMILE_SHIFT = (1, -3)                           # where the eyes/brows sit in 04-smile relative to 01-neutral (measured)
BROWS = (360, 280, 710, 345)                    # brow area in 01-neutral

neutral = Image.open(f'{HD}/01-Ilora-neutral.png').convert('RGBA')
smile = Image.open(f'{HD}/04-Ilora-smile.png').convert('RGBA')
bg = Image.open(f'{HD}/15-Apartment.png').convert('RGB').resize((W, H), Image.LANCZOS)
IW, IH = neutral.size
NECK_Y = 640
meta = json.load(open(f'{LAY}/qatlar.json'))['Ilora']
MOUTHS = {s: Image.open(f'{LAY}/Ilora/{s}.png') for s in 'BAEOF'}
MOUTHS['F'] = MOUTHS['B']                       # 06-Ilora-fv waits for a redraw (other lip style)
BLINK = Image.open(f'{LAY}/Ilora/blink.png')
MXY = (meta['mouth']['x'], meta['mouth']['y'])
BXY = (meta['blink']['x'], meta['blink']['y'])
MW, MH = MOUTHS['B'].size


def faded(img, a):
    if a >= 1:
        return img
    p = img.copy(); p.putalpha(img.getchannel('A').point(lambda v: int(v * a))); return p


def with_mouth(base, prev, cur, mix):
    """cur fully, or a cross-fade from prev (mix = share of cur) on the first frame of a change."""
    img = base.copy()
    if prev != 'X' and mix < 1:
        img.alpha_composite(MOUTHS[prev], MXY)
    if cur != 'X':
        img.alpha_composite(faded(MOUTHS[cur], mix if prev != 'X' else 1), MXY)
    elif prev != 'X' and mix < 1:
        img.alpha_composite(faded(base.crop((MXY[0], MXY[1], MXY[0] + MW, MXY[1] + MH)), mix), MXY)
    return img


# brows layer from the smile image: dark brow pixels lifted 3 px over a skin-coloured cover
sx, sy = SMILE_SHIFT
bb = (BROWS[0] + sx, BROWS[1] + sy, BROWS[2] + sx, BROWS[3] + sy)
sm = np.array(smile.crop(bb)).astype(float)
dark = (sm[..., :3].sum(-1) < 330) & (sm[..., 3] > 0)
brow_alpha = Image.fromarray((dark * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
brow = smile.crop(bb); brow.putalpha(brow_alpha)
skin = tuple(int(v) for v in np.median(sm[~dark][:, :3], axis=0))
cover = Image.new('RGBA', brow.size, skin + (255,))
cover.putalpha(brow_alpha.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2)))


def lift_brows(img, a):
    if a <= 0:
        return img
    img = img.copy()
    img.alpha_composite(faded(cover, a), bb[:2])
    img.alpha_composite(brow, (bb[0], bb[1] - round(3 * a)))
    return img


# random blinks (fixed seed): gaps 2.5–5 s, ~1 in 4 double
rnd = random.Random(7)
blinks, t = [], .6
while t < DUR:
    blinks.append(t)
    if rnd.random() < .25: blinks.append(t + .28)
    t += rnd.uniform(2.5, 5.0)
if not any(SMILE_AT + .5 < b < SMILE_END - .3 for b in blinks):   # a held smile without a blink looks frozen
    blinks.append(round((SMILE_AT + SMILE_END) / 2 + .4, 2))
blinks.sort()


def lid(t):
    v = 0.0
    for b in blinks:
        d = t - b
        if 0 <= d < .05: v = max(v, d / .05)
        elif .05 <= d < .09: v = 1.0
        elif .09 <= d < .16: v = max(v, 1 - (d - .09) / .07)
    return v


# audio track and mouth / head timelines
def decode(path, sr=44100):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64)


N = int(DUR * FPS)
track = np.zeros(int(DUR * 44100))
shape_at = ['X'] * N
voice = np.zeros(N)
for start, fid, text in LINES:
    path = f'{ROOT}/assets/audio/{fid}.m4a'
    s = decode(path); i0 = int(start * 44100); track[i0:i0 + len(s)] += s[:len(track) - i0]
    t = 0.0
    for sh, c in re.findall(r'([XBAEOF])(\d+)', L.timeline(path, text)):
        for _ in range(int(c)):
            f = int((start + t) * FPS)
            if f < N: shape_at[f] = sh
            t += .04
    env = np.array([np.sqrt(np.mean(s[int(k / FPS * 44100):int((k + 1) / FPS * 44100)] ** 2) + 1e-9) for k in range(int(len(s) / 44100 * FPS))])
    env = env / env.max()
    for k, v in enumerate(env):
        f = int(start * FPS) + k
        if f < N: voice[f] = max(0, v - .3) / .7
for f in range(1, N - 1):                      # 40 ms steps at 30 fps leave single gaps: keep the previous shape
    if shape_at[f] == 'X' and shape_at[f - 1] != 'X' and shape_at[f + 1] != 'X': shape_at[f] = shape_at[f - 1]
nod = np.convolve(voice, np.ones(5) / 5, 'same')
talk = np.convolve((voice > 0).astype(float), np.ones(15) / 15, 'same')   # 0..1, eases in/out around a line

tmp = tempfile.mkdtemp()
wav = f'{tmp}/a.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', '44100', '-ac', '1', '-i', '-', wav],
               input=np.clip(track, -32768, 32767).astype(np.int16).tobytes(), check=True)

head_mask = Image.new('L', (IW, IH), 0)
ImageDraw.Draw(head_mask).rectangle((0, 0, IW, NECK_Y - 40), fill=255)
head_mask = head_mask.filter(ImageFilter.GaussianBlur(28))
PIVOT = (IW / 2, NECK_Y)

S = 0.66
FW, FH = int(IW * S), int(IH * S)
for f in range(N):
    t = f / FPS
    k = min(1, max(0, (t - SMILE_AT) / .18), max(0, 1 - (t - SMILE_END) / .25))
    if k == 0:
        face = with_mouth(neutral, 'X', shape_at[f], 1)
    else:
        face = Image.blend(neutral, smile, k) if k < 1 else smile.copy()
        face = lift_brows(face, k)
    a = lid(t)
    if a > 0:
        off = (round(SMILE_SHIFT[0] * k), round(SMILE_SHIFT[1] * k))
        face.alpha_composite(faded(BLINK, a), (BXY[0] + off[0], BXY[1] + off[1]))
    # head while speaking: tilt ±1° (slow, follows the line) + nod up to 3 px on stressed sounds
    ang = 1.0 * talk[f] * math.sin(2 * math.pi * t / 2.3)
    dy = 3.0 * nod[f]
    fig = face
    if abs(ang) > .05 or dy > .2:
        head = face.copy(); head.putalpha(Image.fromarray(np.minimum(np.array(face.getchannel('A')), np.array(head_mask))))
        head = head.rotate(ang, resample=Image.BICUBIC, center=PIVOT).transform(head.size, Image.AFFINE, (1, 0, 0, 0, 1, -dy), Image.BICUBIC)
        fig = face.copy(); fig.alpha_composite(head)
    breath = 1 + .010 * (0.5 - 0.5 * math.cos(2 * math.pi * t / 3.6))
    antic = 1 - .01 * math.sin(math.pi * min(1, max(0, (t - SMILE_AT + .12) / .3)))
    sway = .6 * math.sin(2 * math.pi * t / 7.0)
    fw, fh = int(FW * antic), int(FH * breath * antic)
    img = fig.resize((fw, fh), Image.BICUBIC).rotate(sway, resample=Image.BICUBIC, center=(fw / 2, fh * .8), expand=False)
    frame = bg.copy()
    frame.paste(img, ((W - fw) // 2, H - fh + 10), img)
    frame.save(f'{tmp}/f{f:04d}.png')

out = os.path.join(HERE, 'ilora_canli_numune.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/f%04d.png', '-i', wav, '-c:v', 'libx264',
                '-pix_fmt', 'yuv420p', '-crf', '23', '-preset', 'slow', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', out], check=True)
print(out, os.path.getsize(out) // 1024, 'KB', 'blinks', [round(b, 2) for b in blinks])
