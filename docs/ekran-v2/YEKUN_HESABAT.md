# BilTalk Kataloq V2 — Yekun hesabat (brif §25)

Tarix: 15 dekabr 2026. Kod dəyişməyib. **Heç nə telefonda yoxlanmayıb.**
Rəqəmlər xəritədən (`map/out/*.json`, `check.cjs all`: 640/640 + 159/159, 0 səhv) və `is/tools_docs/` skriptlərindən götürülüb. "təxmin" yazılan rəqəmlər ölçülməyib.

Sənədlər (hamısı `docs/ekran-v2/`): kataloq, mexanika, 3 CSV, 11 analiz sənədi və bu hesabat. Maketlər `is/maketler/`-dədir (6 HTML, 80 kadr), baxış səhifəsi: https://claude.ai/artifact/3F6Z24cgJQ3cgmcnDtcMdR (yalnız sizə açıqdır).

---

## 1. Əvvəlki 7 ekranlı kataloqun zəif tərəfləri
- Müxtəliflik ID nömrəsi ilə ölçülmüşdü. Real kart sırasında "11 ardıcıl cüt" yox, 3 cüt var idi.
- 3 danışıq ekranı üzərində qurulmuşdu, amma dərs ekranı danışığı yoxlamır: bu gün hər danışıq "Yoxlanmadı" olur (`DesignLesson.tsx`, bulud tanıması yalnız köhnə `PacketLesson.tsx:285`-də).
- Danışıq təkrara düşmür (`reviewSession.ts:28`).
- Pool-a toxunulmamışdı: 159-un 128-i oxu idi.
- 57 tapşırığın yeri qeyri-müəyyən qalmışdı. Bölmə 2-də 9 sətir öyrənənə "…" göstərirdi.
- Ölçüyə görə müxtəliflik qaydası yox idi (hissələr 4–15 tapşırıqdır).

## 2. Saxlanan namizədlər (6 ekran)
Danış (S1), Soruş və et (S2), Mini dialoq (S3), Dinlə və et (L1), Oxu və et (R1), Yaz (W1).

## 3. Birləşdirilənlər (rejim oldu)
Vasitəçi/ötür → Danış·Ötür və Yaz·Xəbər çatdır. Şəkli danışdır → Danış·Şəkildən de. Düzəlt → Danış·Düzəlt və Mini dialoq·Düzəliş növbəsi. Hazırla, Son qərar → Dinlə və et. Detektiv → Oxu və et. Qaralamanı düzəlt (W2) → Yaz. R3-ün yer hissəsi → Oxu və et·Hara/Son vəziyyət. Bölmə missiyası (M1) və Tələffüz (P1) ekran deyil, qatdır.

## 4. Çıxarılanlar və səbəbi
- 10 ekranlı variant: idarəetmə çox idi.
- R3-ün vaxt hissəsi: vaxt sözləri hələ öyrədilmir (təxirə salındı).
- Dinləmədə "balon seç", oxuda "cavab seç": Duolingo formatıdır.
- Köhnə ~31 tapşırığı olduğu kimi saxlamaq: seçim formatı qalırdı.
- 40 rejim: səs və idarəetmə yükü. AI zəng: istifadəçi qərarı ilə təxirə salınıb.

## 5. Yeni ideyalar (mənim əlavələrim)
Özünü dinlə paneli; danışığın yazılı əkizlə təkrarı; versiya pilləkəni (intervallar dəyişmir); adsız tanışlarda fırlanan sirr və fakt hovuzu; "Başa düşmədim" təmiri (səhv sayılmır); "Növbə sənindir" (təkrarla əvəzinə transfer); "səs = kimlik" və kanon yoxlayıcısı; Fərqi eşit (-teen/-ty, he/she, on/under); spiral növbə; Bakıda bələdçi mövzusu; override boru xətti və bayraqla geri qaytarma.

## 6. Optimal ekran sayı
**6.** Daha azı danışığı bir ekrana sıxır, daha çoxu yeni idarəetmə və kod istəyir.

## 7. Optimal rejim sayı
**33** rejim planlaşdırılıb, xəritədə **30**-u işlənir. Heç işlənməyən: Danış·Düzəlt, Mini dialoq·Düzəliş növbəsi, Oxu·Detektiv (saxlanıb-saxlanmamağı açıq sualdır).

## 8. 640 tapşırığın yeni bölgüsü
| Ekran | Say |
|---|---|
| Danış (S1) | 153 |
| Soruş və et (S2) | 25 |
| Mini dialoq (S3) | 23 |
| Dinlə və et (L1) | 153 |
| Oxu və et (R1) | 131 |
| Yaz (W1) | 155 |
| **Cəmi** | **640** |

Pool 159: yazı 67, dinləmə 42, danışıq 31, oxu 19. Hər tapşırığın təkrar versiyası var, danışıq tapşırıqlarının 206 yazılı əkizi var. Tam cədvəl: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (23 sütun), `POOL_VE_REVIEW_XERITESI.csv`.

## 9. Köhnə və yeni bacarıq balansı (danışıq / yazı / dinləmə / oxu)
- Köhnə: 169 / 147 / 110 / 214
- V2: **201 / 155 / 153 / 131**
- Hədəf (təxmin): 185 / 150 / 157 / 148

Danışıq +16, oxu −17 hədəfdən fərqlidir. Səbəb: 6 bölmə yoxlayıcısı danışıq məqsədi olan tapşırıqları oxuya keçirmədi (öyrətdiyi itərdi). Ətraflı: `BACARIQ_BALANSI_V2.md`.

## 10. Bölmələr üzrə balans
| Bölmə | Köhnə | V2 | Hədəf |
|---|---|---|---|
| U1 | 31/20/8/30 | 32/24/17/16 | 27/21/20/21 |
| U2 | 25/31/41/30 | 35/29/38/25 | 32/30/38/27 |
| U3 | 29/29/20/49 | 38/30/31/28 | 37/30/29/31 |
| U4 | 27/31/22/30 | 34/27/26/23 | 32/27/26/25 |
| U5 | 31/22/9/46 | 34/26/25/23 | 32/25/26/25 |
| U6 | 26/14/10/29 | 28/19/16/16 | 25/17/18/19 |

U2–U6 hədəfdən ±3 içindədir, U1 ±5.

## 11. Dərs yükü problemləri (`DERS_YUKU_AUDITI.md`)
- Vaxt (təxmin): bütün hissələr 446 → 506 dəqiqə. 8 dəqiqədən uzun hissə: 4 (U1 D1, D4, D5, U2 D8, hər biri 8,2–8,4). 6 imtahanın 5-i 8 dəqiqədən uzundur.
- U5 D7 və U6 D7-də müstəqil danışıq 1-dir (qayda ≥2). U1 D1, U2 D3, U6 D2-də 4 bacarığın hamısı yoxdur.
- U1 D1-də 7 yeni rejim birdən görünür.
- Proxy: bir dərsdə ən çox 8 sorğu, saatda 20 limitini heç bir dərs tək keçmir.
- 14 konkret düzəliş təklifi ID-lərlə sənəddədir.

## 12. Monotonluq problemləri (`MONOTONLUQ_VE_MUXTELIFLIK_AUDITI.md`)
- Hissədə yan-yana eyni növ: 46 cüt → 0. Hissədə orta fərqli növ: 4.8 → 6.5.
- Oxşar situasiya cütləri: 112 → 36. Bir cüt tam eynidir (u2d3b_c03 ~ u2d3c_c03).
- Qalan risk: 23 cütdə ekran və idarəetmə eynidir, yalnız rejim fərqlidir. Danış·Cavab ver, Dinlə·Tap, Yaz·Cavab yaz hər biri kursun ~12%-idir (hədəf ≤10%). U6-da Danış·Cavab ver bölmənin 24%-idir.

## 13. Yeni səs və vizual
- **Yeni səs: 7 sətir** (9 tapşırıqda). Qalan bütün sətirlər mövcud səslərdir. Köhnə təxmin 150–250 idi.
- **Vizual:** 799 sətrin 633-ü yeni təsvir istəyir, 609 ayrı təsvir; yalnız 15-i birdən çox tapşırıqda işlənir. Bu, ən böyük iş yüküdür. Təklif: imtahanlar dərs səhnələrini təkrar işlətsin.
- Siyahı: `SES_VE_VIZUAL_EHTIYACLAR.csv`.

## 14. Kodda tələb olunan dəyişikliklər (`TEXNIKI_TETBIQ_PLANI.md`)
- Override xəritəsi `src/data/screens/overrides/u1..u6.ts` (köhnə ID-lər saxlanır, təkrar və səhv növləri işləməyə davam edir), bölmə açarları və geri qaytarma.
- 2 mühərrik (TurnEngine, ActEngine) və ScreenHost.
- `isSpoken()`: `'voice'` yoxlaması 8 faylda 77 sətirdədir.
- Dərs ekranının bulud tanımasına qoşulması; `check-taught` və `check-parts`-a yeni ekran budağı (zəiflətmədən); 6 yeni yoxlama.
- Tapılmış səs xətası: `lessonAudio.ts:12–16` (yüklənən rol səsi çalınmır).
- 19 iş paketi, ~27–45 iş günü (təxmin).

## 15. Texniki risklər
- Proxy olmadan danışıq yoxlanmır (Expo Go-da tanıyıcı yoxdur).
- Proxy limiti: 1 aktiv sorğu, saatda 20; Azure F0 çox istifadəçi üçün uyğun deyil.
- Sürət dəyişməsi (setPlaybackRate) və öz səsini dinləmək Expo Go-da yoxlanmayıb.
- Danışığa keçən 31 dərs tapşırığı məcburidən könüllüyə keçir (bonus və tamamlanma təsirlənir), tövsiyə: köhnə məcburilik saxlanılsın.
- 609 yeni təsvir.

## 16. Ən yaxşı pilot dərslər (`PILOT_VE_TEST_PLANI.md`)
1. Bölmə 1, Dərs 4: 9 tapşırıq, 5 ekran, 0 yeni səs.
2. Bölmə 6-dan 4 tapşırıq: u6d2_c07 (Soruş və et), u6d4_c08 (Danış), u6d5_c08 (Dinlə və et · Hazırla), u6d6_c06 (Yaz · Qaralamanı düzəlt).
Pilot proxysiz başlayır, 5–10 nəfərlik test planı və go/no-go şərtləri sənəddədir.

## 17. Sizin qərar verməli olduğunuz suallar
Tam siyahı: `ACIQ_SUALLAR_VE_QERARLAR.md`. Ən bloklayan 10:
1. **T1** Danışıq yoxlanacaqmı (proxy, tarif, büdcə)? Tövsiyə: pilot proxysiz.
2. **T2** Danışıq təkrara yazılı əkizlə girsinmi? Tövsiyə: bəli, Yaz ekranında.
3. **T3** Kanon: ziddiyyətli personaj faktları. Tövsiyə: "kanon = mövcud səsdə deyilən fakt".
4. **T4** Danışığa keçən tapşırığın məcburiliyi. Tövsiyə: köhnəsi qalsın.
5. **T5** Bacarıq balansı faktiki rəqəmlərlə qəbuldurmu?
6. **T6** 7 yeni səs: yazılsın və tətbiqə qoyulsunmu (~0.15 MB, AGENTS 16)?
7. **T7** Pilot sırası və proxysiz başlamaq.
8. **T8** Ekran payı qaydası (17 dərs sərt hesabda pozur).
9. **T9** U1 D1-də yalnız mikrofon və klaviatura olsunmu?
10. **T10** Kömək və nəticə: nə "Köməklə" sayılır?

Maketlərdən 2 sual: "Düz yer budur" (L1) və "Bir də dinlə" (S2) başlıqları kodda yoxdur — saxlanılsın, yoxsa "Bir daha baxaq" olsun? **Həll olundu (sahib qərarı 15 dekabr 2026):** ümumi başlıq qaydası kataloq §5-ə yazıldı. S2 "Bir də dinlə" qalır, L1 "Doğru yer buradır" + "Bu, məşqdir. Nəticən dəyişmir." oldu. R1-D-də nəticə paneli xəritəni örtür (açıq qalır).

## 18. Əvvəlki qərarlardan dəyişməli olanlar
- Mini dialoq hədəfi 24–32 idi, xəritədə 23 (pool ilə 29) alındı. Hədəf endirilsin və ya bəzi Danış tapşırıqları Mini dialoqa çevrilsin.
- Rejim başına ≤10% qaydası 3 rejimdə pozulur.
- "Ekran dərsin ≤30%-i" qaydası hissə cədvəli ilə uyuşmur (yuvarlaqlaşdırma lazımdır).
- Bacarıq hədəfi U1 üçün danışığa doğru dəyişməlidir (məs. 31/23/18/17).
- Yazılı əkiz: mexanika sənədi "eyni ekran" deyir, xəritə Yaz ekranını işlədir — T2 qərarından sonra mexanika yenilənməlidir.
- Danışığa keçən tapşırıqlarda məcburilik qaydası (T4).

## 19. Tam yoxlanmamış və qeyri-müəyyən məqamlar
- Heç bir ekran və maket telefonda açılmayıb. Maketlər yalnız brauzerdə 360×640-da ölçülüb.
- Dəqiqələr təxmindir, U1 D4 pilotunda ölçülməlidir.
- Proxy, Azure və sürət dəyişməsi Expo Go-da yoxlanmayıb.
- Microsoft sənəd saytı bu mühitdə açılmadı; Azure tələffüz məlumatı və qiyməti (~1 $/saat) təsdiqlənməyib.
- Fakt hovuzu kiçikdir (strangerF-də yer üçün 6 fərqli fakt).
- Kanon ziddiyyətləri (PERSONAJ K1–K19) qərar gözləyir.

## 20. Vizual ekran maketləri
6 ekran, 80 kadr, hamısı 360×640, sürüşdürmə yoxdur. Rəng, düymə, başlıq və sürət düyməsi kodla tutuşdurulub (tısbağa ikonu kodda işlənmir, çıxarıldı). Fayllar: `docs/ekran-v2/is/maketler/` (HTML, generatorlar, kontakt vərəqləri). Baxış: https://claude.ai/artifact/3F6Z24cgJQ3cgmcnDtcMdR

---

## A / B / C müqayisəsi

| | A — minimum dəyişiklik | B — optimal balans | C — uzunmüddətli ən güclü |
|---|---|---|---|
| Nə | Köhnə ekranlar qalır. Cavab sızmaları, "Özünü dinlə", yazılı təkrar və kanon düzəlir. | 6 ekran, 33 rejim, 2 mühərrik, override xəritəsi, versiya pilləkəni, sirr variantları, pool çevrilməsi, M1, P1. | B + Azure tələffüz ölçməsi, dərin dialoq ağacları, personajın öyrənəni xatırlaması, ssenarili zəng. |
| Üstünlük | Az kod, az risk. | Seçim formatı demək olar yox olur; dinləmə 110 → 153; 7 yeni səs; bal, XP, intervallar dəyişmir. | Ən fərqləndirici; real tələffüz sübutu. |
| Çatışmazlıq | Pool oxu olaraq qalır, Duolingo formatı qalır. | ~27–45 iş günü (təxmin); 609 təsvir; proxysiz danışıq yoxlanmır. | Yüzlərlə yeni səs, ödənişli server; "əlavə pul yoxdur" şərti ilə toqquşur. |
| İcra | Yüksək | Orta-yüksək (bölmə-bölmə, bayraqla geri qaytarma) | Aşağı |

**Seçimim: B.** Səbəb: xəritə göstərdi ki, B cəmi 7 yeni səslə mümkündür. Dinləmə 39% artır, pool-da oxu 80%-dən 12%-ə düşür, ardıcıl eyni növ 46 cütdən 0-a düşür. Sabit qərarlara (bal, XP, halqa, intervallar) toxunmur. C-nin hissələri yalnız pilotda ölçülən ehtiyaca görə əlavə olunsun. Şərt: dərs ekranı bulud tanımasına qoşulmalıdır (T1).

## İşdə istifadə olunan agentlər
Hamısı Opus: kataloq dizaynerləri və hakimlər (əvvəlki mərhələ), 60 xəritə hissəsi üçün xəritə agentləri, 6 bölmə yoxlayıcısı, maket agentləri, 11 sənəd agenti, 5 düzəliş agenti, 1 kataloq rəyçisi (3 dövrə), 1 sənəd rəyçisi (2 dövrə, sonda 11 sənəd təmiz). Maketləri koda qarşı əsas sessiya özü yoxladı.
