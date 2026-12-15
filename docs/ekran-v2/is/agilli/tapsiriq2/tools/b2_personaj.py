#!/usr/bin/env python3
"""B2 (Tapşırıq 2) — personajların görünüşü: ilk görünüş, bölmə üzrə say, U4-dən əvvəl Tessa.
Yalnız oxuyur. İşə salmaq (repo kökündən):
  python3 docs/ekran-v2/is/agilli/tapsiriq2/tools/b2_personaj.py > /tmp/b2_personaj.txt
Mənbələr: BUTUN_640_TAPSIRIQ_XERITESI.csv (640 sətir, sıra = kurs sırası), map/out/u*_pool.json (review pool),
agilli/B_vizual_teq.csv (fiqurlar), src/data/audioFiles.ts (tətbiqdəki səs faylları), audio/audio_manifest.json (sources)."""
import csv, json, re, glob, collections, os, sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../../..'))
P = lambda *a: os.path.join(ROOT, *a)
rows = list(csv.DictReader(open(P('docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv'), encoding='utf-8-sig')))
fig = {r['id']: r for r in csv.DictReader(open(P('docs/ekran-v2/is/agilli/B_vizual_teq.csv'), encoding='utf-8'))}

def day_of(part):
    if 'exam' in part: return 'X'
    m = re.search(r'_d(\d)', part); return 'D' + m.group(1)

MAIN_TXT = ['Yeni situasiya mətni', 'Öyrənənin görəcəyi iş', 'Qəbul edilən cavab nümunəsi', 'Hərəkət və nəticə']
VOICE = ['Mövcud səs', 'Lazım olan yeni səs']
CHARS = {
    'İlora': (r'İlora|Ilora', 'girl', 'ilora'),
    'Lamir': (r'Lamir', 'boy', 'lamir'),
    'Tessa': (r'Tessa', 'friend', 'tessa'),
}
# Adlı ikinci dərəcəli adamlar və təkrarlanan rollar (yalnız situasiya + iş mətni)
SECOND = {
    'Leo (Tessanın oğlu)': r'\bLeo\b', 'Elvin': r'Elvin', 'Lina (sənin bacın)': r'\bLina', 'Lala': r'\bLala',
    'Murad': r'Murad', 'Kamal': r'Kamal', 'Nigar': r'Nigar', 'Nora': r'\bNora', 'Aysel': r'Aysel', 'Ali': r'\bAli\b',
    'Mark': r'\bMark\b',
    'qonşu': r'[Qq]onşu', 'həmkar / iş yoldaşı': r'[Hh]əmkar|iş yoldaş', 'kurs yoldaşı': r'[Kk]urs yoldaş|[Yy]oldaş',
    'müəllim': r'[Mm]üəllim', 'kassir / işçi': r'[Kk]assir|İşçi|işçi', 'ofisiant': r'[Oo]fisiant',
    'resepsiyaçı / qeydiyyatçı': r'[Rr]esepsiya|[Qq]eydiyyatçı', 'məşqçi': r'[Mm]əşqçi', 'sərnişin / yolçu': r'[Ss]ərnişin|yolçu',
    'nənə / baba (sənin və ya İloranın)': r'[Nn]ənə|[Bb]aba[ns]', 'yeni tanış': r'[Yy]eni tanış|[Tt]anış', 'qonaq': r'[Qq]onaq',
    'satıcı / bazar': r'[Ss]atıcı|[Bb]azar', 'sürücü': r'[Ss]ürücü',
}
VOICE_SEC = {'strangerF (adsız qadın səsi)': 'strangerF:', 'strangerM (adsız kişi səsi)': 'strangerM:'}

def detect(r):
    main = ' '.join(r[k] for k in MAIN_TXT)
    voice = ' '.join(r[k] for k in VOICE)
    figs = fig.get(r['Tapşırıq ID-si'], {}).get('figures', '')
    out = {}
    for name, (rx, role, fg) in CHARS.items():
        how = []
        if re.search(rx, main): how.append('ad')
        if re.search(r'(^|\|\s*)' + role + r':', voice) or voice.strip().startswith(role + ':'): how.append('səs')
        if fg in figs: how.append('fiqur')
        if re.search(rx, r['Review variantı']) or re.search(role + r':', r['Review variantı']): how.append('review')
        if how: out[name] = how
    return out

order = []
for i, r in enumerate(rows):
    u = int(r['Bölmə']); d = day_of(r['Hissə'])
    order.append((u, d, r['Tapşırıq ID-si'], r))

# 1) adlı personajlar: ilk görünüş (əsas tapşırıq: ad|səs|fiqur), bölmə sayları
first = {}; per_unit = collections.defaultdict(lambda: collections.Counter())
per_unit_review = collections.defaultdict(lambda: collections.Counter())
per_unit_named = collections.defaultdict(lambda: collections.Counter())
early_tessa = []
for u, d, tid, r in order:
    det = detect(r)
    for name, how in det.items():
        mainhow = [h for h in how if h != 'review']
        if mainhow:
            per_unit[name][u] += 1
            if 'ad' in mainhow: per_unit_named[name][u] += 1
            first.setdefault(name, (u, d, tid, '+'.join(mainhow), r['Yeni situasiya mətni'].replace('\n', ' / ')[:110]))
        else:
            per_unit_review[name][u] += 1
        if name == 'Tessa' and u <= 3:
            early_tessa.append((u, d, tid, r['Yeni rejim'], '+'.join(how), r['Mövcud səs'], r['Yeni situasiya mətni'].replace('\n', ' / ')[:90]))

print('# 1. Adlı personajlar — ilk görünüş (əsas tapşırıq; ad=mətndə adı, səs=xəritədə rol səsi, fiqur=B_vizual_teq)')
for n, f in first.items(): print(n, '|', f)
print('\n# 2. Bölmə üzrə tapşırıq sayı (əsas tapşırıq, ad|səs|fiqur) / yalnız adı ilə / yalnız review-da')
for n in CHARS:
    print(n, 'əsas', [per_unit[n][u] for u in range(1, 7)], 'ad', [per_unit_named[n][u] for u in range(1, 7)],
          'yalnız-review', [per_unit_review[n][u] for u in range(1, 7)], 'cəmi əsas', sum(per_unit[n].values()))

# 3) ikinci dərəcəli adlar və rollar
print('\n# 3. İkinci dərəcəli adlar və rollar (situasiya+iş mətni): ilk görünüş, bölmə sayları')
for name, rx in SECOND.items():
    cnt = collections.Counter(); fst = None
    for u, d, tid, r in order:
        t = r['Yeni situasiya mətni'] + ' ' + r['Öyrənənin görəcəyi iş']
        if re.search(rx, t):
            cnt[u] += 1; fst = fst or (u, d, tid)
    print(name, '| ilk', fst, '| say', [cnt[u] for u in range(1, 7)])
for name, key in VOICE_SEC.items():
    cnt = collections.Counter(u for u, d, tid, r in order if key in r['Mövcud səs'] + r['Lazım olan yeni səs'])
    print(name, '| say', [cnt[u] for u in range(1, 7)])

# 4) yerlər (fon) — ilk bölmə
print('\n# 4. Fonlar (B_vizual_teq bg) — ilk bölmə və bölmə sayları')
bgc = collections.defaultdict(collections.Counter)
for tid, f in fig.items():
    if f['bg']: bgc[f['bg']][f['unit']] += 1
for bg, c in sorted(bgc.items(), key=lambda kv: min(kv[1])):
    print(bg, dict(sorted(c.items())))

# 5) Tessa U1-U3 (əsas + review), tətbiqdə səs faylı
af = open(P('src/data/audioFiles.ts'), encoding='utf-8').read()
have = collections.defaultdict(set)
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', af, re.M):
    for role in re.findall(r'(\w+):\s*require', m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)

# + tətbiqdən kənar (endirilən) səslər: src/data/remoteAudioFiles.ts
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', open(P('src/data/remoteAudioFiles.ts'), encoding='utf-8').read(), re.M):
    for role in re.findall(r"(\w+):\s*'", m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)
man = json.load(open(P('audio/audio_manifest.json')))['entries']
print('\n# 5. Tessa U1–U3: hər sətir (xəritə CSV). how: ad/səs/fiqur/review')
main_ids = [e for e in early_tessa if any(h in e[4] for h in ('ad', 'səs', 'fiqur'))]
rev_ids = [e for e in early_tessa if e[4] == 'review']
for e in early_tessa: print(e)
print('Tessa U1–U3 əsas tapşırıq (ad|səs|fiqur):', len(main_ids), '| yalnız review:', len(rev_ids))
print('  bölmə üzrə əsas:', collections.Counter(e[0] for e in main_ids), ' review:', collections.Counter(e[0] for e in rev_ids))

print('\n# 6. Tətbiqdə friend (Tessa) səsi ilə yazılmış və U1–U3-də işlənən fayllar (manifest sources), strangerF/girl alternativi')
n_alt = 0; n_all = 0
for e in man:
    if e['role'] != 'friend': continue
    us = {re.match(r'a1_en_b(\d)', s).group(1) for s in e['sources'] if re.match(r'a1_en_b(\d)', s)}
    if not us & {'1', '2', '3'}: continue
    n_all += 1
    alt = sorted(have.get(e['text'], set()) & {'strangerF', 'girl', 'strangerM'})
    n_alt += bool(set(alt) & {'strangerF'})
    print(repr(e['text']), '| sources:', ', '.join(e['sources']), '| başqa səs var:', alt or '—', '| U4+ da işlənir:', sorted(us - {'1', '2', '3'}) or '—')
print('friend faylı U1–U3-də:', n_all, '| eyni mətn strangerF səsində də var:', n_alt)

# 7) Review pool (map/out/u*_pool.json): Tessa U1–U3
print('\n# 7. Review pool (xəritə): Tessa adı və ya friend səsi, bölmə üzrə')
for u in range(1, 7):
    pool = json.load(open(P(f'docs/ekran-v2/is/map/out/u{u}_pool.json')))
    hit = [t['id'] for t in pool if 'Tessa' in (t.get('situation_az', '') + t.get('learner_action', ''))
           or any(p.get('role') == 'friend' for p in t.get('partner_lines', []))]
    print(f'U{u}', len(pool), 'pool tapşırığı; Tessa:', len(hit), hit if u <= 3 else '')

# 8) Adlı personaj hansı yerdə/kanalda görünür (situasiya mətnində açar söz), bölmə üzrə
PLACES = {'çat/mesaj': r'[Çç]at|mesaj|yazır|yazdı', 'zəng': r'zəng', 'kafe': r'[Kk]afe', 'kurs/sinif': r'[Kk]urs|dərs',
          'ziyafət/qonaqlıq': r'[Zz]iyafət|qonaqlı', 'ev': r'\bev|evində|evdə|qapısı', 'ofis/iş': r'[Oo]fis|işdə|işdən',
          'albom/şəkil': r'albom|şəkil', 'bazar/mağaza': r'[Bb]azar', 'səyahət (otel/hava limanı/qatar)': r'[Oo]tel|[Hh]ava limanı|[Qq]atar|[Hh]ostel'}
print('\n# 8. Personaj + yer/kanal (situasiya mətnində həm ad, həm açar söz), bölmə U1..U6')
for name, (rx, role, fg) in CHARS.items():
    res = {}
    for pl, prx in PLACES.items():
        c = [sum(1 for uu, d, tid, r in order if uu == u and re.search(rx, r['Yeni situasiya mətni']) and re.search(prx, r['Yeni situasiya mətni'])) for u in range(1, 7)]
        if sum(c): res[pl] = c
    print(name, res)
