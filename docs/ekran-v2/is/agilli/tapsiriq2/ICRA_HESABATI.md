# Tapşırıq 2 — sahibin 4 qərarının icrası (15 Dek 2026)

Branch: `claude/gifted-thompson-fr83ar`. Qərarlar: `TAPSIRIQ_2_SAHIB_QERARLARI.md` və sahibin 15 Dek mesajı.
Telefonda heç nə yoxlanmayıb. Aşağıdakı rəqəmlər skriptlərdən və koddandır.

## 1. Sıra statistikası (əvvəl → sonra)

- Sıra xəritəsi: `src/data/lessonOrderMap.json` (`"enabled": true`). Tətbiq edən kod: `src/data/lessonOrder.ts`. Dərs faylları dəyişməyib.
- Söndürmək üçün `"enabled": false` yazılır. Bu halda 4 ritm pozuntusu geri qayıdır və `rhythm_known.json`-a qaytarılmalıdır.
- 5 köçürmə 4 dərsə toxunur: U2D1, U3D3a, U5D3, U5X.
- Tapşırıq ID-ləri, irəliləmə, XP və təkrar dəyişmir. Dərsin içindəki yeri heç bir store saxlamır.
- Bunu `check-lesson-order` yoxlayır: ID-lər eynidir, söndürmə işləyir, tətbiq = xəritə (85 hissə).

| Ritm qaydası | Əvvəl | Sonra |
|---|---|---|
| R4 | 2 | 0 |
| R14 | 1 | 0 |
| R15 | 5 | 0 |
| R16 | 8 | 3 |
| R17 | 4 | 2 |
| R28 | 24 | 23 |
| **Must pozuntusu** | **8** | **0** |
| Xəbərdarlıq (cəmi) | 136 | 128 |

## 2–3. Must pozuntusu və yeni xəbərdarlıq

- Must pozuntusu: **0**. `rhythm_known.json` `must: {}`.
- Yeni xəbərdarlıq: **0**. Xəbərdarlıq 136-dan 128-ə düşdü, heç bir qaydada artım yoxdur.

## 4. Dəyişən vizual teqlər (`B_vizual_teq.csv`)

| Tapşırıq | Əvvəl | İndi |
|---|---|---|
| d5_c11 | səhnə (otaq fonu) | yüngül: Lamir təşəkkür edir, kitab. Fon yoxdur |
| u5d3_c24 | səhnə | yüngül: kiçik İlora, açar. Açarın İloraya uzadıldığı görünür (`new:hand_give`), sadə açar ikonu deyil |
| u5d6_c10 | səhnə | yüngül: İlora, iki qələm |
| u6d2_c05 | səhnə | yüngül: İlora əşya tutur, süd qabı və iki qəhvə |

- Çıxarılan 5-ci dəyişiklik: **u3d3a_c14**. R14 sıra ilə həll olundu: əvvəl pasport, sonra hostel qruplaşması. Yeni qonaq avatarı lazım olmadı (`AGILLI_DERS_SISTEMI.md` §3.0).
- Yeni rəsm lazımdır: `new:hand_give`, `new:pose_hold_item`, `new:book`, `new:pen`.

## 5. Tessa: dəyişən tapşırıqlar və yazılan səslər

- U1–U3-də Tessa yalnız "Kim nə dedi?" sətirlərində idi (`from: 'F'`). Hamısı adsız qadına keçdi (`'other'`, neytral avatar, strangerF səsi). 3 sətirdə İlora ilə yer dəyişildi ki, mövcud səs işləsin: d5_c06 review, d6_c02 review, d8_c05. u3d5a_c05-in mətni adsız oldu.
- Mövcud strangerF səsləri əvvəlcə yoxlandı. Eyni mətn varsa təkrar yazılmadı.
- **10 yeni strangerF səsi yazıldı** (Chirp 3 HD Gacrux). Səs səviyyəsi -16 LUFS-ə gətirildi, 1 sakit fayl düzəldildi:
  "You too.", "Please.", "Zero, please.", "Zero, one", "Seven, six", "Thanks! — You're welcome.", "S, M", "double L", "Fifteen, sixteen", "Seventeen, sixteen".
- Yazmazdan əvvəl "kim nə deyir" siyahısını bir agent yoxladı (AGENTS 22.3). `check-voice-identity` keçir.
- **6 sətir hələ Tessa səsindədir.** Sahibin icazəsi 10 səs idi. Bu 6 sətir review və pool-da sonra tapıldı. İcazə gələnə qədər belə qalır:

| Harada | Sətir |
|---|---|
| u2d1a_c08 review | "Two, please. Thank you!" |
| u2d3b_c12 | "B, M…" |
| b2_d8_p1 review (pool) | "What's your first name?" |
| b3_d5_p3 (pool) | "He's from Iran." |
| b3_d6_p2 (pool) | "I'm from Turkey, but I live in Baku." |
| b3_d7_p3 review (pool) | "Really?" |

- Tessanın səs faylları silinmədi.

## 6. İmtahan: əvvəl və sonra (Mərhələ 1, yalnız mətn, yeni səs 0)

| Tapşırıq | Əvvəl (ekran · nümunə cavab) | İndi | Nə dəyişdi |
|---|---|---|---|
| u1x_c09 | söz kartı: "Nice to meet you." (tərcümə verilirdi) | sərbəst yazı: "Hi! I'm [ad]. Nice to meet you too!" | tərcümə yoxdur; özünü təqdim et + cavab ver |
| u1x_c13 | 2 sahə: təşəkkür / sağollaş | bir mesaj: "Thank you! Goodbye!" | quruluş verilmir |
| u2x_c04 | pasportdan köçürmə (2 sahə) | öz vərəqin: soyad, ad, nömrə, e-poçt | köçürmə yoxdur; D5–D8 xatırlanır |
| u2x_c11 | yalnız e-poçt | "Phone number and email, please." → ikisi | birləşmə |
| u2x_c13 | yaş (İngiliscə sual tapşırıqda yazılmışdı) | yaş + geri sual: "I'm twenty-five. And you?" | hazır İngilis mətni yoxdur; geri sual |
| u3x_c02 | "I'm from Azerbaijan." | + "And you?"; sərnişin cavab verir: "I'm from Georgia." | birləşmə |
| u3x_c10 | harada yaşayırsan | haradansan + harada yaşayırsan | birləşmə |
| u3x_c13 | söz kartından sual | sualı özün yazırsan | sərbəst |
| u4x_c09 | "Yes, I do." | + bacın və ya ailən haqqında bir cümlə | uzun, U4 D2–D7 |
| u4x_c13 | "Bu mənim anamdır" tərcüməsi | ən azı 3 cümlə: kim, ad, yaş, iş | tərcümə yoxdur, uzun |
| u5x_c12 | "evdəsən" | 2 sual: harada + telefon harada (yeri özün seçirsən) | birləşmə D3 + D7 |
| u6x_c08 | 3 variantdan seç | yaz: qısa cavab + sevdiyin meyvə | seçimdən yazıya |
| u6x_c11 | söz kartı, "sən salat istəyirsən" | sərbəst seçim + səbəb | hazır cavab yoxdur |
| u6x_c14 | yemək | yemək + içki | uzun |

Ölçülən göstəricilər (`ICRA` skriptləri, bütün 85 imtahan tapşırığı):

| Göstərici | Əvvəl | Sonra |
|---|---|---|
| Bu 14 tapşırıqda nümunə cavabın sözləri (cəm) | 48 | 97 |
| Söz kartı, seçim və köçürmə (bu 14-də) | 5 | 0 |
| Sərbəst istehsal (yazı və danışıq, 85-dən) | 36 | 41 |
| Uzun sərbəst cavab (≥6 söz, 85-dən) | 5 | 14 |

Toxunulmayanlar:
- Qiymətləndirmə və keçid: 70%, Kömək yoxdur, "Təkrar və Yavaş" qalır.
- `src/utils/*` dəyişməyib.
- Hər tapşırığın öz qəbul nümunəsi var. Natamam cavab səbəbi ilə səhv sayılır ("Nömrəni də yaz.", "missing" növü).
- Ziddiyyətli və köhnə tipik səhvlər yenə rədd olunur.
- Yoxlama: `scripts/check-exam-stage1.cjs` (113 cavab). O, hər səslənən sətrin öz səsində faylı olduğunu da yoxlayır.

## 7. Tətbiqin ölçüsü

| | Fayl | Ölçü |
|---|---|---|
| Tətbiqə qoşulan səs, əvvəl | 1975 | 46.14 MB |
| İndi | 1948 | 45.79 MB |
| Yeni strangerF (10 səs) | +10 | +178 KB |
| Artıq qoşulmayan | −37 | −522 KB |
| **Fərq** | **−27** | **−344 KB** |

Artıq qoşulmayan fayllar: 33 Tessa faylı (U1–U3 sətirləri), 1 İlora faylı, 3 diktor faylı (köhnə söz kartı və seçim variantları). Fayllar repoda qalır, silinməyib.

## 8. Avtomatik yoxlamalar

`node scripts/check-all.cjs`: 57 keçdi, 1 səhv, 0 paket yoxdur.
- Son rəyçi: Opus agenti. 5 səhv tapdı: təbii düz cavablar rədd olunurdu. Hamısı düzəldildi, sonra eyni agent yenidən yoxladı.
- Bu bir səhv `check-home-reference`-dir. Yalnız burada, yerli mühitdə çıxır: `characters.ts legacyNames`.
- Dəyişiklikdən əvvəl də eyni idi. CI-da keçir (8ff0c2fe yaşıl). Push-dan sonra GitHub nəticəsi yoxlanır.

## 9. Telefonda yoxlanmalı

`docs/YOXLAMA_VE_ISLER.md` §1, "15 dekabr — Tapşırıq 2 icrası".
