"""Lip-sync demo video (16 Dec 2026): İlora + 3 real recordings, temporary drawn mouths, timeline from scripts/lipsync.py.
Usage: python3 docs/ekran-v2/vizual/agiz/numune_video.py  → docs/ekran-v2/vizual/agiz/ilora_agiz_numune.mp4 (needs ffmpeg, Pillow, numpy)."""
import sys, os, re, subprocess, tempfile

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..', 'scripts'))
import lipsync as L
from PIL import Image, ImageDraw, ImageFont, ImageFilter
ROOT=os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', '..', '..'))
LINES=[('girl_66a9dd8c11','Hello! How are you?'),('girl_c87b630ff4','Nice to meet you!'),('girl_589f935fbe',"I'm fine, thanks. And you?")]
S=3                                   # face scale
im=Image.open(ROOT+'/docs/ekran-v2/vizual/cut/ilora_neutral.webp').convert('RGBA')
box=(20,30,222,250); face=im.crop(box).resize(((box[2]-box[0])*S,(box[3]-box[1])*S),Image.LANCZOS)
cx,cy=(128-box[0])*S,(154-box[1])*S
import numpy as np
_a=np.array(im.convert('RGB')).astype(float)
skin=tuple(int(v) for v in np.median(np.concatenate([_a[162:168,112:144].reshape(-1,3),_a[140:146,104:112].reshape(-1,3),_a[140:146,146:154].reshape(-1,3)]),axis=0))
W,H=720,1000
font=None
for f in ['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf']:
    if os.path.exists(f): font=ImageFont.truetype(f,34); small=ImageFont.truetype(f.replace('-Bold',''),22)
def mouth(shape):
    Q=4; m=Image.new('RGBA',(200*Q,140*Q),(0,0,0,0)); d=ImageDraw.Draw(m)
    ox,oy=100*Q,70*Q; lip=(140,62,58,255); dark=(74,22,34,255); teeth=(255,255,255,255); tongue=(214,102,112,255)
    def oval(w,h,top_teeth=True,tng=True):
        d.ellipse((ox-w*Q,oy-h*Q,ox+w*Q,oy+h*Q),fill=dark,outline=lip,width=3*Q)
        if top_teeth: d.chord((ox-(w-4)*Q,oy-(h-3)*Q,ox+(w-4)*Q,oy+(h-3)*Q),200,340,fill=teeth)
        if tng and h>12: d.chord((ox-(w-8)*Q,oy-(h-4)*Q,ox+(w-8)*Q,oy+(h-3)*Q),30,150,fill=tongue)
    if shape=='X': d.arc((ox-26*Q,oy-14*Q,ox+26*Q,oy+8*Q),20,160,fill=lip,width=4*Q)
    elif shape=='B': oval(20,7,True,False)
    elif shape=='A': oval(22,17)
    elif shape=='E': d.rounded_rectangle((ox-28*Q,oy-8*Q,ox+28*Q,oy+9*Q),radius=8*Q,fill=dark,outline=lip,width=3*Q); d.rectangle((ox-24*Q,oy-6*Q,ox+24*Q,oy+1*Q),fill=teeth)
    elif shape=='O': oval(12,14,False,False)
    elif shape=='F': d.arc((ox-24*Q,oy-6*Q,ox+24*Q,oy+12*Q),20,160,fill=lip,width=5*Q); d.rounded_rectangle((ox-14*Q,oy-2*Q,ox+14*Q,oy+6*Q),radius=2*Q,fill=teeth)
    m=m.resize((200,140),Image.LANCZOS)
    pm=Image.new('L',(200,140),0); ImageDraw.Draw(pm).ellipse((100-66,70-26,100+66,70+26),fill=255); pm=pm.filter(ImageFilter.GaussianBlur(7))
    patch=Image.new('RGBA',(200,140),skin+(255,)); patch.putalpha(pm); patch.alpha_composite(m); m=patch
    return m.resize((200*S//2,140*S//2),Image.LANCZOS)
cache={k:mouth(k) for k in 'XBAEOF'}
NAMES={'X':'bağlı','B':'azca açıq','A':'geniş açıq','E':'geniş (i)','O':'dairəvi','F':'f/v'}
tmp=tempfile.mkdtemp(); n=0; wavs=[]
GAP=12   # 0.48 s silence between lines
for fid,text in LINES:
    tl=L.timeline(f'{ROOT}/assets/audio/{fid}.m4a',text)
    seq=[s for s,c in re.findall(r'([XBAEOF])(\d+)',tl) for _ in range(int(c))]
    dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f'{ROOT}/assets/audio/{fid}.m4a'],capture_output=True,text=True).stdout)
    frames=round(dur*25)
    seq=(seq+['X']*frames)[:frames]+['X']*GAP
    w=f'{tmp}/{fid}.wav'; subprocess.run(['ffmpeg','-v','error','-y','-i',f'{ROOT}/assets/audio/{fid}.m4a','-af',f'apad=pad_dur={GAP*0.04}','-ar','44100','-ac','1',w],check=True); wavs.append(w)
    for s in seq:
        fr=Image.new('RGB',(W,H),(246,247,251)); fr.paste(face,((W-face.width)//2,40),face)
        mo=cache[s]; fr.paste(mo,((W-face.width)//2+cx-mo.width//2,40+cy-mo.height//2),mo)
        d=ImageDraw.Draw(fr)
        d.text((W//2,H-170),text,font=font,fill=(28,26,46),anchor='mm')
        d.text((W//2,H-115),f'ağız: {s} — {NAMES[s]}',font=small,fill=(91,33,182),anchor='mm')
        d.text((W//2,H-60),'Nümunə: ağız formaları müvəqqəti çəkilib (təxmini)',font=small,fill=(107,111,130),anchor='mm')
        fr.save(f'{tmp}/f{n:05d}.png'); n+=1
lst=f'{tmp}/a.txt'; open(lst,'w').write(''.join(f"file '{w}'\n" for w in wavs))
out=ROOT+'/docs/ekran-v2/vizual/agiz/ilora_agiz_numune.mp4'
subprocess.run(['ffmpeg','-v','error','-y','-framerate','25','-i',f'{tmp}/f%05d.png','-f','concat','-safe','0','-i',lst,'-c:v','libx264','-pix_fmt','yuv420p','-crf','28','-preset','slow','-c:a','aac','-b:a','64k','-shortest','-movflags','+faststart',out],check=True)
print(n,'frames',os.path.getsize(out)//1024,'KB')
