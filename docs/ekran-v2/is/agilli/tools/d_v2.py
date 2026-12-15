"""Agent D (adaptivity): facts about the V2 map (read-only) for the smart-lesson rules in D_adaptivlik.md.

Sources:
  docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv   lesson + exam tasks (part = Hissə, order = Aktiv sıra)
  docs/ekran-v2/is/map/out/*.json                  komek[], review_variant, written_twin, action_result, pools
Error kinds are read from the author's text: "→ kind be" in Hərəkət və nəticə / action_result.

Run:  python3 -B docs/ekran-v2/is/agilli/tools/d_v2.py   -> prints the numbers as JSON (writes nothing)
"""
import csv
import glob
import json
import os
import re
import statistics
from collections import Counter, defaultdict

ROOT = '/home/user/Lingua-app'
V2 = os.path.join(ROOT, 'docs/ekran-v2')
CSV_PATH = os.path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv')
MAP_OUT = os.path.join(V2, 'is/map/out')

# src/utils/errorKinds.ts:7-12
ERROR_KINDS = {'article', 'be', 'question', 'plural', 'pronoun', 'possessive', 'preposition', 'order', 'do', 'verb-s',
               'literal', 'missing', 'meaning', 'spelling', 'hearing', 'situation', 'reply', 'polite', 'apostrophe'}
MIC = {'S1', 'S2', 'S3'}
PRODUCTION = {'S1', 'S2', 'S3', 'W1'}
RECOGNITION = {'L1', 'R1'}
KIND_RE = re.compile(r'\bkind\s+([a-z][a-z\-]*)')


def kinds_of(text):
    return sorted({k for k in KIND_RE.findall(text or '') if k in ERROR_KINDS})


def unknown_kinds(text):
    return sorted({k for k in KIND_RE.findall(text or '') if k not in ERROR_KINDS})


def komek_step(s):
    """Class of one Kömək step, from its label before ':'."""
    head = s.split(':', 1)[0].strip().replace('İ', 'i').replace('I', 'ı').lower()
    if head.startswith('ipucu'):
        return 'ipucu'
    if head.startswith('ilk söz'):
        return 'ilk_soz'
    if head.startswith('ilk hərf'):
        return 'ilk_herf'
    if 'söz bankı' in head:
        return 'soz_banki'
    if head.startswith('nümunə'):
        return 'numune'
    if 'azalt' in head:
        return 'azalt'
    if 'mətni göstər' in head or 'mətn' in head:
        return 'metni_goster'
    if 'məna' in head or 'açar söz' in head:
        return 'meaning'
    return 'other:' + head[:30]


def lesson_no(text):
    """d-number of a part id (a1_en_b3_d5a -> 5) or of a pool id (b3_d2_p1, d1_p1, u3d2b_c12 -> 2)."""
    m = re.search(r'(?:^|_)d(\d)', text) or re.search(r'u\dd(\d)', text)
    return int(m.group(1)) if m else None


def unit_of_part(part):
    m = re.search(r'_b(\d)_', part)
    return int(m.group(1)) if m else None


def screen_of(r):
    """'S1 Danış' -> 'S1'."""
    return r['Yeni ekran'].split()[0] if r['Yeni ekran'].strip() else ''


def load():
    rows = list(csv.DictReader(open(CSV_PATH, encoding='utf-8-sig', newline='')))
    js = {}
    pools = {}
    for f in sorted(glob.glob(os.path.join(MAP_OUT, '*.json'))):
        name = os.path.basename(f)[:-5]
        data = json.load(open(f, encoding='utf-8'))
        for x in data:
            js[x['id']] = x
        if name.endswith('_pool'):
            pools[int(name[1])] = data
    return rows, js, pools


def main():
    rows, js, pools = load()
    lesson_rows = [r for r in rows if not r['Hissə'].endswith('(imtahan)')]
    exam_rows = [r for r in rows if r['Hissə'].endswith('(imtahan)')]
    out = {'csv_rows': len(rows), 'lesson_tasks': len(lesson_rows), 'exam_tasks': len(exam_rows)}

    # ---- parts and their size ----
    parts = defaultdict(list)
    for r in lesson_rows:
        parts[r['Hissə']].append(r)
    for p in parts.values():
        p.sort(key=lambda r: int(r['Aktiv sıra']))
    sizes = [len(p) for p in parts.values()]
    out['parts'] = len(parts)
    out['tasks_per_part'] = {'min': min(sizes), 'median': statistics.median(sizes), 'max': max(sizes)}

    # ---- screens ----
    scr = Counter(screen_of(r) for r in lesson_rows)
    out['lesson_screens'] = dict(scr.most_common())
    out['mic_tasks'] = sum(scr[s] for s in MIC)
    out['listening_tasks_L1'] = scr['L1']
    out['production_tasks'] = sum(scr[s] for s in PRODUCTION)
    # Speaking tasks whose learner action names the typed path ("Yazaraq cavab ver"), i.e. a skip need not be a dead end.
    out['mic_with_typed_path'] = sum(1 for r in lesson_rows if screen_of(r) in MIC
                                     and 'yazaraq' in (r['Öyrənənin görəcəyi iş'] + (js.get(r['Tapşırıq ID-si']) or {}).get('learner_action', '')).lower())

    # ---- error kinds written by the author ----
    with_kind = 0
    kind_count = Counter()
    unknown = Counter()
    by_screen_kind = Counter()
    for r in lesson_rows:
        ks = kinds_of(r['Hərəkət və nəticə'])
        for k in unknown_kinds(r['Hərəkət və nəticə']):
            unknown[f"{k} ({r['Tapşırıq ID-si']})"] += 1
        if ks:
            with_kind += 1
            by_screen_kind[screen_of(r)] += 1
        kind_count.update(ks)
    out['kinds'] = {'tasks_with_kind': with_kind, 'tasks_without_kind': len(lesson_rows) - with_kind,
                    'by_kind': dict(kind_count.most_common()), 'unknown_words_after_kind': dict(unknown),
                    'tasks_with_kind_by_screen': dict(by_screen_kind.most_common())}

    # ---- Kömək steps (JSON komek[]) ----
    steps_by_screen = defaultdict(Counter)
    n_steps = Counter()
    last_step = Counter()
    missing_json = 0
    for r in lesson_rows:
        t = js.get(r['Tapşırıq ID-si'])
        if not t:
            missing_json += 1
            continue
        ks = [komek_step(s) for s in t.get('komek') or []]
        n_steps[len(ks)] += 1
        for k in set(ks):
            steps_by_screen[screen_of(r)][k] += 1
        steps_by_screen[screen_of(r)]['_tasks'] += 1
        if ks:
            last_step[ks[-1]] += 1
    out['komek'] = {'tasks_missing_in_json': missing_json, 'steps_per_task': dict(sorted(n_steps.items())),
                    'last_step': dict(last_step.most_common()),
                    'by_screen': {s: dict(c.most_common()) for s, c in sorted(steps_by_screen.items())}}
    out['komek']['numune_tasks'] = sum(c.get('numune', 0) for c in steps_by_screen.values())
    out['komek']['numune_W1'] = steps_by_screen['W1'].get('numune', 0)
    out['komek']['W1_tasks'] = steps_by_screen['W1'].get('_tasks', 0)
    # Q20 (T10): the word bank step is meant for W1 in U1-U2 only.
    bank_units = Counter(r['Bölmə'] for r in lesson_rows
                         if 'soz_banki' in [komek_step(x) for x in (js.get(r['Tapşırıq ID-si']) or {}).get('komek') or []])
    out['komek']['soz_banki_by_unit'] = dict(sorted(bank_units.items()))

    # ---- review variant and written twin of lesson tasks ----
    rv = sum(1 for r in lesson_rows if (js.get(r['Tapşırıq ID-si']) or {}).get('review_variant'))
    wt = sum(1 for r in lesson_rows if (js.get(r['Tapşırıq ID-si']) or {}).get('written_twin'))
    out['review_variant_lesson'] = rv
    out['written_twin_lesson'] = wt

    # ---- pool ----
    pool_all = [(u, t) for u, lst in pools.items() for t in lst]
    out['pool'] = {
        'tasks': len(pool_all),
        'by_unit': {u: len(lst) for u, lst in sorted(pools.items())},
        'by_skill': dict(Counter(t.get('skill') for _, t in pool_all).most_common()),
        'by_screen': dict(Counter(t.get('screen') for _, t in pool_all).most_common()),
        'with_kind': sum(1 for _, t in pool_all if kinds_of(t.get('action_result'))),
        'with_review_variant': sum(1 for _, t in pool_all if t.get('review_variant')),
        'lesson_unparsed': [t['id'] for _, t in pool_all if lesson_no(t['id']) is None],
    }

    # ---- Q2: 2 wrong answers of one kind in a part -> a pool task of that kind (taught words only) ----
    # Scope "unitSoFar": pool tasks of the same unit whose lesson number <= this part's lesson number.
    # Variant "all": every screen can record a kind (V2 plans a written path on speaking screens).
    # Variant "noMic": S1-S3 left out (before the proxy, speech is "Yoxlanmadı"; only a typed answer records a kind).
    pool_by_unit = defaultdict(list)
    for u, t in pool_all:
        pool_by_unit[u].append({'id': t['id'], 'd': lesson_no(t['id']), 'screen': t.get('screen'),
                                'kinds': set(kinds_of(t.get('action_result')))})
    q2 = {}
    for variant in ('all', 'noMic'):
        for scope in ('sameLesson', 'unitSoFar'):
            res = {'pairs': 0, 'pairs_with_pool': 0, 'pairs_with_recognition_pool': 0,
                   'parts_with_pair': 0, 'parts_with_pool_pair': 0}
            for part, rs in parts.items():
                u, d = unit_of_part(part), lesson_no(part.replace('a1_en_', ''))
                cnt = Counter()
                for r in rs:
                    if variant == 'noMic' and screen_of(r) in MIC:
                        continue
                    cnt.update(kinds_of(r['Hərəkət və nəticə']))
                cand = [p for p in pool_by_unit[u] if p['d'] is not None and
                        (p['d'] == d if scope == 'sameLesson' else p['d'] <= d)]
                any_pair = pool_pair = False
                for k, n in cnt.items():
                    if n < 2:
                        continue
                    any_pair = True
                    res['pairs'] += 1
                    hit = [p for p in cand if k in p['kinds']]
                    if hit:
                        res['pairs_with_pool'] += 1
                        pool_pair = True
                    if any(p['screen'] in RECOGNITION for p in hit):
                        res['pairs_with_recognition_pool'] += 1
                res['parts_with_pair'] += any_pair
                res['parts_with_pool_pair'] += pool_pair
            q2[f'{variant}_{scope}'] = res
    out['q2_pool_cover'] = q2
    return out


if __name__ == '__main__':
    print(json.dumps(main(), ensure_ascii=False, indent=2))
