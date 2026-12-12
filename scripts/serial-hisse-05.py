"""Audio-Serial, 5-ci hissə “Təmir günü” — yığma skripti (12 Dek 2026). Ssenari: docs/serial/hisse-05.md; mənbələr: audio/serial/README.md.

Usage: python3 scripts/serial-hisse-05.py <work dir>
  <work dir>/ep5/     — Chirp wavs, named md5('who|text|rate')[:10].wav (python3 scripts/serial-tts.py <work dir> 5)
  <work dir>/sfx/src/ — the Wikimedia files listed in audio/serial/README.md (spaces → _)
Writes <work dir>/ep5/hisse-05.mp3 and hisse-05.json; copy them to audio/serial/. Needs ffmpeg and numpy.
"""
import os,sys
os.chdir(sys.argv[1]); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,hashlib,numpy as np,wave
sys.path.insert(0,os.path.join(ROOT,'scripts')); from serial_mix import finish,loop,env_from  # shared mix: ducking, levels, balance check
from numpy.fft import rfft,irfft,rfftfreq
SR=24000; D='ep5'; X='sfx/src/'; E=ROOT+'/audio/emotions/'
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

# ---- sounds made in code (no copyright) ----
def steps(k=4,gap=0.32,heavy=False):
    x=np.zeros(int((0.3+k*gap)*SR))
    for i in range(k):
        n=int(.09*SR); b=band(rng.standard_normal(n),60,300 if heavy else 500)*env(n,.002,.035 if heavy else .025)
        o=int((.05+i*gap)*SR); x[o:o+n]+=b*rng.uniform(.8,1)
    return pk(band(x,40,350),-20)
def chairs(k=3,gap=0.9):   # chairs lifted onto tables: a scrape, then a wooden knock
    x=np.zeros(int((0.8+k*gap)*SR))
    for i in range(k):
        n=int(.35*SR); c=band(rng.standard_normal(n),200,1200)*np.linspace(1,.3,n)*(1+.5*np.sin(np.arange(n)/SR*2*np.pi*23))
        o=int((.05+i*gap)*SR); x[o:o+n]+=c*.6
        m=int(.12*SR); kn=band(rng.standard_normal(m),120,1500)*env(m,.001,.02); o2=o+int(.45*SR); x[o2:o2+m]+=kn*1.4
    return pk(x,-22)
def dial():   # calling tone heard from Bili's phone (two rings)
    one=np.zeros(int(3.0*SR)); n=int(1.0*SR); tt=np.arange(n)/SR
    s=(np.sin(2*np.pi*440*tt)+np.sin(2*np.pi*480*tt))*np.minimum(1,np.minimum(tt/.02,(1-tt)/.02)); one[:n]=s
    return pk(band(np.concatenate([one,one[:n]]),300,3400),-34)
def toolbag():   # metal tools rattling in a bag
    x=np.zeros(int(1.0*SR))
    for i in range(9):
        n=int(.2*SR); t=np.arange(n)/SR; f=rng.uniform(900,2600)
        s=sum(np.sin(2*np.pi*f*m*t)*w for m,w in [(1,1),(2.7,.5),(5.1,.25)])*env(n,.001,.04)
        o=int(rng.uniform(0,.75)*SR); x[o:o+n]+=s*rng.uniform(.3,1)
    return pk(x,-26)
def rummage(d=1.8):   # hands searching in a bag: fabric rustle
    n=int(d*SR); e=env_from(n,[(s,rng.uniform(.2,1)) for s in np.arange(0,d+.4,.18)])
    return pk(band(rng.standard_normal(n),800,6000)*e,-28)
def hammer(k=3,gap=0.42):   # hammer on a nail in a wall: a hard click with a short wooden body
    x=np.zeros(int((0.4+k*gap)*SR))
    for i in range(k):
        n=int(.18*SR); tt=np.arange(n)/SR
        click=band(rng.standard_normal(n),1500,7000)*env(n,.0002,.004)*1.5
        body=band(rng.standard_normal(n),180,900)*env(n,.0005,.03)+np.sin(2*np.pi*rng.uniform(380,450)*tt)*env(n,.0005,.025)*.8
        ring=np.sin(2*np.pi*2900*tt)*env(n,.0005,.06)*.12
        o=int((.05+i*gap)*SR); x[o:o+n]+=click+body+ring
    return pk(x,-16)
def pencil(d=1.2):   # a pen marking the wall
    n=int(d*SR); e=env_from(n,[(s,rng.uniform(.3,1)) for s in np.arange(0,d+.2,.12)])
    return pk(band(rng.standard_normal(n),2000,8000)*e,-32)
def drill(d=2.0,load_at=None):   # electric drill: brushed motor whine (rough, many partials) + grinding when it bites into the wall
    n=int(d*SR); tt=np.arange(n)/SR; f=np.full(n,280.0)
    ramp=np.minimum(1,tt/.25); f=f*(.4+.6*ramp)
    if load_at is not None: f[int(load_at*SR):]*=.7+.04*np.sin(2*np.pi*9*tt[int(load_at*SR):])
    ph=2*np.pi*np.cumsum(f)/SR; m=sum(np.sin(k*ph+rng.uniform(0,6))/k**.7 for k in range(1,25))
    m=m*(1+.3*band(rng.standard_normal(n),20,200)); noise=band(rng.standard_normal(n),800,8000)*.6
    grind=band(rng.standard_normal(n),300,3000)*(tt>(load_at or d))*1.2
    return pk(fade(band(m,150,6000)*.6+noise*ramp+grind,.05,.08),-20)
def spark():   # electric crackle, then a low "puf" and nothing
    n=int(.7*SR); x=np.zeros(n)
    for i in range(40):
        o=int(rng.uniform(0,.45)*SR); m=int(.003*SR); x[o:o+m]+=rng.standard_normal(m)*rng.uniform(.3,1)
    p=int(.35*SR); tt=np.arange(p)/SR; puf=np.sin(2*np.pi*70*tt)*env(p,.003,.08)*.8+band(rng.standard_normal(p),60,600)*env(p,.002,.06)
    o=int(.45*SR); x[o:o+p]+=puf[:n-o]
    return pk(x,-15)
def lamp_hum(d):   # fluorescent lamp buzz in the room (very quiet)
    tt=np.arange(int(d*SR))/SR; return sum(np.sin(2*np.pi*100*k*tt)/k for k in range(2,7))   # no 100 Hz fundamental: no low drone

# ---- Wikimedia Commons (CC0 / public domain), see audio/serial/README.md ----
chime=lambda: pk(fade(load(X+'Windchimes.ogg',0.6,2.2),.01,.6),-18)
doorclose=lambda: pk(fade(load(X+'Closing_an_old_door.ogg',3.2,1.6),.01,.3),-16)
realkeys=lambda: pk(fade(load(X+'Kitchen_tidy_up.ogg',31.6,1.4),.005,.3),-15)
ratchet=lambda: pk(fade(load(X+'Tools_Ratchet.ogg',0.0,2.5),.05,.4),-19)
# ---- timeline ----
voice=np.zeros(int(150*SR)); speech=np.zeros(len(voice)); t=2.0; marks={}
EV=[]  # timeline for the player (subtitles, sound notes): audio/serial/hisse-05.json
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

# 1. Windy evening, Bili puts chairs on the tables; Tessa comes
wait(0.6); put(chairs(3),ev=sfx('chair','Bili stulları qaldırır')); wait(3.2)
marks['door1']=t; put(chime(),ev=sfx('bell','Qapının zəngi')); put(doorclose(),t+0.6); put(steps(4,0.3),t+0.9); wait(2.2)
L('F','Bili? Are you OK?','Bili? Yaxşısan?',0.95,0.4)
say(emo('mascot','sigh',-25),0.2,ev=emote('M','Bili ah çəkir'))
L('M','My grandmother...','Nənəm…',0.9,0.5)
L('F','Oh. Your grandmother.','Hə. Nənən.',0.95,0.6)
L('M','Hm.','Hm.',gap=0.6)
# 2. Bili calls Lamir — he is already at the door
put(dial(),ev=sfx('phone','Bili Lamirə zəng edir')); wait(4.3)
L('M','Lamir! Where are you?','Lamir! Haradasan?',gap=0.3)
marks['door2']=t+1.2
L('B',"Sorry! Sorry! I'm here! I'm here!",'Bağışla! Bağışla! Buradayam! Buradayam!',1.35,0.0,0.75)
put(chime(),t-0.9,ev=sfx('bell','Elə həmin an qapı zəngi — Lamir gəldi')); put(doorclose(),t+0.1); put(toolbag(),t+0.3); put(steps(3,0.25,True),t+0.2); wait(0.6)
say(emo('friend','chuckle',-26),0.5,ev=emote('F','Tessa gülür'))
L('M','Tessa, this is my friend. This is Lamir.','Tessa, bu mənim dostumdur. Bu, Lamirdir.',gap=0.3)
L('B','Hi! Nice to meet you!','Salam! Tanış olmağıma şadam!',gap=0.3)
L('F','Nice to meet you!','Tanış olmağıma şadam!',gap=0.8)
# 3. Lamir's keys
L('B',"Hm. Where are my keys?",'Hm. Açarlarım haradadır?',gap=0.3)
L('F','Your keys?','Sənin açarların?',gap=0.3)
L('B','My keys! Where are my keys?','Açarlarım! Açarlarım haradadır?',1.1,0.2)
put(rummage(2.6),ev=sfx('bag','Lamir çantasını eşələyir')); wait(0.4)
L('M','In the bag?','Çantada?',gap=0.3)
L('B','No.','Yox.',gap=0.4)
L('F','On the table?','Masanın üstündə?',gap=0.3)
L('B','No...','Yox…',0.9,0.7)
put(realkeys(),gain=0.9,ev=sfx('keys','Açarlar stulun altında cingildəyir')); wait(1.3)
L('M',"Lamir! Here they are! Under the chair!",'Lamir! Budur! Stulun altında!',gap=0.3)
L('B','Oh! Thank you!','Oo! Sağ ol!',gap=0.9)
# 4. Work: tools, the pen, the old bag with the umbrella
put(toolbag(),ev=sfx('tools','Alətlər')); wait(0.6); put(ratchet()); wait(2.4); put(hammer(3),ev=sfx('hammer','Çəkic')); wait(1.6)
L('B','Bili, can I have a pen, please?','Bili, bir qələm verə bilərsən?',gap=0.3)
L('M','Sure. Here you go.','Əlbəttə. Buyur.',gap=0.3)
L('B','Thank you!','Sağ ol!',gap=0.3)
put(pencil(1.2),ev=sfx('pen','Lamir divara işarə qoyur')); wait(1.6)
put(chairs(1)*0.5,ev=sfx('umbrella','Tessa piştaxtanın altında nəsə tapır')); wait(1.0)
L('F',"What's this?",'Bu nədir?',gap=0.6)
L('F','Oh! An umbrella.','Oo! Çətir.',gap=0.3)
L('M','An umbrella? What color is it?','Çətir? Nə rəngdədir?',gap=0.3,gain=0.85)
L('F','Red.','Qırmızı.',gap=0.4)
L('F','Lamir, is this your umbrella?','Lamir, bu sənin çətirindir?',gap=0.3)
L('B','No.','Yox.',gap=0.5)
put(steps(3,0.3)); wait(1.0)
L('M','Red...','Qırmızı…',0.9,0.3)
say(emo('mascot','laugh',-27),0.2,ev=emote('M','Bili gülür'))
L('M',"Hello, Baku! She's from France! It's her umbrella!",'Salam, Bakı! O, Fransadandır! Onun çətiridir!',gap=0.35)
L('F','France?','Fransa?',gap=0.3)
L('M','Yes! Hello, France!','Hə! Salam, Fransa!',gap=0.1)
say(emo('mascot','laugh',-26),1.0,ev=emote('M','Bili gülür'))
# 5. Hook: the drill, a spark, lights out
marks['drill']=t; put(toolbag()*0.7,ev=sfx('tools','Lamir drili götürür')); wait(1.4)
L('B','OK... one, two, three!','Yaxşı… bir, iki, üç!',gap=0.1)
dr=drill(2.2,0.7); put(dr,ev=sfx('drill','Lamir divarı deşir')); wait(1.65); marks['out']=t+0.45; put(spark(),ev=sfx('spark','Elektrik çartıltısı — işıq sönür')); wait(2.4)
L('F','Oh!','Oo!',gap=0.5)
L('F','Bili?','Bili?',0.95,0.6,1.0)
L('M','Lamir...?','Lamir…?',0.9,0.9,0.85)
say(emo('boy','oh',-27),0.2,ev=emote('B','Lamir: “Oh…”'))
L('B','Sorry.','Bağışlayın.',0.85,3.0,0.8)
def swell(n,at,dur=2.4,amt=1.0):
    x=np.zeros(n); o=int(at*SR); m=int(dur*SR); seg=amt*np.sin(np.linspace(0,np.pi,m)); x[o:o+m]+=seg[:len(x[o:o+m])]; return x
n=int(t*SR)
# beds (episode 5, evening, the café closed for repairs): the street behind the closed window (another part of the street
# recording: 2:18–3:02, episodes 2–4 used 0:20–2:10 and 3:02–3:52), muffled; a quiet lamp hum that stops when the lights go out
w=loop(db(band(load(X+'Sunday_in_the_city_street_noise1.ogg',138,44),60,2500),-44),n)
gw=env_from(n,[(0,1),(t+1,1)])+swell(n,marks['door1'],2.4,1.2)+swell(n,marks['door2'],2.4,1.2)
hum=db(lamp_hum(t+1)[:n],-58); gh=env_from(n,[(0,1),(marks['out'],1),(marks['out']+0.05,0),(t+1,0)])
finish(D,'hisse-05','Həmin həftə. Axşam. Nənə gəlməmiş kafe təmir olunur.',t,speech,voice,w*gw+hum*gh,EV)
