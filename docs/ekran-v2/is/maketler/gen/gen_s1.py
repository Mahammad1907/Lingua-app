# Generates S1.html (BilTalk V2 mockups, screen S1 — Danış). Run: python3 gen_s1.py
import os
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'S1.html')

# ---------- icons (same paths as src/components/design/Icons.tsx) ----------
def icon(name, size=20, color='#5B21B6', stroke=2):
    p = f'stroke="{color}" stroke-width="{stroke}" stroke-linecap="round" stroke-linejoin="round" fill="none"'
    paths = {
        'back': f'<path d="M15 5l-7 7 7 7" {p}/>',
        'dots': f'<circle cx="5" cy="12" r="1.8" fill="{color}"/><circle cx="12" cy="12" r="1.8" fill="{color}"/><circle cx="19" cy="12" r="1.8" fill="{color}"/>',
        'bulb': f'<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" {p}/>',
        'play': f'<path d="M8 5.5v13l11-6.5z" fill="{color}"/>',
        'turtle': f'<path d="M4 14c0-4 3.6-7 8-7s8 3 8 7H4z" {p}/><path d="M8 9.5l2 4.5M16 9.5l-2 4.5M12 7v7" {p}/><path d="M20 13.5c1.2 0 2-.8 2-2s-1-1.8-2-1.5" {p}/><path d="M6.5 14v2.5M17.5 14v2.5" {p}/>',
        'mic': f'<rect x="9" y="3" width="6" height="11" rx="3" {p}/><path d="M5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7" {p}/>',
        'micOff': f'<path d="M15 9.5V6a3 3 0 00-5.6-1.5M9 9v2a3 3 0 004.6 2.5M5.5 11a6.5 6.5 0 0010.6 5M18.5 11c0 .8-.1 1.5-.4 2.2M12 17.5V21M8.5 21h7M4 4l16 16" {p}/>',
        'edit': f'<path d="M4 20h4L19 9l-4-4L4 16zM13.5 6.5l4 4" {p}/>',
        'sparkle': f'<path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" {p}/><path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" {p}/>',
        'bang': f'<path d="M12 6v8" {p}/><circle cx="12" cy="18" r="1.4" fill="{color}"/>',
        'flag': f'<path d="M5 21V4M5 4h11l-2 4 2 4H5" {p}/>',
        'close': f'<path d="M6 6l12 12M18 6L6 18" {p}/>',
        'check': f'<path d="M5 12.5l4.5 4.5L19 7.5" {p}/>',
        'retry': f'<path d="M4 12a8 8 0 1 0 2.4-5.7" {p}/><path d="M4 4v4.5h4.5" {p}/>',
        'layers': f'<path d="M12 3l9 5-9 5-9-5z" {p}/><path d="M3 12.5l9 5 9-5M3 16.5l9 5 9-5" {p}/>',
        'speaker': f'<path d="M4 9.5h3.5L12 6v12l-4.5-3.5H4z" {p}/><path d="M15.5 9a4 4 0 010 6M18 6.5a7.5 7.5 0 010 11" {p}/>',
        'arrow': f'<path d="M4 12h15M13 6l6 6-6 6" {p}/>',
        'train': f'<rect x="6" y="3" width="12" height="14" rx="3" {p}/><path d="M6 10h12M9 21l1.5-4M15 21l-1.5-4" {p}/><circle cx="9.5" cy="13.5" r=".9" fill="{color}"/><circle cx="14.5" cy="13.5" r=".9" fill="{color}"/>',
    }
    return f'<svg viewBox="0 0 24 24" width="{size}" height="{size}">{paths[name]}</svg>'

# ---------- avatars (vector, no photos) ----------
RING = {'G': '#5B21B6', 'B': '#F27A12', 'F': '#14B8A6'}
def avatar(who, size=40):
    if who == 'S':  # unnamed stranger: neutral circle with a person mark (TaskScreens.tsx Avatar)
        return (f'<span class="av" style="width:{size}px;height:{size}px;background:#EDE9FE;border-color:transparent">'
                f'<svg viewBox="0 0 40 40" width="{size*.78:.0f}" height="{size*.78:.0f}" style="margin-top:auto"><circle cx="20" cy="15" r="8" fill="#B9A9E8"/><path d="M5 40c1-9 7-14 15-14s14 5 15 14z" fill="#B9A9E8"/></svg></span>')
    skin = '#F2C29B'
    if who == 'G':   # İlora: long dark hair, purple top
        art = ('<path d="M8.5 25c0-10 5-15.5 11.5-15.5S31.5 15 31.5 25v13h-23z" fill="#3B2A22"/>'
               f'<circle cx="20" cy="20" r="7.6" fill="{skin}"/>'
               '<path d="M12.3 18.6c.8-5.2 4-8 7.7-8s6.9 2.8 7.7 8c-3.2-1.4-6-3.2-7.4-5.4-1.6 2.4-4.6 4.2-8 5.4z" fill="#3B2A22"/>'
               '<path d="M7 40c1.2-6.6 6.2-9.6 13-9.6s11.8 3 13 9.6z" fill="#7C3AED"/>')
    elif who == 'B':  # Lamir: short dark hair, orange top
        art = (f'<circle cx="20" cy="19.5" r="7.6" fill="{skin}"/>'
               '<path d="M12.2 18.4c-.4-5.4 3.2-8.6 7.8-8.6s8.4 3 7.8 8.4c-1.6-2.6-4.4-4-7.8-4-3.2 0-6.2 1.6-7.8 4.2z" fill="#2B211C"/>'
               '<path d="M7 40c1.2-6.6 6.2-9.6 13-9.6s11.8 3 13 9.6z" fill="#F27A12"/>')
    else:  # Tessa: blonde bun, teal top
        art = ('<circle cx="20" cy="8.6" r="4.2" fill="#E3B34A"/>'
               '<path d="M11 24c0-9 4-13.5 9-13.5S29 15 29 24v5H11z" fill="#E3B34A"/>'
               f'<circle cx="20" cy="20.5" r="7.4" fill="{skin}"/>'
               '<path d="M12.6 19c1-4.6 4-6.8 7.4-6.8s6.4 2.2 7.4 6.8c-2.6-.6-5.4-2.2-7.4-4.2-2 2-4.8 3.6-7.4 4.2z" fill="#E3B34A"/>'
               '<path d="M7 40c1.2-6.6 6.2-9.6 13-9.6s11.8 3 13 9.6z" fill="#14B8A6"/>')
    eyes = '<circle cx="17.2" cy="20.6" r=".95" fill="#1C1A2E"/><circle cx="22.8" cy="20.6" r=".95" fill="#1C1A2E"/><path d="M17.6 23.6q2.4 1.8 4.8 0" stroke="#9A4A2A" stroke-width="1" fill="none" stroke-linecap="round"/>'
    return (f'<span class="av" style="width:{size}px;height:{size}px;border-color:{RING[who]}">'
            f'<svg viewBox="0 0 40 40" width="{size-4}" height="{size-4}">{art}{eyes}</svg></span>')

# ---------- shared pieces ----------
def hdr(pct):
    return (f'<div class="hdr"><span class="round">{icon("back", 20, "#1C1A2E", 2.4)}</span>'
            f'<span class="track"><span class="fill" style="width:{pct}%"></span></span>'
            f'<span class="dots">{icon("dots", 22, "#6B6F82")}</span></div>')

def chiprow(label, rev=False, help=True):
    k = 'kind rev' if rev else 'kind'
    col = '#5B21B6'
    h = f'<span class="hit"><span class="helpc">{icon("bulb", 17)}Kömək</span></span>' if help else ''
    return f'<div class="chipRow"><div class="{k}">{icon("mic", 15, col, 2.2)}<span>{label}</span></div>{h}</div>'

def title(a, b=''):
    return f'<div class="ttl1">{a}{(" <span>" + b + "</span>") if b else ""}</div>'

def sit(line, ask, ic=None):
    i = f'<span class="sicon">{icon(ic, 18)}</span>' if ic else ''
    return f'<div class="scard">{i}<div><div class="stext">{line}</div><div class="sask">{ask}</div></div></div>'

def say(who, name, text, slow=True, small=False):
    t = '<span class="spill">1x</span>' if slow else ''
    cls = 'say sm' if small else 'say'
    return (f'<div class="{cls}">{avatar(who, 40)}<div class="tx"><div class="nm">{name}</div><div class="en">{text}</div></div>'
            f'{t}<span class="pb">{icon("play", 20, "#fff")}</span></div>')

def me(text, tone='g', tag=''):
    tg = f'<span class="tag">{tag}</span>' if tag else ''
    return f'<div class="me {tone}">{tg}{text}</div>'

def react(who, text):
    return (f'<div class="rx">{avatar(who, 34)}<div class="rxb"><span class="pi">{icon("play", 12)}</span>{text}</div></div>')

def mic(label='Basılı saxla və danış', sub='Buraxanda cavabın göndəriləcək.', on=False):
    s = f'<div class="ms">{sub}</div>' if sub else ''
    l = f'<div class="mt">{label}</div>' if label else ''
    return f'<div class="micw"><div class="orb{" on" if on else ""}">{icon("mic", 36, "#fff", 2.2)}</div>{l}{s}</div>'

def links(left='write', right='skip'):
    L = {'write': f'<span class="ghost p">{icon("edit", 17)}Yazaraq cavab ver</span>',
         'cont': '<span class="ghost">Davam et</span>', None: '<span></span>'}
    R = {'skip': f'<span class="ghost">{icon("micOff", 17, "#6B6F82")}İndi danışa bilmirəm</span>',
         'cont': f'<span class="ghost">Davam et{icon("arrow", 17, "#6B6F82")}</span>', None: '<span></span>'}
    return f'<div class="sp"></div><div class="links">{L[left]}{R[right]}</div>'

def badge(tone):
    bg = {'correct': '#22C55E', 'wrong': '#EF4444', 'partial': '#EA580C', 'neutral': '#9A94B3'}[tone]
    ic = icon('check', 20, '#fff', 3) if tone == 'correct' else icon('bang', 22, '#fff', 3)
    return f'<span class="badge" style="background:{bg}">{ic}</span>'

def panel(tone, ttl, body, main, main_tone=''):
    return (f'<div class="panel"><div class="handle"></div><div class="trow">{badge(tone)}<span class="pt">{ttl}</span>'
            f'<span class="flag">{icon("flag", 20, "#A3A8B8")}</span></div>{body}'
            f'<div class="main {main_tone}">{main}</div></div>')

def chipS(text, slow=False):
    t = ''
    return f'<span class="chipS"><i>{icon("play", 12)}</i>{text}{t}</span>'

def wave(n=26, seed=3, color='#8E63E8', h=26):
    import math
    bars = ''.join(f'<i style="height:{max(4, int(h * (0.35 + 0.65 * abs(math.sin(i * 1.7 + seed) * math.cos(i * .6)))))}px;background:{color}"></i>' for i in range(n))
    return f'<span class="wv">{bars}</span>'

# ---------- scenes (inline SVG, 328 wide) ----------
def you_badge(x=0, y=0):
    # "Sən": you, sitting at the table, a hand on a full belly, eyes closed and smiling (no words about being full)
    return ('<text x="268" y="17" text-anchor="end" font-family="Nunito" font-weight="800" font-size="13" fill="#5B21B6">Sən</text>'
            '<path d="M264 70c0-20 9-33 26-33s26 13 26 33z" fill="#6D28D9"/>'
            '<ellipse cx="293" cy="58" rx="17" ry="12" fill="#7C3AED"/>'
            '<circle cx="290" cy="22" r="11" fill="#F2C29B"/>'
            '<path d="M279 20.5c.4-6.6 5-10.4 11-10.4s10.6 3.8 11 10.4c-3.4-2-7.4-4-11-6-3.4 2.4-7.4 4.4-11 6z" fill="#3B2A22"/>'
            '<path d="M284.6 22.4q1.8 1.6 3.6 0M291.8 22.4q1.8 1.6 3.6 0M286.6 27q3.4 2.4 6.8 0" stroke="#6B3A22" stroke-width="1.3" fill="none" stroke-linecap="round"/>'
            '<path d="M271 44c-4 6-3 13 5 14" stroke="#4C1D95" stroke-width="7" fill="none" stroke-linecap="round"/>'
            '<path d="M276.5 53.5c4.4-4.2 15.6-4.2 21 0 1.6 1.6.6 4.6-1.8 4.6h-17.4c-2.4 0-3.4-3-1.8-4.6z" fill="#F2C29B" stroke="#B9774E" stroke-width="1.2"/>'
            '<path d="M283 53v4.4M288 52.4v5.2M293 53v4.6" stroke="#B9774E" stroke-width="1" stroke-linecap="round"/>')

def table(y=64, top='#E0A877', body='#C98B5E'):
    return f'<rect x="0" y="{y+4}" width="328" height="40" fill="{body}"/><rect x="0" y="{y}" width="328" height="7" fill="{top}"/>'

def empty_plate(cx=222, cy=69):
    return (f'<ellipse cx="{cx}" cy="{cy}" rx="38" ry="8.5" fill="#fff" stroke="#B8BCCB" stroke-width="1.5"/>'
            f'<ellipse cx="{cx}" cy="{cy-1}" rx="24" ry="4.6" fill="none" stroke="#E2E4EC" stroke-width="1.5"/>'
            f'<circle cx="{cx-9}" cy="{cy-1}" r="1.4" fill="#C98B5E"/><circle cx="{cx+7}" cy="{cy-2}" r="1.2" fill="#C98B5E"/><circle cx="{cx}" cy="{cy+1}" r="1" fill="#C98B5E"/>'
            f'<path d="M{cx+4} {cy+3}l22-12M{cx+9} {cy+4}l22-12" stroke="#94A3B8" stroke-width="2.4" stroke-linecap="round"/>')

def scene_cake():
    return ('<div class="scene"><svg viewBox="0 0 328 96" width="328" height="96">'
            '<defs><linearGradient id="w1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4E6"/><stop offset="1" stop-color="#FDE4CC"/></linearGradient></defs>'
            '<rect width="328" height="96" fill="url(#w1)"/>'
            # evening window
            '<rect x="16" y="8" width="64" height="46" rx="8" fill="#2A1F4E"/><path d="M48 8v46M16 31h64" stroke="#FFF4E6" stroke-width="3"/>'
            '<circle cx="67" cy="19" r="6" fill="#FDE68A"/><circle cx="70" cy="17" r="5.4" fill="#2A1F4E"/>'
            '<circle cx="28" cy="18" r="1.3" fill="#C4B5FD"/><circle cx="36" cy="44" r="1.1" fill="#C4B5FD"/><circle cx="62" cy="45" r="1.2" fill="#C4B5FD"/>'
            + you_badge() + table() +
            # cake on a stand (being offered)
            '<path d="M118 70h20l-4-6h-12z" fill="#E2E4EC"/><ellipse cx="128" cy="64" rx="40" ry="5.5" fill="#fff" stroke="#B8BCCB" stroke-width="1.5"/>'
            '<rect x="100" y="38" width="56" height="24" rx="5" fill="#F6C99A" stroke="#7C4A2D" stroke-width="1.5"/>'
            '<path d="M101 50h54" stroke="#FFF1DA" stroke-width="3.2"/>'
            '<path d="M98.5 41.5c0-5 2.5-7 8-7h43c5.5 0 8 2 8 7 0 2-1.6 3-3 3-1.8 0-2-2.4-4-2.4s-2 3.6-4.4 3.6-2.6-3-4.8-3-2.2 2.6-4.4 2.6-2.4-2.6-4.6-2.6-2.4 3.4-4.8 3.4-2.4-3.4-4.6-3.4-2.4 2.4-4.4 2.4-2.6-2.6-4.6-2.6c-2 0-2 2-3.6 2-1.4 0-2.8-1-2.8-3z" fill="#F9A8D4" stroke="#7C4A2D" stroke-width="1.5" stroke-linejoin="round"/>'
            '<circle cx="117" cy="31" r="4" fill="#DC2626"/><circle cx="128" cy="29.5" r="4" fill="#DC2626"/><circle cx="139" cy="31" r="4" fill="#DC2626"/>'
            '<path d="M118 27q1-4 4-5M129 25.5q1-4 4-5" stroke="#15803D" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
            + empty_plate() +
            '</svg></div>')

def scene_soup():  # review: Lamir, language cafe, soup
    return ('<div class="scene"><svg viewBox="0 0 328 96" width="328" height="96">'
            '<defs><linearGradient id="w2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF4FF"/><stop offset="1" stop-color="#E0E9FB"/></linearGradient></defs>'
            '<rect width="328" height="96" fill="url(#w2)"/>'
            # hanging lamps + menu board without text
            '<path d="M40 0v12M96 0v12" stroke="#475569" stroke-width="1.5"/><path d="M28 24a12 11 0 0124 0z" fill="#F27A12"/><path d="M84 24a12 11 0 0124 0z" fill="#F27A12"/>'
            '<ellipse cx="40" cy="27" rx="9" ry="3" fill="#FDE68A" opacity=".8"/><ellipse cx="96" cy="27" rx="9" ry="3" fill="#FDE68A" opacity=".8"/>'
            '<rect x="160" y="8" width="54" height="36" rx="5" fill="#334155"/><path d="M168 18h30M168 26h38M168 34h22" stroke="#CBD5E1" stroke-width="2.4" stroke-linecap="round"/>'
            + you_badge() + table(64, '#C9A27E', '#A87B56') +
            # soup pot with steam (being offered)
            '<path d="M106 34q-3 -5 0 -9M118 32q-3 -6 0 -11M130 34q-3 -5 0 -9" stroke="#94A3B8" stroke-width="1.8" fill="none" stroke-linecap="round"/>'
            '<path d="M96 42h46v13a11 11 0 01-11 11h-24a11 11 0 01-11-11z" fill="#F8FAFC" stroke="#475569" stroke-width="1.6"/>'
            '<ellipse cx="119" cy="42" rx="25" ry="4.6" fill="#FBBF24" stroke="#475569" stroke-width="1.6"/>'
            '<path d="M92 45h-5M146 45h5" stroke="#475569" stroke-width="3" stroke-linecap="round"/><path d="M132 41l12-16" stroke="#64748B" stroke-width="2.6" stroke-linecap="round"/>'
            # your empty bowl
            '<path d="M196 58h52a26 13 0 01-52 0z" fill="#fff" stroke="#475569" stroke-width="1.6"/><ellipse cx="222" cy="58" rx="26" ry="5" fill="#F1F5F9" stroke="#475569" stroke-width="1.6"/>'
            '<ellipse cx="222" cy="59" rx="16" ry="2.4" fill="#FDE68A" opacity=".55"/><path d="M186 74l22-8" stroke="#94A3B8" stroke-width="2.6" stroke-linecap="round"/><ellipse cx="184" cy="75" rx="4" ry="2.6" fill="#94A3B8"/>'
            '</svg></div>')

def scene_waiter():  # Sən başla: café, waiter passing, your empty glass
    return ('<div class="scene"><svg viewBox="0 0 328 96" width="328" height="96">'
            '<defs><linearGradient id="w3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#EEF4FF"/><stop offset="1" stop-color="#E0E9FB"/></linearGradient></defs>'
            '<rect width="328" height="96" fill="url(#w3)"/>'
            '<path d="M250 0v12" stroke="#475569" stroke-width="1.5"/><path d="M238 24a12 11 0 0124 0z" fill="#F27A12"/><ellipse cx="250" cy="27" rx="9" ry="3" fill="#FDE68A" opacity=".8"/>'
            # waiter (unnamed) walking with a tray
            '<circle cx="70" cy="20" r="8" fill="#E8B48C"/><path d="M62 18c0-6 4-9 8-9s8 3 8 9c-2-2-5-3-8-3s-6 1-8 3z" fill="#2B211C"/>'
            '<path d="M56 68c0-22 5-38 14-38s14 16 14 38z" fill="#475569"/><path d="M62 46h16v22H62z" fill="#F8FAFC"/>'
            '<path d="M82 38l14-8" stroke="#475569" stroke-width="5" stroke-linecap="round"/><path d="M88 28h26" stroke="#64748B" stroke-width="3" stroke-linecap="round"/>'
            '<path d="M95 16h8l-1 11h-6z" fill="#E0F2FE" stroke="#475569" stroke-width="1.2"/><path d="M106 18h7l-1 9h-5z" fill="#FDE68A" stroke="#475569" stroke-width="1.2"/>'
            '<path d="M62 68l-3 10M78 68l4 10" stroke="#334155" stroke-width="4" stroke-linecap="round"/>'
            '<path d="M36 46q-6 0-10 4M34 56q-6 0-10 3" stroke="#B8BCCB" stroke-width="2" fill="none" stroke-linecap="round"/>'
            + table(70, '#C9A27E', '#A87B56') +
            # your empty glass
            '<path d="M216 40h22l-3 30h-16z" fill="#F8FAFC" fill-opacity=".7" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>'
            '<path d="M219.6 66h14.8l-.4 4h-14z" fill="#BAE6FD"/>'
            '<text x="258" y="60" font-family="Nunito" font-weight="800" font-size="13" fill="#5B21B6">Sən</text>'
            '</svg></div>')

def scene_turns():  # Növbə sənindir: Tessa thinks of food, you think of an empty glass
    bubble = lambda x: (f'<rect x="{x}" y="10" width="92" height="56" rx="16" fill="#fff" stroke="#DDD6FE" stroke-width="1.5"/>'
                        f'<circle cx="{x+16}" cy="74" r="4.5" fill="#fff" stroke="#DDD6FE" stroke-width="1.5"/><circle cx="{x+9}" cy="84" r="3" fill="#fff" stroke="#DDD6FE" stroke-width="1.5"/>')
    return ('<div class="scene"><svg viewBox="0 0 328 96" width="328" height="96">'
            '<rect width="328" height="96" fill="#FFF7ED"/><rect x="164" width="164" height="96" fill="#F5F3FF"/>'
            + bubble(42) +
            # bread + cheese in Tessa's thought
            '<path d="M58 50c-4 0-6-3-6-7 0-6 8-12 18-12s18 6 18 12c0 4-2 7-6 7z" fill="#F6C99A" stroke="#7C4A2D" stroke-width="1.5"/>'
            '<path d="M64 38l3 4M72 36l3 4M80 38l3 4" stroke="#7C4A2D" stroke-width="1.3" stroke-linecap="round"/>'
            '<path d="M94 52l14-14v14z" fill="#FCD34D" stroke="#B45309" stroke-width="1.5" stroke-linejoin="round"/><circle cx="102" cy="48" r="1.6" fill="#F59E0B"/>'
            '<text x="22" y="90" font-family="Nunito" font-weight="800" font-size="13" fill="#0F766E">Tessa</text>'
            + bubble(206) +
            # empty glass + drop in your thought
            '<path d="M240 20h24l-3 38h-18z" fill="#F8FAFC" stroke="#475569" stroke-width="1.6" stroke-linejoin="round"/>'
            '<path d="M243.4 54h17.2l-.4 4h-16.4z" fill="#BAE6FD"/>'
            '<path d="M276 26c3 4 4.6 6.6 4.6 9a4.6 4.6 0 01-9.2 0c0-2.4 1.6-5 4.6-9z" fill="#7DD3FC"/>'
            '<text x="306" y="90" text-anchor="end" font-family="Nunito" font-weight="800" font-size="13" fill="#5B21B6">Sən</text>'
            '</svg></div>')

def cards_fix():  # Düzəlt: your passport vs the registration card (wrong fact, neutral colour)
    person = '<svg viewBox="0 0 40 40" width="30" height="30"><rect width="40" height="40" rx="8" fill="#EDE9FE"/><circle cx="20" cy="16" r="7" fill="#B9A9E8"/><path d="M7 38c1-8 6-12 13-12s12 4 13 12z" fill="#B9A9E8"/></svg>'
    return ('<div class="fcards">'
            f'<div class="fcard pass"><div class="flab">Pasportun</div><div class="frow">{person}<b>Azerbaijan</b></div></div>'
            '<div class="fcard"><div class="flab">Qeydiyyat kartı</div><div class="fkey">Country:</div><b>Turkey</b></div>'
            '</div>')

def keyboard():
    rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm']
    r1 = ''.join(f'<span class="k">{c}</span>' for c in rows[0])
    r2 = ''.join(f'<span class="k">{c}</span>' for c in rows[1])
    r3 = '<span class="k w15 g">⇧</span>' + ''.join(f'<span class="k">{c}</span>' for c in rows[2]) + '<span class="k w15 g">⌫</span>'
    r4 = '<span class="k w2 g">123</span><span class="k">,</span><span class="k w5">space</span><span class="k">.</span><span class="k w2 g">⏎</span>'
    return f'<div class="kb"><div class="kr">{r1}</div><div class="kr in">{r2}</div><div class="kr">{r3}</div><div class="kr">{r4}</div></div>'

# ---------- CSS (from docs/previews/ekranlar/claude-sohbeti-sen-baslat-maket.html + theme.ts; min font 13px) ----------
CSS = '''
body{margin:0;background:#E9EAF2;font-family:Nunito,sans-serif;color:#1C1A2E}
h1{font:900 26px Nunito;margin:24px 24px 4px;color:#0F172A}
p.n{margin:0 24px 6px;color:#475569;font:600 15px/21px Nunito;max-width:1180px}
h2{font:800 18px Nunito;margin:18px 24px 2px;color:#0F172A}
.row{display:flex;gap:26px;padding:10px 24px 18px;flex-wrap:wrap;align-items:flex-start}
figure{margin:0;width:360px}
figcaption{margin:0 4px 10px;min-height:74px}
figcaption b{display:block;font:800 15px/20px Nunito;color:#0F172A}
figcaption span{display:block;font:600 13px/18px Nunito;color:#475569;margin-top:2px}
.phone{position:relative;width:360px;height:640px;background:#F6F7FB;border-radius:28px;overflow:hidden;display:flex;flex-direction:column;padding:0 16px 12px;box-sizing:border-box;box-shadow:0 8px 30px rgba(91,75,154,.18)}
.phone>*{flex:none}
.hdr{display:flex;align-items:center;gap:10px;padding:8px 0 2px}
.round{width:44px;height:44px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.track{flex:1;height:10px;border-radius:5px;background:#E5E7EB;overflow:hidden}.fill{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#F97316,#EA580C)}
.dots{width:36px;height:44px;display:flex;align-items:center;justify-content:center}
.chipRow{display:flex;justify-content:space-between;align-items:center;height:44px}
.kind{display:flex;gap:6px;align-items:center;background:#EDE9FE;color:#5B21B6;border-radius:999px;padding:0 12px;height:28px;font:800 14px Nunito;letter-spacing:.6px}
.kind.rev{}
.hit{height:44px;display:flex;align-items:center}
.helpc{display:flex;gap:6px;align-items:center;background:#EDE9FE;color:#5B21B6;border-radius:999px;padding:0 14px 0 11px;height:36px;font:800 15px Nunito}
.ttl1{font:900 24px/30px Nunito;color:#0F172A;letter-spacing:-.3px}.ttl1 span{color:#7C3AED}
.scard{display:flex;gap:10px;align-items:flex-start;background:#fff;border-radius:18px;border:1.5px solid #DDD6FE;padding:8px 13px;margin-top:6px}
.sicon{width:32px;height:32px;border-radius:10px;background:#F3F0FB;display:flex;align-items:center;justify-content:center;flex:none}
.stext{font:600 15px/21px Nunito;color:#475569}.sask{font:800 15px/21px Nunito;color:#1C1A2E}
.scene{margin-top:8px;height:96px;border-radius:18px;overflow:hidden;border:1px solid #EEF0F5}.scene svg{display:block}
.say{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #E2E4EC;border-radius:22px;padding:7px 9px 7px 9px;box-shadow:0 3px 10px rgba(91,75,154,.08);margin-top:8px}
.say .tx{flex:1;min-width:0}.say .nm{font:700 13px/16px Nunito;color:#6B6F82}.say .en{font:800 20px/25px Nunito;color:#1C1A2E}
.say.sm .en{font-size:18px;line-height:23px}
.av{display:inline-flex;align-items:flex-end;justify-content:center;border-radius:50%;border:2px solid;box-sizing:border-box;overflow:hidden;flex:none;background:#FFF1DA}
.pb{width:44px;height:44px;border-radius:22px;background:#5B21B6;display:flex;align-items:center;justify-content:center;flex:none}
.spill{min-width:58px;height:40px;padding:0 10px;border-radius:999px;background:#EDE9FE;color:#5B21B6;font:800 18px Nunito;display:flex;align-items:center;justify-content:center;flex:none}
.tb{width:44px;height:44px;border-radius:22px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.vl{width:1px;height:28px;background:#E2E4EC;flex:none}
.me{align-self:flex-end;max-width:84%;color:#fff;border-radius:18px 18px 6px 18px;padding:8px 14px;font:700 17px/23px Nunito;margin-top:10px}
.me .tag{display:block;font:800 13px/17px Nunito;opacity:.9}
.me.g{background:#0F6E2A}.me.o{background:#EA580C}.me.r{background:#B42318}.me.v{background:#5B21B6}
.me.r.x{text-decoration:line-through;text-decoration-thickness:1.5px}
.wait{align-self:flex-end;border:1.5px dashed #8E63E8;background:#F5F3FF;border-radius:18px 18px 6px 18px;padding:7px 14px;color:#6B45C8;font:700 15px Nunito;margin-top:8px}
.rx{display:flex;gap:8px;align-items:flex-end;margin-top:8px}
.rxb{display:flex;gap:10px;align-items:center;min-height:44px;box-sizing:border-box;background:#fff;border-radius:18px 18px 18px 6px;padding:0 16px 0 8px;font:800 18px Nunito;box-shadow:0 3px 10px rgba(91,75,154,.10)}
.pi{width:28px;height:28px;border-radius:14px;background:#EDE9FE;display:flex;align-items:center;justify-content:center}
.micw{display:flex;flex-direction:column;align-items:center;margin-top:24px}
.orb{width:84px;height:84px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#C4B5FD,#7C3AED 45%,#5B21B6 70%),#5B21B6;display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 10px rgba(196,181,253,.32),0 0 0 21px rgba(196,181,253,.15)}
.orb.on{box-shadow:0 0 0 14px rgba(196,181,253,.55),0 0 0 28px rgba(196,181,253,.25)}
.mt{font:800 18px Nunito;color:#0F172A;margin-top:24px}.ms{font:600 14px Nunito;color:#6B6F82;margin-top:1px}
.sp{flex:1 1 auto!important}
.links{display:flex;justify-content:space-between;align-items:center}
.ghost{display:flex;gap:6px;align-items:center;min-height:44px;padding:0 4px;font:700 15px Nunito;color:#6B6F82}.ghost.p{color:#5B21B6}
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:8px 20px 14px;display:flex;flex-direction:column;gap:11px;box-shadow:0 -6px 22px rgba(91,75,154,.16)}
.handle{width:40px;height:5px;border-radius:3px;background:#E2E4EC;align-self:center}
.trow{display:flex;align-items:center;gap:10px}.badge{width:34px;height:34px;border-radius:17px;display:flex;align-items:center;justify-content:center;flex:none}
.pt{font:800 22px Nunito;color:#0F172A;flex:1}.flag{width:32px;height:32px;display:flex;align-items:center;justify-content:center}
.short{font:600 16px/22px Nunito;color:#1C1A2E}
.lab{font:800 13px Nunito;color:#6B6F82;letter-spacing:.6px}
.mint{background:#ECFDF3;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:8px}.mint .lab{color:#0F6E2A}
.chipS{display:inline-flex;gap:8px;align-items:center;background:#fff;border:1px solid #E2E4EC;border-radius:999px;padding:0 14px 0 6px;min-height:44px;box-sizing:border-box;font:800 16px Nunito;color:#1C1A2E;align-self:flex-start}
.chipS i{width:30px;height:30px;border-radius:15px;background:#EDE9FE;display:inline-flex;align-items:center;justify-content:center}
.chipS .sl{display:inline-flex;align-items:center;justify-content:center;width:32px;height:32px;border-radius:16px;background:#F5F3FF;margin-left:2px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.main{min-height:54px;border-radius:999px;display:flex;align-items:center;justify-content:center;gap:8px;color:#fff;font:800 19px Nunito;background:linear-gradient(135deg,#F97316,#EA580C);box-shadow:0 6px 14px rgba(234,88,12,.28)}
.main.green{background:linear-gradient(135deg,#16A34A,#15803D);box-shadow:0 6px 14px rgba(22,163,74,.28)}
.main.red{background:linear-gradient(135deg,#EF4444,#DC2626);box-shadow:0 6px 14px rgba(220,38,38,.28)}
.main.off{background:#E5E4F0;color:#9A94B3;box-shadow:none}
.caps{display:flex;gap:8px}.cap{flex:1;display:flex;gap:6px;align-items:center;justify-content:center;border-radius:999px;min-height:44px;padding:0 10px;font:800 14px Nunito;white-space:nowrap}
.cap.soft{background:#EDE9FE;color:#5B21B6}.cap.neu{background:#F1F2F6;color:#334155}.cap.fit{flex:none;padding:0 18px}
.chk{background:#F7F6FC;border-radius:16px;padding:2px 12px}
.chk div{display:flex;gap:10px;align-items:center;padding:9px 0;font:700 15px Nunito;color:#475569}.chk div+div{border-top:1px solid #EEF0F5}.chk .o{color:#A84A08}
.todo{width:16px;height:16px;border-radius:8px;border:2.4px solid #EA580C;box-sizing:border-box;flex:none}
.diff{background:#F7F6FC;border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px}
.mine{font:700 17px/24px Nunito;color:#1C1A2E}
.gapw{display:inline-block;border:1.5px dashed #6D28D9;background:#F5F3FF;color:#5B21B6;border-radius:8px;padding:0 6px;font:800 15px/20px Nunito;margin:0 2px}
.nbox{background:#F7F6FC;border-radius:16px;padding:10px 12px;display:flex;gap:12px;align-items:center}
.nbox p{margin:0;font:600 15px/21px Nunito;color:#334155}.nbox b{font-weight:800;color:#1C1A2E}
.thumb{width:64px;height:52px;border-radius:12px;overflow:hidden;flex:none;border:1px solid #EEF0F5}
.said{display:inline-flex;align-items:center;gap:8px;font:700 15px Nunito;color:#475569}.said b{font:800 16px Nunito;color:#1C1A2E;background:#fff;border:1px solid #E2E4EC;border-radius:999px;padding:4px 12px}
.lrow{display:flex;align-items:center;gap:10px;padding:6px 0}.lrow+.lrow{border-top:1px solid #EEF0F5}
.lrow .lt{flex:1;min-width:0}.lrow .lt small{display:block;font:800 13px Nunito;color:#6B6F82;letter-spacing:.4px}.lrow .lt b{font:800 16px Nunito;color:#1C1A2E}
.wv{display:inline-flex;gap:3px;align-items:center;height:28px}.wv i{display:block;width:3px;border-radius:2px}
.small{font:600 14px/19px Nunito;color:#6B6F82}
.dim{position:absolute;inset:0;background:rgba(28,26,46,.38)}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:8px 20px 14px;display:flex;flex-direction:column;gap:10px}
.sh{display:flex;align-items:center;gap:8px;font:800 19px Nunito;color:#0F172A}
.steps{margin-left:auto;display:flex;gap:5px}.steps i{width:22px;height:6px;border-radius:3px;background:#E5E7EB;display:block}.steps i.on{background:#5B21B6}
.xbtn{width:40px;height:44px;display:flex;align-items:center;justify-content:flex-end}
.hint{font:800 17px/23px Nunito;color:#1C1A2E}.done{font:600 15px/21px Nunito;color:#6B6F82}
.opt2{display:flex;gap:12px;align-items:center;border:1.5px solid #DDD6FE;border-radius:16px;padding:9px 14px;min-height:44px;box-sizing:border-box}
.opt2 b{display:block;font:800 16px Nunito;color:#1C1A2E}.opt2 small{display:block;font:600 13px Nunito;color:#6B6F82}
.oi{width:36px;height:36px;border-radius:18px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.tagc{margin-left:auto;font:800 13px Nunito;color:#A84A08;background:#FFE3C7;border-radius:999px;padding:3px 9px;white-space:nowrap}
.recp{align-self:center;display:inline-flex;gap:10px;align-items:center;background:#fff;border-radius:999px;padding:6px 16px;font:800 15px Nunito;color:#1C1A2E;box-shadow:0 3px 10px rgba(91,75,154,.10);margin-top:30px}
.rdot{width:10px;height:10px;border-radius:5px;background:#7C3AED;box-shadow:0 0 0 4px rgba(124,58,237,.2)}
.heard{background:#fff;border-radius:22px;border:1.5px solid #DDD6FE;padding:12px 14px;display:flex;flex-direction:column;gap:8px;margin-top:14px;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.live{align-self:flex-start;background:#F5F3FF;border:1.5px solid #6D28D9;border-radius:18px 18px 6px 18px;padding:7px 14px;color:#4C1D95;font:800 18px Nunito}
.field{border:1.5px solid #5B21B6;border-radius:16px;background:#fff;padding:0 14px;min-height:50px;display:flex;align-items:center;font:700 17px Nunito;color:#1C1A2E;margin-top:8px}
.caret{display:inline-block;width:2px;height:22px;background:#5B21B6;margin-left:2px}
.fnote{font:600 13px/18px Nunito;color:#6B6F82;margin-top:6px;text-align:center}
.comp{display:flex;gap:8px;align-items:center;margin-top:12px}.comp .field{flex:1;margin:0}
.backmic{width:50px;height:50px;border-radius:25px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.flabel{display:flex;justify-content:space-between;align-items:center;margin-top:10px}
.wlab{font:800 13px Nunito;color:#6B45C8;letter-spacing:.5px}
.kbopen{padding-bottom:218px}
.kb{position:absolute;left:0;right:0;bottom:0;height:206px;background:#D5D8E0;padding:9px 4px 8px;box-sizing:border-box;display:flex;flex-direction:column;gap:8px}
.kr{display:flex;gap:5px;justify-content:center}.kr.in{padding:0 16px}
.k{flex:1;height:40px;border-radius:6px;background:#fff;display:flex;align-items:center;justify-content:center;font:600 18px Nunito;color:#1C1A2E;box-shadow:0 1px 0 #9CA0AE}
.k.g{background:#B9BDC8;font-size:15px}.k.w15{flex:1.5}.k.w2{flex:2}.k.w5{flex:5;font-size:15px;color:#6B6F82}
.fcards{display:flex;gap:8px;margin-top:8px}
.fcard{flex:1;background:#fff;border:1px solid #E2E4EC;border-radius:16px;padding:9px 12px;box-shadow:0 3px 10px rgba(91,75,154,.06)}
.fcard.pass{background:#F5F3FF;border-color:#DDD6FE}
.flab{font:800 13px Nunito;color:#6B6F82;margin-bottom:6px}.frow{display:flex;gap:8px;align-items:center}
.fcard b{font:800 17px Nunito;color:#1C1A2E}.fkey{font:600 13px Nunito;color:#6B6F82}
'''

# ---------- frames ----------
SIT_LINE = 'İlora sənə yenə tort təklif edir.'
SIT_ASK = 'Daha istəmirsən. Nəzakətlə cavab ver və səbəbini de.'

def top_main(pct=72, scene=True, sitcard=True):
    h = hdr(pct) + chiprow('DƏRS 6 · DANIŞ') + title('Cavab', 'ver')
    if sitcard: h += sit(SIT_LINE, SIT_ASK)
    if scene: h += scene_cake()
    h += say('G', 'İlora', 'More cake?')
    return h

frames = []
def F(key, cap, line, body, cls=''):
    frames.append((key, cap, line, body, cls))

# A
F('S1-A', 'S1 · A — Başlanğıc', 'Cavab ver (u6d6_c11, B6 D6). İlora soruşur; doyduğun yalnız şəkildədir: boş boşqab, əl qarında. Mətndə “doymaq” sözü yoxdur.',
  top_main() + mic() + links())

# B — Kömək 1
B_sheet = ('<div class="dim"></div><div class="sheet"><div class="handle"></div>'
           f'<div class="sh">{icon("bulb", 20)} Kömək<span class="steps"><i class="on"></i><i></i></span><span class="xbtn">{icon("close", 20, "#A3A8B8")}</span></div>'
           '<div class="lab">İPUCU</div>'
           '<div class="hint">İki hissə de: əvvəl nəzakətlə imtina et, sonra səbəbini. Səbəb şəkildədir: boşqab və əl.</div>'
           f'<div class="opt2"><span class="oi">{icon("speaker", 20)}</span><div><b>Nümunəni göstər</b><small>Cümlə və səsi</small></div><span class="tagc">Köməklə</span></div>'
           '<div class="main">Danışmağa qayıt</div></div>')
F('S1-B', 'S1 · B — Kömək 1: İpucu', 'Zolaqda 2 xətt: “İlk söz” pilləsi yoxdur, çünki ilk söz No (bəli/xeyr). İpucu cavabın ingiliscə sözünü vermir və “Köməklə” saymır.',
  top_main() + mic() + links() + B_sheet)

# B2 — Kömək 2
B2_sheet = ('<div class="dim"></div><div class="sheet"><div class="handle"></div>'
            f'<div class="sh">{icon("bulb", 20)} Kömək<span class="steps"><i class="on"></i><i class="on"></i></span><span class="xbtn">{icon("close", 20, "#A3A8B8")}</span></div>'
            '<div class="lab">İPUCU</div><div class="done">İki hissə de: əvvəl nəzakətlə imtina et, sonra səbəbini.</div>'
            '<div class="lab">NÜMUNƏ</div>' + chipS("No, thanks. I'm full.", slow=True) +
            '<div class="small">Bu cavab “Köməklə” qeyd olunacaq.</div>'
            '<div class="main">Danışmağa qayıt</div></div>')
F('S1-B2', 'S1 · B2 — Kömək 2: Nümunə və səs', 'Nümunə ▶ və sürət düyməsi ilə açılır. Bundan sonra düz cavab “Köməklə” yazılır (help 4). Açılan pillələr bağlanıb açılanda qalır.',
  top_main() + mic() + links() + B2_sheet)

# C — recording live
F('S1-C', 'S1 · C — Danışır (canlı)', 'Barmaq mikrofondadır: halqalar böyüyür, səs dalğası canlı tərpənir, vaxt sayılır. Alt linklər gizlənir; buraxanda göndərilir.',
  top_main() + f'<div class="micw" style="margin-top:28px"><div class="orb on">{icon("mic", 36, "#fff", 2.2)}</div></div>'
  + f'<div class="recp"><span class="rdot"></span>{wave(22, 1.2, "#8E63E8", 24)}<span>0:02</span></div><div class="sp"></div>')

# C2 — heard, confirm (proxy path)
F('S1-C2', 'S1 · C2 — Belə eşitdik (bulud tanıması olanda)', 'Tanınan mətn göstərilir, təsdiqsiz qiymət yoxdur. “Məni səhv eşitdi” heç nə yazmır, yenidən danışdırır. Expo Go-da bu addım yoxdur (→ H).',
  top_main() + '<div class="heard"><div class="lab">BELƏ EŞİTDİK</div><div class="live">No, thanks. I\'m full.</div></div>'
  + '<div class="sp"></div><div class="main">Bəli, bunu dedim</div>'
  + f'<div class="links" style="justify-content:center;margin-top:4px"><span class="ghost p">{icon("retry", 17)}Məni səhv eşitdi · Yenidən danış</span></div>')

# D — correct, partner reacts
D_body = ('<div class="short">Nəzakətlə imtina etdin və səbəbini dedin.</div>'
          '<div class="mint"><div class="lab">TƏLƏFFÜZÜ DİNLƏ</div>' + chipS("No, thanks. I'm full.") + '</div>')
F('S1-D', 'S1 · D — Düz: İlora reaksiya verir', 'Cavab yaşıl balonda. İlora öz səsi ilə “OK!” deyir (mövcud səs; indiki strangerF əvəzinə). Panel reaksiya bitəndən sonra açılır.',
  top_main(80, scene=False, sitcard=False) + me("No, thanks. I'm full.", 'g') + react('G', 'OK!') + panel('correct', 'Əla!', D_body, 'Davam et', 'green'))

# E — Bir hissə qaldı
E_body = ('<div class="chk"><div>' + icon('check', 16, '#10B981', 2.8) + 'Nəzakətlə imtina etdin.</div>'
          '<div class="o"><span class="todo"></span>İndi səbəbini də de.</div></div>'
          '<div class="caps"><span class="cap neu fit">Davam et</span></div>')
F('S1-E', 'S1 · E — Bir hissə qaldı! (məşq, yazılmır)', 'Yalnız “No, thanks.” — narıncı, səhv deyil, nəticə yazılmır. Əsas düymə “Yenidən danış”: yalnız səbəbi demək bəs edir. İlora reaksiya vermir.',
  top_main(72, scene=False, sitcard=False) + me('No, thanks.', 'o') + panel('partial', 'Bir hissə qaldı!', E_body, 'Yenidən danış'))

# E2 — say only the missing part
F('S1-E2', 'S1 · E2 — Yalnız çatışan hissəni de', '“No, thanks.” saxlanılıb (✓). Öyrənən yalnız səbəbi deyir, iki hissə birlikdə yoxlanır → D. “Davam et” natamamı yazır (kind missing).',
  top_main(72, scene=True, sitcard=False)
  + f'<div class="me o" style="display:flex;gap:8px;align-items:center">{icon("check", 16, "#fff", 2.8)}No, thanks.</div>'
  + '<div class="wait">+ səbəb</div>'
  + mic('Yalnız səbəbi de', None) + links('write', 'cont'))

# F — language error (be)
F_body = ('<div class="short">am lazımdır: I’m full.</div>'
          '<div class="diff"><div class="lab">SƏNİN CAVABIN</div><div class="mine">No, thanks. I <span class="gapw">am</span> full.</div></div>'
          f'<div class="caps"><span class="cap soft">{icon("sparkle", 17)}Mənə başa sal</span><span class="cap neu">Davam et</span></div>')
F('S1-F', 'S1 · F — Dil səhvi: “I full.” (kind be)', 'Bu tapşırıqda am hədəfdir, ona görə qismən deyil: ilk cəhd Səhv yazılır. Panel istiqamət verir, nümunə yalnız ikinci səhvdən sonra. İlora reaksiya vermir.',
  top_main(72, scene=False, sitcard=False) + me('No, thanks. I full.', 'r') + panel('wrong', 'Bir daha baxaq', F_body, 'Yenidən cəhd et', 'red'))

# G — situation mismatch
thumb = ('<span class="thumb"><svg viewBox="200 0 128 96" width="64" height="48" preserveAspectRatio="xMidYMid slice" style="display:block;width:64px;height:52px">'
         '<rect x="200" width="128" height="96" fill="#FDE4CC"/>' + you_badge() + table() + empty_plate() + '</svg></span>')
G_body = (f'<div class="nbox">{thumb}<p>İngiliscən aydındır. Amma şəklə bax: <b>boşqab boşdur, əlin qarnındadır.</b> Daha istəmirsən.</p></div>'
          f'<div class="caps"><span class="cap soft">{icon("sparkle", 17)}Mənə başa sal</span><span class="cap neu">Davam et</span></div>')
F('S1-G', 'S1 · G — Situasiyaya uyğun deyil: “Yes, please.”', 'İngiliscə düzdür, amma şəklə ziddir. Balon üstündən xətt çəkilmir, izah neytral boz kartdadır. Balda səhvlə eynidir (kind situation).',
  top_main(72, scene=False, sitcard=False) + me('Yes, please.', 'r') + panel('wrong', 'Vəziyyətə diqqət', G_body, 'Yenidən cəhd et', 'red'))

# H — unverified, listen to yourself
H_body = ('<div class="short">Səsin bu telefonda yoxlanmadı. Özünü nümunə ilə müqayisə et.</div>'
          '<div class="diff" style="gap:0;padding:4px 12px">'
          f'<div class="lrow"><span class="pb">{icon("play", 20, "#fff")}</span><div class="lt"><small>SƏNİN SƏSİN</small>{wave(24, 2.0, "#8E63E8", 22)}</div><span class="small">0:03</span></div>'
          f'<div class="lrow"><span class="pb">{icon("play", 20, "#fff")}</span><div class="lt"><small>NÜMUNƏ</small><b>No, thanks. I\'m full.</b></div><span class="spill">1x</span></div>'
          '</div>'
          f'<div class="caps"><span class="cap soft">{icon("retry", 17)}Yenidən danış</span><span class="cap soft">{icon("edit", 17)}Yazaraq yoxlat</span></div>')
F('S1-H', 'S1 · H — Yoxlanmadı: Özünü dinlə', 'Səs tanınmadı (Expo Go-da həmişə belədir). Dil səhvi deyil, heç nə yazılmır. Öz yazın və nümunə yan-yana; Sürət düyməsi (1x → 0.75x → 0.5x → 1.25x) pulsuzdur.',
  top_main(72, scene=False, sitcard=False) + me(f'<span style="display:flex;gap:8px;align-items:center">{icon("mic", 16, "#fff")}{wave(14, .4, "#fff", 16)}</span>', 'v')
  + panel('neutral', 'Yoxlanmadı', H_body, 'Yoxlanmadı ilə davam et'))

# I — written answer, keyboard open
F('S1-I', 'S1 · I — Yazaraq cavab ver (klaviatura açıq)', 'Eyni qiymətləndirmə, eyni Kömək. Səhnə gizlənir, ekran sürüşmür. Nəticə yazı kimi qeyd olunur, danışığa təsir etmir.',
  hdr(72) + chiprow('DƏRS 6 · DANIŞ') + sit(SIT_LINE, SIT_ASK) + say('G', 'İlora', 'More cake?')
  + f'<div class="comp"><div class="field">No, thanks. I\'m full.<span class="caret"></span></div><span class="backmic" title="Danışığa qayıt">{icon("mic", 22)}</span></div>'
  + '<div class="fnote">Yazılı cavab yazı kimi sayılır, danışıq kimi yox.</div>'
  + '<div class="sp"></div><div class="main">Yoxla</div>' + keyboard(), 'kbopen')

# J — review
F('S1-J', 'S1 · J — Review: başqa adam, başqa yer', 'Gündəlik təkrar: Lamir dil kafesində şorba təklif edir (“More soup?” Lamirin səsi ilə var). Doyduğun yenə şəkildədir. Əvvəlki tapşırığa istinad yoxdur.',
  hdr(40) + chiprow('TƏKRAR · DANIŞ', rev=True) + title('Cavab', 'ver')
  + sit('Lamir sənə yenə şorba təklif edir.', 'Daha istəmirsən. Nəzakətlə cavab ver və səbəbini de.')
  + scene_soup() + say('B', 'Lamir', 'More soup?') + mic() + links())

# L — different correct answer, different reaction
L_body = ('<div class="short">Tortu təriflədin, nəzakətlə imtina etdin.</div>'
          '<div class="mint"><div class="lab">TƏLƏFFÜZÜ DİNLƏ</div><div class="chips">' + chipS("It's delicious!") + chipS("No, thanks. I'm full.") + '</div></div>')
F('S1-L', 'S1 · L — Başqa düz cavab, başqa reaksiya', '“It’s delicious! No, thanks. I’m full.” → İlora: “Oh, thanks!” (mövcud səs). D-də sadə imtinaya “OK!” deyirdi. Hər ikisi “Əla!”.',
  top_main(80, scene=False, sitcard=False) + me("It's delicious! No, thanks. I'm full.", 'g') + react('G', 'Oh, thanks!')
  + panel('correct', 'Əla!', L_body, 'Davam et', 'green'))

main_frames = list(frames); frames.clear()

# ---------- other modes ----------
F('S1-M-basla', 'S1 · Sən başla (B6 D5, kafe)', 'Tərəf-müqabil susur, söhbəti öyrənən açır. Qəbul: “Excuse me! Water, please.” və ya “Excuse me! Can I have water, please?” Reaksiya: “Sure!” (strangerF, mövcud).',
  hdr(55) + chiprow('DƏRS 5 · DANIŞ') + title('Sən', 'başla')
  + sit('Dil kafesindəsən. Kafe işçisi yanından keçir.', 'Onu çağır və su istə.')
  + scene_waiter()
  + '<div class="wait" style="margin-top:12px">Söhbəti sən başla</div>' + mic() + links())

F('S1-M-otur', 'S1 · Ötür (B3 D5, he/she)', 'Qadın “Hi! I’m from Georgia.” deyir, Lamir “Where’s she from?” soruşur. Düz: “She’s from Georgia.” I’m from / He’s → kind pronoun. Review-da kişi danışır (he).',
  hdr(60) + chiprow('DƏRS 5 · DANIŞ') + title('Ötür')
  + sit('Qatardasan. Yanındakı qadın danışır.', 'Lamir eşitmədi. Ona ingiliscə çatdır.')
  + say('S', 'Qatardakı qadın', "Hi! I'm from Georgia.", slow=False, small=True)
  + say('B', 'Lamir', "Where's she from?", slow=False, small=True)
  + mic() + links())

F('S1-M-duzelt', 'S1 · Düzəlt (B3 D4, kartda səhv fakt)', 'Kartdakı səhv neytral rəngdədir, qırmızı deyil: öyrənən özü tapır. İki hissə: “No, I’m not.” + “I’m from Azerbaijan.” Yalnız inkar → Bir hissə qaldı; “Yes, I am.” → situasiya.',
  hdr(64) + chiprow('DƏRS 4 · DANIŞ') + title('Düzəlt')
  + sit('Hosteldəsən. İşçi kartını doldurub.', 'Kartı pasportunla yoxla və cavab ver.')
  + cards_fix() + say('S', 'Hostel işçisi', 'Are you from Turkey?', slow=False, small=True)
  + mic() + links())

F('S1-M-novbe', 'S1 · Növbə sənindir (B6 D4)', 'Tessa öz cümləsini deyir (“I’m hungry.”), sənin şəklin başqadır: boş stəkan. Düz: “I’m thirsty.” Tessanı təkrarlamaq → situasiya. Reaksiya: “Me too!” (Tessa, mövcud).',
  hdr(58) + chiprow('DƏRS 4 · DANIŞ') + title('Növbə', 'sənindir')
  + sit('Günortadır. Tessa öz halını deyir.', 'İndi növbə sənindir: şəklə bax və de.')
  + scene_turns() + say('F', 'Tessa', "I'm hungry.") + mic() + links())

mode_frames = list(frames)

def fig(f):
    key, cap, line, body, cls = f
    return f'<figure><figcaption><b>{cap}</b><span>{line}</span></figcaption><div class="phone {cls}" data-frame="{key}">{body}</div></figure>'

html = ('<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
        '<title>BilTalk V2 — S1 Danış (maketlər)</title>'
        '<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet">'
        f'<style>{CSS}</style></head><body>'
        '<h1>S1 — Danış · V2 maketləri</h1>'
        '<p class="n">Əsas rejim “Cavab ver” (u6d6_c11, B6 D6) A–L vəziyyətlərində, sonra 4 əlavə rejim. Hər kadr 360×640, sürüşmə yoxdur; bütün ingilis sətirləri həmin bölmədə öyrədilib və səsi artıq yazılıb.</p>'
        '<h2>Cavab ver — u6d6_c11 “More cake?”</h2><div class="row">' + ''.join(fig(f) for f in main_frames) + '</div>'
        '<h2>Digər rejimlər</h2><div class="row">' + ''.join(fig(f) for f in mode_frames) + '</div>'
        '</body></html>')
open(OUT, 'w', encoding='utf-8').write(html)
print('wrote', OUT, len(main_frames) + len(mode_frames), 'frames')
