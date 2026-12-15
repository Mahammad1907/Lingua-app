"""Prints the summary tables of C_yuk_ve_yaddas.md from ../C2_metrics.json and the labels (run c2_load.py, c2_visual.py,
c2_memory.py first). Usage: python3 -B c2_tables.py"""
import json, os, sys
from collections import Counter, defaultdict
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from c2_common import load, OUT  # noqa
from c2_labels import label_all  # noqa

m = json.load(open(os.path.join(OUT, 'C2_metrics.json'), encoding='utf-8'))
rows, csv_by, tags, D, parts = load()
order = [i for p in parts.values() for i in p['ids']]
L = label_all(rows, csv_by, tags, order)
unit = {i: ('imtahan' if p['exam'] else 'U%d' % p['unit']) for p in parts.values() for i in p['ids']}
print('== action x unit')
by = defaultdict(Counter)
for i in order:
    by[unit[i]][L[i]['action']] += 1; by[unit[i]]['n'] += 1
    by[unit[i]]['listen'] += L[i]['listen']; by[unit[i]]['longread'] += L[i]['longread']; by[unit[i]]['hard'] += L[i]['hard']
    by[unit[i]][L[i]['think']] += 1
for u in ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'imtahan']:
    c = by[u]
    print(u, c['n'], *(c[k] for k in ('speak', 'type', 'drag', 'tap', 'listen', 'longread', 'hard', 'tanıma', 'anlama', 'xatırlama', 'cümlə')))
v = m['load']['variety']
lessons = {k: x for k, x in v.items() if 'X' not in k}
print('== days', len(lessons), 'distinct actions', Counter(x['distinct'] for x in lessons.values()), 'longest same action', Counter(x['longest'] for x in lessons.values()))
print('days with 4 actions', sum(x['distinct'] == 4 for x in lessons.values()))
print('== visual by unit (function)')
vis = m['visual']
F = defaultdict(Counter)
for i in order:
    if tags[i]['tag'] == 'sekilsiz':
        continue
    f = 'GIVE' if i in vis['lists']['GIVE'] else 'DIST' if i in vis['lists']['DIST'] else 'DECO' if i in vis['lists']['DECO'] else None
    if f:
        F[unit[i]][f] += 1
print({u: dict(c) for u, c in F.items()})
