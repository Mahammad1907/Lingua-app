"""Audio-Serial, 2-ci hissə “Pul çatmır” — yığma skripti (7 Dek 2026). Ssenari: docs/serial/hisse-02.md; mənbələr: audio/serial/README.md.

Usage: python3 scripts/serial-hisse-02.py <work dir>
  <work dir>/ep2/     — Chirp wavs, named md5('who|text|rate')[:10].wav (python3 scripts/serial-tts.py <work dir> 2)
  <work dir>/sfx/src/ — the Wikimedia files listed in audio/serial/README.md (spaces → _)
Writes <work dir>/ep2/hisse-02.mp3 and hisse-02.json; copy them to audio/serial/. Needs ffmpeg and numpy.
"""
import os,sys
os.chdir(sys.argv[1]); ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
import json,subprocess,hashlib,numpy as np,wave
sys.path.insert(0,os.path.join(ROOT,'scripts')); from serial_mix import finish,loop,env_from  # shared mix: ducking, levels, balance check
from numpy.fft import rfft,irfft,rfftfreq
SR=24000; D='ep2'; X='sfx/src/'; E=ROOT+'/audio/emotions/'
rng=np.random.default_rng(5)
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
def drip(k=3,gap=0.75):
    x=np.zeros(int((0.4+k*gap)*SR))
    for i in range(k):
        n=int(.09*SR); t=np.arange(n)/SR; f=900+9000*t   # rising “plink”
        s=np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.001,.018)
        o=int((.05+i*gap+rng.uniform(-.03,.03))*SR); x[o:o+n]+=s
    x=x+.25*np.roll(x,int(.03*SR))+.1*np.roll(x,int(.07*SR))   # small sink echo
    return pk(x,-22)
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
def gather():   # Bili quickly sweeps the money together
    x=np.concatenate([note(i)*rng.uniform(.6,1) for i in range(5,9)]); x=x[::1]
    sh=pk(fade(load(X+'Shaking_coins_in_palm.ogg',0.3,1.0),.01,.3),-28)
    x=np.pad(x,(0,max(0,len(sh)-len(x)))); x[:len(sh)]+=sh; return x
pour=lambda: pk(fade(load(X+'Boiling_water_being_poured_into_a_mug_for_tea.ogg',2.6,3.0),.3,.6),-26)
tools=lambda: pk(fade(load(X+'Tools_Ratchet.ogg',0.0,3.0),.05,.4),-17)
pencil=lambda d: pk(fade(load(X+'Pencil_scratchings.ogg',3.0,d),.1,.3),-30)

# ---- timeline ----
voice=np.zeros(int(150*SR)); speech=np.zeros(len(voice)); t=2.0; marks={}
EV=[]  # timeline for the player (subtitles, sound notes): audio/serial/hisse-02.json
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
def E_line(who,role,name,text,az,d=-21,gap=0.4):   # a one-word interjection line taken from the emotion library
    say(emo(role,name,d),gap,ev={'type':'line','who':who,'en':text,'az':az})
def count(words,az,first=0):
    # Bili counts banknotes: a note goes down, then he says the number quietly
    global t
    for i,(w,a) in enumerate(zip(words,az)):
        put(note(first+i,coin=(i%2==1)),ev=sfx('money','Pul sayılır') if i==0 else None); wait(0.32)
        L('M',w,a,0.9,0.55,0.7)

# 1. Alone, counting
wait(0.5)
count(['Ten...','Twenty...','Thirty...'],['On…','İyirmi…','Otuz…'])
marks['door1']=t-0.3; put(chime(),t-0.3,ev=sfx('bell','Qapının zəngi')); put(gather(),t-0.1,0.9,ev=sfx('money','Bili pulu tez yığışdırır')); wait(1.0); put(doorclose(),t+0.2); wait(1.1)
L('G','Hi, Bili!','Salam, Bili!',gap=0.3)
L('M','Ilora! Hi! How are you?','İlora! Salam! Necəsən?',gap=0.3)
L('G',"I'm fine, thanks!",'Yaxşıyam, sağ ol!',gap=0.5)
L('G','Lamir? ... Lamir!','Lamir? … Lamir!',1.0,0.2,1.15)
# 2. Lamir runs in, late
marks['door2']=t; put(steps(6,0.2,wet=True),ev=sfx('steps','Qaçan addımlar')); wait(1.1); put(chime(),ev=sfx('bell','Qapının zəngi')); wait(0.5); put(doorclose(),t+0.4); wait(0.5)
L('B','Sorry! Sorry! Hi!','Bağışlayın! Bağışlayın! Salam!',1.12,0.2)
say(emo('girl','chuckle',-25,1.0),0.15,ev=emote('G','İlora gülür'))
L('B','Hello! My name is Lamir.','Salam! Mənim adım Lamirdir.',gap=0.3)
L('M','Sorry? Lamir? How do you spell it?','Bağışla? Lamir? Necə yazılır?',gap=0.3)
L('B','L-A-M-I-R.','L-A-M-I-R.',0.85,0.35)
L('M',"Lamir! Nice to meet you. I'm Bili.",'Lamir! Tanış olduğuma şadam. Mən Biliyəm.',gap=0.3)
L('B','You too!','Mən də!',gap=0.5)
# 3. Tea
L('M','Tea?','Çay?',gap=0.3); L('G','Tea, please!','Çay, zəhmət olmasa!',gap=0.25); L('B','Tea, please!','Çay, zəhmət olmasa!',gap=0.3)
put(pour(),ev=sfx('tea','Çay süzülür')); wait(2.6); put(cup(),ev=sfx('cup','Fincanlar')); wait(0.35); put(cup()); wait(0.5)
L('B','Thank you!','Sağ ol!',gap=0.3); L('M',"You're welcome.",'Dəyməz.',gap=0.6)
# 4. The dripping tap
put(drip(3,0.7),ev=sfx('drip','Kran damcılayır')); wait(1.8)
E_line('B','boy','hmm','Hm?','Hm?',-23,0.3)
put(drip(2,0.6)); wait(1.0)
E_line('B','boy','oh','Oh!','Ah!',-22,0.4)
put(steps(3,0.25)); wait(0.6); put(tools(),ev=sfx('tools','Lamir kranı düzəldir')); put(drip(2,0.9)*0.7,t); wait(3.6)
L('M','Oh! Thank you, Lamir!','Ah! Sağ ol, Lamir!',gap=0.3); L('B','No problem!','Eybi yox!',gap=0.6)
# 5. Phone number
L('M',"Lamir, what's your phone number?",'Lamir, telefon nömrən neçədir?',gap=0.3)
L('B',"It's oh five five, two eight one, four six, nine three.",'055 281 46 93.',1.4,0.35)
L('M','Sorry? More slowly, please.','Bağışla? Bir az yavaş, zəhmət olmasa.',gap=0.15)
say(emo('girl','laugh',-27,1.1),0.1,ev=emote('G','İlora gülür'))
L('B','Oh five five... two eight one... four six... nine three.','055… 281… 46… 93.',0.9,0.35)
pc=pencil(4.2); put(pc,t-0.2,ev=sfx('pencil','Bili nömrəni yazır'))
L('M','Oh five five, two eight one, four six, nine three. Is that right?','055 281 46 93. Düzdür?',1.0,0.3)
L('B',"Yes, that's right.",'Bəli, düzdür.',gap=0.9)
# 6. Leaving
put(steps(5,0.34),ev=sfx('steps','Addımlar qapıya')); wait(1.6)
L('B','Bye, Bili!','Hələlik, Bili!',gap=0.25); L('M','Bye, Lamir!','Hələlik, Lamir!',gap=1.0)
L('G','Bili... are you OK?','Bili… sən yaxşısan?',0.92,1.3,0.9)
L('M',"I'm OK.",'Yaxşıyam.',0.92,0.9); L('M',"I'm fine, thanks.",'Yaxşıyam, sağ ol.',0.95,0.9)
L('G','OK. Bye, Bili!','Yaxşı. Hələlik, Bili!',0.95,0.4)
L('M','Bye, Ilora.','Hələlik, İlora.',0.9,0.5,0.85)
marks['door3']=t; put(chime(),ev=sfx('door','Qapı bağlanır')); wait(0.7); put(doorclose()); wait(2.5)
marks['alone']=t
# 7. Hook: counting again
say(emo('mascot','sigh',-27),0.8,ev=emote('M','Bili ah çəkir'))
count(['Ten...','Twenty...','Thirty...','Forty...'],['On…','İyirmi…','Otuz…','Qırx…'],first=10)
put(note(15,coin=True),ev=sfx('money','Son əskinas')); wait(0.6)
L('M','Fifty.','Əlli.',0.88,3.2,0.75)
L('M','No.','Yox.',0.8,5.0,0.7)
def swell(n,at,dur=2.4,amt=1.0):
    x=np.zeros(n); o=int(at*SR); m=int(dur*SR); seg=amt*np.sin(np.linspace(0,np.pi,m)); x[o:o+m]+=seg[:len(x[o:o+m])]; return x
n=int(t*SR)
# beds (episode 2, night): light drizzle (not the window rain of episode 1); the street comes in when the door opens;
# the clock only while Bili is alone (start and end)
rain=loop(db(band(load(X+'Listening_to_Raindrops_(1035382_-_drizzle_loop).mp3'),150,9000),-45),n)
street=loop(db(band(load(X+'Sunday_in_the_city_street_noise1.ogg',20,60),60,6000),-44),n)
clock=loop(db(band(load(X+'Clock_(tic_tac).ogg'),1500,10000),-58),n)
doors=[marks['door1'],marks['door2'],marks['door3']]
gs=sum(swell(n,d,2.6,1.0) for d in doors); gr=1+sum(swell(n,d,2.6,0.6) for d in doors)
gc=env_from(n,[(0,1),(marks['door1'],1),(marks['door1']+1.5,0),(marks['alone']-1,0),(marks['alone']+1,1),(t+1,1)])
finish(D,'hisse-02','Ertəsi axşam. Yenə yağış. Bili kassada pulu sayır.',t,speech,voice,rain*gr+street*gs+clock*gc,EV)
