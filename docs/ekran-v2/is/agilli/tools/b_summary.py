"""Statistics for B_vizual_teq.csv, printed as markdown tables.

Every number in B_vizual_xulase.md comes from this script.
Usage: python3 b_summary.py [section]   sections: tags units lessons modes reuse new pilots tessa empty examples exam
"""
import csv
import os
import sys
from collections import Counter, defaultdict

from b_load import OUT_DIR, load_tasks
from b_tag import EXISTING_ART, PLANNED_MISSING

TAGS = ['sahne', 'yungul', 'sekilsiz']
UNITS = ['U1', 'U2', 'U3', 'U4', 'U5', 'U6']
LESSONS = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8', 'exam']
# mockup pilots in maketler_v2.html (direction B): id -> what the mockup drew
PILOTS = {
    'd4_c10': 'S1, fon: kurs səhəri',
    'u6d2_c07': 'S2, səhnə',
    'd4_c12': 'S3, "Fon lazım deyil"',
    'd4_c05': 'L1, səhnə',
    'd4_c02': 'R1, səhnə',
    'd4_c09': 'W1, çat',
}


def load_rows():
    with open(os.path.join(OUT_DIR, 'B_vizual_teq.csv'), encoding='utf-8', newline='') as f:
        return list(csv.DictReader(f))


def split(v):
    return [x for x in v.split('|') if x]


def pct(a, b):
    return f'{100.0 * a / b:.1f}%' if b else '-'


def tag_table(groups, keys, title):
    print(f'| {title} | sahne | yungul | sekilsiz | cəmi | sahne % |')
    print('|---|---:|---:|---:|---:|---:|')
    tot = Counter()
    for k in keys:
        c = groups.get(k, Counter())
        n = sum(c.values())
        if not n:
            continue
        tot.update(c)
        print(f"| {k} | {c['sahne']} | {c['yungul']} | {c['sekilsiz']} | {n} | {pct(c['sahne'], n)} |")
    n = sum(tot.values())
    print(f"| **cəmi** | {tot['sahne']} | {tot['yungul']} | {tot['sekilsiz']} | {n} | {pct(tot['sahne'], n)} |")
    print()


def sec_tags(rows):
    c = Counter(r['tag'] for r in rows)
    print('| teq | say | % |')
    print('|---|---:|---:|')
    for t in TAGS:
        print(f'| {t} | {c[t]} | {pct(c[t], len(rows))} |')
    print(f'| cəmi | {len(rows)} | |')
    print()


def sec_units(rows):
    g = defaultdict(Counter)
    for r in rows:
        g[r['unit']][r['tag']] += 1
    tag_table(g, UNITS, 'Bölmə')


def sec_lessons(rows):
    # compact: one line per unit, cells "sahne/yungul/sekilsiz"
    g = defaultdict(Counter)
    for r in rows:
        g[(r['unit'], r['lesson'])][r['tag']] += 1
    print('Hər xanada: sahne / yungul / sekilsiz.')
    print()
    print('| Bölmə | ' + ' | '.join(LESSONS) + ' |')
    print('|---|' + '---:|' * len(LESSONS))
    for u in UNITS:
        cells = []
        for l in LESSONS:
            c = g.get((u, l))
            cells.append(f"{c['sahne']}/{c['yungul']}/{c['sekilsiz']}" if c else '-')
        print(f'| {u} | ' + ' | '.join(cells) + ' |')
    print()
    g2 = defaultdict(Counter)
    for r in rows:
        g2[r['lesson']][r['tag']] += 1
    tag_table(g2, LESSONS, 'Dərs (6 bölmə birlikdə)')


def sec_modes(rows):
    g = defaultdict(Counter)
    for r in rows:
        g[r['screen']][r['tag']] += 1
    tag_table(g, sorted(g), 'Ekran')
    g = defaultdict(Counter)
    for r in rows:
        g[r['mode']][r['tag']] += 1
    tag_table(g, sorted(g), 'Rejim')


def art_counts(rows, pred):
    """art id -> Counter(tag) over rows; each id counted once per row."""
    out = defaultdict(Counter)
    for r in rows:
        ids = set(split(r['figures']) + split(r['props']) + ([r['bg']] if r['bg'] else []))
        for a in ids:
            if pred(a):
                out[a][r['tag']] += 1
    return out


def sec_reuse(rows):
    exist = art_counts(rows, lambda a: a in EXISTING_ART)
    print('| hazır art | sahne | yungul | cəmi tapşırıq |')
    print('|---|---:|---:|---:|')
    for a, c in sorted(exist.items(), key=lambda kv: (-sum(kv[1].values()), kv[0])):
        print(f"| {a} | {c['sahne']} | {c['yungul']} | {sum(c.values())} |")
    unused = sorted(EXISTING_ART - set(exist))
    print()
    print(f'İstifadə olunmayan hazır art ({len(unused)}): ' + (', '.join(unused) if unused else 'yoxdur'))
    print()
    # by character / group
    grp = defaultdict(set)
    for r in rows:
        for a in split(r['figures']):
            if a in EXISTING_ART:
                grp[a.split('_')[0]].add(r['id'])
    print('| personaj (bütün pozalar) | tapşırıq |')
    print('|---|---:|')
    for k, v in sorted(grp.items(), key=lambda kv: -len(kv[1])):
        print(f'| {k} | {len(v)} |')
    print()
    n_any = sum(1 for r in rows if any(a in EXISTING_ART for a in split(r['figures']) + split(r['props']) + [r['bg']]))
    n_pic = sum(1 for r in rows if r['tag'] != 'sekilsiz')
    n_only = sum(1 for r in rows if r['tag'] != 'sekilsiz'
                 and (split(r['figures']) + split(r['props']) + ([r['bg']] if r['bg'] else []))
                 and all(a in EXISTING_ART for a in split(r['figures']) + split(r['props']) + ([r['bg']] if r['bg'] else [])))
    print(f'Şəkilli tapşırıq: {n_pic}. Ən azı bir hazır art işlədən: {n_any}. Yalnız hazır art ilə bağlanan: {n_only}.')
    print()


def kind_of(a):
    if a in PLANNED_MISSING:
        return 'fon (planlı, hələ yoxdur)'
    if a.startswith('kod:'):
        return 'kodda çəkilir (var)'
    b = a[4:]
    if b.startswith('bg_') or b.startswith('map_'):
        return 'fon / xəritə'
    if b.startswith('pose_') or b in ('grandma', 'grandpa', 'child', 'helper_extra', 'helper_extra_F', 'helper_extra_M', 'baby'):
        return 'personaj / poza'
    return 'əşya'


def sec_new(rows):
    new = art_counts(rows, lambda a: a.startswith('new:') or a.startswith('kod:') or a in PLANNED_MISSING)
    by_kind = defaultdict(list)
    for a, c in new.items():
        by_kind[kind_of(a)].append((a, c))
    order = ['fon (planlı, hələ yoxdur)', 'fon / xəritə', 'personaj / poza', 'əşya', 'kodda çəkilir (var)']
    for k in order:
        items = sorted(by_kind.get(k, []), key=lambda kv: (-sum(kv[1].values()), kv[0]))
        if not items:
            continue
        tot_rows = set()
        for r in rows:
            ids = set(split(r['figures']) + split(r['props']) + ([r['bg']] if r['bg'] else []))
            if ids & {a for a, _ in items}:
                tot_rows.add(r['id'])
        print(f'**{k}** — {len(items)} növ, {len(tot_rows)} tapşırıq')
        print()
        print('| art | sahne | yungul | cəmi | bölmələr |')
        print('|---|---:|---:|---:|---|')
        for a, c in items:
            units = sorted({r['unit'] for r in rows if a in split(r['figures']) + split(r['props']) + [r['bg']]})
            print(f"| {a} | {c['sahne']} | {c['yungul']} | {sum(c.values())} | {' '.join(units)} |")
        print()
    # rows needing anything new
    need = [r for r in rows if any(a.startswith('new:') or a in PLANNED_MISSING
                                   for a in split(r['figures']) + split(r['props']) + [r['bg']])]
    print(f'Yeni və ya planlı art istəyən tapşırıq: {len(need)} '
          f"(sahne {sum(1 for r in need if r['tag'] == 'sahne')}, yungul {sum(1 for r in need if r['tag'] == 'yungul')}).")
    nb = [r for r in rows if r['bg'].startswith('new:')]
    print(f'Yeni fon istəyən sahne: {len(nb)}.')
    sah = [r for r in rows if r['tag'] == 'sahne']
    bgc = Counter(r['bg'] or '(fonsuz)' for r in sah)
    print()
    print('| sahne fonu | tapşırıq |')
    print('|---|---:|')
    for a, n in bgc.most_common():
        print(f'| {a} | {n} |')
    print()


def sec_pilots(rows):
    idx = {r['id']: r for r in rows}
    print('| pilot | maketdə | bizim teq | fon | səbəb |')
    print('|---|---|---|---|---|')
    for pid, m in PILOTS.items():
        r = idx.get(pid)
        if r:
            print(f"| {pid} | {m} | {r['tag']} | {r['bg'] or '-'} | {r['reason']} |")
    print()


def sec_tessa(rows):
    early = [r for r in rows if r['unit'] in ('U1', 'U2', 'U3') and 'tessa_' in r['figures']]
    print(f'Tessa fiquru U1–U3-də: {len(early)}')
    print(', '.join(r['id'] for r in early))
    tasks = {t['id']: t for t in load_tasks()}
    voice = [r['id'] for r in early if any(p['role'] == 'friend' for p in tasks[r['id']]['partners'])]
    named = [r['id'] for r in early if 'Tessa' in tasks[r['id']]['situation']]
    print(f'Səbəb: friend (Tessa) səsi var: {len(voice)}; vəziyyətdə adı çəkilir: {len(named)}; '
          f'hər ikisi: {len(set(voice) & set(named))}')
    print('Yalnız səsə görə: ' + ', '.join(x for x in voice if x not in named))
    # KAN-6: a day filled by one named character (U4 D8)
    d8 = [r for r in rows if r['unit'] == 'U4' and r['lesson'] == 'd8']
    print(f"U4 D8: {len(d8)} tapşırıq, Tessa fiquru olan: {sum(1 for r in d8 if 'tessa_' in r['figures'])}")
    print()


def sec_empty(rows):
    e = [r for r in rows if r['tag'] == 'yungul' and not (r['figures'] or r['props'])]
    print(f'Art adı olmayan yungul (yalnız çat UI və baş hərf avatarı): {len(e)}')
    print(Counter(r['mode'] for r in e).most_common())
    s = [r for r in rows if r['tag'] == 'sahne' and not r['bg']]
    print(f'Fonsuz sahne (albom, komiks, xəritə, masa üstü və s.): {len(s)}')
    print()


def sec_examples(rows):
    for t in TAGS:
        sub = [r for r in rows if r['tag'] == t]
        reasons = Counter(r['reason'] for r in sub)
        print(f'**{t}** — səbəblər:')
        print()
        print('| səbəb | say | nümunə |')
        print('|---|---:|---|')
        for reason, n in reasons.most_common():
            ex = [r['id'] for r in sub if r['reason'] == reason][:3]
            print(f"| {reason} | {n} | {', '.join(ex)} |")
        print()


def sec_exam(rows):
    ex = [r for r in rows if r['lesson'] == 'exam']
    sah = [r for r in ex if r['tag'] == 'sahne']
    print(f'İmtahan tapşırığı: {len(ex)}, sahne: {len(sah)}')
    # backgrounds in exams that already appear in lessons of the same unit
    les_bg = defaultdict(set)
    for r in rows:
        if r['lesson'] != 'exam' and r['bg']:
            les_bg[r['unit']].add(r['bg'])
    reuse = [r for r in sah if r['bg'] and r['bg'] in les_bg[r['unit']]]
    own = [r for r in sah if r['bg'] and r['bg'] not in les_bg[r['unit']]]
    nobg = [r for r in sah if not r['bg']]
    print(f'Fonu həmin bölmənin dərslərində də olan: {len(reuse)}; yalnız imtahanda olan fon: {len(own)} '
          f"({', '.join(sorted({r['bg'] for r in own}))}); fonsuz sahne: {len(nobg)}")
    print()


SECTIONS = {
    'tags': sec_tags, 'units': sec_units, 'lessons': sec_lessons, 'modes': sec_modes,
    'reuse': sec_reuse, 'new': sec_new, 'pilots': sec_pilots, 'tessa': sec_tessa,
    'empty': sec_empty, 'examples': sec_examples, 'exam': sec_exam,
}


def main():
    rows = load_rows()
    want = sys.argv[1:] or list(SECTIONS)
    for s in want:
        print(f'### {s}')
        print()
        SECTIONS[s](rows)


if __name__ == '__main__':
    main()
