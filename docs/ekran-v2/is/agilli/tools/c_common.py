"""Agent C (skill balance and difficulty curve): shared loader and task features.

Read-only over:
  docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv   (order: Hissə + Aktiv sıra, skill: Yeni bacarıq)
  docs/ekran-v2/is/map/out/*.json                  (accepted, partner_lines, shown_english, komek, ...)

Nothing is written here. c_cetinlik.py builds C_metrics.json from these functions.
Run `python3 -B c_common.py` to print feature coverage (sanity check).
"""
import csv
import glob
import json
import os
import re
from collections import Counter, OrderedDict

HERE = os.path.dirname(os.path.abspath(__file__))
V2 = os.path.abspath(os.path.join(HERE, '..', '..', '..'))          # docs/ekran-v2
CSV_PATH = os.path.join(V2, 'BUTUN_640_TAPSIRIQ_XERITESI.csv')
MAP_OUT = os.path.join(V2, 'is', 'map', 'out')
OUT_DIR = os.path.abspath(os.path.join(HERE, '..'))                  # docs/ekran-v2/is/agilli
ROOT = os.path.abspath(os.path.join(V2, '..', '..'))                 # repo root

SKILL_AZ = {'speaking': 'danışıq', 'writing': 'yazı', 'listening': 'dinləmə', 'reading': 'oxu'}
SKILLS = ['danışıq', 'yazı', 'dinləmə', 'oxu']
PRODUCTION = {'S1', 'S2', 'S3', 'W1'}
COMPREHENSION = {'L1', 'R1'}
COPY_MODES = {'L1.qeyd'}          # learner types/taps exactly what is heard: produce, but copy


# ---------------------------------------------------------------- loading
def load_json_rows():
    rows, files = {}, {}
    for f in sorted(glob.glob(os.path.join(MAP_OUT, 'u*_*.json'))):
        stem = os.path.basename(f)[:-5]
        data = json.load(open(f, encoding='utf-8'))
        files[stem] = [x['id'] for x in data]
        for x in data:
            x = dict(x)
            x['_file'] = stem
            rows[x['id']] = x
    return rows, files


def load_csv():
    with open(CSV_PATH, encoding='utf-8-sig', newline='') as fh:
        return list(csv.DictReader(fh))


def day_of(part_id):
    m = re.search(r'_d(\d)', part_id)
    return int(m.group(1)) if m else None


def build():
    """Returns (parts, days, course_order, rows, csv_by_id).

    parts: OrderedDict part_id -> {unit, day, exam, ids}   (85: 79 lesson parts + 6 exams; CSV order)
    days:  OrderedDict 'U1D1'.. / 'U1X' -> {unit, day, kind, parts:[part ids], ids}   (48 lesson days + 6 exams)
    course_order: all 640 ids in the order a learner meets them (U1 D1 .. U1 exam, U2 D1 ..)
    """
    rows, files = load_json_rows()
    csv_rows = load_csv()
    by_id = {r['Tapşırıq ID-si']: r for r in csv_rows}
    parts = OrderedDict()
    for r in csv_rows:
        pid = r['Hissə'].split()[0]
        exam = 'imtahan' in r['Hissə'] or pid.endswith('_exam')
        p = parts.setdefault(pid, {'id': pid, 'unit': int(r['Bölmə']), 'day': None if exam else day_of(pid),
                                   'exam': exam, 'ids': []})
        p['ids'].append((int(r['Aktiv sıra']), r['Tapşırıq ID-si']))
    for p in parts.values():
        p['ids'] = [i for _, i in sorted(p['ids'])]
    days = OrderedDict()
    for pid, p in parts.items():
        key = f"U{p['unit']}X" if p['exam'] else f"U{p['unit']}D{p['day']}"
        d = days.setdefault(key, {'id': key, 'unit': p['unit'], 'day': p['day'],
                                  'kind': 'exam' if p['exam'] else 'lesson', 'parts': [], 'ids': []})
        d['parts'].append(pid)
        d['ids'].extend(p['ids'])
    course_order = [i for p in parts.values() for i in p['ids']]
    pools = OrderedDict((f'U{u}P', files[f'u{u}_pool']) for u in range(1, 7))
    return parts, days, course_order, pools, rows, by_id


# ---------------------------------------------------------------- English tokens
WORD_RX = re.compile(r"[A-Za-z]+(?:'[A-Za-z]+)?")
PLACEHOLDER_RX = re.compile(r'\[[^\]]*\]')
NOT_PROPER = {'I', 'OK', 'TV', 'ID'}
# countries and nationalities are taught words (U3), so they count as vocabulary, not as names
GEO_WORDS = {'America', 'American', 'Azerbaijan', 'Azerbaijani', 'England', 'English', 'France', 'French', 'Georgia',
             'Georgian', 'German', 'Germany', 'Iran', 'Russia', 'Russian', 'Turkey', 'Turkish', 'UK', 'USA'}


def clean(text):
    text = (text or '').replace('’', "'").replace('‘', "'")
    return PLACEHOLDER_RX.sub(' ', text)


def tokens_with_pos(text):
    """[(token, sentence_initial)]"""
    text = clean(text)
    out = []
    for m in WORD_RX.finditer(text):
        before = text[:m.start()].rstrip()
        initial = (not before) or before[-1] in '.!?:"“”«(·—-/|' or not before[-1].isascii()
        out.append((m.group(0), initial))
    return out


def english_texts(t):
    """All English the learner hears or reads, plus the canonical answer (accepted[0])."""
    texts = [pl.get('text', '') for pl in t.get('partner_lines', [])]
    texts += list(t.get('shown_english', []))
    if t.get('accepted'):
        texts.append(t['accepted'][0])
    return texts


def proper_nouns(rows):
    """Token forms that never appear in lower case and appear capitalised mid-sentence at least once
    (people, cities, countries). Plus single capital letters (spelling drills)."""
    lower, mid_cap, caps = set(), set(), set()
    for t in rows.values():
        texts = english_texts(t) + list(t.get('accepted', []))
        for tx in texts:
            for tok, initial in tokens_with_pos(tx):
                if tok[0].islower():
                    lower.add(tok.lower())
                else:
                    caps.add(tok)
                    if not initial:
                        mid_cap.add(tok)
    proper = set()
    for tok in caps:
        if tok in NOT_PROPER or tok in GEO_WORDS or tok.lower().startswith("i'"):
            continue
        if len(tok) == 1 and tok not in ('A',):
            proper.add(tok)
        elif tok.lower() not in lower and (tok in mid_cap or tok.isupper()):
            proper.add(tok)
    return proper


def word_set(texts, proper):
    out = set()
    for tx in texts:
        for tok, _ in tokens_with_pos(tx):
            if tok in proper:
                continue
            out.add(tok.lower())
    return out


def n_words(text):
    text = (text or '').replace('’', "'")
    return len(WORD_RX.findall(text)) + len(PLACEHOLDER_RX.findall(text))


# ---------------------------------------------------------------- counts parsed from Azerbaijani text
NUM = {'bir': 1, 'iki': 2, 'üç': 3, 'dörd': 4, 'beş': 5, 'altı': 6, 'yeddi': 7, 'səkkiz': 8}
NUM_RX = r'(\d+|iki|üç|dörd|beş|altı|yeddi|səkkiz)'
ORDINAL_RX = re.compile(r'\d+-(ci|cı|cu|cü)\b|\d+:\d+|\d+\s*nömrəli')


def to_int(s):
    s = s.lower()
    return int(s) if s.isdigit() else NUM.get(s)


def _list_items(inner):
    inner = inner.split(';')[0]
    items = [x for x in inner.split(',') if x.strip()]
    if len(items) >= 2 and all(len(x.strip()) <= 22 for x in items):
        return len(items)
    return 0


def options_count(t):
    """Options for one target; never fewer than the targets of a matching task (+1 when one is left over)."""
    n, src = _options_raw(t)
    la = t.get('learner_action', '')
    if t['mode'] == 'R1.cavabsiz':
        q = sum(1 for x in t.get('shown_english', []) if x.strip().endswith('?'))
        if q >= 2:
            return q, 'sual sayı'
    k, _ = targets_count(t)
    if k > 1:
        spare = 1 if re.search(r'artıq qalır|boş qalır|\(artıq\)|biri artıqdır', la) else 0
        if n < k + spare or src in ('shown_english', 'partner_lines'):
            return k + spare, src + ' + hədəf'
    return n, src


def _options_raw(t):
    """How many things the learner can choose from (recognition tasks only). Order of rules:
    1) a number in the ablative before 'birinə/birini/ikisinə' ('4 çətirdən birinə', '3 kontakt kartından');
    2) a list in brackets '(0, 1, 2, 3)', '(I, E, T)', a range '1–5 nömrəli', 'alma, portağal, banan arasından';
    3) the largest other count word ('Üç səsli mesajı', 'beş mesajı'); numbers about the learner's own replies are skipped;
    4) fallback: R1 = shown English lines, L1 = partner lines.
    Returns (count, source)."""
    la = t.get('learner_action', '')
    txt = ORDINAL_RX.sub(' ', la)
    txt = re.sub(r'(?<![\w-])' + NUM_RX + r'\s+(?:\w+\s+)?cavab\w*', ' ', txt, flags=re.I)   # own replies are not options
    abl = []
    for m in re.finditer(r'(?<![\w-])' + NUM_RX + r'\s', txt, re.I):       # each count word, overlapping
        if re.match(r'(?:(?!' + NUM_RX + r'\b)[\w-]+\s+){0,2}?[\w-]+(?:dan|dən|ndan|ndən)\b', txt[m.end():], re.I):
            abl.append(to_int(m.group(1)))
    abl = [n for n in abl if n and 2 <= n <= 12]
    if abl:
        return max(abl), 'ablativ say'
    lists = []
    for m in re.finditer(r'\(([^()]{1,90})\)', la):
        n = _list_items(m.group(1))
        before = re.search(r'(?<![\w-])' + NUM_RX + r'\s+(?:[\w-]+\s+){0,2}$', la[:m.start()], re.I)
        if before and to_int(before.group(1)) and to_int(before.group(1)) > n:
            n = to_int(before.group(1))
        if n:
            lists.append(n)
    m = re.search(r'(\d+)\s*[–-]\s*(\d+)\s*nömrəli', la)
    if m:
        lists.append(int(m.group(2)) - int(m.group(1)) + 1)
    m = re.search(r'(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*nömrəli', la)
    if m:
        lists.append(3)
    m = re.search(r'((?:\w+, )+\w+) arasından', la)
    if m:
        lists.append(len(m.group(1).split(',')))
    if lists:
        return max(lists), 'siyahı'
    m = re.search(r'((?:\d+, )+\d+) \w+', la)                          # '30, 25, 13 şamlı tortlardan'
    if m:
        return len(m.group(1).split(',')), 'rəqəm siyahısı'
    m = re.search(r':\s*([^.:]{8,300})', la)                              # 'sürükləyir: qonaq qadın, babası, İlora, Lamir'
    if m:
        best = 0
        for seg in m.group(1).split(';'):
            items = [x for x in re.split(r',|\s+və\s+(?:ya\s+)?', seg) if x.strip()]
            if 3 <= len(items) <= 6 and all(len(x.strip()) <= 45 for x in items):
                best = max(best, len(items))
        if best:
            return best, 'iki nöqtədən sonra siyahı'
    nums = [to_int(m.group(1)) for m in re.finditer(r'(?<![\w-])' + NUM_RX + r'(?:\s|-)', txt, re.I)
            if not READ_VERB.search(' '.join(txt[m.end():].split()[:4]))]   # 'Beş mesajlıq yazışmanı oxuyur' = text, not options
    nums = [n for n in nums if n and 2 <= n <= 12]
    if nums:
        return max(nums), 'say sözü'
    m = re.search(r'(\w+), (\w+) (?:və|və ya) (\w+)', la)
    if m:
        return 3, 'ad siyahısı'
    if t['screen'] == 'R1':
        return len(t.get('shown_english', [])), 'shown_english'
    return len(t.get('partner_lines', [])), 'partner_lines'


PLACE_VERB = r'(sürüşdür|sürükl|qoy|ver|bağla|apar|yerləşdir|payla|düz|bərkid|yapışdır|taxır)'
READ_VERB = re.compile(r'oxuyur|dinləyir|toxunur|baxır')


def targets_count(t):
    """How many separate matches the learner must make (1 = tap or move one thing)."""
    la = t.get('learner_action', '').lower()
    m = re.search(r'\b(ikisini|üçünü|dördünü|ikisinə|üçünə|ikisinin)\b', la)
    if m:
        return {'ikisini': 2, 'ikisinə': 2, 'ikisinin': 2, 'üçünü': 3, 'üçünə': 3, 'dördünü': 4}[m.group(1)], 'ikisini/üçünü'
    m = re.search(r'(?<![\w-])(\d)-(?:nü|nu|ni|nı|ünü|ini|sini|sını)\b', la)
    if m:
        return int(m.group(1)), '3-nü'
    sit = t.get('situation_az', '').lower()
    if t['mode'] == 'R1.cavabsiz' and 'bağlayır' in la:                   # link each answer, then tap the open question
        q = sum(1 for x in t.get('shown_english', []) if x.strip().endswith('?'))
        if q >= 2:
            return q, 'cavabsız + bağla'
    sit_each = re.search(r'\bhər (?:\w+\s+){0,1}\w+(?:nı|ni|nu|nü|ı|i|u|ü)\b(?:\s+\w+){0,1}\s+(?:oxu\s+və\s+|dinlə\s+və\s+)?(?:[\w-]+\s+){0,3}?'
                         + PLACE_VERB, sit)
    if re.search(r'(hər (biri|nömrə|sətr|mesaj|kart|qeyd|çamadan|ailə)\w*\b|hərəsini\b)(?! (?:dinləyir|oxuyur))', la) or sit_each:
        first = [to_int(m.group(1)) for m in re.finditer(r'(?<![\w-])' + NUM_RX + r'\s', ORDINAL_RX.sub(' ', la))]
        first = [n for n in first if n]
        return (first[0] if first else 2), 'hər'
    for m in re.finditer(r'(?<![\w-])(iki|üç|dörd|2|3|4)(?:-?(?:nü|ünü|sini|ini|nı|ni))?\s+(?:\w+\s+){0,2}?\w*(ı|i|u|ü|nı|ni|ları|ləri|larını|lərini)\b([^.;]{0,60}?)' + PLACE_VERB, la):
        if not READ_VERB.search(m.group(3)) and not re.search(r'\bbir(ini|inə|inin)\b', m.group(0)):
            return to_int(m.group(1)), 'say+feil'
    m = re.search(r'\w+(?:ı|i|u|ü|nı|ni|nu|nü) və \w+(?:ı|i|u|ü|nı|ni|nu|nü)\b([^.;]{0,40}?)' + PLACE_VERB, la)
    if m and not READ_VERB.search(m.group(1)):
        return 2, 'X və Y'
    m = re.search(r'(\w+), (\w+)(?:,| və) (\w+) (?:ad )?kartlarını', la)
    if m:
        return 3, 'siyahı'
    m = re.search(r'(\w+) və (?:boş )?(\w+) (kartını|kartlarını)', la)
    if m:
        return 2, 'X və Y'
    return 1, 'default'


def learner_steps(t):
    """Separate answers / actions the learner must give (turns, fields, ask-then-act)."""
    la = t.get('learner_action', '').lower()
    mode, scr = t['mode'], t['screen']
    if scr == 'S3':
        if re.search(r'3 sual|üç sual|3-cü növbə|3 növbə|üç növbə', la):
            return 3
        return 2
    if mode == 'W1.iki':
        return 2
    if mode == 'W1.forma':
        m = re.search(NUM_RX + r'\s+(sahə|sətr)', la)
        if m:
            return to_int(m.group(1))
        labels = [x for x in t.get('shown_english', []) if n_words(x) <= 4]
        return max(1, len(labels)) if 'sahəsinə' not in la else 1
    if scr == 'S2':
        return 2                      # ask, then act on the answer
    return 1


# ---------------------------------------------------------------- difficulty score
def band(x, cuts):
    """cuts = upper bounds of bands 0,1,2...  e.g. (2, 4, 6) -> x<=2:0, <=4:1, <=6:2, else 3"""
    for i, c in enumerate(cuts):
        if x <= c:
            return i
    return len(cuts)


WEIGHTS = {
    # name: description (Azerbaijani, used in the report)
    'P': 'iş növü: tanıma 0, eşitdiyini yazma 1, özü demə/yazma 2',
    'U': 'cavabın uzunluğu (əsas cavab = qəbul siyahısında 1-ci, söz): 1–2 → 0, 3–4 → 1, 5–6 → 2, 7+ → 3',
    'A': 'əlavə addım (növbə, sahə, çoxlu uyğunlaşdırma): 1 → 0, 2 → 1, 3+ → 2',
    'G': 'cavabdan əvvəl eşidilən və oxunan ingiliscə söz: 0–4 → 0, 5–12 → 1, 13–24 → 2, 25+ → 3',
    'T': 'cavabdan əvvəl eşidilən tərəf-müqabil sətri: 0–1 → 0, 2–3 → 1, 4+ → 2',
    'S': 'seçim sayı (yalnız tanıma): 1–2 → 0, 3 → 1, 4 → 2, 5+ → 3',
    'Y': 'yeni söz (kursda ilk dəfə): 0 → 0, 1–2 → 1, 3+ → 2',
    'M': 'yeni rejim (kursda ilk dəfə): 1',
}


REACTION_AFTER = re.compile(r'^.{0,3}\s*(?:\(|və\s)?.{0,12}?(dey|yaz|cavab ver|göndər)', re.S)


def input_lines(t):
    """Partner lines the learner must hear before acting. Trailing lines that action_result describes as the
    partner's reaction ('Lamir “Thanks!” deyir') come after the answer, so they are dropped."""
    lines = list(t.get('partner_lines', []))
    res = t.get('action_result', '')
    reactions = 0
    while lines:
        txt = lines[-1].get('text', '').strip()
        k = res.find(txt) if txt else -1
        if k < 0 or not REACTION_AFTER.match(res[k + len(txt):]):
            break
        lines.pop()
        reactions += 1
    return lines, reactions


def features(t, seen_words, seen_modes, proper):
    scr, mode = t['screen'], t['mode']
    produce = scr in PRODUCTION
    copy = mode in COPY_MODES
    ans = t['accepted'][0] if t.get('accepted') else ''
    ans_words = n_words(ans) if (produce or copy) else 0
    # shortest accepted answer (one turn / one field): used only by the 'minAnswer' sensitivity check
    min_words = min((n_words(a) for a in t.get('accepted', [])), default=0) if (produce or copy) else 0
    steps = learner_steps(t)
    if scr in COMPREHENSION and not copy:
        opts, opt_src = options_count(t)
        tg, tg_src = targets_count(t)
    else:
        opts, opt_src, tg, tg_src = 0, '-', 1, '-'
    before, reactions = input_lines(t)
    heard = [pl.get('text', '') for pl in before]
    input_texts = heard + [x for x in t.get('shown_english', []) if x not in heard]   # a line both shown and voiced counts once
    input_words = sum(n_words(x) for x in input_texts)
    partner = len(before)
    words = word_set(english_texts(t), proper)
    new_words = sorted(words - seen_words)
    new_mode = mode not in seen_modes
    parts = {
        'P': 0 if not (produce or copy) else (1 if copy else 2),
        'U': band(ans_words, (2, 4, 6)) if ans_words else 0,
        'A': band(max(steps, tg), (1, 2)),
        'G': band(input_words, (4, 12, 24)),
        'T': band(partner, (1, 3)),
        'S': band(opts, (2, 3, 4)) if opts else 0,
        'Y': band(len(new_words), (0, 2)),
        'M': 1 if new_mode else 0,
    }
    raw = {'answerWords': ans_words, 'answer': ans, 'minAnswerWords': min_words, 'steps': steps, 'targets': tg, 'targetsSource': tg_src,
           'options': opts, 'optionsSource': opt_src, 'inputWords': input_words, 'partnerLines': partner,
           'reactionLinesDropped': reactions,
           'newWords': new_words, 'newMode': new_mode}
    return parts, raw, words


ALT_WEIGHTS = {
    # sensitivity check: production counts more, input volume less
    'prod3': {'P': lambda p: {0: 0, 1: 1, 2: 3}[p]},
    'noInput': {'G': lambda g: 0, 'T': lambda x: 0},
    'noNew': {'Y': lambda y: 0, 'M': lambda m: 0},
}
ALT_WRITE = 'write1'      # extra check: typing English counts +1 (spelling); applied in score() via raw screen


def score(parts, alt=None):
    if alt:
        f = ALT_WEIGHTS[alt]
        return sum(f[k](v) if k in f else v for k, v in parts.items())
    return sum(parts.values())


def score_all(order, rows, proper, seen_words=None, seen_modes=None):
    """Score tasks in the given order, carrying the 'seen' sets. Returns {id: (parts, raw)}."""
    seen_words = set() if seen_words is None else set(seen_words)
    seen_modes = set() if seen_modes is None else set(seen_modes)
    out = {}
    for i in order:
        t = rows[i]
        p, raw, words = features(t, seen_words, seen_modes, proper)
        out[i] = (p, raw)
        seen_words |= words
        seen_modes.add(t['mode'])
    return out, seen_words, seen_modes


if __name__ == '__main__':
    parts, days, order, pools, rows, by_id = build()
    proper = proper_nouns(rows)
    print('parts', len(parts), 'days', len(days), 'tasks', len(order), 'pool', sum(len(v) for v in pools.values()))
    print('proper nouns', len(proper), sorted(proper)[:80])
    sc, _, _ = score_all(order, rows, proper)
    src = Counter(r[1]['optionsSource'] for r in sc.values() if r[1]['optionsSource'] != '-')
    tsrc = Counter(r[1]['targetsSource'] for r in sc.values() if r[1]['targetsSource'] != '-')
    print('options source', src, 'targets source', tsrc)
    print('options dist', Counter(r[1]['options'] for r in sc.values() if r[1]['optionsSource'] != '-'))
    print('targets dist', Counter(r[1]['targets'] for r in sc.values() if r[1]['targetsSource'] != '-'))
