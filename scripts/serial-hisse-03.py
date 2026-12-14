"""Audio-Serial, 3-cü hissə “Yağışdan qaçanlar” — yığma skripti (8 Dek 2026). Ssenari: docs/serial/hisse-03.md; mənbələr: audio/serial/README.md.

Usage: python3 scripts/serial-hisse-03.py <work dir>
  <work dir>/ep3/     — Chirp wavs, named md5('who|text|rate')[:10].wav (python3 scripts/serial-tts.py <work dir> 3)
  <work dir>/sfx/src/ — the Wikimedia files listed in audio/serial/README.md (spaces → _)
Writes <work dir>/ep3/hisse-03.mp3 and hisse-03.json; copy them to audio/serial/. Needs ffmpeg and numpy.
"""
import os,sys
os.chdir(sys.argv[1]); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,hashlib,numpy as np,wave
sys.path.insert(0,os.path.join(ROOT,'scripts')); from serial_mix import finish,loop,env_from  # shared mix: ducking, levels, balance check
from numpy.fft import rfft,irfft,rfftfreq
SR=24000; D='ep3'; X='sfx/src/'; E=ROOT+'/audio/emotions/'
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

# ---- sounds made in code (no copyright): steps, splash, drip, cups ----
def steps(k=4,gap=0.32,heavy=False,wet=False):
    x=np.zeros(int((0.3+k*gap)*SR))
    for i in range(k):
        n=int(.09*SR); b=band(rng.standard_normal(n),60,300 if heavy else 500)*env(n,.002,.035 if heavy else .025)
        o=int((.05+i*gap)*SR); x[o:o+n]+=b*rng.uniform(.8,1)
        if wet:  # splash on a wet street
            m=int(.18*SR); s=band(rng.standard_normal(m),1500,7000)*env(m,.004,.05)*.35; x[o:o+m]+=s
    return pk(band(x,40,7000 if wet else 350),-20)
def cup():   # ceramic cup set on a saucer
    n=int(.35*SR); t=np.arange(n)/SR; f=rng.uniform(2300,2700)
    s=sum(np.sin(2*np.pi*f*m*t)*w for m,w in [(1,1),(1.58,.5),(2.31,.3)])*env(n,.001,.05)
    th=band(rng.standard_normal(int(.04*SR)),150,1500)*env(int(.04*SR),.001,.01); s[:len(th)]+=th*1.5
    return pk(s,-24)

# ---- Wikimedia Commons (CC0 / public domain), see audio/serial/README.md ----
chime=lambda: pk(fade(load(X+'Windchimes.ogg',0.6,2.2),.01,.6),-18)
doorclose=lambda: pk(fade(load(X+'Closing_an_old_door.ogg',3.2,1.6),.01,.3),-16)
PAPER=load(X+'Book_paper_pages_assorted.ogg')
def _paper_hits():
    w=int(.05*SR); e=np.array([rms(PAPER[i:i+w]) for i in range(0,len(PAPER)-w,w)])
    idx=[i for i in range(1,len(e)-1) if e[i]>=e[i-1] and e[i]>=e[i+1] and 20*np.log10(e[i])>-38]
    out=[]
    for i in idx:
        if not out or i-out[-1]>8: out.append(i)
    return [i*w for i in out]
HITS=_paper_hits()
COINS=load(X+'Coins_dropped_on_wooden_floor.ogg')
def note(i,coin=False):   # one banknote laid on the counter (paper flick), sometimes with a coin
    o=max(HITS[i%len(HITS)]-int(.06*SR),0); p=fade(PAPER[o:o+int(.35*SR)],.005,.12); p=pk(band(p,300,9000),-24)
    if coin:
        c=COINS[int(1.0*SR):int(1.5*SR)]; c=pk(fade(c,.003,.15),-30); p=np.pad(p,(0,max(0,len(c)-len(p)))); p[:len(c)]+=c
    return p
pour=lambda: pk(fade(load(X+'Boiling_water_being_poured_into_a_mug_for_tea.ogg',2.6,3.0),.3,.6),-26)

def wheels(d=1.6):   # suitcase wheels on a tiled floor (made in code)
    n=int(d*SR); r=band(rng.standard_normal(n),80,900)*.5
    k=np.zeros(n); step=int(.14*SR)
    for o in range(int(.05*SR),n-int(.03*SR),step):
        m=int(.025*SR); k[o:o+m]+=band(rng.standard_normal(m),300,3000)*env(m,.001,.008)
    return pk(fade(r+k*2.5,.15,.4),-24)
CROWD=load(X+'Restaurant_ambience.ogg',2.0,40.0)
def crowd(d):   # people murmuring and laughing behind; words are filtered out (low-pass), only the noise of a group remains
    x=np.tile(CROWD,int(d*SR)//len(CROWD)+1)[:int(d*SR)]
    return db(fade(band(x,120,1100),1.2,2.5),-34)
chalk=lambda d: pk(fade(load(X+'Chalkboard-writing.ogg',1.5,d),.08,.3),-21)
# ---- timeline ----
voice=np.zeros(int(150*SR)); speech=np.zeros(len(voice)); t=2.0; marks={}
EV=[]  # timeline for the player (subtitles, sound notes): audio/serial/hisse-03.json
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
def count(words,az,first=0):
    # Bili counts banknotes: a note goes down, then he says the number quietly
    for i,(w,a) in enumerate(zip(words,az)):
        put(note(first+i,coin=(i%2==1)),ev=sfx('money','Pul sayılır') if i==0 else None); wait(0.25)
        L('M',w,a,0.9,0.35,0.7)

# 1. Empty café, heavy rain
wait(1.2); say(emo('mascot','sigh',-26),1.0,ev=emote('M','Bili ah çəkir'))
# 2. Tourists run in from the rain
marks['door1']=t; put(chime(),ev=sfx('bell','Qapının zəngi')); put(wheels(2.2),t+0.4,ev=sfx('suitcase','Çamadanlar, turistlər girir')); put(steps(7,0.22),t+0.3)
marks['crowd_in']=t+0.6; wait(1.0); put(emo('strangerF','laugh',-30,1.2),t); wait(0.6); put(doorclose(),t+0.3); wait(1.0)
L('S','Excuse me! Do you speak English?','Bağışlayın! İngiliscə danışırsınız?',1.5,0.3)
L('M','Sorry? More slowly, please.','Bağışlayın? Bir az yavaş, zəhmət olmasa.',gap=0.15)
say(emo('strangerF','chuckle',-26,0.9),0.1,ev=emote('S','Turist gülür'))
L('S','Do... you... speak... English?','İngiliscə… danışırsınız?',0.8,0.3)
L('M','Yes, a little.','Bəli, bir az.',gap=0.3)
L('S','Tea, please!','Çay, zəhmət olmasa!',gap=0.5)
L('M','One, two, three, four, five... OK!','Bir, iki, üç, dörd, beş… Oldu!',1.0,0.3)
put(pour(),ev=sfx('tea','Çay süzülür')); wait(2.0)
for i in range(5): put(cup(),t+i*0.3,0.9 if i else 1.0,ev=sfx('cup','Beş fincan') if i==0 else None)
wait(1.8)
L('G','Hello! Where are you from?','Salam! Haradansınız?',gap=0.3)
L('S',"I'm from France.",'Mən Fransadanam.',gap=0.35)
L('S',"She's from Turkey. She's Turkish.",'O, Türkiyədəndir. Türkdür.',gap=0.3)
L('S','And you? Where are you from?','Bəs siz? Siz haradansınız?',gap=0.3)
L('M',"I'm from Baku.",'Mən Bakıdanam.',gap=0.3)
L('G','Me too!','Mən də!',gap=0.35)
put(cup(),t-0.1,0.8); L('S','Hello, Baku!','Salam, Bakı!',1.0,0.8)
# 3. Rain weakens, they pay and leave
marks['rain_down']=t
put(steps(4,0.3)); put(wheels(1.4),t+0.3); wait(0.9)
put(note(3,coin=True),gain=1.5,ev=sfx('money','Turistlər pulu verir')); wait(0.35); put(note(4),gain=1.4); wait(0.35); put(note(5,coin=True),gain=1.5); wait(0.7)
L('S','Thank you! Bye!','Təşəkkür edirəm! Hələlik!',gap=0.3)
L('M','Goodbye! Thank you!','Görüşənədək! Təşəkkür edirəm!',gap=0.3)
marks['door2']=t; put(chime(),ev=sfx('door','Qapı bağlanır')); put(wheels(1.6),t+0.2); wait(1.2); put(doorclose()); marks['crowd_out']=t; wait(2.0)
# 4. Counting again — sixty
count(['Ten...','Twenty...','Thirty...','Forty...','Fifty...'],['On…','İyirmi…','Otuz…','Qırx…','Əlli…'],first=10)
put(note(16,coin=True),ev=sfx('money','Daha bir əskinas')); wait(0.55)
L('M','Sixty!','Altmış!',1.0,1.0)
L('G','France... Turkey...','Fransa… Türkiyə…',0.85,0.7,0.85)
L('G','Bili!','Bili!',1.0,0.25,1.1)
L('M','Yes?','Hə?',gap=0.4)
ch=chalk(3.6); put(ch,ev=sfx('chalk','İlora lövhəyə yazır')); wait(0.6)
L('G','Hello, France! Hello, Turkey!','Salam, Fransa! Salam, Türkiyə!',0.95,0.4)
wait(max(0,len(ch)/SR-2.6))
L('M',"Sorry? I don't understand.",'Bağışla? Başa düşmürəm.',gap=0.2)
say(emo('girl','laugh',-25),2.5,ev=emote('G','İlora gülür'))
def swell(n,at,dur=2.4,amt=1.0):
    x=np.zeros(n); o=int(at*SR); m=int(dur*SR); seg=amt*np.sin(np.linspace(0,np.pi,m)); x[o:o+m]+=seg[:len(x[o:o+m])]; return x
n=int(t*SR)
# beds (episode 3, daytime): a downpour (another recording) that weakens after the tourists; the street when the door opens;
# the tourists' murmur; the clock only before they come and after they leave
rain=loop(db(band(load(X+'Rain_on_a_veranda_and_t.ogg'),80,10000),-42),n)
street=loop(db(band(load(X+'Sunday_in_the_city_street_noise1.ogg',90,40),60,6000),-44),n)
clock=loop(db(band(load(X+'Clock_(tic_tac).ogg'),1500,10000),-58),n)
gr=env_from(n,[(0,1),(marks['rain_down'],1),(marks['rain_down']+6,.35),(t+1,.35)])+swell(n,marks['door1'],2.4,0.8)+swell(n,marks['door2'],2.4,0.4)
gs=swell(n,marks['door1'],2.6,1.0)+swell(n,marks['door2'],2.6,1.0)
gc=env_from(n,[(0,1),(marks['door1'],1),(marks['door1']+1.5,0),(marks['crowd_out'],0),(marks['crowd_out']+2,1),(t+1,1)])
a=int(marks['crowd_in']*SR); b=int(marks['crowd_out']*SR); cr=np.zeros(n); cr[a:b]=crowd((b-a)/SR)*10**(-5/20)
finish(D,'hisse-03','Bir neçə gün sonra. Güclü yağış. Kafedə yeganə müştəri İloradır.',t,speech,voice,rain*gr+street*gs+clock*gc+cr,EV)
