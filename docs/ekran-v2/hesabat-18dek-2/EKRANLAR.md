# 6 V2 ekranın son görünüşləri — 18 Dek 2026

**Bunlar veb render şəkilləridir, telefon testi deyil.** Veb export + Playwright (Chromium), ölçü 390×844 (S2 üçün həm də 360×640), `deviceScaleFactor` 2. Telefonda (iOS/Android) heç nə yoxlanmayıb. Şəkillər rəng sayı 256-ya endirilmiş PNG-dir (hər biri 400 KB-dan az); ölçü azaldılmayıb.

**AGENTS qayda 24-ə görə heç bir ekran bitmiş sayılmır.** Hər ekranda aşağıda göstərilən müvəqqəti (kodla çəkilmiş) və ya aşağı həlli elementlər var; S2 `SCREENS_WAITING`-dən çıxarılmayıb.

Şəkillər: `docs/ekran-v2/hesabat-18dek-2/ekranlar/`. Mənbə siyahı: `docs/ekran-v2/vizual/MUVEQQETI_VIZUALLAR_18DEK.md` (nömrələr #…), `S2_YEKUN.md`.

## Çəkilişin şərtləri (nə təsdiq edilmir)
- Test kopyasında (repo dəyişməyib): S2 `SCREENS_WAITING`-dən çıxarılıb; "Sürətli təkrar" daşları söndürülüb; dərs S2 kartından başladılıb; təkrar variantı məcburi seçilib; S2-nin yüklənən şəkilləri (`coffee_*`, `milk_jug`, `sugar_bowl`) `images-remote/shared/`-dən birbaşa verilib. **Telefonda bu şəkillər GitHub-dan yüklənir; yüklənməsə, fincan/qab görünmür (tətbiqdə yoxlanmayıb).**
- Digər 5 ekran "Ekran yoxlaması" səhifəsi ilə kartın sual vəziyyətində dayandırılıb (kod olduğu kimi). Cavab/nəticə vəziyyətləri bu ekranlar üçün çəkilməyib (audit səhifəsindən əlçatan deyil).

## S1 — Danış
| Fayl | Kart |
|---|---|
| `S1_d4_c10_sual.png` | Bölmə 1 D4 d4_c10, İlora kurs zalında |
| `S1_u6d4_c08_sual.png` | Bölmə 6 D4 u6d4_c08, kafe işçisi (əsas) |
| `S1_u6d4_c08_tekrar_sual.png` | eyni kartın 2-ci variantı (ofis, həmkar) |

Son: yazı və düymələr, danışıq paneli, səs yazma, mətni göstər/yaz/kömək; İlora və ofisiant pozaları (467×700 HD, ≥3,3 px/pt); fonlar `bg_course_lounge`, `bg_cafe_counter`.

**MÜVƏQQƏTİ**
- **Masa** kodla çəkilib (#1, `TableFront`): L1, S1, S2 üçün ortaq; yeni şəkil `table_front_wood` lazımdır.
- **Ofis həmkarı (təkrar)**: şəkil yoxdur, kodla çəkilmiş boz silueta (#2, #11). Mövcud `p2_glasses_table.png` + `p3_office.png` ilə əvəz olunmalı, səs/ağız qatı lazımdır.
- **Yaxın üz / pozalar aşağı həllidir** (#3: 1,95 px/pt, hədəf 3).

## S2 — Soruş və hazırla (u6d2_c07)
| Fayl | Vəziyyət |
|---|---|
| `S2_u6d2_c07_sual.png` | süd variantı: sual (yaz/danış) |
| `S2_u6d2_c07_sud_tokulur.png` | süd tökülür |
| `S2_u6d2_c07_sud_tokuldu.png` | süd töküldü (qəhvənin rəngi açıldı) |
| `S2_u6d2_c07_bitdi.png` | Tessa "No, I don't. Oh, thanks!", "Davam et" |
| `S2_u6d2_c07_tekrar_sual.png` | təkrar (çay/şəkər): sual |
| `S2_u6d2_c07_tekrar_seker_tokulur.png` | şəkər qabı əyilib, dənələr düşür |
| `S2_u6d2_c07_tekrar_seker_tokuldu.png` | şəkər qatıldı; çayın rəngi tündləşməyib |
| `S2_u6d2_c07_tekrar_bitdi.png` | İlora cavabı, "Davam et" |
| `S2_u6d2_c07_sud_tokuldu_360x640.png`, `S2_u6d2_c07_tekrar_seker_tokuldu_360x640.png` | 360×640 |

Son: fincan, süd qabı, şəkər qabı `props_coffee.webp` kəsikləridir (təsdiqli illüstrasiya); süd axını, dənələr, təmas kölgəsi, hərəkət koddur (qaydaya uyğun dinamik effekt); şəkər çayın rəngini dəyişmir, süd qəhvəni açır.

**MÜVƏQQƏTİ (qayda 24-ə görə bitməyib)**
- **Tessanın masa pozası yoxdur**: yerində danışan üz (`talk/tessa/base`) masanın arxasındadır (#18). Son şəkil `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table_final.png` gözlənilir, sonra `build-ask-art.py` + `table_tessa` `ready: true`. Hazırda `table_tessa` `ready: false`-dur.
- **Masa kodla çəkilib** (#1, #20).
- **Şəkər dənələri kodla çəkilmiş kiçik kvadratlardır** (#15); `sugar_cube` şəkli sahibin qərarını gözləyir.
- **Üslub fərqi**: çay fincanı (`tea_cup`, konturlu) ilə şəkər qabı (yumşaq çini) yan-yanadır; `tea_cup_porcelain` istənə bilər.
- Fonlar (`bg_cafe_counter`, `bg_course_lounge`) sahibin təsdiqini gözləyir.
- Yazılacaq/təsdiq gözləyən səslər: S2_YEKUN §4 ("Do you like milk?", "Do you like sugar?").
- `SCREENS_WAITING` hələ `u6d2_c07`-dir: bu şəkillər tətbiqdə köhnə kartla görünür.

## S3 — Mini dialoq
`S3_d4_c12_sual.png` (d4_c12, kafe ofisianti, rol kartı, növbə 1/2).

Son: rol kartı, balon, ▶/1x, söhbət növbəsi, mikrofon paneli; fon `bg_cafe_counter`.

**MÜVƏQQƏTİ**: ofisiant pozası aşağı həllidir (#21: 700 px / 372 pt = 1,88 px/pt, hədəf 3); `table_cafeman` 700×1050 yenidən ixrac planlaşdırılıb, edilməyib. Qeyd: ofisiant fonda ekran hündürlüyünə yaxın böyüdülüb.

## L1 — Dinlə və et
`L1_d4_c05_sual.png` (d4_c05, "Hamıdan halını soruşdun… çayı ona ver").

Son: İlora/Lamir/Nora pozaları (467×700), çay fincanı və su stəkanı illüstrasiyaları, balon ▶ düymələri, "Hamısı", işıq və təmas kölgəsi.

**MÜVƏQQƏTİ**: **öyrənənin boşqabı** kodla çəkilmiş oval gradientdir (#26; `tray_plate` şəkli lazımdır); **masa** kodla (#1).

## R1 — Oxu və et
| Fayl | Kart |
|---|---|
| `R1_d4_c02_sual.png` | "Qeydləri qonaqlara ver" (lövhə, 3 qonaq) |
| `R1_d4_c07_sual.png` | "Cavabsız qalan sual" (kurs çatı) |

**MÜVƏQQƏTİ**
- **Lövhə** (qəhvəyi `View`), **qapı + qar**, **ad kartı**, **çəhrayı yapışqan kağız**, **pin** kodla çəkilib (#29–#33); pin və çəhrayı kağız mövcud şəkillərdən (`pushpin.webp`, `sticky_note.webp`) hazırlana bilər, lövhə/qapı/ad kartı üçün yeni şəkil lazımdır.
- **Qonaq portretləri və fon aşağı həllidir** (#28: ~2,3 px/pt, barmaqsız əllər; #34 ~2,1 px/pt).
- "Cavabsız qalan"da **masa və telefon çərçivəsi** kodla çəkilib (#36).

## W1 — Cavab yaz
`W1_d4_c09_sual.png` (d4_c09, Nora səsli mesajı, "Cavabını yaz").

Son: söhbət başlığı, səsli mesaj kartı, yazı sahəsi, ↑ göndər, kömək; söhbət lenti interfeys elementidir.

**MÜVƏQQƏTİ**: başlıqdakı Nora üzü aşağı həllidir (#40, ~2,1 px/pt). **Foto kartı (`PhotoCard`) hələ şəkilsizdir** ("Şəkil burada olacaq" yer tutucusu; 15 tapşırıq: u4d3_c05, u4d4_c05, u4d4_c17, u4d6_c11, u4d6_c14, u4d7_c07, u4x_c06, u5d1_c08, əsas + təkrar). Bu kart d4_c09 foto istifadə etmədiyi üçün şəkildə görünmür, amma W1 ekranı bu səbəbdən bitmiş deyil.

## Ümumi nəticə
Heç bir ekran bitmiş deyil (qayda 24): ortaq **masa** (S1, L1, S2), S2-də **Tessa pozası və şəkər dənələri**, S1-də **həmkar silueti**, L1-də **boşqab**, R1-də **lövhə/qapı/kart/kağız/telefon çərçivəsi**, W1-də **foto yer tutucusu** müvəqqətidir; S1, S3, R1, W1 başlıq portretləri aşağı həllidir. Yeni şəkil sorğuları (ChatGPT promptları, ölçü, fayl adı) `MUVEQQETI_VIZUALLAR_18DEK.md` §4-dədir.
