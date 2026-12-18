# 6 V2 ekranın son görünüşləri — 18 Dek 2026

**Bunlar veb render şəkilləridir, telefon testi deyil.** Veb export + Playwright (Chromium), ölçü 390×844, hər kartın düzgün-cavab vəziyyəti həm də 360×640, `deviceScaleFactor` 2. Telefonda (iOS/Android) heç nə yoxlanmayıb. PNG-lərin bəziləri 400 KB-dan az olsun deyə 256 rəngə endirilib (ölçü azaldılmayıb).

**AGENTS qayda 24-ə görə heç bir ekran bitmiş sayılmır.** Hər ekranda aşağıda göstərilən müvəqqəti (kodla çəkilmiş) və ya aşağı həlli elementlər var; S2 `SCREENS_WAITING`-dən çıxarılmayıb.

Şəkillər: `docs/ekran-v2/hesabat-18dek-2/ekranlar/`. Mənbə siyahı: `docs/ekran-v2/vizual/MUVEQQETI_VIZUALLAR_18DEK.md` (nömrələr #…), `S2_YEKUN.md`.

## Çəkilişin şərtləri (nə təsdiq edilmir)
- Test kopyasında (repo dəyişməyib, 18 Dek işçi ağacı kopyalanıb: HD C1–C6, S2 yeni yerləşmə): S2 `SCREENS_WAITING`-dən çıxarılıb; "Sürətli təkrar" daşları söndürülüb; dərs verilən kartdan başladılıb; 2-ci variant (`2v`) məcburi seçilib; S2-nin yüklənən şəkilləri `images-remote/shared/`-dən birbaşa verilib (telefonda GitHub-dan yüklənir, yüklənməsə fincan/qab görünmür; bu yoxlanmayıb).
- Hər kart real dərs axınında açılıb, cavablar yazılı yolla verilib (həqiqi qiymətləndirmə, düzgün/səhv/qismən/təkrar).
- **Web-də əlçatan olmayanlar:** səs yazma (mikrofon), səsin eşidilməsi (headless brauzerdə audio səslənmir; L1 "Hamısı" və W1 "Səsi dinlə" kilidi yalnız vizual olaraq keçildi, "eşidildi" şərti real yoxlanmayıb), S1/S3-də səslə cavab, S3-də "İndi danışa bilmirəm" yolu. S2-də "Kömək" açıq vəziyyəti çəkilməyib.
- Fayl adlandırması: `<Ekran>_<kart>_<vəziyyət>.png`; `2v` = kartın 2-ci (təkrar) variantı; `yeniden_cehd` = səhvdən sonra "Yenidən cəhd et"; `_360x640` = kiçik ekran. Vəziyyətlər: `sual`, `komek`, `yazir`/`secildi`/`bir_qeyd`/`hamisi_verildi`/`dinlenir` (cavab hazırlanır), `duzgun` (düzgün nəticə paneli), `sehv`, `yeniden_cehd`. S3-də `turn1_duzgun`, `turn2_*` (növbələr), W1-də `bir_hisse` ("Bir hissə qaldı!"), S2-də `sud_tokulur/tokuldu`, `2v_seker_*`.

## Çəkilən vəziyyətlər
| Ekran/kart | sual | Kömək | cavab yazılır/seçilir | düzgün | səhv | yenidən cəhd | 360×640 düzgün |
|---|---|---|---|---|---|---|---|
| S1 d4_c10, u6d4_c08, u6d4_c08 2v | + | + | + (yazılı) | + | + | + | + |
| S3 d4_c12 | + | + | + (növbə 1, növbə 2) | + | + (iki növbə) | + | + |
| L1 d4_c05 | + | + | + (dinlənir, seçildi) | + | + | + | + |
| R1 d4_c02 (+2v) | + | + | + (1 qeyd, hamısı) | + | + | + | + |
| R1 d4_c07 (+2v) | + | + | + | + | + | + | + |
| W1 d4_c09 | + | + | + (yazılır, "Bir hissə qaldı") | + | + | + | + |
| S2 u6d2_c07 (+2v) | + | - | süd/şəkər axını | + | - | - | + |

Çəkilməyib: S2 səhv hazırlama və yenidən cəhd (bu, `check-screen-askact` testi ilə yoxlanır, şəkil çəkilməyib); L1 2-ci variant; S1/S3 səslə cavab.

## Qalan problemlər (L1, S1, S3 18 Dek son işçi ağacı ilə yenidən çəkildi və yoxlandı)
Düzəlib (yenidən çəkilmiş L1, S1, S3-də artıq yoxdur): nəticə panelinin səhnəni örtməsi, 360×640-da gizli sürüşmə (`scroll []`), S3-də kəsilən mətn, kiçik zolağa çevrilən səhnə və boş boz zolaq, S3 yaxın planı, kodla çəkilmiş masa (sahibin şəkli) və L1 boşqabı (şəkil), S1 2v-də boz silueta (HD həmkar). R1/W1/S2 şəkillərini mən bu dəfə yenidən çəkməmişəm (başqa agent); onların düzəlişləri koordinatorun məlumatına əsasən çıxarılıb, mən yoxlamamışam.
Qalan (mənim gözlə gördüklərim):
1. **S1, 360×640 nəticə vəziyyəti:** səhnə ~100 pt-lik nazik zolaqdır, personaj kiçik görünür (tam şəkil 390×844-də böyükdür). Sığır, amma görünüş zəifdir.
2. **S3:** rol kartının altından səhnənin aşağısına qədər yarı şəffaf açıq sütun görünür (sual, yazır, növbə vəziyyətləri); masa və ofisiantın qolunun üstündə "kölgə panel" təəssüratı yaradır. Sahibin baxışı lazımdır.
3. **S1/S3/L1:** "Yenidən cəhd" vəziyyətində kiçik "Davam et" düyməsi qalır (bu, mövcud dizayndır); S1-də cavab sahəsi ilə "Yoxla" arasında orta boşluq var.
4. **S2 (başqa agent, mən yoxlamadım):** Tessa masa pozası yoxdur, düzgün cavabdan sonra "Davam et" narıncıdır (S1/S3/L1-də yaşıl, qayda 7-yə uyğunluq yoxlanmalıdır).
5. **Web-də yoxlanmayanlar:** səs yazma, səsin həqiqətən eşidilməsi (L1/W1 kilidi vizual keçildi), göz qırpma/ağız sinxronu, telefon testi.

## Ümumi nəticə
Qayda 24-ə görə heç bir ekran bitmiş sayılmır. Müvəqqəti/problemli hissələr yuxarıdakı siyahıdadır; yeni şəkil sorğuları `MUVEQQETI_VIZUALLAR_18DEK.md` §4-dədir. Bunlar veb render şəkilləridir, telefon testi deyil.
