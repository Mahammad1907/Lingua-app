"""Shared loaders and classifiers for Agent A (screen rhythm and monotony).

Read-only over:
  docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv   (order: Hissə + Aktiv sıra)
  docs/ekran-v2/is/map/out/*.json                  (partner_lines, learner_action, pools)
Run from anywhere: python3 a_common.py  -> prints classifier coverage.
"""
import csv
import glob
import json
import os
import re
from collections import Counter, OrderedDict

ROOT = '/home/user/Lingua-app'
V2 = os.path.join(ROOT, 'docs/ekran-v2')
CSV_PATH = os.path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv')
MAP_OUT = os.path.join(V2, 'is/map/out')

MIC_SCREENS = {'S1', 'S2', 'S3'}


def load_json_rows():
    rows = {}
    files = {}
    for f in sorted(glob.glob(os.path.join(MAP_OUT, '*.json'))):
        name = os.path.basename(f)[:-5]
        data = json.load(open(f, encoding='utf-8'))
        files[name] = [x['id'] for x in data]
        for x in data:
            rows[x['id']] = x
    return rows, files


def load_csv():
    with open(CSV_PATH, encoding='utf-8-sig', newline='') as fh:
        return list(csv.DictReader(fh))


# ---------- learner action: speak / type / drag / tap ----------
DRAG_RE = re.compile(r'sürüşdür|sürükl|yerləşdir|\bqoy(ur|ub)\b|\bverir\b|uzadır|aparır|bərkid|düzür|yapışdır|paylay|daşıyır')
TYPE_RE = re.compile(r'klaviatura ilə|\byazır\b')


def action_of(t):
    """Main physical action of the learner for one task."""
    scr = t['screen']
    if scr in MIC_SCREENS:
        return 'speak'
    if scr == 'W1':
        return 'type'
    txt = re.sub(r'yoxla bas\w*', '', t.get('learner_action', '').lower())
    if TYPE_RE.search(txt):
        return 'type'
    if DRAG_RE.search(txt):
        return 'drag'
    return 'tap'


def input_of(t):
    """Input channel used by rules A3/A4 (mic / keyboard / tap)."""
    a = action_of(t)
    return {'speak': 'mic', 'type': 'keyboard'}.get(a, 'tap')


# ---------- partner character ----------
CAST = [
    ('İlora', re.compile(r'[İI]lora')),
    ('Lamir', re.compile(r'Lamir')),
    ('Tessa', re.compile(r'Tessa')),
]
ROLE_TO_KEY = {'girl': 'İlora', 'boy': 'Lamir', 'strangerF': 'adsız qadın', 'strangerM': 'adsız kişi'}


def partner_of(t, unit):
    """First-named main character in the situation; else the partner voice; else '-'."""
    s = t.get('situation_az', '')
    hits = []
    for name, rx in CAST:
        m = rx.search(s)
        if m:
            hits.append((m.start(), name))
    if hits:
        return sorted(hits)[0][1]
    roles = [pl.get('role') for pl in t.get('partner_lines', []) if pl.get('role') not in (None, 'narrator', 'you', 'learner')]
    if roles:
        r = Counter(roles).most_common(1)[0][0]
        if r == 'friend':
            return 'Tessa' if unit >= 4 else 'dost (friend səsi)'
        return ROLE_TO_KEY.get(r, r)
    return '-'


# ---------- place (earliest keyword in the situation text wins) ----------
PLACES = [
    ('kafe', r'kafe|restoran|ofisiant|menyu|kafedə'),
    ('kurs', r'kurs|dərs\b|dərsdə|dərsə|sinif|müəllim|tələbə|lövhə'),
    ('ziyafət', r'ziyafə|qonaqlıq|ad gün|doğum gün|toy\b'),
    ('ev', r'\bev(də|in|inə|ə|i\b|ində)|mətbəx|otağ|otaqda|qonşu|evdəsən|ailə masası|çarpayı|gildə|nənə|albom'),
    ('hostel/otel', r'hostel|otel|resepsiya'),
    ('hava limanı', r'hava liman|pasport nəzarət|uçuş|təyyarə'),
    ('nəqliyyat', r'avtobus|qatar|vaqon|dayanacaq|taksi|metro|vağzal|sürücü'),
    ('idman zalı', r'idman|zalda|zalın|məşqçi|hantel'),
    ('klub', r'klub|mübadil|dil masas'),
    ('bazar/mağaza', r'bazar|mağaza|kassa|kassir|piştaxta|market|dükan'),
    ('ofis/iş', r'ofis|iş yoldaş|həmkar|iş yer|işdə\b'),
    ('qeydiyyat', r'qeydiyyat|anket|blank|qəbuldakı|qəbulda'),
    ('küçə/şəhər', r'küçə|şəhər|park\b|meydan|xəritə'),
    ('telefon/çat', r'\bçat|mesaj|zəng|video|telefon|whatsapp|qrup çat|profil|şərh|sənə yaz|yazdı\b|yazıb|göndər'),
]
PLACE_RX = [(k, re.compile(p, re.I)) for k, p in PLACES]


def place_of(t):
    s = t.get('situation_az', '').lower()
    best = None
    for k, rx in PLACE_RX:
        m = rx.search(s)
        if m and (best is None or m.start() < best[0]):
            best = (m.start(), k)
    return best[1] if best else '?'


# ---------- sequences ----------
def day_of(hisse):
    m = re.search(r'_d(\d)', hisse)
    return int(m.group(1)) if m else None


def build_sequences():
    """Returns OrderedDict of sequences: parts, lesson days, exams, pools."""
    rows, files = load_json_rows()
    csv_rows = load_csv()
    parts = OrderedDict()
    for r in csv_rows:
        unit = int(r['Bölmə'])
        h = r['Hissə'].split()[0]
        exam = 'imtahan' in r['Hissə'] or h.endswith('_exam')
        key = h
        if key not in parts:
            parts[key] = {'unit': unit, 'day': None if exam else day_of(h), 'exam': exam, 'ids': [], 'title': r['Dərs']}
        parts[key]['ids'].append((int(r['Aktiv sıra']), r['Tapşırıq ID-si']))
    for p in parts.values():
        p['ids'] = [i for _, i in sorted(p['ids'])]
    seqs = OrderedDict()
    # lesson days (parts concatenated in CSV order)
    for key, p in parts.items():
        if p['exam']:
            continue
        did = f"U{p['unit']}D{p['day']}"
        d = seqs.setdefault(did, {'id': did, 'kind': 'lesson', 'unit': p['unit'], 'day': p['day'], 'parts': [], 'ids': [], 'title': re.sub(r'\s*\(.*\)$', '', p['title'])})
        d['parts'].append({'id': key, 'ids': p['ids']})
        d['ids'].extend(p['ids'])
    for key, p in parts.items():
        if p['exam']:
            eid = f"U{p['unit']}X"
            seqs[eid] = {'id': eid, 'kind': 'exam', 'unit': p['unit'], 'day': None, 'parts': [{'id': key, 'ids': p['ids']}], 'ids': list(p['ids']), 'title': re.sub(r'\s*\(.*\)$', '', p['title'])}
    for u in range(1, 7):
        name = f'u{u}_pool'
        pid = f'U{u}P'
        seqs[pid] = {'id': pid, 'kind': 'pool', 'unit': u, 'day': None, 'parts': [{'id': name, 'ids': files[name]}], 'ids': list(files[name]), 'title': f'Bölmə {u} pool (fayl sırası)'}
    return seqs, parts, rows


if __name__ == '__main__':
    seqs, parts, rows = build_sequences()
    acts = Counter()
    pl = Counter()
    pa = Counter()
    for s in seqs.values():
        for i in s['ids']:
            t = rows[i]
            acts[(t['screen'], action_of(t))] += 1
            pl[place_of(t)] += 1
            pa[partner_of(t, s['unit'])] += 1
    print('sequences', Counter(s['kind'] for s in seqs.values()), 'parts', len(parts))
    print('tasks', sum(len(s['ids']) for s in seqs.values()))
    print('actions', sorted(acts.items()))
    print('places', pl.most_common())
    print('partners', pa.most_common())
