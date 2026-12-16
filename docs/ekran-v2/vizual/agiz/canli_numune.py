"""“Canlı personaj” demo video v2 (16 Dec 2026): İlora HD with light animation, own tools only.

v2 uses the real ChatGPT mouth and blink images (layers cut by kes_qatlar.py) and Gemini's review points:
  - mouth: timeline from scripts/lipsync.py; each shape is a real drawn layer (agiz/qatlar/Ilora/B, A, E, O, F);
    shapes switch on a frame with no cross-fade (a cross-fade of two different mouths showed a "double mouth");
    İlora's f/v image (06) was redrawn in the same thin-line style (ChatGPT, 16 Dec 2026);
  - blink: the real closed-eyes layer, at random 2.5–5 s gaps (fixed seed, so every render is the same),
    about one in four is a double blink; the eyes are swapped to closed for 100 ms (3 frames), never faded;
  - breathing: body scaleY 1.000 → 1.010, anchored at the bottom, 3.6 s cycle;
  - idle sway: whole figure rotates ±0.6° around the waist, 7 s cycle;
  - head while speaking: the head layer (cut above the neck, soft edge) tilts up to ±1° and nods up to 3 px with the voice;
  - neutral → smile: a mouth swap on the unchanged head (1 frame slightly open, then the smile layer cut from
    04-smile), small anticipation, brows rise 1 → 2 → 3 px; at the end 2 frames slightly open, then the calm
    closed smile, brows settle; a blink always falls inside the smile. Nothing in the video is cross-faded.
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
BROWS = (360, 280, 710, 345)                    # brow area in 01-neutral

neutral = Image.open(f'{HD}/01-Ilora-neutral.png').convert('RGBA')
bg = Image.open(f'{HD}/15-Apartment.png').convert('RGB').resize((W, H), Image.LANCZOS)
IW, IH = neutral.size
NECK_Y = 640
meta = json.load(open(f'{LAY}/qatlar.json'))['Ilora']
MOUTHS = {s: Image.open(f'{LAY}/Ilora/{s}.png') for s in 'BAEOF'}
SMILE = Image.open(f'{LAY}/Ilora/smile.png')                     # 04-smile's mouth, lined up on the nose (kes_qatlar.py)
SXY = (meta['smile']['x'], meta['smile']['y'])
BLINK = Image.open(f'{LAY}/Ilora/blink.png')
MXY = (meta['mouth']['x'], meta['mouth']['y'])
BXY = (meta['blink']['x'], meta['blink']['y'])


def with_mouth(base, shape):
    img = base.copy()
    if shape != 'X':
        img.alpha_composite(MOUTHS[shape], MXY)
    return img


# brows: the neutral brows lifted 1 → 2 → 3 px (moved, never faded) over a skin-coloured cover
bb = BROWS
nb = np.array(neutral.crop(bb)).astype(float)
dark = (nb[..., :3].sum(-1) < 330) & (nb[..., 3] > 0)
brow_alpha = Image.fromarray((dark * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5)).filter(ImageFilter.GaussianBlur(1.2))
brow = neutral.crop(bb); brow.putalpha(brow_alpha)
skin = tuple(int(v) for v in np.median(nb[~dark][:, :3], axis=0))
cover = Image.new('RGBA', brow.size, skin + (255,))
cover.putalpha(brow_alpha.filter(ImageFilter.MaxFilter(9)).filter(ImageFilter.GaussianBlur(2)))


def lift_brows(img, px):
    if px <= 0:
        return img
    img = img.copy()
    img.alpha_composite(cover, bb[:2])
    img.alpha_composite(brow, (bb[0], bb[1] - px))
    return img


# random blinks (fixed seed): gaps 2.5–5 s, ~1 in 4 double
rnd = random.Random(7)
blinks, t = [], .6
while t < DUR:
    blinks.append(t)
    if rnd.random() < .25: blinks.append(t + .28)
    t += rnd.uniform(2.5, 5.0)
if not any(SMILE_AT + .5 < b < SMILE_END - .3 for b in blinks):   # a held smile without a blink looks frozen
    b = round((SMILE_AT + SMILE_END) / 2 + .4, 2); blinks += [b, b + .28]   # double: the demo keeps one
blinks.sort()
kept = []                                       # at least 1.5 s between blinks (a double blink counts as one)
for b in blinks:
    if not kept or b - kept[-1] >= 1.5 or (b - kept[-1] < .3 and (len(kept) < 2 or kept[-1] - kept[-2] >= .3)):
        kept.append(b)
blinks = kept


def lid(f):
    """1 = closed for 3 frames (100 ms), else 0 — swapped, never faded (a faded lid showed pale pupils)."""
    return 1 if any(0 <= f - round(b * FPS) < 3 for b in blinks) else 0


# smile as a mouth swap on the unchanged neutral head: in = 1 frame slightly open, then smile;
# out = 2 frames slightly open, then the closed calm mouth; brows rise / settle one pixel per frame
F_IN, F_OUT = round(SMILE_AT * FPS), round(SMILE_END * FPS)


def smile_state(f):
    """(mouth override or None, brow lift in px)."""
    if F_IN <= f < F_OUT:
        return ('B' if f == F_IN else 'S'), min(3, f - F_IN + 1)
    if F_OUT <= f < F_OUT + 2:
        return 'B', 2 - (f - F_OUT)
    return None, 0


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
    sm, lift = smile_state(f)
    if sm == 'S':
        face = neutral.copy(); face.alpha_composite(SMILE, SXY)
    else:
        face = with_mouth(neutral, sm or shape_at[f])
    face = lift_brows(face, lift)
    if lid(f):
        face.alpha_composite(BLINK, BXY)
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
