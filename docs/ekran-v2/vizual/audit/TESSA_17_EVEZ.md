# Tessa U1–U3 sətirləri: 17 əvəz təklifi

> **Claude yoxlaması (17 Dek):** 17 sətir təsdiqləndi (`B_vizual_teq.csv`, U1–U3, `tessa_*`). ⚠ sətirlərdə sahibə sual yoxdur, qayda tətbiq olunur (AGENTS 22, sahib 17 Dek: “şəkil və səs kimliyi uyğunluğu qorunsun”): **şəkil datadakı danışanın özüdür, səs dəyişmir.** d5_c07 və d8_c04 → İlora (`G`/`girl`); u2d1b_c12 → Lamir (`from: 'B'`), təkrar variantında İlora; d5_c08-in təkrar variantı → İlora. Adsız qadın şəkli yalnız danışan adsız (`strangerF` / oxuyucu) olan sətirlərdə qalır. `glasses_talk` Paket 1-də (Prompt 10) gəlir.

**Xülasə (3 sətir)**
1. CSV-də U1–U3 üzrə `tessa_` olan **17 sətir** tapıldı (U1: 9, U2: 8, U3: 0). Hamısı Tessa hekayəsindən əvvəldir.
2. 11 sətir mövcud fayllarla (`bun_neutral`, `bun_talk`, `glasses_neutral`) əvəz oluna bilir. 4 sətir üçün `glasses_talk` lazımdır, bu fayl yoxdur. 1 sətir (d8_c04) adsız qadın yox, İlora şəkli ilə həll olunmalıdır.
3. 4 sətirdə ⚠ var: səs İlora (`girl`) və ya oğlan (`boy`) rolundadır, şəkil isə adsız qadındır. Bu sətirlər düzəldilməyib, qərar lazımdır. Heç bir sətirdə Tessa səsi (`friend`) yoxdur.

**Mənbə:** `docs/ekran-v2/is/agilli/B_vizual_teq.csv` (640 sətir), tapşırıqlar `src/data/unit1/*.ts`, `src/data/unit2/*.ts`, səs rolları `audio/audio_manifest.json` (sources ilə), `src/utils/voiceRole.ts`. Kod və CSV dəyişdirilməyib.

**Qeyd:** `assets/screens/r1/` qovluğunda yalnız `bun_neutral`, `bun_talk`, `glasses_neutral` var. `glasses_talk`, `_listen`, `_smile` və `_bye` yoxdur. CSV-nin 3 başqa sətrində (`d3_c08`, `d5_c08`, `u5d1_c03`) də `glasses_talk` istifadə olunur. Yəni bu fayl bir dəfə yaradılmalıdır.

## Cədvəl

Səs rolu: `girl` = İlora, `boy` = Lamir, `strangerF/M` = adsız, `narrator` = oxuyucu. Təklif olunan pozalar `tessa_talk`, `tessa_neutral` və ya `tessa_bye` pozasına uyğundur. `bye` pozası bun/glasses üçün yoxdur, ona görə `_talk` seçilib.

| # | id | Unit · dərs · ekran | Tessa fiqur | Səs (tapşırıq + manifest) | Təklif | Fayl var? | ⚠ |
|---|---|---|---|---|---|---|---|
| 1 | d2_c05 | U1 · d2 · L1 kime | tessa_bye | “Bye!” = other (adsız qadın) | bun_talk | bəli | — |
| 2 | d3_c08 | U1 · d3 · L1 tap | tessa_bye | audio oğlandır; Tessa yalnız fonda | bun_neutral | bəli | — |
| 3 | d5_c07 | U1 · d5 · L1 kime | tessa_talk | “Thank you!” = `girl` (İlora), sətirdə İlora şəkli də var | glasses_neutral (müvəqqəti, danışmır) | bəli | ⚠ səs İlora, şəkil adsız |
| 4 | d5_c08 | U1 · d5 · L1 hazirla | tessa_talk | əsas tapşırıq oxuyucu; review variantında `gap.speaker G` (İlora) | bun_talk | bəli | ⚠ review variantı |
| 5 | d6_c02 | U1 · d6 · L1 kime | tessa_talk | “How are you?” = other (adsız) | glasses_talk | **yox** (fallback glasses_neutral) | — |
| 6 | d8_c03 | U1 · d8 · L1 tap | tessa_bye | audio oğlan (Lamir); Tessa fonda | bun_neutral | bəli | — |
| 7 | d8_c04 | U1 · d8 · W1 sesli | tessa_talk | gap `speaker G` = `girl` (İlora), səsli mesaj | **ilora_talk** (qərar lazım; adsız qadın yox) | yoxla | ⚠ səs İlora |
| 8 | d8_c05 | U1 · d8 · L1 kime | tessa_talk | “Sorry!” = other (adsız) | glasses_talk | **yox** | — |
| 9 | u1x_c11 | U1 · exam · L1 kime | tessa_bye | “Goodbye!” = other (adsız) | bun_talk | bəli | — |
| 10 | u2d1b_c11 | U2 · d1 · W1 ilk | tessa_neutral | yalnız oxuyucu; mesaj yazılır, səs yoxdur | glasses_neutral | bəli | — |
| 11 | u2d1b_c12 | U2 · d1 · W1 cavab | tessa_neutral | chat partnyoru `from B` = `boy` (Lamir səsi); review variantı `from G` = `girl` | glasses_neutral **yalnız** partnyor qadın olsa | bəli | ⚠ səs oğlan/İlora, şəkil qadın |
| 12 | u2d3a_c04 | U2 · d3 · S1 sekil | tessa_talk | yalnız oxuyucu (hərflər) | bun_talk | bəli | — |
| 13 | u2d3c_c07 | U2 · d3 · S1 sekil | tessa_talk | yalnız oxuyucu; dostun sualı səssizdir | glasses_talk | **yox** | — |
| 14 | u2d4_c16 | U2 · d4 · R1 kime | tessa_talk | “double L” = other (adsız); `bun_neutral` artıq var | glasses_talk (bun təkrarlanmasın) | **yox** (fallback glasses_neutral) | — |
| 15 | u2d6_c07 | U2 · d6 · R1 son | tessa_neutral | “Email, please.” = other (adsız) | bun_neutral | bəli | — (qeyd: “What's your email?” İlora səsidir, şəkli yoxdur) |
| 16 | u2d7a_c09 | U2 · d7 · W1 cavab | tessa_neutral | “Seventeen!” = other (adsız) | glasses_neutral | bəli | — |
| 17 | u2d7a_c15 | U2 · d7 · S1 sekil | tessa_talk | “Fourteen, twenty.” = strangerF (adsız) | bun_talk | bəli | — |

## Qərar gözləyən ⚠ sətirlər

- **d5_c07, d8_c04:** `girl` səsi İlora-dır. Adsız qadın şəkli ilə uyğun deyil. Təklif: İlora şəkli (`ilora_talk` və ya `ilora_thanks`), ya da səsi dəyişmək.
- **d5_c08 (review variantı):** `gap.speaker G` İlora səsidir, sətirdə İlora şəkli yoxdur. Təklif: bun_talk saxlanılsın və variant yoxlansın.
- **u2d1b_c12:** kurs yoldaşı `from B` (oğlan səsi), şəkil isə qadındır. Təklif: ya oğlan şəkli, ya da partnyorun səsi qadın olsun. Review variantında (`from G`, iş yoldaşı) isə İlora səsi var.

## Dəyişməz qeydlər

- Tessa səsi (`friend`, `F`/`M`) bu 17 tapşırığın heç birində yoxdur. Manifestdə də yoxdur.
- Qadın seçimi: bun 8, glasses 8 (u2d1b_c12 daxil). d8_c04 üçün İlora təklif olunur. Hər sətirdə yalnız bir yeni qadın var və artıq olan qadın təkrarlanmır (d3_c08, d5_c08, u2d4_c16 üçün bun/glasses ziddiyyəti yoxlanıb).
- Qalan `glasses_talk` ehtiyacı: 4 sətir (5, 8, 13, 14) + mövcud 3 CSV sətri. Pozalar `_listen` və `_smile` bu 17 sətirdə istifadə olunmur.
- Heç bir fayl dəyişdirilməyib və commit edilməyib.
