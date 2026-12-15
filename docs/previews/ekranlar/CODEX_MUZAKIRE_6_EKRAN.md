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

---

## Codex cavabı (15 dek)

> Sahib Codex-in cavabını 15 Dek 2026-da gətirdi. Mətn aşağıda olduğu kimi saxlanıb, dəyişdirilməyib. Codex statik yoxlamanı `f1e64d9` commit-i üzrə edib, sətir nömrələri o commit-ə aiddir.
>
> **Claude-un yoxlaması və görülən iş (15 Dek, kodla yoxlanıb, telefonda yox):**
> - **Risk 2 (`mapNumber === 7`):** xəta realdır və həmişə baş verirdi. 6 bölmənin hamısında 7-ci dərs tamamlanmırdı: yazılı/seçim cavabları qeyd olunmurdu (0/5, 0/5, 0/3, 0/3, 0/8, 0/9). Qayda indi yalnız köhnə paketin danışıq kartlarına aiddir, tipi store `packetFlow`-dan özü götürür. Yoxlama `check-progression`-dadır (commit c73a31e).
> - **Risk 3 (son kartda nəticənin itməsi):** React 19 ilə sınaqla təsdiqləndi. Əgər eyni toxunuşda əvvəl başqa bir state dəyişibsə (məs. `setHeld`), son cavab `recordsRef`-də olmur. `update()` indi ref-i sinxron yazır. Yoxlama `check-design-lesson`-dadır (commit cbebb95). Eyni növ risk `enqueue` → `next` (`queue.length`) üçün qalır: ssenari 25, düzəldilməyib.
> - **Risk 10 (check-all):** AGENTS 10 və BIRTALK-a qeyd yazıldı. Bu branch-da GitHub yoxlaması qırmızı idi, çünki `check-onboarding-flow`-un react-native maketində `ScrollView` yox idi. Bu kompüterdə isə o yoxlama “paket yoxdur” görünürdü. Maket düzəldildi.
> - **Risk 17:** EKR-3, EKR-4c və u6d2_c07 (“Milk?” qəbul olunmur, sahib 15 Dek) xəritəyə tətbiq olundu, saylar yenidən hesablandı.
> - **Risk 20:** `docs/ekran-v2/is/map/check.cjs` indi repo-dan işləyir. Nəticə: 307 xəta. Səs düzəlişi B-dən əvvəl 159 idi. Artım xəritədəki “mövcud səs” işarələrindən gəlir: strangerF/M sətirlərinin səsi dəyişib. Bu, səs söhbətinin işidir.
> - **Qəbul ssenariləri və V2 riskləri** ayrıca faylda: `docs/ekran-v2/V2_QEBUL_SSENARILERI.md`.

## Codex cavabı — 6 V2 ekranı

Repo: Mahammad1907/Lingua-app
Branch: claude/gifted-thompson-fr83ar
Yoxlanılan commit: f1e64d9f8719b8f03c8c245a9e25a101f2a95106

Kod, 6 HTML maketi, V2 sənədləri, CSV xəritələri və pilot məlumatları üzrə statik yoxlama apardım. T1–T11 və §2 qərarlarını qüvvədə saxlayıram. Kod yazılmayıb, branch açılmayıb, commit edilməyib. Telefonda və Expo Go-da icra yoxlanmayıb.

Ümumi qərar: memarlıq istiqamətini təsdiqləyirəm. Əsas risk ekranların çəkilməsində deyil, yeni ekranların köhnə qiymətləndirmə, təkrar, səs və irəliləmə sistemlərinə düzgün qoşulmasındadır.

══════════════════════════════════════
Q1–Q17 ÜZRƏ CAVABLAR
══════════════════════════════════════

Q1: Razıyam — ScreenHost + render-prop slot.

- Header, menyu, fit və dərs naviqasiyası DesignLesson-da qalsın. ScreenHost gövdə, footer, nəticə və kömək vəziyyətini eyni state-dən çıxarsın.
- ScreenHost-un DesignLesson-un köhnə result state-inə birbaşa yazmasını məsləhət görmürəm. Həmin state vibrasiya, panel, izah və başqa davranışları avtomatik işə salır.
- Render-prop özü re-render sayını azaltmır. Əsas üstünlük state-in bir sahibinin olmasıdır. Footer-i useEffect ilə valideyn state-inə qeydiyyatdan keçirməyin.
- İstinad: DesignLesson.tsx:425–453, 791–798, 1253–1259, 1327–1342, 1403–1419.

Q2: Qismən razıyam — id + locked kifayət deyil.

- Eyni ID əsas dərsdə, dərssonu təkrarda və başqa versiyada yenidən göstərilə bilər. Hər göstərilməyə ayrıca unikal instance token verin.
- report zamanı cari token, task ID, faza və nəticə kilidi sinxron yoxlanılsın. Kilid store çağırışından əvvəl qoyulsun.
- S3 bağlanışdan əvvəl yekun nəticəni sabitləsin. Timer köhnə store closure-unu saxlamasın. Cari host vasitəsilə nəticəni çatdırsın. Səs alınmasa da yekunlaşma yolu olsun.
- 5 kontekst üçün ayrıca boolean-lar əvəzinə bir tipli, dəyişməz session context obyekti prop kimi ötürülsün.
- İstinad: DesignLesson.tsx:295–306, 328–335, 580–587, 698–751, 965–967.

Q3: Razıyam — hər ekranın öz kiçik reducer-i olsun.

- S1, S2, S3, L1, R1, W1 üçün ayrıca saf keçid məntiqi daha təhlükəsizdir. Ortaq qiymətləndirici, board yoxlaması, kömək və media idarəetməsi paylaşılır.
- Reducer state və icra edilməli əmrləri təsvir edə bilər. Səs, timer və vibrasiyanı host-dakı useEffect və adapterlər icra etsin.
- Hər əmr unikal ID daşısın. Təkrar render, Strict Mode və gecikmiş callback eyni əmri ikinci dəfə icra etməsin.
- RN importları saf reducer və qiymətləndirici fayllarına daxil olmasın.
- İstinad: designLesson.ts:245–262, 283–289; check-taught.cjs:7–10; EKRAN_MEXANIKALARI_VE_REJIMLER.md:335–352.

Q4: Sintetik write/voice obyektləri ilə uzunmüddətli həllə razı deyiləm.

- gradeText faktiki olaraq rule və variants üzərində işləyir. partialOf və beIsTarget da həmin məlumatlardan istifadə edir.
- Ortaq grading giriş tipini minimum tələb olunan sahələrlə müəyyənləşdirin. Mövcud write və voice obyektləri bu tipə struktur olaraq uyğun qalsın.
- Köhnə situation adapteri saxlanılsın, ancaq bayraq bağlı olanda köhnə davranışın dəyişmədiyi ayrıca yoxlanılsın.
- joinSituation və isMissingPart daxilindəki type === 'voice' şərtləri də nəzərə alınmalıdır.
- İstinad: designLesson.ts:217–222, 245–262, 435–468; DesignLesson.tsx:935–967.

Q5: İki yazılı giriş ayrıca mənşə ilə saxlanılsın.

- Outcome daxilində input və inputOrigin ayrı olsun. Giriş növü spoken/written, mənşə isə direct, typedAlternative, afterSelfPlayback kimi fərqləndirilə bilər.
- Əvvəldən "Yazaraq cavab ver" → written, əlavə kömək yoxdur. Əvvəl istifadə olunmuş kömək qüvvədə qalır.
- "Özünü dinlə"dən sonra "Yazaraq yoxlat" → written + assisted. Əvvəlki yoxlanmamış səs ayrıca ikinci nəticə yaratmır.
- DAN-11 üzrə S3-də hər hansı qiymətli növbə yazılıdırsa, yekun bacarıq yazıdır. Bu qayda cari son növbədən hesablanmamalıdır.
- İstinad: DesignLesson.tsx:931–934, 961–962, 977–981, 1583–1587; ACIQ_SUALLAR_VE_QERARLAR.md:153–161, 250.

Q6: Razıyam — vərəq host-da, kömək vəziyyəti reducer-də.

- Vərəqin açıq/bağlı olması UI vəziyyətidir. Açılmış pillələr, hədəflərin azaldılması və nəticəyə təsir reducer-in vəziyyətidir.
- S3-də cari növbənin köməyi ilə bütün dialoq üzrə toplanmış kömək ayrı saxlanılsın. Yeni növbədə əvvəlki assisted silinməsin.
- L1/R1-də hədəf azaltma zamanı silinmiş seçimlər təmizlənsin. Görünməyən köhnə seçim yoxlamadan keçməsin.
- Outcome köməyin sübutunu gətirsin, host T10-a uyğun vahid qayda ilə evidence hazırlasın. Köhnə state-i set edib eyni anda oxumağa güvənməyin.
- İstinad: DesignLesson.tsx:680–690, 785–789, 1246, 1344–1353; designLesson.ts:420–429.

Q7: Razıyam — tipli səs API-si və vahid voicedLines giriş nöqtəsi.

- PartnerLine üçün məcburi, konkret rol və mətn sahələri kifayətdir. Sadə branded string öz-özünə yanlış personajı tutmayacaq. Branded tip yalnız həqiqi validator vasitəsilə yaradılırsa əlavə dəyər verir.
- screenLines ayrıca saf çıxarıcı ola bilər, lakin voicedLines daxilində çağırılsın. Manifest və bütün yoxlayıcılar eyni nəticəni oxusun.
- V2-də personaj replikası üçün mətnlə rol axtarışı edilməsin. Eyni "Thanks!" bir neçə personajda ola bilər. roleForText ilk uyğunluğu qaytarır.
- Tip + skript + tam yığım yoxlaması birlikdə tətbiq edilsin. Nümunələr açıq şəkildə narrator olsun.
- İstinad: voiceRole.ts:54–85; lessonAudio.ts:15–21; check-voice-identity.cjs:104, 139–147, 183, 214; build-audio-manifest.cjs:111.

Q8: Razıyam — vahid audio növbəsi vacibdir.

- Səs sistemi idle → playing → stopping → recording → stopping → idle keçidlərini idarə etsin. Eyni anda yalnız bir media əməliyyatı aktiv olsun.
- Mikrofon açılmazdan əvvəl TTS, fayl pleyeri, reaksiya timer-i və əvvəlki növbə ləğv edilsin. Audio mode dəyişiklikləri ardıcıl gözlənilsin.
- speak/playLine tamamlanma nəticəsi versin: finished, cancelled, failed, timeout. Yalnız finished dinləməni təsdiqləsin.
- Fayl üçün didJustFinish, TTS üçün onDone istifadə edilsin. onStopped, xəta, timeout və kart dəyişməsi də gözləyən əməliyyatı mütləq bağlasın.
- İstinad: DesignLesson.tsx:504–537, 967; HoldToTalk.tsx:90–128; lessonAudio.ts:24–53.

Q9: Razıyam — pilotda toxun-toxun əsas, sürükləmə əlavə imkan.

- Sadə lövhələrdə mövcud PanResponder ilə başlamaq məqsədəuyğundur. Zəif Android-də faktiki performans yoxlanmayıb.
- İndiki onStartShouldSetPanResponder dərhal true, terminationRequest isə false qaytarır. ScrollView aktiv olduqda toxunuşu özündə saxlayaraq sürüşməyə mane ola bilər.
- Sürükləmə üçün hərəkət həddi və ləğv davranışı müəyyənləşdirilsin. Sürüşmə aktivdirsə toxun-toxun yolu tam işləməlidir.
- RNGH-ə keçilsə, GestureHandlerRootView mövcudluğu faktiki runtime ağacında yoxlanılsın. Expo Router-un avtomatik təminatı bu versiyada yoxlanmayıb.
- İstinad: NewTaskScreens.tsx:55–71, 96–100; DesignLesson.tsx:479, 1403–1406; _layout.tsx:11–58; package.json:32–35.

Q10: Razıyam — ayrıca kompakt klaviatura rejimi.

- Android-də behavior={undefined} KeyboardAvoidingView tərəfindən resize təminatı vermir. Faktiki nəticə Android pəncərəsi, IME insets və Expo Go konfiqurasiyasından asılıdır. SDK 57 cihaz davranışı yoxlanmayıb.
- Kompakt rejim input focus hadisəsində əvvəlcədən hazırlansın. Faktiki boş sahə onLayout ilə ölçülsün. keyboardDidShow yalnız əlavə siqnal olsun.
- Sistem artıq hündürlüyü azaldıbsa, klaviatura hündürlüyünü yenidən çıxmayın. Mövcud 260 ms scrollToEnd ilə yeni avtomatik yerləşdirmə eyni vaxtda işləməsin.
- Situasiyanın əsas məqsədi, aktiv sahə və Göndər düyməsi həmişə görünməlidir. Sığmazsa audit xəta göstərsin, məzmun gizlədilməsin.
- İstinad: DesignLesson.tsx:278–289, 425, 479, 1399–1407; parts.tsx:294–299; app.json:13–20.

Q11: Razıyam — lokal reducer, ölçülmüş performans.

- FadeInDown-un opacity və transform hissəsi normal halda layout ölçüsünü dəyişmir. Yeni balonun DOM/RN ağacına əlavə olunması isə təbii hündürlüyü dəyişir. Faktiki cihaz ölçüsü yoxlanmayıb.
- Fit animasiya frame-lərinə bağlanmasın. Yeni mərhələ, balon və panel açıldıqda ölçü yenilənsin. Ölçmə zamanı dekorativ animasiyalar söndürülsün.
- DAN-13 üçün RAM ilkin ehtiyat siqnalı, real kadr gecikməsi əsas avtomatik siqnal olsun. Bir tək gecikən frame ilə cihazı zəif elan etməyin.
- Ayar üstünlük təşkil etsin. Avtomatik sadələşdirmə dekorasiyanı azaltsın, cavab və qiymətləndirməni dəyişməsin.
- İstinad: DesignLesson.tsx:425–479; ChatTimeline.tsx:40, 58; GlowLine.tsx:7, 39; package.json:15.

Q12: Razıyam — bir screen tipi + ekran üzrə xüsusi discriminated union.

- ScreenTask daxilində ikinci discriminant kimi screen istifadə edilsin. Hər ekranın rejimi həmin ekranın icazəli rejimləri ilə məhdudlaşsın.
- Review tipi hər ekran üçün ayrıca çıxarılsın. Əvvəl bütün screen birliyini götürüb sonra review əlavə etmək yanlış kombinasiyalara yol açır.
- T2 üzrə gündəlik W1 yazılı əkizi ayrıca dailyTwin sahəsi olsun. Eyni ekran review qaydasını bunun üçün zəiflətməyin.
- TS səviyyəsində yanlış kombinasiyalar üçün mənfi tip testləri və runtime məlumat yoxlaması əlavə edilsin.
- İstinad: designLessonTypes.ts:179–180, 260–261; designLesson.ts:98–103; ACIQ_SUALLAR_VE_QERARLAR.md:49–55, 309–311.

Q13: Razıyam — bir dəfə işləyən generator, nəticə tipli TS.

- Bu layihənin mövcud məzmunu TS-dir. Tipli TS nəticəsi refaktor, review və compile-time yoxlamaları üçün daha münasibdir. JSON xəritə generatorun girişidir.
- variants yalnız qiymətləndirmə məqsədi və cavab qaydası eynidirsə ortaq mənbədən götürülsün. Köhnə kartı runtime-da ID ilə axtaran gizli asılılıq yaratmayın.
- Yeni ekran fərqli cavab tələb edirsə, variants insan tərəfindən yenidən hazırlanmalıdır. Köhnə choice səhvlərini sərbəst cavaba avtomatik köçürməyin.
- Generator təkrar işlədiləndə əl ilə tamamlanmış məzmunu əzməsin. Yarımçıq skeletlər aktiv yığıma buraxılmasın.
- İstinad: designLessons.ts:18; errorKindTags.ts:1390–1405; TEXNIKI_TETBIQ_PLANI.md:79–100, 118–126.

Q14: Razıyam — ilk şaquli dilim R1 olsun.

- İlk kart d4_c02, sonra d4_c07. Bunlar söz izahı, hədəflər, toxunma, fit, Kömək, Yoxla, nəticə və dərhal məşq axınını səs riskindən ayrı yoxlayır.
- İkinci dilim W1.reply d4_c06 olsun. Klaviatura, sərbəst grading, partial və yazı panelini yoxlayacaq.
- Üçüncü dilimdə L1 və W1.voiceMsg ilə səs API-si təsdiqlənsin. Sonra S1, S3 və U6 S2.
- R1-dən əvvəl S1/S2/S3 üçün minimal Outcome və media müqaviləsi kağız üzərində müəyyənləşdirilsin ki, host yalnız lövhə tapşırığına uyğun qurulmasın.
- İstinad: PILOT_VE_TEST_PLANI.md:46–54; u1_d4.json:104–135, 475–503; TEXNIKI_TETBIQ_PLANI.md:536–559.

Q15: Razıyam — istehsalda compile-time bayraq, ayrıca DEV audit yığımı.

- Aktiv dərsin içində runtime keçidi etməyin. DEV keçidi ayrıca audit sessiyası yaratsın, ekran ağacını tam yenidən qursun və real yaddaşa çıxışı bağlasın.
- /audit üçün köhnə, aktiv pilot və tam V2 yığımı seçimi əlavə edilməsini dəstəkləyirəm. Main, review, pool və dailyTwin ayrıca yoxlanılsın.
- Hazırkı audit tam yan təsirsiz deyil. Söz yaddaşı və lüğət qeydiyyatında audit qoruyucusu görünmür. DEV rejimindən əvvəl bu bağlanmalıdır.
- Bayraq bağlandıqda tam köhnə flow və generated faylların əvvəlki nəticəyə qayıtması yoxlanılsın.
- İstinad: audit.tsx:18–23; DesignLesson.tsx:123–131, 181–198, 293, 561–569; userStore.ts:63, 95.

Q16: Razıyam — kart üzərində optional məlumatı.

- Ad olaraq progressOptional və ya optionalForProgress daha aydındır. Bu, mikrofonun mövcudluğu və ya ekranın danışıq bacarığı ilə qarışmır.
- withScreens bunu köhnə kartdan avtomatik çıxarsın. Override müəllifi əllə dəyişə bilməsin. Ayrıca paralel ID siyahısı zamanla köhnələcək.
- T4 B qərarı koda belə təsir edir: köhnə voice → W1 olsa da optional qalır. Köhnə choice → S2 olsa da required qalır.
- Hər dərsin köhnə və V2 required/optional ID dəstləri, o cümlədən two sahələri, tam eyni olmalıdır.
- İstinad: designLesson.ts:109–114; userStore.ts:114–128, 174–185; ACIQ_SUALLAR_VE_QERARLAR.md:80–86.

Q17: Razıyam — Jest qurmadan Node ssenariləri kifayət qədər güclü başlanğıcdır.

- Saf reducer testləri ilə yanaşı media və nəticə adapterləri üçün saxta recorder, player, timer və store istifadə edin. Hadisə sırasını testlə idarə edin.
- Sınaqlar: icazə rəddi, 0.4 saniyədən qısa yazı, ikiqat stop, gecikmiş URI, kart dəyişməsi, tətbiqin arxa plana keçməsi, timeout, Kömək açılması, ikinci report.
- AsyncStorage stub inteqrasiya testində dəyərlidir. Reducer testinə lazım deyil. Real persist/rehydrate və geri qaytarma ayrıca yoxlanılsın.
- Node sınaqları native mikrofonu təsdiqləmir. Expo Go-da real yazı, özünü dinləmə və media keçidi sahib tərəfindən ayrıca sınanmalıdır.
- İstinad: HoldToTalk.tsx:78–129; speechEngine.ts:7–11; userStore.ts:63, 95, 145–163; check-all.cjs:18–38.

══════════════════════════════════════
ƏLAVƏ RİSKLƏR — KODDA TAPDIĞIM
══════════════════════════════════════

1. ÇOX VACİB — two kartı bir ID kimi yazılarsa dərs tamamlana bilməz.

- lessonTaskIds two üçün kartın ID-sini deyil, fields[].id-ləri tələb edir. Mövcud store hər sahəni ayrıca yazır. Qlobal locked bunu təsadüfən dayandıra bilər.
- W1.two və W1.form üçün bir UI nəticəsi saxlanılsın, host köhnə sahə ID-ləri üzrə uyğun qeydləri bir əməliyyat daxilində yaysın.
- Retry zamanı əvvəl düzgün olan sahənin yenidən yazılmaması da qorunsun.
- İstinad: designLesson.ts:109–114; DesignLesson.tsx:574–578, 803–816, 1583–1587; reviewSession.ts:28–29, 45–52; task-words.cjs:15, 41.

2. ÇOX VACİB — mapNumber === 7 yazılı düzgün cavabı rədd edə bilər.

- userStore.recordTask daxilində requiredVoice yoxlaması tapşırığın həqiqi tipini yoxlamır. mapNumber(packet) === 7 və expected.includes(taskId) kifayətdir.
- Buna görə Dərs 7-nin tələb olunan yazılı kartında correct=true və input=written kombinasiyası geri qaytarıla bilər. Bu, V2-dən əvvəlki kodda da potensial problemdir.
- D7 üçün ayrıca regressiya testi lazımdır. Köhnə packet qaydasının DesignLesson-a tətbiq dairəsi dəqiqləşdirilsin. Xal qaydası dəyişdirilməsin.
- İstinad: userStore.ts:145–155; b1Course.ts:14–23; DesignLesson.tsx:684–689, 748; BUTUN_640_TAPSIRIQ_XERITESI.csv:63–64.

3. ÇOX VACİB — son kartda state yenilənməmiş dərs bitə bilər.

- update() recordsRef.current dəyərini setRecords updater-inin daxilində dəyişir. next() isə həmin hadisədə finishLesson() çağıra bilir.
- React yeniləməni gecikdirsə, son nəticə skillAnswers və digər yekun hesablamalara çatmaya bilər. Eyni risk enqueue → next ardıcıllığında var.
- Host yekunlaşdırılan qeydlərin sinxron aktual surətini saxlasın. Dərsin son kartında yanlış cavab və dərhal keçid mütləq sınansın.
- İstinad: DesignLesson.tsx:589–615, 636–650, 658–679, 970–975.

4. Yoxlanmadı iki fərqli mərhələdir.

- Səs yoxlanmadıqda görünən müvəqqəti panel ilə istifadəçinin yoxlanmadan davam etməsi fərqlidir.
- Birinci mərhələdə settleUnverified çağırılmasın. Öyrənən hələ yenidən danışa və ya yazaraq yoxlada bilər.
- S3-də də yoxlanmamış recorder hadisəsi dərhal bütün dialoqu yekunlaşdırmamalıdır.
- İstinad: DesignLesson.tsx:753–758, 918–921, 977–981, 1272–1273; EKRAN_MEXANIKALARI_VE_REJIMLER.md:493.

5. S2-də kilid yalnız nəticəni qorumalıdır.

- Danışıq nəticəsi yazıldıqdan sonra istifadəçi hələ hərəkət etməlidir. Ümumi locked bütün ekranı bağlayarsa ikinci mərhələ işləməyəcək.
- Ayrı anlayışlar lazımdır: nəticə artıq yazılıb, media məşğuldur, hərəkət yoxlanır, kartdan çıxmaq mümkündür.
- DAN-12 qərarı koda belə təsir edir: hərəkət səhvi yalnız yerli məşq qeydidir. store, useHelp, enqueue, streak, vibrasiya və XP yoluna daxil olmur.
- İstinad: DesignLesson.tsx:295, 698–751, 791–798; ACIQ_SUALLAR_VE_QERARLAR.md:251.

6. L1-də bir heard boolean çoxsəslı tapşırığa kifayət etmir.

- d4_c05-də üç ayrı adamın üç səs sətri var. İlk səs bitəndə heard=true olsa, qalan tələb olunan səsləri dinləmədən yoxlama açıla bilər.
- Dinlənməsi tələb olunan sətirlərin ID-ləri ayrıca izlənilsin. Reaksiya və nümunə səsi tələb olunan səs kimi sayılmasın.
- Bir sətirdə texniki xəta olarsa qalan səslərin uğuru həmin xətanı örtməsin.
- İstinad: u1_d4.json:104–135; DesignLesson.tsx:528, 688–689, 1330.

7. Mövcud səs watchdog-u gecikmiş uğuru tam bağlamır.

- failed() playing və soundError vəziyyətlərini dəyişir, amma request-i etibarsız etmir. Gecikmiş done() sonradan heard=true edə bilər.
- Timeout baş verdikdə həmin media əməliyyatı yekun bağlanmalı və gecikmiş callback-lər atılmalıdır.
- Fayl pleyerinin replace zamanı əvvəlki mənbənin gecikmiş didJustFinish hadisəsi yeni növbəyə aid sayılmamalıdır. Bu davranış cihazda yoxlanmayıb.
- İstinad: DesignLesson.tsx:511–515, 526–535; lessonAudio.ts:25–34, 39–53.

8. Recorder-in gecikmiş başlaması.

- Mikrofon icazəsi soruşularkən və ya prepareToRecordAsync işləyərkən Kömək açıla, tətbiq arxa plana keçə və kart dəyişə bilər.
- Mövcud stop(false) recorder hələ recording deyilsə dərhal çıxır. Sonra gözləyən start() davam edə bilər.
- Hər await-dən sonra əməliyyat token-i, suspended, mounted və AppState uyğunluğu yoxlanılsın. Ləğv edilmiş start sonda mikrofonu açmamalıdır.
- İstinad: HoldToTalk.tsx:90–97, 109–129.

9. DEV audit istifadəçinin real məlumatlarını dəyişə bilər.

- audit zamanı beginLesson və səs qorunur. Lakin fresh word qeydiyyatında register və addTaughtWords çağırışları audit şərti ilə bağlanmayıb.
- prefetchUnitAudio da audit üçün ayrıca yoxlanmalıdır. Tam V2 auditinin təsadüfən bütün bölmələrin səslərini yükləməsinə yol verilməsin.
- Auditdən əvvəl və sonra lüğət, söz yaddaşı, plan, bonus, review və progress snapshot-ları eyni olmalıdır.
- İstinad: DesignLesson.tsx:293, 498–501, 509–510, 561–569.

10. check-all exit code 0 həmişə tam yaşıl demək deyil.

- Mövcud check-all paket tapılmayan yoxlamaları ayrıca pkg siyahısına daxil edir.
- Son process.exit yalnız rows.fail.length əsasında qərar verir. Paket çatışmayan yoxlama olduğu halda exit code 0 mümkündür.
- AGENTS 10 üçün qəbul meyarı yalnız exit code deyil: 0 səhv və 0 paket çatışmazlığı. V2 yoxlamalarının həqiqətən icra olunduğu göstərilsin.
- İstinad: check-all.cjs:23–38; AGENTS.md:58.

11. Gündəlik təkrar və dərssonu təkrar eyni review deyil.

- reviewTask dərssonu alternativi qurur və köhnə type-ı məcbur saxlayır. Gündəlik təkrar da hazırda bu funksiyanı çağırır.
- T2 qərarı koda belə təsir edir: gündəlik təkrarda danışıq kartı W1 əkizinə çevrilir. Dərssonu təkrarda həmin ekranın TEX-3 review-u işləyir.
- 206 yazılı əkiz ayrıca yoxlanmalıdır: CSV-də 175 review yazılı əkiz və 31 pool yazılı əkiz var. Bunlar əlavə əsas tapşırıqlar sayılmır.
- İstinad: designLesson.ts:98–103; reviewSession.ts:37–52, 67–75, 136–137; POOL_VE_REVIEW_XERITESI.csv:241–242, 848–849.

12. reviewTask spread köhnə məzmunu yeni versiyaya daşıya bilər.

- Hazırda review kartı əsas kartın üstünə spread edilir. Review-da buraxılmış optional sahə əsas kartdan qala bilər.
- V2-də partner, secrets, audio, reaction, draft, şəkil, branches və cavab məlumatı təsadüfən əsas versiyadan gəlməsin.
- Yalnız açıq şəkildə irsi sahələr daşınsın. Xüsusilə S2 sirri və S3 dialoq budaqları ayrıca yoxlanmalıdır.
- İstinad: designLesson.ts:98–103; ACIQ_SUALLAR_VE_QERARLAR.md:310–311.

13. İmtahan və bacarıq yoxlamasında yazılı alternativ.

- skillAnswers written məlumatını bütün sahələr üzrə yoxlayır. Bacarıq yoxlamasının ayrıca yolu isə all[i.taskId]?.written oxuyur.
- DAN-11 qərarı koda belə təsir edir: S3-də yazılı növbə barədə məlumat yekun task ID-si üzrə də mövcud olmalıdır.
- Qismən cavab imtahanda və skillCheck-də yenidən aktivləşməsin. Mövcud qiymətləndirmə qaydası qorunsun.
- İstinad: DesignLesson.tsx:600–615, 778–781, 1581–1587.

14. S1-in "Bir hissə qaldı" vəziyyətində səhv vibrasiya riski.

- Mövcud yol graded.status=wrong və kind=missing saxlayaraq xüsusi panel göstərir. Ümumi vibrasiya effekti isə wrong statusunu oxuyur.
- V2-də held ayrıca faza olmalıdır. Hələ tamamlanmamış cavab üçün Error vibrasiyası və səhv səsi verilməsin.
- Eyni qayda S3-ün birinci neytral təkrarına və L1-in 10a panelinə tətbiq edilsin.
- İstinad: DesignLesson.tsx:791–798, 951–955; designLesson.ts:452–468.

15. Hədəfləri azaltma alqoritmi çoxsaylı düzgün hədəflərdə cavabı poza bilər.

- 4→2 qaydası yalnız bir düzgün hədəfi olan vəziyyətdə birbaşa işləyir.
- R1 maketində üç qeydi dörd bayrağa yerləşdirmək tələb olunur. İki bayraq saxlanılarsa tapşırıq mümkünsüz ola bilər.
- Hər aktiv addımın bütün mümkün düzgün həlləri qorunsun. Çoxhədəfli lövhədə yalnız artıq yanlış hədəflər silinsin. Təhlükəsiz azaltma mümkün deyilsə həmin pillə göstərilməsin.
- İstinad: R1.html:142; EKRAN_MEXANIKALARI_VE_REJIMLER.md:128–135; designLesson.ts:415–420.

16. S2-nin sirr toxumu boş və ya dəyişən ola bilər.

- attempt ilk render-də boş sətirdir, beginLesson sonra useEffect daxilində işləyir. Review və audit bu yoldan keçmir.
- Sirr komponent render-i zamanı təsadüfi yenidən seçilməsin. Həmin kartın göstərilməsi üçün bir dəfə sabitləşdirilsin.
- Audit üçün deterministik toxum, gündəlik təkrar üçün mövcud gün qaydası istifadə edilsin. Adlı personajın kanonu həmişə üstün olsun.
- İstinad: DesignLesson.tsx:206, 498–502; userStore.ts:114–128; EKRAN_MEXANIKALARI_VE_REJIMLER.md:502–506.

17. Xəritədə qəbul olunmuş qərarlara uyğunlaşdırılmamış məlumatlar qalır.

- EKR-3 qərarı koda belə təsir edir: S3 üçün iki qiymətli növbə tələb olunur. Xəritədə u5d8_c06 və u6d8_c07 üç növbəli təsvirlə qalır. u3d2b_c13 də 2–3 növbə yazır.
- EKR-4c üzrə u5d7_c07 → S1.ozun qərarı qəbul edilib, CSV-də hələ W1.sesli göstərilir.
- Generator mövcud CSV-ni dəyişmədən həqiqət mənbəyi qəbul etməsin. Əvvəl qəbul edilmiş qərarlar xəritəyə tətbiq olunub saylar yenidən hesablansın.
- İstinad: BUTUN_640_TAPSIRIQ_XERITESI.csv:249, 294, 533, 541, 620; ACIQ_SUALLAR_VE_QERARLAR.md:220–223.

18. check-screens təkcə aktiv pilotu yoxlasa gələcək xətalar gizlənəcək.

- Bayraqlar bağlı, yalnız pilot açıq və bütün mövcud override-lar açıq olmaqla ayrı yoxlama yığımları lazımdır.
- Yalnız tip siyahılarına screen əlavə etmək kifayət deyil. check-help hazırda options üçün choice, sample üçün voice tələb edir.
- Hər yeni qayda qəsdən pozulmuş bir məlumat nümunəsi ilə sınanmalıdır. Mənfi test həqiqətən qırmızı olmalıdır.
- İstinad: check-help.cjs:32–42; check-skills.cjs:15, 66; check-taught.cjs:35, 72; audit-tasks.cjs:14–15.

19. Söz yaddaşı və səhv kateqoriyaları itə bilər.

- withScreens, withKindTags-dən sonra işləyirsə yeni variants əvvəlki variantlara əlavə edilmiş kind məlumatını avtomatik almır.
- TASK_WORDS əsas versiya, review və two sahələri üzrə ayrıca açarlardan istifadə edir. Yeni dailyTwin üçün düzgün göstərilən məzmunun söz siyahısı seçilməlidir.
- Səs çıxarıcısını söz çıxarıcısı kimi istifadə etmək kifayət deyil. Ekranda görünən, lakin heç vaxt səslənməyən R1 mətnləri də sayılmalıdır.
- İstinad: designLessons.ts:18; errorKindTags.ts:1395–1405; task-words.cjs:15, 38–43; DesignLesson.tsx:721–732.

20. Səs xəritəsinin yoxlanması hazırda portativ deyil.

- check.cjs repo üçün mütləq /home/user/Lingua-app yolu və /tmp daxilində iki lokal JSON oxuyur. Təmiz checkout-da həmin girişlər olmaya bilər.
- Girişlər repo məlumatlarından deterministik hazırlanmalıdır. Səs işi B bitəndən sonra yeni manifestlə yoxlama təkrar edilməlidir.
- Brifdə göstərilən 158 xəta sayını bu icmalda müstəqil icra ilə təsdiqləməmişəm. Səbəbi araşdırmadan whitelist genişləndirilməsin.
- İstinad: docs/ekran-v2/is/map/check.cjs:4–14, 71–76; YOXLAMA_VE_ISLER.md:7–18.

══════════════════════════════════════
MAKET VƏ KOD ZİDDİYYƏTLƏRİNƏ RƏY
══════════════════════════════════════

S1 — Danış

- G kadrında qiymətləndirilən səhv başlığı "Bir daha baxaq" olsun. "Vəziyyətə diqqət" izah mətnində istifadə edilə bilər.
- Yoxlanmadı panelində "Yoxlanmadı ilə davam et" daha aydındır. Bütün danışıq ekranlarında eyni yazı işlədilsin.
- C2 "Belə eşitdik" T1-dən sonrakı mərhələyə saxlanılsın.
- Özün haqqında və Şəkildən de rejimlərinə aktivləşmədən əvvəl ayrıca kadr hazırlansın.
- İstinad: S1.html:112; DesignLesson.tsx:1273, 1318.

S2 — Soruş və et

- u6d2_c07 üçün "Milk?" tam sual hədəfini ödəmir. Mexanika §3.2-yə uyğun kind=question və "Tam sual qur" daha düzgündür. CSV-dəki qəbul siyahısı uyğunlaşdırılsın.
- "Do you like milk?" kömək nümunəsi narrator olmalıdır. Mövcud boy/girl fayllarını nümunə üçün işlətməyin.
- DAN-12 üzrə "Nəticə dəyişmir" yazılması doğrudur. "Heç nə yazılmır" əvəzinə "Qiymətə təsir etmir" daha dəqiqdir.
- Soruş və seç əsas rejimi üçün kadr əlavə edilsin.
- İstinad: BUTUN_640_TAPSIRIQ_XERITESI.csv:572; remoteAudioFiles.ts:115; EKRAN_MEXANIKALARI_VE_REJIMLER.md:490–498.

S3 — Mini dialoq

- Mənim tövsiyəm tərəf-müqabilin balon mətnlərini dialoq bitəndə açmaqdır. Bu, növbəti cavabı əvvəlki transkriptdən götürmə ehtimalını azaldır.
- Öyrənənin öz yazdığı mətn görünə bilər. DAN-6 üzrə üçüncü təmirdən sonra mətnin açılması ayrıca istisnadır.
- T10 son qərardır. Mexanika §3.3-dəki əvvəlki birləşdirmə məntiqi uyğunlaşdırılmalıdır. Sahibin dəqiqləşdirəcəyi hissəni yenidən açmıram.
- Sən başlat üçün kadr əlavə edilsin. Ehtiyat Düzəliş növbəsi aktiv pilot rejimi kimi sayılmasın.
- İstinad: S3.html:90; u1_d4.json:577; PILOT_VE_TEST_PLANI.md:174–179; ACIQ_SUALLAR_VE_QERARLAR.md:157, 245.

L1 — Dinlə və et

- Düymə "Mətni göstər" olsun. T10-a görə nəticəsi Yoxlanmadıdır. İstifadəçiyə düyməni basmazdan əvvəl bu təsir qısa göstərilsin.
- Boz panel T11-ə uyğun "Doğru yer buradır" və "Bu, məşqdir. Nəticən dəyişmir." olaraq qalsın.
- d4_c05 üçün Kimə? kadrı koddan əvvəl vacibdir. Üç səs düyməsi, seçilmiş adam, fincanın yerləşməsi və məşq vəziyyəti göstərilsin.
- J kadrında strangerF səsinin mövcudluğu hazırkı faylla təsdiqlənmir.
- İstinad: L1.html:120; u1_d4.json:104–135; remoteAudioFiles.ts:394; ACIQ_SUALLAR_VE_QERARLAR.md:153, 168.

R1 — Oxu və et

- 4→2 və 4→3 arasında fərq düzgün hədəflərin sayından asılı olmalıdır. Üç düzgün istiqamət tələb olunursa 4→3 məntiqlidir.
- GlossBody üçün ortaq audioAvailable və ya audioPolicy qaydası müəyyənləşdirilsin. R1-də qiymətli cavabdan əvvəl ▶ və sürət görünməsin.
- R1 çipi "Oxu" olsun. Mətnin üzərinə toxunaraq məna açmaqla mesajı cavab kimi seçmək eyni toxunuşda iki əməliyyat yaratmasın.
- İstinad: R1.html:142; parts.tsx:143–148; TaskScreens.tsx:67, 161; DesignLesson.tsx:1035, 1390–1393.

W1 — Yaz

- Səsli mesaj audio mənbəyidir, bacarıq yazıdır. Çip, Kömək, evidence və nəticə hesablaması ekranın bacarığından çıxarılsın.
- W1.voiceMsg-də səs açılmasa mövcud texniki siyasətə uyğun ayrıca fallback müəyyənləşdirilsin. L1-in avtomatik Yoxlanmadı yolu buraya daşınmasın.
- d4_c09 üçün koddan əvvəl Səsli mesaja yaz kadrı hazırlansın. İki mesaj və Şəkil altı da öz aktivləşmə mərhələsindən əvvəl maketləşdirilsin.
- W1.draft üçün dəyişmədən göndərmə, yalnız boşluq dəyişmə, real düzəliş və düzgün alternativ ayrıca sınansın.
- İstinad: W1.html:149; u1_d4.json:475–503; DesignLesson.tsx:319–321, 871–878; skills.ts:24–34.

══════════════════════════════════════
ORTAQ ÇİP VƏ PANEL SİSTEMİ
══════════════════════════════════════

Mənim təklifim çipdə bacarığın göstərilməsidir. Mexanikanın adı ayrıca başlıqda qalır.

S1 — Danışıq
S2 — Danışıq
S3 — Danışıq
L1 — Dinləmə
R1 — Oxu
W1 — Yazı

Zəng, video, mesaj və Mini dialoq görünüş və ya mexanika məlumatıdır.

Danışıq ekranında yazılı alternativ seçildikdə "Yazı kimi qeyd olunacaq" məlumatı ayrıca göstərilsin.

Bu bölgü skillOf, ekran çipi və analitika arasında ziddiyyəti azaldır.

İstinad: DesignLesson.tsx:1531–1541; skills.ts:24–34; AGENTS.md:56.

Nəticə panelləri:

Düz — yaşıl, Əla!
Köməklə — mövcud Köməklə paneli.
Qismən — Fikrin aydındır!
Natamam — Bir hissə qaldı!
Qiymətləndirilən səhv — qırmızı, Bir daha baxaq.
Situasiyaya uyğun olmayan cavab — qırmızı, Bir daha baxaq + səbəb.
Yoxlanmadı — neytral, Yoxlanmadı.
Texniki problem — neytral, texniki izah.
S2 hərəkət səhvi — boz, Bir də dinlə.
L1 məşq səhvi — boz, Doğru yer buradır.

Boz məşq panelləri ümumi wrong nəticəsindən keçməsin.

İstinad: LessonSheets.tsx:37–50, 67; DesignLesson.tsx:791–798, 1264, 1318; ACIQ_SUALLAR_VE_QERARLAR.md:165–168.

══════════════════════════════════════
TƏKLİF ETDİYİM TEXNİKİ İŞ SIRASI
══════════════════════════════════════

0. Sənədləri aktual qərarlarla uyğunlaşdır.

- AGENTS 4 və TEXNIKI §12 rol fərqini düzəlt.
- T4, T10, T11, DAN-11, DAN-12, EKR-3, EKR-4c və TEX-3 qərarlarını xəritəyə tətbiq et.
- Xəritə yoxlayıcısını portativ et.
- Səs işi B-nin fayl sərhədinə əməl et.
- İstinad: AGENTS.md:52; TEXNIKI_TETBIQ_PLANI.md:573; YOXLAMA_VE_ISLER.md:7–18.

1. Dəyişməz davranışların testlərini hazırla.

- Hər dərs üçün required/optional ID dəstləri.
- two sahə ID-ləri.
- Köhnə səs manifesti və TASK_WORDS.
- Mövcud XP, bonus, retry və mərhələ nəticələri.
- Audit zamanı real store yazılarının olmaması.

2. ScreenTask, MODE, idsOf, isSpoken və bacarıq siyasəti.

- isSpoken yalnız danışıq mexanikasını bildirsin.
- progressOptional məcburiliyi bildirsin.
- skillOf qiymətləndirilən bacarığı bildirsin.
- Audio mövcudluğu ayrıca xüsusiyyət olsun.
- Bu anlayışları bir boolean ilə idarə etməyin.

3. Override və review mexanizmi.

- withScreens.
- SCREENS_ON.
- Eyni ekran review-u.
- W1 gündəlik yazılı əkizi.
- Köhnə ID, number, progressOptional, hintAssists və sahə ID-lərinin qorunması.
- Bayraqlar bağlı olanda köhnə yığımın dəyişməməsi.

4. ScreenHost və nəticə adapteri.

- Ekran instansiyasının token-i.
- Nəticənin bir dəfə qeyd olunması.
- Footer və Kömək slotları.
- Media adapteri.
- Müxtəlif sessiya kontekstləri.
- Əvvəlcə saxta hadisələrlə Node sınaqları.

5. R1 — d4_c02 və d4_c07.

6. W1 — d4_c06.

7. L1 — d4_c05 və W1.voiceMsg — d4_c09.

8. S1 — d4_c10, d4_c08, d4_c11.

9. S3 — d4_c12.

10. U1 D4 tam pilotu və d4_p1–p3 pool.

- d4_p2 qaralama rejimidir. EKR-9-a görə U1-də yalnız təkrar kontekstində işləməlidir.
- İstinad: POOL_VE_REVIEW_XERITESI.csv:13–15.

11. U6 pilotları.

- u6d2_c07 — S2.
- u6d4_c08 — S1.
- u6d5_c08 — L1.
- u6d6_c06 — W1.draft.

12. Tam audit və bölmə-bölmə aktivləşdirmə.

- Main.
- Review.
- DailyTwin.
- Pool.
- Carried.
- Mixed.
- İmtahan.
- Bacarıq yoxlaması.
- Bayraq bağlı və açıq vəziyyət.
- 360×640 real telefon sınağı.

══════════════════════════════════════
PİLOT ÜÇÜN MƏCBURİ QƏBUL SSENARİLƏRİ
══════════════════════════════════════

01. Düz cavab iki dəfə sürətlə göndərilir → bir nəticə.
02. Səhv cavab iki dəfə sürətlə göndərilir → bir səhv, bir müvafiq cərimə.
03. S2 sualı düz, hərəkəti səhv → bir düzgün nəticə, sıfır əlavə cərimə.
04. S2 hərəkət səhvindən sonra Mətni göstər → əvvəlki danışıq nəticəsi dəyişmir.
05. L1 ilk səhv → qiymətli səhv, ikinci səhv → boz məşq.
06. L1 üç səs tələb edir → yalnız birinin dinlənməsi ilə Yoxla açılmır.
07. L1 mətn köməyi → Yoxlanmadı.
08. L1 texniki nasazlıq → kredit və cərimə yoxdur.
09. R1 cavabdan əvvəl söz izahı → səs yoxdur.
10. R1 azaltma → həll həmişə mümkündür.
11. W1.voiceMsg → Yazı bacarığı.
12. W1.two → bütün köhnə field ID-ləri qorunur.
13. W1.draft dəyişmədən göndərilir → səhv.
14. S1 bir hissə deyilir → nəticə yazılmır, səhv vibrasiyası yoxdur.
15. S1 çatışmayan hissə tamamlanır → bir nəticə.
16. S1 əvvəldən yazılır → müstəqil yazı.
17. Özünü dinlə → Yazaraq yoxlat → Köməklə yazı.
18. S3 bir növbə yazılıdır → yekun yazı.
19. S3 birinci səhv, sonra düzgün təkrar → T10 üzrə Köməklə.
20. S3 bağlanış səsi açılmır → ekran ilişmir, nəticə itmir.
21. Kart dəyişəndən sonra köhnə recorder callback-i gəlir → rədd edilir.
22. Eyni ID dərssonu təkrarda görünür → əvvəlki timer yeni karta təsir etmir.
23. Mikrofon icazəsi zamanı Kömək açılır → sonradan mikrofon özbaşına başlamır.
24. Audio timeout-dan sonra gecikmiş done gəlir → eşidilmiş sayılmır.
25. Dərsin son kartı səhvdir → retry növbəsi itmir.
26. Dərsin son kartı yazılıdır → düzgün bacarıq halqasına düşür.
27. D7 tələb olunan yazılı kart → həqiqətən tamamlanır.
28. DEV audit → heç bir real istifadəçi məlumatı dəyişmir.
29. Kredit, XP və bonus üzrə köhnə və yeni yığım eyni girişdə eyni nəticə verir.
30. Pilot söndürülür → köhnə ekranlar və irəliləmə problemsiz qayıdır.

══════════════════════════════════════
ƏN VACİB 3 MƏSLƏHƏT
══════════════════════════════════════

1. Əvvəl nəticə müqaviləsini sabitləşdirin.

ScreenHost-un ən vacib işi ekran göstərməklə yanaşı, hansı nəticənin nə vaxt, hansı ID və hansı bacarıq üçün yazılacağını səhvsiz idarə etməkdir. progressOptional, field ID-ləri, inputOrigin və təkrar kontekstləri ilk gündən həll olunmalıdır.

2. Səs, mikrofon və timer üçün bir idarəetmə nöqtəsi yaradın.

Hər ekran özü ayrıca audio mode, fayl pleyeri və timer idarə etsə, S2 və S3-də gecikmiş reaksiya, üst-üstə düşən səslər və yanlış nəticələr yaranacaq. Media əməliyyatlarının aydın başlanğıcı, tamamlanması və ləğvi olsun.

3. R1-dən başlayaraq bir ekranı bütün sistem üzrə tam işlədin.

İlk ekranın yalnız vizual hissəsini hazırlayıb qalan beşinə keçməyin. R1 gövdə, footer, Kömək, fit, nəticə, retry, review, audit, geri qaytarma və telefon sınağından keçsin. Sonra eyni memarlıq W1, L1, S1, S3 və S2 ilə genişləndirilsin.

══════════════════════════════════════
YEKUN QƏRAR
══════════════════════════════════════

6 ekranlıq V2 arxitekturasını təsdiqləyirəm.

Ayrıca 7-ci ekran təklif etmirəm. Mövcud 6 ekranın rejimlər vasitəsilə genişlənməsi bu mərhələdə düzgün seçimdir.

ScreenHost, ekran üzrə kiçik reducer-lər, ortaq qiymətləndirici, tipli səs API-si, 1:1 override, compile-time bayraqlar və şaquli pilot istiqaməti uyğundur.

Ən əvvəl həll edilməli məsələlər:

- two sahə ID-lərinin qorunması.
- mapNumber === 7 yazılı cavab riski.
- Nəticənin iki dəfə və ya köhnə callback ilə yazılmaması.
- Gündəlik W1 əkizi ilə eyni ekran review-un ayrılması.
- Audit rejiminin real yaddaşa yazmaması.
- Səs işi ilə V2 işinin koordinasiyası.
- Qəbul edilmiş qərarların xəritə və maketlərə tam tətbiqi.

Bunlar həll edildikdən sonra ilkin pilot koduna mərhələli başlamağı dəstəkləyirəm.

Bu rəy f1e64d9 commit-inin statik yoxlamasına əsaslanır. V2 hələ yazılmadığı üçün faktiki performans, native audio keçidləri, Android klaviatura davranışı, sığdırma nəticələri və check-all icrası yoxlanmayıb.
