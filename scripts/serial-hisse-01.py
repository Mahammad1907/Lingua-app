"""Audio-Serial, 1-ci hissə “Yağışlı kafe” — yığma skripti (7 Dek 2026). Ssenari: docs/serial/hisse-01.md; mənbələr: audio/serial/README.md.

Usage: python3 scripts/serial-hisse-01.py <work dir>
  <work dir>/ep1b/   — Chirp wavs, named md5('who|text|rate')[:10].wav (Cloud TTS, voices in the README)
  <work dir>/sfx/src/ — the Wikimedia files listed in audio/serial/README.md (spaces → _)
Writes <work dir>/ep1b/hisse-01.mp3; copy it to audio/serial/. Needs ffmpeg and numpy.
"""
import os,sys
os.chdir(sys.argv[1]); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,hashlib,numpy as np,wave
sys.path.insert(0,os.path.join(ROOT,'scripts')); from serial_mix import finish,loop,env_from  # shared mix: ducking, levels, balance check
SR=24000; D='ep1b'; X='sfx/src/'; E=ROOT+'/audio/emotions/'
rng=np.random.default_rng(3)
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
def emo(role,name,d=-22): return db(load(f'{E}{role}/{name}.m4a'),d)
def env(n,a=0.002,r=0.3):
    t=np.arange(n)/SR; return np.minimum(1,t/a)*np.exp(-t/r)
from numpy.fft import rfft,irfft,rfftfreq
def band(x,lo,hi):
    X=rfft(x); f=rfftfreq(len(x),1/SR); X[(f<lo)|(f>hi)]=0; return irfft(X,len(x))
def steps(k=4,gap=0.32,heavy=False):
    x=np.zeros(int((0.3+k*gap)*SR))
    for i in range(k):
        n=int(.09*SR); b=band(rng.standard_normal(n),60,300 if heavy else 500)*env(n,.002,.035 if heavy else .025)
        o=int((.05+i*gap)*SR); x[o:o+n]+=b*rng.uniform(.8,1)
    return pk(band(x,40,250 if heavy else 350),-18 if heavy else -21)
def chair():
    n=int(.5*SR); c=band(rng.standard_normal(n),200,1200)*np.linspace(1,.2,n)*(1+.5*np.sin(np.arange(n)/SR*2*np.pi*23))
    return pk(fade(c,.02,.1),-24)
def ringtone():   # original 4-note marimba pattern, ours
    notes=[(1047,0),(1319,.15),(1568,.30),(1319,.45)]; one=np.zeros(int(.9*SR))
    for f,t0 in notes:
        n=int(.35*SR); t=np.arange(n)/SR; s=(np.sin(2*np.pi*f*t)+.3*np.sin(2*np.pi*4*f*t)*np.exp(-t/.02))*env(n,.002,.09)
        o=int(t0*SR); one[o:o+n]+=s[:len(one)-o]
    x=np.concatenate([one,np.zeros(int(.25*SR)),one]); return pk(band(x,300,5000),-16)
def keys():
    x=np.zeros(int(1.2*SR))
    for i in range(14):
        n=int(.25*SR); t=np.arange(n)/SR; f=rng.uniform(2500,6500)
        s=sum(np.sin(2*np.pi*f*m*t)*w for m,w in [(1,1),(1.47,.6),(2.09,.4),(2.76,.3)])*env(n,.001,.03)
        o=int((rng.uniform(0,.5) if i<10 else rng.uniform(.75,.9))*SR); x[o:o+n]+=s*rng.uniform(.3,1)
    thud=band(rng.standard_normal(int(.08*SR)),80,600)*env(int(.08*SR),.001,.02); o=int(.8*SR); x[o:o+len(thud)]+=thud*2
    return pk(x,-18)
chime=lambda: pk(fade(load(X+'Windchimes.ogg',0.6,2.2),.01,.6),-18)
doorclose=lambda: pk(fade(load(X+'Closing_an_old_door.ogg',3.2,1.6),.01,.3),-16)
cup=lambda: pk(fade(load(X+'Kitchen_tidy_up.ogg',33.6,1.4),.005,.3),-11)
realkeys=lambda: pk(fade(load(X+'Kitchen_tidy_up.ogg',31.6,1.4),.005,.3),-15)
def espresso(d):
    n=int(d*SR); h=band(rng.standard_normal(n),1800,9000); jit=1+.25*np.convolve(rng.standard_normal(n),np.ones(2400)/2400,'same')*30
    h=db(h*jit,-27); tt=np.arange(n)/SR; buzz=sum(np.sin(2*np.pi*50*k*tt)/k for k in range(1,9))*(1+.15*np.sin(2*np.pi*3*tt))  # vibratory pump, made in code
    pump=db(band(buzz+.3*rng.standard_normal(n),60,1500),-36)
    x=h+np.pad(pump,(0,n-len(pump)))
    return fade(x,.45,.9)

# timeline: (kind, payload, gap after)
T=[]; voice=np.zeros(int(150*SR)); speech=np.zeros(len(voice)); t=2.5; marks={}
EV=[]  # timeline for the player (subtitles, sound notes): audio/serial/hisse-01.json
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
# opening: empty café, rain, clock; Bili sighs
wait(1.0); say(emo('mascot','sigh',-26),1.2,ev=emote('M','Bili ah çəkir'))
marks['door1']=t; put(chime(),ev=sfx('bell','Qapının zəngi')); wait(0.5); put(doorclose(),t+0.6); wait(1.0); put(steps(4),ev=sfx('steps','Addımlar')); wait(1.4); put(chair()); wait(0.7)
L('G','Excuse me...','Bağışlayın…',gap=0.3); L('M','Hi!','Salam!',gap=0.3); L('G','Hi!','Salam!',gap=0.5)
put(cup(),ev=sfx('cup','Fincan düşür')); wait(0.6)
L('G','Oh! Sorry! Sorry!','Ay! Bağışla! Bağışla!',1.12,0.3); L('M','No problem!','Eybi yox!'); L('G','Thank you.','Sağ ol.'); L('M',"You're welcome.",'Dəyməz.',gap=0.7)
L('M',"Hello! I'm Bili. What's your name?",'Salam! Mən Biliyəm. Sənin adın nədir?',gap=0.15)
il=line('G','My name is Ilora.'); es=espresso(len(il)/SR+2.0); put(es,t-0.4,ev=sfx('coffee','Qəhvə maşını'))
say(il*0.4,0.9,ev={'type':'line','who':'G','en':'My name is Ilora.','az':'Mənim adım İloradır.','muffled':True})
L('M',"Sorry? I don't understand. Again, please.",'Bağışla? Başa düşmürəm. Bir daha, zəhmət olmasa.',gap=0.3)
say(emo('girl','chuckle',-25),0.05,ev=emote('G','İlora gülür')); L('G','My name is Ilora!','Mənim adım İloradır!',1.05)
L('M','Ilora! Nice to meet you.','İlora! Tanış olduğuma şadam.',gap=0.3); L('G','You too!','Mən də!',gap=0.7)
L('M','How are you, Ilora?','Necəsən, İlora?'); L('G',"I'm OK, thanks. And you?",'Normalam, sağ ol. Bəs sən?'); L('M',"I'm fine, thank you.",'Yaxşıyam, sağ ol.',gap=0.6)
put(ringtone(),ev=sfx('phone','Telefon zəng çalır')); wait(1.6)
L('G','Hi! ... OK, OK. Bye!','Salam! … Yaxşı, yaxşı. Hələlik!',1.25,0.3); L('G','Sorry, Bili! Nice to meet you! Bye!','Bağışla, Bili! Tanış olduğuma şadam! Hələlik!',1.7,0.4)
L('M','Sorry? Slowly, please.','Bağışla? Yavaş, zəhmət olmasa.',gap=0.4)
say(emo('girl','laugh',-26),0.1,ev=emote('G','İlora gülür')); L('G','Nice... to... meet... you.','Tanış… olduğuma… şadam.',0.7,0.25)
L('M','You too!','Mən də!',gap=0.6)
L('G','Bye, Bili!','Hələlik, Bili!',gap=0.3); L('M','Goodbye, Ilora!','Görüşənədək, İlora!',gap=0.4)
put(steps(3)); wait(0.9); put(chime(),ev=sfx('door','Qapı bağlanır')); wait(0.8); put(doorclose()); wait(2.0)
marks['rainlow']=t
# alone; then the landlord
wait(2.5); marks['door2']=t; put(chime(),ev=sfx('bell','Qapının zəngi')); wait(0.6); put(doorclose(),t+0.5); wait(0.9); put(steps(5,0.42,heavy=True),ev=sfx('steps','Ağır addımlar')); wait(2.2)
put(realkeys(),t-0.6,0.8,ev=sfx('keys','Açarlar')); wait(0.4)
L('K','Excuse me.','Bağışlayın.',0.95,0.6); L('K','Bili?','Bili?',0.95,1.6); L('K','Sorry.','Bağışla.',0.9,0.5)
kk=realkeys(); put(kk*0.7,ev=sfx('keys','Açarları piştaxtaya qoyur')); wait(2.8)
say(emo('mascot','oh-sad',-24),0.5,ev=emote('M','Bili kədərlə: “Oh…”')); L('M','OK.','Yaxşı.',0.9,0.3,0.8)
wait(0.8); put(doorclose()*0.7,ev=sfx('door','Qapı bağlanır')); wait(5.5)
def swell(n,at,dur=2.4,amt=1.0):
    x=np.zeros(n); o=int(at*SR); m=int(dur*SR); seg=amt*np.sin(np.linspace(0,np.pi,m)); x[o:o+m]+=seg[:len(x[o:o+m])]; return x
n=int(t*SR)
# beds (episode 1): rain against the window, the clock all through — the first, quiet picture of the café
rain=loop(db(band(load(X+'Rain_against_the_window.ogg',5),80,9000),-44),n)
clock=loop(db(band(load(X+'Clock_(tic_tac).ogg'),1500,10000),-58),n)
g=1+swell(n,marks['door1'],2.2,1.5)+swell(n,marks['door2'],2.2,1.5)
finish(D,'hisse-01','Bakı. Yağışlı axşam. Bilinin nənəsinin kafesi — bu gün yenə boşdur.',t,speech,voice,rain*g+clock,EV)
