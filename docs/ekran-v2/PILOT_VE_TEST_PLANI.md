# Pilot və test planı (V2 ekranları)

Bu sənəd yalnız plandır. Kodda heç nə dəyişməyib.
**Telefonda heç nə yoxlanmayıb.** Nə yeni ekranlar, nə də bu plandakı addımlar.
Hətta indiki `u6d4_c08` "Situasiya cavabı" pilotunun telefon yoxlaması da hələ işarələnməyib (`docs/YOXLAMA_VE_ISLER.md:18`, `[ ]`).

Qərar sənədləri: `YENI_EKRANLAR_KATALOQU_V2.md` (bundan sonra "kataloq") və `EKRAN_MEXANIKALARI_VE_REJIMLER.md` (bundan sonra "mexanika").
Bu sənəd onlara zidd deyil. Razı olmadığım yerləri "Açıq suallar"a yazmışam.
"Təxmin" və ya "təklif" yazılan rəqəm ölçülməyib.

---

## 0. Dəyişməyənlər

Pilot boyu bunlara toxunulmur:
- bal, XP, bonuslar, Bacarıq halqası, təkrar intervalları (1/3/7/14/30 gün) və irəliləmə qaydaları;
- tapşırıq ID-ləri (yeni ekran köhnə ID ilə gəlir, ona görə irəliləmə və təkrar tarixçəsi qalır).

Aşağıdakı metriklərin heç biri bal və ya XP-yə yazılmır. Onlar yalnız oxuyur.

---

## 1. Pilot sırası

Sıra kataloqdan götürülüb (kataloq §10, brif §23). Hər pilot əvvəlcə maketlə göstərilir.

| # | Pilot | Köhnə → yeni | Bacarıq | Niyə bu sırada |
|---|---|---|---|---|
| 1 | **Bölmə 1, Dərs 4** "Necəsən?" (`a1_en_b1_v2_d4`, `src/data/unit1/lesson4.ts:10`) — 9 tapşırıq + 3 pool | 5 ekran birlikdə | 4 bacarığın hamısı | Ekranların bir dərsdə birlikdə işlədiyini yoxlayır. Yeni səs lazım deyil. Yeni başlayanlar bu dərsi edə bilər, ona görə öyrənən testi asandır. |
| 2 | `u6d2_c07` → **Soruş və et** | seçim (oxu) → danışıq | oxu → danışıq | Ən fərqli yeni mexanika: sual ver, cavabı eşit, iş gör. Maketi artıq var, təsdiq gözləyir. |
| 3 | `u6d4_c08` → **Danış** | köhnə situasiya pilotu → yeni Danış ekranı | danışıq → danışıq | İndiki işləyən pilotun yeni qabığa köçməsini yoxlayır. Bacarıq dəyişmir. |
| 4 | `u6d5_c08` → **Dinlə və et** | seçim (oxu) → dinləyib hərəkət | oxu → dinləmə | Dinləmənin "seçim testi" yox, hərəkət olduğunu yoxlayır. |
| 5 | `u6d6_c06` → **Yaz → Qaralamanı düzəlt** | seçim (oxu) → yazı | oxu → yazı | Ən riskli rejim (səhv mətn ekranda görünür). Ona görə ən sonda. |

Niyə əvvəl Bölmə 1 Dərs 4:
- Mərhələ 3 xəritəsində bu dərs tam var: `map/out/u1_d4.json`, 9 sətir. Bütün 9 sətirdə `new_audio` boşdur. Yəni yeni səs yazmadan başlamaq olar.
- Dərsdə 4 danışıq tapşırığı var idi, yenə 4 qalır (`d4_c10`, `d4_c08`, `d4_c11`, `d4_c12`). Yəni "məcburi ↔ könüllü" sürüşməsi (kataloq sual 18) bu dərsə toxunmur.
- Bölmə 6-dakı 4 tapşırığın 3-ü bacarığını dəyişir. Bu, ayrıca qərar istəyir (bax §8).

### 1.1 Bölmə 1 Dərs 4 — kart sırası ilə

Köhnə tip və bacarıq audit məlumatındandır. Yeni ekran və rejim `map/out/u1_d4.json`-dandır.

| Sıra | ID | Köhnə | Yeni ekran → rejim | Bacarıq | İdarəetmə |
|---|---|---|---|---|---|
| 1 | `d4_c02` | Kim nə dedi? (oxu) | Oxu və et → Kimə? | oxu | qeydi adama sürüşdür |
| 2 | `d4_c06` | Sözü tamamla (oxu) | Yaz → Cavab yaz | yazı | klaviatura |
| 3 | `d4_c05` | Dinlə və anla (dinləmə) | Dinlə və et → Kimə? | dinləmə | fincanı adama sürüşdür |
| 4 | `d4_c10` | Səslə cavab ver (danışıq) | Danış → Cavab ver | danışıq | mikrofon |
| 5 | `d4_c07` | Söhbəti tamamla (oxu) | Oxu və et → Cavabsız qalan | oxu | mesaja toxun |
| 6 | `d4_c08` | Dinlə və təkrarla (danışıq) | Danış → Növbə sənindir | danışıq | mikrofon |
| 7 | `d4_c11` | Söhbəti sən başlat (danışıq) | Danış → Sən başla | danışıq | mikrofon |
| 8 | `d4_c09` | Dinlə və yaz (yazı) | Yaz → Səsli mesaja yaz | yazı | klaviatura |
| 9 | `d4_c12` | Tanışlıq və hal (danışıq) | Mini dialoq → Budaqlanan söhbət | danışıq | mikrofon, 2 növbə |

Köhnə: oxu 3, dinləmə 1, danışıq 4, yazı 1. Yeni: oxu 2, dinləmə 1, danışıq 4, yazı 2.
Pool (`d4_p1`, `d4_p2`, `d4_p3`) Mərhələ 3 xəritəsində var (`map/out/u1_d4.json`, `POOL_VE_REVIEW_XERITESI.csv`). İş paketi İP-11 onu da istəyir (`TEXNIKI_TETBIQ_PLANI.md`, §11).

### 1.2 Bölmə 6 tapşırıqları — nəyi bilirik

| ID | İndi (audit) | Yeni | Səs vəziyyəti (`audio/audio_manifest.json`-da yoxlandı) |
|---|---|---|---|
| `u6d2_c07` | Tessa: "Ilora, do you like coffee?" → 3 variantdan "Yes, I do." | Soruş və et → Soruş və hazırla (mexanika §3.2). Brifdəki ssenari: öyrənən "Do you like milk?" soruşur, Tessa "No, I don't." deyir, öyrənən südsüz qəhvə verir, Tessa "Oh, thanks!" | friend səsində "No, I don't." və "Oh, thanks!" var. Review-dakı "Do you like sugar?" heç bir rolda yoxdur (Kömək nümunəsi üçün lazım olsa, yeni səsdir). |
| `u6d4_c08` | Mövcud situasiya pilotu: "Cheese?" → "Yes, please. I'm hungry." və ya "No, thanks. I don't like cheese." | Danış → Cavab ver | strangerF "Cheese?", "Here you go!", "Oh, OK!" var. |
| `u6d5_c08` | Lamir salat istəyir, işçi "Sure. Anything else?" → 3 variantdan "That's all, thanks." | Dinlə və et, rejim **Hazırla** (`L1.hazirla`, `map/out/u6_d5.json`). | boy "Can I have a salad, please?", strangerF "Sure. Anything else?", boy "That's all, thanks." var. |
| `u6d6_c06` | İlora: "More soup?" → Tessa "No, thanks. I'm full." | Yaz → Qaralamanı düzəlt. Qaralama səslənmir (kataloq §2, W2). | girl "More soup?" var. Səhv formalı "I full." səs faylı heç vaxt çalınmır (deny-list, kataloq §6). |

İngiliscə sözlər Bölmə 6 xəritəsindədir: milk və "Do you like…?" Dərs 2, cheese və hungry Dərs 4, "Anything else?" və "That's all, thanks." Dərs 5, "I'm full." Dərs 6 (`docs/BOLME_6_XERITESI.md:34–76`).

---

## 2. Hər pilot nəyi sübut etməlidir

| Pilot | Sübut etməli olduğu | Uğursuz sayılır, əgər |
|---|---|---|
| U1 Dərs 4 | 5 ekran bir dərsdə bir-birinə qarışmadan işləyir. Öyrənən hər yeni ekranda nə edəcəyini 2 sətirlik situasiyadan anlayır. Yazılı yol danışığı tam əvəz edə bilir. Bir dərsdə 2 yeni idarəetmədən çoxu çaşdırmır (sürüşdür, toxun, mikrofon, klaviatura). | Öyrənən ekranda nə edəcəyini anlamır. Sürüşmə yaranır. "Yoxlanmadı" səhv kimi görünür. |
| `u6d2_c07` Soruş və et | Sual soruşulan anda qiymətlənir. Cavabın mətni hərəkətdən əvvəl görünmür. Hərəkət səhvi danışıq nəticəsini dəyişmir və neytral boz "Bir də dinlə" açılır (mexanika §1.2, #10). | Öyrənən cavabı mətndən oxuyur. Hərəkət səhvi qırmızı görünür və ya nəticəni dəyişir. |
| `u6d4_c08` Danış | Köhnə pilotun qaydaları yeni qabıqda eyni işləyir: "Bir hissə qaldı", "Yazaraq cavab ver", Kiçik düzəliş. `check-situation-pilot` iddiaları itmir (mexanika §3.0.8). | Köhnə pilotda işləyən bir hal yeni ekranda başqa nəticə yazır. |
| `u6d5_c08` Dinlə və et | Öyrənən eşitdiyinə görə iş görür, mətn yalnız hərəkətdən sonra açılır. Təkrar dinləmə və Yavaş pulsuzdur. | Öyrənən səsə qulaq asmadan şəkildən təxmin edir. |
| `u6d6_c06` Qaralamanı düzəlt | Öyrənən səhv mesajı düzəldir, səhv formanı əzbərləmir. Qaralama neytral rəngdədir. | Öyrənən qaralamanı olduğu kimi göndərir və bunu düz sanır. Səhv forma sonrakı tapşırıqda geri qayıdır. |

---

## 3. Maket əvvəl qaydası (AGENTS qayda 8)

Qayda: yeni ekran növü üçün **əvvəl maket**, sonra kod.
Maketdə ikon, rəng, ölçü və mətn koddan götürülür (AGENTS qayda 12). Koddan götürülə bilməyən hər şey "təxmini" kimi yazılır.

| Maket | Hansı pilot üçün | İndiki vəziyyət |
|---|---|---|
| Ortaq qabıq (ScreenHost): başlıq, bacarıq çipi, Kömək, situasiya, səhnə, aşağı panel, linklər | hamısı | yoxdur |
| "Yoxlanmadı" + "Özünü dinlə" paneli | Danış, Soruş və et, Mini dialoq | yoxdur |
| Danış (3 rejim: Cavab ver, Növbə sənindir, Sən başla) | U1 D4, `u6d4_c08` | Köhnə situasiya maketi var: `docs/previews/ekranlar/claude-situasiya-maket-v3.html`. Yeni qabığa uyğunlaşdırılmalıdır. |
| Mini dialoq (2 növbə) | U1 D4 | yoxdur |
| Soruş və et | `u6d2_c07` | `docs/previews/ekranlar/claude-sohbeti-sen-baslat-maket.html` var. Təsdiq gözləyir (`docs/YOXLAMA_VE_ISLER.md:13`). |
| Dinlə və et (sürüşdür, ver) | U1 D4, `u6d5_c08` | yoxdur |
| Oxu və et (ver, mesaja toxun) | U1 D4 | yoxdur |
| Yaz (Cavab yaz, Səsli mesaja yaz, Qaralamanı düzəlt) | U1 D4, `u6d6_c06` | yoxdur |
| Bölmə 1 mövzu səhnəsi (ziyafət zalı, qapı) | U1 D4 fonu | yoxdur (kataloq §6) |

Sıra:
1. Maket hazırlanır və telefonda açılan link kimi göndərilir.
2. Sahib təsdiq edir.
3. Yalnız sonra Claude müzakirə faylını yazır (`docs/previews/ekranlar/CODEX_MUZAKIRE_<ad>.md`), Codex rəy verir, kodu Claude yazır (AGENTS 4). Qəbul: `V2_QEBUL_SSENARILERI.md`.

Təsdiqlənməmiş maketin ekranı pilota girmir.

---

## 4. Telefonda yoxlamadan əvvəl (kod tərəfinin şərtləri)

Bunlar telefon yoxlaması deyil. Kod tərəfi bunları bitirmədən telefon testi başlamır.

- [ ] `node scripts/check-all.cjs` tam yaşıl. İki yığımda: bayraq bağlı və açıq (mexanika §3.0.3).
- [ ] Override faylı yalnız pilot ID-lərini saxlayır. Yeni ID yaradılmayıb.
- [ ] `node scripts/build-task-words.cjs` yenidən işlədilib (`TEXNIKI_TETBIQ_PLANI.md` §3.5).
- [ ] `check-variety` hesabatı oxunub. Pilot dövründə o yalnız hesabatdır, səhv verə bilər (mexanika §5.7).
- [ ] Danış ekranında "Yazaraq cavab ver" hər danışıq tapşırığında var. İndi o yalnız `task.situation` olan tapşırıqdadır (`src/components/design/DesignLesson.tsx:1265`).

Diqqət: bayraq faylları (`src/config/screensPilot.ts`, `src/data/screens/`) hələ yoxdur. Bu gün `src/config`-də yalnız `characters.ts`, `remoteAudio.ts`, `sceneImages.ts`, `testAccess.ts`, `voices.ts` var.

---

## 5. Telefonda yoxlama siyahısı (Expo Go)

Bu siyahını **sahib öz telefonunda** keçir. Kod tərəfi "telefonda yoxlandı" demir (AGENTS qayda 2).
Hər bəndin yanında ✓ və ya ✗ və qısa qeyd yazılır. ✗ olan bənd həll olunmadan pilot "keçdi" sayılmır.

### 5.0 Əvvəlcədən bilinməli olan

- Expo Go-da telefonun daxili səs tanıması yoxdur (`01_AUDIT.md` §6).
- İndiki dərs ekranı səsi yazır və dərhal "Səsin yazıldı, amma bu cihazda yoxlanmadı" deyir (`DesignLesson.tsx:972–976`).
- Bulud tanıması yalnız köhnə `src/components/lesson/PacketLesson.tsx:285`-də çağırılır. Proxy ünvanı və Supabase sessiyası olmasa, nəticə yenə "Yoxlanmadı" olur (`src/utils/cloudSpeech.ts:20–23`).
- Deməli, proxy qoşulana qədər **hər danışıq cavabı "Yoxlanmadı" olacaq**. Bu səhv deyil, gözlənilən haldır. Test onun dürüst göstərildiyini yoxlayır.

### 5.1 Hər ekran üçün ortaq bəndlər

| # | Bənd | Necə yoxlanır |
|---|---|---|
| O1 | **360×640-da sürüşmə yoxdur** | Kiçik ekranlı telefonda və ya `Ekran yoxlaması` ilə (yalnız tərtibatçı rejimində görünür: `DesignLesson.tsx:1429`, `src/app/audit.tsx`). Klaviatura açıq halda da baxılır. |
| O2 | Situasiya 2 sətirdir, ən çox 3 | Göz ilə. Uzun mətn olmamalıdır. |
| O3 | Situasiya cavabı vermir | Situasiyanı oxu: ingiliscə cavab orada yazılıbmı? |
| O4 | Səs çalır | ▶ bas. Səs gəlir, düz personajın səsidir (qız səsi kişi adına verilməyib). |
| O5 | Yavaş işləyir | Yavaş düyməsi səsi yavaşladır (`src/utils/lessonAudio.ts:47`). Expo Go-da işlədiyi telefonda yoxlanmalıdır (kataloq §6, P1). |
| O6 | Səs açılmayanda | İnterneti söndür, yüklənən səsli tapşırığı aç. "Texniki" paneli çıxır, cərimə yoxdur. |
| O7 | Kömək pillələri | Kömək düyməsini 3 dəfə bas. Pillələr ardıcıl açılır: istehsalda İpucu → İlk söz → Nümunə və səs; anlamada İpucu → Hədəfləri azalt → Mətni göstər / söz mənası (kataloq §5). İpucu cavabı vermir. Söz bankı yalnız Bölmə 1–2-nin Yaz ekranında, 3-cü pillə kimi ola bilər; Kömək basılmadan ekranda yoxdur. Digər bölmələrdə söz bankı yoxdur (`map/assumptions.md` Q20). |
| O8 | Nəticə rəngləri | Cavabdan əvvəl yaşıl və qırmızı yoxdur. İrəli düyməsi narıncıdır. Düz → yaşıl, səhv → qırmızı, Kiçik düzəliş və "Bir hissə qaldı" → narıncı, "Yoxlanmadı" → neytral (AGENTS qayda 7; mexanika §1.2). |
| O9 | İlk səhvdə düz cavab dərhal göstərilmir | Bilərəkdən səhv cavab ver. Əvvəl istiqamət gəlir, nümunə yalnız ikinci səhvdən sonra (kataloq §5). |
| O10 | "…" yoxdur | Öyrənənə görünən heç bir yerdə (AGENTS qayda 5). |
| O11 | Bayraq bağlananda köhnə kart qayıdır | Kod tərəfi bayrağı bağlayıb yeni JS göndərəndə eyni tapşırıq köhnə görünüşdə açılır. |
| O12 | Ertəsi gün təkrar | Növbəti gün gündəlik təkrarda bu tapşırığın review versiyası gəlir (danışıq tapşırıqları istisna, bax §5.2 S1). |

### 5.2 Ekran-ekran

**Danış** (`d4_c10`, `d4_c08`, `d4_c11`, `u6d4_c08`)
- [ ] Mikrofonu basıb danış. "Yoxlanmadı" paneli çıxır, qırmızı deyil.
- [ ] Panelin əsas düyməsi "Davam et", ikincisi "Yazaraq yoxlat" (kataloq §3, "Özünü dinlə").
- [ ] "Özünü dinlə": öz səsin çalınır, sonra nümunə çalınır.
- [ ] "Yazaraq cavab ver" ilə düz cavab yaz (məs. `d4_c10`: "I'm fine, thanks. And you?"). Nəticə düz, yaşıl.
- [ ] Yalnız bir hissəni yaz ("I'm fine, thanks."). "Bir hissə qaldı" narıncı çıxır, ✓ və ○ görünür.
- [ ] "I fine. And you?" yaz. Səhv, izah "I ilə am gəlir" mənasındadır.
- [ ] `d4_c08`: Lamirin cümləsini təkrarla ("I'm not great."). "Situasiyaya uyğun deyil" çıxır.
- [ ] `d4_c11`: "I'm fine, thanks." yaz. Səhv: sən onun halını soruşmalısan.
- [ ] "Keç" işləyir, heç nə qırmızı olmur.
- [ ] Qeyd: danışıq tapşırıqları bu gün gündəlik təkrara düşmür (`src/data/reviewSession.ts:28`). O12 burada gözlənilmir. Yazılı əkiz qərarı (kataloq sual 1) verilməyib.

**Soruş və et** (`u6d2_c07`)
- [ ] Tessanın cavabının mətni sualdan əvvəl görünmür.
- [ ] "Do you like milk?" yaz və ya de. Sonra Tessanın səsi çalır.
- [ ] Süd qatılmış qəhvə ver. Boz "Bir də dinlə" çıxır, qırmızı yox.
- [ ] Başqa şey soruş (məs. "Do you like tea?"). "Situasiyaya uyğun deyil".
- [ ] Hərəkət kartları 360×640-a sığır (2 kart, kataloq sual 10).

**Mini dialoq** (`d4_c12`)
- [ ] 2 növbə gedir, sonra bir nəticə yazılır.
- [ ] 1-ci növbədə yalnız "You too!" → "Bir hissə qaldı".
- [ ] Sualı geri qaytaranda tanış "OK, thanks!" deyir. Qaytarmayanda birbaşa 2-ci növbə gəlir.
- [ ] Bir növbə yazılı, bir növbə səsli olanda nə yazıldığı qeyd olunur (mexanika §3.3).
- [ ] Balonların mətni yalnız söhbət bitəndən sonra açılır.

**Dinlə və et** (`d4_c05`, `u6d5_c08`)
- [ ] Transkript hərəkətdən əvvəl yoxdur.
- [ ] Fincanı sürüşdürmək rahatdır, barmaq səhv adama düşmür.
- [ ] "Mətni göstər" açılanda nə yazıldığı qeyd olunur. Bu gün "Yoxlanmadı" yazılır (`DesignLesson.tsx:866–869`). "Köməklə" olması kataloq sual 15-dir.
- [ ] Səhv adama verəndə izah "o yaxşıdır" mənasındadır, cavabın özü verilmir.

**Oxu və et** (`d4_c02`, `d4_c07`)
- [ ] Mətn tamdır, cavabdan əvvəl səs yoxdur.
- [ ] Qeydi qonağa sürüşdürmək rahatdır.
- [ ] `d4_c07`: mesaja toxunmaq hədəfi barmağa sığır.

**Yaz** (`d4_c06`, `d4_c09`, `u6d6_c06`)
- [ ] Klaviatura açılanda Yoxla düyməsi görünür, sürüşmə yoxdur.
- [ ] Avtomatik düzəliş bağlıdır (kataloq §2, W1).
- [ ] Söz bankı Kömək açılmadan görünmür (U1–U2, kataloq sual 20).
- [ ] `d4_c09`: səsli mesajın mətni yalnız cavabdan sonra açılır.
- [ ] `u6d6_c06`: qaralama səssizdir, neytral rəngdədir. Olduğu kimi göndərmək səhv sayılır.

### 5.3 Dərs səviyyəsində (U1 D4)

- [ ] Dərs sonuna qədər çatılır, dərsin son (nəticə) ekranı açılır.
- [ ] Bütün danışıq "Yoxlanmadı" olsa belə dərs bitir.
- [ ] Ardıcıl 2-dən çox mikrofon tapşırığı yoxdur (kataloq §7).
- [ ] Eyni ekran ardıcıl 2-dən çox gəlmir.
- [ ] Dərsin vaxtı saatla ölçülür (brif hədəfi 5–8 dəqiqə; ölçülməyib).

---

## 6. Öyrənən testi (5–10 nəfər)

### 6.1 Kim

- Azərbaycanlı böyüklər, ingiliscəsi A1 və ya sıfır.
- Müxtəlif yaş. Ən az 2 nəfər 45 yaşdan yuxarı olsun (təklif).
- Müxtəlif telefonlar. Ən az biri kiçik ekranlı ucuz Android olsun (təklif).
- Tətbiqi əvvəl görməyənlər üstündür.

### 6.2 Hazırlıq

- Test girişi bu gün bütün bölmələri açır (`src/config/testAccess.ts:4`, `TEST_OPEN_SECTIONS = [1..6]`). Ona görə Dərs 4-ü birbaşa açmaq olar.
- Amma Dərs 4 Dərs 1–3-ün ifadələrini təkrar edir (`d4_c02`). Yeni başlayan əvvəl Dərs 1–3-ü keçməlidir. Bu ayrıca vaxt aparır (ölçülməyib).
- Bölmə 6 tapşırıqları yemək sözləri istəyir. Sıfırdan başlayan öyrənən onları bilmir. Ona görə Bölmə 6 pilotunu yalnız Bölmə 6-ya çatmış və ya bu sözləri bilən 2–3 nəfər edir (təklif). Bu az məlumat verəcək, bunu hesabatda açıq yazırıq.
- Razılıq alınır: nə yazılır, nə qədər saxlanır, istədikdə silinir.
- Telefonun səsi açıqdır, qulaqlıq istəyə görə.

### 6.3 Tapşırıqlar

| # | Tapşırıq öyrənənə | Müddət |
|---|---|---|
| T1 | "Bu dərsi özün keç. Mən kömək etməyəcəyəm. Çətin olsa, ucadan de." (U1 D4) | ölçülür |
| T2 | Bölmə 6-nın 4 tapşırığı (yalnız uyğun öyrənənlər) | ölçülür |
| T3 | Ertəsi gün: gündəlik təkrarı aç | ölçülür |
| T4 | 7 gün sonra: təkrarı aç (istəyə görə) | ölçülür |
| T5 | 5 qısa sual (aşağıda) | ~3 dəq (təxmin) |

Müşahidəçi heç nə izah etmir. Öyrənən "nə edim?" soruşsa, cavab: "Ekranda nə görürsən?"

### 6.4 Nəyə baxılır (müşahidə vərəqi)

Hər tapşırıq üçün bir sətir:

| Sütun | Nə yazılır |
|---|---|
| Situasiyanı oxudumu? | bəli / göz gəzdirdi / yox |
| Nə edəcəyini anladımı? | dərhal / bir az sonra / anlamadı |
| İlk hərəkət | mikrofon / klaviatura / Kömək / ▶ / başqa |
| "Yoxlanmadı"nı necə başa düşdü | "səhv etdim" sandı / normal qəbul etdi / çaşdı |
| "Yazaraq cavab ver"i tapdımı | özü tapdı / tapmadı |
| Kömək | açmadı / 1 / 2 / 3 pillə |
| Rəngi necə oxudu | narıncını "səhv" sandımı? |
| Ekran | sürüşdürməyə çalışdımı? nəsə görünmədimi? |
| Vaxt | saniyə ilə |
| Söz-söz qeyd | öyrənənin öz sözləri |

### 6.5 Sonda 5 sual (Azərbaycanca)

1. Ən çətin hansı ekran idi?
2. "Yoxlanmadı" yazısı nə demək idi sənin üçün?
3. Danışmaq rahat idi, yoxsa yazmaq?
4. Haradasa nə edəcəyini bilmədinmi?
5. Sabah yenə açardınmı?

---

## 7. Metriklər (bal və XP-yə toxunmur)

Bu gün tətbiqdə analitika yoxdur: `src`-də "analytics", "telemetry", "posthog", "sentry", "amplitude" axtarışı heç bir izləmə kitabxanası tapmadı. Məlumat telefonun öz yaddaşındadır (`src/store/userStore.ts`, AsyncStorage).
Ona görə pilotda metriklər iki yerdən gəlir: müşahidə vərəqi və test telefonundakı tapşırıq qeydləri (`TaskRecord`, `src/utils/designLesson.ts:365`).

| Metrik | Nə sayılır | Mənbə |
|---|---|---|
| Tamamlama | Dərsi sona çatdıran öyrənən / başlayan öyrənən. Hər tapşırıqda dayanma yeri. | müşahidə + dərsin bitmə qeydi |
| Kömək istifadəsi | Hər tapşırıqda açılan ən yüksək pillə | `TaskRecord.help` (saxlanır, heç nə oxumur: `designLesson.ts:377–378`), `assisted` |
| Yazılı və danışıq payı | Danışıq tapşırıqlarında yazılı cavab / bütün cavablar | `TaskRecord.written` (`DesignLesson.tsx:957`) |
| Yoxlanmamış pay | "Yoxlanmadı" + "Keç" / danışıq cəhdləri | `TaskRecord.unverified` |
| Danışığın 3 rəqəmi | planlaşdırılan / cəhd edilən / yoxlanmış (kataloq §8) | xəritə + `TaskRecord` |
| Səhv növləri | `be`, `reply`, `situation`, `hearing`, `missing` və s. | `src/utils/errorKinds.ts` |
| Hərəkət səhvi (Soruş və et) | Neçə dəfə "Bir də dinlə" çıxdı | yeni, ayrıca analitika (brif S2 qaydası). Bu gün yazılmır. |
| Tapşırıq vaxtı | saniyə | müşahidə |
| Çaşqınlıq | "nə edim?" sayı, sürüşdürmə cəhdi | müşahidə |
| 1 / 7 / 30 gün yaddaş | Təkrarda müstəqil düz / (müstəqil + köməklə + səhv). Yoxlanmadı, texniki və keçilən çıxılır. | **Ayrıca hesabat**, `UZUNMUDDETLI_YADDAS.md` §8. Yeni yerli qeyd `@birtalk_retention_v1` hələ yoxdur (təklif). |

Dürüst qeydlər:
- 5–10 nəfərlə 7 və 30 günlük rəqəm çox az olacaq. Hesabat N < 10 olanda faiz yox, "hələ az məlumat (N)" yazır (`UZUNMUDDETLI_YADDAS.md:425`, hədd təxmindir).
- Proxy olmadan "yoxlanmış danışıq" ≈ 0 olacaq. Bu, öyrənənin zəifliyi deyil.
- Metriklər heç vaxt bal, ulduz və ya seriya kimi öyrənənə göstərilmir.
- Test telefonundan məlumatı necə götürəcəyimiz hələ həll olunmayıb (Açıq sual 4).

---

## 8. Go / no-go meyarları

### 8.1 Hər pilot və hər bölmə üçün ümumi şərtlər (hamısı "bəli" olmalıdır)

| # | Şərt |
|---|---|
| G1 | Hər yeni ekranın maketi təsdiqlənib. |
| G2 | `check-all` iki yığımda tam yaşıldır. Heç bir yoxlayıcı zəiflədilməyib (AGENTS qayda 10). |
| G3 | §5 siyahısında ✗ qalmayıb. Sahib öz telefonunda keçib. |
| G4 | 360×640-da heç bir ekranda sürüşmə yoxdur. |
| G5 | "Yoxlanmadı" heç bir halda qırmızı və ya səhv kimi görünmür, bal itirtmir. |
| G6 | Hər danışıq tapşırığı yazılı yolla tam bitirilə bilir. |
| G7 | Bal, XP, bonus, halqa, intervallar dəyişməyib (kod diff-i yoxlanıb). |
| G8 | Öyrənən testində "bloklayan" problem yoxdur: heç kim bir ekranda ilişib dərsi tərk etməyib (təklif). |
| G9 | Bölmənin yeni səsləri yazılıb və düz rolda səslənir. |
| G10 | Bayraqla geri qaytarma bir dəfə sınanıb (§9). |

### 8.2 Yumşaq siqnallar (təklif, rəqəmlər təxmindir)

Bunlar "dayan" demir, "düzəlt, sonra yenidən bax" deyir.
- Öyrənənlərin yarıdan çoxu eyni ekranda "nə edim?" soruşursa → situasiya və ya maket yenidən.
- Danışıq tapşırıqlarında yazılı pay çox yüksəkdirsə → səbəbi müşahidədən tapılır: mikrofon qorxusu, "Yoxlanmadı" çaşqınlığı, yoxsa proxy yoxluğu.
- Bir tapşırıqda Kömək 3-cü pilləsi çox açılırsa → tapşırıq bu dərs üçün ağırdır.
- Dərs 8 dəqiqədən uzun çəkirsə (brif hədəfi) → yük çoxdur.

### 8.3 Bölmə-bölmə

| Bölmə | Ümumi şərtlərdən əlavə |
|---|---|
| U1 (ilk) | Pilot 1 keçib. Dərs 1 qərarı verilib (kataloq sual 12). Qaralamanı düzəlt dərsdə yoxdur (sual 19). |
| U6 pilot | Bacarıq dəyişikliyi qəbul olunub: 3 tapşırıq oxudan danışıq / dinləmə / yazıya keçir. `u6d2_c07` məcburidən könüllüyə keçir (kataloq sual 18). `u6d4_c08`-də İpucu qərarı (sual 16). |
| U2 | "…" göstərən 9 köhnə sətir düzəlib (kataloq §1, bənd 7). Hərf və rəqəm hissələrində Dinlə və et payı yoxlanıb. |
| U3 | Mini dialoq bölmədə var. Qaralamanı düzəlt dərsdə ≤1 (sual 9). |
| U4 | Kanon ziddiyyətləri həll olunub və ya "kanon gözləyir" kimi qeyd olunub (sual 5). |
| U5 | Səhv səsli personaj sətirləri yeni səslə yazılıb (sual 14). Səs yükləmə qaydası (AGENTS qayda 16). |
| U6 (tam) | Tessa sətirləri friend səsində. U6-nın yeganə yeni səsi yazılıb: friend "Hi! Do you have my pen?" (`u6d1_c02`, `SES_VE_VIZUAL_EHTIYACLAR.csv`). `u6d8_c10` (Oxu və et → Son vəziyyət) yeni səs istəmir. |
| İmtahanlar | Ən sonda. İmtahan ≥60% yoxlanmış cavab istəyir (`DesignLesson.tsx:1552`, mexanika §1.6). Proxy olmadan danışıq ağır imtahan keçilməz ola bilər (sual 11). |

**Danışıq ağırlıqlı geniş yayılma** üçün əlavə şərt: proxy və dərs ekranının bulud tanımasına qoşulması (kataloq §10, "Şərt"). Bu olmadan pilot keçə bilər, amma "danışıq öyrədir" deyə bilmərik.

---

## 9. Geri qaytarma (bayraq ilə)

Plan (mexanika §3.0.3, `TEXNIKI_TETBIQ_PLANI.md` §3.5). Bu fayllar hələ yazılmayıb.

- `SCREENS_ON` — hansı bölmə açıqdır. Başlanğıcda boşdur.
- `SCREENS_OFF_IDS` — ayrıca bir tapşırığı köhnəyə qaytarmaq üçün.

Nə vaxt geri qaytarılır:
- telefonda öyrənənin dərsi bitirə bilmədiyi xəta;
- "Yoxlanmadı" səhv kimi yazılır və ya bal itirdir;
- sürüşmə və ya kəsilmiş düymə;
- yanlış səs, səhv kanon faktı.

Addımlar (`TEXNIKI_TETBIQ_PLANI.md` §3.5):
1. Bölməni bağla və ya ID-ni `SCREENS_OFF_IDS`-ə yaz.
2. `node scripts/build-task-words.cjs`.
3. `node scripts/build-audio-manifest.cjs`.
4. `node scripts/check-all.cjs` tam yaşıl.
5. Commit, push. Telefonda Expo Go-nu yenilə.

Öyrənənin məlumatı:
- ID eyni qaldığı üçün heç bir qeyd silinmir. Köhnə kart eyni açarla davam edir.
- Danışıq ekranına keçən tapşırıq təkrardan sadəcə gəlmir, silinmir (`TEXNIKI_TETBIQ_PLANI.md` §3.5 cədvəli).
- Yoxlanmayıb: ana səhifədəki "gözləyən təkrar" sayı yatmış elementləri sayırmı.

Diqqət: `package.json`-da `expo-updates` yoxdur. Bayraq dəyişikliyi telefona yalnız yeni JS ilə çatır. Pilot boyu köhnə səs faylları silinmir (`TEXNIKI_TETBIQ_PLANI.md`, §9).

---

## 10. Kim nə edir

| Rol | İş |
|---|---|
| Sahib | Maket təsdiqi. Açıq sualların cavabı. Telefonda §5 siyahısı. Öyrənən testinə adam tapmaq. Go / no-go qərarı. |
| Maket və yoxlama tərəfi | Maketlər. Kod tapşırığı faylları. Kod diff-inin yoxlanması. Müşahidə vərəqinin hazırlanması. |
| Kod tərəfi | Override infrastrukturu, ekran kodu, bayraq. Telefonda yoxlandı demir. |
| Müşahidəçi (sahib və ya bir köməkçi) | Öyrənən testində vərəqi doldurur, izah vermir. |

İş paketlərinin sırası: `TEXNIKI_TETBIQ_PLANI.md` §11 (İP-11 pilot 1, İP-12 pilot 2, İP-13 telefonda yoxlama).

---

## Açıq suallar

1. **Pilot sırası.** Əvvəl U1 Dərs 4, sonra Bölmə 6-nın 4 tapşırığı — razısınız? (`TEXNIKI_TETBIQ_PLANI.md`, Açıq sual 11.)
2. **Proxy.** Pilot proxysiz başlasın (hər danışıq "Yoxlanmadı"), yoxsa əvvəl proxy qurulsun? Mənim fikrim: proxysiz başlamaq olar, çünki ekranların özünü yoxlayır. Amma danışıq haqqında nəticə çıxarmaq olmaz.
3. **`u6d5_c08`-in rejimi.** Bağlanıb: xəritədə Dinlə və et → Hazırla (`L1.hazirla`).
4. **Məlumatı necə toplayırıq?** Tətbiqdə analitika yoxdur. Test telefonlarından qeydləri götürmək üçün kiçik "pilot hesabatı" ekranı (yalnız tərtibatçı rejimində) yazılsın, yoxsa yalnız müşahidə vərəqi kifayətdir?
5. **Bölmə 6 testi.** Bölmə 6-ya çatmış öyrənən tapmaq çətindir. Bu tapşırıqları yalnız 2–3 nəfərlə yoxlamaq kifayətdirmi?
6. **Bacarıq dəyişikliyi.** `u6d2_c07` (oxu → danışıq), `u6d5_c08` (oxu → dinləmə), `u6d6_c06` (oxu → yazı) — qəbul edirsiniz? `u6d2_c07` həm də məcburidən könüllüyə keçir (kataloq sual 18).
7. **Hərəkət səhvinin qeydi.** Soruş və et-də hərəkət səhvləri "ayrıca analitikada saxlanıla bilər" (brif). Bal və XP-yə toxunmayan yeni yerli qeyd olsunmu?
8. **Review səsi.** `u6d2_c07` review-undakı "Do you like sugar?" heç bir rolda yazılmayıb. Kömək nümunəsi üçün yeni səs yazılsın, yoxsa nümunə səssiz olsun?
9. **Yumşaq siqnalların hədləri** (§8.2) sizin üçün uyğundurmu? Rəqəmlər təxmindir.
10. **Yaddaş hesabatı** (1/7/30 gün) pilotla birlikdə yazılsın, yoxsa sonra (kataloq sual 13)?
11. **Mövcud situasiya pilotu.** `u6d4_c08`-in köhnə versiyası hələ telefonda yoxlanmayıb (`docs/YOXLAMA_VE_ISLER.md:18`). Əvvəl köhnəni yoxlayaq ki, yeni versiya ilə müqayisə olsun?
