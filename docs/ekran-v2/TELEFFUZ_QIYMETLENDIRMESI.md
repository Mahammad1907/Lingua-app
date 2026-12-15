# Tələffüz qiymətləndirməsi (P1)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.
Koddan götürülən hər iddianın yanında fayl və sətir var (repo vəziyyəti: 14 Dek 2026). "Təxmin" yazılan hər rəqəm yoxlanmayıb.
Qərar sənədləri: `YENI_EKRANLAR_KATALOQU_V2.md` ("kataloq") və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` ("mexanika"). Bu sənəd onlara zidd deyil, P1-i açır. Razı olmadığım yerlər §11-dədir.
Bal, XP, bonus, bacarıq halqası, təkrar intervalları və irəliləmə qaydaları dəyişmir.

---

## 0. Qısa xülasə

- **Səsin tanınması tələffüz deyil.** BilTalk bu gün tələffüzü ölçmür. Expo Go-da danışıq cavabını da yoxlamır: hər danışıq cavabı "Yoxlanmadı" olur.
- **P1 tapşırıq deyil.** Balsız, könüllü məşqdir. Heç bir nəticə yazmır.
- **P1 bu gün qurula bilər (B variantı), serversiz.** Öz səsin, personajın səsi, Yavaş, vurğu, oxunuş. Material hazırdır: köhnə "Dinlə və təkrarla" tapşırıqlarından 46 ifadə. Hamısının səs faylı var. Yeni səs: 0.
- **"Özünü dinlə" paneli** danışıq "Yoxlanmadı" olanda açılır. Öyrənən öz səsini nümunə ilə müqayisə edir. Səhv yazılmır.
- **Real ölçmə yalnız C variantındadır:** eyni proxy-yə Azure Pronunciation Assessment əlavə etmək. Pul, server, məxfilik və aksent riski var.
- **Tələffüz heç vaxt danışıq nəticəsini "Səhv" etmir.** Aksent səhv deyil.
- **Kodda 7 problem tapıldı (§2.4).** Ən vacibləri: Bölmə 1-də 12 "niyə" mətni ölçülməmiş tələffüzü tərifləyir; 54 vurğu işarəsindən 22-si ekranda rənglənmir; maketdə "Özünü dinlə" paneli nümunəni yazılı yoxlamadan əvvəl göstərir.

---

## 1. Beş ayrı şey

Brif §4 beş anlayışı ayırır. Nümunə Bölmə 6, Dərs 2-dəndir ("Do you like tea?" və "I don't like milk." orada öyrədilir: `docs/BOLME_6_XERITESI.md:35`).

| Anlayış | Nə deməkdir | Nümunə |
|---|---|---|
| Səsin tanınması | Maşın deyilən sözləri mətnə çevirir. | Öyrənən danışır, ekranda "Do you like milk?" yazılır. |
| Qrammatika | Cümlə düz qurulubmu. | "Do you like milk?" düzdür. "You like milk?" səhvdir. Bu səhv növü xəritədədir: "You like tea?" (`BOLME_6_XERITESI.md:40`). |
| Tələffüz | Səslər və vurğu necə deyilib. | "milk" sözü zəif deyilə bilər. |
| Axıcılıq | Danışıq təbii tempdə, uzun fasiləsizdir. | Hər sözdən sonra uzun pauza olur. |
| Anlaşıqlılıq | Dinləyən insan fikri anlayırmı. | Aksentlə deyilsə də, insan "milk" sözünü anlayır. |

Vacib:
- **Tanınma tələffüz deyil.** Tanıyıcı ən ehtimallı cümləni seçir. Zəif deyilmiş söz də düz yazıla bilər. Bu ümumi müşahidədir, BilTalk-da ölçülməyib.
- **Tanınma insan anlaşıqlılığı da deyil.** "Maşın eşitdi" ilə "insan anladı" eyni şey deyil.
- Ona görə transkript uyğunluğundan tələffüz balı çıxarılmır (brif sətir 656).

**Əsas qayda.** Danışıq tapşırığının bir nəticəsi var: mətnin qrammatikası və situasiyaya uyğunluğu. Tələffüz bu nəticəni dəyişmir (brif sətir 635). "Do you like milk?" nümunəsi:
- **Bu gün (Expo Go):** "Yoxlanmadı". Səhv yazılmır.
- **B (proxy qoşulandan sonra):** tanıyıcı cümləni düz yazırsa, cavab Düz olur. Başqa söz yazırsa, öyrənən "Məni səhv eşitdi" basır və heç nə yazılmır (mexanika §3.1). Sonra yenidən danışır və ya yazır.
- **C:** P1-də "milk" sözünə "Bir də məşq et" çıxa bilər. Danışıq nəticəsi yenə dəyişmir.

---

## 2. BilTalk bu gün nəyi ölçə bilir (koddan)

### 2.1 Faktlar

| # | Fakt | Harada |
|---|---|---|
| 1 | Expo Go-da telefonun öz tanıyıcısı yoxdur. Modul tapılmasa `null` qaytarılır. | `src/utils/speechEngine.ts:7–11` |
| 2 | Tanıyıcı yoxdursa mikrofon yalnız səs yazır. Fayl (`uri`) və uzunluq ötürülür. Yazı 0.4 san-dən qısa olmamalıdır. | `src/components/design/HoldToTalk.tsx:28–31, 97` |
| 3 | Dərs ekranı bu yazını yoxlamır. Dərhal deyir: "Səsin yazıldı, amma bu cihazda yoxlanmadı. Yenidən danışa və ya yoxlanmadan davam edə bilərsən." Fayl istifadə olunmur (`_recording`). | `src/components/design/DesignLesson.tsx:972–977` |
| 4 | 6 bölmənin bütün dərsləri bu ekranla açılır. | `src/app/lesson/session.tsx:42–43`, `src/data/designLessons.ts:18` |
| 5 | Bulud tanıması (`recognizeRecording`) yalnız köhnə ekranda çağırılır. `src` boyu başqa çağırış yoxdur. | `src/components/lesson/PacketLesson.tsx:285` |
| 6 | Proxy ünvanı (`EXPO_PUBLIC_SPEECH_PROXY_URL`) repoda təyin olunmayıb: kökdə `.env` yoxdur, `app.json` və `eas.json`-da yoxdur. Ünvan yoxdursa nəticə həmişə "Yoxlanmadı". | `src/utils/cloudSpeech.ts:8–9, 20` |
| 7 | Bulud yolu Supabase-ə daxil olmuş istifadəçi istəyir. Yoxdursa "Yoxlanmadı". | `cloudSpeech.ts:22–23` |
| 8 | Etibar 0.35-dən aşağıdırsa "Yoxlanmadı". Bu, tanımanın etibarıdır, tələffüz balı deyil. | `cloudSpeech.ts:33`, `server/speech-proxy/speech-service.mjs:33` |
| 9 | Proxy README-si: "Azure Speech pilot (not production)". "This service is not a pronunciation assessment." Öyrənən mətni qiymətdən əvvəl görüb təsdiqləyir. | `server/speech-proxy/README.md:1, 3` |
| 10 | Azure F0 tarifi eyni anda yalnız 1 sorğu qəbul edir. | `README.md:7` |
| 11 | Limitlər: 2 MiB, 20 san, 1 aktiv sorğu, istifadəçiyə saatda 20 sorğu. Limit prosesin yaddaşındadır, restartda sıfırlanır. Məşğuldursa 429 qaytarılır. | `README.md:28`, `server/speech-proxy/server.mjs:29–30` |
| 12 | Server yalnız `127.0.0.1`-də dinləyir. Telefon üçün etibarlı HTTPS şlüzü lazımdır. | `server/speech-proxy/index.mjs:12`, `README.md:10` |
| 13 | Proxy Azure-dan yalnız mətn və etibar götürür (`format=detailed`). Tələffüz parametri göndərilmir və oxunmur. | `speech-service.mjs:29–37, 46–47` |
| 14 | Real iPhone, real Azure açarı və canlı server ilə yoxlanmayıb. | `README.md:30` |
| 15 | Danışıq tapşırıqları gündəlik təkrara düşmür. | `src/data/reviewSession.ts:27–28` |
| 16 | Danışıq tapşırıqları dərsdə məcburi deyil (optional). | `src/utils/designLesson.ts:109–114` |
| 17 | Dev build-də telefonun tanıyıcısı mətni dərhal qiymətləndirir. Öyrənən mətni təsdiqləmir. | `HoldToTalk.tsx:28` (`autoSubmit: true`), `DesignLesson.tsx:909–912` |

**Nəticə:** bu gün Expo Go-da nə tələffüz, nə də danışıq ölçülür. Proxy qurulsa belə, dərs ekranı ona qoşulmayıb (fakt 3 və 5).

### 2.2 Kim nəyi ölçür

| Yol | Tanıma | Qrammatika | Tələffüz | Axıcılıq | Anlaşıqlılıq |
|---|---|---|---|---|---|
| Expo Go, bu gün | yox | yalnız yazılı yolda | yox | yox | yox |
| Dev build, telefonun tanıyıcısı | bəli (mətn) | bəli | yox | yox | yox |
| B: proxy + dərs ekranı qoşulub | bəli (Azure mətni, öyrənən təsdiqləyir) | bəli | yox | yox | yox (yalnız zəif əvəz, §9) |
| C: + Azure Pronunciation Assessment, yalnız P1-də | bəli | bəli | en-US nümunəsinə yaxınlıq | fasilələr | yox |

Dev build sətri telefonda yoxlanmayıb. Anlaşıqlılığı heç bir maşın yolu birbaşa ölçmür (§9).

### 2.3 P1 üçün artıq olanlar (təkrar işlədilir)

| Nə | Harada | Qeyd |
|---|---|---|
| 27 "Dinlə və təkrarla" tapşırığı + 27 review versiyası = 54 element, **46 fərqli ifadə** | inventar: B1 6, B2 4, B3 6, B4 5, B5 4, B6 2 tapşırıq | Hər ifadənin səs faylı var: 54-ün hamısı `src/data/audioFiles.ts` və ya `src/data/remoteAudioFiles.ts` açarlarında tapıldı (skriptlə yoxlandı). |
| Vurğu, qeyd, oxunuş sahələri | `src/data/designLessonTypes.ts:119–121` (`repeat: { stress, note, reading }`) | Hər 54 elementdə doludur. |
| İfadə kartı: vurğu rəngi, oxunuş, qeyd | `src/components/design/TaskScreens.tsx:857–864` (`PhraseCard`) | Vurğu xətası var (§2.4, P-2). |
| Oxunuş: **th** qalın | `TaskScreens.tsx:866–869` (`Reading`) | |
| Sürət düyməsi 1 → 0.75 → 0.5 → 1.25 | `DesignLesson.tsx:207–212` | Etiket 0.75, real sürət 0.7 (`:84`, `src/utils/lessonAudio.ts:36`). Ton düzəlişi açıqdır (`lessonAudio.ts:46`). |
| "Yavaş dinlə" düyməsi (tısbağa ikonu) | `TaskScreens.tsx:128–133` | Dərs ekranında işlədilmir: `SayBubble`-un `onSlow` sahəsini heç kim ötürmür (`:136, :146`). |
| Səs faylı personajın öz səsi ilə | `lessonAudio.ts:12–17` (`audioFor`) | Bölmə 5+ faylları yüklənir. Yüklənməyibsə telefonun ümumi səsi oxuyur (`src/utils/remoteAudio.ts:1–3`). |
| Öz səsini yaz və dinlə | `src/components/VoicePractice.tsx:22–26, 158` ("▶ Özümü dinlə") | Köhnə komponent, nümunə kimi. Nümunə açılanda cavab "köməklə" olur (`:161`). |
| Söz kartında oxunuş | `designLessonTypes.ts:219–220` (`reading`), lüğətdə `usageNote` və `reading` (`:254`) | Məs. Bölmə 1-də 20 söz kartı var. |
| Öyrənənin öz siyahısı (ulduz) | `src/store/rulesStore.ts:12, 51–55` (`starred`) | "Çətin sözlərim" üçün nümunə. |
| Faylı silmək | `remoteAudio.ts:12, 78` (`expo-file-system`, `File.delete`) | P1 yazılarını silmək üçün. |
| Dürüst mətnlər | `VoicePractice.tsx:169`: "Səsin serverə göndərilmir. Bu məşq avtomatik tələffüz qiyməti vermir." · `src/components/lesson/PacketExam.tsx:89`: "Tələffüz balı hesablanmır." | Olduğu kimi işlədilə bilər. |

### 2.4 Tapılan problemlər

**P-1. 12 "niyə" mətni ölçülməmiş tələffüzü tərifləyir (Bölmə 1).**
Düz cavabdan sonra `task.why` göstərilir (`DesignLesson.tsx:1301`). Düz cavab yalnız mətn uyğunluğudur (`rule.exact`). Amma mətn tələffüzü tərifləyir:

| ID | Tapşırıq / review | Mətn | Fayl |
|---|---|---|---|
| d2_c06 | tapşırıq / review | "Ayrı-ayrı sözlər birlikdə səsləndi." / "Qısa forma düzgün səsləndi." | `src/data/unit1/lesson2.ts:94, 99` |
| d3_c07 | tapşırıq / review | "İfadə axıcı səsləndi." / "Sual axıcı səsləndi." | `unit1/lesson3.ts:91, 96` |
| d4_c08 | tapşırıq / review | "Cavab axıcı səsləndi." / "Sual axıcı səsləndi." | `unit1/lesson4.ts:107, 112` |
| d5_c04 | tapşırıq / review | "“th” səsi alındı." (ikisində də) | `unit1/lesson5.ts:46, 51` |
| d6_c07 | tapşırıq / review | "Vurğu düzgün yerdə idi." (ikisində də) | `unit1/lesson6.ts:90, 95` |
| d7_c07 | tapşırıq / review | "Vurğu düzgün yerdə idi." (ikisində də) | `unit1/lesson7.ts:69, 74` |

Bu gün Expo Go-da görünmür, çünki cavab "Yoxlanmadı" olur. Amma tanıma qoşulan gün görünəcək. Bölmə 2–6-da mətnlər "Cümləni dedin; …" formasındadır və tələffüz iddia etmir. Təklif olunan mətnlər §8-dədir.

**P-2. 54 vurğu işarəsindən 22-si ekranda rənglənmir.**
`PhraseCard` vurğunu yalnız tam söz kimi və böyük-kiçik hərfə həssas axtarır (`TaskScreens.tsx:858`, `\b…\b`). Heca ilə yazılan vurğu tapılmır. Eyni ifadəni skriptlə 54 elementə tətbiq etdim. Telefonda baxılmayıb.
- 13 tapşırıq ID-si: u2d1b_c03, u2d7a_c07, u3d2a_c07, u3d2b_c09, u3d3a_c15, u3d3b_c07, u3d7_c15, u4d2a_c07, u4d2b_c11, u4d7_c13, u4d7_c15, u6d4_c03, u6d6_c04.
- Nümunələr: "Seven, eight, nine." — vurğu "seven" (kiçik s, cümlədə böyük S). "I'm hungry." — vurğu "hun". "Thirteen, fourteen, fifteen." — vurğu "teen".
- Bölmə 1-də hamısı işləyir (vurğu tam sözdür).

**P-3. Məzmunda 2 kiçik xəta.**
- u4d7_c13 ("She's an engineer."): vurğu `an` yazılıb. Ekranda artikl rənglənir. Halbuki vurğu "engineer" sözündədir. Qeydin özü düzdür ("an engineer bir nəfəsdə").
- `unit1/lesson7.ts:47`: "Say that again, please." oxunuşu `sey thət əgen` yazılıb, **th** işarəsi yoxdur. Qayda `designLessonTypes.ts:219`-dadır: Azərbaycan dilində hərfi olmayan səs **th** ilə işarələnir.

**P-4. Qaydalar ekranında "Tələffüz" qrupunun gücü tələffüzsüz hesablanır.**
Qrup adı "Tələffüz"dür (`src/data/rules.ts:17`). Bu qrupda 4 qayda var: `rules.ts:33–34` (th, eight/nine), `src/data/unit4/lesson7.ts:312` və `src/data/unit5/lesson1.ts:372` (a/an). Qaydanın gücü izah kartından sonrakı tapşırıqlardan yığılır (`rules.ts:72–84`, `rulesStore.ts:56–62`). Bunlar seçim, yazı və cütləmədir. Ekran "güclü" göstərə bilər (`src/components/rules/RulesScreen.tsx:58`), amma tələffüz ölçülməyib.

**P-5. Dev build-də tanıma xətası "Səhv" ola bilər.**
Telefonun tanıyıcısı mətni təsdiqsiz qiymətləndirir (fakt 17). Tanınan mətn tipik səhv variantına düşsə, cavab Səhv yazılır (mexanika §1.2, `designLesson.ts:255–258`). Məsələn, "thirteen" "thirty" kimi eşidilsə. Bu, brifin "tələffüz səhv etməsin" qaydasını poza bilər. Bulud yolunda təsdiq addımı var (`PacketLesson.tsx:348`). Telefonun tanıyıcısında da olmalıdır (§10).

**P-6. "Özünü dinlə" maketində nümunə yazılı yoxlamadan əvvəl görünür.**
S1 maketinin H ekranında nümunə mətni ("No, thanks. I'm full.") "Yazaraq yoxlat" düyməsinin yanındadır. Öyrənən nümunəni oxuyub köçürə bilər və cavab müstəqil sayılar. Bu, "situasiya cavabı vermir" qaydasına ziddir. Təklif §4.3-dədir.

**P-7. Bir köhnə mətndə "AI" sözü var.**
`src/components/VoiceChatLesson.tsx:121`: "…Bu, tələffüz balı və sərbəst AI söhbəti deyil." Mənası düzdür, amma qayda "AI" sözünü heç işlətməməkdir (`docs/AGILLI_OYRENIM.md:4`).

---

## 3. Qərar: P1 balsız könüllü məşqdir

Kataloq və mexanika bunu qərara alıb (kataloq §2, mexanika §3.7). Səbəblər:
- Brif "Dinlə və təkrarla"nı köhnə mexanika kimi çıxarır (brif sətir 31). Amma "Tələffüzü dinləmə imkanı saxlanılsın" deyir (sətir 35). P1 bu imkanın yeridir.
- 27 köhnə "dinlə və təkrarla" tapşırıq ID-si yeni rejimlərə keçir: 22-si "Növbə sənindir" (`S1.novbe`), 3-ü `S1.basla`, 1-i `S1.cavab`, 1-i `S3.budaq`. Öyrənən başqa adamın başqa cümləsini eşidir, sonra öz cümləsini deyir. Tələffüz işi P1-ə keçir (mexanika §3.1).
- BilTalk tələffüzü ölçə bilmir. Ölçülməyən şeyə bal vermək olmaz.
- "Bir tapşırıq = bir nəticə = bir bacarıq". P1 ikinci nəticə yaratmamalıdır.
- Brif özü icazə verir: P1 məcburi dərs ekranı olmaya bilər (sətir 666).

**P1 nə yazır: heç nə.** `TaskRecord`, halqa, XP, can, gündəlik təkrar, səhv növləri, qaydalar, söz yaddaşı — heç birinə. Planımdakı "görülən / cəmi tapşırıq" sayına da düşmür (`docs/AGILLI_OYRENIM.md:180`).
Yeganə istisna (təklif, sual 4): öyrənənin özü işarələdiyi "Çətin sözlərim" siyahısı. Yalnız telefonda qalır, təkrar intervallarına toxunmur.

**P1 harada yoxdur:** imtahan və bacarıq yoxlaması. Orada Kömək yoxdur (mexanika §2.5).

---

## 4. "Özünü dinlə" paneli

Kataloq bunu qəbul edib (kataloq §3). Mexanika onu Danış ekranının `unverified` vəziyyəti kimi yazır (mexanika §3.1, addım 6).

### 4.1 Nə vaxt açılır

- Danışıq növbəsi "Yoxlanmadı" ilə bitəndə: Danış, Soruş və et sualı, Mini dialoq növbəsi. Bu gün Expo Go-da hər danışıq cavabında.
- Proxy işləyəndə: səs tanınmayanda və ya öyrənən "Məni səhv eşitdi" basanda.
- Nəticə yazıldıqdan sonra (Düz, Köməklə, Səhv): nəticə panelində kiçik "Öz səsini dinlə" linki. Pulsuzdur, nəticəni dəyişmir (mexanika §2.4).
- İmtahan və bacarıq yoxlamasında: yalnız "Sənin səsin ▶". Nümunə və P1 linki yoxdur.

### 4.2 Görünüş (S1 maketi, H ekranı)

| Sıra | Məzmun | Hündürlük (təxmin) |
|---|---|---|
| Başlıq | "Yoxlanmadı" — neytral boz. Qırmızı yox. | 28 |
| Mətn, 2 sətir | "Səsin bu telefonda yoxlanmadı. Özünü nümunə ilə müqayisə et." | 44 |
| Səs sırası | "SƏNİN SƏSİN ▶ 0:03" · "NÜMUNƏ ▶" · sürət düyməsi | 64 |
| Düymələr | "Yenidən danış" · "Yazaraq yoxlat" · əsas düymə "Yoxlanmadı ilə davam et" | 112 |
| Link | "Tələffüz məşqi" (P1) | 32 |

Cəmi ~280 dp (təxmin). Səhnə kiçilir, ekran sürüşmür (AGENTS.md:57).

### 4.3 Qaydalar

1. **Panel heç nə yazmır.** "Davam et" → `settleUnverified` (mövcud, `DesignLesson.tsx:748`). "Yazaraq yoxlat" → yazılı yol, `written` (`:957`). "Yenidən danış" → mikrofon.
2. **Nümunə və yazılı yol (təklif, sual 2).** P-6-ya görə: öyrənən "NÜMUNƏ ▶" basıbsa, sonrakı yazılı cavab "Köməklə" sayılır. Bu, Nümunə pilləsidir (help 4, mexanika §2.1). Köhnə kodda eyni məntiq var: `VoicePractice.tsx:161`. Nümunənin mətni yalnız ▶ basılanda görünür. Panel bunu bir sətirlə deyir: "Nümunəni dinləsən, yazılı cavab köməklə sayılır."
3. **P1 linki əvvəl tapşırığı bağlayır.** Link = "Davam et" + P1. Yəni əvvəl "Yoxlanmadı" yazılır, sonra P1 açılır. Beləcə P1 heç vaxt nəticəsi yazılmamış tapşırığın cavabını açmır.
4. **Öz səsin.** `HoldToTalk` faylıdır. B-də heç yerə göndərilmir. Tapşırıq bağlananda silinir. İndi fayl sadəcə atılır (`DesignLesson.tsx:972`, `_recording`). Saxlanmalı, sonra silinməlidir.
5. **Yavaş.** Mövcud sürət düyməsidir. Etiket 0.75, real sürət 0.7 (`DesignLesson.tsx:84`). Expo Go-da işlədiyi telefonda yoxlanmalıdır (kataloq §6).
6. **Rəng neytraldır.** Yaşıl və qırmızı yoxdur, çünki cavab qiymətlənməyib (AGENTS.md:55). Dinləmə ikonu hər yerdə ▶-dir.
7. **Nümunə personajın öz səsidir** (`audioFor`, `lessonAudio.ts:12–17`). Bölmə 5–6-da fayl yüklənməyibsə telefonun ümumi səsi oxuyur (`remoteAudio.ts:1–3`). Bunun necə görünəcəyi sual 11-dir.

### 4.4 Xüsusi hallar (mövcud mesajlar)

| Hal | Mesaj | Harada |
|---|---|---|
| Mikrofon icazəsi yoxdur | "Mikrofon icazəsi verilmədi. Telefon ayarlarında icazəni aç." Panel açılmır, "Yazaraq cavab ver" qalır. | `HoldToTalk.tsx:114–115` |
| Yazı çox qısadır | "Yazı çox qısa oldu. Mikrofonu basılı saxlayıb danış." | `HoldToTalk.tsx:98` |
| 7 san səs yoxdur | "Səs eşidilmədi. Yenidən cəhd et." | `HoldToTalk.tsx:107` |
| Dev build tanıyıcısı | Fayl olmaya bilər (`uri` məcburi deyil). Onda "Sənin səsin" düyməsi görünmür. | `src/utils/speechTurn.ts:2` |

---

## 5. P1 — Tələffüz məşqi

### 5.1 Haradan açılır

Kataloqa görə nəticə panelindən və Planımdan. Üstəlik "Özünü dinlə" panelindən (§4.3-3).
- **Nəticə panelindən:** həmin tapşırığın ifadəsi + dərsin 1–4 ifadəsi. "Növbə sənindir" tapşırığında P1 eşidilən cümləni göstərir (öyrənənin cavabını yox). Mexanika bu cümlənin heç bir qəbul olunan cavaba bərabər olmamasını tələb edir (§3.1).
- **Planımdan:** keçilmiş dərslərin ifadələri və "Çətin sözlərim". Planım ekranı `src/components/plan/PlanScreen.tsx`-dir (marşrut `src/app/analysis.tsx:4`).
- **Qayda:** yalnız keçilmiş dərsin ifadəsi. Bölmədə öyrədilməmiş ingiliscə yoxdur.
- Ekran yeni növdür: əvvəl maket (AGENTS.md:56).

### 5.2 Ekran (bir ekran, sürüşmə yox)

| Sıra | Məzmun | Hündürlük (təxmin) |
|---|---|---|
| Başlıq | Bağla · "Tələffüz məşqi" · 1/5 | 52 |
| Dürüstlük sətri | "Məşqdir. Bal yazılmır. Tələffüz ölçülmür." | 24 |
| İfadə kartı | İfadə, vurğu rənglə · oxunuş (**th** qalın) · 1 sətir qeyd | 130 |
| Nümunə sırası | Personajın şəkli · ▶ · sürət düyməsi | 56 |
| Mikrofon | Basılı saxla və de | 120 |
| Müqayisə sırası | "Sənin səsin ▶" · "İlk cəhdin ▶" · ulduz ("Çətin sözlərimə") | 56 |
| Aşağı düymə | "Növbəti" və ya "Bitir" | 56 |

Cəmi ~494 dp + boşluqlar ~42 = ~536 dp (təxmin). Ortaq qabığın ~568 dp sahəsinə sığır (kataloq §5).

Nümunə ifadə kartı (Bölmə 3, u3d2a_c07, mövcud məlumat):
- İfadə: "I'm from Georgia." — "Geor" rənglə.
- Oxunuş: "aym fram corcə".
- Qeyd: "Georgia — “corcə”: iki “c” səsi var."

### 5.3 Axın

1. İfadə görünür. Öyrənən ▶ basır, nümunəni dinləyir. İstəsə sürəti dəyişir.
2. Mikrofonu basıb deyir. Qiymət yoxdur.
3. "Sənin səsin ▶" və "Nümunə ▶" — növbə ilə dinləyir.
4. İstəsə yenidən deyir. İlk yazı "İlk cəhdin" kimi qalır, sonuncu "Sənin səsin" olur.
5. İstəsə ulduz qoyur: söz "Çətin sözlərim"ə düşür.
6. "Növbəti" və ya "Bitir". Çıxanda bütün yazılar silinir.

### 5.4 Brifin 9 imkanı

| İmkan | B (serversiz, indi qurula bilər) | C (Azure ölçməsi ilə) |
|---|---|---|
| Öz səsini dinlə | Telefondakı yazı | Eyni |
| Personajın səsini dinlə | 46 ifadənin faylı var | Eyni |
| Normal sürətlə dinlə | 1× | Eyni |
| Yavaş dinlə | 0.75 (real 0.7) və 0.5 | Eyni |
| Çətinlik olan sözü gör | Məzmundan: vurğu, oxunuş, qeyd. Mətn: "Bu söz çox öyrənən üçün çətindir." Öyrənənin səsinə görə deyil. | Azure söz səviyyəsində: "Bu sözü bir də məşq et" |
| Vurğunu öyrən | Vurğu işarəsi (P-2 düzələndən sonra heca ilə) | Vurğu ölçməsi (prosody) en-US üçün ola bilər, yoxlanmalıdır |
| Yenidən məşq et | Limitsiz, heç nə yazılmır | Proxy sorğu limiti var (§7.5) |
| Əvvəlki və sonrakı səsini müqayisə et | Eyni seansda: ilk və son yazı | Üstəlik iki ölçmənin fərqi (rəqəmsiz) |
| Fərdi çətin sözlər siyahısı | Öyrənən özü ulduz qoyur, telefonda | Azure təklif edir, öyrənən təsdiqləyir |

Bir dizayner istiqaməti "Yoxlanmadı və ya səhv olan danışıq sətirləri çətin sözlərdir" təklif etmişdi. Mən bunu qəbul etmirəm: "Yoxlanmadı" çətinlik deyil, səhv isə qrammatikadır.

### 5.5 Material: yeni səs 0

| Bölmə | Fərqli ifadə | Nümunələr |
|---|---|---|
| 1 | 12 | "Thank you." · "Excuse me." · "Say that again, please." |
| 2 | 8 | "Three, please." · "Thirteen, fourteen, fifteen." · "A, E, I, O, U." |
| 3 | 12 | "I'm from Georgia." · "I'm Azerbaijani." · "I'm from Istanbul, but I live in Baku." |
| 4 | 7 | "This is my father." · "This is my daughter." · "She's an engineer." |
| 5 | 5 | "It's an umbrella." · "Here it is!" · "They're in your bag." |
| 6 | 2 | "I'm hungry." · "It's delicious!" |
| Cəmi | **46** | Hamısının faylı var (§2.3). |

- **Minimal cütlər** yalnız öyrədilmiş sözlərlə: -teen / -ty (Bölmə 2, Dərs 7: "thirteen" — "thirty", "fifteen" — "fifty"; `docs/BOLME_2_XERITESI.md:84–85, 90`). "tree" və "sun" bölmələrin dərs məlumatında yoxdur ("sun" yalnız şərhdədir: `unit4/lesson2b.ts:4`). Ona görə "three — tree", "son — sun" cütləri olmur.
- Bölmə 6-da cəmi 2 ifadə var. Söz kartlarının mövcud səsləri ilə artırmaq olar (sual 13). Hansı faylların olduğu Mərhələ 3-də yoxlanmalıdır.
- Bölmə 5–6 faylları telefona yüklənir (`lessonAudio.ts:1–3`). İnternet yoxdursa nümunə telefonun ümumi səsi ilə ola bilər (sual 11).

---

## 6. Azərbaycanlılar üçün tipik səs çətinlikləri (Bölmə 1–6)

Mənbə: `docs/AZ_OYRENEN_SEHVLERI.md:32–42` (yalnız Bölmə 1, "ilkin" siyahı, `:7`), bölmə xəritələri və məzmundakı qeydlər. Heç biri öyrənənlərlə ölçülməyib.

| # | Çətinlik | Niyə | Nümunə (öyrədildiyi yer) | Mövcud məzmun |
|---|---|---|---|---|
| 1 | **th** → t / s / d / z | Azərbaycan dilində bu səslər yoxdur | "Thank you." (B1 D5) · "three" (B2 D1) · "this", "father", "mother" (B4) · "They're in your bag." (B5 D4) | `AZ_OYRENEN_SEHVLERI.md:36`, `src/data/explainCards.ts:85–88`, `BOLME_4_XERITESI.md:26`, `BOLME_5_XERITESI.md:61` |
| 2 | **w** → v | /w/ səsi yoxdur | "What's your name?" (B1 D3) · "You're welcome." (B1 D5) · "one" (B2) · "where", "wallet", "work" (B5) · "water" (B6) | `AZ_OYRENEN_SEHVLERI.md:37`, `BOLME_5_XERITESI.md:49, 89`, `BOLME_6_XERITESI.md:31`, `unit5/lesson7.ts:265` |
| 3 | Vurğunu son hecaya qoymaq | Azərbaycan dilində vurğu çox vaxt sondadır | "Excuse me." · "Sorry!" (B1 D6) · "I don't understand." (B1 D7) · "seven", "eleven" (B2) · "American" (B3) · "teacher" (B4) · "umbrella" (B5) · "salad", "lemons" (B6) | `AZ_OYRENEN_SEHVLERI.md:38`, repeat qeydləri, `usageNote` (məs. `unit2/lesson1b.ts:171`, `unit6/lesson5.ts:256`) |
| 4 | **-teen / -ty** | Vurğu və son səs fərqi; rəqəm dəyişir | "thirteen" — "thirty" (B2 D7) | `BOLME_2_XERITESI.md:84–85, 90`, u2d7a_c07 qeydi |
| 5 | Yazıya görə oxumaq | Azərbaycan dili yazıldığı kimi oxunur | "eight" (gh oxunmur) · "daughter" · "friend" · "key" ("kei" yox) · "coffee" · "orange" · "Georgia", "Germany" (G = "c") | `explainCards.ts:93–99` ("Bəzi rəqəmlər yazıldığı kimi oxunmur"), `BOLME_5_XERITESI.md:30`, `BOLME_6_XERITESI.md:31, 49`, `unit3/lesson2a.ts:135` |
| 6 | Zəif formalar, birləşmə | Qısaltma və zəif "ə" tanış deyil | "I'm" (bir heca, B1 D2) · "Nice to meet you." (cümlə vurğusu, B1 D3) · "It's a pen." · "It's an umbrella." · "Here it is!" (B5) | `AZ_OYRENEN_SEHVLERI.md:39–40`, B5 repeat qeydləri |
| 7 | Saitin uzunluğu və keyfiyyəti | Qısa/uzun "i" fərqi yoxdur; "u" bəzən "a" kimidir | "live" (qısa i) — "speak" (uzun i) (B3 D8) · "cheese" (B6) · "son", "but", "hungry" | u3d8_c13 qeydləri, `BOLME_6_XERITESI.md:58`, `unit4/lesson2b.ts:277` |
| 8 | Hərf adları | Azərbaycan/rus hərf adları qarışır | E — I, A — E, G — J, H, W, R (B2 D3) | `BOLME_2_XERITESI.md:52` |
| 9 | Son samitin karlaşması | Kataloq bunu çətin cütlərə daxil edib | "bag", "bed" (B5) | Kataloq §5 P1. Repoda başqa mənbə tapmadım: ümumi müşahidədir, yoxlanmalıdır. |

**Prioritet (təklif).** Anlaşıqlılığı ən çox pozan çətinliklər əvvəl gəlir:
1. **-teen / -ty** — rəqəm dəyişir. Kataloqda "Fərqi eşit" də buna görədir ("Düzəlt" rejimi xəritədə işlənmir).
2. **Söz vurğusu** — çoxhecalı sözdə səhv vurğu sözü tanınmaz edə bilər.
3. **th** və **w** — çox vaxt anlaşıqlılığı pozmur. Beynəlxalq ingilis dili tədqiqatlarında belə müşahidə var. BilTalk-da yoxlanmayıb.

**Aksent səhv deyil** (brif sətir 664). P1-də heç bir səs "səhv" adlanmır. Mətn həmişə "belə də deyə bilərsən" tonundadır.

---

## 7. Azure Pronunciation Assessment (yalnız C)

**Diqqət:** bu bölmədəki Azure məlumatı bu işdə Microsoft-un rəsmi sənədindən yenidən oxunmayıb. Sənəd saytı açılmadı. Məlumat axtarış nəticələrindən və ümumi bilikdən yazılıb. Qurmadan əvvəl rəsmi sənəddə yoxlanmalıdır.

### 7.1 Nədir

- Eyni Azure Speech xidmətinin funksiyasıdır. Proxy-nin indi işlətdiyi qısa səs REST API-si ilə işləyir.
- Sorğuya əlavə başlıq qoşulur. Başlıqda kodlanmış (base64) JSON parametrləri olur: nümunə mətn, bal şkalası, dəqiqlik səviyyəsi (fonem, söz və ya bütün mətn).
- Nümunə mətn (reference text) lazımdır. Yəni öyrənənin nə deməli olduğu əvvəlcədən bilinməlidir.
- Qaytardığı ballar: dəqiqlik (accuracy), axıcılıq (fluency), tamlıq (completeness) və ümumi bal. Söz səviyyəsində: buraxılmış, artıq və ya fərqli deyilmiş söz.
- Vurğu və intonasiya ölçməsi (prosody) yalnız en-US üçün ola bilər. Yoxlanmalıdır.
- Səs ən çox 30 san ola bilər (axtarış nəticəsi). Proxy indi 20 san-lə məhdudlaşdırır (`speech-service.mjs:5`, `README.md:28`).

### 7.2 Nə əlavə edər, nə etməz

| Əlavə edər | Etməz |
|---|---|
| İfadənin hansı sözü nümunədən uzaqdır | İnsan anlaşıqlılığını ölçmür |
| Fasilələr (axıcılıq) | Qrammatikanı və situasiyanı yoxlamır |
| Bütün sözlər deyildimi (tamlıq) | Aksenti "neytral" qiymətləndirmir: en-US modelinə yaxınlığı ölçür. Azərbaycan aksenti anlaşıqlı olsa da balı aşağı sala bilər. |
| "Çətin sözlərim" üçün təklif | Sərbəst cavabda (nümunə mətn yoxdur) etibarlı işləmir. Mətnsiz rejim var, amma yoxlanmalıdır. |
| Əvvəl/sonra müqayisəsi üçün ölçü | Expo Go problemini həll etmir: əvvəl B-dəki qoşulma lazımdır |

### 7.3 Proxy-də nə dəyişər (yalnız plan)

1. `server.mjs:14` indi yalnız `/v1/speech/transcribe` yolunu qəbul edir. Ayrıca yol əlavə olunur: məsələn, `/v1/speech/pronunciation`. Öz limiti olur.
2. Tətbiq nümunə mətni göndərir (yeni başlıq, qısa, yalnız ingiliscə).
3. `speech-service.mjs:47` sorğusuna tələffüz başlığı əlavə olunur.
4. `parseAzureResult` (`:29–37`) balları oxuyur və qaytarır.
5. `cloudSpeech.ts`-də ayrıca funksiya: məsələn, `assessPronunciation()`. `recognizeRecording` dəyişmir. Beləcə qiymətli tapşırıq heç vaxt tələffüz məlumatı almır. "Tələffüz nəticəni dəyişmir" qaydası kodla qorunur.
6. `speech.test.mjs`-də saxta Azure cavabı ilə test.

### 7.4 Öyrənən nə görür (C)

- Yalnız P1-də. Heç vaxt dərs tapşırığında.
- Rəqəm, faiz, ulduz yoxdur (təklif, sual 9).
- Sözlər çip kimi: "Nümunəyə yaxın" (neytral) və ya "Bir də məşq et" (narıncı). Qırmızı yoxdur.
- Hər dəfə bir sətir: "Bu, Microsoft Azure xidmətinin avtomatik ölçməsidir. Aksent səhv deyil."
- Dizaynerlər "aydın / aydın deyil" demişdilər. Mən "Nümunəyə yaxın" təklif edirəm, çünki Azure anlaşıqlılığı ölçmür (§7.2).

### 7.5 Xərc və tutum (hamısı təxmin)

Düstur: **aylıq saat = öyrənən sayı × gündə yazı × yazının saniyəsi × 30 ÷ 3600**.
- Bir yazı ~3 san (təxmin): qısa ifadə ~1–2 san + avtomatik dayanma üçün ~1.3 san sükut (`HoldToTalk.tsx:106`).
- Gündə 15 yazı (təxmin): 5 ifadə × 3 cəhd. Bu, çox aktiv istifadədir.

| Gündəlik aktiv P1 istifadəçisi (təxmin) | Aylıq səs saatı (təxmin) | Aylıq xərc, saatı ~1 $ olsa (təxmin) |
|---|---|---|
| 10 | 3.75 | ~4 $ |
| 100 | 37.5 | ~38 $ |
| 1000 | 375 | ~375 $ |

- **Qiymət yoxlanmayıb.** "Saatı ~1 $" bir forum yazısındandır, müəllif özü də əmin deyil. README də deyir: tariflər və F0 hesabdan asılıdır, Azure-da yoxlanmalıdır (`README.md:7`).
- Server xərci ayrıcadır. O, B-də də var.
- **Tutum:** F0 eyni anda 1 sorğu qəbul edir (`README.md:7`). Məşğuldursa 429 olur (`server.mjs:30`), öyrənən "Yoxlanmadı" görür. Çox istifadəçi üçün ödənişli tarif lazımdır.
- **Limit:** istifadəçiyə saatda 20 sorğu (`server.mjs:29`). Bir P1 seansı (15 yazı) dərsin danışığı ilə birlikdə bu limiti keçər. C-də P1-in ayrıca limiti olmalıdır.

### 7.6 Məxfilik

- **B-də P1:** səs telefondan çıxmır. Yazı keş qovluğunda qalır və seans bitəndə silinir (silmə kodu yazılmalıdır, §10).
- **C-də:** səs və nümunə mətn proxy vasitəsilə Microsoft Azure-a gedir.
  - Proxy səsi və mətni bilərəkdən saxlamır və loglamır (`README.md:26`, `speech-service.mjs:7–8`).
  - Azure və HTTPS şlüzünün öz qaydaları və regionu var. Real öyrənən səsindən əvvəl yoxlanmalıdır (`README.md:26`).
  - Razılıq: hər dərs seansında soruşulur (`README.md:26`). Mövcud mətn: "Səsini mətnə çevirmək üçün səs yazın internetlə Microsoft Azure xidmətinə göndəriləcək." (`PacketLesson.tsx:292`). C üçün yeni mətn lazımdır: səs **tələffüz ölçməsi** üçün də göndərilir.
  - Daxil olmayan öyrənən üçün işləmir (`cloudSpeech.ts:22–23`).
  - Telefonda yalnız söz siyahısı qalır. Səs və ballar saxlanmır. Siyahı silinə bilər.
  - Gizlilik siyasəti və mağaza məlumatları (App Store, Google Play) yenilənməlidir. Hüquqi tərəfi bu sənəddə yoxlanmayıb.
- README-nin istehsal şərtləri: ortaq və davamlı limit, sui-istifadəyə qarşı qoruma, saxlama qərarları, monitorinq, hostinq yoxlaması (`README.md:28`).

### 7.7 Niyə yalnız C

1. **Pul şərti.** İstifadəçinin şərti: "əlavə pul yoxdur", hər şey telefonda, qaydalarla (`docs/AGILLI_OYRENIM.md:4`). Ödənişli tarif bu şərtə ziddir.
2. **Əvvəlcə B lazımdır.** Dərs ekranı bulud tanımasına qoşulmalı, proxy işə düşməlidir. Bu olmadan C-nin mənası yoxdur.
3. **Aksent riski.** Ballar en-US modelinə yaxınlıqdır. Azərbaycanlı öyrənənlərin real yazıları ilə kalibrləmə lazımdır. İndi heç bir məlumat yoxdur.
4. **Məxfilik qərarları** verilməyib.
5. **B artıq dəyər verir:** dinləmə, müqayisə, vurğu, oxunuş — pulsuz.
6. Kataloq da belə qərar verib (kataloq §10).

### 7.8 C-yə keçid şərtləri

1. B-də dərs ekranı proxy-yə qoşulub, pilotda işləyir.
2. İstifadəçi ödənişli xidmətə icazə verir (`AGILLI_OYRENIM.md:4` istisnası).
3. Məxfilik mətni, region və saxlama qərarı hazırdır.
4. Pilotda kalibrləmə: bir neçə real öyrənənin razılıqla yazıları həm Azure, həm insan dinləyici ilə yoxlanır. Say pilot planında müəyyən olunur.
5. Ekranda rəqəmsiz göstəriş (sual 9) qərara alınıb.

---

## 8. Dürüst ifadə qaydaları

1. **"AI", "süni intellekt" heç vaxt yazılmır.** İnkarda da yox (P-7).
2. **Ölçülməyən şeyi ölçülmüş kimi demə.** Tələffüz yalnız C-də, yalnız P1-də "ölçmə" adlanır.
3. **Tanıma etibarı bal deyil.** 0.35 həddi yalnız "yaxşı eşitdikmi" sualıdır (`cloudSpeech.ts:33`). Ekranda faiz kimi göstərilmir.
4. **"Yoxlanmadı" "Səhv" deyil.** Neytral rəng, səhv yazılmır.
5. **Tələffüz üçün qırmızı yoxdur.** Aksent səhv deyil.
6. **"Çətin söz" məzmundandır, öyrənənin səsindən deyil** (B-də).

| Demə | De |
|---|---|
| "“th” səsi alındı." | "Dilin ucu dişlərin arasında: **th**ənk yu." |
| "Vurğu düzgün yerdə idi." | "Vurğu ikinci hecadadır: ex-CUSE me." |
| "Sual axıcı səsləndi." | "Üç söz bir nəfəsdə deyilir." |
| "Qısa forma düzgün səsləndi." | "“I’m” bir hecadır: “aym”." |
| "Tələffüzün əladır!" | "Cümləni dedin." (yalnız mətn tanınıbsa) |
| "Səhv tələffüz." | "Bu sözü bir də məşq et." (yalnız C) |
| "AI səni dinlədi." | "Səsin bu telefonda yoxlanmadı." |
| "Tələffüz balın: 82%." | (rəqəm göstərilmir) |

P-1-dəki 12 mətn üçün təklif: tapşırığın öz `repeat.note` mətnini işlətmək. Məsələn, d6_c07: "Vurğu ikinci hecadadır: ex-CUSE me. Sonda deyil." Bu, tip verir, tərif etmir. Mətn dəyişikliyi məzmun işidir.

Hazır dürüst mətnlər: "Səsin bu telefonda yoxlanmadı. Özünü nümunə ilə müqayisə et." (S1 maketi) · "Bu məşq avtomatik tələffüz qiyməti vermir." (`VoicePractice.tsx:169`) · "Tələffüz balı hesablanmır." (`PacketExam.tsx:89`).

---

## 9. Brif §26: "Tələffüzü daha anlaşıqlı olurmu?"

Dürüst cavab: **bu gün bilmirik və B-də də birbaşa bilməyəcəyik.** Mümkün göstəricilər:

| Göstərici | Nə vaxt | Nə deyir | Nə demir |
|---|---|---|---|
| Maşın tanıma payı: danışıq cavablarının neçəsi tanınıb və öyrənən təsdiqləyib | B, proxy qoşulandan sonra | Maşın səni getdikcə daha çox başa düşürmü | İnsan anlaşıqlılığı deyil. Tanıyıcı aksentə görə də səhv edə bilər. |
| "Məni səhv eşitdi" sayı azalırmı | B | Eyni | Eyni |
| Söz ölçmələrinin trendi | C | en-US nümunəsinə yaxınlaşırmı | Anlaşıqlılıq deyil |
| İnsan dinləyicisi: razılıqla yazıları dinləyib "başa düşdüm / düşmədim" qeyd edir | Pilot | Ən dürüst ölçü | Kütləvi deyil |

Hamısı **ayrıca hesabatdır**. Bal, XP, halqa və təkrara toxunmur. Yaddaş göstəriciləri (1/7/30 gün) kimi (kataloq §12, sual 13).

---

## 10. Kod işi (yalnız plan)

### B (serversiz P1 və panel)

1. `DesignLesson.onRecording` (`:972`): faylın `uri`-ni saxla (indi `_recording` atılır).
2. "Özünü dinlə" paneli: yeni komponent. Öz səsini oynatmaq üçün `VoicePractice.tsx:22–26` nümunəsi (`useAudioPlayer({ uri })`).
3. P1 ekranı: `PhraseCard` + `Reading` + sürət düyməsi (`AudioPanel`) + mikrofon (`RecorderHold`, tanımasız).
4. `PhraseCard` vurğu düzəlişi (`TaskScreens.tsx:858`): hərfə həssas olmasın, hecanı sözün içində tapsın (P-2).
5. 27 ID-nin `repeat` sahələri P1 mənbəyi olaraq qalır. Override zamanı itməməlidir.
6. P1 yazılarının silinməsi: `expo-file-system` `File` (nümunə `remoteAudio.ts:78`).
7. Planım kartı (`PlanScreen.tsx`). Planın tapşırıq sayına düşmür.
8. Məzmun düzəlişləri: P-1 (12 mətn), P-3 (u4d7_c13, `unit1/lesson7.ts:47`), P-7.
9. Telefonun tanıyıcısı üçün də təsdiq addımı: "Belə eşitdik: [mətn]" → "Bəli, bunu dedim" / "Məni səhv eşitdi · Yenidən danış" (`PacketLesson.tsx:348` nümunəsi; P-5).
10. Yeni yoxlayıcı (təklif): hər P1 ifadəsinin faylı var, vurğu ifadənin içində tapılır, ingiliscə öyrədilib (`check-taught`), öyrənənə "…" göstərilmir.
11. Əvvəl maket: "Özünü dinlə" paneli və P1 ekranı (AGENTS.md:56).

B-nin şərti (kataloq §10): dərs ekranının bulud tanımasına qoşulması və proxy-nin işə düşməsi ayrıca kod işidir (mexanika §1.6-7). P1 və panel bundan asılı deyil.

### C (Azure ölçməsi)

§7.3-dəki 6 addım + yeni razılıq mətni + README-nin istehsal şərtləri (`README.md:28`).

---

## 11. Açıq suallar

1. **P1 haradan açılsın?** Kataloq: nəticə paneli və Planım. Mən "Özünü dinlə" panelini də əlavə edirəm (§4.3-3). Dərsin sonunda "Bu dərsin səsləri" kartı da olsunmu?
2. **"Özünü dinlə"-də nümunə (P-6).** Nümunəni dinləyib "Yazaraq yoxlat" seçən öyrənənin cavabı "Köməklə" saysınmı? Tövsiyə: bəli. Alternativ: nümunə yalnız "Davam et"-dən sonra açılsın. Qeyd: mexanika §2.2 "panel nəticədən sonra açılır" deyir, amma §3.1-də panel nəticədən əvvəl gəlir. Bu uyğunsuzluq da bu sualla həll olunur.
3. **Öz səs yazıları.** Kataloq: yalnız seansda, saxlanmır. Günlər arası "əvvəl/sonra" üçün telefonda saxlansınmı (razılıqla, silinə bilən)? Tövsiyə: hələlik yox.
4. **"Çətin sözlərim".** Öyrənən özü ulduz qoysun, siyahı Planımda görünsün? Bal və təkrar intervallarına təsir etmir.
5. **12 "niyə" mətni (P-1)** §8-dəki kimi dəyişsinmi? Bu, məzmun dəyişikliyidir.
6. **Vurğu xətası (P-2) və u4d7_c13 (P-3)** düzəlsinmi? Vurğu heca ilə rənglənsin?
7. **Qaydalar ekranında "Tələffüz" qrupu (P-4).** Adı "Oxunuş" olsun, yoxsa bu qrupda güc göstəricisi gizlənsin?
8. **C.** Ödənişli xidmətə nə vaxtsa icazə verirsinizmi (`AGILLI_OYRENIM.md:4`)? Kim ödəyir, hansı region?
9. **C-də rəqəm.** Ekranda 0–100 bal göstərilsinmi, yoxsa yalnız sözlər üzrə "Nümunəyə yaxın / Bir də məşq et"? Tövsiyə: rəqəm yox.
10. **Telefon yoxlaması.** Expo Go-da sürət dəyişməsi və öz səsin oynadılması telefonda yoxlanmalıdır. Hansı telefonlarda (Android, iPhone)?
11. **Bölmə 5–6 faylı yüklənməyibsə** P1 həmin ifadəni göstərməsin, yoxsa telefonun ümumi səsi ilə oxusun?
12. **"AI" sözü olan köhnə mətn** (`VoiceChatLesson.tsx:121`) dəyişsinmi?
13. **Bölmə 6-da cəmi 2 ifadə.** Söz kartlarının mövcud səsləri ilə artırılsınmı?
14. **§26 hesabatı.** "Maşın tanıma payı" ayrıca hesabat kimi göstərilsinmi (bal yox)? Proxy qoşulmadan bu mümkün deyil.
15. **Dev build-də təsdiq addımı (P-5)** telefonun tanıyıcısı üçün də əlavə olunsunmu?

---

## Mənbələr

Repo (oxundu):
- Brif: `docs/ekran-v2/00_*_TAPSIRIGI.md` (§1 sətir 31, 35; §4 sətir 620–666; §10; §26 sətir 1570).
- `docs/ekran-v2/01_AUDIT.md` §6, §6a.
- `docs/AZ_OYRENEN_SEHVLERI.md`, `docs/AGILLI_OYRENIM.md`, `docs/BOLME_1_XERITESI.md` … `docs/BOLME_6_XERITESI.md`, `AGENTS.md`.
- `src/utils/speechEngine.ts`, `src/utils/cloudSpeech.ts`, `src/utils/lessonAudio.ts`, `src/utils/remoteAudio.ts`, `src/utils/speechTurn.ts`, `src/utils/designLesson.ts`.
- `src/components/design/DesignLesson.tsx`, `HoldToTalk.tsx`, `TaskScreens.tsx`; `src/components/lesson/PacketLesson.tsx`, `PacketExam.tsx`; `src/components/VoicePractice.tsx`, `VoiceChatLesson.tsx`; `src/components/rules/RulesScreen.tsx`.
- `src/data/designLessonTypes.ts`, `reviewSession.ts`, `rules.ts`, `explainCards.ts`, `audioFiles.ts`, `remoteAudioFiles.ts`, `unit1/*.ts` … `unit6/*.ts`; `src/store/rulesStore.ts`.
- `server/speech-proxy/README.md`, `server.mjs`, `speech-service.mjs`, `index.mjs`.

İş materialı: kataloq, mexanika, S1 maketi (H ekranı), dizayner və hakim materialı, köhnə tapşırıqların məlumat çıxarışı (`tasks_u1.json` … `tasks_u6.json`).

İnternet (yalnız axtarış nəticələri, səhifələr açılmadı — yoxlanmalıdır):
- [Speech to text REST API for short audio](https://learn.microsoft.com/en-nz/azure/ai-services/speech-service/rest-speech-to-text-short)
- [Use pronunciation assessment](https://learn.microsoft.com/en-ca/azure/ai-services/speech-service/how-to-pronunciation-assessment)
- [Transparency note: pronunciation assessment](https://learn.microsoft.com/en-us/azure/foundry/responsible-ai/speech-service/pronunciation-assessment/transparency-note-pronunciation-assessment)
- [Pricing and usage of Pronunciation Assessment (Microsoft Q&A, təsdiqlənməyib)](https://learn.microsoft.com/en-us/answers/questions/5608069/pricing-and-usage-of-pronunciation-assessment-feat)
- [How to send audio via the pronunciation assessment API (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/a/1252840)
