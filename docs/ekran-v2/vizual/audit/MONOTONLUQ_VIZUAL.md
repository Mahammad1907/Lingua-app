# Vizual monotonluq auditi (640 əsas tapşırıq + pool/review)

Tarix: 17 dekabr 2026. Kod (`src/`, `assets/`, `scripts/`) dəyişməyib. Rəqəmlər `tools/analyze.py` skriptindən gəlir (`tools/stats.json`). Yenidən qurmaq: `python3 tools/build_map.py && python3 tools/build_pool.py && python3 tools/analyze.py && python3 tools/gen_monotonluq_md.py && python3 tools/gen_ders_md.py`.

**Qayda:** hər bölmədə iki ayrı blok var. **ÖLÇÜLƏN** = faylların özündən sayılıb (B_vizual_teq.csv, xəritə mətni, pool/review xəritəsi). **TƏKLİF** = mənim fikrimdir, təsdiq gözləyir. Əgər bir rəqəm "qayda ilə hesablanıb" yazılıbsa, qaydanı mən seçmişəm, rəqəm isə fayllardan çıxır.

**Yoxlama dərəcəsi.** Heç bir ekran telefonda və ya emulyatorda açılmayıb. Bütün nəticələr CSV mətnlərinə və fayl adlarına əsaslanır. Şəkillərin özünə (piksellərə) baxılmayıb. Kamera planı və fiqur düzülüşü xəritədə yoxdur; onlar bu auditdə qayda ilə çıxarılıb (aşağıda §9).

---

## 0. Qısa nəticə (ölçülən)

- Əsas tapşırıq 640, dərs günü 85 (xəritədəki "Hissə" sütunu). Pool 159 (+31 yazılı əkiz), review 555 (+176 yazılı əkiz) = 921 sətir.
- Səhnə / yüngül / şəkilsiz: **220 / 366 / 54** (`B_vizual_teq.csv`-nin özü). `B_vizual_xulase.md` hələ **224 / 362 / 54** yazır; CSV isə C-nin 4 təklifi və sahibin 15 dek qərarı ilə yenilənib. YEKUN_TAPSIRIQ_2 təsdiq olunsa **217 / 369 / 54** olacaq. Fayllar 220/366/54-ü dəstəkləyir, 217/369/54 hələ tətbiq olunmayıb.
- Səhnə tapşırığının **57**-də (26%) B-də fon yoxdur (`bg` boş). Yəni səhnədir, amma hansı fon olduğu qərarlaşdırılmayıb. Ən çox U4-də: 28.
- Fonu olan 163 səhnənin 105-i yalnız 4 hazır fonda (kafe masası, kurs səhəri, ziyafət otağı, mətbəx masası) + 3 kodla çəkilən (otaq, rəf, xəritə) qurulur. Qalanı yeni şəkil gözləyir.
- Eyni fonlu yan-yana səhnə cütü (bir dərs daxilində): **52**. Eyni dominant fonlu ardıcıl dərs zənciri ≥3: **3**. Eyni fiqur dəstli yan-yana səhnə cütü: **7**.
- Pool/review: səhnə tapşırığı olan və yer/adam dəyişməyən "yüksək əzbər riski" olan sətir: review **26**, pool **17**.

---

## 1. 224 / 362 / 54 yenidən sayılması (ölçülən)

| Mənbə | səhnə | yüngül | şəkilsiz | qeyd |
|---|---|---|---|---|
| B_vizual_xulase.md mətni | 224 | 362 | 54 | köhnə xülasə (15 dek ilkin) |
| B_vizual_teq.csv (indi) | 220 | 366 | 54 | skriptin saydığı; 4 teq artıq dəyişib |
| YEKUN_TAPSIRIQ_2 / C (təklif) | 217 | 369 | 54 | C-nin 4 + §3-ün 4 teqi (d5_c11 ortaq), hamısı tətbiq olunsa |


7 namizəd tapşırığın CSV-dəki teqi: `u2d1a_c10`=sahne, `u4d1_c13`=sahne, `u6d1_c02`=sahne, `d5_c11`=yungul, `u5d3_c24`=yungul, `u5d6_c10`=yungul, `u6d2_c05`=yungul.

Nəticə: 4 teq (`d5_c11`, `u5d3_c24`, `u5d6_c10`, `u6d2_c05`) artıq yüngüldür. C-nin qalan 3-ü (`u2d1a_c10`, `u4d1_c13`, `u6d1_c02`) hələ səhnədir; onlar da keçsə bölgü **217 / 369 / 54** olar. Xülasə faylındakı 224/362 rəqəmi yenilənməlidir (təklif).

| Bölmə | səhnə | yüngül | şəkilsiz |
|---|---|---|---|
| U1 | 29 | 60 | 0 |
| U2 | 25 | 73 | 29 |
| U3 | 32 | 77 | 18 |
| U4 | 42 | 66 | 2 |
| U5 | 60 | 45 | 3 |
| U6 | 32 | 45 | 2 |


---

## 2. Fonların işlənmə sayı (ölçülən, B-nin `bg` sütunu)

| Fon | tapşırıq | neçə dərsdə | vəziyyət |
|---|---|---|---|
| bg_cafe_table | 21 | 14 | hazır art var |
| kod:DrawnScene_room | 19 | 7 | kodla çəkilir |
| bg_party_room | 15 | 9 | hazır art var |
| bg_course_morning | 15 | 10 | hazır art var |
| bg_kitchen_table | 12 | 7 | hazır art var |
| kod:DrawnScene_shelf | 11 | 5 | kodla çəkilir |
| kod:CountryMap | 10 | 8 | kodla çəkilir |
| new:bg_gym | 8 | 5 | YENİ (yoxdur) |
| new:bg_cafe_counter | 8 | 4 | YENİ (yoxdur) |
| new:bg_language_club | 6 | 5 | YENİ (yoxdur) |
| new:bg_home_door | 6 | 4 | YENİ (yoxdur) |
| new:bg_train | 5 | 5 | YENİ (yoxdur) |
| new:map_club_wall | 5 | 5 | YENİ (yoxdur) |
| new:bg_street | 3 | 3 | YENİ (yoxdur) |
| new:bg_hotel | 3 | 2 | YENİ (yoxdur) |
| new:bg_airport | 3 | 3 | YENİ (yoxdur) |
| new:bg_market | 3 | 2 | YENİ (yoxdur) |
| new:bg_office | 2 | 2 | YENİ (yoxdur) |
| new:bg_bus_stop | 2 | 1 | YENİ (yoxdur) |
| new:bg_hostel_reception | 2 | 2 | YENİ (yoxdur) |
| kod:DrawnScene_table | 2 | 2 | kodla çəkilir |
| new:map_city | 2 | 1 | YENİ (yoxdur) |


- Ən çox işlənən 5 fon: bg_cafe_table (21), kod:DrawnScene_room (19), bg_party_room (15), bg_course_morning (15), bg_kitchen_table (12).
- `kod:DrawnScene_room` 19 tapşırıqdadır (hamısı U5). Bir otaq çəkilişi 7 dərsdə təkrarlanır.
- B-nin `bg` sütunundan başqa, xəritə mətnindən sayılan yer (yalnız mətn sözlərinə görə; qayda `common.py:place_of`): kurs/sinif 81, çat/mesaj (rəqəmsal) 71, kafe 67, göstərilmir 49, ziyafət/ad günü 49, ev/mətbəx 45, dil klubu 42, hostel 35, masa/qapı 22, otaq/rəf/dolab 22, otel/resepsiya 18, ofis 17. Yeri mətndən anlaşılmayan: **49** tapşırıq.
- Fon-mətn uyğunsuzluğu (B fon seçib, amma mətn başqa yerdir): **9** tapşırıq: `u3d5b_c03`, `u3d7_c17`, `u3d8_c03`, `u5d2_c04`, `u5d2_c05`, `u5d2_c08`, `u5d6_c04`, `u6d5_c07`, `u6d6_c09`. Çoxu "masa/qapı" sözüdür, yəni qəti səhv deyil, yoxlanmalıdır.

---

## 3. Ardıcıl dərslərdə eyni əsas səhnə (ölçülən)

Dərsin "əsas yeri" = xəritə mətnində ən çox keçən fiziki yer. "Əsas fon" = B-də ən çox keçən fon (yalnız səhnələr).

**Eyni əsas yer ardıcıl dərslərdə (≥2):**

| Yer | dərslər | uzunluq |
|---|---|---|
| kurs/sinif | U2.d2 → U2.d3b | 4 |
| otel/resepsiya | U2.d4 → U2.d4_2 | 2 |
| kurs/sinif | U2.d5 → U2.d5_2 | 2 |
| ofis | U2.d6 → U2.d6_2 | 2 |
| idman zalı | U2.d7a_2 → U2.d7b | 2 |
| dil klubu | U3.d1 → U3.d1_2 | 2 |
| hostel | U3.d3a → U3.d4_2 | 5 |
| dil klubu | U3.d7 → U3.d7_2 | 2 |
| kurs/sinif | U4.d2a → U4.d2a_2 | 2 |
| ziyafət/ad günü | U4.d6 → U4.d6_2 | 2 |
| ev/mətbəx | U4.exam → U5.d1 | 2 |
| masa/qapı | U5.d1_2 → U5.d2 | 2 |
| kafe | U5.d5 → U5.d5_2 | 2 |
| kafe | U5.d8 → U5.exam | 2 |
| ev/mətbəx | U6.d6 → U6.d7 | 2 |
| kafe | U6.d8 → U6.exam | 2 |


Eşik tablosu (nə qədər dərs çıxır): ≥2 → 16 zəncir, ≥3 → 2, ≥4 → 2, ≥5 → 1.

**Eyni əsas fon ardıcıl dərslərdə (≥2):**

| Fon | dərslər | uzunluq |
|---|---|---|
| bg_party_room | U1.d2 → U1.d4 | 3 |
| bg_course_morning | U2.d2 → U2.d2_2 | 2 |
| new:bg_airport | U2.d3a → U2.d3b | 2 |
| new:bg_gym | U2.d7a → U2.d7b | 3 |
| new:map_club_wall | U3.d1 → U3.d1_2 | 2 |
| kod:CountryMap | U3.d2a_2 → U3.d2b | 2 |
| new:bg_language_club | U3.d3a_2 → U3.d3b | 2 |
| kod:CountryMap | U3.d4 → U3.d4_2 | 2 |
| new:map_club_wall | U3.d6 → U3.d6_2 | 2 |
| kod:CountryMap | U3.d8 → U3.exam | 2 |
| new:bg_home_door | U4.d1 → U4.d1_2 | 2 |
| bg_kitchen_table | U4.d3 → U4.d3_2 | 2 |
| bg_party_room | U4.d6 → U4.d6_2 | 2 |
| kod:DrawnScene_room | U5.d3 → U5.d4_2 | 4 |
| kod:DrawnScene_shelf | U5.d5 → U5.d5_2 | 2 |
| bg_kitchen_table | U6.d1 → U6.d2 | 2 |
| new:bg_cafe_counter | U6.d8 → U6.exam | 2 |


Eşik tablosu: ≥2 → 17 zəncir, ≥3 → 3, ≥4 → 1.

Ən ağır: **U5.d3 → U5.d4_2** (4 dərs ardıcıl `kod:DrawnScene_room`), **U3.d3a → U3.d4_2** (5 dərs ardıcıl hostel əsas yerdir), **U2.d7a → U2.d7b** (3 dərs idman zalı), **U1.d2 → U1.d4** (3 dərs ziyafət otağı fonu).

**Qonşu dərslərdə ortaq fon:** 31 qonşu dərs cütündə ən azı bir fon ortaqdır (tam siyahı `tools/stats.json` → `bg_shared_adjacent`).


---

## 4. Dərs daxilində həddindən artıq işlənən fon (ölçülən)

| Dərs | fon | neçə səhnədə | dərsin səhnə sayı |
|---|---|---|---|
| U1.d5 | bg_cafe_table | 3 | 5 |
| U1.d8 | bg_party_room | 3 | 3 |
| U2.d7a_2 | new:bg_gym | 3 | 3 |
| U4.d1_2 | new:bg_home_door | 3 | 4 |
| U4.d6 | bg_party_room | 3 | 3 |
| U5.d2 | bg_cafe_table | 4 | 4 |
| U5.d3 | kod:DrawnScene_room | 5 | 5 |
| U5.d3_2 | kod:DrawnScene_room | 4 | 4 |
| U5.d4 | kod:DrawnScene_room | 3 | 4 |
| U5.d5 | kod:DrawnScene_shelf | 4 | 5 |
| U5.d5_2 | kod:DrawnScene_shelf | 3 | 4 |
| U5.d6 | bg_course_morning | 4 | 5 |
| U5.exam | kod:DrawnScene_room | 3 | 5 |
| U6.d1 | bg_kitchen_table | 3 | 4 |
| U6.d2 | bg_kitchen_table | 3 | 3 |
| U6.d8 | new:bg_cafe_counter | 3 | 3 |


Eşik tablosu (bir dərsdə eyni fon ≥N səhnədə): N=2 → 32 dərs, N=3 → 16, N=4 → 5, N=5 → 1.

Yan-yana (bir dərsdə ardıcıl səhnələr) eyni fon: **52 cüt**. Ən çox: U5.d2 (kafe masası 4/4, ardıcıl), U5.d3 (otaq 5/5), U5.d3_2 (4/4), U5.d5 (rəf 4/5).


---

## 5. Eyni fiqur düzülüşü və eyni üzlər (ölçülən)

Xəritədə fiqurun yeri (sol/sağ, ön/arxa) yoxdur, yalnız hansı fiqurlar (B `figures`). Ona görə "düzülüş" = fiqur dəsti sayılıb.

- Fiquru olan tapşırıq: 484 / 640.
- Üz üzrə tapşırıq sayı: glasses 130 (51 dərsdə), ilora 126 (49 dərsdə), tessa 113 (49 dərsdə), bun 99 (45 dərsdə), lamir 96 (48 dərsdə), cafeman 64 (40 dərsdə), curly 24 (19 dərsdə), pose 18 (12 dərsdə), grandma 6 (2 dərsdə), grandpa 1 (1 dərsdə), child 1 (1 dərsdə).
- Yad qadın üzləri (`glasses`, `bun`) birlikdə **215** tapşırıqda; bunlar B-nin qaydası ("yad qadın = glasses və ya bun") ilə gəlir. U3-də tapşırıqların 127-dən glasses 38, bun 33 tapşırıqda var (üz sayı, üst-üstə düşə bilər).
- Səhnədə fiqur sayı: 0 fiqur: 17, 1 fiqur: 92, 2 fiqur: 57, 3 fiqur: 41, 4 fiqur: 13.
- Ən çox təkrarlanan fiqur dəsti (səhnələrdə): `glasses_talk` ×25, `bun_talk` ×19, `ilora_talk|tessa_talk` ×10, `tessa_talk` ×8, `tessa_listen` ×8, `ilora_talk` ×6.
- Yan-yana səhnədə eyni fiqur dəsti: `u2d1b_c05`→`u2d1b_c03` (U2.d1b), `u2d3a_c08`→`u2d3a_c12` (U2.d3a), `u3x_c06`→`u3x_c08` (U3.exam), `u5d1_c06`→`u5d1_c09` (U5.d1), `u5d1_c25`→`u5d1_c29` (U5.d1_2), `u5d2_c04`→`u5d2_c05` (U5.d2), `u6x_c06`→`u6x_c10` (U6.exam).
- Ardıcıl ≥3 tapşırıqda eyni avatar/poza: U2.d3a: `u2d3a_c08`...`u2d3a_c12` (glasses_talk, 3), U2.d4_2: `u2d4_c12`...`u2d4_c15` (bun_talk, 3), U3.d2a: `u3d2a_c03`...`u3d2a_c07` (bun_talk, 3), U3.d2b: `u3d2b_c07`...`u3d2b_c09` (bun_talk, 3), U3.d6: `u3d6_c03`...`u3d6_c15` (bun_talk, 3), U3.d7_2: `u3d7_c15`...`u3d7_c16` (glasses_talk, 3), U4.d2a_2: `u4d2b_c03`...`u4d2b_c07` (bun_talk, 3), U4.d6_2: `u4d6_c10`...`u4d6_c11` (bun_talk, 3).
- Dərs-ardıcıl ilk tapşırıqda eyni üz: 17 cüt (məs. U3.d1→U3.d1_2 `glasses_talk`, U4.d2a→U4.d2a_2→U4.d2b `bun_talk`).

**Tessa U1–U3-də (kanon pozuntusu; ölçülən):** B-nin `figures` sütununda U1–U3-də Tessa üzü olan **17** tapşırıq: `d2_c05`, `d3_c08`, `d5_c07`, `d5_c08`, `d6_c02`, `d8_c03`, `d8_c04`, `d8_c05`, `u1x_c11`, `u2d1b_c11`, `u2d1b_c12`, `u2d3a_c04`, `u2d3c_c07`, `u2d4_c16`, `u2d6_c07`, `u2d7a_c09`, `u2d7a_c15`. Xəritə mətnində "Tessa" adı olan: `d8_c04`, `u2d1b_c11`, `u2d1b_c12`, `u2d6_c07`, `u2d7a_c09`, `u2d7a_c15`. Kanon: Tessa Bölmə 4-dən (`characters.ts`, `PERSONAJ_YADDASI`, B_personaj_ve_imtahan.md). Təklif: bu tapşırıqlarda üz `tessa_*` əvəzinə yad qadın/İlora olsun.


---

## 6. Kamera planı (qayda ilə hesablanıb: "təklif" qaydası, ölçülən paylanma)

Qayda (`common.py:camera`): şəkilsiz = yoxdur; yüngül W1 / səsli mesaj = çat, qalan yüngül = yaxın (avatar yaxın planı); səhnə: ≥3 fiqur, ziyafət otağı, xəritə = geniş; rəf/masa və ya yalnız əşya = yaxın; 1–2 fiqur = orta.

Paylanma: çat 159, yaxın 235, orta 112, geniş 80, yoxdur 54.

Eyni kamera 4+ tapşırıq ardıcıl (bir dərsdə):

| Dərs | plan | ilk | son | uzunluq |
|---|---|---|---|---|
| U1.d4 | yaxın | d4_c10 | d4_c11 | 4 |
| U4.d7_2 | yaxın | u4d7_c09 | u4d7_c13 | 4 |
| U4.d8 | yaxın | u4d8_c04 | u4d8_c08 | 5 |
| U4.d8 | yaxın | u4d8_c10 | u4d8_c14 | 5 |
| U5.d2 | orta | u5d2_c03 | u5d2_c08 | 4 |
| U5.d3 | orta | u5d3_c04 | u5d3_c09 | 4 |
| U6.d5 | orta | u6d5_c05 | u6d5_c09 | 4 |


Eşik: ≥4 → 7, ≥5 → 2, ≥6 → 0. Qeyd: bu hesab qayda ilə çıxarılıb; real kamera planı hələ heç yerdə yazılmayıb.


---

## 7. Dərsin açılışı (ölçülən)

- 85 dərsin ilk tapşırığı: yungul 37, sahne 44, sekilsiz 4 (teqə görə); ekranlara görə: W1 7, S1 20, R1 13, L1 41, S3 2, S2 2. Yəni dərslərin **41**-i L1 ("Dinlə və et") ilə başlayır.
- Dərsin ilk səhnəsinin tapşırıq sırası: 1-ci: 44, 2-ci: 9, 3-ci: 7, 4-ci: 5, 5-ci: 4, 6-ci: 3, 7-ci: 1, 9-ci: 1; heç səhnəsi olmayan dərs: 11 (U2.d4, U2.d5, U2.d6, U2.d6_2, U2.d8, U3.d2a, U3.d5b_2, U3.d7, U4.d5_2, U4.d7_2, U6.d7).
- İlk səhnənin fonu əvvəlki dərsin ilk səhnəsi ilə eynidir: **16 cüt** (məs. U1.d2→d3→d4 ziyafət otağı, U5.d3→d3_2→d4→d4_2 otaq).
- İlk tapşırıqda eyni üz (əvvəlki dərslə): 17 cüt.

---

## 8. Pool və review: şəkil ana tapşırıqla eynidirmi? (ölçülən + qayda)

Say (xəritədən): pool 159, pool yazılı əkiz 31, review 555, review yazılı əkiz 176.

Qayda: ana tapşırıq səhnədirsə və yer/adam dəyişmirsə = **yüksək** (şəkil və cavab yeri eyni qala bilər); yalnız adam = orta; yer dəyişirsə = aşağı; yazılı əkiz = çat görünüşü, aşağı. Toxunma rejimində (L1.tap, R1.hara, R1.kime, L1.kime) yer dəyişmirsə orta-dan aşağı düşmür. Pool-un ana tapşırığı xəritədə yazılmayıb; mən eyni dərs + eyni rejim + mətn oxşarlığı ilə uyğunlaşdırdım (**təklif**): eyni dərs + eyni ekran: 61, eyni dərs + eyni rejim: 90, eyni dərs (rejim uyğun gəlmədi): 8.

| Növ | cəmi | yox | aşağı | orta | yüksək |
|---|---|---|---|---|---|
| pool | 159 | 7 | 101 | 34 | 17 |
| pool yazılı əkiz | 31 | 0 | 31 | 0 | 0 |
| review | 555 | 47 | 393 | 89 | 26 |
| review yazılı əkiz | 176 | 0 | 176 | 0 | 0 |


- Xəritə mətnindən ölçülən yer dəyişikliyi: pool: bəli 87 / xeyr 72; pool yazılı əkiz: bəli 13 / xeyr 18; review: bəli 392 / xeyr 163; review yazılı əkiz: bəli 61 / xeyr 115.
- Review variantı **olmayan** əsas tapşırıq: **85** (hamısı imtahan tapşırığı: `u?x_*`). Onların teqi: sahne 30, yungul 48, sekilsiz 7. İmtahan tapşırığı review-a getmir, ona görə burada təkrar riski yoxdur.
- Səhnə ana tapşırığı olan və hər şey eyni (yüksək risk) review: `d8_c06`, `u2d1a_c03`, `u2d1b_c05`, `u2d1b_c03`, `u2d5_c13`, `u2d7a_c17`, `u3d3a_c07`, `u3d5a_c12`, `u3d8_c08`, `u4d3_c14`, `u4d3_c16`, `u4d6_c17`, `u4d7_c07`, `u4d8_c06`, `u4d8_c13`, `u5d2_c03`, `u5d5_c09`, `u5d5_c22`, `u5d5_c25`, `u5d6_c09`, `u5d7_c06`, `u5d7_c10`, `u5d8_c03`, `u5d8_c12`, `u6d2_c07`, `u6d4_c06`.
- Yüksək risk pool: `b3_d1_p3`, `b3_d2_p1`, `b3_d6_p2`, `u4d2a_c17`, `b4_d2_p1`, `b4_d2_p2`, `b4_d6_p1`, `b4_d8_p2`, `b5_d3_p3`, `b5_d3_p4`, `b5_d4_p2`, `b5_d4_p3`, `b5_d4_p4`, `b5_d6_p3`, `b6_d1_p3`, `b6_d4_p3`, `b6_d6_p3`.
- Qeyd: review variantının "Dəyişən:" mətni `Yer` yazanda belə, indiki kodda fonun həqiqətən dəyişib-dəyişmədiyi **yoxlanmayıb** (kod oxunmayıb).

---

## 9. Xəritədə çatışmayan və ziddiyyətli məlumat (ölçülən)

- Səhnə, amma fon yoxdur: **57** tapşırıq (bölmələr üzrə: U1 3, U2 4, U3 3, U4 28, U5 11, U6 8). Dərsdə heç bir fonlu səhnə olmayan dərslər: U4.d2a, U4.d2b, U4.d4, U4.d4_2, U4.d5, U4.d7, U4.d8.
- Səhnə, amma fiqur yoxdur: **17** (xəritə/otaq/rəf səhnələri ola bilər).
- Yeri mətndən tanınmayan tapşırıq: 49.
- Yeni şəkil/fon gözləyən tapşırıq (B-nin `new:`): **279** / 640. Ən çox tələb olunanlar: family_photos ×81, name_badge ×24, cake ×22, pen ×20, book ×17, passport ×14, job_items ×13, pose_hold_item ×12, fruit_set ×10, plate ×10, locker_wall ×9, bg_gym ×8, bg_cafe_counter ×8, sandwich ×8.
- B-də olub diskdə olmayan hazır fayl: yoxdur (hamısı tapıldı).
- Kamera planı, fiqur yeri (sol/sağ), işıq, gün vaxtı xəritədə **yazılmayıb**. Burada yalnız qayda ilə çıxarılan təklif var.
- B-nin səhnə tapşırığı üçün seçdiyi fon, review variantının "yer: kafe → sinif" kimi dəyişikliyini nəzərə almır (məs. `d1_c07a`: B `bg_cafe_table`; xəritədə review "sinif"). Təkrar versiyası ayrıca fon istəyir.
- ZİDDİYYƏT: `B_vizual_xulase.md` 224/362/54, CSV 220/366/54, YEKUN_TAPSIRIQ_2 217/369/54 (§1).
- ZİDDİYYƏT: B-nin `figures` U1–U3-də Tessa üzü işlədir, kanon "Tessa Bölmə 4-dən" (§5).

---

## 10. Ən ağır 10 tapıntı (ölçülən)

1. **U5.d3, d3_2, d4, d4_2 (+ U5.exam)**: Eyni `DrawnScene_room` otağı 4 ardıcıl dərsdə dominantdır; U5.d3-də 5/5 səhnə eyni otaq, eyni orta kamera (`u5d3_c04`...`c09`). U5 daxilində otaq 19 tapşırıqdır.
2. **U3.d3a → U3.d4_2 (+ d2a, d5b)**: Hostel 5 ardıcıl dərsin əsas yeridir; U3-də hostel 35 tapşırıq. Əvvəlki audit də eyni zolağı tapmışdı (U3D2–D5).
3. **U4 (28/42 səhnə)**: U4 səhnələrinin 28-i fonsuzdur; vizual kimliyi yalnız `new:family_photos` (81 tapşırıq) daşıyır. 7 U4 dərsində fonlu səhnə heç yoxdur.
4. **U1.d2, d3, d4 (+ d8)**: Ziyafət otağı (`bg_party_room`) 3 ardıcıl dərsin ilk səhnəsidir və d8-də yenə gəlir; U1-də "kurs/ziyafət" cütü bütün bölməni yeknəsəq edir.
5. **U2.d7a, d7a_2, d7b**: İdman zalı 3 ardıcıl dərsdə (13 tapşırıq); `bg_gym` hələ çəkilməyib, 8 tapşırıq onu gözləyir.
6. **U5.d2**: Kafe masası fonu 4 səhnənin 4-ündədir, yan-yana, eyni orta kamera; 3-ündə mətn "masa/qapı" deyir (fon-mətn uyğunsuzluğu).
7. **Hamısı (üzlər)**: `glasses` 130, `bun` 99, `cafeman` 64 tapşırıq. Yad qadın üzü (glasses+bun) 215 tapşırıq; U3-də 71 tapşırıq iki üzlə.
8. **Pool/review**: 26 review + 17 pool sətrində səhnə ana tapşırıq, yer və adam eyni (şəkil və cavab yeri eyni qala bilər).
9. **Dərs açılışları**: Dərslərin 41-i L1 ilə başlayır; 16 qonşu dərs cütündə ilk səhnənin fonu eynidir.
10. **U1–U3 Tessa**: Kanona zidd: 17 tapşırıqda Tessa üzü (U1–U3).

---

## 11. TƏKLİF: gələcək "yalnız hesabat" yoxlaması üçün eşiklər

Eşikləri faktiki paylanmaya görə seçdim (§3–§8). Məqsəd: hər eşikdə bugünkü xəta sayı az olsun (5–20), ki, hesabat oxunsun. Yoxlama **report-only** olsun (qırmızı etməsin). Hekayə davamı (`cont`) olan dərs cütləri qaydadan kənarda saxlanmalıdır (məs. U2.d4/d4_2 otel).

| Yoxlama | Təklif olunan eşik | Bugünkü say | Alternativ eşik: say |
|---|---|---|---|
| Eyni əsas fon ardıcıl dərslərdə | ≥3 dərs | 3 | ≥2: 17; ≥4: 1 |
| Eyni əsas yer ardıcıl dərslərdə (mətn) | ≥4 dərs | 2 | ≥2: 16; ≥3: 2 |
| Bir dərsdə eyni fon ≥N səhnə | N=4 | 5 | N=3: 16; N=5: 1 |
| Dərs daxilində yan-yana eyni fon | ≥2 ardıcıl cüt (3 səhnə) | 17 | tək cüt (dərs sayı): 30 |
| Eyni kamera 4+ ardıcıl | ≥5 (qayda ilə) | 2 | ≥4: 7 |
| Yan-yana səhnədə eyni fiqur dəsti | ≥1 | 7 | — |
| Eyni avatar ≥3 ardıcıl tapşırıq | ≥3 | 8 | — |
| Qonşu dərslərin ilk səhnəsi eyni fon | ≥1 (cont istisnadır) | 16 | cont cütləri çıxarılsa az olar |
| Fonsuz səhnə | 0 (qərar lazım) | 57 | — |
| Səhnə ana tapşırıq + review: yer, adam eyni | 0 | 26 | pool: 17 |
| Tessa üzü U1–U3-də | 0 | 17 | — |
| Bir üzün (yad qadın) dərslərin payı | >50% dərslərdə | 51 / 85 dərsdə glasses | — |


Diqqət: "ardıcıl dərs" sırası xəritənin dərs sırasıdır. Pilot sıra dəyişsə, yoxlama sırasını `A_sira_xeritesi.json`-dan almaq lazımdır (bu auditdə yoxlanmayıb).


---

## 12. TƏKLİF: modul səhnə sistemi (yüzlərlə yeni şəkilə ehtiyac qalmasın)

Məqsəd: bir fonu 4 kəsik × 3 işıq × 3 yer sxemi kimi istifadə etmək. Bu auditdə CSV-də hər səhnə üçün "fon variantı" sütunu təklif olundu (kəsik, fiqur tərəfi, işıq).
- **Qat 1 fon** (22 fon id, 9-u hazırdır/kodla, 6-sı hd2-də qaralamadır): +kəsik (tam / sol / sağ / yuxarı) = fon başına 4 baxış.
- **Qat 2 işıq tonu** (səhər soyuq-mavi, gün neytral, axşam isti, gecə): rəng örtüyü, yeni şəkil lazım deyil. Dərsin işığı `lesson_concepts.py`-də yazılıb (85 dərsdə 16 fərqli işıq adı).
- **Qat 3 fiqur yeri**: fiqurlar kəsilmiş ayrıca hissələrdir (`cut/*.webp`), sol/sağ/ön yerləşdirmə.
- **Qat 4 əşya**: 20-Props lövhəsi və `cut/` əşyaları ayrı qatdır.
- Yoxlanmayıb: kiçik kəsiklərin keyfiyyəti (webp ölçüləri), 1.20 böyütmə hədd, real ekranda görünüş. Bunlar üçün ekran görüntüsü lazımdır; bu auditdə yoxdur.
- Əsas risk: modul sistem **eyni yerin** təkrarını gizlədir, amma ardıcıl dərslərdə eyni yer olarsa yenə də hiss olunacaq. Ona görə §11-dəki dərslərarası eşik qalmalıdır.
