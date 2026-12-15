"""Analyst C (Tapşırıq 2): shared loader. Read-only over the map; writes nothing.

Sources (paths relative to the repo root found from this file):
  docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv   order (Hissə + Aktiv sıra), mode, 'Öyrənənin görəcəyi iş', 'Hərəkət və nəticə'
  docs/ekran-v2/is/map/out/*.json                  partner_lines, shown_english, visual, review_variant
  docs/ekran-v2/is/agilli/B_vizual_teq.csv         sahne / yungul / sekilsiz
  docs/ekran-v2/is/agilli/C_metrics.json           difficulty D per task
  docs/ekran-v2/is/agilli/tools/a_moves.py, c_moves.py   (order after A / A+C moves)
"""
import csv, glob, json, os, re, sys
from collections import OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..', '..', '..', '..'))
V2 = os.path.join(ROOT, 'docs', 'ekran-v2')
AG = os.path.join(V2, 'is', 'agilli')
OUT = os.path.abspath(os.path.join(HERE, '..'))

WORD = re.compile(r"[A-Za-z]+(?:'[A-Za-z]+)?")


def nwords(s):
    return len(WORD.findall(s or ''))


def load():
    rows = {}
    for f in sorted(glob.glob(os.path.join(V2, 'is', 'map', 'out', '*.json'))):
        for x in json.load(open(f, encoding='utf-8')):
            rows[x['id']] = x
    csvr = list(csv.DictReader(open(os.path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv'), encoding='utf-8-sig')))
    tags = {r['id']: r for r in csv.DictReader(open(os.path.join(AG, 'B_vizual_teq.csv'), encoding='utf-8'))}
    cm = json.load(open(os.path.join(AG, 'C_metrics.json'), encoding='utf-8'))
    D = {t['id']: t for t in cm['tasks']}
    parts = OrderedDict()
    for r in csvr:
        h = r['Hissə'].split()[0]
        exam = 'exam' in h or 'imtahan' in r['Hissə']
        p = parts.setdefault(h, {'id': h, 'unit': int(r['Bölmə']), 'exam': exam, 'ids': [], 'title': r['Dərs']})
        p['ids'].append((int(r['Aktiv sıra']), r['Tapşırıq ID-si']))
    for p in parts.values():
        p['ids'] = [i for _, i in sorted(p['ids'])]
        m = re.search(r'_d(\d)', p['id'])
        p['day'] = None if p['exam'] else int(m.group(1))
        p['dayKey'] = f"U{p['unit']}X" if p['exam'] else f"U{p['unit']}D{p['day']}"
    csv_by = {r['Tapşırıq ID-si']: r for r in csvr}
    return rows, csv_by, tags, D, parts


def moved_orders(parts):
    """{'now': ids per part, 'AC': after Agent A's 17 moves + Agent C's 25 moves (as in C_metrics.json)}."""
    sys.path.insert(0, os.path.join(AG, 'tools'))
    from a_moves import MOVES as A_MOVES, apply as a_apply  # noqa
    from c_moves import MOVES_C, apply_c  # noqa
    base = {pid: list(p['ids']) for pid, p in parts.items()}
    a_ids, _ = a_apply(base, A_MOVES)
    c_ids, _ = apply_c(a_ids, MOVES_C)
    return {'now': base, 'AC': c_ids}


def days_of(parts, order):
    """Day sequences: lesson parts of a day concatenated in CSV order; each exam is its own 'day'."""
    days = OrderedDict()
    for pid, p in parts.items():
        d = days.setdefault(p['dayKey'], {'id': p['dayKey'], 'unit': p['unit'], 'exam': p['exam'], 'parts': [], 'ids': []})
        d['parts'].append(pid)
        d['ids'].extend(order[pid])
    return days
