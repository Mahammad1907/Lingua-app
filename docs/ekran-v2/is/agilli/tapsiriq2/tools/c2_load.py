"""Analyst C (Tapşırıq 2), task 1: physical and mental load over all 640 tasks (lessons + exams).

Usage: python3 -B c2_load.py [--print]
Reads the map (c2_common.load), labels every task (c2_labels.label_all), counts runs of the same load inside a part
and inside a day (parts of a day joined; an exam is its own part and day), for the current order ('now') and the order
after Agent A's 17 + Agent C's 25 proposed moves ('AC'). Searches single 'move later inside the part' fixes for runs
still there after AC. Writes the 'load' block of ../C2_metrics.json. Changes no map or lesson file.
"""
import json, os, re, sys
from collections import Counter, defaultdict
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from c2_common import load, moved_orders, days_of, OUT, ROOT, AG  # noqa
from c2_labels import label_all  # noqa
sys.path.insert(0, os.path.join(AG, 'tools'))
from c_common import english_texts, word_set, proper_nouns  # noqa
from c_cetinlik import curve  # noqa

# name: (test, WARN threshold = run length that is reported as a warning)
CATS = {
    'yazı': (lambda l: l['action'] == 'type', 3),
    'danışıq': (lambda l: l['action'] == 'speak', 3),
    'dinləmə': (lambda l: l['listen'], 3),
    'sürükləmə': (lambda l: l['action'] == 'drag', 3),
    'toxunma': (lambda l: l['action'] == 'tap', 4),
    'uzun oxu': (lambda l: l['longread'], 2),
    'böyük səhnə': (lambda l: l['scene'], 4),
    'çətin (D≥6)': (lambda l: l['hard'], 2),
}
THINK_WARN = 4
# fixes kept after reading the stories (u5d2_c04: breaks the this/that pair c04-c05; u6d5_c09: c12 'Bir az sonra' needs its scene)
FIX_ACCEPT = ['d8_c05', 'u1x_c11', 'u2d3b_c17', 'u2d4_c13', 'u3d4_c09', 'u3d6_c15', 'u4x_c08', 'u5d4_c04', 'u5x_c08']          # same thinking form 4 in a row
D7 = 7
GROUPS = [{'d1_c11a', 'd1_c11b'}]
DEP_RX = re.compile(r'\b(yenə|indi|sonra|artıq|həmin|bayaq|əvvəlki|qayıdır|qayıtdı|davam)\b', re.I)


def runs(flags):
    out, i = [], 0
    while i < len(flags):
        if flags[i]:
            j = i
            while j + 1 < len(flags) and flags[j + 1]:
                j += 1
            out.append((i, j - i + 1))
            i = j + 1
        else:
            i += 1
    return out


def value_runs(vals):
    out, i = [], 0
    while i < len(vals):
        j = i
        while j + 1 < len(vals) and vals[j + 1] == vals[i]:
            j += 1
        out.append((i, j - i + 1, vals[i]))
        i = j + 1
    return out


def seq_runs(ids, L, min_len=None):
    """All warn-level runs in one sequence: list of dicts."""
    res = []
    for name, (test, thr) in CATS.items():
        for s, n in runs([test(L[i]) for i in ids]):
            if n >= (min_len or thr):
                res.append({'cat': name, 'ids': ids[s:s + n], 'start': s, 'len': n, 'excess': n - thr + 1})
    for s, n, v in value_runs([L[i]['think'] for i in ids]):
        if n >= (min_len or THINK_WARN):
            res.append({'cat': f'düşünmə: {v}', 'ids': ids[s:s + n], 'start': s, 'len': n, 'excess': n - THINK_WARN + 1})
    for s, n in runs([L[i]['D'] >= D7 for i in ids]):
        if n >= 2:
            res.append({'cat': 'D≥7 yan-yana', 'ids': ids[s:s + n], 'start': s, 'len': n, 'excess': n - 1})
    return res


def hard_rules_ok(ids, rows, tags):
    """Mandatory rhythm rules a move must keep at 0 inside a part (R1, R2, R3, R4, R14, R15)."""
    modes = [rows[i]['mode'] for i in ids]
    scr = [rows[i]['screen'] for i in ids]
    for k in range(1, len(ids)):
        if modes[k] == modes[k - 1] and not any({ids[k], ids[k - 1]} <= g for g in GROUPS):
            return False
    for s, n, v in value_runs(scr):
        if n >= 3:
            return False
    for test, lim in ((lambda i: rows[i]['screen'] in ('S1', 'S2', 'S3'), 3), (lambda i: rows[i]['screen'] in ('L1', 'R1'), 4),
                      (lambda i: tags[i]['tag'] == 'sekilsiz', 3), (lambda i: tags[i]['tag'] == 'sahne', 5)):
        if any(n >= lim for _, n in runs([test(i) for i in ids])):
            return False
    return True


def teach_sources():
    ids, rx = set(), re.compile(r"teachCard:\s*'([a-z0-9_]+)'")
    for dp, _, fs in os.walk(os.path.join(ROOT, 'src', 'data')):
        for f in fs:
            if f.endswith('.ts'):
                ids.update(rx.findall(open(os.path.join(dp, f), encoding='utf-8').read()))
    return ids


def measure(order, parts, L):
    days = days_of(parts, order)
    by = {'part': [], 'day': []}
    for pid, ids in order.items():
        for r in seq_runs(ids, L):
            r.update(part=pid, unit=parts[pid]['unit'], exam=parts[pid]['exam'], day=parts[pid]['dayKey'])
            by['part'].append(r)
    for did, d in days.items():
        for r in seq_runs(d['ids'], L):
            r.update(day=did, unit=d['unit'], exam=d['exam'], cross=len({p for p in d['parts'] if set(r['ids']) & set(order[p])}) > 1)
            by['day'].append(r)
    return by, days


def counts(by):
    out = {}
    for lvl, lst in by.items():
        c = defaultdict(lambda: Counter())
        for r in lst:
            c[r['cat']]['U%d' % r['unit'] if not r['exam'] else 'imtahan'] += 1
            c[r['cat']]['cəmi'] += 1
        out[lvl] = {k: dict(v) for k, v in c.items()}
    return out


def places(by_day, L):
    """Merge overlapping day-level runs into places; score = Σ excess + hard tasks in the span."""
    res = []
    per = defaultdict(list)
    for r in by_day:
        per[r['day']].append(r)
    for day, lst in per.items():
        lst.sort(key=lambda r: r['start'])
        cur = None
        for r in lst:
            a, b = r['start'], r['start'] + r['len'] - 1
            if cur and a <= cur['end']:
                cur['end'] = max(cur['end'], b); cur['runs'].append(r)
            else:
                cur = {'day': day, 'start': a, 'end': b, 'runs': [r]}
                res.append(cur)
    for p in res:
        ids = []
        for r in p['runs']:
            ids += [i for i in r['ids'] if i not in ids]
        p['ids'] = ids
        p['hard'] = sum(L[i]['hard'] for i in ids)
        p['score'] = sum(r['excess'] for r in p['runs']) + p['hard']
        p['cats'] = sorted({r['cat'] for r in p['runs']})
    res.sort(key=lambda p: (-p['score'], p['day'], p['start']))
    return res


def find_fix(pid, ids, run, L, rows, tags, teachers, words, dayctx):
    """Single move: one task of the run goes LATER in the same part. Returns the best candidate or None."""
    base_part = len(seq_runs(ids, L))
    best = None
    for x in run['ids']:
        if x in teachers:
            continue
        i = ids.index(x)
        new_w = set(L[x]['newWords'])
        for j in range(i + 1, len(ids)):
            between = ids[i + 1:j + 1]
            if new_w and any(new_w & words[b] for b in between):
                break                      # a later task needs a word this task introduces
            cand = ids[:i] + ids[i + 1:j + 1] + [x] + ids[j + 1:]
            if not hard_rules_ok(cand, rows, tags):
                continue
            rs = seq_runs(cand, L)
            if any(set(run['ids']) - {x} <= set(r['ids']) and r['cat'] == run['cat'] and r['len'] >= run['len'] for r in rs):
                continue
            if len(rs) >= base_part:
                continue
            # day level must not get worse
            before, after_ids = dayctx(ids), dayctx(cand)
            if len(seq_runs(after_ids, L)) > len(seq_runs(before, L)):
                continue
            if j == len(ids) - 1:
                continue                   # the part's last task (the meaningful ending, R12/R27) stays last
            score = (len(rs), j - i)
            if best is None or score < best['score']:
                best = {'task': x, 'after': ids[j], 'from': i + 1, 'to': j + 1, 'score': score,
                        'partRunsBefore': base_part, 'partRunsAfter': len(rs),
                        'story': [k for k in [x] + between if DEP_RX.search(rows[k]['situation_az'])]}
    return best


def main():
    rows, csv_by, tags, D, parts = load()
    orders = moved_orders(parts)
    teachers = teach_sources()
    proper = proper_nouns(rows)
    words = {i: word_set(english_texts(rows[i]), proper) for i in rows}
    res = {}
    labels = {}
    for name, order in orders.items():
        course = [i for pid in parts for i in order[pid]]
        L = label_all(rows, csv_by, tags, course)
        labels[name] = L
        by, days = measure(order, parts, L)
        res[name] = {'counts': counts(by), 'byDay': by['day'], 'byPart': by['part'], 'days': days}
    L0, LA = labels['now'], labels['AC']
    # task-level shares
    share = {k: dict(Counter(v[k] for v in L0.values())) for k in ('action', 'think', 'tag')}
    share.update({k: sum(v[k] for v in L0.values()) for k in ('listen', 'longread', 'scene', 'hard')})
    # variety of actions per day (how many different actions; longest same action run)
    variety = {}
    for did, d in res['now']['days'].items():
        acts = [L0[i]['action'] for i in d['ids']]
        variety[did] = {'n': len(acts), 'distinct': len(set(acts)), 'acts': dict(Counter(acts)),
                        'distinctScreens': len({rows[i]['screen'] for i in d['ids']}),
                        'longest': max(n for _, n, _ in value_runs(acts))}
    # worst places (now) and whether they remain after AC
    pl = places(res['now']['byDay'], L0)
    ac_day_sets = [(r['cat'], frozenset(r['ids'])) for r in res['AC']['byDay']]
    for p in pl:
        p['remainsAfterAC'] = any(any(cat == r['cat'] and len(ids & frozenset(r['ids'])) >= 2 for cat, ids in ac_day_sets) for r in p['runs'])
    # fixes for part-level runs remaining after AC (searched on the AC order)
    ordAC = orders['AC']
    days_ac = res['AC']['days']
    fixes = []
    SKIP = {'a1_en_b1_v2_d1'}   # U1 D1: closed decision T9, not touched (as Agent C)
    for r in res['AC']['byPart']:
        pid = r['part']
        if pid in SKIP:
            fixes.append({'cat': r['cat'], 'part': pid, 'ids': r['ids'], 'len': r['len'], 'exam': r['exam'], 'fix': None, 'skip': 'T9'})
            continue
        did = parts[pid]['dayKey']

        def dayctx(new_ids, pid=pid, did=did):
            out = []
            for p in days_ac[did]['parts']:
                out += new_ids if p == pid else ordAC[p]
            return out
        f = find_fix(pid, ordAC[pid], r, LA, rows, tags, teachers, words, dayctx)
        if f:
            # re-score D for the whole course with this one move (new words move with the task)
            ids = list(ordAC[pid]); ids.remove(f['task']); ids.insert(ids.index(f['after']) + 1, f['task'])
            course = [i for p in parts for i in (ids if p == pid else ordAC[p])]
            L2 = label_all(rows, csv_by, tags, course)
            f['rescoredPartRuns'] = len(seq_runs(ids, L2))
            fb = {x['code'] for x in curve([LA[i]['D'] for i in ordAC[pid]])['flags']}
            fa = {x['code'] for x in curve([L2[i]['D'] for i in ids])['flags']}
            f['curveFlagsBefore'], f['curveFlagsAfter'] = sorted(fb), sorted(fa)
            f['rescoredOK'] = f['rescoredPartRuns'] < f['partRunsBefore'] and fa <= fb
        fixes.append({'cat': r['cat'], 'part': pid, 'ids': r['ids'], 'len': r['len'], 'exam': r['exam'],
                      'fix': {k: v for k, v in f.items() if k != 'score'} if f else None})
    # order after AC + accepted fixes, re-measured
    ordF = {k: list(v) for k, v in ordAC.items()}
    for f in fixes:
        x = f['fix']
        if x and x['task'] in FIX_ACCEPT and x['task'] in ordF[f['part']]:
            ids = ordF[f['part']]
            if ids.index(x['task']) < ids.index(x['after']):
                ids.remove(x['task']); ids.insert(ids.index(x['after']) + 1, x['task'])
    LF = label_all(rows, csv_by, tags, [i for p in parts for i in ordF[p]])
    byF, _ = measure(ordF, parts, LF)
    res['ACF'] = {'counts': counts(byF)}
    hard_ok = all(hard_rules_ok(ordF[p], rows, tags) for p in parts if hard_rules_ok(ordAC[p], rows, tags))
    now_sets = {(r['cat'], frozenset(r['ids'])) for r in res['now']['byPart']}
    ac_new = [{'cat': r['cat'], 'part': r['part'], 'ids': r['ids']} for r in res['AC']['byPart'] if (r['cat'], frozenset(r['ids'])) not in now_sets]
    ac_sets = {(r['cat'], frozenset(r['ids'])) for r in res['AC']['byPart']}
    ac_gone = [{'cat': r['cat'], 'part': r['part'], 'ids': r['ids']} for r in res['now']['byPart'] if (r['cat'], frozenset(r['ids'])) not in ac_sets]
    out = {'afterFixesOK': hard_ok, 'acNewPartRuns': ac_new, 'acGonePartRuns': ac_gone, 'thresholds': {k: v[1] for k, v in CATS.items()} | {'düşünmə (eyni)': THINK_WARN, 'D≥7 yan-yana': 2},
           'share': share, 'counts': {n: res[n]['counts'] for n in res},
           'worstPlaces': [{k: p[k] for k in ('day', 'ids', 'cats', 'hard', 'score', 'remainsAfterAC')} for p in pl[:15]],
           'placesTotal': len(pl), 'fixes': fixes,
           'variety': variety,
           'dayRunsNow': [{k: r[k] for k in ('cat', 'day', 'ids', 'len', 'cross')} for r in res['now']['byDay']]}
    path = os.path.join(OUT, 'C2_metrics.json')
    allm = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}
    allm['load'] = out
    allm.setdefault('meta', {})['load'] = 'tools/c2_load.py'
    json.dump(allm, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if '--print' in sys.argv:
        print(json.dumps({k: out[k] for k in ('thresholds', 'share', 'counts')}, ensure_ascii=False, indent=0))
        print('places', len(pl))
        for p in pl[:15]:
            print(p['score'], p['day'], p['cats'], p['ids'], 'hard', p['hard'], 'AC-dən sonra:', p['remainsAfterAC'])
        cats = list(CATS) + ['düşünmə: tanıma', 'düşünmə: anlama', 'düşünmə: xatırlama', 'düşünmə: cümlə', 'D≥7 yan-yana']
        cols = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6', 'imtahan', 'cəmi']
        for lvl in ('part', 'day'):
            for n in ('now', 'AC'):
                print('==', lvl, n, '|', ' | '.join(cols))
                for c in cats:
                    v = out['counts'][n][lvl].get(c, {})
                    print(c, '|', ' | '.join(str(v.get(k, 0)) for k in cols))
        print('AC new', ac_new); print('AC gone', ac_gone)
        print('fixes')
        for f in fixes:
            print(f['cat'], f['part'], f['ids'], '->', f['fix'])


if __name__ == '__main__':
    main()
