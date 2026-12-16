"""“Canlı personaj” demo video (16 Dec 2026): İlora HD (ChatGPT hd2/01, 02, 04) with light animation, own tools only.

Layers and motions (what the app would do with Reanimated, here rendered frame by frame):
  - breathing: body scaleY 1.000 → 1.006, anchored at the bottom, 3.6 s cycle;
  - idle sway: whole figure rotates ±0.35° around the waist, 7 s cycle;
  - head: a head layer (cut above the neck with a soft edge) nods down up to 3 px on stressed sounds while speaking;
  - blink: every 2.6–3.4 s, 130 ms (eyelid drawn here by hand — approximate, ChatGPT eyes-closed images replace it);
  - mouth: timeline from scripts/lipsync.py; open shapes use the mouth of hd2/02 (speaking), scaled per shape;
  - expression change neutral → smile: 180 ms cross-fade with a small anticipation (scale 0.99 → 1).
Usage: python3 docs/ekran-v2/vizual/agiz/canli_numune.py → docs/ekran-v2/vizual/agiz/ilora_canli_numune.mp4
"""
import math, os, re, subprocess, sys, tempfile
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..'))
sys.path.insert(0, os.path.join(ROOT, 'scripts'))
import lipsync as L

HD = os.path.join(ROOT, 'docs/ekran-v2/vizual/chatgpt/hd2')
FPS, DUR, W, H = 30, 10.0, 720, 1080
LINES = [(1.4, 'girl_66a9dd8c11', 'Hello! How are you?'), (4.1, 'girl_589f935fbe', "I'm fine, thanks. And you?")]
SMILE_AT = 6.9
BLINKS = [0.9, 3.75, 6.35, 8.6]

neutral = Image.open(f'{HD}/01-Ilora-neutral.png').convert('RGBA')
speak = Image.open(f'{HD}/02-Ilora-speaking.png').convert('RGBA')
smile = Image.open(f'{HD}/04-Ilora-smile.png').convert('RGBA')
bg = Image.open(f'{HD}/15-Apartment.png').convert('RGB').resize((W, H), Image.LANCZOS)
IW, IH = neutral.size
EYES = [(432, 410), (624, 410)]
MOUTH = (535, 540)
NECK_Y = 640                                   # head layer: everything above ~ the chin/neck line

arr = np.array(neutral.convert('RGB')).astype(float)
skin = tuple(int(v) for v in np.median(arr[465:480, 405:445].reshape(-1, 3), axis=0))


def soft_ellipse(size, box, blur):
    m = Image.new('L', size, 0); ImageDraw.Draw(m).ellipse(box, fill=255); return m.filter(ImageFilter.GaussianBlur(blur))


# mouth patch from the speaking image (only the mouth differs from neutral)
MP = (430, 495, 640, 585)
mouth_open = speak.crop(MP)
mouth_mask = soft_ellipse(mouth_open.size, (14, 12, mouth_open.width - 14, mouth_open.height - 12), 8)
SCALE = {'B': (1.0, .55), 'A': (1.0, 1.15), 'E': (1.08, .62), 'O': (.74, 1.05), 'F': (1.0, .42)}


def face_with_mouth(base, shape):
    if shape == 'X':
        return base
    img = base.copy()
    cover = Image.new('RGBA', (300, 130), skin + (255,))           # hide the closed mouth (corners included) first
    cover.putalpha(soft_ellipse((300, 130), (20, 24, 280, 106), 7))
    img.alpha_composite(cover, (MOUTH[0] - 150, MOUTH[1] - 62))
    sx, sy = SCALE[shape]
    pw, ph = int(mouth_open.width * sx), int(mouth_open.height * sy)
    p = mouth_open.resize((pw, ph), Image.LANCZOS); m = mouth_mask.resize((pw, ph), Image.LANCZOS)
    p.putalpha(Image.fromarray(np.minimum(np.array(p.getchannel('A')), np.array(m))))
    img.alpha_composite(p, (MOUTH[0] - pw // 2, (MP[1] + MP[3]) // 2 - ph // 2))
    return img


def blink(img, amount):
    """amount 0..1: 1 = fully closed lid (drawn: skin over the eye + a soft lash line)."""
    if amount <= 0:
        return img
    img = img.copy()
    for ex, ey in EYES:
        lid = Image.new('RGBA', (200, 140), skin + (255,))           # wide enough for the winged lashes
        a = soft_ellipse((200, 140), (8, 10, 192, 128), 5)
        lid.putalpha(a.point(lambda v: int(v * amount)))
        img.alpha_composite(lid, (ex - 100, ey - 70))
        if amount > .6:
            d = ImageDraw.Draw(img)
            al = int(255 * min(1, (amount - .6) / .3))
            pts = [(ex - 52 + i * 5.2, ey + 4 + 10 * math.sin(math.pi * i / 20)) for i in range(21)]
            d.line(pts, fill=(43, 31, 51, al), width=8, joint='curve')
            side = 1 if ex > 500 else -1
            d.line([(ex + side * 52, ey + 4), (ex + side * 68, ey - 6)], fill=(43, 31, 51, al), width=7)
            d.line([(ex + side * 44, ey + 9), (ex + side * 58, ey + 3)], fill=(43, 31, 51, al), width=5)
    return img


# audio track and mouth / nod timelines
def decode(path, sr=44100):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, dtype=np.int16).astype(np.float64)


track = np.zeros(int(DUR * 44100))
shape_at = ['X'] * int(DUR * FPS)
nod = np.zeros(int(DUR * FPS))
for start, fid, text in LINES:
    path = f'{ROOT}/assets/audio/{fid}.m4a'
    s = decode(path); i0 = int(start * 44100); track[i0:i0 + len(s)] += s[:len(track) - i0]
    t = 0.0
    for sh, c in re.findall(r'([XBAEOF])(\d+)', L.timeline(path, text)):
        for _ in range(int(c)):
            f = int((start + t) * FPS)
            if f < len(shape_at): shape_at[f] = sh
            t += .04
    for f in range(int(start * FPS), min(len(nod), int((start + len(s) / 44100) * FPS))):   # fill 30 fps gaps
        if shape_at[f] == 'X' and f > 0 and shape_at[f - 1] != 'X': pass
    env = np.array([np.sqrt(np.mean(s[int(k / FPS * 44100):int((k + 1) / FPS * 44100)] ** 2) + 1e-9) for k in range(int(len(s) / 44100 * FPS))])
    env = env / env.max(); env = np.convolve(env, np.ones(5) / 5, 'same')
    for k, v in enumerate(env):
        f = int(start * FPS) + k
        if f < len(nod): nod[f] = max(0, v - .35) / .65
for f in range(1, len(shape_at) - 1):          # 40 ms steps at 30 fps leave single gaps: keep the previous shape
    if shape_at[f] == 'X' and shape_at[f - 1] != 'X' and shape_at[f + 1] != 'X': shape_at[f] = shape_at[f - 1]
nod = np.convolve(nod, np.ones(4) / 4, 'same')

tmp = tempfile.mkdtemp()
wav = f'{tmp}/a.wav'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 's16le', '-ar', '44100', '-ac', '1', '-i', '-', wav],
               input=np.clip(track, -32768, 32767).astype(np.int16).tobytes(), check=True)

head_mask = Image.new('L', (IW, IH), 0)
ImageDraw.Draw(head_mask).rectangle((0, 0, IW, NECK_Y - 40), fill=255)
head_mask = head_mask.filter(ImageFilter.GaussianBlur(28))

S = 0.66                                         # figure scale in the frame
FW, FH = int(IW * S), int(IH * S)
for f in range(int(DUR * FPS)):
    t = f / FPS
    # expression: neutral → smile cross-fade (180 ms) after SMILE_AT
    k = min(1, max(0, (t - SMILE_AT) / .18))
    base = Image.blend(neutral, smile, k) if 0 < k < 1 else (smile if k >= 1 else neutral)
    face = face_with_mouth(base, shape_at[f] if k == 0 else 'X')
    bl = max([max(0, 1 - abs(t - b) / .065) for b in BLINKS])
    face = blink(face, min(1, bl * 1.6))
    # head nod: head layer moved down a few px on stressed sounds
    dy = 3.0 * nod[f]
    fig = face.copy()
    if dy > .2:
        head = face.copy(); head.putalpha(Image.fromarray(np.minimum(np.array(face.getchannel('A')), np.array(head_mask))))
        fig.alpha_composite(head.transform(head.size, Image.AFFINE, (1, 0, 0, 0, 1, -dy), Image.BICUBIC))
    # breathing + anticipation + sway
    breath = 1 + .006 * (0.5 - 0.5 * math.cos(2 * math.pi * t / 3.6))
    antic = 1 - .01 * math.sin(math.pi * min(1, max(0, (t - SMILE_AT + .12) / .3)))
    sway = .35 * math.sin(2 * math.pi * t / 7.0)
    fw, fh = int(FW * antic), int(FH * breath * antic)
    img = fig.resize((fw, fh), Image.BICUBIC).rotate(sway, resample=Image.BICUBIC, center=(fw / 2, fh * .8), expand=False)
    frame = bg.copy()
    frame.paste(img, ((W - fw) // 2, H - fh + 10), img)
    frame.save(f'{tmp}/f{f:04d}.png')

out = os.path.join(HERE, 'ilora_canli_numune.mp4')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', str(FPS), '-i', f'{tmp}/f%04d.png', '-i', wav, '-c:v', 'libx264',
                '-pix_fmt', 'yuv420p', '-crf', '23', '-preset', 'slow', '-c:a', 'aac', '-b:a', '96k', '-shortest', '-movflags', '+faststart', out], check=True)
print(out, os.path.getsize(out) // 1024, 'KB')
