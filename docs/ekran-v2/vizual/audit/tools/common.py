# -*- coding: utf-8 -*-
"""Ortaq funksiyalar: fayllari oxu, mekan taniyici, kamera plani, risk. Yalniz oxuyur, kodu deyismir."""
import csv, os, re, collections
ROOT = '/home/user/Lingua-app'
EK = ROOT + '/docs/ekran-v2'
OUT = EK + '/vizual/audit'

def rd(p):
    return list(csv.DictReader(open(p, encoding='utf-8-sig')))

def load():
    m = rd(EK + '/BUTUN_640_TAPSIRIQ_XERITESI.csv')
    b = {r['id']: r for r in rd(EK + '/is/agilli/B_vizual_teq.csv')}
    p = rd(EK + '/POOL_VE_REVIEW_XERITESI.csv')
    return m, b, p

# --- movcud sekil fayllari (diskden) ---
def existing_art():
    ex = {}
    for d, tag in [('docs/ekran-v2/vizual/cut', 'cut'), ('assets/screens/l1', 'assets/screens/l1'), ('assets/screens/r1', 'assets/screens/r1')]:
        for f in os.listdir(os.path.join(ROOT, d)):
            ex.setdefault(os.path.splitext(f)[0], []).append((tag if tag.startswith('assets') else 'docs/ekran-v2/vizual/cut') + '/' + f)
    return ex
ART = existing_art()
HD_BG = {  # chatgpt/hd2 fon qaralamalari (tetbiqde yoxdur, kesilməlidir)
    'bg_home_door': '15-Apartment.png', 'bg_hotel': '16-Hotel.png', 'bg_hostel_reception': '16-Hotel.png',
    'bg_bus_stop': '17-Bus-stop.png', 'bg_train': '18-Train.png', 'bg_airport': '19-Airport.png'}

# --- mekan taniyici (xerite metni, sifaris: tier1 > tier2 > tier3, eyni tierde en erken) ---
T1 = [
 ('hava limanı', r'hava limanı|təyyarə|uçuş|bilet maşını'),
 ('hostel', r'hostel'),
 ('otel/resepsiya', r'otel|resepsiya|resepsiyaçı'),
 ('idman zalı', r'idman zal|\bzal(?:da|ın|ı|a)?\b|məşq'),
 ('ofis', r'\bofis|iş yoldaş|katib'),
 ('kafe', r'kafe|ofisiant'),
 ('mağaza/bazar/kassa', r'bazar|mağaza|satıcı|kassa'),
 ('avtobus/dayanacaq', r'avtobus|dayanacaq|\btur\b'),
 ('qatar', r'qatar|stansiya'),
 ('küçə/metro/park', r'küçə|metro|\bpark'),
 ('ziyafət/ad günü', r'ziyafət|ad günü'),
 ('dil klubu', r'klub|mübadilə'),
 ('kurs/sinif', r'kurs|sinif|partada'),
]
T2 = [
 ('ev/mətbəx', r'mətbəx|\bev\b|evin|evdə|evi\b|evimiz|qonşu'),
 ('otaq/rəf/dolab', r'otaq|\brəf|dolab'),
 ('qeydiyyat masası', r'qeydiyyat'),
 ('ziyafət/ad günü', r'qonaq'),
 ('xəritə', r'xəritə'),
 ('masa/qapı', r'\bmasa|\bqapı|qapıda'),
]
T3 = [
 ('çat/mesaj (rəqəmsal)', r'çat|mesaj|yazışır|yazır|yazıb'),
 ('telefon zəngi', r'zəng'),
 ('video', r'video'),
 ('albom/şəkil', r'albom|şəkil'),
 ('telefon', r'telefon'),
]
def place_of(text):
    t = text.lower()
    for tier in (T1, T2, T3):
        best = None
        for name, rx in tier:
            mm = re.search(rx, t)
            if mm and (best is None or mm.start() < best[0]):
                best = (mm.start(), name)
        if best:
            return best[1]
    return 'göstərilmir'
PHYSICAL = lambda pl: pl not in ('çat/mesaj (rəqəmsal)', 'telefon zəngi', 'video', 'albom/şəkil', 'telefon', 'göstərilmir')

def ekran(s): return s.split()[0] if s else ''
def mode_code(s): return s.split()[0] if s else ''
def lesson_key(x): return (x['Bölmə'], x['Hissə'])
def short_lesson(x):
    h = x['Hissə'].replace(' (imtahan)', '')
    mm = re.search(r'_b\d+_(?:v2_)?(.*)$', h)
    return 'U%s.%s' % (x['Bölmə'], mm.group(1) if mm else h)

def tokens(s): return [t for t in (s or '').split('|') if t]
def nfig(f): return len([t for t in tokens(f) if not t.startswith('new:')]) + len([t for t in tokens(f) if t.startswith('new:')])

def camera(tag, screen, mode, figures, props, bg):
    """Kamera plani QAYDASI (teklif)."""
    if tag == 'sekilsiz': return 'yoxdur'
    if tag == 'yungul':
        return 'çat' if (screen == 'W1' or mode in ('S1.ozun',) or 'sesli' in mode) else 'yaxın'
    n = len(tokens(figures))
    if bg.startswith('kod:CountryMap') or bg.startswith('new:map') or 'party_room' in bg or n >= 3: return 'geniş'
    if bg.startswith('kod:DrawnScene_shelf') or bg.startswith('kod:DrawnScene_table'): return 'yaxın'
    if n == 0 and (props or bg): return 'yaxın'
    return 'orta'

def mode_object(mode):
    return {
     'L1.tap': 'şəkil/xəritə üzərində toxunulan hədəf', 'L1.qeyd': 'qeyd sahəsi (eşidiləni yazır)', 'L1.kime': 'adam fiquru (kimə toxun)',
     'L1.hazirla': 'sifariş/hazırlıq əşyaları', 'L1.ferq': 'iki səs/iki variant', 'L1.qerar': 'seçim kartları',
     'R1.kime': 'yazını adama verməli (qeyd kartı + fiqurlar)', 'R1.hara': 'xəritə/rəf nöqtəsi (pin)', 'R1.cavabsiz': 'cavabsız qalan mesaj/adam',
     'R1.son': 'son vəziyyət kartı', 'S1.cavab': 'danışan tərəf-müqabil', 'S1.basla': 'sən başlayırsan (səhnə + qapı/yer)',
     'S1.novbe': 'növbə göstəricisi', 'S1.ozun': 'özün haqqında (mikrofon)', 'S1.sekil': 'şəkil/foto kartı', 'S1.otur': 'ötür düyməsi',
     'S2.sec': 'seçim kartları + sual', 'S2.qeyd': 'qeyd sahəsi', 'S2.hazirla': 'hazırlıq kartları',
     'S3.budaq': 'budaqlanan dialoq seçimləri', 'S3.baslat': 'dialoqu başlat', 'S3.temir': 'təkrar xahiş düyməsi',
     'W1.cavab': 'çat balonu + yazı sahəsi', 'W1.sesli': 'səsli mesaj balonu', 'W1.ilk': 'boş çat', 'W1.iki': 'iki mesaj',
     'W1.sekil': 'şəkil altı yazı sahəsi', 'W1.forma': 'forma sahələri', 'W1.qaralama': 'qaralama mətn', 'W1.xeber': 'xəbər çat',
    }.get(mode, '')

def exists(tok):
    """B tokeni -> (movcud fayllar, kod, yeni)"""
    ex, code, new = [], [], []
    for t in tokens(tok):
        if t.startswith('kod:'): code.append(t[4:])
        elif t.startswith('new:'): new.append(t[4:])
        elif t in ART: ex += ART[t]
        else: new.append('FAYL YOXDUR:' + t)
    return ex, code, new
