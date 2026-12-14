"""Audio-Serial, 4-cü hissə “Divardakı şəkil” — yığma skripti (12 Dek 2026). Ssenari: docs/serial/hisse-04.md; mənbələr: audio/serial/README.md.

Usage: python3 scripts/serial-hisse-04.py <work dir>
  <work dir>/ep4/     — Chirp wavs, named md5('who|text|rate')[:10].wav (python3 scripts/serial-tts.py <work dir> 4)
  <work dir>/sfx/src/ — the Wikimedia files listed in audio/serial/README.md (spaces → _)
Writes <work dir>/ep4/hisse-04.mp3 and hisse-04.json; copy them to audio/serial/. Needs ffmpeg and numpy.
"""
import os,sys
os.chdir(sys.argv[1]); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,hashlib,numpy as np,wave
sys.path.insert(0,os.path.join(ROOT,'scripts')); from serial_mix import finish,loop,env_from  # shared mix: ducking, levels, balance check
from numpy.fft import rfft,irfft,rfftfreq
SR=24000; D='ep4'; X='sfx/src/'; E=ROOT+'/audio/emotions/'
rng=np.random.default_rng(7)
def load(f,ss=0,t=None):
    a=['ffmpeg','-loglevel','error','-ss',str(ss)]+(['-t',str(t)] if t else [])+['-i',f,'-ac','1','-ar',str(SR),'-f','f32le','-']
    return np.frombuffer(subprocess.run(a,capture_output=True,check=True).stdout,np.float32).copy()
def rms(x): return float(np.sqrt(np.mean(x**2))+1e-9)
def db(x,d): return x/rms(x)*10**(d/20)        # set RMS level in dBFS
def pk(x,d): return x/np.abs(x).max()*10**(d/20) # set peak in dBFS
def fade(x,a=0.01,b=0.05):
    n=len(x); x=x.copy(); ia=int(a*SR); ib=int(b*SR)
    if ia: x[:ia]*=np.linspace(0,1,ia)
    if ib: x[-ib:]*=np.linspace(1,0,ib)
    return x
def line(who,t,r=1.0):
    k=hashlib.md5(f'{who}|{t}|{r}'.encode()).hexdigest()[:10]
    a=load(f'{D}/{k}.wav'); nz=np.where(np.abs(a)>0.01)[0]; a=a[max(nz[0]-600,0):nz[-1]+1200]
    return db(a,-20)
def emo(role,name,d=-22,cut=None):
    a=db(load(f'{E}{role}/{name}.m4a'),d)
    return fade(a[:int(cut*SR)],.005,.25) if cut else a
def env(n,a=0.002,r=0.3):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
def band(x,lo,hi):
    F=rfft(x); f=rfftfreq(len(x),1/SR); F[(f<lo)|(f>hi)]=0; return irfft(F,len(x))

# ---- sounds made in code (no copyright): steps, broom, phone camera, screen swipes, Bili's ringtone ----
def steps(k=4,gap=0.32):
    x=np.zeros(int((0.3+k*gap)*SR))
    for i in range(k):
        n=int(.09*SR); b=band(rng.standard_normal(n),60,500)*env(n,.002,.025)
        o=int((.05+i*gap)*SR); x[o:o+n]+=b*rng.uniform(.8,1)
    return pk(band(x,40,350),-20)
def broom(k=6,gap=0.7):   # a straw broom pushed over a wooden floor: soft, low swishes with a little scrape
    x=np.zeros(int((0.6+k*gap)*SR))
    for i in range(k):
        n=int(rng.uniform(.4,.5)*SR); e=np.sin(np.linspace(0,np.pi,n))**2
        s=band(rng.standard_normal(n),250,2200)*e; sc=band(rng.standard_normal(n),80,400)*e*.6
        o=int((.05+i*gap+rng.uniform(-.05,.05))*SR); x[o:o+n]+=(s+sc)*rng.uniform(.7,1)
    return pk(x,-26)
def broom_down():   # the broom leaned in a corner: a light wooden knock
    n=int(.15*SR); s=band(rng.standard_normal(n),200,2500)*env(n,.001,.02); return pk(s,-22)
def shutter():   # phone camera: two short clicks
    x=np.zeros(int(.2*SR))
    for o in (0,.06):
        n=int(.02*SR); s=band(rng.standard_normal(n),2000,9000)*env(n,.0005,.004); x[int(o*SR):int(o*SR)+n]+=s
    return pk(x,-22)
def swipe():   # finger over a phone screen: a soft, short brush
    n=int(.18*SR); s=band(rng.standard_normal(n),3000,9000)*np.sin(np.linspace(0,np.pi,n)); return pk(s,-29)
def ringtone():   # Bili's smartphone — soft rising plucked notes, ours (episode 1's 4-note marimba was Ilora's phone)
    notes=[(784,0),(988,.12),(1175,.24),(1568,.36),(1175,.6),(1568,.72)]; one=np.zeros(int(1.3*SR))
    for f,t0 in notes:
        m=int(.4*SR); tt=np.arange(m)/SR; s=(np.sin(2*np.pi*f*tt)+.25*np.sin(2*np.pi*2*f*tt)+.1*np.sin(2*np.pi*3*f*tt))*env(m,.003,.12)
        o=int(t0*SR); one[o:o+m]+=s[:len(one)-o]
    x=np.concatenate([one,np.zeros(int(.4*SR)),one]); return pk(band(x,300,6000),-19)
def cup():   # ceramic cup set on a saucer (as in episode 3)
    n=int(.35*SR); t=np.arange(n)/SR; f=rng.uniform(2300,2700)
    s=sum(np.sin(2*np.pi*f*m*t)*w for m,w in [(1,1),(1.58,.5),(2.31,.3)])*env(n,.001,.05)
    th=band(rng.standard_normal(int(.04*SR)),150,1500)*env(int(.04*SR),.001,.01); s[:len(th)]+=th*1.5
    return pk(s,-24)
def pickup():   # phone taken from the counter
    n=int(.08*SR); s=band(rng.standard_normal(n),300,3000)*env(n,.001,.015); return pk(s,-26)

# ---- Wikimedia Commons (CC0 / public domain), see audio/serial/README.md ----
chime=lambda: pk(fade(load(X+'Windchimes.ogg',0.6,2.2),.01,.6),-18)
doorclose=lambda: pk(fade(load(X+'Closing_an_old_door.ogg',3.2,1.6),.01,.3),-16)
# ---- timeline ----
voice=np.zeros(int(150*SR)); speech=np.zeros(len(voice)); t=2.0; marks={}
EV=[]  # timeline for the player (subtitles, sound notes): audio/serial/hisse-04.json
def put(x,at=None,gain=1.0,ev=None):
    global voice,speech
    at=t if at is None else at; o=int(at*SR)
    if o+len(x)>len(voice): voice=np.concatenate([voice,np.zeros(o+len(x)-len(voice)+SR)]); speech=np.pad(speech,(0,len(voice)-len(speech)))
    if ev and ev.get('type') in ('line','emotion'): speech[o:o+len(x)]+=x*gain   # speech: lines and emotions
    else: voice[o:o+len(x)]+=x*gain                                              # everything else: sound effects
    if ev: EV.append(dict(ev,start=round(at,2),end=round(at+len(x)/SR,2)))
def say(x,gap=0.35,ev=None):
    global t; put(x,ev=ev); t+=len(x)/SR+gap
def wait(s):
    global t; t+=s
def sfx(icon,az): return {'type':'sfx','icon':icon,'az':az}
def emote(who,az): return {'type':'emotion','who':who,'az':az}
def L(who,text,az,rate=1.0,gap=0.35,gain=1.0):
    say(line(who,text,rate)*gain,gap,ev={'type':'line','who':who,'en':text,'az':az})

# 1. Sunny morning, Bili sweeps
wait(0.8); marks['sweep']=t; put(broom(7),ev=sfx('broom','Bili süpürür')); wait(4.2)
# 2. Ilora brings Tessa
marks['door1']=t; put(chime(),ev=sfx('bell','Qapının zəngi')); put(doorclose(),t+0.6); put(steps(4,0.3),t+0.9,ev=sfx('steps','Addımlar')); put(steps(4,0.34)*0.8,t+1.05); wait(2.4)
L('G',"Hi, Bili! Bili, this is my friend. This is Tessa.",'Salam, Bili! Bili, bu mənim dostumdur. Bu, Tessadır.',gap=0.3)
L('M',"Hi! Nice to meet you! Where are you from?",'Salam! Tanış olmağıma şadam! Haradansan?',1.5,0.3)
L('F','Sorry? More slowly, please.','Bağışla? Bir az yavaş, zəhmət olmasa.',gap=0.15)
say(emo('girl','chuckle',-25),0.1,ev=emote('G','İlora gülür'))
L('G','Bili!','Bili!',gap=0.35)
L('M','Where... are... you... from?','Haradan… sən… gəlmisən?',0.8,0.3)
L('F',"I'm from the USA.",'Mən ABŞ-danam.',gap=0.6)
put(steps(3,0.32)); wait(1.2)
L('F','Hello, France! Hello, Turkey!','Salam, Fransa! Salam, Türkiyə!',0.95,0.1)
say(emo('friend','chuckle',-26,0.9),0.2,ev=emote('F','Tessa gülür'))
L('G','Yes!','Hə!',gap=0.7)
L('M','Tea?','Çay?',gap=0.4)
say(emo('friend','hmm',-26),0.15,ev=emote('F','Tessa fikirləşir'))
L('F','No, thank you.','Yox, sağ ol.',gap=0.35)
L('G','Tea, please!','Çay, zəhmət olmasa!',gap=0.1)
put(cup(),t+0.6,ev=sfx('cup','Bili İloraya çay verir'))
say(emo('girl','chuckle',-26),1.0,ev=emote('G','İlora gülür'))
# 3. The old photo on the wall
put(broom_down(),ev=sfx('broom','Süpürgə küncə qoyulur')); wait(0.8)
put(shutter(),ev=sfx('camera','Tessa şəkil çəkir')); wait(0.7); put(shutter()); wait(1.0)
L('F','Oh! Is this your mother?','Oo! Bu sənin anandır?',gap=0.35)
L('M',"No, it isn't. This is my grandmother.",'Xeyr. Bu mənim nənəmdir.',gap=0.35)
L('G','Your grandmother?','Sənin nənən?',gap=0.35)
L('F','How old is she?','Neçə yaşı var?',gap=0.4)
L('M',"Here? She's twenty.",'Burada? İyirmi yaşı var.',gap=0.15)
say(emo('friend','chuckle',-27,0.8),0.9,ev=emote('F','Tessa gülür'))
# 4. Tessa's family on her phone
for i in range(3): put(swipe(),t+i*0.4,ev=sfx('phone','Tessa telefonda şəkillərə baxır') if i==0 else None)
wait(1.3)
L('F','This is my brother. His name is Tom.','Bu, qardaşımdır. Adı Tomdur.',gap=0.35)
L('G',"What's his job?",'İşi nədir?',gap=0.35)
L('F',"He's a teacher. He's thirty.",'Müəllimdir. Otuz yaşı var.',gap=0.5)
put(swipe()); wait(0.6)
L('F',"And this is my mother. She's a doctor.",'Bu da anamdır. Həkimdir.',gap=0.35)
L('G','Is this your father?','Bu sənin atandır?',gap=0.35)
L('F',"Yes, it is. He's an engineer.",'Bəli. Mühəndisdir.',gap=0.6)
L('F','Bili, do you have a brother?','Bili, qardaşın var?',gap=0.35)
L('M',"No, I don't.",'Xeyr, yoxdur.',gap=0.4)
L('F','Ilora?','İlora?',gap=0.3)
L('G','No. I have a sister.','Yox. Bacım var.',gap=0.7)
L('F','Bili! Ilora! One, two, three!','Bili! İlora! Bir, iki, üç!',gap=0.1)
put(shutter(),ev=sfx('camera','Üçü birlikdə şəkil çəkdirir')); wait(0.25)
put(emo('girl','laugh',-26),t); put(emo('friend','chuckle',-27),t+0.3,ev=emote('F','Hamı gülür')); put(emo('mascot','laugh',-28),t+0.5); wait(2.6)
# 5. Hook: Bili's phone — grandmother
marks['ring']=t; r=ringtone(); put(r,ev=sfx('phone','Bilinin telefonu zəng çalır')); wait(len(r)/SR-0.3)
put(pickup()); L('M','Sorry.','Bağışlayın.',gap=0.4)
L('M','Hello?','Alo?',gap=0.6)
L('M','Grandmother?','Nənə?',0.9,1.6)
L('M','Yes... Yes...','Hə… Hə…',0.85,0.6)
L('M','OK.','Yaxşı.',0.85,1.2,0.85)
put(pickup()*0.7,ev=sfx('phone','Telefon qoyulur')); wait(1.4)
L('G','Bili? Are you OK?','Bili? Yaxşısan?',0.95,0.6)
say(emo('mascot','sigh',-24),3.0,ev=emote('M','Bili ah çəkir'))
def swell(n,at,dur=2.4,amt=1.0):
    x=np.zeros(n); o=int(at*SR); m=int(dur*SR); seg=amt*np.sin(np.linspace(0,np.pi,m)); x[o:o+m]+=seg[:len(x[o:o+m])]; return x
n=int(t*SR)
# bed (episode 4, sunny morning — the first episode without rain and without the clock): seagulls outside (Baku is by the sea) and a quiet street;
# it comes up a little when the door opens and stays quiet under the phone call
birds=loop(db(band(load(X+'Sunday_in_the_city_street_noise1.ogg',182,50),100,9000),-43),n)   # seagulls and a quiet street (3:02–3:52; episodes 2–3 used 0:20–2:10 of it)
gb=env_from(n,[(0,1),(marks['ring'],1),(marks['ring']+2,.7),(t+1,.9)])+swell(n,marks['door1'],2.6,0.6)
finish(D,'hisse-04','Bir neçə gün sonra. Yağış dayanıb. İlora dostunu gətirir.',t,speech,voice,birds*gb,EV)
