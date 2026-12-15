import sys
# Generates /tmp/claude-0/s/003599019786/scratchpad/v2/mock/R1.html (BilTalk R1 — Oxu və et mockups).
# Visual language copied from the L1 mockup generator (l1gen/gen.py), which follows the app's theme.ts / parts.tsx.

OUT = sys.argv[1] if len(sys.argv)>1 else '/tmp/claude-0/s/003599019786/scratchpad/v2/mock/R1.html'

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
.kind{display:flex;gap:6px;align-items:center;background:#EDE9FE;border-radius:999px;padding:5px 12px;color:#5B21B6;font:800 13px Nunito;letter-spacing:.5px;white-space:nowrap}
.kind.rev{}
.helpc{display:flex;gap:6px;align-items:center;height:44px;box-sizing:border-box;background:#EDE9FE;color:#5B21B6;border-radius:999px;padding:0 16px 0 13px;font:800 15px Nunito}
.sit{flex:none;display:flex;gap:8px;align-items:flex-start;background:#fff;border:1.5px solid #DDD6FE;border-radius:18px;padding:8px 10px;margin-top:4px}
.sicon{width:30px;height:30px;border-radius:9px;background:#F3F0FB;display:flex;align-items:center;justify-content:center;flex:none;margin-top:1px}
.st{font:600 15px/20px Nunito;color:#475569}.sa{font:800 15px/20px Nunito;color:#1C1A2E}
.av{width:42px;height:42px;border-radius:21px;border:2px solid;box-sizing:border-box;overflow:hidden;flex:none;background:#FFF1DA;position:relative;display:block}
.av svg{display:block;width:100%;height:100%}
.sp{flex:1}
.under{flex:none;text-align:center;font:700 14px/18px Nunito;color:#5B21B6;margin-top:6px}
.under.grey{color:#6B6F82}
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
.caps{display:flex;gap:8px}
.capsl{flex:1;display:flex;gap:6px;align-items:center;justify-content:center;border-radius:999px;height:44px;padding:0 10px;font:800 14px Nunito;white-space:nowrap}
.capsl.soft{background:#EDE9FE;color:#5B21B6}.capsl.neu{background:#F8F7FC;border:1px solid #E6E3F0;color:#5B21B6;font-weight:600}
.dim{position:absolute;left:0;right:0;top:0;bottom:0;background:rgba(15,23,42,.25)}
.sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:28px 28px 0 0;padding:10px 20px 14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 -6px 20px rgba(15,23,42,.12)}
.shead{display:flex;align-items:center;gap:10px}
.sic{width:40px;height:40px;border-radius:20px;background:#EDE9FE;display:flex;align-items:center;justify-content:center;flex:none}
.stt{font:800 24px Nunito;color:#1C1A2E}
.strip{margin-left:auto;display:flex;gap:5px}.strip i{width:22px;height:6px;border-radius:3px;background:#E5E7EB;display:block}.strip i.on{background:#5B21B6}
.x{width:44px;height:44px;border-radius:22px;background:#F1F5F9;display:flex;align-items:center;justify-content:center;flex:none}
.hint{font:800 16px/22px Nunito;color:#1C1A2E}
.hnext{min-height:52px;border:2px solid #5B21B6;background:#F7F5FF;border-radius:16px;display:flex;align-items:center;gap:10px;padding:0 16px;font:700 17px Nunito;color:#0F172A;box-sizing:border-box}
.hnext small{margin-left:auto;font:800 13px Nunito;color:#5B21B6;background:#EDE9FE;border-radius:999px;padding:3px 9px}
.small{font:600 13px/18px Nunito;color:#6B6F82}
.srow{display:flex;gap:8px;align-items:flex-start;font:600 14px/19px Nunito;color:#475569}
.srow svg{flex:none;margin-top:1px}
/* reading notes (R1) */
.notes{flex:none;display:flex;flex-direction:column;gap:6px;margin-top:8px}
.note{display:flex;align-items:center;gap:9px;min-height:44px;box-sizing:border-box;background:#fff;border:1.5px solid #E2E4EC;border-radius:16px;padding:4px 9px 4px 7px;box-shadow:0 2px 0 #ECEAF4}
.note.sel{border:2px solid #5B21B6;background:#F7F5FF;box-shadow:0 0 0 4px rgba(124,58,237,.12)}
.note.ok{border:2px solid #86D19B;background:#F6FCF7;box-shadow:none}
.note.bad{border:2px solid #DC2626;background:#FEF6F6;box-shadow:none}
.na{position:relative;width:34px;height:34px;flex:none}
.na .av{width:34px;height:34px;border-radius:17px}
.num{position:absolute;right:-5px;bottom:-4px;width:20px;height:20px;border-radius:10px;background:#5B21B6;color:#fff;font:900 13px/16px Nunito;text-align:center;border:2px solid #fff;box-sizing:border-box}
.ntx{flex:1;min-width:0;font:800 15px/20px Nunito;color:#1C1A2E}
.tw{background:#EDE9FE;color:#5B21B6;border-radius:6px;padding:0 3px;box-shadow:0 0 0 2px #C4B5FD}
.ns{width:42px;height:32px;border-radius:10px;border:2px dashed #CBCFDC;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex:none;position:relative;font:900 15px Nunito;color:#B5B1C9;background:#FBFBFD}
.ns.on{border:1.5px solid #D9DCE5;background:#fff}
.ns.go{border-color:#8E63E8;color:#5B21B6;background:#fff}
.ns .mk{position:absolute;right:-8px;top:-8px;width:20px;height:20px;border-radius:10px;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
.map{flex:none;margin-top:8px;height:172px;border-radius:18px;border:3px solid #C9A27A;box-sizing:border-box;overflow:hidden;background:#CFE8F5;position:relative;box-shadow:0 3px 10px rgba(91,75,154,.08)}
.map svg{display:block;width:100%;height:100%}
.maptag{position:absolute;right:8px;top:7px;white-space:nowrap;display:flex;align-items:center;gap:5px;height:26px;padding:0 9px;border-radius:999px;background:rgba(255,255,255,.92);font:800 13px Nunito;color:#5B21B6}
/* chat (messenger look of ChatThread) */
.thread{flex:none;margin-top:8px;border-radius:22px;background:#F7F6FC;border:1px solid #EEF0F5;box-shadow:0 3px 10px rgba(91,75,154,.08);overflow:hidden}
.thead{display:flex;align-items:center;gap:10px;padding:0 12px;height:50px;background:#fff;border-bottom:1px solid #EDE9FE;box-sizing:border-box}
.thead .av{width:36px;height:36px;border-radius:18px}
.tname{font:800 16px/20px Nunito;color:#1C1A2E}
.tsub{font:600 13px/17px Nunito;color:#6B6F82}
.stack{display:flex;flex:none}.stack .av{width:32px;height:32px;border-radius:16px;margin-right:-10px;border-width:2px}
.tbody{display:flex;flex-direction:column;gap:6px;padding:8px 10px 10px}
.tbody.g{padding:8px 8px 10px}.tbody.g .inb{max-width:calc(100% - 34px);padding:5px 10px 6px}.tbody.g .av{width:28px;height:28px;border-radius:14px}
.thead.g{height:46px}
.today{align-self:center;background:#ECEAF4;border-radius:999px;padding:1px 12px;font:600 13px/18px Nunito;color:#6B6F82}
.inrow{display:flex;align-items:flex-end;gap:6px}
.inrow .av{width:30px;height:30px;border-radius:15px}
.inb{max-width:76%;padding:6px 11px 7px;border-radius:18px 18px 18px 6px;background:#fff;box-shadow:0 3px 10px rgba(91,75,154,.07);font:700 15px/20px Nunito;color:#1C1A2E;box-sizing:border-box;position:relative}
.inb i{display:block;font:800 13px/16px Nunito;font-style:normal}
.inb.sel{box-shadow:0 0 0 2.5px #5B21B6,0 0 0 7px rgba(124,58,237,.14);background:#F7F5FF}
.inb .pick{position:absolute;right:-9px;top:-9px;width:22px;height:22px;border-radius:11px;background:#5B21B6;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
.outrow{display:flex;justify-content:flex-end;align-items:flex-end;gap:6px}
.outb{max-width:76%;padding:7px 12px;border-radius:18px 18px 6px 18px;background:#5B21B6;color:#fff;font:700 15px/20px Nunito}
.mt{font:400 13px/16px Nunito;color:#6B6F82;flex:none}
.tap{display:flex;align-items:center;gap:6px;justify-content:center;font:700 14px/18px Nunito;color:#6B6F82;margin-top:6px;flex:none}
/* places (Son vəziyyət) */
.places{flex:none;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:8px}
.place{height:88px;background:#fff;border:2px solid #E7E5F4;border-radius:18px;box-shadow:0 3px 0 #E7E5F4;display:flex;align-items:center;justify-content:center;box-sizing:border-box;position:relative}
.place.sel{border:2.5px solid #5B21B6;background:#F7F5FF;box-shadow:0 0 0 4px rgba(124,58,237,.12)}
.place .pick,.item .pick{position:absolute;right:-7px;top:-7px;width:22px;height:22px;border-radius:11px;background:#5B21B6;display:flex;align-items:center;justify-content:center;border:2px solid #fff}
/* give (Kimə?) */
.prows{flex:none;display:flex;flex-direction:column;gap:6px;margin-top:8px}
.prow{display:flex;align-items:center;gap:8px}
.prow .av{width:40px;height:40px;border-radius:20px}
.pb{flex:1;min-width:0;background:#FFFBEA;border:1.5px solid #F1E0A0;border-radius:14px 14px 14px 4px;padding:4px 10px 5px;font:800 15px/20px Nunito;color:#1C1A2E;box-sizing:border-box}
.pb i{display:block;font:800 13px/16px Nunito;font-style:normal;color:#8A6D1E}
.drop{width:58px;height:56px;border-radius:16px;border:2px dashed #C4B5FD;background:#FBFAFF;box-sizing:border-box;display:flex;align-items:center;justify-content:center;flex:none}
.drop.on{border:2px solid #E7E5F4;background:#fff}
.drop.glow{border-color:#7C3AED;background:#F5F3FF}
.lab{font:800 13px Nunito;color:#6B6F82;letter-spacing:.6px;margin:10px 0 4px 2px;flex:none}
.items{flex:none;display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.item{height:62px;background:#fff;border:2px solid #E7E5F4;border-radius:16px;box-shadow:0 3px 0 #E7E5F4;display:flex;align-items:center;justify-content:center;box-sizing:border-box;position:relative}
.item.taken{background:#F6F7FB;border:2px dashed #D9D6EA;box-shadow:none}
.item.taken svg{opacity:.25}
.item.sel{border:2.5px solid #5B21B6;background:#F7F5FF;box-shadow:0 0 0 4px rgba(124,58,237,.12);transform:translateY(-3px)}
/* detective sources */
.srcs{flex:none;display:flex;flex-direction:column;gap:6px;margin-top:8px}
.src{display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #EEF0F5;border-radius:16px;padding:5px 10px 5px 6px;box-shadow:0 3px 10px rgba(91,75,154,.06)}
.src .av{width:36px;height:36px;border-radius:18px}
.src .k{display:flex;align-items:center;gap:4px;font:800 13px/16px Nunito;color:#6B6F82}
.src .t{font:800 16px/21px Nunito;color:#1C1A2E}
.scene{flex:none;margin:8px auto 0;border-radius:18px;overflow:hidden;border:1px solid #E2E4EC;position:relative;background:#FFF8EE}
.scene svg{display:block;width:100%;height:100%}
.gloss{display:flex;flex-direction:column;gap:2px}
.gw{font:800 30px/36px Nunito;color:#1C1A2E}
.gr{font:600 16px/20px Nunito;color:#64748B}
.gcard{background:#F6F7FB;border-radius:18px;border:1px solid #EEF0F4;padding:12px 16px;display:flex;flex-direction:column;gap:4px}
.glab{font:800 13px Nunito;color:#94A3B8;letter-spacing:.8px}
.gm{font:800 22px/28px Nunito;color:#1C1A2E}
.grole{font:600 16px/22px Nunito;color:#475569}
"""

PURPLE = '#5B21B6'
OUTL = '#3A2E55'
WOOD, WOOD_D = '#C9A27A', '#B08560'
GREEN, RED = '#169A3A', '#DC2626'

# ---------- icons ----------
def ic_back():
    return '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M15 5l-7 7 7 7" stroke="#1C1A2E" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_dots():
    return '<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="5" cy="12" r="2" fill="#6B6F82"/><circle cx="12" cy="12" r="2" fill="#6B6F82"/><circle cx="19" cy="12" r="2" fill="#6B6F82"/></svg>'
def ic_bulb(c=PURPLE, s=16):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0012 3z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>'
def ic_book(c=PURPLE, s=14):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M3 5.5c3-1.3 6-1.3 9 .5 3-1.8 6-1.8 9-.5v13c-3-1.3-6-1.3-9 .5-3-1.8-6-1.8-9-.5z" stroke="{c}" stroke-width="2.2" fill="none" stroke-linejoin="round"/><path d="M12 6v13" stroke="{c}" stroke-width="2"/></svg>'
def ic_check(s=20, c='#fff', w=3):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M5 12.5l4.5 4.5L19 7.5" stroke="{c}" stroke-width="{w}" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_cross(s=12, c='#fff', w=3.4):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M6 6l12 12M18 6L6 18" stroke="{c}" stroke-width="{w}" stroke-linecap="round"/></svg>'
def ic_bang(s=22):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M12 6v8M12 18v.5" stroke="#fff" stroke-width="3" stroke-linecap="round"/></svg>'
def ic_flag():
    return '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M5 21V4M5 4h11l-2 4 2 4H5" stroke="#A3A8B8" stroke-width="2" fill="none" stroke-linejoin="round"/></svg>'
def ic_doc(c=PURPLE, s=18):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M7 3h7l4 4v14H7z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M10 11h5M10 15h5" stroke="{c}" stroke-width="2" stroke-linecap="round"/></svg>'
def ic_x():
    return '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M6 6l12 12M18 6L6 18" stroke="#475569" stroke-width="2.4" stroke-linecap="round"/></svg>'
def ic_sparkle(s=17):
    return (f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" stroke="#5B21B6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
            '<path d="M18.5 15l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" stroke="#5B21B6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>')
def ic_retry(c='#fff', s=18):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M4 12a8 8 0 1 0 3-6.2M4 4v4h4" stroke="{c}" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>'
def ic_tap(c='#6B6F82', s=18):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M9 11V5.5a1.5 1.5 0 013 0V10l4.2.8a2 2 0 011.6 2.3l-.9 5.2A3 3 0 0114 21h-3.2a3 3 0 01-2.4-1.2L5.6 16a1.4 1.4 0 012-2L9 15.2" stroke="{c}" stroke-width="1.9" fill="none" stroke-linejoin="round" stroke-linecap="round"/></svg>'
def ic_mute(c='#6B6F82', s=16):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M4 9h4l5-4v14l-5-4H4z" stroke="{c}" stroke-width="2" fill="none" stroke-linejoin="round"/><path d="M16.5 9.5l5 5M21.5 9.5l-5 5" stroke="{c}" stroke-width="2" stroke-linecap="round"/></svg>'
def ic_chat(c='#6B6F82', s=13):
    return f'<svg viewBox="0 0 24 24" width="{s}" height="{s}"><path d="M4 5h16v11H9l-5 4z" stroke="{c}" stroke-width="2.2" fill="none" stroke-linejoin="round"/></svg>'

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

def chiprow(label, help=True, rev=False):
    col = PURPLE
    kind = f'<div class="kind{" rev" if rev else ""}">{ic_book(col, 15)}<span>{label}</span></div>'
    right = f'<div class="helpc">{ic_bulb()}Kömək</div>' if help else ''
    return f'<div class="chipRow">{kind}{right}</div>'

def situation(lines):
    body = ''.join(f'<div class="{"sa" if i == len(lines) - 1 else "st"}">{t}</div>' for i, t in enumerate(lines))
    return f'<div class="sit"><span class="sicon">{ic_doc()}</span><div>{body}</div></div>'

# ---------- avatars (simple vector busts, no photos; same art as the L1/S1 mockups) ----------
RING = {'B': '#F27A12', 'G': PURPLE, 'F': '#14B8A6', 'S': '#EDE9FE'}
def avatar(who, cls='av', style=''):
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
    elif who == 'F':  # Tessa: blonde bun, teal top
        art = ('<rect width="40" height="40" fill="#FFF1DA"/><circle cx="20" cy="6.4" r="4" fill="#E3B34A"/>'
               '<path d="M11 21c0-8.6 4-12.6 9-12.6s9 4 9 12.6v6H11z" fill="#E3B34A"/>'
               '<path d="M5 41c1-9 7-13 15-13s14 4 15 13z" fill="#14B8A6"/><rect x="17" y="22" width="6" height="7" rx="2" fill="#E8B48A"/>'
               '<circle cx="20" cy="17.4" r="7.6" fill="#F5D0B0"/><path d="M12.6 16c1-4.6 4-6.8 7.4-6.8s6.4 2.2 7.4 6.8c-2.6-.6-5.4-2.2-7.4-4.2-2 2-4.8 3.6-7.4 4.2z" fill="#E3B34A"/>'
               '<circle cx="17.2" cy="18.2" r="1" fill="#2B1B14"/><circle cx="22.8" cy="18.2" r="1" fill="#2B1B14"/><path d="M17.8 21.4c1.3.9 3.1.9 4.4 0" stroke="#C0604A" stroke-width="1.2" fill="none" stroke-linecap="round"/>')
    else:  # unnamed stranger: neutral person mark (Avatar for strangers)
        art = ('<rect width="40" height="40" fill="#EDE9FE"/><circle cx="20" cy="17" r="7.5" fill="#B9A9E8"/>'
               '<path d="M6 41c1-9 6.5-13.5 14-13.5S33 32 34 41z" fill="#B9A9E8"/>')
    ring = RING.get(who, '#EDE9FE')
    return f'<span class="{cls}" style="border-color:{ring};{style}"><svg viewBox="0 0 40 40">{art}</svg></span>'

# ---------- flags (code-drawn, 24x16, no names on the map) ----------
def star(cx, cy, r, fill, n=5, inner=.45, rot=-90):
    import math
    pts = []
    for i in range(2 * n):
        a = math.radians(rot + i * 180 / n); rr = r if i % 2 == 0 else r * inner
        pts.append(f'{cx + rr * math.cos(a):.2f},{cy + rr * math.sin(a):.2f}')
    return f'<polygon points="{" ".join(pts)}" fill="{fill}"/>'

def flag_art(code):
    if code == 'AZ':
        return ('<rect width="24" height="5.4" fill="#00B5E2"/><rect y="5.3" width="24" height="5.4" fill="#EF3340"/><rect y="10.6" width="24" height="5.4" fill="#509E2F"/>'
                '<circle cx="11" cy="8" r="2.7" fill="#fff"/><circle cx="11.8" cy="8" r="2.2" fill="#EF3340"/>' + star(14.4, 8, 1.4, '#fff', 8, .5))
    if code == 'GE':
        small = ''.join(f'<path d="M{x} {y - 1.4}v2.8M{x - 1.4} {y}h2.8" stroke="#E8112D" stroke-width="1"/>' for x, y in ((5.2, 3.3), (18.8, 3.3), (5.2, 12.7), (18.8, 12.7)))
        return f'<rect width="24" height="16" fill="#fff"/><rect x="10.3" width="3.4" height="16" fill="#E8112D"/><rect y="6.3" width="24" height="3.4" fill="#E8112D"/>{small}'
    if code == 'RU':
        return '<rect width="24" height="5.4" fill="#fff"/><rect y="5.3" width="24" height="5.4" fill="#0039A6"/><rect y="10.6" width="24" height="5.4" fill="#D52B1E"/>'
    if code == 'TR':
        return ('<rect width="24" height="16" fill="#E30A17"/><circle cx="9.4" cy="8" r="4" fill="#fff"/><circle cx="10.5" cy="8" r="3.2" fill="#E30A17"/>'
                + star(14.6, 8, 1.9, '#fff', 5, .42, 180))
    if code == 'IR':
        return ('<rect width="24" height="5.4" fill="#239F40"/><rect y="5.3" width="24" height="5.4" fill="#fff"/><rect y="10.6" width="24" height="5.4" fill="#DA0000"/>'
                '<circle cx="12" cy="8" r="1.7" fill="none" stroke="#DA0000" stroke-width=".9"/>')
    return ''

def flag_svg(code, w=26):
    h = round(w * 16 / 24)
    return (f'<svg viewBox="-0.6 -0.6 25.2 17.2" width="{w}" height="{h}" style="display:block;border-radius:3px">{flag_art(code)}'
            f'<rect width="24" height="16" rx="1.6" fill="none" stroke="rgba(28,26,46,.28)" stroke-width=".9"/></svg>')

# ---------- map of the region (language-club wall map), 322 x 170 inner ----------
PINS = {'RU': (86, 32), 'GE': (156, 72), 'AZ': (232, 98), 'TR': (66, 136), 'IR': (208, 142)}

def map_base():
    land = '#F3EBDD'
    return (f'<rect width="322" height="170" fill="{land}"/>'
            # Russia (top band)
            '<path d="M0 0h322v30c-18 10-40 12-60 10-22-2-34 10-56 12-24 2-38-8-60-6-24 2-40 10-62 6C62 48 40 40 18 46 10 48 4 50 0 50z" fill="#F7D9D2"/>'
            # Georgia
            '<path d="M120 62c16-10 40-12 58-8 14 3 26 10 24 20-2 9-16 12-32 12-18 0-34-3-44-9-8-5-10-11-6-15z" fill="#FBE7A8"/>'
            # Azerbaijan (touching the Caspian)
            '<path d="M200 84c10-12 32-16 48-10 10 4 16 12 16 24 0 12-10 22-26 22-16 0-30-8-36-20-3-7-6-11-2-16z" fill="#CDEBC6"/>'
            # Turkey
            '<path d="M0 112c20-6 46-6 70-4 26 2 52-2 74 2 18 3 30 12 28 26-2 14-6 24-10 34H0z" fill="#FAD3B5"/>'
            # Iran
            '<path d="M174 138c14-10 36-14 60-12 16 1 24 10 36 12 16 2 30-4 52-2v34H168c-4-12-2-26 6-32z" fill="#E2DAF6"/>'
            # seas on top
            '<path d="M18 82c4-18 30-26 54-24 22 1 44 7 48 19 3 12-14 25-40 27-30 2-64-6-62-22z" fill="#BFDDF0"/>'
            '<path d="M276 10c12 4 16 22 12 38-3 12 8 22 10 38 2 18-6 34-18 50-6 8-16 4-16-6 0-14 6-24 2-36-4-12-12-20-10-36 2-20 8-50 20-48z" fill="#BFDDF0"/>'
            '<path d="M44 80q6-4 12 0t12 0M76 92q6-4 12 0t12 0M276 60q4-3 8 0M272 104q4-3 8 0" stroke="#9CC7E3" stroke-width="1.6" fill="none" stroke-linecap="round"/>'
            # soft region borders
            '<path d="M0 50C18 46 40 40 62 46c22 4 38-4 62-6 22-2 36 8 60 6 22-2 34-14 56-12 20 2 42 0 60-10" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/>'
            # compass
            '<g transform="translate(300 152)" opacity=".75"><circle r="9" fill="#fff" stroke="#C9A27A" stroke-width="1.2"/><path d="M0 -7l2.4 7h-4.8z" fill="#E07A5F"/><path d="M0 7l2.4-7h-4.8z" fill="#9AA0AE"/></g>')

def pin(code, state='idle', notes=(), mark=None):
    x, y = PINS[code]
    s = f'<ellipse cx="{x}" cy="{y + 22}" rx="14" ry="3" fill="rgba(58,46,85,.18)"/>'
    fl = f'<g transform="translate({x - 13.8} {y - 9.2}) scale(1.15)">{flag_art(code)}<rect width="24" height="16" rx="1.6" fill="none" stroke="rgba(28,26,46,.28)" stroke-width=".9"/></g>'
    if state == 'gone':
        s += f'<g opacity=".32"><circle cx="{x}" cy="{y}" r="22" fill="#fff" stroke="#9AA0AE" stroke-width="1.5" stroke-dasharray="3 3"/>{fl}</g>'
        return s
    ring_col = {'sel': PURPLE, 'ok': GREEN, 'bad': RED, 'hot': '#8E63E8'}.get(state)
    if state == 'sel':
        s += f'<circle cx="{x}" cy="{y}" r="29" fill="rgba(91,33,182,.16)"/>'
    if state == 'hot':
        s += f'<circle cx="{x}" cy="{y}" r="27" fill="rgba(142,99,232,.12)" stroke="#8E63E8" stroke-width="1.6" stroke-dasharray="4 4"/>'
    s += f'<circle cx="{x}" cy="{y}" r="22" fill="#fff" stroke="{OUTL}" stroke-width="1.4"/>{fl}'
    if ring_col and state in ('sel', 'ok', 'bad'):
        s += f'<circle cx="{x}" cy="{y}" r="25" fill="none" stroke="{ring_col}" stroke-width="3"/>'
    for i, n in enumerate(notes):
        nx, ny = x + 20 + i * 6, y - 18
        col = {'ok': GREEN, 'bad': RED}.get(mark, PURPLE)
        s += (f'<circle cx="{nx}" cy="{ny}" r="10.5" fill="{col}" stroke="#fff" stroke-width="2"/>'
              f'<text x="{nx}" y="{ny + 4.6}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="13" fill="#fff">{n}</text>')
    return s

def wallmap(pins, tag=None):
    t = f'<div class="maptag">{ic_tap(PURPLE, 15)}{tag}</div>' if tag else ''
    return f'<div class="map"><svg viewBox="0 0 322 170" preserveAspectRatio="xMidYMid slice">{map_base()}{"".join(pins)}</svg>{t}</div>'

# ---------- notes ----------
def note(n, lines, state='', slot=None, mark=None, slot_state=''):
    txt = ''.join(f'<div>{l}</div>' for l in lines)
    if slot:
        mk = ''
        if mark == 'ok':
            mk = f'<span class="mk" style="background:{GREEN}">{ic_check(12, "#fff", 3.4)}</span>'
        elif mark == 'bad':
            mk = f'<span class="mk" style="background:{RED}">{ic_cross(10)}</span>'
        sl = f'<span class="ns on">{flag_svg(slot, 26)}{mk}</span>'
    else:
        sl = f'<span class="ns{" go" if slot_state == "go" else ""}">?</span>'
    return (f'<div class="note{(" " + state) if state else ""}"><span class="na">{avatar("S")}<span class="num">{n}</span></span>'
            f'<div class="ntx">{txt}</div>{sl}</div>')

def notes(items):
    return f'<div class="notes">{"".join(items)}</div>'

# ---------- result panel ----------
def panel(tone, title, short=None, note_=None, main=None, caps=None):
    col = {'correct': '#22C55E', 'wrong': '#EF4444', 'neutral': '#9A94B3', 'partial': '#EA580C'}[tone]
    icon = ic_check() if tone == 'correct' else ic_bang()
    s = f'<div class="short">{short}</div>' if short else ''
    n = f'<div class="pnote">{note_}</div>' if note_ else ''
    mcls = {'correct': 'main green', 'wrong': 'main red'}.get(tone, 'main')
    c = f'<div class="caps">{caps}</div>' if caps else ''
    return (f'<div class="panel"><div class="handle"></div><div class="trow"><span class="badge" style="background:{col}">{icon}</span>'
            f'<span class="ttl">{title}</span><span class="flag">{ic_flag()}</span></div>{s}{n}{c}<div class="{mcls}">{main}</div></div>')

def phone(fid, body, overlay='', nav_white=False):
    return f'<div class="phone" data-frame="{fid}"><div class="scr">{body}</div>{overlay}</div>'

def fig(fid, title, line, body, overlay='', nav_white=False):
    return f'<figure><div class="cap"><b>{title}</b><span>{line}</span></div>{phone(fid, body, overlay, nav_white)}</figure>'

# =====================================================================
# Main mode: Hara / hansı — u3d6_c07 (Bölmə 3, Dərs 6, 2-ci hissə)
# =====================================================================
CHIP = 'DƏRS 6 · OXU'
SIT = ['Dil klubunun kafesində xəritə var.', 'Qeydi yazanın yaşadığı yerə bərkit.']
N1 = ["I&#39;m from Turkey.", 'I live in Baku.']
N2 = ['I live in Georgia.']
N3 = ["I&#39;m from Baku.", 'I live in Russia.']
MAIN4 = ['RU', 'GE', 'AZ', 'TR']
frames = []

def pins_idle(codes, states=None, notes_on=None, mark=None):
    states = states or {}; notes_on = notes_on or {}
    return [pin(c, states.get(c, 'idle'), notes_on.get(c, ()), mark if not isinstance(mark, dict) else mark.get(c)) for c in codes]

# A — start
frames.append(fig('R1-A', 'R1 · A — Başlanğıc (Hara / hansı)',
    'u3d6_c07: üç adsız tanışın qeydi tam görünür, xəritədə 4 bayraq var (ad yoxdur). Səs yoxdur. Yoxla bağlıdır.',
    header(40) + chiprow(CHIP) + situation(SIT)
    + notes([note(1, N1), note(2, N2), note(3, N3)])
    + wallmap(pins_idle(MAIN4), tag='Qeydə, sonra yerə toxun')
    + '<div class="sp"></div><div class="main off">Yoxla</div>'))

# B — Kömək sheet (step 1 open)
sheet_b = ('<div class="dim"></div><div class="sheet"><div class="handle" style="background:#E2E8F0"></div>'
           f'<div class="shead"><span class="sic">{ic_bulb(PURPLE, 20)}</span><span class="stt">Kömək</span><span class="strip"><i class="on"></i><i></i><i></i></span><span class="x">{ic_x()}</span></div>'
           '<div class="hint">Bir qeyddə iki yer ola bilər: adam haradan gəlib və harada yaşayır. Yaşadığı yeri tap.</div>'
           '<div class="hnext">Hədəfləri azalt<small>4 → 3</small></div>'
           '<div class="small" style="margin-top:-4px">Bu addımdan sonra cavab “Köməklə” qeyd olunur.</div>'
           f'<div class="srow">{ic_tap(PURPLE, 18)}<span>Sözün mənası: qeyddə sözə toxun. Bu da “Köməklə” sayılır.</span></div>'
           f'<div class="srow">{ic_mute("#6B6F82", 18)}<span>Oxu tapşırığında cavabdan əvvəl səs yoxdur.</span></div></div>')
frames.append(fig('R1-B', 'R1 · B — Kömək (pillə 1: İpucu)',
    'İpucu Azərbaycanca istiqamətdir, cavabı vermir, nəticəni dəyişmir. Növbəti pillə “Hədəfləri azalt”, sonra sözün mənası.',
    header(40) + chiprow(CHIP) + situation(SIT)
    + notes([note(1, N1), note(2, N2), note(3, N3)])
    + wallmap(pins_idle(MAIN4)) + '<div class="sp"></div><div class="main off">Yoxla</div>', sheet_b, nav_white=True))

# B2 — key-word meaning (pillə 3): tapped "live", gloss sheet without ▶ (no audio before the answer)
gloss = ('<div class="dim"></div><div class="sheet"><div class="handle" style="background:#E2E8F0"></div>'
         f'<div class="gloss"><span class="gw">live</span><span class="gr">liv</span></div>'
         '<div class="gcard"><span class="glab">MƏNASI</span><span class="gm">yaşamaq</span><span class="grole">Where do you live? — Harada yaşayırsan?</span></div>'
         '<div class="small">Bu tapşırıqda söz mənasına baxdın — nəticə “Köməklə” qeyd olunacaq.</div></div>')
N1g = ["I&#39;m from Turkey.", 'I <span class="tw">live</span> in Baku.']
frames.append(fig('R1-B2', 'R1 · B — Kömək (pillə 3: açar sözün mənası)',
    'Qeyddə “live” sözünə toxundu. Mövcud söz paneli, amma ▶ və sürət yoxdur: R1-də cavabdan əvvəl səs olmur.',
    header(40) + chiprow(CHIP) + situation(SIT)
    + notes([note(1, N1g), note(2, N2), note(3, N3)])
    + wallmap(pins_idle(MAIN4)) + '<div class="sp"></div><div class="main off">Yoxla</div>', gloss, nav_white=True))

# C — active: notes 1 and 3 pinned, note 2 selected, free pins glow
frames.append(fig('R1-C', 'R1 · C — Aktiv: qeydləri bərkidir',
    '1 və 3 bərkidilib (nömrə bayrağın yanında). 2-ci qeyd seçilib, boş yerlər işıqlanır. Hamısı yerində olana qədər Yoxla bağlıdır.',
    header(40) + chiprow(CHIP) + situation(SIT)
    + notes([note(1, N1, slot='AZ'), note(2, N2, state='sel', slot_state='go'), note(3, N3, slot='RU')])
    + wallmap(pins_idle(MAIN4, {'GE': 'hot', 'TR': 'hot'}, {'AZ': ('1',), 'RU': ('3',)}), tag='2 / 3 qeyd bərkidilib')
    + '<div class="sp"></div><div class="main off">Yoxla</div>'))

# C2 — all pinned, Yoxla is orange
frames.append(fig('R1-C2', 'R1 · C — Hazırdır: Yoxla açıldı',
    'Üç qeyd də yerindədir. Qeydə yenidən toxunub başqa yerə keçirmək olar. Yoxla narıncıdır (irəli).',
    header(40) + chiprow(CHIP) + situation(SIT)
    + notes([note(1, N1, slot='AZ'), note(2, N2, slot='GE'), note(3, N3, slot='RU')])
    + wallmap(pins_idle(MAIN4, notes_on={'AZ': ('1',), 'GE': ('2',), 'RU': ('3',)}))
    + '<div class="sp"></div><div class="main">Yoxla</div>'))

# D — correct
frames.append(fig('R1-D', 'R1 · D — Düzgün nəticə',
    'Hər qeyd öz yerində: yaşıl yalnız cavabdan sonra. Türkiyə boş qalır. Mətn task.why-dir: “from və live fərqini tapdın.”',
    header(48) + chiprow(CHIP, help=False) + situation(SIT)
    + notes([note(1, N1, 'ok', slot='AZ', mark='ok'), note(2, N2, 'ok', slot='GE', mark='ok'), note(3, N3, 'ok', slot='RU', mark='ok')])
    + wallmap(pins_idle(MAIN4, {'AZ': 'ok', 'GE': 'ok', 'RU': 'ok'}, {'AZ': ('1',), 'GE': ('2',), 'RU': ('3',)}, 'ok')),
    panel('correct', 'Əla!', short='from və live fərqini tapdın.', main='Davam et'), nav_white=True))

# F — language error (kind meaning): note 1 on Turkey
caps_f = f'<span class="capsl soft">{ic_sparkle()}Mənə başa sal</span><span class="capsl neu">Davam et</span>'
frames.append(fig('R1-F', 'R1 · F — Dil səhvi (kind meaning)',
    '1-ci qeyd Türkiyəyə qoyulub. İlk cavab Səhv yazılır. Panel düz yeri demir, istiqamət verir. “Yenidən cəhd et” məşqdir, nəticəni dəyişmir.',
    header(48) + chiprow(CHIP, help=False) + situation(SIT)
    + notes([note(1, N1, 'bad', slot='TR', mark='bad'), note(2, N2, 'ok', slot='GE', mark='ok'), note(3, N3, 'ok', slot='RU', mark='ok')])
    + wallmap(pins_idle(MAIN4, {'TR': 'bad', 'GE': 'ok', 'RU': 'ok'}, {'TR': ('1',), 'GE': ('2',), 'RU': ('3',)}, {'TR': 'bad', 'GE': 'ok', 'RU': 'ok'})),
    panel('wrong', 'Bir daha baxaq', short='1-ci qeydi yenidən oxu: <b>from</b> — haradan gəlib, <b>live</b> — harada yaşayır.',
          caps=caps_f, main=f'{ic_retry("#fff", 18)}&nbsp;Yenidən cəhd et'), nav_white=True))

# J — review version: other places, same logic (decoy Iran)
J1 = ["I&#39;m from Iran.", 'I live in Georgia.']
J2 = ['I live in Turkey.']
J3 = ["I&#39;m from Georgia.", 'I live in Baku.']
frames.append(fig('R1-J', 'R1 · J — Review versiyası',
    'Gündəlik təkrar: şəhər turu avtobusu, başqa qeydlər və yerlər, eyni məntiq. Yayındırıcı İran (yalnız “from” ilə gəlir). Ekran, rejim və bacarıq eyni.',
    header(22) + chiprow('GÜNDƏLİK TƏKRAR', rev=True) + situation(['Şəhər turu avtobusunda qeydlər var.', 'Qeydi yazanın yaşadığı yerə bərkit.'])
    + notes([note(1, J1), note(2, J2), note(3, J3)])
    + wallmap(pins_idle(['GE', 'AZ', 'TR', 'IR']), tag='Qeydə, sonra yerə toxun')
    + '<div class="sp"></div><div class="main off">Yoxla</div>'))

# =====================================================================
# Other modes (one frame each)
# =====================================================================
# ---- Kimə? (R1.give) — Bölmə 5, Dərs 6: written notes in class, give each thing to the one who asks ----
def it_pen(k=1):
    return (f'<svg viewBox="0 0 48 36" width="{44*k:.0f}" height="{33*k:.0f}"><g transform="rotate(-30 24 18)">'
            f'<rect x="7" y="15" width="28" height="7" rx="2.5" fill="#3B82F6" stroke="{OUTL}" stroke-width="1.6"/>'
            f'<path d="M35 15l8 3.5-8 3.5z" fill="#F3D19C" stroke="{OUTL}" stroke-width="1.6" stroke-linejoin="round"/>'
            f'<path d="M41 17.6l2 .9-2 .9z" fill="{OUTL}"/><rect x="11" y="12.6" width="12" height="2.6" rx="1.3" fill="#94A3B8" stroke="{OUTL}" stroke-width="1"/></g></svg>')
def it_notebook(k=1):
    rings = ''.join(f'<circle cx="13" cy="{y}" r="1.9" fill="#fff" stroke="{OUTL}" stroke-width="1.2"/>' for y in (9, 15, 21, 27))
    return (f'<svg viewBox="0 0 48 36" width="{44*k:.0f}" height="{33*k:.0f}"><rect x="12" y="4" width="26" height="29" rx="3" fill="#F59E0B" stroke="{OUTL}" stroke-width="1.6"/>'
            f'<rect x="18" y="9" width="15" height="6" rx="1.5" fill="#FFF7E6"/>{rings}</svg>')
def it_charger(k=1):
    return (f'<svg viewBox="0 0 48 36" width="{44*k:.0f}" height="{33*k:.0f}"><rect x="6" y="9" width="15" height="17" rx="3.5" fill="#F8FAFC" stroke="{OUTL}" stroke-width="1.6"/>'
            f'<path d="M10 9V4M17 9V4" stroke="{OUTL}" stroke-width="2" stroke-linecap="round"/>'
            f'<path d="M13.5 26c0 6 6 7 12 5s8-8 13-8" stroke="{OUTL}" stroke-width="2" fill="none" stroke-linecap="round"/>'
            f'<rect x="37" y="19.5" width="8" height="7" rx="2" fill="#1F2937" stroke="{OUTL}" stroke-width="1.2"/>'
            f'<path d="M12.2 15.5l2.6-3.5v3h2.4l-2.6 3.6v-3.1z" fill="#F4C430"/></svg>')
def it_tea(k=1):
    return (f'<svg viewBox="0 0 48 36" width="{44*k:.0f}" height="{33*k:.0f}"><path d="M34 12v-6" stroke="#94A3B8" stroke-width="1"/><rect x="31" y="3" width="6" height="5" rx="1" fill="#F4C430"/>'
            f'<path d="M9 13h26v9a10 10 0 01-10 10h-6a10 10 0 01-10-10z" fill="#fff" stroke="{OUTL}" stroke-width="1.6"/>'
            f'<path d="M11 16h22v6a8 8 0 01-8 8h-6a8 8 0 01-8-8z" fill="#B7793F"/><path d="M35 15h3a4.5 4.5 0 010 9h-3" fill="none" stroke="{OUTL}" stroke-width="1.6"/></svg>')

def prow(who, name, text, drop='', glow=False):
    d = f'<span class="drop on">{drop}</span>' if drop else f'<span class="drop{" glow" if glow else ""}"></span>'
    return f'<div class="prow">{avatar(who)}<div class="pb"><i>{name} · qeyd</i>{text}</div>{d}</div>'

pick = f'<span class="pick">{ic_check(12, "#fff", 3.4)}</span>'
items = (f'<div class="item">{it_pen()}</div><div class="item sel">{it_notebook()}{pick}</div>'
         f'<div class="item taken">{it_charger()}</div><div class="item">{it_tea()}</div>')
frames.append(fig('R1-M-kime', 'R1 · Kimə? — C (əşyaları payla)',
    'Bölmə 5, Dərs 6. Hər əşya bir adama gedir, qələm heç kimə. Səbəb: Tessa “I have a pen.” yazıb, qələm ona lazım deyil. Şarj cihazı İloraya verilib, dəftər seçilib.',
    header(52) + chiprow(CHIP) + situation(['Dərs gedir, dostlar sənə qeyd yazıb.', 'Hər əşyanı lazım olan adama ver.'])
    + '<div class="prows">'
    + prow('G', 'İlora', 'Can I have a charger, please?', drop=it_charger(.9))
    + prow('B', 'Lamir', 'Can I have a notebook, please?', glow=True)
    + prow('F', 'Tessa', 'I have a pen. Can I have a tea, please?', glow=True)
    + '</div><div class="lab">MASANDA</div>' + f'<div class="items">{items}</div>'
    + '<div class="sp"></div><div class="main off">Yoxla</div>'))

# ---- Son vəziyyət (R1.latest) — Bölmə 5, Dərs 7: Tessa changes where she is ----
def pl_home():
    return (f'<svg viewBox="0 0 64 56" width="64" height="56"><path d="M10 28L32 9l22 19" fill="#E07A5F" stroke="{OUTL}" stroke-width="1.8" stroke-linejoin="round"/>'
            f'<rect x="15" y="26" width="34" height="24" rx="2" fill="#FFF1DA" stroke="{OUTL}" stroke-width="1.8"/>'
            f'<rect x="27" y="35" width="10" height="15" rx="1.5" fill="#B08560" stroke="{OUTL}" stroke-width="1.4"/>'
            f'<rect x="18.5" y="31" width="6.5" height="6.5" rx="1" fill="#93C5FD" stroke="{OUTL}" stroke-width="1.2"/><rect x="39" y="31" width="6.5" height="6.5" rx="1" fill="#93C5FD" stroke="{OUTL}" stroke-width="1.2"/>'
            f'<rect x="41" y="12" width="5" height="9" fill="#B08560" stroke="{OUTL}" stroke-width="1.4"/></svg>')
def pl_cafe():
    stripes = ''.join(f'<path d="M{x} 20h6v6a3 3 0 01-6 0z" fill="{c}" stroke="{OUTL}" stroke-width="1.2"/>' for x, c in ((9, '#E05A47'), (15, '#fff'), (21, '#E05A47'), (27, '#fff'), (33, '#E05A47'), (39, '#fff'), (45, '#E05A47'), (51, '#fff')))
    return (f'<svg viewBox="0 0 64 56" width="64" height="56"><rect x="11" y="20" width="44" height="30" rx="2" fill="#FDF2E3" stroke="{OUTL}" stroke-width="1.8"/>'
            f'<rect x="8" y="14" width="50" height="7" rx="2" fill="#7C3AED" stroke="{OUTL}" stroke-width="1.6"/>{stripes}'
            f'<rect x="16" y="32" width="16" height="12" rx="2" fill="#BFDBFE" stroke="{OUTL}" stroke-width="1.3"/><rect x="38" y="32" width="11" height="18" rx="1.5" fill="#B08560" stroke="{OUTL}" stroke-width="1.3"/>'
            f'<g transform="translate(24 3)"><path d="M0 2h12v5a5 5 0 01-5 5H5a5 5 0 01-5-5z" fill="#fff" stroke="{OUTL}" stroke-width="1.4"/><path d="M12 3.5h1.6a2.2 2.2 0 010 4.4H12" fill="none" stroke="{OUTL}" stroke-width="1.3"/></g></svg>')
def pl_work():
    win = ''.join(f'<rect x="{x}" y="{y}" width="5" height="5" rx="1" fill="#E0F2FE"/>' for y in (12, 20, 28, 36) for x in (21, 29, 37))
    return (f'<svg viewBox="0 0 64 56" width="64" height="56"><rect x="17" y="6" width="30" height="44" rx="2" fill="#94A3B8" stroke="{OUTL}" stroke-width="1.8"/>{win}'
            f'<rect x="28" y="42" width="8" height="8" fill="#64748B" stroke="{OUTL}" stroke-width="1.2"/>'
            f'<g transform="translate(43 34)"><rect x="0" y="4" width="16" height="12" rx="2" fill="#8B5E3C" stroke="{OUTL}" stroke-width="1.5"/><path d="M5 4V2h6v2" fill="none" stroke="{OUTL}" stroke-width="1.5"/><path d="M0 9h16" stroke="{OUTL}" stroke-width="1.1"/></g></svg>')

def inmsg(who, text, time, name=None, sel=False):
    nm = f'<i style="color:{RING[who] if who != "G" else "#6B45C8"}">{name}</i>' if name else ''
    pk = f'<span class="pick">{ic_check(12, "#fff", 3.4)}</span>' if sel else ''
    return f'<div class="inrow">{avatar(who)}<div class="inb{" sel" if sel else ""}">{nm}{text}{pk}</div><span class="mt">{time}</span></div>'
def outmsg(text, time):
    return f'<div class="outrow"><span class="mt">{time}</span><div class="outb">{text}</div></div>'

thread_son = ('<div class="thread">'
              f'<div class="thead">{avatar("F")}<div><div class="tname">Tessa</div><div class="tsub">Onlayn</div></div></div>'
              '<div class="tbody">'
              + inmsg('F', 'Hi! I have your umbrella!', '17:05')
              + inmsg('F', 'I&#39;m at the cafe.', '17:06')
              + outmsg('Where are you?', '17:40')
              + inmsg('F', 'Sorry! I&#39;m at work.', '17:48')
              + '</div></div>')
places = (f'<div class="place">{pl_home()}</div><div class="place">{pl_cafe()}</div>'
          f'<div class="place sel">{pl_work()}<span class="pick">{ic_check(12, "#fff", 3.4)}</span></div>')
frames.append(fig('R1-M-son', 'R1 · Son vəziyyət — C (plan dəyişib)',
    'Bölmə 5, Dərs 7. Tessa əvvəl kafedə idi, sonra işdədir. İlk planın yeri (kafe) seçimlərdədir. Yerlər yalnız şəkildir, adı yazılmır. İş seçilib.',
    header(60) + chiprow('DƏRS 7 · OXU') + situation(['Çətirin kafedə qalıb, Tessa götürüb.', 'Oxu və Tessanın indi olduğu yerə get.'])
    + thread_son + f'<div class="places">{places}</div>'
    + '<div class="sp"></div><div class="main">Yoxla</div>'))

# ---- Cavabsız qalan (R1.unanswered) — Bölmə 6, Dərs 7: group chat, one question has no answer ----
def gmsg(who, name, text, sel=False):
    return inmsg(who, text, '', name=name, sel=sel).replace('<span class="mt"></span>', '')
thread_cq = ('<div class="thread">'
             f'<div class="thead g"><span class="stack">{avatar("G")}{avatar("B")}{avatar("F")}</span><div style="margin-left:10px"><div class="tname">Dostlar</div><div class="tsub">İlora, Lamir, Tessa, sən</div></div></div>'
             '<div class="tbody g">'
             + gmsg('F', 'Tessa', 'What&#39;s your favorite drink, Lamir?', sel=True)
             + gmsg('G', 'İlora', 'Do you like cake, Tessa?')
             + gmsg('F', 'Tessa', 'Yes, I do!')
             + gmsg('B', 'Lamir', 'What&#39;s your favorite food, İlora?')
             + gmsg('G', 'İlora', 'Pizza!')
             + '</div></div>')
frames.append(fig('R1-M-cavabsiz', 'R1 · Cavabsız qalan — C (mesaja toxundu)',
    'Bölmə 6, Dərs 7. Lamir yazıb, amma Tessanın sualına cavab verməyib. Yayındırıcı: “Pizza!” qısadır, amma Lamirin sualının cavabıdır.',
    header(66) + chiprow('DƏRS 7 · OXU') + situation(['Axşam dostlarla qrup çatındasan.', 'Bir sual cavabsız qalıb. Ona toxun.'])
    + thread_cq + '<div class="sp"></div><div class="main">Yoxla</div>'))

# ---- Detektiv (R1.detective) — Bölmə 5, Dərs 8: 3 sources (2 messages + picture), ≤6 words, no negation ----
def room():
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

def bag(at, color, k=.72, strap='#B83248'):
    x, y = at
    return (f'<g transform="translate({x - 22 * k:.1f} {y - 42 * k:.1f}) scale({k})"><path d="M0 14h44l4 28h-52z" fill="{color}" stroke="{OUTL}" stroke-width="2"/>'
            f'<path d="M11 14c0-11 22-11 22 0" fill="none" stroke="{OUTL}" stroke-width="3"/><path d="M4 22h36" stroke="{strap}" stroke-width="2"/></g>')

BAGS = {  # place: (bag base point, ring)
    'ot': ((84, 88), (84, 73, 31, 22)),
    'oc': ((222, 106), (222, 91, 31, 22)),
    'ut': ((84, 165), (84, 150, 31, 22)),
    'uc': ((220, 165), (220, 150, 31, 22)),
}
def bagring(place, color, w=3, fill='none'):
    cx, cy, rx, ry = BAGS[place][1]
    return f'<ellipse cx="{cx}" cy="{cy}" rx="{rx}" ry="{ry}" fill="{fill}" stroke="{color}" stroke-width="{w}"/>'

det_scene = (room()
             + f'<ellipse cx="84" cy="151" rx="34" ry="24" fill="rgba(91,33,182,.14)"/>'
             + bag(BAGS['ot'][0], '#2B2B33', strap='#555') + bag(BAGS['oc'][0], '#D9485F') + bag(BAGS['ut'][0], '#D9485F') + bag(BAGS['uc'][0], '#F8FAFC', strap='#CBD5E1')
             + ''.join(bagring(p, '#A78BFA', 1.6) .replace('stroke-width="1.6"', 'stroke-width="1.6" stroke-dasharray="4 4"') for p in ('ot', 'oc', 'uc'))
             + bagring('ut', PURPLE, 3)
             + f'<g transform="translate(104 126)"><circle r="11" fill="{PURPLE}" stroke="#fff" stroke-width="2"/><path d="M-4.5 .5l3 3 6-6.5" stroke="#fff" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>')
def src(who, name, text):
    return f'<div class="src">{avatar(who)}<div><div class="k">{ic_chat("#6B6F82", 13)}{name} · mesaj</div><div class="t">{text}</div></div></div>'
frames.append(fig('R1-M-detektiv', 'R1 · Detektiv — C (iki mesaj + şəkil)',
    'Bölmə 5, Dərs 8. 3 mənbə, hər biri ≤6 söz, inkar yoxdur, bir addım: Tessanınkı qırmızıdır, stuldakı qırmızı İloranındır, deməli masanın altındakı. Seçilib.',
    header(70) + chiprow('DƏRS 8 · OXU') + situation(['Tessa çantasını kafedə unudub.', 'Oxu və Tessanın çantasına toxun.'])
    + '<div class="srcs">' + src('F', 'Tessa', 'My bag is red.') + src('G', 'İlora', 'My bag is on the chair.') + '</div>'
    + f'<div class="scene" style="width:328px;height:212px"><svg viewBox="0 0 300 194">{det_scene}</svg></div>'
    + '<div class="sp"></div><div class="main">Yoxla</div>'))

page = f"""<!DOCTYPE html><html lang="az"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BilTalk — R1 Oxu və et (maket)</title>
<link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&display=swap" rel="stylesheet"><style>{CSS}</style></head><body>
<h1>R1 — Oxu və et · maket (əsas rejim Hara / hansı, u3d6_c07, Bölmə 3 Dərs 6)</h1>
<p class="n">Qısa yazılı mətni tam oxuyursan, sonra iş görürsən: tərcümə cütləşdirmə yoxdur, cavabdan əvvəl səs yoxdur. Əsas rejim “Hara / hansı” (A–J), üstəlik Kimə?, Son vəziyyət, Cavabsız qalan və Detektiv rejimlərindən bir kadr. Bacarıq: oxu. 360×640, status və naviqasiya paneli daxil.</p>
<div class="grid">{''.join(frames)}</div></body></html>"""

open(OUT, 'w', encoding='utf-8').write(page)
print('written', OUT, len(page))
