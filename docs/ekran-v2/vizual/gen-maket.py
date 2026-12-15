# Generates the 6 phone frames of maketler_v2.html from the app's own design values (v2, 15 Dec 2026).
# Sources: src/components/design/parts.tsx (Header 31-67, KindChip 79-86, Capsule 90-96, MainButton 99-108,
# SituationCard 256-270, Field 293-310, AudioBar/AudioPanel 181-240, styles 320-420), theme.ts, Icons.tsx,
# VoiceOrb.tsx (ORB 112, rings +26/+56, dense ×0.78), HoldToTalk.tsx (title/sub 166-182), TaskScreens.tsx (WaitBubble),
# DesignLesson.tsx (Kömək placement 1076-1110, kindOf 1537, content/footer padding 20 at 1767-1768).
import re
import os
P = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'maketler_v2.html')
PU = '#5B21B6'

def ic(name, size=22, color=PU, stroke=2):
    p = f'stroke="{color}" stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    body = {
        'back': f'<path d="M15 5l-7 7 7 7" {p}/>',
        'dots': f'<circle cx="12" cy="5" r="1.8" fill="{color}"/><circle cx="12" cy="12" r="1.8" fill="{color}"/><circle cx="12" cy="19" r="1.8" fill="{color}"/>',
        'play': f'<path d="M8 5.5v13l11-6.5z" fill="{color}"/>',
        'mic': f'<rect x="9" y="3" width="6" height="11" rx="3" {p}/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7" {p}/>',
        'up': f'<path d="M12 19V5M6 11l6-6 6 6" {p}/>',
        'chat': f'<path d="M4 6a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3H10l-5 4v-4.3A3 3 0 014 13z" {p}/><circle cx="8.5" cy="9.5" r="1" fill="{color}"/><circle cx="12" cy="9.5" r="1" fill="{color}"/><circle cx="15.5" cy="9.5" r="1" fill="{color}"/>',
        'layers': f'<path d="M12 3l9 5-9 5-9-5z" {p}/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5" {p}/>',
        'bulb': f'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" {p}/><path d="M12 0.5v0M3 5l1 1M21 5l-1 1" {p}/>',
        'doc': f'<path d="M7 3h7l4 4v14H7z" {p}/><path d="M14 3v4h4M10 12h5M10 15.5h5M10 9h2" {p}/>',
        'edit': f'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" {p}/>',
        'micOff': f'<path d="M15 9.5V6a3 3 0 00-5.6-1.5M9 9v2a3 3 0 004.6 2.5M5.5 11a6.5 6.5 0 0010.6 5M18.5 11c0 .8-.1 1.5-.4 2.2M12 17.5V21M8.5 21h7M4 4l16 16" {p}/>',
        'muted': f'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" {p}/><path d="M16 10l4 4M20 10l-4 4" {p}/>',
    }[name]
    return f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" aria-hidden="true">{body}</svg>'

def up_az(s): return s.replace('i', 'İ').upper()
def accent(t):  # parts.tsx accentTitle: first word ink, the rest purple
    i = t.find(' ')
    return t if i < 0 else f'{t[:i+1]}<span class="acc">{t[i+1:]}</span>'

def header(p):
    return (f'<div class="hdr"><div class="rd" data-k>{ic("back",20,"#1C1A2E")}</div>'
            f'<div class="trk" data-k><i style="width:{p}%"></i></div><div class="dots" data-k>{ic("dots",22,"#6B6F82")}</div></div>')

def help_btn(): return f'<div class="cap" data-k><span class="capi">{ic("bulb",17)}</span>Kömək</div>'

def situation(lines):  # SituationCard: earlier lines semibold slate, last line extrabold ink
    body = ''.join(f'<span class="{"sa" if i == len(lines)-1 else "st"}">{l}</span>' for i, l in enumerate(lines))
    return f'<div class="sit" data-k><div class="siti">{ic("doc",18)}</div><div class="sitb">{body}</div></div>'

def top(lesson, kind, icon, title, lines, help_=True, short=True):
    # V2 proposal (orange dashed): on scene screens the card keeps only its last line; the scene shows the first one.
    r = help_btn() if help_ else ''
    card = situation(lines[-1:]).replace('class="sit"', 'class="sit v2"') if short else situation(lines)
    return (f'<div class="top"><div class="chiprow"><div class="kchip" data-k>{ic(icon,16)}<span>{up_az(lesson)} · {up_az(kind)}</span></div>{r}</div>'
            f'<h4 class="ttl" data-k>{accent(title)}</h4>{card}</div>')

def ghost(icon, label):  # Capsule tone="ghost": transparent, no border, inkSoft
    return f'<div class="cap ghost" data-k>{ic(icon,19,"#6B6F82")}{label}</div>'
def footer(*items): return '<div class="foot">' + ''.join(items) + '</div>'

def mb(label, off=False): return f'<div class="mb{" off" if off else ""}" data-k>{label}</div>'

def glow(cls=''):
    return (f'<svg class="gl {cls}" viewBox="0 0 120 22" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="gg" x1="0" x2="1">'
            '<stop offset="0" stop-color="#C4B5FD" stop-opacity=".6"/><stop offset=".34" stop-color="#6D28D9"/><stop offset=".5" stop-color="#A855F7"/>'
            '<stop offset=".62" stop-color="#F97316"/><stop offset=".8" stop-color="#7C3AED"/><stop offset="1" stop-color="#C4B5FD" stop-opacity=".6"/></linearGradient></defs>'
            '<path class="wv" d="M0 11 Q7.5 3 15 11 T30 11 T45 11 T60 11 T75 11 T90 11 T105 11 T120 11" stroke="url(#gg)" stroke-width="3" fill="none" stroke-linecap="round"/></svg>')

def audio_bar(target):  # AudioBar: GlowLine, speed pill, play (gap 12 in audioTop)
    return f'<div class="row">{glow()}<div class="pill" data-k>1x</div><button class="play" data-k data-say="{target}" aria-label="Dinlə">{ic("play",24,"#fff")}</button></div>'

def voice_zone(typing):  # voice row (WaitBubble left, Kömək right) + HoldToTalk (dense: orb ×0.78, no sub)
    # V2: the typing way out (map rows want it) takes WaitBubble's place in the voice row; there is no room under the orb.
    return (f'<div class="vrow"><div class="cap neu v2" data-k><span class="capi">{ic("edit",17,"#6B6F82")}</span>{typing}</div>{help_btn()}</div>'
            f'<div class="orbbox"><div class="orbw"><div class="orb" data-k>{ic("mic",31,"#fff",2.2)}</div></div>'
            f'<div class="htitle" data-k>Basılı saxla və danış</div></div>'
            + footer(ghost("micOff", "İndi danışa bilmirəm")))

# Figure with a mouth: mouth position = centre of the smile line, measured on the image (scipy, 15 Dec 2026).
# skin = median of the lighter 60 % of pixels right around the smile line (15 Dec 2026, review: Tessa's patch was too dark)
MOUTH = {'ilora_neutral': (.529, .362, .13, '#fbb983'), 'tessa_neutral': (.541, .442, .12, '#bf6b46'), 'bun_neutral': (.496, .335, .14, '#faaf76'),
         'curly_neutral': (.488, .343, .11, '#fcaf75'), 'glasses_neutral': (.504, .337, .14, '#fbb178')}
def fig(name, fid, style='', cls='fig'):
    x, y, w, skin = MOUTH[name]
    return (f'<span class="{cls}" id="{fid}" data-k style="{style}"><img src="cut/{name}.webp" alt="">'
            f'<i class="lip" style="left:{x*100:.1f}%;top:{y*100:.1f}%;width:{w*150:.1f}%;background:radial-gradient(closest-side,{skin} 62%,transparent)"></i><i class="mouth" style="left:{x*100:.1f}%;top:{y*100:.1f}%;width:{w*70:.1f}%"></i></span>')

FR = {}
FR['S1'] = f'''<div class="phone" id="s1" data-frame="S1-yeni">{header(30)}
{top("Dərs 4","Situasiya","mic","İloraya cavab ver",["Səhər kursda İlora yanına gəlib səndən soruşur.","Cavab ver və eyni sualı ona qaytar."], help_=False)}
<div class="scene" data-clip>
 <img class="bg" src="cut/bg_course_morning.webp" alt="" style="object-position:50% 35%">
 <div class="stage">
 {fig("ilora_neutral","f-s1","left:10px")}
 <div class="bub" data-k><b class="who">İlora</b>{audio_bar("f-s1")}</div>
 </div>
 <div class="scap" data-k>Səhər kursda İlora yanına gəlib səndən soruşur.</div>
</div>
{voice_zone("Yazaraq cavab ver")}
</div>'''

FR['S2'] = f'''<div class="phone" id="s2" data-frame="S2-yeni">{header(55)}
{top("Dərs 2","Situasiya","mic","Soruş və hazırla",["Tessaya qəhvə süzürsən. Süd qabı da yanındadır.","Bilmirsən, o südü sevir, ya yox. Soruş və hazırla."], help_=False)}
<div class="scene" data-clip>
 <img class="bg" src="cut/bg_kitchen_table.webp" alt="" style="object-position:50% 70%">
 <div class="stage">
 {fig("tessa_neutral","f-s2","right:8px")}
 <div class="props" data-k><img class="cup" id="cup" src="cut/coffee_black.webp" alt=""><img class="jug" id="jug" src="cut/milk_jug.webp" alt=""></div>
 </div>
 <div class="scap" data-k>Tessaya qəhvə süzürsən. Süd qabı da yanındadır.</div>
</div>
{voice_zone("Yazaraq soruş")}
</div>'''

FR['S3'] = f'''<div class="phone" id="s3" data-frame="S3-yeni">{header(40)}
{top("Dərs 4","Situasiya","mic","Söhbəti davam et",["Kursda yeni tanışınla indicə adlarınızı dediniz.","Sənin əhvalın: 😊, amma dərsə tələsirsən ⏰."], help_=False)}
<div class="scene band" data-clip>
 <div class="stage">
 {fig("bun_neutral","f-s3","left:10px")}
 <div class="bub" data-k><div class="bh"><b class="who">Yeni tanış</b><span class="steps" aria-label="Növbə 1/2"><i class="on"></i><i></i> ⏰</span></div>{audio_bar("f-s3")}</div>
 </div>
 <div class="scap" data-k>Kursda yeni tanışınla indicə adlarınızı dediniz.</div>
</div>
{voice_zone("Yazaraq de")}
</div>'''

def slot(name, fid, extra=''):
    return f'<div class="slot">{extra}{fig(name, fid, "", "sfig")}</div>'
FR['L1'] = f'''<div class="phone" id="l1" data-frame="L1-yeni">{header(45)}
{top("Dərs 4","Dinləmə","play","Dinlə və çayı ver",["Kursda fasilədir. Üç yoldaşından halını soruşdun.","İsti çay ən çox birinə lazımdır. Dinlə və ona ver."])}
<div class="scene" data-clip><img class="bg" src="cut/bg_course_morning.webp" alt="" style="object-position:50% 72%">
 <div class="stage trio">{slot("curly_neutral","f-l1a")}{slot("bun_neutral","f-l1b")}{slot("ilora_neutral","f-l1c")}
 </div>
 <div class="scap" data-k>Kursda fasilədir. Üç yoldaşından halını soruşdun.</div></div>
<div class="plays">{''.join(f'<button class="play" data-k data-say="f-l1{c}" aria-label="Dinlə">{ic("play",24,"#fff")}</button>' for c in 'abc')}</div>
<div class="tray" data-k><img id="tea" src="cut/tea_cup.webp" alt=""><div><b>Fincanı sürüşdür</b><small>Təkrar və sürət pulsuzdur</small></div></div>
{footer(ghost("muted","İndi dinləyə bilmirəm"), mb("Yoxla", True))}
</div>'''

door = '<span class="door"></span>'
FR['R1'] = f'''<div class="phone" id="r1" data-frame="R1-yeni">{header(20)}
{top("Dərs 4","Yerləşdir","layers","Qeydi qonağa ver",["Ziyafətdə musiqi ucadır, İlora qonaqlara qeyd yazdı.","Hər qeydi oxu və onu uyğun qonağa ver."])}
<div class="scene" data-clip><img class="bg" src="cut/bg_party_room.webp" alt="" style="object-position:50% 0">
 <div class="stage trio">
 <div class="slot">{door}<div class="lab" data-k>Ali</div>{fig("curly_neutral","f-r1a","","sfig wave")}<div class="drop" data-k></div></div>
 <div class="slot"><div class="lab blank" data-k></div>{fig("glasses_neutral","f-r1b","","sfig")}<div class="drop" data-k></div></div>
 <div class="slot"><div class="lab say" data-k>Hi! I'm Nora.</div>{fig("bun_neutral","f-r1c","","sfig")}<div class="drop" data-k></div></div>
 </div>
 <div class="scap" data-k>Ziyafətdə musiqi ucadır, İlora qonaqlara qeyd yazdı.</div>
</div>
<div class="notes">{''.join(f'<div class="nt" data-k style="transform:rotate({r}deg)"><img src="cut/{i}.webp" alt="" style="{fl}"><b>{t}</b></div>' for i,t,r,fl in [('sticky_note','Hello!',-3,''),('note_torn',"What's your name?",2,''),('sticky_note','Nice to meet you.',-2,'filter:hue-rotate(290deg) saturate(.8)')])}</div>
{footer(mb("Yoxla", True))}
</div>'''

FR['W1'] = f'''<div class="phone" id="w1" data-frame="W1-yeni">{header(65)}
{top("Dərs 4","Yazı","chat","Cavab yaz",["Qonşun sənə səsli mesaj göndərdi.","Yazılı cavab ver və eyni sualı ona qaytar."], short=False)}
<div class="chat" data-clip>
 <div class="audio" data-k><div class="audioTop"><div class="av" style="background-image:url(cut/glasses_neutral.webp)"></div><div class="who2"><b>Qonşu</b><small>0:03</small></div><div class="pill" data-k>1x</div><button class="play" data-k data-say="w1" aria-label="Dinlə">{ic("play",24,"#fff")}</button></div>{glow("big")}</div>
 <div class="wait me" data-k>Sənin cavabın</div>
</div>
<div class="fieldw"><div class="field idle" data-k><span class="ph">İngiliscə yaz…</span><div class="send off" data-k>{ic("up",22,"#9A94B3",2.4)}</div></div></div>
{footer(mb("Yoxla", True))}
</div>'''

CSS = r'''/* ===== phone frames (360x640) — values from src/components/design (see gen_maket2.py header) ===== */
.phone{width:360px;height:640px;position:relative;overflow:hidden;border-radius:28px;background:#F6F7FB;color:#1C1A2E;box-shadow:0 18px 40px rgba(91,75,154,.22);font-family:Nunito,sans-serif;flex:none;color-scheme:light;display:flex;flex-direction:column}
.phone *{color-scheme:light}
.phone button{font:inherit;border:0;cursor:pointer}
.hdr{display:flex;align-items:center;gap:12px;padding:6px 18px 10px;flex:none}
.rd{width:52px;height:52px;border-radius:26px;background:#fff;display:grid;place-items:center;box-shadow:0 3px 10px rgba(91,75,154,.08);flex:none}
.trk{flex:1;height:10px;border-radius:5px;background:#E5E7EB;overflow:hidden}
.trk i{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#F97316,#EA580C)}
.dots{width:28px;min-height:44px;display:grid;place-items:center;flex:none}
.top{padding:0 20px;flex:none;display:flex;flex-direction:column;gap:4px}
.chiprow{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:30px}
.kchip{display:flex;align-items:center;gap:6px;background:#EDE9FE;border-radius:999px;padding:5px 12px;color:#5B21B6;font-size:14px;font-weight:800;letter-spacing:.6px;white-space:nowrap}
.cap{display:flex;align-items:center;gap:8px;min-height:38px;padding:0 14px;border-radius:999px;border:1px solid #E2E4EC;background:#EDE9FE;color:#5B21B6;font-size:14px;font-weight:600;box-shadow:0 3px 10px rgba(91,75,154,.08);flex:none;white-space:nowrap}
.cap.neu{background:#F8F7FC;border-color:#E6E3F0;color:#6B6F82;box-shadow:none}
.capi{width:28px;height:28px;border-radius:14px;background:#EDE9FE;display:grid;place-items:center;margin-left:-8px}
.cap.neu .capi{background:transparent}
.ttl{margin:0;color:#0F172A;font-size:32px;line-height:38px;font-weight:800;letter-spacing:-.5px;white-space:nowrap}
.acc{color:#5B21B6}
.sit{display:flex;gap:12px;align-items:flex-start;background:#fff;border-radius:18px;border:1.5px solid #DDD6FE;padding:8px 14px;margin-top:4px}
.siti{width:34px;height:34px;border-radius:10px;background:#F3F0FB;display:grid;place-items:center;flex:none}
.sitb{flex:1;display:flex;flex-direction:column;gap:2px;font-size:17px;line-height:23px}
.st{color:#475569;font-weight:600}.sa{color:#1C1A2E;font-weight:800}
.scene{position:relative;margin:10px 20px 0;border-radius:22px;overflow:hidden;background:#EFE9E1;flex:1;min-height:150px;display:flex;flex-direction:column}
.stage{position:relative;flex:1;min-height:0}
.scap{position:relative;background:rgba(255,255,255,.92);color:#475569;font-size:14px;line-height:18px;font-weight:600;padding:6px 12px;flex:none}
.band{background:linear-gradient(180deg,#DCEFEA,#EEE9FA)}
.bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.fig{position:absolute;bottom:0;height:calc(100% - 6px)}
.fig img,.sfig img{height:100%;width:auto;display:block}
.fig,.sfig{transform-origin:50% 100%}
.mouth{position:absolute;aspect-ratio:1.3;transform:translate(-50%,-50%) scaleY(.1);border-radius:50%;background:radial-gradient(60% 50% at 50% 85%,#F08AA0 0 45%,#5A1E2A 50%);opacity:0;transition:transform .07s,opacity .07s}
.lip{position:absolute;aspect-ratio:2;transform:translate(-50%,-50%);border-radius:50%;opacity:0}
.talking .mouth,.talking .lip{opacity:1}
.row{display:flex;align-items:center;gap:12px}
.gl{width:100%;height:22px;display:block}
.row .gl{flex:1;min-width:0;width:auto}
.gl .wv{transform-origin:50% 50%;transform:scaleY(.15);transition:transform .3s}
.speaking .gl .wv,.gl.on .wv{animation:wv .5s ease-in-out infinite alternate}
@keyframes wv{from{transform:scaleY(.4)}to{transform:scaleY(1)}}
.pill{min-height:40px;min-width:58px;padding:0 10px;border-radius:999px;background:#EDE9FE;color:#5B21B6;font-size:18px;font-weight:800;display:grid;place-items:center;flex:none}
.play{width:52px;height:52px;border-radius:26px;background:#5B21B6;display:grid;place-items:center;padding:0 0 0 3px;box-shadow:0 3px 10px rgba(91,33,182,.25);flex:none}
.bub{position:absolute;right:10px;top:10px;width:178px;background:#fff;border-radius:22px;border-bottom-left-radius:6px;padding:8px 10px 10px;box-shadow:0 3px 10px rgba(91,75,154,.12);display:flex;flex-direction:column;gap:4px}
.bub .row{gap:8px}
.who{font-size:15px;line-height:20px;color:#6B6F82;font-weight:600}
.vrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 20px 0;flex:none;position:relative;z-index:1}
.wait{min-width:120px;padding:7px 14px;border-radius:20px;border-bottom-right-radius:6px;background:#F5F3FF;border:1.5px dashed #EDE9FE;color:#6B45C8;font-size:15px;line-height:20px;font-weight:600;text-align:center}
.orbbox{display:flex;flex-direction:column;align-items:center;margin-top:14px;flex:none}
.orbw{width:131px;height:131px;margin:-20px 0;border-radius:50%;background:rgba(196,181,253,.16);display:grid;place-items:center;pointer-events:none}
.orb{width:87px;height:87px;border-radius:50%;background:linear-gradient(160deg,#7C3AED,#5B21B6);box-shadow:0 0 0 10px rgba(196,181,253,.28);display:grid;place-items:center}
.htitle{color:#0F172A;font-size:20px;line-height:27px;font-weight:800;margin-top:4px}
.foot{padding:8px 20px 14px;display:flex;flex-direction:column;gap:12px;flex:none}
.cap.ghost{background:transparent;border:0;box-shadow:none;color:#6B6F82;font-size:16px;min-height:44px;align-self:center}
.v2{outline:2px dashed #F97316;outline-offset:2px}
.mb{min-height:60px;border-radius:999px;background:linear-gradient(135deg,#F97316,#EA580C);color:#fff;font-size:20px;font-weight:700;display:grid;place-items:center;box-shadow:0 6px 14px rgba(234,88,12,.28)}
.mb.off{background:#E5E4F0;color:#9A94B3;box-shadow:none}
#s2 .props{position:absolute;left:8px;bottom:8px;display:flex;align-items:flex-end;gap:2px;width:44%}
#s2 .props img{object-fit:contain;display:block}
#s2 .cup{width:56%;transition:transform .8s cubic-bezier(.3,1.3,.5,1)}#s2 .jug{width:44%;transition:transform .5s}
#s2 .jug.lift{transform:translateY(-16px) rotate(-6deg)}#s2 .cup.give{transform:translateX(150px) scale(.9)}
.bh{display:flex;align-items:center;justify-content:space-between;gap:6px}
.steps{display:flex;align-items:center;gap:5px;background:#F5F3FF;border-radius:999px;padding:2px 8px;font-size:13px;font-weight:800;color:#5B21B6}
.steps i{width:9px;height:9px;border-radius:50%;background:#D9D5E6;display:block}
.steps i.on{background:#EA580C}
.trio{display:flex;align-items:flex-end;gap:4px;padding:0 4px}
.stage.trio{height:100%}
.trio .slot{position:relative;flex:1;min-width:0;height:100%;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:4px;padding-bottom:6px}
.sfig{position:relative;display:block;height:calc(100% - 36px);max-height:200px;min-height:0}
#r1 .sfig{height:calc(100% - 70px)}
.plays{display:flex;justify-content:space-around;padding:6px 20px 0;flex:none}
.tray{display:flex;align-items:center;gap:12px;margin:6px 20px 0;padding:2px 14px;border-radius:22px;border:2px dashed #C4B5FD;background:#fff;flex:none}
.tray img{height:40px;transition:transform .8s cubic-bezier(.3,1.4,.5,1)}
.tray b{display:block;color:#5B21B6;font-size:16px;line-height:20px}
.tray small{color:#6B6F82;font-size:13px}
.lab{background:#fff;border-radius:12px;padding:3px 10px;font-size:14px;font-weight:800;white-space:nowrap;box-shadow:0 2px 6px rgba(28,26,46,.12);flex:none;position:relative;z-index:2}
.lab.blank{width:56px;height:26px;border:2px dashed #8E63E8}
.lab.say{font-size:13px;border-bottom-left-radius:4px}
.drop{width:92%;height:30px;border-radius:12px;border:2px dashed #5B21B6;background:rgba(255,255,255,.6);flex:none}
.door{position:absolute;left:8%;right:8%;top:14%;bottom:0;border:6px solid #8A5A3C;border-bottom:0;border-radius:10px 10px 0 0;background:rgba(60,40,30,.25)}
.notes{display:flex;justify-content:space-between;gap:6px;padding:8px 20px 0;flex:none}
.nt{position:relative;width:96px;height:86px;display:grid;place-items:center;text-align:center}
.nt img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill}
.nt b{position:relative;font-size:14px;line-height:17px;color:#3A2A12;padding:8px 10px 0;font-weight:800}
.chat{margin:10px 20px 0;display:flex;flex-direction:column;justify-content:center;gap:14px;flex:1;min-height:150px}
.audio{background:#fff;border:1px solid #EEF0F5;border-radius:24px;padding:14px 16px 8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.audioTop{display:flex;align-items:center;gap:12px}
.av{width:48px;height:48px;border-radius:24px;background:#F3F0FB no-repeat 50% 9%/170%;flex:none}
.who2{flex:1;min-width:0;display:flex;flex-direction:column}
.who2 b{font-size:18px;line-height:23px;font-weight:800}
.who2 small{font-size:15px;line-height:20px;color:#6B6F82}
.gl.big{height:22px}
.wait.me{align-self:flex-end}
.fieldw{margin:10px 20px 0;flex:none}
.field{position:relative;min-height:60px;border-radius:18px;border:2px solid #5B21B6;box-shadow:0 0 0 3px rgba(124,58,237,.15);}
.field.idle{border:1px solid #E2E4EC;box-shadow:none}
.field{background:#fff;padding:0 64px 0 20px;font-size:20px;font-weight:600;display:flex;align-items:center}
.ph{color:#9A9FB2}
.send{position:absolute;right:8px;top:6px;width:44px;height:44px;border-radius:22px;background:#5B21B6;display:grid;place-items:center}
.send.off{background:#E5E4F0}
/* light motion: idle breathing, talking bob, hop on success */
.fig,.sfig{animation:breathe 3.2s ease-in-out infinite}
@keyframes breathe{50%{transform:scaleY(1.008) translateY(-1px)}}
.talking{animation:bob .32s ease-in-out infinite alternate}
@keyframes bob{from{transform:rotate(-.8deg)}to{transform:rotate(.8deg) translateY(-1px)}}
.hop{animation:hop .6s cubic-bezier(.3,1.6,.5,1)}
@keyframes hop{40%{transform:scale(1.04,.97)}70%{transform:scale(.98,1.03)}}
.wave{animation:waveA 1.2s ease-in-out 2}
@keyframes waveA{25%{transform:rotate(-3deg)}75%{transform:rotate(3deg)}}
@media (prefers-reduced-motion:reduce){.fig,.sfig,.talking,.hop,.wave,.gl .wv{animation:none!important}.mouth,.cup,.jug,.tray img{transition:none!important}}
'''

JS = r'''<script id="anim">
{
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const timers = new Map();
// Lip flap: while a line plays, the mouth opens and closes at random heights (~8 times a second).
function talk(id, ms = 1700, bubble) {
  const f = document.getElementById(id); if (!f) return Promise.resolve();
  const m = f.querySelector('.mouth');
  clearInterval(timers.get(id)); f.classList.add('talking'); bubble && bubble.classList.add('speaking');
  if (!reduce) timers.set(id, setInterval(() => { m.style.transform = `translate(-50%,-50%) scaleY(${(.25 + Math.random() * .75).toFixed(2)})`; }, 120));
  return new Promise(r => setTimeout(() => { clearInterval(timers.get(id)); m.style.transform = ''; f.classList.remove('talking'); bubble && bubble.classList.remove('speaking'); r(); }, ms));
}
const hop = id => { const f = document.getElementById(id); if (!f || reduce) return; f.classList.remove('hop'); void f.offsetWidth; f.classList.add('hop'); };
document.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => {
  const id = b.dataset.say, box = b.closest('.bub,.audio');
  if (id === 'w1') { const g = document.querySelector('#w1 .gl'); g.classList.add('on'); setTimeout(() => g.classList.remove('on'), 1800); return; }
  talk(id, 1700, box);
}));
const wait = ms => new Promise(r => setTimeout(r, ms));
// Demo loops per frame (so the owner sees the motion without tapping).
async function loop(fn, gap) { for (;;) { await fn(); await wait(gap); } }
if (!reduce) {
  loop(async () => { await talk('f-s1', 1600, document.querySelector('#s1 .bub')); }, 3500);
  // S2 (u6d2_c07): the learner asks, Tessa says “No, I don't.”, the jug is lifted and put back, the black coffee goes to Tessa.
  loop(async () => { const o = document.querySelector('#s2 .orb'); o.style.transform = 'scale(1.08)'; await wait(900); o.style.transform = '';
    await talk('f-s2', 1100); const j = document.getElementById('jug'), c = document.getElementById('cup');
    j.classList.add('lift'); await wait(700); j.classList.remove('lift'); await wait(500); c.classList.add('give'); await wait(900); hop('f-s2'); await wait(900); c.classList.remove('give'); }, 2500);
  loop(async () => { await talk('f-s3', 1900, document.querySelector('#s3 .bub')); }, 3200);
  loop(async () => {
    for (const c of 'abc') { await talk('f-l1' + c, 1200); await wait(300); }
    const t = document.getElementById('tea'); t.style.transform = 'translate(118px,-150px) scale(.8)'; await wait(900); hop('f-l1b'); await talk('f-l1b', 700); t.style.transform = '';
  }, 2500);
  loop(async () => { const a = document.getElementById('f-r1a'); a.classList.remove('wave'); void a.offsetWidth; a.classList.add('wave'); await wait(1400); await talk('f-r1c', 1400); }, 3000);
  loop(async () => { const g = document.querySelector('#w1 .gl'); g.classList.add('on'); await wait(1800); g.classList.remove('on'); }, 3500);
}
}
</script>
'''

s = open(P).read()
a = s.index('/* ===== phone frames'); b = s.index('</style>')
s = s[:a] + CSS + s[b:]
for k, v in FR.items():
    m = re.search(r'<div class="phone" id="%s" data-frame="%s-yeni">.*?\n</div>\n <div>' % (k.lower(), k), s, re.S)
    assert m, k
    s = s[:m.start()] + v + '\n <div>' + s[m.end():]
s = re.sub(r'<script id="anim">.*?</script>\n', '', s, flags=re.S)
s = s.replace('</body>', JS + '</body>')
open(P, 'w').write(s)
print('ok')
