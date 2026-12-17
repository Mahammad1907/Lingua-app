# -*- coding: utf-8 -*-
"""Olcmeler (yalniz fayllardan). Cixis: JSON (stats.json) + konsol."""
import json, collections, re, itertools
from common import *
import build_map as BM
from lesson_stats import L
import build_pool as BP
rows = BM.rows; m, b, p = BM.m, BM.b, BM.p
S = {}
# 1 bolgu
tags = collections.Counter(r['tag'] for r in rows); S['split'] = dict(tags)
S['split_ids'] = {i: b[i]['tag'] for i in ['u2d1a_c10', 'u4d1_c13', 'u6d1_c02', 'd5_c11', 'u5d3_c24', 'u5d6_c10', 'u6d2_c05']}
S['split_by_unit'] = {u: dict(collections.Counter(r['tag'] for r in rows if r['bolme'] == u)) for u in '123456'}
# 2 fon say
bgc = collections.Counter(r['bg_raw'] for r in rows if r['bg_raw'])
S['bg_counts'] = dict(bgc.most_common())
S['sahne_nobg'] = sum(1 for r in rows if r['tag'] == 'sahne' and not r['bg_raw'])
S['sahne_nofig'] = sum(1 for r in rows if r['tag'] == 'sahne' and not r['figs_raw'])
bglessons = collections.defaultdict(set)
for r in rows:
    if r['bg_raw']: bglessons[r['bg_raw']].add(r['ders'])
S['bg_lessons'] = {k: len(v) for k, v in bglessons.items()}
# yer (metn) say
pc = collections.Counter(r['place_raw'] for r in rows)
S['place_counts'] = dict(pc.most_common())
# 3 ders seviyyesi
order = [d['short'] for d in L.values()]
dom_place = {}; dom_bg = {}; bgsets = {}
for k, d in L.items():
    rs = [r for r in rows if r['ders'] == d['short']]
    pl = collections.Counter(r['place_raw'] for r in rs if PHYSICAL(r['place_raw']))
    dom_place[d['short']] = (pl.most_common(1)[0][0], pl.most_common(1)[0][1] / len(rs)) if pl else ('—', 0)
    bgs = collections.Counter(r['bg_raw'] for r in rs if r['tag'] == 'sahne' and r['bg_raw'])
    dom_bg[d['short']] = (bgs.most_common(1)[0][0], bgs.most_common(1)[0][1], sum(bgs.values())) if bgs else ('—', 0, 0)
    bgsets[d['short']] = set(bgs)
S['dom_place'] = dom_place; S['dom_bg'] = dom_bg
def runs(vals, ok=lambda v: v not in ('—', '')):
    out = []; i = 0
    while i < len(vals):
        j = i
        while j + 1 < len(vals) and vals[j + 1] == vals[i] and ok(vals[i]): j += 1
        if j > i: out.append((vals[i], i, j))
        i = j + 1
    return out
pv = [dom_place[o][0] for o in order]
S['place_runs'] = [(v, order[i], order[j], j - i + 1) for v, i, j in runs(pv)]
bv = [dom_bg[o][0] for o in order]
S['bg_runs'] = [(v, order[i], order[j], j - i + 1) for v, i, j in runs(bv)]
# bg overuse inside a lesson: bg >= 3 sahne or >=50% of sahne with >=3
over = []
for o in order:
    nm, n, tot = dom_bg[o]
    if n >= 3: over.append((o, nm, n, tot))
S['bg_overuse_in_lesson'] = over
# yan-yana lesson fon kesisme
pair = []
for a, c in zip(order, order[1:]):
    sh = bgsets[a] & bgsets[c]
    if sh: pair.append((a, c, sorted(sh)))
S['bg_shared_adjacent'] = pair
# 4 uzler
face = collections.Counter(); face_l = collections.defaultdict(set)
for r in rows:
    seen = set()
    for t in tokens(r['figs_raw']):
        f = t.replace('new:', '').split('_')[0]; seen.add(f)
    for f in seen: face[f] += 1; face_l[f].add(r['ders'])
S['face'] = dict(face.most_common()); S['face_lessons'] = {k: len(v) for k, v in face_l.items()}
S['face_total_tasks_with_fig'] = sum(1 for r in rows if r['figs_raw'])
sig = collections.Counter(); adj = []
for o in order:
    prev = None
    for r in [x for x in rows if x['ders'] == o and x['tag'] == 'sahne']:
        s = '|'.join(sorted(tokens(r['figs_raw'])))
        if s: sig[s] += 1
        if prev and s and s == prev[0]: adj.append((o, prev[1], r['id'], s))
        prev = (s, r['id'])
S['sig_top'] = sig.most_common(10); S['sig_adj'] = adj
S['sahne_nfig'] = dict(collections.Counter(len(tokens(r['figs_raw'])) for r in rows if r['tag'] == 'sahne'))
# yungul eyni avatar ardicil
av = []
for o in order:
    rs = [x for x in rows if x['ders'] == o]
    for a, c in zip(rs, rs[1:]):
        if a['tag'] != 'sekilsiz' and a['figs_raw'] and a['figs_raw'] == c['figs_raw'] and c['tag'] != 'sekilsiz': av.append((o, a['id'], c['id'], a['figs_raw']))
S['same_fig_adjacent_tasks'] = av
# 5 kamera
cam = collections.Counter(r['cam'] for r in rows); S['cam'] = dict(cam)
camruns = []
for o in order:
    rs = [x for x in rows if x['ders'] == o]
    i = 0
    while i < len(rs):
        j = i
        while j + 1 < len(rs) and rs[j + 1]['cam'] == rs[i]['cam']: j += 1
        if j - i + 1 >= 4 and rs[i]['cam'] != 'yoxdur': camruns.append((o, rs[i]['cam'], rs[i]['id'], rs[j]['id'], j - i + 1))
        i = j + 1
S['cam_runs4'] = camruns
S['cam_runs_by_len'] = dict(collections.Counter(c[4] for c in camruns))
# 6 acilis
first = []
for o in order:
    rs = [x for x in rows if x['ders'] == o]
    fs = next((x for x in rs if x['tag'] == 'sahne'), None)
    first.append(dict(ders=o, first_id=rs[0]['id'], first_tag=rs[0]['tag'], first_screen=rs[0]['ekran'], first_mode=rs[0]['rejim'].split()[0], first_fig=rs[0]['figs_raw'],
                      first_sahne=fs['id'] if fs else '', first_sahne_pos=rs.index(fs) + 1 if fs else 0, first_sahne_bg=fs['bg_raw'] if fs else ''))
S['first'] = first
S['first_tag'] = dict(collections.Counter(f['first_tag'] for f in first))
S['first_screen'] = dict(collections.Counter(f['first_screen'] for f in first))
S['first_same_fig_as_prev'] = [(a['ders'], c['ders'], c['first_fig']) for a, c in zip(first, first[1:]) if c['first_fig'] and a['first_fig'] == c['first_fig']]
S['first_same_bg_as_prev'] = [(a['ders'], c['ders'], c['first_sahne_bg']) for a, c in zip(first, first[1:]) if c['first_sahne_bg'] and a['first_sahne_bg'] == c['first_sahne_bg']]
S['first_sahne_pos'] = dict(collections.Counter(f['first_sahne_pos'] for f in first))
S['first_same_face_as_prev'] = [(a['ders'], c['ders'], c['first_fig']) for a, c in zip(first, first[1:]) if c['first_fig'] and a['first_fig'] and a['first_fig'].split('_')[0] == c['first_fig'].split('_')[0]]
# 7 review/pool
import csv as _c
pr = list(_c.DictReader(open(OUT + '/POOL_REVIEW_VIZUAL.csv', encoding='utf-8-sig')))
S['pr_counts'] = dict(collections.Counter(r['Növ'] for r in pr))
S['pr_risk'] = {k: dict(collections.Counter(r['Əzbər riski'] for r in pr if r['Növ'] == k)) for k in sorted(set(r['Növ'] for r in pr))}
S['pr_yer_changed'] = {k: dict(collections.Counter(r['Yer dəyişib? (ölçü)'] for r in pr if r['Növ'] == k)) for k in sorted(set(r['Növ'] for r in pr))}
rev_ids = set(r['ID'] for r in pr if r['Növ'] == 'review')
S['no_review'] = [r['id'] for r in rows if r['id'] not in rev_ids]
S['no_review_by_tag'] = dict(collections.Counter(next(x for x in rows if x['id'] == i)['tag'] for i in S['no_review']))
hi = [r for r in pr if r['Əzbər riski'] == 'yüksək']
S['pr_high_ids'] = [(r['Növ'], r['ID'], r['Ana tapşırıq']) for r in hi]
# review satirlarinda yalniz fakt
onlyfact = [r['ID'] for r in pr if r['Növ'] == 'review' and r['Ana vizual növ (B)'] == 'sahne' and r['Əzbər riski'] in ('yüksək',)]
S['review_sahne_high'] = onlyfact
S['pool_parent_how'] = dict(collections.Counter(r['Ana tapşırığın tapılma yolu'] for r in pr if r['Növ'] == 'pool'))
# 8 eksik data
S['mismatch'] = [(r['id'], r['mism']) for r in rows if r['mism'].startswith('uyğunsuz')]
S['place_unknown'] = sum(1 for r in rows if r['place_raw'] == 'göstərilmir')
S['missing_files'] = [(r['id'], r['need']) for r in rows if 'fayl yoxdur' in r['need']]
newtok = collections.Counter()
for r in rows:
    for t in tokens(r['figs_raw'] + '|' + b[r['id']]['props'] + '|' + b[r['id']]['bg']):
        if t.startswith('new:'): newtok[t[4:]] += 1
S['new_tokens'] = dict(newtok.most_common()); S['tasks_needing_new'] = sum(1 for r in rows if r['need'] != 'yoxdur')
S['sahne_nobg_by_unit'] = dict(collections.Counter(r['bolme'] for r in rows if r['tag'] == 'sahne' and not r['bg_raw']))
# 9 Tessa
tes = [r['id'] for r in rows if r['bolme'] in '123' and 'tessa' in r['figs_raw']]
S['tessa_fig_u1_3'] = tes
S['tessa_text_u1_3'] = [r['id'] for r in rows if r['bolme'] in '123' and re.search('Tessa', MAPT[r['id']]) ] if False else []
tt = [x['Tapşırıq ID-si'] for x in m if x['Bölmə'] in '123' and 'Tessa' in x['Yeni situasiya mətni']]
S['tessa_text_u1_3'] = tt
# risk
S['risk'] = dict(collections.Counter(r['risk'] for r in rows))
S['risk_by_unit'] = {u: dict(collections.Counter(r['risk'] for r in rows if r['bolme'] == u)) for u in '123456'}
S['risk_high_orta'] = [(r['id'], r['risk'], r['why']) for r in rows if r['risk'] in ('orta', 'yüksək')]
S['risk_by_lesson'] = {o: sum(1 for r in rows if r['ders'] == o and r['risk'] in ('orta', 'yüksək')) for o in order}
# kimlik (teklif) yoxlamasi
from lesson_concepts import parse
C, CO = parse()
S['concept_adjacent_same_main'] = [(a, c, C[a]['main'][0], 'cont' if C[c]['cont'] else 'PLANSIZ') for a, c in zip(CO, CO[1:]) if C[a]['main'][0] == C[c]['main'][0]]
S['concept_main_counts'] = dict(collections.Counter(C[o]['main'][0] for o in CO).most_common())
S['concept_lessons_per_place'] = dict(collections.Counter(pl for o in CO for pl in {C[o]['main'][0]} | {s[0] for s in C[o]['subs']}).most_common())
# gunun ilk cut: ders basina 2-3 alt-sehne
S['concept_light_unique'] = len(set(C[o]['light'].split(',')[0] for o in CO))
json.dump(S, open(OUT + '/tools/stats.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=list)

# --- eleve say (eşik üçün) ---
adjbg = []; adjfig = 0
for o in order:
    rs = [x for x in rows if x['ders'] == o and x['tag'] == 'sahne' and x['bg_raw']]
    for a, c in zip(rs, rs[1:]):
        if a['bg_raw'] == c['bg_raw']: adjbg.append((o, a['id'], c['id'], a['bg_raw']))
S['adj_same_bg_pairs'] = adjbg
S['lessons_bgshare'] = {}
for o in order:
    nm, n, tot = dom_bg[o]
    S['lessons_bgshare'][o] = [nm, n, tot]
def cnt_ge(th): return sum(1 for o in order if dom_bg[o][1] >= th)
S['thr_bg_in_lesson'] = {str(t): cnt_ge(t) for t in (2, 3, 4, 5)}
S['thr_bg_run'] = {str(t): sum(1 for v in S['bg_runs'] if v[3] >= t) for t in (2, 3, 4)}
S['thr_place_run'] = {str(t): sum(1 for v in S['place_runs'] if v[3] >= t) for t in (2, 3, 4, 5)}
S['thr_cam_run'] = {str(t): 0 for t in (4, 5, 6)}
for o in order:
    rs = [x for x in rows if x['ders'] == o]; i = 0
    while i < len(rs):
        j = i
        while j + 1 < len(rs) and rs[j + 1]['cam'] == rs[i]['cam']: j += 1
        for t in (4, 5, 6):
            if j - i + 1 >= t and rs[i]['cam'] != 'yoxdur': S['thr_cam_run'][str(t)] += 1
        i = j + 1
S['sahne_lessons_nobg'] = [o for o in order if not any(x['bg_raw'] for x in rows if x['ders'] == o and x['tag'] == 'sahne') and any(x['tag'] == 'sahne' for x in rows if x['ders'] == o)]
S['lessons_no_sahne'] = [o for o in order if not any(x['tag'] == 'sahne' for x in rows if x['ders'] == o)]
S['lesson_sizes'] = {o: sum(1 for x in rows if x['ders'] == o) for o in order}
S['avatar_runs3'] = []
for o in order:
    rs = [x for x in rows if x['ders'] == o]; i = 0
    while i < len(rs):
        j = i
        while j + 1 < len(rs) and rs[i]['figs_raw'] and rs[j + 1]['figs_raw'] == rs[i]['figs_raw']: j += 1
        if j - i + 1 >= 3: S['avatar_runs3'].append((o, rs[i]['figs_raw'], rs[i]['id'], rs[j]['id'], j - i + 1))
        i = j + 1
S['face_by_unit'] = {u: dict(collections.Counter(t.split('_')[0].replace('new:','') for r in rows if r['bolme'] == u for t in set(tokens(r['figs_raw']))).most_common(8)) for u in '123456'}
S['stranger_faces_tasks'] = sum(1 for r in rows if re.search('glasses|bun', r['figs_raw']))
json.dump(S, open(OUT + '/tools/stats.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1, default=list)

if __name__ == '__main__':
    for k, v in S.items():
        s = json.dumps(v, ensure_ascii=False, default=list)
        print('##', k, s[:1500])
