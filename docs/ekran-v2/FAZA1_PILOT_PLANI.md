# Faza 1 — pilot köçürmə planı (5 tapşırıq + 3 pool) — 18 Dek 2026

Mənbə (oxundu): `KOCURME_PLANI_640.md` §2.7, §3 Faza 1, §4, §7; `BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`; `src/data/unit1/lesson4.ts`, `unit1/pools.ts`, `unit1/index.ts` (kart sırası), `unit6/lesson5.ts:144`, `unit6/lesson6.ts:97`; `src/data/screens/*`; `src/config/screensPilot.ts`; `designLessonTypes.ts:56-200`; `DesignLesson.tsx:396-405, 830, 1447-1470, 1639`; `scripts/check-screens.cjs:60-345, 520-600`; `audioFiles.ts`, `remoteAudioFiles.ts`, `scripts/lib/lipsync-scene.json`.
Bu sənəd plandır. Kod və məzmun dəyişməyib.

## 0. Əsas tapıntı — niyə “yalnız data” demək olar ki, alınmır

1. **Mövcud 7 rejim planlaşdırılan 5 rejimi örtmür.** Ekranın qaydaları (`SCREEN_RULES`) bunu açıq tutur: `W1.sesli`-də `audio` məcburidir (`check-screens.cjs:103`). `S1.cavab`-da tərəf əvvəl danışmalıdır (`:125`). `L1.kime` yalnız “üç nəfər, birinə çay/su ver” formasıdır (`give.item: 'tea'|'water'`).
2. **`sameContentProblems` (`check-screens.cjs:250`)** `W1.sesli`, `S1.cavab` və `S3.budaq` override-larının məzmununu köhnə kartla sözbəsöz müqayisə edir. Tipi dəyişən override (choice → write, repeat → S1) bu yoxlamadan keçmir. R1 və L1-də belə qayda yoxdur.
   **Lazım olan kod:** `check-screens`-ə açıq siyahı (`NEW_CONTENT = { d4_c06, d4_p1, … }`, `APPROVED_SHORTS` nümunəsi ilə). Siyahıdakı id üçün sözbəsöz qayda tətbiq olunmur, onu rejim qaydası və AGENTS 13 məzmun rəyi əvəz edir. Bu, mövcud kartlar üçün yoxlamanı zəiflətmir. Amma yoxlama kodudur, ona görə **Opus** baxmalıdır.
3. S1 üz-üzə səhnəsi (masa və ya üz) yalnız `audio` olanda çəkilir (`DesignLesson.tsx:1451` `voiceBubble`). Öyrənən birinci danışanda (S1.basla) səhnə görünmür.

## 1. Tapşırıqlar — ekran, rejim, kod

| ID (dərsdə yeri) | Köhnə | Plan (CSV) | Yalnız data? | Ən kiçik kod dəyişikliyi | Yeni rejim → maket + Codex |
|---|---|---|---|---|---|
| `d4_c06` (5-ci yer, “I’m fine” kartından sonra) | choice, `I ___ fine` | W1.cavab | **xeyr** | `ScreenMode`-a `'W1.cavab'` əlavə et; `w1` bayrağı (`DesignLesson.tsx:396, 480`), `designLesson.ts:440`, `PRACTICE`, `SCREEN_RULES['W1.cavab']`. Bu qayda W1.sesli-dir, amma `audio` yoxdur, `chat.lines` ≥1 olmalıdır. Əlavə: sınıq nüsxə və `NEW_CONTENT`. ChatThread mətn sətirlərini indidən göstərir, Lamirin avatarı `from: 'B'`-dən gəlir | bəli, amma kiçik: W1.sesli maketində 1 kadr (səsli kart əvəzinə mətn balonu) |
| `d4_c08` (11) | voice repeat | S1.novbe | **xeyr** | Kartın əvvəlində iki personaj arasında iki sətir gedir (İlora → Lamir, Lamir cavab verir). Masada iki nəfər oturur (indi S1-də bir nəfərdir; L1-in 3 sütunlu masa düzülüşündən götürülə bilər). Sonra mikrofon açılır. Köhnə kartda `repeat` var, S1 buna icazə vermir. Bu kart da `NEW_CONTENT` siyahısına düşür | **bəli**, tam maket (orta iş) |
| `d4_c11` (12) | voice, `speaker: 'G'`, `reply` | S1.basla | **demək olar** — məzmun dəyişmir | `'S1.basla'` rejimi S1.cavab-dır, amma ilk `audio` yoxdur və `reply` məcburidir. Səhnə və üz `audio` olmadan da çəkilir (`voiceBubble`), `sAuto` (`:830`) atlanır. Tip eyni qalır (voice), ona görə `sameContentProblems` `S1_NEW_TEXT/KEYS` ilə dəyişmədən işləyir | bəli, kiçik: S1 maketində 1 kadr |
| `u6d5_c08` (8) | choice, dialoq + boşluq | L1.hazirla | **xeyr** | Yeni lövhə: gizli dialoq (bir neçə səs) + menyu + piştaxtada 4 şey + sini. `SortBoard` köhnə ekrandır. Bu, faza 1-in ən böyük işidir | **bəli**, tam maket |
| `u6d6_c06` (6) | choice | W1.qaralama | **xeyr** | Sahəyə qaralama əvvəlcədən yazılır, `deny`: dəyişmədən göndərilsə `literal` sayılır. Yoxlayıcıda kiçik əlavə lazımdır (CSV: “yeni draft yoxlayıcısı”). Kod `d4_p2` ilə ortaqdır | **bəli**, tam maket |

Alternativ yollar yoxlanıldı və rədd edildi:
- `d4_c06`/`d4_p1` → W1.sesli: d4_c09-un eynisi olur (Nora səsli mesajla “How are you?” göndərir).
- `d4_c08` → S1.cavab: d4_c10-un eynisi olur.
- `u6d6_c06` → S1/W1.cavab: c08 mesajının təkrarı olur, “doymusan” isə cavabı tərcümə edir (AGENTS 21).
- `u6d5_c08` → L1.kime: İloranın “Can I have a salad, please?” səsi yoxdur (yalnız boy), Tessanın masa şəkli L1-də yoxdur.

## 2. Pool-lar (`d4_p1–p3`) — AGENTS 11: eyni bacarıq, başqa situasiya

Pool tapşırıqları dərsdə görünmür, gündəlik təkrarda və bacarıq yoxlamasında `DesignLesson` ilə açılır (`reviewSession.ts:41`, `skillCheckSession.ts:26`). `withScreens` pool-u da əvəz edir (`index.ts:39`).

| Pool | Köhnə | CSV | Təklif | Yalnız data? |
|---|---|---|---|---|
| `d4_p1` | choice “Cavab ver” | W1.cavab: Lamir axşam yazır; təkrar: İlora səhər yazır, OK | W1.cavab (d4_c06 ilə eyni kod) | `W1.cavab` yazılandan sonra **data** |
| `d4_p2` | choice “Sözü tamamla” | W1.qaralama: “And you?” boşluğu → qaralamada səhv | W1.qaralama (u6d6_c06 ilə eyni kod) | kod hazır olandan sonra **data** |
| `d4_p3` | choice “Dinlə və anla” | **L1.ferq** — Faza 1-in 5 rejimindən biri deyil (Faza 2d) | **İndi L1.kime ilə** (hal: kim yaxşı deyil) — və ya Faza 2-yə qədər köhnə ekranda qalır → **sahib sualı 1** | **bəli, indi** |

`d4_p3` üçün override nümunəsi. Hamısı mövcud səsdir: Lamir `I'm not great.` / `Thanks!` (boy, tətbiqdə), İlora `I'm OK, thanks!` (girl), Nora `I'm fine, thanks.` / `I'm not great.` / `Thanks!` (strangerF, `lipsync-scene.json`-da var). Nora `bun` üzüdür, U1-də hər yerdə “Nora” adı ilə çıxır (`facePeople`):

```ts
d4_p3: {
  type: 'choice', screen: 'L1.kime', title: 'Çayı ona ver', why: 'I’m not great — Çox yaxşı deyiləm.',
  hint: 'Hər cavabı sonuna qədər dinlə.',
  prompt: 'Fasilədə yoldaşlarından halını soruşdun.\nKim özünü yaxşı hiss etmir? Dinlə və çayı ona ver.',
  give: { place: 'course', item: 'tea', thanks: 'Thanks!', narrowNote: 'Səsdə “not” sözü varmı? Diqqətlə dinlə.', people: [
    { label: '{G}', art: 'ilora', voice: 'girl', line: "I'm OK, thanks!" },
    { label: '{B}', art: 'lamir', voice: 'boy', line: "I'm not great." },
    { label: 'Nora', art: 'bun', voice: 'strangerF', line: "I'm fine, thanks." },
  ] },
  options: ['{G}', '{B}', 'Nora'], answer: '{B}', fewerDrop: ['Nora'],
  variants: [ /* pick('{G}', …, 'hearing'), pick('Nora', …, 'hearing') — d4_c05 nümunəsi ilə */ ],
  review: { /* place 'course', item 'water'; Nora "I'm not great." (hədəf), {B} "I'm fine, thanks.", {G} "I'm fine, thanks!" */ },
},
```

Zəif tərəf: bu pool d4_c05 ilə eyni bacarıqdır (yer, əşya və hədəf fərqlidir). Köhnə pool-un “sual tanıma” məqsədi (How are you? / adını soruşur) L1.ferq gələnə qədər itir.

## 3. Snippet — `d4_c11` (S1.basla kodu yazılandan sonra; məzmun köhnə kartındır)

```ts
const greetAsk: NonNullable<VoiceTask['situation']>['parts'] = [
  { pattern: String.raw`\b(?:hi|hello)\b`, done: 'Salam verdin.', todo: 'Əvvəl salam ver.' },
  { pattern: String.raw`\bhow\s+are\s+you\b`, done: 'Onun halını soruşdun.', todo: 'Onun da halını soruş.' },
];
d4_c11: voiceOver('d4_c11', 'S1.basla', {
  prompt: 'Səhər kursun qapısında {G:acc} görürsən.\nSöhbəti sən başlat: salam ver və onun halını soruş.', channel: 'face',
  situation: { who: '{G}', parts: greetAsk, samples: ['Hi! How are you?', 'Hello! How are you?'] },
}, {
  prompt: 'Ertəsi səhər {g:acc} yenə görürsən.\nSöhbəti sən başlat: salam ver və onun halını soruş.', channel: 'face',
  situation: { who: '{G}', parts: greetAsk, samples: ['Hello! How are you?', 'Hi! How are you?'] },
}),
```

Səs: `reply` köhnə kartındır — `I'm fine, thanks!` / `I'm OK, thanks!`, girl, ikisi də tətbiqdə var. Yeni səs 0.
CSV təkrarda Lamiri istəyir. Bu, `speaker` dəyişməsi deməkdir və `sameContent`-dən keçmir. Ona görə təkrarda İlora qalır, səhər səhnəsində.

## 4. Səslər (AGENTS 22) — manifestdən yoxlandı

| Tapşırıq | Kim nə deyir | Fayl |
|---|---|---|
| d4_c06 / d4_p1 | mesaj yazılır, səslənmir. Öyrənənin cavabının ▶ düyməsini diktor oxuyur (`I'm fine, thanks.` narrator — var) | 0 yeni |
| d4_c08 | İlora `How are you?` (girl ✓), Lamir `I'm not great.` (boy ✓). İloranın reaksiyası `Great! 😄` **yalnız U6 yüklənən səslərdədir** (girl@remote) — U1 səsi tətbiqin içindədir | **1 sual** (sahib sualı 3) |
| d4_c11 | yuxarıda | 0 yeni |
| u6d5_c08 | Lamir `Can I have a salad, please?` (boy@R ✓), `That's all, thanks.` (boy@R ✓), `Thanks!` (boy ✓). İşçi `Sure. Anything else?` **yalnız strangerF@R**. Amma “Kafe işçisi” = önlüklü kişidir, strangerM (`GIVE_ART_VOICE.cafeman`). strangerM üçün bu sətir yoxdur. Təkrar: Tessa `Can I have a sandwich, please?`, `That's all, thanks.`, `Oh, thanks!` (friend@R ✓) | **1 yeni** strangerM (U6, yüklənən — tətbiq böyümür) və ya qərar (sahib sualı 2) |
| u6d6_c06 / d4_p2 | qaralama səslənmir. İlora `OK! 😄` (girl@R ✓). U1 d4_p2 reaksiyası: girl `OK!` tətbiqdə yoxdur (yalnız strangerF) → reaksiya emoji ilə olsun və ya səssiz qalsın | 0 yeni (emoji) |
| d4_p3 | §2 | 0 yeni |

## 5. Vizual (AGENTS 24–26) — yalnız mövcud şəkillər

D4-ün real sırası (`unit1/index.ts:27`): c02 R1 ziyafət → c06 **W1.cavab** → c05 L1 kafe → c10 S1 kurs → c07 R1 kurs çatı → c08 **S1.novbe** → c11 **S1.basla** → c09 W1 Nora → c12 S3 kafe.

| Tapşırıq | Yer | Kamera / düzülüş | İşıq | Şəkil (mövcud) |
|---|---|---|---|---|
| d4_c06 | Lamirlə şəxsi çat | çat, başlıqda Lamirin portreti, 😊 situasiya cərgəsi | — | Avatar `from:'B'` |
| d4_c08 | kurs lounge (`course`) | **iki nəfər** masada, İlora solda, Lamir sağda; c10-da bir nəfər oturur | gündüz | `bg_course_lounge`, `table_ilora`, `table_lamir` (+listen qatları) |
| d4_c11 | kurs qapısı | **masa yoxdur**, İloranın yaxın üzü (`SPEAK_PLACE`-də yazılmır — monotonluq qaydası) | səhər | TalkingFace İlora |
| u6d5_c08 | kafe piştaxtası, yuxarıdan baxış | adamlar yox, menyu + piştaxta + sini | gündüz | `bg_cafe_counter`, `tea_cup`, `water_glass` (cut). **salad və sandwich şəkli yoxdur** (`assets`, `images-remote`, `vizual/cut`, `chatgpt` yoxlanıldı) → sahibdən 2 şəkil (AGENTS 24) |
| u6d6_c06 | qrup çatı, axşam nənənin evi | çat, İlora və Lamirin avatarları | — | Avatar |
| d4_p1 / d4_p2 | çat (Lamir axşam / İlora səhər) | çat | — | Avatar |
| d4_p3 | kurs lounge (d4_c05 kafededir) | 3 nəfər, sıra başqadır | — | L1 masa şəkilləri |

Monotonluq riski: D4-də 3 çat ekranı var (c06, c07, c09) və 3 S1 (c10, c08, c11). c08 və c11 yan-yanadır, fərqi kamera yaradır (iki nəfərlik masa və yaxın üz). Kart sırasını dəyişmək `unit1/index.ts`-ə toxunur → sahib sualı 4.

## 6. SCREENS_WAITING (sual 4)

- İndi `SCREENS_WAITING = new Set([])`, `SCREENS_ON = {1, 6}` (`screensPilot.ts:8,15`).
- Hər yeni override **eyni commit-də** öz id-si ilə `SCREENS_WAITING`-ə yazılır: `d4_c06`, `d4_c08`, `d4_c11`, `d4_p1`, `d4_p2`, `d4_p3`, `u6d5_c08`, `u6d6_c06`. Override olmadan id yazılsa, `check-screens` səhv verir (`:328`). Ona görə ikisi birlikdə yazılır.
- `overridesOf` gözləyənləri həm kartlardan, həm pool-dan çıxarır (`index.ts:27-30`). Tətbiqdə köhnə kart qalır, `withScreens`-in generasiya faylları (task-words, audio-manifest, lipsync) dəyişmir.
- `overrideProblems` gözləyənləri də yoxlayır (`:269`, bütün override-lar açar ON halında). Ona görə rejim qaydası, sınıq nüsxə və `facePeople` qəbuldan əvvəl də işləyir.
- Qəbuldan sonra: id-lər setdən çıxarılır → `build-task-words`, `build-audio-manifest`, `build-lipsync.py` → `screens-switch-test` → check-all.

## 7. Yoxlamalar və müddət (təxmin — faktiki ölçüləcək)

| İş | Yoxlama | Agent | Təxmin | Başladı / Bitdi (UTC) |
|---|---|---|---|---|
| `NEW_CONTENT` siyahısı (check-screens) | sınıq nüsxə: siyahıda olmayan tip dəyişikliyi tutulur | Opus | 0,5–1 saat | 19:59 / 20:11 (kod 8 dəq, yoxlama 4 dəq) |
| W1.cavab kodu + d4_c06 + d4_p1 | `SCREEN_RULES` + 4 sınıq nüsxə; `kind:'be'` variantı (AGENTS 21, `I fine` / `I is`); check-taught (c06-da OK hələ öyrədilməyib); check-pools; fit 5 ölçü | Opus (kod), Sonnet (məzmun) | 2–3 saat | 20:11 / 20:26 (kod 9, yoxlama 6) |
| S1.basla + d4_c11 | rejim qaydası (`reply`, `speaker` məcburi, `audio` yoxdur); sameContent; səs kimliyi; fit | Opus | 2–3 saat | 19:59 / 20:14 (kod ~9, yoxlama ~6) |
| S1.novbe + d4_c08 | qayda: iki personaj öz səsi ilə danışır, eşidilən cümlə cavabı vermir; `NEW_CONTENT`; lipsync; fit; maket | Opus | 5–8 saat + maket/Codex | 20:14 / 20:31 (kod ~11, yoxlama ~6; maket şəkilləri daxil) |
| W1.qaralama + u6d6_c06 + d4_p2 | deny-list, `literal`/`be`/`polite` variantları, dəyişməmiş qaralama səhv sayılır; check-remote-audio | Opus | 4–6 saat + maket/Codex | 20:26 / 20:50 (kod 4, yoxlama 3; maket: export 2 + şəkillər 9 gözləmə, Codex sənədləri 2, düzəliş + yoxlama 4) |
| L1.hazirla + u6d5_c08 | lövhə testi (artıq şey → `hearing`), gizli dialoq, check-remote-images (yeni 2 şəkil), səs kimliyi | Opus | 8–12 saat + şəkil + maket/Codex | 20:08 / 20:44 (kod ~16, yoxlama ~8, gözləmə ~14; səsləndirmə 1 sətir) |
| d4_p3 (L1.kime) | `L1.kime` qaydası, `facePeople`, check-pools, check-taught | Sonnet | 0,5–1 saat | 19:59 / 20:06 (kod ~4, yoxlama ~3) |
| Hamısı | `check-all` (0 səhv / 0 paket yoxdur), `screens-switch-test`, GitHub `fit.yml`, `check-voice-identity` (`fix` siyahısı böyümür) | — | — | 20:54 / 21:30: 3 birləşdirmə (~20 dəq, münaqişələr əl ilə), check-all 3 dəfə (~3 dəq hər biri), Sonnet məzmun rəyi 2 dəfə (~1 dəq), Opus kod rəyi + təkrar (~3,5 dəq), düzəlişlər (~10 dəq); `screens-switch-test` OFF-da 2 köhnə xəta (Faza 1-dən əvvəl də var, aşağıda) |

Cəmi ≈ 22–34 saat, maket, Codex və şəkil gözləmələri xaric. Bu təxmindir.

**Faktiki (18 Dek 2026):** pilot 19:45-də başladı, 21:30-da bitdi — **real vaxt ≈ 1 saat 45 dəq** (4 agent paralel). Agentlərin cəmi: kodlaşdırma ≈ 67 dəq, yoxlama ≈ 40 dəq, gözləmə (export, ekran şəkilləri, switch-test) ≈ 45 dəq; birləşdirmə + rəy + düzəliş ≈ 35 dəq. Təxmin (22–34 saat) iş saatı idi və çox böyük çıxdı: mövcud ekran kodu, yoxlayıcılar və səs sistemi hazır olduğu üçün hər rejim 15–36 dəqiqəyə yazıldı. Faza 2 üçün əsas: **bir tapşırıq qrupu (eyni rejim) ≈ 15–30 dəq agent vaxtı + qrup sonunda bir rəy**; ən uzun hissə yeni rejimin maketi və gözləmədir, məzmun deyil. **Ölçmə:** hər tapşırıq üçün başlama və bitmə vaxtı bu cədvələ yazılacaq (commit vaxtı ilə). Faza 2+ hesablaması ona əsaslanacaq.

**19 Dek 2026 (sahibin qərarları, paralel):** G (W1 ünvan adı, ortaq yoxlayıcı + test) 02:26–02:36 (~10 dəq); X (switch-test OFF, 2 köhnə xəta) 02:26–02:45 (18 dəq); P (salat/sendviç WebP, L1.hazirla sahə) 02:26–02:55 (29 dəq); P sini düzəlişi 02:56–03:03 (~6,5 dəq). Rəy + düzəlişlər + son yoxlamalar (Opus 3 dəfə, Sonnet 2 dəfə, check-all, switch-test 2 dəfə ~6 dəq, son ekran şəkilləri ~2 dəq). Ən çox vaxt switch-test (~6 dəq) və rəy gözləməsinə getdi.

## 8. Sahib sualları

1. **d4_p3:** indi L1.kime ilə (data, d4_c05 ilə eyni bacarıq) qoşulsun, yoxsa L1.ferq gələnə (Faza 2) qədər köhnə ekranda qalsın?
2. **u6d5_c08:** salad və sandwich üçün 2 yeni şəkil lazımdır (AGENTS 24). İşçinin `Sure. Anything else?` sətri yalnız qadın səsində (strangerF) var. Burada “Kafe işçisi” — önlüklü kişi (strangerM) danışsın (1 yeni yüklənən səs)? Yoxsa şəkilsiz başqa işçi olsun (“Kafe işçisi” adı olmadan)?
3. **d4_c08:** İloranın reaksiyası `Great! 😄` U1-də tətbiqə 1 fayl əlavə edir (AGENTS 16, ≈10–15 KB). Bu qəbuldur, yoxsa reaksiya olmasın?
4. **D4 monotonluğu:** 3 çat və 3 S1 ekranı qəbuldur (fərqi kamera və düzülüş yaradır), yoxsa kart sırası dəyişsin?
5. `check-screens`-ə tipi dəyişən override-lar üçün açıq `NEW_CONTENT` siyahısı əlavə olunsun? Bu, mövcud yoxlamaları zəiflətmir, amma yoxlama kodunu dəyişir.
