# Generates S3.html (Mini dialoq mockups). Run: python3 gen_s3.py
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'S3.html')

# ---------- icons (paths from src/components/design/Icons.tsx) ----------
def ic(name, size=20, color='#5B21B6', stroke=2):
    p = f'stroke="{color}" stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    body = {
        'back': f'<path d="M15 5l-7 7 7 7" {p}/>',
        'dots': f'<circle cx="12" cy="5" r="1.8" fill="{color}"/><circle cx="12" cy="12" r="1.8" fill="{color}"/><circle cx="12" cy="19" r="1.8" fill="{color}"/>',
        'chat': f'<path d="M4 6a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3H10l-5 4v-4.3A3 3 0 014 13z" {p}/><circle cx="8.5" cy="9.5" r="1" fill="{color}"/><circle cx="12" cy="9.5" r="1" fill="{color}"/><circle cx="15.5" cy="9.5" r="1" fill="{color}"/>',
        'bulb': f'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" {p}/>',
        'play': f'<path d="M8 5.5v13l11-6.5z" fill="{color}"/>',
        'pause': f'<rect x="7" y="5" width="3.5" height="14" rx="1" fill="{color}"/><rect x="13.5" y="5" width="3.5" height="14" rx="1" fill="{color}"/>',
        'turtle': f'<path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4z" {p}/><path d="M8 9.5l2 4.5M16 9.5l-2 4.5M12 7v7" {p}/><path d="M20 13.5c1.2 0 2-.8 2-2s-1-1.8-2-1.5" {p}/><path d="M6.5 14v2.5M17.5 14v2.5" {p}/>',
        'mic': f'<rect x="9" y="3" width="6" height="11" rx="3" {p}/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7" {p}/>',
        'edit': f'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" {p}/>',
        'retry': f'<path d="M4 12a8 8 0 1 0 2.4-5.7" {p}/><path d="M4 4v4.5h4.5" {p}/>',
        'check': f'<path d="M5 12.5l4.5 4.5L19 7.5" {p}/>',
        'close': f'<path d="M6 6l12 12M18 6L6 18" {p}/>',
        'bang': f'<path d="M12 6v8" {p}/><circle cx="12" cy="18" r="1.4" fill="{color}"/>',
        'flag': f'<path d="M5 21V4M5 4h11l-2 4 2 4H5" {p}/>',
        'layers': f'<path d="M12 3l9 5-9 5-9-5z" {p}/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5" {p}/>',
        'up': f'<path d="M12 19V5M6 11l6-6 6 6" {p}/>',
        'arrow': f'<path d="M4 12h15M13 6l6 6-6 6" {p}/>',
    }[name]
    return f'<svg viewBox="0 0 24 24" width="{size}" height="{size}">{body}</svg>'

STAR = '37.00,16.90 37.55,18.66 39.19,17.81 38.34,19.45 40.10,20.00 38.34,20.55 39.19,22.19 37.55,21.34 37.00,23.10 36.45,21.34 34.81,22.19 35.66,20.55 33.90,20.00 35.66,19.45 34.81,17.81 36.45,18.66'
def flag_az(w=40):
    h = round(w * 2 / 3, 1)
    return (f'<svg viewBox="0 0 60 40" width="{w}" height="{h}" class="flg"><rect width="60" height="13.4" fill="#00B5E2"/>'
            f'<rect y="13.3" width="60" height="13.4" fill="#EF3340"/><rect y="26.6" width="60" height="13.4" fill="#509E2F"/>'
            f'<circle cx="29" cy="20" r="5.6" fill="#fff"/><circle cx="30.6" cy="20" r="4.6" fill="#EF3340"/>'
            f'<polygon points="{STAR}" fill="#fff"/></svg>')

def person(size=18, color='#0E7490'):
    return f'<svg viewBox="0 0 24 24" width="{size}" height="{size}"><circle cx="12" cy="8" r="4" fill="{color}"/><path d="M4 21c1-4.5 4.5-6.5 8-6.5s7 2 8 6.5" fill="{color}"/></svg>'

# ---------- shared screen parts ----------
def header(pct):
    return (f'<div class="hdr"><span class="round">{ic("back", 20, "#1C1A2E", 2.4)}</span>'
            f'<span class="track"><span class="fill" style="width:{pct}%"></span></span>'
            f'<span class="dots">{ic("dots", 22, "#6B6F82")}</span></div>')

def chiprow(help=True):
    k = f'<div class="kind">{ic("chat", 16)}<span>DƏRS 4 · MİNİ DİALOQ</span></div>'
    h = f'<span class="cap sm"><span class="ci">{ic("bulb", 17)}</span>Kömək</span>' if help else ''
    return f'<div class="chipRow">{k}{h}</div>'

def scard(hl=False):
    return (f'<div class="scard"><div class="role{" hl" if hl else ""}">{flag_az(40)}<span>SƏN</span></div>'
            f'<div class="sask">Hostelin mətbəxində yeni tanış.</div></div>')

def turnrow(n, total, dots, label=None):
    d = ''.join(f'<i class="d {x}"></i>' for x in dots)
    lab = label or f'Növbə {n} / {total}'
    return (f'<div class="turn"><span class="avS">{person(17)}</span><span class="tname">Yeni tanış</span>'
            f'<span class="tstep">{lab}<span class="dd">{d}</span></span></div>')

WAVE = [8, 14, 10, 18, 12, 20, 9, 15, 11, 17, 8, 13, 10, 6]
def wave(n=14, cls=''):
    return '<span class="wave' + (' ' + cls if cls else '') + '">' + ''.join(f'<i style="height:{WAVE[i % len(WAVE)]}px"></i>' for i in range(n)) + '</span>'

def in_wave(playing=False, tag='', n=14):
    btn = f'<span class="pl on">{ic("pause", 13, "#fff")}</span>' if playing else f'<span class="pl">{ic("play", 13, "#5B21B6")}</span>'
    return f'<div class="inB">{btn}{wave(n, "on" if playing else "")}{tag}</div>'

def in_text(text, playing=False):
    btn = f'<span class="pl sm on">{ic("pause", 11, "#fff")}</span>' if playing else f'<span class="pl sm">{ic("play", 11, "#5B21B6")}</span>'
    return f'<div class="inB tx">{btn}<span>{text}</span></div>'

def out(text, cls=''):
    return f'<div class="outB {cls}">{text}</div>'

WAIT = '<div class="wait">Sənin cavabın</div>'

def mic(dense=False):
    return (f'<div class="micw"><div class="orb">{ic("mic", 36, "#fff", 2.2)}</div>'
            f'<div class="mt">Basılı saxla və danış</div></div>')

def links():
    return (f'<div class="links"><span class="cap sm"><span class="ci">{ic("edit", 17)}</span>Yazaraq cavab ver</span>'
            f'<span class="cap sm ghost">Keç</span></div>')

def panel(tone, title, body, button, btone):
    badge_bg = {'g': '#22C55E', 'r': '#EF4444', 'n': '#9A94B3', 'o': '#EA580C'}[tone]
    badge_ic = ic('check', 20, '#fff', 3) if tone == 'g' else ic('bang', 22, '#fff', 3)
    return (f'<div class="panel"><div class="grab"><i></i></div>'
            f'<div class="trow"><span class="badge" style="background:{badge_bg}">{badge_ic}</span><span class="ttl">{title}</span>'
            f'<span class="flagb">{ic("flag", 20, "#A3A8B8")}</span></div>{body}'
            f'<div class="main {btone}">{button}</div></div>')

def say(text, lav=False):
    return f'<span class="say{" lav" if lav else ""}"><b>{ic("play", 12, "#5B21B6")}</b>{text}</span>'

def phone(fid, pct, inner):
    return f'<div class="phone" data-frame="{fid}">{header(pct)}{inner}</div>'

def fig(title, line, ph):
    return f'<figure><figcaption><b>{title}</b>{line}</figcaption>{ph}</figure>'

frames = []

# A — start: turn 1, the stranger's line plays (text hidden), mic ready
frames.append(fig('S3 · A — Başlanğıc',
    'Situasiya 1 sətir, rol kartında bayraq (fakt ikonla). Yeni tanışın sualı səslənir, mətn gizlidir.',
    phone('S3-A', 30, chiprow() + scard() + turnrow(1, 2, ['now', 'todo']) +
          f'<div class="lane">{in_wave(playing=True)}{WAIT}</div>' + mic() + links())))

# C — turn 1: the learner spoke, the app shows what it heard and asks to confirm (proxy rule)
frames.append(fig('S3 · C — 1-ci növbə',
    'Öyrənən danışdı. Tanınan mətn göstərilir, öyrənən təsdiq edir, sonra qiymət verilir.',
    phone('S3-C', 36, chiprow() + scard() + turnrow(1, 2, ['now', 'todo']) +
          f'<div class="lane">{in_wave()}<div class="heardL">Belə eşitdik</div>{out("No, I&#39;m not.", "heard")}</div>'
          f'<div class="confirm"><div class="main orange">Bəli, bunu dedim</div>'
          f'<span class="cap sm neu wide">{ic("retry", 17)}Məni səhv eşitdi · Yenidən danış</span></div>')))

# C2 — turn 2: turn 1 done (text revealed, green), the next line plays
frames.append(fig('S3 · C2 — 2-ci növbə',
    '“No” şaxəsi: 1-ci növbə yaşıl, sualın mətni açıldı. Növbəti sətri cavab seçdi.',
    phone('S3-C2', 55, chiprow() + scard() + turnrow(2, 2, ['ok', 'now']) +
          f'<div class="lane">{in_text("Are you from Turkey?")}{out("No, I&#39;m not.", "ok")}{in_wave(playing=True)}</div>' + mic() + links())))

# D — the whole dialogue done: closing line, one result
mintD = (f'<div class="mint"><b>TƏLƏFFÜZÜ DİNLƏ</b><div class="chips">{say("No, I&#39;m not.")}{say("I&#39;m from Azerbaijan.")}</div></div>')
frames.append(fig('S3 · D — Söhbət bitdi',
    'Bağlanış sətri səslənir, sonra bir nəticə: iki növbə də köməksiz düzdür.',
    phone('S3-D', 70, chiprow(False) + scard() + turnrow(2, 2, ['ok', 'ok']) +
          f'<div class="lane under" style="padding-bottom:360px">{in_text("Nice to meet you!", True)}</div>' +
          panel('g', 'Əla!', '<div class="short">Söhbəti sona qədər özün apardın.</div>' + mintD, 'Davam et', 'green'))))

# F — language error (kind be): first attempt recorded, then practice
bodyF = (f'<div class="short">not-dan əvvəl am lazımdır.</div>'
         f'<div class="pills"><span class="cap sm neu">{ic("layers", 17)}Qaydaya bax</span><span class="cap sm neu">Davam et</span></div>')
frames.append(fig('S3 · F — Dil səhvi',
    '“No, I not.” — tipik be səhvi. Düz cümlə verilmir, istiqamət verilir. “Bir də de” məşqdir.',
    phone('S3-F', 40, chiprow(False) + scard() + turnrow(1, 2, ['bad', 'todo']) +
          f'<div class="lane under" style="padding-bottom:264px">{in_wave()}{out("No, I not.", "bad")}</div>' +
          panel('r', 'Bir daha baxaq', bodyF, 'Bir də de', 'red'))))

# G — not fitting the situation: "Yes" while the card says Azerbaijan
bodyG = (f'<div class="short">Sən oradan deyilsən — cavab “yox”dur.</div>'
         f'<div class="pills"><span class="cap sm neu">Davam et</span></div>')
frames.append(fig('S3 · G — Situasiyaya uyğun deyil',
    '“Yes, I am.” — dil düzdür, amma kartda Azərbaycandır. Rol kartı vurğulanır. Yeni tanış reaksiya vermir.',
    phone('S3-G', 40, chiprow(False) + scard(hl=True) + turnrow(1, 2, ['bad', 'todo']) +
          f'<div class="lane under" style="padding-bottom:264px">{in_wave()}{out("Yes, I am.", "bad")}</div>' +
          panel('r', 'Bir daha baxaq', bodyG, 'Bir də de', 'red'))))

# H — not verified (no recognizer / proxy): nothing recorded
mine = f'<div class="outB unv"><span class="pl sm grey">{ic("play", 11, "#475569")}</span>{wave(7, "grey")}<span class="selfT">Özünü dinlə</span></div>'
bodyH = (f'<div class="short">Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən.</div>'
         f'<div class="pills"><span class="cap sm neu">Yenidən danış</span>'
         f'<span class="cap sm neu">Yazaraq cavab ver</span></div>')
frames.append(fig('S3 · H — Səs yoxlanmadı',
    'Heç nə yazılmır. Yenidən danış, yaz və ya davam et: söhbət kanonik şaxə ilə gedir.',
    phone('S3-H', 40, chiprow(False) + scard() + turnrow(1, 2, ['unv', 'todo']) +
          f'<div class="lane under" style="padding-bottom:304px">{in_wave()}{mine}</div>' +
          panel('n', 'Yoxlanmadı', bodyH, 'Yoxlanmadı ilə davam et', 'orange'))))

# I — written alternative in turn 2
frames.append(fig('S3 · I — Yazılı alternativ',
    '2-ci növbəyə yazaraq cavab. Eyni qiymət qaydası, bacarıq yazı kimi qeyd olunur.',
    phone('S3-I', 55, chiprow() + scard() + turnrow(2, 2, ['ok', 'now']) +
          f'<div class="lane">{in_text("Are you from Turkey?")}{out("No, I&#39;m not.", "ok")}{in_wave()}</div>'
          f'<div class="field">I&#39;m from Azerbaijan.<span class="caret"></span></div>'
          f'<div class="note">Yazılı cavab danışıq kimi sayılmır.</div>'
          f'<div class="bottom"><span class="cap sm ghost">{ic("mic", 17, "#6B6F82")}Danışmağa qayıt</span><div class="main orange">Yoxla</div></div>')))

# L — branch: this run the stranger asks "Are you from Azerbaijan?" → Yes → another next line
frames.append(fig('S3 · L — Şaxə: “Yes”',
    'Bu dəfə sual başqadır: “Are you from Azerbaijan?” Cavab “Yes” → növbəti sətir “Me too!”, 2-ci növbə reaksiyadır.',
    phone('S3-L', 55, chiprow() + scard() + turnrow(2, 2, ['ok', 'now']) +
          f'<div class="lane">{in_text("Are you from Azerbaijan?")}{out("Yes, I am.", "ok")}{in_wave(playing=True, n=7)}</div>' + mic() + links())))

# Mode: Başa düşmədim (repair)
fast = '<span class="spd">1.25x</span>'
slow = '<span class="spd">0.75x</span>'
frames.append(fig('S3 · Rejim — Başa düşmədim',
    'Sətir tez gəlir. “Say that again, please.” və ya “Sorry?” → eyni səs yavaş təkrar olunur. Səhv sayılmır.',
    phone('S3-M-temir', 50, chiprow() + scard() + turnrow(2, 2, ['ok', 'now']) +
          f'<div class="lane">{in_wave(tag=fast, n=11)}{out("Say that again, please.", "rep")}{in_wave(playing=True, tag=slow, n=11)}</div>' + mic() + links())))

# Mode: Düzəliş növbəsi (fix)
fixline = '<div class="inB tx"><span class="pl sm">' + ic('play', 11, '#5B21B6') + '</span><span>Are you from <s class="wrongf">Georgia</s>?</span></div>'
frames.append(fig('S3 · Rejim — Düzəliş növbəsi',
    'Yeni tanış səhv eşidir və səhv ölkə deyir. Öyrənən düzəldir. Panel aşağı çəkilib: bütün söhbət görünür.',
    phone('S3-M-duzelis', 75, chiprow(False) + scard() + turnrow(2, 2, ['ok', 'ok']) +
          f'<div class="lane">{in_text("Hi! Where are you from?")}{out("I&#39;m from Azerbaijan.", "ok")}{fixline}'
          f'{out("No, I&#39;m not. I&#39;m from Azerbaijan.", "ok")}{in_text("Sorry! Nice to meet you!", True)}</div>'
          f'<div class="collapsed"><span class="reopen">{ic("up", 18, "#5B21B6", 2.4)}Cavaba bax</span><div class="main green">Davam et</div></div>')))

CSS = r'''
body{margin:0;background:#E9EAF2;font-family:Nunito,sans-serif;color:#1C1A2E}
h1{font:800 22px Nunito;margin:24px 24px 4px}
p.n{margin:0 24px 12px;color:#475569;font:600 14px/20px Nunito;max-width:1150px}
.row{display:flex;gap:22px;padding:8px 24px 28px;flex-wrap:wrap;align-items:flex-start}
figure{margin:0;width:360px}
figcaption{font:600 13px/18px Nunito;color:#475569;margin:0 0 10px;min-height:56px}
figcaption b{display:block;font:800 15px/21px Nunito;color:#1C1A2E}
.phone{position:relative;width:360px;height:640px;background:#F6F7FB;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;padding:0 16px 14px;box-sizing:border-box;box-shadow:0 8px 30px rgba(91,75,154,.18)}
.phone>*{flex:none}
.hdr{display:flex;align-items:center;gap:12px;padding:6px 2px 8px}
.round{width:52px;height:52px;border-radius:26px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(91,75,154,.08);flex:none}
.track{flex:1;height:10px;border-radius:5px;background:#E5E7EB;overflow:hidden}
.fill{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#F97316,#EA580C)}
.dots{width:44px;height:44px;display:flex;align-items:center;justify-content:center;margin-right:-10px}
.chipRow{display:flex;justify-content:space-between;align-items:center;min-height:44px;gap:8px}
.kind{display:flex;gap:6px;align-items:center;background:#EDE9FE;border-radius:999px;padding:5px 12px;color:#5B21B6;font:800 14px Nunito;letter-spacing:.6px;white-space:nowrap}
.cap{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid #E2E4EC;background:#EDE9FE;color:#5B21B6;font:600 16px Nunito;box-sizing:border-box;white-space:nowrap;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.cap.sm{font-size:14px;padding:0 14px;gap:6px}
.cap .ci{width:28px;height:28px;border-radius:14px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;margin-left:-8px}
.cap.neu{background:#F8F7FC;border-color:#E6E3F0;box-shadow:none}
.cap.ghost{background:transparent;border-color:transparent;box-shadow:none;color:#6B6F82}
.cap.wide{align-self:stretch}
.scard{display:flex;gap:12px;align-items:center;background:#fff;border-radius:18px;border:1.5px solid #DDD6FE;padding:9px 14px 9px 10px;margin-top:6px}
.role{display:flex;flex-direction:column;align-items:center;gap:3px;width:52px;padding:4px 0;border-radius:12px;border:2px solid transparent;flex:none}
.role span{font:800 13px Nunito;color:#6B6F82;letter-spacing:.6px}
.role.hl{border-color:#6D28D9;background:#F5F3FF;box-shadow:0 0 0 4px rgba(196,181,253,.45)}
.role.hl span{color:#5B21B6}
.flg{border-radius:4px;box-shadow:0 0 0 1px rgba(15,23,42,.08)}
.sask{font:800 17px/23px Nunito;color:#1C1A2E}
.turn{display:flex;align-items:center;gap:8px;margin:10px 0 6px}
.avS{width:30px;height:30px;border-radius:15px;background:#E0F2FE;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;flex:none}
.tname{font:800 15px Nunito;color:#0F172A}
.tstep{margin-left:auto;display:flex;align-items:center;gap:8px;font:700 13px Nunito;color:#6B6F82;background:#E9E7F1;border-radius:999px;padding:4px 10px}
.dd{display:flex;gap:4px}.d{width:9px;height:9px;border-radius:5px;background:#D9DCE5;display:block}
.d.now{background:#EA580C}.d.ok{background:#22C55E}.d.bad{background:#EF4444}.d.unv{background:#A9A3C7}
.lane{flex:1 1 auto;min-height:0;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;overflow:hidden;padding:2px 0 4px;-webkit-mask-image:linear-gradient(to bottom,transparent 0,#000 16px);mask-image:linear-gradient(to bottom,transparent 0,#000 16px)}
.lane.under{margin:0 -16px -14px;padding-left:16px;padding-right:16px}
.inB{align-self:flex-start;display:flex;gap:8px;align-items:center;max-width:82%;box-sizing:border-box;background:#fff;border-radius:20px 20px 20px 6px;padding:7px 14px 7px 7px;box-shadow:0 3px 10px rgba(91,75,154,.06)}
.inB.tx{font:700 17px/23px Nunito;color:#1C1A2E}
.pl{width:30px;height:30px;border-radius:15px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.pl.on{background:#5B21B6}.pl.sm{width:26px;height:26px}.pl.grey{background:#E2E4EC}
.wave{display:inline-flex;gap:3px;align-items:center;height:22px}.wave i{display:block;width:3px;border-radius:2px;background:#C4B5FD}
.wave.on i{background:#8E63E8}.wave.grey i{background:#A3A8B8}
.spd{display:inline-flex;align-items:center;gap:4px;font:800 14px Nunito;color:#5B21B6;background:#EDE9FE;border-radius:999px;padding:3px 8px;margin-left:2px}
.spd.slow{color:#5B21B6;background:#EDE9FE}
.outB{align-self:flex-end;max-width:82%;box-sizing:border-box;background:#5B21B6;color:#fff;border-radius:20px 20px 6px 20px;padding:9px 16px;font:700 17px/23px Nunito}
.outB.ok{background:#0F6E2A}
.outB.bad{background:#B42318;text-decoration:line-through;opacity:.88}
.outB.heard{background:#F5F3FF;border:1.5px solid #6D28D9;color:#5B21B6}
.outB.unv{display:flex;align-items:center;gap:8px;background:#F1F2F6;padding:7px 14px 7px 7px}
.heardL,.selfL{align-self:flex-end;font:700 13px Nunito;color:#6B45C8;margin:0 6px -4px 0}
.selfT{font:700 14px Nunito;color:#475569;margin-left:2px}
.wait{align-self:flex-end;border:1.5px dashed #6D28D9;background:#fff;border-radius:20px 20px 6px 20px;padding:8px 16px;font:600 15px Nunito;color:#6B45C8}
s.wrongf{text-decoration:line-through;text-decoration-color:#9AA0AE;color:#6B6F82;background:#F1F2F6;border-radius:6px;padding:0 4px}
.micw{display:flex;flex-direction:column;align-items:center;margin-top:24px}
.orb{width:87px;height:87px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#C4B5FD,#7C3AED 45%,#5B21B6 70%),#5B21B6;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 10px rgba(196,181,253,.30),0 0 0 21px rgba(196,181,253,.14)}
.mt{font:800 20px Nunito;color:#0F172A;margin-top:24px}
.links{display:flex;justify-content:center;gap:8px;margin-top:10px}
.confirm{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.main{min-height:60px;border-radius:999px;display:flex;align-items:center;justify-content:center;color:#fff;font:700 20px Nunito;background:linear-gradient(135deg,#F97316,#EA580C);box-shadow:0 6px 14px rgba(234,88,12,.28)}
.main.green{background:linear-gradient(135deg,#16A34A,#15803D);box-shadow:0 6px 14px rgba(22,163,74,.28)}
.main.red{background:linear-gradient(135deg,#EF4444,#DC2626);box-shadow:0 6px 14px rgba(220,38,38,.28)}
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:6px 22px 18px;display:flex;flex-direction:column;gap:12px;box-shadow:0 -4px 18px rgba(15,23,42,.12)}
.grab{align-self:center;padding:6px 20px}.grab i{display:block;width:40px;height:5px;border-radius:3px;background:#D9DCE5}
.trow{display:flex;align-items:center;gap:10px;margin-top:-6px}
.badge{width:38px;height:38px;border-radius:19px;display:flex;align-items:center;justify-content:center;flex:none}
.ttl{font:800 26px Nunito;color:#0F172A}
.flagb{margin-left:auto;width:44px;height:44px;margin-right:-8px;display:flex;align-items:center;justify-content:center}
.short{font:600 17px/24px Nunito;color:#475569}
.mint{display:flex;flex-direction:column;gap:8px;background:#ECFDF5;border:1px solid #A7F3D0;border-radius:18px;padding:10px 14px}
.mint b{font:800 13px Nunito;color:#0F6E2A;letter-spacing:.8px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.say{display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 8px;border-radius:999px;background:#fff;font:800 17px Nunito;color:#0F172A;box-shadow:0 3px 10px rgba(91,75,154,.1)}
.say b{width:26px;height:26px;border-radius:13px;background:#EDE9FE;display:flex;align-items:center;justify-content:center}
.pills{display:flex;gap:10px}.pills .cap{flex:1}.pills.c{flex-wrap:wrap;justify-content:center}.pills.c .cap{flex:0 0 auto}
.field{display:flex;align-items:center;min-height:54px;box-sizing:border-box;border:1.5px solid #5B21B6;border-radius:16px;background:#fff;padding:0 14px;font:700 17px Nunito;color:#1C1A2E;margin-top:8px}
.caret{display:inline-block;width:2px;height:22px;background:#5B21B6;margin-left:2px}
.note{font:600 14px/20px Nunito;color:#475569;text-align:center;margin-top:6px}
.bottom{display:flex;flex-direction:column;gap:6px;margin-top:10px}
.bottom .cap{align-self:center}
.collapsed{display:flex;flex-direction:column;gap:10px;margin-top:10px}
.reopen{align-self:center;display:flex;align-items:center;gap:6px;min-height:44px;box-sizing:border-box;padding:0 16px;border-radius:999px;background:#EDE9FE;font:700 15px Nunito;color:#5B21B6}
'''

html = f'''<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BilTalk — S3 Mini dialoq (maket)</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">
<style>{CSS}</style></head><body>
<h1>S3 — Mini dialoq · maket (pilot u3d4_c07, B3 Dərs 4)</h1>
<p class="n">2 növbəlik söhbət: hər növbəni öyrənən özü deyir, cavabı yeni tanışın növbəti sətrini seçir, sonda bir nəticə yazılır. İngiliscə hər sətir B1–B3-də öyrədilib; yeni tanışın sətirləri onun səsi ilə artıq yazılıb.</p>
<div class="row">{"".join(frames)}</div>
</body></html>'''

open(OUT, 'w').write(html)
print('wrote', OUT, len(html))
