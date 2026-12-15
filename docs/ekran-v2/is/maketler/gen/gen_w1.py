# Generates W1.html (BilTalk V2 mockup: W1 — Yaz). Run: python3 gen_w1.py <out.html>
import sys

P = '#5B21B6'
INK = '#1C1A2E'
SOFT = '#6B6F82'

ICON = {
    'back': '<path d="M15 5l-7 7 7 7"/>',
    'dots': '<circle cx="12" cy="5" r="1.8" fill="{c}" stroke="none"/><circle cx="12" cy="12" r="1.8" fill="{c}" stroke="none"/><circle cx="12" cy="19" r="1.8" fill="{c}" stroke="none"/>',
    'bulb': '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z"/><path d="M3 5l1 1M21 5l-1 1"/>',
    'chat': '<path d="M4 6a3 3 0 013-3h10a3 3 0 013 3v7a3 3 0 01-3 3H10l-5 4v-4.3A3 3 0 014 13z"/><circle cx="8.5" cy="9.5" r="1" fill="{c}" stroke="none"/><circle cx="12" cy="9.5" r="1" fill="{c}" stroke="none"/><circle cx="15.5" cy="9.5" r="1" fill="{c}" stroke="none"/>',
    'doc': '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v4h4M10 12h5M10 15.5h5M10 9h2"/>',
    'up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    'check': '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    'close': '<path d="M6 6l12 12M18 6L6 18"/>',
    'flag': '<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>',
    'bang': '<path d="M12 6v8"/><circle cx="12" cy="18" r="1.4" fill="{c}" stroke="none"/>',
    'layers': '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5"/>',
    'sparkle': '<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/>',
    'retry': '<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
    'edit': '<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4"/>',
    'play': '<path d="M8 5.5v13l11-6.5z" fill="{c}" stroke="none"/>',
    'mic': '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7"/>',
    'pin': '<path d="M9 3h6l-1 6 3 3H7l3-3zM12 12v9"/>',
    'shift': '<path d="M12 4l7 8h-4v7H9v-7H5z"/>',
    'del': '<path d="M9 5h11v14H9l-6-7z"/><path d="M12.5 9.5l5 5M17.5 9.5l-5 5"/>',
    'chev': '<path d="M6 9l6 6 6-6"/>',
    'users': '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6"/><circle cx="17" cy="9" r="2.6"/><path d="M15.5 14.2c3 .2 5.5 2.4 5.5 5.8"/>',
}

def ic(name, size=20, color=P, sw=2):
    body = ICON[name].replace('{c}', color)
    return (f'<svg width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{sw}" '
            f'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">{body}</svg>')

# ---- avatars (simple vector faces; ring colours from TaskScreens.tsx portraitRing) ----
RING = {'G': '#5B21B6', 'B': '#F27A12', 'F': '#14B8A6'}
def face(who):
    skin = '#F1C6A0'
    eyes = '<circle cx="17" cy="18" r="1" fill="#1C1A2E"/><circle cx="23" cy="18" r="1" fill="#1C1A2E"/><path d="M17.6 21.4q2.4 1.8 4.8 0" stroke="#9A4A2B" stroke-width="1.1" fill="none" stroke-linecap="round"/>'
    if who == 'B':
        return (f'<path d="M7 40c1-7 6-11 13-11s12 4 13 11z" fill="#F27A12"/><circle cx="20" cy="18" r="7.6" fill="{skin}"/>'
                '<path d="M12.2 17.5c-.4-5.6 3.4-9 7.8-9 4.6 0 8.4 3.2 7.8 9-1.2-2.6-3.6-4.4-7.6-4.4-4.2 0-6.8 1.8-8 4.4z" fill="#3B2A20"/>' + eyes)
    if who == 'G':
        return ('<path d="M10.6 30c-1.2-5-1.4-9.6-.6-13.4C11.4 10.4 15.4 8 20 8s8.6 2.4 10 8.6c.8 3.8.6 8.4-.6 13.4z" fill="#2B1D16"/>'
                f'<path d="M7 40c1-7 6-11 13-11s12 4 13 11z" fill="#8E63E8"/><circle cx="20" cy="18.4" r="7.4" fill="{skin}"/>'
                '<path d="M12.6 17c.6-4.6 3.6-7 7.4-7 3.6 0 6.6 2.2 7.4 7-2.6-.4-5.6-2-7.2-4.4-1.6 2.4-4.6 4-7.6 4.4z" fill="#2B1D16"/>' + eyes)
    if who == 'F':
        return ('<circle cx="20" cy="7.6" r="4.2" fill="#B45309"/>'
                f'<path d="M7 40c1-7 6-11 13-11s12 4 13 11z" fill="#14B8A6"/><circle cx="20" cy="18.4" r="7.4" fill="{skin}"/>'
                '<path d="M12.4 18c.2-5 3.4-8 7.6-8s7.4 3 7.6 8c-2-2.8-4.6-4.2-7.6-4.2s-5.6 1.4-7.6 4.2z" fill="#B45309"/>' + eyes)
    return ''

def av(who, size=44):
    if who in RING:
        return (f'<span class="av" style="width:{size}px;height:{size}px;border:2px solid {RING[who]};background:#FFF1DA">'
                f'<svg width="{size-4}" height="{size-4}" viewBox="0 0 40 40">{face(who)}</svg></span>')
    # someone without a character: calm neutral circle with a simple person mark (TaskScreens.tsx Avatar)
    return (f'<span class="av" style="width:{size}px;height:{size}px;background:#EDE9FE;align-items:flex-end">'
            f'<svg width="{round(size*.7)}" height="{round(size*.7)}" viewBox="0 0 40 40"><circle cx="20" cy="15" r="8" fill="#B9A9E8"/>'
            '<path d="M5 40c1-9 7-14 15-14s14 5 15 14z" fill="#B9A9E8"/></svg></span>')

def group_av(size=44):
    return f'<span class="av" style="width:{size}px;height:{size}px;background:#EDE9FE">{ic("users", round(size*.56), P)}</span>'

# ---- shell ----
def hdr(progress):
    return (f'<div class="hdr"><span class="round">{ic("back", 20, INK, 2.4)}</span>'
            f'<span class="track"><span class="fill" style="width:{progress}%"></span></span>'
            f'<span class="dots">{ic("dots", 22, SOFT)}</span></div>')

def chiprow(label, icon='chat', help=True, icon_only=False):
    chip = f'<div class="kind">{ic(icon, 16, P)}<span>{label}</span></div>'
    capb = (f'<span class="cap io" aria-label="Kömək">{ic("bulb", 19, P)}</span>' if icon_only else f'<span class="cap"><span class="capi">{ic("bulb", 17, P)}</span>Kömək</span>') if help else ''
    return f'<div class="chipRow{"" if help else " solo"}">{chip}{capb}</div>'

def sit(l1, l2, dense=False, one=False):
    if one:
        return f'<div class="sit dense one"><span class="sicon">{ic("doc", 18, P)}</span><div class="stx"><div class="st2">{l2}</div></div></div>'
    return (f'<div class="sit{" dense" if dense else ""}"><span class="sicon">{ic("doc", 18, P)}</span><div class="stx">'
            f'<div class="st1">{l1}</div><div class="st2">{l2}</div></div></div>')

def thead(avatar, name, sub='Onlayn', dense=False):
    return (f'<div class="thead{" dense" if dense else ""}">{avatar}<div class="tmeta"><div class="tname">{name}</div>'
            f'{"" if dense else f"<div class=tsub>{sub}</div>"}</div></div>')

def inmsg(who, text, time, group_name=None, size=34):
    nm = f'<div class="gname">{group_name}</div>' if group_name else ''
    return (f'<div class="msg">{av(who, size)}<div class="ib">{nm}<div class="inB">{text}</div></div><span class="time">{time}</span></div>')

def outmsg(text, tone='', meta=None):
    m = ''
    if meta:
        play = f'<span class="sb">{ic("play", 13, "#fff")}</span>' if meta.get('play') else ''
        m = f'<div class="meta">{play}<span class="time">{meta["time"]}</span>{ic("check", 16, P)}</div>'
    return f'<div class="outW"><div class="outB {tone}">{text}</div>{m}</div>'

def today():
    return '<div class="today">Bu gün</div>'

def field(text='', ph='Cavabını yaz', focus=False, send=None, caret=False, extra=''):
    cls = 'fld' + (' focus' if focus else '') + (' ws' if send else '')
    inner = (f'<span class="fv">{text}</span>' if text else f'<span class="ph">{ph}</span>') + ('<span class="caret"></span>' if caret else '')
    s = ''
    if send == 'on':
        s = f'<span class="send">{ic("up", 22, "#fff", 2.4)}</span>'
    elif send == 'off':
        s = f'<span class="send off">{ic("up", 22, "#9A94B3", 2.4)}</span>'
    return f'<div class="{cls}"{extra}>{inner}{s}</div>'

def main(label, tone=''):
    return f'<div class="main {tone}">{label}</div>'

def phone(fid, inner):
    return f'<div class="phone" data-frame="{fid}">{inner}</div>'

def fig(title, cap, ph):
    return f'<figure><figcaption><b>{title}</b><span>{cap}</span></figcaption>{ph}</figure>'

# ---- result panel (LessonSheets.tsx ResultPanel) ----
def panel(tone, title, body, button, btn_tone):
    col = {'correct': '#22C55E', 'wrong': '#EF4444', 'partial': '#EA580C', 'neutral': '#9A94B3'}[tone]
    badge = ic('check', 20, '#fff', 3) if tone == 'correct' else ic('bang', 22, '#fff', 3)
    return (f'<div class="panel"><div class="grab"><i></i></div><div class="trow"><span class="badge" style="background:{col}">{badge}</span>'
            f'<span class="ttl">{title}</span><span class="flag">{ic("flag", 20, "#A3A8B8")}</span></div>{body}{main(button, btn_tone)}</div>')

def say(text, lav=False):
    return f'<span class="say{" lav" if lav else ""}">{ic("play", 14, P)}{text}</span>'

# ---- keyboard ----
def keyboard():
    r1 = ''.join(f'<span class="k">{c}</span>' for c in 'qwertyuiop')
    r2 = ''.join(f'<span class="k">{c}</span>' for c in 'asdfghjkl')
    r3 = f'<span class="k wide">{ic("shift", 18, INK)}</span>' + ''.join(f'<span class="k">{c}</span>' for c in 'zxcvbnm') + f'<span class="k wide">{ic("del", 18, INK)}</span>'
    r4 = (f'<span class="k wide2">?123</span><span class="k">,</span><span class="k space"></span><span class="k">.</span>'
          f'<span class="k wide go">{ic("up", 18, "#fff", 2.4)}</span>')
    bar = f'<div class="kbar"><span class="kbi">{ic("chev", 18, "#5F6470")}</span><span class="kbi mic">{ic("mic", 18, "#5F6470")}</span></div>'
    return f'<div class="kb">{bar}<div class="kr">{r1}</div><div class="kr in">{r2}</div><div class="kr">{r3}</div><div class="kr">{r4}</div></div>'

# =================== frames ===================
frames_main, frames_modes = [], []

SIT_A = ('Kursda yeni yoldaş sənə yazır.', 'Cavab yaz və adını soruş.')
BOY_HEAD = thead(av('B', 44), 'Yeni yoldaş')

# A — start
a = (hdr(35) + chiprow('DƏRS 3 · YAZI') + sit(*SIT_A) +
     f'<div class="thread">{BOY_HEAD}<div class="tbody">{today()}{inmsg("B", "Hello!", "10:24")}</div></div>' +
     field() + main('Göndər', 'off'))
frames_main.append(fig('W1 · A — Başlanğıc',
    'Cavab yaz (d3_c04, B1 Dərs 3). Yeni yoldaş “Hello!” yazıb. Kafel yoxdur, öyrənən özü yazır. Sahə boşdursa Göndər bağlıdır.',
    phone('W1-A', a)))

# B — help sheet (İpucu + İlk söz)
sheet = (f'<div class="dim"></div><div class="sheet"><div class="handle"></div>'
         f'<div class="shTop"><span class="shIcon">{ic("bulb", 22, P)}</span><span class="shTitle">Kömək</span>'
         f'<span class="steps"><i class="on"></i><i class="on"></i><i></i><i></i></span><span class="xbtn">{ic("close", 18, SOFT)}</span></div>'
         '<div class="hbody">Sual “nə” mənasındakı sözlə başlayır.</div>'
         '<div class="hlab">İLK SÖZ</div><div class="hword">What\'s</div>'
         '<div class="hnote">İlk sözə baxdın — nəticə “Köməklə” qeyd olunacaq.</div>'
         '<div class="hnext">Sözlərdən qur</div></div>')
frames_main.append(fig('W1 · B — Kömək: İpucu və İlk söz',
    'Pillə 1 İpucu (ingiliscə söz vermir, nəticəni dəyişmir). Pillə 2 İlk söz → “Köməklə”. Növbəti düymə: söz bankı (yalnız B1–B2), sonra Nümunə.',
    phone('W1-B', a + sheet)))

# B2 — word bank (Kömək 3, U1–U2 only)
tiles = [('your', True), ('is', False), ("What's", True), ('name', False), ('my', False), ('?', False)]
tray = '<div class="tray">' + ''.join(f'<span class="tile{" used" if u else ""}">{t}</span>' for t, u in tiles) + '</div>'
chips = '<div class="outW"><div class="outB chipsB"><span class="pc">What\'s</span><span class="pc">your</span></div></div>'
b2 = (hdr(35) + chiprow('DƏRS 3 · YAZI') + sit(*SIT_A) +
      f'<div class="thread">{BOY_HEAD}<div class="tbody">{inmsg("B", "Hello!", "10:24")}{chips}</div>{tray}</div>' +
      f'<div class="links c"><span class="ghost">{ic("edit", 18, SOFT)}Yazmağa qayıt</span></div>' + main('Göndər'))
frames_main.append(fig('W1 · B2 — Kömək 3: söz bankı (yalnız B1–B2)',
    'Köhnə kafellər bank kimi çatın altında açılır. Toxunulan söz balonda qurulur, işlənmiş kafel solğun qalır. Bankla qurulan cavab “Köməklə” yazılır.',
    phone('W1-B2', b2)))

# K — keyboard open
k = (hdr(35) + chiprow('DƏRS 3 · YAZI') + sit('', 'Cavab yaz və adını soruş.', one=True) +
     f'<div class="thread">{thead(av("B", 34), "Yeni yoldaş", dense=True)}<div class="tbody tight">{inmsg("B", "Hello!", "10:24")}</div></div>' +
     field("What's your nam", focus=True, send='on', caret=True) +
     '<div class="fnote">Klaviaturanın mikrofonu ilə də yaza bilərsən.</div>' +
     '<div class="kbspace"></div>' + keyboard())
frames_main.append(fig('W1 · K — Klaviatura açıq',
    'Kompakt: 1 sətir situasiya, son balon. Göndər ↑ sahənin içindədir, autoCorrect bağlıdır. Diktə (klaviatura mikrofonu) da yazı sayılır. Scroll yoxdur.',
    phone('W1-K', k)))

# D — correct
d_body = (f'<div class="thread">{thead(av("B", 34), "Yeni yoldaş", dense=True)}<div class="tbody tight">{inmsg("B", "Hello!", "10:24")}'
          f'{outmsg("What&#39;s your name?", "ok", {"time": "10:25"})}{inmsg("B", "I&#39;m Lamir.", "10:25")}</div></div>')
d_panel = panel('correct', 'Əla!',
    '<div class="short">Adını düzgün soruşdun.</div>'
    f'<div class="mint"><b>TƏLƏFFÜZÜ DİNLƏ</b><div class="chips">{say("What&#39;s your name?")}</div></div>', 'Davam et', 'green')
dd = hdr(40) + chiprow('DƏRS 3 · YAZI', help=False) + d_body + d_panel
frames_main.append(fig('W1 · D — Düzgün nəticə',
    '“What\'s your name?” → Əla! Balon yaşıl, yoldaş mətnlə cavab verir (“I\'m Lamir.”, Dərs 2; yeni səs 0). Nəticə yazı bacarığına gedir.',
    phone('W1-D', dd)))

# D2 — partial (apostrophe)
d2_body = (f'<div class="thread">{thead(av("B", 34), "Yeni yoldaş", dense=True)}<div class="tbody tight">'
           f'{outmsg("Whats your name?", "", {"time": "10:25"})}{inmsg("B", "I&#39;m Lamir.", "10:25")}</div></div>')
d2_panel = panel('partial', 'Fikrin aydındır!',
    '<div class="short">Kiçik bir düzəliş edək.</div>'
    f'<div class="fix"><div class="one"><span class="fixMine">Whats</span><span class="arrow">→</span>{say("What&#39;s")}</div>'
    '<div class="fixRule">Qayda: Qısa formada apostrof yazılır: What\'s.</div></div>'
    '<div class="snote">Sabah bunu yenidən məşq edəcəyik.</div>', 'Davam et', '')
dd2 = hdr(40) + chiprow('DƏRS 3 · YAZI', help=False) + d2_body + d2_panel
frames_main.append(fig('W1 · D2 — Kiçik düzəliş (apostrof)',
    '“Whats your name?”: fikir düzdür, qismən qəbul olunur. Narıncı panel, düz forma ▶ ilə. Yoldaş yenə cavab verir, sabah təkrar gəlir.',
    phone('W1-D2', dd2)))

# F — language error
f_body = (f'<div class="thread">{thead(av("B", 34), "Yeni yoldaş", dense=True)}<div class="tbody tight">{inmsg("B", "Hello!", "10:24")}'
          f'{outmsg("What&#39;s my name?", "bad", {"time": "10:25"})}</div></div>')
f_panel = panel('wrong', 'Bir daha baxaq',
    '<div class="short">Sən öz adını soruşdun. Yoldaşının adını soruş.</div>'
    f'<div class="diff"><b>SƏNİN MESAJIN</b><div class="one">{ic("close", 16, "#EF4444", 2.8)}<span class="struck">What\'s my name?</span></div></div>'
    f'<div class="acts"><span class="pill soft">{ic("sparkle", 17, P)}Mənə başa sal</span><span class="pill neutral">Davam et</span></div>',
    'Yenidən yaz', 'red')
ff = hdr(40) + chiprow('DƏRS 3 · YAZI', help=False) + f_body + f_panel
frames_main.append(fig('W1 · F — Dil səhvi',
    '“What\'s my name?” (my ↔ your, kind possessive): ilk cəhd Səhv yazılır. Panel düz cümləni vermir, istiqamət verir. “Yenidən yaz” məşqdir, nəticəni dəyişmir.',
    phone('W1-F', ff)))

# G — not fitting the situation (İlk mesaj, d1_c09)
g_body = (f'<div class="thread">{thead(group_av(36), "Kurs qrupu", dense=True)}<div class="tbody tight">'
          f'{inmsg("G", "Hi!", "09:55", group_name="İlora", size=30)}<div class="today">Görüş bitdi · 12:05</div>{outmsg("Hello!", "bad", {"time": "12:10"})}</div></div>')
g_panel = panel('wrong', 'Bir daha baxaq',
    '<div class="short">Bu ifadə salamlaşmaq üçündür.</div>'
    f'<div class="diff"><b>VƏZİYYƏTƏ DİQQƏT</b><div class="one">{ic("close", 16, "#EF4444", 2.8)}<span class="struck">Hello!</span><span class="dnote">Burada görüş bitir.</span></div></div>'
    f'<div class="acts"><span class="pill soft">{ic("sparkle", 17, P)}Mənə başa sal</span><span class="pill neutral">Davam et</span></div>',
    'Yenidən yaz', 'red')
gg = hdr(70) + chiprow('DƏRS 1 · YAZI', help=False) + g_body + g_panel
frames_main.append(fig('W1 · G — Situasiyaya uyğun deyil',
    'İlk mesaj rejimi (d1_c09, B1 Dərs 1): görüş bitir, öyrənən “Hello!” yazır. Balda səhvlə eynidir (kind situation), izah fərqlidir; mətn mövcud variantdandır.',
    phone('W1-G', gg)))

# J — review version
j = (hdr(55) + chiprow('GÜNDƏLİK TƏKRAR · YAZI', icon_only=True) + sit('Kursdakı yeni qız sənə yazır.', 'Cavab yaz və adını soruş.') +
     f'<div class="thread">{thead(av("G", 44), "Kurs yoldaşı")}<div class="tbody">{today()}{inmsg("G", "Hi!", "18:40")}</div></div>' +
     field("Hi! What's your name?") + main('Göndər'))
frames_main.append(fig('W1 · J — Review versiyası',
    'Gündəlik təkrar (d3_c04 review): başqa adam (qız), başqa mesaj (“Hi!”). Ekran, rejim və bacarıq eynidir. “Hi! What\'s your name?” də qəbul olunur.',
    phone('W1-J', j)))

# ---- extra modes ----
# İlk mesaj (d6_c09)
ilk = (hdr(60) + chiprow('DƏRS 6 · YAZI') + sit('Resepsiyadakı qız kömək etdi.', 'Adını nəzakətlə soruş.') +
       f'<div class="thread">{thead(av("S", 44), "Otelin resepsiyası")}<div class="tbody">{today()}<div class="wait">Sənin mesajın</div></div></div>' +
       field(ph='Mesajını yaz') + main('Göndər', 'off'))
frames_modes.append(fig('W1 · Rejim: İlk mesaj',
    'd6_c09 (B1 Dərs 6): çat boşdur, söhbəti öyrənən açır. Gözlənən: “Excuse me, what\'s your name?”. Kafel yoxdur.',
    phone('W1-M-ilk', ilk)))

# Forma (u3d3b_c11)
rows = [('1. First name', 'Aysel'), ('2. Last name', 'Hasanova'), ('3. Nationality', 'Azerbaijani')]
form = (f'<div class="form"><div class="fhead">{ic("doc", 22, "#fff")}<div><div class="ftitle">Hostel qeydiyyatı</div><div class="fsub">Yeni qonaq</div></div></div>'
        '<div class="fbody">' + ''.join(f'<div class="frow"><span class="flabel">{l}</span><div class="fld dense"><span class="fv">{v}</span></div></div>' for l, v in rows) + '</div></div>')
fm = (hdr(50) + chiprow('DƏRS 3 · YAZI', icon='doc') + sit('Hostelə yazılırsan.', 'Vərəqi öz məlumatınla doldur.') + form +
      '<div class="fnote c">İstəsən, uydurma məlumat yaz.</div><div class="sp"></div>' + main('Göndər'))
frames_modes.append(fig('W1 · Rejim: Forma',
    'u3d3b_c11 (B3 Dərs 3): hostel vərəqi, 3 sahə (mövcud FormSheet). Ad və soyad pattern ilə yoxlanır; millət sətrinə ölkə adı (“Azerbaijan”) yazılsa — dil səhvi.',
    phone('W1-M-forma', fm)))

# Xəbər çatdır (relay, U3 D5+)
src = (f'<div class="src"><div class="srcTop">{ic("pin", 15, SOFT)}<span class="srcLab">YENİ TANIŞIN MESAJI</span><span class="time">11:02</span></div>'
       f'<div class="msg">{av("S", 30)}<div class="inB sm">Hi! I\'m from Germany.</div></div></div>')
xb = (hdr(65) + chiprow('DƏRS 5 · YAZI') + sit('Klubda yeni tanış sənə yazdı.', 'İlora soruşur. Ona xəbər ver.') + src +
      f'<div class="thread">{thead(av("G", 34), "İlora", dense=True)}<div class="tbody tight">{inmsg("G", "Where&#39;s he from?", "11:05", size=30)}</div></div>' +
      field("He's from Germany.") + main('Göndər'))
frames_modes.append(fig('W1 · Rejim: Xəbər çatdır',
    'B3 Dərs 5-dən: mənbə mesaj yuxarıda sabit qalır. İlora soruşur, öyrənən I\'m → He\'s çevirir. Köçürülmüş “I\'m from Germany.” → səhv (kind pronoun).',
    phone('W1-M-xeber', xb)))

# Qaralamanı düzəlt (draft, U3+)
qr = (hdr(75) + chiprow('DƏRS 7 · YAZI') + sit('Klubdakı yeni tanış sənə yazdı.', 'Qaralamanı düzəlt və göndər.') +
      f'<div class="thread">{thead(av("S", 44), "Yeni tanış")}<div class="tbody">{today()}{inmsg("S", "Hello! I&#39;m from France.", "19:12")}</div></div>' +
      f'<div class="flab">{ic("edit", 16, "#6B45C8")}Qaralama: bir səhv var</div>' +
      field('Are you speak English?', extra=' style="border:1.5px dashed #8E63E8"') + main('Göndər'))
frames_modes.append(fig('W1 · Rejim: Qaralamanı düzəlt',
    'B3 Dərs 7 (U3+, dərsdə ≤1): sahədə öz qaralaman var, bir tipik A1 səhvi ilə (“Are you speak”). Səs və emoji yoxdur. Dəyişmədən göndərmək = səhv (draft.kind).',
    phone('W1-M-qaralama', qr)))

CSS = open(sys.argv[2]).read()
html = ('<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>BilTalk — W1 Yaz (maket V2)</title>'
        '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">'
        f'<style>{CSS}</style></head><body>'
        '<h1>W1 — Yaz · maket (pilot d3_c04, B1 Dərs 3)</h1>'
        '<p class="n">Mesaj və forma kanalında 1–2 qısa cümləni özün yazırsan: kafel yoxdur, söz bankı yalnız B1–B2-də Kömək 3-dür. Bacarıq: yazı. Keç yoxdur. Maketdir — telefonda yoxlanmayıb.</p>'
        '<h2>Əsas rejim: Cavab yaz</h2><div class="row">' + ''.join(frames_main) + '</div>'
        '<h2>Digər rejimlər</h2><div class="row">' + ''.join(frames_modes) + '</div></body></html>')
open(sys.argv[1], 'w').write(html)
print('written', len(html))
