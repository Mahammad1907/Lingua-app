# Ekran mexanikaları və rejimlər (V2)

Bu sənəd yalnız spesifikasiyadır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.
Qərar sənədi `YENI_EKRANLAR_KATALOQU_V2.md`-dir (bundan sonra "kataloq"). Bu sənəd ona zidd deyil, onu açır.
Mövcud kod haqqında hər iddia faylda yoxlanıb. Fayl və sətir yanında yazılıb (repo vəziyyəti: 14 Dek 2026).
"Təxmin" yazılmayan rəqəmlər ya koddan, ya kataloqdan götürülüb.

---

## 0. Əsas prinsiplər

1. **Bir tapşırıq = bir nəticə = bir bacarıq.** Tapşırığın ID-si dəyişmir. Yeni ekran köhnə tapşırığı override xəritəsi ilə əvəz edir.
2. **Mövcud sistem dəyişmir.** Bal, XP, bonus, can, halqa əmsalları və təkrar intervalları olduğu kimi qalır. Yeni ekran nəticəni yalnız mövcud yollarla yazır:
   `store()`, `settleUnverified()`, `skipVoice()`, `leaveMissingPart()`, `update({ written: true })` (`src/components/design/DesignLesson.tsx:693–753, 900–971`).
3. **Expo Go-da danışıq bu gün yoxlanmır.** Cihazda tanıyıcı yoxdursa `HoldToTalk.tsx:31` yalnız səs yazır, `onRecording` (`DesignLesson.tsx:972`) onu dərhal "Yoxlanmadı" edir. Bulud tanıması yalnız köhnə `src/components/lesson/PacketLesson.tsx:285`-dədir. Ona görə hər danışıq ekranında tam yazılı yol var.
4. **AI yoxdur.** Hər yoxlama qaydadır: regex, variant, niyyət (intent) cədvəli.
5. **Müxtəliflik qaydaları** §5-dədir. Mərhələ 3 xəritəsi bu alqoritmlə yoxlanır.

---

## 1. Ümumi nəticə vəziyyətləri

### 1.1 Mövcud yazılış yolları (koddan)

| Yol | Harada | Nə edir |
|---|---|---|
| `store(id, correct, spoken, kind, partial)` | `DesignLesson.tsx:693` | `TaskRecord.first`, `assisted`, `help`, `partial` yazır. Dərsdə `recordTask` çağırır. Qaydalar (`rulesStore.recordTask`), səhv növləri (`kindRecord`, `src/utils/errorKinds.ts`), söz yaddaşı. Gündəlik təkrarda isə `verdicts` (cədvəl) |
| `settleUnverified(id, why)` | `DesignLesson.tsx:748` | `TaskRecord.unverified` (+ `technical`, `listeningUnverified`). Cəhddə `settlePacketTask('unverified')`. Verdikt yoxdur |
| `skipVoice()` | `DesignLesson.tsx:900` | `recordTask(null)` + `settlePacketTask('skipped')`, `TaskRecord.unverified` |
| `leaveMissingPart()` | `DesignLesson.tsx:965` | "Bir hissə qaldı" → "Davam et": `store(false, kind 'missing')`. Yazılı idisə `written` |
| yazılı cavab | `DesignLesson.tsx:957` | `update(id, { written: true })` |
| `TaskRecord` | `src/utils/designLesson.ts:365` | `first`, `assisted`, `review`, `unverified`, `listeningUnverified`, `technical`, `partial`, `help`, `written` |
| `taskStatus` | `designLesson.ts:470` | Müstəqil · Kiçik düzəliş · Köməklə · Yenidən məşq lazımdır · Yoxlanmadı |
| Dərsin sonu | `DesignLesson.tsx:586` (`finishLesson`) | təkrara qeydiyyat, halqa (`skillAnswers`, `:1572`), carry |
| XP | `src/store/userStore.ts:165–200` | dərs tamamlananda bir dəfə `LESSON_XP` = 20 (`src/utils/rewards.ts:3`). "Mükəmməl" +5 (`userStore.ts:185`). Gündəlik +10, seriya 3 gün +25, 7 gün +60, modul +100 |
| Can | `userStore.ts:155` | `recordTask(correct=false)` → `loseHeart()` |
| Tamamlanma | `userStore.ts:175` | tələb olunan hər ID ya həll olunub, ya `settled`-dir |
| Danışıq optional-dır | `designLesson.ts:109–114` | `voice` ID-ləri `optional` siyahısındadır |
| Gündəlik təkrar | `DesignLesson.tsx:295` | cəhd yox, XP yox, can yox. Verdikt → `recordResult` → `gradeReview` (`src/utils/smartReview.ts:109`) |
| Təkrar pillələri | `src/utils/spacedReview.ts:29–40` | qeydiyyat: çətin → sabah (pillə 0), qalan → 3 gün (pillə 1). Düz +1 pillə, səhv −2 |

### 1.2 Vəziyyətlər: ekranda nə görünür, nə yazılır

Nömrələr kataloqdakı kimidir. "Brif" sütunu brifin §10 siyahısıdır.

| # | Vəziyyət | Brif | Nə vaxt | Panel (`ResultPanel` tone) | `TaskRecord` | Cəhd (`userStore`) |
|---|---|---|---|---|---|---|
| 1 | Müstəqil düz | 1 | İlk cəhd, köməksiz. İpucu kömək sayılmır | correct, "Əla!" | `first:'correct'` | `recordTask(true)` |
| 2 | Köməklə düz | 2 | İlk söz, söz bankı, hədəfi azalt, nümunə, "Mətni göstər" (təklif, §1.6-1), söz mənası | correct, "Düzgündür" + "Köməklə" | `first:'correct'`, `assisted`, `help` 2–4 | `recordTask(true)` + `useHelp` |
| 3 | Kiçik düzəliş | (1-in alt növü) | be və ya apostrof sürüşməsi | partial (narıncı), "Fikrin aydındır!" | `first:'correct'`, `partial` | `recordTask(true, partial)` |
| 4 | Bir hissə qaldı | 5 | İki hissəli cavabın biri çatmır | partial (narıncı), ✓/○ siyahı | **heç nə** (cavab saxlanılır) | heç nə |
| 5 | Dil səhvi | 3 | Tipik səhv variantı (`kind`) və ya `other` | wrong, "Bir daha baxaq" + istiqamət | `first:'wrong'` | `recordTask(false)` |
| 6 | Situasiyaya uyğun deyil | 4 | Cavab başqa niyyətdir və ya situasiyaya ziddir | wrong, izah "Vəziyyətə diqqət" | `first:'wrong'`, kind `situation` / `reply` / `polite` | `recordTask(false)` |
| 7 | Yoxlanmadı | 6 | Səs tanınmadı (bax aşağı) | neutral, "Yoxlanmadı" + "Özünü dinlə" | `unverified` | `settlePacketTask('unverified')` |
| 8 | Texniki | 7 | Dinləmə səsi açılmadı | neutral + `lesson.result.technical` | `unverified`, `technical`, `listeningUnverified` | `settlePacketTask('unverified')` |
| 9 | Keçildi | 8 | "Keç" | — | `unverified` | `recordTask(null)` + `settlePacketTask('skipped')` |
| 10 | Hərəkətdə məşq səhvi | 9 | Soruş və et: sualdan sonra səhv hərəkət | neutral boz, "Bir də dinlə" | **heç nə** | heç nə |
| 10a | Məşq təkrarı yenə səhv | 9 | Dinlə və et: ilk cəhd yazılandan sonra təkrar cəhd səhv | neutral boz, "Doğru yer buradır" + "Bu, məşqdir. Nəticən dəyişmir." | **heç nə** | heç nə |

**Başlıq qaydası** (kataloq §5, sahib qərarı 15 dekabr 2026): qiymətləndirilən səhvdə (5, 6) hər ekranda "Bir daha baxaq". Boz məşq panelində (10, 10a) başlıq vəziyyətə uyğundur və növbəti addımı göstərir; qırmızı işarə, səhv səsi (`playWrongSound`) və xal itkisi yoxdur.

"Yoxlanmadı" nə vaxt olur (koddan):
- tanıyıcı yoxdur (Expo Go): `HoldToTalk.tsx:28–31` səsi yalnız yazır;
- proxy ünvanı yoxdur, sessiya yoxdur, səs 0.3 s-dən qısa və ya 20.5 s-dən uzundur, inam 0.35-dən aşağıdır (`src/utils/cloudSpeech.ts:20, 23, 33`);
- tanınan mətn heç bir qaydaya uyğun gəlmir: danışıqda `unknown` olur (`src/utils/packetAnswer.ts:97–100`), səhv yazılmır.
- İstisna: tanınan mətn tipik səhv variantına uyğundursa, bu real dil səhvidir (`designLesson.ts:255–258`).

### 1.3 Hər vəziyyətin sistemlərə təsiri

| # | XP / bonus / can | Halqa (`skillStore`) | Dərs sonu təkrar qeydiyyatı | Gündəlik təkrarda | Qayda, səhv növü, söz yaddaşı | İmtahan / Bacarıq yoxlaması |
|---|---|---|---|---|---|---|
| 1 | "Mükəmməl" bonus mümkündür | +1 | 3 gün (pillə 1) | +1 pillə | qayda +; növlər + ; təkrarda söz + | düz sayılır |
| 2 | bonus yoxdur (`a.assisted`) | +0.5 (`skills.ts:56`) | sabah | +1 pillə (mövcud, dəyişmir) | qayda +; növ yazılmır (`kindRecord` köməkli cavabı atır) | Kömək yoxdur |
| 3 | bonus yoxdur (`evidence.partial`) | +0.5 (`assisted \|\| partial`, `DesignLesson.tsx:1580`) | sabah | −2 pillə (`learnOk = false`, `:694, :731`) | qayda −; növ − (be / apostrophe); söz yaddaşı dəyişmir | imtahanda qismən yoxdur (`partialOpts`, `:773–774`) |
| 4 | — | — | — | — | — | imtahanda yoxdur: dərhal #5 (kind `missing`) |
| 5 | can −1; bonus yoxdur | +0 (cəmi +1) | sabah; dərs sonu təkrar raundu (`enqueue`, `:674`); 2 dəfə səhv → carry (`:641–646`) | −2 pillə, lapses +1 | qayda −; növ −; söz yaddaşı − | səhv sayılır |
| 6 | #5 kimi | #5 kimi | #5 kimi | #5 kimi | növ `situation` / `reply` / `polite` | səhv sayılır |
| 7 | can yox; bonus yoxdur (`firstCorrect` yoxdur) | sayılmır (`:1578`) | danışıq: qeydiyyat yoxdur (`:632`, `:637`). Dinləmədə "Mətni göstər" yoxlanmadı: sabah (`unverified` → çətin, `:634`) | dəyişmir (verdikt yoxdur) | heç nə | sayılmır. İmtahanda "≥60% yoxlanmış" şərtinə təsir edir (`:1552`) |
| 8 | #7 kimi | sayılmır | sabah | dəyişmir | heç nə | sayılmır |
| 9 | #7 kimi | sayılmır | qeydiyyat yoxdur ("Keç" yalnız danışıqdadır: `skipVoice`, `:900`, düymə `:1263`; danışıq `:632`-də çıxarılır) | dəyişmir | heç nə | sayılmır |
| 10, 10a | heç nə | heç nə | heç nə | heç nə | heç nə | — |

Qeydlər:
- "Mükəmməl" +5 yalnız bu halda verilir: heç bir kömək, qismən, transkript, texniki hal yoxdur və bütün tələb olunan **və optional** tapşırıqlar ilk cəhddə düzdür (`userStore.ts:185`).
- Danışıq tapşırıqları bu gün təkrara heç düşmür (`src/data/reviewSession.ts:28`, `DesignLesson.tsx:632, 637`). Sual 1 "bəli" olsa, §1.6-8 və §3.0.7-yə bax.

### 1.4 Dəyişdiricilər (ayrı vəziyyət deyil)

- **Yazılı alternativ.** Danışıq tapşırığına yazılı cavab: vəziyyət eyni qaydalarla verilir, `TaskRecord.written = true` olur. Halqada yazı sayılır (`DesignLesson.tsx:1579–1580`). Yazmaq kömək deyil (pilot qaydası, `:926–929`).
- **Hədəfdən kənar, amma düz.** #1 kimi yazılır. Altında neytral qeyd: "Dərsin ifadəsi: X". Qismən və köməklə deyil.
- **Tərəf-müqabilin reaksiyası.** Yalnız #1, #2, #3-dən sonra (`situationReply`, `designLesson.ts:442`). Səhvdən sonra reaksiya yoxdur.

### 1.5 Çox addımlı tapşırıqlar

- **Soruş və et (S2):** danışıq nəticəsi sual anında yazılır. Sonrakı hərəkət heç nə yazmır (#10).
- **Mini dialoq (S3):** bir nəticə. Birləşdirmə qaydası §3.3-də.
- **İki mesaj və Forma (W1):** mövcud `two` qaydası qalır. Hər sahə öz ID-si ilə yazılır (`gradeTwo`). Halqa və təkrar onları bir tapşırıq kimi birləşdirir (`skillAnswers`, `:1576`; `verdicts`, `:731`).

### 1.6 V2 üçün lazım olan kod dəyişiklikləri (formullar dəyişmir; aşağıdakı 1, 3, 5 və required/optional sürüşməsi istifadəçi qərarıdır)

Bu dörd bənd bal, halqa, təkrar və ya "Mükəmməl" bonusunun girişini dəyişir. Ona görə qərar verilməyib. Hər birində indiki davranış, V2 təklifi və açıq sual var.

1. **"Mətni göstər" — istifadəçi qərarı (Kataloq §12, sual 15).** İndi: dinləmədə mətn açılanda cavab "Yoxlanmadı" olur (`DesignLesson.tsx:866–869`, `settleUnverified` + `listeningUnverified`; Kömək qeydi "Dinləmə yoxlanmamış qalacaq.", `:1372`). Halqa onu saymır (`:1578`). Gündəlik təkrarda verdikt yoxdur. V2 təklifi (brif §10, kataloq): Köməklə, yəni `store(…)` + `assisted`. Onda halqaya +0.5 düşür (`skills.ts:56`) və gündəlik təkrarda verdikt yaranır. "Səs açılmır" (texniki) hər halda "Yoxlanmadı" qalır.
2. **Yazılı yol hər danışıq ekranında.** İndi "Yazaraq cavab ver" yalnız `task.situation` olan tapşırıqdadır (`:1265`).
3. **Bacarıq yoxlamasında yazılı cavab — istifadəçi qərarı (Kataloq §12, sual 17).** İndi: `saveCheck` elementin bacarığını yazır (`DesignLesson.tsx:609–610`, `i.skill`). Danışıq tapşırığına yazılı cavab orada danışıq kimi düşür. V2 təklifi: yazı kimi yazılsın, dərsdəki "yazılı = yazı" qaydası kimi (`:1579–1580`). Bu, halqanın girişini dəyişir.
4. **`isSpoken(task)`.** `type === 'voice'` yoxlamalarını bir yerə yığır (§3.0.5).
5. **İpucu — 6 mövcud tapşırıq üçün istifadəçi qərarı (Kataloq §12, sual 16).** V2 ekranlarında İpucu nəticəni dəyişmir (`hintAssists` yoxdur). İndi 6 tapşırıqda (review ilə 12 yer) `hintAssists: true`-dur və İpucu cavabı "Köməklə" edir (`DesignLesson.tsx:675`): `lesson1Design.ts:48/57/122/131`, `unit1/lesson4.ts:66/73`, `unit1/lesson6.ts:61/69`, `unit1/lesson7.ts:60/64`, `unit6/lesson4.ts:181/186` (pilot `u6d4_c08`). V2 ekranına keçəndə İpucudan sonra düz cavab Köməklə əvəzinə Müstəqil olur: halqa 0.5 əvəzinə 1 (`skills.ts:56`), dərs sonu qeydiyyatı sabah əvəzinə 3 gün (`DesignLesson.tsx:634`).
6. **İlk səhvdə düz cavab göstərilmir** (yalnız V2 ekranlarında). İndi səhv paneli cavabı dərhal verir (`:1311`, `answers`). Verdikt yenə ilk cəhddir.
7. **Bulud tanıması dərs ekranına qoşulur.** Nümunə `PacketLesson.tsx:275–296, 348`: bir dəfə razılıq ("Razıyam"), "Səs yoxlanılır…", tanınan mətn ("Belə eşitdik: …") və təsdiq ("Bəli, bunu dedim" / "Məni səhv eşitdi · Yenidən danış"). Proxy Supabase-ə daxil olmuş sessiya istəyir, yoxsa nəticə "Yoxlanmadı" olur (`cloudSpeech.ts:23`). Proxy README-si tələb edir: öyrənən tanınan mətni görür və qiymətdən əvvəl təsdiqləyir (`server/speech-proxy/README.md:3`).
8. **Danışıq gündəlik təkrara** (yalnız Sual 1 "bəli" olsa): `isSpoken` tapşırıqları qeydiyyatdan keçir. Təkrar kartı yazılı əkizdir: situasiya mesaja çevrilir (kanal mesaj olur), ona görə AGENTS 6 (üz-üzə → danış, mesaj → yaz) qorunur (§3.0.7).

Dürüst nəticələr (formul dəyişmir, təsir var):
- **Required ↔ optional sürüşməsi — istifadəçi qərarı (Kataloq §12, sual 18).** İndi `voice` ID-ləri optional-dır, qalanı tələb olunur (`designLesson.ts:111–112`). `isSpoken` ilə: danışıq ekranına keçən tələb olunan tapşırıq optional olur. Danışıqdan Dinlə / Oxu / Yaz-a keçən tapşırıq tələb olunur. Bu, dərsin tamamlanmasına (`userStore.ts:175`) və "Mükəmməl" bonusuna (`userStore.ts:185`) təsir edir. Köhnə məcburilik saxlanılsa: tələb olunan danışıq ekranına 7-ci xəritə dərsində yazılı cavab qəbul olunmur (`userStore.ts:150–151`).
- "Mükəmməl" bonus optional tapşırıqların da ilk cəhddə düz olmasını istəyir (`userStore.ts:185`). Expo Go-da danışıq "Yoxlanmadı" olduğu üçün danışıq payı artdıqca bu bonus az alınacaq. Yazılı yolla alına bilər.
- İmtahanı keçmək üçün tapşırıqların ≥60%-i yoxlanmış olmalıdır (`DesignLesson.tsx:1552`). Proxy yoxdursa və yazılı cavab sayılmırsa (Sual 11), danışıq payı 40%-dən çox olan imtahan keçilə bilməz. Bu, §5-də qaydadır (E2).

---

## 2. Kömək qaydaları

### 2.1 Pillələr

Mövcud şkala qalır: `HELP_LEVEL = { hint: 1, first: 2, options: 3, sample: 4 }` (`designLesson.ts:387`). `TaskRecord.help` yalnız saxlanır, onu heç nə oxumur (`designLesson.ts:378`).

| Ekran | Pillə 1 | Pillə 2 | Pillə 3 | Pillə 4 |
|---|---|---|---|---|
| İstehsal: Danış, Soruş və et, Mini dialoq, Yaz | İpucu (help 1) — **köməklə deyil** | İlk söz (help 2) — köməklə | Söz bankı, yalnız Yaz U1–U2 (help 3) — köməklə (Sual 20) | Nümunə və səs (help 4) — köməklə |
| Anlama: Dinlə və et, Oxu və et | İpucu (help 1) — **köməklə deyil** | Hədəfləri azalt 4→2 (help 3) — köməklə | Mətni göstər (dinləmə; təklif, Sual 15) / açar sözün mənası (oxu) (help 4) — köməklə | — |

Pillələrin qaydaları:
- **İpucu:** Azərbaycanca istiqamət. Cavabın ingiliscə sözünü vermir (AGENTS 21). `hintAssists` yazılmır, ona görə `useHelp` çağırılmır (`DesignLesson.tsx:783`).
- **İlk söz:** `firstWordOf` (`designLesson.ts:396`). Cavab 3 sözdən qısadırsa, ilk söz yes/no, ad, rəqəm, e-poçt və ya seçimdirsə, pillə atlanır. Başqa başlanğıc da düzdürsə "BELƏ BAŞLAYA BİLƏRSƏN" yazılır (`:1358`).
- **Söz bankı:** köhnə kafellər. Yalnız U1–U2-də Yaz ekranında. Bankdan qurulan cavab köməklədir. Brif söz kafellərini istəmir. Qalması açıq sualdır (Kataloq §12, sual 20).
- **Nümunə:** seçimli tapşırıqda hər seçimə bir nümunə (`SituationSpec.samples`, `sampleNote` `designLesson.ts:409`). Hər nümunənin səsi olmalıdır.
- **Hədəfləri azalt:** düz hədəf və data sırasında ilk yanlış hədəf qalır (`fewerOptions` məntiqi, `designLesson.ts:415`). Seçilmiş hədəf silinirsə seçim sıfırlanır (`DesignLesson.tsx:1345`).
- **Mətni göstər (dinləmə):** transkript açılır. İndi cavab Yoxlanmadı olur. V2 təklifi: köməklə (§1.6-1, Kataloq §12, sual 15).
- **Açar sözün mənası (oxu):** mövcud `lookUp` (`DesignLesson.tsx:1028`). Yeni söz vurğusu pulsuzdur, qalan sözün mənası köməklədir.

### 2.2 Pulsuz yardımlar (nəticəni dəyişmir)

- ▶ yenidən dinləmək (`DesignLesson.tsx:1340`).
- Sürət düyməsi 1 → 0.75 → 0.5 → 1.25 (`:207`), Yavaş düyməsi (`SlowButton`, `TaskScreens.tsx:128`).
- Mini dialoqda təmir ifadələri: "Sorry?", "Say that again, please.", "More slowly, please." (öyrədilmiş formalar; "Again, please." və "Slowly, please." də qəbul olunur, `unit1/lesson7.ts:6-7`).
- Yeni söz vurğusuna toxunmaq (`:1028`).
- "Yazaraq cavab ver" (yazmaq kömək deyil, amma bacarıq yazı olur).
- "Özünü dinlə" paneli və P1 (nəticə yazıldıqdan sonra açılır).

### 2.3 Səhvdən sonra

1. İlk səhv: verdikt yazılır (ilk cəhd). Panel düz cümləni vermir, istiqamət verir: `variant.short` və ya `ERROR_KIND_LABEL` (`errorKinds.ts:16`).
2. "Bir də cəhd et" — məşqdir. Verdikti dəyişmir (mövcud `voiceRetry` semantikası, `DesignLesson.tsx:917–921`).
3. İkinci səhv (məşq cəhdində): nümunə açılır.
4. Mini dialoqda da ilk cəhd həmişə yazılır: dil səhvi → Səhv, başqa niyyət → "situasiyaya uyğun deyil". Sonrakı bir neytral "Bir də de" yalnız məşqdir və nəticəni heç vaxt dəyişmir (§3.3).
5. Dərs sonu təkrar raundu qalır (`enqueue`, `:674`).
6. İmtahanda "Bir də cəhd et" yoxdur.

### 2.4 Dinləmə köməyi danışıq nəticəsini dəyişmir

- Soruş və et-də danışıq nəticəsi sual anında `store()` ilə yazılır və kart kilidlənir (mövcud `locked`, `:797`).
- Hərəkət fazasında ▶, Yavaş, "Mətni göstər" yalnız hərəkətə kömək edir. Heç biri `store()` çağırmır. Ona görə əvvəlki müstəqil danışıq nəticəsi dəyişmir.
- Ümumi qayda: nəticə yazıldıqdan sonra açılan heç bir kömək (P1, "Özünü dinlə", nümunəni dinlə) nəticəni dəyişmir.

### 2.5 Rejimə görə

| Harada | Kömək |
|---|---|
| Dərs | hamısı |
| Gündəlik təkrar | hamısı. 14+ günlük pillədə məqsəd sətri İpucuya köçür (§3.0.7) |
| İmtahan, Bacarıq yoxlaması | yoxdur (`DesignLesson.tsx:1070`, `!lesson.exam && !lesson.skillCheck`). Təkrar dinləmək var. "Mətni göstər" yoxdur. "Səs açılmır" (texniki) qalır |

### 2.6 Mövcud kodla müqayisə: nə "Köməklə" edir

| Kömək | İndi | V2 |
|---|---|---|
| İpucu | `hintAssists: true` olanda köməklə (`DesignLesson.tsx:675`) | V2 ekranlarında heç vaxt. 6 mövcud `hintAssists: true` tapşırığı: Sual 16 (§1.6-5) |
| İlk söz | köməklə (`:1343–1346`) | eyni |
| Variantları / hədəfləri azalt | köməklə (yalnız seçim tapşırığı) | eyni; lövhələrdə də |
| Nümunə | köməklə. U1 D1–D2-də nümunə ekrandadırsa da köməklə (`early`, `:297, :681`) | eyni (`modelOnScreen`) |
| Mətni göstər (dinləmə) | Yoxlanmadı (`:866–869`) | köməklə — təklif, Sual 15 |
| Söz mənası (yeni söz deyil) | köməklə (`:1028`) | eyni |
| Söz bankı | yox (kafel əsas idarəetmə idi) | köməklə, yalnız Yaz U1–U2 (Sual 20) |

---

## 3. Ekranlar və rejimlər

### 3.0 Ortaq model

#### 3.0.1 Rejim cədvəli (33 rejim)

"Giriş" sütunu §5-dəki ardıcıllıq qaydası üçündür: `mic` = mikrofon, `keyboard` = sistem klaviaturası, `tap` = ekranda toxunuş.

| Rejim id | Ad | Ekran | Bacarıq | İdarəetmə | Giriş | Məhdudiyyət |
|---|---|---|---|---|---|---|
| `S1.reply` | Cavab ver | S1 | danışıq | mic | mic | — |
| `S1.open` | Sən başla | S1 | danışıq | mic | mic | — |
| `S1.self` | Özün haqqında | S1 | danışıq | mic | mic | — |
| `S1.picture` | Şəkildən de | S1 | danışıq | mic | mic | — |
| `S1.relay` | Ötür | S1 | danışıq | mic | mic | U3 D5-dən |
| `S1.correct` | Düzəlt | S1 | danışıq | mic | mic | dərsdə ≤1; imtahanda yox |
| `S1.yourTurn` | Növbə sənindir | S1 | danışıq | mic | mic | "müstəqil" sayılması: Sual 7 |
| `S2.pick` | Soruş və seç | S2 | danışıq | mic + actionCards | mic | hədəf ≥3 (bəli/xeyr: 2, Sual 10) |
| `S2.note` | Soruş və qeyd et | S2 | danışıq | mic + keypad / letters / form | mic | — |
| `S2.prepare` | Soruş və hazırla | S2 | danışıq | mic + tray | mic | — |
| `S3.branch` | Budaqlanan söhbət | S3 | danışıq | mic + turns | mic | S3 hissədə ≤1 |
| `S3.open` | Sən başlat | S3 | danışıq | mic + turns | mic | S3 hissədə ≤1 |
| `S3.repair` | Başa düşmədim | S3 | danışıq | mic + turns | mic | U1 D7-dən |
| `S3.fix` | Düzəliş növbəsi | S3 | danışıq | mic + turns | mic | imtahanda yox |
| `L1.place` | Tap / yerləşdir | L1 | dinləmə | tap / place / map | tap | hədəf ≥3 |
| `L1.give` | Kimə? | L1 | dinləmə | give | tap | — |
| `L1.note` | Qeyd et | L1 | dinləmə | keypad / letters / form | tap (form: keyboard) | — |
| `L1.prepare` | Hazırla | L1 | dinləmə | tray | tap | — |
| `L1.final` | Son qərar | L1 | dinləmə | tap / tray | tap | U2-dən; hissədə ≤1 |
| `L1.contrast` | Fərqi eşit | L1 | dinləmə | tap / place / give | tap | əsasən pool |
| `R1.give` | Kimə? | R1 | oxu | give | tap | — |
| `R1.find` | Hara / hansı | R1 | oxu | tap / map / place | tap | — |
| `R1.latest` | Son vəziyyət | R1 | oxu | tap | tap | — |
| `R1.unanswered` | Cavabsız qalan | R1 | oxu | tap | tap | — |
| `R1.detective` | Detektiv | R1 | oxu | give / tap | tap | bölmədə ≤2; əsasən D8 |
| `W1.reply` | Cavab yaz | W1 | yazı | keyboard | keyboard | — |
| `W1.first` | İlk mesaj | W1 | yazı | keyboard | keyboard | — |
| `W1.voiceMsg` | Səsli mesaja yaz | W1 | yazı | keyboard | keyboard | — |
| `W1.two` | İki mesaj | W1 | yazı | keyboard | keyboard | — |
| `W1.form` | Forma | W1 | yazı | form | keyboard | — |
| `W1.caption` | Şəkil altı | W1 | yazı | keyboard | keyboard | — |
| `W1.relay` | Xəbər çatdır | W1 | yazı | keyboard | keyboard | U3 D5-dən |
| `W1.draft` | Qaralamanı düzəlt | W1 | yazı | draft | keyboard | U1 dərsləri: Sual 19 (brif: B1–B2-də yalnız təkrarda). U2: yalnız review və pool. U3+: dərsdə ≤1 (Sual 9). İmtahanda yox |

İdarəetmələr (13): `mic`, `keyboard`, `keypad`, `letters`, `tap`, `place`, `tray`, `give`, `form`, `actionCards`, `turns`, `draft`, `map`.
Yazılı yol: bütün danışıq rejimlərində var, nəticə **yazı** olur. Anlama rejimlərində yazılı yol yoxdur.

#### 3.0.2 Tip eskizi (TypeScript)

`BaseTask` export olunmur (`src/data/designLessonTypes.ts:22`). Ona görə yeni tip eyni fayla yazılır. Yalnız mövcud tiplər təkrar işlənir: `ChatLine`, `Who`, `PacketRule`, `Variant`, `SituationSpec`, `DrawnScene`, `DrawnSpot`, `PhotoSpec`, `ProfileRow`, `TwoField`, `TwoTask`, `WriteTask`, `ReviewOf`.

```ts
// designLessonTypes.ts-ə əlavə (eskiz, kod deyil)
import type { Skill } from '../utils/skills';                 // yalnız tip
import type { IntentId } from '../utils/screens/intents';    // yeni fayl (§3.3)

export type ScreenId = 'S1' | 'S2' | 'S3' | 'L1' | 'R1' | 'W1';
export type ModeId =
  | 'S1.reply' | 'S1.open' | 'S1.self' | 'S1.picture' | 'S1.relay' | 'S1.correct' | 'S1.yourTurn'
  | 'S2.pick' | 'S2.note' | 'S2.prepare'
  | 'S3.branch' | 'S3.open' | 'S3.repair' | 'S3.fix'
  | 'L1.place' | 'L1.give' | 'L1.note' | 'L1.prepare' | 'L1.final' | 'L1.contrast'
  | 'R1.give' | 'R1.find' | 'R1.latest' | 'R1.unanswered' | 'R1.detective'
  | 'W1.reply' | 'W1.first' | 'W1.voiceMsg' | 'W1.two' | 'W1.form' | 'W1.caption' | 'W1.relay' | 'W1.draft';
export type Control = 'mic' | 'keyboard' | 'keypad' | 'letters' | 'tap' | 'place' | 'tray' | 'give'
  | 'form' | 'actionCards' | 'turns' | 'draft' | 'map';
/** Görünüşdür, rejim deyil. Üz-üzə, telefon, video, səsli mesaj → danışıq; çat → yazı. */
export type Channel = 'face' | 'phone' | 'video' | 'voiceMsg' | 'chat';
export type FocusTag = 'teen-ty' | 'he-she' | 'on-under';

/** Səslənən sətir (mövcud ChatLine). hidden: mətn cavabdan sonra açılır. Səs rolu voiceRole.ts qaydası ilə. */
export interface Line extends ChatLine { hidden?: true }

/** İstehsal hədəfi: Danış, Soruş və et (sual), Mini dialoq (növbə), Yaz. */
export interface Produce {
  rule: PacketRule;                        // answers, goals (mövcud niyyətlər), pattern (öz məlumat), exact
  intents?: IntentId[];                    // yeni niyyətlər
  variants?: Variant[];                    // növbə səviyyəsi (Mini dialoq); yoxdursa task.variants
  parts?: SituationSpec['parts'];          // "Bir hissə qaldı" — yalnız iki hissəli cavab
  replies?: SituationSpec['replies'];      // reaksiya: yalnız düz və qismən cavabdan sonra
  samples: string[];                       // Kömək 4: hər seçimə bir nümunə, hər birinin səsi var
  target?: { pattern: string; label: string };  // alt hədəf (dərsin forması); uyğun deyilsə "Dərsin ifadəsi: X"
  modelOnScreen?: true;                    // ilk istehsal: nümunə ekranda → ən çox "Köməklə"
}

/** Hərəkət lövhəsi: Dinlə və et, Oxu və et, Soruş və et-in 2-ci fazası. Etiketlər Azərbaycanca və ya şəkil. */
export interface Target { id: string; label: string; art?: string }
export type Board =
  | { kind: 'tap'; targets: Target[]; answer: string; scene?: SceneRef }
  | { kind: 'give'; items: Target[]; people: Target[]; answers: Record<string, string> }  // əşya → adam
  | { kind: 'place'; items: Target[]; drawn: DrawnScene; answers: Record<string, string> } // əşya → yer
  | { kind: 'tray'; items: Target[]; need: string[] }                                     // hazırla
  | { kind: 'keypad'; label: string; answer: string }
  | { kind: 'letters'; label: string; letters: string[]; answer: string }
  | { kind: 'form'; rows: ProfileRow[] }
  | { kind: 'map'; map: 'neighbours' | 'world'; answer?: string; items?: Target[]; answers?: Record<string, string> }; // tək cavab və ya qeyd → yer

export type UnitThemeId = 'party' | 'reception' | 'club' | 'album' | 'lostFound' | 'breakfast';
export type SceneRef = { theme: UnitThemeId; spot?: string } | { drawn: DrawnScene } | { photo: PhotoSpec };
export interface StoryBeat { line: string; step: number; of: number }        // §4.2
export interface Secret { line: Line; fact: string }                          // fact = Target.id və ya dəyər
export interface ReadText { kind: 'msg' | 'note' | 'sign' | 'form' | 'card'; from?: Who; lines: string[] }
export interface FactCard { label: string; shown: string; right: string }    // Düzəlt: kartdakı səhv fakt
export interface Draft { text: string; wrong: string; right: string; kind: ErrorKind; pragmatic?: true }

interface ScreenBase extends BaseTask {   // BaseTask: id, number, title, prompt (= situasiya), hint, why,
  type: 'screen';                         //   variants, speaker, heard, scenes, context, choices
  screen: ScreenId; mode: ModeId;
  skill: Skill;                           // MODE[mode].skill ilə eyni olmalıdır (check-screens)
  channel?: Channel; scene?: SceneRef; story?: StoryBeat; focus?: FocusTag;
  group?: string;                         // bir söhbətin bölünmüş kartları (məs. d1_c11a/b) — §5 istisnası
  ladder?: { channel?: ReviewOf<ScreenTask>; face?: ReviewOf<ScreenTask> }; // 7 və 14 günlük versiya, könüllü
}
export type ScreenTask =
  | ScreenBase & { screen: 'S1'; partner?: Line; say: Produce; source?: Line; card?: FactCard; photo?: PhotoSpec }
  | ScreenBase & { screen: 'S2'; partner?: Line; ask: Produce; secrets: Secret[]; board: Board; react?: Line }
  | ScreenBase & { screen: 'S3'; dialog: DialogueSpec }
  | ScreenBase & { screen: 'L1'; lines: Line[]; board: Board; react?: Line; facts?: Secret[]; firstSaid?: string }
  | ScreenBase & { screen: 'R1'; texts: ReadText[]; board: Board; react?: Line }
  | ScreenBase & { screen: 'W1'; chat?: NonNullable<WriteTask['chat']>; write?: Produce;
      fields?: TwoField[]; form?: TwoTask['form']; thread?: TwoTask['thread'];
      photo?: PhotoSpec; source?: ReadText; draft?: Draft; bank?: string[] };

// DesignTask birliyinə ScreenTask əlavə olunur. TaskWithReview (designLessonTypes.ts:257) onda
// avtomatik `review?: ReviewOf<ScreenTask>` verir.
```

`DialogueSpec` §3.3-dədir.

#### 3.0.3 Override xəritəsi və bayraq

```ts
// src/data/screens/overrides/u1.ts … u6.ts
export const U1: Record<string /* tapşırıq ID */, ScreenTask & { review?: ReviewOf<ScreenTask> }> = { /* … */ };
// src/config/screensPilot.ts
export const SCREENS_ON: Partial<Record<number /* bölmə */, true>> = {};   // əvvəlcə boş
export const SCREENS_OFF_IDS = new Set<string>();                          // bir ID-ni köhnəyə qaytarmaq
// src/data/designLessons.ts:18:  …map(withExplains).map(withKindTags).map(withScreens)
```

- `withScreens` yalnız açıq bölmələrdə işləyir. Kartı və pool tapşırığını `{ ...override, id, number }` ilə əvəz edir. ID və nömrə köhnədən gəlir.
- `withKindTags`-dan **sonra** gəlir: `KIND_TAGS` açarları köhnə tapşırıqlara yazılıb (`src/data/errorKindTags.ts:5–6`). Yeni ekranlar kind-ı variantın özündə daşıyır.
- Bayraq modul sabitidir. Dəyişiklik OTA ilə gəlir. Runtime keçid yoxdur.
- Yoxlama skriptləri **iki yığımı** yoxlayır: bayraq bağlı və açıq (`buildDesignLessons({ screens })`). Belə ki, köhnə kart da, yeni ekran da həmişə yaşıl qalır.
- Review, Bacarıq yoxlaması, mixed, carry dəyişdirilmiş dərsi avtomatik götürür, çünki hamısı `designLessons`-dan oxuyur.
- `TASK_WORDS` avtomatik deyil: o, generasiya olunan fayldır (`src/data/taskWords.ts:1–3`). Dəyişiklikdən sonra `node scripts/build-task-words.cjs` ilə yenidən qurulmalıdır. Yoxsa `check-word-memory` səhv verir. Eyni ID iki versiyada başqa sözlər soruşa bilər. Ona görə ya hər bayraq vəziyyəti üçün ayrıca qurulur, ya da hər iki versiya əhatə olunur.
- İmtahanlar ən sonda çevrilir (kataloq §9).

#### 3.0.4 ScreenHost və nəticə hesabatı

`DesignLesson`-da bir erkən budaq: `task.type === 'screen'` → `<ScreenHost>`. Mühərriklər nəticəni özü yazmır. Yalnız `report(outcome)` çağırır:

```ts
type Outcome =
  | { kind: 'graded'; status: 'correct' | 'partial' | 'wrong'; error?: ErrorKind; input: 'spoken' | 'written' | 'tap' }
  | { kind: 'held' }                               // Bir hissə qaldı: heç nə yazılmır
  | { kind: 'unverified'; why: 'speech' | 'technical' }
  | { kind: 'skipped' }
  | { kind: 'practice' };                          // məşq cəhdi, S2 hərəkət səhvi: heç nə
```

| Outcome | Host nə çağırır |
|---|---|
| `graded` | `store(id, status !== 'wrong', input === 'spoken', error, status === 'partial')`. `input === 'written'` və `isSpoken(task)` → `update(id, { written: true })` |
| `unverified: speech` | `settleUnverified(id)` |
| `unverified: technical` | `settleUnverified(id, { technical: true, listeningUnverified: true })` |
| `skipped` | `skipVoice` yolu: `recordTask(null)` + `settlePacketTask('skipped')` + `unverified` |
| `held`, `practice` | heç nə |

- `assisted`-i host hesablayır (`evidence()`, `DesignLesson.tsx:679`): help ≥2, söz bankı, "Mətni göstər" (Sual 15 "bəli" olarsa), söz mənası (`peeked`), `modelOnScreen`.
- Hər tapşırıq `graded` / `unverified` / `skipped`-i ən çox bir dəfə göndərir. İkincisi atılır (mövcud `locked`, `DesignLesson.tsx:797`).

#### 3.0.5 `isSpoken` və bacarıq

```ts
export const isSpoken = (t: DesignTask) =>
  t.type === 'voice' || (t.type === 'screen' && MODE[t.mode].skill === 'speaking');
```

`type === 'voice'` yoxlamaları bu yerlərdədir və `isSpoken`-ə keçməlidir:
`src/data/reviewSession.ts:28` · `DesignLesson.tsx:136, 149, 632, 637, 643` · `designLesson.ts:111–112` · `src/utils/skills.ts:45, 119` · `src/utils/mixedPractice.ts:35`.
ScreenHost dərs ekranının Kömək və düymələrini təkrar işlədəcək. Ona görə bunlar da:
- `DesignLesson.tsx:320` — `listeningTask = audio && type !== 'voice'`. `textHelpActive` və `partialOpts` ondan asılıdır. Səsli tərəf-müqabili olan danışıq ekranı dinləmə sayılmamalıdır.
- `DesignLesson.tsx:1070` (Kömək düyməsi), `:1263` ("Keç"), `:1265` ("Yazaraq cavab ver").
- `src/utils/designLesson.ts:425–428` — `helpSteps` (İlk söz və Nümunə pillələri).
- `src/utils/progressInsights.ts:37` — `phraseOf`: `screen` budağı lazımdır (məşq olunan ifadə, məs. `say.rule.answers[0]`).

Digər yerlər:
- `skillOf` (`skills.ts:23`): `screen` → `MODE[mode].skill`. Səs olub-olmaması bacarığı dəyişmir.
- `TASK_TYPES` (`designLesson.ts:84`) və `skills.ts:38–39`-dakı ikinci `isTask` siyahısı: `'screen'` əlavə olunur.
- `VoicedTask` (`src/utils/voiceRole.ts:10`): `screenLines(task)` çıxarıcısı. Bunu `build-audio-manifest`, `check-recorded-audio` oxuyur.
- `check-taught.cjs`-dəki `asks()` (`:35`) tip-tip işləyir. `screen` budağı **mütləq** əlavə olunmalıdır. Yoxsa yeni ekranlar yoxlanmadan keçər, bu isə yoxlamanı zəiflətmək olar (AGENTS 10). Eyni qayda `scripts/lib/task-words.cjs` (`TASK_WORDS`) üçündür.

#### 3.0.6 İstehsal cavabının yoxlama sırası (Danış, Soruş və et, Mini dialoq, Yaz)

Mövcud `gradeText` (`designLesson.ts:245`) və `assessPacketAnswer` (`packetAnswer.ts:112`) əsasdır. Sıra:

1. Boş → heç nə.
2. Təmir niyyəti (yalnız Mini dialoq): mövcud `repeat`, `slow`, `dontUnderstand`, `sorry` regex-ləri (`packetAnswer.ts:28–60`) → sətir yavaş təkrarlanır, heç nə yazılmır.
3. `rule.pattern` (öz məlumat) → düz (`packetAnswer.ts:118`).
4. Hədəf (`answers`, `goals`, `intents`) → düz. `target` uyğun deyilsə → düz + "Dərsin ifadəsi: X".
5. Kiçik düzəliş (`partialOf`: be, apostrof; yalnız dərsdə və təkrarda) → qismən.
6. `parts` var və yalnız bir hissə deyilib → Bir hissə qaldı (variant kind `missing`, `isMissingPart`, `designLesson.ts:468`).
7. Tipik səhv variantı (`pattern` / `words` / `goal` + `kind`) → səhv. Danışıqda da səhvdir (`designLesson.ts:255–258`). `written: true` variant yalnız yazıda işləyir (`designLessonTypes.ts:18–20`).
8. Başqa tanınan niyyət → situasiyaya uyğun deyil. Bütün ekranlarda ilk cəhd belə yazılır. Mini dialoqda sonra bir dəfə neytral "Bir də de" var: bu, yalnız məşqdir, nəticəni heç vaxt dəyişmir.
9. Heç nə uyğun deyil: danışıqda **Yoxlanmadı** (`packetAnswer.ts:100`), yazıda səhv (`other`, `commonSlip`).

Qaydalar:
- Hər spesifik səhv variantında `kind` var (`check-error-kinds`).
- Ziddiyyət variantları yazılır (məs. tok olduğun halda "Yes, please.") → kind `reply` və ya `situation` (AGENTS 21).
- "be" hədəfli dərsdə be variantları `kind: 'be'` daşıyır (`partialOf` ondan asılıdır, `beTargetOf`, `DesignLesson.tsx:775, 1558`).

#### 3.0.7 Review versiyası və versiya pilləkəni

`review` sahəsi (555 versiya üçün):
- Ekran, rejim və bacarıq əsas tapşırıqla eynidir.
- Ən az biri dəyişir: adam, yer, fakt və ya polyarlıq (bəli/xeyr).
- Əvvəlki tapşırığa istinad yoxdur: `LOCAL_REF` (`mixedPractice.ts:13`) review mətnində olmamalıdır.
- Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır, heç vaxt dəyişmir. Dəyişən sirr və fakt hovuzu yalnız adsız tanışlar (`strangerF` / `strangerM`) üçündür.
- Adsız tanışda review-un sirr və fakt siyahısı öz siyahısıdır (əsasla eyni deyil). Ona görə "təkrarda başqası gəlir" heç nə saxlamadan təmin olunur.

Versiya pilləkəni (`buildReviewLesson`, `reviewSession.ts:34`, element göstəriləndə `item.stage`-ə görə):

| Pillə (`item.stage`) | Gün | Göstərilən versiya |
|---|---|---|
| 0 | 1 | `review` |
| 1 | 3 | `review`, sirr/fakt toxumu = gün (başqa situasiya; yalnız adsız tanışda) |
| 2 | 7 | `ladder.channel` varsa (üz-üzə ↔ telefon/video; çat ↔ səsli mesaj). Danışıq tapşırığı üçün bu, qısa Mini dialoq da ola bilər (bacarıq eyni). Yoxdursa `review` |
| 3 | 14 | `ladder.face` varsa (yeni personaj). Məqsəd sətri (`prompt`-un 2-ci sətri) İpucuya köçür, tam gizlənmir |
| ≥4 | 30 | əsas versiya, `modelOnScreen` söndürülür |

- Pillə yalnız versiyanı seçir. `registerItem`, `gradeItem`, intervallar dəyişmir (`spacedReview.ts:29–40`).
- V2 versiyası yoxdursa köhnə review göstərilir (`reviewTask`, `designLesson.ts:99`).
- Bacarıq yoxlamasında əsas/review növbəsi olduğu kimi qalır (`skills.ts:131`).
- Danışıq review-u (Sual 1 "bəli"): yazılı əkiz. Eyni ekran və rejimdir, amma situasiya mesaja çevrilir (kanal mesaj olur). Belə ki, AGENTS 6 (üz-üzə → danış, mesaj → yaz) qorunur. Cavab yazılır, nəticə yazıdır (`written`). ID və cədvəl dəyişmir.

#### 3.0.8 Ortaq yoxlamalar

Yeni `scripts/check-screens.cjs` (hər iki yığımda):
1. Hər override açarı mövcud dərs və ya pool ID-sidir. ID təkrarlanmır.
2. `skill === MODE[mode].skill`. `review` və `ladder` eyni bacarıqdadır. `review` eyni ekran və rejimdədir.
3. Situasiya (`prompt`) ≤3 sətirdir.
4. Situasiya cavabı vermir: `rule.answers` və `samples` situasiyada dırnaqda yoxdur. Gizli fakt (`secrets`, `facts`, `hidden` sətir) situasiyada yoxdur.
5. Hər səslənən sətir `audio/audio_manifest.json`-da düz rolda var ("səs = kimlik"). Deny-list sətri heç vaxt səslənmir.
6. İpucu cavabın ingiliscə sözünü vermir. `hintAssists` yoxdur.
7. Hər nümunə qəbul olunur (`gradeText` ilə düz çıxır).
8. Review: `LOCAL_REF` yoxdur; ən az bir fərq var.
9. Rejim məhdudiyyətləri (bölmə/dərs başlanğıcı, imtahanda qadağa) — §3.0.1 cədvəli.

Mövcud yoxlamalar `screen` budağı ilə genişlənir (heç biri zəiflədilmir): `check-taught`, `check-parts`, `check-error-kinds`, `check-placeholders` ("…" yoxdur), `check-cities` (yalnız Bakı), `check-recorded-audio`, `check-wrong-answers`, `check-quality` (Q1: başqa yazılış da düzdür), `check-partial`, `check-help`, `check-situation` (üz-üzə → danış, mesaj → yaz), `check-skills`, `check-spaced`, `check-smart-review`.
`check-situation-pilot.cjs`: `u6d4_c08` `S1.reply`-ə keçəndə onun iddiaları `check-screens`-ə köçür. Heç biri silinmir.

---

### 3.1 S1 — Danış

**Bacarıq:** danışıq. Yazılı yol → yazı (`written`).
**İdarəetmə:** mikrofon (`HoldToTalk`). Yazılı yolda `Field`.
**Vəziyyətlər:** 1–7, 9. Bir hissə qaldı yalnız `parts` olanda. 8: tərəf-müqabilin səsi açılmasa mətni görünür, danışıq adi qaydada qiymətlənir (V2 qaydası: danışıq tapşırığı dinləmə nəticəsi yazmır). Mikrofon açılmasa → `notices.micFailed`, nəticə Yoxlanmadı.

**Axın:**
1. `intro`: situasiya, tərəf-müqabil kartı (kanal görünüşü). `partner` varsa bir dəfə avtomatik səslənir.
2. `listen`: ▶ və Yavaş pulsuz.
3. `speak`: öyrənən mikrofonu basır.
   - Tanıyıcı/proxy yoxdur və ya Supabase sessiyası yoxdur → `unverified`.
   - Proxy var və öyrənən Supabase-ə daxil olub (`cloudSpeech.ts:23`) → ilk dəfə razılıq, "Səs yoxlanılır…", tanınan mətn göstərilir ("Belə eşitdik: …").
   - Təsdiq: "Bəli, bunu dedim" → yoxlama (§3.0.6). "Məni səhv eşitdi · Yenidən danış" → heç nə yazılmır (`PacketLesson.tsx:348`; README: təsdiqsiz qiymət yoxdur, `server/speech-proxy/README.md:3`). Bu addım S2 sualında və hər S3 növbəsində də var.
4. `graded`: #1, #2, #3, #5, #6 paneli. #1–#3-dən sonra reaksiya (`replies` / `reply`).
5. `held`: Bir hissə qaldı. Öyrənən yalnız qalan hissəni deyir → `joinSituation` (`designLesson.ts:455`) → `graded`. "Davam et" → #5 (kind `missing`).
6. `unverified`: "Özünü dinlə" paneli. Öz yazın ▶, nümunə ▶. Əsas düymə "Davam et" (→ `settleUnverified`). İkinci düymə "Yazaraq yoxlat" (→ `typing`). Həmçinin "Yenidən danış" və P1 linki.
7. `typing`: `Field` → Yoxla → `graded` (`written`).
8. `retry`: səhvdən sonra bir məşq cəhdi. İkinci səhvdə nümunə.
9. `skipped`: "Keç" (mövcud, `DesignLesson.tsx:1263`).

**Ümumi sahələr:** `partner?`, `say: Produce`, `channel`, `choices` (məhdud seçim, `designLessonTypes.ts:44`).
**Qiymətləndirmə:** §3.0.6.

**Mövcud kod:** `HoldToTalk.tsx`, `VoiceOrb.tsx`, `SituationTalk` / `WaitBubble` / `SayBubble` (`TaskScreens.tsx`), `CallPanel` / `SituationCard` (`parts.tsx`), `PhotoCard.tsx`, `DrawnScene`, `ResultPanel` (checklist var, `LessonSheets.tsx:37`), `gradeText`, `joinSituation`, `situationParts`, `situationReply`.
**Çatışmayan kod:** ScreenHost, bulud tanımasının qoşulması (§1.6-7), "Özünü dinlə" paneli (öz səsin + nümunə), hər tapşırıqda yazılı yol, kanal görünüşləri (`CallPanel` var, danışıq tapşırığına qoşulmayıb), Düzəlt kartı, "tərəf-müqabil görmür" kartı.

| Rejim | Nə vaxt | Əlavə sahələr | Qiymət xüsusiyyəti | Review | Xüsusi yoxlama |
|---|---|---|---|---|---|
| `S1.reply` Cavab ver | Tərəf-müqabil sual, təklif və ya salam deyir. Öyrənən cavab verir | `partner` (məcburi), `say.parts` (iki hissəli), `say.replies`, `choices` | §3.0.6. Ziddiyyət → `reply`/`situation` | Başqa adam və ya təklif. Polyarlıq dəyişə bilər | hər seçim düzdür (check-free-answers tipli) |
| `S1.open` Sən başla | Söhbəti öyrənən açır: salam, "Excuse me", xahiş, təşəkkür | `partner` yoxdur (audio yoxdur = öyrənən başlayır, `designLessonTypes.ts:113`), `react` | Niyyət (`greet`, `attention`, `thanks`, `politeName`…). Səhv anın ifadəsi → `situation` | Başqa adam, başqa an | situasiya "salam ver" deyə bilər, "Hello de" deyə bilməz |
| `S1.self` Özün haqqında | Ad, ölkə, yaş, dil | `say.rule.pattern` (öz məlumat), `choices`, `say.target` | Həqiqi və ya uydurma dəyər qəbuldur. Yalnız ingiliscə yoxlanır. Ad və rəqəm İlk söz vermir | Başqa soruşan, başqa kanal | pattern ≥3 fərqli dəyəri qəbul edir; Azərbaycan şəhəri yalnız Baku |
| `S1.picture` Şəkildən de | Şəkil səndədir, tərəf-müqabil görmür | `scene` və ya `photo`, `partner` (sual), `say.rule` (fakt regex-ləri), `say.replies` (tərəf-müqabil hərəkət edir) | Bir neçə mənaca düz forma qəbuldur. Yer sözü səhvi → `preposition`. Başqa əşya → `situation` | Başqa əşya və ya yer (fakt hovuzu) | şəkildəki fakt `rule`-da var; sual faktı vermir |
| `S1.relay` Ötür | U3 D5-dən. A ingiliscə deyir, sən B-yə çatdırırsan | `source: Line` (eşidilən), `partner` (B) | Əvəzlik → `pronoun`. am/is/are → be. Fakt səhvi → `situation`. Azərbaycanca cümlə tərcüməsi yoxdur | Başqa adam, cins dəyişir (he ↔ she) | U3 D5-dən; `source` heç bir qəbul olunan cavaba bərabər deyil |
| `S1.correct` Düzəlt | Tərəf-müqabil kartda səhv fakt yazıb. Dərsdə ≤1 | `card: FactCard` (neytral rəng), `partner` (məs. "Thirty?"), `say.parts` = [inkar, düz fakt] | Yalnız "No." → Bir hissə qaldı. Səhv faktı təkrarlamaq → `situation` | Başqa fakt (ad, nömrə, ölkə) | `card.shown ≠ card.right`; 2 hissə; imtahanda yox; mikrofon tapşırığından dərhal sonra yox (§5) |
| `S1.yourTurn` Növbə sənindir | Köhnə "Dinlə və təkrarla" (27) əvəzi. Başqa adamın başqa cümləsi eşidilir, sonra öz cümlən | `source: Line` (nümunə adam), `partner` | §3.0.6. Tələffüz işi P1-ə keçir | Başqa adam, başqa dəyər | `source` normallaşdırılmış mətni heç bir qəbul olunan cavaba bərabər deyil |

Nümunələr kataloqdadır: `u6d6_c11` (`S1.reply`).
`S1.correct` üçün qayda: qəsdən səhv anlama real "Yoxlanmadı" ilə qarışmasın. Səhv yalnız kartda görünür, səs paneli ilə yox.

---

### 3.2 S2 — Soruş və et

**Bacarıq:** danışıq (yalnız sual addımı). Yazılı yol → yazı. Hərəkət addımı yazılmır.
**İdarəetmə:** mikrofon + `actionCards` / `keypad` / `letters` / `form` / `tray`.
**Vəziyyətlər:** sual addımında 1–3, 5–7, 9. Hərəkət addımında 10. Bir hissə qaldı yoxdur (sual bir hissədir).

**Axın:**
1. `intro`: situasiya. Gizli kart boz skeletdir. Hərəkət kartları bağlıdır.
2. `ask`: öyrənən soruşur (səslə və ya yazılı).
   - Düz / qismən / köməklə → nəticə **indi yazılır**, kart kilidlənir → 3.
   - Dil səhvi → nəticə yazılır (#5). İstiqamət çıxır. "Bir də soruş" məşqdir. İkinci səhvdə nümunə. Düz sualdan sonra → 3.
   - Başqa məlumatı soruşmaq → #6 yazılır. Tərəf-müqabil "Sorry?" deyir (və ya həmin sualın qeydə alınmış cavabını). Yenidən soruş (məşq).
   - Natamam sual ("Name?") → #5, kind `question`, ayrıca izah: "Tam sual qur".
   - Yoxlanmadı → panel: "Yenidən danış" / "Yazaraq soruş" / "Davam et". "Davam et" → `settleUnverified`. Tərəf-müqabil yenə cavab verir (kanonik). Hərəkət məşq kimi davam edir.
   - İmtahanda: məşq cəhdi yoxdur. Səhvdən sonra da tərəf-müqabil cavab verir, hərəkət məşqdir.
3. `answer`: tərəf-müqabil sirri deyir. Mətn gizlidir (`hidden`).
4. `act`: öyrənən hərəkət edir → Yoxla.
   - Düz → transkript açılır, reaksiya (`react`).
   - Səhv → neytral boz "Bir də dinlə": ▶ → Yavaş → "Mətni göstər". Heç nə yazılmır (#10). Düz olana qədər və ya "Davam et" (düz hərəkət göstərilir).
   - Səs açılmadı → transkript açılır, hərəkət məşq kimi davam edir. Danışıq nəticəsinə təsir yoxdur.
5. `done`.

**Sahələr:** `ask: Produce`, `partner?` (məs. "Hi!"), `secrets: Secret[]` (adsız tanışda ≥2, ideal ≥3, hamısı eyni rolda qeydə alınmış; adlı personajda 1, kanon), `board: Board`, `react?`.

**Sirr seçimi:** yalnız adsız tanışda (`strangerF` / `strangerM`): `pick(secrets, seed)`. Toxum: dərsdə cəhd ID-si (`beginLesson` onu qaytarır, `userStore.ts:30`), təkrarda gün. Review öz `secrets` siyahısını daşıyır. Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır, heç vaxt dəyişmir.

**Qiymətləndirmə:** sual — §3.0.6. Hərəkət — lövhə yoxlaması (mövcud `gradeSlots` məntiqi, `designLesson.ts:283`), yalnız ekran üçün.

**Mövcud kod:** `HoldToTalk`, `ProfileCard` (`NewTaskScreens.tsx:366`), `PhotoCard`, `SceneSpots`, `PhoneKeypad`, `LetterBoard`, `FormSheet` (`TaskScreens.tsx:1270, 1292, 1320`), `TableArt`, `SortBoard`, `ResultPanel`.
**Çatışmayan kod:** iki fazalı ActEngine, gizli kart skeleti, sirr seçicisi, boz "Bir də dinlə" paneli.

| Rejim | Nə vaxt | Lövhə | Nümunə | Review |
|---|---|---|---|---|
| `S2.pick` Soruş və seç | Adamı, yeri və ya kartı tapmaq | `tap` / `give` (`actionCards`) | `d3_c10`: ad kartları Nora, Anna, Sara (kataloq) | Başqa adam, başqa ad siyahısı (qadın səsi → qadın adları) |
| `S2.note` Soruş və qeyd et | Nömrə, hərflər və ya forma | `keypad` / `letters` / `form` | Telefon nömrəsi, hərf-hərf soyad | Başqa nömrə və ya ad. Hər rəqəm və hərf səsi qeydə alınmış olmalıdır |
| `S2.prepare` Soruş və hazırla | Sini və ya çanta | `tray` | Pilot `u6d2_c07`: Tessa, süd (brif §3). Tessanın cavabı sabit kanon faktıdır | İlora, şəkər (brif §3). İloranın cavabı da sabitdir |

**Xüsusi yoxlamalar (`check-screens`):**
- Adsız tanışda `secrets` ≥2 və hamısının səsi var. Review siyahısı əsasla eyni deyil.
- Situasiya sirri vermir.
- Hər sirrin hədəfi lövhədədir. Hədəf ≥3 (bəli/xeyr qərarında 2 — Sual 10).
- Adlı personajda sirr sabit və kanonda qeydiyyatlıdır (yeni `check-canon.cjs`, kataloq §3). Dəyişən sirr yalnız adsız tanışda.
- Səs = kimlik: `d3_c10` review-dakı "I'm Murad. Nice to meet you!" qadın səsindədir → istifadə olunmur və ya `strangerM` ilə yenidən yazılır (kataloq).

---

### 3.3 S3 — Mini dialoq

**Bacarıq:** danışıq. Hər hansı qiymətli növbə yazılıdırsa → bütün tapşırıq yazı (`skillAnswers`-dəki `some(written)` qaydası, `DesignLesson.tsx:1580`).
**İdarəetmə:** mikrofon + `turns`.
**Vəziyyətlər:** 1, 2, 3, 5, 6, 7, 9. Bir hissə qaldı yalnız növbədə `parts` olanda.

**Axın:**
1. `intro`: 1 sətir situasiya + rol kartı (faktlar ikonla, məs. bayraq).
2. Döngü:
   - `say` qovşağı: sətir səslənir. Balonda dalğa, mətn növbədən sonra açılır.
   - `turn` qovşağı: öyrənən danışır.
     - təmir → sətir yavaş təkrar (0.75; real sürət 0.7, `SPEED_FACTOR`, `DesignLesson.tsx:84`). Yazılmır.
     - gözlənilən niyyət → həmin şaxə.
     - kiçik düzəliş → şaxə davam edir, növbə "qismən".
     - dil səhvi → növbə dərhal "səhv" qeyd olunur (ilk cəhd). Sonra bir dəfə neytral "Bir də de": məşqdir, nəticəni dəyişmir. İkinci cəhd düzdürsə həmin şaxə, deyilsə kanonik şaxə.
     - başqa niyyət → növbə dərhal "situasiyaya uyğun deyil" qeyd olunur (ilk cəhd, kind `situation`). Sonra bir dəfə neytral "Bir də de": məşqdir, nəticəni dəyişmir. İkinci cəhd düzdürsə həmin şaxə, deyilsə kanonik şaxə.
     - Yoxlanmadı → "Yenidən danış" / "Yazaraq de" / "Davam et" (kanonik şaxə, növbə "yoxlanmadı").
     - Keç → bütün tapşırıq keçildi (əvvəl yazılmış ilk səhv qalır).
3. `end`: sabit bağlanış sətri (qiymətlənmir). Bir nəticə yazılır.

**Nəticə birləşdirmə** (yalnız qiymətli növbələr, bu sıra ilə):
1. Hər hansı növbədə yoxlanmış ilk cəhd səhv → #5 və ya #6. Kind = ilk səhv növbənin kind-ı. Sonrakı yoxlanmadı və ya Keç bunu silmir: ilk cəhd artıq yazılıb (`DesignLesson.tsx:930ff`).
2. Yoxsa hər hansı növbə yoxlanmadı → `unverified` (heç nə yazılmır).
3. Yoxsa Keç → keçildi.
4. Yoxsa hər hansı növbədə kömək (help ≥2) → #2.
5. Yoxsa hər hansı növbə qismən → #3.
6. Qalan → #1.

- Təmir və axın növbələri heç vaxt səhv deyil.
- Dərsdən çıxmaq → mövcud `abandonLesson` (`DesignLesson.tsx:986`): irəliləyiş saxlanmır.
- Proxy: hər səsli növbə bir sorğudur. Limit istifadəçiyə saatda 20 sorğu (`server/speech-proxy/README.md:28`). Ona görə hissədə ≤1 Mini dialoq.

**Sahələr:**

```ts
export interface DialogueSpec {
  partner: Who;                          // səs = kimlik
  opens: 'partner' | 'learner';          // S3.open: learner
  first: string;                          // ilk qovşaq
  nodes: Record<string, DialogueNode>;
}
export type DialogueNode =
  | { say: Line; next: string }           // tərəf-müqabilin sətri
  | { turn: Turn }                        // öyrənənin növbəsi
  | { end: Line };                        // sabit bağlanış (qiymətlənmir)
export interface Turn {
  scored: boolean;                        // false: "Bye", "OK" kimi axın növbəsi
  expects: { produce: Produce; next: string }[];   // ≤2 şaxə
  canonical: string;                      // Yoxlanmadı, Keç, ikinci "Bir də de"-dən sonra
  hint: string;
  fix?: { said: string; right: string };  // S3.fix: tərəf-müqabil səhv faktı deyir
}
```

Limitlər: 2–3 qiymətli növbə (imtahanda ≤2), növbədə ≤2 şaxə + təmir, kanonik yol həmişə sona çatır.

**Niyyətlər:**
- Mövcud `PacketGoal` regex-ləri dəyişmir (`packetAnswer.ts:28–60`: `greet`, `farewell`, `thanks`, `sorry`, `repeat`, `slow`, `askFrom`, `askAge`…).
- Yeni niyyətlər ayrıca faylda: `src/utils/screens/intents.ts` — `accept`, `decline`, `choose` (slot), `askBack` ("And you?"), `deny`. Hər niyyət bir regex. Slotlar bağlı siyahıdır, yalnız öyrədilmiş sözlər.

| Rejim | Nə vaxt | Xüsusiyyət |
|---|---|---|
| `S3.branch` Budaqlanan söhbət | Tərəf-müqabil başlayır | Nümunə `u3d4_c07` (kataloq) |
| `S3.open` Sən başlat | Söhbəti öyrənən açır | `opens: 'learner'`; ilk növbə salam və ya sual |
| `S3.repair` Başa düşmədim | U1 D7-dən. Bir sətir bitişik və ya tez gəlir (mövcud "Hellohowareyou?" kimi səslər) | Təmir gözlənilir, amma məcburi deyil: birbaşa düz cavab da düzdür. Təmir heç vaxt səhv deyil |
| `S3.fix` Düzəliş növbəsi | Bir növbədə tərəf-müqabil səhv fakt deyir, öyrənən düzəldir | Bu dialoqda əvvəlki növbə Yoxlanmadı olubsa, fix növbəsi atlanır, kanonik yol gedir. İmtahanda yox |

Spiral növbə (bir növbədə əvvəlki dərsin ifadəsi) hər rejimdə ola bilər.

**Review:** başqa personaj və ya situasiya, eyni qrafik forması.
**Mövcud kod:** `ChatTimeline.tsx`, `LiveChat.tsx` (seçimlə işləyir, yalnız lent görünüşü götürülür), `HoldToTalk`, `speak` sürəti (`DesignLesson.tsx:506–510`).
**Çatışmayan kod:** DialogueRunner (saf reducer `src/utils/screens/conversation.ts`), niyyət cədvəli, növbə göstəricisi, nəticə birləşdirmə.
**Yoxlama:** yeni `scripts/check-dialogues.cjs`:
- hər sətir manifestdə həmin rolda var;
- kanonik yol var, limitlərə əməl olunur;
- hər nümunə reducer-də öz şaxəsini seçir;
- tərəf-müqabil sətrində səhv ingiliscə yoxdur (deny-list);
- spiral ifadə əvvəl öyrədilib (`check-taught`).

---

### 3.4 L1 — Dinlə və et

**Bacarıq:** dinləmə. Yazılı yol yoxdur.
**İdarəetmə:** `tap`, `place`, `map`, `give`, `keypad`, `letters`, `form`, `tray`.
**Vəziyyətlər:** 1, 2, 5, 7, 8. Burada 7 = "Dinləyə bilmirəm" (və Sual 15 "xeyr" olarsa "Mətni göstər"). (3, 4, 6 yoxdur. "Keç" bu gün yalnız danışıqdadır.)

**Axın:**
1. Situasiya. Səs bir dəfə avtomatik çalınır.
2. ▶ və Yavaş pulsuzdur.
3. Öyrənən hərəkət edir → Yoxla.
4. Nəticə → transkript açılır → reaksiya.

Xüsusi hallar:
- "Mətni göstər" → transkript. İndi #7 (Yoxlanmadı). V2 təklifi #2 (§1.6-1, Kataloq §12, sual 15).
- "Səs açılmır" → #8: transkript açılır, cavab məşqdir, kredit və cərimə yoxdur (`settleUnverified` + `technical`).
- "Dinləyə bilmirəm" → mövcud `cannotListen` (`DesignLesson.tsx:894`): `settleUnverified` + `listeningUnverified`. Yoxlanmadı kimi yazılır (#9 deyil), sabah təkrara düşür (`:634`).

**Sahələr:** `lines: Line[]` (gizli), `board: Board` (≥3 hədəf, ideal 4), `react?`, `facts?: Secret[]` (fakt hovuzu: yalnız adsız tanışlar), `firstSaid?` (Son qərar).

**Qiymətləndirmə:**
- Lövhə yalnız bütün sətirlər düz olanda düzdür. Hər səhv sətrin qeydi var (`gradeSlots`, `designLesson.ts:283`).
- Kind: `hearing` (Bölmə 1–4 standartı, `errorKindTags.ts:7`). Fokusa görə: he/she → `pronoun`, on/under → `preposition`, -teen/-ty → `hearing` + `focus`.
- Təsadüfi tapma ehtimalını `check-screens` hesablayır və hesabatda göstərir.

| Rejim | Nə vaxt | Lövhə və mövcud kod | Qeyd |
|---|---|---|---|
| `L1.place` Tap / yerləşdir | Səhnə, xəritə, lift, dolab | `tap`/`place`/`map`. `DrawnScene` room/shelf/table (`TaskScreens.tsx:582`), `CountryMap` (`:818`), `ScenePlaceBoard` (`NewTaskScreens.tsx:286`) | Nümunə `u5d3_c08`: otaqda 4-cü yer (stulun üstü) yenidir |
| `L1.give` Kimə? | Əşyanı eşidilən adama vermək | `give`. `PersonDot` (`NewTaskScreens.tsx:22`) var, lövhə yenidir | — |
| `L1.note` Qeyd et | Nömrə, kod, hərflər, forma sahəsi | `PhoneKeypad`, `LetterBoard`, `FormSheet`, `ProfileCard` | Qismən yoxdur (`partialOpts` keypad və hərflər üçün bağlıdır, `DesignLesson.tsx:774`). Təhlükəsiz yazı səhvi düz sayılır (`assessPacketAnswer`) |
| `L1.prepare` Hazırla | Sini, çanta, otel otağı, paylama | `tray`. `TableArt` (`TaskScreens.tsx:554`), `SortBoard` (`NewTaskScreens.tsx:148`), `MenuBoard` | Sini lövhəsi yenidir |
| `L1.final` Son qərar | U2-dən, hissədə ≤1. Danışan fikrini dəyişir | `tap` / `tray` | `firstSaid` hədəflərdə olmalıdır. Rejimin ilk görünüşündə 1 sətirlik izah kartı ("Sorry" U1 D6-da öyrədilib). İlk variantı seçmək → `hearing`, izah "Son qərara diqqət" |
| `L1.contrast` Fərqi eşit | -teen/-ty, he/she, on/under. Əsasən pool və "Bir az da məşq" | `tap` / `place` / `give`, minimal cüt hədəflər | `focus` məcburidir. "Bir az da məşq" seçimi kind ilə qalır (`extraPractice`, `smartReview.ts:121`). `focus` yalnız sessiya daxilində eyni fokuslu pool tapşırığını üstün tutur. Store dəyişmir |

**Review:** adsız tanışda fakt hovuzundan başqa fakt. Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır, heç vaxt dəyişmir.
**Mövcud kod:** `AudioPanel`, `CallPanel` (`parts.tsx:198, 224`), `SoundButton`, `SlowButton`, `ResultPanel`.
**Çatışmayan kod:** ActEngine, `give` və `tray` lövhələri, lövhələrdə hədəf azaltma, Son qərar izah kartı.
**Xüsusi yoxlamalar:** hədəf ≥3; situasiyada cavab yoxdur; `lines` səsli və gizli; `firstSaid` hədəflərdədir; `L1.final` U2+; `facts` yalnız adsız tanışlarda; `drawn` olanda `check-drawn`.

---

### 3.5 R1 — Oxu və et

**Bacarıq:** oxu.
**Qayda:** cavabdan əvvəl səs yoxdur. Köhnə `skillOf` səsli seçim tapşırığını dinləmə sayır (`skills.ts:31–32`). Yeni ekranda bacarıq elan olunur, amma qayda qalır: reaksiya səsi yalnız cavabdan sonra ola bilər.
**İdarəetmə:** `give`, `tap`, `map`, `place`.
**Vəziyyətlər:** 1, 2, 5. ("Keç" bu gün yalnız danışıqdadır.)

**Axın:** situasiya → 2–4 qısa sətir tam göstərilir ("…" yoxdur) → hərəkət → Yoxla → nəticə.
**Sahələr:** `texts: ReadText[]`, `board: Board`, `react?`.
**Kömək 3:** açar sözün mənası (`lookUp` → `peeked` → köməklə).

| Rejim | Nə vaxt | Qeyd |
|---|---|---|
| `R1.give` Kimə? | Kartları adamlara paylamaq | — |
| `R1.find` Hara / hansı | Mətndəki yeri və ya əşyanı tapmaq | `tap` / `map` / `place`. Nümunə `u3d6_c07`: qeydləri xəritəyə bərkit (kataloq). Bayraq nişanları kodla çəkilir |
| `R1.latest` Son vəziyyət | Mesajlarda plan dəyişir, sonuncunu tapmaq | İlk planın hədəfi seçimlərdə olmalıdır |
| `R1.unanswered` Cavabsız qalan | Hansı mesaja cavab verilməyib | `ChatThread` (`TaskScreens.tsx:161`) |
| `R1.detective` Detektiv | 2–3 mənbədən nəticə. Əsasən D8, bölmədə ≤2 | ≤3 mənbə, hər biri ≤6 söz, ≤1 inkar, bir addımlı məntiq |

"Plan" yeri gələcəyə saxlanır (R3 çıxarılıb).

**Review:** başqa adlar və yerlər, eyni məntiq.
**Mövcud kod:** `ChatThread`, `ProfileCard`, `OrderSheet`, `MenuBoard`, `FormSheet`, `TapText` / `GlossBody`.
**Çatışmayan kod:** mətn kartları bloku, bayraq nişanları, detektiv düzülüşü.
**Xüsusi yoxlamalar:** R1-də cavabdan əvvəl səs sahəsi yoxdur; `texts` 2–4 sətir; detektiv limitləri; `check-taught` `texts`-i oxuyur.

---

### 3.6 W1 — Yaz

**Bacarıq:** yazı.
**Qayda:** kafel yoxdur. Söz bankı yalnız U1–U2-də Kömək pilləsidir (qalması açıq sualdır: Kataloq §12, sual 20). autoCorrect artıq bağlıdır (`Field`, `parts.tsx:299`: `autoCorrect={false}`, `spellCheck={false}`).
**Vəziyyətlər:** 1–6. ("Keç" bu gün yalnız danışıqdadır.) `W1.voiceMsg`-də səs açılmasa mətn göstərilir, yazı adi qaydada qiymətlənir (dinləmə yazılmır, ona görə əsassız dinləmə uğuru yoxdur).

**Axın:** situasiya → söhbət lenti (mesaj və ya səsli mesaj) → yaz → Göndər → nəticə → cavab balonu.
**Sahələr:** `chat` (mövcud `WriteTask.chat`), `write: Produce`, `fields` / `form` / `thread` (mövcud `TwoTask`), `photo`, `source`, `draft`, `bank`.
**Qiymətləndirmə:** `gradeText` (yazı: təhlükəsiz typo, apostrof → qismən, `designLesson.ts:250`). `written: true` variantlar yalnız burada.
**Bir hissə qaldı:** yalnız `write.parts` olan tək sahəli cavabda. Bu gün kodda yalnız `voice` + `situation` üçündür (`isMissingPart`, `designLesson.ts:468`) → genişlənməlidir.
**Diktə ipucu:** klaviaturanın mikrofonu ilə yazmaq yalnız i18n mətnidir. Nəticə yazıdır.

| Rejim | Nə vaxt | Qeyd |
|---|---|---|
| `W1.reply` Cavab yaz | Mesaja cavab | Nümunə `d3_c04` (kataloq) |
| `W1.first` İlk mesaj | Söhbəti öyrənən açır | `chat` boşdur və ya yalnız kontekst |
| `W1.voiceMsg` Səsli mesaja yaz | Səsli mesajı dinləyib yazılı cavab | Səsli mesaj görünüşü var (`callKind: 'voice'`, `designLessonTypes.ts:69`), yazı tapşırığına qoşulmayıb |
| `W1.two` İki mesaj | Cavab və geri sual | Mövcud `fields` + `thread` (`check-message-chat`). Hər sahə ayrıca yazılır, bacarıq və təkrar bir tapşırıqdır |
| `W1.form` Forma | Otel və klub anketi | Mövcud `TwoTask.form` + `FormSheet`. Öz məlumat `pattern` ilə |
| `W1.caption` Şəkil altı | Göndəriləcək şəklə yazı | `photo` (`PhotoSpec`) |
| `W1.relay` Xəbər çatdır | U3 D5-dən. Başqasına yazılı xəbər | `source` ekranda qalır. Əvəzlik → `pronoun` |
| `W1.draft` Qaralamanı düzəlt | §3.0.1 məhdudiyyətləri | aşağıda |

**`W1.draft` qaydaları:**
- Ayrıca `draft` sahəsi. Qaralamada bir aydın səhv var.
- Qaralama səslənmir. Emoji yoxdur. Deny-list sətri işlənmir.
- Qaralama heç nə öyrətməməlidir. `teaches()` söz, izah və öyrən kartlarını oxuyur (`scripts/lib/taught-words.cjs:22–33`). Tapşırıqdakı yeni söz vurğusu da öyrədir (`teachCard` = tapşırıq ID-si, U5+, `scripts/check-taught.cjs:81–84`). Belə vurğu qaralamada səhv formanı "öyrədərdi". Ona görə qaralamada `teachCard` qadağandır.
- `check-taught` qaralamanın bütün sözlərini yoxlayır. Yalnız `draft.wrong` tokeni istisnadır, o da öyrədilmiş sözün tanınmış səhv formasıdırsa. Bu, dar qaydadır və öz testi var. Yoxlama zəifləmir (AGENTS 10).
- Qiymət: öyrənənin mətni düzəldilmiş cümlə ilə yoxlanır (`rule.answers`). Qaralamanı dəyişmədən göndərmək → #5, kind = `draft.kind`. Yeni səhv → adi variantlar.

**Kömək:** İpucu → İlk söz → söz bankı (U1–U2) → Nümunə.
**Review:** başqa göndərən, başqa məzmun. `W1.draft` review-da başqa qaralama, eyni kind.
**Mövcud kod:** `ChatTimeline`, `Field`, `TileTray` (bank), `EmojiKeys`, `FormSheet`, `PhotoCard`, `ResultPanel`.
**Çatışmayan kod:** söz bankı Kömək addımı kimi, draft yoxlayıcısı, relay mənbə kartı, W1 üçün `isMissingPart`.
**Xüsusi yoxlamalar:** `check-message-chat`, `check-written-quotes` (mesaj = yazı, səs yoxdur), `check-partial`, `check-quality`, `check-screens` (draft: bir səhv, deny-list, emoji yox, `teachCard` yox, U1 dərslərində Sual 19-a görə, imtahanda yox).

---

### 3.7 P1 — Tələffüz məşqi (balsız)

- Tapşırıq deyil: tipi, ID-si, nəticəsi yoxdur. Halqaya, XP-yə, təkrara heç nə yazmır.
- Açılır: "Özünü dinlə" panelindən və Planımdan.
- Öz səsin (yalnız sessiyada, saxlanmır), nümunə (normal və Yavaş), vurğu işarələri (mövcud `VoiceTask.repeat.stress`, `designLessonTypes.ts:121`).
- Ekranda açıq yazılır: "Expo Go-da ölçülmür". Ölçmə yalnız C variantında (Azure Pronunciation Assessment).
- Sürət dəyişməsinin (`setPlaybackRate`) Expo Go-da işlədiyi telefonda yoxlanmalıdır (kataloq).

---

## 4. Ssenari qatları

3 ssenari qatı: Bölmə missiyası (M1), davam edən hekayə, bölmə mövzu ekranı; üstəlik P1 — balsız tələffüz məşqi (§3.7).

Üçü də **tapşırıq deyil** (P1 də). Heç biri `TASK_TYPES`-də, `lessonTaskIds`-də və müxtəliflik sayında yoxdur. Heç biri nəticə yazmır. Nəticəni həmişə tapşırığın özü yazır.

### 4.1 M1 — Bölmə missiyası

**Data:** `src/data/screens/missions.ts`

```ts
export interface Mission {
  id: string; unit: number; partId: string;
  title: string;                                   // Azərbaycanca, qısa
  steps: { taskId: string; goal: string }[];       // 4–6 mövcud ID, kart sırası ilə
}
```

**Necə qoşulur:**
- ScreenHost cari kartın ID-si missiyadadırsa yuxarıda incə xətt çəkir (addım n/N).
- Xətt sessiya vəziyyətindən hesablanır: kart bitib (hansı nəticə ilə olursa olsun) → addım keçib.
- Adətən D8. Bölmədə 1 missiya.

**Nəticə:**
- Hər addım öz tapşırığının nəticəsini yazır (§1).
- Missiya üçün XP, ulduz, bonus, ikinci nəticə və store yoxdur.
- Səhv, keçildi, Yoxlanmadı, yazılı cavab → növbəti addım kanonik vəziyyətdən başlayır. Səhvdə düz forma mövcud paneldə göstərilir.
- Kiçik "Nəticə anı": ≤1 s, toxunmaqla keçilir. Reduce Motion açıq olanda bağlıdır. "Zəif cihaz" meyarı maketdə müəyyən olunur (açıq).

**Asılılıq yoxdur:** review, pool, Bacarıq yoxlaması, mixed və imtahan missiyanı göstərmir və ondan asılı deyil.

**Yoxlama (`check-screens`):** addımlar mövcud ID-lərdir, eyni hissədədir, sıra kart sırası ilə eynidir; 4–6 addım; bölmədə ≤1 missiya.

### 4.2 Davam edən hekayə

**Data:** tapşırıqda `story: { line, step, of }`. Dərsdə 3–6 tapşırıqlıq xətt.

**Qaydalar:**
- Hər tapşırıq kanonik başlanğıcdan başlayır.
- Lazım olan fakt öz situasiyasında yenidən verilir (situasiya ≤3 sətir daxilində).
- Əvvəlki tapşırığın nəticəsinə istinad yoxdur.
- Review versiyasında `story` yoxdur və `LOCAL_REF` yoxdur.
- Kosmetik yaddaş (məs. öyrənənin seçdiyi içki masada qalır) yalnız sessiyadadır, saxlanmır.

**Nəticə:** hər tapşırıq öz nəticəsini yazır. Xəttin özü heç nə yazmır.
**Yoxlama:** `step` 1..`of` ardıcıldır və eyni hissədədir; review-da `story` yoxdur; situasiyada "əvvəlki", "dediyin" kimi istinad sözləri yoxdur.

### 4.3 Bölmə mövzu ekranı

Hər bölmənin bir mövzu səhnəsi var. Bu, yeni tapşırıq növü deyil, rejimlərin fonudur (`docs/EKRAN_STRATEGIYASI.md` §12).

| Bölmə | `UnitThemeId` | Səhnə (kataloq) | Mövcud kod |
|---|---|---|---|
| U1 | `party` | ziyafət zalı və qapı | — |
| U2 | `reception` | qeydiyyat masası, lift, dolablar | `FormSheet`, `PhoneKeypad` |
| U3 | `club` | dil klubunun xəritəsi, hava limanı tablosu | `CountryMap` |
| U4 | `album` | ailə albomu | `PhotoCard` |
| U5 | `lostFound` | itmiş əşyalar rəfi və otaq | `DrawnScene` room/shelf |
| U6 | `breakfast` | səhər süfrəsi, kafe piştaxtası | `TableArt`, `MenuBoard` |

**Data:** `src/data/screens/themes.ts` — `{ unit, id: UnitThemeId, spots: DrawnSpot[] }`. Tapşırıq `scene: { theme, spot }` ilə qoşulur.
**Nəticə:** yoxdur. Səhnədəki dəyişiklik (əşya yerində qalır) kosmetikdir və yalnız sessiyadadır.
**Səhnəyə qayıt:** eyni səhnə dərslərdə və review-da qayıdır.
**Qayda:** kodla çəkilir (SVG), şəkil faylı yoxdur. Əvvəl maket (AGENTS 8).
**Yoxlama:** `check-drawn` tipli — spot koordinatları səhnə daxilindədir, hər tapşırığın `spot`-u mövcuddur.

---

## 5. Müxtəliflik alqoritmi

Mərhələ 3 xəritəsi bu alqoritmlə yoxlanır. Sonra eyni alqoritm `scripts/check-variety.cjs` olur.

### 5.1 Giriş

- **Mərhələ 3:** `BUTUN_640_TAPSIRIQ_XERITESI.csv` sətirləri. Lazım olan sütunlar brif §20-dədir: Bölmə, Dərs, Hissə, Aktiv sıra, ID, Yeni ekran, Yeni rejim, Yeni bacarıq. Əlavə lazımdır: "İdarəetmə" (yoxdursa rejimin əsas idarəetməsi götürülür) və "Qrup" (bölünmüş söhbət).
- **Kod mərhələsi:** `designLessons` (bayraq açıq yığım), `lessonFlow` sırası (`designLesson.ts:90`).
- **Sayılır:** yalnız tapşırıqlar (`isTask`).
- **Sayılmır:** intro, word, teach, explain, stones, carried, mixed (son üçü iş vaxtı əlavə olunur, `DesignLesson.tsx:129–152, 163`).
- **Hissə** = bir `DesignLesson` (regroup-dan sonra, `src/data/regroup.ts`).
- **Dərs** = eyni `mapKey`-li hissələr (`src/store/skillStore.ts:21`).
- İmtahan ayrıca hissədir.

Sıra kart sırasıdır, ID nömrəsi deyil (V1-in səhvi, kataloq §1).

### 5.2 Sabitlər

Hissə ölçüsü (kataloq §7):

| n (tapşırıq) | Ən az ekran | Ən az ekran+rejim | Bir ekran ən çox |
|---|---|---|---|
| 4 | 3 | 3 | 2 |
| 5–6 | 3 | 4 | 2 |
| 7–9 | 4 | 5 | 3 |
| 10–15 | 5 | 6 | ⌈0.3·n⌉ |

Hərf və rəqəm hissələri (hissə `special: 'letters' | 'numbers'` ilə işarələnir, səbəb yazılır): Dinlə və et üçün ən çox `max(adi hədd, ⌊0.5·n⌋)` (n ≤6) və ya `max(adi hədd, ⌊0.4·n⌋)` (n ≥7).

Müstəqil danışıq: `S1.*` (`S1.yourTurn` Sual 7-yə qədər sayılmır; `modelOnScreen` sayılmır), `S2.*`, `S3.*`.

### 5.3 Qaydalar

Ağırlıq: **X** = xəta (V2 açıq bölmədə məcburi), **Ş** = xəbərdarlıq (hesabat).

**A. Ardıcıllıq (hissə)**
- A1 **X** Eyni ekran+rejim yan-yana gəlmir. İstisna: eyni `group` (bir söhbətin bölünmüş kartları).
- A2 **X** Eyni ekran ardıcıl ən çox 2 dəfə (A1-ə görə fərqli rejimlə).
- A3 **X** Ardıcıl ən çox 2 mikrofon tapşırığı.
- A4 **X** Ardıcıl ən çox 2 klaviatura tapşırığı.
- A5 **X** `S1.correct` mikrofon tapşırığından dərhal sonra gəlmir.
- A6 **Ş** Eyni bacarıq ardıcıl 3+ (A2–A4 ödənibsə baş verməməlidir: oxu və dinləmə bir ekrandır, danışığın bütün ekranları mikrofondur, yazı klaviaturadır).

**B. Pay (hissə)**
- B1 **X** Ekran sayı ≥ cədvəl.
- B2 **X** Ekran+rejim sayı ≥ cədvəl.
- B3 **X** Bir ekranın sayı ≤ cədvəl (hərf/rəqəm istisnası ilə).
- U1 D1 istisnası B1 və B2 üçün: §5.6.

**C. Bacarıq keçidi (hissə)**
- C1 **X** ≥1 istehsal (danışıq və ya yazı).
- C2 **X** ≥1 anlama (dinləmə və ya oxu). U1 D1-də Sual 12-dən asılıdır: §5.6.

**D. Rejim həddləri (hissə)**
- D1 **X** Mini dialoq ≤1.
- D2 **X** `L1.final` ≤1.

**E. İmtahan hissəsi**
- E1 **X** `W1.draft`, `S1.correct`, `S3.fix` yoxdur.
- E2 **X** Danışıq tapşırıqları ≤ ⌊0.4·n⌋ — proxy yoxdursa və yazılı cavab imtahana sayılmırsa (Sual 11). Səbəb: imtahan üçün ≥60% yoxlanmış lazımdır (`DesignLesson.tsx:1552`).
- E3 **X** Bölmədə əvvəl görünməmiş idarəetmə yoxdur.
- E4 **X** Mini dialoq ≤2 növbə.

**F. Dərs (eyni `mapKey`)**
- F1 **X** Dərsdə ≥2 müstəqil danışıq olur (kataloq §7; brif: "hər uyğun dərsdə").
- F2 **X** `W1.draft` ≤1, `S1.correct` ≤1.
- F3 **X** Yeni idarəetmə (kursda ilk dəfə) dərsdə ≤2. S3-ün `turns` lenti `mic` ilə bir sayılır (giriş mikrofondur). Sual 12 "bəli" olarsa: U1 D1-də yalnız `mic` və `keyboard`. Sual 12 "xeyr" və alt sual "3 idarəetmə" olarsa: U1 D1-də ≤3.
- F4 **Ş** Bir ekran dərsdə ≤30% (hərf/rəqəm dərsində 40–50%) — Sual 3.
- F5 (mövcud) ≥2 sərbəst tapşırıq — `measure-production.cjs` ölçür (AGENTS 21).

**G. Bölmə**
- G1 **X** `R1.detective` ≤2. D8-də deyilsə **Ş**.
- G2 **X** `L1.final` yalnız U2-dən.
- G3 **X** `S1.relay` və `W1.relay` yalnız U3 D5-dən.
- G4 **X** `W1.draft`: U1 dərslərində Sual 19-a görə (brif: yalnız təkrarda); U2 dərslərində yox (yalnız review və pool).
- G5 **X** `S3.repair` yalnız U1 D7-dən.

**H. Kurs (hesabat)**
- H1 **Ş** Bir ekran ≤25%, bir rejim ≤10% (hədəf 8%) — Sual 3.
- H2 **Ş** Danış payı >20% → Sual 4 (Şəkildən de ayrıca ekran olsunmu).
- H3 Danışıq üçün 3 rəqəm: planlaşdırılan (xəritədən), cəhd edilən və yoxlanmış (telefonda ölçülür).
- H4 Pool: oxu payı ≤25% **Ş**.

### 5.4 Alqoritm (psevdokod)

```js
const SIZE = n => n <= 4 ? { screens: 3, combos: 3, per: 2 }
  : n <= 6 ? { screens: 3, combos: 4, per: 2 }
  : n <= 9 ? { screens: 4, combos: 5, per: 3 }
  : { screens: 5, combos: 6, per: Math.ceil(0.3 * n) };
const perScreen = (s, n, special) => s === 'L1' && special
  ? Math.max(SIZE(n).per, Math.floor((n <= 6 ? 0.5 : 0.4) * n)) : SIZE(n).per;
const input = t => MODE[t.mode].input === 'tap' && t.control === 'form' ? 'keyboard' : MODE[t.mode].input;
const ctl = t => t.control === 'turns' ? 'mic' : t.control;   // F3: S3 lenti mikrofon növbəsidir

function checkPart(tasks, part) {                     // tasks: aktiv sıra ilə, yalnız tapşırıqlar
  const n = tasks.length, out = [];
  const size = part.u1d1 ? { ...SIZE(n), screens: 3, combos: 4, per: Q12 === 'bəli' ? 5 : SIZE(n).per } : SIZE(n);   // U1 D1 istisnası, §5.6
  for (let i = 1; i < n; i++) {                       // A1, A5
    const a = tasks[i - 1], b = tasks[i];
    if (a.mode === b.mode && !(a.group && a.group === b.group)) out.push(['X', 'A1', a.id, b.id]);
    if (b.mode === 'S1.correct' && input(a) === 'mic') out.push(['X', 'A5', a.id, b.id]);
  }
  for (const r of runs(tasks, t => t.screen)) if (r.length > 2) out.push(['X', 'A2', r.ids]);
  for (const r of runs(tasks, input)) if (r.key !== 'tap' && r.length > 2) out.push(['X', r.key === 'mic' ? 'A3' : 'A4', r.ids]);
  for (const r of runs(tasks, t => t.skill)) if (r.length > 2) out.push(['Ş', 'A6', r.ids]);
  const bySc = countBy(tasks, t => t.screen);         // B
  if (bySc.size < size.screens) out.push(['X', 'B1', bySc.size]);
  if (new Set(tasks.map(t => t.mode)).size < size.combos) out.push(['X', 'B2']);
  for (const [s, c] of bySc) {
    const limit = part.u1d1 ? size.per : perScreen(s, n, part.special);   // U1 D1: Sual 12 'bəli' → 5
    if (c > limit) out.push(['X', 'B3', s, c]);
  }
  if (!tasks.some(t => t.skill === 'speaking' || t.skill === 'writing')) out.push(['X', 'C1']);
  if (!(part.u1d1 && Q12 === 'bəli') && !tasks.some(t => t.skill === 'listening' || t.skill === 'reading')) out.push(['X', 'C2']);
  if (tasks.filter(t => t.screen === 'S3').length > 1) out.push(['X', 'D1']);
  if (tasks.filter(t => t.mode === 'L1.final').length > 1) out.push(['X', 'D2']);
  if (part.exam) {
    if (tasks.some(t => ['W1.draft', 'S1.correct', 'S3.fix'].includes(t.mode))) out.push(['X', 'E1']);
    if (!PROXY_AND_WRITTEN_COUNTS && tasks.filter(t => t.skill === 'speaking').length > Math.floor(0.4 * n)) out.push(['X', 'E2']);
    for (const t of tasks) if (!part.unitControlsBefore.has(t.control)) out.push(['X', 'E3', t.id]);
    for (const t of tasks) if (t.screen === 'S3' && maxScoredTurns(t.dialog) > 2) out.push(['X', 'E4', t.id]); // ən uzun yolda
  }
  return out;
}

function checkLesson(parts, seenControls) {           // F; seenControls: kursda əvvəlki dərslərin idarəetmələri
  const tasks = parts.flatMap(p => p.tasks), out = [];
  if (tasks.filter(isIndependentSpeaking).length < 2) out.push(['X', 'F1']);
  if (count(tasks, 'W1.draft') > 1 || count(tasks, 'S1.correct') > 1) out.push(['X', 'F2']);
  const fresh = new Set(tasks.map(ctl).filter(c => !seenControls.has(c)));
  const maxFresh = isU1D1(parts) && Q12 === 'xeyr' && Q12b === '3 idarəetmə' ? 3 : 2;   // Sual 12-nin alt sualı
  if (fresh.size > maxFresh) out.push(['X', 'F3', [...fresh]]);
  if (isU1D1(parts) && Q12 === 'bəli' && [...fresh].some(c => c !== 'mic' && c !== 'keyboard')) out.push(['X', 'F3', 'U1 D1']);
  fresh.forEach(c => seenControls.add(c));
  return out;
}
// checkUnit → G1–G5; checkCourse → H1–H4 (hesabat). Q12 = Kataloq §12, sual 12-nin cavabı (hələ verilməyib). Q12b = onun "xeyr" alt sualı: '3 idarəetmə' və ya 'd1_c09 başqa ekrana'.
```

### 5.5 Pozuntu tapılanda düzəliş sırası

1. **Sıranı dəyişmə.** Kart sırası öyrətmə sırasıdır (`check-taught`).
2. Əvvəlcə eyni ekranda başqa rejim seç.
3. Sonra eyni bacarıqda başqa ekran (yalnız danışıqda mümkündür: S1, S2, S3).
4. Bacarıq dəyişməsi yalnız əl ilə və səbəb yazılaraq ("Dəyişiklik səbəbi" sütunu).
5. Kiçik hissədə qayda ödənmirsə: istisna sətri səbəblə yazılır və hesabatda görünür.

Mümkünlük: hər hissədə 6 ekrandan ən çox 5-i tələb olunur. n = 4-də 4 fərqli bacarıqla 4 ekran (S, L, R, W) bütün qaydaları ödəyir. n = 5–6-da "bir ekran ≤2" ilə 3 ekran kifayətdir.
İstisna — U1 D1. Bu, kursun ilk dərsidir. F3-ə görə orada ən çox 2 idarəetmə var. Ona görə 5 ekran mümkün deyil və U1 D1 istisnası lazımdır (§5.6).
- Sual 12 "xeyr" olarsa: məs. `mic` + `tap` → S1 ≤3, S3 ≤1, L1 ≤3, R1 ≤3. Cəmi 10, qaydalar ödənir. Onda d1_c09 Yaz-da qala bilməz (klaviatura 3-cü idarəetmə olur): ya F3 U1 D1-də 3 idarəetməyə icazə verir, ya d1_c09 başqa ekrana keçir (kataloq §7).
- Sual 12 "bəli" olarsa: `mic` + `keyboard` → S1, S3, W1. Amma B3 ödənmir: S1 ≤3, S3 ≤1 (D1), W1 ≤3 → cəmi 7, tapşırıq isə 10. Ona görə kataloq §7 U1 D1-də bir ekrana ≤5 icazə verir (məs. Danış 4, Mini dialoq 1, Yaz 5).

### 5.6 Məlum istisnalar (kataloq)

- U1 D1 istisnası (bir hissə, 10 tapşırıq, `a1_en_b1_v2_d1`): ≥3 ekran, ≥4 ekran+rejim. Sual 12 "bəli" olarsa (U1 D1-də yalnız mikrofon və klaviatura), U1 D1-də anlama tələbi (C2) yoxdur. "Xeyr" olarsa adi qaydalar qüvvədədir (C2: ≥1 anlama). Sual 12 "bəli" olarsa bir ekran ≤5 ola bilər (B3 istisnası).
- `a1_en_b2_d3b` 2-ci hissə: 6 tapşırığın 5-i dinləmədir → 2-si Yaz və ya Oxu və et-ə keçir.
- `a1_en_b2_d3c` 3-cü hissə: ayrıca yoxlanacaq.
- U1 `d1_c11a`–`d1_c11b`: bir söhbətin iki kartıdır → eyni `group`.

### 5.7 Hesabat → məcburi

- `check-all.cjs` bütün `check-*.cjs`-ləri işlədir (köhnə ikisi yalnız `--old` ilə). Səhvdə dayanmır: hamısını işlədir, sonda səhv varsa 1 ilə çıxır (`scripts/check-all.cjs:18–38`).
- Ona görə `check-variety.cjs` əvvəlcə **həmişə 0 ilə çıxır** (yalnız hesabat).
- `SCREENS_ON`-da açıq bölmədə X qaydaları məcburi olur (çıxış 1).
- Təkrar sessiyası və mixed bu qaydalara tabe deyil (iş vaxtı yığılır). Təklif: mixed seçicisi son kartla eyni rejimdə olmayan namizədi üstün tutsun (`mixedPractice.ts`, könüllü).

---

## 6. Bu sənədə aid açıq suallar

Kataloqun §12 nömrələri ilə ("Kataloq §12, sual N"):
- **1** — Danışıq gündəlik təkrara yazılı yolla girsinmi? (§1.6-8, §3.0.7)
- **2** — Proxy və bulud tanıması nə vaxt? (§1.6-7). Proxy Supabase-ə daxil olmuş sessiya istəyir, yoxsa nəticə Yoxlanmadı olur (`cloudSpeech.ts:23`). Öyrənən tanınan mətni görüb qiymətdən əvvəl təsdiqləməlidir (`server/speech-proxy/README.md:3`).
- **3** — Ekran payı: kursda ≤25%, rejim ≤10%, dərsdə ≤30%? (F4, H1)
- **4** — Danış >20% olsa Şəkildən de ayrıca ekran olsunmu? (H2)
- **7** — "Növbə sənindir" müstəqil danışıq sayılsınmı? (F1)
- **9** — Qaralamanı düzəlt U3-dən dərsdə (≤1) olsunmu, yoxsa yalnız təkrarda? (§3.0.1)
- **10** — Soruş və et-də bəli/xeyr üçün 2 kart? (§3.2)
- **11** — İmtahanda danışığa yazılı cavab faizə sayılsınmı? (E2). Qeyd: indiki `examScore` hər `first` olan cavabı sayır (`DesignLesson.tsx:1549–1551`). "Xeyr" olarsa, yazılı danışıq ID-ləri oradan çıxarılmalıdır — bu bal hesabına toxunur, ona görə istifadəçi qərarıdır.
- **12** — U1 D1-də yalnız mikrofon və klaviatura olsunmu? (F3, C2, §5.6). "Xeyr" olarsa alt sual: 3 idarəetmə, yoxsa d1_c09 başqa ekrana? Cavab verilməyib.
- **15** — Dinləmədə "Mətni göstər" indi Yoxlanmadı yazılır (`DesignLesson.tsx:866–869`). V2-də Köməklə olsunmu? (§1.6-1, §2.1, §3.4)
- **16** — 6 mövcud `hintAssists: true` tapşırığında İpucu müstəqil saysınmı? (§1.6-5, §2.6)
- **17** — Bacarıq yoxlamasında danışığa yazılı cavab yazı kimi yazılsınmı? (§1.6-3)
- **18** — Required ↔ optional sürüşməsi qəbuldurmu, yoxsa köhnə məcburilik saxlanılsın? (§1.6, "Dürüst nəticələr")
- **19** — Bölmə 1 dərslərində "Qaralamanı düzəlt" olsunmu? (§3.0.1, §3.6, G4)
- **20** — Bölmə 1–2-də Köməyin 3-cü pilləsində söz bankı qalsınmı? (§2.1, §3.6)

Bu sənəddən yeni:
- "Nəticə anı" üçün "zəif cihaz" meyarı nədir? (§4.1)
