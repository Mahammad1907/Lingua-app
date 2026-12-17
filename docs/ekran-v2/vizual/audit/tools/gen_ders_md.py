# -*- coding: utf-8 -*-
"""DERS_KONSEPSIYALARI.md: olcmeler (fayldan) + teklif (lesson_concepts.py) + qonsu ders muqayisesi."""
import json, collections
from common import *
import build_map as BM
from lesson_stats import L
from lesson_concepts import parse
C, CO = parse()
S = json.load(open(OUT + '/tools/stats.json', encoding='utf-8'))
rows = BM.rows
def cls(tok):
    if tok.startswith('+'): return 'new', tok[1:]
    if tok.startswith('kod:'): return 'kod', tok[4:]
    if tok.startswith('hd2:') or tok.startswith('hereket:'): return 'hd', tok.split(':', 1)[1]
    if tok in ART: return 'ex', tok
    return 'miss', tok
info = {}
for k, d in L.items():
    sh = d['short']; rs = [r for r in rows if r['ders'] == sh]
    tg = collections.Counter(r['tag'] for r in rs)
    pl = collections.Counter(r['place_raw'] for r in rs if PHYSICAL(r['place_raw']))
    bgs = collections.Counter(r['bg_raw'] for r in rs if r['tag'] == 'sahne' and r['bg_raw'])
    faces = collections.Counter(t.replace('new:', '').split('_')[0] for r in rs for t in set(tokens(r['figs_raw'])))
    cams = collections.Counter(r['cam'] for r in rs)
    info[sh] = dict(title=d['title'].split(' (')[0], n=len(rs), tg=tg, pl=pl, bgs=bgs, faces=faces, cams=cams, rs=rs,
                    first=rs[0], nobg=sum(1 for r in rs if r['tag'] == 'sahne' and not r['bg_raw']), risk=sum(1 for r in rs if r['risk'] in ('orta', 'yüksək')),
                    dom=(pl.most_common(1)[0] if pl else ('—', 0)), bgset=set(bgs), faceset=set(faces),
                    newneed=collections.Counter(t[4:] for r in rs for t in tokens(r['figs_raw'] + '|' + BM.b[r['id']]['props'] + '|' + BM.b[r['id']]['bg']) if t.startswith('new:')))
def cmp(a, c, lab):
    """a = bu ders, c = qonsu ders. Qaytarir: (olculen xulase, teklif xulase, risk, duzelis)"""
    A, B = info[a], info[c]
    meas = []
    same_pl = A['dom'][0] == B['dom'][0] and A['dom'][0] != '—'
    if same_pl: meas.append('əsas yer eynidir (%s: %d/%d tapşırıq, qonşuda %d/%d)' % (A['dom'][0], A['dom'][1], A['n'], B['dom'][1], B['n']))
    else: meas.append('əsas yer fərqlidir (%s ↔ %s)' % (A['dom'][0], B['dom'][0]))
    sh = A['bgset'] & B['bgset']
    if sh: meas.append('ortaq fon: ' + ', '.join(sorted(sh)))
    fs = A['faceset'] & B['faceset']; jac = len(fs) / max(1, len(A['faceset'] | B['faceset']))
    meas.append('üz oxşarlığı %.0f%%' % (100 * jac))
    f1 = A['first']['figs_raw'].split('_')[0] if lab == 'next' else B['first']['figs_raw'].split('_')[0]
    # teklif
    ca, cb = C[a], C[c]
    same_main = ca['main'][0] == cb['main'][0]
    sub_ov = ({ca['main'][0]} | {s[0] for s in ca['subs']}) & ({cb['main'][0]} | {s[0] for s in cb['subs']})
    cont = (cb['cont'] if lab == 'next' else ca['cont'])
    if same_main and cont: prop = 'əsas yer eynidir, amma hekayə davamıdır (%s): işıq/kamera fərqləndirilir (%s → %s)' % (ca['main'][0], ca['light'].split(',')[0], cb['light'].split(',')[0])
    elif same_main: prop = 'ƏSAS YER EYNİDİR və hekayə davamı deyil: plan pozulub (%s)' % ca['main'][0]
    else: prop = 'əsas yer fərqlidir (%s ↔ %s)' % (ca['main'][0], cb['main'][0])
    if ca['light'].split(',')[0] == cb['light'].split(',')[0]: prop += '; işıq eynidir (%s)' % ca['light'].split(',')[0]
    else: prop += '; işıq %s ↔ %s' % (ca['light'].split(',')[0], cb['light'].split(',')[0])
    # risk (olculen vaxt) + duzelis
    if same_pl and (sh or B['dom'][1] / B['n'] >= .3) and (A['dom'][1] / A['n'] >= .3):
        risk = 'yüksək' if (A['dom'][1] / A['n'] >= .5 and B['dom'][1] / B['n'] >= .5) else 'orta'
    elif same_pl or sh: risk = 'aşağı'
    else: risk = 'yox'
    if risk in ('yox',): fix = '—'
    elif risk == 'aşağı' and not same_pl: fix = 'Ciddi deyil: ortaq fon dərslərin birində tək-tək tapşırıqdadır; ilk səhnə fonlarını fərqləndir.'
    elif same_main and cont: fix = 'Hekayə davamı kimi saxla; kəsik, işıq və açılış planını dəyiş.'
    elif same_main: fix = 'Əsas yeri dəyiş (təklif).'
    else: fix = 'Təklif olunan fərqli əsas yer artıq tətbiq olunsa kifayətdir (%s → %s); indiki xəritədə fon/yer dəyişməlidir.' % (A['dom'][0], B['dom'][0])
    return '; '.join(meas), prop, risk, fix
out = []
A_ = out.append
A_('# Dərs vizual konsepsiyaları (85 dərs günü)\n')
A_('Tarix: 17 dekabr 2026. Kod dəyişməyib. Skript: `tools/gen_ders_md.py` (ölçü) + `tools/lesson_concepts.py` (mənim təklifim).\n')
A_('**Oxu qaydası.** Hər dərsdə iki blok var: **ÖLÇÜLƏN** (xəritə + B-teq faylları + diskdəki şəkil adları) və **TƏKLİF** (mənim vizual kimlik təklifim, təsdiq gözləyir). Şəkil statusu: *mövcud* = diskdə fayl var; *HD qaralama* = `chatgpt/hd2` və ya `chatgpt/hereket`-də var, tətbiqə kəsilməyib; *kodla* = `DrawnScene`/`CountryMap`; *YENİ* = hələ yoxdur.\n')
A_('Təklifin əsasları: (1) dərsin əsas yeri xəritədəki real situasiya mətnlərindən (ölçülən dominant yer) götürülüb, uydurulmayıb; (2) yalnız Bakı şəhəri adı çəkilir, başqa ölkələrin şəhər adı yalnız U3 xəritəsində; (3) Tessa yalnız U4-dən; (4) fon dəyişikliyi tək deyil: yer, kamera, işıq, fiqur sayı, əşya və həyat situasiyası birlikdə dəyişir; (5) `cont` = hekayə davamı, yer təkrarı məntiqidir.\n')
A_('**Öz təklifimin zəif yeri:** hekayə davamı olan 4 cütdə (U2.d4/d4_2 otel, U2.d6/d6_2 ofis, U2.d7a/d7a_2 idman zalı, U3.d1/d1_2 klub) yer eyni qalır; fərq yalnız işıq/kamera/alt-səhnədədir. Əgər sahib bunu yetərli saymasa, ikinci dərs başqa yerə köçürülməlidir (xəritə mətni dəyişməli olacaq).\n')
A_('**Qonşu dərs riskinin qaydası (ölçülən, mənim qaydam):** iki dərsin ölçülən əsas yeri eyni olub hər ikisində payı ≥30% və ortaq fon və ya payı ≥30% olarsa: hər iki pay ≥50% = yüksək, əks halda orta. Əsas yer eyni, amma pay aşağıdırsa və ya yalnız fon ortaqdırsa = aşağı. Heç biri = yox.\n')
A_('---\n')
A_('## Xülasə cədvəli\n')
A_('| Dərs | ad | tapş. | ölçülən əsas yer (pay) | təklif əsas yer | işıq | növbəti ilə risk (ölçülən) |')
A_('|---|---|---:|---|---|---|---|')
for i, o in enumerate(CO):
    I = info[o]; c = C[o]
    nx = cmp(o, CO[i + 1], 'next')[2] if i + 1 < len(CO) else '—'
    if i + 1 < len(CO) and C[CO[i + 1]]['cont']: nx += ' (təklif: hekayə davamı)'
    A_('| %s | %s | %d | %s (%d/%d) | %s | %s | %s |' % (o, I['title'], I['n'], I['dom'][0], I['dom'][1], I['n'], c['main'][1], c['light'].split(',')[0], nx))
A_('')
prev_unit = None
for idx, o in enumerate(CO):
    I = info[o]; c = C[o]
    if o.split('.')[0] != prev_unit:
        prev_unit = o.split('.')[0]; A_('\n## Bölmə %s\n' % prev_unit[1:])
    A_('### %s: %s (%d tapşırıq)\n' % (o, I['title'], I['n']))
    A_('**ÖLÇÜLƏN**')
    A_('- Bölgü: səhnə %d / yüngül %d / şəkilsiz %d. Fonsuz səhnə: %d.' % (I['tg']['sahne'], I['tg']['yungul'], I['tg']['sekilsiz'], I['nobg']))
    A_('- Xəritə mətnindən yerlər: ' + ', '.join('%s %d' % kv for kv in I['pl'].most_common(4)) + ('; rəqəmsal/yeri tanınmayan %d' % (I['n'] - sum(I['pl'].values()))))
    A_('- B fonları: ' + (', '.join('%s ×%d' % kv for kv in I['bgs'].most_common()) or 'yoxdur') + '. Üzlər: ' + ', '.join('%s %d' % kv for kv in I['faces'].most_common(4)) + '.')
    A_('- Açılış: `%s` (%s, %s, %s). Orta/yüksək risk tapşırığı: %d.' % (I['first']['id'], I['first']['tag'], I['first']['rejim'].split()[0], I['first']['figs_raw'] or 'fiqur yox', I['risk']))
    A_('\n**TƏKLİF (vizual kimlik)**')
    A_('- Əsas yer: **%s** (`%s`). Alt-səhnələr: %s.' % (c['main'][1], c['main'][0], '; '.join('%s (`%s`)' % (d, k) for k, d in c['subs'])))
    A_('- İşıq / gün vaxtı: %s. Kamera qarışığı: %s. Əsas əşyalar: %s.' % (c['light'], c['cam'], c['props']))
    ex, kd, hd, nw, ms = [], [], [], [], []
    for t in c['art']:
        k, n = cls(t)
        {'ex': ex, 'kod': kd, 'hd': hd, 'new': nw, 'miss': ms}[k].append(n)
    A_('- Şəkil örtüyü: mövcud: %s; HD qaralama: %s; kodla: %s; **YENİ**: %s%s.' % (', '.join(ex) or '—', ', '.join(hd) or '—', ', '.join(kd) or '—', ', '.join(nw) or '—', ('; DİQQƏT fayl tapılmadı: ' + ', '.join(ms)) if ms else ''))
    if c['cont']: A_('- Hekayə davamı (`cont`): əvvəlki dərslə eyni yer məntiqlidir.')
    for lab, j in (('Əvvəlki', idx - 1), ('Növbəti', idx + 1)):
        if 0 <= j < len(CO):
            q = CO[j]
            m_, p_, r_, f_ = cmp(o, q, 'prev' if lab == 'Əvvəlki' else 'next') if lab == 'Növbəti' else cmp(q, o, 'next')
            A_('\n**%s dərs (%s) ilə müqayisə.** Ölçülən: %s. Təklif: %s. Risk (ölçülən): %s. Düzəliş: %s' % (lab, q, m_, p_, r_, f_))
        else:
            A_('\n**%s dərs:** yoxdur (kursun %s dərsi).' % (lab, 'ilk' if lab == 'Əvvəlki' else 'son'))
    A_('')
open(OUT + '/DERS_KONSEPSIYALARI.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('ok', len(out))
