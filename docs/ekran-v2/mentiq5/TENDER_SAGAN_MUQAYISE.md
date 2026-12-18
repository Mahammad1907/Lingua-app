# 9c9661c və 6505bb8 — əsas budaqla (0b2f87a9) müqayisə

Ümumi: hər iki commit eyni zəncirdədir (557b668a → 9c9661c → 6505bb8). Əsas budaq eyni gün ayrıca e75f40c9 ("Fix A1 introduction grading…") və 42eaf7aa commit-ləri ilə öz yazı-tolerantlığı versiyasını alıb. `src/utils/spelling.ts` hər üç budaqda bayt-bayt eynidir. Heç nə dəyişdirilməyib, yalnız oxunub.

## 9c9661c — "Fix semantic answer validation and safe spelling tolerance"

| hunk / fayl | vəziyyət | qısa izah (əsas budaqda) |
|---|---|---|
| spelling.ts (yeni: normalizeApostrophes, oneLetterDifference, isSafeEnglishTypo) | ARTIQ VAR | Fayl eynidir (src/utils/spelling.ts:1-25). |
| answerCheck.ts — allowedTypos (yalnız 1 hərf, ≥4 hərf) | ARTIQ VAR | answerCheck.ts:62, eyni qayda. |
| answerCheck.ts — EN sözləri isSafeEnglishTypo ilə | ARTIQ VAR (bir az fərqli) | answerCheck.ts:76. Əsasda EN üçün isWordInDatabase yoxlaması atlanır, birbaşa isSafeEnglishTypo; nəticə praktiki eynidir (confusables siyahısı real sözləri onsuz da bloklayır). |
| answerCheck.ts — AZ sözləri: oneLetterDifference, düzgün söz ≥4, istifadəçi ≥3 | ARTIQ VAR (ekvivalent) | answerCheck.ts:78-86: levenshtein ≤1, max(uzunluq) ≥4. Fərq: əsasda 3 hərfli düzgün cavaba 4 hərfli yazı (məs. "ana"→"anaa") qəbul olunur, 9c-də yox. |
| answerCheck.ts — acceptedAnswers hər biri söz-söz yoxlanır, "sağol/sağ ol" yeganə boşluq istisnası | ARTIQ VAR | answerCheck.ts:92-107, eyni məntiq. |
| answerCheck.ts — cleanAnswer: AZ üçün toLocaleLowerCase('az') | YOXDUR | answerCheck.ts:20-28 adi toLowerCase istifadə edir. "İ".toLowerCase() = "i̇" (i + birləşən nöqtə), NFKC onu silmir (node ilə yoxlandı). "İran", "İngiltərə" kimi data cavabları "i̇ran" olur; istifadəçinin "iran"ı yalnız 1 hərflik yazı səhvi kimi keçir, ikinci səhvdə və ya söz bazasında olan sözdə rədd edilir. |
| answerCheck.ts — cleanAnswer: EN üçün normalizeSpeech (i'm→i am, name's→name is) | YOXDUR (az əhəmiyyətli) | Əsasda kontraksiyalar açılmır, amma apostrof tam silinir (answerCheck.ts:25: `[.!?,;:'"]`): "dont" = "don't". 9c apostrofu saxlayırdı. Fərqli siyasətdir, düzəliş sayılmır. |
| sessionAnswer.ts — isSessionAnswerCorrect: hər sözə 1 təhlükəsiz hərf səhvi (əvvəl bütün cavaba 1) | ARTIQ VAR | sessionAnswer.ts:4-21, eyni; yalnız lazımsız `[‘’]` replace əlavə qalıb. |
| sessionAnswer.ts — checkExerciseAnswer + Exercise.answerRule | YOXDUR / KÖHNƏLİB | Əsasda yoxdur. 9c-də də heç bir data answerRule istifadə etmirdi; semantik yoxlama əsasda packetAnswer.ts (assessPacketAnswer, 30+ hədəf) ilə daha geniş həll olunub. |
| practice.tsx — isAnswerCorrect → checkExerciseAnswer | YOXDUR (qismən faydalı) | practice.tsx:355-359 hələ `isAnswerCorrect(userAnswer, correctAnswer, answerLang)` çağırır — exercise.acceptedAnswers ötürülmür. Ekran əlçatandır: lesson/vocabulary.tsx:177 → /lesson/practice (qısa sessiyası olmayan dərslər). |
| spokenAnswer.ts — yeni intent-lər (ask_name, thanks, apology, attention, slow, repeat_slow, positive_feeling, feeling_return, ask_feeling) | KÖHNƏLİB | Əsasda bu hədəflər packetAnswer.ts:16-49 (askName, thanks, sorry, attention, slow, fine/unwell, askFeeling…) ilə həll olunub. spokenAnswer.ts yalnız VoiceChatLesson üçün 6 intent saxlayır. |
| spokenAnswer.ts — introduce: isPlausibleName, ad-uyğunsuzluğu mesajı (checkRecognizedAnswer) | ARTIQ VAR (fərqli) | spokenAnswer.ts:24-34: nameVariants/plainName ilə ad uyğunluğu + "Eşidilən ad… uyğun gəlmədi" (countAsAttempt:false). |
| spokenAnswer.ts — checkWrittenIntentAnswer (yazılı cavabda 1 hərf səhvi) | ARTIQ VAR (fərqli) | packetAnswer.ts:120-154 (assessPacketAnswer: apostrofsuz kontraksiyalar + isSafeEnglishTypo namizədləri). |
| spokenAnswer.ts — VoiceChatLesson üçün regex genişlənməsi: greeting "hello there"; feeling "sick/bad"; farewell "bye bye", "good bye"; repeat-dən çılpaq "sorry" çıxarılır; normalizeSpeech "what's/whats", "names" | YOXDUR (aşağı prioritet) | spokenAnswer.ts:20-48. Əsasda "I'm sick" feeling-də rədd olunur, "sorry" təkrar istəyi kimi qəbul olunur, "bye bye"/"good bye" rədd olunur. Yalnız session.tsx:169-170 (VoiceChatLesson: oralStage/voice_chat) yolunda təsirlidir. |
| typoConfusables.ts — açarlar | ARTIQ VAR (çoxu) | Əsasda 60 açar, 9c-də 46. 9c açarlarının dəyərlərinin hamısı əsasda var. Əsasda olmayan açarlar: "much", "okay" (+ "norta", "xeyir", "xeyr", "yava" — EN olmayan, isSafeEnglishTypo onsuz da [a-z] + EN üçündür, faydasız). Nəticə: "thank you very mutch", "okey" kimi yazı səhvləri əsasda bağışlanmır. |
| types.ts — LessonProgress.evidence (SessionEvidence) | ARTIQ VAR (fərqli) | types.ts: `evidence?: LessonEvidence` (utils/lessonEvidence.ts) + practiceNeeds, rechecks. |
| _layout.tsx — useEffect asılılıqları | ARTIQ VAR | _layout.tsx:27-31 `[loadUser, loadVocab]`; fayl yenidən yazılıb. |
| index.tsx — checkOnboarding useEffect içinə | ARTIQ VAR / KÖHNƏLİB | index.tsx:14-22 tam yenidən yazılıb (active bayrağı, xəta + retry). |
| onboarding/welcome.tsx — loadData useEffect içinə | KÖHNƏLİB | Ekran Frame əsaslı yeni versiyaya keçib (welcome.tsx:38). |

## 6505bb8 — "Fix screens that overflow on small phones"

| hunk / fayl | vəziyyət | qısa izah (əsas budaqda) |
|---|---|---|
| index.tsx — ScrollView + safe-area | ARTIQ VAR / KÖHNƏLİB | index.tsx:28 Frame istifadə edir; OnboardingUI.tsx:31-35 ScrollView + insets + compact rejim. |
| onboarding/level.tsx — ScrollView + insets | ARTIQ VAR / KÖHNƏLİB | level.tsx:25 Frame. |
| onboarding/welcome.tsx — ScrollView + insets | ARTIQ VAR / KÖHNƏLİB | welcome.tsx:38 Frame. |
| onboarding/placement.tsx — nəticə ekranı ScrollView | ARTIQ VAR (fərqli) | placement.tsx:~117 mətn ScrollView-da (flexShrink:1), düymə kənarda — görünür qalır. |
| onboarding/placement.tsx — sual ekranı: sabit paddingTop 60/paddingBottom 30 → insets | YOXDUR | placement.tsx:194-200 hələ `paddingTop: 60, paddingBottom: 30`; seçimlər ScrollView-dadır (placement.tsx:152), ona görə daşma yoxdur, yalnız notch/home-indicator boşluğu sabitdir. Ekran əlçatandır (level.tsx:19, "bilmirəm" seçimi). |
| lesson/complete.tsx — ScrollView + insets + maskotu ekran hündürlüyünə görə kiçiltmək | QİSMƏN / YOXDUR | complete.tsx:121-131, 266-282: maskot 380→200×240 kiçildilib (problemin əsas səbəbi aradan qalxıb), amma ScrollView və insets yoxdur (paddingTop:10 sabit). Hunk birbaşa tətbiq olunmaz (fox→bili, EarnedXP dəyişib). Ekran əlçatandır (practice.tsx:411, activities.tsx:79). |
| login.tsx — ScrollView + insets | YOXDUR | login.tsx:52 hələ View, flex:1. Amma əsas naviqasiyadan keçid yoxdur (yalnız register↔login). Hunk köhnə Text/TextInput importlarına əsaslanır (indi AppText) — əl ilə uyğunlaşdırma lazımdır. |
| register.tsx — ScrollView + insets | YOXDUR | Eyni vəziyyət; yalnız login.tsx:87-dən açılır. |

## Əsas budaqda olmayan faydalı düzəlişlər

1. **answerCheck.ts cleanAnswer: AZ üçün `toLocaleLowerCase('az')`** (answerCheck.ts:20-28). "İ" hərfli AZ cavablar ("İran", "İngiltərə" — data-da 22 hal) "i̇…" olur; istifadəçi "iran" yazsa yalnız 1 hərf tolerantlığı hesabına keçir, ikinci kiçik səhv və ya söz bazasında olan söz rədd edilir. VocabularyTest (en_to_az) və practice.tsx-ə təsir edir. Risk: aşağı; amma `I`→`ı` çevrilməsi EN üçün tətbiq olunmamalıdır (yalnız language==='az'). Bu nəticə kodu oxuyub node ilə ölçməyə əsaslanır, cihazda yoxlanmayıb.
2. **practice.tsx: `exercise.acceptedAnswers` ötürülmür** (practice.tsx:355-359). 9c-dəki checkExerciseAnswer-i köçürməyə ehtiyac yoxdur; dördüncü arqument kimi acceptedAnswers əlavə etmək kifayətdir. Risk: çox aşağı; təsiri bu dərslərin data-sında acceptedAnswers olub-olmamasından asılıdır (ayrıca yoxlanmayıb).
3. **typoConfusables: "much" və "okay" açarları** — "very mutch", "okey" kimi yazı səhvləri bağışlanmır. Risk: 9c-dəki siyahı korlanmış görünür ("much" altında "tight", "wight"; "pardon" altında "whats", "wheat"). Birbaşa köçürmə yox — eyni word-list skripti ilə yenidən yaradılmalıdır. "norta/xeyir/xeyr/yava" faydasızdır.
4. **spokenAnswer.ts (yalnız VoiceChatLesson)**: feeling-ə "sick/bad", farewell-ə "bye bye/good bye", greeting-ə "hello there"; çılpaq "sorry"-ni təkrar istəyi kimi qəbul etməmək. Risk: aşağı-orta; packetAnswer.ts ilə uyğunsuzluq yaranmasın deyə, eyni ifadə siyahısı ondan götürülməlidir. Prioritet aşağıdır, çünki yalnız session.tsx:169-170 yolunda işləyir.
5. **lesson/complete.tsx: ScrollView + safe-area insets** (maskot artıq kiçildilib). Risk: aşağı; hunk köhnəlib, əl ilə yazılmalıdır. Kiçik ekranda real daşmanın olub-olmadığı ölçülməyib.
6. **onboarding/placement.tsx sual ekranı: sabit paddingTop 60 → insets.top + …** Risk: çox aşağı, kosmetik.
7. **login.tsx / register.tsx: ScrollView + insets.** Faydası azdır, çünki ekranlara əsas naviqasiyadan keçid yoxdur. Risk: aşağı; AppText importlarına görə əl ilə uyğunlaşdırma lazımdır.

Köhnəlib, köçürülməməlidir: answerRule/checkExerciseAnswer/checkWrittenIntentAnswer, 9c-nin geniş VoiceIntent dəsti (packetAnswer.ts əvəz edir), SessionEvidence tipləri, index/welcome/_layout useEffect hunk-ları, 6505bb8-in index/level/welcome hunk-ları (Frame əvəz edir).
