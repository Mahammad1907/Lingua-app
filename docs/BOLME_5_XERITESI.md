# Bölmə 5 — "Əşyalar və rənglər": xəritə

Versiya 1.3 (layihə; son yoxlamadan sonra: that, in, zəncir istinadları, D5 kartı, D7 pool; Sonnet yoxlaması + istifadəçinin sualından sonra: glasses → D4, D8 pool, səs asılılığı) · 8 dekabr 2026 · Status: **istifadəçi təsdiqlədi (8 Dek 2026)**; yazılış **color** (Amerika) — istifadəçinin qərarı. Mətn `src/data/unit5/` içində yazılacaq.

Əsas: `docs/BIRTALK.md` §2 (⚠ gündəlik cümlələr və zəncirvari dərslər; ⚠ yeni sözlər — kart + vurğu; ⚠ `pool`), `docs/DERS_STANDARTI.md`, `docs/IZAH_STANDARTI.md`, `docs/AZ_OYRENEN_SEHVLERI.md`, nümunə: `docs/BOLME_4_XERITESI.md`, `src/data/unit4/`.

**Bölmə 5-in yeni qaydaları (ilk dəfə burada):**
- **Kart + vurğu:** hər dərsdə yalnız 2–4 əsas ifadə “Yeni söz” kartı alır; qalan yeni sözlər tapşırığın içində **ilk görünəndə vurğulanır** (`vocabulary.teachCard` = tapşırıq id-si, `reading`, `example`). Aşağıda: **Kart:** və **Vurğu:**.
- **Zəncirvari:** hər dərsdə “**Götürür → Əlavə edir**” sətri. Əvvəlki dərsin cümlələri yeni vəziyyətdə ən azı 2 tapşırıqda yenidən işlənir.
- **Gündəlik cümlə:** dərsin özəyi real həyatda deyilən cümlədir; kitab siyahısı yoxdur.
- **`pool`:** hər dərsə 3–4 əlavə tapşırıq (eyni bacarıq, başqa vəziyyət). Pool yeni söz öyrətmir.
- Bir hissədə 4–6 yeni vahid (kart + vurğu birlikdə; Müəllim izahı kartı olan hissədə 3 də olar — izahın qaydası özü yükdür, istifadəçi 8 Dek 2026); hissə 8–12 ekran; dərs ən çox 3 hissə (+ yekun test addımı). Dərs 8-də və imtahanda yeni söz yoxdur.
- Personajlar: `{G}` İlora, `{B}` Lamir (“kömək et” tapşırıqlarında səhv edən), `{F}` Tessa (ABŞ). Maskot yalnız müəllim izahında.

**Artıq bilinən (Bölmə 1–4, `check-taught`-un sayından):** This is, What's, It's, Is this your…?, Yes, it is. / No, it isn't., my/your/his/her, Where's (he from), here, in (I live in), at (e-poçtda), that (Is that right?), the, can (Can you spell it?), please, thanks, Sorry, I have / I don't have / Do you have…?, a/an (a brother, a doctor, an engineer), phone (phone number), tea, OK.

**Qərar (8 Dek 2026) — color:** səs hər yerdə en-US, Tessa ABŞ-dandır, “Mr.” nöqtəli yazılır (Amerika üslubu). Təklif: **color** (Amerika yazılışı). Britaniya yazılışı “colour” izahda bir cümlə ilə qeyd olunur.

## 1. Hekayə — “Tələsik gün”
Bir gün ərzində: səhər İlora evdə açarını, telefonunu axtarır; Tessa ona qonaq gəlib, evdəki əşyaları soruşur; dil kafesində masada unudulan əşyalar; dərsdə qələm borc alınır; axşam Tessa İloranın çətirini tapır və mesaj yazır. Hər dərs günün növbəti anıdır — dərslər bir-birinin davamıdır.

## 2. Dərslər — id-lər `a1_en_b5_d1 … d8`, imtahan `a1_en_b5_exam` (order 77-dən; hissələr yazılanda `…a/…b`)

### Dərs 1 — Bu nədir? (What's this?) — 2 hissə (1a, 1b) — ✅ yazıldı 8 Dek (`src/data/unit5/lesson1.ts`, pool `pools.ts`)
- **Kart (3):** What's this? · It's a pen. · It's an umbrella.
- **Vurğu:** 1a — bag · key · 1b — book · cup (umbrella kartda)
- **Götürür → Əlavə edir:** Bölmə 4-dən This is…, What's…?, a/an (a doctor, an engineer) → indi əşyalarla; a/an tam izah.
- **Məqsəd:** əşyanın nə olduğunu soruşuram və deyirəm.
- **Məkan:** `{F}` İloranın evinə qonaq gəlib, stolun üstündəkiləri göstərib soruşur.
- **Səhv:** “It's umbrella” (a/an atmaq), “It's a umbrella”, “What this?”, “This is pen”; oxunuş: key → “kei” deyil “ki”, umbrella vurğusu (um-BRE-la).
- **İzah kartı (1):** a / an — hərfə yox, **səsə** görə: an umbrella, a bag (Bölmə 4 Dərs 7-nin davamı).

### Dərs 2 — Bu sənindir? (Is this your cup?) — ✅ yazıldı 8 Dek (`src/data/unit5/lesson2.ts`, bir hissə, pool `pools.ts`)
- **Kart (2):** What's that? · It's Lamir's.
- **Vurğu (3):** laptop · notebook · wallet
- **Götürür → Əlavə edir:** Dərs 1-in əşyaları + Bölmə 4-ün “Is this your …? — Yes, it is. / No, it isn't.” (artıq bilinir, kart yox) → əşyalarla; yeni: “What's that?” (that bilinir — “Is that right?”; burada yeni məna: uzaqdakı əşya), sahiblik 's.
- **Məqsəd:** masada qalan əşyanın kimin olduğunu soruşuram və deyirəm.
- **Məkan:** dil kafesində dərsdən sonra masada qalan əşyalar.
- **Səhv:** “It's Lamir bag” (’s atmaq), “It's the bag of Lamir” (kalka), “It's Lamirs”, “Is this you pen?”; It's Lamir's ↔ He's Lamir qarışması; it ↔ he/she sürüşməsi (əşya üçün “he”).
- **İzah kartı (1):** Lamir's = Lamirin (’s = -ın/-in; It's-dəki ’s ilə qarışdırma); this ↔ that (yaxın/uzaq).

### Dərs 3 — Telefonum haradadır? (Where's my phone?) — 2 hissə (3a, 3b) — ✅ yazıldı 8 Dek (`src/data/unit5/lesson3.ts`, pool `pools.ts` — 3b-də)
- **Kart (4):** 3a — Where's my phone? · It's on the table. · It's under the chair. · 3b — Here it is!
- **Vurğu (3):** 3a — table (kartdan əvvəl, “What's that? — It's a table!”) · 3b — box · bed (chair kartda). **Qərar (8 Dek, istifadəçi “başla”):** table kartda olduğu üçün 3a-da kartdan əvvəl vurğulanır; 3b-yə box əlavə olundu (3b-də 3 vahid + izah), izah kartı 3b-yə keçdi.
- **Götürür → Əlavə edir:** Dərs 1–2-nin əşyaları (“Is this your bag? — No, it isn't. It's Lamir's.” → “Where's my bag?”) və Bölmə 3-ün Where's…? → indi yer: on, under (kartda); in — söz bilinir (“I live in”), yeni mənası (içində: It's in the bag) **Müəllim izahı kartında** öyrədilir — izah kartı “in”-li ilk tapşırıqdan **əvvəl** gəlir (`check-taught` izah kartını öyrətmə sayır).
- **Məqsəd:** itən əşyanı soruşuram, harada olduğunu deyirəm, tapanda “Here it is!”.
- **Məkan:** ertəsi gün səhər İloranın evində (Dərs 2 günorta/axşam idi), İlora tələsir; Tessa yenə qonaqdır, sən də oradasan; Lamir yalnız mesajla.
- **Ekran:** “Səhnədə tap” (kodla çəkilmiş otaq, oxu) — §4.
- **Səhv:** “It's in the table” (Azərbaycanca -da = in/on), “Where my phone?”, “It's on table” (the atmaq), “Where is my phone is?”; oxunuş: where → “vere” deyil (w).
- **İzah kartı (1, 3b-nin əvvəlində):** in / on / under — Azərbaycanca sözün sonunda (-da, üstündə, altında), ingiliscə sözdən **əvvəl**; “masada” = on the table, “çantada” = in the bag.

### Dərs 4 — Açarlarım haradadır? — 2 hissə (4a cəm, 4b They're) — ✅ yazıldı 8 Dek (`src/data/unit5/lesson4.ts`, pool `pools.ts` — 4b-də)
- **4a Kart (1):** Where are my keys?
- **4a Vurğu (2):** shoes · glasses (“eynək” — həmişə cəm: “Where are my glasses?”; heç vaxt “Is this your glasses?”) (+ Dərs 1–2-nin sözləri cəmdə: keys, books, pens — yeni söz deyil, cəm forması)
- **4b Kart (2):** They're in your bag. · Here they are! (8 Dek, istifadəçi “başla”: 4b-də izah kartı ilə ən azı 3 vahid olsun — Dərs 3-ün Here it is!-nin cəmi)
- **4b Vurğu (1):** jacket (tək əşya ilə “It's…” müqayisəsi üçün)
- **Götürür → Əlavə edir:** Dərs 3-ün “Where's my phone? — It's on the table.” → 4a: çox əşya: -s, Where are…? → 4b: cavabda They're.
- **Məqsəd:** bir neçə əşyanı soruşuram və deyirəm.
- **Məkan:** İlora çıxmazdan əvvəl qapıda; `{B}` kömək edir (və səhv edir).
- **Ekran:** “Səhnədə tap” otaqda, cəm əşyalarla (§4).
- **Səhv:** “Where is my keys?”, “Where is my glasses?”, “They is”, “It's in your bag” (cəm üçün), “keyes”, “Where are my key?”; oxunuş: they're — th /ð/ (dilin ucu dişlər arasında; Bölmə 4-də yalnız oxunuş qeydi idi → burada qısa məşq).
- **İzah kartı (2):** 4a: cəm -s (key → keys); 4b: bir əşya → It's, çox → They're. Qısa tapşırıq aralarında.

### Dərs 5 — Hansı rəngdədir? (What color is your bag?) — 2 hissə (5a, 5b) — ✅ yazıldı 8 Dek (`src/data/unit5/lesson5.ts`, pool `pools.ts` — 5b-də; kart sırası It's black. → What color is it?; izah 5b-də; rəf səhnəsi yalnız 5a-da — koddakı rəf mavi/yaşıl/qəhvəyi çəkmir)
- **Kart (2):** What color is it? · It's black.
- **Vurğu (5):** 5a — white · red · 5b — blue · green · brown
- **Götürür → Əlavə edir:** Dərs 3–4-ün itmiş əşyası (“Where's my bag? — It's not here.”) → təsvir: rəng; “My bag is black.”, “Is it red? — No, it's blue.”
- **Məqsəd:** itmiş əşyanın rəngini deyirəm və soruşuram.
- **Məkan:** kafenin “itmiş əşyalar” rəfi; `{F}` İloraya kömək edir (üz-üzə → danışıq tapşırığı mütləq). Rəfdə İloranın çətiri yoxdur: “Is this your umbrella? — No, it isn't. My umbrella is red.” (Dərs 7-yə körpü).
- **Ekran:** “Səhnədə tap” itmiş əşyalar rəfində (oxu, §4) + danışıq: öyrənən öz çantasının rəngini deyir.
- **Səhv:** “What color it is?”, “It's black color”, “My bag black”, “It's a black” (a ilə rəng); oxunuş: color → “kolor” deyil, white → “vayt” deyil.
- **İzah kartı (1):** rəng adı tək işlənir (“rəngdədir” sözü yoxdur); a black bag — rəng isimdən əvvəl (yalnız tanıma). Yazılış: color (Amerika) — colour (Britaniya), bir cümlə.

### Dərs 6 — Bir qələm olar? (Can I have a pen, please?) — 1 hissə — ✅ yazıldı 8 Dek (`src/data/unit5/lesson6.ts`, pool `pools.ts`; 4 yeni vahid iki hissəyə çatmır — Dərs 2 kimi bir hissə, 12 ekran + izah; hazır “Yerləşdir” (c08, kimə nə verilir) və “İki mesaj” (c12) ekranları ilk dəfə Bölmə 5-də; öyrənən həm istəyir (c04, c13), həm verir — “Sure. Here you go.” (c10); Dərs 5-in rəfi yalnız c11-in təkrarında, Dərs 3-ün yeri c12-də; tərcümə “… olar?” — “ala bilərəm” götürmə kalkasına yaxın idi, Sonnet rəyi)
- **Kart (3):** Can I have a pen, please? · Sure. · Here you go. (bütöv ifadə: “buyur”; “go” ayrıca öyrədilmir)
- **Vurğu (1):** charger
- **Götürür → Əlavə edir:** Dərs 5-in rəfi (“Is this your bag? — Yes, it is. — Here you go.”) + Bölmə 2-nin Can you spell it? (can) + Bölmə 4-ün I don't have → xahiş etmək və vermək; “Sorry, I don't have a charger.”
- **Məqsəd:** bir şey istəyirəm, verirəm və ya “yoxdur” deyirəm.
- **Məkan:** dil kafesində dərs; telefonun enerjisi bitir (charger), qələm lazımdır; kafedə “Can I have a tea, please?” (tea, cup bilinir).
- **Səhv:** “Give me pen” (kobud), “Can I a pen?”, “Can I have pen?”, “Can I take a pen?” (götürə bilərəm kalkası), “Here is go”, verəndə “Here it is!”. Qəbul olunan variant: “Here you are.”
- **İzah kartı (1):** Can I have…? = nəzakətli xahiş (“… olar?”); can-ın “bacarmaq” mənası sonra (Bölmə 10); izah kartında “sonra öyrənəcəksən”.

### Dərs 7 — Mesaj: çətirin məndədir! (Where are you?) — ✅ yazıldı 10 Dek (`src/data/unit5/lesson7.ts`, bir hissə, pool `pools.ts`; yazılış **cafe** — tətbiqin söz yoxlaması yalnız a–z hərflərini tanıyır, “café” də qəbul olunur; izah c07-dən sonra; Sonnet rəyi)
- **Kart (3):** Where are you? · I'm at home. · I have your umbrella!
- **Vurğu (2):** work (at work) · café (at the café) — home kartda
- **Götürür → Əlavə edir:** Dərs 6-nın kafesi — İlora çətirini orada unudub (Dərs 1: umbrella; Dərs 5: rəfdə yox idi, rəngi qırmızı — “My umbrella is red.”) → at-ın yeni mənası (yerdə: at home, at work, at the café) və mesajla razılaşmaq.
- **Məqsəd:** mesajla harada olduğumu deyirəm, əşyanı qaytarmaq üçün razılaşıram.
- **Məkan:** axşam, `{F}` ilə çat (mesaj → yazılır, qayda 6).
- **Səhv:** “I'm in home”, “I'm at the home”, “Where you are?”, “I have you umbrella”; oxunuş: work → “vork” deyil.
- **İzah kartı (1):** at home (the yoxdur) ↔ at the café.

### Dərs 8 — Bölmə söhbəti — ✅ yazıldı 10 Dek (`src/data/unit5/lesson8.ts`, bir hissə, 13 ekran; pool 4 tapşırıq `pools.ts`; boşluq tapşırığında öyrənən danışan ola bilmir (kodda `Who`-da 'me' yoxdur) — cavabı başqa personaj verir; Lamir əsas hekayədə işdədir; Sonnet rəyi)
- **Yeni söz yoxdur.** Müəllim izahı kartı yoxdur.
- **Məqsəd:** `{F}` ilə görüş: çətiri qaytarır, rəngini soruşur, “Is this your…?”, “Where's…?”, “Can I have…?”. Dərs 1–7 qarışıq, günün sonu.
- **Ekran:** söhbət, səs, “Səhnədə tap” bir dəfə.

### İmtahan — Bölmə 5 imtahanı — ✅ yazıldı 10 Dek (`src/data/unit5/exam.ts`, 14 tapşırıq, order 89; Sonnet rəyi)
- Hər dərsdən (1–7) ən azı bir tapşırıq, 12–15 tapşırıq, yeni söz yoxdur, keçid 70% (ekranda göstərilmir).

## 3. Pool mövzuları (hər dərsə 3–4, başqa vəziyyət)
Vəziyyət Azərbaycanca təsvir olunur; ingiliscə mətndə yalnız öyrədilmiş sözlər (avtobus, maşın, çamadan, taksi, zal ingiliscə yazılmır).
- D1: mağaza vitrini; məktəb çantası; `{B}`-nin otağı.
- D2: idman zalında unudulan əşyalar; avtobusda; ofis masası.
- D3: maşında açar; ofisdə telefon; otaqda kitab.
- D4: səfərə hazırlıq; idmandan sonra ayaqqabı; nənənin eynəyi.
- D5: mağazada rəng seçmək; taksidə unudulan çanta; dostun telefonu.
- D6: ofisdə qələm; qatarda şarj cihazı; kafedə çay.
- D7: `{G}` ilə mesaj (işdədir); `{B}` ilə mesaj (evdədir); açarı tapmaq: “Do you have my key? — Yes, I have your key!”
- D8: `{B}` ilə kafedə görüş (qələm, şarj cihazı); `{G}` ilə səhər evdə açar axtarışı; `{F}` ilə mesaj (çantanın rəngi); itmiş əşyalar rəfində telefon. Yeni söz yoxdur.

## 4. Ekranlar — “Səhnədə tap” kodla çəkilmiş səhnə ilə (8 Dek 2026, istifadəçi qərarı Claude-a buraxdı)
Yeni ekran növü **yoxdur**. “Hara qoy?” (sürükləmə) və “Rəngə toxun” ləğv edildi; əvəzində mövcud **“Səhnədə tap”** (SceneSpots: nömrəli yerlər) işlənir, yalnız şəkil fotoşəkil deyil, **kodla çəkilir** (CountryMap kimi). Maket: Opus yoxlamasından keçib (“ready”), telefonda yoxlanmayıb.
- **Oxu tapşırığıdır, dinləmə deyil:** cümlə balonda (SayBubble, ▶ ilə dinləmək olur). Səbəb: dinləmə versiyası kiçik telefonda (375×667, 360×640) sığmırdı, sürüşmə isə qadağandır. Oxu versiyası 360×640-da da sürüşmədən sığır.
- **3 variant**, düz cavab məntiqlə tapılmır. Dərs 3a: `{F}` Tessa deyir “It's under the chair.” → masanın üstü / stulun altı (düz) / masanın altı. Dərs 5a: `{G}` İlora deyir “My bag is white.” → qırmızı fincan / ağ fincan / ağ çanta (düz). Prompt: “Tessa deyir: “…”” + sual sətri (vəziyyət kartı 2 sətir qalır).
- **Kodda yeni:** kodla çəkilən səhnə komponenti (otaq, rəf); kiçik səhnədə nömrə 32 px; seçilən yerin ətrafında halqa; bu səhnələr 60%-dən kiçilmir (nömrələr arası ≥52 px). Səhv cavabda düz yer səhnədə göstərilmir (mövcud “Səhnədə tap” kimi).
- Dərs 4 (They're in your bag), Dərs 8 və imtahanda eyni ekran, başqa hədəflə; təkrar versiyada başqa hədəf.

## 5. Asılılıq — səslər
Bölmə 5-in səsləri tətbiqin içinə **qoyulmur** (AGENTS qayda 16, `docs/BIRTALK.md` §3.7): bölmə açılanda internetdən yüklənir. Bu yükləmə sistemi hələ yoxdur — dərsləri yazmağa mane olmur, amma Bölmə 5 səsləndirilməzdən **əvvəl** qurulmalıdır.

## 6. Yoxlama
`check-all` (xüsusilə `check-taught` — vurğu qaydaları, `check-pools`, `check-parts`, `check-lesson-length`), `check-unit5.cjs` (yazılacaq), qayda 13: hər dərsdən sonra Sonnet agenti `git diff`-i məna və təbiilik üçün oxuyur; kod/ekran işi — Opus.
