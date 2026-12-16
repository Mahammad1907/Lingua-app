# ChatGPT şəkilləri — yoxlama (16 dekabr 2026)

Paketlər: `hd2/` = `../SEKIL_PROMPTLARI_2_HD.txt` (20 şəkil), `hereket/` = `../SEKIL_PROMPTLARI_3_HEREKET.txt` (18 şəkil).
ChatGPT özü yüklədi (commit 4e5bb5e7), Claude qovluqlara ayırdı. Bu şəkillər `docs/`-dadır, tətbiqə düşmür (AGENTS 16):
tətbiqə yalnız kəsilmiş, kiçildilmiş variantlar gedəcək.

## Necə yoxlandı

- Ölçü və şəffaflıq: personajlar 1024×1536, fon şəffaf; fonlar (15–19) qeyri-şəffaf, gözlənildiyi kimi.
- “Sakit” şəkillə piksel müqayisəsi (başın yeri, dəyişən sahə). Gözlə baxış (kontakt vərəqləri).

## Nəticə

| Şəkil | Hökm | Qeyd |
|---|---|---|
| hd2 01–12 (İlora, Lamir, Tessa × sakit / danışır / dinləyir / gülür) | ✅ | **Danışan** şəkillərdə yalnız ağız dəyişib (şəklin 0,2–0,4 %-i) — ağız hərəkəti üçün ideal. **Gülən** şəkillərdə saç və göz konturu 2–3 px fərqlidir (İloranın başı 11 px), telefonda <1 px; 150–200 ms keçidlə görünmür. **Dinləyən** şəkillərdə baş bilərəkdən əyilib. |
| hd2 13 köməkçilər (4×2) | ✅ | Hər biri dinləyir / gülür. Eynəkli qadın 40 yox, ~50 yaşında görünür — köməkçilər vərəqi ilə eynidir, saxlanılır. |
| hd2 14 Bili (4) | ✅ | Sevinir, düşünür, “bir də cəhd et”, əl yelləyir; ulduz nişanı var. |
| hd2 15–19 fonlar | ✅ | Yazı yoxdur. Mənzil pəncərəsində və dayanacaqda Bakı Alov qüllələri görünür — yalnız Bakı qaydasına uyğundur. |
| hd2 20 əşyalar (8) | ✅ | Hamısı yazısız. |
| hereket 01–10 əşya tutma (ovuc yuxarı / tutma) | ✅ | Baş tam yerində qalıb (baş sahəsində 0 % fərq) — poza dəyişəndə personaj “tullanmır”. Əllər boşdur, beş barmaq. |
| hereket 11 Tessa göstərir | ✅ | |
| hereket 12 İlora “ay” | ✅ | Yüngül reaksiya, ağlamır. |
| hereket 13 İlora “eybi yox” | ✅ | |
| hereket 14 İlora cib axtarır | ❌ yenidən | Əllər belində (“əllər böyürdə”) — əsəbi duruş kimi oxunur, cib axtarmaq görünmür. |
| hereket 15 kafe işçisi üzr istəyir | ⚠ tövsiyə: yenidən | Üz utancaqdır, amma qaldırılmış ovuc “salam” kimi oxunur; “Kim Sorry deməlidir?” tapşırığında səhv anlaşıla bilər. |
| hereket 16 oğlan arxası dönük | ✅ | |
| hereket 17 nənə (4) | ✅ | |
| hereket 18 baba + oğlan | ✅ | |

## ChatGPT-yə yenidən çəkdirmək üçün (eyni söhbətdə)

```
Redo action Prompt 14 (ILORA searching her pockets). Keep the head, hair, face, clothes, framing and scale exactly as her neutral image. Her right hand is pushed into the front pocket of her trousers (only the wrist visible), her left hand pats the left back/side pocket, shoulders slightly forward, head tilted down to her right, eyes looking down at the right pocket, eyebrows a little worried, mouth closed. It must read as "where are my keys?", not as hands on hips.

Redo action Prompt 15 (cafe worker apologising). Keep his face, beard, clothes, framing and scale exactly as before. Right hand flat on his chest (over the heart), left hand slightly open at waist height, head and shoulders bowed a little forward, eyebrows raised in the middle, small embarrassed closed-mouth smile. It must read as "I'm so sorry", not as a wave or "hello".
```

Yeni şəkillər gələndə eyni yoxlama təkrarlanır (baş sahəsi “sakit” şəkillə müqayisə).

## 2-ci yükləmə (16 Dek, commit 5a22b034): ağız + göz paketi, 14 və 15 yenidən

Hər şəkil öz “sakit” şəkli ilə (hd2/01, 05, 09) piksel-piksel müqayisə olundu.

| Şəkil | Nəticə | Qeyd |
|---|---|---|
| agiz 01, 07, 13 (bağlı) | ✅ | “Sakit” şəklin eynisidir (0 % fərq). |
| agiz 02–05 İlora | ✅ | Dəyişən yalnız ağız sahəsidir (şəklin 0,2–0,8 %-i), baş, saç, gözlər yerindədir. |
| agiz 06 İlora f/v | ✅ (2-ci variant) | 1-ci variant başqa üslubda idi (qalın dodaq, diş sırası — videoda “diş qıcamış” görünürdü). ChatGPT yenidən çəkdi (commit 2d995f54): indi eyni nazik xətdir. Sağ küncün üstündə köhnə ağızdan qalan kiçik nöqtəni `kes_qatlar.py` dəri rəngi ilə örtür (`CLEAN`). |
| agiz 08–12 Lamir | ✅ | Eyni: yalnız ağız (0,2–0,8 %). |
| agiz 14–18 Tessa | ✅ | Eyni: yalnız ağız (0,1–0,5 %). |
| agiz 19–21 göz qırpma | ✅ (kəsmə ilə) | Dəyişən yalnız göz sahəsidir. Göz ətrafında ChatGPT dərini zəif rəngləyib (Lamirdə ən çox — kvadrat kimi görünə bilərdi); kəsmə skripti yalnız gözün özünü götürür, bu rəng ləkəsi alınmır. |
| hereket 14 İlora cib axtarır | ✅ | Bir əli cibində, o biri cibin üstündə, baxışı aşağı — “açarım haradadır?” kimi oxunur. |
| hereket 15 kafe işçisi üzr istəyir | ✅ | Əli ürəyinin üstündə, o biri ovucu açıq, utancaq təbəssüm — artıq “salam” kimi oxunmur. |

Kəsilmiş qatlar: `../agiz/qatlar/` (`../agiz/kes_qatlar.py`).

### İlora 06 üçün yenidən çəkmə promptu

```
Redo mouth Prompt 6 (ILORA "f/v"). Copy her neutral image exactly — same head, hair, eyes, skin, framing, scale. Change ONLY the mouth, in the SAME thin-line style as her other mouth images (thin dark lip line, small soft pink lower lip — no thick or glossy lips): upper front teeth resting lightly on the lower lip, only 3–4 upper teeth visible as one small white strip, mouth width the same as the closed mouth, corners relaxed. Transparent background, same canvas size.
```

## 3-cü yükləmə (16 Dek, commit 43f15a77): Tessanın gülən şəkli (hd2/12) yenidən

✅ Sakit şəklin (hd2/09) eynisidir, yalnız ağız dəyişib (şəklin 0,44 %-i, sahə x 473–616, y 599–671); ağızdan kənarda
0 piksel fərq, burun tam üst-üstə düşür. Köhnə variantda baş başqa yerdə çəkildiyi üçün təbəssüm qatı kəsilmirdi; indi
`../agiz/qatlar/Tessa/smile.png` var. Köhnə şəkil başqa heç yerdə işlənmirdi.
