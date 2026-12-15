# Uzunmüddətli yaddaş (V2)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.

- Brifin §12 (uzunmüddətli yaddaş) və §26 (əsas suallar) bölmələri üçündür. Brif: `docs/ekran-v2/` qovluğundakı 00 nömrəli tapşırıq sənədi.
- Qərar sənədləri: `YENI_EKRANLAR_KATALOQU_V2.md` ("kataloq") və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` ("mexanika"). Bu sənəd onlara zidd getmir. Razı olmadığım yerlər "Açıq suallar"dadır.
- "Sayılıb" yazılan rəqəmləri özüm saymışam: koddan, `audio/audio_manifest.json`-dan və Mərhələ 1 audit məlumatından (`docs/ekran-v2/01_AUDIT.md`).
- "Təxmin" yazılan rəqəm ölçü deyil. Dizayn hədəfi və ya kobud hesabdır.
- "Sual N" kataloq §12-dəki sualdır. Mərhələ 3 xəritəsi onlara işçi cavab götürüb (`map/assumptions.md`). Bu cavablar hələ istifadəçi qərarı deyil.

---

## Qısa lüğət

| Söz | Mənası |
|---|---|
| Maddə | Təkrar cədvəlində bir tapşırıq. Açarı `dərs:tapşırıq`-dır (`src/utils/spacedReview.ts:16`). |
| Pillə | Maddənin yeri, 0-dan 4-ə. Növbəti təkrarın vaxtını təyin edir. |
| Əsas versiya | Dərsdə göstərilən tapşırıq. |
| Review versiyası | Eyni bacarıq, başqa situasiya. Bu gün təkrarda həmişə bu gəlir. |
| Məqsəd sətri | Situasiyanın 2-ci sətri: nə etmək lazımdır ("Cavab ver."). |
| Dayaq | Ekranda kömək edən şey: məqsəd sətri, ekranda açıq nümunə. |
| Pool | Dərsdə göstərilməyən əlavə məşq tapşırıqları (159). |
| Fakt hovuzu | Təkrarda dəyişə bilən faktlar (mərtəbə, yer, ölkə). Pool ilə qarışdırılmasın. |

---

## 0. Qısa xülasə

- Mövcud aralıqlı təkrar olduğu kimi qalır: 1 / 3 / 7 / 14 / 30 gün. Düz cavab +1 pillə, səhv −2 pillə.
- Bu gün təkrar hər dəfə eyni review versiyasını göstərir. Öyrənən bacarığı yox, cavabı əzbərləyə bilir.
- Bu gün dərsdəki 146 danışıq tapşırığı təkrara heç düşmür (sayılıb).
- V2 intervallara toxunmadan beş şey əlavə edir:
  1. **Versiya pilləkəni.** Pillə yalnız hansı versiyanın göstəriləcəyini seçir.
  2. **Yazılı əkiz.** Danışıq tapşırığı təkrarda mesaj kimi gəlir və yazı bacarığı sayılır. Sual 1 — istifadəçi qərarıdır.
  3. **Fakt hovuzu.** Gizli fakt təkrarda dəyişir. Yalnız adsız tanışlarda (strangerF, strangerM).
  4. **Köməyin azalması.** 14 gündən sonra məqsəd sətri ekrandan Kömək düyməsinin 1-ci pilləsinə köçür. Tam gizlənmir.
  5. **"Fərqi eşit".** Qarışdırılan səs cütləri üçün dinləmə məşqi. Əsasən pool-da.
- **Yaddaş hesabatı** ayrıcadır. Bal, XP, bonus, halqa və intervallara heç nə yazmır. Yoxlanmamış cavab səhv sayılmır.
- Dürüst məhdudiyyət: Expo Go-da danışıq yoxlanmır (`01_AUDIT.md` §6). Ona görə hesabat bu gün "köməksiz danışığı" ölçə bilmir.

---

## 1. Bu gün necə işləyir (dondurulub, dəyişmir)

### 1.1 Pillələr və intervallar

| Pillə | Növbəti təkrar | Kod |
|---|---|---|
| 0 | 1 gün sonra | `src/utils/spacedReview.ts:9, :25` |
| 1 | 3 gün sonra | eyni |
| 2 | 7 gün sonra | eyni |
| 3 | 14 gün sonra | eyni |
| 4 ("sabit") | hər 30 gündən bir | `spacedReview.ts:10` |

- Düz: +1 pillə (ən çox 4). Səhv: −2 pillə (ən az 0), səhv sayı +1 (`spacedReview.ts:37–40`).
- Keçildi, texniki hal və Yoxlanmadı heç nəyi dəyişmir (`spacedReview.ts:6`). Maddə vaxtı çatmış qalır və növbəti sessiyada yenə gəlir: `settleUnverified` cədvələ verdikt yazmır (`src/components/design/DesignLesson.tsx:748–753`).
- Bu addımlar BilTalk-ın öz siyasətidir, CEFR qaydası deyil (`spacedReview.ts:2`).

### 1.2 Tapşırıq cədvələ necə girir

Dərs hissəsi bitəndə (`DesignLesson.tsx:629–638`):
- Səhv, köməklə, Yoxlanmadı və ya kiçik düzəlişlə olan tapşırıq → pillə 0, sabah (`:634`).
- Müstəqil düz → pillə 1, 3 gün sonra (`spacedReview.ts:32`).
- Pool tapşırığı → pillə 0, sabah, səhv sayılmadan (`fresh`, `spacedReview.ts:28, :32–33`).
- İmtahan tapşırıqları girmir (`DesignLesson.tsx:630`; `src/data/reviewSession.ts:42`).
- Danışıq (`voice`) tapşırıqları girmir (`DesignLesson.tsx:632, :637`; `reviewSession.ts:27–28`).
- Cədvəldən əvvəl bitmiş dərslər bir dəfə qeydiyyatdan keçir. Cədvəldə artıq maddəsi olan dərsə toxunulmur (`reviewSession.ts:129–140`, yoxlama `:134`).

### 1.3 Gündəlik təkrar sessiyası

- Ən çox 10 tapşırıq (`SESSION_SIZE`, `spacedReview.ts:13`), ya da Planımın verdiyi say (`reviewSession.ts:109–122`).
- Seçim sırası (`src/utils/smartReview.ts:4–10, :19–22`):
  1. Vaxtı çatanlar, ən çox 6. Əvvəl ən çox səhv edilən, sonra ən çox gecikən, sonra ən aşağı pillə (`spacedReview.ts:44–48`).
  2. Zəif səhv növü və zəif qayda, cəmi ən çox 2.
  3. Solmuş bacarıq, ən çox 2.
  4. Vaxtı çatan sözü olan tapşırıq, ən çox 2.
  5. Boş yer qalırsa, qalan vaxtı çatanlar.
- Vaxtı çatan tapşırıq yoxdursa sessiya açılmır (`smartReview.ts:67`).
- Vaxtı çatmamış əlavə tapşırıq düz cavabla uzağa itələnmir. Yalnız günü yazılır (`smartReview.ts:109–112`).
- Təkrarda hökm: "düzdür və kiçik düzəliş deyil" (`learnOk`, `DesignLesson.tsx:694, :729–731`). Yəni:
  - Köməklə düz → pillə qalxır. Bu dondurulub. Dəyişmək təklifi rədd edilib (kataloq §3, "Rədd edildi").
  - Kiçik düzəliş → −2 pillə.
- Ana səhifə nişanı ən çox 10 göstərir (`src/store/reviewStore.ts:55`).

### 1.4 Hansı versiya göstərilir

- Həmişə tapşırığın review versiyası (`reviewTask`, `src/utils/designLesson.ts:99–103`; çağırış `reviewSession.ts:43`).
- Pillə versiyaya təsir etmir. Öyrənən eyni situasiyanı 3-cü, 10-cu, 24-cü, 54-cü gündə eyni görür.

### 1.5 Təkrara düşməyənlər (sayılıb)

| Nə | Say |
|---|---|
| Dərsdəki danışıq tapşırıqları | **146**: U1 27, U2 22, U3 26, U4 24, U5 26, U6 21. Hamısının review versiyası var, amma heç biri təkrara düşmür. |
| İmtahan tapşırıqları | 85 (23-ü danışıq). Heç biri təkrara düşmür. |
| Bu gün cədvələ düşə bilən | 409 dərs tapşırığı + 159 pool = **568** |

- "Keçən dərsdə səhv etmişdin" və "Əvvəlki bölmədən" məşqləri də danışığı götürmür (`DesignLesson.tsx:136, :149`; `src/utils/mixedPractice.ts:7, :35`).
- Pool-da danışıq tapşırığı yoxdur (sayılıb: 0).

### 1.6 Telefonda nə saxlanır

| Yaddaş açarı | Nə saxlayır | Nə saxlamır |
|---|---|---|
| `@birtalk_review_schedule` (`reviewStore.ts:8`) | hər maddənin pilləsi, növbəti günü, səhv sayı, son günü | hər cavabın tarixçəsi |
| `@birtalk_mistakes_v1` (`src/store/mistakeStore.ts:10`) | hər səhv növünün çəkili düz/səhv sayı | hansı gün, hansı tapşırıq |
| `@birtalk_word_memory_v1` (`src/store/wordMemoryStore.ts:9`) | hər sözün pilləsi (eyni 1/3/7/14/30, `src/utils/wordMemory.ts:1–3`) | cavab tarixçəsi |
| `@biltalk_skills` (`src/store/skillStore.ts:8`) | halqa: düz, cəmi, son vaxt | gün-gün cavab |
| `@birtalk_plan_v1` (`src/store/planStore.ts:10–12`) | son 35 günün cavab sayı və vaxtı | hansı maddə, hansı ara |
| `TaskRecord.help` (`designLesson.ts:377–378`) | açılan ən yüksək Kömək pilləsi. Kodda yazılıb: "yalnız saxlanır, heç nə oxumur" | Təkrarda yalnız sessiyanın yaddaşında qalır (`DesignLesson.tsx:732`), telefona yazılmır |

Nəticə: "N gün sonra xatırladı" ölçmək üçün bu gün məlumat yoxdur. Kiçik yeni qeyd lazımdır (§8.3).

---

## 2. Nəyi dəyişmirik

- Bal, XP, can, bonuslar ("Mükəmməl", gündəlik, seriya, modul).
- Bacarıq halqasının əmsalları (köməklə 0.5, `src/utils/skills.ts:56`) və solma qaydası (`skills.ts:61–65`).
- İntervallar 1 / 3 / 7 / 14 / 30 və pillə keçidi (+1 / −2).
- "Köməklə düz" təkrarda pilləni qaldırır. Bu qalır.
- Maddənin açarı və forması. Cədvəl maddəsinə yeni sahə əlavə olunmur.
- İrəliləmə qaydası və dərsin tamamlanması.
- Bacarıq yoxlamasının əsas/review növbəsi (`skills.ts:131`).
- Dərslərin sırası və məzmunu hamı üçün eynidir.

---

## 3. Versiya pilləkəni

### 3.1 Fikir

- Pillə artıq cədvəldə var (`ReviewItem.stage`, `spacedReview.ts:18`).
- Yeni saf funksiya `versionFor(stage, task)` sessiya qurulanda versiyanı seçir (`buildReviewLesson`, `reviewSession.ts:34–53`).
- `registerItem`, `gradeItem` və intervallar dəyişmir.
- Lazım olan versiya yazılmayıbsa köhnə review göstərilir.
- Pillə maddə qiymətlənənə qədər dəyişmir. Ona görə eyni gün eyni versiya gəlir.

### 3.2 Pillə → versiya (mexanika §3.0.7, kataloq §9)

| Pillə | Ara | Göstərilən versiya | Ekranda dayaq |
|---|---|---|---|
| 0 | 1 gün | review | məqsəd sətri ekranda, Kömək tam |
| 1 | 3 gün | review. Adsız tanışda fakt günə görə dəyişir (§5) | eyni |
| 2 | 7 gün | `ladder.channel` varsa: üz-üzə ↔ telefon/video, çat ↔ səsli mesaj. Danışıqda qısa Mini dialoq ola bilər. Yoxdursa review | eyni |
| 3 | 14 gün | `ladder.face` varsa: yeni personaj. Yoxdursa review | məqsəd sətri Kömək 1-ə (İpucu) köçür. Situasiyanın 1-ci sətri qalır |
| 4 | 30 gün | dərsin əsas versiyası | məqsəd sətri İpucuda. Ekranda nümunə yoxdur |

- Müstəqil düz cavab verən öyrənən pillə 0-ı görmür. Tapşırıq birbaşa 3 günə düşür (`spacedReview.ts:32`).
- `ladder` sahəsi könüllüdür (mexanika §3.0.2). Yazılmayan tapşırıqda 7 və 14 gün review göstərir. Onda yalnız dayaq dəyişir.
- `ladder` versiyası ekranı və rejimi dəyişə bilər, bacarığı yox (mexanika §3.0.8, qayda 2; kataloq §9).

### 3.3 Tapşırıq növünə görə

| Tapşırıq | 1 və 3 gün | 7 gün | 14 gün | 30 gün |
|---|---|---|---|---|
| Adsız tanışlı Dinlə və et, Soruş və et | review; 3-cü gündə fakt dəyişə bilər | kanal versiyası varsa | yeni üz varsa | əsas versiya |
| Adlı personajlı (İlora, Lamir, Tessa, ailə) | review; fakt sabitdir (kanon) | kanal versiyası varsa | yeni üz varsa | əsas versiya |
| Oxu və et, Yaz | review | kanal versiyası varsa | yeni üz varsa | əsas versiya |
| Danışıq (yazılı əkizlə, §4) | əkiz | əkiz | əkiz, məqsəd sətri İpucuda | əkiz, dayaqsız |

### 3.4 Nümunə: U2 lift (`u2d1a_c05`)

Bu gün bu tapşırıq seçimdir ("Dinlə və seç", 3 variant: 3 / 2 / 1). V2-də Dinlə və et, Son qərar (`L1.qerar`) olur: öyrənən lift düyməsini basır (`map/out/u2_d1.json`).

| Gün | Pillə | Öyrənən nə görür | Səs |
|---|---|---|---|
| Dərs (D) | — | Otel lifti. Qadın: "Excuse me, two, please." / "Sorry!" / "Excuse me, three, please." → 3-ü basır | strangerF, fayl var |
| D+3 | 1 | Review: ofis lifti, kişi: "Three, please." / "Sorry!" / "Five." → 5-i basır. Fakt hovuzu açıqdırsa, mərtəbə günə görə dəyişə bilər | strangerM, fayl var (`u2d1a_c11`-dən) |
| D+10 | 2 | Lift üz-üzədir, kanal versiyası yazılmayıb → review | — |
| D+24 | 3 | Yeni üz versiyası yazılmayıb → review (kişi, ofis). Məqsəd sətri İpucuya köçür | strangerM, fayl var |
| D+54 | 4 | Əsas versiya, dayaqsız | strangerF, fayl var |

- D+24-də səhv olarsa: pillə 3 → 1. D+27-də yaxın versiya qayıdır, məqsəd sətri yenə ekrandadır. Bu "çətin gələndə sadələşdirmə"dir. Qayda eynidir, yeni məntiq yoxdur.
- İngiliscə sətirlər U2 D1a-da öyrədilir.
- Nümunə hovuzun kiçikliyini də göstərir: adsız tanışın lift sətirləri yalnız 3 mərtəbədir: 2, 3, 5 (§5.2).

### 3.5 Brifin planı ilə müqayisə

| Brif (§12) | V2-də | Nə qədər alınır |
|---|---|---|
| Həmin dərsdə — öyrənmə | dərs | tam |
| 1 gün — müstəqil xatırlama | pillə 0, review, məqsəd sətri ekranda | qismən: 1 gün sonra yalnız çətin gələn tapşırıqlar gəlir |
| 3 gün — başqa situasiya | review artıq başqa adam və ya yerdir; adsız tanışda fakt da dəyişir | tam |
| 7 gün — sərbəst dialoq | kanal dəyişir və ya qısa Mini dialoq | qismən: yalnız `ladder.channel` yazılan tapşırıqda. Danışıq Expo Go-da yoxlanmır (§4.8) |
| 14 gün — yeni personaj | `ladder.face`, məqsəd sətri Köməyə | qismən: yeni üz versiyası və səsi olan tapşırıqda |
| 30 gün — gecikmiş yoxlama | əsas versiya, dayaqsız | tam |

### 3.6 Brifin "Təkrar zamanı" siyahısı

| Brif istəyi | Necə | Məhdudiyyət |
|---|---|---|
| Eyni mətn həmişə təkrarlanmasın | pilləkən: review → kanal → üz → əsas | versiya yazılmayıbsa review təkrarlanır |
| Personaj dəyişsin | 14 gün, `ladder.face` | yeni səs lazım ola bilər; hər personaj öz səsi ilə ("səs = kimlik") |
| Situasiya dəyişsin | hər review ən azı birini dəyişir: adam, yer, fakt, polyarlıq (mexanika §3.0.7) | — |
| Əşya dəyişsin | fakt hovuzu | yalnız adsız tanış; hovuz kiçikdir (§5.2) |
| Müsbət ↔ mənfi | review-da polyarlıq (bəli/xeyr) | əl ilə yazılır |
| Sual verən ↔ cavab verən | `ladder` versiyası eyni bacarıqda rejimi dəyişə bilər: cavab ver → sən başlat (məs. `W1.reply` → `W1.first`). Mini dialoqda da olur | review özü eyni rejimdə qalır (mexanika §3.0.8). Təklifdir |
| Eyni söz müxtəlif bacarıqda | yazılı əkiz; vaxtı çatan söz istənilən bacarıqdakı tapşırıqla gəlir (`smartReview.ts:92–101`); "Əvvəlki bölmədən" | — |
| Hazır cavab əzbərlənməsin | fakt hovuzu, pilləkən, məqsəd sətrinin köçməsi | adlı personajın sabit faktı əzbərlənə bilər. Ona görə o, dinləmə hədəfi olmur (kataloq §6) |

### 3.7 Kodda nə lazımdır

- `versionFor` `buildReviewLesson`-da `reviewTask`-ın yerinə çağırılır (`reviewSession.ts:43`).
- `reviewInfo` də eyni versiyanı oxumalıdır (`reviewSession.ts:72`). Yoxsa səhv növü, söz və bacarıq başqa versiyadan hesablanar.
- Söz siyahısı (`TASK_WORDS`) bu gün yalnız əsas və `@review` üçündür (`reviewSession.ts:77`; `DesignLesson.tsx:722`). Kanal, üz və əkiz versiyaları üçün də lazımdır. Yoxsa söz yaddaşı yanlış sözə kredit verər.
- 30 günlük əsas versiyada dərsə istinad (`LOCAL_REF`, `mixedPractice.ts:13`) olmamalıdır. Olarsa review göstərilir.
- Təkrarda nümunə heç vaxt ekranda açıq olmamalıdır. Bu gün `early` təkrar dərsində səhvən "doğru" çıxır: təkrar dərsində bölmə və nömrə yoxdur, `order` 0-dır (`reviewSession.ts:55–56`), şərt isə `(unit ?? 1) === 1 && (number ?? order) <= 2`-dir (`DesignLesson.tsx:298`). Bu gün təsiri yoxdur, çünki `voice` təkrara düşmür. Danışıq kartı təkrara girsə, nümunə açıq görünər və cavab "Köməklə" yazılar (`:681, :1083, :1299`). V2-nin `modelOnScreen`-i təkrarda həmişə sönük olmalıdır.
- Dayaq köçməsi yalnız V2 ekranlarında işləyir. Köhnə kartlar olduğu kimi qalır (təklif).
- Bacarıq yoxlaması, "Keçən dərsdə səhv etmişdin" və "Əvvəlki bölmədən" öz versiya qaydasında qalır (`skills.ts:131`; `DesignLesson.tsx:135, :148`).
- Yoxlama: `check-screens`-in review qaydaları (mexanika §3.0.8). `scripts/check-spaced.cjs` və `scripts/check-smart-review.cjs` dəyişmədən keçməlidir.

---

## 4. Danışıq üçün yazılı əkiz (sual 1, istifadəçi qərarı)

### 4.1 Problem

- 146 dərs danışıq tapşırığı heç vaxt təkrara düşmür (§1.5).
- V2 danışığı artırır. Kataloqun danışıq hədəfi 185-dir (kataloq §8). V2 xəritəsində dərs və imtahanda danışıq 201 tapşırıqdır (sayılıb). Boşluq böyüyür.
- Səbəb: Expo Go-da tanıyıcı yoxdur (`reviewSession.ts:27`). Dərs ekranı bulud tanımasını heç çağırmır (`01_AUDIT.md` §6).
- Əlavə risk: mexanika `type === 'voice'` yoxlamasını `isSpoken()` ilə əvəz edir (mexanika §3.0.5, `reviewSession.ts:28` daxil). Əkiz olmasa, danışıq ekranına keçən köhnə oxu və yazı tapşırıqları da təkrardan çıxar.
- Danışıq kartını təkrarda olduğu kimi göstərmək olmur. Expo Go-da cavab "Yoxlanmadı" olur, verdikt yazılmır və maddə hər gün yenidən gəlir (§1.1).

### 4.2 Həll

- Danışıq tapşırığının gündəlik təkrarı **yazılı əkizlə** gəlir.
- Situasiya mesaja çevrilir: tərəf-müqabil yazır, öyrənən yazır. Kanal dəyişir, ona görə "üz-üzə → danış, mesaj → yaz" qaydası pozulmur (AGENTS qayda 6).
- Nəticə yazı bacarığıdır (`TaskRecord.written`, `designLesson.ts:379–380`; halqada yazı, `DesignLesson.tsx:1579–1580`).
- ID və cədvəl maddəsi eynidir. İnterval dəyişmir.
- Tapşırığın adi review versiyası danışıq olaraq qalır. O, Bacarıq yoxlamasında və proxy işləyəndə lazımdır.
- Əkizin mesajı yalnız mətndir. Yeni səs lazım deyil.

### 4.3 Nümunə: U1 D5 (`d5_c11`)

| | Dərsdə (danışıq) | Təkrarda (yazılı əkiz) |
|---|---|---|
| Situasiya | "Lamirin kitabları yerə düşdü, sən yığıb ona verdin. / Lamir sənə nəsə deyir. Ona cavab ver." | "Dünən kursda Noraya kömək etmisən. / O sənə yazır. Ona cavab yaz." |
| Tərəf-müqabil | Lamir yalnız səslə danışır (boy, fayl var); ekranda ingiliscə mətn yoxdur | Mesaj: "Thank you! 🙂" |
| Öyrənən | deyir: "You're welcome." | yazır: "You're welcome." |
| Bacarıq | danışıq | yazı |

- Tipik səhv: təşəkkürü qaytarmaq. Növ `reply`. Bu variant tapşırıqda artıq var (audit məlumatı, `d5_c11`).
- "Thank you!", "Thanks!" və "You're welcome." U1 D5-də öyrədilir (`docs/BOLME_1_XERITESI.md:31`).

### 4.4 Xəritədə nə var (sayılıb)

V2 xəritəsi bütün tapşırıqları əhatə edir (`map/out/`: 799 sətir; dərs 555, imtahan 85, pool 159).

| Nə | Say |
|---|---|
| Danışıq tapşırığı (V2) | 232: dərs 175, imtahan 26, pool 31 |
| Onlardan yazılı əkizi olan | 206: dərs 175, pool 31 (imtahanda əkiz yoxdur) |
| Əkizin rejimi, dərs | `W1.cavab` 142, `W1.ilk` 15, `W1.sesli` 10, `W1.sekil` 4, `W1.iki` 3, `W1.xeber` 1 |
| Əkizin rejimi, pool | `W1.cavab` 21, `W1.ilk` 5, `W1.sesli` 3, `W1.iki` 2 |

- Xəritədə əkiz `written_twin` sahəsidir: ekran Yaz, bacarıq yazı.
- Mexanika isə deyir: "eyni ekran və rejim, kanal mesaj" (mexanika §3.0.7). Bu fərq açıq sualdır (A1).
- Mexanikanın tip eskizində əkiz üçün sahə yoxdur. `ladder`-də yalnız `channel` və `face` var (mexanika §3.0.2). Sahə əlavə olunmalıdır.
- Rejim adları fərqlidir: xəritədə `W1.cavab`, mexanikada `W1.reply`. Bir ada gətirilməlidir.

### 4.5 Rəqəmlər

- Cədvələ düşə bilən maddə: bu gün 568. Əkizlə ən çox 555 + 159 = **714** (bütün dərs və pool tapşırıqları). V2 bacarıqları dəyişsə də, say 714-dən çox ola bilməz.
- Sessiya ölçüsünü plan məhdudlaşdırır. Gündəlik iş vaxtı artmır, amma vaxtı çatanlar siyahısı uzanır.
- Expo Go-da dərsdəki səsli cavab Yoxlanmadı olur. İndiki qaydaya görə belə tapşırıq çətin sayılır və sabaha düşür (`DesignLesson.tsx:634`). Ona görə danışıq maddələrinin çoxu pillə 0-dan başlayacaq. Dərsdə yazılı cavab verilibsə, adi qayda işləyir.
- Vaxt: kataloqun kobud hesabı Danış ~25 san, Yaz ~50 san (təxmin, kataloq §8). Eyni dəqiqəyə az tapşırıq sığar. Plan öyrənənin öz sürətini ölçür (`planStore.ts:1–2`).

### 4.6 Bir əkiz kifayət edirmi

- Xəritədə hər danışıq tapşırığına **bir** əkiz var. Onda 1, 3, 7, 14, 30-cu günlərdə eyni mesaj gəlir. Bu, köhnə problemin özüdür.
- Təklif (ucuz, yalnız mətn): ikinci əkiz əsas situasiyadan yazılır. 1–7 gün: review-dan əkiz. 14–30 gün: əsasdan əkiz. Açıq sual (A2).

### 4.7 Kodda nə lazımdır

1. `reviewable` (`reviewSession.ts:28`): əkizi olan danışıq tapşırığı qəbul olunur.
2. Dərs sonu qeydiyyatı: `DesignLesson.tsx:632, :637`-dəki `voice` süzgəci əkizi olanı buraxır.
3. Sessiya danışıq maddəsi üçün əkizi göstərir. `reviewInfo` əkizin bacarığını (yazı) və sözlərini oxuyur.
4. Köhnə dərslər: `registerFinishedLessons` cədvəldə olan dərsə toxunmur (`reviewSession.ts:134`). Ya bitmiş dərslərin danışıq maddələri bir dəfə maddə-maddə əlavə olunur, ya da yalnız yeni bitən dərslər gəlir. Açıq sual (A3).
5. Əkizin öz söz siyahısı (`TASK_WORDS`, §3.7).
6. `check-situation`: əkizdə kanal mesajdır.

### 4.8 Dürüst nəticələr

- Halqanın danışıq hissəsi təkrarla təzələnmir. "Solmuş bacarıq" addımı göstərilən versiyanın bacarığına baxır (`smartReview.ts:90`; `reviewSession.ts:79`). Əkiz yazıdır. Danışıq hissəsi yalnız dərslə və Bacarıq yoxlaması ilə təzələnir, qalan vaxt solur (40%-dən aşağı düşmür, `skills.ts:65`).
- Halqanın yazı hissəsi daha çox cavab alır (mənbə dərsin halqasında, `DesignLesson.tsx:587–594`). Formul eynidir, giriş dəyişir.
- 7 günlük "qısa Mini dialoq" danışıq üçün yalnız danışıq yoxlananda mənalıdır (proxy, sual 2). Expo Go-da danışıq təkrarı əkizlə gəlir.
- Hesabat əkizi danışıq kimi göstərmir. Ayrıca sətirdir: "Danışıq ifadələri yazıda" (§8.2).
- Proxy işləyəndə mümkün yol: təkrarda əvvəl danışıq versiyası, "Yazaraq cavab ver" isə əkizi açır. Açıq sual (A5). Proxy-nin indiki tarifi F0-dır, 1 eyni vaxtlı sorğu (`01_AUDIT.md` §6). Gündəlik təkrar sorğu sayını artırar.

---

## 5. Fakt hovuzu (yalnız adsız tanışlar)

### 5.1 Qayda (kataloq §6, mexanika §3.0.7)

- Gizli fakt (mərtəbə, yer, ölkə) təkrarda dəyişə bilər. Yalnız adsız tanışda: strangerF (qadın) və strangerM (kişi).
- Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır. Heç vaxt dəyişmir.
- Səs mövcud fayllardan seçilir. Yeni səs yazılmır.
- Seçim açarı: maddə + gün. Eyni gün eyni fakt çıxır.
- Seçilən fakt lövhədə olmalıdır (məs. lift düymələri, xəritədəki ölkələr).
- Sətrin bütün sözləri tapşırığın yerinə qədər öyrədilmiş olmalıdır. Manifestin `sources` sahəsi kömək edir, amma `check-taught` hovuz sətirlərini də ayrıca yoxlamalıdır. Yoxlama zəiflədilmir (AGENTS qayda 10).
- Səs danışanın cinsinə uyğun olmalıdır ("səs = kimlik").
- İmtahanda fakt hər cəhddə dəyişir (kataloq §9).
- İşçi fərziyyə (sual 8): əvvəlcə review versiyaları əl ilə yazılır. Avtomatik seçim sonra gəlir.

### 5.2 Hovuz nə qədərdir (sayılıb)

`audio/audio_manifest.json`-da 2914 sətir var: narrator 1705, strangerF 534, girl 242, boy 215, friend 133, strangerM 85. Adsız tanışların fakt sətirləri (regex ilə saydım):

| Fakt | strangerF | strangerM | Nümunə |
|---|---|---|---|
| Yer: "It's on / in / under the X" | 8 sətir, 6 fərqli fakt | 0 | "It's on the table.", "It's under the chair." |
| "I'm from X" (sadə) | 12 | 0 | "I'm from Germany." |
| "I'm from X" ("Hi!" ilə və "too" daxil) | 20 | 0 | "Hi! I'm from Turkey." |
| "He's / She's from X" | 3 | 2 | "He's from Georgia." (strangerM) |
| Lift: "Excuse me, N, please." / "N, please." / "N." | 2 (iki və üç) | 2 ("Three, please.", "Five.") | "Excuse me, two, please." |

Nəticə:
- Hovuz kiçikdir. Lift üçün adsız tanışda yalnız 3 mərtəbə var (2, 3, 5). Yer üçün kişi səsi yoxdur.
- İlkin yaddaş təklifində say böyük idi (yer 19, "I'm from X" 30). O saya İlora, Lamir və Tessanın səsləri də daxil idi. Kataloq qaydası ilə onlar işlənmir.
- "I'm from X" siyahısında ölkə və şəhər qarışıqdır (Berlin, London, İstanbul). Fırlanma eyni növ daxilində olmalıdır.
- Hər sətir öz yerində yoxlanmalıdır. Məsələn, "bed" U5 D3-ün 2-ci hissəsində öyrədilir. "It's under the bed." 1-ci hissədə işlənə bilməz (kataloq §6).
- 2-dən az alternativ varsa fırlanma olmur. Əl ilə yazılmış review qalır.
- Regex bəzi formaları buraxmış ola bilər. Dəqiq say Mərhələ 3-də tapşırıq-tapşırıq çıxacaq.

### 5.3 Hansı tapşırıqlara aid ola bilər (sayılıb)

- Köhnə dinləmə tapşırıqlarından səsi yalnız strangerF/strangerM olanlar: dərsdə **96** (U1 7, U2 35, U3 18, U4 20, U5 8, U6 8), pool-da **28**.
- Bu, yuxarı həddir, son say deyil:
  - Çoxunda dəyişən fakt yoxdur (məna seçimi və s.).
  - Səs rolu danışanın adsız olduğunu sübut etmir. Məsələn, `d1_c03`-də danışan İloradır (speaker G), səs isə strangerF-dir. Kataloq §6 belə sətirlərin siyahısını verir.
- Ona görə "adsız tanış" siyahısı tapşırıq-tapşırıq təsdiqlənməlidir.

### 5.4 Niyə adlı personajda yox

- Kanon ziddiyyətləri hələ açıqdır (sual 5). Fırlanan fakt onları artırar.
- Adlı personajın sabit faktı (Tessa ABŞ-dandır) dinləmə hədəfi olmur (kataloq §6).
- Bir fərq var: adlı personajın **situativ** faktı (bu gün telefonu haradadır) kanon deyil. Onu fırlatmaq hovuzu böyüdər (yer sətirləri: girl 3, boy 2, friend 3; sayılıb). Kataloq bunu qadağan edir. Mən kanon düzələndən sonra yenidən baxmağı təklif edirəm (A7).

---

## 6. Köməyin azalması

### 6.1 Harada nə qədər dayaq

| Harada | Ekranda | Kömək düyməsi |
|---|---|---|
| Dərs, ilk istehsal | U1 D1–D2-də nümunə ekranda ola bilər (bu gün `early`, `DesignLesson.tsx:298`; V2-də `modelOnScreen`). Cavab ən çox "Köməklə" olur | var |
| Dərsin qalanı, dərs sonu təkrarı | məqsəd sətri ekranda | İpucu → İlk söz → (U1–U2 Yaz: söz bankı) → Nümunə (mexanika §2.1) |
| Təkrar, 1 / 3 / 7 gün | məqsəd sətri ekranda | eyni |
| Təkrar, 14 gün | məqsəd sətri İpucuya köçür, tam gizlənmir | eyni |
| Təkrar, 30 gün | əsas versiya, nümunə ekranda yox, məqsəd sətri İpucuda | eyni |
| İmtahan, Bacarıq yoxlaması | Kömək yoxdur (`DesignLesson.tsx:1070`) | yox |

### 6.2 Qaydalar

- V2-də İpucu nəticəni dəyişmir (mexanika §2.1). Məqsəd sətrini İpucuda açmaq cavabı "Köməklə" etmir.
- İstisna: 6 köhnə tapşırıqda `hintAssists: true` var (review ilə 12 yer, sayılıb). Orada İpucu cavabı "Köməklə" edir (`DesignLesson.tsx:675`; sual 16). Sual həll olunana qədər bu tapşırıqlarda məqsəd sətri ekranda qalmalıdır (A12).
- Məqsəd sətri köçəndə situasiya aydın qalmalıdır. Təklif: `goalNeeded` bayrağı. Bayraq olan tapşırıqda sətir ekranda qalır. Mexanikanın tip eskizində bu sahə yoxdur (A16).
- Kataloq 14 günü seçib. İlkin yaddaş təklifi 7 gün idi. Hakim rəyi: gizli hədəf oyun təcrübəsi olmayan yaşlı öyrənəni çaşdırar. Bu sənəd kataloqa uyğundur.

### 6.3 Kömək asılılığı (təklif, istifadəçi qərarı)

- Son 20 təkrar cavabının ≥50%-i "Köməklə"dirsə (təxmin), məqsəd sətri 14 gündə də ekranda qalır. Pay <30%-ə düşəndə adi qayda qayıdır (təxmin).
- "Köməklə" burada Kömək pilləsi ≥2 deməkdir (İpucu sayılmır).
- Bal, interval və pillə keçidi dəyişmir. Yalnız ekranda nə görünəcəyi dəyişir.
- Lazım olan məlumat: təkrarda Kömək pilləsi. Bu gün telefona yazılmır (§1.6). Yaddaş qeydi (§8.3) bunu saxlayır.

---

## 7. "Fərqi eşit" fokus məşqi

### 7.1 Nədir

- Dinlə və et ekranının rejimidir (`L1.contrast`). Bacarıq: dinləmə.
- Azərbaycanlı öyrənənin qarışdırdığı cütlər üçündür. Kataloq 3 cüt seçib: -teen / -ty, he / she, on / under (kataloq §3; mexanika `FocusTag`).
- İki variantdan seçim deyil, hərəkətdir: dolabı açırsan, kartı kişiyə və ya qadına verirsən, əşyanı masanın üstünə və ya altına qoyursan.
- Lövhədə ən az 3 hədəf olur, ideal 4 (mexanika §3.4). Hədəflər cüt-cüt düzülür (13 və 30, 14 və 40).

| Cüt | Səhv növü | Harada öyrədilir |
|---|---|---|
| -teen / -ty | `hearing` + `focus: teen-ty` | U2 D7 (`docs/BOLME_2_XERITESI.md:84–85`) |
| he / she | `pronoun` + `focus: he-she` | U3 D5, 1-ci hissə (`docs/BOLME_3_XERITESI.md:47`) |
| on / under | `preposition` + `focus: on-under` | U5 D3 (`docs/BOLME_5_XERITESI.md:43`) |

### 7.2 Harada gəlir

- Əsasən pool-da və "Bir az da məşq"də. Dərsdə tez-tez yox.
- "Bir az da məşq" bu gün belə işləyir: bir sessiyada eyni səhv növü 2+ dəfə müstəqil səhv olanda həmin növün 1–2 pool tapşırığı təklif olunur (`smartReview.ts:114–131`; `DesignLesson.tsx:368–380`).
- Seçim yenə səhv növünə görədir. `focus` yalnız sessiyanın içində eyni fokuslu pool tapşırığını önə çəkir. Store dəyişmir (mexanika §3.4).
- Pool tapşırığı kimi gündəlik təkrara da düşür: pillə 0, sabah (`spacedReview.ts:28`).

### 7.3 Nümunə: U2 D7 (`u2d7b_c07`)

- **Bu gün:** seçim, "Cütü ayır: -teen yoxsa -ty?". Situasiya: "İdman zalında məşqçi dörd dolabın nömrəsini deyir." Səs (strangerM, fayl var): "Thirteen, forty, fifty, sixty." Variantlar: "30, 14, 15, 16" / "13, 40, 50, 60" / "13, 14, 50, 60".
- **V2 (təklif):** divarda 8 dolab: 13, 30, 14, 40, 15, 50, 16, 60. Situasiya: "İdman zalındasan. Məşqçi dolabların nömrəsini deyir. / Həmin dolabları aç." Öyrənən 4 dolaba toxunur, qapılar açılır.
- **Review:** hovuz, qəbul işçisi. Səs (strangerM, fayl var): "Thirty, fourteen, fifteen." Öyrənən 3 dolabı açır.
- **Səhvdə izah** (Azərbaycanca): "-teen və -ty yerini dəyişdin."
- Rəqəmlər U2 D7-də öyrədilir.

### 7.4 Pool reallığı (sayılıb)

- Bu gün pool-da dinləmə tapşırığı: U1 6, U2 11, U3 5, U4 4, U5 0, U6 2 (cəmi 28).
- Fərqi eşit-ə yaxın olanlar: `b2_d7_p1` (strangerM "I'm fifteen.", variantlar 15 / 50 / 5), `b4_d6_p3` (strangerF "He's thirty.").
- he / she üçün mövcud səs: strangerF "He's from Russia.", "She's from France.", "She's from Germany."; strangerM "He's from Georgia.", "She's from Iran." (sayılıb). Yeni səs lazım deyil.
- V2-də U5 dinləmə pool-u 6 tapşırıqdır (məs. `b5_d4_p3` `L1.ferq`, tək / cəm). on / in / under `b5_d3_p3`-də (`L1.tap`) eşidilir, amma o, Fərqi eşit rejimi deyil.
- V2 pool-da Dinlə və et 42 tapşırıqdır (sayılıb; kataloq planı ~40, §9).

### 7.5 Risklər

- Cüt seçiminə çevrilməsin: ≥3 hədəf və görünən nəticə.
- `hearing` geniş növdür. İki fərqli dinləmə səhvi də "Bir az da məşq"i açır. `focus` bunu yalnız sessiyada daraldır.
- İlkin yaddaş təklifində daha çox cüt var idi: his / her, this / that, E / I, G / J. Kataloq 3 cüt seçib. Qalanları açıq sualdır (A13).

---

## 8. Yaddaş hesabatı (ayrıca, dürüst)

### 8.1 Prinsiplər

- Ayrıca hesabatdır. Bal, XP, can, bonus, halqa, interval və irəliləməyə heç nə yazmır. Yalnız oxuyur.
- Yoxlanmamış cavab (Yoxlanmadı, texniki, keçildi) heç vaxt səhv sayılmır. Hesabdan çıxır (brif §12).
- Hər faizin yanında neçə cavabdan hesablandığı yazılır.
- Az məlumat olanda faiz yox, "hələ az məlumat (N)" yazılır. Hədd: 10 cavab (təxmin).
- Tətbiq "süni intellekt" demir (`docs/AGILLI_OYRENIM.md:5`).
- Məlumat yalnız telefonda qalır. Öyrənənin yazdığı mətn saxlanmır.

### 8.2 Nə ölçülür

"Ara" = bu gün ilə maddənin son cədvəl günü (`lastDay`) arasındakı gün sayı. Qiymətdən əvvəl oxunur.

| Göstərici | Necə hesablanır (təklif) |
|---|---|
| 1 günlük yaddaş | vaxtı çatmış təkrar cavabları, ara 1–2 gün. Faiz = müstəqil düz ÷ (müstəqil düz + kiçik düzəliş + köməklə + səhv) |
| 7 günlük yaddaş | eyni, ara 7–13 gün (təxmin) |
| 30 günlük yaddaş | eyni, ara ≥28 gün (təxmin) |
| Köməksiz danışıq | yalnız səslə yoxlanmış danışıq cavabları. Expo Go-da say 0-dır → "Danışıq bu telefonda hələ yoxlanmır." |
| Danışıq ifadələri yazıda | yazılı əkiz cavablarında müstəqil faiz, ara ≥7 gün |
| Sözlər, 7 gün sonra | ara ≥7 gün olan cavablardakı Lüğətim sözləri (aşağıda) |
| Aktiv söz | ≥7 gün sonra Danış, Soruş və et, Mini dialoq, Yaz və ya əkizdə müstəqil düz işlənən söz |
| Passiv söz | yalnız Dinlə və et, Oxu və et-də müstəqil düz tanınan söz |
| Yeni situasiyaya transfer (ilkin) | eyni pillədə (2 və 3): kanal və ya yeni üz versiyası göstərilən cavabların müstəqil faizi ilə review göstərilənlərin faizi |
| Təkrarlanan səhvlər | son 30 gündə ≥2 fərqli gündə müstəqil səhv olan növlər, ən çox 3 |
| Kömək trendi | həftə-həftə: Kömək pilləsi ≥2 olan təkrar cavabların payı |
| Yoxlanmayan cəhdlər | danışıqda Yoxlanmadı sayı. Yalnız məlumat üçündür, səhv deyil |

**Söz göstəricisi brifin formatındadır:**
- "Öyrənilmiş sözlər: N" — Lüğətim sözlərinin sayı. Bu gün var (Planım "Sözlər" kartı, `src/components/plan/PlanScreen.tsx:137`).
- "7 gün sonra yoxlanmış sözlər: N" — ara ≥7 gün olan təkrar cavablarındakı sözlər.
- "Müstəqil xatırlananlar: M" — müstəqil düz cavabdakı sözlər.
- "Yaddaş: M ÷ N".
- Söz qaydaları mövcud kodla eynidir:
  - Səhv cavab sözə yalnız növ `meaning` və ya `spelling` olanda və tapşırıqda ≤3 Lüğətim sözü olanda bağlanır (`wordMemory.ts:23, :25`). Başqa səbəbli səhvdə söz "yoxlanmamış" sayılır və hesabdan çıxır.
  - Kiçik düzəliş sözə toxunmur (`DesignLesson.tsx:723–724`). Hesabdan çıxır.
  - Köməklə düz: söz yoxlanıb, amma müstəqil xatırlanmayıb.

**Dürüst qeyd (qrupların fərqi):**
- 1 günlük qrupa yalnız çətin gələn tapşırıqlar düşür. Müstəqil düz cavablar birbaşa 3 günə gedir (`spacedReview.ts:32`).
- 30 günlük qrup isə artıq 4 dəfə düz cavab verilmiş tapşırıqlardır.
- Ona görə 1 günlük faiz 7 günlükdən aşağı ola bilər. Bu, yaddaşın yaxşılaşması demək deyil. Qruplar fərqli tapşırıqlardır, birbaşa müqayisə olunmur.
- V2-də 14 və 30 gündə versiyalar daha çətindir. Faiz həm yaddaşı, həm versiyanın çətinliyini göstərir.

### 8.3 Hansı məlumatdan

- Lazım olan tarixçə bu gün yoxdur (§1.6).
- Yeni yerli qeyd (təklif): `@birtalk_retention_v1`. Hər qiymətlənmiş təkrar cavabına bir sətir. Son ~1500 sətir saxlanır (təxmin), ölçüsü ~90 KB (təxmin).
- Sətrin sahələri:

| Sahə | Nə üçün |
|---|---|
| gün | pəncərələr, trend |
| maddə açarı | söz siyahısı, təkrar səhv |
| ara (gün) | 1 / 7 / 30 qrupları |
| pillə (qiymətdən əvvəl) | pilləkən təhlili |
| vaxtı çatıb, yoxsa əlavə | ayırmaq üçün |
| mənbə: gündəlik təkrar və ya "Bir az da məşq" | ayırmaq üçün |
| nəticə: müstəqil, kiçik düzəliş, köməklə, səhv | faizlər |
| Kömək pilləsi 0–4 | Kömək trendi |
| yazılan bacarıq (yazılıdırsa yazı) | danışıq / əkiz ayrımı |
| ekran və rejim | gələcək təhlil |
| göstərilən versiya: review, kanal, üz, əsas, əkiz | transfer |
| səhv növü və `focus` | təkrarlanan səhv |

- Yoxlanmadı və texniki hal sətir yazmır. Yalnız günlük sayğac artır.
- Harada yazılır:
  - Nəticə detalları `store()`-un təkrar budağında toplanır (`DesignLesson.tsx:729–733`).
  - Sətir `next()`-də yazılır, `recordResult`-dan əvvəl (`DesignLesson.tsx:656`). Ara və köhnə pillə o anda cədvəldən oxunur (`reviewStore.ts:45–49`).
- İlk versiyada 1 / 7 / 30 faizlərinə yalnız gündəlik təkrarda vaxtı çatmış maddələr düşür (təklif). Əlavələr və "Bir az da məşq" qeyd olunur, amma faizə girmir. "Bir az da məşq" səhvdən dərhal sonradır, ara 0-dır.
- Sözlər sətirdə saxlanmır. Hesabat zamanı `TASK_WORDS`-dan (göstərilən versiyaya görə) çıxarılır.
- Hesab saf funksiyadır: `retention(log, today)`. Yeni yoxlayıcı `scripts/check-retention.cjs` həm hesabı, həm də hesabatın heç bir başqa store-a yazmadığını yoxlayır.

### 8.4 Nə ölçülmür

- Səslə danışıq və tələffüz. Expo Go-da danışıq yoxlanmır (`01_AUDIT.md` §6). P1 bal vermir.
- Real həyatda istifadə (brif §26-nın son sualı).
- Dərsin içindəki cavablar. Onlar öyrənmədir, yaddaş deyil. Planımın "Bu həftə" kartı günün müstəqil cavablarını artıq göstərir (`PlanScreen.tsx:148`).
- "Keçən dərsdə səhv etmişdin", "Əvvəlki bölmədən" və Bacarıq yoxlaması cavabları. İlk versiyada qeydə düşmür.
- Tapşırıq arada başqa yerdə görünübsə (məs. Bacarıq yoxlamasında), "ara" bunu bilmir.
- Dinləmədə "Mətni göstər" bu gün Yoxlanmadı yazılır (`DesignLesson.tsx:866–869`). Belə cavablar hesabdan çıxır, dinləmə faizi bir az yaxşı görünə bilər. Sual 15 "Köməklə" olarsa, onlar hesaba düşər.
- Tətbiqi açmayan öyrənən ölçülmür.
- Qeyd yalnız bu telefondadır. Tətbiq silinəndə itir. Keçmişə doğru doldurulmur.
- Transfer təmiz ölçü deyil: tapşırıqların çətinliyi fərqlidir. Ona görə "ilkin" yazılır.
- Kataloq §8 danışıq üçün 3 rəqəm istəyir: planlaşdırılan, cəhd edilən, yoxlanmış. Bunlar dərs cavablarındandır. Yaddaş hesabatına yox, pilot hesabatına aiddir.
- Planımdakı "möhkəm (14+ gün yadda)" ölçü deyil, pillədir (`PlanScreen.tsx:144`). Yaddaş kartı ilə qarışmamalıdır (A15).

### 8.5 Ekranda (təklif, əvvəl maket)

- Yer: Planım → "İrəliləyiş" bölməsi, "Yaddaş" kartı (sual 13). İrəliləyişdə artıq "Diqqət istəyir", "Sözlər", "Bu həftə" kartları var (`PlanScreen.tsx:62–63, :128, :137, :148`).
- Planım ekranı sürüşür (`PlanScreen.tsx:65`). "Sürüşmə yoxdur" qaydası dərs ekranları üçündür (`AGENTS.md:57`). Yenə də kart qısa olmalıdır: ≤6 sətir (təxmin).
- Mətn nümunələri (X və N yer tutucudur):
  - "1 gün sonra: X% (N cavab)"
  - "1 həftə sonra köməksiz xatırladın: X% (N cavab)"
  - "1 ay sonra: hələ az məlumat (N)"
  - "Danışıq bu telefonda hələ yoxlanmır."
  - "Danışıq ifadələrini yazıda xatırladın: X% (N)"
  - "Aktiv sözlər: N · Passiv sözlər: N"
  - "Təkrarlanan səhv:" + növün adı (`src/utils/errorKinds.ts:16`)
- XP, seriya, ulduz və rəngli "bal" yoxdur.
- Yeni UI elementidir. AGENTS qaydasına görə əvvəl maket lazımdır.

### 8.6 Brif §26 sualları

| Sual | Hesabat cavab verirmi |
|---|---|
| Hazır cavab olmadan özü cümlə qura bilirmi? | qismən: Yaz və əkizdə 7 / 30 günlük müstəqil faiz |
| Xarici insanı mətnsiz başa düşə bilirmi? | bəli: Dinlə və et-də müstəqil faiz ("Mətni göstər"siz) |
| Özü söhbət başlada bilirmi? | qismən: yalnız yazıda (`W1.first`, "sən başlat" əkizi) |
| Real dialoqu davam etdirə bilirmi? | Expo Go-da yox: Mini dialoq səslə yoxlanmır |
| Yanlış anlaşılmanı düzəldə bilirmi? | zəif: "Düzəlt" (`S1.duzelt`) və `S3.duzelis` V2 xəritəsində işlənmir; yalnız "Qaralamanı düzəlt" (`W1.qaralama`) yazıda var |
| Eşitdiyi və oxuduğu məlumatdan istifadə edə bilirmi? | bəli: Dinlə və et, Oxu və et hərəkət nəticəsi |
| Sözləri başqa situasiyada işlədə bilirmi? | ilkin: transfer göstəricisi |
| Bir həftə və bir ay sonra xatırlayırmı? | bəli: 7 və 30 günlük yaddaş (qrup fərqi qeydi ilə) |
| Köməkdən getdikcə az istifadə edirmi? | bəli: Kömək trendi |
| Tələffüzü daha anlaşıqlı olurmu? | yox |
| Real həyatda daha rahat istifadə edirmi? | yox |

---

## 9. Təkrarın XP və bonusa təsiri (brif §12)

| Sistem | Bu gün | V2-dən sonra |
|---|---|---|
| XP (dərs 20, "Mükəmməl" +5, gündəlik +10, seriya, modul) | təkrar vermir (`reviewSession.ts:1–2`; `DesignLesson.tsx:295`). XP yalnız dərs bitəndə (`src/store/userStore.ts:165–200`, `src/utils/rewards.ts:3`) | dəyişmir |
| Can | təkrarda yoxdur: təkrar budağı `recordTask` çağırmadan qayıdır (`DesignLesson.tsx:729–733`) | dəyişmir |
| "Mükəmməl" bonusu | yalnız dərsdə (`userStore.ts:185`) | dəyişmir |
| Bacarıq halqası | təkrar cavabı mənbə dərsin halqasına yazılır (`DesignLesson.tsx:587–594`) | formul eyni. Əkiz yazı hissəsinə yazılır. Danışıq hissəsi təkrarla təzələnmir |
| Qaydalar, səhv növləri, söz yaddaşı, plan | təkrar cavabı yazılır (`DesignLesson.tsx:703–727`) | əkiz və yeni versiyalar da yazılır. Söz siyahısı versiyaya uyğun olmalıdır |
| İntervallar, pillə keçidi | 1 / 3 / 7 / 14 / 30, +1 / −2 | dəyişmir. 14 və 30 günlük versiyalar daha çətindir. Səhv artarsa maddələr daha tez qayıdır. Qayda eynidir, faktiki cədvəl dəyişə bilər |
| Cədvəldə maddə sayı | ən çox 568 | ən çox 714 (əkizlə) |
| Yaddaş hesabatı | yoxdur | yalnız oxuyur |

---

## 10. Yaddaşa kömək edən digər qatlar (qısa)

- **Spiral növbə** (kataloq §3; mexanika §3.3): Mini dialoqda bir növbə əvvəlki dərsin ifadəsidir. Dialoqda ən çox 1 belə növbə. Dərsin içində aralıqlı xatırlamadır.
- **Öz səhvini düzəlt** (kataloq §3): dərs sonu, könüllü, bal yazılmır. Bu gün "Bir az da məşq"də öyrənənin səhvi yalnız sessiyanın yaddaşında qalır (`DesignLesson.tsx:708–709`; `docs/AGILLI_OYRENIM.md:124`). Səhv mətnini 14 gün saxlamaq məxfilik qərarıdır (A14).
- **Səhnəyə qayıt** (kataloq §3, mexanika §4.3): bölmə səhnəsi dərslərdə və təkrarda qayıdır. Sabit səhnə xatırlamağa dayaqdır. Fakt hovuzu dəyişikliyi səhnənin içində edir.
- **Sessiya sırası** (ilkin yaddaş təklifi): seçilmiş tapşırıqlar elə düzülür ki, eyni ekran+rejim və eyni bacarıq yan-yana gəlməsin. Seçim dəyişmir, yalnız sıra. Bacarıq yoxlamasında oxşar qayda artıq var (`skills.ts:135–140`). Mexanika təkrar sessiyasını müxtəliflik qaydalarından azad edir (mexanika §5.7). Ona görə bu könüllüdür (A17).
- Adaptiv seçim (zəif bacarıq, Kömək asılılığı və s.) ayrıca sənəddədir: `ADAPTIV_OYRENME_PLANI.md`.

### İlkin yaddaş təklifindən nə qaldı

| Təklif | Qərar | Səbəb |
|---|---|---|
| Versiya pilləkəni | qaldı | intervallara toxunmur |
| Məqsəd sətri 7 gündə köçsün | 14 gün, tam gizlənmir | yaşlı öyrənən çaşa bilər (hakim rəyi, kataloq §3) |
| "Köməklə düz" pilləni qaldırmasın | rədd edildi | dondurulmuş təkrar məntiqidir |
| Fakt hovuzu bütün personajlarla | yalnız adsız tanış | kanon ziddiyyətləri (sual 5) |
| Danışıq təkrara yazılı yolla (568 → 714) | qaldı, sual 1 | istifadəçi qərarı |
| Fərqi eşit, 7 cüt, ≥4 hədəf | 3 cüt, ≥3 hədəf | kataloq və mexanika |
| Yaddaş hesabatı, yeni yerli qeyd | qaldı, ayrıca | bal və XP-yə toxunmur |
| Kömək asılılığı qaydası | açıq sual | kataloqda qərar yoxdur |

---

## 11. Risklər

| Risk | Nə olur | Nə edirik |
|---|---|---|
| Danışıq Expo Go-da yoxlanmır | əkiz yazı sayılır; danışıq yaddaşı ölçülmür | hesabatda açıq yazılır; proxy ayrıca işdir (sual 2) |
| Danışıq kartı təkrarda göstərilsə | Yoxlanmadı → verdikt yoxdur → maddə hər gün qayıdır | Expo Go-da danışıq təkrarı yalnız əkizlə |
| `early` təkrar dərsində doğrudur (`DesignLesson.tsx:298`, `reviewSession.ts:55–56`) | danışıq kartında nümunə açıq görünər, cavab "Köməklə" olar | təkrarda nümunə həmişə sönük |
| Bir əkiz 5 dəfə təkrarlanır | danışıq ifadəsi yenə əzbərlənir | ikinci əkiz (A2) |
| Köhnə dərslərin danışıq maddələri girmir (`reviewSession.ts:134`) | köhnə öyrənəndə danışıq yenə təkrarsız qalır | bir dəfəlik əlavə və ya yalnız yeni dərslər (A3) |
| Əkiz sahəsi və rejim adları sənədlərdə fərqlidir | kod yazanda qarışıqlıq | bir sahə adı və bir rejim adı (A1) |
| Siyahı uzanır (568 → 714) | gecikən maddə çoxalır | sessiya ölçüsü plandan gəlir, intervallar dəyişmir |
| Çətin versiyalar səhvi artırır | maddələr 14 ↔ 3 gün arasında gedib-gələ bilər | hesabat göstərər; qayda dəyişmir |
| Fakt hovuzu kiçikdir | fırlanma 2 fakt arasında qalır | 2-dən az alternativdə fırlanma yoxdur |
| Səs rolu danışanı düz göstərmir (`d1_c03`) | adlı personajın faktı fırlana bilər | "adsız tanış" siyahısı əl ilə təsdiqlənir |
| Öyrədilməmiş söz hovuz sətrində | qayda pozulur | `check-taught` hovuz sətirlərini də oxuyur |
| Səhv səs (səs = kimlik) | kişi adına qadın səsi və s. | eyni rol, eyni cins |
| Söz siyahısı versiyaya uyğun deyil | söz yaddaşı yanlış sözə kredit verir | hər versiyaya `TASK_WORDS` |
| 30 günlük əsas versiyada dərsə istinad | təkrarda "bu dərs" kimi sətir çıxır | `LOCAL_REF` olarsa review |
| `hintAssists` tapşırıqları (sual 16) | məqsəd sətri İpucuda olanda cavab "Köməklə" olur | sual həll olunana qədər sətir ekranda qalır |
| Hesabat bal kimi qəbul edilir | öyrənən faizi "bal" sanır | bal, ulduz, seriya yoxdur; N həmişə yazılır |
| Az məlumatla faiz aldadır | 3 cavabdan 100% | N < 10 olsa faiz göstərilmir (təxmin) |
| 1 / 7 / 30 qrupları müxtəlif tapşırıqlardır | yanlış nəticə ("yaddaş artır") | qeyd hesabatın içində yazılır (§8.2) |
| Qeydin ölçüsü və məxfiliyi | telefonda yer tutur | mətn yoxdur, son ~1500 sətir (təxmin), silmək olar (A9) |
| 30 gündə hər dəfə eyni əsas versiya | uzun müddətdə yenə əzbər | əsas / review növbəsi (A11) |
| Əkiz yazı daha uzun çəkir | eyni dəqiqəyə az tapşırıq | plan öyrənənin sürətini ölçür |

---

## 12. Tətbiq sırası (təklif)

1. **Yaddaş qeydi və hesabat.** Yeni məzmun istəmir, yalnız oxuyur. İndiki təkrarın bazası ölçülür. Sonra pilləkənin təsiri onunla müqayisə olunur.
2. **Versiya pilləkəni**, U1 V2 bayrağı ilə. Əvvəl yeni məzmun istəməyən hissə: 14 gündə məqsəd sətrinin köçməsi və 30 gündə əsas versiya. Kanal və üz versiyaları yazıldıqca əlavə olunur.
3. **Yazılı əkiz** (sual 1 təsdiqlənsə). `early` düzəlişi ilə birlikdə.
4. **Fakt hovuzu**: kanon (sual 5) və sual 8 həll olunandan sonra. Əvvəl U2 lift və U3 ölkələr.
5. **Fərqi eşit**: əvvəl U2 -teen / -ty pool tapşırıqları.

Hər addım əvvəl maketlə göstərilir. Telefonda yoxlanmadan "işləyir" deyilmir.

---

## Açıq suallar

A1. **Yazılı əkiz** (sual 1) təsdiqlənirmi? Bəli olarsa, əkiz harada olsun: Yaz ekranında (Mərhələ 3 xəritəsi kimi, `W1.cavab` / `W1.ilk`), yoxsa Danış ekranında mesaj kanalı ilə (mexanika §3.0.7)? Mənim tövsiyəm: Yaz, çünki "mesaj → yaz". Sahənin və rejimlərin adı da bir olmalıdır.

A2. Hər danışıq tapşırığına ikinci əkiz yazılsınmı (əsas situasiyadan, yalnız mətn)? Onda 1–7 gündə bir mesaj, 14–30 gündə başqa mesaj gəlir.

A3. Bitmiş dərslərin danışıq maddələri bir dəfə cədvələ əlavə olunsun, yoxsa yalnız yeni bitən dərslər gəlsin?

A4. Əkiz "Keçən dərsdə səhv etmişdin", "Əvvəlki bölmədən" və "Bir az da məşq"ə də girsinmi? Kataloq yalnız gündəlik təkrarı deyir.

A5. Proxy işləyəndə təkrarda əvvəl danışıq versiyası gəlsin, əkiz isə "Yazaraq cavab ver" ilə açılsın? 7 günlük "qısa Mini dialoq" danışıq üçün yalnız onda işlənsin?

A6. Fakt hovuzu avtomatik olsun, yoxsa yalnız əl ilə yazılmış versiyalar qalsın (sual 8)? Hovuz kiçikdir (§5.2).

A7. Adlı personajın **situativ** faktı (bu gün telefonu haradadır) fırlana bilərmi? Kanon faktı deyil. Kataloq qadağan edir. Mən kanon düzələndən sonra ehtiyatla icazə verməyi təklif edirəm.

A8. Yaddaş hesabatı Planım → İrəliləyişdə olsunmu (sual 13)? 10 cavab həddi və ara qrupları (1–2, 7–13, ≥28 gün) qəbuldurmu?

A9. Yeni yerli qeyd (mətnsiz, son ~1500 cavab) qəbuldurmu? Silmək necə olsun? Qeyd: bu gün "Hesabdan çıx" yalnız əsas istifadəçi məlumatını silir (`src/app/(tabs)/profile.tsx:25`, `userStore.ts:113`); təkrar cədvəli və söz yaddaşı qalır.

A10. Kömək asılılığı qaydası olsunmu (çox kömək alan öyrənəndə məqsəd sətri gec köçür)?

A11. 30 gündə hər dəfə əsas versiya gəlsin, yoxsa əsas və review növbə ilə (Bacarıq yoxlamasındakı kimi)?

A12. 6 `hintAssists` tapşırığında məqsəd sətri sual 16 həll olunana qədər ekranda qalsınmı?

A13. Fərqi eşit: U5 on / under üçün ayrıca Fərqi eşit pool tapşırığı yazılsınmı (indi `b5_d3_p3` `L1.tap`-dır; U5-də dinləmə pool-u 6)? Başqa cütlər (his / her, this / that, E / I, G / J) əlavə olunsunmu?

A14. "Öz səhvini düzəlt" üçün yazılı səhv mətni telefonda 14 gün saxlansınmı?

A15. Planımdakı "möhkəm (14+ gün yadda)" ifadəsi qalsınmı? Bu ölçü deyil, pillədir.

A16. `goalNeeded` bayrağı tip eskizinə əlavə olunsunmu (məqsəd sətri situasiyanı aydınlaşdıranda ekranda qalır)?

A17. Təkrar sessiyasında sıra qaydası olsunmu (eyni ekran və bacarıq yan-yana gəlməsin)? Seçim dəyişmir, yalnız sıra.

A18. Dayaq köçməsi yalnız V2 ekranlarında olsun, köhnə kartlar olduğu kimi qalsın — qəbuldurmu?
