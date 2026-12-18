# S2 yekun — 18 Dek (commit edilməyib, telefonda yoxlanmayıb)

## 1. Nə dəyişdi
- `src/components/design/screens/S2Act.tsx`
  - Kodla çəkilmiş fincan, süd qabı və şəkər qabı (Svg `Cup`/`Adder`, `PROP` rəngləri) silindi. Əvəzində təsdiqli şəkillər gəldi: `Art` (:243), `useHas` (:249).
  - Bölmə 6 şəkilləri yüklənən şəkillərdir (`RemoteImage`). Şəkil telefonda yoxdursa, o şəkil, kölgəsi və effekti çəkilmir (:368). Tapşırıq mətnlə və Tessanın cavabı ilə həll olunur. Şəklin olmaması öyrənənin səhvi sayılmır.
  - Kod yalnız bunları edir: əşyaları yerləşdirir və hərəkət etdirir, L1-dəki kimi təmas kölgəsi salır (`Contact`, :252), effektləri çəkir. Effektlər: süd axını; şəkər dənələri (`Grain`, :260); çayın üzündə dalğa (:305-345).
  - **Süd:** qəhvəyə tökülür. `coffee_milk` şəkli yavaş-yavaş açılır, ona görə rəngin açılması illüstrasiyanın öz rəngidir.
  - **Şəkər:** qab fincanın üstünə qalxıb −22° əyilir. 5 dənə düşür, çayın üzündə dalğa yayılıb sönür. **Çayın rəngi dəyişmir.**
  - Ölçü və yer stolun dərinliyindən hesablanır (:326). Ağzın və qabın açıq hissəsinin yeri şəkildən ölçülüb.
  - `PartnerFigure` (:272): Tessanın pozası `ASK_POSE.F`-dən gəlir. Poza yoxdursa və ya yüklənməyibsə, danışan üzü görünür.
- `src/components/design/theme.ts:57-59`: ortaq tokenlər `scene.milk` `#FCF3E7` (südqabıdakı süddən ölçülüb) və `scene.sugar` `#FEF8F1` (qənd kubunun üstündən ölçülüb).
- **Yeni:** `scripts/build-ask-art.py` (`--check` də var). Kəsikləri hazırlayır və `src/data/screens/askArt.ts`-i yaradır. `askArt.ts` əl ilə redaktə olunmur.
- `src/data/remoteImageFiles.ts`:
  - `coffee_black` və `coffee_milk` 300×260, `milk_jug` 300×283 — ölçülər düzəldildi, `ready: true`.
  - Yeni sətir: `sugar_bowl` 300×302, ≤20 KB, `ready: true`.
  - Büdcə: 189 → 209 KB (≤215).
- `scripts/build-audio-manifest.cjs:11-13, :182-194`: `SCREENS_WAITING`-də olan ekranların sətirləri də manifestə düşür. Belə ekran açılan gün səsləri hazır olur.
- `scripts/check-screen-askact.cjs:430-470`: yeni test **§5.8b** (aşağıda).

## 2. Hazırlanan şəkillər (`images-remote/shared/`, dildən asılı deyil, bölmə açılanda yüklənir)
| fayl | px | KB |
|---|---|---|
| coffee_black.webp | 300×260 | 16.8 |
| coffee_milk.webp | 300×260 | 16.3 |
| milk_jug.webp | 300×283 | 17.0 |
| sugar_bowl.webp | 300×302 | 16.2 |

- Mənbə `props_coffee.webp`-dir. Vərəqin fonu artıq şəffafdır, ona görə kəsiklər vərəqin öz pikselləridir: alfa qutusuna görə kəsilib, yenidən çəkilməyib.
- Kəsim keyfiyyəti təmizdir: halo və kəsik kənar yoxdur. Ən böyük fincanda (76 pt) sıxlıq ≥3.9 px/pt-dir.
- İki fincan eyni qutuya düzləndirilib. Fərq 8 px idi, ölçülüb; uyğunsuzluq 0.8 %-dir. Bu, keçidin sıçramaması üçündür.
- `docs/ekran-v2/vizual/cut/`-dakı köhnə kəsikləri istifadə etmədim. Onlar düzləndirilməyib (279 və 277 px) və kiçikdir.
- Çay fincanı tətbiqin öz `assets/screens/l1/tea_cup.webp` faylıdır (L1). Yeni fayl yaranmayıb.
- Çaydan S2 səhnəsində lazım deyil, istifadə olunmayıb.

## 3. Hələ müvəqqəti / sahibdən gözlənilən
1. **Tessanın masa pozası.** İndi onun yerində təsdiqli HD danışan üz (`talk/tessa/base`) var. Son şəklin yeri hazırdır: yeni fayl `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table_final.png` (1024×1536) adı ilə qoyulur, sonra `python3 scripts/build-ask-art.py` işlədilir.
   - Skript başın danışan üzlə eyni olduğunu yoxlayır: xəta ≤4, köhnə pozada 1.6 ölçülüb. Uyğun deyilsə, dayanır.
   - Sonra `images-remote/shared/table_tessa.webp` (467×700) və `ASK_POSE.F` yazılır.
   - Bundan sonra `remoteImageFiles.ts`-də `table_tessa`-nı `ready: true` etmək lazımdır.
   - Bu iş bitənə qədər `SCREENS_WAITING`-dən çıxarmadım.
2. **Masa kodla çəkilib** (`TableScene.tsx` `TableFront`: ağac rəngli gradient + damarlar). Sahibin yeni qaydasına görə bu, müvəqqətidir. Ortaq komponentdir: L1, S1 və S2-də istifadə olunur. Ona toxunmadım. Şəkil sorğusu:
   - Fayl adı `table_front.webp`. Ölçü 1536×400 şəffaf PNG, sonra webp ~1080 px enində.
   - Prompt: "A wide, warm light-oak tabletop seen from the front at eye level, only the near edge and the top surface, soft rounded front edge, the same flat-shaded cartoon style and palette as the reference scenes, transparent background, no objects, no shadows outside the wood, 1536×400." Referanslar: `sehne/p2_ilora_table.png`, `vizual/cut/bg_cafe_table.webp`.
3. **Üslub fərqi.** Çay fincanının (`tea_cup`: konturlu, bənövşəyi yarpaq) və şəkər qabının (`props_coffee`: yumşaq çini) üslubu fərqlidir. 2-ci variantda (İlora) yan-yana görünür. Sahib qərar verməlidir. Lazım olsa, eyni çini üslubunda çay fincanı istənsin:
   - Fayl `tea_cup_porcelain.webp`, 300 px.
   - Prompt: "The same white porcelain cup and saucer as in the reference sheet (props_coffee), filled with clear amber tea, same angle and size, transparent background." Referans: `chatgpt/props_coffee.webp`.
4. **Şəkər effekti.** Dənələr kodla çəkilir: kiçik kvadratlar, 3-5 pt, düşən effekt. Ayrıca qənd kubu şəkli yoxdur. Qabdakı kublar bir-birini örtür, ona görə tək kub kəsilə bilmir. İstəyə görə şəkil istənə bilər: `sugar_cube.webp`, 96 px. Prompt: "A single sugar cube in exactly the same style as the cubes in the reference sugar bowl, transparent background." Referans: `chatgpt/props_coffee.webp`.
5. **Yer fonları.** Qəhvə üçün `bg_cafe_counter`, çay üçün `bg_course_lounge` istifadə olunur. Hər ikisi illüstrasiyadır. Uyğunluğunu sahib təsdiqləməlidir.

## 4. Yazılacaq səslər (manifest yeniləndi; tts işlədilməyib)
- `narrator_28bb84e209`: "Do you like milk?" (`a1_en_b6_d2/u6d2_c07`).
- `narrator_ca692bf0db`: "Do you like sugar?" (`.../u6d2_c07/review`).
- Bunlar `audio-remote/en/unit6`-ya gedir.
- "Do you like tea?" diktor səsi artıq var: `narrator_a4db260353`, `audio-remote/en/unit6`.
- "Do you like sugar? — Yes, I do." S2-də heç bir yerdə səslənmir. Ona görə manifestə əlavə etmədim. Yeri sahib göstərsə, əlavə olunar.
- Tərəf sətirləri artıq yazılıb:
  - Tessa "No, I don't." `friend_d20999dc18`, "Oh, thanks!" `friend_db082b2940`, "Sorry?" `friend_c242c6d5f8`.
  - İlora "No, I don't." `girl_62883b2963`, "Oh, thanks!" `girl_62478c56ec`, "Sorry?" `girl_35f7a9db3d`.
- Qeyd: `audioFiles.ts` yenidən yaradılanda başqa agentlərin yarımçıq unit2/unit3/unit4 dəyişiklikləri də ona düşdü. Məsələn, "I'm from Georgia." girl. Onlar `build-lipsync.py`-ni yenidən işlətməlidir.

## 5. Sığma (müvəqqəti kopyada, `SCREENS_WAITING` söndürülmüş halda, web export, Playwright)
- Audit səhifəsi (U6 D2 əsas + 2-ci variant, 18 ekran) hər ölçüdə 0 problem verdi: 360×640, 360×740, 375×667, 390×844, 430×932. Sürüşmə, kəsik mətn və kiçik şəkil yoxdur.
- Real dərs axını da yoxlandı: yazılı sual → cavab → “Süd qat”/“Şəkər qat” → “Yeni fincan” → “Tessaya/İloraya ver” → son. 360×640, 390×844 və 430×932-də bütün vəziyyətlərdə sürüşən element tapılmadı.

## 6. Axın testi
- `check-screen-askact` → PASS, 11 zəmanət.
- Yeni **§5.8b** testi həqiqi `u6d2_c07` S2 kartını (`unit6.ts`) götürür. `SCREENS_WAITING` yalnız test daxilində söndürülür. Test real U6 D2-də yoxlayır:
  - kart `required` qalır, dərsin siyahıları dəyişmir;
  - yazılı suallar real `gradeText` ilə qiymətləndirilir: "Do you like milk, Tessa?" → düz, "Are you like milk?" → səhv, təkrar variantda "Do you like sugar?" → düz;
  - kanona görə düz hərəkət edilir;
  - `store()` → `finishLesson` keçir: tamamlanır, XP 30 = köhnə kart, `completedLessons` və `lessonProgress` yazılır, istifadəçi XP-si artır;
  - ilk səhv sualda: 1 qeyd, təkrar raundundan sonra tamamlanır, XP köhnə kartın səhv → düz yolu ilə eynidir.

## 7. Yoxlamalar
- `check-compile` (318), `check-screens`, `check-screen-askact`, `check-drawn`, `check-design-lesson`, `check-lesson-assets` və `build-ask-art --check` keçir.
- tsc (müvəqqəti kopyada, tam `node_modules`): yalnız köhnə 6 bazis xətası var, mənim fayllarımda xəta yoxdur.
- `check-all` səhvləri:
  - `check-remote-images` gözlənilən səhvdir: “REMOTE_IMAGES_BASE commit-ində 4 fayl yoxdur”. Commit-dən sonra koordinator bazanı dəyişməlidir.
  - Qalan 5 səhv başqa agentlərin yarımçıq `unit3/lesson5a` işindəndir (`u3d5a_c08`): `character-facts`, `error-kinds`, `lipsync`, `remote-audio`, `voice-identity`.

## 8. Ekran şəkilləri (deviceScaleFactor 2, müvəqqəti kopya)
- `scratchpad/shots/s2/s2_390x844_milk_3_pour.png` — süd tökülür.
- `scratchpad/shots/s2/s2_390x844_milk_5_done.png` — Tessa “No, I don't. Oh, thanks!”, südsüz qəhvə verilib.
- `scratchpad/shots/s2/s2_390x844_sugar_4_poured.png` — İlora, çay, şəkər qabı; çayın rəngi dəyişməyib.
- Hamısı bu qovluqdadır: `scratchpad/shots/s2/` (360×640, 390×844, 430×932; ask/act/pour/poured/done).

## 9. Hazırlıq
> **Yenilənib (18 Dek, `c61e0e79`):** S2 sonradan `SCREENS_WAITING`-dən çıxarılıb, aşağıdakı səbəblər aradan qalxıb (Tessa pozası, şəkər kubu, uzaqdan yükləmə). Bu bölmə tarixidir.

`SCREENS_WAITING`-dən çıxarılmayıb. Səbəblər:
- Tessanın son pozası gözlənilir;
- masa kodla çəkilib (ortaq, sahibin qaydası);
- 2 diktor səsi yazılmayıb;
- şəkillər hələ commit + `REMOTE_IMAGES_BASE` gözləyir.
