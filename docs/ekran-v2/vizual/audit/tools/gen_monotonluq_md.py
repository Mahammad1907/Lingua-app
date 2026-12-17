# -*- coding: utf-8 -*-
import json
from common import *
S = json.load(open(OUT + '/tools/stats.json', encoding='utf-8'))
def tbl(head, rows):
    o = '| ' + ' | '.join(head) + ' |\n|' + '|'.join(['---'] * len(head)) + '|\n'
    for r in rows: o += '| ' + ' | '.join(str(c) for c in r) + ' |\n'
    return o
sp = S['split']; bg = S['bg_counts']
nbg = sum(bg.values())
out = []
A = out.append
A('# Vizual monotonluq auditi (640 əsas tapşırıq + pool/review)\n')
A('Tarix: 17 dekabr 2026. Kod (`src/`, `assets/`, `scripts/`) dəyişməyib. Rəqəmlər `tools/analyze.py` skriptindən gəlir (`tools/stats.json`). Yenidən qurmaq: `python3 tools/build_map.py && python3 tools/build_pool.py && python3 tools/analyze.py && python3 tools/gen_monotonluq_md.py && python3 tools/gen_ders_md.py`.\n')
A('**Qayda:** hər bölmədə iki ayrı blok var. **ÖLÇÜLƏN** = faylların özündən sayılıb (B_vizual_teq.csv, xəritə mətni, pool/review xəritəsi). **TƏKLİF** = mənim fikrimdir, təsdiq gözləyir. Əgər bir rəqəm "qayda ilə hesablanıb" yazılıbsa, qaydanı mən seçmişəm, rəqəm isə fayllardan çıxır.\n')
A('**Yoxlama dərəcəsi.** Heç bir ekran telefonda və ya emulyatorda açılmayıb. Bütün nəticələr CSV mətnlərinə və fayl adlarına əsaslanır. Şəkillərin özünə (piksellərə) baxılmayıb. Kamera planı və fiqur düzülüşü xəritədə yoxdur; onlar bu auditdə qayda ilə çıxarılıb (aşağıda §9).\n')
A('---\n')
A('## 0. Qısa nəticə (ölçülən)\n')
A('- Əsas tapşırıq 640, dərs günü 85 (xəritədəki "Hissə" sütunu). Pool 159 (+31 yazılı əkiz), review 555 (+176 yazılı əkiz) = 921 sətir.')
A('- Səhnə / yüngül / şəkilsiz: **%d / %d / %d** (`B_vizual_teq.csv`-nin özü). `B_vizual_xulase.md` hələ **224 / 362 / 54** yazır; CSV isə C-nin 4 təklifi və sahibin 15 dek qərarı ilə yenilənib. YEKUN_TAPSIRIQ_2 təsdiq olunsa **217 / 369 / 54** olacaq. Fayllar 220/366/54-ü dəstəkləyir, 217/369/54 hələ tətbiq olunmayıb.' % (sp['sahne'], sp['yungul'], sp['sekilsiz']))
A('- Səhnə tapşırığının **%d**-də (%.0f%%) B-də fon yoxdur (`bg` boş). Yəni səhnədir, amma hansı fon olduğu qərarlaşdırılmayıb. Ən çox U4-də: %d.' % (S['sahne_nobg'], 100 * S['sahne_nobg'] / sp['sahne'], S['sahne_nobg_by_unit'].get('4', 0)))
A('- Fonu olan %d səhnənin %d-i yalnız 4 hazır fonda (kafe masası, kurs səhəri, ziyafət otağı, mətbəx masası) + 3 kodla çəkilən (otaq, rəf, xəritə) qurulur. Qalanı yeni şəkil gözləyir.' % (nbg, sum(bg.get(k, 0) for k in ['bg_cafe_table', 'bg_course_morning', 'bg_party_room', 'bg_kitchen_table', 'kod:DrawnScene_room', 'kod:DrawnScene_shelf', 'kod:DrawnScene_table', 'kod:CountryMap'])))
A('- Eyni fonlu yan-yana səhnə cütü (bir dərs daxilində): **%d**. Eyni dominant fonlu ardıcıl dərs zənciri ≥3: **%d**. Eyni fiqur dəstli yan-yana səhnə cütü: **%d**.' % (len(S['adj_same_bg_pairs']), S['thr_bg_run']['3'], len(S['sig_adj'])))
A('- Pool/review: səhnə tapşırığı olan və yer/adam dəyişməyən "yüksək əzbər riski" olan sətir: review **%d**, pool **%d**.' % (len([x for x in S['pr_high_ids'] if x[0] == 'review']), len([x for x in S['pr_high_ids'] if x[0] == 'pool'])))
A('')
A('---\n')
A('## 1. 224 / 362 / 54 yenidən sayılması (ölçülən)\n')
A(tbl(['Mənbə', 'səhnə', 'yüngül', 'şəkilsiz', 'qeyd'], [
 ['B_vizual_xulase.md mətni', 224, 362, 54, 'köhnə xülasə (15 dek ilkin)'],
 ['B_vizual_teq.csv (indi)', sp['sahne'], sp['yungul'], sp['sekilsiz'], 'skriptin saydığı; 4 teq artıq dəyişib'],
 ['YEKUN_TAPSIRIQ_2 / C (təklif)', 217, 369, 54, 'C-nin 4 + §3-ün 4 teqi (d5_c11 ortaq), hamısı tətbiq olunsa'],
]))
A('\n7 namizəd tapşırığın CSV-dəki teqi: ' + ', '.join('`%s`=%s' % (k, v) for k, v in S['split_ids'].items()) + '.\n')
A('Nəticə: 4 teq (`d5_c11`, `u5d3_c24`, `u5d6_c10`, `u6d2_c05`) artıq yüngüldür. C-nin qalan 3-ü (`u2d1a_c10`, `u4d1_c13`, `u6d1_c02`) hələ səhnədir; onlar da keçsə bölgü **217 / 369 / 54** olar. Xülasə faylındakı 224/362 rəqəmi yenilənməlidir (təklif).\n')
A(tbl(['Bölmə', 'səhnə', 'yüngül', 'şəkilsiz'], [[('U' + u), v.get('sahne', 0), v.get('yungul', 0), v.get('sekilsiz', 0)] for u, v in S['split_by_unit'].items()]))
A('\n---\n')
A('## 2. Fonların işlənmə sayı (ölçülən, B-nin `bg` sütunu)\n')
A(tbl(['Fon', 'tapşırıq', 'neçə dərsdə', 'vəziyyət'], [[k, v, S['bg_lessons'][k], ('kodla çəkilir' if k.startswith('kod:') else ('YENİ (yoxdur)' if k.startswith('new:') else 'hazır art var'))] for k, v in bg.items()]))
A('\n- Ən çox işlənən 5 fon: ' + ', '.join('%s (%d)' % (k, v) for k, v in list(bg.items())[:5]) + '.')
A('- `kod:DrawnScene_room` 19 tapşırıqdadır (hamısı U5). Bir otaq çəkilişi 7 dərsdə təkrarlanır.')
A('- B-nin `bg` sütunundan başqa, xəritə mətnindən sayılan yer (yalnız mətn sözlərinə görə; qayda `common.py:place_of`): ' + ', '.join('%s %d' % (k, v) for k, v in list(S['place_counts'].items())[:12]) + '. Yeri mətndən anlaşılmayan: **%d** tapşırıq.' % S['place_unknown'])
A('- Fon-mətn uyğunsuzluğu (B fon seçib, amma mətn başqa yerdir): **%d** tapşırıq: %s. Çoxu "masa/qapı" sözüdür, yəni qəti səhv deyil, yoxlanmalıdır.' % (len(S['mismatch']), ', '.join('`%s`' % x[0] for x in S['mismatch'])))
A('\n---\n')
A('## 3. Ardıcıl dərslərdə eyni əsas səhnə (ölçülən)\n')
A('Dərsin "əsas yeri" = xəritə mətnində ən çox keçən fiziki yer. "Əsas fon" = B-də ən çox keçən fon (yalnız səhnələr).\n')
A('**Eyni əsas yer ardıcıl dərslərdə (≥2):**\n')
A(tbl(['Yer', 'dərslər', 'uzunluq'], [[v[0], '%s → %s' % (v[1], v[2]), v[3]] for v in S['place_runs']]))
A('\nEşik tablosu (nə qədər dərs çıxır): ≥2 → %s zəncir, ≥3 → %s, ≥4 → %s, ≥5 → %s.\n' % (S['thr_place_run']['2'], S['thr_place_run']['3'], S['thr_place_run']['4'], S['thr_place_run']['5']))
A('**Eyni əsas fon ardıcıl dərslərdə (≥2):**\n')
A(tbl(['Fon', 'dərslər', 'uzunluq'], [[v[0], '%s → %s' % (v[1], v[2]), v[3]] for v in S['bg_runs']]))
A('\nEşik tablosu: ≥2 → %s zəncir, ≥3 → %s, ≥4 → %s.\n' % (S['thr_bg_run']['2'], S['thr_bg_run']['3'], S['thr_bg_run']['4']))
A('Ən ağır: **U5.d3 → U5.d4_2** (4 dərs ardıcıl `kod:DrawnScene_room`), **U3.d3a → U3.d4_2** (5 dərs ardıcıl hostel əsas yerdir), **U2.d7a → U2.d7b** (3 dərs idman zalı), **U1.d2 → U1.d4** (3 dərs ziyafət otağı fonu).\n')
A('**Qonşu dərslərdə ortaq fon:** %d qonşu dərs cütündə ən azı bir fon ortaqdır (tam siyahı `tools/stats.json` → `bg_shared_adjacent`).\n' % len(S.get('bg_shared_adjacent', [])))
A('\n---\n')
A('## 4. Dərs daxilində həddindən artıq işlənən fon (ölçülən)\n')
A(tbl(['Dərs', 'fon', 'neçə səhnədə', 'dərsin səhnə sayı'], [[v[0], v[1], v[2], v[3]] for v in S['bg_overuse_in_lesson']]))
A('\nEşik tablosu (bir dərsdə eyni fon ≥N səhnədə): N=2 → %s dərs, N=3 → %s, N=4 → %s, N=5 → %s.\n' % tuple(S['thr_bg_in_lesson'][k] for k in '2345'))
A('Yan-yana (bir dərsdə ardıcıl səhnələr) eyni fon: **%d cüt**. Ən çox: U5.d2 (kafe masası 4/4, ardıcıl), U5.d3 (otaq 5/5), U5.d3_2 (4/4), U5.d5 (rəf 4/5).\n' % len(S['adj_same_bg_pairs']))
A('\n---\n')
A('## 5. Eyni fiqur düzülüşü və eyni üzlər (ölçülən)\n')
A('Xəritədə fiqurun yeri (sol/sağ, ön/arxa) yoxdur, yalnız hansı fiqurlar (B `figures`). Ona görə "düzülüş" = fiqur dəsti sayılıb.\n')
A('- Fiquru olan tapşırıq: %d / 640.' % S['face_total_tasks_with_fig'])
A('- Üz üzrə tapşırıq sayı: ' + ', '.join('%s %d (%d dərsdə)' % (k, v, S['face_lessons'][k]) for k, v in S['face'].items()) + '.')
A('- Yad qadın üzləri (`glasses`, `bun`) birlikdə **%d** tapşırıqda; bunlar B-nin qaydası ("yad qadın = glasses və ya bun") ilə gəlir. U3-də tapşırıqların 127-dən glasses 38, bun 33 tapşırıqda var (üz sayı, üst-üstə düşə bilər).' % S['stranger_faces_tasks'])
A('- Səhnədə fiqur sayı: ' + ', '.join('%s fiqur: %d' % (k, v) for k, v in sorted(S['sahne_nfig'].items())) + '.')
A('- Ən çox təkrarlanan fiqur dəsti (səhnələrdə): ' + ', '.join('`%s` ×%d' % (k, v) for k, v in S['sig_top'][:6]) + '.')
A('- Yan-yana səhnədə eyni fiqur dəsti: ' + ', '.join('`%s`→`%s` (%s)' % (x[1], x[2], x[0]) for x in S['sig_adj']) + '.')
A('- Ardıcıl ≥3 tapşırıqda eyni avatar/poza: ' + ', '.join('%s: `%s`...`%s` (%s, %d)' % (v[0], v[2], v[3], v[1], v[4]) for v in S['avatar_runs3']) + '.')
A('- Dərs-ardıcıl ilk tapşırıqda eyni üz: %d cüt (məs. U3.d1→U3.d1_2 `glasses_talk`, U4.d2a→U4.d2a_2→U4.d2b `bun_talk`).' % len(S['first_same_face_as_prev']))
A('\n**Tessa U1–U3-də (kanon pozuntusu; ölçülən):** B-nin `figures` sütununda U1–U3-də Tessa üzü olan **%d** tapşırıq: %s. Xəritə mətnində "Tessa" adı olan: %s. Kanon: Tessa Bölmə 4-dən (`characters.ts`, `PERSONAJ_YADDASI`, B_personaj_ve_imtahan.md). Təklif: bu tapşırıqlarda üz `tessa_*` əvəzinə yad qadın/İlora olsun.\n' % (len(S['tessa_fig_u1_3']), ', '.join('`%s`' % x for x in S['tessa_fig_u1_3']), ', '.join('`%s`' % x for x in S['tessa_text_u1_3'])))
A('\n---\n')
A('## 6. Kamera planı (qayda ilə hesablanıb: "təklif" qaydası, ölçülən paylanma)\n')
A('Qayda (`common.py:camera`): şəkilsiz = yoxdur; yüngül W1 / səsli mesaj = çat, qalan yüngül = yaxın (avatar yaxın planı); səhnə: ≥3 fiqur, ziyafət otağı, xəritə = geniş; rəf/masa və ya yalnız əşya = yaxın; 1–2 fiqur = orta.\n')
A('Paylanma: ' + ', '.join('%s %d' % (k, v) for k, v in S['cam'].items()) + '.\n')
A('Eyni kamera 4+ tapşırıq ardıcıl (bir dərsdə):\n')
A(tbl(['Dərs', 'plan', 'ilk', 'son', 'uzunluq'], [[v[0], v[1], v[2], v[3], v[4]] for v in S['cam_runs4']]))
A('\nEşik: ≥4 → %s, ≥5 → %s, ≥6 → %s. Qeyd: bu hesab qayda ilə çıxarılıb; real kamera planı hələ heç yerdə yazılmayıb.\n' % (S['thr_cam_run']['4'], S['thr_cam_run']['5'], S['thr_cam_run']['6']))
A('\n---\n')
A('## 7. Dərsin açılışı (ölçülən)\n')
A('- 85 dərsin ilk tapşırığı: ' + ', '.join('%s %d' % (k, v) for k, v in S['first_tag'].items()) + ' (teqə görə); ekranlara görə: ' + ', '.join('%s %d' % (k, v) for k, v in S['first_screen'].items()) + '. Yəni dərslərin **%d**-i L1 ("Dinlə və et") ilə başlayır.' % S['first_screen']['L1'])
A('- Dərsin ilk səhnəsinin tapşırıq sırası: ' + ', '.join('%s-ci: %d' % (k, v) for k, v in sorted(S['first_sahne_pos'].items(), key=lambda kv: int(kv[0])) if k != '0') + ('; heç səhnəsi olmayan dərs: %d (%s).' % (S['first_sahne_pos'].get('0', 0), ', '.join(S['lessons_no_sahne']))))
A('- İlk səhnənin fonu əvvəlki dərsin ilk səhnəsi ilə eynidir: **%d cüt** (məs. U1.d2→d3→d4 ziyafət otağı, U5.d3→d3_2→d4→d4_2 otaq).' % len(S['first_same_bg_as_prev']))
A('- İlk tapşırıqda eyni üz (əvvəlki dərslə): %d cüt.' % len(S['first_same_face_as_prev']))
A('\n---\n')
A('## 8. Pool və review: şəkil ana tapşırıqla eynidirmi? (ölçülən + qayda)\n')
pc = S['pr_counts']
A('Say (xəritədən): pool %d, pool yazılı əkiz %d, review %d, review yazılı əkiz %d.\n' % (pc['pool'], pc['pool yazılı əkiz'], pc['review'], pc['review yazılı əkiz']))
A('Qayda: ana tapşırıq səhnədirsə və yer/adam dəyişmirsə = **yüksək** (şəkil və cavab yeri eyni qala bilər); yalnız adam = orta; yer dəyişirsə = aşağı; yazılı əkiz = çat görünüşü, aşağı. Toxunma rejimində (L1.tap, R1.hara, R1.kime, L1.kime) yer dəyişmirsə orta-dan aşağı düşmür. Pool-un ana tapşırığı xəritədə yazılmayıb; mən eyni dərs + eyni rejim + mətn oxşarlığı ilə uyğunlaşdırdım (**təklif**): %s.\n' % ', '.join('%s: %d' % (k.replace('təklif (uyğunlaşdırma): ', ''), v) for k, v in S['pool_parent_how'].items()))
rows = []
for k, v in S['pr_risk'].items():
    rows.append([k, sum(v.values()), v.get('yox', 0), v.get('aşağı', 0), v.get('orta', 0), v.get('yüksək', 0)])
A(tbl(['Növ', 'cəmi', 'yox', 'aşağı', 'orta', 'yüksək'], rows))
A('\n- Xəritə mətnindən ölçülən yer dəyişikliyi: ' + '; '.join('%s: bəli %d / xeyr %d' % (k, v.get('bəli', 0), v.get('xeyr', 0)) for k, v in S['pr_yer_changed'].items()) + '.')
A('- Review variantı **olmayan** əsas tapşırıq: **%d** (hamısı imtahan tapşırığı: `u?x_*`). Onların teqi: %s. İmtahan tapşırığı review-a getmir, ona görə burada təkrar riski yoxdur.' % (len(S['no_review']), ', '.join('%s %d' % kv for kv in S['no_review_by_tag'].items())))
A('- Səhnə ana tapşırığı olan və hər şey eyni (yüksək risk) review: ' + ', '.join('`%s`' % x for x in S['review_sahne_high']) + '.')
A('- Yüksək risk pool: ' + ', '.join('`%s`' % x[1] for x in S['pr_high_ids'] if x[0] == 'pool') + '.')
A('- Qeyd: review variantının "Dəyişən:" mətni `Yer` yazanda belə, indiki kodda fonun həqiqətən dəyişib-dəyişmədiyi **yoxlanmayıb** (kod oxunmayıb).')
A('\n---\n')
A('## 9. Xəritədə çatışmayan və ziddiyyətli məlumat (ölçülən)\n')
A('- Səhnə, amma fon yoxdur: **%d** tapşırıq (bölmələr üzrə: %s). Dərsdə heç bir fonlu səhnə olmayan dərslər: %s.' % (S['sahne_nobg'], ', '.join('U%s %d' % kv for kv in sorted(S['sahne_nobg_by_unit'].items())), ', '.join(S['sahne_lessons_nobg'])))
A('- Səhnə, amma fiqur yoxdur: **%d** (xəritə/otaq/rəf səhnələri ola bilər).' % S['sahne_nofig'])
A('- Yeri mətndən tanınmayan tapşırıq: %d.' % S['place_unknown'])
A('- Yeni şəkil/fon gözləyən tapşırıq (B-nin `new:`): **%d** / 640. Ən çox tələb olunanlar: ' % S['tasks_needing_new'] + ', '.join('%s ×%d' % kv for kv in list(S['new_tokens'].items())[:14]) + '.')
A('- B-də olub diskdə olmayan hazır fayl: %s.' % ('yoxdur (hamısı tapıldı)' if not S['missing_files'] else S['missing_files']))
A('- Kamera planı, fiqur yeri (sol/sağ), işıq, gün vaxtı xəritədə **yazılmayıb**. Burada yalnız qayda ilə çıxarılan təklif var.')
A('- B-nin səhnə tapşırığı üçün seçdiyi fon, review variantının "yer: kafe → sinif" kimi dəyişikliyini nəzərə almır (məs. `d1_c07a`: B `bg_cafe_table`; xəritədə review "sinif"). Təkrar versiyası ayrıca fon istəyir.')
A('- ZİDDİYYƏT: `B_vizual_xulase.md` 224/362/54, CSV 220/366/54, YEKUN_TAPSIRIQ_2 217/369/54 (§1).')
A('- ZİDDİYYƏT: B-nin `figures` U1–U3-də Tessa üzü işlədir, kanon "Tessa Bölmə 4-dən" (§5).')
A('\n---\n')
A('## 10. Ən ağır 10 tapıntı (ölçülən)\n')
W = [
 ('U5.d3, d3_2, d4, d4_2 (+ U5.exam)', 'Eyni `DrawnScene_room` otağı 4 ardıcıl dərsdə dominantdır; U5.d3-də 5/5 səhnə eyni otaq, eyni orta kamera (`u5d3_c04`...`c09`). U5 daxilində otaq 19 tapşırıqdır.'),
 ('U3.d3a → U3.d4_2 (+ d2a, d5b)', 'Hostel 5 ardıcıl dərsin əsas yeridir; U3-də hostel 35 tapşırıq. Əvvəlki audit də eyni zolağı tapmışdı (U3D2–D5).'),
 ('U4 (28/42 səhnə)', 'U4 səhnələrinin 28-i fonsuzdur; vizual kimliyi yalnız `new:family_photos` (81 tapşırıq) daşıyır. 7 U4 dərsində fonlu səhnə heç yoxdur.'),
 ('U1.d2, d3, d4 (+ d8)', 'Ziyafət otağı (`bg_party_room`) 3 ardıcıl dərsin ilk səhnəsidir və d8-də yenə gəlir; U1-də "kurs/ziyafət" cütü bütün bölməni yeknəsəq edir.'),
 ('U2.d7a, d7a_2, d7b', 'İdman zalı 3 ardıcıl dərsdə (13 tapşırıq); `bg_gym` hələ çəkilməyib, 8 tapşırıq onu gözləyir.'),
 ('U5.d2', 'Kafe masası fonu 4 səhnənin 4-ündədir, yan-yana, eyni orta kamera; 3-ündə mətn "masa/qapı" deyir (fon-mətn uyğunsuzluğu).'),
 ('Hamısı (üzlər)', '`glasses` 130, `bun` 99, `cafeman` 64 tapşırıq. Yad qadın üzü (glasses+bun) %d tapşırıq; U3-də 71 tapşırıq iki üzlə.' % S['stranger_faces_tasks']),
 ('Pool/review', '%d review + %d pool sətrində səhnə ana tapşırıq, yer və adam eyni (şəkil və cavab yeri eyni qala bilər).' % (len([x for x in S['pr_high_ids'] if x[0] == 'review']), len([x for x in S['pr_high_ids'] if x[0] == 'pool']))),
 ('Dərs açılışları', 'Dərslərin %d-i L1 ilə başlayır; %d qonşu dərs cütündə ilk səhnənin fonu eynidir.' % (S['first_screen']['L1'], len(S['first_same_bg_as_prev']))),
 ('U1–U3 Tessa', 'Kanona zidd: %d tapşırıqda Tessa üzü (U1–U3).' % len(S['tessa_fig_u1_3'])),
]
for i, (a, b) in enumerate(W, 1): A('%d. **%s**: %s' % (i, a, b))
A('\n---\n')
A('## 11. TƏKLİF: gələcək "yalnız hesabat" yoxlaması üçün eşiklər\n')
A('Eşikləri faktiki paylanmaya görə seçdim (§3–§8). Məqsəd: hər eşikdə bugünkü xəta sayı az olsun (5–20), ki, hesabat oxunsun. Yoxlama **report-only** olsun (qırmızı etməsin). Hekayə davamı (`cont`) olan dərs cütləri qaydadan kənarda saxlanmalıdır (məs. U2.d4/d4_2 otel).\n')
A(tbl(['Yoxlama', 'Təklif olunan eşik', 'Bugünkü say', 'Alternativ eşik: say'], [
 ['Eyni əsas fon ardıcıl dərslərdə', '≥3 dərs', S['thr_bg_run']['3'], '≥2: %s; ≥4: %s' % (S['thr_bg_run']['2'], S['thr_bg_run']['4'])],
 ['Eyni əsas yer ardıcıl dərslərdə (mətn)', '≥4 dərs', S['thr_place_run']['4'], '≥2: %s; ≥3: %s' % (S['thr_place_run']['2'], S['thr_place_run']['3'])],
 ['Bir dərsdə eyni fon ≥N səhnə', 'N=4', S['thr_bg_in_lesson']['4'], 'N=3: %s; N=5: %s' % (S['thr_bg_in_lesson']['3'], S['thr_bg_in_lesson']['5'])],
 ['Dərs daxilində yan-yana eyni fon', '≥2 ardıcıl cüt (3 səhnə)', sum(1 for o in set(x[0] for x in S['adj_same_bg_pairs']) if sum(1 for y in S['adj_same_bg_pairs'] if y[0]==o) >= 2), 'tək cüt (dərs sayı): %d' % len(set(x[0] for x in S['adj_same_bg_pairs']))],
 ['Eyni kamera 4+ ardıcıl', '≥5 (qayda ilə)', S['thr_cam_run']['5'], '≥4: %s' % S['thr_cam_run']['4']],
 ['Yan-yana səhnədə eyni fiqur dəsti', '≥1', len(S['sig_adj']), '—'],
 ['Eyni avatar ≥3 ardıcıl tapşırıq', '≥3', len(S['avatar_runs3']), '—'],
 ['Qonşu dərslərin ilk səhnəsi eyni fon', '≥1 (cont istisnadır)', len(S['first_same_bg_as_prev']), 'cont cütləri çıxarılsa az olar'],
 ['Fonsuz səhnə', '0 (qərar lazım)', S['sahne_nobg'], '—'],
 ['Səhnə ana tapşırıq + review: yer, adam eyni', '0', len([x for x in S['pr_high_ids'] if x[0] == 'review']), 'pool: %d' % len([x for x in S['pr_high_ids'] if x[0] == 'pool'])],
 ['Tessa üzü U1–U3-də', '0', len(S['tessa_fig_u1_3']), '—'],
 ['Bir üzün (yad qadın) dərslərin payı', '>50% dərslərdə', '%d / 85 dərsdə glasses' % S['face_lessons']['glasses'], '—'],
]))
A('\nDiqqət: "ardıcıl dərs" sırası xəritənin dərs sırasıdır. Pilot sıra dəyişsə, yoxlama sırasını `A_sira_xeritesi.json`-dan almaq lazımdır (bu auditdə yoxlanmayıb).\n')
A('\n---\n')
A('## 12. TƏKLİF: modul səhnə sistemi (yüzlərlə yeni şəkilə ehtiyac qalmasın)\n')
A('Məqsəd: bir fonu 4 kəsik × 3 işıq × 3 yer sxemi kimi istifadə etmək. Bu auditdə CSV-də hər səhnə üçün "fon variantı" sütunu təklif olundu (kəsik, fiqur tərəfi, işıq).')
A('- **Qat 1 fon** (22 fon id, 9-u hazırdır/kodla, 6-sı hd2-də qaralamadır): +kəsik (tam / sol / sağ / yuxarı) = fon başına 4 baxış.')
A('- **Qat 2 işıq tonu** (səhər soyuq-mavi, gün neytral, axşam isti, gecə): rəng örtüyü, yeni şəkil lazım deyil. Dərsin işığı `lesson_concepts.py`-də yazılıb (85 dərsdə 16 fərqli işıq adı).')
A('- **Qat 3 fiqur yeri**: fiqurlar kəsilmiş ayrıca hissələrdir (`cut/*.webp`), sol/sağ/ön yerləşdirmə.')
A('- **Qat 4 əşya**: 20-Props lövhəsi və `cut/` əşyaları ayrı qatdır.')
A('- Yoxlanmayıb: kiçik kəsiklərin keyfiyyəti (webp ölçüləri), 1.20 böyütmə hədd, real ekranda görünüş. Bunlar üçün ekran görüntüsü lazımdır; bu auditdə yoxdur.')
A('- Əsas risk: modul sistem **eyni yerin** təkrarını gizlədir, amma ardıcıl dərslərdə eyni yer olarsa yenə də hiss olunacaq. Ona görə §11-dəki dərslərarası eşik qalmalıdır.')
open(OUT + '/MONOTONLUQ_VIZUAL.md', 'w', encoding='utf-8').write('\n'.join(out) + '\n')
print('ok', len(out))
