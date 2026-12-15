# Personaj yaddaşı və ssenarilər (V2)

Brif: `docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md` §7 (davam edən hadisələr), §8 (personaj yaddaşı), §26.
Qərarlar bu sənədlərdədir və burada dəyişmir: `YENI_EKRANLAR_KATALOQU_V2.md` (§3, §5 M1, §6) və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` (§3.0.7, §4).
İş fərziyyələri: `map/assumptions.md` (xüsusilə Q5 və Q8).

Bu sənəd plandır. Kod dəyişməyib. Heç nə telefonda yoxlanmayıb.

---

## 0. Qısa xülasə

- Personajların 3 növ məlumatı var. Onları qarışdırmırıq:
  1. **Kanon** — dəyişməyən fakt (Tessanın oğlunun adı Leo-dur).
  2. **Səhnə faktı** — yalnız bir tapşırığa aiddir (bu gün telefon masanın üstündədir). Saxlanmır.
  3. **Öyrənənin faktı** — öyrənən özü haqqında nə deyib. İlk mərhələdə saxlanmır. Sonra yalnız razılıqla, yalnız telefonda.
- Dərslərdə və yeni xəritədə **19 ziddiyyət və uyğunsuzluq** tapdım (K1–K19, §3). Hər biri üçün bir dəyər təklif edirəm. Bunlar **sualdır, qərar deyil**.
- Ən ucuz düzəliş yolu: səsə toxunmamaq, yalnız Azərbaycanca situasiya mətnini dəyişmək. Faktı deyən adam adsız tanışa çevrilir. Ziddiyyətlərin çoxu belə yeni səssiz həll olunur (§3, "Ən ucuz yol" sütunu).
- Hər bölmədə bir **Bölmə missiyası (M1)**: mövcud 5–6 tapşırıq ID-si bir hekayəyə bağlanır (§5). Yeni tapşırıq, XP, ulduz yoxdur.
- Yeni yoxlayıcı `scripts/check-canon.cjs` təklif olunur (§7). İndi repoda belə fayl yoxdur (`scripts/` qovluğuna baxdım).

---

## 1. Dondurulmuş qaydalar (toxunmuruq)

- Xal, XP, bonus, Bacarıq halqası, təkrar intervalları (1/3/7/14/30 gün) və irəliləmə qaydaları dəyişmir.
- Bir tapşırıq = bir nəticə. Missiya və hekayə heç vaxt ayrıca nəticə yazmır (mexanika §4).
- Adlı personajın (İlora, Lamir, Tessa, ailə) cavabı sabit kanon faktıdır. Dəyişən sirr və fakt hovuzu yalnız adsız tanışlar (`strangerF` / `strangerM`) üçündür (kataloq §6, mexanika §3.0.7).
- Adlı personajın sabit faktı **dinləmə hədəfi olmur** (kataloq §6). Səbəb: brif §8 — öyrənən dinləmədən, yalnız yadda saxladığı faktla keçməməlidir.
- Situasiya mətni 2, ən çox 3 qısa sətirdir. Bakıdan başqa Azərbaycan şəhəri yoxdur.
- Bölmədə öyrədilməyən ingiliscə yoxdur.

---

## 2. Kim kimdir (indiki vəziyyət)

| Personaj | Rol / səs | İlk görünüş | Mənbə |
|---|---|---|---|
| Bili (maskot) | `mascot` | bələdçi, dərsdə yalnız izahda | `src/config/characters.ts:26-27` |
| İlora | `girl` | Bölmə 1, `d1_c03` | `characters.ts:29-30` |
| Lamir | `boy` | Bölmə 1, `d1_c09` | `characters.ts:31-32` |
| Tessa | `friend` | Bölmə 4, `u4d1_c03` | `characters.ts:33-35`: "ABŞ-dan qadın", "Bölmə 4-dən" |
| Adsız tanışlar | `strangerF`, `strangerM` | hər bölmə | `docs/BOLME_3_XERITESI.md:10` |
| Diktor | `narrator` | — | personaj sətri demir (kataloq §6) |

Adlar yalnız `src/config/characters.ts`-də yazılır. Yeni kanon faylı adları təkrar yazmamalıdır, oradan oxumalıdır.

### 2.1 Ziddiyyətsiz kanon faktları (tapşırıqlardan)

Aşağıdakılar mövcud tapşırıqlarda var və bir-biri ilə toqquşmur. "Since" = faktın ilk göründüyü tapşırıq.

**Tessa**
| Fakt | Since / mənbə |
|---|---|
| ABŞ-dandır | `characters.ts:33`; serial `docs/serial/hisse-04.md:22` |
| Oğlu var, adı Leo | `u4d5_c03` (`unit4/lesson5.ts:44`) |
| Qızı var | `u4d2b_c11` (`unit4/lesson2b.ts:239`) |
| Bacısı var, bacısının əri var | `u4d3_c14` (`unit4/lesson3.ts:175`) |
| Nənəsi, babası var | `u4d2b_drag`, `u4d6_c09` (`unit4/lesson6.ts:195`) |
| Anası 50 yaşında, müəllimdir | `u4d7_profile` (`unit4/lesson7.ts:192`) — serialla ziddiyyət, §3 K6 |
| Fincanı qaradır | `u5d5_c05` (`unit5/lesson5.ts:115`) |
| Telefonu ağdır | `u5d5_c08` (`lesson5.ts:175`), `u5d5_c28` (`lesson5.ts:363`) |
| Qəhvə sevir | `u6d2_c08` (`unit6/lesson2.ts:130`): "No, thanks. I like coffee." |
| Südü sevmir | `u6d2_c08`, `u6d8_c05` (`unit6/lesson8.ts:101`) |
| Qəhvəsinə şəkər qoyur | `u6d2_c09` (`lesson2.ts:144`) |
| Alma, banan, portağal sevir; limon sevmir | `u6d3_c03`, `u6x_c06`, `b6_d3_p4` |
| Ən sevdiyi yemək pizzadır | `u6d7_c06` (`unit6/lesson7.ts:127`) |
| Ən sevdiyi içki qəhvədir | `u6d8_c13` (`lesson8.ts:244`): "Coffee! ☕" |

**İlora**
| Fakt | Since / mənbə |
|---|---|
| Bacısı var | `u4d5_c05`: "I have a sister."; serial `hisse-04.md:50` |
| Babasının adı Kamal | `u4d4_c14` review |
| Nənəsi var (Bölmə 6-da şam yeməyi onun evində) | `u6x_c13`; `docs/BOLME_6_XERITESI.md:75` |
| Çətiri qırmızıdır | `u5d5_c07` (`lesson5.ts:157`), `u5d5_c23`, `u5d5_c26` |
| Çantası qırmızıdır | `u5d5_c05` review |
| Qəhvə sevir | `u6d2_c07` (`lesson2.ts:108`), `u6d2_c08` ("Me too!") |
| Şəkər sevmir | `u6d8_c05` review |
| Ən sevdiyi yemək tortdur | `u6d7_c06` |

**Lamir**
| Fakt | Since / mənbə |
|---|---|
| Qardaşı var, qardaşının həyat yoldaşı var | `u4d3_c03`, `u4d3_c07`, `u4d3_c14` review-ları |
| Nənəsi var | `u4d4_c14` |
| İşləyir, idmana gedir | `u5d7_c06`, `u5d8_c10`, `u6x_c10` |
| "Kömək et" tapşırıqlarında səhv edən odur | `docs/BOLME_5_XERITESI.md:13` |
| Salat sevmir; ən sevdiyi yemək şorbadır | `b6_d5_p5`; `u6d8_c13` review |

Qeyd: bir dizayner "Lamir qəhvə sevir" yazıb (`design_dialogue.json`). Mən bunu deyən tapşırıq tapmadım. Yalnız `u6d7_c02` review-da Lamir "I have coffee." deyir. Kanona yazılmır.

---

## 3. Kanon ziddiyyətləri (sual kimi təklif)

Hər sətirdə təklif olunan dəyər **sənin qərarını gözləyir**. "Ən ucuz yol" sütunu: səs faylına toxunmadan nə edilə bilər.
Səs varlığını `audio/audio_manifest.json`-da yoxladım (2914 qeyd).

### 3.1 Ailə (Bölmə 4)

| # | Fakt | Variantlar (ID, fayl:sətir) | Təklif (sual) | Ən ucuz yol |
|---|---|---|---|---|
| K1 | Tessanın qardaşının adı | **Elvin** — `u4d3_drag` (`unit4/lesson3.ts:255-256`, səs strangerF). **Mark** — `u4d8_c05` (`unit4/lesson8.ts:76`), "This is my brother. His name is M-A-R-K." Danışan yazılmayıb, səs strangerF. **Tom** — serial `docs/serial/hisse-04.md:40` | Tessanın qardaşı **Elvin** olsunmu? (fərziyyə Q5 ilə eyni) | `u4d8_c05` situasiyasına "Yeni tanış qardaşını göstərir" yazılır (Mark tanışın qardaşı olur). Serialda Tom → Elvin (serial səsi yenidən yaradılmalıdır). |
| K2 | "Elvin" iki adamdır — **həll olunub** | Köhnə: `u4d3_c05` (`lesson3.ts:62-63`): **sənin** qardaşın Elvin. Eyni dərsin 2-ci hissəsində (`u4d3_drag`) Tessanın qardaşı Elvin | Xəritədə `u4d3_c05`-də öyrənənin qardaşı **Murad**-dır (`map/out/u4_d3.json`). Elvin yalnız Tessanın qardaşıdır | Yazı tapşırığıdır, yeni səs 0. |
| K3 | "Lala" iki adamdır | `u4d3_drag`: Elvinin həyat yoldaşı Lala. `u4d8_c07`: **sənin** bacın Lala | Öyrənənin bacısının adı başqa olsunmu? | Xəritədə `u4d8_c07` S1.novbe-dir: Lamir "This is my brother. His name is Kamal." deyir (boy səsi), sonra öyrənən **özü** deyir: "This is my sister. Her name is Lala." Ad yalnız ad kartında və qəbul olunan cavablardadır, ona görə mətndə dəyişir. Yeni səs 0. **QƏRAR (sahib, 15 dek 2026): Lina** (ACIQ KAN-12). Düzəliş: Kömək nümunəsi üçün 1 narrator səsi lazımdır; bugünkü datada 4 səs (ACIQ KAN-12). |
| K4 | Tessanın qardaşının yaşı | **20** — `u4d6_c15` (`unit4/lesson6.ts:127`), cavab "Twenty!" (strangerF). **34, həkim** — `u4x_profile` (`unit4/exam.ts:137`). **30, müəllim** — serial `hisse-04.md:41-42` | **34, həkim** olsunmu? (Elvin evlidir, bu yaşa daha uyğundur — fikirdir) | `u4d6_c15` situasiyası "Kursda yoldaşın qardaşının şəklini göstərir" olur. Səs dəyişmir ("Twenty!" strangerF var). Serial yenidən. |
| K5 | Tessanın atasının yaşı | **55** — `u4d6_profile` (`lesson6.ts:227`). **60** — `u4x_c12` (`exam.ts:126`), "He's sixty." **strangerM** səsində | **55** olsunmu? | `u4x_c12` situasiyası adsız kişiyə keçir ("Yeni tanış atasının şəklini göstərir"). Səs artıq kişi səsidir — səs problemi də həll olunur. |
| K6 | Tessanın anasının peşəsi | **müəllim** — `u4d7_profile`. **həkim** — serial `hisse-04.md:44` | **müəllim** (dərs qalır) olsunmu? | Serial mətni dəyişir. |
| K7 | Tessanın valideynləri harada | `u4d2b_c03` (`lesson2b.ts:50`): "My parents are in London." Tessa ABŞ-dandır (`characters.ts:33`) | Bu ziddiyyət deyil, amma qəribədir. Saxlanılsınmı? | Saxlamaq pulsuzdur. Dəyişmək yeni səs istəyir. |

### 3.2 Əşyalar və rənglər (Bölmə 5)

| # | Fakt | Variantlar | Təklif (sual) | Ən ucuz yol |
|---|---|---|---|---|
| K8 | Tessanın çantası | **ağ** — `u5d5_c06` (`unit5/lesson5.ts:137`), `u5d6_c11` review. **qəhvəyi** — `b5_d5_p3` (`unit5/pools.ts:123-124`), friend "My bag is brown." | **ağ** olsunmu? | Pool sətrində danışan F → adsız tanış. strangerF "My bag is brown." səsi var (`u5x_c08`). |
| K9 | Lamirin çantası | **qəhvəyi** — `u5x_c08` (`unit5/exam.ts:98`, strangerF səsi). **qara** — `u5d5_c06`, `u5d5_c08`, `u5d5_c23` review-ları | **qara** olsunmu? | `u5x_c08` situasiyası adsız qadına keçir. Səs artıq qadın səsidir. |
| K10 | İloranın fincanı | **qırmızı** — `u5d8_c05` (`unit5/lesson8.ts:150`). **mavi** — `b5_d5_p3`, girl "My cup is blue." | **qırmızı** olsunmu? | strangerF-də "My cup is blue." yoxdur. Ya yeni səs, ya pool situasiyası "İlora rəfdəki fincanı göstərir" kimi yenidən yazılır (sahiblik yox, rəng). |
| K11 | Lamirin fincanı | **qırmızı** — `u5d5_c07` review. **ağ** — `u5d8_c05` review | Biri seçilsin: hansı? | Hər ikisi review-dur. Birində sahib "iş yoldaşı" olur (mətn). |
| K12 | Sənəd ilə kod fərqi | `docs/BOLME_5_XERITESI.md:114`: "İlora deyir 'My bag is white.'". Kodda (`u5d5_c06`) bunu **Tessa** deyir | Sənəd koda uyğunlaşsın | Yalnız sənəd. |

### 3.3 Yemək və içki (Bölmə 6)

| # | Fakt | Variantlar | Təklif (sual) | Ən ucuz yol |
|---|---|---|---|---|
| K13 | İlora çay sevir? | **sevir** — `u6d2_c03` (`unit6/lesson2.ts:62`), `u6x_c05` (`unit6/exam.ts:64`), ən sevdiyi içki "Tea! 🍵" (`u6d7_c08`, `lesson7.ts:166`). **sevmir** — `u6d2_c07` review (`lesson2.ts:108`) | İlora **çay da, qəhvə də sevir**, ən çox çayı. Olsunmu? | `u6d2_c07` review-da cavab verən adsız iş yoldaşı olur. strangerF "No, I don't." səsi var. |
| K14 | Tessa çay sevir, yoxsa qəhvə? | **qəhvə** — `u6d2_c08`, `u6d2_c09`, `u6d8_c10`, `u6d8_c13`. **çay** — `u6d7_c02` (`lesson7.ts:69`): "I'm at home. I have tea. 🍵 Do you like tea?" (friend səsi var). Serial `hisse-06.md:38`: "I don't like tea." | Tessa **ən çox qəhvə sevir**; çay haqqında "sevmir" demir. Olsunmu? | `u6d7_c02` qalır (evdə çay içir, ziddiyyət deyil). Serialın "I don't like tea" sətri yumşalır. Dizaynerlər də bölünüb: biri "qəhvə", biri "çay" yazıb (`judges.json` bunu qeyd edir). |

### 3.4 Hekayə (səhnə) ziddiyyəti

| # | Nə | Variantlar | Təklif (sual) |
|---|---|---|---|
| K15 | Kafedə qalan çətir kimindir? | Köhnə: `u5d7_c09` (`unit5/lesson7.ts:171`): **İloranın** çətirini **sən** tapmısan. `u5d7_c12` (`lesson7.ts:219`): **sənin** çətirini **Tessa** tapıb. `u5d8_c03/c04` (`lesson8.ts:120/138`): Tessa sənə çətirini qaytarır. `BOLME_5_XERITESI.md:20`: "Tessa İloranın çətirini tapır" | Təklif (xəritə belədir, ACIQ KAN-1 ilə eyni): `u5d7_c09`-da İloranın çətirini sən tapmısan, girl səsi ilə 1 yeni sətir ("Where's my umbrella?", 7 yeni sətrin biri). D8-də (`u5d8_c03/c04`) sənin qırmızı çətirini **ofisiant qız** qaytarır (mövcud strangerF səsi), Tessa yoxdur. Öyrənənin çətiri səhnə faktıdır, kanona yazılmır. Təsdiq olunsunmu? |

### 3.5 Səs = kimlik pozuntuları (kataloqda olmayanlar)

Kataloq §6 bir siyahı verib. Mən audit dökümündə (`scratchpad/audit/tasks_u*.json`) əlavə bunları tapdım. Hamısında **qadın personaj kişi səsində** danışır:

| ID | Kimin sətri (situasiyaya görə) | Səs | Fayl |
|---|---|---|---|
| `u4d5_c03` | Tessa: "I have a son. His name is Leo." | strangerM | `unit4/lesson5.ts:44` |
| `u4d3_c14` | Tessa: "This is my sister. This is her husband." | strangerM | `unit4/lesson3.ts:175` |
| `u4x_c12` | Tessa: "He's sixty." | strangerM | `unit4/exam.ts:126` (K5 həll edir) |
| `u4d6_c05` | İlora: "Is this your son? How old is he?" | strangerM | `unit4/lesson6.ts` |
| `u4d2b_c12`, `u4d2b_c17`, `u4d4_c13`, `u4x_c07` | Tessanın reaksiyaları / sualları | strangerM | `unit4/*` (`u4d8_c04` xəritədə Tessanın kişi tanışıdır, pozuntu deyil) |

Daha geniş məsələ (sayılıb, əl ilə ayrılmayıb): Bölmə 4-də situasiyasında "Tessa" olan tapşırıqların səs sətirlərindən **59-u strangerF**, **12-si strangerM** rolundadır. Hamısı Tessanın sətri deyil (bəziləri sənin və ya başqasının sətridir). Bölmə 4-də Tessanın öz səsi (`friend`) az işlənir. Hər biri `check-canon` ilə ayrılmalıdır (§7).

Kişi personaj qadın səsində: `u5x_c08` (Lamir, K9 həll edir), `u5d5_c06` review, `u5d8_c05` review, `u4d4_c11` review, `u4d3_c14` review (Lamir sətirləri strangerF-dədir).

### 3.6 Adsız sətirlər personaj səsində

| Səs | Ölkə / millət / yaş deyən sətir sayı | Nümunə |
|---|---|---|
| girl | 29 | "I'm from Georgia." (`u3d2a_c11`), "I'm English." (`u3d3b_c15`), "I'm thirty." (`u4d6_c03` review) |
| boy | 21 | "I'm German." (`u3d3b_c13`), "I'm thirty years old." (`u2d7b_c12`) |
| friend | 3 | "I'm from Germany." (`b3_d2_p2`), "I'm from Turkey, but I live in Baku." (`b3_d6_p2`) |

Bu sətirlərdə ad yoxdur. Amma "səs = kimlik" qaydası ciddi oxunsa, İlora həm Gürcüstandan, həm Fransadan olur. Tessa (friend) isə Almaniyadan.
**Sual (K16):** "səs = kimlik" yalnız adı çəkilən sətirlərə aiddirmi? Təklif: bəli. Adsız sətirdə girl/boy/friend səsi "tanış" sayılır, kanon yoxlamasından çıxır. Amma friend səsi Bölmə 4-dən əvvəl adsız sətirdə işlənməsin (`characters.ts:34`: Tessa Bölmə 4-dən).

### 3.7 Yeni xəritədə tapılanlar

| # | Nə | Harada |
|---|---|---|
| K17 | Tessa **Bölmə 1**-də görünür: "Tessa sənə səsli mesaj göndərib." | `d8_c04`, `scratchpad/v2/map/out/u1_d8.json`. `characters.ts:34` deyir: Tessa Bölmə 4-dən. Təklif: Bölmə 1-də "yeni tanış" və ya İlora. |
| K18 | Kanon fakt dinləmə hədəfidir: "Dinlə və Tessaya veriləcək fincana toxun" (Tessa südü sevmir) | `u6d8_c05`, `scratchpad/v2/map/out/u6_d8.json`. Bu fakt D2-də artıq var (`u6d2_c08`). Öyrənən dinləmədən keçə bilər. Kataloq §6 bunu qadağan edir. Təklif: hədəfdə adsız müştəri olsun, Tessa yox; və ya bu tapşırıqda dinləmə hədəfi başqa şey olsun. |
| K19 | Mövcud review-larda adlı personajın faktı dəyişir (məs. K9, K11, K13) | review-lar | Mexanika §3.0.7 deyir: adlı personajın faktı review-da da sabitdir. Ona görə review-lar da `check-canon`-a daxildir. |

---

## 4. Personaj öyrənəni necə xatırlaya bilər

### 4.1 İndi nə saxlanır (koddan)

- Tətbiq öyrənən haqqında yalnız **irəliləmə** saxlayır: XP, seriya, dərslər, imtahan nəticələri (`src/store/userStore.ts:15-26`, açar `@birtalk_user_data`).
- Səhv növləri yalnız say kimi saxlanır, cavab mətni yox (`src/store/mistakeStore.ts:10-17, 49`).
- Hamısı telefonda, AsyncStorage-dadır. Server yalnız səs tanıma sınağı üçündür (`src/utils/cloudSpeech.ts:20-22`, Supabase sessiyası).
- Öyrənənin şəxsi faktı (sevdiyi içki və s.) **heç yerdə saxlanmır**.

### 4.2 Təklif: iki mərhələ

**Mərhələ A (V2 ilə birlikdə): yalnız sessiya yaddaşı.**
- Mexanika §4.2 artıq deyir: öyrənənin seçdiyi içki masada qalır, amma yalnız həmin sessiyada. Heç nə yazılmır.
- Missiya daxilində də belədir. Dərs bitəndə unudulur.

**Mərhələ B (sonra, könüllü): "Öyrənənin fakt kartı"** (kataloq §3 "Qəbul olundu", "Sonra, könüllü").

| Qayda | Təfsilat |
|---|---|
| Yer | Yalnız telefonda. Ayrı açar (təklif: `@birtalk_learner_facts_v1`). Serverə getmir. Səs proxy-sinə də getmir. |
| Razılıq | İlk dəfə soruşulur: "Personajlar sənin seçimini xatırlasın? Bəli / Xeyr". Default: Xeyr. |
| Silmək | Profil → "Xatırladıqlarını sil" düyməsi. Bir toxunuşla hamısı silinir. Razılığı geri götürmək də silir. |
| Nə saxlanır | Yalnız **qapalı siyahıdan** dəyər (aşağıdakı cədvəl). Sərbəst mətn yox. |
| Haradan gəlir | Yalnız öyrənən özü seçəndə: düz qiymətləndirilmiş cavabdan sonra kiçik sual "Bunu xatırlayım?". Avtomatik yox. |
| Nə üçün | Personaj **mövcud səs sətirlərindən** birini seçir. Yeni cümlə, yeni səs yoxdur. |
| Nəyə təsir etmir | Bal, XP, nəticə, təkrar, bacarıq halqası. Heç bir tapşırığın düz cavabı bu fakta bağlı olmur. |

**İcazə verilən kateqoriyalar** (hamısı Bölmə 6-da öyrədilir):

| Kateqoriya | Dəyərlər | Necə işlənir (nümunə) |
|---|---|---|
| Sevdiyi içki | tea / coffee / juice / water | Missiyada süfrədə sənin fincanın həmin içki ilə çəkilir (şəkil, səs yox). |
| Sevdiyi yemək | Bölmə 6 menyusundakı sözlər | Mövzu səhnəsində boşqabda həmin yemək. |
| Sevdiyi meyvə | apples / bananas / oranges / lemons | Bazar səhnəsində səbətdə. |

**Heç vaxt saxlanmır:** ad, soyad, telefon, e-poçt, yaş, şəhər, ünvan, ailə üzvləri, şəkil, səs yazısı, sərbəst yazılmış cümlə.
Səbəb: Bölmə 2-nin tapşırıqları bunları soruşur və "istəsən, uydurma" deyir (`u2d8_c05`, `u2d8_c10`, `u2d8_c13`). Bunlar məşqdir, yaddaş deyil. Ailə məlumatı həssas ola bilər.

### 4.3 Personaj heç vaxt fakt uydurmur

- Personaj öyrənən haqqında yalnız saxlanmış kateqoriyanı "bilir". Başqa heç nə.
- Fakt yoxdursa, personaj neytral sətir deyir ("Tea or coffee?"). "Sən çay sevirsən" demir.
- Situasiya öyrənənə fakt verəndə ("Sənin çantan qaradır", `u5d8_c10`) bu **səhnə faktıdır**. Saxlanmır, sonra xatırlanmır.
- Personajın kanon faktı öyrənənə aid deyil. Öyrənənin seçimi kanonu dəyişmir (Tessa qəhvə sevir, sən çay seçsən də).

### 4.4 Əzbərləmə qorunması (brif §8)

- Dinləmə və oxu tapşırığında düz cavab **adlı personajın kanon faktı ola bilməz** (kataloq §6). Hədəf həmişə səhnə faktıdır.
- Kanon faktı lazımdırsa, situasiyada yenidən verilir (mexanika §4.2).
- Review-da adsız tanışın faktı dəyişir (sirr variantları). Adlı personaj review-da başqa **səhnə** faktı ilə gəlir, kanonu dəyişmədən.
- Bu qaydanı `check-canon` yoxlayır (§7, yoxlama 7).

### 4.5 Rədd edilənlər (kataloq §3)

- "Telefonum / Tanışlar" kartları və ikinci daimi yaddaş: rədd edilib. Səbəb: ikinci mənbə kanonla toqquşur. Bir dizaynerin "Tessa haqqında yeni: süd sevmir" kartı (`design_game.json`) buna görə yoxdur.

---

## 5. Davam edən hadisələr və Bölmə missiyası (M1)

### 5.1 Qaydalar (mexanika §4.1, §4.2)

- **Hekayə xətti:** dərsdə 3–6 tapşırıq. Hər tapşırıq kanonik başlanğıcdan başlayır. Əvvəlki nəticəyə istinad yoxdur.
- **M1:** bölmədə bir, adətən D8. 4–6 mövcud ID, eyni hissədə, kart sırası ilə.
- Yuxarıda incə xətt: "addım n/N". XP, ulduz, bonus, ikinci nəticə yoxdur.
- Səhv, Keç, Yoxlanmadı və ya yazılı cavab → növbəti addım kanonik vəziyyətdən başlayır. Səhvdə düz forma göstərilir. Hekayə bağlanmır.
- Nəticə anı: ≤1 san, toxunanda keçir, Reduce Motion-da bağlıdır.
- Review, pool, Bacarıq yoxlaması və imtahan missiyanı göstərmir.
- Brif §7-dəki 9 addımlıq kafe nümunəsi M1 həddinə (≤6) sığmır. Ona görə 6 addım seçdim (§5.7).

Ekran və rejim adları (S1 Danış, S3 Mini dialoq, L1 Dinlə və et, R1 Oxu və et, W1 Yaz) xəritədən götürülüb: `map/out/u1_d8.json` … `u6_d8.json`. Altı D8-in hamısı xəritədədir.

Nümunələrdə ingiliscə yalnız həmin bölmədə və ondan əvvəl öyrədilənlərdir (`docs/BOLME_*_XERITESI.md`). "✓ səs var" — sətri həmin rolda `audio_manifest.json`-da tapdım.

### 5.2 Bölmə 1 — "Ziyafət" (`a1_en_b1_v2_d8`)

| Addım | ID | Ekran (xəritə) | Məqsəd (Az) |
|---|---|---|---|
| 1 | `d8_c03` | L1.tap | Üç nəfərdən səninlə tanış olana toxun |
| 2 | `d8_c10` | S3.budaq | İlora ilə hal-əhval |
| 3 | `d8_c11` | S1.ozun | Yeni qonağa adını de |
| 4 | `d8_c07` | W1.iki | Tanış olduğun adama yaz |
| 5 | `d8_c12` | S1.cavab | İlora ilə sağollaş |

Nümunə səhnə:
> strangerM: Nice to meet you! ✓ səs var (sən ona toxunursan)
> İlora: Hi! How are you? ✓ səs var (girl)
> Sən: I'm fine, thanks. And you?
> strangerF: Hi! What's your name? ✓ səs var
> Sən: I'm [adın]. Nice to meet you!
> İlora: Thank you! Bye!
> Sən: You're welcome. Bye!

Səhv olsa: məs. addım 3-də öyrənən yalnız adını deyir → "Bir hissə qaldı". Qonaq yenə "Nice to meet you!" deyir, addım 4 açılır.

### 5.3 Bölmə 2 — "Kursa qeydiyyat" (`a1_en_b2_d8`)

| Addım | ID | Ekran (xəritə) | Məqsəd |
|---|---|---|---|
| 1 | `u2d8_c03` | L1.tap | Qeydiyyatçı soyadını soruşur |
| 2 | `u2d8_c05` | S1.ozun | Nömrəni de |
| 3 | `u2d8_c09` | S3.budaq | Soyadını de və hərf-hərf de |
| 4 | `u2d8_c10` | W1.forma | Vərəqi doldur |
| 5 | `u2d8_c13` | S1.cavab | Yaşını de və soruş |

Nümunə səhnə:
> Qeydiyyatçı: What's your last name? How do you spell it? ✓ səs var (strangerF)
> Sən: [soyad hərf-hərf].
> Qeydiyyatçı: What's your phone number? ✓
> Sən: It's [nömrə].
> Tanış: How old are you? ✓
> Sən: I'm [yaş]. And you?
> Tanış: I'm thirty-two. ✓

Qeyd: nömrə, soyad, yaş uydurma ola bilər və **heç vaxt saxlanmır** (§4.2).

### 5.4 Bölmə 3 — "Dil klubunun ziyafəti" (`a1_en_b3_d8`)

| Addım | ID | Ekran (xəritə) | Məqsəd |
|---|---|---|---|
| 1 | `u3d8_c03` | L1.tap | Tanış haqqında anla |
| 2 | `u3d8_c04` | S1.ozun | Haradan olduğunu de, geri soruş |
| 3 | `u3d8_c07` | W1.sekil | Rəfiqənin şəklinin altına iki cümlə |
| 4 | `u3d8_c09` | S1.cavab | Dostun haqqında de |
| 5 | `u3d8_c12` | W1.cavab | Harada yaşadığını yaz |

Nümunə səhnə:
> Tanış: Hi! I'm from Georgia, but I live in Baku. ✓
> Tanış: Where are you from? ✓
> Sən: I'm from Azerbaijan. And you?
> Tanış: I'm from France. ✓
> Tanış: Where's he from? ✓
> Sən: He's from Baku. He's Azerbaijani.
> Mesaj: Hi! Nice to meet you! Where do you live?
> Sən: I live in Baku.

Qeyd: Tessa burada yoxdur (Bölmə 4-dən).

### 5.5 Bölmə 4 — "Tessa ilə video zəng" (`a1_en_b4_d8`)

| Addım | ID | Ekran (xəritə) | Məqsəd |
|---|---|---|---|
| 1 | `u4d8_c03` | L1.tap | Tessanın rəfiqəsi atan haqqında soruşur: şəklə və ikona toxun |
| 2 | `u4d8_c04` | S1.cavab | Tessanın kişi tanışına qardaşını təqdim et |
| 3 | `u4d8_c08` | S1.cavab | Tessanın rəfiqəsinə ananın yaşını de |
| 4 | `u4d8_c09` | W1.cavab | Tessaya çatda cavab ver |
| 5 | `u4d8_c14` | S1.cavab | Tessanın rəfiqəsinə bacını təqdim et |

`u4d8_c05`-də Mark Tessanın rəfiqəsinin qardaşıdır (xəritə), K1 ilə toqquşmur.

Nümunə səhnə:
> Tessanın rəfiqəsi: Is this your father? What's his job? ✓ (strangerF; sən şəklə və ikona toxunursan)
> Tessanın kişi tanışı: Who's this? ✓ (strangerM)
> Sən: This is my brother.
> Tessanın rəfiqəsi: How old is she? ✓ (strangerF)
> Sən: She's fifty.
> Tessa (çat mesajı, mətn): Do you have a son?
> Sən: No, I don't.
> Tessanın rəfiqəsi: Who's this? ✓ (strangerF)
> Sən: This is my sister. She's a doctor.

Səs: xəritədə bu sətirləri Tessa yox, onun adsız rəfiqəsi (strangerF) və kişi tanışı (strangerM) deyir. Səs = kimlik pozuntusu qalmır, yeni səs 0. Tessa yalnız çatda yazır.

### 5.6 Bölmə 5 — "Kafedə itmiş çətir" (`a1_en_b5_d8`)

| Addım | ID | Ekran (xəritə) | Məqsəd |
|---|---|---|---|
| 1 | `u5d8_c03` | L1.tap | Ofisiant qız çətirini tapıb: əşyaya toxun |
| 2 | `u5d8_c04` | S1.cavab | Çətir sənindir, ofisianta təşəkkür et |
| 3 | `u5d8_c07` | W1.cavab | Lamirə harada olduğunu yaz |
| 4 | `u5d8_c08` | S1.basla | Yanındakı oğlandan qələm istə |
| 5 | `u5d8_c13` | W1.iki | Axşam Tessaya: evdəsən, qələm səndədir |

Nümunə səhnə:
> Ofisiant qız: Hi! I have your umbrella. It's red! ✓ (strangerF)
> Ofisiant qız: Is this your umbrella? ✓ (strangerF)
> Sən: Yes, it is! Thanks!
> Lamir (mesaj, mətn): Hi! I'm at work. Where are you?
> Sən: I'm at the cafe.
> Yanındakı oğlan: Hi! ✓ (strangerM)
> Sən: Can I have a pen, please?
> Yanındakı oğlan: Sure. Here you go. ✓ (strangerM)
> Tessa (axşam mesajı, mətn): Hi! Where are you?
> Sən: I'm at home. I have your pen!

Qeyd: xəritədə D8-də çətiri Tessa yox, ofisiant qaytarır. D7 ilə toqquşma qalmır (K15).

### 5.7 Bölmə 6 — "Kafedə bir səhər" (`a1_en_b6_d8`, brif §7-nin qısa forması)

| Addım | ID | Ekran (xəritə) | Məqsəd |
|---|---|---|---|
| 1 | `u6d8_c03` | L1 Dinlə və et | Tessa acıb — siniyə qoy |
| 2 | `u6d8_c04` | S1 Danış | Özünə çay sifariş et |
| 3 | `u6d8_c06` | S1 Danış | Sendviç də istə |
| 4 | `u6d8_c07` | S3 Mini dialoq | Masada Tessa ilə |
| 5 | `u6d8_c10` | R1 Oxu və et | Tessanın son sifarişi |
| 6 | `u6d8_c13` | W1 Yaz | Gecə Tessaya yaz |

`u6d8_c05` K18 həll olunmayınca missiyaya daxil edilmir.

Nümunə səhnə:
> Tessa: I'm hungry. ✓ səs var (friend)
> Kassir: Hello! Coffee or tea? ✓ (strangerF)
> Sən: Tea, please.
> Kassir: Here you go! Anything else? ✓
> Sən: Can I have a sandwich, please?
> Kassir: Sure! ✓
> Tessa (mesaj): Coffee, please. And a sandwich, please. That's all, thanks.
> Tessa (gecə): Hi! I'm at home. 😊 Do you like the cafe? ✓
> Sən: Yes, I do! What's your favorite drink?
> Tessa: Coffee! ☕ ✓

Səhv olsa: addım 2-də "Yoxlanmadı" → "Özünü dinlə" paneli, kassir yenə "Here you go!" deyir, addım 3 açılır. Öyrənənin seçdiyi içki yalnız bu sessiyada masada qalır.

---

## 6. Bölmə mövzu ekranları

Qayda: hər bölmədə bir kodla çəkilmiş səhnə. Yeni tapşırıq növü deyil, rejimlərin fonudur (`docs/EKRAN_STRATEGIYASI.md:151-152` (§12), mexanika §4.3). Şəkil faylı yoxdur. Hər biri əvvəl maketlə təsdiqlənir.

| Bölmə | Səhnə (kataloq) | Mövcud kod | Kanonla əlaqə |
|---|---|---|---|
| U1 | ziyafət zalı və qapı | — (yeni) | Yalnız İlora və Lamir. Tessa yox. |
| U2 | qeydiyyat masası, lift, dolablar | `FormSheet`, `PhoneKeypad` (`TaskScreens.tsx:1320`, `:1270`) | Öyrənənin məlumatı formada qalır, saxlanmır. |
| U3 | dil klubunun xəritəsi, hava limanı tablosu | `CountryMap` (`TaskScreens.tsx:818`) | Adsız tanışlar. |
| U4 | ailə albomu | `PhotoCard` (`PhotoCard.tsx:10`) | Albomdakı Tessa ailəsi kanondan çəkilir (K1–K7 həllindən sonra). |
| U5 | itmiş əşyalar rəfi və otaq | `DrawnScene` (`TaskScreens.tsx:582`) | Rəfdəki əşyaların rəngi kanondur: İloranın qırmızı çətiri, Tessanın ağ çantası (K8–K11 həllindən sonra). |
| U6 | səhər süfrəsi, kafe piştaxtası | `TableArt` (`TaskScreens.tsx:554`), `MenuBoard` (`NewTaskScreens.tsx:230`) | Tessanın fincanında südsüz qəhvə. Öyrənənin seçimi yalnız sessiyada. |

- Missiya bu səhnədə keçir. Səhnə dərslərdə və review-da qayıdır ("Səhnəyə qayıt").
- Səhnədəki dəyişiklik (əşya yerində qalır) kosmetikdir, yalnız sessiyadadır.
- Bir dizaynerin "qrup şəkli qalereyaya düşür" ideyası (`design_game.json`) "Telefonum" ilə birlikdə rədd edilib.

---

## 7. Təklif: `scripts/check-canon.cjs`

Tərtibatçı yoxlayıcısıdır. `check-all`-a daxil olur (texniki plan İP-14). Öyrənənə görünmür.

### 7.1 Giriş

- Yeni kanon faylı (təklif: `src/data/canon.ts`). Hər fakt: `who` (rol), `key` (məs. `brother.name`), `value`, `since` (ilk ID), `sources` (ID-lər). Adlar `characters.ts`-dən oxunur, təkrar yazılmır.
- Bütün dərs tapşırıqları, review versiyaları, pool tapşırıqları (`designLessons` kimi `audit-tasks.cjs` istifadə edir).
- `audio/audio_manifest.json` (rol + mətn).
- V2 override xəritəsi (yarananda).
- İstəyə görə: `docs/serial/hisse-*.md` (yalnız xəbərdarlıq).

### 7.2 Nə yoxlayır

| # | Yoxlama | Nəticə |
|---|---|---|
| 1 | Kanon faylının forması: hər faktın `since` və ən azı 1 `sources` ID-si mövcuddur | xəta |
| 2 | Adlı personajın ingiliscə sətrində fakt şablonu ("His name is X", "He's N", "My X is COLOR", "I like / I don't like X", "My favorite food/drink is X", "I'm from X", peşə) kanonla eynidir | xəta |
| 3 | Azərbaycanca situasiyadakı fakt ("Tessanın çantası ağdır", "İlora çay sevmir") kanonla eynidir | xəta |
| 4 | Review versiyalarında da 2–3 (mexanika §3.0.7) | xəta |
| 5 | Səs = kimlik: situasiyada "İlora/Lamir/Tessa deyir, soruşur" varsa, sətrin rolu girl/boy/friend-dir; qadın adı kişi səsində və əksinə yoxdur | xəta |
| 6 | Tessa (friend) Bölmə 4-dən əvvəl adı ilə və ya səsi ilə yoxdur (`characters.ts:34`) | xəta |
| 7 | Dinləmə/oxu tapşırığının düz cavabı adlı personajın kanon faktıdır və fakt bundan əvvəl göstərilib (`since` daha əvvəldir) → əzbərlə keçmək olar | xəta (V2 tapşırıqlarında), xəbərdarlıq (köhnələrdə) |
| 8 | Bir ad iki fərqli adama verilib (K2, K3) | xəbərdarlıq |
| 9 | Səhv formalı səs faylları tərəf-müqabil sətri kimi işlənmir (kataloq §6 deny-list) | xəta |
| 10 | Öyrənən yaddaşı ilə seçilən sətirlər manifestdə həmin rolda var; yeni mətn yoxdur | xəta |
| 11 | Bir hekayə xəttində (mexanika §4.2 `story`) əşya sahibi ziddiyyətli deyil (K15) | xəbərdarlıq |
| 12 | Serial mətnləri kanonla (K1, K4, K6, K14) | yalnız xəbərdarlıq |

### 7.3 Gözləyən ziddiyyətlər

- Sən qərar verməyincə K1–K19 `canon-pending` siyahısında olur (ID ilə). Bu ID-lər xətanı dayandırmır, amma hesabatda görünür.
- Qərardan sonra ID siyahıdan çıxır və yoxlama sərtləşir.
- Qayda (`check-cities.cjs` kimi): yoxlayıcı zəiflədilmir, məzmun düzəldilir.

### 7.4 Sərhəd

- Missiya quruluşu (4–6 addım, eyni hissə, kart sırası) `check-screens`-dədir (mexanika §4.1), burada yox.
- Səs faylının özünün keyfiyyəti `check-recorded-audio` işidir.

### 7.5 Həcm (təxmin)

- Kanon faylı: üç personaj üçün ~40–60 fakt (təxmin; §2.1-də indi 27 sətir var).
- Fakt şablonları regex-dir, AI yoxdur. Şablonlar hər faktı tutmaya bilər. Tutulmayanları əl ilə baxmaq lazım olacaq.

---

## 8. Nə qədər iş (təxmin)

| İş | Yeni səs | Qeyd |
|---|---|---|
| Ucuz yolla K1, K4, K5, K8, K9, K13 | 0 | Yalnız situasiya mətni (təxmin: 6–8 tapşırıq) |
| K2 | 0 | Həll olunub: öyrənənin qardaşı Murad (`u4d3_c05`, yazı tapşırığı) |
| K3, K10 | 0 | Yalnız mətn (K3: `u4d8_c07`-də adı öyrənən deyir; Kömək nümunəsi üçün 1 narrator səsi, ACIQ KAN-12) |
| K15 | 1 | `u5d7_c09` girl "Where's my umbrella?" (xəritədəki 7 yeni sətrin biri) |
| Serial (K1, K4, K6, K14) | serial hissəsi yenidən | Serial planı hələ təsdiq gözləyir (`docs/SERIAL_HEKAYE.md:36`) |
| §3.5 səs pozuntuları | xəritədə bütün kurs üçün 7 unikal yeni sətir (9 tapşırıq), `SES_VE_VIZUAL_EHTIYACLAR.csv` | Fərziyyə Q14. Qalan sətirlər adsız adama və ya mövcud səsə keçib |
| `check-canon.cjs` + `canon.ts` | 0 | Kod işi, İP-14 daxilində |

---

## Açıq suallar

1. **K1:** Tessanın qardaşı Elvin olsunmu? Onda `u4d8_c05`-dəki Mark adsız tanışın qardaşı olur, serialdakı Tom isə Elvin.
2. **K3:** Öyrənənin bacısının (`u4d8_c07`) adı Lala-dan başqa ad olsunmu? Hansı ad? **Cavab (sahib, 15 dek 2026): Lina** (ACIQ KAN-12; Kömək nümunəsi üçün 1 narrator səsi lazımdır). (K2 həll olunub: öyrənənin qardaşı Murad.)
3. **K4:** Tessanın qardaşının yaşı 34 (həkim) olsunmu? `u4d6_c15`-dəki "Twenty!" adsız adama keçsinmi?
4. **K5:** Atasının yaşı 55 olsunmu? `u4x_c12` (60, kişi səsi) adsız kişiyə keçsinmi?
5. **K6, K7:** Anası müəllim (dərs) qalsın, serial dəyişsinmi? Valideynlərin Londonda olması qalsınmı?
6. **K8–K11:** Tessanın çantası ağ, Lamirin çantası qara, İloranın fincanı qırmızı olsunmu? Lamirin fincanı qırmızı, yoxsa ağ?
7. **K13, K14:** İlora çay da, qəhvə də sevir (ən çox çay); Tessa ən çox qəhvə sevir, "çay sevmir" demir — belə olsunmu? Serial sətri dəyişsinmi?
8. **K15:** Xəritədəki həll təsdiq olunsunmu: D7-də İloranın çətiri (1 yeni girl sətri), D8-də sənin çətirini ofisiant qaytarır?
9. **K16:** "Səs = kimlik" yalnız adı çəkilən sətirlərə aiddirmi? (girl 29, boy 21, friend 3 adsız sətir ölkə/millət/yaş deyir.)
10. **K17, K18:** Xəritədə Tessa Bölmə 1-də (`d8_c04`) və kanon faktı dinləmə hədəfi kimi (`u6d8_c05`) var. Kataloq qaydasına görə düzəldilsinmi?
11. Öyrənənin fakt kartı (Mərhələ B) ümumiyyətlə olsunmu? Olsa, yalnız 3 kateqoriya (içki, yemək, meyvə) kifayətdirmi?
12. Kanon faylı harada olsun: yeni `src/data/canon.ts`, yoxsa `src/config/characters.ts`-in içində?
13. Serial kanona tabe olsunmu, yoxsa serialda fərqli fakt qəbul olunur? (Serialın səsi artıq yaradılıb, dəyişmək yenidən yaratmaq deməkdir.)
14. Brif §7-dəki 9 addımlıq kafe nümunəsi M1-in 6 addım həddinə sığmır. 6 addım kifayətdirmi?
