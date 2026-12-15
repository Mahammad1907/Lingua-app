"""Analyst C (Tapşırıq 2), task 2: pedagogical function of every picture (sahne / yungul) in the 640 tasks.

Usage: python3 -B c2_visual.py [--print]
1. Base function from B's tag reason (B_vizual_teq.csv 'reason'), mapping BASE below.
2. Rules that find candidates for 'gives the answer', 'distracts', 'decoration', 'could be yungul', 'aids memory'.
3. Every rule candidate was read by hand; the verdict lists below hold the result (ids not listed = rule hit rejected).
Writes the 'visual' block of ../C2_metrics.json.
"""
import json, os, re, sys
from collections import Counter
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from c2_common import load, OUT  # noqa
from c2_props import PROP_KW  # noqa

F = {'ACT': 'real hərəkət üçün lazımdır', 'SIT': 'situasiyanı anlamağa kömək edir', 'CHAT': 'yalnız çat/avatar çərçivəsi',
     'MEM': 'yadda saxlamağa kömək edir', 'GIVE': 'cavabı əvvəlcədən verir', 'DECO': 'dekorasiya', 'DIST': 'diqqəti yayındırır'}
# B reason prefix -> base function
BASE = [
    ('Əşya və ya yer şəkildə seçilir', 'ACT'), ('Əşyanı adama vermək', 'ACT'), ('Albom səhifəsi', 'ACT'),
    ('Əşyanın yeri otaqda', 'ACT'), ('Xəritədə yer seçilir', 'ACT'), ('Sini və ya masa', 'ACT'), ('Masa üstü', 'ACT'),
    ('Rəfdəki əşyalar', 'ACT'), ('Yazını deyən adama', 'ACT'), ('Balonu deyən adama', 'ACT'), ('Komiks kadrları', 'ACT'),
    ('Video zəngdə bir neçə adam', 'ACT'), ('Kartı çatdakı avatara', 'ACT'), ('Lazım olan kartı seçmək', 'ACT'),
    ('Cavab görünən əşyadan', 'ACT'), ('Şəkil altı: iş və ya adam yalnız şəkildə', 'ACT'), ('İki nəfərin balonları', 'ACT'),
    ('Cavab rol kartında və ya ikondadır', 'ACT'),
    ('Diktə, amma şəkil kartı mənanı göstərir', 'MEM'), ('Söz mətndən gəlir', 'MEM'),
    ('Nə deyəcəyini hərəkət və yer göstərir', 'SIT'), ('İki-üç adam və hərəkət', 'SIT'), ('Bir tərəf-müqabil: kiçik avatar', 'SIT'),
    ('Söhbət ağacı', 'SIT'), ('Telefon və ya video zəng', 'SIT'), ('Bir tərəf-müqabil və qeyd vərəqi', 'SIT'),
    ('Şəkil altı, amma kim olduğu mətndədir', 'SIT'), ('Seçim yalnız mətn kartıdır', 'SIT'), ('Hədəf mətndir', 'SIT'),
    ('Bir neçə adam: kimin danışdığını', 'SIT'),
    ('Messencer görünüşü', 'CHAT'), ('Səsli mesaj: messencer', 'CHAT'), ('Çatda cavabsız mesajı tapmaq', 'CHAT'),
    ('Çat yazışması oxunur', 'CHAT'), ('Çatda xəbər ötürmək', 'CHAT'), ('Çatdakı səsli mesaja toxunmaq', 'CHAT'),
]

# ---- verdicts after reading every rule candidate (situation, learner's work, partner lines, visual) ----
GIVE = {  # id: (full|partial, why, proposal)
    'd8_c03': ('tam', 'Lamir "thanks", Tessa "bye" pozasındadır; tanış olan (hədəf) yeganə adi pozalı adamdır — dinləmədən tapılır',
               'pozaları neytral et (lamir_talk, tessa_talk); jest cavabdan sonra'),
    'u1x_c11': ('tam', 'imtahan: "Thanks!" deyən İlora thanks, "Goodbye!" deyən Tessa bye pozasındadır — 3 balondan 2-si şəkildən',
                'imtahanda pozalar neytral olsun'),
    'd2_c05': ('tam', '"Bye!" deyən Tessa bye pozasındadır: palto hədəfi dinləmədən tapılır', 'Tessa → tessa_talk; jest nəticədə'),
    'd6_c02': ('tam', '📕 kitabı alan İlora thanks pozasındadır ("Thank you!" deyən) — dinləmədən tapılır', 'İlora → ilora_talk'),
    'u4d2b_c05': ('tam', 'diktə (L1.qeyd): yaşlı qadının şəkli "grandmother" sözünü dinləmədən verir', 'şəkil cavabdan sonra açılsın və ya şəkilsiz albom xanası'),
    'u1x_c02': ('qismən', 'imtahan: "Thank you!" deyən Lamir thanks pozasındadır — 3-dən 1-i aradan çıxır', 'pozaları neytral et'),
    'd5_c02': ('qismən', '"Bye!" deyən Lamir bye pozasındadır — 3-dən 1-i aradan çıxır', 'lamir_bye → lamir_talk'),
    'd3_c08': ('qismən', 'gedən qonaq (Tessa) bye pozasındadır — 4 sətirdən 1-i aradan çıxır', 'tessa_bye → tessa_talk'),
    'd6_c05': ('qismən', '"Thank you!" deyən Lamir thanks pozasındadır — 3-dən 1-i aradan çıxır', 'lamir_thanks → lamir_talk'),
    'u4d2a_c15': ('qismən', 'diktə: gənc qızın şəkli cavabı "sister/daughter"-ə endirir', 'şəkil cavabdan sonra açılsın'),
}
DIST = {
    'u5d3_c24': 'İlora "thanks" pozasındadır, amma öyrənən hələ açarı verməyib: reaksiya əvvəlcədən görünür',
    'u5d3_c28': 'eyni: sual "Where\'s my bag?" gəlir, şəkil isə artıq təşəkkürü göstərir',
    'u5d4_c26': 'eyni: "Where are my glasses?" sualı, şəkildə artıq təşəkkür',
    'u6d6_c04': 'eyni: öyrənən şorbanı hələ tərifləməyib, İlora artıq "thanks" pozasındadır',
    'u6d2_c10': 'sual içki haqqındadır, şəkildə isə meyvə dəsti var',
}
DECO = {  # props that the action does not use; the text already says the fact
    'd5_c13': 'R1.cavabsiz: telefon ikonu; iş yalnız mesaj strukturudur',
    'u2d1a_c11': 'W1.sesli: çay fincanı; say səsdən gəlir',
    'u2d1b_c12': 'W1.cavab: avtobus; cavab mətndən gəlir',
    'u4d4_c07': 'R1.cavabsiz: ailə şəkli; iş mesaj strukturudur',
    'u4x_c08': 'R1.cavabsiz (imtahan): ailə şəkli; iş mesaj strukturudur',
    'u5d3_c10': 'W1.cavab: çətir; çətir mətndə deyilir',
    'u5d4_c08': 'W1.cavab: qələm; mətndə deyilir',
    'u5d6_c13': 'W1.ilk: şarj cihazı; mətndə deyilir',
    'u5d7_c11': 'R1.cavabsiz: çətir; iş mesaj strukturudur',
    'u6d1_c08': 'R1.cavabsiz: çay fincanı; iş mesaj strukturudur',
    'u6d3_c09': 'R1.cavabsiz: çanta; iş mesaj strukturudur',
    'u6d6_c08': 'W1.cavab: tort; cavab mətndən gəlir',
    'u6d7_c02': 'W1.cavab: çay fincanı; fikir mətndədir',
    'u6d7_c08': 'W1.iki: çay fincanı, mövzu şokolad və içki sualıdır',
    'u6x_c03': 'W1.cavab (imtahan): çay fincanı; imtina mətndə deyilir',
}
TO_YUNGUL = {  # sahne whose only job is situation, one partner, text already tells all (speaking)
    'u2d1a_c10': 'lift: bir qadın; vəziyyət mətndə tamdır — yungul (lift paneli ikonu) kifayət',
    'u4d1_c13': 'qapıda Tessa: bir adam; yungul kifayət',
    'u6d1_c02': 'qapıda Tessa + qələm: yungul + qələm ikonu kifayət',
    'd5_c11': 'Lamir + kitab: bir adam; yungul kifayət',
}


def base_of(reason):
    for p, f in BASE:
        if reason.startswith(p):
            return f
    return None


def main():
    rows, csv_by, tags, D, parts = load()
    cm = json.load(open(os.path.join(os.path.dirname(os.path.dirname(HERE)), 'C_metrics.json'), encoding='utf-8'))
    newwords = {t['id']: t['raw']['newWords'] for t in cm['tasks']}
    ids = [i for p in parts.values() for i in p['ids']]
    res, cand = {}, {'GIVE': [], 'DIST': [], 'DECO': [], 'TO_YUNGUL': [], 'MEM2': []}
    unmapped = []
    for i in ids:
        t, r = tags[i], rows[i]
        if t['tag'] == 'sekilsiz':
            continue
        f = base_of(t['reason'])
        if f is None:
            unmapped.append((i, t['reason']))
            continue
        # tapping / giving to a person in a multi-person scene is the action itself
        if t['reason'].startswith('Bir neçə adam') and r['screen'] == 'L1':
            f = 'ACT'
        if t['reason'].startswith('İki-üç adam') and r['mode'].startswith(('S2', 'R1')):
            f = 'ACT'
        figs = [x for x in t['figures'].split('|') if x]
        lines = [p['text'] for p in r['partner_lines']]
        # rule GIVE: listening task, a pose (thanks / bye) matching one of the heard lines
        for x in figs:
            m = re.search(r'_(thanks|bye)$', x)
            if m and r['screen'] == 'L1' and any(re.search({'thanks': 'thank', 'bye': 'bye'}[m.group(1)], l, re.I) for l in lines):
                cand['GIVE'].append(i)
        # rule GIVE: dictation whose picture shows the meaning
        if r['mode'] == 'L1.qeyd' and t['reason'].startswith('Diktə, amma şəkil'):
            cand['GIVE'].append(i)
        # rule DIST: speaking task, partner in a thanks/bye pose although the learner speaks first
        for x in figs:
            m = re.search(r'_(thanks|bye)$', x)
            before = [] if r['mode'].endswith(('.basla', '.baslat')) else lines[:1]   # learner starts: every line is a reaction
            if m and r['screen'] in ('S1', 'S2', 'S3') and lines and not any(re.search({'thanks': 'thank', 'bye': 'bye'}[m.group(1)], l, re.I) for l in before):
                cand['DIST'].append(i)
        # rule DECO: props in a task whose action does not need any picture
        if t['props'] and (r['mode'] == 'R1.cavabsiz' or (r['screen'] == 'W1' and not re.search(r'şəkil|kart|foto|albom|menyu|lövhə|balon|bax', r['situation_az']))):
            cand['DECO'].append(i)
        # rule TO_YUNGUL: sahne, speaking, only situation, one person
        if t['tag'] == 'sahne' and f == 'SIT' and r['screen'] in ('S1', 'S2', 'S3') and len(figs) == 1:
            cand['TO_YUNGUL'].append(i)
        # secondary: a prop shows a word the task introduces (memory support)
        nw = set(newwords.get(i, []))
        if nw and any(re.search(PROP_KW[p], ' '.join(nw), re.I) for p in t['props'].split('|') if p):
            cand['MEM2'].append(i)
        if i in GIVE:
            f = 'GIVE'
        elif i in DIST:
            f = 'DIST'
        elif i in DECO:
            f = 'DECO'
        res[i] = {'tag': t['tag'], 'f': f, 'base': base_of(t['reason']), 'unit': r['id'] and csv_by[i]['Bölmə']}
    for k in cand:
        cand[k] = sorted(set(cand[k]), key=ids.index)
    assert set(GIVE) <= set(cand['GIVE']) and set(DIST) <= set(cand['DIST']) | set(cand['DECO']) and set(DECO) <= set(cand['DECO']) and set(TO_YUNGUL) <= set(cand['TO_YUNGUL'])
    cnt = {tag: dict(Counter(v['f'] for v in res.values() if v['tag'] == tag)) for tag in ('sahne', 'yungul')}
    cnt['cəmi'] = dict(Counter(v['f'] for v in res.values()))
    exam_ids = {i for p in parts.values() if p['exam'] for i in p['ids']}
    out = {'functions': F, 'counts': cnt, 'n': len(res), 'unmapped': unmapped,
           'candidates': {k: len(v) for k, v in cand.items()}, 'candidateIds': cand,
           'accepted': {'GIVE': len(GIVE), 'GIVEfull': sum(v[0] == 'tam' for v in GIVE.values()), 'DIST': len(DIST), 'DECO': len(DECO), 'TO_YUNGUL': len(TO_YUNGUL)},
           'giveInExam': sorted(set(GIVE) & exam_ids),
           'memSupportProps': len(cand['MEM2']),
           'splitNow': dict(Counter(tags[i]['tag'] for i in ids)),
           'splitAfter': dict(Counter('yungul' if i in TO_YUNGUL else tags[i]['tag'] for i in ids)),
           'lists': {'GIVE': GIVE, 'DIST': DIST, 'DECO': DECO, 'TO_YUNGUL': TO_YUNGUL}}
    path = os.path.join(OUT, 'C2_metrics.json')
    allm = json.load(open(path, encoding='utf-8')) if os.path.exists(path) else {}
    allm['visual'] = out
    allm.setdefault('meta', {})['visual'] = 'tools/c2_visual.py'
    json.dump(allm, open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
    if '--print' in sys.argv:
        print(json.dumps({k: out[k] for k in ('counts', 'n', 'unmapped', 'candidates', 'accepted', 'giveInExam', 'memSupportProps', 'splitNow', 'splitAfter')}, ensure_ascii=False))
        for k, v in cand.items():
            if k != 'MEM2':
                print(k, v)


if __name__ == '__main__':
    main()
