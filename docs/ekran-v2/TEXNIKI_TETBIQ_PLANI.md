# Texniki tətbiq planı (V2 ekranları)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.
Brif §19 (texniki arxitektura) və §26 sualına cavabdır.
Qərarlar kataloqda (`out/YENI_EKRANLAR_KATALOQU_V2.md`) və mexanikada (`out/EKRAN_MEXANIKALARI_VE_REJIMLER.md`) verilib. Bu plan onları dəyişmir. Fikir ayrılığı olan yer "Açıq suallar"dadır.
Kod sətirləri repo HEAD `9d4aa13` (14 Dec 2026) üzrə oxunub.
"təxmin" yazılan hər rəqəm hesablama deyil, qiymətləndirmədir.

---

## 0. Qısa xülasə

1. **Köhnə tapşırıq silinmir.** Yeni ekran köhnə tapşırığın **eyni ID-si** ilə onun yerinə qoyulur. Buna override xəritəsi deyirik. ID eyni qaldığı üçün irəliləmə, gündəlik təkrar, söz yaddaşı və bacarıq halqası öz-özünə işləyir.
2. **Hər bölmənin öz açarı var** (`SCREENS_ON`). Açar bağlıdırsa, bölmə köhnə qalır. Bir tapşırığı ayrıca köhnəyə qaytarmaq olar (`SCREENS_OFF_IDS`).
3. **Kodda 2 mühərrik + 1 host olur:** TurnEngine (Danış, Soruş və et, Mini dialoq, Yaz), ActEngine (Dinlə və et, Oxu və et, Soruş və et-in hərəkət hissəsi), ScreenHost (nəticəni mövcud yazılış yollarına ötürür).
4. **`isSpoken()`** bu gün 8 faylda 77 sətirdə olan `'voice'` yoxlamalarının mənaca vacib olanlarını bir yerə yığır.
5. **Bulud səs tanıması** dərs ekranına qoşulur. Nümunə köhnə paket ekranından götürülür. Amma işləməsi üçün sahibin quraşdırma işləri lazımdır (§6).
6. **Yoxlamalar zəiflədilmir.** `check-taught` və `check-parts` yeni ekranı da yoxlamalıdır. Yoxsa yeni ekran yoxlanmadan keçər (AGENTS 10).
7. **Səs:** xəritədə cəmi 7 yeni sətir var (~0.15 MB, təxmin). U1–4-ün 4 sətri tətbiqə, U5–6-nın 3 sətri yüklənən səsə (ACIQ T6). Tətbiqə qoymaq üçün sahibin razılığı lazımdır (AGENTS 16).
8. **Kod işi:** təxminən 27–45 iş günü (təxmin). Məzmun işi bölmə başına ayrıca (§11).

---

## 1. Nə dəyişmir (donmuş)

| Nə | Harada | Qayda |
|---|---|---|
| Dərs XP-si | `src/utils/rewards.ts:3` (`LESSON_XP = 20`), `src/store/userStore.ts:184` | Toxunulmur |
| "Mükəmməl" bonusu | `src/store/userStore.ts:185` | Toxunulmur |
| Ürək (can) | `src/store/userStore.ts:155` | Toxunulmur |
| Dərsin bitmə şərti | `src/store/userStore.ts:165–175` | Toxunulmur |
| 7-ci xəritə dərsində tələb olunan danışıq | `src/store/userStore.ts:150–151` | Toxunulmur |
| Təkrar intervalları | `src/utils/spacedReview.ts:9–10` (`[1,3,7,14]`, 30 gün) | Toxunulmur |
| Təkrar addımı (+1 / −2) | `src/utils/spacedReview.ts:37–40` | Toxunulmur |
| Təkrar açarı | `src/utils/spacedReview.ts:15–19` (`dərsID:tapşırıqID`) | Toxunulmur |
| Halqada "Köməklə" = 0.5 | `src/utils/skills.ts:54–57` | Toxunulmur |
| İmtahan keçid şərti (≥60% yoxlanmış) | `src/components/design/DesignLesson.tsx:1547–1554` | Toxunulmur |

Mexanika §1.6-da 4 qərar sahibdədir (Mətni göstər, yazılı cavab bacarıq yoxlamasında, İpucu, required/optional). Bu plan onları öz-özünə etmir. Kod hazırlanır, amma qərar gəlməyincə köhnə davranış qalır.

---

## 2. Bugünkü vəziyyət (yoxlanmış faktlar)

| Fakt | Mənbə |
|---|---|
| Kursda 640 tapşırıq, 555 review versiyası, 159 pool tapşırığı, 85 imtahan hissəsi | `designLessons` üzərindən node ilə sayılıb |
| Bölmə üzrə dərs / imtahan / pool tapşırığı: U1 75/14/24 · U2 112/15/32 · U3 114/13/25 · U4 96/14/25 · U5 94/14/27 · U6 64/15/26 | eyni |
| Danışıq (`voice`) tapşırığı bölmə üzrə: 31/25/29/27/31/26 | eyni |
| Bütün dərslər bir yerdən gəlir: `designLessons` | `src/data/designLessons.ts:18` |
| Expo Go. `expo-updates` paketi yoxdur | `package.json` |
| `jest` quraşdırılmayıb. Yoxlamalar node skriptləridir | `package.json` (devDependencies: yalnız `@types/react`, `typescript`); `scripts/check-all.cjs` |
| GitHub hər push-da `check-all` işlədir | `.github/workflows/check.yml:21` |
| Dərs ekranında hər səs yazısı "Yoxlanmadı" olur | `DesignLesson.tsx:972–977` |
| Bulud tanıması yalnız köhnə paket ekranındadır | `src/components/lesson/PacketLesson.tsx:42, 275–296` |
| Proxy ünvanı repoda yoxdur (`.env` yoxdur, `.gitignore:33–36`) | `src/utils/cloudSpeech.ts:7–16` |
| Tətbiq içində səs: 1843 fayl, 42.0 MB (`du`: 44M), orta 22.3 KiB | `assets/audio` ölçülüb |
| Yüklənən səs: U5 624 fayl 13.4 MB, U6 455 fayl 11.3 MB | `audio-remote/en/unit5`, `unit6` ölçülüb |
| Kodda **olmayan** adlar: HelpSheet, ActionCards, TapBoard, PlaceBoard, TrayBoard, KeypadBoard, TagBoard, ConversationEngine, TurnEngine, ActEngine, ScreenHost, isSpoken, screenLines, withScreens, SCREENS_ON | `src/` üzrə grep |
| Mərhələ 3 xəritəsi tamdır: iş qovluğunda 640 dərs tapşırığı + 159 pool sətri, 7 unikal yeni səs sətri (9 tapşırıq); repo nüsxəsi köhnədir (5 dərs-günü) | `map/out/*.json`, `SES_VE_VIZUAL_EHTIYACLAR.csv`, `docs/ekran-v2/is/map/out/` |
| Xəritədəki bütün ID-lər (640 + 159) kursda var və təkrarlanmır | `node map/check.cjs all`: 640/640, 159/159, 0 xəta |

---

## 3. Override xəritəsi

### 3.1 Fayllar

| Fayl | Nə saxlayır |
|---|---|
| `src/data/screens/modes.ts` | `MODE` cədvəli: 33 rejim, hər birinin ekranı və bacarığı (mexanika §3.0.1) |
| `src/data/screens/types.ts` | `ScreenTask` tipi (mexanika §3.0.2) |
| `src/data/screens/overrides/u1.ts … u6.ts` | `tapşırıq ID → yeni ekran` xəritəsi. Əvvəlcə boşdur |
| `src/config/screensPilot.ts` | `SCREENS_ON` (hansı bölmə açıqdır), `SCREENS_OFF_IDS` (ayrıca bağlanan ID-lər) |
| `src/data/screens/withScreens.ts` | Kartı override ilə əvəz edən funksiya |

Hamısı `src/data` altındadır. Ona görə `check-placeholders` ("…" yoxlaması, `scripts/check-placeholders.cjs:4`) və `check-cities` (`scripts/check-cities.cjs:38`) yeni mətni öz-özünə yoxlayır.

### 3.2 Boru xəttində yeri

Bu gün (`src/data/designLessons.ts:18`):

```
[ ...bölmə dərsləri ... ].map(withExplains).map(withKindTags)
```

Plan (mexanika §3.0.3 ilə eyni):

```
buildDesignLessons(flags) = [ ... ].map(withExplains).map(withKindTags).map(withScreens(flags))
designLessons = buildDesignLessons(SCREENS_ON)
```

Niyə bu sıra:

| Addım | Niyə override ondan **sonra** gəlir |
|---|---|
| `regroup` (`src/data/regroup.ts:18`, `unit2/3/4/regrouped.ts`) | Dərsləri yenidən qruplaşdırır, amma kart ID-lərini saxlayır. Override ID ilə tapır, ona görə qruplaşmadan asılı deyil |
| `withPools` (`unit2/index.ts:56`, `unit3:28`, `unit4:24`, `unit5:22`, `unit6:19`) | Pool tapşırıqları da ID ilə əvəz olunur |
| `withExplains` (`src/data/explainCards.ts:338`) | İzah kartı `e.after` (tapşırıq ID) ilə yerləşir. ID eyni qalır, izah yerində qalır |
| `withKindTags` (`src/data/errorKindTags.ts:1399`) | `KIND_TAGS` açarları köhnə variantların adını daşıyır. Yeni ekran səhv növünü öz variantında daşıyır |

`withScreens` belə işləyir: kartı və pool tapşırığını `{ ...override, id, number }` ilə əvəz edir. ID və nömrə köhnədən gəlir. Açıq olmayan bölməyə və `SCREENS_OFF_IDS`-dəki ID-yə toxunmur.

### 3.3 Eyni ID nəyi qoruyur

Bunların hamısı `designLessons`-dan və ya ID-dən oxuyur. Ona görə dəyişiklik lazım deyil:

| Sistem | Harada | Nə olur |
|---|---|---|
| Gündəlik təkrar | `src/data/reviewSession.ts:34–50`, `spacedReview.ts:15–19` | Açar `dərsID:tapşırıqID` eyni qalır |
| Səhv növü gücü | `src/utils/errorKinds.ts:43–55` | Variantların `kind`-ı oxunur |
| Söz yaddaşı | `src/data/taskWords.ts` | Yenidən qurulmalıdır (§7) |
| Dərs nəticə hədəfləri | dərs faylları, məs. `src/data/unit6/lesson6.ts:202` | ID ilə bağlıdır |
| "Sabaha keçən" tapşırıq (carry) | `DesignLesson.tsx:129–155` | ID ilə |
| Bacarıq yoxlaması | `src/utils/skills.ts:119` | Dərsdən oxuyur |

### 3.4 Override yazma qaydaları

1. **Hər ID mövcud olmalıdır.** Yeni ID yaradılmır. İki sahəli (`two`) tapşırığın sahə ID-ləri də saxlanır. Bu gün sahə ID-ləri 10 yerdə ayrıca açılır: `DesignLesson.tsx:155, 602, 634, 644, 1282, 1422, 1576`, `reviewSession.ts:29`, `designLesson.ts:111`, `scripts/lib/task-words.cjs:41`. Plan: bir `idsOf(task)` köməkçisi. Yeni ekran iki cavab istəyirsə, köhnə sahə ID-lərini işlədir.
2. **Yeni söz yalnız öyrədilmiş sözdür.** Override köhnə tapşırığın öyrətdiyi sözü itirməməlidir. Bölmə 5+ dərslərində söz tapşırığın içində vurğulanır (`scripts/lib/fresh-words.cjs:15–16`). Override o sözü saxlamalıdır.
3. **Nəticə hədəfinin qrup adı.** Məs. `src/data/unit6/lesson6.ts:202`: `{ group: 'Danışıq', … }`. Tapşırığın bacarığı dəyişsə, bu ad köhnə qalır. `check-screens` bunu tutmalıdır.
4. **V2 review versiyası.** Hər override öz `review` sahəsini gətirir. Səbəb: `reviewTask` (`src/utils/designLesson.ts:99–103`) `{...card, ...card.review, type: card.type}` edir. Yeni ekranın review-u yoxdursa, əsas kart göstərilir. Köhnə review öz-özünə gəlmir (bax Açıq sual 5).
5. **"…" olmur.** Öyrənənə görünən mətndə "…" qadağandır (`check-placeholders`). Telefon nömrəsi kimi nümunələr tam yazılır.

### 3.5 Açar və geri qaytarma

- Açar modul sabitidir. Tətbiq işləyərkən dəyişmir.
- Bu gün `expo-updates` yoxdur. Yəni açarın dəyişməsi telefona yalnız yeni JS ilə çatır (Expo Go-da yeni yükləmə). Mexanika "OTA ilə gəlir" deyir. Bu, paket qərarıdır (AGENTS 3). Açıq sual 8.

Geri qaytarma addımları:
1. `screensPilot.ts`-də bölməni bağla və ya ID-ni `SCREENS_OFF_IDS`-ə yaz.
2. `node scripts/build-task-words.cjs` (§7).
3. `node scripts/build-audio-manifest.cjs` (§9).
4. `node scripts/check-all.cjs` tam yaşıl olmalıdır.
5. Commit, push.

Öyrənənin məlumatına təsiri (kod oxunub):

| Hal | Nə olur |
|---|---|
| Tapşırıq danışıq ekranına keçir | Təkrar elementi silinmir, sadəcə gəlmir: `buildReviewLesson` onu atlayır (`reviewSession.ts:41`). Geri qaytarılanda yenə gəlir |
| Danışıq tapşırığı yazı/dinləmə/oxuma ekranına keçir, dərs artıq bitib | `registerFinishedLessons` yalnız heç bir elementi olmayan dərsi qeydiyyata salır (`reviewSession.ts:129–140`). Yeni tapşırıq dərs yenidən bitənə qədər təkrara düşmür. Dərs bitəndə `registerItem` onu əlavə edir; köhnə element dəyişmir (`spacedReview.ts:29–34`) |
| Açar bağlanır | Heç bir element silinmir. Köhnə kart eyni açarla davam edir |

Yoxlanmayıb: ana səhifədəki "gözləyən təkrar" sayı yatmış elementləri sayırmı. İP-2-də yoxlanmalıdır.

### 3.6 İki yığım

Yoxlamalar iki vəziyyəti görməlidir (mexanika §3.0.3):
- **köhnə yığım**: bütün açarlar bağlı;
- **tam yığım**: bütün override-lar açıq.

Plan:
- `designLessons.ts` `buildDesignLessons(flags)` ixrac edir.
- Yeni `scripts/lib/builds.cjs` iki yığımı verir. Skriptlər TypeScript-i artıq özləri yükləyir (`scripts/build-task-words.cjs:5–8`, `scripts/check-taught.cjs:7–10`), yeni paket lazım deyil.
- Tətbiq kodunda skript üçün xüsusi budaq olmur.

Hansı yoxlama hansı yığımda:

| Yoxlama | Köhnə | Tam | Göndərilən (`SCREENS_ON`) |
|---|---|---|---|
| `check-taught`, `check-parts`, `check-screens` (yeni) | ✓ | ✓ | |
| `check-error-kinds`: hər variantda kind (`:20–35`) | ✓ | ✓ | |
| `check-error-kinds`: `KIND_TAGS` açarı mövcud variantı göstərir (`:40–47`) | ✓ | | |
| `TASK_WORDS` qurulması və `check-word-memory` | | | ✓ |
| Səs manifesti | köhnə + tam birlikdə (§9) | | |
| Qalan yoxlamalar | İP-3-də bir-bir baxılır | | |

`KIND_TAGS` yoxlaması tam yığımda səhv verərdi: əvəz olunan tapşırığın köhnə variantı orada yoxdur. Ona görə yalnız köhnə yığımda işləyir. Bu, yoxlamanı zəiflətmək deyil: köhnə kart hələ də göndərilə bilər.

### 3.7 Xəritə rejim adları

Mərhələ 3 xəritəsi rejimi qısa slug ilə yazır (məs. `S1.cavab`). Mexanika rejim id-si işlədir (məs. `S1.reply`). Kodda bir ad olmalıdır. Plan: kodda mexanika id-si. Xəritə yoxlaması slug-ı bu cədvəllə çevirir:

| Ekran | slug → rejim id |
|---|---|
| S1 | cavab→reply, basla→open, ozun→self, sekil→picture, otur→relay, duzelt→correct, novbe→yourTurn |
| S2 | sec→pick, qeyd→note, hazirla→prepare |
| S3 | budaq→branch, baslat→open, temir→repair, duzelis→fix |
| L1 | tap→place, kime→give, qeyd→note, hazirla→prepare, qerar→final, ferq→contrast |
| R1 | kime→give, hara→find, son→latest, cavabsiz→unanswered, detektiv→detective |
| W1 | cavab→reply, ilk→first, sesli→voiceMsg, iki→two, forma→form, sekil→caption, xeber→relay, qaralama→draft |

---

## 4. Mühərriklər və ScreenHost

### 4.1 Quruluş

```
DesignLesson
  └─ task.type === 'screen' → <ScreenHost>
        ├─ TurnEngine  (S1, S2 sual hissəsi, S3, W1)
        └─ ActEngine   (L1, R1, S2 hərəkət hissəsi)
```

- Mühərriklərin məntiqi təmiz funksiyadır (React yoxdur): `src/utils/screens/turn.ts`, `act.ts`, `intents.ts`. Belə olanda node skripti onları test edə bilir. jest lazım deyil.
- Ekran hissəsi: `src/components/design/screens/TurnEngine.tsx`, `ActEngine.tsx`, `ScreenHost.tsx`.
- `screenLines(task)`: ekranın bütün səslənən sətirlərini verir (rol + mətn). Bunu səs manifesti, `TASK_WORDS` və yoxlamalar oxuyur.

### 4.2 ScreenHost nəticəni necə yazır

Mühərrik nəticəni özü yazmır. Yalnız `report(outcome)` çağırır (mexanika §3.0.4). Host mövcud yolları işlədir:

| Nəticə | Host nə çağırır | Mövcud kod |
|---|---|---|
| `graded` | `store(...)`; yazılı cavab + danışıq ekranı → `written: true` | `store` `DesignLesson.tsx:693`; yazılı = yazı `:1579–1580` |
| `unverified: speech` | `settleUnverified(id)` | `:748` |
| `unverified: technical` | `settleUnverified(id, { technical, listeningUnverified })` | `:748`, `:893–897` |
| `skipped` | `skipVoice` yolu | `:900` |
| `held`, `practice` | heç nə | — |

- "Köməklə" (`assisted`) host-da hesablanır: `evidence()` (`DesignLesson.tsx:679–686`).
- Hər tapşırıq nəticəni ən çox bir dəfə göndərir. İkincisi atılır: mövcud `locked` (`:294`, `:797`).

### 4.3 Mövcud komponentlərdən nə götürülür (hamısı yoxlanıb)

**TurnEngine:**

| Lazım olan | Komponent | Fayl:sətir |
|---|---|---|
| Danışan şəkli | `Avatar` | `TaskScreens.tsx:29` |
| Danışığın baloncuğu | `SayBubble`, `SituationTalk`, `WaitBubble` | `TaskScreens.tsx:136, 216, 230` |
| Çat axını | `ChatThread`, `ChatTimeline`, `LiveChat` | `TaskScreens.tsx:161`; `ChatTimeline.tsx:19`; `LiveChat.tsx:40` |
| Mikrofon | `HoldToTalk` (default export) | `HoldToTalk.tsx:22` |
| Səs dalğası | `VoiceOrb` | `VoiceOrb.tsx:40` |
| Zəng paneli | `CallPanel` | `parts.tsx:224` |
| Situasiya kartı | `SituationCard` | `parts.tsx:258` |
| Yazı sahəsi | `Field` | `parts.tsx:294` |
| Söz bankı | `TileTray`, `PickedChips` | `TaskScreens.tsx:284, 260` |
| Boşluqlu cümlə | `GapSentence` | `TaskScreens.tsx:301` |
| Forma | `FormSheet`, `ProfileCard` | `TaskScreens.tsx:1320`; `NewTaskScreens.tsx:366` |
| Nəticə paneli | `ResultPanel` | `LessonSheets.tsx:37` |
| Kömək vərəqi | `Sheet`, `SheetOption` | `parts.tsx:110, 172` |
| Düymələr, başlıq | `MainButton`, `Capsule`, `Header`, `KindChip` | `parts.tsx:99, 90, 31, 79` |

**ActEngine:**

| Lazım olan | Komponent | Fayl:sətir |
|---|---|---|
| Dinləmə düyməsi ▶ | `SoundButton`, `SlowButton` | `TaskScreens.tsx:116, 128` |
| Səs paneli | `AudioPanel` | `parts.tsx:198` |
| Şəkil zolağı | `PictureBand`, `PhotoCard` | `TaskScreens.tsx:92`; `PhotoCard.tsx:10` |
| Səhnədə yer seçmək | `SceneSpots`, `ScenePlaceBoard` | `TaskScreens.tsx:517`; `NewTaskScreens.tsx:286` |
| Çəkib qoymaq | `DragBoard`, `SortBoard`, `OrderSheet` | `NewTaskScreens.tsx:97, 148, 203` |
| Uyğunlaşdırma | `MatchBoard` | `TaskScreens.tsx:347` |
| Menyu | `MenuBoard` | `NewTaskScreens.tsx:230` |
| Kimə vermək | `PersonDot` | `NewTaskScreens.tsx:22` |
| Seçim | `ChoiceOption` | `parts.tsx:272` |
| Klaviatura | `PhoneKeypad`, `LetterBoard`, `EmojiKeys` | `TaskScreens.tsx:1270, 1292, 275` |
| Çəkilmiş səhnə | `DrawnScene`, `RoomArt`, `TableArt`, `CountryMap` | `TaskScreens.tsx:582, 543, 554, 818` |
| Mətndə toxunmaq | `TapText` | `TaskScreens.tsx:67` |

**Kodda olmayan, yeni yaradılacaq:** `ScreenHost`, `TurnEngine`, `ActEngine`. Başqa dizayn sənədlərində adı keçən `HelpSheet`, `ActionCards`, `TapBoard`, `PlaceBoard`, `TrayBoard`, `KeypadBoard`, `TagBoard` kodda yoxdur. Onların yerinə yuxarıdakı mövcud komponentlər işlədilir. Yeni komponent lazım olsa, əvvəl maket olur (AGENTS 8).

Qeyd: `RecorderHold` (`HoldToTalk.tsx:78`) ixrac olunmur. Yalnız `HoldToTalk` işlədilir.

### 4.4 Mövcud məntiqdən nə götürülür

| Məntiq | Fayl:sətir | Dəyişiklik |
|---|---|---|
| Cavabı qiymətləndirmə | `gradeText`, `src/utils/designLesson.ts:245` | Yalnız `task.rule` və `task.variants` oxuyur. İmzası `{ rule, variants }`-ə genişlənir. Məntiq dəyişmir |
| Kiçik düzəliş (be, apostrof) | `partialOf` `:221`, `beIsTarget` `:217` | İmza genişlənir |
| "Bir hissə qaldı" | `isMissingPart` `:468` | İmza genişlənir |
| Situasiya köməkçiləri | `:435–468` | Danış ekranı üçün işlədilir |
| Kömək pillələri | `helpSteps` `:423–430` | `screen` budağı |
| İlk söz, nümunə | `firstWordOf` `:396`, `sampleNote` `:409` | İmza genişlənir |
| Təmir niyyəti (təkrar et, yavaş) | `packetAnswer.ts:28–60` | Mini dialoq işlədir |

Mühərriklər üçün kod həcmi (design_arch təxmini): mühərriklər ~1200–1700 sətir, host + tiplər + `isSpoken` ~250, yoxlamalar ~500, `DesignLesson`-a əlavə ~60–100 sətir. Bu, təxmindir.

---

## 5. `isSpoken()`

```ts
export const isSpoken = (t) =>
  t.type === 'voice' || (t.type === 'screen' && MODE[t.mode].skill === 'speaking');
```

### 5.1 Bu gün `'voice'` hardadır

`src/` daxilində (dərs məlumatı və köhnə paket ekranları xaric): **77 sətir, 8 fayl.**

| Fayl | Sətir sayı |
|---|---|
| `src/components/design/DesignLesson.tsx` | 47 |
| `src/utils/designLesson.ts` | 18 |
| `src/utils/skills.ts` | 4 |
| `src/utils/voiceRole.ts` | 4 |
| `src/data/reviewSession.ts` | 1 |
| `src/data/rules.ts` | 1 |
| `src/utils/mixedPractice.ts` | 1 |
| `src/utils/progressInsights.ts` | 1 |

### 5.2 Nə edilir (4 qrup)

**A. Mənaca "danışıqdır?" soruşanlar → `isSpoken` (12 sətir):**

| Fayl:sətir | Nə edir |
|---|---|
| `reviewSession.ts:28` | Danışıq gündəlik təkrara düşmür |
| `DesignLesson.tsx:136, 149` | Carry və qarışıq məşqdən danışıq çıxır |
| `DesignLesson.tsx:632, 637, 643` | Dərs sonu təkrar qeydiyyatı |
| `DesignLesson.tsx:1307` | "Sabah bunu yenidən məşq edəcəyik." yazısı danışıqda göstərilmir |
| `designLesson.ts:111, 112` | Danışıq optional, qalanı tələb olunur |
| `skills.ts:45, 119` | Halqa və bacarıq yoxlaması |
| `mixedPractice.ts:35` | Qarışıq məşq |

Diqqət: `designLesson.ts:111–112` dəyişəndə tələb olunan / optional bölgüsü yeni ekranlarda dəyişir. Bu, sahibin qərarıdır (Kataloq §12, sual 18). Qərar gəlməyincə bu iki sətir `isSpoken` ilə yazılır, amma nəticəsi Açıq sual 9-a bağlıdır.

**B. Tip siyahıları → `'screen'` əlavə olunur:**

| Fayl:sətir | Nə |
|---|---|
| `src/utils/designLesson.ts:84` | `TASK_TYPES` |
| `src/utils/skills.ts:38–39` | ikinci `isTask` siyahısı |
| `src/data/rules.ts:73` | üçüncü `TASK_TYPES` (Qaydalar gücü). Əlavə olunmasa, yeni ekranlar qayda gücündən düşür |
| `scripts/check-skills.cjs:15` | dördüncü siyahı |
| `src/utils/skills.ts:23–25` | `skillOf`: `screen` → `MODE[mode].skill` |

**C. Dərs ekranının köməyi və dinləməsi (ScreenHost bunları yenidən işlədir):**

| Fayl:sətir | Nə |
|---|---|
| `DesignLesson.tsx:320` | `listeningTask`: danışıq ekranında səsli tərəf-müqabil dinləmə sayılmamalıdır |
| `DesignLesson.tsx:681`, `:1299` | "Köməklə" sübutu (erkən nümunə) |
| `DesignLesson.tsx:772` | Kömək pillələri |
| `DesignLesson.tsx:1070` | Kömək düyməsi |
| `DesignLesson.tsx:1263, 1265` | "Keç" və "Yazaraq cavab ver" |
| `designLesson.ts:425, 426, 428` | `helpSteps` |
| `progressInsights.ts:37` | `phraseOf`: məşq olunan ifadə |
| `voiceRole.ts:63–68` | Səslənən sətirlər → `screenLines` |

**D. Köhnə danışıq kartının öz ekranı — dəyişmir.** `DesignLesson.tsx`-in qalan sətirləri (məs. `:796`, `:910`, `:931`, `:975`, `:1238`, `:1318`, `:1327–1332`, `:1529`) və `designLesson.ts`-dəki tip imzaları (`:217, 221, 245, 396, 409, 435`). İmzalar yalnız genişlənir (§4.4).

Köhnə paket ekranlarındakı `card.kind === 'voice'` (`PacketLesson`, `PacketExam`, `b1Course`, `lessonReview`, `lessonPresentation`, `lessonGuide`) başqa sistemdir. Toxunulmur.

### 5.3 Skriptlər

`scripts/` daxilində 28 fayl `'voice'` yazır (2-si köhnə paketin `kind`-ıdır). Vacib olanlar §8-dədir.

### 5.4 Qəbul şərti

`isSpoken` və bütün tip dəyişiklikləri **override-lar boş ikən** heç nəyi dəyişməməlidir:
- `src/data/taskWords.ts` bayt-bayt eyni;
- `audio/audio_manifest.json` eyni;
- `check-all` tam yaşıl.

---

## 6. Bulud səs tanıması dərs ekranına

### 6.1 Bu gün

| Nə | Harada |
|---|---|
| Dərs ekranında səs yazısı həmişə "Yoxlanmadı" | `DesignLesson.tsx:972–977` |
| Buluda göndərmə yalnız paket ekranında | `PacketLesson.tsx:275–296` |
| Proxy ünvanı mühit dəyişənindən (yalnız https) | `cloudSpeech.ts:7–16` (`EXPO_PUBLIC_SPEECH_PROXY_URL`) |
| Ünvan və ya Supabase yoxdursa, və ya yazı <0.3 s / >20.5 s → "Yoxlanmadı" | `cloudSpeech.ts:20` |
| Daxil olmuş sessiya yoxdursa → "Yoxlanmadı" | `cloudSpeech.ts:22–23` |
| Fayl ≤2 MiB; əminlik <0.35 → "Yoxlanmadı" | `cloudSpeech.ts:27, 33` |
| Supabase müştərisi env olmadan `null`-dur | `src/lib/supabase.ts:5–6` |
| Proxy README: pilotdur, istehsal deyil | `server/speech-proxy/README.md:1` |
| Öyrənən tanınan mətni görür və **qiymətdən əvvəl təsdiqləyir**. Tələffüz qiyməti deyil | README `:3` |
| Bir dəfə razılıq, dərs sessiyası üçün | README `:26` |
| Limitlər: 2 MiB, 20 s, eyni anda 1 sorğu, istifadəçi başına saatda 20 sorğu, prosesdə saxlanır; açıq və ya çox nüsxəli quraşdırma olmaz | README `:28` |
| README: real iPhone, real Azure və canlı server ilə yoxlanmayıb | README `:30` |

### 6.2 Qoşulma ardıcıllığı (PacketLesson-dan götürülür)

1. Ünvan varmı? Yoxdursa → bu günkü kimi "Yoxlanmadı".
2. Bu dərs sessiyasında razılıq verilibmi? Yoxdursa, bir dəfə soruşulur: "Səsli cavabı yoxla" / "İndi yox" / "Razıyam" (`PacketLesson.tsx:291–295`).
3. "Səs yoxlanılır…" göstərilir. Köhnə sorğu ləğv olunur (`AbortController`, sıra sayğacı, `:275–290`).
4. Tanınan mətn göstərilir: "Belə eşitdik: …", düymələr "Bəli, bunu dedim" / "Məni səhv eşitdi · Yenidən danış" (`:348`).
5. "Bəli" → cavab danışıq kimi `gradeText` ilə qiymətlənir.
6. Səhv eşitdi → yenidən danışır. Heç nə yazılmır.
7. İstənilən xəta → "Yoxlanmadı". Klaviatura təklif olunur (mikrofon icazəsi yoxdursa, limit dolubsa, və ya ardıcıl 2 "Yoxlanmadı" olubsa).

Kodda yer: `DesignLesson.tsx:972` (`onRecording`) və ScreenHost-un `unverified: speech` yolu. Razılıq və sorğu vəziyyəti təmiz reducer-də olur (`src/utils/screens/cloudConsent.ts`). Node yoxlaması: razılıq bir dəfə soruşulur, təsdiqsiz qiymət yoxdur, xəta → "Yoxlanmadı".

Dürüstlük: tətbiq heç vaxt "AI" demir. Ekranda "tələffüz qiyməti" yazılmır. Yalnız "Belə eşitdik".

### 6.3 Sahibin etməli olduğu işlər (kod bunları edə bilməz)

| # | İş | Mənbə |
|---|---|---|
| 1 | Azure Speech resursu. Açar yalnız serverdə | README `:7, :9` |
| 2 | Etibarlı HTTPS ünvanı. Server `127.0.0.1`-də, önündə HTTPS | README `:10` |
| 3 | Tətbiqdə Supabase env (`EXPO_PUBLIC_SUPABASE_URL`, `…KEY`) | `src/lib/supabase.ts:5–6` |
| 4 | Server eyni Supabase layihəsini yoxlayır | README `:8` |
| 5 | Öyrənən tətbiqə daxil olub (`signInWithPassword`) | `src/app/login.tsx` ~`:28` |
| 6 | `EXPO_PUBLIC_SPEECH_PROXY_URL` lokal `.env`-də, sonra Expo yenidən açılır | README `:22` |
| 7 | Telefonda yoxlama (bu plan onu etməyib) | AGENTS 2 |

Bunlar olmasa, kod hazır olsa da, hər danışıq "Yoxlanmadı" qalır. Bu da dürüst nəticədir.

### 6.4 Sorğu büdcəsi (təxmin)

- Saatda 20 sorğu (README `:28`).
- Bir danışıq tapşırığı ≥1 sorğu. Mini dialoq 2–3 sorğu (hər növbə bir).
- Bir dərsdə ~4–8 sorğu (təxmin). Saatda ~2–4 dərs (təxmin).
- Bir də: dərs ekranına qoşulanda köhnə 169 danışıq tapşırığı da bu yolu işlədəcək (U1–U6 cəmi). Büdcəni onlar da yeyir. Açıq sual 3.

---

## 7. Söz yaddaşı (`TASK_WORDS`)

- `src/data/taskWords.ts:1–3`: generasiya olunan fayldır. Əl ilə yazılmır.
- Qurulur: `node scripts/build-task-words.cjs` (17 sətir, `designLessons` oxuyur).
- Yoxlanır: `scripts/check-word-memory.cjs:23–25` yenidən qurur və bayt-bayt müqayisə edir; ən az 400 açar.
- Açarlar: `dərsID:tapşırıqID` və `…@review` (`scripts/lib/task-words.cjs:79`).

Dəyişikliklər:
1. `scripts/lib/task-words.cjs` `targets()` (`:40–49`) tip-tip işləyir. `screen` budağı lazımdır: cavab, model, öyrənənə göstərilən mətn (`screenLines`). Budaq olmasa, yeni ekranlar söz yaddaşına heç söz vermir.
2. `shown()` (`:38`) danışıq nümunəsini oxuyur. `screen` üçün eyni.
3. Fayl **göndərilən yığımdan** qurulur (`SCREENS_ON`). Çünki tətbiq onu işlədir.
4. Hər açar və ya override dəyişikliyindən sonra yenidən qurulur. Yoxsa `check-word-memory` qırmızı olur.
5. Bir ID iki versiyada fərqli söz soruşa bilər. Göndərilən yığımdan qurmaq bunu həll edir: tətbiq yalnız bir versiyanı görür.

---

## 8. Yoxlama skriptləri

### 8.1 Qayda

- `check-taught` və `check-parts` heç vaxt zəiflədilmir. Məzmun düzəlir (AGENTS 10).
- Hər mövcud yoxlama `screen` budağı alır. Heç biri silinmir.
- Hər yeni yoxlama üçün qəsdən səhv test edilir: səhv qoyulur, yoxlama qırmızı olmalıdır, sonra səhv geri alınır.
- `check-all.cjs` hər `check-*.cjs`-i işlədir və biri düşsə 1 ilə çıxır (`:38`). Yeni yoxlama ad qaydası ilə öz-özünə qoşulur.

### 8.2 Mövcud yoxlamalarda lazım olan dəyişikliklər

| Yoxlama | Problem | Plan |
|---|---|---|
| `check-taught.cjs` `asks()` `:35` | Tip-tip işləyir. `screen` budağı olmasa, yeni ekranın ingiliscəsi yoxlanmadan keçər. Bu zəiflətmədir | `screen` budağı: `screenLines` + cavablar + göstərilən mətn |
| `check-taught.cjs` `kind()` `:100`, `:107` | Hər `screen` kartı eyni "növ" olar → yalançı "eyni ekran növüdür" səhvi | Növ = rejim id (mexanika ilə eyni) |
| `check-taught.cjs` təzə söz `:81–85` | `fresh-words.cjs:15–16` danışığı ayrıca oxuyur | `screen` budağı |
| `check-parts.cjs` `answerText` `:29` | Sabit sahələri sayır. `screen` olmasa yalançı səhv (təhlükəsiz, amma bloklayır) | `screen` budağı |
| `check-error-kinds.cjs` `:40–47` | Tam yığımda köhnə variantlar yoxdur | Yalnız köhnə yığımda (§3.6) |
| `check-situation-pilot.cjs:33` | `u6d4_c08`-in danışıq olduğunu iddia edir | Köhnə yığımda qalır. Tam yığım üçün iddialar `check-screens`-ə köçür (mexanika §3.0.8) |
| `check-mixed.cjs:32` | danışıq deyil iddiası | `isSpoken` |
| `check-skills.cjs:15` | tip siyahısı | `'screen'` |
| `check-word-memory.cjs` | §7 | göndərilən yığım |
| `check-remote-audio.cjs` | §9 | iki commit ardıcıllığı |
| `report-old-screens.cjs` | Yeni ekranı `Boolean(t.situation)` ilə tanıyır | `type === 'screen'` də sayılsın; planlanan və yazılmış danışıq ayrıca |
| `measure-production.cjs` `:27, :55` (AGENTS 21) | danışığı tipdən tanıyır | `isSpoken` |

`DesignLesson.tsx` mətnini birbaşa oxuyan 9 yoxlama var: `check-free-answers:150`, `check-help:80`, `check-live-screens:122`, `check-partial:78`, `check-personal-plan:209`, `check-plan-screen:184`, `check-situation-pilot:109`, `check-word-memory:102`, `check-written-quotes:34`. Kod ScreenHost-a köçəndə bunlar qırıla bilər. Qayda: yoxlamanın **iddiası** saxlanır, yalnız axtardığı yer yenilənir.

### 8.3 Yeni yoxlamalar

| Yoxlama | Nə yoxlayır | Başlanğıc |
|---|---|---|
| `check-screens.cjs` | Mexanika §3.0.8-in 9 qaydası (ID var, bacarıq = rejim bacarığı, situasiya ≤3 sətir, situasiya cavabı vermir, hər səslənən sətir manifestdə düz rolda, İpucu cavab sözünü vermir, hər nümunə qəbul olunur, review fərqlidir, rejim məhdudiyyətləri) + nəticə hədəfinin qrup adı | Məcburi |
| `check-screen-map.cjs` | Xəritə JSON-u ilə override faylları üst-üstə düşür: ID, ekran, rejim (slug→id cədvəli §3.7), bacarıq. Əsas: `docs/ekran-v2/is/map/check.cjs` | Məcburi |
| `check-variety.cjs` | Mexanika §5 (müxtəliflik). Faiz hədləri: ekran ≤25% kurs, rejim ≤10%, dərs-günü ≤30% (`map/assumptions.md` Q3) | Əvvəl yalnız hesabat (0 ilə çıxır). Sonra məcburi (mexanika §5.7) |
| `check-canon.cjs` | Adlı personajın faktı dəyişmir (mexanika §3.0.7) | Məcburi |
| `check-dialogues.cjs` | Mini dialoq budaqları: hər budaq bitir, ölü budaq yoxdur | Məcburi |
| `check-cloud-consent.cjs` | §6.2 reducer: razılıq bir dəfə, təsdiqsiz qiymət yox, xəta → "Yoxlanmadı" | Məcburi |

Diqqət: `check-variety` qarışıq pilot dövründə (bir hissə köhnə, bir hissə yeni) yalançı səhv verə bilər. Ona görə əvvəl hesabatdır. Açıq sual 7.

---

## 9. Yeni sətirlərin səsi

### 9.1 Qayda (AGENTS 16)

- Bölmə 1–4 səsi tətbiqin içindədir (~44 MB). Bölmə 5+ yüklənir.
- Sahib: "tətbiq böyüməməlidir". Sahibin razılığı olmadan tətbiqə yeni səs qoyulmur.
- Nəticə (ACIQ T6 ilə eyni): xəritədə cəmi 7 yeni sətir var, U1–4-də 4-ü (≈0.09 MB, təxmin). Tövsiyə: U1–4 sətirləri tətbiqə qoyulsun, U5–6 sətirləri yüklənən səsə getsin. Tətbiqə qoymaq qayda 16-dan istisnadır, sahibin razılığı lazımdır. Açıq sual 2.

### 9.2 Bu gün necə işləyir

| Addım | Fayl |
|---|---|
| Manifest `designLessons`-dan qurulur; tapşırıqları tip-tip oxuyur | `scripts/build-audio-manifest.cjs` `task()` `:105–120` |
| Fayl `assets/audio/<id>.m4a`-dadırsa tətbiq içində, `audio-remote/en/unitN/<id>.m4a`-dadırsa yüklənən | eyni |
| Səs yaradılır: Chirp 3 HD | `scripts/tts-generate.py` |
| Emal; `AUDIO_OUT` ilə qovluq seçilir | `scripts/process-audio.py:26` |
| Ardıcıllıq: manifest → commit + push → `REMOTE_AUDIO_BASE` yenilənir | `docs/SESLENDIRME.md:12` |
| Yükləmə ünvanı sabit commit-dir | `src/config/remoteAudio.ts` |
| Bölmə açılanda yükləmə | `DesignLesson.tsx:292`, `src/utils/remoteAudio.ts:132` |
| Fayl gəlməyibsə, sətri `expo-speech` oxuyur | `DesignLesson.tsx:290–291` |

`check-remote-audio.cjs` qaydaları:
- Hər sətrin ya tətbiq içində, ya yüklənən faylı olmalıdır. Faylı olmayan sətir yalnız Bölmə 5+-da ola bilər (`:33`). Yəni U1–4 üçün yeni sətir faylsız commit olunsa, `check-all` qırmızı olur.
- `REMOTE_AUDIO_BASE` sabit commit olmalıdır və o commit-də bütün siyahıdakı fayllar olmalıdır (`:44–62`).

### 9.3 Addımlar (yeni sətirlər)

1. `screenLines` sətirləri çıxarır (rol + mətn). Manifest `task()`-ə `screen` budağı.
2. Manifest **köhnə + tam yığımın birləşməsindən** qurulur. Belə olanda açar bağlananda heç bir səs itmir.
3. Səs yaradılır, `AUDIO_OUT=audio-remote/en/unitN` ilə emal olunur.
4. **Commit 1:** yalnız səs faylları. Push.
5. **Commit 2:** override + manifest + `REMOTE_AUDIO_BASE`-də commit 1-in sha-sı. `check-all` yaşıl. Push.
6. Pilot boyu köhnə səs faylları silinmir (geri qaytarma üçün).

Nümunə (xəritədən, `map/out/u1_d3.json`, `d3_c10`): "I'm Murad. Nice to meet you!" bu gün yalnız qadın səsi (`strangerF`) ilə var. Xəritə kişi səsi (`strangerM`) istəyir (`map/assumptions.md` Q14: səhv səsli sətir yenidən yazılır).

### 9.4 Kodda səs xətası (düzəlməlidir)

`audioFor` (`src/utils/lessonAudio.ts:12–16`) sırası: tətbiqdəki rol səsi → **tətbiqdəki diktor səsi** → yüklənən səs → tətbiqdəki istənilən səs.

Problem: sətrin tətbiqdə diktor səsi varsa, yeni yüklənən rol səsi heç vaxt çalınmır. Məs. "Who's this?" tətbiqdə `boy`, `narrator`, `strangerF` ilə var. Ona yüklənən `friend` səsi əlavə olunsa, yenə diktor çalınar.

Düzəliş: tətbiqdəki rol → **yüklənən rol** → tətbiqdəki diktor → qalanı. `remoteAudioFor` özü artıq rol → diktor → istənilən sırası ilə işləyir (`src/utils/remoteAudio.ts:48–51`). Ona yalnız "rol yoxdursa boş qaytar" seçimi lazımdır.

### 9.5 Ölçü (təxmin)

| Nə | Sətir | Ölçü |
|---|---|---|
| Bütün xəritə | 7 | ~0.15 MB (təxmin) |
| Onlardan U1–4 | 4 | ~0.09 MB (təxmin) |

Hesab: sətir sayı × orta 22.3 KiB (`assets/audio` ölçüsündən). Sətir sayı tam xəritədən götürülüb (`SES_VE_VIZUAL_EHTIYACLAR.csv`: 7 unikal sətir, 9 tapşırıq). Ölçü real fayllarla ölçülməyib.

Risklər:
- Tətbiq bir pleyer işlədir (`lessonAudio.ts:19–21`). İkinci pleyer yaradılmır.
- Ayrı səs anbarı yaradılmır. `remoteAudio.ts`-in cache və offline anbarları işlədilir.

---

## 10. Ölçü qaydası (AGENTS 16)

- Yeni paket yoxdur (AGENTS 3). Bütün plan mövcud paketlərlə işləyir.
- Tətbiq içinə yeni səs yalnız sahibin razılığı ilə.
- Yeni şəkillər: kataloqdakı səhnələr mövcud çəkilmiş komponentlərlə (`DrawnScene`, `RoomArt`, `TableArt`) qurulur. Yeni şəkil faylı lazım olsa, ölçüsü əvvəlcədən yazılır və sahibə soruşulur.
- Kod həcmi təxminən 2000–2600 sətir artır (design_arch təxmini). Bu, tətbiq ölçüsünə nəzərə çarpan təsir etmir (təxmin).

---

## 11. İş paketləri

Sıra vacibdir. Hər paketdən sonra `check-all` tam yaşıl olmalıdır. "Gün" = bir iş günü, hamısı təxmindir.

| # | Paket | Asılıdır | Kim | Təxmin |
|---|---|---|---|---|
| İP-0 | Sahibin qərarları: Açıq suallar 1–9; proxy və hosting | — | Sahib | — |
| İP-1 | Tiplər: `ScreenTask`, `MODE`, `isSpoken`, `idsOf`, `screenLines`. A və B qrupu (§5). Davranış dəyişmir | — | Kod tərəfi | 2–3 gün |
| İP-2 | Override infrastrukturu: boş `overrides/u1..u6.ts`, `screensPilot.ts`, `withScreens`, `buildDesignLessons`, `scripts/lib/builds.cjs` | İP-1 | Kod tərəfi | 1–2 gün |
| İP-3 | Mövcud yoxlamalara `screen` budağı (§8.2); `task-words.cjs` və manifest budağı; iki yığım | İP-2 | Kod tərəfi | 4–6 gün |
| İP-4 | `check-screens`, `check-screen-map` | İP-3 | Kod tərəfi | 2–3 gün |
| İP-5 | Maketlər: ScreenHost qabığı, hər ekranın əsas görünüşü (AGENTS 8) | — | Maket tərəfi | paralel |
| İP-6 | ScreenHost + nəticə reducer-i | İP-2, İP-5 | Kod tərəfi | 2–3 gün |
| İP-7 | ActEngine (L1, R1) | İP-6 | Kod tərəfi | 4–7 gün |
| İP-8 | TurnEngine (S1, S2, S3, W1) | İP-6 | Kod tərəfi | 6–10 gün |
| İP-9 | `audioFor` sırası (§9.4) | — | Kod tərəfi | 0.5–1 gün |
| İP-10 | Bulud tanıması dərs ekranına + `check-cloud-consent` | İP-6, İP-0 (Açıq sual 3) | Kod tərəfi | 2–4 gün |
| İP-11 | Pilot məzmun: U1 Dərs 4 (`a1_en_b1_v2_d4`, 9 tapşırıq + 3 pool), səs, override | İP-4, İP-7, İP-8 | Məzmun + yoxlama | 1–2 həftə |
| İP-12 | Pilot 2: `u6d2_c07` (→ Soruş və et), `u6d4_c08` (→ Danış), `u6d5_c08` (→ Dinlə və et), `u6d6_c06` (→ Yaz, qaralama) | İP-11 | Məzmun + yoxlama | 3–5 gün |
| İP-13 | Telefonda yoxlama, sahib | İP-11, İP-12 | Sahib | — |
| İP-14 | `check-variety` (hesabat), `check-canon`, `check-dialogues`; `report-old-screens`, `measure-production` | İP-4 | Kod tərəfi | 3–4 gün |
| İP-15 | Review pilləkəni (mexanika §3.0.7) | İP-0 (Sual 1), İP-11 | Kod tərəfi | 2–4 gün |
| İP-16 | Bölmə-bölmə yayılma: U1…U6, hər bölmə ayrıca açılır | İP-13 | Məzmun + yoxlama | bölmə başına 1–3 həftə (kobud təxmin) |
| İP-17 | İmtahanlar ən sonda (kataloq §9) | İP-16 | Məzmun + yoxlama | — |
| İP-18 | `check-variety` məcburi olur | İP-16 bitəndə | Kod tərəfi | 0.5 gün |

Kod cəmi (İP-1…İP-10, İP-14, İP-15, İP-18): təxminən **27–45 iş günü** (təxmin). Məzmun ayrıca.

Qeyd: pilot dərsin (U1 D4) xəritə faylı var: `map/out/u1_d4.json` (9 tapşırıq, pool `d4_p1`–`d4_p3`).

---

## 12. Kim nə edir (AGENTS qayda 4)

| Rol | Nə edir |
|---|---|
| **Sahib** | Qərarlar (İP-0). Azure, hosting, Supabase (§6.3). Telefonda yoxlama. Tətbiqə səs qoymağa razılıq. Hər push-dan sonra yeniləmə |
| **Claude — kod və maket (AGENTS qayda 4, sahib 15 Dek 2026)** | Ekran kodunu özü yazır: ScreenHost, mühərriklər, `DesignLesson` dəyişikliyi. Bu layihənin branch-ında işləyir, ayrıca `codex/<ad>` branch-ı yoxdur. Maketlər (AGENTS 8). Hər ekrandan əvvəl `docs/previews/ekranlar/CODEX_MUZAKIRE_<ad>.md` yazır. Codex-in cavabının hər bəndini kodla yoxlayır (AGENTS 12) |
| **Codex — müzakirə və yoxlama** | Kod yazmır, branch açmır. `CODEX_MUZAKIRE_<ad>.md`-ni oxuyur, rəy verir, kod diff-ini yoxlayır. Sahib cavabı Claude-a gətirir |
| **Məzmun** | Override məzmunu, səs sətirləri. Kim yazır — Açıq sual 10 |

Hər `CODEX_MUZAKIRE_<ad>.md` faylında olmalıdır:
1. Məqsəd və maketin faylı.
2. Dəyişəcək fayllar. Toxunulmaz fayllar (§1 cədvəli, `package.json`, səs söhbətinin faylları — `YOXLAMA_VE_ISLER.md` yuxarısı).
3. Qəbul şərti: `check-all` yaşıl (“0 səhv” və “0 paket yoxdur”, AGENTS 10); override boş ikən `taskWords.ts` və manifest eyni (§5.4); `V2_QEBUL_SSENARILERI.md`-dən aid ssenarilər.
4. Telefonda sahibin yoxlayacağı siyahı. Telefonda yoxlanmayan “yoxlanıb” yazılmır (AGENTS 2).
5. Bu sənədin bölməsi.

İlk müzakirə faylı: `docs/previews/ekranlar/CODEX_MUZAKIRE_6_EKRAN.md` (6 ekran, Codex cavabı 15 Dek).

İş sırası (Codex cavabı, 15 Dek): ekran tipləri (İP-1 + İP-2), ScreenHost (İP-6), act-engine (İP-7), turn-engine (İP-8), bulud səsi (İP-10). Hər biri üçün əvvəl `CODEX_MUZAKIRE_<ad>.md`, sonra Claude-un kodu. Yoxlama skriptləri (İP-3, İP-4, İP-14) ekran kodu deyil. Onları kimin yazacağı Açıq sual 10-dadır.

---

## 13. design_arch-dan nə götürüldü

| Götürüldü | Götürülmədi və niyə |
|---|---|
| 2 mühərrik + host fikri (orada ConversationEngine adı = TurnEngine) | 5 ekran / 22 rejim sayı: kataloq 6 ekran / 33 rejim qərar verib |
| Təmiz reducer-lər (`src/utils/screens/…`) | `storyStore`-un yadda saxlanması: rədd edilib, yalnız sessiya vəziyyəti |
| `screenLines(spec)` çıxarıcısı | `check-situation-pilot`-u silmək: mexanika onu saxlayır (köhnə yığım) və V2 əkizini əlavə edir |
| Kod həcmi təxminləri (§4.4) | 500–900 yeni səs sətri (~11–20 MB): tam xəritə cəmi 7 sətir istəyir |
| Klaviatura təklifi (icazə yox, limit, ardıcıl 2 "Yoxlanmadı") | |
| `report-old-screens` planlanan və yazılmış danışığı göstərsin | |
| Açıq suallar: proxy səviyyəsi, danışıq təkrarı, optional→tələb olunan, U1–4 səsin yeri, pilot sırası | |

---

## 14. Texniki hakimin (hakim 3) tapıntıları → plan

| # | Tapıntı | Planda cavab |
|---|---|---|
| 1 | jest vəd olunur, amma quraşdırılmayıb. HelpSheet, ActionCards yoxdur | Testlər node skriptləridir (§4.1, §8). Olmayan adlar işlədilmir (§4.3) |
| 2 | Səs iddiaları manifestə uyğun deyil | Hər səslənən sətir `check-screens` ilə manifestdə yoxlanır (§8.3). Ölçülər yenidən ölçülüb (§2) |
| 3 | Öyrənənə "…" göstərilir (məs. telefon nömrəsi nümunəsi) | Override `src/data`-dadır, `check-placeholders` tutur (§3.1) |
| 4 | Öyrədilməmiş söz | `check-taught`-a `screen` budağı (§8.2) |
| 5 | Expo Go reallığı: hər yazı yoxlanmamış; bulud yalnız paket ekranında; proxy ünvanı yox; saatda 20 sorğu; Supabase girişi lazım | §6 bütövlüklə; sahibin işləri §6.3 |
| 6 | Danışıq təkrardan çıxarılıb (`reviewSession.ts:28`) | `isSpoken` ilə eyni qalır; danışıq təkrarı Sual 1-ə bağlıdır |
| 7 | Mərhələ dəyişmə qaydalarına toxunma | §1: donmuş |
| 8 | Balans | `check-variety` (§8.3) |
| 9 | Xərc riskləri (iki pleyer, səs silmək, ikinci anbar) | §9.5: bir pleyer, köhnə səs silinmir, ayrı anbar yox |
| 10 | Bütün ID-lər var | Yoxlanıb: xəritədəki 640 + 159 ID kursda var (§2); `check-screen-map` hər dəfə yoxlayır |
| 11 | "1843 fayl / 44 MB" yoxlanmayıb | Ölçülüb: 1843 fayl, 42.0 MB (`du` 44M) |

---

## 15. Risklər

| Risk | Nə edirik |
|---|---|
| `DesignLesson.tsx` böyükdür (1783 sətir), mətnini 9 yoxlama oxuyur | Ona yalnız bir erkən budaq əlavə olunur. Qalan kod yeni fayllarda |
| Proxy olmadan danışıq payı artdıqca "Mükəmməl" bonusu az alınır (mexanika §1.6) | Yazılı yol hər danışıq ekranında. Formul dəyişmir |
| İmtahanda danışıq payı 40%-dən çoxdursa və yazılı cavab sayılmırsa, imtahan keçilə bilməz (`DesignLesson.tsx:1552`) | İmtahanlar sonda; mexanika §5 qaydası E2 |
| Açar dəyişikliyi `TASK_WORDS`-u köhnəldir | `check-word-memory` tutur (§7) |
| U1–4 üçün faylsız yeni sətir `check-all`-u qırmızı edir | İki commit ardıcıllığı (§9.3) |
| Xəritə tamdır, amma repo nüsxəsi köhnədir; rejim adları kodla fərqlidir | Çevirmə cədvəli (§3.7), `check-screen-map` |
| `KIND_TAGS` köhnə variantlara bağlıdır | Yalnız köhnə yığımda yoxlanır (§3.6) |
| Telefonda heç nə yoxlanmayıb | Hər paketdən sonra sahibin telefon siyahısı (§12) |

---

## Açıq suallar

1. **Proxy və hosting.** Azure resursunu və HTTPS serveri kim, harada quraşdırır? README "pilot, istehsal deyil" deyir (`server/speech-proxy/README.md:1, :28`). İstehsal üçün nə lazımdır?
2. **U1–4 yeni səsin yeri.** U1–4-ün 4 yeni sətri (~0.09 MB, təxmin) tətbiqə qoyulsunmu (tövsiyə, ACIQ T6; sizin razılığınız lazımdır, AGENTS 16), yoxsa yüklənən səsə getsin?
3. **Köhnə danışıq kartları.** Bulud tanıması dərs ekranına qoşulanda köhnə 169 danışıq tapşırığı da işlətsin? Saatda 20 sorğu limitini onlar da yeyir.
4. **Yazılı əkiz.** Danışıq təkrarı üçün yazılı əkiz: `map/assumptions.md` Q1 "Yaz ekranı (W1)" deyir; mexanika §3.0.7 "eyni ekran və rejim, kanal mesaja çevrilir" deyir. Hansı?
5. **V2 review yoxdursa.** Mexanika "köhnə review göstərilir" deyir. Amma kod (`designLesson.ts:99–103`) yeni kartın tipini saxlayır, köhnə review-u qoşa bilmir. Qayda: hər override öz review-unu gətirsin (tövsiyə), yoxsa xüsusi kod yazılsın?
6. **Dinləmə + "expo-speech".** Yüklənən fayl gəlməyəndə sətri `expo-speech` oxuyur. Belə dinləmə tapşırığı "yoxlanmış" sayılsın, yoxsa "Yoxlanmadı"?
7. **Müxtəliflik pilot dövründə.** Qarışıq hissələrdə (köhnə + yeni) `check-variety` yalnız hesabat olsun, bütün bölmə bitəndə məcburi olsun?
8. **Yeniləmə yolu.** Mexanika "açar OTA ilə gəlir" deyir, amma `expo-updates` yoxdur. Paket əlavə olunsun (AGENTS 3), yoxsa yeni JS yükləmək kifayətdir?
9. **Required / optional.** Danışıq ekranına keçən tələb olunan tapşırıq optional olsun? (Kataloq §12, sual 18; dərsin bitməsinə və "Mükəmməl"-ə təsir edir.)
10. **Kim yazır?** Override məzmunu və yeni yoxlama skriptləri ekran kodu deyil. Onları kod tərəfi yazsın, yoxsa maket və yoxlama tərəfi?
11. **Pilot sırası.** Əvvəl U1 Dərs 4, sonra U6-dakı 4 tapşırıq — razısınız? `u6d6_c06` (Yaz, qaralama) Sual 9-un cavabından asılıdır.
12. **Rejim adları.** Kodda mexanikanın ingiliscə rejim id-ləri (`S1.reply`), xəritədə Azərbaycanca slug (`S1.cavab`). Kodda bir ad — razısınız?
13. **`check-remote-audio` başlığı.** Faylın şərhi "Bölmə 1–4: hər sətrin faylı tətbiqdədir" deyir. Amma kod U1–4 sətrinin yüklənən faylını da qəbul edir (`:29–34`). Yeni sətirlər yüklənən səsə gedəcəksə, şərh yenilənsin?
