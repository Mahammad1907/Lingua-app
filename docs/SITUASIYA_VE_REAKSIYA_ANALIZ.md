# Sərbəst cavab — semantik düzəlişlər, partnyor reaksiyası, Situasiya cavabı, qalan 8 namizəd (16 Dek 2026)

> ChatGPT-nin ilk sınaq rəyindən sonrakı mərhələ. Xal, XP, bonuslar, Bacarıq halqası, təkrar müddətləri, partial sərhədi dəyişmədi. Yeni səhv növü yaradılmadı.
> Maket: `docs/previews/ekranlar/claude-situasiya-maket-v2.html` (+ `.png`). Test: `scripts/check-free-answers.cjs`.

## 1. İlk sınağın semantik yoxlaması — qərarlar (edildi)

Prinsip: **dil səhvi** (be, do, article, …), **natamam cavab** (`missing`), **tapşırığa uyğunsuzluq** (`situation` / `reply`) və **səs tanınmaması** (Yoxlanmadı) ayrı qalır. Mövcud səhv növləri kifayət etdi.

| Cavab | Əvvəl | İndi | Əsas |
|---|---|---|---|
| “No, thanks. I like milk.” (u6d2_c05) | qəbul olunmurdu | **düzdür** | Situasiya iki şey istəyir: təklifə cavab və zövq. İkisi də var; südü sevib indi istəməmək mümkündür. Nəzakətli imtina ilə qəbul olunur: “No, thanks.” və ya “Sorry,”. Tək “No, I like milk.” Yoxlanmadı qalır. |
| “Yes, please. I don't like milk.” | `reply` (“zidd oldu”) | yenə qəbul olunmur, `reply`, yumşaq izah | Araşdırma: sevmədiyin şeyi qəbul edib bunu demək bu situasiyada uyğun gəlmir (təklifə cavab ilə səbəb bir-birinə qarşıdır). Dil səhvi kimi yox, “vəziyyətə uyğun gəlmir, birini seç” kimi izah olunur. |
| “I like milk.” / “I don't like milk.” (tək) | düzdür | **natamam** (`missing`) | Situasiya “Razılaş və ya imtina et. Sonra de ki, bunu sevirsən, ya yox.” deyir — iki hissə. İzah çatmayan hissəni deyir və öyrənənin seçiminə uyğun nümunə göstərir. |
| “No, I don't.” (tək) | `!correct` | `reply` | Do you…? sualının cavabıdır; təklifə No, thanks. |
| “No, I don't. I don't like milk.” | düzdür | **düz qalır** | Əvvəl də qəbul olunurdu (`dontLike`); səbəb var, sərtləşdirmək üçün əsas yoxdur. Qeyd: “No, I don't. I like milk.” isə `reply` qalır — əvvəl də qəbul olunmurdu. “Thanks, I don't like milk.” hələ tanınmır (əvvəl də belə idi); sonra imtina kimi qəbul etmək olar. |
| “Thanks, I like milk.”, “Yes, I do. I like milk.” | düzdür | **düz qalır** | Yoxlayıcı tapdı ki, yeni qayda bunları itirmişdi — bərpa olundu. |
| “Please, coffee.” (u6d1_c06) | `order`, “belə deyilmir” | `order`, “Başa düşüləndir, amma ingiliscə belə daha təbiidir: Coffee, please.” | Qrammatik səhv deyil; qısa seçim cavabında “şey + please” daha təbiidir. Nümunə öyrənənin içkisinə uyğundur (Please, tea. → Tea, please.). Dəyişiklik Dərs 1-in bütün seçim tapşırıqlarına aiddir (ortaq köməkçi). Eyni yumşaq izah Dərs 5, Dərs 8 və “Cavabı seç” hovuzunda (b6_d1_p1 və s.) da verildi. Orada “Tea, please.” hələ də tələb olunur, yalnız izah dəyişdi. |
| “Water, please.” (“Tea or coffee?”) | nitqdə Yoxlanmadı, yazıda ümumi səhv | `situation`: “Real həyatda başqa içki də istəmək olar. Burada isə soruşduğu iki içkidən birini seç.” Bu yalnız tea/coffee deyilməyəndə işləyir. “Coffee with milk, please.” bu izahı almır. | Səs aydın tanınıbsa, bu dil səhvi deyil, tapşırığa uyğunsuzluqdur. Situasiyaya “Təklif etdiyi iki içkidən birini seç” əlavə olundu — içkilərin adı yazılmır (səsin mənası açılmır). |
| “Can I take a notebook?” (u5d6_c04 və Dərs 6, 8-in bütün xahiş tapşırıqları) | `literal`, “sözbəsöz çevrilmir” | `situation`, “Bu da düzgün ingiliscədir — “götürə bilərəm?” deməkdir. Kimdənsə istəyəndə: Can I have…” | take düzgün ingiliscədir (öz götürmək üçün icazə). Bu dərs xahişi öyrədir. Situasiyaya “Can I have ilə bir şey istə” əlavə olundu. Dərs 6-nın xülasəsindəki “sözbəsöz çevrilmir” sözü də çıxarıldı. |

Qəbul olunmayan qalanlar (dəyişmədi): “Yes, please. I'm full.” (zidd sayılmır, sadəcə qəbul olunmur), “Tea and coffee, please.” (`reply`), “Give me a book.” (`polite`).

## 2. Partnyorun cavabı — analiz (tətbiq olunmadı)

### İndiki vəziyyət
- `voice.reply` və `write.chat.reply` — **bir sabit cümlə**, düz (və partial) cavabdan sonra göstərilir və səslənir (`ChatThread`, `src/components/design/TaskScreens.tsx:205`).
- u6d7_c02-də reply silinib, çünki “Me too!” “No, I don't.” cavabına uyğun deyildi.

### Texniki təklif
- Sahə: `replies?: { when: string; text: string }[]` (voice və chat). `when` — öyrənənin cavabına tətbiq olunan qısa regex (məs. ortaq `NEG`: no / not / don't). İlk uyğun gələn seçilir, heç biri uyğun gəlmirsə — `reply`.
- Göstərmə: yalnız düz / partial cavabdan sonra (indiki kimi). Səhv cavaba reaksiya yoxdur (Canlı söhbətdəki “Sorry?” ayrıca qalır).
- Səs: `voicedLines` bütün `replies[].text`-i əlavə edir → `build-audio-manifest` və `check-remote-audio` hər reaksiyanın səsini tələb edir.
- Yoxlama: hər `when` ən azı bir qəbul olunan cavaba uyğun gəlməli, hər `text` keçilmiş sözlərdən olmalıdır (check-taught), hər qəbul olunan cavab tam olaraq bir reaksiya almalıdır.
- Həcm: ~30 sətir kod (tip, seçim funksiyası, iki ekranda ötürmə) + test.

### Personajların sabit zövqləri (artıq dərslərdə olanlardan)
- **Tessa:** çay sevir (B6 D7: “I have tea. 🍵”), ən sevdiyi yemək pizza (səs var), süd sevmir (“No, thanks. I don't like milk.” səs var), alma alır (B6 D3).
- **Lamir:** qəhvə sevir (“I have coffee”, “My favorite drink is coffee.” səs var).
- **İlora:** hələ sabit zövq yoxdur — lazım olsa, ayrıca qərar.

### Tapşırıqlar üzrə reaksiyalar

| Tapşırıq | Öyrənən | Reaksiya | Səs |
|---|---|---|---|
| u6d7_c02 (Tessa, çay) | Yes, I do. And you? | Me too! 😄 | var (friend) |
| | No, I don't. And you? | Oh, OK! I like tea. | **yeni** (friend) |
| u6d7_c02 təkrar (Lamir, qəhvə) | Yes, I do. And you? | Me too! 😄 | var (boy) |
| | No, I don't. And you? | Oh, OK! I like coffee. | **yeni** (boy) |
| u6d3_c06 (Tessa, alma) | Yes… | Me too! 😄 | var (friend) |
| | No… | Oh, OK! | var (friend) |
| u6d3_c06 təkrar (Lamir, portağal) | Yes… / No… | Me too! 😄 / Oh, OK! | var (boy) |
| u6d2_c05, u6d1_c06, u5d5_c21, u5d6_c04 | hamısı | indiki “OK!” / “Oh, nice!” hər seçimə uyğundur | var |

- Tessa hər dəfə razılaşmır: çay sevməyənə “Oh, OK! I like tea.” — öz zövqünü deyir.
- **Yeni səs siyahısı: 2 sətir** — friend: “Oh, OK! I like tea.”, boy: “Oh, OK! I like coffee.” **Hazırdır (17 Dek):** `friend_6aac489f6f`, `boy_2b8f018fc3` → `audio-remote/en/unit6/` (Whisper və Gemini OK; dərsə qoşulanda `REMOTE_AUDIO_BASE` yenilənməlidir). Hər ikisi keçilmiş sözlərdir (Oh, OK — B5; I like — B6 D2; tea, coffee — B6 D1).
- Situasiya cavabı tətbiq olunsa: kafe işçisi (strangerF) üçün “Sorry?” — +1 səs.

## 3. Situasiya cavabı — maket v2

- Fayl: `docs/previews/ekranlar/claude-situasiya-maket-v2.html` + `.png`. Nümunə: u6d4_c08 (“Cheese?”, köhnə 3 variantlı seçim).
- Kadrlar: A başlanğıc · B danışır · C Kömək: məna ipucu · D ilk söz (bu tapşırıqda göstərilmir — Yes/No öyrənənin seçimidir) · E Kömək: cavab variantları (Köməklə) · F düz, nümunədən fərqli (“No, thanks. I don't like cheese.”) · G partial (yazılı alternativdə apostrof) · H1 natamam · H2 dil səhvi · I səs tanınmadı + “Yazaraq cavab ver”.
- Məqsəd “Təklifə cavab ver və səbəbini de” oldu: acsan (Yes… I'm hungry) və ya sevmirsən (No… I don't like cheese) — ikisi də iki hissəli cavabdır, F və H1 bir-birinə zidd deyil. Mikrofon mətnləri tətbiqdən götürülüb (“Basılı saxla və danış”); dinləyərkən yalnız dairə görünür.
- Mövcud danışıq ekranından fərq maketin altında cədvəldədir: situasiya məzmunu demir; partnyor balonunda mətn; qapalı siyahıda bir neçə fərqli düz seçim; köhnə variantlar yalnız Kömək-in son addımı; səs tanınmasa yazılı alternativ (danışıq sayılmır).
- 360×640: 10 kadrın hamısı Playwright ilə brauzerdə ölçüldü — məzmun 626–640 px, sürüşmə yoxdur. Telefonda və böyük sistem şriftində yoxlanmayıb.
- Açıq suallar (təsdiq üçün): yazılı alternativ nəticədə necə sayılsın (danışıq yox, yazı kimi?); H1 natamam üçün “Yenidən cəhd et” kifayətdirmi; reaksiyalar (bölmə 2) bu ekranla birlikdəmi gəlsin.

## 4. Qalan 8 namizəd — ekran uyğunluğu (dəyişmədi)

| № | Tapşırıq | Mövcud ekran kifayətdir? | Situasiya cavabı daha uyğun? | Yeni şəkil | Yeni səs | Qəbul olunmalı | Qiymətləndirmə riski |
|---|---|---|---|---|---|---|---|
| 10 | u5d7_c05 / b5_d7_p1 — “Where are you?” (yazı) | **Bəli** — çat (mesaj → yaz) | Xeyr (mesajdır) | yox | “Where are you?” var (girl); seçimə görə reaksiya istənsə +1–2 | I'm at home / at work / at the cafe. + And you? / Where are you? | “at the cafe” vs “at cafe” (artikl yalnız yazıda — burada yazıdır, səhv sayılır); “at home” the-suz. Qarşı sual tələb olunursa natamam aydın izah. |
| 12 | u5d8_c10 — Lamir ağ çanta şəkli (yazı) | **Bəli** — çat + kodla çəkilmiş foto | Xeyr | yox (foto kodladır) | yox | Yes, it is! (çanta ağdırsa) / No, it isn't. My bag is black/red/… | Ziddiyyət real: “No, it isn't. My bag is white.” — şəkil ağdır. Bu dəfə `reply` əsaslıdır (situasiya faktı ilə ziddiyyət). |
| 7 | u6d5_c12 — kafedə ikinci sifariş (danışıq) | **Bəli** (variant A: menyu situasiyada sözlə) | Bəli, menyu kartı ilə (variant B) — maket lazımdır | B üçün menyu kartı (kodla) | yox (“Anything else?” var) | Can I have a salad / a cake / a pizza, please? / A cake, please. | Menyuda olmayan yemək → `situation`. Danışıqda artikl “Yoxlanmadı”. “That's all” cavabı (imtina) qəbul olunsunmu — qərar. |
| 6 | u6d6_c11 — tort: ac, yoxsa tox? (danışıq) | **Bəli** | Bəli — nümunə maketlə eyni tip (təklif + vəziyyət) | yox | yox (“More cake?” var) | Yes, please. I'm hungry. / No, thanks. I'm full. / Yes, please. It's delicious! | “Yes, please. I'm full.” — milk-dəki kimi: zidd yox, “uyğun gəlmir” izahı. Uzun cavab nitqdə yarımçıq tanına bilər → Yoxlanmadı. I'm hədəfdir — “I full” partial deyil. |
| 2 | b6_d1_p1 — ofisdə “Tea or coffee?” (hovuz, seçim) | Xeyr — seçim; danışığa keçirmək tipi dəyişir | **Bəli** — ən təbii namizəd (köhnə seçim + sitat) | yox | “Tea or coffee?” var (girl, strangerF) | Tea / Coffee, please. Situasiya “heç birini istəmirsən” desə: No, thanks. Water / Juice, please. | Situasiya ya iki içkini, ya “başqasını” istəməlidir — ikisini qarışdırmamaq (u6d1-dəki “Water” qərarı ilə uyğun). |
| 8 | b6_d7_p2 — Lamirdən soruş (hovuz, seçim → yazı) | Çat ekranı kifayətdir | Xeyr (yazışma) | yox | partnyorun cavabı (Lamir: “My favorite drink is coffee.” var) | What's your favorite food? / drink? / Do you like + keçilmiş yemək/içki? | Ən açıq namizəd: sual sərbəstdir — qapalı siyahı geniş olacaq (keçilmiş yemək/içki adları). “What's you” (`possessive`) və “What your” (`be`) — yazıda aydın. |
| 13 | u4d5_c15 — bacı və qardaş (danışıq) | **Bəli** | Xeyr — şəxsi məlumat, situasiya artıq aydındır | yox | “Do you have a brother or a sister?” **yoxdur** (friend) — indiki situasiya saxlanarsa lazım deyil | I have a brother / a sister / a brother and a sister. / I don't have a brother. / No, I don't. | Həssas mövzu: “No, I don't.” həmişə düzdür. “two brothers” — cəm B4-də keçilməyib → Yoxlanmadı (nitqdə), səhv kimi göstərilməməli. |
| 14 | u4d2a_c14 — ailə şəkli (danışıq) | **Bəli**, şəkilsiz | Bəli, əgər şəkil olarsa — amma şəkil cavabı açar (kim olduğu görünür) | şəkil **istifadə olunmamalı** (cavabı açır) — situasiya sözlə | yox (“Who's this?” var) | This is my mother / father / brother / sister / grandmother / grandfather. | “He is my mother” (`pronoun`) — sözdə cins ziddiyyəti; “grandmother/grandfather” nitqdə qarışa bilər — ikisi də düz olduğu üçün risk yoxdur. |

**Tövsiyə sırası:** 6 və 2 — Situasiya cavabı ekranının ilk real tapşırıqları (maketlə eyni tip); 10, 12, 8 — çat ekranında indiki kimi; 13, 14, 7 — indiki danışıq ekranında (7-nin variant B-si ayrıca maketlə).

## 5. Yoxlama

- `scripts/check-free-answers.cjs`: 289 yoxlama (əvvəl 254; heç biri silinmədi — dəyişən qərarlar üçün gözlənilən nəticə dəyişdi, yeni hallar əlavə olundu).
- check-all: 50 keçdi, 0 səhv. İşləməyən 3 yoxlama — konteynerdə `node_modules` yoxdur (react, zustand):
  - `check-progression` — paketlər ayrıca qovluğa qurulub işlədildi (`NODE_PATH`): **keçdi**;
  - `check-vocabulary-persistence` — eyni yolla: **keçdi**;
  - `check-onboarding-flow` — işlədildi, **səhv**: test köhnəlib (onboarding ekranları `ScrollView` və `TouchableOpacity` işlədir, testin saxta `react-native` modulunda bunlar yoxdur). Bu mərhələnin dəyişikliyi ilə əlaqəsi yoxdur; ayrıca düzəliş lazımdır.
- Maket 360×640 — brauzer ölçməsi (yuxarıda). Telefonda heç nə yoxlanmayıb.

## 6. Pilot: Situasiya cavabı — u6d4_c08 (17 Dek 2026, tətbiq olundu)

ChatGPT-nin qərarı + istifadəçinin “Başla” (3 dəyişiklik təsdiqləndi: imtina nümunəsi “No, thanks. I don't like cheese.”, səhv cavaba reaksiya yoxdur, situasiyada pendir adı yoxdur). Son maket: `docs/previews/ekranlar/claude-situasiya-maket-v3.html` (+ `.png`), kadrlar A–J. Yalnız u6d4_c08 əsas və review — başqa dərsə yayılmayıb (`scripts/check-situation-pilot.cjs` bunu yoxlayır).

**Məzmun.** Əsas: “Kafedəsən. İşçi sənə bir şey təklif edir. / Təklifə cavab ver və səbəbini de.” — “Cheese?” (kafe işçisi). Review: “Ofisdəsən. Həmkarın sənə bir şey təklif edir.” — “Milk?”. Köhnə 3 variant (“I hungry / I have hungry”) çıxdı; o səhvlər indi danışıqda dil səhvi kimi tutulur.
- “Cheese” bu tapşırıqda öyrədilən YENİ sözdür, ona görə “Cheese?” mətni görünür (gizlənsə öyrənən heç görmədiyi sözü eşidərdi). Danışıq tapşırığı dinləmə kimi sayılmır (`evidence.listening` yalnız dinləmə tapşırıqlarında) — ChatGPT-nin şərti (“dinləmə yoxlanırsa”) burada yoxdur. Situasiya mətni yeməyin adını demir.

**Qəbul / imtina.** Düz: razılaşma + səbəb (I'm hungry / thirsty, I like…), imtina + səbəb (I don't like…, I'm not hungry, I'm full), nəzakətli imtina + “I like cheese” (Dərs 2-dəki “No, thanks. I like milk.” qaydası ilə eyni), “Cheese, please. I'm hungry.”. Natamam (`missing`): bir hissə tək (“Thank you.” də). Uyğunsuz (`reply`): “Yes, please. I don't like cheese.”, “Yes, please. I'm full / I'm not hungry.”, “No, thanks. I'm hungry.”, “No, I don't.”. Dil səhvi: be, literal, do, verb-s (mövcud növlər). Partial dəyişmədi (yalnız yazılı apostrof). Yeni səhv növü yoxdur.

**Natamam cavab — “Bir hissə qaldı!”.** Narıncı panel: ✓ Təklifə cavab verdin. / ○ İndi səbəbini də de. Əsas düymə “Yenidən danış” (yazıda “Yenidən yaz”), ikinci “Davam et”. Natamam cavab qeyd olunmur, saxlanır; növbəti cavab saxlanan hissə ilə birlikdə yoxlanır, hər iki sırada (“Yes, please.” + “I'm hungry.” → düz) — `joinSituation`. Mexanizm sadə çıxdı, ilk versiyaya daxil edildi. “Davam et” → səhv (`missing`), tapşırıq dərsin sonunda təkrar gəlir. Hissə saxlananda və məşq cəhdində altdakı “İndi danışa bilmirəm” əvəzinə “Davam et” görünür (ilk nəticə dəyişməsin); bu vaxt səs cihazda yoxlanmasa, yalnız bildiriş çıxır. Partial və “Yoxlanmadı” ilə qarışmır.

**Dil səhvi (H2).** Qırmızı “Bir daha baxaq”; əsas düymə “Yenidən cəhd et” (bir dəfə, məşq — ilk nəticə qeyddə qalır, mövcud danışıq qaydası), ikinci “Davam et”. Reaksiya yoxdur.

**Partnyor reaksiyası.** Yalnız düz və ya partial cavabdan sonra: razılaşma → “Here you go!”, imtina → “Oh, OK!” (`situation.replies`, yoxdursa `reply`). Reaksiya 350 ms sonra səslənir; nəticə panelinin səsləri yalnız toxunanda çalınır — üst-üstə düşmür. Panel açılanda situasiya kartı gizlənir (Canlı söhbət / Zəng kimi), reaksiya görünsün deyə.

**Kömək.** 2 pillə: məna ipucu (“Köməklə”) → iki düz nümunə (bəli və xeyr), “Bunlar nümunədir. Birini de və ya öz cavabını ver.” “İlk söz” yoxdur (Yes/No seçimin özüdür). Nümunə pilləsi Köməklə qeyd olunur (HELP_LEVEL 4).

**Yazılı alternativ.** “Yoxlanmadı” panelində (səs tanınmadı və ya bu cihazda yoxlanmadı) “Yazaraq cavab ver”. Eyni qiymətləndirmə və Kömək; yazıya keçmək Kömək deyil (`useHelp` çağırılmır), əvvəl açılmış Kömək saxlanır. Nəticə `input: 'written'` (dərs xülasəsində yazılı sayı) və `TaskRecord.written` → Bacarıq halqasında Yazı, Danışıq yox (`skillAnswers`). “Yoxlanmadı” heç vaxt səhv sayılmır. Xal, XP, bonus, halqa əmsalları, təkrar müddətləri dəyişmədi.

**Səslər.** Hazır: “Cheese?”, “Milk?”, “Here you go!”, “Oh, OK!” (strangerF); nümunələr “Yes, please. I'm hungry.”, “Yes, please. I'm thirsty.”, “No, thanks. I don't like milk.” (narrator). **Yeni 1 sətir:** “No, thanks. I don't like cheese.” (narrator, `narrator_31b2431968`) — **hazırdır (17 Dek)**, Chirp Despina, `audio-remote/en/unit6/`; Whisper (base.en, small.en) və Gemini Flash düz eşidir (Gemini: aydın, təbii, fasilə yerində — OK), qulaqla yoxlanmayıb. “Sorry?” lazım deyil.

**Ölçü.** Maket: 12 kadr 360×640, sürüşmə yoxdur (brauzer). Tətbiq: web versiyasında tətbiqin öz “Ekran yoxlaması” — Situasiya ekranı (əsas və review) adi danışıq ekranı ilə eyni (web-də hər ikisi 39 pt artıq; web ölçüsü telefondan böyükdür, Dərs 1-in ekranları da web-də “sığmır” görünür). Telefonda yoxlanmayıb.

**Kod.** `designLessonTypes.ts` (`VoiceTask.situation`), `utils/designLesson.ts` (`situationParts`, `situationReply`, `situationModel`, `joinSituation`, `isMissingPart`, `TaskRecord.written`), `DesignLesson.tsx` (`answerSituation`, `leaveMissingPart`, panellər, Kömək nümunələri, yazılı rejim), `TaskScreens.tsx` (`SituationTalk`, `WaitBubble`), `LessonSheets.tsx` (`checklist`), `voiceRole.ts` (reaksiyaların səsi), `build-audio-manifest.cjs`, `check-taught.cjs` (ekran növü `situation`), test `scripts/check-situation-pilot.cjs`.
