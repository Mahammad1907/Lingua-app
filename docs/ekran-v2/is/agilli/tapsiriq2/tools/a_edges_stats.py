#!/usr/bin/env python3
"""Tapşırıq 2, analitik A. 48 günün açılış və yekun növlərini sayır (oxuyur, yazmır; --json-out verilsə yalnız ora yazır).
   python3 -B a_edges_stats.py                 # none / ACE / ACEFO cədvəlləri
   python3 -B a_edges_stats.py --json-out X    # günlük cədvəli JSON kimi yaz (A_sira_xeritesi.json üçün)
Növ qaydası (prioritet sırası ilə, birinci uyğun gələn):
 Açılış: yaddaş (əvvəlki günün pool tapşırığı, *_yad) > səsli mesaj (W1.sesli və ya situasiyada "səsli mesaj")
   > əvvəlki dərsdən situasiya ("dünən") > kiçik real problem (açar sözlər) > tanış personaj sual verir (S*, İlora/Lamir/Tessa)
   > tanış personajla çat (W1/R1 + İlora/Lamir/Tessa) > yad adam sual verir / danışıq (S*) > çat (W1/R1)
   > dinlə və toxun (L1.tap) > dinlə və yerləşdir (digər L1).
 Yekun: müstəqil istehsal (S*/W1, D>=3) | qısa istehsal (S*/W1, D<=2) | passiv anlama (L1/R1).
"""
import json, subprocess, sys, os, re, collections
HERE = os.path.dirname(os.path.abspath(__file__))
PROB = re.compile(r'axtar|tapa bilm|tapmır|itir|unud|yoxdur|yox idi|bitib|bitir|xarab|anlamır|bilmirsən|tanımırsan|düşüb|qarışıb|səs-küy|eşitmədi|tələs')
NAMED = re.compile(r'İlora|Lamir|Tessa')

def edges(moves):
    env = dict(os.environ, A_FIX='plan_ace')
    args = ['node', os.path.join(HERE, 'a_strip.cjs'), '--edges', '--json'] + (['--moves', moves] if moves else [])
    return json.loads(subprocess.check_output(args, env=env))

MAP = {}
for f in os.listdir(os.path.join(HERE, '../../../map/out')):
    if re.match(r'u\d_(d\d|pool)\.json$', f):
        for t in json.load(open(os.path.join(HERE, '../../../map/out', f))): MAP[t['id']] = t

def sit(t):
    m = MAP.get(t['id']) or MAP.get(t['id'].replace('_yad', '')) or MAP.get(t['id'] + 'a') or {}
    return m.get('situation_az', '')

def open_type(t):
    s, mode, scr = sit(t), t['mode'], t['screen']
    if t['id'].endswith('_yad'): return 'Yaddaş yoxlaması (əvvəlki gün)'
    if mode == 'W1.sesli' or 'səsli mesaj' in s: return 'Qısa səsli mesaj'
    if 'dünən' in s: return 'Əvvəlki dərsdən situasiya'
    if PROB.search(s): return 'Kiçik real həyat problemi'
    if scr.startswith('S') and NAMED.search(s): return 'Tanış personaj sual verir'
    if scr in ('W1', 'R1') and NAMED.search(s): return 'Tanış personajla çat'
    if scr.startswith('S'): return 'Yad adamla danışıq'
    if scr in ('W1', 'R1'): return 'Çat / oxu (yad adam)'
    if mode == 'L1.tap': return 'Dinlə və toxun (L1.tap)'
    return 'Dinlə və yerləşdir (L1)'

def end_type(t):
    if t['screen'] in ('L1', 'R1'): return 'Passiv anlama (L1/R1)'
    return 'Müstəqil istehsal (D≥3)' if t['D'] >= 3 else 'Qısa istehsal (D≤2)'

def table(rows, key):
    c = collections.Counter(key(r) for r in rows)
    return dict(sorted(c.items(), key=lambda kv: -kv[1]))

out = {}
for name, mv in (('indi', None), ('ACE', 'ACE'), ('sonra', 'ACEFO')):
    E = edges(mv)
    out[name] = {
        'open_mode': table(E, lambda r: r['first']['mode']),
        'open_type': table(E, lambda r: open_type(r['first'])),
        'end_screen': table(E, lambda r: r['last']['screen']),
        'end_type': table(E, lambda r: end_type(r['last'])),
        'days': [{'day': r['day'], 'open': r['first']['id'], 'open_mode': r['first']['mode'], 'open_tag': r['first']['tag'], 'open_D': r['first']['D'],
                  'open_type': open_type(r['first']), 'end': r['last']['id'], 'end_mode': r['last']['mode'], 'end_D': r['last']['D'], 'end_type': end_type(r['last'])} for r in E],
    }
if '--json-out' in sys.argv:
    json.dump(out, open(sys.argv[sys.argv.index('--json-out') + 1], 'w'), ensure_ascii=False, indent=1)
for name in out:
    print('==', name)
    for k in ('open_mode', 'open_type', 'end_screen', 'end_type'): print(' ', k, out[name][k])
if '--days' in sys.argv:
    a, b = {d['day']: d for d in out['indi']['days']}, {d['day']: d for d in out['sonra']['days']}
    for d in a:
        x, y = a[d], b[d]
        print(f"{d} | {x['open']} {x['open_mode']} {x['open_tag']} D{x['open_D']} [{x['open_type']}] -> {y['open']} {y['open_mode']} D{y['open_D']} [{y['open_type']}] || END {x['end']} {x['end_mode']} D{x['end_D']} [{x['end_type']}] -> {y['end']} {y['end_mode']} D{y['end_D']} [{y['end_type']}]")
