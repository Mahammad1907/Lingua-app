# Dialoq və intent sistemi (V2)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib. Telefonda heç nə yoxlanmayıb.

- Qərar sənədləri: `YENI_EKRANLAR_KATALOQU_V2.md` (bundan sonra "kataloq") və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` ("mexanika"). Bu sənəd onlara zidd deyil. O, dialoq və intent hissəsini açır. Razı olmadığım yerlər sonda "Açıq suallar"dadır.
- İşçi cavablar: `map/assumptions.md` (fərziyyə Q1–Q20).
- Brifin bölmələri: §5 (ağıllı dialoqlar), §6 (gizli məlumat), §9 (sərbəst danışıq), §26 (əsas prinsip).
- Kod haqqında hər iddia faylda yoxlanıb (repo vəziyyəti 14 Dek 2026). Səs iddiaları `audio/audio_manifest.json`-da rol-rol yoxlanıb.
- Xal, XP, bonus, Bacarıq halqası, təkrar intervalları və irəliləmə qaydaları dəyişmir. Bu sənəddə heç nə onlara toxunmur.
- "Təxmin" yazılmayan rəqəmlər koddan, manifestdən və ya kataloqdan götürülüb.

---

## 0. Qısa xülasə

- **Bir mühərrik: TurnEngine.** Danış, Soruş və et (sual hissəsi), Mini dialoq və Yaz eyni "növbə" qaydası ilə işləyir.
- **Növbə** belədir: tərəf-müqabil deyir → öyrənən deyir və ya yazır → qayda yoxlayır → tərəf-müqabil cavaba uyğun reaksiya verir.
- **İntent (niyyət)** cavabın nə iş gördüyünü tanıyır. Hər intent bir regex və bağlı söz siyahısıdır (slot). Hamısı `src/utils/packetAnswer.ts`-dəki 29 mövcud məqsədin davamıdır.
- Bu sənəd **50 yeni intent** təklif edir, bölmə-bölmə. Hər biri yalnız öyrədildiyi dərsdən açılır. Bölmə 1 pilotu üçün cəmi 1 yeni intent lazımdır.
- **Şaxə:** növbədə ən çox 2 şaxə və təmir. Hər dialoqun kanonik yolu var və həmişə sona çatır.
- **Səs:** tərəf-müqabil yalnız qeydə alınmış sətirləri, öz səsi ilə deyir. Bu sənəddəki 4 nümunə 0 yeni səs istəyir.
- **Təmir** ("Sorry? I don't understand.", "Say that again, please.", "More slowly, please.") U1 D7-dən işləyir. Heç vaxt səhv sayılmır, heç nə yazmır.
- **Gizli məlumat:** lazım olan fakt yalnız tərəf-müqabildədir. Dəyişən sirr yalnız adsız tanışlarda olur (strangerF, strangerM). Adlı personajın cavabı sabitdir.
- **AI yoxdur.** Səbəblər: istifadəçi şərti, "səs = kimlik", öyrədilməmiş ingiliscə riski, qiymətin sabitliyi, xərc.
- **Dürüst məhdudiyyət:** bu gün Expo Go-da dərsdəki hər səsli cavab "Yoxlanmadı" olur. Şaxələr danışıqda real işləsin deyə əvvəl dərs ekranı bulud tanımasına qoşulmalıdır (kataloq, sual 2). O vaxta qədər şaxə yalnız yazılı yolda real işləyir.

---

## 1. Bu gün kodda nə var (təməl)

Yeni sistem sıfırdan qurulmur. Aşağıdakılar artıq var və təkrar işlənir.

| Nə | Harada | Nə edir |
|---|---|---|
| 29 məqsəd (`PacketGoal`) | `src/data/b1PacketTypes.ts:1–5` | greet … askSpeak. Bölmə 1, 2 və 3 üçün. |
| Məqsədlərin regex-ləri | `src/utils/packetAnswer.ts:28–58` | 26 məqsədin regex-i. `introduce`, `politeName`, `reason` regex-siz çıxarılır (`:76`, `:79`, `:86–90`). |
| Normallaşdırma | `packetAnswer.ts:16–21` | Kiçik hərf. Durğu işarələri silinir. Yalnız 7 qısa forma açılır (bax §3.2). |
| Qərar | `packetAnswer.ts:60–101` | Bütün məqsədlər tapılıb və artıq söz qalmayıb → düz. Salam + sağollaşma kimi ziddiyyət → səhv (`:93`). Tanınmayan danışıq → `unknown` (`:97–100`). |
| Öz məlumat | `PacketRule.pattern` (`b1PacketTypes.ts:6–8`), `own()` (`src/data/unit2/shared.ts:60`) | Öz nömrə, yaş, ad. Regex uyğun gəlsə düzdür. |
| Başqa iş görən cavab | `VariantMatch { goal }` (`src/data/designLessonTypes.ts:9`), `insteadOf` (`src/data/unit1/build.ts:25`) | Məsələn, salam lazım idi, sağollaşma deyildi. |
| Yoxlama zənciri | `gradeText` (`src/utils/designLesson.ts:245`), `pickVariant` (`:119`) | Düz → kiçik düzəliş → tipik səhv variantı (kind) → danışıqda tanınmayan "Yoxlanmadı". |
| Kiçik düzəliş | `partialOf` (`designLesson.ts:221`), `beIsTarget` (`:217`) | Apostrof və am/is/are sürüşməsi. am/is/are hədəfdirsə qismən sayılmır. |
| Bir növbəli şaxə | `SituationSpec.replies`, `parts` (`designLessonTypes.ts:126–136`), `situationReply` (`designLesson.ts:442`), `joinSituation` (`:455`), `isMissingPart` (`:468`) | Cavaba görə reaksiya seçilir. Çatmayan hissə "Bir hissə qaldı" olur. İndi yalnız pilot u6d4_c08-də. |
| Bölmə 6-nın böyük regex-i | `situ()` (`src/data/unit6/lesson4.ts:36–61`) | Razılıq/imtina və səbəb bir regex-dədir. Ziddiyyətlər ayrıca variantdır (kind `reply`). |
| Məhdud seçim | `choices` (`designLessonTypes.ts:41–44`) | Hər seçim düzdür, yalnız ingiliscə yoxlanır. |
| "Sorry?" yalnız öyrədiləndən sonra | `liveChatWrongReact` (`src/components/design/DesignLesson.tsx:323–326`), `wrongReact` (`designLessonTypes.ts:153–154`) | Tərəf-müqabilin "Sorry?" reaksiyası üçün hazır presedent. |
| Yavaş sürət | `SPEED_FACTOR` (`DesignLesson.tsx:84`) | 0.75 seçiləndə real sürət 0.7-dir. |
| Səs rolu | `roleOfWho` (`src/utils/voiceRole.ts:38–42`) | Adsız adam → strangerF, kişi konteksti → strangerM. |
| Səhv növü | `src/utils/errorKinds.ts:2` | Kind mətndən təxmin edilmir. Müəllif onu variantda yazır. |
| Danışığın tanınması | `HoldToTalk.tsx:29–31`, `DesignLesson.tsx:972`, `src/components/lesson/PacketLesson.tsx:285`, `src/utils/cloudSpeech.ts:20, 23, 33` | Bulud tanıması yalnız köhnə ekrandadır. İndiki dərs ekranında hər səs "Yoxlanmadı" olur. |

**Kim nəyi işlədir.** `goal([...])` qaydası yalnız Bölmə 1–3 məlumatındadır: Bölmə 1-də 41, Bölmə 2-də 7, Bölmə 3-də 3 çağırış (`src/data/unit1–3/*.ts`, grep ilə sayılıb), üstəlik `src/data/lesson1Design.ts`. Bölmə 4–6 dəqiq cavab siyahısı və regex variantları ilə işləyir (məsələn, `situ()`). Yəni bu gün iki ayrı üsul var. Yeni intent lüğəti ikisini bir dildə birləşdirir.

---

## 2. TurnEngine: bir növbə necə işləyir

### 2.1 Hansı ekranda nə olur

| Ekran | Növbə sayı | Giriş | Tərəf-müqabilin cavabı | Əlavə faza | Nə yazılır |
|---|---|---|---|---|---|
| Danış (S1) | 1 | mikrofon; "Yazaraq cavab ver" | reaksiya, yalnız düz, köməkli düz və kiçik düzəlişdən sonra (mexanika §1.4) | yox | danışıq; yazılı yolda yazı |
| Soruş və et (S2) | 1 sual | mikrofon; yazılı yol | sirr (mətni gizli). "Yoxlanmadı" olsa da cavab verir | hərəkət (ActEngine), yazılmır | danışıq, sual anında |
| Mini dialoq (S3) | 2–3 | mikrofon; yazılı yol | hər növbədən sonra şaxə | yox | bir nəticə (§7.3) |
| Yaz (W1) | 1 (İki mesaj: 2 sahə) | klaviatura | cavab balonu, yalnız mətn | yox | yazı |

Fayllar (texniki planın təklifi): `src/components/screens/TurnEngine.tsx`, saf məntiq `src/utils/screens/conversation.ts` (Mini dialoq reduceri), `intents.ts` (yeni intentlər), `secrets.ts` (sirr seçimi). Saf məntiq React-siz yazılır və skriptlə yoxlanır.

### 2.2 Bir növbənin addımları

1. **Göstər.** Situasiya (2, ən çox 3 qısa sətir) və tərəf-müqabil kartı. S2 və S3-də sətrin mətni gizlidir. Yaz-da mesaj görünür.
2. **Dinlə.** Tərəf-müqabilin sətri bir dəfə çalınır. ▶ və Yavaş pulsuzdur.
3. **Cavab.** Mikrofon (`HoldToTalk`) və ya klaviatura (`Field`).
4. **Tanıma (yalnız səs).** Proxy varsa ekranda "Belə eşitdik: …" çıxır. Öyrənən təsdiq edir: "Bəli, bunu dedim" və ya "Məni səhv eşitdi · Yenidən danış". Bu, köhnə ekranın nümunəsidir (tanıma `PacketLesson.tsx:285`, təsdiq düymələri `:348`). Proxy README-si təsdiqsiz qiyməti qadağan edir (`server/speech-proxy/README.md:3`). Proxy yoxdursa → "Yoxlanmadı".
5. **Yoxla.** §7.1-dəki sıra ilə.
6. **Nəticə.** TurnEngine yalnız `report(outcome)` çağırır. Nəticəni ScreenHost mövcud yollarla yazır (mexanika §3.0.4). Mühərrik özü heç nə yazmır.
7. **Reaksiya və ya şaxə.** Mini dialoqda növbəti qovşaq seçilir.
8. **Son.** Sabit bağlanış sətri. O qiymətlənmir.

### 2.3 Data

Mini dialoqun formatı mexanikadadır (`DialogueSpec`, §3.3). Danış onun 1 növbəli halıdır. Yaz eyni növbənin çat kanalıdır. Bu sənəd formata 3 kiçik əlavə təklif edir:

- **Slotlu intent:** `'like:coffee'` = "like intenti, slotda coffee". Siyahıdakı intentlərdən **biri** kifayətdir.
- **`aside`** (yan reaksiya): öyrənən əks sual verəndə ("And you?") şaxəni dəyişmədən bir mövcud sətir əlavə çalınır. Dialoqda ən çox 1.
- **`clear`**: bitişik və ya sürətli sətrin aydın variantı (eyni səsdə). Təmirdən sonra çalınır.

Eskiz (kod deyil, qısaldılıb; nümunə A, §4.5):

```ts
// U6 D2 · Mini dialoq (S3.branch) · tərəf-müqabil adsızdır: 'other' → strangerF (voiceRole.ts:38–39)
dialog: {
  partner: 'other', opens: 'partner', first: 'q1',
  nodes: {
    q1:   { say: { from: 'other', text: 'Do you like coffee?' }, next: 't1' },
    t1:   { turn: { scored: true, hint: 'Qəhvəni sevib-sevmədiyini de.', canonical: 'tea',
            expects: [
              { produce: { intents: ['affirm', 'like:coffee'], samples: ['Yes, I do.'] }, next: 'milk',
                aside: { intent: 'askBack', line: { from: 'other', text: 'Me too!' } } },
              { produce: { intents: ['deny', 'dislike:coffee'], samples: ["No, I don't."] }, next: 'tea',
                aside: { intent: 'askBack', line: { from: 'other', text: "No, I don't." } } },
            ] } },
    milk: { say: { from: 'other', text: 'Milk?' }, next: 't2' },
    tea:  { say: { from: 'other', text: 'Tea?' },  next: 't2' },
    t2:   { turn: { scored: true, hint: 'Təklifə cavab ver.', canonical: 'ok',
            expects: [
              { produce: { intents: ['accept'],  samples: ['Yes, please.'] }, next: 'ok' },
              { produce: { intents: ['decline'], samples: ['No, thanks.'] },  next: 'oh' },
            ] } },
    ok:   { end: { from: 'other', text: 'OK!' } },
    oh:   { end: { from: 'other', text: 'Oh, OK!' } },
  },
}
```

### 2.4 TurnEngine nəyi etmir

- Yeni cümlə yaratmır. Hər tərəf-müqabil sətri əvvəlcədən yazılıb və səslənib.
- Tapşırıqlar arasında yaddaş saxlamır. Dialoq daxilində yalnız seçilmiş şaxəni bilir. Dərs boyu yalnız kosmetik iz qalır, o da saxlanmır (mexanika §4.2).
- Bal, XP, halqa və intervallara toxunmur.

---

## 3. İntent lüğəti

### 3.1 Qaydalar

1. **Bir fayl:** `src/utils/screens/intents.ts`. `IntentId = PacketGoal | yeni intent`. Mövcud 29 məqsəd və onların regex-ləri dəyişmir.
2. **Hər intentdə:** ad, regex (normallaşdırılmış mətnə), slot (varsa), açılma yeri (bölmə və dərs).
3. **Açılma:** intent yalnız öyrədildiyi dərsdən sonra gözlənilir. Nümunə (Kömək 3), İlk söz və tərəf-müqabil sətirləri yalnız öyrədilmiş ingiliscədir (`check-taught`).
4. **Qəbul geniş ola bilər.** Mövcud regex bir neçə öyrədilməmiş nəzakət formasını da qəbul edir (`packetAnswer.ts:43`, `:57`). Bu, öyrənənə zərər vermir. Belə formalar ekranda heç vaxt göstərilmir.
5. **Slot bağlı siyahıdır.** "İstənilən söz" yoxdur (`docs/SERBEST_CAVAB_NAMIZEDLER.md` §0). Siyahıda olmayan söz danışıqda "Yoxlanmadı" olur, "Səhv" olmur.
6. **Artıq söz qaydası.** İntentin hissələri, nəzakət sözləri (please, thanks) və adlar çıxandan sonra söz qalırsa, cavab tanınmamış sayılır. Bu, mövcud qaydadır (`packetAnswer.ts:82–85`, `:97`).
7. **Pilot sırası.** İntentlər bölmə açıldıqca əlavə olunur. Bölmə 1 üçün yalnız `askBack` lazımdır. Bölmə 6 pilotları (u6d2_c07, u6d4_c08) üçün `accept`, `decline`, `like`, `dislike`, `askLike`, `hungry`, `offer` lazımdır.

### 3.2 Normallaşdırma (vacib detal)

`normalizePacketAnswer` (`packetAnswer.ts:16–21`) yalnız bunları açır: I'm, name's, what's, you're, don't, that's, it's. Məsələn, "It's on the table." → `it is on the table`.

Bunlar **açılmır**: where's, he's, she's, who's, isn't, they're. Ona görə yeni regex hər iki formanı qəbul etməlidir (`where's|where is`). Normallaşdırıcını genişləndirmək mövcud qiymətləri dəyişə bilər, ona görə ona toxunulmur.

Sual işarəsi silinir (`:20`). Yəni "Sorry?" (təkrar istəmək) ilə "Sorry!" (üzr) mətndə fərqlənmir. Fərqi növbənin konteksti həll edir (§5.2).

### 3.3 Mövcud 29 məqsəd

Ad (Azərbaycanca) `goalLabels`-dən götürülüb (`packetAnswer.ts:7–15`). "Harada öyrədilir" `docs/BOLME_1–3_XERITESI.md` və dərs fayllarındandır.

| Məqsəd | Nə edir | Regex nümunəsi (qısaldılıb) | Öyrədilir |
|---|---|---|---|
| `greet` | Salam vermək | `hello\|hi` | U1 D1 |
| `farewell` | Sağollaşmaq | `goodbye\|bye` | U1 D1 |
| `introduce` | Adını demək | "i am / my name is" + ad (regex-siz, `:86–90`) | U1 D2 |
| `askName` | Ad soruşmaq | `what is your name` | U1 D3 |
| `meet` | Tanışlığa qarşılıq | `nice to meet you\|you too` | U1 D3 |
| `feeling` | Halını bildirmək | `i am ok\|…` (və `fine`, `unwell` olanda, `:75`) | U1 D4 |
| `fine` | Yaxşı olduğunu demək | `i am fine` | U1 D4 |
| `unwell` | Yaxşı olmadığını demək | `i am not very well` | U1 D4 (tanıma) |
| `askFeeling` | Halını soruşmaq | `how are you\|and you` | U1 D4 |
| `thanks` | Təşəkkür | `thank you\|thanks` | U1 D5 |
| `welcome` | Təşəkkürə cavab | `you are welcome` | U1 D5 |
| `politeName` | Adı nəzakətlə istəmək | ad sualı + please (`:76`) | U1 D5–D6 |
| `attention` | Diqqəti çəkmək | `excuse me` | U1 D6 |
| `sorry` | Üzr istəmək | `sorry` | U1 D6 |
| `noProblem` | Üzrü qəbul etmək | `no problem` | U1 D6 |
| `dontUnderstand` | Anlamadığını demək | `i do not understand` | U1 D7 |
| `repeat` | Təkrar istəmək | `say that again\|again` | U1 D7 |
| `slow` | Yavaş istəmək | `more slowly\|slowly` | U1 D7 |
| `reason` | Səbəbi anlamaq (Azərbaycanca izah) | Azərbaycanca söz kökləri (`:79`) | köhnə tapşırıqlar |
| `askPhone` | Nömrə soruşmaq | `what is your phone number` | U2 D2 |
| `confirm` | Düz olduğunu soruşmaq | `is that right` | U2 D2 |
| `confirmYes` | Təsdiqləmək | `yes that is right\|yes it is` (çılpaq "yes" kifayət deyil, `:51`) | U2 D2 |
| `askSpell` | Hərf-hərf istəmək | `how do you spell it\|can you spell it` | U2 D4 |
| `askLastName` | Soyad soruşmaq | `what is your last name` | U2 D5 |
| `askEmail` | E-poçt soruşmaq | `what is your email` | U2 D6 |
| `askAge` | Yaş soruşmaq | `how old are you` | U2 D7 |
| `askFrom` | Haradan olduğunu soruşmaq | `where are you from` | U3 D1 |
| `askLive` | Harada yaşadığını soruşmaq | `where do you live` | U3 D6 |
| `askSpeak` | Dil soruşmaq | `do you speak` | U3 D7 |

### 3.4 Yeni intentlər (50), bölmə-bölmə

Regex normallaşdırılmış mətnə yazılır. Dırnaqdakı sözlər yalnız həmin bölmədə öyrədilmiş ingiliscədir. `…` slot deməkdir (§3.5).

**Bölmə 1 (1 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `askBack` | Əks sual | `\band you\b` (`askFeeling`-in bir hissəsi, kontekstsiz) | U1 D4 |

**Bölmə 2 (1 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `deny` | İnkar + düz fakt | `^no (thirteen\|thirty\|…)\b` ("No, thirty. Three, zero.") | U2 D7b |

**Bölmə 3 (10 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `affirm` | Qısa "hə" | `^yes (i am\|(he\|she) is\|i do)$` | U3 D4, D5, D7 |
| `deny` (genişlənir) | Qısa "yox" | `^no (i am not\|(he\|she) (isn't\|is not)\|i do not)$` | U3 D4, D5, D7 |
| `fromSelf` | Haradan olduğunu demək | `\bi am from (azerbaijan\|turkey\|…)\b` | U3 D1–D2 |
| `nationality` | Millətini demək | `\bi am (azerbaijani\|turkish\|…)\b` | U3 D3 |
| `askAreYouFrom` | "Sən …-dansan?" | `\bare you from …` | U3 D4 |
| `fromOther` | Başqasının ölkəsi | `\b(he's\|she's\|he is\|she is) from …` | U3 D5a |
| `askFromOther` | Başqasını soruşmaq | `\bwhere(?:'s\| is) (he\|she) from\b` | U3 D5b |
| `askIsFrom` | "O …-dandır?" | `\bis (he\|she) from …` | U3 D5b |
| `liveIn` | Harada yaşadığını demək | `\bi live (in baku\|here)\b` | U3 D6 |
| `meToo` | "Mən də" | `\bme too\b` | U3 D1 |
| `really` | Təəccüb (axın) | `^really$` | U3 D4 |

Qeyd: qısa cavabın sonunda qısa forma ("Yes, I'm.") mövcud qayda ilə rədd olunur (`packetAnswer.ts:115`).

**Bölmə 4 (11 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `introduceOther` | Birini təqdim etmək | `\bthis is (my (friend\|mother\|…)\|ad)\b` | U4 D1–D2 |
| `askWho` | "Bu kimdir?" | `\b(who's\|who is) (this\|he\|she)\b` | U4 D1, D4 |
| `nameOf` | Onun adı | `\b(his\|her) name is ad\b` | U4 D3 |
| `askIsYour` | "Bu sənin …-dır?" | `\bis this your …` | U4 D4 |
| `affirm`, `deny` (genişlənir) | "Yes, it is." / "No, it isn't." | `^yes it is$`, `^no it (isn't\|is not)$` | U4 D4 |
| `have` | "Mənim … var" | `\bi have an? (brother\|sister\|son\|daughter)\b` | U4 D5 |
| `dontHave` | "Mənim … yoxdur" | `\bi do not have an? …` | U4 D5 |
| `askHave` | "Sənin … var?" | `\bdo you have an? …` | U4 D5 |
| `askAgeOther` | Onun yaşını soruşmaq | `\bhow old is (he\|she)\b` | U4 D6 |
| `ageOther` | Onun yaşı | `\b(he's\|she's\|he is\|she is) rəqəm\b` | U4 D6 |
| `askJob` | Peşəni soruşmaq | `\bwhat is (his\|her) job\b` | U4 D7 |
| `jobOther` | Peşəni demək | `\b(he's\|she's\|he is\|she is) an? (teacher\|student\|doctor\|engineer)\b` | U4 D7 |

**Bölmə 5 (13 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `askWhat` | "Bu nədir?" | `\bwhat is (this\|that)\b` | U5 D1, D2 |
| `itemIs` | Əşyanı demək | `\bit is an? (pen\|umbrella\|bag\|…)\b` | U5 D1 |
| `ownerIs` | Kimindir | `\bit is ad's\b` ("It's Lamir's.") | U5 D2 |
| `askWhere` | "… haradadır?" | `\bwhere(?:'s\| is) my …`, `\bwhere are my …` | U5 D3a, D4a |
| `locate` | Yeri demək | `\b(it is\|they're\|they are) (on\|under\|in) the …` | U5 D3a (on, under), D3b (in), D4b (they're) |
| `found` | "Budur!" (axın) | `\bhere (it is\|they are)\b` | U5 D3b, D4b |
| `askColor` | Rəngi soruşmaq | `\bwhat color is (it\|your …)\b` | U5 D5 |
| `colorIs` | Rəngi demək | `\bit is (black\|white\|red\|blue\|green\|brown)\b` | U5 D5 |
| `request` | Nəzakətlə istəmək | `\bcan i have an? … please\b` | U5 D6 |
| `give` | Vermək | `\b(sure )?here you go\b` | U5 D6 |
| `askWhereAreYou` | "Haradasan?" | `\bwhere are you\b` | U5 D7 |
| `atPlace` | Harada olduğunu demək | `\bi am at (home\|work\|the cafe)\b` | U5 D7 |
| `haveYour` | "Sənin … məndədir" | `\bi have your …` | U5 D7 |

**Bölmə 6 (14 yeni)**

| İntent | Nə edir | Regex nümunəsi | Açılır |
|---|---|---|---|
| `offer` | Təklif (sual kimi bir söz) | `^(tea\|coffee\|milk\|…)$` ("Milk?") | U6 D1 |
| `choose` | Seçmək | `^(tea\|coffee\|water\|juice) please$` | U6 D1 |
| `accept` | Razılaşmaq | `^yes please\b` | U6 D1–D2 |
| `decline` | Nəzakətlə imtina | `^no (thanks\|thank you)\b` | U6 D1 |
| `like` | Sevmək | `\bi like …` | U6 D2–D3 |
| `dislike` | Sevməmək | `\bi do not like …` | U6 D2 |
| `askLike` | Sevirmi? | `\bdo you like …` | U6 D2 |
| `hungry` | Acmaq | `\bi am hungry\b` | U6 D4 |
| `thirsty` | Susamaq | `\bi am thirsty\b` | U6 D4 |
| `thatsAll` | "Bu qədər" | `\bthat is all\b` | U6 D5 |
| `praise` | Tərifləmək | `\bit is delicious\b` | U6 D6 |
| `full` | Doymaq | `\bi am full\b` | U6 D6 |
| `askFavorite` | Ən sevdiyini soruşmaq | `\bwhat is your favou?rite (food\|drink)\b` | U6 D7 |
| `favorite` | Ən sevdiyini demək | `\bmy favou?rite (food\|drink) is …` | U6 D7 |

Cəmi: 1 + 1 + 10 + 11 + 13 + 14 = **50**. Bu, bu sənədin siyahısıdır. Mərhələ 3 xəritəsi lazım olmayanları çıxara bilər.

Mexanikada adı çəkilən 5 intent (`accept`, `decline`, `choose`, `askBack`, `deny`) bu siyahıdadır.

**Öz məlumat.** `fromSelf`, `nationality`, `liveIn` kimi intentlər tək növbəli Danış-da `rule.pattern` kimi də yazıla bilər (mexanika §3.1, `S1.self`). İntent forması şaxə lazım olanda işlənir.

### 3.5 Slotlar (bağlı siyahılar)

Hər söz öz dərsindən açılır. Məsələn, "bed" yalnız U5 D3b-dən, "glasses" yalnız u5d4_c07-dən sonra (kataloq §6).

| Slot | Sözlər (yalnız kursda keçilənlər) | Haradan |
|---|---|---|
| ad | personaj adları (`src/config/characters.ts`), kursdakı adlar | U1 D2 |
| rəqəm | 0–20; thirty, forty, fifty, sixty; twenty-five tipli qoşma (`docs/BOLME_2_XERITESI.md:85`); rəqəm və söz kimi | U2 D1, D7 |
| hərf | A–Z, double | U2 D3–D4 |
| ölkə | Azerbaijan, Turkey, Georgia, Russia, Iran, the UK, England, the USA, Germany, France | U3 D1–D2 |
| millət / dil | Azerbaijani, Turkish, Russian, Georgian, English, American, German, French | U3 D3, D7 |
| şəhər | Baku (məzmunda Bakıdan başqa Azərbaycan şəhəri olmur, `check-cities`) | U3 D6 |
| ailə | friend, family, mother, father, brother, sister, parents, grandmother, grandfather, son, daughter, husband, wife | U4 D1–D3 |
| peşə | teacher, student, doctor, engineer | U4 D7 |
| əşya | pen, umbrella, bag, key, book, cup, laptop, notebook, wallet, phone, box, bed, keys, shoes, glasses, jacket, charger | U5 D1–D6 |
| yer | on / under / in + the table, the chair, the bag, the bed, the box; at home, at work, at the cafe | U5 D3, D7 |
| rəng | black, white, red, blue, green, brown | U5 D5 |
| içki, yemək | tea, coffee, water, juice, milk, sugar, apples, bananas, lemons, an orange, bread, cheese, eggs, sandwich, salad, soup, cake, pizza, chocolate | U6 D1–D7 |

Rəqəm slotu üçün normallaşdırma lazımdır: "055" ↔ "zero five five". Yazıda bunu bu gün `own(pattern)` edir (`src/data/unit2/shared.ts:60`).

### 3.6 Bir cümlədə bir neçə intent və ziddiyyət

- Bir cümlədə bir neçə intent ola bilər. Məsələn, "No, thanks. I don't like milk." = `decline` + `dislike:milk`.
- **Düz** sayılmaq üçün üç şərt: lazım olan intent var, ziddiyyət yoxdur, artıq söz qalmayıb. Mövcud qayda da belədir (`packetAnswer.ts:93, :97`).
- **Ziddiyyət** tipik səhv variantı kimi yazılır, kind `reply` (bu gün Bölmə 6-da belədir: `src/data/unit6/lesson4.ts:47–56`, `lesson2.ts:19`, `:28`). Nümunələr:

| Ziddiyyət | Nümunə | Mənbə |
|---|---|---|
| razılıq + sevməmək | "Yes, please. I don't like milk." | `unit6/lesson2.ts:19` |
| imtina + acmaq (yemək təklifində) | "No, thanks. I'm hungry." | `unit6/lesson4.ts:53` |
| razılıq + doymaq | "Yes, please. I'm full." | `unit6/lesson4.ts:51` |
| seçim sualına "hə" | "Tea or coffee? — Yes, please." | `unit6/lesson1.ts:39` |
| təklifə "Do you…?" cavabı | "No, I don't." | `unit6/lesson4.ts:55` |
| salam + sağollaşma | "Hello! Bye!" | `packetAnswer.ts:93` |

- **Prioritet sabitdir:** təmir → öz məlumat → hədəf intent (ziddiyyətsiz) → kiçik düzəliş → çatmayan hissə → tipik səhv → başqa intent → heç nə. Bu, mexanikanın sırasıdır (§3.0.6). Ziddiyyət "tipik səhv" pilləsindədir.

### 3.7 Yoxlama

- Yeni skript: `scripts/check-intents.cjs`. Node ilə işləyir. Jest qurulmayıb (`package.json`-da yoxdur), kataloq da bunu rədd edib.
- Hər intent üçün cədvəl: ən az 10 qəbul və 10 rədd nümunəsi (dizayn hədəfi). Rədd nümunələrinə Azərbaycanlı öyrənənin tipik səhvləri daxildir (`docs/AZ_OYRENEN_SEHVLERI.md`, `BOLME_*_XERITESI.md`-dəki "Səhv" sətirləri). Məsələn, "Where you from?" (`docs/BOLME_3_XERITESI.md:19`), "I not like milk" (`docs/BOLME_6_XERITESI.md:40`).
- Hər dialoqun hər nümunəsi öz şaxəsini seçməlidir (`check-dialogues`, mexanika §3.3).
- `check-taught`-a `screen` budağı **mütləq** əlavə olunur (mexanika §3.0.5). Yoxlama zəiflədilmir.

---

## 4. Şaxə qaydaları

### 4.1 Limitlər

| Qayda | Dərs | İmtahan | Mənbə |
|---|---|---|---|
| Öyrənənin növbəsi | 2–3 | ≤2 | kataloq S3, mexanika §3.3 |
| Qiymətli növbə | 2–3 (mexanika). Bu sənəd 2 tövsiyə edir | ≤2 | Açıq sual 1 |
| Növbədə şaxə | ≤2 + təmir | ≤2 + təmir | mexanika §3.3 |
| Kanonik yol | məcburidir, sona çatır | eyni | mexanika §3.3 |
| Mini dialoq hissədə | ≤1 | — | kataloq S3 |
| Tərəf-müqabil sətri dialoqda | ≤6 (təklif) | ≤4 (təklif) | dialoq dizayn materialı |
| Axın növbəsi ("Bye!", "Here it is!") | qiymətlənmir, Kömək yoxdur | eyni | mexanika §3.3 |
| `aside` (yan reaksiya) | ≤1 (təklif) | yox | §2.3 |

Mexanikanın qaydası (2–3 qiymətli növbə) qərar verilənə qədər qüvvədədir. 2 tövsiyəsinin səbəbləri: proxy saatda 20 sorğu qəbul edir (`server/speech-proxy/README.md:28`), hər növbədə təsdiq addımı var (§2.2), dialoq adi tapşırıqdan uzun çəkir.

### 4.2 Şaxə necə seçilir

- Hər `expects` sətrində bir və ya bir neçə intent var. Biri kifayətdir.
- Sıra datadadır. Uyğun gələn ilk sətir şaxəni seçir.
- Kiçik düzəliş (apostrof, am/is/are) → həmin şaxə. Növbə "qismən" qeyd olunur.
- Dil səhvi və ya başqa intent → ilk cəhd yazılır. Sonra bir dəfə neytral "Bir də de" (məşq). İkinci cəhd düzdürsə həmin şaxə, deyilsə kanonik şaxə (mexanika §3.3).
- Yoxlanmadı və Keç → kanonik şaxə.
- **Kanonik şaxə** ən neytral reaksiyalı şaxədir (məsələn, "OK!"). O, situasiyaya zidd olmamalıdır.

### 4.3 Tərəf-müqabil yalnız mövcud səslə danışır

Qaydalar:
- Hər sətir `audio/audio_manifest.json`-da **həmin rolda** olmalıdır ("səs = kimlik"). Narrator heç vaxt tərəf-müqabil deyil.
- Səhv formalı sətirlər heç vaxt çalınmır (kataloqun deny-list-i). Manifestdə narrator-un qəsdən səhv sətirləri də var. Məsələn, "It's in the table." Bunlar yalnız səhv nümunəsidir.
- Reaksiyanın ingiliscəsi həmin dərsə qədər öyrədilmiş olmalıdır (`check-taught`).
- Şaxənin reaksiyası həmin səsdə yoxdursa, sıra belədir: 1) həmin səsdəki ümumi reaksiyanı işlət; 2) şaxəni başqa şaxə ilə birləşdir; 3) yalnız sonra yeni səs yaz (kataloq, sual 14).

**Ümumi reaksiyalar (manifestdə yoxlanıb):**

| Səs | "OK!" | "Oh, OK!" | "Thanks!" | "Nice!" / "Really? Nice!" | "Me too!" |
|---|---|---|---|---|---|
| boy (Lamir) | var | var | var | yox | var (emoji ilə) |
| girl (İlora) | var | var | var | yalnız "Really? Nice!" | var |
| friend (Tessa) | var | var | var | yox | var (emoji ilə) |
| strangerF | var | var | var | ikisi də var | var |
| strangerM | **yox** | var | var | ikisi də var | **yox** |

Bu reaksiyalar kursda Bölmə 2–3-dən işlənir. Məsələn, strangerF "Nice!" u2d7b_c09 review-da, "Oh, OK!" u3d5b_c11-də.

### 4.4 Brif §5: "ağıllı" davranış qaydalarla

| Brif §5 istəyi | Necə | Yeni səs |
|---|---|---|
| Cavaba görə növbəti replika dəyişir | şaxə (§4.2) | adətən 0 |
| Öyrənən əks sual verir | `askBack` → `aside` (məs. "Me too!") | 0, əgər səsdə varsa |
| Fərqli düzgün cümlələr eyni məqsəddir | intent + slot | 0 |
| Söhbət əvvəlki cavabı nəzərə alır | yalnız dialoq daxilində: seçilmiş şaxə yadda qalır. Tapşırıqlar arasında yox (mexanika §4.2) | 0 |
| Personaj dəqiqləşdirir | "Is that right?" sətirləri (friend, girl, strangerM-də var; boy və girl-də nömrə təkrarı var), Düzəliş növbəsi | çox vaxt 0 |
| "Sorry?", "Again, please.", "More slowly, please." | təmir (§5) | 0 |
| Personaj təkrar və yavaş danışır | eyni fayl 0.75 ilə və ya aydın variant | 0 |
| Danışıq təbii bitir | `end` qovşağı | 0 |

### 4.5 Nümunə A — Bölmə 6, Dərs 2 (Mini dialoq, şaxəli)

Situasiya (1 sətir): "Kursda fasilədir. Yeni tanış qəhvə hazırlayır."
Tərəf-müqabil adsızdır (strangerF). Burada sirr yoxdur. Məqsəd şaxədir.

| Addım | Kim | Nə deyilir | Sonra |
|---|---|---|---|
| 1 | strangerF | "Do you like coffee?" | — |
| 2 (qiymətli) | öyrənən | Şaxə 1: "Yes, I do." / "Yes, I like coffee." | strangerF: "Milk?" |
| | | Şaxə 2: "No, I don't." / "No, I don't like coffee." | strangerF: "Tea?" |
| | | Əlavə "And you?" → yan reaksiya | şaxə 1: "Me too!", şaxə 2: "No, I don't." |
| 3 (qiymətli) | öyrənən | "Yes, please." | strangerF: "OK!" |
| | | "No, thanks." / "No, thanks. I don't like milk." | strangerF: "Oh, OK!" |

Başqa hallar:
- "Yes, please. I don't like milk." → ziddiyyət, Səhv, kind `reply` (bu gün də belədir, `unit6/lesson2.ts:19`).
- "Milk?"-ə "Coffee, please." → başqa intent (`choose`) → "Situasiyaya uyğun deyil".
- 3-cü addımda tək "Yes, please." kifayətdir. Bu, bugünkü U6 D2 tapşırığından fərqlidir: orada "Milk?"-ə səbəb də lazımdır, tək razılıq çatmayan hissə sayılır (kind `missing`, `unit6/lesson2.ts:30`). Dialoqda səbəb isə könüllüdür, çünki söhbət davam edir.
- 2-ci addımda yalnız "Yes." → qısa cavab tam deyil. Növbədə `parts` varsa "Bir hissə qaldı". Bu, çılpaq "yes" haqqında mövcud istifadəçi qaydasına uyğundur (`packetAnswer.ts:51`).

Səs: 7 sətrin hamısı strangerF-də var ("Do you like coffee?", "Milk?", "Tea?", "Me too!", "No, I don't.", "OK!", "Oh, OK!"). **0 yeni səs.**
Öyrədilib: "Do you like …?" U6 D2 (`unit6/lesson2.ts:102`); "Yes, I do. / No, I don't." U3 D7; "No, thanks." U6 D1 (`unit6/lesson1.ts:143`); "Yes, please." U6 D1-in izahında (`lesson1.ts:57`) və U6 D2 nümunə cavabında (`lesson2.ts:30`); milk U6 D2; "OK!", "Oh, OK!" Bölmə 3-dən işlənir.

### 4.6 Nümunə B — Bölmə 2, Dərs 2 (personaj dəqiqləşdirir)

Situasiya: "Kursda Lamir nömrəni yazır. Öz nömrəni de (istəsən, uydur)." Rol kartında nömrə yoxdur.

| Addım | Kim | Nə deyilir |
|---|---|---|
| 1 | boy | "What's your phone number?" (var, u2d2_c10) |
| 2 (qiymətli) | öyrənən | "It's" + öz nömrəsi (rəqəm və ya söz) |
| 3 | boy | öyrənənin dediyi nömrə + "Is that right?" (var, u2d2_c12 review) |
| 4 (qiymətli) | öyrənən | "Yes, that's right." (`confirmYes`, `packetAnswer.ts:52`) |
| 5 (son) | boy | "Thanks!" (var) |

- Burada şaxə yoxdur. Bu, "personaj dəqiqləşdirir" davranışının nümunəsidir.
- Nömrə deyilməsə (məs. yalnız ad) → "Situasiyaya uyğun deyil" ("Nömrəni de"). Söhbət kanonik yolla davam edir.
- Yalnız "Yes." → kifayət deyil (`packetAnswer.ts:51`).
- Risk: rəqəmlərin səslə tanınması. Rəqəm ↔ söz normallaşdırması lazımdır.
- **0 yeni səs.**

---

## 5. Təmir növbələri

### 5.1 Nə öyrədilib

| İfadə | Harada | Kod |
|---|---|---|
| "Sorry? I don't understand." | U1 D7, söz kartı d7_c03 | `src/data/unit1/lesson7.ts:39–44` |
| "Say that again, please." | U1 D7, d7_c04 | `lesson7.ts:46–50` |
| "More slowly, please." | U1 D7, d7_c04b | `lesson7.ts:52–55` |
| Qısa formalar "Again, please.", "Slowly, please." | qəbul olunur | `lesson7.ts:6–7` |
| "Sorry!" (üzr) | U1 D6 | `unit1/lesson6.ts:48` |

Qeyd: `BOLME_1_XERITESI.md` (13 Noy təklifi) qısa formaları istehsal forması kimi yazır. Kod isə söz kartlarında uzun formaları öyrədir. İkisi də qəbul olunur.

### 5.2 Necə tanınır

- Mövcud regex-lər: `dontUnderstand` (`packetAnswer.ts:42`), `repeat` (`:43`), `slow` (`:57`), `sorry` (`:39`).
- Normallaşdırma sual işarəsini silir. Ona görə təmir gözlənilən yerdə çılpaq "Sorry" təmir sayılır.
- U1 D7-dən əvvəl təmir intenti bağlıdır. Tərəf-müqabil də "Sorry?" demir. Bu, mövcud qaydadır: Canlı söhbətdə "Sorry?" reaksiyası yalnız öyrədiləndən sonra çıxır (`DesignLesson.tsx:323–326`).

### 5.3 Nə olur

| Öyrənən deyir | Tərəf-müqabil | Yazılır |
|---|---|---|
| "Sorry?", "Say that again, please.", "Again, please.", "Sorry? I don't understand." | Sətri təkrarlayır. Mexanika qaydası: 0.75 sürətlə (real 0.7, `DesignLesson.tsx:84`). Bitişik sətirdirsə aydın variantı çalınır | heç nə |
| "More slowly, please.", "Slowly, please." | 0.75 sürətlə təkrarlayır | heç nə |
| Eyni sətirdə 3-cü təmir | Sətrin mətni açılır (təklif). Danışıq nəticəsi dəyişmir (mexanika §2.4) | heç nə |
| Təmir tapşırığın hədəfidir (Başa düşmədim rejimi, 1-ci növbə) | təkrarlayır | növbə düz. Birbaşa düz cavab da düzdür (kataloq S3) |

- Təmir heç vaxt səhv deyil.
- İmtahanda da işləyir, çünki təkrar dinləmək olar (kataloq §9).
- Mexanikaya görə təmir yalnız Mini dialoqdadır (§3.0.6, 2-ci pillə). Danış və Soruş və et-də təmir cümləsi 8-ci pilləyə düşüb "Situasiyaya uyğun deyil" yazıla bilər. Bunu Açıq sual 2-də soruşuram.

**Bitişik sətirlər və aydın variantları (manifestdə yoxlanıb):**

| Səs | Bitişik | Aydın variant |
|---|---|---|
| boy | "Hellohowareyou?" | "Hello! How are you?" |
| girl | "Hiwhat'syourname?" | "Hi! What's your name?" |
| strangerF | "Hellohowareyou!" | "Hello! How are you?" |

### 5.4 Nümunə C — Bölmə 1, Dərs 7 (Başa düşmədim)

Situasiya: "Metroda səs-küy var. Lamir sənə nəsə deyir."

| Addım | Kim | Nə deyilir | Sonra |
|---|---|---|---|
| 1 | boy | "Hellohowareyou?" | — |
| 2 (qiymətli, təmir gözlənilir) | öyrənən | "Sorry? More slowly, please." / "Sorry? Say that again, please." / "Again, please." | boy: "Hello! How are you?" |
| | | Birbaşa "I'm fine, thanks. And you?" | düz; 3-cü addım atlanır |
| | | "Bye!" | "Situasiyaya uyğun deyil" (kind `situation`) |
| 3 (qiymətli) | öyrənən | "I'm fine, thanks. And you?" | boy: "I'm fine, thanks." |
| | | "I'm fine, thanks." / "I'm OK, thanks." (əks sualsız) | boy: "OK!" |

Səs: boy-da "Hellohowareyou?" (d8_c09 review), "Hello! How are you?", "I'm fine, thanks." (d4_c07 review), "OK!" var. **0 yeni səs.**
Öyrədilib: "How are you? I'm fine / OK, thanks. And you?" U1 D4; təmir U1 D7.

### 5.5 Tərəf-müqabilin "başa düşmədim"i

Hər səsdə belə sətir var (manifestdə yoxlanıb):

| Səs | Sətir |
|---|---|
| boy | "Sorry? I don't understand." |
| girl | "Say that again, please." (çılpaq "Sorry?" yoxdur) |
| friend | "Sorry?", "Say that again, please." |
| strangerF | "Sorry? I don't understand.", "Sorry? Say that again, please." |
| strangerM | "Sorry? Say that again, please." |

Harada işlənir:
- Soruş və et-də öyrənən başqa məlumatı soruşanda (mexanika §3.2).
- Təklif: tanınmayan danışıqda bir dəfə, heç nə yazmadan (Açıq sual 3).
- Yalnız U1 D7-dən sonra.

---

## 6. Gizli məlumat (information gap)

### 6.1 Qaydalar

- Lazım olan fakt suala və ya səsə qədər ekranda yoxdur: nə situasiyada, nə səhnədə, nə kartlarda. `check-screens` bunu yoxlayır (mexanika §3.0.8, 4-cü bənd).
- Transkript yalnız hərəkətdən sonra açılır.
- Danışıq nəticəsi sual anında yazılır və kilidlənir. Sonrakı hərəkət məşqdir, heç nə yazmır (mexanika §2.4).
- Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır. Belə fakt dinləmə hədəfi olmur (kataloq §6).
- Dəyişən sirr yalnız adsız tanışdadır (strangerF, strangerM).

### 6.2 Brifdəki namizədlərlə birləşmə

| Brif kodu | V2-də harada | Məlumat kimdədir | Öyrənən nə edir | Bacarıq |
|---|---|---|---|---|
| S2 | Soruş və et: seç, qeyd et, hazırla | tərəf-müqabildə | soruşur, sonra toxunur, yığır, hazırlayır | danışıq (sual) |
| S3 | Mini dialoq | tərəf-müqabildə, söhbətin içində | sirr söhbətin davamını dəyişir. Hərəkət lövhəsi yoxdur. A1-də bu zəif boşluqdur. Güclü boşluq S2-dədir | danışıq |
| S5 | Danış → Şəkildən de | öyrənəndə (şəkil). Tərəf-müqabil görmür | deyir. Tərəf-müqabil `replies` ilə "edir" | danışıq |
| S6 | Danış → Düzəlt; Mini dialoq → Düzəliş növbəsi | tərəf-müqabildə səhv məlumat (kartda, neytral rəng) | inkar + düz fakt (2 hissə). Yalnız "No." → Bir hissə qaldı | danışıq |
| R2 | Oxu və et → Detektiv | 2–3 yazılı mənbədə | birləşdirir, toxunur | oxu |
| M1 | Bölmə missiyası (qat) | hər addımın öz situasiyasında | hər addım ayrıca qiymətlənir. Tapılan fakt növbəti addımda yenidən verilir (mexanika §4.2) | — |
| əlavə | Dinlə və et (fakt hovuzu); Ötür, Xəbər çatdır (U3 D5-dən) | səsdə; A-da (B-də yox) | hərəkət edir; çatdırır | dinləmə; danışıq / yazı |

Düzəlt üçün qayda: səhv yalnız kartda görünür. O, real "Yoxlanmadı" ilə qarışmamalıdır (mexanika §3.1).

### 6.3 Sirr variantları

| Qayda | Nə |
|---|---|
| Kimdə dəyişir | Yalnız strangerF, strangerM. Adlı personajda 1 sabit sirr, kanonda qeydiyyatlı. |
| Neçə | ≥2, ideal ≥3. Hamısı eyni rolda qeydə alınıb. |
| Səs = cins | Qadın səsi → qadın adı. "I'm Murad. Nice to meet you!" strangerF-dədir (d3_c10 review). Ya işlənmir, ya strangerM ilə yenidən yazılır (kataloq). |
| Toxum | Dərsdə cəhd ID-si (`beginLesson` qaytarır, `src/store/userStore.ts:30`). Təkrarda gün. İmtahanda hər cəhd. |
| Təkrar | Review öz sirr siyahısını daşıyır (əsasla eyni deyil). Heç nə saxlamadan "təkrarda başqası gəlir". |
| Lövhə | Hər sirrin hədəfi lövhədədir, üstəlik ən az 1 əlavə. Kart ≥3. Bəli/xeyr qərarında 2 (fərziyyə Q10). |
| Situasiya | Sirri vermir. |
| Pilot u6d2_c07 | Tessa adlıdır → sirr sabitdir, təkrarda dəyişmir. |

### 6.4 Nümunə D — Bölmə 5, Dərs 3a (Soruş və seç)

Situasiya: "Kurs otağında telefonunu unutmusan. Növbətçi qız onu görüb."
Lövhə: kodla çəkilmiş otaq (`DrawnScene` room). 4 yer: masanın üstü, stulun altı, stulun üstü, masanın altı. Telefon görünmür.

| Addım | Kim | Nə |
|---|---|---|
| 1 (qiymətli) | öyrənən | "Excuse me, where's my phone?" / "Where's my phone?" / "Where is my phone?" |
| 2 | strangerF, sirr (biri) | "It's on the table." / "It's under the chair." / "It's on the chair!" |
| 3 (yazılmır) | öyrənən | yerə toxunur → telefon çıxır, transkript açılır |

- "Where my phone?" → Səhv (tipik səhv, `docs/BOLME_5_XERITESI.md:49`).
- "Phone?" → Səhv, kind `question` ("Tam sual qur", mexanika §3.2).
- "It's on the table." (sual yerinə cavab) → "Situasiyaya uyğun deyil". Tərəf-müqabil: "Sorry? I don't understand."
- Yanlış yerə toxunmaq → boz "Bir də dinlə" (heç nə yazılmır).
- Səs: 3 sirr strangerF-də var (u5d3_c08, u5d3_c08 review, u5d3_c11 review). Hamısı U5 D3a sözləridir. **0 yeni səs.**
- Əgər tapşırıq İloradırsa (köhnə u5d3_c11), sirr sabitdir. Onda girl "It's on the table." işlənir (var, u5d3_c06 review). "bed" 1-ci hissədə öyrədilmir (kataloq §6).

### 6.5 Bölmələr üzrə ilk görünmə (təklif)

Dialoq dizayn materialından götürülüb. Mərhələ 3 xəritəsi dəqiqləşdirir.

| Bölmə | Sirr | Kimdə |
|---|---|---|
| U1 D3 | yeni tanışın adı | strangerF (dəyişən) |
| U2 D2, D4 | nömrə, hərf-hərf soyad | adsız (dəyişən); hər rəqəm və hərf səsi qeydə alınmış olmalıdır |
| U3 D1 | ölkə | adsız (dəyişən) |
| U4 D1 | şəkildəki adam kimdir | adlı ailədə sabit |
| U5 D3 | əşyanın yeri | adsız (dəyişən) və ya adlı (sabit) |
| U6 D2 | sevirmi | Tessa (sabit, pilot u6d2_c07) |

---

## 7. Cavab növləri necə axır

### 7.1 Yoxlama sırası (mexanika §3.0.6, qısa)

1. Boş → heç nə.
2. Təmir (Mini dialoqda) → təkrar, heç nə yazılmır.
3. Öz məlumat (`pattern`) → düz.
4. Hədəf intent (ziddiyyətsiz, artıq sözsüz) → düz. Dərsin forması deyilsə → düz + "Dərsin ifadəsi: X".
5. Kiçik düzəliş (apostrof, am/is/are) → qismən.
6. İki hissədən biri deyilib → Bir hissə qaldı.
7. Tipik səhv variantı və ya ziddiyyət → Səhv (kind ilə).
8. Başqa tanınan intent → Situasiyaya uyğun deyil.
9. Heç nə uyğun deyil → danışıqda Yoxlanmadı (`packetAnswer.ts:100`), yazıda Səhv.

### 7.2 Hallar cədvəli

Nümunələrin çoxu Bölmə 6-dandır: tərəf-müqabil "Milk?" deyir. Növbə razılıq və ya imtina, Danış-da həm də səbəb istəyir.

| Hal | Nümunə | Ekranda (mexanika §1.2) | Söhbətdə | Yazılan |
|---|---|---|---|---|
| Düz | "No, thanks. I don't like milk." | "Əla!" | şaxə, reaksiya "Oh, OK!" | `first: 'correct'` |
| Düz, dərsin forması deyil | "Do you like milk?" sualına "Yes, I like milk." (hədəf "Yes, I do.") | "Əla!" + "Dərsin ifadəsi: Yes, I do." | şaxə | `first: 'correct'` (qismən deyil) |
| Köməklə düz | İlk söz və ya Nümunə açılıb | "Düzgündür" + "Köməklə" | şaxə | `assisted` |
| Kiçik düzəliş | yazıda "I dont like milk." | narıncı "Fikrin aydındır!" | şaxə | `partial` |
| Bir hissə qaldı (Danış) | yalnız "No, thanks." | narıncı ✓/○ | gözləyir; qalan hissə deyiləndə birləşir (`joinSituation`) | heç nə; "Davam et" → Səhv, kind `missing` |
| Dil səhvi | "No, thanks. I not like milk." | "Bir daha baxaq" + istiqamət, cavab yox | bir neytral "Bir də de"; sonra kanonik | `first: 'wrong'`, kind `do` |
| Situasiyaya uyğun deyil | "Coffee, please." | "Vəziyyətə diqqət" | bir neytral "Bir də de"; sonra kanonik | `first: 'wrong'`, kind `reply` / `situation` |
| Ziddiyyət | "Yes, please. I don't like milk." | izah: "Birini seç" | dil səhvi kimi | kind `reply` |
| Heç nə uyğun deyil | kursdan kənar söz | danışıq: "Yoxlanmadı"; yazı: Səhv | danışıq: kanonik | danışıq: heç nə; yazı: `first: 'wrong'` |
| Yoxlanmadı (tanıyıcı yox, proxy yox, sessiya yox, səs <0.3 və ya >20.5 s, inam <0.35) | — | "Özünü dinlə" paneli | kanonik; S2-də tərəf-müqabil yenə cavab verir | `unverified` (`cloudSpeech.ts:20, 23, 33`) |
| Təmir | "Sorry? Say that again, please." | — | təkrar | heç nə |
| Keç | "Keç" | — | Mini dialoqda bütün tapşırıq keçilir | `skipped`. Əvvəl yazılmış ilk səhv qalır |
| Yazılı yol | eyni cümlə yazılıb | eyni | eyni | eyni + `written: true` → yazı bacarığı |

Səhvdən sonra düz cümlə dərhal göstərilmir. Əvvəl istiqamət gəlir, nümunə yalnız ikinci səhvdən sonra (mexanika §2.3).

### 7.3 Mini dialoqda bir nəticə

Mexanikanın birləşdirmə qaydası (§3.3), yalnız qiymətli növbələrdən:
1. Hər hansı növbədə yoxlanmış ilk cəhd səhvdirsə → Səhv və ya Situasiyaya uyğun deyil (ilk səhv növbənin kind-ı).
2. Yoxsa hər hansı növbə Yoxlanmadıdırsa → heç nə yazılmır.
3. Yoxsa Keç → keçildi.
4. Yoxsa hər hansı növbədə kömək → Köməklə.
5. Yoxsa hər hansı növbə qismən → Qismən.
6. Qalan hal → Düz.

- Təmir və axın növbələri heç vaxt səhv deyil.
- Hər hansı qiymətli növbə yazılıdırsa, bütün tapşırıq yazı bacarığına düşür (`DesignLesson.tsx:1580`, mexanika §3.3).
- Düzəliş növbəsindən əvvəl növbə Yoxlanmadı olubsa, düzəliş atlanır, kanonik yol gedir.

### 7.4 Soruş və et

- Natamam sual ("Name?") → Səhv, kind `question`, izah "Tam sual qur" (mexanika §3.2).
- Təklif sözü ("Milk?") → bu, `offer` intentidir, dil səhvi deyil. Sevib-sevmədiyini soruşmaq lazımdırsa → "Situasiyaya uyğun deyil", izah: "Təklif etdin. Sevib-sevmədiyini soruş." Brif §9 tələb edir: düzgün, amma hədəfdən kənar cavab dil səhvi kimi göstərilməsin.
- Başqa məlumatı soruşmaq → "Situasiyaya uyğun deyil". Tərəf-müqabil "Sorry?" sətrini deyir.
- Yoxlanmadı → tərəf-müqabil yenə cavab verir (kanonik). Hərəkət məşq kimi davam edir.

### 7.5 Yaz

- Cavab balonu yalnız mətndir, yeni səs istəmir. Ona görə yazıda şaxə ucuzdur: yalnız `check-taught` lazımdır.
- Heç nə uyğun deyilsə → Səhv (`other`, `commonSlip`).
- Keç yoxdur.
- "Bir hissə qaldı" Yaz-da yalnız `isMissingPart` genişləndikdən sonra işləyir (bu gün yalnız `voice` + `situation`, `designLesson.ts:468`).
- Təmir burada yalnız tapşırığın hədəfidirsə cavabdır (məs. d8_c09, mesaj "Hiwhat'syourname?", `unit1/lesson8.ts:127–130`).

### 7.6 İmtahan və təkrar

- **İmtahan** (kataloq §9): Kömək yoxdur. Məşq cəhdi yoxdur. "Bir hissə qaldı" yoxdur (dərhal Səhv, kind `missing`). Mini dialoq ≤2 növbədir. Düzəlt rejimləri yoxdur. Təmir və təkrar dinləmək olar.
- **Təkrar:** eyni qrafik forması, başqa adam və ya situasiya (mexanika §3.3). Adsız tanışın sirri review-un öz siyahısından gəlir.
- **Yazılı əkiz** (fərziyyə Q1): eyni `DialogueSpec` çat kanalında işləyir. Tərəf-müqabil sətirləri mətn balonu olur, öyrənən yazır. Nəticə yazı bacarığıdır. İntervallar dəyişmir.

---

## 8. Sərbəst danışıq: A1-in sərhədləri

### 8.1 Brif §9 → V2

| Brif §9 qaydası | V2-də |
|---|---|
| Hazır cavab variantı göstərilmir | Danışıq ekranlarında seçim yoxdur. Kömək 3 bir nümunə göstərir, yalnız istəyəndə. |
| Bir neçə düzgün cavab qəbul olunur | intent + slot |
| Qrammatik məqsəd ayrıca | `target`: düz + "Dərsin ifadəsi: X" (qismən və ya səhv deyil) |
| Situasiyaya uyğunluq ayrıca | ziddiyyət variantları (kind `reply`, `situation`) |
| Dərsin hədəfi qorunur | `target`; am/is/are hədəfdirsə qismən yoxdur (`designLesson.ts:217`) |
| Dərsdə ≥2 müstəqil danışıq | kataloq §6 |
| Əzbər cümləni təkrar etmək tələb olunmur | "Növbə sənindir" köhnə "Dinlə və təkrarla"nı əvəz edir; review adamı və faktı dəyişir |
| Cavabı müxtəlif üsulla demək | intentin bütün formaları |
| Öz həqiqi məlumatı | `S1.self`, `pattern`: həqiqi və ya uydurma dəyər |

### 8.2 Nə edirik, nə etmirik

| Edirik | Etmirik |
|---|---|
| Qısa cavab, 1–2 cümlə (iki hissə `parts` ilə) | Açıq sual: "Gününü danış" |
| Öz məlumat: ad, ölkə, yaş, nömrə | Sərbəst monoloq: "Otağını təsvir et" |
| Bağlı siyahıdan seçim: içki, rəng, ailə | 2-dən çox cümləlik cavab |
| Əks sual, təmir, söhbəti açmaq | Keçilməmiş qrammatika |
| Kanonik yolla həmişə sona çatan söhbət | Mövzunu dəyişmək, sonsuz söhbət |

Texniki sərhədlər (bu gün kodda):
- Səs 0.3 saniyədən qısa və ya 20.5 saniyədən uzun olsa "Yoxlanmadı" (`cloudSpeech.ts:20`).
- Proxy: istifadəçiyə saatda 20 sorğu, eyni vaxtda 1 sorğu (`server/speech-proxy/README.md:28`). Mini dialoqun hər səsli növbəsi bir sorğudur. Ona görə hissədə ≤1 Mini dialoq (kataloq).

### 8.3 Niyə dil modeli (LLM) yoxdur

1. **İstifadəçi şərti.** Xarici AI yoxdur, əlavə pul yoxdur. Tətbiq "süni intellekt" iddia etmir (`docs/AGILLI_OYRENIM.md:4–5`). Zəng planı da sona saxlanıb (`docs/AI_ZENG.md:3`).
2. **Səs = kimlik.** Model yeni cümlə yazır. O cümlənin personajın qeydə alınmış səsi yoxdur. Sintetik səs personajın səsindən fərqlənir.
3. **Öyrədilməmiş ingiliscə.** Əvvəlcədən yazılmış hər sətri `check-taught` yoxlayır. Modelin cavabını əvvəlcədən yoxlamaq olmur.
4. **Qiymət sabit olmalıdır.** Eyni cavab hər dəfə eyni nəticə almalıdır. Səhv növünü (kind) müəllif yazır, mətndən təxmin edilmir (`errorKinds.ts:2`). Səhv yaddaşı və təkrar bu sabitliyə söykənir.
5. **Texnika.** Model internet və server istəyir. Expo Go-da yeni native modul yoxdur. Bulud tanıması özü də hələ pilotdur.
6. **Məxfilik.** Öyrənənin mətni və səsi üçüncü tərəfə gedərdi. Proxy üçün də ayrıca razılıq lazımdır (README).
7. **A1-də ehtiyac azdır.** Bir dərsdə 4–6 yeni vahid var (`docs/BOLME_2_XERITESI.md:13`). Mümkün cavablar azdır, qayda ilə tutulur.

### 8.4 Modelsiz nə qədər ağıllı ola bilər

Olur:
- Cavaba görə şaxə, əks suala reaksiya, təmir, yavaş təkrar, dəqiqləşdirmə, təbii son.
- Fərqli düzgün cümlələr bir məqsəd kimi.
- Ziddiyyəti tutmaq ("Yes, please. I'm full.").
- Adsız tanışda hər dəfə başqa sirr.

Olmur (dürüst):
- Gözlənilməyən, amma düzgün cümlə. Danışıqda "Yoxlanmadı" olur (heç vaxt Səhv). Yazıda isə Səhv yazıla bilər. Bu, real riskdir. Azaltmaq üçün: intentlər geniş yazılır, `check-quality` (Q1: başqa yazılış da düzdür) işlədilir, pilotda tapılan variantlar əl ilə əlavə olunur. Açıq sual 4.
- Uzun, sərbəst söhbət. Bu, ancaq gələcək zəng planında, ayrıca qərarla.

---

## 9. Səs büdcəsi və yoxlamalar

- Bu sənədin 4 nümunəsi (A, B, C, D): **0 yeni səs.**
- Xəritəyə görə bütün kataloqda cəmi 7 yeni səs sətri lazımdır, 9 tapşırıq işlədir (`SES_VE_VIZUAL_EHTIYACLAR.csv`):
  - strangerM "I'm Murad. Nice to meet you!" (d3_c10, d3_p1)
  - strangerF "No, I'm not." (u3d4_c09, u3d4_c12)
  - strangerM "Hi! I'm Ali." (d2_p3)
  - friend "This is my brother. His name is Elvin. This is his wife. Her name is Lala." (u4d3_drag)
  - girl "Under the chair!" (u5d4_c10)
  - girl "Where's my umbrella?" (u5d7_c09)
  - friend "Hi! Do you have my pen?" (u6d1_c02)
- Bölmə 5–6 üçün yeni sətir yüklənən paketə düşür, tətbiqə qoşulmur. Tətbiqin ölçüsü böyüməməlidir (layihə qaydası 16, səs ölçüsü).

Yoxlamalar:

| Skript | Nə yoxlayır |
|---|---|
| `check-intents.cjs` (yeni) | hər intentin qəbul və rədd cədvəli; açılma dərsi; slot sözləri öyrədilib |
| `check-dialogues.cjs` (yeni, mexanika §3.3) | hər sətir manifestdə həmin rolda; kanonik yol sona çatır; limitlər; hər nümunə öz şaxəsini seçir; tərəf-müqabil sətrində səhv ingiliscə yoxdur |
| `check-screens.cjs` (yeni) | situasiya sirri vermir; sirr ≥2 və hamısı səsli; adlı personajda sirr sabit |
| `check-taught` (`screen` budağı ilə) | nümunələr, reaksiyalar, `aside`, `clear` sətirləri öyrədilib |
| `check-error-kinds` | hər spesifik səhv variantında kind var |
| `check-recorded-audio` | hər səslənən sətrin faylı var |

---

## 10. Brif §26 ilə bağ

| §26 sualı | Bu sistemdə nə kömək edir |
|---|---|
| Hazır cavab olmadan cümlə qurur? | seçim yoxdur; intent çox formanı qəbul edir |
| Xarici insanı mətnsiz başa düşür? | tərəf-müqabilin mətni növbədən sonra açılır; sirr yalnız səsdədir |
| Özü söhbət başladır? | Sən başla, Sən başlat rejimləri |
| Dialoqu davam etdirir? | şaxələr, əks sual |
| Yanlış anlaşılmanı düzəldir? | təmir; Düzəlt və Düzəliş növbəsi kataloqda var, xəritədə işlənmir (0 tapşırıq) |
| Eşitdiyindən istifadə edir? | Soruş və et-in hərəkəti |
| Sözləri başqa situasiyada işlədir? | review adamı, yeri, faktı dəyişir; adsız tanışda sirr dəyişir |
| Həftə və ay sonra xatırlayır? | təkrar intervalları olduğu kimi qalır (1/3/7/14/30) |
| Köməkdən az istifadə edir? | Kömək pillələri; ölçmək yalnız ayrıca hesabat kimi (kataloq, sual 13) |
| Tələffüzü anlaşıqlı olur? | P1, balsız; Expo Go-da ölçülmür |

Bal, XP və irəliləmə bu suallara görə dəyişmir.

---

## Açıq suallar

1. **Qiymətli növbə sayı.** Mexanika dərsdə 2–3 qiymətli növbəyə icazə verir. Bu sənəd 2 tövsiyə edir (proxy limiti, hər növbədə təsdiq, vaxt). Hansı qalsın?
2. **Təmir Mini dialoqdan kənarda.** Danış, Soruş və et və Yaz-da "Sorry? Say that again, please." pulsuz təkrar olsunmu (heç nə yazılmadan)? İndiki sıra ilə o, "Situasiyaya uyğun deyil" yazıla bilər. Əlavə: "again" normal sürətlə, "slowly" 0.75 ilə fərqli işləsinmi?
3. **Tanınmayan danışıq.** Səs tanınıb, amma heç bir qaydaya uyğun deyilsə, tərəf-müqabil əvvəl öz "Sorry?" sətrini desinmi (bir dəfə, heç nə yazılmadan), sonra "Yoxlanmadı" paneli açılsın? Yalnız U1 D7-dən sonra.
4. **Yazıda tanınmayan söz.** Öyrənən düz quruluşla siyahıda olmayan söz yazır. Səhv yazılsın, yoxsa neytral "Bu sözü hələ tanımıram" çıxsın (heç nə yazılmadan)? Eyni sual öyrənənin öz şəhəri üçün: Bakıdan başqa şəhər adı yazsa nə olsun? (Məzmunda yalnız Baku qalır.)
5. **Yan reaksiya (`aside`).** Əks sual ("And you?") şaxəni dəyişmədən mövcud səslə cavab alsınmı (dialoqda ən çox 1)?
6. **Yazılı əkizin adı.** Fərziyyə Q1 onu Yaz ekranı adlandırır, mexanika §3.0.7 "eyni ekran, çat kanalı" deyir. Mühərrik eynidir. Fərq yalnız hesabatda və müxtəliflik sayındadır. Hansı ad qalsın?
7. **Təmirdən sonra mətn.** Eyni sətirdə 3-cü təmirdən sonra mətn açılsınmı? Bu, danışıq nəticəsini dəyişmir.
