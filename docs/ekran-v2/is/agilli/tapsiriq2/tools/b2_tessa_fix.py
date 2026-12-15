#!/usr/bin/env python3
"""B2 — U1–U3-də Tessa olan hər tapşırıq üçün düzəliş variantı və səs təsiri (yalnız oxuyur).
  python3 docs/ekran-v2/is/agilli/tapsiriq2/tools/b2_tessa_fix.py
Qayda: friend sətri üçün eyni mətn strangerF səsində tətbiqdə varsa → 'adsız qadın, yeni səs 0';
girl səsində varsa və tapşırıqda İlora başqa sətir demirsə → 'İlora, yeni səs 0'; heç biri yoxdursa → 'yeni səs lazım (sahib)'.
Səs mövcudluğu: src/data/audioFiles.ts + remoteAudioFiles.ts."""
import csv, re, os, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../../..'))
P = lambda *a: os.path.join(ROOT, *a)
rows = list(csv.DictReader(open(P('docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv'), encoding='utf-8-sig')))
fig = {r['id']: r for r in csv.DictReader(open(P('docs/ekran-v2/is/agilli/B_vizual_teq.csv'), encoding='utf-8'))}
af = open(P('src/data/audioFiles.ts'), encoding='utf-8').read()
have = collections.defaultdict(set)
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', af, re.M):
    for role in re.findall(r'(\w+):\s*require', m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)

# + tətbiqdən kənar (endirilən) səslər: src/data/remoteAudioFiles.ts
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', open(P('src/data/remoteAudioFiles.ts'), encoding='utf-8').read(), re.M):
    for role in re.findall(r"(\w+):\s*'", m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)
key = lambda t: t.replace('…', '').strip()

def lines(s):
    return [(m.group(1), m.group(2).strip()) for m in re.finditer(r'(girl|boy|friend|strangerF|strangerM|narrator):\s*([^|\[]+?)\s*(?:\[[^\]]*\])?\s*(?=\||$)', s)]

stat = collections.Counter(); out = []
for r in rows:
    u = int(r['Bölmə'])
    if u > 3: continue
    tid = r['Tapşırıq ID-si']
    main = r['Yeni situasiya mətni'] + ' ' + r['Öyrənənin görəcəyi iş'] + ' ' + r['Qəbul edilən cavab nümunəsi'] + ' ' + r['Hərəkət və nəticə']
    rv = r['Review variantı']
    figs = fig.get(tid, {}).get('figures', '')
    ml = lines(r['Mövcud səs'] + ' | ' + r['Lazım olan yeni səs'])
    rvs = ' | '.join(seg.split('||')[0] for seg in rv.split('Səs:')[1:])  # review + yazılı əkiz
    rl = lines(rvs)
    named = 'Tessa' in main; fr_main = [t for ro, t in ml if ro == 'friend']
    named_rv = 'Tessa' in rv; fr_rv = [t for ro, t in rl if ro == 'friend']
    has_fig = 'tessa' in figs
    if not (named or fr_main or named_rv or fr_rv or has_fig): continue
    girl_used = any(ro == 'girl' for ro, t in ml)
    def plan(texts, girl_busy):
        res = []
        for t in texts:
            h = have.get(key(t), set())
            if 'strangerF' in h: res.append(f'"{t}": strangerF var → adsız qadın, yeni səs 0'); stat['strangerF'] += 1
            elif 'girl' in h and not girl_busy: res.append(f'"{t}": girl var → İlora, yeni səs 0'); stat['girl'] += 1
            elif 'friend' in h: res.append(f'"{t}": yalnız friend faylı var → (a) ad/avatar dəyişir, friend səsi "adsız dost" kimi qalır (KAN-7) və ya (b) 1 yeni strangerF səsi — SAHİB'); stat['need'] += 1
            else: res.append(f'"{t}": tətbiqdə səs faylı yoxdur (oxu sətri) → yalnız rol dəyişir, yeni səs 0'); stat['nofile'] += 1
        return res
    where = []
    if named: where.append('ad(əsas)')
    if fr_main: where.append('səs(əsas)')
    if has_fig: where.append('fiqur')
    if named_rv: where.append('ad(review)')
    if fr_rv: where.append('səs(review)')
    out.append((u, tid, r['Yeni rejim'].split()[0], '+'.join(where), plan(fr_main, girl_used), plan(fr_rv, False)))

for o in out:
    print(f'U{o[0]} {o[1]} {o[2]} [{o[3]}]')
    for x in o[4]: print('   əsas:', x)
    for x in o[5]: print('   review:', x)
print('\nCƏMİ tapşırıq:', len(out), '| bölmə:', collections.Counter(o[0] for o in out))
print('Yalnız review-da:', sum(1 for o in out if all('review' in w for w in o[3].split('+'))))
print('Friend sətirləri üzrə həll:', dict(stat))
