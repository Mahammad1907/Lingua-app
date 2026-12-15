"""Agent C: skill balance, difficulty score, difficulty curve and Kömək ladder per task / part / lesson / unit.

Usage:  python3 -B docs/ekran-v2/is/agilli/tools/c_cetinlik.py
Writes: docs/ekran-v2/is/agilli/C_metrics.json   (c_moves.py later adds the "moves" block)
Prints: the numbers used in C_bacariq_ve_cetinlik.md
Read-only over the master CSV and map/out JSON. Nothing in the app or the map is changed.
"""
import json
import os
import re
import statistics as st
import sys
from collections import Counter, OrderedDict, defaultdict

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from c_common import (V2, OUT_DIR, SKILLS, SKILL_AZ, PRODUCTION, COMPREHENSION, WEIGHTS, ALT_WEIGHTS,  # noqa: E402
                      build, proper_nouns, score_all, score, band, n_words, tokens_with_pos, options_count)

OUT = os.path.join(OUT_DIR, 'C_metrics.json')
GAP = 2                        # "clearly harder" = at least median + 2 points
TIME_SEC = {'S1': 25, 'S2': 40, 'S3': 75, 'L1': 30, 'R1': 30, 'W1': 50}   # catalogue §8 estimates (not measured)


ALTS = list(ALT_WEIGHTS) + ['write1', 'minAnswer']


def alt_scores(p, t, raw=None):
    out = {k: score(p, k) for k in ALT_WEIGHTS}
    out['write1'] = score(p) + (1 if t['screen'] == 'W1' or t['mode'] == 'L1.qeyd' else 0)   # typing English: +1 (spelling)
    if raw is not None:
        mw = raw['minAnswerWords']
        out['minAnswer'] = score(p) - p['U'] + (band(mw, (2, 4, 6)) if mw else 0)              # shortest accepted answer
    else:
        out['minAnswer'] = score(p)
    return out


# ---------------------------------------------------------------- curve flags
def curve(ds, bounds=()):
    """Flags for one ordered list of difficulty scores (one sitting = one part).
    bounds: indexes where a new part starts (day level only); pairs across a bound are reported apart."""
    n = len(ds)
    out = {'n': n, 'seq': ds}
    if n < 4:
        out['flags'] = []
        out['shape'] = 'qısa'
        return out
    med = st.median(ds)
    mx, mn = max(ds), min(ds)
    second = sorted(ds, reverse=True)[1]
    peak = ds.index(mx)
    flags = []
    flat = mx - mn <= 1
    if not flat:
        if ds[0] >= second and ds[0] >= med + GAP:
            flags.append({'code': 'CETIN_BASLANGIC', 'pos': [1]})
        for k in range(n - 1):
            if ds[k] >= second and ds[k + 1] >= second and min(ds[k], ds[k + 1]) >= med + GAP:
                code = 'IKI_CETIN_SERHEDDE' if (k + 1) in bounds else 'IKI_CETIN_YANASI'
                flags.append({'code': code, 'pos': [k + 1, k + 2]})
        if ds[-1] == mx and ds[-1] >= med + GAP:
            flags.append({'code': 'SON_EN_CETIN', 'pos': [n]})
        if 0 < peak < n / 3 and mx >= med + GAP:
            flags.append({'code': 'ZIRVE_TEZ', 'pos': [peak + 1]})
    rising = ds[0] <= med and peak >= n / 3 and ds[-1] < mx
    out.update({'median': med, 'max': mx, 'min': mn, 'peakPos': peak + 1, 'flags': flags,
                'warmup': ds[0] <= med, 'endBelowPeak': ds[-1] < mx,
                'shape': 'düz' if flat else ('ideal' if rising else 'pozulmuş'),
                'firstThirdMean': round(st.mean(ds[:max(1, n // 3)]), 2),
                'lastThirdMean': round(st.mean(ds[n - max(1, n // 3):]), 2),
                'spearman': spearman(list(range(n)), ds)})
    return out


def spearman(x, y):
    def ranks(v):
        s = sorted(range(len(v)), key=lambda i: v[i])
        r = [0.0] * len(v)
        i = 0
        while i < len(s):
            j = i
            while j + 1 < len(s) and v[s[j + 1]] == v[s[i]]:
                j += 1
            for k in range(i, j + 1):
                r[s[k]] = (i + j) / 2 + 1
            i = j + 1
        return r
    rx, ry = ranks(x), ranks(y)
    mx, my = st.mean(rx), st.mean(ry)
    num = sum((a - mx) * (b - my) for a, b in zip(rx, ry))
    den = (sum((a - mx) ** 2 for a in rx) * sum((b - my) ** 2 for b in ry)) ** 0.5
    return round(num / den, 2) if den else 0.0


# ---------------------------------------------------------------- Kömək ladder
def step_kind(label):
    l = label.split(':')[0].strip()
    if l.startswith('İpucu'):
        return ['hint']
    if l.startswith('İlk söz') or l.startswith('İlk hərf'):
        return ['first']
    if l.startswith('Söz bankı / Nümunə'):
        return ['bank', 'sample']
    if l.startswith('Söz bankı'):
        return ['bank']
    if l.startswith('Nümunə'):
        return ['sample']
    if l.startswith('Hədəfləri azalt'):
        return ['reduce']
    if l.startswith('Mətni göstər'):
        return ['transcript']
    if l.startswith('Açar sözün mənası'):
        return ['meaning']
    return ['?']


STEP_AZ = {'hint': 'İpucu', 'first': 'İlk söz', 'bank': 'Söz bankı', 'sample': 'Nümunə və səs',
           'reduce': 'Hədəfləri azalt', 'transcript': 'Mətni göstər', 'meaning': 'Açar sözün mənası'}
SKIP_RX = re.compile(r'verilmir|atlanır|yoxdur\)?$|göstərilmir', re.I)
NO_AUDIO_RX = re.compile(r'\(mətn|yalnız mətn|səs yoxdur|səssiz|nümunə mətn|səsi yoxdur', re.I)
NOT_FIRST = {'yes', 'no', 'yeah', 'nope', 'ok', 'okay'}


def expected_steps(t, unit, exam):
    if exam:
        return []                                   # mechanics §2.5: no Kömək in the exam
    scr = t['screen']
    if scr in COMPREHENSION:
        return ['hint', 'reduce', 'transcript' if scr == 'L1' else 'meaning']
    exp = ['hint', 'first']
    if scr == 'W1' and unit <= 2:
        exp.append('bank')                          # T10 / Q20: word bank only in Yaz, U1–U2
    exp.append('sample')
    return exp


def first_word_rule(t, proper_lower):
    """Would the app's firstWordOf (src/utils/designLesson.ts:395) give a first word for accepted[0]?"""
    ans = t['accepted'][0] if t.get('accepted') else ''
    if not ans or '[' in ans:
        return False, 'cavabda [ad] kimi yer var'
    words = [re.sub(r"^[^A-Za-z']+|[^A-Za-z']+$", '', w) for w in ans.split()]
    words = [w for w in words if w]
    if len(words) < 3:
        return False, 'cavab 3 sözdən qısadır'
    first = words[0]
    if first.lower() in NOT_FIRST:
        return False, 'ilk söz yes/no/ok'
    if re.search(r'\d|@', ans.split()[0]):
        return False, 'ilk söz rəqəm/e-poçt'
    if first.lower() in proper_lower:
        return False, 'ilk söz addır'
    return True, ''


# Hand review of every IPUCU_CAVABI_VERIR hit (read the hint next to the accepted answer):
#   'cavab'      the hint gives the first word(s) or most of the answer;
#   'son söz'    the hint gives the last word ('please') or a fixed piece ('at the');
#   'qrammatika' the hint names a grammar word without giving the answer;
#   'yanlış'     false hit (a name).
LEAK_REVIEW = {
    'u3d1_c05': 'cavab', 'u4d5_c16': 'cavab', 'u5d7_c05': 'cavab', 'u5d7_c07': 'cavab', 'u6d6_c04': 'cavab',
    'u6d7_c08': 'cavab', 'b5_d6_p1': 'cavab', 'b5_d8_p1': 'cavab', 'b6_d7_p4': 'cavab',
    'u5d6_c04': 'son söz', 'u5d6_c13': 'son söz', 'u6d5_c03': 'son söz', 'u6d5_c11': 'son söz', 'u6d5_c12': 'son söz',
    'u5d8_c07': 'son söz',
    'd7_c08': 'qrammatika', 'u3d6_c13': 'qrammatika', 'u4d3_c05': 'qrammatika', 'u4d5_c15': 'qrammatika',
    'u4d5_c07': 'qrammatika', 'u5d3_c09': 'qrammatika', 'u5d3_c21': 'qrammatika', 'u5d4_c07': 'qrammatika',
    'u5d4_c10': 'qrammatika', 'u5d7_c12': 'qrammatika', 'u6d2_c07': 'qrammatika', 'u6d2_c10': 'qrammatika',
    'u6d3_c07': 'qrammatika', 'b3_d4_p1': 'qrammatika', 'b5_d3_p2': 'qrammatika', 'b6_d2_p2': 'qrammatika',
    'b6_d7_p2': 'qrammatika',
    'b3_d5_p1': 'yanlış',
}


def hint_leaks(t, proper):
    """English words of the accepted answers that appear in the İpucu text (AGENTS 21: hints never give the answer)."""
    hint = next((k for k in t.get('komek', []) if k.startswith('İpucu')), '')
    if not hint or not t.get('accepted'):
        return []
    ans = set()
    for a in t['accepted']:
        for tok, _ in tokens_with_pos(a):
            if tok not in proper and len(tok) > 2:
                ans.add(tok.lower())
    hint_tokens = {tok.lower() for tok, _ in tokens_with_pos(hint.split(':', 1)[1] if ':' in hint else hint)}
    return sorted(ans & hint_tokens)


def ladder(t, unit, exam, opts, proper, proper_lower):
    kinds, labels = [], []
    for k in t.get('komek', []):
        ks = step_kind(k)
        kinds.extend(ks)
        labels.append(k)
    exp = expected_steps(t, unit, exam)
    present = set(kinds)
    missing = [s for s in exp if s not in present]
    extra = [s for s in kinds if s not in exp and not exam]
    issues = []
    skipped = []
    for k in t.get('komek', []):
        ks = step_kind(k)
        body = k.split(':', 1)[1].strip() if ':' in k else ''
        if 'first' in ks and SKIP_RX.search(body):
            skipped.append('first')
        if 'sample' in ks and NO_AUDIO_RX.search(body):
            issues.append({'code': 'NUMUNE_SESSIZ', 'text': k[:140]})
        if ks == ['sample'] and k.split(':')[0].strip() == 'Nümunə' and not NO_AUDIO_RX.search(body):
            issues.append({'code': 'NUMUNE_SESSIZ', 'text': k[:140]})
    if 'first' in present and 'first' not in skipped and t['screen'] in PRODUCTION:
        ok, why = first_word_rule(t, proper_lower)
        if not ok:
            issues.append({'code': 'ILK_SOZ_KOD_GOSTERMEZ', 'text': why})
            skipped.append('first')          # the app will not show this step (designLesson.ts firstWordOf)
    if 'first' in skipped and t['screen'] in PRODUCTION and not any(i['code'] == 'ILK_SOZ_KOD_GOSTERMEZ' for i in issues):
        ok, _ = first_word_rule(t, proper_lower)
        if ok:
            issues.append({'code': 'ILK_SOZ_VERILE_BILERDI', 'text': 'cavab 3+ sözdür, kod ilk sözü verə bilər'})
    if 'reduce' in present and t['screen'] in COMPREHENSION and t['mode'] != 'L1.qeyd' and 0 < opts <= 2:
        issues.append({'code': 'AZALDACAQ_SEY_YOXDUR', 'text': f'seçim {opts}-dir, 2-yə endirmək olmur'})
    leak = hint_leaks(t, proper)
    if leak:
        issues.append({'code': 'IPUCU_CAVABI_VERIR', 'text': ', '.join(leak)})
    usable = [s for s in kinds if not (s == 'first' and 'first' in skipped)]
    return {'steps': [STEP_AZ.get(s, s) for s in kinds], 'count': len(kinds), 'usable': len(usable),
            'expected': [STEP_AZ[s] for s in exp], 'missing': [STEP_AZ[s] for s in missing],
            'extra': [STEP_AZ.get(s, s) for s in extra], 'skipped': [STEP_AZ[s] for s in skipped], 'issues': issues}


# ---------------------------------------------------------------- BACARIQ_BALANSI_V2.md cross-check
def parse_bacariq():
    """Read the V2 numbers BACARIQ_BALANSI_V2.md publishes (§2 units, §3 days) to compare with the data."""
    txt = open(os.path.join(V2, 'BACARIQ_BALANSI_V2.md'), encoding='utf-8').read()
    units, days = {}, {}
    for m in re.finditer(r'^\| (U[1-6]) \((\d+)\) \| [^|]+\| [^|]+\| \*\*(\d+) / (\d+) / (\d+) / (\d+)\*\* \|', txt, re.M):
        units[m.group(1)] = [int(m.group(i)) for i in range(3, 7)]
    for m in re.finditer(r'^\| (u[1-6]_d[1-8]) \| (\d+) \| [^|]+\| \**(\d+)\** / (\d+) / (\d+) / (\d+) \|', txt, re.M):
        days[m.group(1).replace('u', 'U').replace('_d', 'D')] = [int(m.group(i)) for i in range(3, 7)]
    return units, days


# ---------------------------------------------------------------- main
def skill_of(by_id, t):
    return by_id[t['id']]['Yeni bacarıq'] if t['id'] in by_id else SKILL_AZ[t['skill']]


def counts(ids, rows, by_id):
    c = Counter(skill_of(by_id, rows[i]) for i in ids)
    n = len(ids)
    return {s: c.get(s, 0) for s in SKILLS}, {s: round(100 * c.get(s, 0) / n, 1) if n else 0 for s in SKILLS}


def main():
    parts, days, order, pools, rows, by_id = build()
    proper = proper_nouns(rows)
    proper_lower = {p.lower() for p in proper} | {'ilora', 'lamir', 'tessa', 'i̇lora'}

    # scores: lessons + exams in course order; each pool after its unit's exam
    sc, seen_w, seen_m = score_all(order, rows, proper)
    unit_end = {}
    sw, sm = set(), set()
    for pid, p in parts.items():
        sub, sw, sm = score_all(p['ids'], rows, proper, sw, sm)
        if p['exam']:
            unit_end[p['unit']] = (set(sw), set(sm))
    pool_sc = {}
    for key, ids in pools.items():
        u = int(key[1])
        for i in ids:                # each pool task is scored against the unit end, not against other pool tasks
            pool_sc[i] = score_all([i], rows, proper, *unit_end[u])[0][i]

    part_of, pos_of = {}, {}
    for pid, p in parts.items():
        for k, i in enumerate(p['ids']):
            part_of[i], pos_of[i] = pid, k + 1
    day_of = {i: d for d, v in days.items() for i in v['ids']}

    tasks = []
    lad = {}
    for i in order + [x for v in pools.values() for x in v]:
        t = rows[i]
        is_pool = i not in part_of
        p, raw = (pool_sc if is_pool else sc)[i]
        unit = int(t['_file'][1])
        exam = (not is_pool) and parts[part_of[i]]['exam']
        # 'fewer targets' can always drop a target in a matching task; only a one-target task depends on the options
        L = ladder(t, unit, exam, raw['options'] if raw['targets'] == 1 else 0, proper, proper_lower)
        lad[i] = L
        tasks.append({
            'id': i, 'unit': unit, 'kind': 'pool' if is_pool else ('exam' if exam else 'lesson'),
            'day': None if is_pool else day_of[i], 'part': None if is_pool else part_of[i],
            'pos': None if is_pool else pos_of[i], 'screen': t['screen'], 'mode': t['mode'],
            'skill': skill_of(by_id, t), 'D': score(p), 'parts': p,
            'alt': alt_scores(p, t, raw), 'raw': raw, 'komek': L})
    T = {x['id']: x for x in tasks}

    # ---------- parts and days
    part_out = []
    for pid, p in parts.items():
        ds = [T[i]['D'] for i in p['ids']]
        cv = curve(ds)
        for f in cv['flags']:
            f['ids'] = [p['ids'][k - 1] for k in f['pos']]
        alt = {k: [f['code'] for f in curve([T[i]['alt'][k] for i in p['ids']])['flags']] for k in ALTS}
        c, sh = counts(p['ids'], rows, by_id)
        part_out.append({'id': pid, 'unit': p['unit'], 'day': p['day'], 'exam': p['exam'], 'ids': p['ids'],
                         'skills': c, 'skillShares': sh, 'meanD': round(st.mean(ds), 2), 'curve': cv,
                         'altFlags': alt, 'firstTask': {'id': p['ids'][0], 'D': ds[0], 'mode': rows[p['ids'][0]]['mode']},
                         'lastTask': {'id': p['ids'][-1], 'D': ds[-1], 'mode': rows[p['ids'][-1]]['mode'],
                                      'newWords': T[p['ids'][-1]]['raw']['newWords']}})
    P = {x['id']: x for x in part_out}

    day_out = []
    for did, d in days.items():
        ids = d['ids']
        bounds, pos = [], 0
        for pid in d['parts'][:-1]:
            pos += len(parts[pid]['ids'])
            bounds.append(pos)
        ds = [T[i]['D'] for i in ids]
        cv = curve(ds, bounds)
        for f in cv['flags']:
            f['ids'] = [ids[k - 1] for k in f['pos']]
        c, sh = counts(ids, rows, by_id)
        indep = sum(1 for i in ids if rows[i]['screen'] in ('S2', 'S3') or (rows[i]['screen'] == 'S1' and rows[i]['mode'] != 'S1.novbe'))
        day_out.append({'id': did, 'unit': d['unit'], 'day': d['day'], 'kind': d['kind'], 'parts': d['parts'],
                        'n': len(ids), 'skills': c, 'skillShares': sh, 'missingSkills': [s for s in SKILLS if c[s] == 0],
                        'maxSkillShare': max(sh.values()), 'independentSpeaking': indep,
                        'meanD': round(st.mean(ds), 2), 'curve': cv,
                        'partFlags': {pid: [f['code'] for f in P[pid]['curve']['flags']] for pid in d['parts']}})
    Dd = {x['id']: x for x in day_out}

    # ---------- units
    unit_out = []
    for u in range(1, 7):
        les = [x for x in tasks if x['unit'] == u and x['kind'] == 'lesson']
        exm = [x for x in tasks if x['unit'] == u and x['kind'] == 'exam']
        pol = [x for x in tasks if x['unit'] == u and x['kind'] == 'pool']
        def sk(xs):
            c = Counter(x['skill'] for x in xs)
            return {s: c.get(s, 0) for s in SKILLS}
        def meanby(xs):
            g = defaultdict(list)
            for x in xs:
                g[x['skill']].append(x['D'])
            return {s: round(st.mean(g[s]), 2) if g[s] else None for s in SKILLS}
        lp = [x for x in part_out if x['unit'] == u and not x['exam']]
        fl = Counter(f['code'] for x in lp for f in x['curve']['flags'])
        unit_out.append({
            'unit': f'U{u}', 'lessonSkills': sk(les), 'examSkills': sk(exm), 'poolSkills': sk(pol),
            'lessonPlusExamSkills': sk(les + exm),
            'lessonPlusExamShares': {s: round(100 * v / (len(les) + len(exm)), 1) for s, v in sk(les + exm).items()},
            'meanD': {'lesson': round(st.mean(x['D'] for x in les), 2), 'exam': round(st.mean(x['D'] for x in exm), 2),
                      'pool': round(st.mean(x['D'] for x in pol), 2)},
            'meanDBySkillLesson': meanby(les),
            # same without new words / new modes (exams have almost none, so this is the fair lesson-exam comparison)
            'meanDnoNew': {'lesson': round(st.mean(x['alt']['noNew'] for x in les), 2),
                           'exam': round(st.mean(x['alt']['noNew'] for x in exm), 2)},
            'meanDByDay': {f'D{d}': Dd[f'U{u}D{d}']['meanD'] for d in range(1, 9)},
            'partFlagCounts': dict(fl), 'lessonParts': len(lp),
            'shapes': dict(Counter(x['curve']['shape'] for x in lp)),
            # growth checks (lesson tasks): answer length of own answers, English heard before a listening task
            'meanAnswerWordsProduction': round(st.mean(x['raw']['answerWords'] for x in les if x['screen'] in PRODUCTION), 2),
            'meanInputWordsListening': round(st.mean(x['raw']['inputWords'] for x in les if x['screen'] == 'L1'), 2),
            'meanInputWordsReading': round(st.mean(x['raw']['inputWords'] for x in les if x['screen'] == 'R1'), 2),
        })

    # ---------- cross-check with BACARIQ_BALANSI_V2.md
    bu, bd = parse_bacariq()
    diffs = []
    for x in unit_out:
        mine = [x['lessonPlusExamSkills'][s] for s in SKILLS]
        if x['unit'] in bu and bu[x['unit']] != mine:
            diffs.append({'where': x['unit'], 'doc': bu[x['unit']], 'data': mine})
    for x in day_out:
        if x['kind'] != 'lesson':
            continue
        mine = [x['skills'][s] for s in SKILLS]
        if x['id'] in bd and bd[x['id']] != mine:
            diffs.append({'where': x['id'], 'doc': bd[x['id']], 'data': mine})

    # ---------- course summaries
    lesson_tasks = [x for x in tasks if x['kind'] == 'lesson']
    scr_mean = {s: round(st.mean(x['D'] for x in lesson_tasks + [y for y in tasks if y['kind'] == 'exam'] if x['screen'] == s), 2)
                for s in ['S1', 'S2', 'S3', 'L1', 'R1', 'W1']}
    lp_all = [x for x in part_out if not x['exam']]
    ex_all = [x for x in part_out if x['exam']]
    flag_parts = Counter()
    for x in lp_all:
        for code in {f['code'] for f in x['curve']['flags']}:
            flag_parts[code] += 1
    alt_parts = {k: Counter() for k in ALTS}
    for x in lp_all:
        for k in ALTS:
            for code in set(x['altFlags'][k]):
                alt_parts[k][code] += 1
    # robustness: share of base flags that persist under each alternative weighting
    persist = {}
    for k in ALTS:
        tot = keep = 0
        for x in lp_all:
            base = {f['code'] for f in x['curve']['flags']}
            tot += len(base)
            keep += len(base & set(x['altFlags'][k]))
        persist[k] = f'{keep}/{tot}'
    komek_les = [x for x in tasks if x['kind'] != 'exam']
    issue_counts = Counter(i['code'] for x in komek_les for i in x['komek']['issues'])
    missing_counts = Counter(m for x in komek_les for m in x['komek']['missing'])
    full = sum(1 for x in komek_les if not x['komek']['missing'])
    exam_with_komek = sum(1 for x in tasks if x['kind'] == 'exam' and x['komek']['count'])
    by_unit_ladder = {}
    for u in range(1, 7):
        xs = [x for x in komek_les if x['unit'] == u]
        by_unit_ladder[f'U{u}'] = {'tasks': len(xs), 'full': sum(1 for x in xs if not x['komek']['missing']),
                                  'empty': sum(1 for x in xs if x['komek']['count'] == 0),
                                  'meanSteps': round(st.mean(x['komek']['count'] for x in xs), 2),
                                  'meanUsable': round(st.mean(x['komek']['usable'] for x in xs), 2)}

    # skill x difficulty: how many tasks of each skill are in the top third of their own part
    top_third = Counter()
    per_skill = Counter()
    for x in lp_all:
        ds = sorted((T[i]['D'] for i in x['ids']), reverse=True)
        cut = ds[max(0, len(ds) // 3 - 1)]
        for i in x['ids']:
            per_skill[T[i]['skill']] += 1
            if T[i]['D'] >= cut:
                top_third[T[i]['skill']] += 1

    summary = OrderedDict([
        ('tasks', {'lesson': len(lesson_tasks), 'exam': sum(1 for x in tasks if x['kind'] == 'exam'),
                   'pool': sum(1 for x in tasks if x['kind'] == 'pool')}),
        ('Ddistribution', dict(sorted(Counter(x['D'] for x in tasks if x['kind'] != 'pool').items()))),
        ('meanDByScreen', scr_mean),
        ('timeEstimateSec', TIME_SEC),
        ('spearmanScreenMeanVsTime', spearman([scr_mean[s] for s in TIME_SEC], [TIME_SEC[s] for s in TIME_SEC])),
        ('lessonParts', len(lp_all)),
        ('lessonPartShapes', dict(Counter(x['curve']['shape'] for x in lp_all))),
        ('lessonPartsWithFlag', dict(flag_parts)),
        ('lessonPartsWithAnyFlag', sum(1 for x in lp_all if x['curve']['flags'])),
        ('lessonPartsWarmupOK', sum(1 for x in lp_all if x['curve'].get('warmup'))),
        ('lessonPartsEndBelowPeak', sum(1 for x in lp_all if x['curve'].get('endBelowPeak'))),
        ('lessonPartsLastHasNewWords', sum(1 for x in lp_all if x['lastTask']['newWords'])),
        ('examShapes', dict(Counter(x['curve']['shape'] for x in ex_all))),
        ('examFlags', {x['id']: [f['code'] for f in x['curve']['flags']] for x in ex_all}),
        ('altFlagParts', {k: dict(v) for k, v in alt_parts.items()}),
        ('flagPersistence', persist),
        ('dayFlags', dict(Counter(f['code'] for x in day_out if x['kind'] == 'lesson' for f in x['curve']['flags']))),
        ('skillTopThirdOfPart', {s: f'{top_third[s]}/{per_skill[s]}' for s in SKILLS}),
        ('meanDBySkillLesson', {s: round(st.mean(x['D'] for x in tasks if x['kind'] == 'lesson' and x['skill'] == s), 2)
                                for s in SKILLS}),
        ('listeningLesson', {'tasks': sum(1 for x in tasks if x['kind'] == 'lesson' and x['skill'] == 'dinləmə'),
                             'Dupto2': sum(1 for x in tasks if x['kind'] == 'lesson' and x['skill'] == 'dinləmə' and x['D'] <= 2),
                             'L1qeyd': sum(1 for x in tasks if x['kind'] == 'lesson' and x['mode'] == 'L1.qeyd'),
                             'L1qeydMeanD': round(st.mean(x['D'] for x in tasks if x['kind'] == 'lesson' and x['mode'] == 'L1.qeyd'), 2)}),
        ('komek', {'checkedTasks': len(komek_les), 'fullLadder': full, 'missing': dict(missing_counts),
                   'issues': dict(issue_counts), 'examTasksWithKomek': exam_with_komek, 'byUnit': by_unit_ladder,
                   'hintLeakReview': dict(Counter(LEAK_REVIEW.get(x['id'], 'oxunmayıb') for x in komek_les
                                                  for i in x['komek']['issues'] if i['code'] == 'IPUCU_CAVABI_VERIR')),
                   'stepCountDist': dict(sorted(Counter(x['komek']['count'] for x in komek_les).items())),
                   'usableStepDist': dict(sorted(Counter(x['komek']['usable'] for x in komek_les).items())),
                   'usableStepDistProduction': dict(sorted(Counter(x['komek']['usable'] for x in komek_les
                                                                   if x['screen'] in PRODUCTION).items())),
                   'productionTasks': sum(1 for x in komek_les if x['screen'] in PRODUCTION)}),
        ('bacariqDocDiffs', diffs),
        ('daysMissingSkill', {x['id']: x['missingSkills'] for x in day_out if x['kind'] == 'lesson' and x['missingSkills']}),
        ('daysIndependentSpeakingUnder2', {x['id']: x['independentSpeaking'] for x in day_out if x['kind'] == 'lesson' and x['independentSpeaking'] < 2}),
        ('partsMissingSkillCount', Counter(len([s for s in SKILLS if x['skills'][s] == 0]) for x in lp_all)),
        ('partsOneSkillOver50', [x['id'] for x in lp_all if max(x['skillShares'].values()) > 50]),
        ('properNounsExcluded', sorted(proper)),
    ])

    meta = {
        'generatedBy': 'docs/ekran-v2/is/agilli/tools/c_cetinlik.py',
        'sources': ['BUTUN_640_TAPSIRIQ_XERITESI.csv (order, Yeni bacarıq)', 'is/map/out/*.json (fields)'],
        'formula': 'D = P + U + A + G + T + S + Y + M',
        'parts': WEIGHTS,
        'alternatives': {'prod3': 'P: özü demə/yazma 3 (2 əvəzinə)', 'noInput': 'G = T = 0',
                         'noNew': 'Y = M = 0', 'write1': 'klaviatura ilə ingiliscə yazmaq +1 (W1, L1.qeyd)',
                         'minAnswer': 'U ən qısa qəbul olunan cavabdan hesablanır'},
        'flags': {
            'CETIN_BASLANGIC': f'1-ci tapşırıq hissənin ən çətin iki tapşırığındandır və mediandan ≥{GAP} yuxarıdır',
            'IKI_CETIN_YANASI': f'ən çətin iki səviyyədən iki tapşırıq yan-yanadır, ikisi də mediandan ≥{GAP} yuxarı',
            'IKI_CETIN_SERHEDDE': 'eyni, amma iki hissənin sərhədində (yalnız gün səviyyəsində)',
            'SON_EN_CETIN': f'son tapşırıq hissənin ən çətinidir və mediandan ≥{GAP} yuxarıdır',
            'ZIRVE_TEZ': 'ən çətin tapşırıq hissənin ilk üçdə birindədir (1-ci deyil)',
        },
        'shapes': {'ideal': '1-ci ≤ median, zirvə ilk üçdə birdən sonra, son < zirvə',
                   'düz': 'max − min ≤ 1', 'pozulmuş': 'qalanı', 'qısa': '4-dən az tapşırıq'},
        'notTested': 'Heç nə telefonda yoxlanmayıb. D çətinliyin təxminidir, öyrənən nəticəsi deyil.',
    }
    data = OrderedDict([('meta', meta), ('summary', summary), ('units', unit_out), ('lessons', day_out),
                        ('parts', part_out), ('tasks', tasks)])
    if os.path.exists(OUT):
        old = json.load(open(OUT, encoding='utf-8'))
        if 'moves' in old:
            data['moves'] = old['moves']
    json.dump(data, open(OUT, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)

    # ---------- print
    print(json.dumps({k: v for k, v in summary.items() if k != 'properNounsExcluded'}, ensure_ascii=False, indent=1, default=str))
    for x in unit_out:
        print(x['unit'], 'L+X', x['lessonPlusExamSkills'], 'meanD', x['meanD'], 'bySkill', x['meanDBySkillLesson'],
              'flags', x['partFlagCounts'], 'shapes', x['shapes'], 'byDay', x['meanDByDay'])
    print('wrote', OUT)


if __name__ == '__main__':
    main()
