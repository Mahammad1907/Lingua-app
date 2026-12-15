#!/usr/bin/env python3
"""Computes every number in BACARIQ_BALANSI_V2.md.
Inputs (read-only): map/in/*.json (old tasks), map/out/*.json (V2 mapping), out/*.csv (cross-check).
Run: python3 -I tools_docs/bacariq_balansi.py  (from any dir) -> prints markdown fragments + JSON to tools_docs/bacariq_balansi.json
"""
import json, glob, os, csv, math, collections as C

V2 = '/tmp/claude-0/s/003599019786/scratchpad/v2'
SK = ['speaking', 'writing', 'listening', 'reading']
AZ = {'speaking': 'danışıq', 'writing': 'yazı', 'listening': 'dinləmə', 'reading': 'oxu'}
SCREENS = ['S1', 'S2', 'S3', 'L1', 'R1', 'W1']
SCREEN_SKILL = {'S1': 'speaking', 'S2': 'speaking', 'S3': 'speaking', 'L1': 'listening', 'R1': 'reading', 'W1': 'writing'}
MODES = ('S1.cavab S1.basla S1.ozun S1.sekil S1.otur S1.duzelt S1.novbe S2.sec S2.qeyd S2.hazirla '
         'S3.budaq S3.baslat S3.temir S3.duzelis L1.tap L1.kime L1.qeyd L1.hazirla L1.qerar L1.ferq '
         'R1.kime R1.hara R1.son R1.cavabsiz R1.detektiv W1.cavab W1.ilk W1.sesli W1.iki W1.forma '
         'W1.sekil W1.xeber W1.qaralama').split()
# catalog §8 targets (danışıq/yazı/dinləmə/oxu), copied from YENI_EKRANLAR_KATALOQU_V2.md §8
TARGET = {1: (27, 21, 20, 21), 2: (32, 30, 38, 27), 3: (37, 30, 29, 31), 4: (32, 27, 26, 25), 5: (32, 25, 26, 25), 6: (25, 17, 18, 19)}
TARGET_SCREEN = {'S1': 121, 'S2': 32, 'S3': 32, 'L1': 157, 'R1': 148, 'W1': 150}
# catalog §8 "Məşq vaxtına görə" seconds per task (təxmin, not measured)
SEC = {'S1': 25, 'S2': 40, 'S3': 75, 'L1': 30, 'R1': 30, 'W1': 50}

rows = []
for f in sorted(glob.glob(f'{V2}/map/in/*.json')):
    chunk = os.path.basename(f)[:-5]
    old = json.load(open(f))
    new = {x['id']: x for x in json.load(open(f'{V2}/map/out/{chunk}.json'))}
    assert len(new) == len(old), chunk
    for o in old:
        n = new[o['id']]
        assert SCREEN_SKILL[n['screen']] == n['skill'], o['id']
        assert n['mode'] in MODES, n['mode']
        kind = 'pool' if chunk.endswith('_pool') else 'exam' if chunk.endswith('_exam') else 'lesson'
        rows.append(dict(id=o['id'], chunk=chunk, unit=o['unit'], kind=kind, lesson=o['lesson'], part=o.get('part'),
                         pos=o.get('pos'), otype=o['type'], oskill=o['skill'], screen=n['screen'], mode=n['mode'],
                         nskill=n['skill'], twin=bool(n.get('written_twin')), rv=bool(n.get('review_variant')),
                         nfields=len(o['task'].get('fields', [])) if o['type'] == 'two' else 1))

main = [r for r in rows if r['kind'] != 'pool']
les = [r for r in rows if r['kind'] == 'lesson']
exam = [r for r in rows if r['kind'] == 'exam']
pool = [r for r in rows if r['kind'] == 'pool']
out = {}

def cnt(rs, key):
    c = C.Counter(r[key] for r in rs)
    return [c[s] for s in SK]

def fmt(v): return ' / '.join(str(x) for x in v)
def pct(a, b): return f'{100*a/b:.0f}%' if b else '-'

print('# counts', len(main), len(les), len(exam), len(pool))

# --- cross-check with assembled CSVs
cs = list(csv.DictReader(open(f'{V2}/out/BUTUN_640_TAPSIRIQ_XERITESI.csv', encoding='utf-8-sig')))
azr = {v: k for k, v in AZ.items()}
csvc = C.Counter(azr[x['Yeni bacarıq']] for x in cs)
assert [csvc[s] for s in SK] == cnt(main, 'nskill'), 'CSV mismatch'
pr = list(csv.DictReader(open(f'{V2}/out/POOL_VE_REVIEW_XERITESI.csv', encoding='utf-8-sig')))
prc = C.Counter((x['Növ'], x['Yeni bacarıq']) for x in pr)
print('csv ok; pool/review csv', dict(prc))

# --- 1 course
print('\n## Kurs (dərs+imtahan)')
o, n = cnt(main, 'oskill'), cnt(main, 'nskill')
t = [sum(TARGET[u][i] for u in TARGET) for i in range(4)]
print('| | ' + ' | '.join(AZ[s] for s in SK) + ' |')
print('| Köhnə |', ' | '.join(f'{a} ({pct(a,640)})' for a in o), '|')
print('| V2 hədəf §8 |', ' | '.join(f'{a} ({pct(a,640)})' for a in t), '|')
print('| V2 xəritə |', ' | '.join(f'{a} ({pct(a,640)})' for a in n), '|')
print('| xəritə − hədəf |', ' | '.join(f'{a-b:+d}' for a, b in zip(n, t)), '|')
print('| xəritə − köhnə |', ' | '.join(f'{a-b:+d}' for a, b in zip(n, o)), '|')
out['course'] = dict(old=o, new=n, target=t)

# skill transition matrix
print('\n## Köhnə → yeni bacarıq (dərs+imtahan)')
m = C.Counter((r['oskill'], r['nskill']) for r in main)
print('| köhnə \\ yeni | ' + ' | '.join(AZ[s] for s in SK) + ' | cəmi |')
for a in SK:
    print(f'| {AZ[a]} | ' + ' | '.join(str(m[(a, b)]) for b in SK) + f' | {sum(m[(a,b)] for b in SK)} |')
print('unchanged', sum(m[(s, s)] for s in SK))

# --- 2 per unit
print('\n## Bölmə (dərs+imtahan): köhnə | hədəf | V2 | fərq V2−hədəf')
for u in range(1, 7):
    rs = [r for r in main if r['unit'] == u]
    o, n = cnt(rs, 'oskill'), cnt(rs, 'nskill')
    d = [a - b for a, b in zip(n, TARGET[u])]
    print(f'| U{u} ({len(rs)}) | {fmt(o)} | {fmt(TARGET[u])} | **{fmt(n)}** | {fmt(f"{x:+d}" for x in d)} | maxdev {max(abs(x) for x in d)} |')

# --- 3 per lesson day (lesson tasks only)
print('\n## Dərs günü (yalnız dərs tapşırıqları)')
days = C.OrderedDict()
for r in les: days.setdefault(r['chunk'], []).append(r)
nomiss_old = nomiss_new = 0; daylines = []
spk_le1 = []; screen30 = []
for d, rs in days.items():
    o, n = cnt(rs, 'oskill'), cnt(rs, 'nskill')
    mo = [AZ[s] for s, v in zip(SK, o) if v == 0]; mn = [AZ[s] for s, v in zip(SK, n) if v == 0]
    nomiss_old += not mo; nomiss_new += not mn
    sc = C.Counter(r['screen'] for r in rs); top, tv = sc.most_common(1)[0]
    if tv / len(rs) > 0.30: screen30.append(f'{d} {top} {tv}/{len(rs)}')
    if n[0] < 2: spk_le1.append(d)
    print(f'| {d} | {len(rs)} | {fmt(o)} | {fmt(n)} | {", ".join(mo) or "—"} | {", ".join(mn) or "—"} |')
print('days', len(days), 'all4 old', nomiss_old, 'all4 new', nomiss_new)
print('days with speaking<2 (new):', spk_le1)
print('days where one screen >30%:', len(screen30), screen30)

# --- 4 parts
parts = C.OrderedDict()
for r in les: parts.setdefault((r['lesson'], r['part']), []).append(r)
P = len(parts)
def prodcomp(rs, key, prod, comp):
    return any(r[key] in prod for r in rs) and any(r[key] in comp for r in rs)
po = sum(prodcomp(rs, 'oskill', {'speaking', 'writing'}, {'listening', 'reading'}) for rs in parts.values())
pn = sum(prodcomp(rs, 'nskill', {'speaking', 'writing'}, {'listening', 'reading'}) for rs in parts.values())
a4o = sum(all(any(r['oskill'] == s for r in rs) for s in SK) for rs in parts.values())
a4n = sum(all(any(r['nskill'] == s for r in rs) for s in SK) for rs in parts.values())
nopc = [f'{k[0]}#{k[1]}' for k, rs in parts.items() if not prodcomp(rs, 'nskill', {'speaking', 'writing'}, {'listening', 'reading'})]
print(f'\n## Hissə: parts={P} prod+comp old={po} new={pn}; all-4 old={a4o} new={a4n}; new without prod+comp: {nopc}')
# max share of one skill in a part
mx_old = sum(max(cnt(rs, 'oskill')) / len(rs) > 0.5 for rs in parts.values())
mx_new = sum(max(cnt(rs, 'nskill')) / len(rs) > 0.5 for rs in parts.values())
print(f'parts where one skill >50%: old={mx_old} new={mx_new}')

# --- 5 exam
print('\n## İmtahan')
for u in range(1, 7):
    rs = [r for r in exam if r['unit'] == u]
    print(f'| U{u} ({len(rs)}) | {fmt(cnt(rs,"oskill"))} | {fmt(cnt(rs,"nskill"))} |')
print(f'| Cəmi ({len(exam)}) | {fmt(cnt(exam,"oskill"))} | {fmt(cnt(exam,"nskill"))} |')
print('exam S3:', sum(r['screen'] == 'S3' for r in exam), 'exam modes qaralama/duzelt:', sum(r['mode'] in ('W1.qaralama', 'S1.duzelt') for r in exam))

# --- 6 pool
print('\n## Pool')
for u in range(1, 7):
    rs = [r for r in pool if r['unit'] == u]
    n = cnt(rs, 'nskill')
    print(f'| U{u} ({len(rs)}) | {fmt(cnt(rs,"oskill"))} | {fmt(n)} | oxu {pct(n[3],len(rs))} | twin {sum(r["twin"] for r in rs)} |')
n = cnt(pool, 'nskill')
print(f'| Cəmi ({len(pool)}) | {fmt(cnt(pool,"oskill"))} | {fmt(n)} | oxu {pct(n[3],len(pool))} | twin {sum(r["twin"] for r in pool)} |')
print('pool screens', dict(C.Counter(r['screen'] for r in pool)))
allc = [a + b for a, b in zip(cnt(main, 'nskill'), n)]
allo = [a + b for a, b in zip(cnt(main, 'oskill'), cnt(pool, 'oskill'))]
print('course+pool (799) old', fmt(allo), [pct(x, 799) for x in allo], 'new', fmt(allc), [pct(x, 799) for x in allc])

# --- 7 review (lesson tasks have reviews; exams do not)
print('\n## Review')
rv = [r for r in les]
print('lesson tasks (=reviews)', len(rv), 'with review_variant', sum(r['rv'] for r in rv))
print('review skills new', fmt(cnt(rv, 'nskill')), 'old', fmt(cnt(rv, 'oskill')))
# today: reviewSession.ts:28 excludes type voice
today_ok = [r for r in rv if r['otype'] != 'voice']
print('today reviewable (old type != voice)', len(today_ok), 'skills', fmt(cnt(today_ok, 'oskill')))
tw = sum(r['twin'] for r in rv)
print('written twins on lesson speaking', tw, 'speaking lesson tasks', cnt(rv, 'nskill')[0])
q1 = cnt(rv, 'nskill'); q1yes = [0, q1[1] + tw, q1[2], q1[3]]
print('V2 daily review if Q1 yes (speaking->written twin):', fmt(q1yes), 'total', sum(q1yes))
q1no = [0, q1[1], q1[2], q1[3]]
print('V2 daily review if Q1 no (speaking excluded as today):', fmt(q1no), 'total', sum(q1no))

# --- 8 screens and modes
print('\n## Ekranlar (dərs+imtahan / pool)')
sm = C.Counter(r['screen'] for r in main); sp = C.Counter(r['screen'] for r in pool)
for s in SCREENS:
    print(f'| {s} | {TARGET_SCREEN[s]} | {sm[s]} ({pct(sm[s],640)}) | {sm[s]-TARGET_SCREEN[s]:+d} | {sp[s]} |')
mm = C.Counter(r['mode'] for r in main); mp = C.Counter(r['mode'] for r in pool)
ml = C.Counter(r['mode'] for r in les); me = C.Counter(r['mode'] for r in exam)
print('\n## Rejimlər: mode | lesson | exam | main | %640 | pool | units used')
for md in MODES:
    us = sorted({r['unit'] for r in main if r['mode'] == md})
    print(f'| {md} | {ml[md]} | {me[md]} | {mm[md]} | {pct(mm[md],640)} | {mp[md]} | {",".join(map(str,us)) or "—"} |')
print('modes unused in main:', [m_ for m_ in MODES if mm[m_] == 0])
print('modes unused everywhere:', [m_ for m_ in MODES if mm[m_] + mp[m_] == 0])
print('modes 1..5 in main:', [(m_, mm[m_]) for m_ in MODES if 0 < mm[m_] <= 5])
print('modes >10% of 640:', [(m_, mm[m_]) for m_ in MODES if mm[m_] > 64])
print('modes used (main):', sum(1 for m_ in MODES if mm[m_]), 'main+pool:', sum(1 for m_ in MODES if mm[m_] + mp[m_]))
print('detektiv per unit:', dict(C.Counter(r['unit'] for r in main if r['mode'] == 'R1.detektiv')))

# --- old type -> new screen
print('\n## Köhnə tip → yeni ekran (dərs+imtahan)')
tm = C.Counter((r['otype'], r['screen']) for r in main)
for ty in ['voice', 'choice', 'write', 'match', 'two', 'drag', 'profile']:
    print(f'| {ty} | ' + ' | '.join(str(tm[(ty, s)]) for s in SCREENS) + f' | {sum(tm[(ty,s)] for s in SCREENS)} |')

# --- 9 S3
print('\n## Mini dialoq (S3)')
for u in range(1, 7):
    print(f'U{u}', 'lesson', sum(r['screen'] == 'S3' for r in les if r['unit'] == u), 'exam', sum(r['screen'] == 'S3' for r in exam if r['unit'] == u),
          'pool', sum(r['screen'] == 'S3' for r in pool if r['unit'] == u))
s3 = [r for r in main if r['screen'] == 'S3']
print('S3 main', len(s3), 'pool', sum(r['screen'] == 'S3' for r in pool), 'old type of S3', dict(C.Counter(r['otype'] for r in s3)))
print('S3 modes', dict(C.Counter(r['mode'] for r in s3)))
# verifier logs: S3 removed in u2 (8->4), u3 (6->4); counts in log text
# --- 10 speaking 3 numbers
spk = cnt(main, 'nskill')[0]
spk_les = cnt(les, 'nskill')[0]; spk_ex = cnt(exam, 'nskill')[0]; spk_pool = cnt(pool, 'nskill')[0]
print(f'\n## Danışıq: planned main {spk} (lesson {spk_les}, exam {spk_ex}), pool {spk_pool}')
s12 = sum(r['screen'] in ('S1', 'S2') for r in main)
print(f'replicas (təxmin, S1/S2=1, S3=2..3): {s12 + 2*len(s3)}..{s12 + 3*len(s3)}')

# --- 11 Q18 required/optional (designLesson.ts:111-112: type voice -> optional; 'two' -> one id per field)
print('\n## Q18')
for name, rs in (('lesson', les), ('exam', exam)):
    ro = sum(1 for r in rs if r['otype'] != 'voice' and r['nskill'] == 'speaking')
    orq = sum(1 for r in rs if r['otype'] == 'voice' and r['nskill'] != 'speaking')
    orq_two = sum(1 for r in rs if r['otype'] == 'voice' and r['screen'] == 'W1')
    oldopt = sum(r['otype'] == 'voice' for r in rs); newopt = sum(r['nskill'] == 'speaking' for r in rs)
    twofields = sum(r['nfields'] for r in rs if r['otype'] == 'two')
    two_to_spk = [r['id'] for r in rs if r['otype'] == 'two' and r['nskill'] == 'speaking']
    print(f'{name}: tasks {len(rs)}; optional old {oldopt} new {newopt}; required->optional {ro}; optional->required {orq} (of which ->W1 {orq_two}); two tasks {sum(r["otype"]=="two" for r in rs)} fields {twofields}; two->speaking {two_to_spk}')
    print('   by unit req->opt', dict(C.Counter(r['unit'] for r in rs if r['otype'] != 'voice' and r['nskill'] == 'speaking')),
          'opt->req', dict(C.Counter(r['unit'] for r in rs if r['otype'] == 'voice' and r['nskill'] != 'speaking')))
# lesson parts affected
aff = {(r['lesson'], r['part']) for r in les if (r['otype'] == 'voice') != (r['nskill'] == 'speaking')}
print('parts where required/optional set changes:', len(aff), 'of', P)

# --- 12 time (təxmin)
print('\n## Vaxt (təxmin, kataloq saniyələri)')
def secs(rs, key='screen'):
    c = C.Counter(); [c.update({SCREEN_SKILL[r['screen']]: SEC[r['screen']]}) for r in rs]; return [c[s] for s in SK]
v = secs(main); tot = sum(v)
print('V2 main seconds by skill', fmt(v), [pct(x, tot) for x in v], 'total min', round(tot / 60))
json.dump(out, open(f'{V2}/tools_docs/bacariq_balansi.json', 'w'))
