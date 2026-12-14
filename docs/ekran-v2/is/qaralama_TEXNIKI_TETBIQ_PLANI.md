# Texniki tətbiq planı (V2 ekranları)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.
Brifin §19 bəndinə (texniki arxitektura) cavabdır.
Qərar sənədləri: `YENI_EKRANLAR_KATALOQU_V2.md` (bundan sonra "kataloq") və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` ("mexanika"). Bu plan onlara zidd deyil. Razı olmadığım yerləri "Açıq suallar"-a yazmışam.
Kod haqqında hər iddia faylda yoxlanıb. Yanında fayl və sətir var. Repo vəziyyəti: commit `e25d3db` (14 Dek 2026).
"Təxmin" yazılan rəqəm ölçülməyib, yalnız qiymətləndirmədir.

---

## 0. Qısa xülasə

1. Dərs faylları redaktə olunmur. Yeni ekran köhnə tapşırığı **eyni ID ilə** əvəz edir. Ona görə irəliləyiş, təkrar, söz yaddaşı və səhv tarixçəsi işləməyə davam edir.
2. Əvəzetmə bir yerdə olur: `src/data/designLessons.ts:18`, regroup-dan sonra. Təkrar, Bacarıq yoxlaması, qarışıq məşq və "Keçən dərsdə səhv etmişdin" onu avtomatik götürür.
3. Bayraq bölmə-bölmə açılır. Bir ID-ni ayrıca köhnəyə qaytarmaq olar. Köhnə kart silinmir, ona görə geri qaytarma bir sətirdir.
4. Kod: **1 qabıq (ScreenHost) + 2 mühərrik** (TurnEngine, ActEngine). Mövcud `src/components/design/*` hissələri təkrar işlənir. Yeni paket yoxdur.
5. `isSpoken()` səpələnmiş `type === 'voice'` yoxlamalarını əvəz edir. Hamısını saydım: 65 sətir. Onlardan 14-ü mənaca dəyişməlidir, qalanı köhnə səs kartının görünüşüdür.
6. Ən böyük blok: dərs ekranı bu gün danışığı buluda göndərmir. Bu qoşulmasa, bütün danışıq "Yoxlanmadı" olaraq qalır.
7. Yoxlamalar iki yığımda işləyir: bayraq bağlı (köhnə) və bayraq açıq (V2). `check-taught` və `check-parts` zəiflədilmir, yeni budaq alır.
8. Yeni səslər tətbiqə qoyulmur, yüklənən paketə gedir (AGENTS qayda 16). Bölmə 1–4 üçün bu, sahibin qərarıdır.
9. Kod işi: təxmin ~25–45 iş günü. Məzmun (tapşırıq xəritəsi, review, səs) ayrıcadır.

---

## 1. Nə dəyişmir

| Nə | Harada (yoxlanıb) | V2-də |
|---|---|---|
| Dərs XP-si | `src/utils/rewards.ts:3` (`LESSON_XP = 20`) | dəyişmir |
| "Mükəmməl" bonusu | `src/store/userStore.ts:185` | dəyişmir |
| Dərsin tamamlanması | `src/store/userStore.ts:175` | qayda dəyişmir |
| Bacarıq halqası (köməklə = 0.5) | `src/utils/skills.ts:54–56` | dəyişmir |
| Təkrar intervalları 1/3/7/14, sonra 30 | `src/utils/spacedReview.ts:4, 9, 32–39` | dəyişmir |
| Nəticə yazma yolları | `DesignLesson.tsx:693` (`store`), `:748` (`settleUnverified`), `:900` (`skipVoice`), `:957, :969` (`written`) | yeni ekran yalnız bunları çağırır |
| Dərs faylları | `src/data/unit1..unit6/`, `lesson1Design.ts` | toxunulmur |
| `package.json` | AGENTS qayda 3 | toxunulmur |

Bir tapşırıq = bir nəticə = bir bacarıq. Yeni ekran nəticəni yalnız mövcud yollarla yazır.

---

## 2. Bugünkü vəziyyət (koddan)

| Fakt | Harada |
|---|---|
| Bayraq sistemi yoxdur. `src/config/`-də yalnız `characters`, `remoteAudio`, `sceneImages`, `testAccess`, `voices` var | `src/config/` |
| `expo-updates` paketi yoxdur. Bayraq dəyişikliyi telefona yalnız yeni JS ilə çatır (Expo Go-da yenidən yükləmə və ya yeni build) | `package.json` (dependencies) |
| Dərs ekranı danışığı buluda göndərmir: `onRecording` səsi dərhal "Yoxlanmadı" edir | `DesignLesson.tsx:972–977` |
| Bulud tanıması yalnız köhnə ekranda çağırılır | `src/components/lesson/PacketLesson.tsx:285` |
| Proxy ünvanı repoda yoxdur. `.env` faylları git-ə düşmür | `src/utils/cloudSpeech.ts:8`, `.gitignore:33–36` |
| Danışıq gündəlik təkrara düşmür | `src/data/reviewSession.ts:28` |
| Jest qurulmayıb (devDependencies: yalnız `@types/react`, `typescript`). Yoxlamalar `scripts/check-*.cjs`-dir | `package.json`, `jest.lesson.config.cjs` var, amma işləmir |
| `check-all` qovluqdakı hər `check-*.cjs`-i özü tapır və işlədir. İndi 56 yoxlama var (2-si köhnədir, yalnız `--old` ilə) | `scripts/check-all.cjs:11–18` |
| GitHub hər push-da `check-all` işlədir | `.github/workflows/check.yml:21` |
| `DesignLesson.tsx` 1783 sətirdir | `wc -l` |
| Tətbiqdəki səslər: 1843 fayl, 42 034 666 bayt (~42 MB), orta ~22.8 KB | `assets/audio/` (ölçüldü) |
| Yüklənən səslər (Bölmə 5–6): 1079 fayl, 24 707 587 bayt (~24.7 MB), orta ~22.9 KB | `audio-remote/en/` (ölçüldü) |

Dizayner materialında "1843 fayl, 44 MB" yazılmışdı və Hakim 3 bunu yoxlanmamış saymışdı. Fayl sayı düzdür. 44 MB diskdə tutduğu yerdir (`du`), faylların cəmi ~42 MB-dır.

---

## 3. Override xəritəsi

### 3.1 Yeni fayllar (təklif)

| Fayl | Nə saxlayır |
|---|---|
| `src/data/screens/overrides/u1.ts` … `u6.ts` | `tapşırıq ID → yeni ekran` (əsas və review versiyası) |
| `src/data/screens/modes.ts` | 33 rejimin cədvəli `MODE` (ekran, bacarıq, idarəetmə, giriş). React yoxdur, skriptlər oxuya bilir |
| `src/config/screensPilot.ts` | `SCREENS_ON` (açıq bölmələr) və `SCREENS_OFF_IDS` (köhnəyə qaytarılan ID-lər). Əvvəlcə boşdur |
| `src/data/designLessonTypes.ts` (əlavə) | `type: 'screen'` və `ScreenTask`. `BaseTask` export olunmur (`:22`), ona görə yeni tip eyni fayla yazılır |

Tipin eskizi mexanika §3.0.2-dədir. Bu plan onu dəyişmir.

### 3.2 Boru xəttində yeri

İndi (`src/data/designLessons.ts:18`):
```
[...bütün dərslər].map(withExplains).map(withKindTags)
```
V2:
```
[...bütün dərslər].map(withExplains).map(withKindTags).map(withScreens)
```

Niyə burada:
- **Regroup-dan sonradır.** `regroup()` (`src/data/regroup.ts:18`) `unit2/3/4/regrouped.ts` fayllarında, `designLessons.ts`-dən əvvəl işləyir. Hissə sərhədləri artıq sabitdir. Override ID ilə işlədiyi üçün hansı hissədə olmasının fərqi yoxdur.
- **`withExplains`-dən sonradır.** İzah kartı tapşırıq ID-sindən sonra qoyulur (`explainCards.ts:338`, `e.after`). ID dəyişmir, izah yerində qalır.
- **`withKindTags`-dan sonradır.** Bölmə 1–4-ün səhv növləri köhnə variantların açarı ilə yazılıb (`errorKindTags.ts:5–6`). Yeni ekran səhv növünü variantın özündə daşıyır.
- **Pool da əvəz olunur.** Bölmə 1 Dərs 1-in pool-u `designLessons.ts:18`-də, qalanları `withPools` ilə (`unit5/index.ts:22` kimi) daha əvvəl qoşulur. `withScreens` onları da görür.

`withScreens` nə edir:
- Bölmə `SCREENS_ON`-da yoxdursa: heç nə.
- Kartın ID-si override-dadırsa və `SCREENS_OFF_IDS`-də deyilsə: `{ ...override, id: köhnə.id, number: köhnə.number }`.
- Qalan kartlar (söz, izah, giriş, override-da olmayan tapşırıq) olduğu kimi qalır.

Nəticə: pilotda bölmə açıq olsa da, yalnız xəritədə olan ID-lər dəyişir.

### 3.3 Eyni ID nəyi qoruyur

| Sistem | Açar | Harada |
|---|---|---|
| Dərs cəhdi və tamamlanma | tapşırıq ID-si | `userStore.ts:175` |
| Gündəlik təkrar | `lessonId` + `taskId` | `reviewSession.ts:35–60` (`getDesignLesson`, `reviewTask`) |
| Söz yaddaşı | `lessonId:taskId` və `…@review` | `src/data/taskWords.ts`, `DesignLesson.tsx:722` |
| Yeni söz vurğusu | `teachCard` = tapşırıq ID-si | `DesignLesson.tsx:315` (`freshWordsOf`), `regroup.ts:33` |
| Daşınan səhvlər | `carryKey(lessonId, taskId)` | `DesignLesson.tsx:129–139` |
| Nəticə ekranındakı məqsədlər | `result.goals[].tasks` | məs. `unit6/lesson6.ts:202` |
| Bacarıq yoxlaması | `lessonId::taskId` | `skills.ts:119–131` |

Hamısı `designLessons`-dan oxuyur. Ona görə əlavə köçürmə lazım deyil.

### 3.4 Override qaydaları (yeni `check-screens` yoxlayır)

1. ID və nömrə köhnə kartdan gəlir. Override öz ID-sini yazmır.
2. Köhnə `two` tapşırığı (`İki mesaj`, `Forma`) yeni ekranda **eyni sahə ID-lərini** saxlayır. Səbəb: sahə ID-ləri 8 yerdə açılır (`DesignLesson.tsx:602, 634, 644, 1282, 1422, 1576`, `reviewSession.ts:29`, `designLesson.ts:111`). Ekran tipi `screen` olanda bu yerlər `t.type === 'two'` şərtinə düşmür. Həll: bir köməkçi `idsOf(task)` (sahəsi varsa sahə ID-ləri, yoxsa tapşırıq ID-si) və bu 8 yer ona keçir.
3. Yeni söz vurğusu olan tapşırıqda o söz yeni ekranın mətnində qalmalıdır. Yoxsa `check-taught` (`fresh-words` qaydası) səhv verir. Bu düzgündür, zəiflədilmir.
4. Bacarığı dəyişən tapşırıqda nəticə ekranının qrup adı köhnə qala bilər (məs. `{ group: 'Danışıq', … }`, `unit6/lesson6.ts:202`). `check-screens` bunu xəbərdarlıq kimi göstərir.
5. Hər override-ın öz V2 review versiyası olur (eyni ekran, rejim, bacarıq). Bax "Açıq suallar" 5.

### 3.5 Bayraq və geri qaytarma

```ts
// src/config/screensPilot.ts (eskiz)
export const SCREENS_ON: Partial<Record<number, true>> = {};   // məs. { 1: true }
export const SCREENS_OFF_IDS = new Set<string>();              // məs. new Set(['d3_c10'])
```

- Runtime keçid yoxdur. Bayraq kod sabitidir.
- `expo-updates` olmadığı üçün dəyişiklik telefona yeni JS ilə çatır.

**Geri qaytarma addımları:**
1. `SCREENS_ON`-dan bölməni sil və ya ID-ni `SCREENS_OFF_IDS`-ə yaz.
2. `node scripts/build-task-words.cjs` (söz yaddaşı faylı yenilənir, §6).
3. `node scripts/check-all.cjs` — tam yaşıl olmalıdır.
4. Commit.

Səs manifesti iki yığımın birləşməsindən qurulur (§8.3). Ona görə geri qaytarmada səs işi yoxdur.

**Öyrənənin datası geri qaytarmada:**
- Heç nə silinmir. Bütün qeydlər ID ilə saxlanılır.
- Bacarığı danışığa keçən tapşırığın (məs. `u6d2_c07`, oxu → Soruş və et) köhnə təkrar qeydi qalır. Danışıq təkrara düşmədikcə (`reviewSession.ts:28`) o qeyd göstərilmir, amma silinmir. Geri qaytarılanda yenə görünür.
- Danışıqdan başqa ekrana keçən tapşırıq artıq bitmiş dərsdə təkrara avtomatik girmir: `registerFinishedLessons` yalnız heç qeydi olmayan dərsi qeydə alır (`reviewSession.ts:129–139`). Bu, irəliləmə qaydasına toxunmamaq üçün belə qalır.

### 3.6 İki yığım: köhnə və V2

`designLessons.ts` bir funksiya da export edir: `buildDesignLessons({ screens })`. Tətbiq konfiqdəki yığımı işlədir.

Skriptlər üçün təklif: `check-all.cjs` hər yoxlamanı iki dəfə işlədir. İkinci dəfə mühit dəyişəni `BILTALK_BUILD=legacy` ilə. `screensPilot.ts` bu halda boş bayraq qaytarır. Belə olanda 29 yoxlama skriptinə toxunmaq lazım deyil. Tətbiqdə bu dəyişən olmur. Bunun Expo-da düz işlədiyini kod icraçısı Expo sənədinə görə yoxlamalıdır (AGENTS: "Expo has changed"). Alınmasa, ehtiyat yol: skriptlər `buildDesignLessons`-u birbaşa çağırır.

| Yığım | Hansı yoxlamalar | Niyə |
|---|---|---|
| Köhnə (bayraq bağlı) | hamısı, bugünkü kimi | Geri qaytarma həmişə yaşıl qalsın |
| V2 (konfiqdəki) | hamısı. İstisna yalnız köhnə karta bağlı iddialardır (§7.2), onların V2 əkizi `check-screens`-dədir | Yeni ekran da həmişə yaşıl qalsın |
| Yalnız göndərilən yığım | `check-word-memory`, `build-audio-manifest --check` | Fayl yalnız bir yığım üçün qurulur |

İstisnalar `check-all.cjs`-də səbəbi ilə yazılır və hesabatda görünür (indiki `OLD` siyahısı kimi, `check-all.cjs:11–14`). Gizli buraxılış olmur.

CI vaxtı təxminən iki dəfə artır (təxmin, ölçülməyib).

---

## 4. Mühərriklər

### 4.1 Quruluş

```
DesignLesson.tsx  taskView() (:1016)
  └─ task.type === 'screen' → <ScreenHost>
        ├─ TurnEngine  — Danış (S1), Soruş və et sualı (S2), Mini dialoq (S3), Yaz (W1)
        └─ ActEngine   — Dinlə və et (L1), Oxu və et (R1), Soruş və et hərəkəti (S2, 2-ci faza)
```

Yeni fayllar (təklif): `src/components/screens/ScreenHost.tsx`, `TurnEngine.tsx`, `ActEngine.tsx`, lövhələr. Saf məntiq (React yoxdur, skriptlə test olunur): `src/utils/screens/conversation.ts` (Mini dialoq reduceri), `intents.ts` (yeni niyyətlər), `act.ts` (lövhə yoxlaması), `secrets.ts` (sirr seçimi, toxumla).

### 4.2 ScreenHost

Mühərrik nəticəni özü yazmır. Yalnız `report(outcome)` çağırır. Host onu mövcud yollara çevirir (mexanika §3.0.4):

| Outcome | Host nə çağırır | Sətir |
|---|---|---|
| `graded` | `store(id, …)`; yazılı cavabdırsa `update(id, { written: true })` | `DesignLesson.tsx:693, 957` |
| `unverified: speech` | `settleUnverified(id)` | `:748` |
| `unverified: technical` | `settleUnverified(id, { technical, listeningUnverified })` | `:748` |
| `skipped` | `skipVoice` yolu | `:900` |
| `held`, `practice` | heç nə | — |

- `assisted` (köməklə) hostda hesablanır: `evidence()` (`:679–686`).
- Bir tapşırıq nəticəni bir dəfə göndərir. İkincisi atılır: mövcud `locked` (`:294`).
- Host dərs ekranının ortaq hissələrini işlədir: başlıq, Kömək düyməsi (`:1070`), "Keç" (`:1263`), "Yazaraq cavab ver" (`:1265`).
- `DesignLesson.tsx`-ə əlavə: ~60–100 sətir (dizayner təxmini). Host özü ~150–250 sətir (təxmin).

### 4.3 TurnEngine — təkrar işlənən hissələr (hamısı yoxlanıb)

| Hissə | Fayl:sətir |
|---|---|
| `HoldToTalk` (mikrofon; cihazda tanıyıcı yoxdursa daxili `RecorderHold`) | `HoldToTalk.tsx:22, 78` |
| `VoiceOrb` | `VoiceOrb.tsx:40` |
| `SayBubble`, `SituationTalk`, `WaitBubble`, `ChatThread`, `TileTray` (söz bankı), `EmojiKeys`, `SlowButton`, `SoundButton`, `FormSheet` | `TaskScreens.tsx:136, 216, 230, 161, 284, 275, 128, 116, 1320` |
| `ChatTimeline` | `ChatTimeline.tsx:19` |
| `LiveChat` (yalnız lent görünüşü) | `LiveChat.tsx:40` |
| `SituationCard`, `CallPanel`, `AudioPanel`, `Field`, `Capsule`, `MainButton`, `Header`, `KindChip` | `parts.tsx:258, 224, 198, 294, 90, 99, 31, 79` |
| `ResultPanel`, `ExplainSheet` | `LessonSheets.tsx:37, 132` |
| `PhotoCard` | `PhotoCard.tsx:10` |
| Yoxlama: `gradeText`, `assessPacketAnswer` | `designLesson.ts:245`, `packetAnswer.ts:112` |

Yeni: `conversation.ts` reduceri, niyyət cədvəli, növbə göstəricisi, "Özünü dinlə" paneli, kanal görünüşləri, Düzəlt kartı.

### 4.4 ActEngine — təkrar işlənən hissələr (hamısı yoxlanıb)

| Lövhə | Mövcud hissə | Fayl:sətir |
|---|---|---|
| `tap`, `place` | `DrawnScene`, `SceneSpots`, `ScenePlaceBoard`, `DragBoard` | `TaskScreens.tsx:582, 517`; `NewTaskScreens.tsx:286, 97` |
| `map` | `CountryMap` | `TaskScreens.tsx:818` |
| `give` | `PersonDot` var, lövhə yenidir | `NewTaskScreens.tsx:22` |
| `tray` | `TableArt`, `SortBoard`, `MenuBoard`, `OrderSheet` var, sini yenidir | `TaskScreens.tsx:554`; `NewTaskScreens.tsx:148, 230, 203` |
| `keypad`, `letters` | `PhoneKeypad`, `LetterBoard`, `AlphabetBoard` | `TaskScreens.tsx:1270, 1292`; `AlphabetBoard.tsx:16` |
| `form` | `FormSheet`, `ProfileCard` | `TaskScreens.tsx:1320`; `NewTaskScreens.tsx:366` |
| mətn (oxu) | `TapText`, `GlossBody`, `ChatThread` | `TaskScreens.tsx:67, 161`; `parts.tsx:143` |

### 4.5 Kodda olmayan adlar

Dizayner materialında bəzi adlar var, amma `src/components/design/`-də yoxdur:
- `HelpSheet`, `ActionCards` — yoxdur (Hakim 3 də tapıb). Kömək və izah `LessonSheets.tsx`-dədir.
- `TapBoard`, `PlaceBoard`, `TrayBoard`, `KeypadBoard`, `TagBoard` — yoxdur. Yeni yaradılacaq. Mövcud hissələri içinə alır.
- `ConversationEngine` — bu planda `TurnEngine` adlanır (kataloq adı).
- `RecorderHold` var, amma export olunmur (`HoldToTalk.tsx:78`). Ona `HoldToTalk` vasitəsilə çatılır.

---

## 5. `isSpoken()`

```ts
// src/utils/designLesson.ts, isTask-ın yanında (eskiz)
export const isSpoken = (t: DesignTask) =>
  t.type === 'voice' || (t.type === 'screen' && MODE[t.mode].skill === 'speaking');
```

Əlavə: `'screen'` iki siyahıya yazılır: `TASK_TYPES` (`designLesson.ts:84`) və ikinci `isTask` (`skills.ts:38–39`). `skillOf` (`skills.ts:23`) `screen` üçün `MODE[mode].skill` qaytarır.

Bütün `type === 'voice'` / `!== 'voice'` sətirlərini saydım. Cəmi 65 sətir: `DesignLesson.tsx` 46, `designLesson.ts` 10, `voiceRole.ts` 4, `skills.ts` 2, `reviewSession.ts` 1, `mixedPractice.ts` 1, `progressInsights.ts` 1.

**A. Mənaca dəyişməli (isSpoken-ə keçir) — 14 sətir**

| Yer | Nə edir |
|---|---|
| `reviewSession.ts:28` | gündəlik təkrara kim düşür |
| `mixedPractice.ts:35` | "Əvvəlki bölmədən" məşqi |
| `skills.ts:45` | dərsin bacarıq sayı (pool danışığı çıxır) |
| `skills.ts:119` | Bacarıq yoxlamasına seçim |
| `designLesson.ts:111–112` | tələb olunan / könüllü tapşırıqlar (Sual 18) |
| `DesignLesson.tsx:136, 149` | daşınan və qarışıq tapşırıq seçimi |
| `DesignLesson.tsx:632, 637, 643` | dərs sonu təkrar qeydiyyatı və daşıma |
| `DesignLesson.tsx:1307` | "Sabah bunu yenidən məşq edəcəyik" yazısı (qeydiyyatla eyni olmalıdır) |
| `DesignLesson.tsx:320` | `listeningTask`: səsli tərəf-müqabili olan danışıq ekranı dinləmə sayılmamalıdır |
| `progressInsights.ts:37` | `phraseOf`: `screen` budağı lazımdır |

**B. Hostun təkrar işlətdiyi Kömək və düymələr — `screen` budağı alır**
- `DesignLesson.tsx:681` (`evidence`: `modelOnScreen`), `:772` (`helpSteps` çağırışı), `:1070` (Kömək düyməsi), `:1263` ("Keç"), `:1265` ("Yazaraq cavab ver").
- `designLesson.ts:425–428` (`helpSteps`: İlk söz və Nümunə).

Mexanika §3.0.5 bunlardan `:1070, :1263, :1265` və `helpSteps`-i sayır. `:681` və `:772`-ni mən əlavə tapdım.

**C. Köhnə səs kartının görünüşü — dəyişmir**

`DesignLesson.tsx:318, 760, 796, 910, 931, 975, 1021, 1057, 1073, 1079, 1082–1083, 1099, 1110, 1145, 1230, 1233, 1238, 1266, 1269, 1296, 1299, 1309, 1311, 1318, 1327, 1330–1332, 1348–1352, 1367` və `designLesson.ts:410, 438, 443, 448, 456`.
Səbəb: yeni ekran `taskView`-da (`:1016`) daha əvvəl ScreenHost-a gedir. Bu sətirlərə çatmır.
İstisna: `designLesson.ts:468` (`isMissingPart`). Mexanikaya görə Yaz-da "Bir hissə qaldı" üçün genişlənir (mexanika §3.6).

**D. Səs — `screenLines(task)` budağı**
- `voiceRole.ts:63–68` (`voicedLines`). Yeni çıxarıcı `screenLines` ekranın bütün səslənən sətirlərini rolu ilə verir. Onu `build-audio-manifest`, `build-task-words`, `check-taught`, `check-parts`, `report-old-screens` oxuyur.

**E. Toxunulmur**
- `src/data/b1Course.ts:31–59`, `src/utils/lessonReview.ts:37`, `lessonPresentation.ts:7`, `lessonGuide.ts:51`. Bunlar köhnə paket kursunun `card.kind === 'voice'` yoxlamalarıdır, `DesignLesson` deyil.

**Qəbul şərti:** override yoxdursa `isSpoken(t)` ilə `t.type === 'voice'` eynidir. Ona görə İP-1-dən sonra heç bir davranış dəyişməməlidir: `check-all` yaşıl, `taskWords.ts` bayt-bayt eyni, `build-audio-manifest --check` keçir.

---

## 6. Danışığı bulud tanımasına qoşmaq

### 6.1 Bu gün
- `HoldToTalk` cihazda tanıyıcı yoxdursa (Expo Go) yalnız səs yazır (`HoldToTalk.tsx:28–31`).
- `DesignLesson.onRecording` onu dərhal "Yoxlanmadı" edir (`DesignLesson.tsx:972–977`).
- Bulud çağırışı yalnız `PacketLesson.tsx:285`-dədir.

### 6.2 Nə köçürülür (`PacketLesson.tsx:275–296, 348`)
1. Proxy ünvanı yoxdursa: bugünkü kimi "Yoxlanmadı" (`cloudSpeech.ts:9, 20`).
2. Dərs sessiyasında bir dəfə razılıq: "Razıyam" / "İndi yox" (`PacketLesson.tsx:291–295`). Mətnlər koddan götürülür (AGENTS qayda 12).
3. "Səs yoxlanılır…" və sorğu (`recognizeRecording`). Ləğv və köhnə sorğu üçün `AbortController` və sıra sayğacı.
4. Tanınan mətn göstərilir: "Belə eşitdik: …", sonra "Bəli, bunu dedim" / "Məni səhv eşitdi · Yenidən danış" (`PacketLesson.tsx:348`). Təsdiqsiz qiymət yoxdur (`server/speech-proxy/README.md:3`).
5. Təsdiqdən sonra mətn danışıq kimi qiymətlənir: köhnə kartda `answerSituation(text, true)` yolu (`DesignLesson.tsx:930`), yeni ekranda TurnEngine (`input: 'spoken'`).
6. İnam 0.35-dən aşağıdır, səs 0.3 s-dən qısa və ya 20.5 s-dən uzundur, sessiya yoxdur → "Yoxlanmadı" (`cloudSpeech.ts:20, 23, 33`).

Bu iş köhnə 169 danışıq tapşırığına da dərhal təsir edir. Bax "Açıq suallar" 3.

### 6.3 Ön şərtlər (sahib edir)

| Şərt | Harada deyilir |
|---|---|
| Azure Speech resursu. Açar yalnız serverdə, heç vaxt `EXPO_PUBLIC_*`-da yox | `server/speech-proxy/README.md:7, 9` |
| Proxy etibarlı HTTPS ünvanda. Server `127.0.0.1`-də qulaq asır, önündə HTTPS reverse proxy və ya tunel lazımdır | README `:10, :22` |
| Tətbiqdə Supabase qoşulub (`EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_KEY`) | `src/lib/supabase.ts:5–6` |
| Server eyni Supabase layihəsinə baxır (`SUPABASE_URL`, `SUPABASE_ANON_KEY`) | README `:8, :14` |
| Öyrənən Supabase-ə daxil olub. Giriş ekranı var | `cloudSpeech.ts:22–23`; `src/app/login.tsx:28` |
| Telefonda yerli `.env`-də `EXPO_PUBLIC_SPEECH_PROXY_URL`, sonra Expo yenidən başlayır | README `:22` |

### 6.4 Limitlər və sorğu büdcəsi
- 2 MiB, 20 s, bir aktiv sorğu, istifadəçiyə saatda 20 sorğu. Limit prosesdədir, server yenidən başlayanda sıfırlanır (README `:28`).
- F0 tarifi eyni anda yalnız 1 tanıma qəbul edir (README `:7`).
- README açıq deyir: bu pilotu ictimai və ya çox nüsxəli istehsal xidməti kimi qurmaq olmaz (README `:28`).
- Mini dialoq 2–3 sorğudur (hər növbə bir). Hissədə ≤1 Mini dialoq olsa, bir hissə təxminən 4–7 sorğudur (təxmin). Saatda 20 sorğu ~3 hissəyə çatır (təxmin). "Yenidən danış" da sorğudur.
- Tətbiqdə saatlıq sayğac: limit bitəndə, mikrofon icazəsi olmayanda və ya ardıcıl 2 "Yoxlanmadı"dan sonra ekran əvvəlcədən "Yazaraq cavab ver" təklif edir. Bu, bal yazmır, yalnız yol göstərir.

### 6.5 Dürüstlük
- Proxy README-si özü deyir: real iPhone, real Azure açarı və canlı server ilə yoxlanmayıb (README `:30`).
- Server testi `node --test server/speech-proxy/speech.test.mjs`-dir. README-dəki `npx jest …` əmri jest qurulmadığı üçün işləməz (bu, AGENTS qayda 3-ə görə icazəsiz qurulmur).
- Bu bölmədəki heç nə telefonda yoxlanmayıb.

---

## 7. Söz yaddaşı faylı (`TASK_WORDS`)

- `src/data/taskWords.ts` generasiya olunan fayldır, əl ilə yazılmır (`taskWords.ts:1–3`).
- Qurulur: `node scripts/build-task-words.cjs`. Məntiq `scripts/lib/task-words.cjs`-dədir.
- Açar: `lessonId:taskId` və ya sahə ID-si, review üçün `…@review` (`task-words.cjs:12–15, 79`).
- `targets()` tip-tip işləyir (`task-words.cjs:40–49`). `screen` budağı lazımdır: hədəf cavab (`say.rule.answers[0]`, `write.rule.answers[0]`, lövhə cavabları). `shown()` (`:38`) üçün də: eşidilən sətirlər (`screenLines`).
- `check-word-memory` faylı yenidən qurub bayt-bayt müqayisə edir (`check-word-memory.cjs:23–25`). Köhnə qalsa səhv verir. Bu, təhlükəsizlik toridir.
- Nə vaxt yenidən qurulur: hər override dəyişikliyindən və hər bayraq dəyişikliyindən sonra.
- Fayl yalnız göndərilən yığım üçün qurulur. Köhnə yığım göndərilmir, ona görə onun faylı lazım deyil.
- Eyni ID iki versiyada başqa sözlər soruşa bilər. Bu normaldır: fayl hansı yığım göndərilirsə onu əks etdirir.

---

## 8. Yoxlama skriptləri

### 8.1 Qayda
- `check-taught` və `check-parts` heç vaxt zəiflədilmir. Məzmun düzəldilir (AGENTS qayda 10).
- Hər dəyişiklikdən sonra `node scripts/check-all.cjs`. Tam yaşıl deyilsə commit yoxdur.
- Yeni `check-*.cjs` faylları `check-all`-a avtomatik düşür (`check-all.cjs:18`). Adı `check-` ilə başlamayan skript (məs. `report-old-screens.cjs`) yalnız hesabatdır.

### 8.2 Mövcud yoxlamalarda lazım olan `screen` budağı (oxudum)

| Skript | Nə tapdım | Nə edilir |
|---|---|---|
| `check-taught.cjs` | `asks()` (`:35`) tip-tip işləyir. `screen` budağı olmasa yeni ekranın ingiliscəsi **yoxlanmadan keçər**. Müxtəliflik qaydası `kind()` (`:100`) `screen` üçün hər kartda eyni dəyəri qaytarar və hər qonşu cütü səhv sayar | `asks()`-a `screen` budağı (`screenLines` + qəbul cavabları + nümunələr + mətn kartları + lövhə etiketləri). `kind()`-ə `screen` → `mode`. Bu, mexanikanın A1 qaydası ilə eynidir |
| `check-parts.cjs` | `isTask` (`:21`) `screen`-i avtomatik tapşırıq sayır. Amma hərf yoxlaması `answerText` (`:29`) yalnız köhnə sahələri oxuyur | `answerText`-ə ekranın cavab və sətir sahələri əlavə olunur |
| `check-error-kinds.cjs` | Bölmə 1–4 cədvəlinin hər açarı mövcud variantı göstərməlidir (`:37–46`). V2 yığımında əvəz olunan kartın köhnə variantı yoxdur, açar "köhnə sətir" səhvi verər | Cədvəl yoxlaması köhnə yığımda işləyir (cədvəl köhnə kartları təsvir edir). "Hər variantda kind var" yoxlaması (`:20–35`) hər iki yığımda qalır |
| `check-situation-pilot.cjs` | `u6d4_c08`-in `voice` olduğunu iddia edir (`:33`) | Köhnə yığımda olduğu kimi qalır. V2 əkizi `check-screens`-ə yazılır. Heç bir iddia silinmir (mexanika §3.0.8) |
| `check-word-memory.cjs` | Faylı yenidən qurur (`:23–25`) | Yalnız göndərilən yığım (§7) |
| `check-remote-audio.cjs` | `build-audio-manifest --check` işlədir (`:13`) | Manifest iki yığımın birləşməsi olanda keçir (§8.3 deyil, §9.3) |
| `report-old-screens.cjs` | "Yeni" yalnız `t.situation`-dur (`:16`) | `t.type === 'screen'` də yeni sayılır. Hər iki yığım üçün hesabat |

Mexanika §3.0.8 bu siyahıya bunları da əlavə edir: `check-placeholders`, `check-cities`, `check-recorded-audio`, `check-wrong-answers`, `check-quality`, `check-partial`, `check-help`, `check-situation`, `check-skills`, `check-spaced`, `check-smart-review`. Bunları sətir-sətir oxumamışam. İP-2-də dəqiq siyahı belə çıxır: bir nümunə override ilə V2 yığımında `check-all` işlədilir, səhv verən və ya `screen`-i görməyən hər yoxlama qeyd olunur.

### 8.3 Yeni yoxlamalar

| Skript | Nə yoxlayır | Çıxış |
|---|---|---|
| `check-screens.cjs` | Mexanika §3.0.8-in 9 qaydası (ID var, bacarıq = rejim, situasiya ≤3 sətir, cavab situasiyada yoxdur, hər sətrin səsi düz rolda var, ipucu cavab vermir, hər nümunə qəbul olunur, review fərqlidir, rejim məhdudiyyətləri). Üstəlik: sahə ID-ləri (§3.4-2), yeni söz mətndə (§3.4-3), qrup adı xəbərdarlığı (§3.4-4), "…" yoxdur, qaralama səs manifestinə düşmür, `u6d4_c08` pilot iddialarının V2 əkizi | səhvdə 1 |
| `check-dialogues.cjs` | Mini dialoq: kanonik yol sona çatır, növbədə ≤2 şaxə, hər nümunə öz şaxəsini seçir, tərəf-müqabil sətrində səhv ingiliscə yoxdur (mexanika §3.3) | səhvdə 1 |
| `check-canon.cjs` | Personaj faktları (`src/data/screens/canon.ts`, hər faktın `since` sahəsi). Ziddiyyət, faktın açılmazdan əvvəl işlənməsi, "səs = kimlik" (adlı personaj öz rolunda), deny-list sətri heç vaxt səslənmir, yalnız kanonla həll olunan dinləmə | "kanon gözləyir" faktları üçün əvvəlcə yalnız hesabat (Sual 5 cavablanana qədər) |
| `check-variety.cjs` | Mexanika §5 alqoritmi (A–H qaydaları) | əvvəlcə həmişə 0 (hesabat). Açıq bölmədə X qaydaları məcburi (bax "Açıq suallar" 6) |
| `check-screen-map.cjs` | Xəritə CSV-ləri (`BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`) ilə override faylları: hər dərs ID-si (640) və pool ID-si (159) CSV-də bir dəfə; override-ın ekran, rejim, bacarığı CSV sətri ilə eyni; açıq bölmədə hər override "təsdiqlənib"; müxtəliflik istisnası yalnız CSV-də yazılıbsa | açıq bölmədə səhvdə 1, qalanında hesabat |

Hər yeni yoxlamanın öz testi olur: qəsdən səhv nümunə ilə işlədilir və səhv tapdığı görünür (indiki `check-new-screens.cjs` nümunə kartları kimi). Səhv tapa bilməyən yoxlama zəif yoxlamadır.

---

## 9. Səs

### 9.1 Qayda (AGENTS qayda 16)
- Tətbiqin içində yalnız Bölmə 1–4 səsləri var. Bölmə 5-dən səs bölmə açılanda yüklənir.
- Tətbiq böyüməməlidir. Sahibin icazəsi olmadan yeni heç nə tətbiqə qoyulmur.
- Yükləmə hər dərs açılanda işə düşür: `prefetchUnitAudio(lesson.unit)` (`DesignLesson.tsx:292`). Bölmə nömrəsinə baxmır. Yəni texniki olaraq Bölmə 1–4 üçün də işləyir, əgər həmin bölmənin yüklənən faylı varsa.

### 9.2 Yeni sətir üçün addımlar
1. Override yazılır. `screenLines` sətri rolu ilə verir ("səs = kimlik").
2. `node scripts/build-audio-manifest.cjs` — `audio/audio_manifest.json`-a yeni sətir düşür (indi 2914 sətir).
3. Səs mövcud yolla yaradılır (`docs/SESLENDIRME.md`, `scripts/tts-generate.py` → `scripts/process-audio.py`). `process-audio.py` faylı `assets/audio/`-ya yazır. Yeni fayl oradan `audio-remote/en/unitN/<id>.m4a`-ya köçürülür.
4. Yenə `build-audio-manifest.cjs` — `src/data/remoteAudioFiles.ts` yenilənir. Fayl `assets/audio/`-da yoxdursa və `audio-remote`-dadırsa, yüklənən sayılır (`build-audio-manifest.cjs:104–112`).
5. `audio-remote` commit olunur. Sonra həmin commit `src/config/remoteAudio.ts`-də `REMOTE_AUDIO_BASE`-ə yazılır. `check-remote-audio` commit-də hər faylın olduğunu yoxlayır (`check-remote-audio.cjs:44–60`).
6. Səhv formalı səslər (deny-list) heç vaxt çalınmır. Silinmir (silmək geri dönməzdir, sahibin qərarıdır).

### 9.3 Lazım olan kod dəyişiklikləri
1. **Manifest iki yığımın birləşməsindən qurulur.** İndi səs indeksi (`audioFiles.ts`) yalnız manifestdəki sətirlərdən qurulur (`build-audio-manifest.cjs:145–156`). Yalnız V2 yığımından qurulsa, köhnə kartın sətirləri indeksdən çıxar və geri qaytarma səssiz qalar.
2. **Manifestdə `screen` budağı.** `task()` (`build-audio-manifest.cjs:105–120`) tip-tip işləyir. Yeni ekranın nümunələri də səslənməlidir (Kömək 4: "Nümunə və səs").
3. **Səs seçim sırası düzəlir.** `audioFor` (`src/utils/lessonAudio.ts:12–16`) belə axtarır: tətbiqdə öz rolu → tətbiqdə narrator → yüklənən → tətbiqdə istənilən. Problem: düz rolda yeni yazı yüklənən olsa, tətbiqdəki narrator yazısı ondan əvvəl çalınır. Məsələn, "Who's this?" tətbiqdə narrator, boy, strangerF, strangerM səsindədir (`src/data/audioFiles.ts:1104`). Tessa (friend) üçün yeni yazı yüklənən olsa, heç vaxt çalınmaz. Düzəliş: tətbiqdə öz rolu → yüklənən öz rolu → tətbiqdə narrator → qalanı. Kiçik dəyişiklikdir, amma "səs = kimlik" üçün şərtdir.

### 9.4 Ölçü
- Kataloqa görə yeni sətir: ilk mərhələdə ~20–60, bütün kataloqda ~150–250 (təxmin). Dizayner materialındakı 500–900 kataloqla əvəz olunub.
- Orta fayl ~22.8 KB (ölçüldü). Deməli bütün yeni səs ~3.4–5.7 MB olar (təxmin).
- İndi dəqiq bilinən yeni sətirlər: 16 (kataloq §6). Bu ~0.4 MB-dır (təxmin).
- Yüklənən paketə qoyulsa tətbiq 0 bayt böyüyür. Tətbiqə qoyulsa bu qədər böyüyür və icazə lazımdır.
- Kod və SVG səhnələr şəkil faylı deyil. Onların ölçüsü səslə müqayisədə kiçikdir (ölçülməyib).
- Yeni paket yoxdur. Hamısı Expo Go-da olan modullarla: `react-native-svg`, `expo-audio`, `expo-speech`, `expo-haptics`, `zustand` (hamısı `package.json`-da var).

### 9.5 Riskləri
- Yüklənən fayl telefonda olmayanda sətir `expo-speech` ilə oxunur (`lessonAudio.ts:1–3`). Dinləmə tapşırığında bu keyfiyyəti düşürə bilər. Belə cavabı "Yoxlanmadı" saymaq nəticə yazılışını dəyişir, ona görə sahibin qərarıdır ("Açıq suallar" 7).
- Bölmə 1 Dərs 1 ilk dərsdir. Orada yüklənən səs olsa, ilk açılışda internet lazımdır.
- `check-remote-audio.cjs`-in başlıq şərhi deyir: Bölmə 1–4-ün hər sətri tətbiqin içindədir (`:3`). Kod isə yüklənən faylı da qəbul edir (`:28–35`). Sahib yüklənən yolu seçsə, şərh yenilənməlidir. Yoxlama zəifləmir: hər sətrin faylı yenə olmalıdır.

---

## 10. Ölçü qaydası (AGENTS qayda 16) — qısa
- Səs: yeni sətir defolt olaraq yüklənən paketə.
- Şəkil: yeni şəkil faylı yoxdur. Bölmə səhnələri və bayraqlar kodla (SVG) çəkilir.
- Paket: yenisi yoxdur, `package.json` dəyişmir.
- Kod: ~2000–2800 yeni sətir TypeScript (təxmin, aşağıda). Bu, tətbiq ölçüsünə səslə müqayisədə az təsir edir (ölçülməyib).
- Gələcək (AGENTS 16): Bölmə 2–4-ü yükləməyə keçirmək və kiçik format (AAC 64k və ya Opus) — yalnız sahib soruşulandan sonra.

---

## 11. İş paketləri

"Gün" = bir nəfərin tam iş günü. Hamısı təxmindir. Pilotdan (İP-9) sonra yenidən hesablanır.

| № | Paket | Kim (§12) | Asılılıq | Təxmin | Qəbul şərti |
|---|---|---|---|---|---|
| İP-0 | Sahibin qərarları: proxy, səsin yeri, Sual 1, 18 və "Açıq suallar" | sahib | — | — | yazılı cavab |
| İP-1 | Boru xətti: `screen` tipi, `MODE`, `isSpoken()` (§5 A), `idsOf()`, `withScreens`, `screensPilot.ts` (boş), `buildDesignLessons`, iki yığımlı `check-all` | kod icraçısı | — | 2–4 gün | Davranış dəyişmir: `check-all` iki yığımda yaşıl, `taskWords.ts` və manifest bayt-bayt eyni |
| İP-2 | Yoxlamalar: mövcudlara `screen` budağı (§8.2), 5 yeni yoxlama (§8.3), hər birinin səhv nümunə testi | §12-yə bax | İP-1 | 5–8 gün | Səhv nümunələr tutulur; real kurs yaşıl |
| İP-3 | ScreenHost və `Outcome` (§4.2), B qrupu (§5) | kod icraçısı | İP-1 | 2–3 gün | Test override ilə hər Outcome düz yola gedir |
| İP-4a | Danışıq bağlantısı tətbiqdə (§6.2), saatlıq sayğac | kod icraçısı | İP-1 (İP-3 ilə paralel ola bilər) | 2–3 gün | URL yoxdursa bugünkü davranış; URL varsa razılıq → təsdiq → qiymət |
| İP-4b | Proxy qurulması (§6.3) | sahib (+ kod icraçısı kömək) | İP-0 | 1–2 gün + hesablar | Telefonda bir danışıq cavabı tanınır (sahib yoxlayır) |
| İP-5 | Maketlər: 6 ekran, ~8 yeni UI hissəsi, bölmə səhnələri (kataloq §8) | maket və yoxlama tərəfi | — (paralel) | ayrıca iş | Sahib təsdiqləyir (AGENTS qayda 8) |
| İP-6 | TurnEngine + `conversation.ts` + `intents.ts` (S1, S2 sualı, S3, W1) | kod icraçısı | İP-3, İP-5 (S1, S3, W1 maketləri) | 6–10 gün | Reduceri skriptlə test olunur; `check-dialogues` yaşıl |
| İP-7 | ActEngine + lövhələr + `act.ts` (L1, R1, S2 hərəkəti) | kod icraçısı | İP-3, İP-5 (L1, R1 maketləri) | 4–7 gün | Hər lövhə növü test override ilə işləyir |
| İP-8 | Səs kodu: `screenLines`, manifest birləşməsi və `screen` budağı, `audioFor` sırası (§9.3) | kod icraçısı | İP-1 | 1–2 gün | Geri qaytarmada manifest dəyişmir |
| İP-9 | Pilot: kataloq §10 sırası — B1 D4, sonra `u6d2_c07`, `u6d4_c08`, `u6d5_c08`, `u6d6_c06`. Override + review + yeni səs + telefon test siyahısı | məzmun (§12) + kod icraçısı | İP-2, 3, 6, 7, 8 | 3–5 gün | Sahib telefonda yoxlayır; `docs/YOXLAMA_VE_ISLER.md`-də siyahı (AGENTS qayda 15) |
| İP-10 | Review pilləkəni (`item.stage`), sirr seçimi, danışığın yazılı əkizi (Sual 1) | kod icraçısı | İP-6, İP-0 | 2–4 gün | İntervallar dəyişmir (`spacedReview.ts` toxunulmur) |
| İP-11 | Bölmə 1 məzmunu: 75 dərs tapşırığı + 75 review + 24 pool (review ilə) | məzmun | İP-9 | kobud 1–3 həftə | `check-all` iki yığımda yaşıl; `check-variety` məcburi |
| İP-12 | Bölmə 2–6 məzmunu (dərs tapşırığı: 112 / 114 / 96 / 94 / 64; pool: 32 / 25 / 25 / 27 / 26) | məzmun | İP-11 | bölmə başına kobud 1–3 həftə | eyni |
| İP-13 | İmtahanlar (85: 14 / 15 / 13 / 14 / 14 / 15) — ən sonda (kataloq §9) | məzmun | İP-12 | kobud 1–2 həftə | Mexanika §5 E qaydaları |
| İP-14 | Ssenari qatları: M1 xətti, bölmə səhnəsi, P1 paneli | kod icraçısı | İP-6, İP-7, maket | 4–8 gün | Heç biri nəticə yazmır |

Saylar: dərs, imtahan və pool sayları audit çıxışındandır (`scripts/audit-tasks.cjs`, `01_AUDIT.md` §1). Cəmlər tutur: 555 dərs, 85 imtahan, 159 pool.

Kod cəmi (İP-1, 2, 3, 4a, 6, 7, 8, 10): **~25–45 iş günü (təxmin)**. Maket, məzmun və səs yazısı buna daxil deyil.
Dizaynerin kod təxmini (sətir): mühərriklər ~1200–1700, host + tip + `isSpoken` ~250, yoxlamalar ~500. Mənim fikrimcə yoxlamalar §8.2 siyahısına görə ~500–800 olar (təxmin).

**Sıra (asılılıq):**
```
İP-0 ─────────────┐
İP-1 → İP-2 ──────┼→ İP-9 (pilot) → İP-11 (Bölmə 1) → İP-12 (2–6) → İP-13 (imtahan)
     → İP-3 → İP-6, İP-7 ┘
     → İP-4a ;  İP-0 → İP-4b
     → İP-8
İP-5 (maketlər) paraleldir, İP-6/7-dən əvvəl təsdiqlənməlidir
İP-6 → İP-10 ;  İP-6 + İP-7 → İP-14
```

---

## 12. Kim nə edir (AGENTS qayda 4)

AGENTS qayda 4: ekran kodunu ayrıca kod icraçısı öz `codex/...` branch-ında, `docs/previews/ekranlar/CODEX_<ad>.md` tapşırıq faylından yazır. Maketlər və yoxlama (review) ayrıca tərəfdir.

**Kod icraçısının işi (hər biri ayrıca `CODEX_<ad>.md` faylı ilə):**
- İP-1: tip, `MODE`, `isSpoken`, `idsOf`, `withScreens`, bayraq faylı, iki yığım.
- İP-3: ScreenHost, `DesignLesson.tsx` budağı.
- İP-4a: danışıq bağlantısı.
- İP-6, İP-7: mühərriklər, lövhələr, reducerlər.
- İP-8: `screenLines`, `audioFor` sırası, manifest dəyişiklikləri.
- İP-10, İP-14 kod hissəsi.

**Hər `CODEX_<ad>.md` faylında olmalıdır:** məqsəd; toxunulacaq fayl və sətirlər (bu plandan); toxunulmayanlar (`package.json`, bal, XP, intervallar, dərs faylları); qəbul şərti (`check-all` iki yığımda yaşıl, `npx tsc --noEmit`, lint); telefonda nə yoxlanacaq.

**Maket və yoxlama tərəfinin işi:** İP-5 maketləri (AGENTS qayda 8: yeni ekran əvvəl maket), `CODEX_*` tapşırıq fayllarını yazmaq, kod yoxlaması (AGENTS qayda 20: sonda bir yoxlayıcı).

**Sahibin işi:** İP-0 qərarları, Azure və Supabase hesabları, proxy hostinqi, telefonda Expo Go ilə test, "başla" (AGENTS qayda 1).

**Qayda 4 açıq demir:** override məzmunu (İP-9, İP-11–13) və yoxlama skriptləri (İP-2) kimin işidir. Bu, sahibin qərarıdır ("Açıq suallar" 12). Məzmun dəyişikliyi hər halda qayda 13 ilə yoxlanır (`git diff` üzrə məna yoxlaması).

---

## 13. Dizayner materialından nə götürüldü (arxitektura istiqaməti)

| Dizaynerin təklifi | Bu planda | Səbəb |
|---|---|---|
| 2 mühərrik + 1 host | götürüldü | kataloq §10 B |
| 5 ekran, 22 rejim | 6 ekran, 33 rejim | kataloq §4 |
| `ConversationEngine` | `TurnEngine` adı | kataloq |
| Override `designLessons` boru xəttində, regroup-dan sonra | götürüldü (§3.2) | — |
| `isSpoken()` | götürüldü; yer siyahısı tamamlandı (§5) | — |
| `Outcome` hesabatı | götürüldü (§4.2) | mexanika §3.0.4 |
| Saf reducerlər (`conversation`, `act`, `intents`) | götürüldü | skriptlə test üçün |
| Vahid `screenLines` çıxarıcısı | götürüldü (§5 D) | — |
| `PacketLesson` danışıq yolunun köçürülməsi | götürüldü (§6) | — |
| Klaviatura təklifi (icazə yox, limit, 2 dəfə Yoxlanmadı) | götürüldü (§6.4) | — |
| `check-situation-pilot` ləğv olunur | **silinmir**, köhnə yığımda qalır, V2 əkizi yazılır | mexanika §3.0.8 |
| Hekayə seçimi üçün `storyStore` (daimi) | **yoxdur**, yalnız sessiya | mexanika §4.2; kataloq ikinci store-u rədd edib |
| 500–900 yeni səs | ~150–250 (təxmin) | kataloq §10 |
| Pool üçün `actTask()` qurucusu | köməkçi kimi ola bilər; pool ID-si override-da olur | kataloq §9 |
| İmtahan sərt rejimdə (Kömək yox, təkrar cəhd yox) | götürüldü | mexanika §2.5 |
| Danışıq könüllü qalır | açıq sual (Sual 18) | kataloq §12 |
| TTS ilə çalınan dinləmə = Yoxlanmadı | açıq sual ("Açıq suallar" 7) | nəticə yazılışına təsir edir |
| Kod təxmini (sətir) | götürüldü, təxmin kimi (§11) | — |
| "1843 fayl, 44 MB" | yoxlandı (§2) | — |

---

## 14. Hakim 3-ün (texniki) tapıntıları və bu plan

| Tapıntı | Bu planda |
|---|---|
| Jest yoxdur, yoxlamalar `check-*.cjs`-dir | Bütün yeni yoxlamalar `scripts/check-*.cjs` (§8). Jest vəd olunmur |
| `HelpSheet`, `ActionCards` kodda yoxdur | Yalnız yoxlanmış adlar (§4.3–4.5) |
| Səs iddiaları manifestə uyğun deyil | `check-screens` hər sətri `audio_manifest.json`-da düz rolda yoxlayır (§8.3) |
| Öyrənənə "…" göstərilir (R1 nümunəsində) | `check-screens` və `check-placeholders` `screen` budağı ilə (§8.2–8.3) |
| Öyrədilməmiş ingiliscə riski ("but") | `check-taught` `asks()`-a `screen` budağı (§8.2) |
| Expo Go-da danışıq yoxlanmır | §6, İP-4. Bu olmadan danışıq "Yoxlanmadı" qalır |
| `reviewSession.ts:28` danışığı çıxarır | `isSpoken` (§5 A) + Sual 1 |
| Pillə keçid qaydasına toxunmaq qadağandır | `spacedReview.ts` toxunulmur (§1, İP-10) |
| Xərc: iki eyni vaxtlı səs, silinən səslər, ikinci store | Planda yoxdur: bir səs oyunçusu (`lessonAudio.ts:19–21`), deny-list, store yoxdur |
| Bütün ID-lər mövcuddur | `check-screen-map` bunu hər dəfə yoxlayır |
| "1843 fayl, 44 MB" yoxlanmayıb | Yoxlandı: 1843 fayl, ~42 MB bayt (§2) |
| Proxy F0, 20 sorğu/saat, giriş tələb edir | §6.3–6.4 |

---

## 15. Risklər

| Risk | Təsir | Nə edirik |
|---|---|---|
| Proxy qurulmur | Danışıq yenə "Yoxlanmadı", danışıq hədəfi yalnız planda qalır | Hər danışıq ekranında yazılı yol; hesabatda 3 rəqəm (planlaşdırılan, cəhd edilən, yoxlanmış) |
| Saatda 20 sorğu limiti | Uzun sessiyada tanıma kəsilir | Saatlıq sayğac, klaviatura təklifi, hissədə ≤1 Mini dialoq |
| İki yığım CI vaxtını artırır | Yoxlama uzanır (təxmin ~2 dəfə) | Ölçülür; lazım olsa yalnız açıq bölmələrin dərsləri ikinci dəfə |
| Köhnə karta bağlı yoxlamalar V2-də səhv verir | Qırmızı CI | İstisna siyahısı səbəbi ilə (§3.6), V2 əkizi `check-screens`-də |
| Səs seçim sırası (`audioFor`) | Düz rolda yeni yazı çalınmır | §9.3-3 düzəlişi İP-8-də, pilotdan əvvəl |
| Yüklənən səs gecikir | Sətir `expo-speech` ilə oxunur | Açıq sual 2 və 7 |
| `DesignLesson.tsx` böyükdür (1783 sətir) | Dəyişiklik riski | Yalnız bir budaq + B qrupu; qalanı yeni fayllarda |
| Telefonda heç nə yoxlanmayıb | Naməlum səhvlər | Hər paketdən sonra sahibin telefon test siyahısı (AGENTS qayda 15) |

---

## Açıq suallar

1. **Proxy.** Qurulsunmu? Harada (HTTPS hostinq), kimin hesabı ilə? README bunu istehsal üçün deyil, pilot üçün yazır (`server/speech-proxy/README.md:28`). Hamı üçün açılanda ödənişli tarif lazımdırmı? (Kataloq Sual 2.)
2. **Yeni səslərin yeri, Bölmə 1–4.** Yüklənən paket (tətbiq böyümür, ilk dəfə internet lazımdır, olmayanda `expo-speech`) və ya tətbiqin içi (~3.4–5.7 MB böyüyür, təxmin, icazə lazımdır)? Bölmə 1 Dərs 1-də yeni səs olsunmu?
3. **Bulud tanıması köhnə danışıq kartlarına da açılsınmı?** İP-4a bütün 169 köhnə danışıq tapşırığına təsir edir: "Yoxlanmadı" əvəzinə qiymət yazılar. Formul dəyişmir, amma halqa, təkrar və "Mükəmməl" bonusu bu cavabları görməyə başlayır. Yoxsa yalnız yeni ekranlarda?
4. **Danışığın yazılı əkizi (Sual 1).** Mexanika (§3.0.7) deyir: eyni ekran və rejim, cavab yazılır. Fərziyyələr faylı deyir: ayrıca Yaz (W1) ekranı. Kod üçün biri seçilməlidir. Birincidə `check-screens`-in "review eyni ekrandadır" qaydası qalır. İkincidə bu qaydaya istisna lazımdır. Əlavə: artıq bitmiş dərslərin danışıq tapşırıqları da cədvələ girsinmi? Bu, yeni qeydiyyat yolu istəyir (`registerFinishedLessons` yalnız qeydi olmayan dərsi götürür, `reviewSession.ts:133`).
5. **V2 review yoxdursa köhnə review.** Kataloq §9 bunu deyir. Amma `reviewTask` review-u əsas kartın üstünə `type: card.type` ilə yazır (`designLesson.ts:99–103`). Köhnə review yeni ekran kartına birləşə bilməz, üstəlik bacarığı fərqli ola bilər. Təklifim: bölmə yalnız hər override-ın V2 review-u hazır olanda açılsın. Razısınızmı?
6. **Pilotda müxtəliflik.** Pilotda hissənin bir hissəsi köhnə, bir hissəsi yenidir. Köhnə kartın rejimi yoxdur. Təklifim: `check-variety`-nin X qaydaları yalnız bütün tapşırıqları V2 olan hissədə məcburi olsun, qalanında hesabat. Razısınızmı?
7. **`expo-speech` ilə çalınan dinləmə.** Səs faylı telefonda olmayanda dinləmə tapşırığı sintez səslə çalınır. Bu cavab "Yoxlanmadı" sayılsınmı? Bu, nəticə yazılışını dəyişir.
8. **OTA.** `expo-updates` yoxdur. Bayraq və düzəlişlər telefona yeni JS ilə çatır. Belə qalsın, yoxsa paket əlavə olunsun (`package.json` dəyişir, AGENTS qayda 3)?
9. **Tələb olunan / könüllü (Sual 18).** Köhnə məcburilik saxlanılsa, `withScreens` köhnə kartın tipini ayrıca sahədə saxlamalıdır (`designLesson.ts:111–112` onu oxuyar). Hansı seçilir?
10. **Pilot sırası.** Kataloq §10: əvvəl B1 D4, sonra `u6d2_c07`, `u6d4_c08`, `u6d5_c08`, `u6d6_c06`. `u6d6_c06` Qaralamanı düzəlt-dir və Sual 9-dan asılıdır. Bu sıra qalırmı?
11. **`check-remote-audio` şərhi.** Bölmə 1–4 yeni səsi yüklənən olsa, başlıq şərhi (`:3`) "tətbiqin içində" deməkdən çıxmalıdır. İcazə verirsinizmi?
12. **Override məzmununu və yoxlama skriptlərini kim yazır?** AGENTS qayda 4 yalnız ekran kodunu və maketi bölür.
13. **Kataloqun digər sualları** (11, 15, 16, 17 və s.) kod paketlərini bloklamır: cavab gələnə qədər indiki davranış saxlanılır. Cavablar İP-10 və İP-13-dən əvvəl lazımdır.
