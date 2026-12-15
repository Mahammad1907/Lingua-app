# B. Hər tapşırığa vizual teq — xülasə

Tarix: 15 dekabr 2026. Fayl: `B_vizual_teq.csv` (640 sətir).
Bütün rəqəmlər skriptdən gəlir: `tools/b_summary.py`. Yoxlama: `tools/b_check.py`.

Bal, XP, bonus, bacarıq əmsalı, təkrar aralığı və irəliləmə məntiqinə toxunulmayıb.
Kod (`src/`) dəyişməyib. Yalnız bu iki fayl və `tools/` skriptləri yazılıb.

---

## 1. Qısa nəticə

- **sahne — 224 (35.0%)**. Şəkil vəziyyəti anlamağa kömək edir: kim danışır, harada, hansı əşya.
- **yungul — 362 (56.6%)**. Çat, səsli mesaj, zəng, bir tərəf-müqabil. Kiçik avatar və ya kiçik şəkil kifayətdir.
- **sekilsiz — 54 (8.4%)**. Diktə, forma, qaralama, yalnız mətn kartları.
- Hədəf 30–40% sahne idi. 35.0% alındı. Zorla şəkil qoyulmayıb.
- 586 şəkilli tapşırığın 505-i ən azı bir hazır art işlədir. 188-i **yalnız** hazır artla bağlanır.
- 288 tapşırığa yeni və ya planlı art lazımdır. Ən böyük qazanc: **ailə şəkilləri dəsti** (81 tapşırıq, U4).

---

## 2. Qaydalar (necə qərar verdik)

| teq | nə vaxt | ekranda nə olur |
|---|---|---|
| sahne | bir neçə adam, yer və əşya birlikdə; xəritə, albom, rəf, otaq, masa; adamı və ya əşyanı şəkildə seçmək | böyük şəkil (fon + fiqurlar + əşyalar) |
| yungul | çat, səsli mesaj, zəng, bir nəfərlə söhbət, rol kartı | kiçik avatar, ikon, kiçik şəkil; **fon yoxdur** |
| sekilsiz | diktə (rəqəm, hərf), forma, qaralamada səhv, yalnız mətn kartı | şəkil yoxdur |

Əlavə qaydalar:
- Fiqur səsə uyğundur. girl → İlora, boy → Lamir, friend → Tessa.
- Yad qadın (strangerF) → `glasses` və ya `bun`. Yad kişi (strangerM) → `cafeman` və ya `curly`.
- Yad qadın üçün üz növbələşir: d2, d4, d6, d8 dərslərində `bun`, qalanında `glasses`. "Qız", "gənc" sözü varsa `glasses` qalır. Məqsəd: hər yerdə eyni üz olmasın.
- Adı yiyəlik halında çəkilən personaj (Tessanın albomu, İloranın qapısı) ekrana çıxmır.
- yungul sətirdə fiqur yalnız səs sahibidir. Səs yoxdursa, çatdakı adam.
- `kod:` = artıq kodda çəkilir (CountryMap, DrawnScene, bayraqlar). `new:` = çəkilməlidir.

---

## 3. Bölmələr üzrə

| Bölmə | sahne | yungul | sekilsiz | cəmi | sahne % |
|---|---:|---:|---:|---:|---:|
| U1 | 30 | 59 | 0 | 89 | 33.7% |
| U2 | 25 | 73 | 29 | 127 | 19.7% |
| U3 | 32 | 77 | 18 | 127 | 25.2% |
| U4 | 42 | 66 | 2 | 110 | 38.2% |
| U5 | 62 | 43 | 3 | 108 | 57.4% |
| U6 | 33 | 44 | 2 | 79 | 41.8% |
| **cəmi** | 224 | 362 | 54 | 640 | 35.0% |

Niyə fərqlidir:
- U2 və U3-də diktə (nömrə, hərf, ad) və forma çoxdur. Ona görə sekilsiz çoxdur.
- U5 əşya və yer bölməsidir (otaq, rəf, "harada?"). Şəkil burada həqiqətən lazımdır.

---

## 4. Dərslər üzrə

Hər xanada: sahne / yungul / sekilsiz.

| Bölmə | d1 | d2 | d3 | d4 | d5 | d6 | d7 | d8 | exam |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| U1 | 1/9/0 | 1/6/0 | 2/8/0 | 2/7/0 | 6/4/0 | 5/5/0 | 3/5/0 | 3/8/0 | 7/7/0 |
| U2 | 7/7/2 | 2/7/1 | 4/9/5 | 1/8/2 | 3/6/3 | 0/8/4 | 6/11/4 | 0/9/3 | 2/8/5 |
| U3 | 3/7/1 | 4/14/3 | 4/9/8 | 3/8/0 | 5/12/0 | 4/6/0 | 1/9/1 | 2/7/3 | 6/5/2 |
| U4 | 7/4/0 | 7/12/1 | 5/4/0 | 5/6/0 | 2/9/0 | 6/6/1 | 3/6/0 | 3/9/0 | 4/10/0 |
| U5 | 9/4/2 | 4/4/0 | 11/3/0 | 7/7/1 | 9/6/0 | 6/2/0 | 2/6/0 | 7/4/0 | 7/7/0 |
| U6 | 5/2/0 | 5/1/0 | 3/4/1 | 4/3/0 | 4/5/0 | 5/2/1 | 0/8/0 | 3/8/0 | 4/11/0 |

| Dərs (6 bölmə birlikdə) | sahne | yungul | sekilsiz | cəmi | sahne % |
|---|---:|---:|---:|---:|---:|
| d1 | 32 | 33 | 5 | 70 | 45.7% |
| d2 | 23 | 44 | 5 | 72 | 31.9% |
| d3 | 29 | 37 | 14 | 80 | 36.2% |
| d4 | 22 | 39 | 3 | 64 | 34.4% |
| d5 | 29 | 42 | 3 | 74 | 39.2% |
| d6 | 26 | 29 | 6 | 61 | 42.6% |
| d7 | 15 | 45 | 5 | 65 | 23.1% |
| d8 | 18 | 45 | 6 | 69 | 26.1% |
| exam | 30 | 48 | 7 | 85 | 35.3% |
| **cəmi** | 224 | 362 | 54 | 640 | 35.0% |

Diqqət: U2 D6, U2 D8 və U6 D7-də heç bir sahne yoxdur. Bu dərslər çat və diktə dərsləridir. Şəkil zorla qoyulmayıb.

---

## 5. Ekran növü üzrə

| Ekran | sahne | yungul | sekilsiz | cəmi | sahne % |
|---|---:|---:|---:|---:|---:|
| L1 (dinlə) | 97 | 25 | 31 | 153 | 63.4% |
| R1 (oxu) | 67 | 59 | 5 | 131 | 51.1% |
| S1 (danış) | 42 | 112 | 0 | 154 | 27.3% |
| S2 | 16 | 9 | 0 | 25 | 64.0% |
| S3 (söhbət ağacı) | 0 | 23 | 0 | 23 | 0.0% |
| W1 (yaz) | 2 | 134 | 18 | 154 | 1.3% |
| **cəmi** | 224 | 362 | 54 | 640 | 35.0% |

Rejimlərə görə əsas nöqtələr (tam cədvəl: `python3 tools/b_summary.py modes`):
- L1.tap 60/75 sahne, L1.kime 22/23 sahne. Adamı və ya əşyanı şəkildə tapmaq lazımdır.
- L1.qeyd: 29 sekilsiz (rəqəm, hərf diktəsi), 11 yungul (şəkil kartı mənanı göstərir).
- R1.cavabsiz 26/26 yungul (messencer). R1.hara 31/42 sahne.
- W1.cavab 75/75 yungul. W1.forma 9 və W1.qaralama 9 sekilsiz.
- S3 23/23 yungul. S1.ozun 25/25 yungul.

---

## 6. Hazır artın təkrar istifadəsi

Hər art bir tapşırıqda bir dəfə sayılır.

| hazır art | sahne | yungul | cəmi tapşırıq |
|---|---:|---:|---:|
| glasses_talk | 52 | 57 | 109 |
| bun_talk | 34 | 51 | 85 |
| ilora_talk | 41 | 27 | 68 |
| tessa_talk | 35 | 18 | 53 |
| cafeman_talk | 27 | 19 | 46 |
| tea_cup | 25 | 21 | 46 |
| lamir_talk | 24 | 20 | 44 |
| phone | 20 | 20 | 40 |
| backpack | 24 | 11 | 35 |
| tessa_neutral | 0 | 35 | 35 |
| lamir_neutral | 0 | 29 | 29 |
| coffee_black | 15 | 8 | 23 |
| bg_cafe_table | 21 | 0 | 21 |
| glasses_neutral | 18 | 3 | 21 |
| keys | 10 | 9 | 19 |
| cafeman_neutral | 17 | 1 | 18 |
| note_folded | 15 | 3 | 18 |
| tessa_listen | 18 | 0 | 18 |
| curly_neutral | 14 | 2 | 16 |
| umbrella | 9 | 6 | 15 |
| bun_neutral | 14 | 0 | 14 |
| ilora_listen | 14 | 0 | 14 |
| ilora_neutral | 0 | 13 | 13 |
| bg_kitchen_table | 12 | 0 | 12 |
| water_glass | 7 | 3 | 10 |
| ilora_smile | 4 | 5 | 9 |
| ilora_thanks | 8 | 1 | 9 |
| ilora_think | 7 | 2 | 9 |
| lamir_listen | 9 | 0 | 9 |
| curly_talk | 4 | 4 | 8 |
| notebook | 5 | 3 | 8 |
| envelope | 0 | 7 | 7 |
| lamir_thanks | 5 | 1 | 6 |
| pushpin | 5 | 1 | 6 |
| coffee_milk | 3 | 1 | 4 |
| milk_jug | 3 | 1 | 4 |
| tessa_bye | 4 | 0 | 4 |
| lamir_puzzled | 2 | 1 | 3 |
| lamir_think | 3 | 0 | 3 |
| business_card | 1 | 1 | 2 |
| cheese | 2 | 0 | 2 |
| ilora_bye | 1 | 1 | 2 |
| ilora_puzzled | 1 | 1 | 2 |
| lamir_smile | 1 | 1 | 2 |
| teapot | 2 | 0 | 2 |
| tessa_thanks | 2 | 0 | 2 |
| lamir_bye | 1 | 0 | 1 |
| sugar_bowl | 1 | 0 | 1 |
| tessa_think | 0 | 1 | 1 |

İşlənməyən hazır art (5): croissant, note_torn, sticky_note, tessa_puzzled, tessa_smile.

Personajlar (bütün pozalar birlikdə):

| personaj | tapşırıq |
|---|---:|
| glasses | 130 |
| ilora | 126 |
| tessa | 113 |
| bun | 99 |
| lamir | 96 |
| cafeman | 64 |
| curly | 24 |

---

## 7. Lazım olan yeni art (təkrar sayına görə)

Cəmi: **288 tapşırıq** yeni və ya planlı art istəyir (sahne 171, yungul 117).

### 7.1 Planlı fonlar (prompt var, şəkil hələ yoxdur)

| art | tapşırıq | bölmələr |
|---|---:|---|
| bg_course_morning | 17 | U1 U2 U4 U5 |
| bg_party_room | 15 | U1 U3 U4 |

İki fon birlikdə 32 tapşırığa xidmət edir. Birinci bunlar çəkilsin.

### 7.2 Yeni fonlar və xəritələr — 14 növ, 58 tapşırıq

| art | tapşırıq | bölmələr |
|---|---:|---|
| new:bg_cafe_counter | 8 | U2 U6 |
| new:bg_gym | 8 | U2 |
| new:bg_home_door | 6 | U4 U5 U6 |
| new:bg_language_club | 6 | U3 |
| new:bg_train | 5 | U2 U3 U5 U6 |
| new:map_club_wall | 5 | U3 |
| new:bg_airport | 3 | U2 U3 |
| new:bg_hotel | 3 | U1 U2 |
| new:bg_market | 3 | U6 |
| new:bg_street | 3 | U1 U4 |
| new:bg_office | 2 | U1 U2 |
| new:bg_bus_stop | 2 | U2 |
| new:bg_hostel_reception | 2 | U3 |
| new:map_city | 2 | U5 |

Təklif: 2–3 tapşırıqlıq fonlar (otel, bazar, küçə, ofis, dayanacaq, hostel) əvvəlcə fonsuz sahne kimi gedə bilər (fiqur + əşya). İlk növbədə ilk 6 sətir.

### 7.3 Personaj və pozalar — 10 növ, 25 tapşırıq

| art | tapşırıq | bölmələr |
|---|---:|---|
| new:pose_hold_item (əlində əşya tutur) | 12 | U1 U5 U6 |
| new:grandma | 6 | U6 |
| new:child | 1 | U4 |
| new:grandpa | 1 | U4 |
| new:pose_back_turned | 1 | U1 |
| new:pose_foot_hurt | 1 | U1 |
| new:pose_hand_up | 1 | U1 |
| new:pose_pointing | 1 | U5 |
| new:pose_search_pockets | 1 | U5 |
| new:pose_street_3 | 1 | U1 |

`pose_hold_item` bir poza ilə 12 tapşırığı bağlayır (əşya ayrıca şəkil kimi əlin üstünə qoyulur).

### 7.4 Əşyalar — 35 növ, 246 tapşırıq

| art | tapşırıq | bölmələr |
|---|---:|---|
| new:family_photos | 81 | U4 |
| new:name_badge | 24 | U1 U2 U3 U4 |
| new:cake | 22 | U2 U3 U4 U6 |
| new:pen | 20 | U1 U5 U6 |
| new:book | 17 | U1 U4 U5 |
| new:passport | 14 | U2 U3 |
| new:job_items | 13 | U1 U4 |
| new:fruit_set | 10 | U6 |
| new:plate | 10 | U6 |
| new:locker_wall | 9 | U2 |
| new:sandwich | 8 | U6 |
| new:bus | 7 | U2 U3 |
| new:coat | 6 | U1 U2 U4 U5 |
| new:juice | 5 | U6 |
| new:salad | 5 | U6 |
| new:shoes | 5 | U5 |
| new:soup_bowl | 5 | U6 |
| new:bread | 4 | U6 |
| new:charger | 4 | U5 |
| new:city_landmarks | 4 | U3 U4 |
| new:coffee_pot | 4 | U6 |
| new:wallet | 4 | U2 U5 |
| new:box | 3 | U5 U6 |
| new:laptop | 3 | U5 |
| new:ticket | 3 | U2 |
| new:door | 2 | U2 |
| new:glasses_item | 2 | U5 |
| new:lift_panel | 2 | U2 |
| new:metro_card | 2 | U3 |
| new:postcard | 2 | U3 |
| new:shopping_bag | 2 | U6 |
| new:dumbbell_rack | 1 | U2 |
| new:gym_mats | 1 | U2 |
| new:suitcase | 1 | U3 |
| new:train_cars | 1 | U2 |

- `family_photos` bir dəst ailə şəklidir (ana, ata, qardaş, bacı, nənə və s.). U4-ün 81 tapşırığı onu işlədir. Bu, ən böyük tək qazancdır.
- İlk 5 əşya (`family_photos`, `name_badge`, `cake`, `pen`, `book`) birlikdə ən çox tapşırığı bağlayır.

### 7.5 Kodda artıq çəkilənlər (yeni şəkil lazım deyil) — 5 növ, 82 tapşırıq

| art | tapşırıq | bölmələr |
|---|---:|---|
| kod:flag_badges (TaskScreens.tsx `Flag`) | 45 | U3 |
| kod:DrawnScene_room | 20 | U5 |
| kod:DrawnScene_shelf | 11 | U5 |
| kod:CountryMap | 10 | U3 U4 |
| kod:DrawnScene_table | 2 | U5 |

### 7.6 sahne fonları birlikdə

| sahne fonu | tapşırıq |
|---|---:|
| fonsuz (albom, komiks, xəritə kartı, masa üstü yaxın plan) | 58 |
| hazır: bg_cafe_table | 21 |
| hazır: bg_kitchen_table | 12 |
| planlı: bg_course_morning + bg_party_room | 32 |
| kodda: DrawnScene (room, shelf, table) + CountryMap | 43 |
| yeni fon (7.2) | 58 |
| **cəmi sahne** | 224 |

---

## 8. Nümunələr

| id | ekran | teq | fiqurlar | əşyalar | fon | niyə |
|---|---|---|---|---|---|---|
| d4_c05 | L1.kime | sahne | ilora_talk, bun_talk, cafeman_talk | tea_cup | bg_course_morning | Əşyanı adama vermək: adamlar və əşya görünməlidir |
| d4_c02 | R1.kime | sahne | glasses_talk, curly_neutral, cafeman_neutral | note_folded, new:name_badge | bg_party_room | Yazını deyən adama vermək |
| u3d1_c15 | R1.hara | sahne | — | pushpin | new:map_club_wall | Xəritədə yer seçilir |
| u4d2a_c03 | L1.tap | sahne | bun_talk | phone, new:family_photos | — | Albom səhifəsi: şəkillər toxunuş hədəfidir |
| u6d2_c07 | S2.hazirla | sahne | tessa_talk | milk_jug, coffee_black, coffee_milk | bg_kitchen_table | Masa üstü: əşya seçimi şəkildə görünür |
| d1_c03 | W1.sesli | yungul | ilora_talk | — | — | Səsli mesaj: messencer və kiçik avatar |
| d4_c10 | S1.cavab | yungul | ilora_talk | — | — | Bir tərəf-müqabil: kiçik avatar kifayətdir |
| d2_c04 | R1.kime | yungul | — | new:name_badge | — | Kartı çatdakı avatara vermək |
| u2d1a_c07 | L1.qeyd | sekilsiz | — | — | — | Diktə: rəqəm və ya hərf lövhəsi |
| u3d1_c08 | W1.qaralama | sekilsiz | — | — | — | Qaralamada səhvi düzəltmək: yazı məşqidir |

Səbəblərə görə tam siyahı və hər səbəbə 3 nümunə: `python3 tools/b_summary.py examples`.
Ən çox işlənən səbəblər:
- sahne: "Əşya və ya yer şəkildə seçilir" 35, "Əşyanı adama vermək" 26, "Albom səhifəsi" 23.
- yungul: "Messencer görünüşü" 107, "Bir tərəf-müqabil" 63, "Çatda cavabsız mesaj" 26.
- sekilsiz: "Diktə: rəqəm və ya hərf lövhəsi" 29, "Forma" 9, "Qaralama" 9.

---

## 9. Maketlə müqayisə (maketler_v2.html, B istiqaməti)

| pilot | maketdə | bizim teq | fon |
|---|---|---|---|
| d4_c10 | S1, kurs səhəri fonu | yungul | — |
| u6d2_c07 | S2, səhnə | sahne | bg_kitchen_table |
| d4_c12 | S3, "Fon lazım deyil" | yungul | — |
| d4_c05 | L1, səhnə | sahne | bg_course_morning |
| d4_c02 | R1, səhnə | sahne | bg_party_room |
| d4_c09 | W1, çat | yungul | — |

6 pilotdan 5-i maketlə eynidir. Fərq: **d4_c10**. Orada sual "How are you?"-dur, bir nəfərlə. Yer cavaba kömək etmir. Ona görə yungul. Maketdəki fon pis deyil, amma lazım deyil.

---

## 10. Tapıntılar

1. **Tessa U1–U3-də 17 tapşırıqda görünür** (kanon: Bölmə 4-dən). 13-də xəritə `friend` səsi verib, 6-da adı mətndə var (2-si həm səs, həm ad). Yalnız səsə görə: d2_c05, d3_c08, d5_c07, d5_c08, d6_c02, d8_c03, d8_c05, u1x_c11, u2d3a_c04, u2d3c_c07, u2d4_c16. MONOTONLUQ §3.5 yalnız adı çəkilən 6 sətri sayıb; səsə görə 11 sətir də var. Bu, açıq tövsiyə **KAN-2** ("adsız dosta keçsin") və **KAN-7**-yə ("səs = kimlik yalnız adı çəkilən sətirdə") bağlıdır. Qəbul olunsa, bu 17 sətrə Tessa yox, "adsız dost" fiquru lazımdır (gənc qadın, ~28; hazır helper-lər 40 və 50 yaşlıdır). CSV indi səsə görə Tessa göstərir. **SAHİBİN QƏRARI.**
2. **Yad qadın üzü çox təkrarlanırdı.** Növbələşmədən əvvəl `glasses` 198 tapşırıqda idi. İndi `glasses` 130, `bun` 99. Yad kişidə `cafeman` 64, `curly` 24 (strangerM səsi ~40 yaşdır, `curly` 20 yaşlıdır; ona görə yalnız "oğlan, tələbə, gənc" sözü olanda).
3. **İmtahanlar az yeni şəkil istəyir.** 85 imtahan tapşırığından 30-u sahne. 18-nin fonu həmin bölmənin dərslərində də var. Yalnız imtahanda olan fon 3-dür: new:bg_office, new:bg_street, new:bg_train. 9 sahne fonsuzdur.
4. **56 yungul tapşırıqda heç bir art adı yoxdur.** Bunlar adı bilinməyən adamla çatdır (W1.cavab 20, R1.cavabsiz 15 və s.). Baş hərfli avatar kifayətdir.
5. **U4 D8**: 12 tapşırıqdan yalnız 3-də Tessa fiquru var (çoxu çatdır, fiqur səsə görə seçilir). KAN-6 üzrə vizual təkrar problemi yoxdur.
6. Mətnlə səs cinsi arasında 3 şübhə çıxdı (u3d5b_c04, u4d2a_c12, u4d8_c12). Əl ilə baxıldı: cinsli söz şəkildəki səssiz adama aiddir, səs isə danışana. Səhv yoxdur.
7. Əvvəlki təxminlərlə: DERS_YUKU açar sözlə 187 "şəkilli" sətir tapmışdı. Bizdə sahne 224-dür. Fərq tərifdəndir: biz xəritə, albom, rəf və masa üstü seçimləri də sahne saydıq. YENI_EKRANLAR ~29 yeni vizual demişdi. Bizdə 14 yeni fon/xəritə + 2 planlı fon + 10 personaj/poza + 35 əşya çıxdı. Əşyaların çoxu kiçik ikon ölçüsündədir.
8. MONOTONLUQ §3.4 "DrawnScene room 22 tapşırıq" deyirdi. Bizim qaydaya görə otaq fonu 20 sahne tapşırığıdır (hamısı U5). u1x_c08 ofis səhnəsidir, otaq yox: ona `new:bg_office` verildi.

---

## 11. Yoxlama

`python3 tools/b_check.py` nəticəsi:
- Ana cədvəldə 640 id (640 unikal). CSV-də 640 sətir, 640 unikal. Çatışmayan 0, artıq 0, təkrar 0.
- Başlıq düzgündür. Hər səsin uyğun cinsdə fiquru var. `_talk` fiquru yalnız səsi olan adamdadır.
- sekilsiz sətirdə art yoxdur. yungul sətirdə fon yoxdur. Bütün art adları ya hazır, ya planlı, ya `new:`, ya `kod:`.
- Nəticə: **OK, 0 səhv.**

Yenidən işə salmaq:

```
cd docs/ekran-v2/is/agilli/tools
python3 b_tag.py       # CSV-ni yenidən yazır
python3 b_check.py     # yoxlama
python3 b_summary.py   # bu sənəddəki bütün cədvəllər
```
