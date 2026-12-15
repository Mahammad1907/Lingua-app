#!/usr/bin/env python3
"""B2 — imtahan (U1X–U6X) ilə dərslərin müqayisəsi. Yalnız oxuyur.
  python3 docs/ekran-v2/is/agilli/tapsiriq2/tools/b2_imtahan.py            # cədvəllər
  python3 docs/ekran-v2/is/agilli/tapsiriq2/tools/b2_imtahan.py --tasks    # + hər imtahan tapşırığı ayrıca
Mənbə: map/out/u*_d*.json + u*_exam.json (məzmun), agilli/C_metrics.json (D, P, seçim sayı, Kömək),
BUTUN_640_TAPSIRIQ_XERITESI.csv (kurs sırası). Ölçülərin tərifi B_personaj_ve_imtahan.md §2.1-dədir."""
import json, csv, re, os, glob, sys, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../../..'))
P = lambda *a: os.path.join(ROOT, *a)
C = {t['id']: t for t in json.load(open(P('docs/ekran-v2/is/agilli/C_metrics.json')))['tasks'] if t['kind'] != 'pool'}
rows = list(csv.DictReader(open(P('docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv'), encoding='utf-8-sig')))
J = {}
for f in glob.glob(P('docs/ekran-v2/is/map/out/u*_*.json')):
    if 'pool' in f: continue
    for t in json.load(open(f)): J[t['id']] = t

NAMES = {'ilora', 'lamir', 'tessa', 'ali', 'nora', 'aysel', 'murad', 'nigar', 'lina', 'lala', 'elvin', 'kamal', 'leo', 'anna', 'tom', 'mark',
         'hasanova', 'aliyeva', 'aliyev', 'hasanov', 'mammadov', 'ms', 'mr', 'ad'}
def norm(s): return re.sub(r'[^a-z0-9\' ]', ' ', s.lower().replace('’', "'")).split()
def sent(s): return ' '.join(norm(s))
def words(s): return [w for w in norm(s) if not w.isdigit() and len(w) > 0 and w not in NAMES and not re.fullmatch(r'[a-z]', w)]

def texts(t):
    acc = [a for a in t.get('accepted', []) if a][:1]
    pl = [p['text'] for p in t.get('partner_lines', [])]
    se = [s for s in t.get('shown_english', []) if s]
    return acc, pl, se

# kurs sırası, dərs (öyrədən) tapşırıqları
order = []
for r in rows:
    tid = r['Tapşırıq ID-si']; u = int(r['Bölmə'])
    ex = 'exam' in r['Hissə']; m = re.search(r'_d(\d)', r['Hissə'])
    order.append((u, 'X' if ex else 'D' + m.group(1), tid, ex))

first_unit = {}; first_day = {}; lesson_sent = collections.defaultdict(set); freq = collections.Counter()
for u, d, tid, ex in order:
    t = J[tid]; acc, pl, se = texts(t)
    for s in acc + pl + se:
        for w in words(s): freq[w] += 1
    if ex: continue
    for s in acc + pl + se:
        lesson_sent[u].add(sent(s))
        for w in words(s):
            first_unit.setdefault(w, u); first_day.setdefault(w, (u, d))
STOP = {w for w, _ in freq.most_common(40)}

def seen_before(u):  # dərs cümlələri: bu bölmə və əvvəlki bölmələr
    s = set()
    for k in range(1, u + 1): s |= lesson_sent[k]
    return s

CUE = re.compile(r'[Kk]art(da|dakı)|düşüncə balonu|balondakı|[Şş]əkil(də|ə bax|dəki halına)|rol kartı|Kartda')
def classify(tid, prior):
    t = J[tid]; c = C[tid]; u = c['unit']; acc, pl, se = texts(t)
    Pp = c['parts']['P']; skill = t['skill']; mode = t['mode']
    prod = Pp == 2
    # hərfi təkrar: istehsalda 1-ci qəbul cavabı; tanımada bütün hədəf sətirləri dərsdə hərfi var
    before = seen_before(u) if c['kind'] == 'exam' else prior  # dərs: yalnız bundan ƏVVƏLKİ dərs tapşırıqları
    if prod:
        target = acc
    else:
        target = pl if skill == 'listening' else (se or pl)
    target = [x for x in target if sent(x)]
    repeat = bool(target) and all(sent(x) in before for x in target)
    # xatırlama: əvvəlki bölmədə öyrədilmiş məzmun sözü (STOP xaric)
    content = {w for s in acc + pl + se for w in words(s) if w not in STOP}
    recall = u > 1 and any(first_unit.get(w, 99) < u for w in content)
    days = {first_day[w] for w in content if w in first_day}
    combined = len(days) >= 2
    untaught = sorted(w for w in content if first_unit.get(w, 99) > u)
    # dinləmə növü
    lis = None
    if skill == 'listening':
        heard = ' '.join(pl[:max(1, len(pl) - 1)]) if len(pl) > 1 else ' '.join(pl)
        nw = len(norm(heard))
        if mode == 'L1.qeyd': lis = 'köçürmə'
        elif nw <= 2: lis = 'söz-uyğunlaşdırma'
        else: lis = 'anlama'
    hidden = ('mətn görünmür' in t['learner_action'] or 'transkript gizli' in t['learner_action']) and skill != 'listening'
    opts = c['raw']['options'] if Pp == 0 else 0
    chance = round(100 / opts) if opts else None
    cue = bool(CUE.search(t['situation_az'])) and prod
    return dict(id=tid, unit=u, kind=c['kind'], skill=skill, mode=mode, D=c['D'], Dnn=c['D'] - c['parts']['Y'] - c['parts']['M'],
                prod=prod, ans_words=c['raw']['answerWords'], repeat=repeat, recall=recall, combined=combined, untaught=untaught,
                lis=lis, hidden=hidden, chance=chance, cue=cue, komek=c['komek']['usable'],
                slow='Yavaş' in t['learner_action'] or 'təkrar' in t['learner_action'])

R = []; prior = set()
for u, d, tid, ex in order:
    R.append(classify(tid, set(prior)))
    if not ex:
        a, p_, s_ = texts(J[tid]); prior |= {sent(x) for x in a + p_ + s_}
pct = lambda a, b: f'{100 * a / b:.0f}%' if b else '—'
def summary(sel):
    n = len(sel)
    lis = [x for x in sel if x['skill'] == 'listening']; prod = [x for x in sel if x['prod']]; rec = [x for x in sel if not x['prod']]
    ch = [x['chance'] for x in rec if x['chance']]
    return dict(n=n, D=round(sum(x['D'] for x in sel) / n, 2), Dnn=round(sum(x['Dnn'] for x in sel) / n, 2),
                komek=round(sum(x['komek'] for x in sel) / n, 2),
                prod=pct(len(prod), n), prod3=pct(sum(1 for x in prod if x['ans_words'] >= 4 and not x['cue']), n),
                repeat=pct(sum(x['repeat'] for x in sel), n), recall=pct(sum(x['recall'] for x in sel), n),
                combined=pct(sum(x['combined'] for x in sel), n), cue=pct(sum(x['cue'] for x in prod), len(prod)),
                lis_n=len(lis), lis_real=pct(sum(1 for x in lis if x['lis'] == 'anlama'), len(lis)),
                lis_types=dict(collections.Counter(x['lis'] for x in lis)), hidden=sum(x['hidden'] for x in sel),
                chance=round(sum(ch) / len(ch)) if ch else None, ans=round(sum(x['ans_words'] for x in prod) / len(prod), 2) if prod else 0)

print('Ölçülər: D (C_metrics), Dnn = D − Y − M (yeni söz/rejim xalı çıxılır), Kömək = işləyən pillə (orta),')
print('istehsal %, uzun müstəqil % (istehsal, cavab ≥4 söz, məzmun kartda verilmir), hərfi təkrar %, əvvəlki bölmədən xatırlama %,')
print('birləşmə % (məzmun sözləri ≥2 fərqli dərs günündə öyrədilib), kart-ipucu % (istehsalın içində), dinləmə: say / anlama %, gizli mətnli dinləmə (danışıqda),')
print('tanımada təsadüfi tapma ehtimalı % (orta), istehsalda cavab uzunluğu (söz)')
hdr = ['n', 'D', 'Dnn', 'komek', 'prod', 'prod3', 'repeat', 'recall', 'combined', 'cue', 'lis_n', 'lis_real', 'hidden', 'chance', 'ans']
print('| Bölmə | növ | ' + ' | '.join(hdr) + ' |')
for u in range(1, 7):
    for kind in ('lesson', 'exam'):
        s = summary([x for x in R if x['unit'] == u and x['kind'] == kind])
        print(f'| U{u} | {kind} | ' + ' | '.join(str(s[h]) for h in hdr) + ' |')
for kind in ('lesson', 'exam'):
    s = summary([x for x in R if x['kind'] == kind])
    print(f'| HAMISI | {kind} | ' + ' | '.join(str(s[h]) for h in hdr) + ' |')

print('\nR31 yoxlaması (imtahan orta D ≥ dərs orta D − 0.5):')
for u in range(1, 7):
    l = summary([x for x in R if x['unit'] == u and x['kind'] == 'lesson']); e = summary([x for x in R if x['unit'] == u and x['kind'] == 'exam'])
    print(f'U{u}: dərs {l["D"]} imtahan {e["D"]} fərq {e["D"] - l["D"]:+.2f} → {"POZUR" if e["D"] < l["D"] - 0.5 else "keçir"};'
          f' yeni söz xaric: dərs {l["Dnn"]} imtahan {e["Dnn"]} fərq {e["Dnn"] - l["Dnn"]:+.2f}')

print('\nDinləmə növləri:')
for u in range(1, 7):
    for kind in ('lesson', 'exam'):
        print(f'U{u} {kind}', summary([x for x in R if x['unit'] == u and x['kind'] == kind])['lis_types'])

print('\nİmtahanda dərsdə görünməmiş məzmun sözü (bu bölməyə qədər):')
for x in R:
    if x['kind'] == 'exam' and x['untaught']: print(x['id'], x['untaught'])

if '--tasks' in sys.argv:
    print('\nHər imtahan tapşırığı: id | rejim | bacarıq | D | istehsal | söz | təkrar | xatırlama | birləşmə | kart | dinləmə | şans% | təkrar/Yavaş')
    for x in R:
        if x['kind'] != 'exam': continue
        print(' | '.join(str(v) for v in [x['id'], x['mode'], x['skill'], x['D'], 'P' if x['prod'] else 'T', x['ans_words'],
              'T' if x['repeat'] else '-', 'X' if x['recall'] else '-', 'B' if x['combined'] else '-', 'K' if x['cue'] else '-',
              x['lis'] or ('gizli' if x['hidden'] else '-'), x['chance'] or '-', 'Y' if x['slow'] else '-']))
