# Generates /tmp/claude-0/s/003599019786/scratchpad/v2/mock/L1.html (BilTalk L1 — Dinlə və et mockups).
import sys, math, html

OUT = sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/s/003599019786/scratchpad/v2/mock/L1.html'

CSS = r"""
body{margin:0;background:#E9EAF2;font-family:Nunito,sans-serif;color:#1C1A2E}
h1{font:800 22px Nunito;margin:24px 24px 4px}
p.n{margin:0 24px 6px;color:#475569;font:600 14px/20px Nunito;max-width:1150px}
.grid{display:flex;flex-wrap:wrap;gap:30px 22px;padding:14px 24px 36px;align-items:flex-start}
figure{margin:0;width:360px}
.cap{margin-bottom:8px;min-height:56px}
.cap b{display:block;font:800 15px Nunito;color:#1C1A2E;margin-bottom:2px}
.cap span{display:block;font:600 13px/18px Nunito;color:#475569}
.phone{position:relative;width:360px;height:640px;background:#F6F7FB;border-radius:28px;overflow:hidden;box-shadow:0 8px 30px rgba(91,75,154,.18)}
.sb{height:24px;display:flex;align-items:center;justify-content:space-between;padding:0 22px;font:800 13px Nunito;color:#1C1A2E}
.sb i{display:flex;gap:5px;align-items:center;font-style:normal}
.scr{height:640px;display:flex;flex-direction:column;padding:0 16px;box-sizing:border-box}
.nav{position:absolute;left:0;right:0;bottom:0;height:48px;display:flex;align-items:center;justify-content:space-around;padding:0 64px;background:#F6F7FB}
.nav.w{background:#fff}
.hdr{height:52px;flex:none;display:flex;align-items:center;gap:12px}
.round{width:44px;height:44px;border-radius:22px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(91,75,154,.08);flex:none}
.track{flex:1;height:10px;border-radius:5px;background:#E5E7EB;overflow:hidden}
.fill{height:100%;background:linear-gradient(90deg,#F97316,#EA580C);border-radius:5px}
.menu{width:32px;height:44px;display:flex;align-items:center;justify-content:center;flex:none}
.chipRow{height:44px;flex:none;display:flex;align-items:center;justify-content:space-between}
.chipRow.lo{height:34px}
.kind{display:flex;gap:6px;align-items:center;background:#EDE9FE;border-radius:999px;padding:5px 12px;color:#5B21B6;font:800 13px Nunito;letter-spacing:.5px;white-space:nowrap}
.helpc{display:flex;gap:6px;align-items:center;height:44px;box-sizing:border-box;background:#EDE9FE;color:#5B21B6;border-radius:999px;padding:0 16px 0 13px;font:800 15px Nunito}
.focus{display:flex;align-items:center;height:30px;padding:0 10px;border-radius:999px;background:#fff;border:1.5px solid #CBCFDC;font:800 13px Nunito;color:#334155}
.sit{flex:none;display:flex;gap:8px;align-items:flex-start;background:#fff;border:1.5px solid #DDD6FE;border-radius:18px;padding:8px 10px;margin-top:4px}
.sicon{width:30px;height:30px;border-radius:9px;background:#F3F0FB;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
.st{font:600 15px/20px Nunito;color:#475569}.sa{font:800 15px/20px Nunito;color:#1C1A2E}
.info{flex:none;display:flex;gap:8px;align-items:center;margin-top:2px;background:#F5F3FF;border-radius:12px;padding:5px 10px;font:700 13px/18px Nunito;color:#5B21B6}
.info b{font-weight:900}
.au{flex:none;margin-top:8px;background:#fff;border:1px solid #EEF0F5;border-radius:22px;padding:6px 8px;box-shadow:0 3px 10px rgba(91,75,154,.08);display:flex;flex-direction:column;gap:4px}
.arow{display:flex;align-items:center;gap:8px;height:48px}
.av{width:42px;height:42px;border-radius:21px;border:2px solid;box-sizing:border-box;overflow:hidden;flex:none;background:#FFF1DA;position:relative}
.av svg{display:block;width:100%;height:100%}
.av.talk{box-shadow:0 0 0 3px rgba(196,181,253,.55)}
.who{display:flex;flex-direction:column;min-width:0}
.nm{font:800 16px/20px Nunito;color:#1C1A2E;white-space:nowrap}
.sub{font:600 13px/17px Nunito;color:#6B6F82;white-space:nowrap;display:flex;align-items:center;gap:4px}
.wv{flex:1;height:26px;min-width:24px}
.wv svg{display:block;width:100%;height:100%}
.spd{height:44px;min-width:52px;padding:0 8px;box-sizing:border-box;border-radius:999px;background:#EDE9FE;color:#5B21B6;font:800 15px Nunito;display:flex;align-items:center;justify-content:center;flex:none}
.ply{width:48px;height:48px;border-radius:24px;background:#5B21B6;display:flex;align-items:center;justify-content:center;flex:none;box-shadow:0 3px 10px rgba(91,33,182,.25)}
.ply.off{background:#E5E4F0;box-shadow:none}
.tr{align-self:flex-start;display:flex;gap:7px;align-items:center;background:#F5F3FF;border:1px solid #DDD6FE;border-radius:10px;padding:4px 10px 4px 6px;font:800 16px Nunito;color:#1C1A2E;margin:0 0 3px 50px}
.tr .pb{width:24px;height:24px;border-radius:12px;background:#5B21B6;display:flex;align-items:center;justify-content:center}
.anote{font:600 13px/17px Nunito;color:#475569;margin:0 0 3px 50px}
.scene{flex:none;margin:8px auto 0;border-radius:18px;overflow:hidden;border:1px solid #E2E4EC;position:relative;background:#FFF8EE}
.scene svg{display:block;width:100%;height:100%}
.bub{position:absolute;display:flex;gap:6px;align-items:center}
.bub .bt{background:#fff;border-radius:14px 14px 14px 4px;padding:5px 10px 5px 6px;font:800 15px Nunito;color:#1C1A2E;box-shadow:0 3px 10px rgba(91,75,154,.16);display:flex;gap:6px;align-items:center}
.bub .bt i{width:22px;height:22px;border-radius:11px;background:#EDE9FE;display:flex;align-items:center;justify-content:center}
.bub .av{width:30px;height:30px;border-radius:15px}
.under{flex:none;text-align:center;font:700 14px Nunito;color:#5B21B6;margin-top:6px}
.sp{flex:1}
.ghost{flex:none;align-self:center;display:flex;gap:6px;align-items:center;height:44px;padding:0 16px;font:700 15px Nunito;color:#6B6F82}
.main{flex:none;height:52px;border-radius:999px;display:flex;align-items:center;justify-content:center;color:#fff;font:700 19px Nunito;background:linear-gradient(135deg,#F97316,#EA580C);box-shadow:0 6px 14px rgba(234,88,12,.28);margin-bottom:8px}
.main.off{background:#E5E4F0;color:#9A94B3;box-shadow:none}
.main.green{background:linear-gradient(135deg,#16A34A,#15803D);box-shadow:0 6px 14px rgba(22,163,74,.25)}
.main.red{background:linear-gradient(135deg,#EF4444,#DC2626);box-shadow:0 6px 14px rgba(220,38,38,.25)}
.panel{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:6px 20px 12px;display:flex;flex-direction:column;gap:8px;box-shadow:0 -6px 20px rgba(15,23,42,.12)}
.panel .main{margin:0}
.handle{width:40px;height:5px;border-radius:3px;background:#D9DCE5;align-self:center;margin-top:2px}
.trow{display:flex;align-items:center;gap:10px;height:38px}
.badge{width:34px;height:34px;border-radius:17px;display:flex;align-items:center;justify-content:center;flex:none}
.ttl{font:800 22px Nunito;color:#0F172A;white-space:nowrap}
.flag{margin-left:auto;width:40px;height:40px;display:flex;align-items:center;justify-content:center}
.short{font:600 16px/22px Nunito;color:#475569}
.short b{color:#1C1A2E;font-weight:800}
.pnote{font:600 13px/18px Nunito;color:#6B6F82;margin-top:-4px}
.brow{display:flex;gap:10px}.brow .main{flex:1.45}
.pill{flex:1;height:52px;border-radius:999px;background:#F1F2F6;color:#334155;font:800 16px Nunito;display:flex;align-items:center;justify-content:center;gap:6px}
.dim{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(15,23,42,.25)}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px 14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 -6px 20px rgba(15,23,42,.12)}
.shead{display:flex;align-items:center;gap:10px}
.sic{width:40px;height:40px;border-radius:20px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.stt{font:800 24px Nunito;color:#1C1A2E}
.strip{margin-left:auto;display:flex;gap:5px}.strip i{width:22px;height:6px;border-radius:3px;background:#E5E7EB;display:block}.strip i.on{background:#5B21B6}
.x{width:36px;height:36px;border-radius:18px;background:#F1F5F9;display:flex;align-items:center;justify-content:center;flex:none}
.hint{font:800 16px/22px Nunito;color:#1C1A2E}
.hnext{min-height:52px;border:2px solid #5B21B6;background:#F7F5FF;border-radius:16px;display:flex;align-items:center;gap:10px;padding:0 16px;font:700 17px Nunito;color:#0F172A;box-sizing:border-box}
.hnext small{margin-left:auto;font:800 13px Nunito;color:#5B21B6;background:#EDE9FE;border-radius:999px;padding:3px 9px}
.sopt{min-height:52px;border:1.5px solid #CBCFDC;background:#F2EAFE;border-radius:16px;display:flex;align-items:center;gap:12px;padding:0 16px;font:700 17px Nunito;color:#1C1A2E;box-sizing:border-box}
.onote{font:600 13px Nunito;color:#5B21B6;text-align:center;margin-top:-6px}
.small{font:600 13px/18px Nunito;color:#6B6F82}
.disp{flex:none;margin-top:8px;border-radius:18px;border:2px solid #5B21B6;background:#fff;padding:5px 16px 6px;display:flex;flex-direction:column;gap:0;box-shadow:0 0 0 4px rgba(124,58,237,.12)}
.disp .l{font:700 13px Nunito;color:#6B45C8}
.disp .v{font:800 28px/34px Nunito;letter-spacing:2px;color:#1C1A2E;display:flex;align-items:center}
.disp .v .ph{color:#C9C5DA;letter-spacing:2px}
.caret{display:inline-block;width:2px;height:28px;background:#5B21B6;margin:0 2px}
.keys{flex:none;align-self:center;width:264px;display:flex;flex-wrap:wrap;justify-content:space-between;row-gap:6px;margin-top:8px}
.key{width:80px;height:44px;border-radius:22px;background:#fff;border:1.5px solid #E2E4EC;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:800 24px Nunito;color:#1C1A2E}
.key.er{background:#EDE9FE;border-color:#EDE9FE}
.key.sp0{background:none;border:none}
.key.pr{background:#EDE9FE;border-color:#C4B5FD}
.trayw{flex:none;margin-top:8px}
.lab{font:800 13px Nunito;color:#6B6F82;letter-spacing:.6px;margin:0 0 4px 2px}
.tray{height:70px;border-radius:20px;background:linear-gradient(180deg,#E8CBA2,#D9B486);border:2px solid #B08560;box-sizing:border-box;display:flex;align-items:center;gap:10px;padding:0 12px;box-shadow:inset 0 -4px 0 rgba(176,133,96,.35)}
.slot{width:56px;height:52px;border-radius:14px;background:rgba(255,255,255,.65);display:flex;align-items:center;justify-content:center;position:relative}
.slot.empty{background:transparent;border:2px dashed rgba(255,255,255,.9);box-sizing:border-box}
.slot .rm{position:absolute;right:-6px;top:-6px;width:20px;height:20px;border-radius:10px;background:#fff;border:1.5px solid #CBCFDC;display:flex;align-items:center;justify-content:center}
.items{flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:10px}
.item{height:66px;background:#fff;border:2px solid #E7E5F4;border-radius:16px;box-shadow:0 3px 0 #E7E5F4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;font:800 13px Nunito;color:#1C1A2E;box-sizing:border-box}
.item svg{display:block}
.item.taken{background:#F6F7FB;border:2px dashed #D9D6EA;box-shadow:none;color:#9A94B3}
.item.taken svg{opacity:.28}
.lift{flex:none;margin:8px auto 0;width:300px;border-radius:20px;background:linear-gradient(160deg,#F1F5F9,#CBD5E1);border:1.5px solid #B8C2D0;box-sizing:border-box;padding:8px 16px;display:flex;align-items:center;gap:14px;box-shadow:inset 0 1px 0 #fff}
.ldisp{width:62px;height:86px;border-radius:12px;background:#1C1A2E;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;flex:none}
.ldisp b{font:900 30px Nunito;color:#FB923C;line-height:32px}
.lbtns{flex:1;display:grid;grid-template-columns:repeat(3,46px);justify-content:space-between;row-gap:10px}
.lb{width:46px;height:46px;border-radius:23px;background:radial-gradient(circle at 40% 35%,#FFFFFF,#E2E8F0);border:2px solid #94A3B8;box-sizing:border-box;display:flex;align-items:center;justify-content:center;font:800 21px Nunito;color:#334155;box-shadow:0 2px 0 #94A3B8}
.lb.bad{border:3px solid #DC2626;background:#FEF2F2;color:#B42318;box-shadow:0 0 0 4px rgba(220,38,38,.15)}
.origin{flex:none;display:flex;align-items:center;gap:10px;margin-top:8px;height:48px}
.oslot{width:64px;height:48px;border:2px dashed #C4B5FD;border-radius:14px;box-sizing:border-box;display:flex;align-items:center;justify-content:center;background:#FBFAFF}
.otext{font:700 14px Nunito;color:#6B6F82}
"""

PURPLE = '#5B21B6'
OUTL = '#3A2E55'
WOOD, WOOD_D = '#C9A27A', '#B08560'

# ---------- icons ----------
def ic_back():
    return '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" stroke="#1C1A2E" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_dots():
    return '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="5" cy="12" r="2" fill="#6B6F82"/><circle cx="12" cy="12" r="2" fill="#6B6F82"/><circle cx="19" cy="12" r="2" fill="#6B6F82"/></svg>'
def ic_bulb(c=PURPLE, s=16):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>'
def ic_play(c='#fff', s=20, dx=2):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}" style="margin-left:{dx}px"><path d="M8 5.5v13l11-6.5z" fill="{c}" stroke="{c}" stroke-width="1.5" stroke-linejoin="round"/></svg>'
def ic_pause(s=20):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><rect x="6.5" y="5" width="4" height="14" rx="1.5" fill="#fff"/><rect x="13.5" y="5" width="4" height="14" rx="1.5" fill="#fff"/></svg>'
def ic_muted(c='#6B6F82', s=16):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M4 9h4l5-4v14l-5-4H4z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="{c}" stroke-width="2" stroke-linecap="round"/></svg>'
def ic_check(s=20):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_bang(s=22):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M12 6v8M12 18v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'
def ic_flag():
    return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 21V4M5 4h11l-2 4 2 4H5" stroke="#A3A8B8" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>'
def ic_doc(c=PURPLE, s=18):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M7 3h7l4 4v14H7z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M10 11h5M10 15h5" stroke="{c}" stroke-width="2" stroke-linecap="round"/></svg>'
def ic_x():
    return '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 6l12 12M18 6L6 18" stroke="#475569" stroke-width="2.4" stroke-linecap="round"/></svg>'
def ic_retry(c='#334155', s=16):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" stroke="{c}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_lift():
    return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 10l4-4 4 4M8 14l4 4 4-4" stroke="#5B21B6" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def statusbar():
    sig = '<svg viewBox="0 0 18 12" width="17" height="12"><rect x="0" y="8" width="3" height="4" rx="1" fill="#1C1A2E"/><rect x="5" y="5" width="3" height="7" rx="1" fill="#1C1A2E"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="#1C1A2E"/><rect x="15" y="0" width="3" height="12" rx="1" fill="#1C1A2E"/></svg>'
    wifi = '<svg viewBox="0 0 16 12" width="16" height="12"><path d="M1 4.2a10 10 0 0114 0M3.5 6.8a6.5 6.5 0 019 0M6 9.3a3 3 0 014 0" stroke="#1C1A2E" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>'
    bat = '<svg viewBox="0 0 26 12" width="24" height="12"><rect x=".8" y=".8" width="21" height="10.4" rx="3" stroke="#1C1A2E" stroke-width="1.4" fill="none"/><rect x="2.6" y="2.6" width="14" height="6.8" rx="1.6" fill="#1C1A2E"/><rect x="23" y="4" width="2" height="4" rx="1" fill="#1C1A2E"/></svg>'
    return f'<div class="sb"><span>9:41</span><i>{sig}{wifi}{bat}</i></div>'

def navbar(white=False):
    c = '#8A8FA3'
    back = f'<svg viewBox="0 0 24 24" width="20" height="20"><path d="M16 5v14L6 12z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>'
    home = f'<svg viewBox="0 0 24 24" width="20" height="20"><circle cx="12" cy="12" r="7.5" stroke="{c}" stroke-width="2" fill="none"/></svg>'
    rec = f'<svg viewBox="0 0 24 24" width="20" height="20"><rect x="5.5" y="5.5" width="13" height="13" rx="2" stroke="{c}" stroke-width="2" fill="none"/></svg>'
    return f'<div class="nav{" w" if white else ""}">{back}{home}{rec}</div>'

def header(progress):
    return f'<div class="hdr"><span class="round">{ic_back()}</span><span class="track"><div class="fill" style="width:{progress}%"></div></span><span class="menu">{ic_dots()}</span></div>'

def chiprow(label, help=True, extra=''):
    kind = f'<div class="kind">{ic_play(PURPLE, 14, 0)}<span>{label}</span></div>'
    right = f'<div class="helpc">{ic_bulb()}Kömək</div>' if help else extra
    return f'<div class="chipRow{"" if help else " lo"}">{kind}{right}</div>'

def situation(lines):
    body = ''.join(f'<div class="{"sa" if i == len(lines) - 1 else "st"}">{t}</div>' for i, t in enumerate(lines))
    return f'<div class="sit"><span class="sicon">{ic_doc()}</span><div>{body}</div></div>'

# ---------- avatars (simple vector busts, no photos) ----------
RING = {'B': '#F27A12', 'G': PURPLE, 'F': '#14B8A6', 'S': '#EDE9FE'}
def avatar(who, talk=False, cls='av'):
    if who == 'B':  # Lamir
        art = ('<rect width="40" height="40" fill="#FFF1DA"/><path d="M5 41c1-9 7-13 15-13s14 4 15 13z" fill="#3B82F6"/>'
               '<rect x="17" y="22" width="6" height="7" rx="2" fill="#E8B48A"/><circle cx="20" cy="17" r="8.2" fill="#F2C9A0"/>'
               '<path d="M11.6 16.5c-.4-6 3.6-9.6 8.6-9.6 5.2 0 8.8 3.4 8.2 9-1.6-2.6-4.6-3.9-8.4-3.9-3.7 0-6.8 1.4-8.4 4.5z" fill="#3F2A1E"/>'
               '<circle cx="17" cy="18" r="1" fill="#3F2A1E"/><circle cx="23" cy="18" r="1" fill="#3F2A1E"/><path d="M17.6 21.4c1.4 1 3.4 1 4.8 0" stroke="#B7653F" stroke-width="1.2" fill="none" stroke-linecap="round"/>')
    elif who == 'G':  # İlora
        art = ('<rect width="40" height="40" fill="#FFF1DA"/><path d="M10.5 18c0-8 4-12 9.5-12s9.5 4 9.5 12v12h-19z" fill="#2B1B14"/>'
               '<path d="M5 41c1-9 7-13 15-13s14 4 15 13z" fill="#EC4899"/><rect x="17" y="22" width="6" height="7" rx="2" fill="#E8B48A"/>'
               '<circle cx="20" cy="17" r="7.8" fill="#F5D0B0"/><path d="M12 15.5c1-5 4.2-7.4 8.4-7.4 4 0 6.8 2.4 7.6 6.6-3-.2-6.8-1.6-9-4-1.4 2.6-3.8 4.2-7 4.8z" fill="#2B1B14"/>'
               '<circle cx="17.2" cy="18" r="1" fill="#2B1B14"/><circle cx="22.8" cy="18" r="1" fill="#2B1B14"/><path d="M17.8 21.3c1.3.9 3.1.9 4.4 0" stroke="#C0604A" stroke-width="1.2" fill="none" stroke-linecap="round"/>')
    else:  # unnamed stranger: neutral person mark (as in Avatar for strangers)
        art = ('<rect width="40" height="40" fill="#EDE9FE"/><circle cx="20" cy="17" r="7.5" fill="#B9A9E8"/>'
               '<path d="M6 41c1-9 6.5-13.5 14-13.5S33 32 34 41z" fill="#B9A9E8"/>')
    ring = RING.get(who, '#EDE9FE')
    return f'<span class="{cls}{" talk" if talk else ""}" style="border-color:{ring}"><svg viewBox="0 0 40 40">{art}</svg></span>'

# ---------- glow line ----------
def glow(active=True, uid='g'):
    if not active:
        return '<svg viewBox="0 0 100 26" preserveAspectRatio="none"><path d="M2 13H98" stroke="#D6D1E6" stroke-width="1.6" stroke-linecap="round"/></svg>'
    w, h, t, reach, phase = 100.0, 26.0, 1.9, 10.5, .7
    up, lo = [], []
    n = 44
    for i in range(n + 1):
        u = i / n; x = u * w
        env = math.exp(-((u - .5) / .21) ** 2)
        wob = .62 + .38 * math.sin(t * 2.2 + u * 8 + phase) * math.cos(t * 1.3 - u * 5)
        top = .6 + reach * env * wob
        bot = .6 + reach * env * (.62 + .38 * math.sin(t * 1.7 - u * 7 + phase * 1.6))
        up.append(f'{x:.1f},{h / 2 - top:.2f}'); lo.insert(0, f'{x:.1f},{h / 2 + bot:.2f}')
    d = 'M' + ' L'.join(up) + ' L' + ' L'.join(lo) + ' Z'
    return (f'<svg viewBox="0 0 100 26" preserveAspectRatio="none"><defs><linearGradient id="{uid}" x1="0" x2="1">'
            f'<stop offset="0" stop-color="#C4B5FD"/><stop offset=".35" stop-color="#7C3AED"/><stop offset=".7" stop-color="#F97316"/><stop offset="1" stop-color="#FDBA74"/></linearGradient></defs>'
            f'<path d="{d}" fill="rgba(196,181,253,.35)" transform="translate(0 0) scale(1 1)" stroke="rgba(196,181,253,.45)" stroke-width="2.5"/>'
            f'<path d="{d}" fill="url(#{uid})"/></svg>')

def audio(who, name, sub, playing=True, rate='1x', transcript=None, failed=False, note=None, uid='g'):
    if failed:
        subh = f'<span class="sub">{ic_muted("#6B6F82", 14)}Səs açılmadı</span>'
        ctrl = f'<span class="ply off">{ic_play("#9A94B3", 20)}</span>'
        wave = f'<span class="wv">{glow(False)}</span>'
        row = f'<div class="arow">{avatar(who).replace('<span class="av"', '<span style="opacity:.5" class="av"', 1)}<span class="who"><span class="nm">{name}</span>{subh}</span>{wave}{ctrl}</div>'
    else:
        subh = f'<span class="sub">{sub}</span>'
        ctrl = f'<span class="spd">{rate}</span><span class="ply">{ic_pause(20) if playing else ic_play("#fff", 20)}</span>'
        wave = f'<span class="wv">{glow(playing, uid)}</span>'
        row = f'<div class="arow">{avatar(who, talk=playing)}<span class="who"><span class="nm">{name}</span>{subh}</span>{wave}{ctrl}</div>'
    tr = f'<div class="tr"><span class="pb">{ic_play("#fff", 12, 1)}</span>{transcript}</div>' if transcript else ''
    nt = f'<div class="anote">{note}</div>' if note else ''
    return f'<div class="au">{row}{tr}{nt}</div>'

# ---------- scenes ----------
PLACES = {  # name: (pin, ring, at)
    'ot': ((84, 58), (84, 76, 44, 14), (84, 88)),      # on the table
    'oc': ((232, 72), (222, 97, 36, 11), (220, 106)),  # on the chair
    'ut': ((84, 140), (84, 134, 40, 24), (84, 163)),   # under the table
    'uc': ((220, 150), (220, 142, 30, 22), (220, 163)),# under the chair
}
ORDER = ['ot', 'oc', 'ut', 'uc']

def room(cafe=False):
    if cafe:
        wall, floor = '#EAF4F1', '#D8E6E1'
        decor = ('<rect x="20" y="12" width="74" height="44" rx="6" fill="#DCEEFB" stroke="#3A2E55" stroke-width="1.4"/>'
                 '<path d="M57 12v44M20 34h74" stroke="#3A2E55" stroke-width="1.2"/>'
                 '<path d="M150 0v18" stroke="#3A2E55" stroke-width="1.2"/><path d="M138 30c0-8 5-12 12-12s12 4 12 12z" fill="#FCD34D" stroke="#3A2E55" stroke-width="1.4"/>'
                 '<rect x="266" y="120" width="22" height="46" rx="4" fill="#F8FAFC" stroke="#3A2E55" stroke-width="1.4"/><path d="M269 128h16M269 136h16" stroke="#CBD5E1" stroke-width="1.4"/>')
    else:
        wall, floor = '#FFF8EE', '#EFE3D3'
        decor = ('<rect x="22" y="14" width="40" height="30" rx="3" fill="#FDE7C8" stroke="#3A2E55" stroke-width="1.4"/><path d="M26 40l10-10 8 7 6-5 8 8" stroke="#E7A35A" stroke-width="1.6" fill="none" stroke-linejoin="round"/>'
                 '<circle cx="150" cy="30" r="12" fill="#fff" stroke="#3A2E55" stroke-width="1.4"/><path d="M150 23v7l5 3" stroke="#3A2E55" stroke-width="1.4" fill="none" stroke-linecap="round"/>'
                 '<path d="M270 166l3-22h16l3 22z" fill="#E07A5F" stroke="#3A2E55" stroke-width="1.4" stroke-linejoin="round"/>'
                 '<path d="M281 144c-8-8-12-18-6-24 4 6 6 14 6 24zM281 144c6-10 14-14 18-10-4 6-10 9-18 10zM281 144c-2-12 0-22 6-26 2 8 0 18-6 26z" fill="#4CAF7A" stroke="#2F7A52" stroke-width="1"/>')
    return (f'<rect width="300" height="194" fill="{wall}"/><rect y="166" width="300" height="28" fill="{floor}"/>{decor}'
            f'<rect x="24" y="88" width="120" height="9" rx="3" fill="{WOOD}" stroke="{OUTL}" stroke-width="1.4"/>'
            f'<rect x="32" y="97" width="7" height="69" fill="{WOOD_D}" stroke="{OUTL}"/><rect x="129" y="97" width="7" height="69" fill="{WOOD_D}" stroke="{OUTL}"/>'
            f'<rect x="180" y="44" width="8" height="66" rx="2" fill="{WOOD}" stroke="{OUTL}"/><rect x="180" y="106" width="80" height="8" rx="3" fill="{WOOD}" stroke="{OUTL}" stroke-width="1.4"/>'
            f'<rect x="182" y="114" width="7" height="52" fill="{WOOD_D}" stroke="{OUTL}"/><rect x="251" y="114" width="7" height="52" fill="{WOOD_D}" stroke="{OUTL}"/>')

def bag(at, k=.72, op=1):
    x, y = at
    return (f'<g transform="translate({x - 22 * k:.1f} {y - 42 * k:.1f}) scale({k})" opacity="{op}"><path d="M0 14h44l4 28h-52z" fill="#D9485F" stroke="{OUTL}" stroke-width="2"/>'
            f'<path d="M11 14c0-11 22-11 22 0" fill="none" stroke="{OUTL}" stroke-width="3"/><path d="M4 22h36" stroke="#B83248" stroke-width="2"/></g>')

def key(at, k=1, op=1):
    x, y = at
    return (f'<g transform="translate({x} {y}) scale({k})" opacity="{op}"><circle cx="-9" cy="-5" r="5.5" fill="#F4C430" stroke="{OUTL}" stroke-width="1.6"/><circle cx="-9" cy="-5" r="2" fill="#FFF8EE"/>'
            f'<path d="M-3.5 -5h15v4M6 -5v3" stroke="{OUTL}" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M-3.5 -5h15" stroke="#F4C430" stroke-width="1"/></g>')

def phone_item(x, y, rot=0, k=1, op=1):
    return (f'<g transform="translate({x} {y}) rotate({rot}) scale({k})" opacity="{op}"><rect x="-10" y="-18" width="20" height="34" rx="4" fill="#1F2937" stroke="{OUTL}" stroke-width="1.4"/>'
            f'<rect x="-7.5" y="-14" width="15" height="25" rx="2" fill="#93C5FD"/><circle cx="0" cy="13.5" r="1.3" fill="#94A3B8"/></g>')

def spot(n, pin, state='idle'):
    x, y = pin
    if state == 'badge':
        return (f'<circle cx="{x}" cy="{y}" r="13" fill="{PURPLE}" stroke="#fff" stroke-width="2.5"/>'
                f'<text x="{x}" y="{y + 5}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="14" fill="#fff">{n}</text>')
    if state == 'sel':
        fill, stroke, tc = PURPLE, PURPLE, '#fff'
    elif state == 'gone':
        return f'<circle cx="{x}" cy="{y}" r="15" fill="rgba(255,255,255,.55)" stroke="#CBCFDC" stroke-width="1.5" stroke-dasharray="3 3"/>'
    else:
        fill, stroke, tc = '#fff', PURPLE, PURPLE
    glowc = f'<circle cx="{x}" cy="{y}" r="24" fill="rgba(91,33,182,.18)"/>' if state == 'sel' else ''
    return (f'{glowc}<circle cx="{x}" cy="{y}" r="18.5" fill="{fill}" stroke="{stroke}" stroke-width="2.4"/>'
            f'<text x="{x}" y="{y + 6.5}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="18" fill="{tc}">{n}</text>')

def ring(place, color, dash=False, w=3):
    cx, cy, rx, ry = PLACES[place][1]
    da = ' stroke-dasharray="6 5"' if dash else ''
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="none" stroke="{color}" stroke-width="{w}"{da}/>'

def scene(width, inner, overlay='', cafe=False):
    h = round(width * 194 / 300)
    return f'<div class="scene" style="width:{width}px;height:{h}px"><svg viewBox="0 0 300 194">{room(cafe)}{inner}</svg>{overlay}</div>'

def spots_all(states=None):
    states = states or {}
    return ''.join(spot(i + 1, PLACES[p][0], states.get(p, 'idle')) for i, p in enumerate(ORDER))

# ---------- result panel ----------
def panel(tone, title, short=None, note=None, main=None, pill=None):
    col = {'correct': '#22C55E', 'wrong': '#EF4444', 'neutral': '#9A94B3', 'partial': '#EA580C'}[tone]
    icon = ic_check() if tone == 'correct' else ic_bang()
    s = f'<div class="short">{short}</div>' if short else ''
    n = f'<div class="pnote">{note}</div>' if note else ''
    mcls = {'correct': 'main green', 'wrong': 'main red'}.get(tone, 'main')
    btn = f'<div class="{mcls}">{main}</div>'
    if pill:
        btn = f'<div class="brow"><div class="pill">{pill}</div>{btn}</div>'
    return (f'<div class="panel"><div class="handle"></div><div class="trow"><span class="badge" style="background:{col}">{icon}</span>'
            f'<span class="ttl">{title}</span><span class="flag">{ic_flag()}</span></div>{s}{n}{btn}</div>')

def ghost():
    return f'<div class="ghost">{ic_muted("#6B6F82", 18)}İndi dinləyə bilmirəm</div>'

def phone(fid, body, overlay='', nav_white=False):
    return f'<div class="phone" data-frame="{fid}"><div class="scr">{body}</div>{overlay}</div>'

def fig(fid, title, line, body, overlay='', nav_white=False):
    return (f'<figure><div class="cap"><b>{title}</b><span>{line}</span></div>{phone(fid, body, overlay, nav_white)}</figure>')

# ---------- content ----------
SIT = ['İlora çantasını axtarır. Lamir onu görüb.', 'Dinlə və çantanın yerinə toxun.']
CHIP = 'DƏRS 3 · DİNLƏMƏ'
TR = 'It&#39;s under the chair.'
frames = []

# A — start: audio plays once automatically, transcript hidden, 4 numbered places.
frames.append(fig('L1-A', 'L1 · A — Başlanğıc',
    'u5d3_c08: səs bir dəfə özü çalınır, mətn gizlidir. Otaqda 4 yer var; çanta hələ yoxdur, Yoxla bağlıdır.',
    header(38) + chiprow(CHIP) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=True, uid='gA')
    + scene(300, spots_all()) + '<div class="sp"></div>' + ghost() + '<div class="main off">Yoxla</div>'))

# B — Kömək sheet: hint (step 1, free), next step "Hədəfləri azalt", step 3 "Mətni göstər".
sheet_b = ('<div class="dim"></div><div class="sheet"><div class="handle" style="background:#E2E8F0"></div>'
           f'<div class="shead"><span class="sic">{ic_bulb(PURPLE, 20)}</span><span class="stt">Kömək</span><span class="strip"><i class="on"></i><i></i><i></i></span><span class="x">{ic_x()}</span></div>'
           '<div class="hint">Lamirin cümləsində iki söz vacibdir: harada (üstündə və ya altında) və nəyin (masa və ya stul).</div>'
           '<div class="hnext">Hədəfləri azalt<small>4 → 2</small></div>'
           '<div class="small" style="margin-top:-4px">Bu addımdan sonra cavab “Köməklə” qeyd olunur.</div>'
           f'<div class="sopt">{ic_doc("#1C1A2E", 22)}Mətni göstər</div><div class="onote">Dinləmə yoxlanmamış qalacaq.</div>'
           f'<div class="small" style="display:flex;gap:6px;align-items:center">{ic_play(PURPLE, 14, 0)} Səsi yenidən dinləmək pulsuzdur.</div></div>')
frames.append(fig('L1-B', 'L1 · B — Kömək (pillə 1 açıq)',
    'İpucu cavabı vermir və nəticəni dəyişmir. Növbəti pillə “Hədəfləri azalt”, sonra “Mətni göstər”.',
    header(38) + chiprow(CHIP) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, uid='gB')
    + scene(300, spots_all()) + '<div class="sp"></div>' + ghost() + '<div class="main off">Yoxla</div>', sheet_b, nav_white=True))

# B2 — after "Hədəfləri azalt": the right place + the first wrong one in data order stay.
frames.append(fig('L1-B2', 'L1 · B — Hədəfləri azalt (4 → 2)',
    'Düz yer və data sırasında ilk yanlış yer qalır, digər ikisi sönür. Nəticə “Köməklə” olacaq.',
    header(38) + chiprow(CHIP) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, uid='gB2')
    + scene(300, spot(1, PLACES['ot'][0]) + spot(2, PLACES['oc'][0], 'gone') + spot(3, PLACES['ut'][0], 'gone') + spot(4, PLACES['uc'][0]))
    + '<div class="under">İki yer qaldı · Köməklə</div><div class="sp"></div>' + ghost() + '<div class="main off">Yoxla</div>'))

# C — active: replay at 0.75x is free; tapped 4 → the bag is put there.
frames.append(fig('L1-C', 'L1 · C — Aktiv: yerə toxundu',
    '0.75x ilə yenidən dinləyir (pulsuz). 4-ə toxunub, çanta ora qoyulub. Yoxla açıldı (narıncı).',
    header(38) + chiprow(CHIP) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:03', playing=True, rate='0.75x', uid='gC')
    + scene(300, ring('uc', PURPLE) + bag(PLACES['uc'][2], op=.95) + spot(1, PLACES['ot'][0]) + spot(2, PLACES['oc'][0]) + spot(3, PLACES['ut'][0]) + spot(4, (248, 122), 'badge'))
    + '<div class="sp"></div>' + ghost() + '<div class="main">Yoxla</div>'))

# D — correct: transcript opens in the audio card, İlora reacts, then the panel.
bub = f'<div class="bub" style="left:10px;top:10px">{avatar("G", cls="av")}<span class="bt"><i>{ic_play(PURPLE, 11, 1)}</i>Oh, thanks!</span></div>'
frames.append(fig('L1-D', 'L1 · D — Düzgün (mətn indi açılır)',
    'Cavabdan sonra Lamirin cümləsi görünür (▶ ilə). İlora “Oh, thanks!” deyir, sonra panel açılır.',
    header(48) + chiprow(CHIP, help=False) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, transcript=TR, uid='gD')
    + scene(228, ring('uc', '#169A3A', w=3.5) + bag(PLACES['uc'][2]), overlay=bub),
    panel('correct', 'Əla!', short='<b>under the chair</b> — stulun altında.', main='Davam et'), nav_white=True))

# E — first wrong: recorded (hearing/meaning); direction only, transcript stays hidden; retry is practice.
frames.append(fig('L1-E', 'L1 · E — İlk səhv (qeyd olunur)',
    'Masanın altını seçdi. İlk cavab Səhv yazılır; panel cavabı demir, istiqamət verir. Mətn hələ gizlidir.',
    header(48) + chiprow(CHIP, help=False) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, uid='gE')
    + scene(250, ring('ut', '#DC2626', w=3.5) + bag(PLACES['ut'][2])),
    panel('wrong', 'Bir daha baxaq', short='Əşyaya qulaq as: <b>chair</b> — stul, <b>table</b> — masa.',
          main=f'{ic_retry("#fff", 18)}&nbsp;Yenidən dinlə', pill='Davam et'), nav_white=True))

# E2 — practice retry also wrong: neutral grey, nothing more recorded; transcript and right place shown.
frames.append(fig('L1-E2', 'L1 · E — Məşq səhvi (neytral)',
    'Təkrar cəhd yenə səhv: boz panel, heç nə yazılmır. İndi mətn açılır, düz yer qırıq xətlə göstərilir.',
    header(48) + chiprow(CHIP, help=False) + situation(SIT) + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, transcript=TR, uid='gE2')
    + scene(228, ring('ot', '#9AA0AE', w=3) + bag(PLACES['ot'][2], op=.45) + ring('uc', PURPLE, dash=True, w=3) + bag(PLACES['uc'][2])),
    panel('neutral', 'Doğru yer buradır', short='Çanta stulun altındadır: <b>under the chair</b>.', note='Bu, məşqdir. Nəticən dəyişmir.', main='Davam et'), nav_white=True))

# H — technical: the recording did not load. Transcript opens, no credit and no penalty.
frames.append(fig('L1-H', 'L1 · H — Texniki: səs açılmadı',
    'Səs yüklənmədi: bu öyrənənin səhvi deyil. Mətn açılır, tapşırıq məşq olur (bal da, səhv də yoxdur).',
    header(38) + chiprow(CHIP) + situation(SIT)
    + audio('B', 'Lamir', '', failed=True, transcript=TR, note='Bu dəfə mətnlə məşq et. Bal və səhv yazılmır.', uid='gH')
    + scene(268, ring('uc', PURPLE) + bag(PLACES['uc'][2], op=.95) + spot(1, PLACES['ot'][0]) + spot(2, PLACES['oc'][0]) + spot(3, PLACES['ut'][0]) + spot(4, (248, 122), 'badge'))
    + '<div class="sp"></div><div class="main">Yoxla</div>'))

frames.append(fig('L1-H2', 'L1 · H — Texniki: nəticə',
    'Mövcud mətn (lesson.result.technical). Boz nişan, yaşıl/qırmızı yoxdur; Yoxlanmadı kimi yazılır.',
    header(48) + chiprow(CHIP, help=False) + situation(SIT)
    + audio('B', 'Lamir', '', failed=True, transcript=TR, uid='gH2')
    + scene(212, ring('uc', PURPLE, w=3.5) + bag(PLACES['uc'][2])),
    panel('neutral', 'Cavab uyğundur', short='Bu hissə texniki səbəbdən mətnlə məşq edildi. Dinləmə yoxlanmadı.', main='Davam et'), nav_white=True))

# J — review version: another place (café), unnamed waitress, another item; existing review recording.
frames.append(fig('L1-J', 'L1 · J — Review versiyası',
    'Gündəlik təkrar: kafe, adsız ofisiant (strangerF, səsi var), açar. Ekran və rejim eyni, fakt başqa.',
    header(22) + chiprow('GÜNDƏLİK TƏKRAR') + situation(['Lamir kafedə açarını axtarır.', 'Dinlə və açarın yerinə toxun.'])
    + audio('S', 'Ofisiant', 'Üz-üzə · 0:02', playing=True, uid='gJ')
    + scene(300, spots_all(), cafe=True) + '<div class="sp"></div>' + ghost() + '<div class="main off">Yoxla</div>'))

# K — Qeyd et: phone keypad open (Unit 2, Dərs 2, u2d2_c08).
keys = ''.join(
    f'<span class="key{" er" if k == "del" else " sp0" if k == "" else " pr" if k == "4" else ""}">'
    + ('<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 6h11v12H9l-6-6z" stroke="#5B21B6" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M12 10l4 4M16 10l-4 4" stroke="#5B21B6" stroke-width="2" stroke-linecap="round"/></svg>' if k == 'del' else k)
    + '</span>' for k in ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'])
frames.append(fig('L1-K-qeyd', 'L1 · K — Qeyd et: rəqəm klaviaturası açıq',
    'u2d2_c08 (Bölmə 2, Dərs 2): yeni tanış nömrəsini deyir (strangerM, səsi var), öyrənən yığır. Situasiya və səs görünür.',
    header(56) + chiprow('DƏRS 2 · DİNLƏMƏ') + situation(['Kursda yeni tanış nömrəsini deyir.', 'Dinlə və nömrəni yığ.'])
    + audio('S', 'Yeni tanış', 'Üz-üzə · 0:04', playing=True, uid='gK')
    + '<div class="disp"><span class="l">Telefon nömrəsi</span><span class="v">055 281 4<span class="caret"></span><span class="ph">_ __</span></span></div>'
    + f'<div class="keys">{keys}</div><div class="sp"></div><div class="main">Yoxla</div>'))

# M — Hazırla: tray (Unit 6, Dərs 5 pool b6_d5_p4).
def food(kind):
    if kind == 'sandwich':
        a = ('<path d="M6 30L24 9l18 21z" fill="#F3D19C" stroke="#3A2E55" stroke-width="1.6" stroke-linejoin="round"/>'
             '<path d="M10 27h28" stroke="#4CAF7A" stroke-width="3" stroke-linecap="round"/><path d="M13 23.5h22" stroke="#E05A47" stroke-width="2.4" stroke-linecap="round"/>')
    elif kind == 'salad':
        a = ('<circle cx="17" cy="16" r="6" fill="#4CAF7A"/><circle cx="25" cy="13" r="6.5" fill="#6CC28E"/><circle cx="32" cy="17" r="5.5" fill="#4CAF7A"/><circle cx="23" cy="18" r="2.6" fill="#E05A47"/>'
             '<path d="M7 19h34a17 12 0 01-34 0z" fill="#fff" stroke="#3A2E55" stroke-width="1.6"/>')
    elif kind in ('tea', 'coffee'):
        liq = '#B7793F' if kind == 'tea' else '#5B3A29'
        extra = ('<path d="M34 12v-6" stroke="#94A3B8" stroke-width="1"/><rect x="31" y="3" width="6" height="5" rx="1" fill="#F4C430"/>' if kind == 'tea'
                 else '<path d="M18 4c0 3 3 3 3 6M26 4c0 3 3 3 3 6" stroke="#A3A8B8" stroke-width="2" fill="none" stroke-linecap="round"/>')
        a = (f'{extra}<path d="M9 13h26v9a10 10 0 01-10 10h-6a10 10 0 01-10-10z" fill="#fff" stroke="#3A2E55" stroke-width="1.6"/>'
             f'<path d="M11 16h22v6a8 8 0 01-8 8h-6a8 8 0 01-8-8z" fill="{liq}"/><path d="M35 15h3a4.5 4.5 0 010 9h-3" fill="none" stroke="#3A2E55" stroke-width="1.6"/>')
    elif kind == 'water':
        a = '<path d="M14 5h20l-3 28h-14z" fill="#F0F9FF" stroke="#3A2E55" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.6 13h16.8l-2.1 18.5h-12.6z" fill="#93C5FD"/>'
    else:  # juice
        a = '<path d="M14 5h20l-3 28h-14z" fill="#fff" stroke="#3A2E55" stroke-width="1.6" stroke-linejoin="round"/><path d="M15.6 11h16.8l-2.3 20.5h-12.2z" fill="#FB923C"/><path d="M28 2l-3 12" stroke="#E05A47" stroke-width="2" stroke-linecap="round"/>'
    return f'<svg viewBox="0 0 48 36" width="44" height="33">{a}</svg>'

items = [('sandwich', 'Sendviç', True), ('salad', 'Salat', False), ('tea', 'Çay', False), ('coffee', 'Qəhvə', False), ('water', 'Su', True), ('juice', 'Şirə', False)]
items_html = ''.join(f'<div class="item{" taken" if t else ""}">{food(k)}<span>{n}</span></div>' for k, n, t in items)
rm = f'<span class="rm"><svg viewBox="0 0 24 24" width="10" height="10"><path d="M6 6l12 12M18 6L6 18" stroke="#475569" stroke-width="3" stroke-linecap="round"/></svg></span>'
tray = (f'<div class="trayw"><div class="lab">SİNİ</div><div class="tray"><span class="slot">{food("sandwich")}{rm}</span><span class="slot">{food("water")}{rm}</span>'
        '<span class="slot empty"></span><span class="slot empty"></span></div></div>')
frames.append(fig('L1-M-hazirla', 'L1 · Hazırla — C (sini)',
    'Bölmə 6, Dərs 5 pool: qadın sifariş verir (strangerF, səsi var). Öyrənən eşitdiyini siniyə qoyur; × ilə geri götürür.',
    header(64) + chiprow('DƏRS 5 · DİNLƏMƏ') + situation(['Kafedə işləyirsən. Qadın sifariş verir.', 'Dinlə və sinini hazırla.'])
    + audio('S', 'Müştəri', 'Üz-üzə · 0:05', playing=False, uid='gM1')
    + tray + f'<div class="items">{items_html}</div><div class="sp"></div>' + ghost() + '<div class="main">Yoxla</div>'))

# M — Son qərar: the speaker changes her mind; the first-said button is on the panel (Unit 2, Dərs 1, u2d1a_c05).
lbtn = ''.join(f'<span class="lb{" bad" if n == "3" else ""}">{n}</span>' for n in ['3', '4', '5', '0', '1', '2'])
lift = (f'<div class="lift"><div class="ldisp"><svg viewBox="0 0 24 24" width="16" height="16"><path d="M7 14l5-5 5 5" stroke="#FB923C" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg><b>3</b></div>'
        f'<div class="lbtns">{lbtn}</div></div>')
frames.append(fig('L1-M-son', 'L1 · Son qərar — E (ilk deyilənə basdı)',
    'Qonaq “three” deyir, sonra “Sorry!” deyib fikrini dəyişir (yeni səs). 3 lövhədədir; ona basmaq Səhv (hearing) yazılır.',
    header(18) + chiprow('DƏRS 1 · DİNLƏMƏ', help=False)
    + f'<div class="info">{ic_bulb(PURPLE, 16)}<span><b>Yeni:</b> adam fikrini dəyişə bilər. Sona qədər dinlə.</span></div>'
    + situation(['Otel liftindəsən. Qadın mərtəbəni deyir.', 'Dinlə və düyməni bas.'])
    + audio('S', 'Qonaq', 'Üz-üzə · 0:04', playing=False, uid='gM2') + lift,
    panel('wrong', 'Bir daha baxaq', short='Son qərara diqqət: <b>Sorry!</b> sözündən sonra nə dedi?',
          main=f'{ic_retry("#fff", 18)}&nbsp;Yenidən dinlə', pill='Davam et'), nav_white=True))

# M — Fərqi eşit: on / under as an action — drag the phone to the place (Unit 5, Dərs 3b pool, "Bir az da məşq").
zones = ''.join(
    f'<ellipse cx="{PLACES[p][1][0]}" cy="{PLACES[p][1][1]}" rx="{PLACES[p][1][2] + 2}" ry="{PLACES[p][1][3] + 3}" fill="rgba(237,233,254,.55)" stroke="#A78BFA" stroke-width="1.8" stroke-dasharray="5 4"/>'
    for p in ['ot', 'ut', 'uc'])
hot = f'<ellipse cx="222" cy="97" rx="40" ry="15" fill="rgba(91,33,182,.14)" stroke="{PURPLE}" stroke-width="2.6"/>'
trail = '<path d="M150 192 C170 170 200 140 232 106" stroke="#C4B5FD" stroke-width="2.4" stroke-dasharray="2 6" fill="none" stroke-linecap="round"/>'
drag = (f'<ellipse cx="226" cy="100" rx="13" ry="3.5" fill="rgba(58,46,85,.25)"/>' + phone_item(232, 76, rot=-10, k=1.15)
        + '<g transform="translate(243 92)"><path d="M0 0c0-5 6-5 6 0v6c2-2 6-1 6 2v2c2-1 5 0 5 3v8c0 6-4 10-10 10h-1c-4 0-6-2-8-5l-6-9c-1-2 1-4 3-3l5 4z" fill="#FDE2C4" stroke="#3A2E55" stroke-width="1.4" stroke-linejoin="round"/></g>')
focus_tag = '<div class="focus" style="position:absolute;left:8px;top:8px">on / under</div>'
frames.append(fig('L1-M-ferq', 'L1 · Fərqi eşit — C (on / under hərəkətlə)',
    '“Bir az da məşq” (pool, fokus on/under): seçim siyahısı yoxdur, telefonu eşitdiyin yerə sürüşdürürsən. Lamir: “It’s on the chair.” (səsi var).',
    header(30) + chiprow('BİR AZ DA MƏŞQ') + situation(['İlora telefonunu axtarır, Lamir görüb.', 'Dinlə və telefonu ora sürüşdür.'])
    + audio('B', 'Lamir', 'Üz-üzə · 0:02', playing=False, uid='gM3')
    + scene(300, zones + hot + trail + drag, overlay=focus_tag)
    + f'<div class="origin"><span class="oslot"><svg viewBox="-14 -22 28 42" width="22" height="34" opacity=".3">{phone_item(0, 0)}</svg></span><span class="otext">Telefonu tut və yerə apar</span></div>'
    + '<div class="sp"></div><div class="main off">Yoxla</div>'))

page = f"""<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BilTalk — L1 Dinlə və et (maket)</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>
<h1>L1 — Dinlə və et · maket (pilot u5d3_c08, Bölmə 5 Dərs 3)</h1>
<p class="n">Eşidirsən, sonra hərəkət edirsən: variant siyahısı yoxdur, mətn yalnız cavabdan sonra açılır. Əsas rejim “Tap / yerləşdir” (A–J), üstəlik Qeyd et (K), Hazırla, Son qərar və Fərqi eşit rejimlərindən bir kadr. Bacarıq: dinləmə. 360×640, status və naviqasiya paneli daxil.</p>
<div class="grid">{''.join(frames)}</div></body></html>"""

open(OUT, 'w', encoding='utf-8').write(page)
print('written', OUT, len(page))
