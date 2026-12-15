"""Agent A: screen rhythm and monotony over the V2 map.

Usage:
  python3 -B a_ritm.py            # writes ../A_metrics.json and prints the numbers used in A_ekran_ritmi.md
Inputs are read-only (see a_common.py). Nothing in src/ is touched.

Unit of order:
  part   = one "Hissə" (CSV), tasks sorted by "Aktiv sıra" (85 = 79 lesson parts + 6 exams)
  lesson = all parts of one unit+day concatenated in CSV order (48 days)
  exam   = the exam part (6)
  pool   = u*_pool.json in file order (6). Pools are picked one by one at run time, so the order there is NOT what a learner sees.
Non-task cards (intro/word/teach/explain) are not in the data and are ignored.
"""
import json
import os
import re
import sys
from collections import Counter, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a_common import V2, ROOT, build_sequences, action_of, input_of, partner_of, place_of  # noqa: E402

OUT = os.path.join(V2, 'is/agilli/A_metrics.json')
COMPREHENSION = {'L1', 'R1'}
GROUPS = [{'d1_c11a', 'd1_c11b'}]  # one dialogue split in two cards (mechanics §5.6)


def runs(vals, skip=()):
    """List of (start, length, value) for maximal runs; values in skip break runs and are not counted."""
    out = []
    i = 0
    while i < len(vals):
        j = i
        while j + 1 < len(vals) and vals[j + 1] == vals[i]:
            j += 1
        if vals[i] not in skip:
            out.append((i, j - i + 1, vals[i]))
        i = j + 1
    return out


def max_run(vals, skip=()):
    rs = runs(vals, skip)
    if not rs:
        return (0, 0, None)
    return max(rs, key=lambda r: (r[1], -r[0]))


def teach_sources():
    """Task ids that are themselves a teachCard for some word (moving them could break check-taught)."""
    ids = set()
    rx = re.compile(r"teachCard:\s*'([a-z0-9_]+)'")
    for dp, _, fs in os.walk(os.path.join(ROOT, 'src/data')):
        for f in fs:
            if f.endswith('.ts'):
                ids.update(rx.findall(open(os.path.join(dp, f), encoding='utf-8').read()))
    return ids


def annotate(ids, rows, unit):
    ts = [rows[i] for i in ids]
    return {
        'screens': [t['screen'] for t in ts],
        'modes': [t['mode'] for t in ts],
        'actions': [action_of(t) for t in ts],
        'inputs': [input_of(t) for t in ts],
        'partners': [partner_of(t, unit) for t in ts],
        'places': [place_of(t) for t in ts],
        'skills': [t['skill'] for t in ts],
    }


def seq_metrics(sid, kind, unit, ids, rows, parts=None, title=''):
    a = annotate(ids, rows, unit)
    n = len(ids)
    rs = max_run(a['screens'])
    rm = max_run(a['modes'])
    ra = max_run(a['actions'])
    rp = max_run(a['partners'], skip=('-',))
    rl = max_run(a['places'], skip=('?',))
    pp = [f'{p}@{l}' if p != '-' and l != '?' else '-' for p, l in zip(a['partners'], a['places'])]
    rpp = max_run(pp, skip=('-',))
    comp = ['comp' if s in COMPREHENSION else 'prod' for s in a['screens']]
    rc = max_run(comp, skip=('prod',))
    adj = {'sameScreen': 0, 'sameScreenSameAction': 0, 'samePartner': 0, 'samePlace': 0, 'samePartnerPlace': 0, 'sameScene3': 0}
    adj_list = []
    for k in range(1, n):
        if a['screens'][k] == a['screens'][k - 1]:
            adj['sameScreen'] += 1
            if a['actions'][k] == a['actions'][k - 1]:
                adj['sameScreenSameAction'] += 1
                adj_list.append([ids[k - 1], ids[k], a['modes'][k - 1], a['modes'][k]])
        sp = a['partners'][k] == a['partners'][k - 1] and a['partners'][k] != '-'
        sl = a['places'][k] == a['places'][k - 1] and a['places'][k] != '?'
        adj['samePartner'] += sp
        adj['samePlace'] += sl
        adj['samePartnerPlace'] += sp and sl
        adj['sameScene3'] += sp and sl and a['actions'][k] == a['actions'][k - 1]
    action_runs = [{'action': v, 'len': L, 'ids': ids[s:s + L]} for s, L, v in runs(a['actions']) if L >= 3]
    comp_runs = [{'len': L, 'ids': ids[s:s + L], 'screens': a['screens'][s:s + L]} for s, L, v in runs(comp, skip=('prod',)) if L >= 3]
    m = {
        'id': sid, 'kind': kind, 'unit': unit, 'title': title, 'n': n,
        'ids': ids, 'screens': a['screens'], 'modes': a['modes'], 'actions': a['actions'],
        'partners': a['partners'], 'places': a['places'],
        'maxRunScreen': rs[1], 'maxRunScreenValue': rs[2], 'maxRunScreenIds': ids[rs[0]:rs[0] + rs[1]],
        'maxRunMode': rm[1], 'maxRunModeValue': rm[2],
        'maxRunAction': ra[1], 'maxRunActionValue': ra[2], 'maxRunActionIds': ids[ra[0]:ra[0] + ra[1]],
        'maxRunPartner': rp[1], 'maxRunPartnerValue': rp[2],
        'maxRunPlace': rl[1], 'maxRunPlaceValue': rl[2],
        'maxRunPartnerPlace': rpp[1], 'maxRunPartnerPlaceValue': rpp[2], 'maxRunPartnerPlaceIds': ids[rpp[0]:rpp[0] + rpp[1]] if rpp[1] else [],
        'maxRunComprehension': rc[1],
        'distinctScreens': len(set(a['screens'])), 'distinctModes': len(set(a['modes'])), 'distinctActions': len(set(a['actions'])),
        'adjacent': adj, 'sameScreenSameActionPairs': adj_list,
        'actionRuns3': action_runs, 'comprehensionRuns3': comp_runs,
        'open': {'id': ids[0], 'screen': a['screens'][0], 'mode': a['modes'][0], 'action': a['actions'][0]},
        'close': {'id': ids[-1], 'screen': a['screens'][-1], 'mode': a['modes'][-1], 'action': a['actions'][-1]},
    }
    if parts is not None and len(parts) > 1:
        b = []
        pos = 0
        for p in parts[:-1]:
            pos += len(p['ids'])
            x, y = pos - 1, pos
            b.append({'pair': [ids[x], ids[y]], 'sameScreen': a['screens'][x] == a['screens'][y], 'sameMode': a['modes'][x] == a['modes'][y], 'sameAction': a['actions'][x] == a['actions'][y], 'modes': [a['modes'][x], a['modes'][y]]})
        m['partBoundaries'] = b
        m['parts'] = [p['id'] for p in parts]
    return m


# ---------------- cost model used for re-order suggestions ----------------
def hard_soft(ids, rows, unit, bounds=()):
    """(hard, soft) for one ordered id list.
    hard = rule A1-A4 breaks inside a part (mechanics §5.3). Pairs/runs that only exist across a part
    boundary (index in bounds) are counted as soft, because a result screen sits between parts."""
    a = annotate(ids, rows, unit)
    hard = soft = 0
    n = len(ids)
    def crosses(s, L):
        return any(s < b <= s + L - 1 for b in bounds)
    for k in range(1, n):
        grp = any(ids[k] in g and ids[k - 1] in g for g in GROUPS)
        if a['modes'][k] == a['modes'][k - 1] and not grp:
            if k in bounds:
                soft += 8
            else:
                hard += 1                              # A1
        if a['screens'][k] == a['screens'][k - 1] and a['actions'][k] == a['actions'][k - 1] and not grp:
            soft += 3                                  # EKR-7 warning
        if a['partners'][k] == a['partners'][k - 1] != '-' and a['places'][k] == a['places'][k - 1] != '?':
            soft += 1
    for s, L, v in runs(a['screens']):
        if L > 2:
            if crosses(s, L):
                soft += 8 * (L - 2)
            else:
                hard += L - 2                          # A2
    for s, L, v in runs(a['inputs']):
        if v != 'tap' and L > 2:
            if crosses(s, L):
                soft += 8 * (L - 2)
            else:
                hard += L - 2                          # A3 / A4
    for s, L, v in runs(a['actions']):
        if L >= 3:
            soft += 10 * (L - 2)                       # same physical action 3+
    comp = ['c' if s in COMPREHENSION else 'p' for s in a['screens']]
    for s, L, v in runs(comp, skip=('p',)):
        if L >= 3:
            soft += 4 * (L - 2)                        # 3+ comprehension tasks with no production
    return hard, soft


def cost(ids, rows, unit, bounds=()):
    h, s = hard_soft(ids, rows, unit, bounds)
    return 100 * h + s


DEP_RX = re.compile(r'\b(yenə|indi|sonra|artıq|həmin|bayaq|əvvəlki|qayıdır|qayıtdı|davam)\b', re.I)


def spot_fixed(spot, ids, rows, unit):
    a = annotate(ids, rows, unit)
    pos = {x: k for k, x in enumerate(ids)}
    sid = spot['ids']
    if spot['type'] in ('sameScreenAction', 'boundarySameMode'):
        return abs(pos[sid[0]] - pos[sid[1]]) != 1 or (spot['type'] == 'boundarySameMode' and a['modes'][pos[sid[0]]] != a['modes'][pos[sid[1]]])
    if spot['type'] in ('actionRun', 'boundaryActionRun'):
        for s, L, v in runs(a['actions']):
            if L >= 3 and set(ids[s:s + L]) & set(sid) and v == spot.get('action'):
                if len(set(ids[s:s + L]) & set(sid)) >= 2:
                    return False
        return True
    if spot['type'] == 'comprehensionRun':
        comp = ['c' if s in COMPREHENSION else 'p' for s in a['screens']]
        for s, L, v in runs(comp, skip=('p',)):
            if L >= spot['len'] and len(set(ids[s:s + L]) & set(sid)) >= 3:
                return False
        return True
    if spot['type'] == 'boundaryRule':
        key = 'screens' if spot['rule'] == 'A2' else 'inputs'
        for s, L, v in runs(a[key]):
            if L > 2 and v == spot['value'] and len(set(ids[s:s + L]) & set(sid)) >= 2:
                return False
        return True
    if spot['type'] == 'openingPattern':
        return ids[0] != sid[0]
    if spot['type'] == 'partnerPlaceRun':
        pp = [f"{p}@{l}" for p, l in zip(a['partners'], a['places'])]
        for s, L, v in runs(pp):
            if L >= 4 and len(set(ids[s:s + L]) & set(sid)) >= 3:
                return False
        return True
    return False


def suggest(parts, part_index, rows, unit, teachers, spot, allow_open=False):
    """Best single move inside one part that fixes the spot.
    Safe move = a task that is not a teachCard source moves LATER (taught words before it can only grow).
    Earlier moves are returned only if no safe move exists, flagged later=False (check-taught needed)."""
    def flat(k_new=None, new=None):
        return [i for k, p in enumerate(parts) for i in (new if k == k_new else p['ids'])]
    bounds = []
    pos = 0
    for p in parts[:-1]:
        pos += len(p['ids'])
        bounds.append(pos)
    base_ids = flat()
    bh, bs = hard_soft(base_ids, rows, unit, bounds)
    p_ids = parts[part_index]['ids']
    cands = []
    for i, x in enumerate(p_ids):
        if x in teachers or any(x in g for g in GROUPS):
            continue
        if i == 0 and not allow_open:
            continue
        for j in range(len(p_ids)):
            if j == i or (j == 0 and not allow_open):
                continue
            new = p_ids[:i] + p_ids[i + 1:]
            new.insert(j, x)
            all_ids = flat(part_index, new)
            if not spot_fixed(spot, all_ids, rows, unit):
                continue
            h, s_ = hard_soft(all_ids, rows, unit, bounds)
            if h > bh or s_ >= bs:
                continue
            cands.append((0 if j > i else 1, s_, h, abs(j - i), x, i, j, new))
    if not cands:
        return {'base': [bh, bs], 'move': None}
    cands.sort(key=lambda r: (r[0], r[2], r[1], r[3]))
    later, s_, h, dist, x, i, j, new = cands[0]
    return {'base': [bh, bs], 'new': [h, s_], 'move': x, 'from': i + 1, 'to': j + 1, 'later': later == 0,
            'after': new[j - 1] if j > 0 else None, 'before': new[j + 1] if j + 1 < len(new) else None,
            'part': parts[part_index]['id'], 'newOrder': new, 'storyWord': bool(DEP_RX.search(rows[x]['situation_az'])),
            'newModes': [rows[k]['mode'] for k in new], 'oldModes': [rows[k]['mode'] for k in p_ids]}


def main():
    seqs, parts, rows = build_sequences()
    teachers = teach_sources()
    lessons, part_list = [], []
    for s in seqs.values():
        m = seq_metrics(s['id'], s['kind'], s['unit'], s['ids'], rows, s['parts'], s['title'])
        m['day'] = s['day']
        lessons.append(m)
    for key, p in parts.items():
        kind = 'exam-part' if p['exam'] else 'part'
        m = seq_metrics(key, kind, p['unit'], p['ids'], rows, None, p['title'])
        m['day'] = p['day']
        part_list.append(m)

    L = [m for m in lessons if m['kind'] == 'lesson']
    X = [m for m in lessons if m['kind'] == 'exam']
    P = [m for m in lessons if m['kind'] == 'pool']
    LP = [m for m in part_list if m['kind'] == 'part']
    XP = [m for m in part_list if m['kind'] == 'exam-part']
    seq_parts = LP + XP

    S = {}
    # --- verification of MONOTONLUQ §1 numbers (parts = 79 lesson parts + 6 exams) ---
    S['parts'] = {'lessonParts': len(LP), 'examParts': len(XP)}
    S['adjSameMode'] = sum(1 for m in seq_parts for k in range(1, m['n']) if m['modes'][k] == m['modes'][k - 1])
    sc = Counter()
    for m in seq_parts:
        for k in range(1, m['n']):
            if m['screens'][k] == m['screens'][k - 1]:
                sc[m['screens'][k]] += 1
    S['adjSameScreen'] = dict(sc)
    S['adjSameScreenTotal'] = sum(sc.values())
    sa = Counter()
    for m in seq_parts:
        for x in m['sameScreenSameActionPairs']:
            sa[rows[x[0]]['screen']] += 1
    S['adjSameScreenSameAction'] = dict(sa)
    S['adjSameScreenSameActionTotal'] = sum(sa.values())
    S['partsScreenRun3'] = sum(1 for m in seq_parts if m['maxRunScreen'] >= 3)
    S['partsMicRun3'] = sum(1 for m in seq_parts for s, Ln, v in runs([input_of(rows[i]) for i in m['ids']]) if v == 'mic' and Ln >= 3)
    S['partsKbdRun3'] = sum(1 for m in seq_parts for s, Ln, v in runs([input_of(rows[i]) for i in m['ids']]) if v == 'keyboard' and Ln >= 3)
    S['avgDistinctModesLessonPart'] = round(sum(m['distinctModes'] for m in LP) / len(LP), 2)
    S['avgDistinctScreensLessonPart'] = round(sum(m['distinctScreens'] for m in LP) / len(LP), 2)
    S['avgDistinctModesDay'] = round(sum(m['distinctModes'] for m in L) / len(L), 2)
    S['minDistinctModesDay'] = min((m['distinctModes'], m['id']) for m in L)
    S['daysWith5Modes'] = [m['id'] for m in L if m['distinctModes'] <= 5]
    S['lessonPartsModeTwice'] = sum(1 for m in LP if max(Counter(m['modes']).values()) >= 2)

    # --- new measures ---
    S['actionsCourse'] = dict(Counter(a for m in L + X for a in m['actions']))
    def runs_of(ms, min_len=3):
        out = []
        for m in ms:
            for r in m['actionRuns3']:
                if r['len'] >= min_len:
                    out.append({'seq': m['id'], **r})
        return out
    S['actionRuns3_parts'] = runs_of(seq_parts)
    S['actionRuns3_partsByAction'] = dict(Counter(r['action'] for r in S['actionRuns3_parts']))
    S['actionRuns3_days'] = runs_of(L)
    S['actionRuns3_daysCrossBoundary'] = []
    for m in L:
        if len(m.get('parts', [])) < 2:
            continue
        part_of = {}
        for p in seqs[m['id']]['parts']:
            for i in p['ids']:
                part_of[i] = p['id']
        for r in m['actionRuns3']:
            if len({part_of[i] for i in r['ids']}) > 1:
                S['actionRuns3_daysCrossBoundary'].append({'seq': m['id'], **r})
    S['comprehensionRuns3_parts'] = [{'seq': m['id'], **r} for m in seq_parts for r in m['comprehensionRuns3']]
    S['maxRunActionHist_parts'] = dict(Counter(m['maxRunAction'] for m in seq_parts))
    S['maxRunActionHist_days'] = dict(Counter(m['maxRunAction'] for m in L))
    S['maxRunScreenHist_days'] = dict(Counter(m['maxRunScreen'] for m in L))
    S['maxRunModeHist_days'] = dict(Counter(m['maxRunMode'] for m in L))

    # boundaries inside a day
    bnd = [b for m in L for b in m.get('partBoundaries', [])]
    S['dayBoundaries'] = {'n': len(bnd), 'sameScreen': sum(b['sameScreen'] for b in bnd), 'sameMode': sum(b['sameMode'] for b in bnd), 'sameAction': sum(b['sameAction'] for b in bnd),
                          'sameModePairs': [b['pair'] + b['modes'] for b in bnd if b['sameMode']]}

    # partner / place
    S['adjSamePartner_days'] = sum(m['adjacent']['samePartner'] for m in L)
    S['adjSamePlace_days'] = sum(m['adjacent']['samePlace'] for m in L)
    S['adjSamePartnerPlace_days'] = sum(m['adjacent']['samePartnerPlace'] for m in L)
    S['adjSameScene3_days'] = sum(m['adjacent']['sameScene3'] for m in L)
    S['adjPairs_days'] = sum(m['n'] - 1 for m in L)
    S['partnerPlaceRun4_days'] = [{'seq': m['id'], 'len': m['maxRunPartnerPlace'], 'value': m['maxRunPartnerPlaceValue'], 'ids': m['maxRunPartnerPlaceIds']} for m in L if m['maxRunPartnerPlace'] >= 4]
    S['partnerRun4_days'] = [{'seq': m['id'], 'len': m['maxRunPartner'], 'value': m['maxRunPartnerValue']} for m in L if m['maxRunPartner'] >= 4]
    S['placeRun5_days'] = [{'seq': m['id'], 'len': m['maxRunPlace'], 'value': m['maxRunPlaceValue']} for m in L if m['maxRunPlace'] >= 5]
    S['placeUnknown'] = sum(1 for m in L + X + P for p in m['places'] if p == '?')
    S['partnerNone'] = sum(1 for m in L + X + P for p in m['partners'] if p == '-')
    S['tasksAll'] = sum(m['n'] for m in L + X + P)

    # openings / closings
    def oc(ms, key):
        return {'screen': dict(Counter(m[key]['screen'] for m in ms)), 'mode': dict(Counter(m[key]['mode'] for m in ms).most_common(6)), 'action': dict(Counter(m[key]['action'] for m in ms))}
    S['open_days'] = oc(L, 'open')
    S['close_days'] = oc(L, 'close')
    S['open_lessonParts'] = oc(LP, 'open')
    S['close_lessonParts'] = oc(LP, 'close')
    S['open_exams'] = oc(X, 'open')
    S['close_exams'] = oc(X, 'close')
    S['open_byUnit_days'] = {u: [m['open']['screen'] for m in L if m['unit'] == u] for u in range(1, 7)}
    S['close_byUnit_days'] = {u: [m['close']['screen'] for m in L if m['unit'] == u] for u in range(1, 7)}
    S['open_byUnit_parts'] = {u: dict(Counter(m['open']['screen'] for m in LP if m['unit'] == u)) for u in range(1, 7)}
    S['close_byUnit_parts'] = {u: dict(Counter(m['close']['screen'] for m in LP if m['unit'] == u)) for u in range(1, 7)}
    S['open_skill_parts'] = dict(Counter('anlama' if m['open']['screen'] in COMPREHENSION else 'istehsal' for m in LP))
    S['close_skill_parts'] = dict(Counter('anlama' if m['close']['screen'] in COMPREHENSION else 'istehsal' for m in LP))
    # same opening mode on consecutive days
    prev = None
    S['consecutiveDaysSameOpenMode'] = []
    S['consecutiveDaysSameCloseMode'] = []
    for m in L:
        if prev and prev['unit'] == m['unit']:
            if prev['open']['mode'] == m['open']['mode']:
                S['consecutiveDaysSameOpenMode'].append([prev['id'], m['id'], m['open']['mode']])
            if prev['close']['mode'] == m['close']['mode']:
                S['consecutiveDaysSameCloseMode'].append([prev['id'], m['id'], m['close']['mode']])
        prev = m
    S['dayOpenEqualsCloseMode'] = [[m['id'], m['open']['mode']] for m in L if m['open']['mode'] == m['close']['mode']]
    S['openL1tapByUnit_days'] = {u: sum(1 for m in L if m['unit'] == u and m['open']['mode'] == 'L1.tap') for u in range(1, 7)}
    S['openComprehensionByUnit_days'] = {u: sum(1 for m in L if m['unit'] == u and m['open']['screen'] in COMPREHENSION) for u in range(1, 7)}
    S['closeProductionByUnit_days'] = {u: sum(1 for m in L if m['unit'] == u and m['close']['screen'] not in COMPREHENSION) for u in range(1, 7)}
    S['examTopMode'] = {m['id']: Counter(m['modes']).most_common(2) for m in X}
    # pools
    S['pools'] = {m['id']: {'n': m['n'], 'distinctModes': m['distinctModes'], 'topMode': Counter(m['modes']).most_common(1)[0], 'maxRunMode': m['maxRunMode'], 'maxRunScreen': m['maxRunScreen'], 'maxRunAction': m['maxRunAction']} for m in P}

    # per unit table
    U = {}
    for u in range(1, 7):
        lu = [m for m in L if m['unit'] == u]
        pu = [m for m in LP if m['unit'] == u]
        U[u] = {
            'days': len(lu), 'tasks': sum(m['n'] for m in lu), 'parts': len(pu),
            'avgDistinctScreensDay': round(sum(m['distinctScreens'] for m in lu) / len(lu), 1),
            'avgDistinctModesDay': round(sum(m['distinctModes'] for m in lu) / len(lu), 1),
            'maxRunScreenDay': max(m['maxRunScreen'] for m in lu),
            'maxRunModeDay': max(m['maxRunMode'] for m in lu),
            'maxRunActionDay': max(m['maxRunAction'] for m in lu),
            'actionRuns3Parts': sum(len(m['actionRuns3']) for m in pu),
            'actionRuns3Days': sum(len(m['actionRuns3']) for m in lu),
            'sameScreenSameActionParts': sum(m['adjacent']['sameScreenSameAction'] for m in pu),
            'samePartnerPlacePctDays': round(100 * sum(m['adjacent']['samePartnerPlace'] for m in lu) / sum(m['n'] - 1 for m in lu), 1),
            'compRuns3Parts': sum(len(m['comprehensionRuns3']) for m in pu),
            'openScreens': dict(Counter(m['open']['screen'] for m in pu)),
            'closeScreens': dict(Counter(m['close']['screen'] for m in pu)),
        }
    S['byUnit'] = U

    # ---------------- worst spots ----------------
    # Score (higher = worse). In-part problems weigh more than problems that only exist across a part
    # boundary, because a result screen ("Növbəti hissə ...") sits between two parts.
    spots = []
    part_by_id = {m['id']: m for m in seq_parts}
    part_of_task = {i: m['id'] for m in seq_parts for i in m['ids']}
    day_of_part = {}
    for m in L:
        for k, p in enumerate(seqs[m['id']]['parts']):
            day_of_part[p['id']] = (m['id'], k)

    def pp_same(a, k):
        return a['partners'][k] == a['partners'][k - 1] != '-' and a['places'][k] == a['places'][k - 1] != '?'

    for m in seq_parts:
        a = annotate(m['ids'], rows, m['unit'])
        for r in m['actionRuns3']:
            s0 = m['ids'].index(r['ids'][0])
            seg = list(range(s0, s0 + r['len']))
            extra = sum(1 for k in seg[1:] if a['screens'][k] == a['screens'][k - 1]) + sum(1 for k in seg[1:] if pp_same(a, k))
            spots.append({'type': 'actionRun', 'ids': r['ids'], 'action': r['action'], 'len': r['len'], 'score': 20 + 10 * (r['len'] - 3) + 2 * extra})
        for r in m['comprehensionRuns3']:
            s0 = m['ids'].index(r['ids'][0])
            seg = list(range(s0, s0 + r['len']))
            extra = sum(1 for k in seg[1:] if pp_same(a, k))
            spots.append({'type': 'comprehensionRun', 'ids': r['ids'], 'len': r['len'], 'score': (18 if r['len'] >= 4 else 8) + 2 * extra})
        for x in m['sameScreenSameActionPairs']:
            k = m['ids'].index(x[1])
            same_p = a['partners'][k] == a['partners'][k - 1] != '-'
            same_l = a['places'][k] == a['places'][k - 1] != '?'
            spots.append({'type': 'sameScreenAction', 'ids': x[:2], 'len': 2, 'score': 5 + 3 * same_p + 3 * same_l})
        if m['maxRunPartnerPlace'] >= 4:
            spots.append({'type': 'partnerPlaceRun', 'ids': m['maxRunPartnerPlaceIds'], 'len': m['maxRunPartnerPlace'], 'score': 4 * (m['maxRunPartnerPlace'] - 2)})
    for m in L:
        a = annotate(m['ids'], rows, m['unit'])
        for key, lim in (('screens', 2), ('inputs', 2)):
            for s0, Ln, v in runs(a[key]):
                if Ln > lim and (key == 'screens' or v != 'tap'):
                    ids_ = m['ids'][s0:s0 + Ln]
                    if len({part_of_task[i] for i in ids_}) > 1:
                        spots.append({'type': 'boundaryRule', 'rule': 'A2' if key == 'screens' else ('A3' if v == 'mic' else 'A4'), 'value': v, 'ids': ids_, 'len': Ln,
                                      'score': 15 + (3 if m['maxRunPartnerPlace'] >= 3 and set(ids_) & set(m['maxRunPartnerPlaceIds']) else 0)})
    for r in S['actionRuns3_daysCrossBoundary']:
        if r['action'] in ('tap', 'drag'):
            spots.append({'type': 'boundaryActionRun', 'ids': r['ids'], 'action': r['action'], 'len': r['len'], 'score': 10 + 4 * (r['len'] - 3)})
    for b in bnd:
        if b['sameMode']:
            spots.append({'type': 'boundarySameMode', 'ids': b['pair'], 'len': 2, 'score': 9})

    for sp in spots:
        sp['detail'] = {'modes': [rows[i]['mode'] for i in sp['ids']], 'actions': [action_of(rows[i]) for i in sp['ids']],
                        'partners': [partner_of(rows[i], int(rows[i]['id'][1]) if rows[i]['id'][0] == 'u' else 1) for i in sp['ids']],
                        'places': [place_of(rows[i]) for i in sp['ids']], 'parts': [part_of_task[i] for i in sp['ids']]}
    # merge spots that share ids: keep the highest score, list the others in 'also'
    spots.sort(key=lambda x: -x['score'])
    merged = []
    for sp in spots:
        hit = next((mm for mm in merged if set(mm['ids']) & set(sp['ids'])), None)
        if hit:
            hit.setdefault('also', []).append(sp['type'] + ':' + ','.join(sp['ids']))
            continue
        merged.append(sp)
    for sp in merged:
        pids = [part_of_task[i] for i in sp['ids']]
        sp['part'] = pids[0]
        unit = part_by_id[pids[0]]['unit']
        if pids[0] in day_of_part:
            did = day_of_part[pids[0]][0]
            parts_full = seqs[did]['parts']
            sp['day'] = did
            ks = sorted({day_of_part[p][1] for p in pids})
        else:
            parts_full = [{'id': pids[0], 'ids': part_by_id[pids[0]]['ids']}]
            sp['day'] = None
            ks = [0]
        best = None
        for allow_open in (False, True):
            for kk in ks:
                sg = suggest(parts_full, kk, rows, unit, teachers, sp, allow_open=allow_open)
                if sg.get('move'):
                    sg['opensChanged'] = allow_open
                    key_ = (0 if sg['later'] else 1, sg['new'][0], sg['new'][1])
                    if best is None or key_ < best[0]:
                        best = (key_, sg)
            if best and best[1]['later']:
                break
        sp['autoSuggestion'] = best[1] if best else None
    # opening pattern: one spot per unit where >=5 of 8 days open with the same mode
    for u in range(1, 7):
        lu = [m for m in L if m['unit'] == u]
        mode, cnt = Counter(m['open']['mode'] for m in lu).most_common(1)[0]
        if cnt < 5:
            continue
        per_day = []
        for m in lu:
            if m['open']['mode'] != mode:
                continue
            parts_full = seqs[m['id']]['parts']
            first = parts_full[0]['ids']
            bounds, pos = [], 0
            for p in parts_full[:-1]:
                pos += len(p['ids'])
                bounds.append(pos)
            bh, bs = hard_soft(m['ids'], rows, u, bounds)
            opts = []
            for j in range(1, len(first)):
                new = first[1:]
                new.insert(j, first[0])
                if first[0] in teachers:
                    break
                all_ids = new + [i for p in parts_full[1:] for i in p['ids']]
                h, s_ = hard_soft(all_ids, rows, u, bounds)
                if h > bh or rows[new[0]]['mode'] == mode:
                    continue
                opts.append((s_ - bs, j, new))
            opts.sort(key=lambda r: (r[0], r[1]))
            if opts:
                d, j, new = opts[0]
                per_day.append({'day': m['id'], 'opener': first[0], 'moveTo': j + 1, 'newOpener': new[0], 'newOpenerMode': rows[new[0]]['mode'], 'softDelta': d,
                                'part': parts_full[0]['id'], 'oldModes': [rows[k]['mode'] for k in first], 'newModes': [rows[k]['mode'] for k in new]})
            else:
                per_day.append({'day': m['id'], 'opener': first[0], 'moveTo': None})
        merged.append({'type': 'openingPattern', 'unit': u, 'mode': mode, 'count': cnt, 'ids': [m['open']['id'] for m in lu if m['open']['mode'] == mode],
                       'len': cnt, 'score': 3 * cnt, 'perDay': per_day, 'part': None, 'day': None, 'autoSuggestion': None,
                       'detail': {'modes': [mode] * cnt}})
    merged.sort(key=lambda x: -x['score'])
    S['spotsTotal'] = len(merged)
    S['spotsByType'] = dict(Counter(s['type'] for s in merged))
    S['spotsAll'] = [{k: v for k, v in sp.items() if k not in ('autoSuggestion', 'perDay')} | {'autoMove': (sp.get('autoSuggestion') or {}).get('move')} for sp in merged]
    worst = merged[:15]

    meta = {
        'generatedBy': 'docs/ekran-v2/is/agilli/tools/a_ritm.py (+ a_common.py)',
        'sources': ['docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv', 'docs/ekran-v2/is/map/out/*.json'],
        'order': 'Hissə in CSV order, tasks by Aktiv sıra; lesson = unit+day parts concatenated; pools = file order (not play order)',
        'action': 'speak = S1/S2/S3; type = W1 or L1 with keyboard; drag/tap = L1/R1 by verbs in learner_action',
        'partner': 'first named İlora/Lamir/Tessa in situation_az, else main partner voice (girl=İlora, boy=Lamir, friend=Tessa from U4), else "-"',
        'place': 'earliest keyword in situation_az (a_common.PLACES), "?" if none',
        'note': 'Non-task cards (word/teach/explain) are not in the data. Nothing was checked on a phone.',
        'teachSourceTasksExcludedFromMoves': len(teachers & set(rows)),
    }
    out = {'meta': meta, 'summary': S, 'lessons': lessons, 'parts': part_list, 'worst15': worst}
    with open(OUT, 'w', encoding='utf-8') as fh:
        json.dump(out, fh, ensure_ascii=False, indent=1)
    print(json.dumps(S, ensure_ascii=False, indent=None, default=str)[:20000])
    print('\n=== WORST 15 ===')
    for i, sp in enumerate(worst, 1):
        print(i, sp['type'], sp.get('rule', ''), sp.get('action', sp.get('value', '')), sp['len'], sp['score'], sp['ids'], sp.get('also'))
        print('   ', json.dumps(sp['detail'], ensure_ascii=False))
        sg = sp.get('autoSuggestion')
        for pdx in sp.get('perDay', []):
            print('    open', pdx)
        if sg:
            print('    move', sg['move'], sg['part'], sg['from'], '->', sg['to'], 'later' if sg['later'] else 'EARLIER', 'open' if sg.get('opensChanged') else '', 'hard/soft', sg['base'], '->', sg['new'], 'story' if sg['storyWord'] else '')
            print('    old', sg['oldModes'])
            print('    new', sg['newModes'])
        else:
            print('    no move')


if __name__ == '__main__':
    main()
