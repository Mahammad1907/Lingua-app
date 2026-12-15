# Codex ilə müzakirə: 6 yeni V2 ekranının kodu (S1, S2, S3, L1, R1, W1)

> Repo: `Mahammad1907/Lingua-app`, branch `claude/gifted-thompson-fr83ar`.
> Bütün sətir nömrələri commit `f1e64d9` (15 dek 2026) üzrədir. Kodu bu commit-də oxu: `github.com/Mahammad1907/Lingua-app/tree/f1e64d9`. Sonrakı `ca3d6b6` yalnız `docs/YOXLAMA_VE_ISLER.md`-ni dəyişib. Eyni branch-da səs işi davam edir, onun commit-ləri sətirləri sürüşdürəcək (bax §5, bənd 12).
> Sənədlərdəki sətir nömrələri köhnədir (bax §5, bənd 8).
> V2 kodu hələ yazılmayıb. Telefonda heç nə yoxlanmayıb.

## 1. Məqsəd və rollar
- Qayda `AGENTS.md:52` (qayda 4, sahib, 15 dek): 6 ekranın kodunu **Claude yazır**. **Codex** yalnız müzakirə edir və rəy verir. Codex kod yazmır, branch açmır.
- Axın: Claude bu faylı yazır (`docs/previews/ekranlar/CODEX_MUZAKIRE_<ad>.md`, qayda 4) → sahib onu Codex-ə verir → Codex cavab yazır → sahib cavabı Claude-a gətirir → Claude hər bəndi kodla yoxlayır.
- Köhnəlib: TEXNIKI §12 (`TEXNIKI_TETBIQ_PLANI.md:573`) hələ "Hər iş öz `codex/<ad>` branch-ında, `docs/previews/ekranlar/CODEX_<ad>.md` tapşırığından" deyir (§11-in "Kim" sütununda yalnız "Kod tərəfi" yazılıb). Bu, qayda 4-dəki 15 dekabr dəyişikliyindən əvvəlki vəziyyətdir.
- Qeyd: `AGENTS.md:52` həm də "yalnız `claude/lesson1-new-screens`-də işlə" deyir. Bu iş isə `claude/gifted-thompson-fr83ar`-dadır. Bunu sahib həll edir.

Cavab forması §7-dədir.

**Qərar verilib — yenidən açma** (`docs/ekran-v2/ACIQ_SUALLAR_VE_QERARLAR.md`, T1–T11 və §2; §2-nin bütün tövsiyələri qəbul olunub):
- **T1:** səs tanıma ən sonda qoşulur. O vaxta qədər danışıq indiki kimidir: "Yoxlanmadı" + "Özünü dinlə".
- **T2 (A):** danışıq tapşırığının gündəlik təkrarı Yaz ekranında (W1) yazılı əkizdir.
- **T3:** kanon = səsdə artıq deyilən fakt. Faktlar bir faylda (`src/data/canon.ts`, hələ yoxdur) + yoxlama skripti.
- **T4 (B):** məcburilik və irəliləmə köhnə ID üzrə qalır. Bu gün `voice` = optional (`src/utils/designLesson.ts:109-114`).
- **T5 (A):** danışıq 201 tapşırıq qalır; Mini dialoq hədəfi 23.
- **T6:** xəritənin 7 yeni səs sətri yazılır: U1–4-ünkü tətbiqə qoyulur (qayda 16 üzrə sahib razılıq verib), U5–6-nınkı yüklənir.
- **T7 (A):** pilot: əvvəl U1 D4, sonra U6-nın 4 tapşırığı; proxy-siz.
- **T8:** ekran ≤25%, rejim ≤12%, dərs günü ⌈30%⌉; U1 D1 və U2 D3 adlı istisnadır; 7-ci ekran yoxdur.
- **T9 (A):** U1 D1-də yalnız mikrofon və klaviatura.
- **T10:** ipucu (1-ci pillə) = müstəqil. İstisna: 6 köhnə `hintAssists` tapşırığında ipucu = Köməklə (Q16); V2-də yeni `hintAssists` olmur. Söz bankı = Köməklə (Q20). Dinləmədə "Mətni göstər" = Yoxlanmadı (Q15). "Özünü dinlə"-dən sonra "Yazaraq yoxlat" = Köməklə. Mini dialoq: bir növbədə təkrar və ya Kömək istənibsə, bütün dialoq Köməklə; səhv yalnız təkrardan sonra da alınmayanda. (İlk söz, nümunə, hədəf azaltma, söz mənası = Köməklə: mexanika §2.1.)
- **T11:** qiymətli səhvin başlığı hər yerdə "Bir daha baxaq" (qırmızı). Boz məşq panelində qırmızı nişan, səhv səsi və xal itkisi yoxdur. S2: "Bir də dinlə". L1: "Doğru yer buradır" + "Bu, məşqdir. Nəticən dəyişmir."
- **TEX-1** (pilotda `expo-updates` yox), **TEX-2** (kodda mexanika id-si, məs. `S1.reply`, xəritə üçün çevirmə cədvəli), **TEX-3** (hər override öz review-unu gətirir), **TEX-4** (override 1:1).
- **EKR-1** (`S1.correct`, `S3.fix`, `R1.detective` ehtiyatdadır, 0 tapşırıq; xəritədə `duzelt`, `duzelis`, `detektiv`), **EKR-3** (S3-də 2 qiymətli növbə), **EKR-8** (pilotda `check-variety` yalnız hesabat), **EKR-9** (Qaralamanı düzəlt: U3-dən dərsdə ≤1, U1–U2-də yalnız təkrarda, imtahanda yox), **DAN-11** (bir növbə yazılıdırsa, bütün tapşırıq yazı), **DAN-12** (S2 hərəkət səhvi yalnız məşqdir; bal/XP-yə toxunmayan yerli qeyddə saxlanır), **DAN-13** (zəif cihaz: ayarlarda keçid + avtomatik söndürmə), **SES-5** (yüklənən fayl yoxdursa sətri `expo-speech` oxuyur; bu dinləmə yoxlanmış sayılır).

**Məhdudiyyətlər (AGENTS):** test telefonda, Expo Go ilə. `package.json` və yeni paket yalnız sahibin icazəsi ilə (3). Ortaq element hər ekranda eyni dəyişir; yeni ekran tipi əvvəl maketlə (8). Dərs ekranı sürüşmür (9). Hər dəyişiklikdən sonra `node scripts/check-all.cjs` tam yaşıl (10). Tətbiq böyüməməlidir, yeni səs tətbiqə yalnız sahibin razılığı ilə (16). Hər sətir öz danışanının səsi ilə; cavab variantlarını və nümunələri diktor oxuyur; səs cavabı vermir (22).

## 2. Oxunmalı fayllar
**Maketlər** (böyük HTML, görünən mətni və kadrları oxu): `docs/ekran-v2/is/maketler/S1.html`, `S2.html`, `S3.html`, `L1.html`, `R1.html`, `W1.html`. Maket nümunələri pilot ID-lərindən fərqlidir: S1 `u6d6_c11`, S2 `u6d2_c07`, S3 `u3d4_c07`, L1 `u5d3_c08`, R1 `u3d6_c07`, W1 `d3_c04`.

**Sənədlər** (`docs/ekran-v2/`):
- `YENI_EKRANLAR_KATALOQU_V2.md` — kataloq, §5 (ortaq vəziyyətlər + 6 ekran).
- `EKRAN_MEXANIKALARI_VE_REJIMLER.md` — §2 kömək, §3.0–§3.6 ekranlar.
- `TEXNIKI_TETBIQ_PLANI.md` — §3–§4 memarlıq, §11 iş paketləri, §15 risklər.
- `PILOT_VE_TEST_PLANI.md` — §1 pilot ID-ləri, §5.
- `ACIQ_SUALLAR_VE_QERARLAR.md` — T1–T11, §2.
- `BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`, `is/map/out/u1_d4.json`.
- `docs/YOXLAMA_VE_ISLER.md:7-19` — iki söhbət və səs fayllarının sahibi.

**Kod:**
- `src/components/design/DesignLesson.tsx` (1790 sətir) — dərs ekranı.
- `src/utils/designLesson.ts`, `src/data/designLessonTypes.ts`, `src/utils/skills.ts`.
- `src/utils/voiceRole.ts`, `src/utils/lessonAudio.ts`.
- `src/components/design/`: `HoldToTalk.tsx`, `LessonSheets.tsx`, `parts.tsx`, `TaskScreens.tsx`, `NewTaskScreens.tsx`, `ChatTimeline.tsx`, `LiveChat.tsx`.
- `scripts/check-voice-identity.cjs`, `scripts/check-help.cjs`, `scripts/check-all.cjs`.
- Diqqət: kökdəki `src - Copy` qovluğu `src`-nin köhnə surətidir (44 fayl). Grep-də onu çıxar.

## 3. 6 ekran
**Ortaq nəticələr** (kataloq §5): 1 düz · 2 Köməklə · 3 qismən ("Fikrin aydındır!") · 4 "Bir hissə qaldı" (saxlanır, yazılmır) · 5 səhv · 6 "Situasiyaya uyğun deyil" · 7 Yoxlanmadı · 8 texniki · 9 keçildi · 10 S2 hərəkət səhvi (məşq) · 10a L1 təkrar səhvi (məşq).
- İlk cəhd həmişə yazılır, təkrar cəhd məşqdir (S3 üçün T10-a bax). Səhv panelində nümunə yalnız 2-ci səhvdən sonra çıxır (mexanika §2.3).
- Ekran yalnız `report(outcome)` çağırır (mexanika §3.0.4).
- Tapşırıq sayları xəritədəndir. 640 sətrin hamısı hələ "təklif — istifadəçi təsdiqi gözlənilir".

### S1 — Danış (153 tapşırıq, 23.9%)
- **Məqsəd:** situasiyaya uyğun qısa cümləni (və ya 2 hissəsini) səslə de. Ekranda hazır cümlə yoxdur.
- **Rejimlər:** Cavab ver 76, Növbə sənindir 26, Özün haqqında 24, Sən başla 15, Şəkildən de 11, Ötür 1. Pilot: d4_c10, d4_c08, d4_c11, u6d4_c08.
- **Addımlar:** situasiya + tərəf-müqabil kartı → onun sətri bir dəfə çalınır → mikrofonu basıb saxla → panel → tərəf-müqabil yalnız düz və ya qismən cavabdan sonra reaksiya verir.
- **Artıq var** (yalnız `situation` pilotu, `src/data/unit6/lesson4.ts`): `answerSituation` (DesignLesson.tsx:935), `situationParts`/`joinSituation`/`isMissingPart` (designLesson.ts:437-468), "Bir hissə qaldı!" (:1276-1280), "İndi danışa bilmirəm" (:1339 → `skipVoice` :905), `HoldToTalk` (HoldToTalk.tsx:22), `ResultPanel` (LessonSheets.tsx:37).
- **Yeni:** "Özünü dinlə" (recorder fayl URI-sini verir, HoldToTalk.tsx:97; DesignLesson onu atır, `_recording` :977). "Yazaraq cavab ver" əvvəldən (bu gün yalnız Yoxlanmadı panelində, :1272).
- **Ziddiyyət:** maket G-nin başlığı "Vəziyyətə diqqət", amma G qiymətli səhvdir (T11: "Bir daha baxaq"). Yoxlanmadı panelinin əsas düyməsi: "Davam et" (kataloq §3, mexanika §3.1, PILOT §5.2) / "Yoxlanmadı ilə davam et" (maket H, kod :1273). Özün haqqında və Şəkildən de üçün kadr yoxdur. Maket C2 ("Belə eşitdik") yalnız səs tanıma qoşulandan sonradır (T1).

### S2 — Soruş və et (25 tapşırıq, 3.9%)
- **Məqsəd:** çatışmayan faktı soruş, sonra cavaba görə hərəkət et. Fakt soruşulana qədər gizlidir.
- **Rejimlər:** Soruş və seç 20, Soruş və qeyd et 4, Soruş və hazırla 1 (pilot u6d2_c07).
- **Addımlar:** situasiya + boz gizli skelet + kilidli kartlar → səslə və ya yazaraq soruş → danışıq nəticəsi bu anda yazılır → tərəf-müqabil sirri deyir (mətn gizli) → hərəkət + Yoxla → transkript + reaksiya.
- **Sirr:** adsız tanış üçün toxumla seçim (toxum = `beginLesson`-un qaytardığı cəhd ID-si, `src/store/userStore.ts:30`). Adlı personajda sabit kanon faktı (mexanika §3.2, T3).
- **Hərəkət səhvi:** boz "Bir də dinlə" (T11). Bal, XP və nəticə dəyişmir; DAN-12-yə görə yalnız yerli qeyddə saxlanır. İmtahanda sual üçün məşq cəhdi yoxdur, hərəkət yenə məşqdir (mexanika §3.2).
- **Artıq var:** `ProfileCard` (NewTaskScreens.tsx:366), `PhoneKeypad`/`LetterBoard`/`FormSheet` (TaskScreens.tsx:1271/1293/1321), `SortBoard` (NewTaskScreens.tsx:148), `gradeSlots` (designLesson.ts:283, export olunmayıb).
- **Yeni:** iki addımlı axın və ikinci kilid (bu gün tapşırıqda bir `locked` var, DesignLesson.tsx:295).
- **Ziddiyyət:** xəritə u6d2_c07-də "Milk?"-i düz sayır, mexanika §3.2 natamam sualı ("Name?") səhv sayır (kind `question`). Kömək nümunəsi "Do you like milk?" diktorla olmalıdır (22), xəritə isə girl səsi yazır; diktor faylı yoxdur (remoteAudioFiles.ts:115: yalnız boy, girl) → TTS. DAN-12 yerli qeyd istəyir, mexanika §3.0.4 (`practice`: heç nə), maket E və xəritə isə "heç nə yazılmır" deyir. Əsas rejim "Soruş və seç" üçün kadr yoxdur.

### S3 — Mini dialoq (23 tapşırıq, 3.6%)
- **Məqsəd:** qısa söhbət. Cavab tərəf-müqabilin növbəti sətrini seçir. Təmir ifadələri ("Sorry?") olar.
- **Rejimlər:** Budaqlanan 16, Sən başlat 4, Başa düşmədim 3. Dərs hissəsində ən çox 1. Pilot d4_c12.
- **Addımlar:** situasiya + rol kartı → tərəf-müqabilin sətri (balonda yalnız dalğa) → danış və ya yaz → niyyət budağı seçir (ən çox 2 + təmir) → sabit bağlanış → BİR nəticə.
- **Birləşdirmə (mexanika §3.3):** ilk yoxlanmış səhv növbə (5/6) → hər hansı Yoxlanmadı (heç nə yazılmır) → keçildi → hər hansı kömək (Köməklə) → qismən → düz.
- **T10 koda belə təsir edir:** "bir növbədə təkrar və ya Kömək istənibsə → bütün dialoq Köməklə; səhv yalnız təkrardan sonra da alınmayanda". Mexanika §3.3 isə səhv növbəni dərhal yazır, təmiri isə pulsuz sayır. Qərar mexanikadan sonradır, birləşdirmə T10-a uyğun yazılır. Qaydanın dəqiq oxunuşunu sahib təsdiqləyir; bu, Codex-ə sual deyil.
- **Növbə:** təmir heç vaxt "səhv" deyil. Yazılı növbə bütün tapşırığı yazı edir (DAN-11). Kodda oxşar qayda: `skillAnswers`-də `some(written)` (DesignLesson.tsx:1586-1587, DAN-10). Səhv növbədən sonra bir neytral "Bir də de".
- **Artıq var:** `ChatTimeline` (ChatTimeline.tsx:19), `LiveChat` (LiveChat.tsx:40), təmir regex-ləri (src/utils/packetAnswer.ts:39-57), `SPEED_FACTOR` (DesignLesson.tsx:85).
- **Yeni:** dialoq reducer-i, `intents.ts`, "Növbə 1/2", birləşdirmə, `check-dialogues.cjs`.
- **Ziddiyyət:** balon mətni hər növbədən sonra açılır (kataloq, mexanika §3.3, maket C2), yoxsa sonda (PILOT §5.2, xəritə d4_c12)? T1-ə görə Expo Go-da danışıq növbəsi həmişə Yoxlanmadıdır: budaqlanma yalnız yazanda işləyir. "Sən başlat" üçün kadr yoxdur; maketdəki "Düzəliş növbəsi" ehtiyat rejimdir (EKR-1).

### L1 — Dinlə və et (153 tapşırıq, 23.9%)
- **Məqsəd:** eşitdiyini hərəkətlə göstər. Cavabdan əvvəl transkript yoxdur.
- **Rejimlər:** Tap/yerləşdir 75, Qeyd et 40, Kimə? 23, Hazırla 9, Fərqi eşit 5, Son qərar 1. Pilot d4_c05, u6d5_c08.
- **Addımlar:** situasiya → səs özü bir dəfə çalınır (▶ və sürət pulsuz) → hərəkət → Yoxla (səs eşidilənə qədər bağlıdır, `needsAudio` :1330) → nəticə → transkript + reaksiya.
- **Vəziyyətlər:** düz, Köməklə, səhv (ilk cavab yazılır, sonra məşq), 10a boz "Doğru yer buradır", Yoxlanmadı (`cannotListen` :899, mətn köməyi :872-876), texniki (:1284). Qismən və keçid yoxdur.
- **Kömək:** ipucu → hədəfləri 4→2 azalt (Köməklə) → mətni göstər (Yoxlanmadı).
- **Artıq var:** `AudioPanel` (parts.tsx:198), `SoundButton`/`SlowButton` (TaskScreens.tsx:116/128), `SceneSpots` (:518), `DrawnScene` (:583), `CountryMap` (:819), `ScenePlaceBoard`/`PersonDot`/`MenuBoard` (NewTaskScreens.tsx:286/22/230).
- **Yeni:** lövhələrdə hədəf azaltma (`fewerOptions` yalnız sadə siyahı üçündür, designLesson.ts:415-420). Dərhal məşq təkrarı (bu gün yalnız voice-da, :1323-1325). Ardıcıl bir neçə sətir (`speak` bir çağırışda bir sətir çalır).
- **Ziddiyyət:** "Mətnlə davam et" (kod :1379) / "Mətni göstər" (kataloq, maket). Maket J "adsız ofisiant, strangerF, səsi var" deyir, amma u5d3_c08 review sətri "It's on the table." strangerF səsində yoxdur (remoteAudioFiles.ts:394: friend, girl, narrator; xəritə yoxlamasında xətadır). Kimə? üçün kadr yoxdur, amma pilot d4_c05 onu işlədir → koddan əvvəl kadr lazımdır (AGENTS 8).

### R1 — Oxu və et (131 tapşırıq, 20.5%)
- **Məqsəd:** qısa mətni (mesaj, qeyd, forma, lövhə; 2–4 tam sətir) oxu və hərəkət et. Cavabdan əvvəl səs yoxdur.
- **Rejimlər:** Kimə? 50, Hara/hansı 42, Cavabsız qalan 26, Son vəziyyət 13. Pilot d4_c02, d4_c07.
- **Vəziyyətlər:** yalnız 1, 2, 5. "2 / 3 qeyd bərkidilib" → hamısı yerləşəndə Yoxla açılır. Səhvdə cavab yox, istiqamət verilir, sonra məşq.
- **Kömək:** ipucu → hədəfləri azalt → sözə toxunub mənası (`lookUp` → `peeked` → Köməklə: :1035, :686, :1393).
- **Artıq var:** `ChatThread` (TaskScreens.tsx:161), `TapText` (:67), `CountryMap` (:819; içindəki `Flag` :652 ölkə bayrağıdır, export olunmayıb), `OrderSheet` (NewTaskScreens.tsx:203), `GlossBody` (parts.tsx:143).
- **Yeni:** mətn kartı, vermə lövhəsi, bayraq sancaqları, mesaja toxunma hədəfi. ▶ və sürətsiz izah vərəqi (`GlossBody`-də `onPlay` və `rate` məcburidir). `GlossBody` ortaq elementdir (AGENTS 8): köhnə oxu tapşırıqlarında ▶ var, fərq bir qayda ilə həll olunmalıdır.
- **Qayda:** bu gün `audio`-lu seçim/drag/profil tapşırığı dinləmə sayılır (skills.ts:31-32). `check-screens` R1-də cavabdan əvvəlki səs sahəsini rədd etməlidir.
- **Ziddiyyət:** azaltma 4→2 (kataloq, mexanika §2.1) / 4→3 (R1 maketi, B kadrı).

### W1 — Yaz (155 tapşırıq, 24.2%)
- **Məqsəd:** çatda və ya formada 1–2 qısa cümlə yaz. Kafel yoxdur. autoCorrect/spellCheck artıq bağlıdır (parts.tsx:299).
- **Rejimlər:** Cavab yaz 75, Səsli mesaja yaz 19, İki mesaj 16, İlk mesaj 16, Şəkil altı 10, Forma 9, Qaralamanı düzəlt 9, Xəbər çatdır 1. Üstəlik yazılı əkizlər (T2): 206 sətir (175 dərsdə, 31 pool-da). Pilot d4_c06, d4_c09, u6d6_c06.
- **Vəziyyətlər:** düz, Köməklə, qismən (`partialOf`, designLesson.ts:221), "Bir hissə qaldı" (yalnız `write.parts` ilə), səhv, "Situasiyaya uyğun deyil" (maket G), sonra məşq "Yenidən yaz". Dəyişmədən göndərilən qaralama = səhv (`draft.kind`). Yoxlanmadı, texniki və keçid yoxdur.
- **Kömək:** ipucu → ilk söz → söz bankı (yalnız U1–U2) → nümunə.
- **Artıq var:** `ChatTimeline`, `ChatThread`, `Field` (parts.tsx:294), `FormSheet`, `gradeText` (designLesson.ts:245), `TwoTask` (designLessonTypes.ts:108).
- **Yeni:** yazı üçün söz bankı və nümunə (`helpSteps` `sample`-ı yalnız voice-a verir, designLesson.ts:428). Yazı üçün dərhal məşq. Səsli mesaj balonu. `draft` sahəsi + yoxlaması.
- **Tələ:** bu gün səsli hər write tapşırığı dinləmə sayılır (`listeningTask`, DesignLesson.tsx:321) → "Dinləmə" çipi, mətn köməyi = Yoxlanmadı. W1 səsli mesajı bundan çıxmalıdır.
- **Ziddiyyət:** Səsli mesaja yaz (pilot d4_c09), İki mesaj, Şəkil altı üçün kadr yoxdur → d4_c09 üçün koddan əvvəl kadr lazımdır (AGENTS 8).

## 4. Kod planı
**Memarlıq (TEXNIKI §0, §4.1):** eyni ID ilə override + bölmə üzrə `SCREENS_ON`. `ScreenHost` DesignLesson-a qoşulur. Bu adların heç biri hələ `src/` və `scripts/`-də yoxdur (grep).

**Sıra** (hər addımdan sonra `check-all` tam yaşıl, bayraqlar bağlı):
0. Kodsuz: TEXNIKI-ni yenilə (rollar, qərarlar, sətirlər). Xəritə yoxlamasının girişini repo-ya köçür, 158 səs xətasına bax (§5, bənd 6).
1. Davranışı dəyişməyən tiplər: `ScreenTask` (`DesignTask` birliyi designLessonTypes.ts:179, `TaskWithReview` :261), `MODE`, `isSpoken`, `idsOf`. `'screen'` tipi 5 siyahıya: designLesson.ts:84, skills.ts:38-39, src/data/rules.ts:73, scripts/check-skills.cjs:15, scripts/audit-tasks.cjs:15. `voicedLines`-a `screen` budağı. Qəbul: `src/data/taskWords.ts` və `audio/audio_manifest.json` bayt-bayt eyni qalır.
2. Override: boş fayllar, `SCREENS_ON = {}`, `withScreens`. `withScreens` köhnə kartdan `id`, `number`, `optional` (T4 B) və `hintAssists` (T10, Q16) daşıyır.
3. Yoxlamalar: mövcudlara `screen` budağı (o cümlədən `check-taught.cjs` `asks()` :35 və `scripts/lib/task-words.cjs` — zəiflətmək olmaz, AGENTS 10); yeni `check-screens`; `check-voice-identity` `screens/*.tsx` və tam yığım üçün. Hər yeni yoxlama qəsdən səhvlə sınanır.
4. ScreenHost qabığı, 4 qoşulma: gövdə (`body` :1004 → `taskView` :1021), footer-in nəticə paneli (:1264-1325), footer-in düymələri (:1327-1341; footer :1255-1342), Kömək vərəqi (:1344-1383). Hələ heç bir ekran görünmür.
5. Ekran-ekran: saf reducer (`src/utils/screens/<x>.ts`) + node yoxlaması → komponent → U1 D4 override (bayraq bağlı; pool d4_p1–p3 də, İP-11) → `SCREENS_ON[1]` → sahib telefonda yoxlayır. Kadrı olmayan rejimə əvvəl maket (AGENTS 8).
   **R1** (d4_c02, d4_c07) → **W1** (d4_c06, d4_c09) → **L1** (d4_c05) → **S1** (d4_c10, d4_c08, d4_c11; `answerSituation` adapterlə) → **S3** (d4_c12) → U6: **S2** (u6d2_c07) + u6d4_c08, u6d5_c08, u6d6_c06.

**Fayllar (plan):**
- Yeni: `src/data/screens/`, `src/config/screensPilot.ts`, `src/utils/screens/`, `src/components/design/screens/`, `scripts/check-screens.cjs`, `scripts/check-screen-map.cjs`, `scripts/check-dialogues.cjs`, `src/data/canon.ts` + `scripts/check-canon.cjs` (T3).
- Dəyişir: `DesignLesson.tsx` (4 qoşulma, `kindOf` :1531), `designLesson.ts` (:84, `lessonTaskIds` :109, `HELP_LEVEL` :387, `helpSteps` :422), `designLessonTypes.ts`, `skills.ts`, `src/data/rules.ts`, `src/data/reviewSession.ts:28`, `src/utils/mixedPractice.ts:35`, `src/utils/progressInsights.ts:37`, `scripts/check-taught.cjs`, `scripts/lib/task-words.cjs`, `voiceRole.ts` (`voicedLines` :54), `check-voice-identity.cjs`, `build-audio-manifest.cjs` (:111), `voice-identity-known.json` (yalnız silmək olar).
- Səs faylları (`voiceRole.ts`, `lessonAudio.ts`, `remoteAudio.ts`, DesignLesson-da `speak`/`sayN`/`onSay=` və cavab taymeri, `check-voice-identity.cjs`, `scripts/*audio*`, `voice-identity-known.json`) indi səs söhbətinindir (`docs/YOXLAMA_VE_ISLER.md:11-16`). Onlara V2 dəyişikliyi səs işi B bitəndən sonra və ya onunla razılaşaraq.

**Dəyişmir (sahibin qaydası):** xal, XP, təkrar intervalları, irəliləmə. Məcburilik ID üzrə qalır (T4 B). V2 nəticəni yalnız mövcud yolla yazır: `store` (:698), `settleUnverified` (:753), `evidence` (:684). Yeni paket yoxdur.

## 5. Risklər
1. **Səs kimliyi (ən böyük, AGENTS 22).** `speak` rol verilməyəndə `roleForText`-ə düşür (DesignLesson.tsx:509, :524). O yalnız `voicedLines`-dakı sətirləri tanıyır, tapmasa diktor verir (voiceRole.ts:54-85). `audioFor` başqa personajın səsini çalmır: diktora, sonra expo-speech-ə düşür (lessonAudio.ts:15-21). Nəticə: `voicedLines`-a düşməyən V2 sətri diktorla və ya TTS ilə çalınır.
2. **Qoruyucu V2-ni görmür.** `check-voice-identity` yalnız DesignLesson.tsx (:104) və TaskScreens.tsx (:147) mətnini oxuyur. `speak`-i dəyər kimi ötürmək qadağandır (`bareUses` :139-142). `voice-identity-known.json` açarları kart ID-sinə bağlıdır, override onu qırmızı edə bilər. S1 maketində 2 yanlış "mövcud səs": Tessanın "Me too!" (friend səsi yoxdur, audioFiles.ts:714) və "Excuse me! Water, please." (heç bir səsdə yoxdur).
3. **Sürüşmə (AGENTS 9).** Sığdırma dövrü :424-469. Yeni ekran ölçülən `body`-də render olmalı, şəkli `ArtReport`/`useArtLayout` (fit.ts:10-17) ilə bildirməli, `DenseFit`-ə (parts.tsx:72) tabe olmalıdır. Kod iki halda sürüşür: klaviatura açıq (istifadəçi qərarı, 25 Nov 2026, :278) və sığmayanda (`fitNow.scroll`), `canScroll` :479. Maketlər isə sürüşməsiz göstərir (S1·I "ekran sürüşmür", S2·I "360×640-a sığır", W1·K "Scroll yoxdur"). V2 başqa cür edərsə, köhnə ekranlarla fərq yaranır (AGENTS 8).
4. **Yalnız Expo Go.** Səs tanıyıcı yoxdur: `speech.available` yoxdursa `RecorderHold` işləyir (HoldToTalk.tsx:17-31). S1, S2, S3-ün qiymətli yolu telefonda yalnız yazaraq sınanır. `speechEngine.ts:7-11`-dəki `requireOptionalNativeModule` qalmalıdır.
5. **Məşq və vibrasiya.** `result.graded.status === 'wrong'` Error vibrasiyası verir (:791-797). Boz məşq (S2 hərəkəti, L1 10a) bu yoldan keçməməlidir (T11).
6. **Xəritə yoxlaması qırmızıdır.** `node docs/ekran-v2/is/map/check.cjs all` → 158 xəta (143 strangerF, 13 strangerM, 2 girl; 78 unikal sətir). Commit `9bba022`-də 0 xəta idi; sonra manifest səs commit-ləri ilə dəyişib. 49 xəta U1–U4-dədir (tətbiqin içindəki səs). Pilot tapşırıqlarında xəta yoxdur. Səs işi B (≈195 yeni səs; U1–4 üçün ≈144-ü tətbiqə, sahib icazəsi: `YOXLAMA_VE_ISLER.md:10, :18`, `ca3d6b6`) bir hissəsini bağlaya bilər (yoxlanmayıb). `check.cjs:4` mütləq yol `/home/user/Lingua-app`, `:10-11` isə `/tmp/...` faylları oxuyur → GitHub CI-da və Codex-də işləməz.
7. **Kart sahələri itə bilər.** `{...override, id, number}` `hintAssists`-i itirir (d4_c05, u6d4_c08) → Köməklə əvəzinə Müstəqil (:680, :686, :788). Tip `'screen'` olanda köhnə `voice` məcburi olur (designLesson.ts:111-112): U1 D4-də d4_c08, c10, c11, c12. `reviewable` yalnız `voice`-u gündəlik təkrardan çıxarır (src/data/reviewSession.ts:28): `screen` danışıq kartı təkrara danışıq kimi düşər, T2 (A) isə W1 əkizini istəyir.
8. **Köhnə sətir nömrələri.** TEXNIKI kodu `9d4aa13`-də oxuyub. Məs. "Bir daha baxaq" 1257 → :1264 və :1318; `answerSituation` 930 → :935; `evidence` 679 → :684. TaskScreens.tsx-də ~164-cü sətirdən (`ChatThread`-in içi) sonra hər şey +1 (məs. `FormSheet` 1320 → 1321).
9. **Bacarıq və səs.** `rawAudio` yalnız 5 tipdən oxunur (:319). `ScreenTask`-da `audio` olmasa, L1 `heard`, texniki hal və "Mətnlə davam et"-i itirir (:688-689, :873, :901, :1379).
10. **Test yoxdur.** jest qurulmayıb (`package.json`-da yoxdur). `screen-tests/*.screen.test.js` var, amma işə salınmır. 10 yoxlama skripti DesignLesson.tsx mətnini regex ilə oxuyur: refaktor onları qıra bilər.
11. **Çip yazısı (AGENTS 8).** `kindOf` (:1531-1542): Zəng, Dinləmə, Yazı, Situasiya, Danışıq, Seçim və s.; "Oxu" yoxdur. Maketlər: DANIŞ / DANIŞIQ / MİNİ DİALOQ / DİNLƏMƏ / OXU / YAZI. Bir sistem seçilməlidir.
12. **İki söhbət bir branch-da.** Səs işi (B) eyni branch-da gedir və səs fayllarını dəyişir (`voiceRole.ts`, `check-voice-identity.cjs`, `DesignLesson.tsx`-in səs hissəsi). V2 kodu ondan sonra başlamalı və ya fayl bölgüsünə əməl etməlidir (`YOXLAMA_VE_ISLER.md:7-17`).

## 6. Codex-ə suallar
Hər sualda bizim seçimimiz var. Razı deyilsənsə, alternativ yaz.

**Q1. ScreenHost harada qoşulur?** Bu gün naməlum tip footer-in default qoluna düşür (`empty` → `true`, :1329). Seçim: budaq yalnız gövdədə; header, fit, menyu DesignLesson-da qalır; ScreenHost footer üçün slot verir. Səbəb: fit dövrü (:424-469) və `src/app/audit.tsx` pulsuz gəlir. **Sual:** footer üçün render-prop slot, yoxsa ScreenHost-un DesignLesson-un `result` state-inə yazması? Hansında re-render və səhv riski azdır?

**Q2. Nəticə API-si.** `store` (:698-751) ~15 state-i closure ilə oxuyur, `task`-ı render closure-dan götürür (:711, :750). Seçim: sinxron `report(outcome)`, `outcome.id === taskRef.current.id` (:328) ilə qorunur, ikinci report `locked` (:295) ilə atılır. **Sual:** S3-də nəticə bağlanışdan sonra timer ilə yazılır. Köhnə closure riskini necə bağlayardın? 5 kontekst (dərs, `reviewing`, `reviewMode`, `carried`, imtahan/bacarıq yoxlaması) prop, yoxsa context?

**Q3. Mühərriklər.** Plan: TurnEngine + ActEngine (TEXNIKI §4.1). Meylimiz: hər ekranın öz kiçik reducer-i + ortaq istehsal qiymətləndiricisi (mexanika §3.0.6 sırası) və `board()` (`gradeSlots`). Skriptlər TS-i `ts.transpileModule` ilə yükləyir (check-taught.cjs:7-10), RN importu node-da qırılır. **Sual:** yan effektlər (səs, timer, haptics) reducer-dən `{state, effects[]}` kimi qayıtsın, yoxsa komponentdə `useEffect`?

**Q4. S1 və köhnə situasiya yolu.** Seçim: yeni S1 reducer-i; köhnə `voice+situation` kartı da adapterlə S1-dən keçir (bir implementasiya). Qiymət üçün sintetik `write`/`voice` obyekti qurub `gradeText`-i (designLesson.ts:245) dəyişmədən çağırırıq. **Sual:** bu uzunmüddətli borcdurmu? Yoxsa imzanı `{rule, variants}`-ə genişləndirmək (TEXNIKI §4.4) yaxşıdır?

**Q5. Yazaraq cavabın iki girişi.** T10: "Özünü dinlə"-dən sonra "Yazaraq yoxlat" = Köməklə. Mexanika §2.2: əvvəldən "Yazaraq cavab ver" pulsuzdur, kod da yazmağı kömək saymır (:931). **Sual:** `Outcome`-da bu iki giriş necə ayrılsın (sahə adı, bacarıq yazı/danışıq)?

**Q6. Kömək state-i.** Pillələr bu gün DesignLesson-dadır (:241-248, `helpSteps` designLesson.ts:422). Vərəq açıq olanda mikrofon dayanır (:1246). Seçim: vərəq host-da, pillə state-i mühərrikdə; `Outcome` `help` və `assisted` qaytarır, host `evidence()`-i (:684) doldurur. **Sual:** S3-ün növbə köməyi və L1-in lövhəni dəyişən "hədəfləri azalt"-ı üçün bu bölgü düzgündürmü?

**Q7. Səs API-si.** Seçim: yalnız tipli API — `playLine(line)` (rol `line.from`-dan) və `playNarrator(text)`. Sətirlər `voicedLines`-a `screen` budağı ilə girir. `voicedLines`-ı 6 yer oxuyur: `speak` (`roleForText` vasitəsilə, :524), build-audio-manifest.cjs:111, check-voice-identity :183, :214, check-situation-pilot.cjs:102, audit-tasks.cjs:14. check-voice-identity `screens/*.tsx`-də `speak(`, `Speech.`, `playAudioFile`, `audioFor`-u qadağan edir. **Sual:** branded tip (`PartnerLine` / `NarratorText`) dəyərmi, yoxsa skript kifayətdir? Ayrıca `screenLines`, yoxsa `voicedLines` budağı?

**Q8. Çal → yaz → çal.** `speak` hər dəfə `Speech.stop()` + `setAudioModeAsync` edir (:525). Recorder `allowsRecording`-i true/false edir (HoldToTalk.tsx:117, :94). Mikrofon açılanda yalnız `Speech.stop()` çağırılır (HoldToTalk.tsx:113), fayl pleyeri dayanmır. Reaksiya 350 ms timer-dir (:928, :967). `speak` çağırana "bitdi" demir (:509); daxili `done` yalnız `playing`/`heard` state-ini dəyişir (:528). Maket isə "panel reaksiyadan sonra açılır" deyir. Seçim: host-da kiçik audio növbəsi; mikrofon növbə boş olanda aktiv; kart dəyişəndə təmizlənir. **Sual:** expo-audio play↔record keçidində hansı tələlər var? "Bitdi" siqnalını necə əlavə edərdin?

**Q9. Sürükləmə.** Lövhələr `PanResponder` + `Animated` (`useNativeDriver: false`, NewTaskScreens.tsx:56-69) və toxun-toxun (:96) işlədir. RNGH və Reanimated qurulub (package.json:34-35), amma `src`-də `GestureDetector` yoxdur, `src/app/_layout.tsx`-də `GestureHandlerRootView` də yoxdur. Seçim: əsas yol toxun-toxun, sürükləmə köməkçi. **Sual:** zəif Android-də ScrollView içində JS-thread PanResponder kifayətdirmi? RNGH üçün root-da `GestureHandlerRootView` lazımdırmı (expo-router-un onu qoyub-qoymadığı yoxlanmayıb)?

**Q10. Klaviatura.** Bu gün klaviatura açılanda sürüşmə icazəlidir (:479), `KeyboardAvoidingView` Android-də `behavior={undefined}` (:1399). Seçim: host-da "klaviatura rejimi": situasiya 1 sətir, lent son balona enir, səhnə gizlənir. **Sual:** SDK 57 Android-də (edge-to-edge) `behavior={undefined}` pəncərəni kiçildirmi? `keyboardDidShow` gecikəndə ikiqat sıçrayışı necə önləyərdin?

**Q11. Performans.** Fit dövrü kartda bir neçə render edir (:424-477); komponentdə 68 `useState` və 23 `useEffect` çağırışı var. Seçim: mühərrik state-i host-da `useReducer` + `React.memo`, DesignLesson-a yalnız `report` gedir. **Sual:** `entering` animasiyaları (`FadeInDown`, ChatTimeline.tsx:40) fit ölçüsünü pozurmu? DAN-13 avtomatik söndürmə siqnalı: `expo-device` (`totalMemory`; paket artıq var, package.json:15), yoxsa kadr ölçümü (`useFrameCallback`, GlowLine.tsx:7)?

**Q12. Tiplər.** `ReviewOf<T>` paylanan şərti tipdir (designLessonTypes.ts:180), `TaskWithReview` `type` üzrə map edir (:261). Bir `'screen'` tipində L1 kartına S1 review-u tipdən keçər. Seçim: bir `'screen'` tipi + `screen` üçün xüsusi map (review eyni ekranda). **Sual:** bunu TS-də ən sadə necə bağlayardın?

**Q13. Köçürmə (640 + review + 159 pool).** Seçim: generator köhnə tapşırıqdan və xəritədən tipli skelet qurur, bir dəfə işləyir, nəticə commit olunur, insan qalanını doldurur. **Sual:** generator TS yaratsın, yoxsa JSON + loader? `variants` kopyalansın, yoxsa istinadla (`from: 'd4_c10'`)?

**Q14. İlk dilim.** Plan §11 üfüqidir (27–45 gün). Seçim: şaquli dilim — bir ekran tam (host + reducer + override + yoxlama + telefon), sonra qalanlar. **Sual:** ilk dilim R1 (səs riski ən az), W1.reply, yoxsa S1.reply olsun? Hansı host API-sinin risklərini daha tez üzə çıxarır?

**Q15. Bayraq və geri qaytarma.** `SCREENS_ON` modul sabitidir. Geri qaytarma = bayraq + `build-task-words` + `build-audio-manifest` + `check-all` + push. Store-lar AsyncStorage-dən əl ilə oxuyur və yazır (userStore.ts:63, :95). Seçim: yalnız compile-time bayraq. **Sual:** yalnız `__DEV__`-də runtime keçid təhlükəsiz edilə bilərmi (bu rejimdə yaddaş və plan yazılmasın)? `/audit`-ə "tam yığım" seçimi əlavə edək ki, V2 kartları bayraq bağlı ikən sığmağa görə yoxlansın (audit.tsx:11, :20)?

**Q16. T4 B bayrağı.** Seçim: `withScreens` köhnə tip `voice` idisə `optional: true` daşıyır, `lessonTaskIds` (designLesson.ts:109-114) onu oxuyur. **Sual:** bayrağın adı və yeri: kartda, yoxsa ayrıca ID siyahısında?

**Q17. Test.** jest yoxdur, `package.json` icazəsiz dəyişmir. Seçim: saf reducer-lər üçün node ssenariləri; hər maket kadrı bir ssenari (hərəkətlər → gözlənilən faza + `Outcome`). **Sual:** ScreenHost ↔ recorder bağlantısını jest-siz necə yoxlayardın? AsyncStorage store-larını node-da stub etmək dəyərmi?

## 7. Cavab forması
Cavabı bir Markdown blokunda qaytar:

```text
## Codex cavabı — 6 V2 ekranı
Q1: razıyam / razı deyiləm
- Səbəb: …
- Alternativ: … (yalnız razı deyilsənsə)
- İstinad: fayl:sətir
…
Q17: …

## Əlavə risklər (bizim görmədiyimiz)
1. … (fayl:sətir)

## Ən vacib 3 məsləhət
1. …
```
- Hər bənd 2–6 sətir. Kod nümunəsi lazımdırsa, 10 sətirə qədər.
- Sətir nömrələrini `f1e64d9` üzrə ver. Oxumadığın fayla istinad etmə. Bilmədiyini "(yoxlanmayıb)" yaz.
- T1–T11 və §2 qərarlarını yenidən açma. Kodla ziddiyyət görsən, yalnız "qərar X koda belə təsir edir: …" yaz.
- Kod yazma, branch açma, commit etmə.
