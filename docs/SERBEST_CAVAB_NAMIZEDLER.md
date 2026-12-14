# Sərbəst cavab namizədləri — Bölmə 1–6 (15 Dek 2026)

Qiymətləndirmə planının 4-cü mərhələsi. **Yalnız analiz və təklifdir:** dərs məzmunu və kod dəyişmədi, təsdiq gözlənilir.
Mənbə: `scripts/measure-production.cjs`. Bölmələrin tapşırıqları tək-tək oxundu.

## 0. Əsas fikir

İndiki "Yaddaşdan" tapşırıqlarının çoxunda cavabın məzmununu situasiya özü verir. Məsələn:

- "Sən qəhvə istəyirsən. Cavab ver." → "Coffee, please."
- "Sən süd sevmirsən…" → "I don't like milk."

Öyrənən burada öz fikrini demir, verilmiş Azərbaycan cümləsini tərcümə edir. Düzgün cavab siyahısını uzatmaq bunu dəyişmir.

**Sərbəst tapşırığın 3 şərti (bu cədvəldə hamısı ödənir):**
1. **Məzmunu öyrənən seçir.** Situasiya "nə istəyirsən / sevirsən / haradasan / nəyin var" soruşur, cavabı demir. Fikri seçmək öyrənənə qalır: hansı içki, sevir/sevmir, acdır/toxdur.
2. **Bir neçə həqiqətən fərqli cavab düzgündür**, və onlar fərqli fikirlərdir. Eyni fikrin variantları sayılmır.
3. **Yoxlama məzmunu deyil, uyğunluğu yoxlayır:** forma (am/do/a/an), nəzakət və **daxili ziddiyyətin olmaması**. Məsələn "Yes, please. I'm full." ziddiyyətdir.

**Sözlər:** təkliflərdə yalnız Bölmə 1–6-da keçilmiş söz və qrammatika var, siyahı aşağıdadır (§4). Seçim yalnız **qapalı siyahıdan** olur, `ANY` yoxdur. Səbəbi: keçilməmiş söz deyiləndə cavab "Yoxlanmadı" olsun, "Səhv" olmasın.

**Tapşırıq növü:** üz-üzə situasiya danışıqdır, mesaj yazıdır (AGENTS 6). Hər namizəd indiki ekranlardan biri ilə gəlir.

**İmtahanlar dəyişmir:** onlar ölçür (`u5x_*`, `u6x_*`).

## 1. Qısa cədvəl

| # | ID | Növ: indi → təklif | Bölmə | Fikir seçimi | Yeni ekran |
|---|---|---|---|---|---|
| 1 | u6d1_c06 | Yaddaşdan (danışıq) → Sərbəst | 6 | çay / qəhvə | yox |
| 2 | b6_d1_p1 | Tanıma (seçim) → Sərbəst (danışıq) | 6 | çay / qəhvə / su / şirə | yox |
| 3 | u6d2_c05 + u6d2_c09 | Yaddaşdan → Sərbəst (biri) | 6 | süd: sevir / sevmir | yox |
| 4 | u6d3_c06 | Yaddaşdan → Sərbəst | 6 | meyvə: sevir / sevmir | yox |
| 5 | u6d7_c02 | Yaddaşdan (yazı) → Sərbəst | 6 | çay: sevir / sevmir | yox |
| 6 | u6d6_c11 | Yaddaşdan → Sərbəst | 6 | acdır / toxdur | yox |
| 7 | u6d5_c12 | Yaddaşdan → Sərbəst | 6 | menyudan yemək | yox (variant B: maket) |
| 8 | b6_d7_p2 | Tanıma → Sərbəst (yazı) | 6 | sual: yemək / içki | yox |
| 9 | u5d5_c21 | Yaddaşdan (3 cavab) → Sərbəst | 5 | öz əşyasının rəngi | yox |
| 10 | u5d7_c05 / b5_d7_p1 | Yaddaşdan / Tanıma → Sərbəst | 5 | evdə / işdə / kafedə | yox |
| 11 | u5d6_c04 | Yaddaşdan → Sərbəst | 5 | dərsə lazım olan əşya | yox |
| 12 | u5d8_c10 | Yaddaşdan → Sərbəst | 5 | öz çantasının rəngi | yox |
| 13 | u4d5_c15 | Yaddaşdan → Sərbəst | 4 | qardaş / bacı: var / yox | yox |
| 14 | u4d2a_c14 | Yaddaşdan → Sərbəst | 4 | şəkildəki ailə üzvü | yox |

Ölçmə təxmini: 14 tapşırıq Sərbəstə keçsə, Bölmə 5–6-da "köməksiz istehsal" payı ~28–29%-dən ~33%-ə qalxır. Tanımadan keçənlər bunun üstünə gəlir. Dəqiq rəqəmi təsdiqdən sonra `measure-production.cjs` verəcək.

## 2. Namizədlər

Hər namizəd belə verilir: **İndi** · **Yeni situasiya** · ✅ Qəbul · ❌ Rədd (səbəbi) · **Üstünlük** · **Risk** · **Ekran**.

### Bölmə 6

**1. u6d1_c06 — İlora: "Tea or coffee?"** (danışıq)
- **İndi:** "Sən qəhvə istəyirsən. Cavab ver." → "Coffee, please."
- **Yeni:** "İlora mətbəxdə soruşur. Özün seç: çay, yoxsa qəhvə? Cavab ver."
- ✅ "Tea, please." / "Coffee, please." / "Tea, please. Thank you." / "Coffee, please. Thanks!"
- ❌
  - "Yes, please." — bu, seçim sualıdır, "bəli" cavab deyil (`reply`);
  - "Please, coffee." — söz sırası (`order`);
  - "Water, please." — sualda yoxdur (`situation`);
  - yalnız "Coffee." — nəzakət sözü yoxdur (`polite`; bu indi də belədir).
- **Üstünlük:** ilk dəfə öz seçimini deyir; "or" sualına bəli/xeyr ilə cavab verməmək öyrənilir.
- **Risk:** aşağı. "tea" bəzən "T" kimi tanınır, indiki `said` normallaşdırması bunu qəbul edir — yoxlanmalıdır. Tanınmasa "Yoxlanmadı" olur.
- **Ekran:** eyni danışıq ekranı.

**2. b6_d1_p1 — ofisdə "Tea or coffee?"** (indi seçim, hovuz)
- **İndi:** "Sən qəhvə istəyirsən. Nə deyirsən?" + 3 variant.
- **Yeni (danışıq):** "Həmkarın soruşur: “Tea or coffee?” Sən heç birini istəmirsən — su və ya şirə istə."
- ✅ "Water, please." / "Juice, please." / "No, thanks. Water, please." / "Can I have a water, please?"
  - Sonuncu: "a water" danışıqda işlənir, data u6d8_c04-də "a tea"-ni də qəbul edir.
- ❌
  - "Tea, please." / "Coffee, please." — "heç birini istəmirsən" (`situation`);
  - "No, thanks." tək halda — nə istədiyini demədin (`missing`).
- **Üstünlük:** iki addımlı fikir: imtina + öz istəyi; "No, thanks" ilə B6 D1-in sözləri birləşir.
- **Risk:** orta. "juice" bəzən "use"/"juice" kimi tanınır; tanınmasa "Yoxlanmadı" olur.
- **Ekran:** hovuz tapşırığı növünü dəyişir (seçim → danışıq). Danışıq ekranı var.

**3. u6d2_c05 + u6d2_c09 — süd və şəkər** (danışıq)
- **İndi:** iki tapşırıq, ikisində də fikir verilib ("süd sevmirsən", "şəkər sevirsən").
- **Yeni (biri, u6d2_c05):** "İlora qəhvənə süd qatmaq istəyir. Süd sevirsən? Öz fikrini de və cavab ver."
- ✅ "Yes, please. I like milk." / "No, thanks. I don't like milk." / "I like milk." / "I don't like milk."
- ❌
  - "Yes, please. I don't like milk." — ziddiyyət (`reply`);
  - "No, thanks. I like milk." — ziddiyyət: təklifi rədd etmək üçün səbəb deyil;
  - "I'm not like milk." / "I no like milk." — `do`;
  - "Yes, I like." — `do`.
- **u6d2_c09** "şəkər sevirsən" olaraq qalır: dərs hər iki formanı bir dəfə **verilmiş** halda da məşq etsin.
- **Üstünlük:** "bəli/xeyr" ilə "like/don't like"-ı uyğunlaşdırmaq. Bu, sözü əzbərləmək deyil, fikri qurmaqdır.
- **Risk:** ziddiyyət yoxlaması yeni `variant`-larla yazılır. Mövcud qayda sistemi bunu bacarır (`goal` + `variants`). Səs: "milk" yaxşı tanınır.
- **Ekran:** yox.

**4. u6d3_c06 — "Do you like apples?"** (danışıq)
- **İndi:** "Sən alma sevirsən. Cavab ver." → "Yes, I do. I like apples."
- **Yeni:** "Tessa alma alır və səndən soruşur. Sən alma sevirsən? Düzünü de."
- ✅
  - "Yes, I do." / "Yes, I do. I like apples." / "No, I don't." / "No, I don't. I don't like apples."
  - Seçimli əlavə: "No, I don't. I like oranges."
- ❌
  - "Yes, I like." / "Yes, I am." — `do`;
  - "Yes, I don't." — ziddiyyət;
  - "I like apple." — `plural`; B6 D3-ün hədəfi olduğu üçün səhv qalır.
- **Üstünlük:** qısa cavab + öz fikri + ikinci cümlə ilə alternativ.
- **Risk:** "apples / oranges / bananas / lemons" tanınır. Cəm -s səsi itə bilər: "apple" eşidilsə yanlış səhv çıxa bilər. Ona görə danışıqda `plural` səhvini yalnız yazıda saymaq təklif olunur.
- **Ekran:** yox.

**5. u6d7_c02 — Tessa yazır: "Do you like tea?"** (yazı)
- **İndi:** "Sən çayı çox sevirsən. Cavab yaz."
- **Yeni:** "Axşam Tessa sənə yazır. Çay sevirsən? Öz cavabını yaz. Sonra Tessadan da soruş."
- ✅
  - "Yes, I do. And you?" / "No, I don't. And you?"
  - "No, I don't. I like coffee. And you?" / "Yes, I do. I like tea. Do you like tea?"
- ❌
  - "And you?"-suz cavab: `missing`; tapşırıq soruşmağı istəyir;
  - "Yes, I like." — `do`;
  - "Do you like?" — `missing`.
- **Üstünlük:** söhbəti qaytarmaq (B1 D4-ün "And you?") ilk dəfə öz fikri ilə birləşir.
- **Risk:** yazıda səs riski yoxdur. "And you?" B1-dən keçilib.
- **Ekran:** eyni çat ekranı.

**6. u6d6_c11 — tort təklifi: acsan, yoxsa toxsan?** (danışıq)
- **İndi:** "Sən doymusan. Nəzakətlə imtina et…" → "No, thanks. I'm full."
- **Yeni:** "Axşam bitir. İlora sənə tort təklif edir. Özün qərar ver: istəyirsən, ya yox? Cavab ver və səbəbini de."
- ✅
  - "Yes, please. I'm hungry." / "No, thanks. I'm full." / "Yes, please. It's delicious!"
  - "No, thanks. I'm full. It's delicious!"
- ❌
  - "Yes, please. I'm full." / "No, thanks. I'm hungry." — ziddiyyət (`reply`);
  - "No. I'm full." — `polite`;
  - "I full." — `be`; B6 D6 am/is/are öyrədir, partial deyil.
- **Üstünlük:** Bölmə 6-nın 3 dərsini (D4, D6, D1) bir fikirdə birləşdirir.
- **Risk:** orta. Uzun cavab səsdə yarımçıq tanına bilər; tanınmasa "Yoxlanmadı" olur. "delicious" çətin tanınır, amma əsas cavab ona bağlı deyil.
- **Ekran:** yox.

**7. u6d5_c12 — kafedə ikinci sifariş** (danışıq)
- **İndi:** "İndi bir salat da istəyirsən. Salat istə."
- **Yeni (A, indiki ekran):** "Bir az sonra işçi yenə masana gəlir və soruşur. Menyuda salat, tort və pizza var. Özün seç və istə."
- ✅ "Can I have a salad, please?" / "Can I have a cake, please?" / "Can I have a pizza, please?" / "A salad, please." / "Yes, a cake, please."
- ❌
  - "Can I a salad, please?" — `missing`;
  - "I have a salad, please." — `question`;
  - "Can I have salad please" — qəbul: artikl danışıqda eşidilməyə bilər;
  - "Soup, please." — menyuda yoxdur (`situation`).
- **Variant B:** menyunu şəkil kimi göstərmək (`MenuBoard` danışıq ekranında). Bu, ekranın yeni birləşməsidir → **əvvəl maket**. Tövsiyə: A.
- **Üstünlük:** "Can I have…?" artıq öz seçimi ilə işlənir.
- **Risk:** "cake / pizza" yaxşı tanınır.
- **Ekran:** A — yox; B — maket lazımdır.

**8. b6_d7_p2 — Lamirdən soruş** (indi seçim → yazı, hovuz)
- **İndi:** "ən sevdiyi içkini soruşmaq istəyirsən" + 3 variant.
- **Yeni (yazı):** "Lamirlə yazışırsan. Onun haqqında bir şey öyrənmək istəyirsən: ən sevdiyi yemək, yoxsa içki — özün seç və soruş."
- ✅ "What's your favorite food?" / "What's your favorite drink?" / "Do you like pizza?" / "Do you like tea?" (və digər keçilmiş yemək və içkilər)
- ❌
  - "What's you favorite food?" — `possessive`;
  - "What your favorite food?" — `be`;
  - "My favorite drink is tea." — sual deyil (`question`).
- **Üstünlük:** öyrənən sualı **özü seçir və qurur**. Spontan söhbətə (mərhələ 5) hazırlıqdır.
- **Risk:** yoxdur (yazı).
- **Ekran:** hovuzda seçim → yazı (çat) ekranı.

### Bölmə 5

**9. u5d5_c21 — "What color is your bag?"** (danışıq)
- **İndi:** "Çantanın rəngini de (qara, ağ və ya qırmızı — hansı olsa)" + 3 hazır cavab. Seçim var, amma rənglər yalnız D5-in birinci yarısındandır.
- **Yeni:** "Tessa səndən öz çantanın rəngini soruşur. Düzünü de."
- ✅ "It's black / white / red / blue / green / brown." / "My bag is …" + eyni 6 rəng.
- ❌
  - "It's a black." / "It's black color." — `article` və `literal`; bunlar D5-in hədəfidir;
  - "Black." tək halda — `missing`.
- **Üstünlük:** 6 rəngin hamısı açıq. Öz əşyasını təsvir edir.
- **Risk:** "brown / blue" tanınması yaxşıdır, "white" bəzən "why it" kimi eşidilir → "Yoxlanmadı". `D5_2` hissəsi 3 yeni rəngi öyrədir, bu tapşırıq ondan sonra gəlir.
- **Ekran:** yox.

**10. u5d7_c05 (yazı) / b5_d7_p1 (seçim → yazı) — "Where are you?"**
- **İndi:** "Cavab ver: evdəsən." / "İlora işdədir…"
- **Yeni:** "Axşamdır. İlora sənə yazır: “Where are you?” İndi haradasan? Düzünü yaz və ondan da soruş."
- ✅ "I'm at home. And you?" / "I'm at work. Where are you?" / "I'm at the cafe. And you?"
- ❌
  - "I'm at the home." / "I'm in work." — `preposition` və `article`;
  - "I at home." — `be`;
  - soruşmayan cavab — `missing`.
- **Üstünlük:** öz vəziyyəti + qarşı sual.
- **Risk:** yoxdur (yazı).
- **Ekran:** çat ekranı.

**11. u5d6_c04 — "Can I have a pen, please?"** (danışıq)
- **İndi:** "Sənin qələmin yoxdur. Tessadan qələm istə."
- **Yeni:** "Dərs başlayır. Çantana baxırsan — bir şeyin yoxdur. Qələm, dəftər, yoxsa kitab? Özün seç və Tessadan nəzakətlə istə."
- ✅ "Can I have a pen / a notebook / a book, please?" / "Sorry, can I have a pen, please?"
- ❌
  - "Can I a pen, please?" — `missing`;
  - "Give me a pen." — `polite`; "give" keçilməyib, cavab "Yoxlanmadı" olur;
  - "Can I have pen, please?" — artikl. Danışıqda eşidilmir, ona görə yalnız yazıda səhv sayılır.
- **Üstünlük:** "Can I have…?" 3 əşya ilə; seçim öyrənənindir.
- **Risk:** "notebook" yaxşı, "book" ilə qarışa bilər — ikisi də düzdür.
- **Ekran:** yox.

**12. u5d8_c10 — Lamir ağ çantanın şəklini göndərir** (yazı)
- **İndi:** "Sənin çantan qaradır. Cavab yaz…"
- **Yeni:** "Lamir idman zalından ağ çantanın şəklini göndərir: “Is this your bag?” Sənin çantan hansı rəngdədir? Düzünü yaz."
- ✅
  - Çantası ağdırsa: "Yes, it is! Thanks!";
  - başqa rəngdədirsə: "No, it isn't. My bag is black / blue / red." (6 rəng).
- ❌
  - "No, it isn't. My bag is white." — ziddiyyət: çanta ağdırsa "Yes" olmalıdır;
  - "Yes, it is. My bag is black." — ziddiyyət;
  - "No, it isnt…" — partial (apostrof), indiki qayda kimi.
- **Üstünlük:** "Yes/No" seçimi rəngə bağlıdır, öyrənən ikisini uyğunlaşdırır.
- **Risk:** yoxdur (yazı).
- **Ekran:** yox.

### Bölmə 1–4

**13. u4d5_c15 — "Do you have a brother?"** (danışıq)
- **İndi:** "Qardaşın və bacın var. Bunu de."
- **Yeni:** "Video zəngdə Tessa soruşur: “Do you have a brother or a sister?” Öz ailən haqqında düzünü de."
- ✅
  - "I have a brother." / "I have a sister." / "I have a brother and a sister.";
  - "I don't have a brother. I have a sister." / "No, I don't.";
  - "I have two brothers." **yox:** cəm B4-də keçilməyib → "Yoxlanmadı".
- ❌
  - "I have brother." — `article`;
  - "I'm have a sister." — `do`;
  - "Yes, I have." — `do`.
- **Üstünlük:** ilk şəxsi məlumat (B4 D5).
- **Risk:** həssas mövzu ola bilər (ailəsi olmayanlar). "No, I don't." hər zaman düzdür, ona görə öyrənən yalan demək məcburiyyətində qalmır.
- **Ekran:** yox.

**14. u4d2a_c14 — telefonda ailə şəkli** (danışıq)
- **İndi:** "Şəkildəki qadın sənin anandır." → "This is my mother."
- **Yeni:** "Telefonunda Tessaya ailə şəklini göstərirsən. Şəkildə kim var — özün seç: anan, atan, qardaşın, bacın, nənən, baban. De."
- ✅ "This is my mother / father / brother / sister / grandmother / grandfather."
- ❌
  - "This my mother." — `be`;
  - "This is mother." — `possessive`;
  - "He is my mother." — `pronoun`.
- **Üstünlük:** 6 söz birdən, seçim öyrənənin.
- **Risk:** "grandmother" uzun sözdür, tanınması yaxşıdır.
- **Ekran:** yox.

## 3. Sərbəst olmamalı olanlar (səbəbi ilə)

| Qrup | Nümunə ID | Niyə sərbəst deyil |
|---|---|---|
| Fakt soruşulur (əşyanın yeri, rəngi, sahibi) | u5d3_c09, u5d4_c29, u5x_c05, u5d2_c09 | Cavab səhnədəki faktdır: açar masanın üstündədir. Fikir deyil, düz faktı demək məşq olunur. |
| "Bu nədir?" oyunu | u5d1_c09, u5d1_c28 | Əşya şəkildə görünür, cavab birdir. |
| Dinləyib anlamaq (seçim + audio) | u6d1_c04, u6d4_c05, u5d3_c04 | Ölçülən dinləmədir; sərbəst cavab onu ölçməz. |
| Qrammatika boşluğu / düzgün cümləni seç | u5d1_c07, u5d4_c07, b6_d2_p2 | Formanı tanımaq məqsəddir. Bunlar `Tanıma` olaraq qalmalıdır. |
| Hədəfi am/is/are olan danışıq | u6d4_c10, u6d4_c07 | D4 "I'm hungry/thirsty" öyrədir. Sərbəstləşmə hədəfi yayındırar. |
| İmtahan | u5x_*, u6x_* | İmtahan ölçür; dəyişsə bölmələr arası müqayisə pozulur. |
| Diktant / nömrə / e-poçt (B2) | u2d3a_c10, u2d6_c09 | Eşitdiyini yazmaq məqsəddir (Təkrarlama). |

## 4. Təkliflərdə işlənən sözlər (hamısı keçilib)

- **B1:** please, thanks, thank you, No, thanks, And you?, Sorry.
- **B4:** my, mother, father, brother, sister, grandmother, grandfather, I have, I don't have, Do you have…?
- **B5:**
  - pen, notebook, book, bag;
  - Can I have…?, Is this your…?, Yes, it is. No, it isn't.;
  - black, white, red, blue, green, brown;
  - Where are you?, I'm at home / at work / at the cafe.
- **B6:**
  - tea, coffee, water, juice, milk;
  - apples, oranges, bananas, lemons;
  - salad, cake, pizza;
  - I like / I don't like, Do you like…?, Yes, I do. / No, I don't.;
  - I'm hungry / full, It's delicious!, What's your favorite food / drink?

**Keçilməmiş, qəbul edilmir:** give, some, two brothers (cəm).

## 5. Qiymətləndirmə — necə qurulacaq (təsdiqdən sonra)

- **Mövcud alətlər:**
  - `own(pattern, …examples)` — qapalı seçim siyahısı;
  - `goal()` — niyyət;
  - `variants` — ziddiyyət səhvləri; səhv növləri `reply`, `situation`, `do`, `be`.
- **Yeni ekran və ya yeni yoxlayıcı lazım deyil.** Yalnız yeni məlumat lazımdır.
- **Ziddiyyət yoxlaması** (namizəd 3, 6, 12) üçün hər tapşırığa 2 yeni `variant` lazımdır.
- **Partial qaydası dəyişmir:** apostrof yazıda partial-dır; am/is/are hədəf olduğu dərsdə səhv qalır.
- **Kömək:** "İlk söz" sərbəst cavabda "BELƏ BAŞLAYA BİLƏRSƏN" kimi çıxır (2-ci mərhələ). Nümunə pilləsi bir cavab göstərir, amma pəncərədə "Dinlə, sonra özün təkrar et." yazılır. **Sual:** sərbəst tapşırıqda nümunə yanında "Bu, bir nümunədir — öz seçimini de." qeydi olsun? Bu, mətn dəyişikliyidir, ekran dəyişmir.
- **Səs faylları:** Bölmə 1–4 səsi tətbiqin içindədir.
  - 13 və 14-cü namizəddə partnyorun səsi ("Do you have…?") yenidir → **yeni səs yazısı lazımdır** (Bölmə 4). Yazılana qədər telefonun səsi ilə oxunur (`check-remote-audio`-ya baxmaq lazımdır).
  - Bölmə 5–6 səsləri internetdən yüklənir, yeni sətirlər ora əlavə edilir.

## 6. Təsdiq üçün suallar

1. 14 namizədin hansıları qəbul olunur? Tövsiyə: əvvəl **Bölmə 6-dan 1, 3, 5, 6, 7A** — fikir seçimi ən güclü olanlar.
2. **Ziddiyyət səhvi** ("Yes, please. I'm full.") hansı növ sayılsın: `reply`, yoxsa yeni `logic`?
3. **Namizəd 2 və 8:** hovuz tapşırıqları seçimdən danışıq və yazıya keçir. Bu hovuzda Tanıma payını azaldır — razısan?
4. **Namizəd 13:** həssas mövzu ("ailən") — qalsın, yoxsa çıxsın?
5. **Danışıqda cəm -s və artikl** səhvini yalnız yazıda saymaq olar? (Namizəd 4, 7, 11.)
