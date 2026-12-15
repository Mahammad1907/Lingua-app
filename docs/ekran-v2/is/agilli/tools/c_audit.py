"""Agent C: spot check of the text parser (options and targets read from the Azerbaijani task text).

Usage:
  python3 -B c_audit.py           # result of both samples
  python3 -B c_audit.py --show    # also prints every sampled task with the parsed numbers
Two fixed random samples of 30 recognition tasks (L1/R1, not L1.qeyd) from the 640 lesson + exam tasks:
  seed 2026 = tuning sample: read first; the parser rules were fixed after reading it (so it is no fair test);
  seed 2027 = test sample: drawn after the fixes, without the 2026 tasks, read once; its result is the error rate.
VERDICT holds the result of reading each task by hand:
  'ok' options and targets match the text;  'opt' options off;  'tgt' targets off;  'both' both off.
"""
import os
import random
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_common import build, options_count, targets_count  # noqa: E402

N = 30
VERDICT = {
    2026: {   # tuning sample, read again after the fixes
        'u1x_c11': 'ok', 'u3d2a_c11': 'ok', 'u4d1_c16': 'ok', 'u4d2a_c09': 'ok', 'u5d1_c03': 'ok',
        'u6d3_c09': 'ok', 'u1x_c02': 'ok', 'u6d5_c10': 'ok', 'u2d6_c16': 'ok', 'u6d6_c10': 'ok',
        'u4d6_c17': 'ok', 'u4d8_c06': 'ok', 'u4d4_c03': 'ok', 'u3d6_c03': 'ok', 'u5d7_c11': 'ok',
        'u4d4_c16': 'ok', 'u4d3_c16': 'ok', 'u6d2_c03': 'ok', 'u5d5_c06': 'ok', 'u5d7_c06': 'ok',
        'u5d6_c11': 'ok', 'u4d1_c03': 'ok', 'u5d5_c27': 'ok', 'u5d7_c03': 'ok', 'u4d6_c03': 'ok',
        'u3d7_c07': 'ok', 'u2d7a_c17': 'ok', 'd2_c04': 'ok', 'u4d7_c09': 'ok', 'd7_c09': 'ok',
    },
    2027: {   # test sample; notes: u3d3a_c13 3 notes for 2 fields (parsed 2 options); u5d2_c11 taps 2 open questions;
              # u2d5_c03 moves 2 cards; u6d1_c09 has 3 choices (Tessa, Ilora, keep), parsed 4
        'u1x_c14': 'ok', 'u4d1_c17': 'ok', 'd8_c05': 'ok', 'd3_c08': 'ok', 'u5d5_c09': 'ok',
        'u3d3a_c13': 'opt', 'u6d7_c09': 'ok', 'u3d7_c03': 'ok', 'u5d4_c03': 'ok', 'u2d5_c09': 'ok',
        'u3d6_c14': 'ok', 'u6d8_c03': 'ok', 'u3d4_c09': 'ok', 'u5d2_c11': 'tgt', 'u2d5_c03': 'tgt',
        'u3d1_c10': 'ok', 'u3d2a_c03': 'ok', 'u5d8_c03': 'ok', 'u5d3_c08': 'ok', 'd8_c03': 'ok',
        'u5d4_c23': 'ok', 'u5d5_c23': 'ok', 'u3d3b_c17': 'ok', 'u3d2b_c14': 'ok', 'd7_c02': 'ok',
        'u2x_c10': 'ok', 'u6x_c06': 'ok', 'u6d1_c09': 'opt', 'u3d8_c06': 'ok', 'u4d4_c07': 'ok',
    },
}
BEFORE_FIX_2026 = {   # tuning sample, first reading (before the fixes)
   'u1x_c11': 'tgt', 'u4d1_c16': 'opt', 'u6d3_c09': 'both', 'u6d5_c10': 'both', 'u2d6_c16': 'opt',
                   'u4d6_c17': 'opt', 'u4d8_c06': 'tgt', 'u4d3_c16': 'opt', 'u5d6_c11': 'opt', 'u4d6_c03': 'opt',
                   'd7_c09': 'tgt'}


def samples():
    parts, days, order, pools, rows, by_id = build()
    rec = sorted(i for i in order if rows[i]['screen'] in ('L1', 'R1') and rows[i]['mode'] != 'L1.qeyd')
    random.seed(2026)
    s1 = random.sample(rec, N)
    random.seed(2027)
    s2 = random.sample([i for i in rec if i not in s1], N)
    return rows, {2026: s1, 2027: s2}, len(rec)


def main():
    rows, smp, n_rec = samples()
    out = {'recognitionTasks': n_rec}
    for seed, ids in smp.items():
        for i in ids:
            t = rows[i]
            if '--show' in sys.argv:
                print('==', seed, i, t['mode'], '| options', options_count(t), '| targets', targets_count(t), '|', VERDICT[seed].get(i, '?'))
                print('   situation:', t['situation_az'].replace('\n', ' ')[:260])
                print('   action   :', str(t.get('learner_action', '')).replace('\n', ' ')[:260])
                print('   shown    :', ' / '.join(t.get('shown_english', []))[:200])
        res = {}
        for i in ids:
            v = VERDICT[seed].get(i, '?')
            res[v] = res.get(v, 0) + 1
        out[seed] = res
    out['2026BeforeFix'] = {'off': len(BEFORE_FIX_2026),
                            'opt': sum(v in ('opt', 'both') for v in BEFORE_FIX_2026.values()),
                            'tgt': sum(v in ('tgt', 'both') for v in BEFORE_FIX_2026.values())}
    print(out)
    return out


if __name__ == '__main__':
    main()
