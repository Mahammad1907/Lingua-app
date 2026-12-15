"""Agent C: re-order proposals for the difficulty curve, tested on top of Agent A's 17 moves.

Usage:
  python3 -B c_moves.py            # evaluates A's moves + C's moves (MOVES_C), stores "moves" in ../C_metrics.json
  python3 -B c_moves.py --search   # also prints candidate moves for parts that still have a robust flag
Run c_cetinlik.py first (it writes C_metrics.json; this script adds the "moves" block).

Rules for a C move (same safety rule as Agent A):
  * a task only moves LATER inside its own part (words taught before it can only grow), never a teachCard source;
  * after the move: rules A1–A4 inside the part stay at 0, no new run of 3 same skills (A6), A's soft cost does not grow
    (one noted exception: u3d1_c05, +1 in U3 D1; the total still falls);
  * the targeted flag disappears and no new robust flag appears;
  * exams teach nothing, so there a task may also move earlier.
Agent A's own rhythm metrics (a_moves.measure) are compared before/after; moves that undo one of A's goals are kept
apart in MOVES_C_CONFLICT for the owner.
Difficulty is re-scored for every tried order (new words depend on order).
"""
import json
import os
import sys
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_common import OUT_DIR, build, proper_nouns, score_all, score, ALT_WEIGHTS  # noqa: E402
from c_cetinlik import curve, ALTS, alt_scores  # noqa: E402
from a_ritm import hard_soft, runs, teach_sources, GROUPS, DEP_RX  # noqa: E402
from a_moves import MOVES as A_MOVES, apply as a_apply, measure as a_measure  # noqa: E402
from a_common import build_sequences  # noqa: E402

OUT = os.path.join(OUT_DIR, 'C_metrics.json')
ROBUST = 3          # a flag counts as robust when it also shows in >= 3 of the 5 alternative weightings
SKIP_PARTS = {'a1_en_b1_v2_d1'}   # U1 D1: T9 (closed decision), not touched

# Chosen after reading the situations of each candidate (see --search output). Format as Agent A:
# (task, 'after', anchor, reason)
MOVES_C = [
    ('u2d2_c16', 'after', 'u2d2_c13', 'çətin dinləmə (uzun telefon nömrələri) hissəni açmasın'),
    ('u2d4_c16', 'after', 'u2d4_c15', 'zirvə çox tezdir; "can" dinləməsi istehsaldan əvvəl qalır'),
    ('u2d4_c12', 'after', 'u2d4_c13', 'zirvə çox tezdir; istehsal ortaya keçir'),
    ('u3d5b_c08', 'after', 'u3d5b_c12', 'mini dialoq hissəni açmasın'),
    ('d4_c11', 'after', 'd4_c12', 'pilot dərs ən çətin tapşırıqla bitməsin'),
    ('d6_c09', 'after', 'd6_c13', 'dərs ən çətin tapşırıqla bitməsin'),
    ('d7_c10', 'after', 'd7_c13', 'dərs ən çətin tapşırıqla bitməsin'),
    ('u3d1_c05', 'after', 'u3d1_c16', 'dərs ən çətin tapşırıqla bitməsin'),
    ('u3d2b_c16', 'after', 'u3d2b_c13', 'hissə ən çətin tapşırıqla bitməsin'),
    ('u4d2a_c12', 'after', 'u4d2b_c07', 'hissə ən çətin tapşırıqla bitməsin'),
    ('u4d5_c12', 'after', 'u4d5_c13', 'hissə ən çətin tapşırıqla bitməsin (zəif bayraq)'),
    ('d8_c10', 'after', 'd8_c11', 'zirvə çox tezdir'),
    ('u3d5b_c04', 'after', 'u3d5b_c14', 'zirvə çox tezdir; c06-dakı hekayədən əvvəl qalır'),
    ('u5d8_c06', 'after', 'u5d8_c10', 'zirvə çox tezdir'),
    ('u6d6_c06', 'after', 'u6d6_c09', 'zirvə çox tezdir'),
    ('d3_c07', 'after', 'd3_c13', 'zirvə çox tezdir'),
    ('u2d3a_c04', 'after', 'u2d3a_c06', 'zirvə çox tezdir'),
    ('u3d2a_c11', 'after', 'u3d2a_c13', 'zirvə çox tezdir'),
    ('u4d1_c07', 'after', 'u4d1_c15', 'hissə ən çətin tapşırıqla bitməsin; yazı ilə bitir'),
    ('u4d4_c11', 'after', 'u4d4_c13', 'A-nın u4d4_c09 köçürməsindən sonra zirvə çox tezdir'),
    ('u4d1_c09', 'after', 'u4d1_c17', 'çətin S2 hissəni açmasın'),
    ('u3d3a_c05', 'after', 'u3d3a_c13', 'zirvə çox tezdir'),
    # exams teach nothing, so a move EARLIER is allowed there
    ('u4x_c15', 'after', 'u4x_c07', 'imtahan ən çətin iki tapşırıqla bitməsin'),
    ('u1x_c05', 'after', 'u1x_c07', 'imtahanda zirvə çox tezdir'),
    ('u6x_c05', 'after', 'u6x_c09', 'imtahanda zirvə çox tezdir'),
]


# Moves that help the curve but undo one of Agent A's goals (U3 openings not always L1.tap,
# lesson parts ending with speaking/writing). Not in the main list: the owner chooses.
MOVES_C_CONFLICT = [
    ('u3d2a_c05', 'after', 'u3d2a_c07', 'A-nın u3d2a_c03 köçürməsi hissəni ən çətin S2 ilə açır; bu, açılışı yenə L1.tap edir'),
    ('u3d5a_c05', 'after', 'u3d5a_c12', 'A-nın u3d5a_c03 köçürməsi hissəni ən çətin oxu ilə açır; bu, açılışı yenə L1.tap edir'),
    ('u3d8_c04', 'after', 'u3d8_c05', 'A-nın u3d8_c03 köçürməsi dərsi çətin S1 ilə açır; bu, açılışı yenə L1.tap edir'),
    ('u4d4_c07', 'after', 'u4d4_c15', 'hissə ən çətin tapşırıqla bitməsin; amma danışıqla yox, oxu ilə bitir'),
]


PREFIX = {}


def prefix_sets(parts, proper, rows):
    """Words and modes seen before each part. A re-order inside earlier parts does not change this union."""
    sw, sm = set(), set()
    for pid, p in parts.items():
        PREFIX[pid] = (set(sw), set(sm))
        _, sw, sm = score_all(p['ids'], rows, proper, sw, sm)


def score_order(parts_ids, parts, proper, rows, only=None):
    sc = {}
    for pid in (only or parts):
        sub, _, _ = score_all(parts_ids[pid], rows, proper, *PREFIX[pid])
        sc.update(sub)
    return sc


def part_flags(ids, sc, rows):
    base = curve([score(sc[i][0]) for i in ids])
    alts = {k: {f['code'] for f in curve([alt_scores(sc[i][0], rows[i], sc[i][1])[k] for i in ids])['flags']} for k in ALTS}
    for f in base['flags']:
        f['ids'] = [ids[k - 1] for k in f['pos']]
        f['robust'] = sum(f['code'] in alts[k] for k in ALTS)
    return base


def evaluate(parts_ids, parts, proper, rows, unit_of):
    sc = score_order(parts_ids, parts, proper, rows)
    out = {}
    for pid in parts:
        ids = parts_ids[pid]
        cv = part_flags(ids, sc, rows)
        h, s = hard_soft(ids, rows, unit_of[pid])
        a6 = sum(1 for _, L, _ in runs([rows[i]['skill'] for i in ids]) if L >= 3)
        out[pid] = {'seq': cv['seq'], 'shape': cv['shape'], 'flags': cv['flags'], 'hard': h, 'soft': s, 'a6': a6,
                    'exam': parts[pid]['exam'], 'unit': unit_of[pid]}
    return out, sc


def day_flags(parts_ids, days, sc):
    """Day level (all parts of one lesson day in a row): flags, incl. hard pairs across a part boundary."""
    out = Counter()
    for did, d in days.items():
        if d.get('kind', 'lesson') != 'lesson':
            continue
        flat, bounds = [], []
        for pid in d['parts']:
            pid = pid['id'] if isinstance(pid, dict) else pid
            if flat:
                bounds.append(len(flat))
            flat.extend(parts_ids[pid])
        for f in curve([score(sc[i][0]) for i in flat], bounds)['flags']:
            out[f['code']] += 1
    return dict(out)


def totals(ev, exam=False):
    ev = {k: v for k, v in ev.items() if v['exam'] == exam}
    fl = [f for v in ev.values() for f in v['flags']]
    return {'partsWithFlag': sum(1 for v in ev.values() if v['flags']),
            'flags': len(fl), 'robustFlags': sum(1 for f in fl if f['robust'] >= ROBUST),
            'byCode': dict(Counter(f['code'] for f in fl)),
            'robustByCode': dict(Counter(f['code'] for f in fl if f['robust'] >= ROBUST)),
            'ideal': sum(1 for v in ev.values() if v['shape'] == 'ideal'),
            'hardRuleBreaks': sum(v['hard'] for v in ev.values()), 'softCost': sum(v['soft'] for v in ev.values()),
            'a6Runs': sum(v['a6'] for v in ev.values()),
            'byUnit': {f'U{u}': {'parts': sum(1 for v in ev.values() if v['unit'] == u),
                                 'robustFlags': sum(1 for v in ev.values() if v['unit'] == u for f in v['flags'] if f['robust'] >= ROBUST),
                                 'ideal': sum(1 for v in ev.values() if v['unit'] == u and v['shape'] == 'ideal')}
                       for u in sorted({v['unit'] for v in ev.values()})}}


def flagset(v):
    return {(f['code'], tuple(f['ids'])) for f in v['flags']}


def search(parts_ids, parts, proper, rows, unit_of, ev, teachers):
    """Best single LATER move per part with a robust flag."""
    res = []
    for pid, v in ev.items():
        if pid in SKIP_PARTS or v['exam'] or not any(f['robust'] >= ROBUST for f in v['flags']):
            continue
        ids = parts_ids[pid]
        base_rob = sum(1 for f in v['flags'] if f['robust'] >= ROBUST)
        cands = []
        for i, x in enumerate(ids):
            if x in teachers or any(x in g for g in GROUPS):
                continue
            for j in range(i + 1, len(ids)):
                new = ids[:i] + ids[i + 1:]
                new.insert(j, x)
                trial = dict(parts_ids)
                trial[pid] = new
                h, s = hard_soft(new, rows, unit_of[pid])
                a6 = sum(1 for _, L, _ in runs([rows[k]['skill'] for k in new]) if L >= 3)
                if h > v['hard'] or a6 > v['a6'] or s > v['soft']:
                    continue
                sc = score_order(trial, parts, proper, rows, only=[pid])
                cv = part_flags(new, sc, rows)
                rob = sum(1 for f in cv['flags'] if f['robust'] >= ROBUST)
                if rob >= base_rob:
                    continue
                cands.append((rob, len(cv['flags']), 0 if cv['shape'] == 'ideal' else 1, s, j - i, x, j, new, cv))
        cands.sort(key=lambda r: r[:5])
        res.append((pid, v, cands[:4]))
    return res


def apply_c(parts_ids, moves):
    out = {k: list(v) for k, v in parts_ids.items()}
    log = []
    for x, how, y, why in moves:
        pid = next(p for p, ids in out.items() if x in ids)
        ids = out[pid]
        i = ids.index(x)
        ids.remove(x)
        assert y in ids, (x, y)
        j = ids.index(y) + 1
        ids.insert(j, x)
        log.append({'task': x, 'after': y, 'part': pid, 'from': i + 1, 'to': j + 1, 'later': j > i, 'why': why})
    return out, log


def main():
    parts, days, order, pools, rows, by_id = build()
    proper = proper_nouns(rows)
    teachers = teach_sources()
    unit_of = {pid: p['unit'] for pid, p in parts.items()}
    base_ids = {pid: list(p['ids']) for pid, p in parts.items()}
    prefix_sets(parts, proper, rows)

    ev0, sc0 = evaluate(base_ids, parts, proper, rows, unit_of)
    a_ids, a_log = a_apply(base_ids, A_MOVES)
    evA, scA = evaluate(a_ids, parts, proper, rows, unit_of)

    # effect of each A move on C's flags (part level)
    a_effect = []
    for m in a_log:
        pid = m['part']
        before, after = flagset(ev0[pid]), flagset(evA[pid])
        new_rob = [f for f in evA[pid]['flags'] if (f['code'], tuple(f['ids'])) not in before and f['robust'] >= ROBUST]
        gone_rob = [f for f in ev0[pid]['flags'] if (f['code'], tuple(f['ids'])) not in after and f['robust'] >= ROBUST]
        a_effect.append({'task': m['task'], 'part': pid, 'seqBefore': ev0[pid]['seq'], 'seqAfter': evA[pid]['seq'],
                         'newRobustFlags': [[f['code'], f['ids']] for f in new_rob],
                         'removedRobustFlags': [[f['code'], f['ids']] for f in gone_rob]})

    c_ids, c_log = apply_c(a_ids, MOVES_C)
    evC, scC = evaluate(c_ids, parts, proper, rows, unit_of)
    x_ids, x_log = apply_c(c_ids, MOVES_C_CONFLICT)
    evX, scX = evaluate(x_ids, parts, proper, rows, unit_of)
    day_level = {'now': day_flags(base_ids, days, sc0), 'afterA': day_flags(a_ids, days, scA),
                 'afterAandC': day_flags(c_ids, days, scC), 'afterAandCandConflict': day_flags(x_ids, days, scX)}
    for m in x_log:
        pid = m['part']
        m['seqBefore'], m['seqAfter'] = evC[pid]['seq'], evX[pid]['seq']
        m['robustFlagsBefore'] = [f['code'] for f in evC[pid]['flags'] if f['robust'] >= ROBUST]
        m['robustFlagsAfter'] = [f['code'] for f in evX[pid]['flags'] if f['robust'] >= ROBUST]
        m['openEnd'] = [[rows[c_ids[pid][0]]['mode'], rows[c_ids[pid][-1]]['mode']], [rows[x_ids[pid][0]]['mode'], rows[x_ids[pid][-1]]['mode']]]
    # --search looks for further single moves on top of A's and C's moves
    if '--search' in sys.argv:
        for pid, v, cands in search(c_ids, parts, proper, rows, unit_of, evC, teachers):
            print('\n==', pid, v['seq'], [(f['code'], f['ids'], f['robust']) for f in v['flags']])
            print('   modes', [rows[i]['mode'] for i in c_ids[pid]])
            for rob, nf, ideal, s, dist, x, j, new, cv in cands:
                k = new.index(x)
                nxt = new[k + 1] if k + 1 < len(new) else None
                print('  move', x, '->', j + 1, 'after', new[k - 1], '| rob', rob, 'flags', nf, 'ideal', ideal == 0, 'soft', s,
                      '| seq', cv['seq'], [f['code'] for f in cv['flags']],
                      '| storyWord', bool(DEP_RX.search(rows[x]['situation_az'])) or bool(nxt and DEP_RX.search(rows[nxt]['situation_az'])))
                print('     moved :', rows[x]['situation_az'].replace('\n', ' ')[:150])
                print('     before:', rows[new[k - 1]]['situation_az'].replace('\n', ' ')[:150])
                if nxt:
                    print('     after :', rows[nxt]['situation_az'].replace('\n', ' ')[:150])

    for m in c_log:
        pid = m['part']
        m['teachSource'] = m['task'] in teachers
        m['seqBefore'], m['seqAfter'] = evA[pid]['seq'], evC[pid]['seq']
        m['flagsBefore'] = [[f['code'], f['ids'], f['robust']] for f in evA[pid]['flags']]
        m['flagsAfter'] = [[f['code'], f['ids'], f['robust']] for f in evC[pid]['flags']]
        m['modesAfter'] = [rows[i]['mode'] for i in c_ids[pid]]
        m['hardBeforeAfter'] = [evA[pid]['hard'], evC[pid]['hard']]
        m['softBeforeAfter'] = [evA[pid]['soft'], evC[pid]['soft']]
        m['a6BeforeAfter'] = [evA[pid]['a6'], evC[pid]['a6']]
        m['shapeBeforeAfter'] = [evA[pid]['shape'], evC[pid]['shape']]
    # every robust flag seen in any of the four orders, and where it is present
    def rob(ev):
        return {(pid, f['code'], tuple(f['ids'])): f['robust'] for pid, v in ev.items() for f in v['flags'] if f['robust'] >= ROBUST}
    stages = {'now': rob(ev0), 'afterA': rob(evA), 'afterAandC': rob(evC), 'afterAandCandConflict': rob(evX)}
    keys = sorted(set().union(*[set(v) for v in stages.values()]), key=lambda k: (list(parts).index(k[0]), k[1]))
    flag_track = [{'part': k[0], 'unit': unit_of[k[0]], 'exam': parts[k[0]]['exam'], 'code': k[1], 'ids': list(k[2]),
                   **{st_: stages[st_].get(k, 0) for st_ in stages}} for k in keys]
    moved_by_both = sorted({m[0] for m in A_MOVES} & {m[0] for m in MOVES_C})
    # Agent A's own rhythm metrics, A order vs A + C order (must not get worse)
    seqs, _, _ = build_sequences()
    a_metrics = {'afterA': a_measure(seqs, a_ids, rows), 'afterAandC': a_measure(seqs, c_ids, rows),
                 'afterAandCandConflict': a_measure(seqs, x_ids, rows)}
    # each conflict move alone on top of A + C: what it does to A's metrics
    keys_a = ('daysSameOpenAsPrev', 'lessonPartsOpenComprehension', 'lessonPartsCloseProduction', 'sameScreenSameActionInPart',
              'samePartnerPlaceAdjDay', 'compRuns3InPart')
    base_m = a_metrics['afterAandC']
    for mv, m in zip(MOVES_C_CONFLICT, x_log):
        one, _ = apply_c(c_ids, [mv])
        mm = a_measure(seqs, one, rows)
        m['aMetricDelta'] = {k: mm[k] - base_m[k] for k in keys_a if mm[k] != base_m[k]}
        m['u3L1tapOpens'] = [base_m['unitMaxSameOpen'][3], mm['unitMaxSameOpen'][3]]
    for v in a_metrics.values():
        v['inPartHardList'] = sorted(set(v['inPartHardList']))
        v['unitMaxSameOpen'] = {str(k): list(x) for k, x in v['unitMaxSameOpen'].items()}
    result = {
        'rule': 'only later moves inside one part; no teachCard source; A1–A4 = 0; no new A6 run; A soft cost does not grow',
        'robustMeans': f'flag also shows in >= {ROBUST} of {len(ALTS)} alternative weightings ({", ".join(ALTS)})',
        'totals': {'now': totals(ev0), 'afterA': totals(evA), 'afterAandC': totals(evC), 'afterAandCandConflict': totals(evX)},
        'examTotals': {'now': totals(ev0, True), 'afterAandC': totals(evC, True)},
        'dayLevelFlags': day_level,
        'aMovesEffect': a_effect,
        'cMoves': c_log,
        'cConflictMoves': x_log,
        'tasksMovedByBothAandC': moved_by_both,
        'aRhythmMetrics': a_metrics,
        'flagTrack': flag_track,
        'robustFlagsLeft': [[pid, f['code'], f['ids'], f['robust']] for pid, v in evC.items() for f in v['flags'] if f['robust'] >= ROBUST],
    }
    data = json.load(open(OUT, encoding='utf-8'))
    data['moves'] = result
    json.dump(data, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    print(json.dumps({k: result[k] for k in ('totals', 'examTotals', 'dayLevelFlags', 'tasksMovedByBothAandC')}, ensure_ascii=False, indent=1))
    for k in a_metrics['afterA']:
        if a_metrics['afterA'][k] != a_metrics['afterAandC'][k] or a_metrics['afterA'][k] != a_metrics['afterAandCandConflict'][k]:
            print(f'A metric {k:28s}', a_metrics['afterA'][k], '->', a_metrics['afterAandC'][k], '| +conflict', a_metrics['afterAandCandConflict'][k])
    print('conflict moves:')
    for m in x_log:
        print(' ', m['task'], m['seqBefore'], '->', m['seqAfter'], m['robustFlagsBefore'], '->', m['robustFlagsAfter'], m['openEnd'])
    print('A moves that add a robust C flag:')
    for e in a_effect:
        if e['newRobustFlags'] or e['removedRobustFlags']:
            print(' ', e['task'], e['part'], e['seqBefore'], '->', e['seqAfter'], 'new', e['newRobustFlags'], 'gone', e['removedRobustFlags'])
    print('C moves:')
    for m in c_log:
        print(' ', m['task'], m['part'], m['from'], '->', m['to'], m['seqBefore'], '->', m['seqAfter'],
              [f[0] for f in m['flagsBefore'] if f[2] >= ROBUST], '->', [f[0] for f in m['flagsAfter'] if f[2] >= ROBUST],
              'hard', m['hardBeforeAfter'], 'soft', m['softBeforeAfter'], 'a6', m['a6BeforeAfter'], 'teach', m['teachSource'])
    print('robust flags left:', len(result['robustFlagsLeft']))
    for r in result['robustFlagsLeft']:
        print('  ', r)


if __name__ == '__main__':
    main()
