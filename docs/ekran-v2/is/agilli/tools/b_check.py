"""Checks for B_vizual_teq.csv. Exit code 1 on any error.

1. Same id set as BUTUN_640_TAPSIRIQ_XERITESI.csv, one row each, exact header.
2. Every voice role in partner_lines has a figure of the same person / gender (sahne, yungul).
   A figure in the 'talk' state needs a voice of that person / gender when the task has voices.
3. Every bare art id is existing cut art or a planned-but-missing background; others carry new: / kod:.
4. sekilsiz rows carry no art.
Also prints (not errors): text gender vs voice gender hints, Tessa before Unit 4.
"""
import csv
import os
import re
import sys

from b_load import OUT_DIR, load_master, load_tasks
from b_tag import EXISTING_ART, PLANNED_MISSING

HEADER = ['id', 'unit', 'lesson', 'order', 'screen', 'mode', 'tag', 'figures', 'props', 'bg', 'reason']
VOICE_FIG = {
    'girl': ('ilora',), 'boy': ('lamir',), 'friend': ('tessa',),
    'strangerF': ('glasses', 'bun', 'new:helper_extra_F'),
    'strangerM': ('cafeman', 'curly', 'new:helper_extra_M'),
}
FIG_VOICE = {'ilora': 'girl', 'lamir': 'boy', 'tessa': 'friend', 'glasses': 'strangerF', 'bun': 'strangerF',
             'cafeman': 'strangerM', 'curly': 'strangerM'}


def main():
    path = os.path.join(OUT_DIR, 'B_vizual_teq.csv')
    with open(path, encoding='utf-8', newline='') as f:
        rd = csv.reader(f)
        header = next(rd)
        rows = [dict(zip(header, r)) for r in rd]
    errors = []
    if header != HEADER:
        errors.append(f'header mismatch: {header}')
    master_ids = [r['Tapşırıq ID-si'] for r in load_master()]
    out_ids = [r['id'] for r in rows]
    dup = len(out_ids) - len(set(out_ids))
    missing = set(master_ids) - set(out_ids)
    extra = set(out_ids) - set(master_ids)
    print(f'master ids: {len(master_ids)} (unique {len(set(master_ids))})')
    print(f'csv rows:   {len(out_ids)} (unique {len(set(out_ids))}), duplicates {dup}, missing {len(missing)}, extra {len(extra)}')
    if dup or missing or extra or len(out_ids) != len(master_ids):
        errors.append(f'id set differs: missing={sorted(missing)[:5]} extra={sorted(extra)[:5]} dup={dup}')

    tasks = {t['id']: t for t in load_tasks()}
    for r in rows:
        t = tasks[r['id']]
        figs = [x for x in r['figures'].split('|') if x]
        props = [x for x in r['props'].split('|') if x]
        allart = figs + props + ([r['bg']] if r['bg'] else [])
        if r['tag'] not in ('sahne', 'yungul', 'sekilsiz'):
            errors.append(f"{r['id']}: bad tag {r['tag']}")
        if r['tag'] == 'sekilsiz' and allart:
            errors.append(f"{r['id']}: sekilsiz row has art {allart}")
        if r['tag'] == 'yungul' and r['bg']:
            errors.append(f"{r['id']}: yungul row has a background")
        for a in allart:
            if not (a in EXISTING_ART or a in PLANNED_MISSING or a.startswith('new:') or a.startswith('kod:')):
                errors.append(f"{r['id']}: unknown art id {a}")
        if r['tag'] == 'sekilsiz':
            continue
        roles = {p['role'] for p in t['partners']}
        bases = [a.split('_')[0] if not a.startswith('new:') else a for a in figs]
        for role in roles:
            if not any(b in VOICE_FIG[role] for b in bases):
                errors.append(f"{r['id']}: voice {role} has no matching figure ({figs})")
        if roles:
            for a in figs:
                if a.endswith('_talk'):
                    base = a.split('_')[0]
                    if FIG_VOICE.get(base) not in roles:
                        errors.append(f"{r['id']}: {a} talks but no {FIG_VOICE.get(base)} voice in the task")
    # informational
    tessa_early = [r['id'] for r in rows if r['unit'] in ('U1', 'U2', 'U3') and 'tessa_' in r['figures']]
    print(f'Tessa figure in U1-U3 (canon: from U4): {len(tessa_early)}')
    hints = []
    for r in rows:
        t = tasks[r['id']]
        roles = {p['role'] for p in t['partners']}
        sit = t['situation']
        if roles == {'strangerF'} and re.search(r'\b(kişi|oğlan)\b', sit) and not re.search(r'qadın|qız|xanım', sit):
            hints.append((r['id'], 'mətn: kişi/oğlan, səs: strangerF'))
        if roles == {'strangerM'} and re.search(r'\b(qadın|qız|xanım)\b', sit) and not re.search(r'kişi|oğlan', sit):
            hints.append((r['id'], 'mətn: qadın/qız, səs: strangerM'))
    print(f'text-vs-voice gender hints: {len(hints)} {hints}')
    if errors:
        print(f'ERRORS: {len(errors)}')
        for e in errors:
            print(' ', e)
        sys.exit(1)
    print('OK: 0 errors')
    return tessa_early, hints


if __name__ == '__main__':
    main()
