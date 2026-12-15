"""Analyst C (Tapşırıq 2): per-task labels used by c2_load.py.

  action   : speak | type | drag | tap            (physical action; one per task)
  listen   : True when understanding audio is the core of the task (L1.* or W1.sesli)
  longread : True when the learner reads >= LONG_READ English words on screen before answering
  scene    : True when B's tag is 'sahne'
  hard     : D >= HARD (difficulty from Agent C's formula, re-scored for the order measured)
  think    : tanıma | anlama | xatırlama | cümlə   (thinking form)
Mapping (documented in C_yuk_ve_yaddas.md §1.1):
  S1/S2/S3 -> speak; W1 -> type;
  L1/R1: 'Öyrənənin görəcəyi iş' contains 'yazır' or 'klaviatura ilə' + 'yazır' -> type;
         drag verbs (sürüklə, sürüşdür, qoyur, verir, aparır, yerləşdir, payla, bərkid) -> drag; else tap
         (letter boards, digit keypads, toxunur = tap).
"""
import os, re, sys
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from c2_common import AG, nwords  # noqa

sys.path.insert(0, os.path.join(AG, 'tools'))
from c_common import proper_nouns, score_all  # noqa

LONG_READ = 15
HARD = 6
DRAG = re.compile(r'sürükl|sürüşdür|\bqoy(ur|ub)\b|\bverir\b|\bapar(ır|ıb)\b|yerləşdir|payla|bərkid|yapışdır')
TYPE = re.compile(r'\byaz(ır|ıb)\b')
RECOG = {'L1.tap', 'L1.hazirla', 'L1.qeyd', 'R1.hara'}
UNDERSTAND = {'L1.ferq', 'L1.kime', 'L1.qerar', 'R1.kime', 'R1.cavabsiz', 'R1.son', 'W1.qaralama'}
BUILD_MODES = {'S2.sec', 'S2.qeyd', 'S2.hazirla', 'S3.budaq', 'S3.temir', 'S3.baslat', 'W1.iki'}


def action_of(t, work):
    s = t['screen']
    if s in ('S1', 'S2', 'S3'):
        return 'speak'
    if s == 'W1':
        return 'type'
    w = work.lower()
    if TYPE.search(w):
        return 'type'
    if DRAG.search(w):
        return 'drag'
    return 'tap'


def en_read(t):
    n = sum(nwords(x) for x in t['shown_english'])
    if t['screen'] == 'R1' or (t['screen'] == 'W1' and t['mode'] != 'W1.sesli'):
        n += sum(nwords(p['text']) for p in t['partner_lines'])
    return n


def think_of(t, raw):
    m = t['mode']
    if m in RECOG:
        return 'tanıma'
    if m in UNDERSTAND:
        return 'anlama'
    if m in BUILD_MODES or raw['answerWords'] >= 4:
        return 'cümlə'
    return 'xatırlama'


def label_all(rows, csv_by, tags, order_ids):
    """order_ids: the 640 ids in course order (D depends on order: new words)."""
    proper = proper_nouns(rows)
    sc, _, _ = score_all(order_ids, rows, proper)
    out = {}
    for i in order_ids:
        t = rows[i]
        parts, raw = sc[i]
        D = sum(parts.values())
        out[i] = {'id': i, 'mode': t['mode'], 'screen': t['screen'],
                  'action': action_of(t, csv_by[i]['Öyrənənin görəcəyi iş']),
                  'listen': t['screen'] == 'L1' or t['mode'] == 'W1.sesli',
                  'enRead': en_read(t), 'longread': en_read(t) >= LONG_READ,
                  'scene': tags[i]['tag'] == 'sahne', 'tag': tags[i]['tag'],
                  'D': D, 'hard': D >= HARD, 'think': think_of(t, raw), 'answerWords': raw['answerWords'],
                  'newWords': raw['newWords']}
    return out


if __name__ == '__main__':
    # Writes ../C2_hereket.csv: one row per task (current order) with the derived load fields (proposal for rules.json 'action').
    import csv
    from c2_common import load, OUT
    rows, csv_by, tags, D, parts = load()
    order = [i for p in parts.values() for i in p['ids']]
    L = label_all(rows, csv_by, tags, order)
    with open(os.path.join(OUT, 'C2_hereket.csv'), 'w', encoding='utf-8', newline='') as fh:
        w = csv.writer(fh)
        w.writerow(['id', 'part', 'order', 'mode', 'action', 'think', 'listen', 'enRead', 'longread', 'tag', 'D'])
        for p in parts.values():
            for k, i in enumerate(p['ids'], 1):
                x = L[i]
                w.writerow([i, p['id'], k, x['mode'], x['action'], x['think'], int(x['listen']), x['enRead'], int(x['longread']), x['tag'], x['D']])
    print('rows', len(order))
