# Bölmə 1–6: kəsişən hekayə ziddiyyətləri (cross-unit audit)

Mənbə: `src/data/` (bütün sitatlar Grep ilə yoxlanıb). `from: 'G'` / `speaker: 'G'` = İlora (avatar + səs, `Avatar who='G'`, `TaskScreens.tsx:413/494/540`; BIRTALK §5 Dek: `'G'` İlora, `'B'` Lamir, `'F'` Tessa). Ona görə G/B sətirləri öyrənən üçün **İloranın / Lamirin öz sözləridir**, kart mətni “Qız”, “Yeni tanış” desə belə.
Yoxlanıb, ziddiyyət YOXDUR: Tessa Bölmə 4-dən əvvəl görünmür (unit1–3-də `{F}`/`'F'`/Tessa yoxdur); Nora Bölmə 2–6-da yoxdur; Tessanın qələmi öyrənəndə qalıb (u5d8_c13) → u6d1_c02-də qaytarılır; öyrənənin qırmızı çətiri Tessada (u5d7_c12) → u5d8-də qaytarılır.

---

### X-1 [A serious]  (sistem xətası — X-2…X-5, X-8 bundan doğur)
person: İlora / Lamir (G/B slotu Bölmə 1–3-də adsız yad adamlar üçün işlədilir)
fact 1: "{G} sənə salam verir. Səslə cavab ver." — d1_c05 (main) — src/data/lesson1Design.ts:91  (İlora artıq dostdur)
fact 2: "Qız yazır: “Hi! I’m {NE:G}”" — d3_c02 (main) — src/data/unit1/lesson3.ts:31 ; "Qız mesajda adını yazıb soruşur: “Hi! I’m {NE:G}. What’s your name?”" — d3_c09 (main) — unit1/lesson3.ts:115  (İlora özünü yeni adam kimi təqdim edir)
fact 3: "{ en: '3', az: \"I'm OK. What's your name?\", from: 'G' }" — d8_c08 (main) — unit1/lesson8.ts:116 ; "{ en: '1', az: \"Hello! What's your name?\", from: 'B' }" — d8_c08 (REVIEW) — unit1/lesson8.ts:121  (İlora/Lamir öyrənənin adını yenə soruşur)
fact 4: chat {"partner": "Kurs müəllimi", "from": "G", … "Hello! What's your name?"} — u2d3a_c02 (main) — unit2/lesson3a.ts:26 ; partner: 'Kurs müəllimi', from: 'G', "Hi! What's your last name?" — u2d5_c14 (main) — unit2/lesson5.ts:103 ; partner: 'Yeni tanış', from: 'G' "Hello! Nice to meet you." — unit2/lesson7b.ts:86
fact 5: "Kursda yeni yoldaşla tanışlıq" rows G "Hi! How old are you?" / B "I'm thirty-five. And you?" — u2d8_c14 (REVIEW) — unit2/lesson8.ts:212 (İlora ilə Lamir bir-birini yeni tanıyır; Bölmə 1 d4_c07-də ikisi eyni “Kurs” çatındadır — screens/unit1.ts:129)
why a learner notices: İloranın üzü və səsi Bölmə 1-in 1-ci dərsində dost kimi salam verir, 3-cü dərsdə “Hi! I'm Ilora” deyib özünü tanıdır, 8-ci dərsdə adını yenə soruşur; Bölmə 2-də o, kurs müəllimidir, Bölmə 3-də hər kartda başqa ölkədəndir. BIRTALK §15: “Dostun adını bilirsən — ad soruşan ‘yeni tanış’dır.”
fix (smallest): adsız rollarda (Qız, Oğlan, Yeni tanış, Kurs müəllimi, Qonşu qız, resepsiya, sərnişin…) `from/speaker/gap.speaker: 'G'|'B'` → `'other'` (birdəfəlik qadın/kişi səsi); İloranın/Lamirin həqiqətən özü olan yerlərdə saxla. Əvvəl siyahı: `scripts/build-audio-manifest.cjs` “who says what” — Bölmə 1–3 G/B sətirləri.   needs new audio: yes (həmin sətirlər birdəfəlik səslə)

### X-2 [A serious]
person: İlora — haradandır / milləti
fact 1: "{ en: \"I'm from Baku.\", az: 'Bakıdanam.', from: 'G' }" — u3d1_c15 (main) — unit3/lesson1.ts:104 ; "{ from: 'G', text: \"I'm from Baku. And you?\" }" — u3d1_c13 (main) — unit3/lesson1.ts:270 ; "Hi! I'm from Baku. Where are you from?", from: 'G' — u3d8_c14 (main) — unit3/lesson8.ts:215 ; "This is my grandmother. She's from Baku.", from: 'G' — u4d2b_c14 (REVIEW) — unit4/lesson2b.ts:262
fact 2: "{ en: \"I'm from Georgia.\", az: 'Me too!', from: 'G' }" — u3d2a_c16 (main) — unit3/lesson2a.ts:110 ; "{ en: \"I'm from Georgia.\", az: 'Gürcüstandanam.', from: 'G' }" — u3d2a_c11 (main) — unit3/lesson2a.ts:214 ; "{ en: \"I'm from Turkey.\", az: 'Türkiyədənəm.', from: 'G' }" — u3d3a_c13 (main) — unit3/lesson3a.ts:81 ; "{ en: \"I'm from the USA.\", az: \"I'm American.\", from: 'G' }" — u3d3b_c05 (main) — unit3/lesson3b.ts:62 ; "{ en: \"I'm English.\", az: 'İngilisəm.', from: 'G' }" — u3d3b_c15 (main) — unit3/lesson3b.ts:113 ; "{ en: \"I'm from France.\", az: 'Fransadanam.', from: 'G' }" — u3d3b_c13 (main) — unit3/lesson3b.ts:267 ; "{ en: \"I'm from France.\", az: 'Really? Me too!', from: 'G' }" — u3d4_c09 (main) — unit3/lesson4.ts:198
why a learner notices: eyni avatar və səs bir dərsdə “Bakıdanam”, o birində “Gürcüstandanam / Türkiyədənəm / amerikalıyam / ingilisəm / Fransadanam” deyir; Bölmə 4–6-da İloranın nənəsi Bakıdandır və Bakıda yaşayır (u6d6_c01).
fix: X-1 ilə — bu sətirlərin `from: 'G'` → `'other'`; yalnız Bakı sətirləri İloranın qalır.   needs new audio: yes

### X-3 [A serious]
person: Lamir — haradandır / milləti
fact 1: "{ en: \"I'm from Baku.\", az: 'Bakıdanam.', from: 'B' }" — u3d6_c07 (main) — unit3/lesson6.ts:166 ; "This is my grandfather. He's from Baku.", from: 'B' — u4d2b_c14 (main) — unit4/lesson2b.ts:256 ; "I'm Azerbaijani.", from: 'B' — u3d3a_c13 (main) — unit3/lesson3a.ts:81
fact 2: "{ en: \"I'm Russian.\", az: 'Rusam.', from: 'B' }" — u3d3a_c07 (main) — unit3/lesson3a.ts:162 ; "{ en: \"I'm from Turkey.\", az: \"I'm Turkish.\", from: 'B' }" — u3d3b_c05 (main) — unit3/lesson3b.ts:62 ; "{ en: \"I'm American.\", az: 'Amerikalıyam.', from: 'B' }" — u3d3b_c15 (main) — unit3/lesson3b.ts:113 ; "{ en: \"I'm German.\", az: 'Almanam.', from: 'B' }" — u3d3b_c13 (main) — unit3/lesson3b.ts:267
why a learner notices: Lamirin üzü bir dərsdə “Bakıdanam / azərbaycanlıyam”, başqasında “rusam / türkəm / amerikalıyam / almanam” deyir.
fix: X-1 ilə — `from: 'B'` → `'other'` (rus, türk, amerikalı, alman sətirləri).   needs new audio: yes

### X-4 [B medium]
person: İlora — yaşı
fact 1: "{ en: \"I'm thirty.\", az: '30 yaşındayam.', from: 'G' }" — u4d6_c03 (REVIEW) — unit4/lesson6.ts:52 ; "I'm thirty. And you?", from: 'G' — u2d7b_c14 (main) — unit2/lesson7b.ts:100
fact 2: chat { partner: 'Yeni tanış', from: 'G', … "I'm twenty-five. How old are you?" } — u2d7b_c16 (main) — unit2/lesson7b.ts:174 ; gap: { speaker: 'G', before: \"I'm forty-two\" } — u2d7b_c12 (REVIEW) — unit2/lesson7b.ts:211
why a learner notices: İloranın səsi Bölmə 2-də 25, 30 və 42 yaş deyir, Bölmə 4-də 30.
fix: X-1 ilə — u2d7b_c16 və u2d7b_c12 REVIEW-un danışanı `'other'`; 30 qalır.   needs new audio: yes

### X-5 [B medium]
person: Lamir — yaşı
fact 1: "{ en: \"I'm twenty-five.\", az: '25 yaşındayam.', from: 'B' }" — u4d6_c03 (main) — unit4/lesson6.ts:46
fact 2: gap: { speaker: 'B', before: \"I'm thirty\", after: '.' } ("I'm thirty years old.") — u2d7b_c12 (main) — unit2/lesson7b.ts:203 ; "I'm forty. And you?", from: 'B' — u2d7b_c14 (REVIEW) — unit2/lesson7b.ts:106 ; "I'm thirty-five. And you?", from: 'B' — u2d8_c14 (REVIEW) — unit2/lesson8.ts:212
why a learner notices: Lamirin səsi Bölmə 2-də 30/35/40, Bölmə 4-də 25 deyir.
fix: X-1 ilə — Bölmə 2 sətirlərinin danışanı `'other'`.   needs new audio: yes

### X-6 [A serious]
person: Lamir — qardaşı
fact 1: "{ en: 'This is my brother.', az: 'Bu mənim qardaşımdır.', from: 'B' }" — u4d2a_c09 (main) — unit4/lesson2a.ts:156 ; "He's my brother. This is his friend." (heard B) — u4d3_c03 (REVIEW) ; "This is my brother. This is his wife." (heard B) — u4d3_c14 (REVIEW)
fact 2: "{ en: \"I don't have a brother.\", az: 'Mənim qardaşım yoxdur.', from: 'B' }" — u4x_c14 (main, imtahan) — unit4/exam.ts:190 ; eyni — b4_d5_p3 (POOL REVIEW) — unit4/pools.ts:96
why a learner notices: eyni bölmədə Lamir qardaşını göstərir, imtahanda isə “qardaşım yoxdur” deyir.
fix: u4x_c14 (exam.ts:190) və b4_d5_p3 REVIEW (pools.ts:96) sətrində `from: 'B'` → `'other'` (Lamirə "I don't have a sister." da olmaz — b5_d1_p2 REVIEW-da Lamirin bacısı var).   needs new audio: yes (birdəfəlik kişi səsi)

### X-7 [B medium]
person: İlora — bacısı
fact 1: "{ en: '4', az: 'This is my sister.', from: 'G' }" — u4d2a_c13 (main) — unit4/lesson2a.ts:244 ; "{G} video zəngdə {f:dat} ailəsindən danışır… audio: 'I have a sister.'" — u4d5_c05 (main) — unit4/lesson5.ts:69
fact 2: "{ en: \"I don't have a sister.\", az: 'Mənim bacım yoxdur.', from: 'G' }" — b4_d5_p3 (POOL) — unit4/pools.ts:94 ; həm də öyrənənin cümləsi İloranın səsi ilə: "Sən {f:dat} bacının şəklini göstərirsən… gap: { speaker: 'G', before: 'This is my sister.', after: 'name is Lina.' }" — u4d8_c07 (main) — unit4/lesson8.ts:103 (eyni REVIEW: speaker 'B', "This is my brother. His name is Kamal." — lesson8.ts:111)
why a learner notices: POOL-da İlora “bacım yoxdur” deyir; u4d8_c07-də öyrənənin “bacım Lina” cümləsi İloranın səsindədir — elə səslənir ki, İloranın bacısı Linadır (Lamirin qardaşı Kamal).
fix: pools.ts:94 — `from: 'G'` → `'other'` (və ya cümlə "I don't have a brother."); u4d8_c07 / REVIEW: `gap.speaker` sil (öyrənənin öz sətri — diktor və ya `'me'`).   needs new audio: yes (pool sətri), u4d8_c07 — no (diktor faylı varsa)

### X-8 [B medium]
person: İlora — kim/işi (kurs yoldaşı ↔ kurs müəllimi ↔ ofis işçisi)
fact 1: chat { partner: 'Kursdan qız', from: 'G', … } — u1x_c07 (main) — unit1/exam.ts:74 ; chatPick.group=Kurs, {G} — d4_c07 (main) — screens/unit1.ts:129
fact 2: {"partner": "Kurs müəllimi", "from": "G"} — u2d3a_c02 (main) — unit2/lesson3a.ts:26 ; partner: 'Kurs müəllimi', from: 'G' — u2d5_c14 (main) — unit2/lesson5.ts:103, u2d8_c12 (REVIEW) — unit2/lesson8.ts:187
fact 3: "Ertəsi gün səhər. {G} işə tələsir" — u5d3_c01 (main) — unit5/lesson3.ts:55
why a learner notices: Bölmə 1-də kurs yoldaşı, Bölmə 2-də onun müəllimi, Bölmə 5-də ofisdə işləyir.
fix: X-1 ilə — “Kurs müəllimi” çatlarında `from: 'G'` → `'other'`. (Kurs yoldaşı + ofisdə iş birlikdə ola bilər.)   needs new audio: yes

### X-9 [B medium]
person: Tessa — atasının yaşı
fact 1: audio: "This is my father. He's fifty-five." — u4d6_profile (main) — unit4/lesson6.ts:230
fact 2: "Video zəngdə {f} atasının şəklini göstərir… reply: \"He's sixty.\"" — u4x_c12 (main, imtahan) — unit4/exam.ts:146
why a learner notices: eyni ata 6-cı dərsdə 55, imtahanda 60.
fix: u4x_c12 reply → "He's fifty-five." (daha az görünən kart).   needs new audio: yes (Tessa: "He's fifty-five." — profildə artıq var, ayrıca fayl lazım ola bilər)

### X-10 [B medium]
person: Tessa — qardaşının yaşı/işi
fact 1: "Video zəngdə {f} qardaşının şəklini göstərir… reply: 'Twenty!'" — u4d6_c15 (main) — unit4/lesson6.ts:128
fact 2: audio: "This is my brother. He's thirty-four. He's a doctor." — u4x_profile (main, imtahan) — unit4/exam.ts:157
why a learner notices: Tessanın (tək) qardaşı 20, imtahanda 34 yaşlı həkim. (u4d5_c12: "I have a brother and a sister." — bir qardaş.)
fix: u4d6_c15 reply → "Thirty-four!" (imtahan profil səsi qalır; alternativ — u4x_profile audio-da yaşı "twenty" et, amma o 3 sətirlik səsdir).   needs new audio: yes (bir qısa cavab)

### X-11 [C small]
person: Elvin / Lala (bir ad — iki ailə)
fact 1: "Şəkildəki qardaşının adı Elvindir." — u4d3_c05 (main) — unit4/lesson3.ts:63 (öyrənənin qardaşı) ; "Qardaşın Elvindir." — b4_d3_p1 (POOL) ; "Sən kişisən və həyat yoldaşını… Onun adı Laladır." — b4_d3_p2 (POOL REVIEW)
fact 2: audio: "This is my brother. His name is Elvin. This is his wife. Her name is Lala." (heard F) — u4d3_drag (main) — unit4/lesson3.ts:257 (Tessanın qardaşı)
why a learner notices: eyni dərsdə həm öyrənənin, həm amerikalı Tessanın qardaşı Elvindir; Tessanın ailəsində azərbaycan adları.
fix: u4d3_drag-də adları ingilis adına dəyiş (məs. "His name is Mark… Her name is Emma.").   needs new audio: yes

### X-12 [B medium]
person: Sən (öyrənən) — bacısı
fact 1: "Şəkildəki bacının adı Nigardır." — u4d3_c09 (main) — unit4/lesson3.ts:116
fact 2: "This is my sister. Her name is Lina." — u4d8_c02 (main) — unit4/lesson8.ts:39 ; "Bacının adı Linadır, tələbədir." — u4x_c11 (main) — unit4/exam.ts:125
fact 3: "{F} mesajda bacın olub-olmadığını soruşur. Bacın yoxdur." — u4d5_c07 (main) — unit4/lesson5.ts:161
why a learner notices: tapşırıq öyrənənə ailəsini “verir”: bacın Nigardır → bacın yoxdur → bacın Linadır.
fix: u4d3_c09 adı → Lina (və reply "Hi, Lina!"); u4d5_c07 → “Qardaşın yoxdur” + "I don't have a brother." (və ya “istəsən, uydur” sərbəst cavab).   needs new audio: yes (reply "Hi, Lina!")

### X-13 [C small]
person: Kamal (bir ad — iki adam) / öyrənənin qardaşı
fact 1: "He's my grandfather. His name is Kamal.", from: 'G' — u4d4_c14 (REVIEW) — unit4/lesson4.ts:271 (İloranın babası)
fact 2: "Sən {f:dat} qardaşının şəklini göstərirsən… gap: { speaker: 'B', before: 'This is my brother.', after: 'name is Kamal.' }" — u4d8_c07 (REVIEW) — unit4/lesson8.ts:111 (öyrənənin qardaşı; main-də isə qardaşın Elvindir — lesson3.ts:63)
why a learner notices: Kamal həm İloranın babası, həm öyrənənin qardaşı; öyrənənin qardaşı Elvin idi.
fix: u4d8_c07 REVIEW → "name is Elvin." (+ X-7-dəki speaker düzəlişi).   needs new audio: yes

### X-14 [C small]
person: Sən (öyrənən) — cinsi
fact 1: "Ailə yeməyində {f} sənə suallar verir." rows: { en: 'Is she your wife?', az: 'Yes, she is.', from: 'G' } — u4x_c08 (main, imtahan) — unit4/exam.ts:98
fact 2: "Sən qadınsan və ərini dostunla tanış edirsən." — b4_d3_p2 (POOL) — unit4/pools.ts (b4_d3_p2); öyrənən istənilən cinsdə ola bilər (BIRTALK §15)
why a learner notices: qadın öyrənən imtahanda “arvadın?” → “bəli” cavabını məcburi seçir.
fix: u4x_c08 sətri "Is she your sister?" → "Yes, she is." (və ya "Is she your mother?").   needs new audio: yes (İloranın sualı; X-1-ə görə 'other' də ola bilər)

### X-15 [C small]
person: Lamir — cins/rol
fact 1: "{ en: 'This is my husband.', az: 'Bu, mənim ərimdir.', from: 'B' }" — u4d3_c16 (REVIEW) — unit4/lesson3.ts:250
fact 2: Lamir oğlandır (characters.ts: boy) — kişi səsi “ərim” deyir.
why a learner notices: Lamirin üzü/səsi “bu mənim ərimdir” deyir.
fix: həmin sətrin `from` → 'F' və ya 'other' (qadın səsi).   needs new audio: yes

### X-16 [B medium]
person: Tom — “yeni” adam artıq tanışdır
fact 1: "{G:gen} qapısı. {B} dostu ilə gəlir." rows G "Hi! What's your name?" → other "I'm Tom. Nice to meet you!" — u4d1_c14 (main) — unit4/lesson1.ts:278–280 ; "Kafedə {b} yanındakı oğlanı sənə təqdim edir… 'Hello! This' … 'Tom.'" — u4d1_c16 (REVIEW) — unit4/lesson1.ts:120
fact 2: "Kafedə dostlar tanış olur…" rows { en: \"What's your name?\", az: \"I'm Tom.\", from: 'G' } — u5d1_c10 (REVIEW) — unit5/lesson1.ts:168 ; "Axşam dostlar kafedə yenə görüşür…" { en: \"What's your name?\", az: \"I'm Tom.\" } — u5d2_c11 (REVIEW) — unit5/lesson2.ts:193 ; "Dil klubunda dostun Tom" — b4_d1_p1 (POOL REVIEW) — unit4/pools.ts:14
why a learner notices: İlora Tomla Bölmə 4-də öz qapısında tanış olub, Bölmə 5-də dostlar arasında adını yenə soruşur.
fix: u5d1_c10 / u5d2_c11 REVIEW-da "I'm Tom." → başqa ad (məs. "I'm Sam."), və ya ad sualı → "Who's this?" → "This is Tom.".   needs new audio: yes

### X-17 [C small]
person: Ali (bir ad — 4+ adam)
fact 1: people: [{ id: 'ali', label: 'Ali' } …] (ziyafət qonağı) — d4_c02 (main) — src/data/screens/unit1.ts:87 ; chatPick name: 'Ali' (İdman klubu) — d4_c07 (REVIEW) — screens/unit1.ts:145
fact 2: "Kafedə ofisiant sənə kömək etdi, adını bilmirsən… reply: 'My name is Ali.'" — d6_c13 (main) — unit1/lesson6.ts:155 ; "Sinif yoldaşın Ali Türkiyədəndir." — b3_d5_p1 (POOL) — unit3/pools.ts:84 ; "My name is Ali." (Qonşu oğlan / Yeni yoldaş) — unit1/pools.ts:41–43 (POOL)
why a learner notices: ziyafətdəki Ali, kafe ofisiantı Ali, türk sinif yoldaşı Ali — eyni adam kimi qəbul olunur. Əlavə risk: `legacyNames` (config/characters.ts) köhnə paketlərdə "Ali"-ni Lamirə çevirir.
fix: d6_c13 reply → "My name is Kamran." (Bölmə 2-də Kamran var, ofisiant deyil — başqa ad da olar); b3_d5_p1 → başqa ad.   needs new audio: yes (bir reply)

### X-18 [C small]
person: Murad — iki dəfə “yeni”
fact 1: "Kursda yeni yoldaş var. Onun adını soruş." reply "I'm Murad. Nice to meet you!" — d3_c10 (REVIEW) — unit1/lesson3.ts:143
fact 2: "Kursun qrup çatına yeni üzv qoşuldu" "Hello! My name is Murad." — u3d1_c16 (REVIEW) — unit3/lesson1.ts:127 ; eyni — u3d6_c15 (REVIEW) — unit3/lesson6.ts:87
why a learner notices: Murad Bölmə 1-də kursa gəlib, Bölmə 3-də yenə “yeni üzv” kimi özünü tanıdır (iki dəfə).
fix: u3d1_c16 / u3d6_c15 REVIEW-da adı dəyiş (məs. "My name is Orxan.").   needs new audio: no (çat mətni; səs yoxdursa) — yoxla

### X-19 [C small]
person: Aysel (bir ad — üç adam)
fact 1: "Kitabxanada sənə kömək edən işçi qızın adını bilmirsən… 'My name is Aysel.'" — d6_c13 (REVIEW) — unit1/lesson6.ts:158
fact 2: "Klubdakı dostun Aysel Türkiyədəndir, türkdür." — b3_d8_p2 (POOL) — unit3/pools.ts:143
fact 3: "Dostun Aysel gəlib." — b4_d1_p1 (POOL) — unit4/pools.ts:12 ; "Yanındakı rəfiqənin adı Ayseldir." — u4d3_c09 (REVIEW) — unit4/lesson3.ts:126
why a learner notices: Aysel kitabxana işçisi, türk klub dostu, öyrənənin rəfiqəsi; azərbaycan adı türk millətinə yazılıb.
fix: b3_d8_p2-də adı türk adına (məs. "Elif") dəyiş.   needs new audio: no (yalnız mətn; yoxla)

### X-20 [C small]
person: Anna (bir ad — beş rol)
fact 1: chat "Hi! I'm Anna." reply "I'm from Berlin." — u3d1_c16 (main) — unit3/lesson1.ts:118
fact 2: "Hosteldə dostunu yazırsan. Pasportda: “SMITH ANNA”, the USA." — u3d3b_c11 (REVIEW) — unit3/lesson3b.ts:239
fact 3: "{F:gen} qapısındasan… audio: 'Hi! This is Anna.'" — u4d1_c03 (main) — unit4/lesson1.ts:60 ; "This is Anna." (ofisə yeni yoldaş) — u4d1_c10 (REVIEW) — unit4/lesson1.ts:220 ; "This is my sister. Her name is A-N-N-A." — u4d8_c05 (REVIEW) — unit4/lesson8.ts:82
why a learner notices: Berlinli Anna, amerikalı dost Anna, Tessanın tanışı Anna, yeni iş yoldaşı Anna, kiminsə bacısı Anna.
fix: u3d3b_c11 REVIEW → "SMITH KATE"; u4d1_c10 REVIEW → başqa ad.   needs new audio: no (u4d1_c10 sətrinin səsi varsa — yes)

### X-21 [B medium]
person: Ofisiant (Bölmə 1)
fact 1: "Kafedə yeni ofisiantla indicə adlarınızı dediniz." — d4_c12 (main) — src/data/screens/unit1.ts:225
fact 2: "Kafedə ofisiant sənə kömək etdi, adını bilmirsən." — d6_c13 (main) — unit1/lesson6.ts:155
why a learner notices: ofisiantla adlar deyilib, iki dərs sonra adını bilmirsən.
fix: d6_c13 prompt → "Kafedə başqa bir ofisiant sənə kömək etdi, adını bilmirsən." (+ X-17 ad).   needs new audio: no

### X-22 [B medium]
person: İlora — qəhvə
fact 1: rows "Juice?" G / "No, thanks. I like coffee." F / "Me too! Milk?" G — u6d2_c08 (main) — unit6/lesson2.ts:132
fact 2: "Ofisin kafesində {G} deyir: “I'm thirsty. I don't like coffee.”" — b6_d5_p5 (POOL REVIEW) — unit6/pools.ts:188
why a learner notices: İlora qəhvə sevdiyini deyir, təkrarda “qəhvə sevmirəm”.
fix: pools.ts:188 → "I don't like milk." (seçim: Juice/Coffee; və ya "I'm thirsty. I like juice.").   needs new audio: yes

### X-23 [C small]
person: İlora — şəkər
fact 1: "{G:dat} çay hazırlayırsan. Şəkər qatmazdan əvvəl onun zövqünü soruş." act: { answer: 'Yes, I do.', … add: 'sugar' } — u6d2_c07 (REVIEW) — src/data/screens/unit6.ts:52/59
fact 2: "Ofisdə {B} {G:gen} çayına şəkər qoymaq istəyir. {G} şəkəri sevmir." — u6d8_c05 (REVIEW) — unit6/lesson8.ts:112
why a learner notices: İlora şəkər sevir, sonra sevmir (hər ikisi təkrarda).
fix: u6d8_c05 REVIEW-da {G} → {F} (Tessa) və ya “süd” (İloranın südü haqda fakt yoxdur): "No, thanks. I don't like milk." (Tessa canonu ilə uyğun).   needs new audio: yes

### X-24 [B medium]
person: Lamir — şirə
fact 1: "{B} şirəsini götürüb deyir… audio: 'I like juice.'" — u6d2_c03 (REVIEW) — unit6/lesson2.ts:71 ; chat from B "Do you like juice?" reply 'Me too! 😄' — u6d2_c10 (main) — unit6/lesson2.ts:163
fact 2: "Bazar günü səhər yeməyidir. {B} deyir: “I don't like juice. Tea, please.”" — b6_d2_p4 (POOL REVIEW) — unit6/pools.ts:79
why a learner notices: Lamir şirə sevir (“Me too!”), təkrarda “şirə sevmirəm”.
fix: pools.ts:79 → "I don't like milk. Tea, please." (seçimlərdə süd var — variant mətnləri də).   needs new audio: yes

### X-25 [B medium]
person: Lamir — salat
fact 1: "{B} kassada salat istəyir… 'Can I have a salad, please?'" — u6d5_c08 (main) — unit6/lesson5.ts:144 ; u6d5_c09 (main) — unit6/lesson5.ts:166
fact 2: "Kafedə {B} deyir: “I'm hungry. I don't like salad.”" — b6_d5_p5 (POOL) — unit6/pools.ts:184
why a learner notices: əsas dərsdə Lamir salat sifariş edir, pool-da “salat sevmirəm”.
fix: pools.ts:184 → {F} (Tessa) ilə (onun salat haqda fakt yoxdur) və ya "I don't like cheese.".   needs new audio: yes

### X-26 [C small]
person: Lamir — ən sevdiyi yemək
fact 1: thread from B "I'm at the cafe. Do you like pizza?" replies ['Great! 😄', 'Cake! 🍰'] — u6d7_c08 (REVIEW) — unit6/lesson7.ts:184
fact 2: thread from B "I have chocolate! Do you like chocolate?" replies ['Great! 😄', 'Soup! 🍲'] — u6d8_c13 (REVIEW) — unit6/lesson8.ts:263
why a learner notices: “ən sevdiyin yemək?” sualına Lamir bir dəfə “Cake!”, sonra “Soup!” yazır.
fix: u6d8_c13 REVIEW reply → 'Cake! 🍰'.   needs new audio: no (çat cavabı; səs faylı varsa — yes)

### X-27 [C small]
person: Lamir — ən sevdiyi içki
fact 1: "Qrup çatında {G} və {B} yazışır. {B} ən çox qəhvəni sevir." — u6d7_c06 (REVIEW) — unit6/lesson7.ts:138
fact 2: "Ən sevdiyin içki çaydır. {B:dat} cavab yaz." chat from B, reply: 'Me too! 🍵' — b6_d7_p4 (POOL REVIEW) — unit6/pools.ts:237–238 ; "Ofisdə {B} soruşur. Ən sevdiyin içki hansıdır?… reply: 'Me too! 😄'" (coffee və ya tea qəbul) — u6d8_c11 (REVIEW) — unit6/lesson8.ts:218
why a learner notices: Lamirin ən sevdiyi içki qəhvədir, amma çay deyənə də “Me too!” deyir.
fix: pools.ts:238 reply → 'Nice! 🍵'; lesson8.ts:218 reply → 'Nice! 😄'.   needs new audio: no (çat cavabı) / u6d8_c11 reply səsi — yes, yoxla

### X-28 [B medium]
person: Tessa — banan
fact 1: rows "Do you like bananas?" G / "No, I don't." F — u6d3_c08 (main) — unit6/lesson3.ts:125
fact 2: "Bazarda {F} meyvə dadır… audio: \"I like apples. I like bananas. I don't like lemons.\"" — b6_d3_p4 (POOL) — unit6/pools.ts:105
why a learner notices: Tessa banan sevmir, pool-da sevir.
fix: pools.ts:105 → "I like apples. I like oranges. I don't like lemons." (answers: portağal → Sevir).   needs new audio: yes

### X-29 [C small]
person: Sən (öyrənən) — şəkər (Tessa təklif edir)
fact 1: "{F} qəhvəsinə şəkər qoyur və sənə də təklif edir. Sən şəkər sevirsən." — u6d2_c09 (main) — unit6/lesson2.ts:145
fact 2: "{F} sənə şəkər təklif edir. Sən demək istəyirsən: “Şəkər sevmirəm.”" — b6_d2_p2 (POOL) — unit6/pools.ts:61
why a learner notices: eyni səhnədə öyrənən əvvəl şəkər sevir, pool-da sevmir.
fix: pools.ts:61 → “süd” ("I don't like milk.").   needs new audio: no (seçim kartı)

### X-30 [C small]
person: Tessa — “tanış”, amma heç vaxt tanış olunmayıb
fact 1: "{F} sənə evinin qapısını açır və ailə albomunu göstərir." — u4d1_c01 (main) — unit4/lesson1.ts:44 (artıq dost kimi)
fact 2: Bölmə 1–3-də Tessa yoxdur (Grep: unit1–3-də `{F}`/`'F'`/Tessa yoxdur); characters.ts: “Used from Bölmə 4 on, where the learner already knows her.”
why a learner notices: ilk dəfə görünən Tessa adı ilə, izahsız dost kimi çıxır.
fix: u4d1_c01 subtitle-a bir söz: "Kursdan tanıdığın amerikalı dostun {F} …" (qərar sənindir — dizayn belədir).   needs new audio: no

---

## Yalnız təkrarda (REVIEW/POOL) görünənlər
Tam REVIEW/POOL: X-13, X-16, X-18, X-19 (ilk üz REVIEW), X-22, X-23, X-24 (zidd tərəf POOL), X-25 (POOL), X-26, X-27, X-28 (POOL), X-29 (POOL).
Hər iki tərəfi main: X-1, X-2, X-3, X-6, X-8, X-9, X-10, X-11, X-12, X-14, X-21. Qarışıq (bir tərəf main): X-4, X-5, X-7, X-15 (REVIEW), X-17, X-20, X-30.

---

## Canon (main kartlardan; avtomatik yoxlama üçün)

**İlora (G)** — qadın; Bakıdandır, Bakıda yaşayır (u3d1_c13, u3d8_c14, u3d6_c07 "I live in Baku."); kurs yoldaşı (d4_c07 “Kurs” çatı, u1x_c07), ofisdə işləyir (u5d3_c01); bacısı var (u4d2a_c13, u4d5_c05); oğlu var (u4x_c14); nənəsi Bakıdadır, şorba və tort bişirir (u6d6_c01; u4d2b_c14 REVIEW "She's from Baku"); yaşı 30 (yalnız u4d6_c03 REVIEW — zəif); qırmızı çətiri var (u5d5_c07); sevir: çay (u6d2_c03), qəhvə (u6d2_c08 "Me too!"), banan (u6d3_c07); ən sevdiyi yemək tort (u6d7_c06), içki çay (u6d7_c06/u6d7_c10 REVIEW). Şəkər — qərar yoxdur. Öyrənənin adını bilir — ad soruşmur.
**Lamir (B)** — kişi; Bakıdandır (u3d6_c07), azərbaycanlı (u3d3a_c13), babası Bakıdandır (u4d2b_c14); qardaşı var (u4d2a_c09); qızı var (u4d2b_c14); 25 yaşındadır (u4d6_c03); işləyir (u5d8_c06 "He's at work."); sevir: şirə (u6d2_c10 "Me too!"), salat sifariş edir (u6d5_c08/c09); ən sevdiyi içki qəhvə (u6d7_c06 REVIEW — main yoxdur); ən sevdiyi yemək — qərar yoxdur (cake/soup, X-26). Öyrənənin adını bilir.
**Tessa (F)** — qadın, ABŞ-dan (characters.ts), yalnız Bölmə 4-dən; öz evi var (u4d1_c01, u4d1_c17); valideynləri Londondadır (u4d2b_c03, u4x_c14); anası 50, müəllimdir (u4d7_profile); atası 55 (u4d6_profile; imtahanda 60 — X-9); bir qardaşı və bir bacısı var (u4d5_c12); qardaşı 20 (u4d6_c15; imtahanda 34 həkim — X-10); bacısının əri var (u4d3_c14); oğlu Leo, 10 yaş (u4d5_c03, u4x_c15); qızı var (u4d2b_c11); sevir: qəhvə (u6d2_c08), alma (u6d3_c03), portağal (u6d3_c08, u6x_c06), pizza (ən sevdiyi yemək, u6d7_c06/u6d7_c10); sevmir: süd (u6d2_c08, u6d8_c05), banan (u6d3_c08); ən sevdiyi içki — qəhvə (u6d8_c11 kontekst; REVIEW-də birbaşa yoxdur). Əşyalar: öyrənənin qırmızı çətirini tapıb qaytarıb (u5d7_c12, u5d8_c03); qələmi öyrənəndə idi, u6d1_c02-də qaytarılıb.
**Sən (öyrənən)** — Bakıdandır, Bakıda yaşayır (Bölmə 3, u4d4_c07 "Are you from Baku? Yes, I am."); kursa gedir və ofisdə işləyir (u2d2_c01, u2d6_c01); cinsi açıq (BIRTALK §15) — məcburi “wife/husband” yoxdur; ailə (Bölmə 4 main): qardaşı Elvin (u4d3_c05), bacısı Lina (u4d8_c02, u4x_c11 — X-12), atası Anar, həkim (u4d8_c13); qırmızı çətiri (u5d7_c11).
**Nora** — yalnız Bölmə 1: kursdan qadın (d3_c10 tanışlıq, d4_c07 “Kurs” çatı, d4_c02 ziyafət qonağı).
**Birdəfəlik adlar** (bir ad = bir adam olmalıdır): Ali, Murad, Aysel, Anna, Tom (Lamirin dostu, u4d1_c14), Kamal, Elvin, Lala, Rauf, Nigar, Lina, Leo, Mia, Kamran, Tural — təkrar istifadə yalnız eyni rolda.
**Qayda (avtomatik yoxlama üçün):** `from/speaker/gap.speaker/heard.who/replyBy = 'G'|'B'|'F'` olan sətir həmin personajın canon faktlarına zidd olmamalıdır (ölkə, millət, yaş, “I don't have …”, “I (don't) like …”, “What's your name?” öyrənənə); adsız rol (“Qız”, “Oğlan”, “Yeni tanış”, “Kurs müəllimi”, resepsiya, sərnişin) → `'other'`.
