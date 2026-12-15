"""Agent A: apply the proposed re-orders (MOVES) to a copy of the map order and re-measure.

Usage: python3 -B a_moves.py
Nothing is written to the map; it only prints before/after numbers used in A_ekran_ritmi.md
and stores them under "moves" in ../A_metrics.json (the file a_ritm.py writes; run a_ritm.py first).

A move = (task id, 'after', other id) or (task id, 'first'). Both tasks must be in the same part.
'later' = the task moves to a later position (only this task passes others -> words taught before it can only grow).
"""
import json
import os
import sys
from collections import Counter

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from a_common import V2, build_sequences, action_of, input_of  # noqa: E402
from a_ritm import annotate, runs, hard_soft, teach_sources, COMPREHENSION, GROUPS  # noqa: E402

OUT = os.path.join(V2, 'is/agilli/A_metrics.json')

# Chosen by reading the situations (story order kept). Each line: spot -> move.
MOVES = [
    # 1 U3 openings (8/8 days L1.tap): 3 days where the 2nd task is comprehension, a spiral skill or a review day
    ('u3d2a_c03', 'after', 'u3d2a_c05', ('u3d2a_c03',)),   # U3D2 opens with S2.qeyd (asks to spell: U2 spiral)
    ('u3d5a_c03', 'after', 'u3d5a_c05', ('u3d5a_c03',)),   # U3D5 opens with R1.kime (still "input first")
    ('u3d8_c03', 'after', 'u3d8_c04', ('u3d8_c03',)),     # U3D8 (unit conversation) opens with S1.ozun: meet first, then listen
    # 2 U1D5 drag x3 in the cafe
    ('d5_c11', 'after', 'd5_c07', ('d5_c06',)),
    # 3 U2D1a 4 comprehension tasks in a row
    ('u2d1a_c07', 'after', 'u2d1a_c10', ('u2d1a_c05',)),
    # 4 U5D3 tap x3 (c04 "you arrived at İlora's" must stay early, so c08 moves)
    ('u5d3_c08', 'after', 'u5d3_c10', ('u5d3_c04',)),   # also breaks the 4x DrawnScene room run (MONOTONLUQ §3.4)
    # 5 U3D7 S1 x3 across the part boundary, same woman, same table (part 1 keeps its spoken ending)
    ('u3d7_c09', 'after', 'u3d7_c16', ('u3d7_c14',)),
    # 7 U2D7 L1 x3 / tap x4 across the boundary
    ('u2d7b_c13', 'after', 'u2d7b_c07', ('u2d7b_c05',)),
    # 8+9 U3D2 L1 x3 and keyboard x3 across the boundaries
    ('u3d2a_c14', 'after', 'u3d2b_c03', ('u3d2a_c09', 'u3d2b_c03')),
    ('u3d2a_c15', 'after', 'u3d2a_c09', ('u3d2a_c09',)),   # U3D2: tap x3 across the first boundary
    # 10 U5D4 mic x3 across the boundary
    ('u5d4_c08', 'after', 'u5d4_c09', ('u5d4_c09',)),
    # 11 U1D7 W1 twice with Lamir in the chat
    ('d7_c07', 'after', 'd7_c08', ('d7_c08',)),
    # 13 U2D8 L1 twice with the same woman at the party
    ('u2d8_c04', 'after', 'u2d8_c14', ('u2d8_c03',)),
    # 14 U3D2b L1 twice at the airport
    ('u3d2b_c15', 'after', 'u3d2b_c14', ('u3d2b_c14',)),
    # 15 U5D1 W1 twice with Lamir in the chat
    ('u5d1_c06', 'after', 'u5d1_c07', ('u5d1_c07',)),
    # extra: the 2 part boundaries with the same mode (MONOTONLUQ §1 proposed mode changes; a move is enough)
    ('u3d5a_c08', 'after', 'u3d5a_c12', ('u3d5a_c12',)),   # U3D5: L1.kime | L1.kime -> S1.sekil | L1.kime
    ('u4d4_c09', 'after', 'u4d4_c12', ('u4d4_c15',)),     # U4D4: S1.cavab | S1.cavab -> S1.cavab | W1.cavab (part 1 still ends with speaking)
]
NOTES = {
    'u2d1b_c11': 'No move: c12 continues c11 (same chat). Mark both as one group, like d1_c11a/b.',
    'u5d1_c03': 'No safe re-order: the 2nd task of each U5 day is the new target phrase spoken or written first. Keep, or change the L1 mode (pedagogy decision).',
}


def apply(parts_ids, moves):
    out = {k: list(v) for k, v in parts_ids.items()}
    log = []
    for x, how, y, anchors in [(m[0], m[1], m[2], m[3]) for m in moves]:
        pid = next(p for p, ids in out.items() if x in ids)
        ids = out[pid]
        i = ids.index(x)
        ids.remove(x)
        if how == 'first':
            j = 0
        else:
            assert y in ids, (x, y, pid)
            j = ids.index(y) + 1
        ids.insert(j, x)
        log.append({'task': x, 'after': y, 'part': pid, 'from': i + 1, 'to': j + 1, 'later': j > i, 'anchors': list(anchors)})
    return out, log


def measure(seqs, parts_ids, rows):
    res = {'inPartHard': 0, 'inPartHardList': [], 'actionRuns3InPart': 0, 'actionRuns3Day': 0, 'compRuns3InPart': 0, 'compRuns4InPart': 0,
           'sameScreenSameActionInPart': 0, 'samePartnerPlaceAdjDay': 0, 'dayCrossBoundaryRule': 0, 'dayBoundarySameMode': 0,
           'openModes': Counter(), 'daysSameOpenAsPrev': 0, 'unitMaxSameOpen': {},
           'lessonPartsOpenComprehension': 0, 'lessonPartsCloseProduction': 0, 'roomSceneRun3Day': [], 'roomSceneRun3Part': []}
    prev = None
    for did, s in seqs.items():
        if s['kind'] == 'pool':
            continue
        unit = s['unit']
        plist = [(p['id'], parts_ids[p['id']]) for p in s['parts']]
        for pid, ids in plist:
            if s['kind'] == 'lesson':
                res['lessonPartsOpenComprehension'] += rows[ids[0]]['screen'] in COMPREHENSION
                res['lessonPartsCloseProduction'] += rows[ids[-1]]['screen'] not in COMPREHENSION
            room_p = ['room' if 'DrawnScene room' in rows[i].get('visual', '') else '-' for i in ids]
            for s0, L, v in runs(room_p, skip=('-',)):
                if L >= 3:
                    res['roomSceneRun3Part'].append([pid, L, ids[s0]])
            h, _ = hard_soft(ids, rows, unit)
            if h:
                res['inPartHard'] += h
                res['inPartHardList'].append(pid)
            a = annotate(ids, rows, unit)
            res['actionRuns3InPart'] += sum(1 for _, L, _ in runs(a['actions']) if L >= 3)
            comp = ['c' if x in COMPREHENSION else 'p' for x in a['screens']]
            res['compRuns3InPart'] += sum(1 for _, L, _ in runs(comp, skip=('p',)) if L >= 3)
            res['compRuns4InPart'] += sum(1 for _, L, _ in runs(comp, skip=('p',)) if L >= 4)
            for k in range(1, len(ids)):
                if a['screens'][k] == a['screens'][k - 1] and a['actions'][k] == a['actions'][k - 1] and not any(ids[k] in g and ids[k - 1] in g for g in GROUPS):
                    res['sameScreenSameActionInPart'] += 1
        if s['kind'] != 'lesson':
            continue
        flat = [i for _, ids in plist for i in ids]
        bounds, pos = [], 0
        for _, ids in plist[:-1]:
            pos += len(ids)
            bounds.append(pos)
        a = annotate(flat, rows, unit)
        res['actionRuns3Day'] += sum(1 for _, L, _ in runs(a['actions']) if L >= 3)
        for k in range(1, len(flat)):
            if a['partners'][k] == a['partners'][k - 1] != '-' and a['places'][k] == a['places'][k - 1] != '?':
                res['samePartnerPlaceAdjDay'] += 1
        for b in bounds:
            if a['modes'][b] == a['modes'][b - 1]:
                res['dayBoundarySameMode'] += 1
        for key in ('screens', 'inputs'):
            for s0, L, v in runs(a[key]):
                if L > 2 and (key == 'screens' or v != 'tap') and any(s0 < b <= s0 + L - 1 for b in bounds):
                    res['dayCrossBoundaryRule'] += 1
        room = ['room' if 'DrawnScene room' in rows[i].get('visual', '') else '-' for i in flat]
        for s0, L, v in runs(room, skip=('-',)):
            if L >= 3:
                res['roomSceneRun3Day'].append([did, L, flat[s0]])
        om = rows[flat[0]]['mode']
        res['openModes'][om] += 1
        if prev and prev[0] == unit and prev[1] == om:
            res['daysSameOpenAsPrev'] += 1
        prev = (unit, om)
    for u in range(1, 7):
        c = Counter(rows[[i for p in seqs[f'U{u}D{d}']['parts'] for i in parts_ids[p['id']]][0]]['mode'] for d in range(1, 9))
        res['unitMaxSameOpen'][u] = c.most_common(1)[0]
    res['openModes'] = dict(res['openModes'].most_common(5))
    return res


def main():
    seqs, parts, rows = build_sequences()
    teachers = teach_sources()
    base_ids = {k: p['ids'] for k, p in parts.items()}
    new_ids, log = apply(base_ids, MOVES)
    for m in log:
        m['teachSource'] = m['task'] in teachers
        m['oldModes'] = [rows[i]['mode'] for i in base_ids[m['part']]]
        m['newModes'] = [rows[i]['mode'] for i in new_ids[m['part']]]
    before = measure(seqs, base_ids, rows)
    after = measure(seqs, new_ids, rows)
    changed = {k: {'old': base_ids[k], 'new': new_ids[k]} for k in base_ids if base_ids[k] != new_ids[k]}
    print('moves', len(log), 'earlier', sum(not m['later'] for m in log), 'teachSource', sum(m['teachSource'] for m in log), 'parts changed', len(changed))
    for m in log:
        print(' ', m['task'], m['part'], m['from'], '->', m['to'], 'later' if m['later'] else 'EARLIER', 'TEACH' if m['teachSource'] else '')
        print('     ', ' '.join(m['newModes']))
    for k in before:
        print(f'{k:28s}', before[k], '->', after[k])
    if os.path.exists(OUT):
        d = json.load(open(OUT, encoding='utf-8'))
        d['moves'] = {'list': log, 'before': before, 'after': after, 'changedParts': changed}
        part_of = {i: k for k, v in base_ids.items() for i in v}
        for sp in d.get('worst15', []):
            sp['chosenMoves'] = [f"{m['task']} after {m['after']} (pos {m['from']}->{m['to']}, {m['part']})" for m in log if set(m['anchors']) & set(sp['ids'])]
            note = [v for k, v in NOTES.items() if k in sp['ids']]
            if note:
                sp['note'] = note[0]
        json.dump(d, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)


if __name__ == '__main__':
    main()
