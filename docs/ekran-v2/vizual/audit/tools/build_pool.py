# -*- coding: utf-8 -*-
"""POOL_REVIEW_VIZUAL.csv: pool/review satirlari ucun vizual ferq ve ezber riski."""
import csv, re, collections
from common import *
import build_map as BM
m, b, p = load()
MAIN = {x['Tapşırıq ID-si']: x for x in m}
ROW = {r['id']: r for r in BM.rows}
BYLESSON = collections.defaultdict(list)
for x in m: BYLESSON[(x['Bölmə'], x['Hissə'])].append(x)
W = lambda s: set(w[:5] for w in re.findall(r'\w+', s.lower()) if len(w) > 3)
def jac(a, b_):
    A, B = W(a), W(b_); return len(A & B) / max(1, len(A | B))
def parent_of(x):
    if x['Növ'].startswith('review'): return MAIN.get(x['ID']), 'ID eyni (xəritə)'
    cands = BYLESSON.get((x['Bölmə'], x['Dərs']), [])
    same = [c for c in cands if c['Yeni rejim'] == x['Yeni rejim']]
    why = 'eyni dərs + eyni rejim'
    if not same: same = [c for c in cands if ekran(c['Yeni ekran']) == ekran(x['Yeni ekran'])]; why = 'eyni dərs + eyni ekran'
    if not same: same = cands; why = 'eyni dərs (rejim uyğun gəlmədi)'
    if not same: return None, 'tapılmadı'
    best = max(same, key=lambda c: jac(c['Yeni situasiya mətni'], x['Situasiya']))
    return best, 'təklif (uyğunlaşdırma): ' + why
def ch_keys(x):
    t = ' '.join([x['Nə dəyişir (review)'], x['Qeyd']])
    mm = re.search(r'Dəyişən:\s*(.*?)(?:\sSituasiya:|$)', t + ' ' + x['Nə dəyişir (review)'], re.S)
    seg = (x['Nə dəyişir (review)'] or '')
    seg = re.sub(r'^Dəyişən:\s*', '', seg)
    seg = re.split(r'\sSituasiya:', seg)[0]
    keys = [k.strip() for k in re.findall(r'(?:^|;\s*)([a-zəıöüçşğA-ZƏİÖÜÇŞĞ ]+?):', seg)]
    return keys, seg.strip()
TAPMODES = ('L1.tap', 'R1.hara', 'R1.kime', 'L1.kime')
out = []; stats = collections.Counter()
for x in p:
    par, pw = parent_of(x)
    keys, seg = ch_keys(x)
    my_place = place_of(x['Situasiya'])
    par_place = place_of(par['Yeni situasiya mətni']) if par else ''
    pr = ROW.get(par['Tapşırıq ID-si']) if par else None
    ptag = pr['tag'] if pr else '?'
    place_changed = bool(par) and my_place != par_place and PHYSICAL(my_place)
    if x['Növ'].endswith('əkiz'):
        diff = 'kanal: üz-üzə → mesaj (çat görünüşü, kiçik avatar)'
        risk, why = 'aşağı', 'yazılı əkiz: ekran çat olur, başqa şəkil'
        if ptag == 'sekilsiz': risk, why = 'aşağı', 'şəkilsiz əkiz'
    else:
        yer = 'yer' in keys or place_changed
        adam = 'adam' in keys
        if ptag == 'sekilsiz': risk, why = 'yox', 'ana tapşırıq şəkilsizdir'
        elif ptag == 'sahne':
            if yer and adam: risk, why = 'aşağı', 'yer və adam dəyişir'
            elif yer: risk, why = 'aşağı', 'yer dəyişir (fon dəyişməlidir)'
            elif adam: risk, why = 'orta', 'yalnız adam dəyişir: eyni fon, başqa fiqur'
            else: risk, why = 'yüksək', 'yer və adam eyni: ana şəkil eynən təkrarlana bilər'
        else:  # yungul
            if adam and yer: risk, why = 'aşağı', 'avatar və yer dəyişir'
            elif adam: risk, why = 'aşağı', 'başqa avatar'
            elif yer: risk, why = 'aşağı', 'yer dəyişir (yalnız mətn kartı)'
            else: risk, why = 'orta', 'eyni kiçik avatar, fərq yalnız mətn/faktda'
        if par and mode_code(par['Yeni rejim']) in TAPMODES and not yer and ptag == 'sahne':
            why += '; toxunma tapşırığıdır: cavabın yeri/sırası dəyişməsə əzbər mümkündür'
            if risk == 'aşağı': risk = 'orta'
        diff = seg or ('xəritədə dəyişiklik yazılmayıb' if x['Növ'] == 'review' else 'xəritədə dəyişiklik yazılmayıb')
    if x['Növ'] == 'pool' and not seg: diff = 'yer: %s → %s (mətndən ölçülüb)' % (par_place, my_place)
    if x['Növ'] == 'pool' and not keys and not place_changed and risk in ('aşağı',) and ptag != 'sekilsiz': pass
    out.append([x['Növ'], x['Bölmə'], x['Dərs'].split('_')[-1] if '_' in x['Dərs'] else x['Dərs'], x['ID'],
                par['Tapşırıq ID-si'] if par else '—', pw, ptag, x['Yeni rejim'].split(' ')[0], par_place or '—', my_place,
                'bəli' if place_changed else 'xeyr', diff,
                {'yox': 'yox', 'aşağı': 'aşağı', 'orta': 'orta', 'yüksək': 'yüksək'}[risk], why,
                'Yer=xəritə mətni (ölçü); Ana=%s; Fərq=xəritə; Risk=qayda ilə hesablanıb (təklif)' % pw])
    stats[(x['Növ'], risk)] += 1
HEAD = ['Növ', 'Bölmə', 'Dərs', 'ID', 'Ana tapşırıq', 'Ana tapşırığın tapılma yolu', 'Ana vizual növ (B)', 'Rejim', 'Ana yer (mətn)', 'Bu yer (mətn)',
        'Yer dəyişib? (ölçü)', 'Vizual fərq ana tapşırıqdan (xəritə)', 'Əzbər riski', 'Risk səbəbi', 'Mənbə']
if __name__ == '__main__':
    with open(OUT + '/POOL_REVIEW_VIZUAL.csv', 'w', newline='', encoding='utf-8-sig') as f:
        w = csv.writer(f); w.writerow(HEAD); w.writerows(out)
    print(len(out)); 
    for k, v in sorted(stats.items()): print(k, v)
