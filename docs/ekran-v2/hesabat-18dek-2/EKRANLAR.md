# 6 V2 ekranın görünüşləri — 18 Dek 2026 (son vəziyyət)

**Bunlar veb render şəkilləridir, telefon testi deyil.** Veb export + Playwright (Chromium), ölçü 390×844, hər kartın düzgün-cavab vəziyyəti həm də 360×640. Telefonda (iOS/Android) heç nə yoxlanmayıb. PNG-lərin bəziləri 400 KB-dan az olsun deyə 256 rəngə endirilib (ölçü azaldılmayıb).

**Son vəziyyət (18 Dek, `dc675194` + sonrakı):** sahibin şəkilləri qoşulub (masa, boşqab, R1 lövhəsi/masası/qapısı, ad nişanı, telefon çərçivəsi, Tessa masa pozası, şəkər kubu, göz qırpma qatları); kodla çəkilmiş əşya/personaj qalmayıb. S2 `SCREENS_WAITING`-dən **çıxarılıb** (`c61e0e79`), Tessanın şəkilləri uzaqdan yüklənir. Bitməmiş tək vizual: S2-də Tessanın ətəyi əllərin arasında düz kəsilib — yeni şəkil sorğusu `vizual/SEKIL_SORGUSU_FAZA0.md` “Əlavə 2”.

Şəkillər: `docs/ekran-v2/hesabat-18dek-2/ekranlar/` (S2 şəkilləri `dc675194`-də yenidən çəkilib; S1/S3/R1/L1-in yeni “sonra” şəkilləri `docs/ekran-v2/hesabat-18dek-3/`). Tarixi sənəd: `S2_YEKUN.md` (orada “SCREENS_WAITING-dən çıxarılmayıb” yazısı köhnədir).

## Çəkilişin şərtləri (nə təsdiq edilmir)
- Test kopyasında (repo dəyişməyib, 18 Dek işçi ağacı kopyalanıb: HD C1–C6, S2 yeni yerləşmə): "Sürətli təkrar" daşları söndürülüb; dərs verilən kartdan başladılıb; 2-ci variant (`2v`) məcburi seçilib; S2-nin yüklənən şəkilləri `images-remote/shared/`-dən birbaşa verilib. Həqiqi GitHub yükləməsi, keş və internetsiz iş `check-remote-images --live` ilə yoxlanır (keçir); şəkil yüklənməsə öyrənən dayanmır, XP itmir, “Şəkil yüklənmədi” qeydi çıxır. Telefonda yoxlanmayıb.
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

## Qalan problemlər (son vəziyyət — köhnə siyahı bunu əvəz edir)
Düzəlib: nəticə panelinin səhnəni örtməsi, 360×640-da gizli sürüşmə, S3-də kəsilən mətn və yaxın plan, kodla çəkilmiş masa/boşqab/lövhə/telefon (sahibin şəkilləri), S1 2v-də boz siluet (HD həmkar), S2-də Tessa masa pozası (sahibin şəkli, əllər masa kənarında), S2 düzgün cavabdan sonra düymə yaşıl (qayda 7).
Bu turda düzəldilir (nəticə `docs/ekran-v2/hesabat-18dek-3/`): S1 360×640 nəticədə ~100 pt zolaq; S3 rol kartının altındakı yarışəffaf sütun; R1 d4_c07 360-da nəticə panelinin aşağını örtməsi; L1 canlılıq qatları; dinləmə pozaları; S2-də Tessanın iki addımda görünməsi.
Qalır:
1. **S2:** Tessanın ətəyi əllərin arasında düz kəsilib (~7–8 pt yaşıl zolaq) — sahibdən yeni şəkil gözlənir.
2. **S1/S3/L1:** “Yenidən cəhd” vəziyyətində kiçik “Davam et” düyməsi (mövcud dizayn).
3. **Web-də yoxlanmayanlar:** səs yazma, səsin həqiqətən eşidilməsi, telefon testi.

## Ümumi nəticə
Kodla çəkilmiş vizual qalmayıb; tək müvəqqəti vizual S2-də Tessanın ətəyidir. Bunlar veb render şəkilləridir, telefon testi deyil.
