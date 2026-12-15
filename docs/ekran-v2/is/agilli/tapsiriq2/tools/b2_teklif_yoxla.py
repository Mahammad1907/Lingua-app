#!/usr/bin/env python3
"""B2 — imtahan təkliflərindəki hər ingiliscə sətri yoxlayır (yalnız oxuyur):
  1) hər söz həmin bölməyə qədər DƏRS tapşırıqlarında (qəbul cavabları, tərəf-müqabil sətirləri, göstərilən ingiliscə) var;
  2) eşidilən sətir (heard) tətbiqdə hansı rolda səs faylı kimi var (src/data/audioFiles.ts).
  python3 docs/ekran-v2/is/agilli/tapsiriq2/tools/b2_teklif_yoxla.py"""
import json, csv, re, os, glob, collections

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../../../../..'))
P = lambda *a: os.path.join(ROOT, *a)
rows = list(csv.DictReader(open(P('docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv'), encoding='utf-8-sig')))
J = {}
for f in glob.glob(P('docs/ekran-v2/is/map/out/u*_*.json')):
    if 'pool' in f: continue
    for t in json.load(open(f)): J[t['id']] = t
first = {}
for r in rows:
    if 'exam' in r['Hissə']: continue
    t = J[r['Tapşırıq ID-si']]; u = int(r['Bölmə'])
    for s in t.get('accepted', []) + [p['text'] for p in t.get('partner_lines', [])] + t.get('shown_english', []):
        for w in re.findall(r"[a-z']+", s.lower().replace('’', "'")):
            first.setdefault(w.strip("'"), u)
af = open(P('src/data/audioFiles.ts'), encoding='utf-8').read()
have = collections.defaultdict(set)
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', af, re.M):
    for role in re.findall(r'(\w+):\s*require', m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)

# + tətbiqdən kənar (endirilən) səslər: src/data/remoteAudioFiles.ts
for m in re.finditer(r'^\s*"((?:[^"\\]|\\.)*)":\s*\{([^}]*)\}', open(P('src/data/remoteAudioFiles.ts'), encoding='utf-8').read(), re.M):
    for role in re.findall(r"(\w+):\s*'", m.group(2)): have[m.group(1).replace('\\"', '"')].add(role)
NAMES = {'ilora', 'lamir', 'tessa', 'nora', 'aysel', 'ad'}

# (id, bölmə, növ, sətir)  növ: say = öyrənən deyir/yazır, heard = eşidilir, read = oxunur
PROPOSALS = [
    ('u1x_c09', 1, 'read', "Hello! I'm Nora. Nice to meet you!"), ('u1x_c09', 1, 'say', "Hi, Nora! I'm [ad]. You too!"),
    ('u1x_c13', 1, 'say', 'Thank you! Bye!'),
    ('u2x_c13', 2, 'heard', 'How old are you?'), ('u2x_c13', 2, 'say', "I'm twenty-five. And you?"),
    ('u2x_c11', 2, 'read', "Hi! What's your email? What's your phone number?"), ('u2x_c11', 2, 'say', "It's nora5@mail.com. It's 050 221 48 36."),
    ('u2x_c04', 2, 'read', 'First name'), ('u2x_c04', 2, 'read', 'Last name'), ('u2x_c04', 2, 'read', 'Phone number'), ('u2x_c04', 2, 'read', 'Email'),
    ('u3x_c03', 3, 'heard', "Hi! I'm from Georgia, but I live in Baku."),
    ('u3x_c02', 3, 'heard', 'Hi! Where are you from?'), ('u3x_c02', 3, 'say', "I'm from Azerbaijan. I live in Baku. And you?"),
    ('u3x_c10', 3, 'read', "Hi! I'm Aysel. Where are you from? Where do you live?"), ('u3x_c10', 3, 'say', "I'm from Azerbaijan. I live in Baku."),
    ('u3x_c13', 3, 'say', "Hi! Do you speak Turkish? I don't speak Turkish."),
    ('u4x_c02', 4, 'heard', 'This is my friend.'), ('u4x_c02', 4, 'say', "Who's this?"), ('u4x_c02', 4, 'say', 'Hi! Nice to meet you!'),
    ('u4x_c07', 4, 'heard', 'Is this your father?'), ('u4x_c07', 4, 'say', "No, it isn't. He's my grandfather."),
    ('u4x_c09', 4, 'read', 'Do you have a sister?'), ('u4x_c09', 4, 'say', "Yes, I do. Her name is Lina. She's a student."),
    ('u4x_c13', 4, 'say', "This is my mother. Her name is Aysel. She's fifty. She's a teacher."),
    ('u5x_c02', 5, 'heard', "What's this?"), ('u5x_c02', 5, 'heard', 'What color is it?'), ('u5x_c02', 5, 'say', "It's a book. It's blue."),
    ('u5x_c09', 5, 'heard', 'What color is your phone?'), ('u5x_c09', 5, 'say', "It's blue. It's in my bag."),
    ('u5x_c12', 5, 'read', "Hi! I'm at work. Where are you? Where's my phone?"), ('u5x_c12', 5, 'say', "I'm at home. Your phone is on the table."),
    ('u5x_c08', 5, 'heard', 'My bag is brown.'),
    ('u6x_c02', 6, 'heard', 'Coffee or tea?'), ('u6x_c02', 6, 'say', 'Tea, please.'),
    ('u6x_c11', 6, 'say', "Can I have a sandwich, please? I'm hungry."),
    ('u6x_c14', 6, 'say', 'My favorite food is pizza. My favorite drink is tea.'),
    ('u6x_c10', 6, 'heard', "I'm thirsty."),
    ('u6x_c06', 6, 'heard', "I don't like oranges. I like apples."),
    ('u6x_c06', 6, 'heard', 'Oh! I like oranges.'),
    ('u6x_c08', 6, 'say', "No, I don't. I like apples. Do you like oranges?"),
]
bad = 0
for tid, u, kind, line in PROPOSALS:
    ws = [w.strip("'") for w in re.findall(r"[a-z']+", re.sub(r'\[ad\]|\S+@\S+', ' ', line.lower()))]
    miss = [w for w in ws if w and w not in NAMES and first.get(w, 99) > u]
    later = {w: first.get(w) for w in ws if w and w not in NAMES and first.get(w, 99) <= u}
    audio = sorted(have.get(line, set())) if kind == 'heard' else '-'
    flag = 'OK' if not miss else 'ÖYRƏDİLMƏYİB: ' + ', '.join(f'{w}(U{first.get(w, "?")})' for w in miss)
    bad += bool(miss)
    print(f'{tid} U{u} {kind:5} | {line} | {flag} | səs: {audio}')
print('\nSətir:', len(PROPOSALS), '| öyrədilməmiş sözü olan:', bad)
