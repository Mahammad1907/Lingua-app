# Səs kimliyi yoxlaması 3 — “başqa adamın səsi başqa yerdə çalırmı?” (15 dek 2026)

Bu sənəd tapılanları yazır. **15 Dek 2026: A-nın 1–3-cü bəndləri edildi** (sənədin sonu); qalanı B (yeni səslər) ilə birlikdə edilir.

## Necə yoxlandı
- Yazılmış səsi yalnız dərs ekranı (`DesignLesson.tsx`) çalır. Başqa ekranlar telefonun öz səsini işlədir.
- 3 agent işlədi:
  1. birincisi ekrandakı hər ▶ düyməsini izlədi: hansı mətn, hansı səs;
  2. ikincisi öz simulyatorunu yazdı: hər dərs, hər tapşırıq (əsas + təkrar), internet var / yoxdur;
  3. üçüncüsü ikisinin tapdığını kod və data ilə yoxladı, səhvləri düzəltdi.
- Bu sessiya da öz skripti ilə ayrıca ölçdü. Rəqəmlər üst-üstə düşdü.

## Əsas cavab
- Personajın **adi** sətirləri (səsli mesaj, dialoq, çat, zəng, “Səslə cavab”) Bölmə 5–6 faylları yüklənəndən sonra **öz səsi** ilə çalır: 1892-dən 1892-si.
- Eyni mətni iki fərqli adamın dediyi tapşırıq yoxdur.
- Amma aşağıdakı yerlərdə başqa adamın səsi, diktor və ya robot səsi çalır.

## Tapılanlar (vaciblik sırası ilə)

### 1. Tapşırıq Tessanı, İloranı və ya Lamiri adlandırır, səs isə yad adamındır — 21 versiya
Tapşırıqda `speaker`, `heard` və ya `replyBy` yoxdur, ona görə yad adamın səsi yazılıb.
- Tessa kişi səsi ilə danışır: u4d2b_c17 əsas (“Who's this?”, “Oh, nice!”), u5d8_c08 əsas (“Hi!”, “Sure. Here you go.”), u6d1_c02 əsas (“Hi! Do you have my pen?”, “Thanks!”). u6d1_c02-ni V2 xəritəsi də dəyişir (ACIQ T6).
- Lamir qadın səsi ilə danışır: u5d8_c08 təkrar (“Hello!”, “Sure. Here you go.”), b6_d3_p4 təkrar (“I like oranges…”), u5d6_c09 əsas (“Can I have a charger, please?”).
- Personaj eyni cinsdən yad adamın səsi ilə danışır:
  - u4d1_c03, u4d1_c09 əsas (təkrarda `replyBy` var), u4d1_c17, u4d2a_c14, u4d3_c15;
  - u4d2b_drag, u4d3_drag;
  - u4d6/u4d7/u4x profil;
  - u5d6_c08 (əsas və təkrar), u5x_c10, b6_d3_p4 əsas.

### 2. Kişi/qadın sözünü axtaran qayda xətalıdır — 36 versiyada 48 sətir
`voiceRole.ts`, sətir 30: `\b` Azərbaycan hərflərini hərf saymır. Nəticə:
- **Kişi səsi alanlar:** “qələmi” → “əmi”, “nömrə” → “Mr”, “Rəqəmi” → “əmi”. Məsələn, u2d7a_c03: “Qadın dolabının nömrəsini deyir”, amma “Eleven.” kişi səsi ilə çalır.
- **Qadın səsi alanlar:** sonu ü/ı/ş ilə bitən sözlər, yaxud şəkilçili sözlər: sürücü, dayı, qardaş, müdirin, kişidir.
  - u2d5_c17 təkrar: “O kişidir…”, amma səs qadınındır.
  - Sürücülər (u2d3b_c17, u2d3b_c11 təkrar, u3d1_c07 təkrar) qadın səsi ilə danışır.
- **Söhbətdə adı çəkilən adamın cinsini götürür:** u3d5b_c04-də qızın cavabı “He's from Georgia.” kişi səsi ilə çalır.

Qaydanı düzəltsək, bu sətirlər başqa səsə keçir, ona görə **yenidən yazılmalıdır**.

### 3. “Söhbəti sırala / tamamla” — 62 versiya, 216 sətir personajın səsini itirir
Bu tapşırıqlarda `rows[].en` cümlə deyil, növbə nömrəsidir ('1', '2'…). Cümlə `rows[].az`-dadır, `voicedLines` isə `en`-i götürür. Nəticə:
- Bu sətirlər personajın səsi ilə **heç vaxt yazılmayıb**. Diktor, robot və ya təsadüfi səs çalır.
- 15 sətirdə başqa personaj çalır:
  - hər iki halda: u2d7b_c14 təkrar “I'm forty. And you?” (Lamir → yad qadın), u4d8_c12 təkrar “What's her job?” (Tessa → yad qadın);
  - Bölmə 5–6 yükləndikdən sonra: u5d1_c29 “And this?” (Tessa → Lamir), u5d5_c09 (Tessa → Lamir), u6d2_c08, u6d3_c08, u6d5_c09, u6d6_c10, u6d8_c10 təkrar və başqaları.
- Öyrənənin öz sətri personaj səsi ilə çalır: u4x_c15 “Hi! Nice to meet you!” → Lamir, u6d7_c10 təkrar “Oh, nice!” → Tessa.

### 4. Bölmə 5–6 faylları hələ telefonda deyilsə — 20 eşidilən sətir başqa personajla çalır
`audioFor`-un son addımı (“ilk tapılan səs”) bunu edir. Bu, ilk açılışda, internet olmayanda və ya yaddaş təmizlənəndə olur.
- “OK!” (Tessa/İlora/Lamir) yad qadın səsi ilə çalır: u5d6_c04, u6d1_c06, u6d1_c11, u6d2_c05, u6d3_c06, u6d3_c11.
- “Oh, OK!” (İlora/Lamir) Tessanın səsi ilə çalır: u5d2_c09 təkrar, u6x_c04.
- “Hi! 👋” (Tessa) Lamirin səsi ilə çalır: u5d6_c13.
- “Tea?” (İlora/Lamir) yad qadın səsi ilə çalır: u6d1_c08, b6_d1_p3, b6_d3_p3 təkrar, b6_d6_p3.
- 7 sətirdə də diktor çalır.
- “Əvvəlki bölmədən” tapşırıqları Bölmə 6-da Bölmə 5 fayllarını istəyir, amma Bölmə 6-nın siyahısında 610 Bölmə 5 faylı yoxdur.

### 5. Bütöv cümləli “Sözü tamamla” cavabı verir — 25 versiya, imtahanlar da daxil
Düz variant personajın səsi ilə, səhv variantlar diktor və ya robot səsi ilə çalır. Öyrənən səsdən düz cavabı tanıyır.
- Məsələn: u5d6_c06 “Sure.”, u6d1_c09, u5d7_c10, u5d8_c09/c12, u6d2_c07, u6d3_c05, u6d4_c06, u6d5_c08, u6d6_c06, u6d8_c05.
- İmtahanlar: u5x_c06, u5x_c11, u6x_c05.
- İmtahanda variantlar ümumiyyətlə oxunmamalıdır.

### 6. Diktorun deməli olduğu mətn personajın səsi ilə çalır
Səbəb: həmin mətnin diktor faylı yoxdur, ya da eyni mətni tapşırıqda personaj deyir. Bu, cavab düymələrində, nümunələrdə, variantlarda və qayda kartında olur.
- d1_c05 “Hello!” / “Hi!” (İlora), d1_c08 “Goodbye!” (İlora), d5_c07 “Thank you!” (İlora).
- d5_p2 “Thank you!” / “Thanks!” (yad qadın).
- u3d5a_c10, u3d5b_c06, u3x_c13 (yad qadın); u4d5_c12 təkrar (Lamir); u4x_c11 (İlora); u5d6_c04 “Can I have a book, please?” (Tessa).
- Qayda kartı: d5_c06 “You're welcome.” (Lamir/Tessa), d7_c08 (Lamir).

### 7. Kiçik məsələlər
- **Canlı söhbət, səhv cavab:** partnyorun balonundakı “Sorry?” diktor səsi ilə çalır (45 tapşırıq).
- **u4d5_c05 zəng reaksiyası:** Tessanın “Oh, OK!” sözü, Bölmə 5 faylları telefondadırsa, Lamirin səsi ilə çalır.
- **u3d5a_c03 video zəng:** kartda İloranın şəkli və adı var, amma kişi səsi çalır.
- **Xülasə dialoq kartları** (d8_c02, u2d8_c02 … u6d8_c02): İlora/Lamir şəkli var, səs diktorundur. d8_c02-də öyrənənin sətri Lamirin şəklinin altındadır.
- **Yazılı sitat:**
  - d3_c09 əsas cümləsi robot səsi ilə çalır, d6_c10 əsas “Sorry!” diktorla çalır;
  - d3_c09 təkrarında kişinin mesajı qadın səsi ilə çalır.
- **Cavab səsi gec çalır:** cavabdan 350 ms sonra çalan səs kart dəyişəndə dayandırılmır (`DesignLesson.tsx:925`). Tez “Davam et” basılsa, səs növbəti kartda çala bilər.
- **Robot səsi:** “Sözü tamamla” cümləsi cavabdan sonra həmişə robot səsi ilə oxunur. Bu, d2_c02s “I am. I'm” kartında da olur.

## Düzəliş təklifi (sahibin qərarı lazımdır)
- **A. Yalnız kod, yeni səs yazmadan:**
  1. Personaj sətri heç vaxt başqa personajın faylını çalmasın: öz səsi, yoxdursa diktor, yoxdursa robot.
  2. Variant və cavab düymələri həmişə diktorla çalsın, imtahanda variantlar oxunmasın.
  3. 350 ms taymeri dayandırılsın.
  4. “Söhbəti sırala”da `voicedLines` `az`-ı götürsün.
  5. Kişi/qadın qaydası Azərbaycan hərfləri ilə işləsin. Bu, aşağıdakı yeni səslər yazılandan sonra edilir.
  6. 21 versiyaya `speaker` / `heard` yazılsın.
- **B. Yeni səslər:**
  - “Söhbəti sırala” üçün 121 sətir (85-i Bölmə 1–4-də, yəni tətbiqin içində);
  - “Sorry?” üçün 4 səs;
  - 1-ci və 2-ci bənd üçün təxminən 70 sətir.
  - Bölmə 1–4-dəki yeni səslər tətbiqi böyüdür (AGENTS 16, sahibin icazəsi lazımdır). Səslər BilTalk mühitində yazılır.
- **Kim edir:** ekran kodu adətən Codex-dədir (AGENTS 4). Sahib “özün düzəlt” desə, Claude edir.

Agent skriptləri: `/tmp/claude-0/s/003599019786/scratchpad/audit/` (müvəqqəti qovluq, sessiya bitəndə silinə bilər).

## 15 Dek 2026 — A: kod düzəlişi edildi (sahib: “əvvəl kod düzəlişi et, sonra səsləri yaz”)
- **Edildi:**
  - **1-ci bənd.** `lessonAudio.audioFor` ardıcıllığı belədir: öz səsi (tətbiqdə, sonra yüklənən) → diktor (tətbiqdə, sonra yüklənən) → telefonun səsi. Başqa personajın faylı heç vaxt çalınmır.
  - **2-ci bənd.** Bunları diktor oxuyur (`speak(…, 'narrator')`, `sayN`, `onSayMine`): variantlar, söz daşları, nümunələr, cavab paneli, izah, qayda kartı, söz kartı və öyrənənin öz mesajı. İstisna: dinləmə tapşırığında eşidilən cümlə yenə danışanın səsi ilə çalır. İmtahanda və Bacarıq yoxlamasında “Sözü tamamla” variantları səssizdir.
  - **3-cü bənd.** 350 ms-lik cavab səsi `reactTimer`-dədir: kart dəyişəndə və ekrandan çıxanda dayanır.
- **Ölçü** (`voicefix/simA.cjs`, köhnə və yeni kod hər sətirdə müqayisə edildi):
  - Personajın öz sətri öz səsini itirmədi. Yoxlayıcının tapdığı bir xəta da düzəldildi: dinləmə tapşırığında düz cavabdan sonra cümləyə toxunanda diktor çalırdı, indi yenə danışanın səsi çalır. Diktora keçən mətnin diktor faylı yoxdursa, telefonun səsi oxuyur.
  - Başqa personajın səsi itdi:
    - yükləmədən əvvəl: 37 sətir, 1 zəng reaksiyası, 4 “Söhbəti sırala” sətri və 10 variant;
    - yükləmədən sonra: 25 “Söhbəti sırala” sətri, 1 zəng reaksiyası (u4d5_c05) və 29 variant.
  - Variantların çoxu indi diktorla çalır. “Söhbəti sırala” sətirləri və zəng reaksiyası isə **telefonun səsi** ilə çalır, çünki onların personaj səsi yazılmayıb. B-də yazılacaq.
- **Yoxlama:** `check-voice-identity` indi kodu da yoxlayır.
  - `audioFor`: 25 488 hal (hər mətn × hər rol, yüklənmiş və yüklənməmiş). Başqa personajın faylı çıxsa, yoxlama dərhal səhv verir.
  - `audioFor` hər halda dəqiq sıranı qaytarmalıdır. Diktor öz səsdən qabaq gəlsə də, yoxlama səhv verir.
  - `DesignLesson`-da danışanın səsi ilə oxuyan hər çağırış siyahıdadır (`SPEAKER_CALLS`, `SAY_USES`). `say` / `speak` dəyər kimi ötürülsə də (məs. `onSay={ say }`), yoxlama dayanır. Yeni və ya dəyişən çağırış da yoxlamanı dayandırır.
  - Yoxlayıcının 7 sınaq dəyişikliyindən səhv səs verən 6-sı tutuldu. Yeddincisi öyrənənin mesajının səs düyməsini silir, səhv səs vermir.
  - Köhnə `audioFor` qaytarılanda yoxlama onu tutdu. Bu sınaqla yoxlandı.
  - `offline` (20) və `options` (28) siyahıdan çıxdı.
- **B-yə qaldı** (səs yazılmadan etmək olmaz):
  - **4-cü bənd** (“Söhbəti sırala” `az`).
  - **5-ci bənd** (kişi/qadın qaydası).
  - **6-cı bənd** (21 versiyaya `speaker` / `heard`).
  - Səbəb: bu üç bənd sətrin səsini dəyişir, manifestə yeni sətir əlavə edir və `check-remote-audio` səsi yazılmamış sətirdə səhv verir. Ona görə səslərlə birlikdə edilir.
