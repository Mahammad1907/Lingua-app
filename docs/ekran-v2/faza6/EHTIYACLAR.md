# Faza 6 — Bölmə 4: şəkil və səs ehtiyacları (19 Dek 2026)

**Yeniləmə (19 Dek, sahib qərarları):** Q1 = A məhdud (qohum üzləri yalnız statik illüstrasiya; ailə faktları qorunur; yeni əsas personaj, ayrıca səs kimliyi, əlavə hekayə yoxdur) — portret siyahısı 21 → **19**-yə endirildi (§2.2a); Q2 = uzaqdan şəkil sistemi Bölmə 3–4-ə genişlənir, **toxunma/cavab üçün lazım olan şəkillər tətbiqdə, qalanı yüklənən** (§2.2, §2.5); Q3 = tam səs, amma mövcud səslərdən maksimum istifadə (§3.5: 52 → 48 sətir, ≈ 1,34 MB). Şəkil və səs hələ yazılmayıb.
**Vəziyyət:** hazırlıq sənədidir. Kod, data, şəkil və səs dəyişməyib. Məqsəd: Faza 6 kodlaşdırmasına başlamazdan əvvəl şəkillər və yazılar hazır olsun (quruluş və yoxlama üsulu `faza5/EHTIYACLAR.md` ilə eynidir; tapşırıq cədvəli yoxdur, yalnız şəkil, səs və bloklayan ziddiyyətlər).
**Əhatə:** Bölmə 4-ün **96** dərs tapşırığı (`u4d1_c03` … `u4d8_c14`, 16 dərs hissəsi; CSV-də sayıldı), 96 review + 30 yazılı əkiz, 25 pool + 5 əkiz. 14 imtahan tapşırığı (`u4x_*`) Faza 9-dadır, sayılmayıb; onların fotosu `u4x_c06` (MUVEQQETI §5 #5) orada qalır. Rejimlər (96): S1 23, L1 23, W1 23, R1 20, S2 5, S3 2 (plana uyğundur). Bölmə 4-də **heç bir override yoxdur** (`screensPilot.ts`-də `u4*` yoxdur; `SCREENS_ON` = {1, 6}).
**Mənbələr:** `BUTUN_640_TAPSIRIQ_XERITESI.csv` (Bölmə 4, 96 sətir), `POOL_VE_REVIEW_XERITESI.csv`, `SES_VE_VIZUAL_EHTIYACLAR.csv`, `src/data/unit4/*.ts` (köhnə kartlar, W1 `photo:` sahələri), `vizual/MUVEQQETI_VIZUALLAR_18DEK.md` §5, `PERSONAJ_YADDASI_VE_SENARILER.md` §3.1, `BIRTALK.md` §2 (15–16a), `scripts/check-character-facts.cjs`, `faza5/EHTIYACLAR.md`, mövcud şəkil və səs faylları.
**Yoxlama üsulu:** CSV-nin hər səs sətri (“Mövcud səs”, “[eşidir]”, “Lazım olan yeni səs”, review “Səs:”, pool “Qəbul / eşidilən”) çıxarılıb və `src/data/audioFiles.ts` (yəni **tətbiqdəki** `assets/audio/*.m4a`) ilə `audioKey` mətni + **səs** üzrə tutuşdurulub. `remoteAudioFiles.ts`-də olan (Bölmə 5–6-da yüklənən) fayl sayılmayıb. 179 fərqli (səs, mətn) var; 14-ü səs deyil (R1.hara sıra rəqəmləri 1–4 və yalnız emoji) → **165** real sətir. Şəkillər: baxılanlar `p3_living_room`, `scene_party_door`, `scene_cafe_three_phone`, `party_photo`, `hereket/17-Grandmother`, `hereket/18-Grandfather-boy`; qalanlarına fayl adı, ölçü və CSV təsviri ilə qərar verilib. Telefonda heç nə yoxlanmayıb. KB təxminləri Faza 5-dəki ölçülmüş uzunluq cədvəlindən və ölçülmüş oxşar fayllardandır.

## 0. Xülasə

| | Say |
|---|---|
| Tapşırıq | 96 (+ review + 30 pool) |
| Şəkil və ya səhnəyə bağlı tapşırıq (CSV açar sözləri ilə, təxmini) | ≈ 83 / 96 (70-i foto/albom/PhotoCard) |
| **Yeni şəkil sorğusu** | **14** fayl (§2.2): 7 səhnə, 3 qohum vərəqi (**19** portret), 2 fon, 1 əşya vərəqi, 1 albom səhifəsi ≈ **1,0–1,5 MB** (təxmin) |
| Mövcud PNG/kəsik, kitabxanaya qoşulmalı (yeni sorğu deyil) | 3 fon + 3 qohum kəsiyi (+ Tessa/İlora/Lamir üzləri) ≈ 0,3–0,45 MB (§2.1) |
| **Şəkil həcmi (Bölmə 4, təxmin)** | tətbiqdə (toxunma/cavab) ≈ **1,06 MB** · yüklənən ≈ **0,67 MB** (§2.2) |
| W1 şəkilləri (Bölmə 4, `photo:` sahəsi) | **12** (+ 3 başqa fazada: `u4x_c06` Faza 9, `u5d1_c08` ×2 Faza 7) |
| **Səs: real sətir 165** | tətbiqdə var **98** · cins keçidi **13** (0 KB) · Tessa səsində var, adsız səs yox **30** · **tamamilə yeni 24** (≈ 0,67 MB) |
| Yeni səs (sahib: tam, mövcud səslərdən maksimum) | **48** sətir ≈ **1,34 MB** (CSV-yə görə 52 / 1,47 MB; 4 sətir mövcud faylla örtülür, §3.5) |
| Tətbiqdəki səs (ölçüldü) | **56 091 358 bayt (56,1 MB)**, 2379 fayl; yeni səslə ≈ 57,4 MB |
| Real bloklar | şəkil ≈ 83 tapşırıq (§1.1); səs ≈ 45 tapşırıq (§3); 3 sahib qərarı (§4) |

Bölmə 4 səsi **tətbiqin içindədir** (AGENTS 16, Bölmə 1–4). `check-remote-images` yalnız `units ≥ 5` qəbul edir; deməli Bölmə 4 şəkilləri sahib qaydanı dəyişməyincə **hamısı tətbiqdədir** (W1 U1–U4 qərarı və hotspot mexanikası ilə də uyğundur). **Yeniləmə (19 Dek 2026, sahib qərarı 5):** `check-remote-images` indi Bölmə 3–4 dekor fonlarını qəbul edir; Bölmə 4 limiti hələ 0-dır (F11–F13 gəlsə ölçülüb yazılır), `docs/ekran-v2/UZAQ_SEKILLER_BOLME_3_4.md`.

## 1. Bloklar və ziddiyyətlər

### 1.1 Şəkil bloku (şəkil gələnə qədər tapşırıq `SCREENS_WAITING`-də)

| Şəkil | Tapşırıqlar (`u4…` önünsüz) |
|---|---|
| F01 `door_guests_3` | `d1_c03` |
| F02 `door_cake_guest` | `d1_c17` |
| F03 `door_ilora_friends` | `d1_c14` |
| F04 `door_tessa_arrives` | `d1_c13` |
| F05 `dinner_family_table` | `d3_c03`, `d3_c09`, `d3_c16`, `d3_drag` |
| F06 `birthday_cake_group` | `d6_c03` |
| F07 `park_photos_4` | `d1_c16` |
| F14 `album_page_blank` (+ qohum portretləri F08–F10 + baba/nənə) | `d2a_c03, c07, c09, c13, c15` · `d2b_c11, c14, drag` · `d4_c03, c11, c14, c16` · `d5_c03, c05, c11` · `d6_c05` · `d7_c03, c05` · `d8_c03, c06` |
| F08–F10 portretlər (foto və telefon şəkilləri) | 70 tapşırıq (§2.3-dəki 12 W1 foto, S1 “telefondakı şəkil”, R1/L1 albom) |
| F11 `bg_clinic_corridor` | `d7_c07`, `d7_c09`, `d7_c11`, `d8_c13`, `d8_c14` |
| F12 `bg_construction_site` | `d7_c13, c14`, `d7_c09` |
| F13 `job_items_4` | `d7_c09`, `d7_profile`, `d8_c03` |

**Şəkilsiz işləyənlər (UI + mövcud şəkil):** ≈ 13 tapşırıq (`d1_c07`, `d1_c15`, `d5_c07`, `d5_c09`, `d5_c10`, `d5_c12`, `d5_c13`, `d5_c16`, `d6_c12`, `d6_c13`, `d7_profile`, `d8_c09`, `d8_c11`; ad kartları, çat, forma, qaralama). Fit 5 ölçüdə sonra çəkilir.
**Səs bloku:** §3. Şəkillə səs bir-birini gözləmir: kod və qəbul şərtləri ayrı gedir.

### 1.2 Qayda ziddiyyətləri (düzəliş məlum, sahibə sual yoxdur)

- **Tessa Bölmə 4-də ola bilər.** Kanon: `BIRTALK.md` §2 (15) “xarici dost `{F}` … Bölmə 4-dən”; `check-character-facts.cjs` “Tessa yalnız Bölmə 4-dən”. Bölmə 1–3-də Tessa yoxdur (Faza 5 doc ilə uyğundur). Tessanın səsi (`friend`) tətbiqdə 115 fayldır; Tessanın ailə kanonu `PERSONAJ_YADDASI` K1–K6 təkliflərindədir (qardaş Elvin + həyat yoldaşı Lala, oğul Leo, ata 55, ana müəllim); yalnız K3 (Lina) sahib qərarı ilə təsdiqlənib, qalanı tapşırıq mətnlərinin işlətdiyi faktdır. `check-character-facts`: Tessa “qardaşım/bacım/oğlum/qızım yoxdur” deyə bilməz.
- **CSV-nin “[fayl var]” iddiası 67 sətirdə o səsdə yanlışdır** (13 + 30 + 24). Faza 5-dəki kimi: mətn başqa səsdə var (çox vaxt `friend` = Tessa), CSV-nin yazdığı səsdə yox. Bu, köhnə kartın Tessa sətrinin V2-də adsız qonağa keçirilməsindən gəlir (`PERSONAJ_YADDASI` §3.5).
- **Tessa danışan olduqda səs `friend`dir (fayl var).** Situasiya mətnində Tessa özü yazan/soruşan: `d2b_c16` “Hi! This is my son.”, `d3_c13` “Is she your sister?”, `d6_c13` “Who's she? How old is she?”, `d8_c09` “Do you have a son?” (+ ehtimalla `d7_c05`). Bunlar yeni səs istəmir, yalnız `speaker`/`from` düzgün yazılır. Qalan sətirlərin danışanı adsız qonaq/qonşu/yeni tanışdır → §3.3.
- **Adsız kişi üzü yoxdur** (Faza 5 §1.2 ilə eyni): mövcud kişi üzləri Lamir, Ali (`strangerM2`, əvvəlki dərslərdən **tanış**) və kafe işçisi (`strangerM`, yalnız kafe rolunda). 13 `strangerM` sətrinin hamısının mətni `strangerF`-də var (§3.4) → danışan qadın olur (eynəkli qadın / Nora, `strangerF`), yeni səs 0. **Ali heç bir Faza 6 tapşırığında “tanımadığın kişi”, müəllim və ya başqa yad rol deyil və onun səsi (`strangerM2`) bu fazada işlənmir** (sahib qərarı 19 Dek). Epizodik kişi/qadın rolları (yad, müəllim, tələbə) **adsız statik portretlərdir** (F10 #5, #7, #8): adı yoxdur, öz səs kimliyi yoxdur, yalnız fotoda/səhnədə görünür, danışmır; onların sətirləri varsa mövcud ümumi `strangerF` səsi ilə, danışan qadın olaraq verilir (heç vaxt `strangerM2`, heç vaxt adlı personajın səsi).
- **Adsız qonaqların adları** (Aysel, Anna, Emma, Nigar, Rauf): mövcud üzlərə (eynəkli qadın, Nora) və ya adsız portretlərə (F10) **yazı** ilə verilir; sahibin tapşırığı (W1.ilk, W1.iki-də eynəkli qadın həmin tanışdır) bu precedentdir. Şəkildə ad yoxdur. “Bir ad — bir insan” qaydası **adlı** personajlara aiddir (İlora, Lamir, Tessa, Nora); bu adlar kod mərhələsində hər tapşırığa bir tanış kimi bağlanır.
- **Tural (MUVEQQETI §5 #4 “yeni personaj”) çıxır.** AGENTS 26: yeni personaj yoxdur. `u4d3_c05@review` fotosu: **Lamir + adsız dost** (F10 #7; Ali deyil: Ali tanışdır və adsız dost kimi göstərilmir; ad “Tural”-sız: `shows: '{B} və dostu'`). Mövcud kodda `{B} və dostu Tural` mətni düzəldilir.
- **Foto #6 “tanımadığın kişi”:** adsız portret F10 #7 (yüngül saqqal MUVEQQETI-ə uyğun); Ali deyil.
- **Öyrənənin üzü yoxdur.** `d8_c04` “sən və qardaşın”, `d4_c12` “ata, ana, baba, sən” foto tapşırıqlarında öyrənən çəkilmir (boz siluet qadağandır, AGENTS 25): şəkildə yalnız qohumlar var; situasiya mətni “sən çəkmisən”-ə uyğunlaşır.
- **`d3_c05` “Elvin” → “Murad”.** Köhnə kodda (`lesson3.ts:64`) “qardaşın (Elvin)” yazılıb; K2 qərarı: öyrənənin qardaşı Murad, Elvin yalnız Tessanın qardaşıdır.
- **Lala → Lina.** CSV `d8_c07`-də öyrənənin bacısı “Lala” yazır; sahib qərarı (15 Dek, ACIQ KAN-12): **Lina**. Elvinin həyat yoldaşı Lala qalır (bir ad — bir insan). Öyrənənin bacısının adı yalnız ad kartında yazılır (səs yoxdur); Review-da bu sətri İlora demir (İloranın bacısı təsdiqlənmiş fakt deyil): onu `u4d8_c07`-dəki “Yeni tanış qadın” deyir — Sabina artıq onun bacısıdır (mövcud kart, strangerF).
- **Məzmun uyğunsuzluqları (kod mərhələsində düzəlir, sual yoxdur):** `d8_c05` situasiyası “qardaşın şəkli”, səs sətri isə “This is my sister. Her name is A-N-N-A.” (qardaş ↔ bacı); `d6_c10` bacı 16 yaş, `d8_c14` bacı ağ xalatda həkim (bir tapşırıqda yaş, digərində peşə: bacı portreti iki variantda hazırlanır, F08 #3/#4); öyrənənin ailə faktları tapşırıq daxili hesab olunur, kanona yazılmır (`PERSONAJ_YADDASI` §3.3 qaydası).
- **Bayraq** (`d7_c03` “Türkiyə bayrağı” və b.): mövcud SVG bayraq nişanı (`FlagBadge` ortaq komponent), şəkildə bayraq çəkilmir (AGENTS 24: nişan interfeysdir). Şəhər fonları üçün Faza 5-in `city_postcards_5` (Z04) və `bg_club_wall_map` (Z03) faylları işlənir: onlar gəlməsə `d2b_c03`, `d7_c03` gözləyir (asılılıq).
- **Tessanın masa pozası (S2) bu fazada lazım deyil:** 5 S2 tapşırığında (`d1_c09`, `d4_c11`, `d5_c09`, `d6_c09`, `d6_c15`) tərəf adsız qadın və ya İlora; onların masa pozaları (`l1/table_ilora`, `table_glasses`, `table_bun`) tətbiqdədir. `table_tessa` yalnız U6 yüklənəndir.

## 2. Şəkil

### 2.1 Mövcud şəkillər nəyi örtür (yeni sorğu yox)

| Ehtiyac | Mövcud fayl | Vəziyyət | Tapşırıqlar |
|---|---|---|---|
| Telefon çərçivəsi, albom baxışı | `assets/art/props/phone_frame_top/mid/bot.webp`, `corkboard`, `sign_board_blank` | ✅ kitabxanada | `d2a_c03, c07, c12`, `d4_c16`, `d5_c15` |
| Qonaq siyahısı, forma | `assets/art/props/form_sheet_blank.webp` | ✅ | `d1_c05`, `d6_c12`, L1.qeyd (`d2a_c15`, `d2b_c05`, `d6_c07`, `d8_c05`, `d8_c10`) |
| Ad nişanı, ad kartı | `assets/art/props/name_tag_blank.webp` | ✅ | `d1_c09`, `d3_c05`, `d8_c07`, `d8_c13` |
| Ad günü tortu (rəqəmi kod qoyur) | `assets/art/props/cake_birthday_blank.webp` | ✅ | `d6_c07, c09, c16, c17`, `d8_c08`, `d8_c12` |
| Ad günü otağı, qonaqlıq | `assets/screens/r1/bg_party_room.webp`, `assets/art/scenes/party_photo.webp` (İlora, Lamir, Ali), `scene_party_door.webp` | ✅ | `d1_c15`, `d6_c03` (F06-dan əlavə) |
| Kafe (review variantları) | `assets/art/places/bg_cafe_4tables.webp`, `scene_cafe_three_phone.webp` (İlora, eynəkli qadın, Lamir) | ✅ (uyğunluq kod mərhələsində yoxlanır) | `d1_c03@review`, `d2a_c03@review` |
| Küçə, park fonu (foto arxa planı) | `assets/art/places/bg_street_ask.webp`, `bg_bus_stop.webp` | ✅ | foto #2, #4, #6 |
| Kurs otağı | `assets/screens/l1/bg_course_lounge.webp`, `bg_office.webp` | ✅ | `d1_c09@review`, `d7_c13` |
| Portretlər (avatar, PersonDot) | `assets/screens/r1/{glasses,bun,curly}_neutral.webp`, `assets/characters/{girl,boy,friend}.webp`, `assets/characters/talk/{ilora,lamir,tessa}/*` | ✅ | R1.kime, L1.kime, çat avatarları |
| Masa pozaları (S2/S1) | `assets/screens/l1/table_{ilora,lamir,glasses,bun,cafeman}*.webp` | ✅ | S2 5 tapşırıq |
| Videozəng (3 pəncərə) | portretlər + `CallPanel` (UI) | ✅ yeni şəkil yox | `d4_c09`, `d5_c05`, `d8_c04`, `d8_c14`, `d7_profile` |
| Qonaq otağı (ev, albom baxışı) | `docs/ekran-v2/vizual/chatgpt/sehne/p3_living_room.png` (1024×1536, adamsız) | **PNG var, kitabxanada yoxdur** → `bg_living_room.webp` ≈ 60–80 KB | `d2a_c07`, `d4_c03, c11`, foto #1, #3 |
| Sinif | `…/sehne/p3_classroom.png` | PNG var → `bg_classroom.webp` ≈ 60–80 KB | `d7_c03, c05, c14, c15`, foto #12 |
| Kurs dəhlizi | `…/yeni/bg_course_hallway.png` (1,76 MB mənbə) | PNG var → `bg_course_hallway.webp` ≈ 60–80 KB | `d1_c09` |
| Nənə (4 poza), baba + oğlan | `…/hereket/17-Grandmother.png`, `18-Grandfather-boy.png` | HD qaralama, arxa fon təmiz deyil (rəngli ləkələr) → `rembg` ilə kəsilib 3 portret ≈ 20–30 KB hər biri | foto #7, #9, #10; `d2b_c05, c15`, `d6_c11`, `d8_c06, c10` |
| Tessa, İlora, Lamir sinəüstü | `docs/ekran-v2/vizual/cut/{tessa,ilora,lamir}_*.webp` | kəsik var, kitabxanada yoxdur; istifadədən əvvəl sahib təsdiqi (Faza 5 ilə eyni qayda) | foto #2–#6; `d1_c13`, `d6_c03` |
| Xəritə (4 şəhər nişanı), şəhər kartları | Faza 5 Z03 `bg_club_wall_map`, Z04 `city_postcards_5`, Faza 4 `postcard_blank` | **asılılıq** (Faza 5 gəlməlidir) | `d2b_c03`, `d7_c03` |
| UI (şəkil yox) | “give” lövhəsi, gizli kart skeleti, ✓/✗ kartları, tort/yaş ikonları (rəqəm kodla), üzük/ailə ağacı ikonu, qaralama sahəsi, növbə göstəricisi, balonlar | kodda | ≈ 30 tapşırıq |

### 2.2 Yeni şəkil sorğusu (14 fayl)

**Necə:** hər ChatGPT söhbətinin 1-ci mesajı `vizual/SEKIL_SORGUSU_FAZA0.md`-dəki “Ümumi başlanğıc”dır (3 kanon vərəqi ilə), sonra aşağıdakı prompt və istinadlar. Hazır PNG `docs/ekran-v2/vizual/chatgpt/yeni/` qovluğuna cədvəldəki adla düşür; Claude WebP-ə çevirib `assets/art/...`-ə qoyur. Şəffaf fon gəlməsə: “plain flat light-grey background #E6E6E6” istə.
**Hədəf:** hamısı `assets/art/` (tətbiqdə; Bölmə 4). KB **təxmindir**, ölçülmüş oxşar fayllardan: adamlı səhnələr 79–97 KB (`scene_party_door` 79, `scene_cafe_three_phone` 80, `comic_course_4` 81, `scene_cafe_spill` 97), fonlar 43–120 KB (`bg_party_room` 43, `bg_bus_stop` 120), sinəüstü kəsiklər 24–28 KB (`r1/*_neutral`), kağız əşyaları 29–63 KB (`form_sheet_blank`, `corkboard`). Real rəqəm çevirmədən sonra.

#### 2.2a Portret inventarı (21 → 19) — yalnız həqiqətən lazım olanlar
Prinsip (sahib): əvvəl mövcud üzlər, arxa/əl kadrları və adamsız kompozisiyalar; yeni illüstrasiya yalnız tapşırıq **qohumun üzünü** göstərdikdə. Hamısı sinəüstü, adsız, yazısız, kanon vərəqləri ilə eyni üslubda, dilsiz (EN/DE/RU və gələcək kurslar üçün ortaq kitabxana).

**Mövcud üzlərlə örtülənlər (yeni portret yox):** İlora, Lamir, Tessa (`cut/` kəsikləri), eynəkli qadın, Nora (`r1/{glasses,bun}_neutral`), nənə və baba+oğlan (`hereket/17,18`, kəsilir). **Ali heç bir yad/epizodik rolda yoxdur** (sahib qərarı); kişi müəllim, “tanımadığın kişi”, tələbə rolları adsız portretlərdir (F10 #5, #7, #8).

| Portret | Fayl.# | Tapşırıqlar (CSV mətnindən; kodda dəqiqləşir) | Qərar |
|---|---|---|---|
| Ata (ağ xalat, stetoskop) | F08 #1 | `d2a_c07`, `d4_c12`, `d7_c07`, `d7_c11`, `d8_c03`, `d8_c12`, `d8_c13` | **lazım** |
| Ana (dəbilqə) | F08 #2 | `d7_c09`, `d7_c13`, `d7_c14` | lazım (iş fotosu) |
| Ana (sadə) | F08 #3 | `d2a_c14`, `d4_c12`, `d4_c15`, `d4_c16`, `d8_c03`, `d8_c08` | lazım |
| Bacı Lina (sadə) | F08 #4 | `d2a_c12`, `d2a_c15`, `d4_c16`, `d5_c15`, `d6_c10`, `d8_c07` | lazım |
| Bacı Lina (ağ xalat) | F08 #5 | `d8_c14` | lazım (tək tapşırıq, amma yaş/peşə fərqli) |
| Qardaş Murad (yeni peşə/status yoxdur) | F08 #6 | `d3_c05`, `d3_c15`, `d5_c14`, `d5_c15`, `d8_c04` | lazım |
| Tessanın qardaşı Elvin | F09 #1 | `d3_c14`, `d3_drag`, `d6_c05` | lazım |
| Elvinin həyat yoldaşı Lala | F09 #2 | `d3_c14`, `d3_drag` | lazım |
| Tessanın oğlu Leo | F09 #3 | `d2b_c11`, `d5_c03`, `d5_c12`, `d6_c05` | lazım |
| Tessanın qızı | F09 #4 | `d4_c16`, `d6_c05` | lazım |
| Tessanın atası | F09 #5 | `d4_c05`, `d6_profile` | lazım |
| Qonşu qadın Nigar | F10 #1 | `d3_c09`, `d3_c16`, `d3_drag@review` | lazım |
| Nigarın əri Rauf | F10 #2 | `d3_c16`, `d3_drag@review` | lazım |
| Qonşunun oğlu | F10 #3 | `d6_c11@review`, `d6_c15` | lazım |
| Rəfiqənin qardaşı | F10 #4 | `d3_c07`, `d6_c17`, `d8_c05` | lazım |
| Adsız qadın (müəllim/yad qadın rolu) | F10 #5 | `d4_c17` (foto #5), `d7_c03`, `d7_c07@review`, `d7_c15` | lazım |
| Adsız kişi (yad / dost / sinifdə kişi; saqqallı) | F10 #7 | `d3_c05@review`, `d4_c17@review`, `d7_c14` | lazım |
| Adsız tələbə oğlan (kitabla) | F10 #8 | `d8_c06` | lazım |
| Kiçik qız | F10 #6 | `d2b_c11`, `d2b_c15`, `d2b_drag`, `d4_c05@review`, `d4_c16`, `d6_c11`, `d8_c06` | lazım |

**Atılan / birləşdirilən portretlər:** öyrənənin qızı → kiçik qız (F10 #6); Tessanın əri → `d6_c05`-də Elvin (ailə üzvü sayı və Tessanın kanon faktları dəyişmir; kodda mətn “qardaşı”); (kişi müəllim və kitablı tələbə oğlan atılmır: Ali müəllim olmur, Murad yeni peşə/status almır → ikisi adsız portret F10 #7 və #8-dir.) Tessanın anası (`d7_profile`) atılır: kart yalnız ikon/yazıdır, şəkil istəmir. Dinc foto mənası olmayan hallarda (məs. `d7_profile`) portret yox, ikon.

#### 2.2b Sorğu cədvəli və saxlama (Q2 qaydası: toxunma/cavab üçün lazım → tətbiqdə; qalan → yüklənən)

| # | Fayl | Ölçü | Fon | KB (təxmini) | Saxlama | Niyə |
|---|---|---|---|---|---|---|
| F01 | `door_guests_3.png` | 1024×1536 | fon | 75–100 | **tətbiqdə** | L1.tap hotspotu (`d1_c03`) |
| F02 | `door_cake_guest.png` | 1024×1536 | fon | 75–100 | **tətbiqdə** | L1.tap (`d1_c17`) |
| F03 | `door_ilora_friends.png` | 1024×1536 | fon | 75–100 | **tətbiqdə** | R1.kime — kartı adama vermək (`d1_c14`) |
| F04 | `door_tessa_arrives.png` | 1024×1536 | fon | 70–95 | yüklənən | S1.basla — yalnız fon (`d1_c13`) |
| F05 | `dinner_family_table.png` | 1024×1536 | fon | 80–105 | **tətbiqdə** | L1.kime/sürüklə, S1 (`d3_c03, c09, c16, drag`) |
| F06 | `birthday_cake_group.png` | 1024×1536 | fon | 75–100 | **tətbiqdə** | R1.kime — balon kartları (`d6_c03`) |
| F07 | `park_photos_4.png` | 2048×1024 (4 fayla kəsilir) | fon | 100–150 | **tətbiqdə** | R1.hara — şəkil seçmək (`d1_c16`) |
| F08 | `rel_learner_family.png` | 2048×1024, 6 sinəüstü | şəffaf | 24–30 hər biri | #1, #3, #4, #6 **tətbiqdə**; #2, #5 yüklənən | #1/#3/#4/#6 toxunma hədəfidir; #2 (`d7_c13/c14`), #5 (`d8_c14`) yalnız göstərilir |
| F09 | `rel_tessa_family.png` | 2048×1024, 5 sinəüstü | şəffaf | 24–30 hər biri | **hamısı tətbiqdə** | `d3_c14`, `d6_c05`, `d6_profile` toxunma/vermə |
| F10 | `rel_friends_neighbours.png` | 2048×1024, 8 sinəüstü (dolu) | şəffaf | 24–30 hər biri | #1, #2, #5, #6, #8 **tətbiqdə**; #3, #4, #7 yüklənən | #3 (`d6_c11@r`, `d6_c15`), #4 (`d3_c07`, `d6_c17`, `d8_c05`), #7 (foto #2, #6, `d7_c14`) yalnız göstərilir; #8 `d8_c06` toxunma |
| F11 | `bg_clinic_corridor.png` | 1024×1536 | fon | 60–90 | yüklənən | foto fonu, S1 fonu |
| F12 | `bg_construction_site.png` | 1024×1536 | fon | 60–90 | yüklənən | foto fonu |
| F13 | `job_items_4.png` | 1024×512 (4 kəsik) | şəffaf | 25–45 | **tətbiqdə** | R1.son/L1.tap ikon toxunuşu (`d7_c09`, `d8_c03`) |
| F14 | `album_page_blank.png` | 1024×1536 | fon | 40–70 | **tətbiqdə** | albom yeri/hotspot (≈ 20 tapşırıq) |

Çevrilən mövcud mənbələr: `bg_living_room` (≈ 70 KB, fon) · `bg_classroom` (≈ 70, fon) · `bg_course_hallway` (≈ 70, fon) · boy kəsiyi (≈ 25) · Tessa/İlora/Lamir sinəüstü kəsikləri (foto üçün, ≈ 3 × 25) → **yüklənən**; nənə və baba kəsikləri (≈ 2 × 25, albom toxunması `d8_c06`) → **tətbiqdə**. KB: ölçülmüş oxşar fayllar (adamlı səhnə 79–97, fon 43–120, sinəüstü 24–28, kağız 29–63); real rəqəm çevirmədən sonra.

**Bölmə 4 üçün bayt cəmi (orta dəyərlə, təxmin):**

| | Tətbiqdə | Yüklənən |
|---|---|---|
| Səhnələr F01–F07 | F01 87 + F02 87 + F03 87 + F05 92 + F06 87 + F07 125 = **565 KB** | F04 82 KB |
| Portretlər (19) | 14 × 25 = **350 KB** (F08: 4, F09: 5, F10: 5) | 5 × 25 = **125 KB** |
| F11–F14 | F13 35 + F14 55 = **90 KB** | F11 75 + F12 75 = **150 KB** |
| Çevrilənlər | nənə, baba **50 KB** | 3 fon 210 + boy 25 + 3 sinəüstü 75 = **310 KB** |
| **Cəmi** | **≈ 1,06 MB** | **≈ 0,67 MB** |

Müqayisə: Faza 4 artımı 404 282 bayt. Tətbiqdəki artım **≈ 1,06 MB** (əvvəlki variantın 1,4–2,1 MB-ı idi). Yüklənənlərin 0,67 MB-ı indiki `check-remote-images` büdcəsindən (300 KB, `units ≥ 5`) böyükdür: Bölmə 3–4 üçün limit və qayda başqa agentin genişləndirməsində bölmə üzrə ölçülüb sənədləşdirilməlidir; ona verilən rəqəm: **Bölmə 4 yüklənən ≈ 0,67 MB, tətbiqdə ≈ 1,06 MB.** Qayda: yüklənən şəkil heç vaxt tapşırığı bloklamır və XP bahasına olmur; internet yoxdursa şəkilsiz düzülüş (AGENTS 25).
Asılılıq: Faza 5 Z03/Z04 (`d2b_c03`, `d7_c03`) — onların bölməsi Faza 5-in hesabındadır.

**Sıra:** əvvəl F08–F10 (qohum və adsız portretlər), sonra F01–F03, F07 (F10-un nəticəsi adsız kişi/qadın üçün istinad kimi əlavə olunur ki, eyni üz saxlansın). Ali (qıvrımsaç) heç bir Faza 6 şəklində yad/epizodik rolda çəkilmir.

#### Promptlar (səhnələr)

**F01 → `door_guests_3.png`** — 1024×1536, fon
İstinad: `docs/2d/*.png` kanon vərəqləri; `assets/screens/r1/glasses_neutral.webp` (eynəkli qadın), `bun_neutral.webp` (Nora), **F10 vərəqi (adsız kişi #7)**; `assets/art/scenes/scene_party_door.webp` (işıq, üslub). `curly_neutral` (Ali) istinad deyil.
```
Prompt F01. Scene, portrait. An apartment front door seen from the host's side, warm hallway: three guests stand on the doormat in front of the open door — in front the woman with round glasses exactly as in the reference (dark bob with a grey streak, round glasses, mustard cardigan over a white top, gold earrings and pendant) smiling and greeting; beside and slightly behind her the woman with the low bun exactly as in the reference (dark hair swept into a low bun, gold earrings, teal blouse with a belt), her hand resting on the glasses woman's shoulder; at the right edge, a little apart, an unnamed man about 35 (short dark hair, short light beard, navy jacket; NOT any canon character, no curls) talking on his phone. Each person clearly separate, full figure, feet on the mat, five fingers on every hand, nothing floating or cut. Wall lamp, coat hooks, shoe rack. Cast: only the attached references; the unnamed man must not resemble Lamir or the curly-haired canon man. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F02 → `door_cake_guest.png`** — 1024×1536, fon
İstinad: `glasses_neutral.webp`, F10 vərəqi (#5 adsız qadın, #7 adsız kişi); `scene_party_door.webp`.
```
Prompt F02. Scene, portrait. The entrance of a house in the evening, door wide open with warm light inside: the woman with round glasses exactly as in the reference (dark bob with a grey streak, round glasses, mustard cardigan over a white top, gold earrings and pendant) steps in carrying a plain round cake in a ribbon-tied box (nothing written); on the path outside an unnamed woman about 35 (short curly brown hair, blue blouse, no glasses, no bun; NOT the glasses woman or the bun woman) walks past without entering; an unnamed man about 35 (short dark hair, short light beard, navy jacket; NOT any canon character, no curls), wearing a coat, is leaving through the door. Three clearly separate figures, hands natural, nothing floating. Cast: only the attached references; the two unnamed adults are ordinary people, not canon characters. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F03 → `door_ilora_friends.png`** — 1024×1536, fon
İstinad: `docs/2d/ilora.png`, `docs/2d/lamir.png`, F10 vərəqi (#7 adsız kişi), `scene_party_door.webp`.
```
Prompt F03. Scene, portrait. A flat door seen from the corridor: Ilora (canon) stands inside the open doorway, welcoming with one hand raised; Lamir (canon) and an unnamed man about 35 (short dark hair, short light beard, navy jacket; NOT any canon character, no curls) stand together on the doorstep outside, smiling (Lamir's friend, unnamed). Warm hallway light, doormat, shoe rack. Exact canon faces, hair and clothes for Ilora and Lamir. Cast: only the attached references. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F04 → `door_tessa_arrives.png`** — 1024×1536, fon
İstinad: `docs/2d/tessa.png`, `docs/ekran-v2/vizual/chatgpt/hd2/09-Tessa-neutral.png`, `scene_party_door.webp`.
```
Prompt F04. Scene, portrait. A hallway seen from the host's side (the host is not shown): Tessa (canon) has just arrived, a small shoulder bag, smiling and holding out a small paper bag with both hands (nothing written), standing on the doormat in the open doorway. Coat hooks, shoe rack. Young ADULT proportions, exact canon face, curly hair and clip. Cast: ONLY the attached canon sheets / portrait references; draw no other recognisable character. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F05 → `dinner_family_table.png`** — 1024×1536, fon
İstinad: `docs/2d/tessa.png`, `assets/art/places/bg_cafe_4tables.webp` (işıq), `docs/ekran-v2/vizual/chatgpt/sehne/p3_living_room.png` (ev hissi), `assets/art/props/table_front_wood.webp`.
```
Prompt F05. Scene, portrait. A family dinner at a long wooden table in a warm home, seen from the learner's side: Tessa (canon) on the left, beside her a young woman (about 22, long brown hair); opposite them a young couple sitting close, the young man (about 32, short black hair) holding the hand of the young woman (about 28, long wavy hair) — same looks as sheet F09 #1 and #2; an older man (about 55, grey at the temples, same look as F09 #5) at the far end. One empty chair in the foreground (the learner's seat). Plates, bread, tea glasses, a phone lying face-up on the table with a plain blank dark screen. Everyone's hands visible on or above the table with five fingers, seated naturally, no one floating. The four non-Tessa adults are ordinary family members who appear only in this picture: calm friendly faces, distinct from each other.  Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F06 → `birthday_cake_group.png`** — 1024×1536, fon
İstinad: `assets/art/scenes/party_photo.webp` (yalnız otaq; qıvrımsaç kişini köçürmə), `docs/2d/ilora.png`, `docs/2d/lamir.png`, `docs/ekran-v2/vizual/chatgpt/hereket/18-Grandfather-boy.png` (baba), `glasses_neutral.webp`.
```
Prompt F06. Scene, portrait. A birthday in the living room of the party reference: Lamir (canon) carries a round cake with many small lit candles (too many to count), Ilora (canon) claps beside him, an elderly grandfather (reference: grey hair, moustache, green sweater vest — same face) sits in the armchair smiling, the woman with round glasses (reference) stands as a guest. Balloons, string lights. Cast: ONLY the attached canon sheets / portrait references; draw no other recognisable character. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F07 → `park_photos_4.png`** — 2048×1024, fon
İstinad: `docs/2d/tessa.png`, `glasses_neutral.webp`, `bun_neutral.webp`, `docs/2d/lamir.png`, F10 vərəqi (#7), `assets/art/places/bg_street_ask.webp`.
```
Prompt F07. Four separate small photos in a 2x2 grid, each with a thin cream border and clear gaps, a sunny park in every one: (1) the woman with round glasses exactly as in the reference (dark bob with a grey streak, round glasses, mustard cardigan over a white top, gold earrings and pendant) taking a selfie, smiling; (2) Tessa (canon) with a hand on the shoulder of the woman with the low bun exactly as in the reference (dark hair swept into a low bun, gold earrings, teal blouse with a belt), both facing the viewer; (3) Lamir (canon) and an unnamed man about 35 (short dark hair, short light beard, navy jacket; NOT any canon character, no curls) shaking hands; (4) a friendly medium-sized dog sitting on the grass. Cast: only the attached references. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 2048x1024 px, full background scene (not transparent).
```

#### Promptlar (qohum vərəqləri, fonlar, əşyalar, albom)

**F08 → `rel_learner_family.png`** — 2048×1024, şəffaf
İstinad: `docs/ekran-v2/vizual/chatgpt/hereket/17-Grandmother.png` və `18-Grandfather-boy.png` (üslub, baş/bədən nisbəti), `bun_neutral.webp`.
```
Prompt F08. Character sheet of FAMILY MEMBERS that appear only inside photographs (static illustrations, not main characters, never named in the picture, neutral and friendly). A 4x2 grid, one waist-up bust per cell (two cells stay empty), same scale, transparent gaps: (1) a father about 48, short dark hair with grey temples, white doctor's coat over a shirt, stethoscope round his neck; (2) a mother about 46, auburn hair in a short ponytail, yellow hard hat, plain work vest; (3) the SAME mother without the hard hat, in a plain sweater; (4) a sister about 24, long black hair in a ponytail, denim jacket; (5) the SAME sister in a white coat with a blank name badge; (6) a brother about 26, short brown hair, green jumper (no job props, no student props). Calm adult faces, clearly distinct from Ilora (lavender bob), Lamir (brown quiff), Tessa (dark curls), the glasses woman (dark bob, grey streak, round glasses), the bun woman (low bun, teal blouse) and the curly-haired man. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 2048x1024 px, transparent background.
```

**F09 → `rel_tessa_family.png`** — 2048×1024, şəffaf
İstinad: `docs/2d/tessa.png` (Tessa ilə ailə oxşarlığı: tünd qıvrım saç), F08 nəticəsi (eyni üslub).
```
Prompt F09. Character sheet of Tessa's FAMILY MEMBERS that appear only inside photographs (static illustrations, never named in the picture). A 4x2 grid, one waist-up bust per cell (three cells stay empty), same scale: (1) her brother about 32, short black hair; (2) his wife about 28, long wavy hair; (3) Tessa's son about 8 with dark curly hair like Tessa's; (4) Tessa's daughter about 5 with dark curly hair in two puffs; (5) Tessa's father about 55, grey at the temples, warm face. Distinct from every canon character and from sheet F08. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 2048x1024 px, transparent background.
```

**F10 → `rel_friends_neighbours.png`** — 2048×1024, şəffaf
İstinad: F08, F09 nəticələri (eyni üslub).
```
Prompt F10. Character sheet of unnamed FRIENDS', NEIGHBOURS' and EPISODIC people that appear only inside photographs and scenes (static illustrations, never named in the picture). A 4x2 grid, one waist-up bust per cell, same scale: (1) a young woman about 25, long brown hair; (2) her husband about 30, short hair, short beard; (3) a neighbour's son about 10 with school-bag straps on his shoulders; (4) a friend's brother about 30, stubble, grey hoodie; (5) an unnamed woman about 35 (short curly brown hair, blue blouse, no glasses, no bun; NOT the glasses woman or the bun woman); (6) a small girl about 6, ponytail, red coat; (7) an unnamed man about 35 (short dark hair, short light beard, navy jacket; NOT any canon character, no curls); (8) a student boy about 20 holding a closed book, short black hair, green backpack. All distinct from every canon character and from sheets F08 and F09; nobody resembles the curly-haired canon man. Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 2048x1024 px, transparent background.
```

**F11 → `bg_clinic_corridor.png`** — 1024×1536, fon
İstinad: `assets/art/places/lift_interior.webp`, `assets/screens/l1/bg_office.webp` (işıq, dərinlik).
```
Prompt F11. Background scene, portrait, no people. A bright clinic corridor seen straight on: plain pale doors, a waiting bench, a blank rectangular sign plate (nothing on it), soft ceiling lights, a window at the end. Calm and tidy.  Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F12 → `bg_construction_site.png`** — 1024×1536, fon
İstinad: `assets/screens/l1/bg_office.webp`, `assets/art/places/bg_bus_stop.webp`.
```
Prompt F12. Background scene, portrait, no people. A building site on a sunny day: a concrete building frame, a small crane, a temporary fence with a plain blank board (nothing on it), a pile of bricks, a table with rolled plans. Tidy, friendly.  Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

**F13 → `job_items_4.png`** — 1024×512, şəffaf
İstinad: `assets/art/props/name_tag_blank.webp`, `assets/screens/r1/backpack.webp` (əşya üslubu).
```
Prompt F13. Props sheet, transparent background. Four separate items with clear gaps in a 2x2 grid: a stethoscope; a stick of white chalk next to a small blackboard eraser; a yellow hard hat; a small brown work briefcase. Nothing written on any of them.  Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x512 px, transparent background.
```

**F14 → `album_page_blank.png`** — 1024×1536, fon
İstinad: `assets/art/props/form_sheet_blank.webp`, `assets/art/places/corkboard.webp` (kağız, kölgə).
```
Prompt F14. Prop on a plain background, portrait. A photo-album page seen from above: cream paper, a ring binding on the left edge, four EMPTY photo slots in a 2x2 grid each with four paper corner mounts, a blank caption strip under each slot (nothing written), soft paper shadow. No photos inside.  Same flat 2D storybook style and outline weight as the references (clean shapes, soft cel shading, thin warm outline; palette deep midnight navy, warm orange, lavender/purple, cream, soft white; light from the upper left). NO text, letters, numbers, logos, flags or speech bubbles anywhere. High-resolution, sharp. Canvas 1024x1536 px, full background scene (not transparent).
```

### 2.3 W1 fotoları (Bölmə 4, 12 foto) — təklif: kitabxanadan kompozisiya

MUVEQQETI §5 hər foto üçün ayrı 1280×720 şəkil istəyir (12 × 25–40 KB ≈ 0,3–0,5 MB, ölçülməyib). **Təklif:** foto F08–F10 portretləri və mövcud fonlar kodla yerləşdirilir (`PHOTO_ART` fon + `top` kəsimi artıq var, `photoArt.ts`; yalnız boş `PhotoCard` çərçivəsinə portret qatı əlavə olunur — yeni funksiya deyil). Üstünlük: yeni sorğu yox, eyni qohum hər tapşırıqda eyni üz/geyimlə (`PERSONAJ_YADDASI` “fakt sabit”). Risk: iki sinəüstü kəsik yan-yana “foto” kimi oxunmalıdır → fit və vizual yoxlama; alınmazsa ayrı 12 foto (üstəlik 0,3–0,5 MB).

| # | Kod (sətir) | Tapşırıq | Tərkib | Fon |
|---|---|---|---|---|
| 1 | `lesson3.ts:64` | `u4d3_c05` | qardaş (F08 #5) | `bg_living_room` |
| 2 | `lesson3.ts:74` | `u4d3_c05@review` | Lamir + adsız dost (F10 #7; “Tural” və Ali yox) | `bg_street_ask` |
| 3 | `lesson4.ts:95` | `u4d4_c05` | Tessa + yaşlı kişi (F09 #5; “atası” nişanı yox) | `bg_living_room` |
| 4 | `lesson4.ts:101` | `u4d4_c05@review` | İlora + kiçik qız (F10 #6) | `bg_street_ask` |
| 5 | `lesson4.ts:201` | `u4d4_c17` | Tessa + adsız qadın (F10 #5; “tanımadığın qadın”) | `bg_street_ask` |
| 6 | `lesson4.ts:210` | `u4d4_c17@review` | İlora + adsız kişi (F10 #7; “tanımadığın kişi”) | `bg_street_ask` |
| 7 | `lesson6.ts:254` | `u4d6_c11` | dostun nənəsi (mövcud 17-Grandmother) | `bg_living_room` |
| 8 | `lesson6.ts:260` | `u4d6_c11@review` | qonşunun oğlu (F10 #3) | `bg_street_ask` |
| 9 | `lesson6.ts:85` | `u4d6_c14` | dostun kiçik oğlu (mövcud 18, oğlan) | `bg_street_ask` |
| 10 | `lesson6.ts:91` | `u4d6_c14@review` | qonşunun babası (mövcud 18, baba) | `bg_street_ask` |
| 11 | `lesson7.ts:88` | `u4d7_c07` | ağ xalatlı kişi (F08 #1) | `bg_clinic_corridor` |
| 12 | `lesson7.ts:98` | `u4d7_c07@review` | adsız qadın müəllim rolunda (F10 #5) | `bg_classroom` |

Fotoda yazı yoxdur; cavabı üzdən verməsin (yaş, ad, “atası” nişanı yoxdur): ad/qohumluq nişanı Azərbaycanca **kod** nişanıdır (`d3_c05` “qardaşın · Murad”). Bu fotolar tətbiqin içindədir (sahib 18 Dek: W1 U1–U4 tətbiqdə).

### 2.4 Bayraqlar
`d7_c03` və başqa bayraq nişanları mövcud SVG nişanıdır, ortaq `FlagBadge` komponentindən istifadə olunur (sahibin qərarı); yeni şəkil və bayraq sorğusu yoxdur.

### 2.5 Həcm
Bölmə 4 şəkil həcmi **tətbiqdə ≈ 1,06 MB** (14 portret, 6 səhnə, albom səhifəsi, əşya vərəqi, nənə/baba) və **yüklənən ≈ 0,67 MB** (§2.2b). İndiki `assets/art` + `assets/screens` 72 fayl, 2 494 272 bayt (ölçüldü; Faza 4 qoşulandan sonrakı sayı yenidən ölçülməlidir). Əlavə azaltma yolu: portretlər 320×400-də (≈ −25 %). Yüklənən şəkillər üçün sistem Bölmə 3–4-ə başqa agent tərəfindən genişlədilir; o hazır olmayanda həmin şəkillər `ready: false` qalır, tapşırıq şəkilsiz düzülüşlə işləyir (F04, F11, F12 və göstərmə portretləri yalnız fonlardır), toxunma/cavab şəkilləri isə tətbiqdədir.

## 3. Səs

Heç nə yazılmır. 165 real sətir `audioFiles.ts` ilə tutuşdurulub. Say: **98** sətir CSV-nin yazdığı səsdə tətbiqdə **var**; **67** yoxdur və dörd qrupa bölünür (§3.1–3.4). KB: Faza 5-dəki uzunluq cədvəli (0–4 simvol 9,8 · 5–11 13,2 · 12–19 17,3 · 20–29 27,3 · 30–44 35,9 · 45+ 68,4 KB), təxmindir; real ölçü yazıdan sonra.

### 3.1 Tamamilə yeni sətirlər (24 sətir, ≈ 670 KB)
Mətn heç bir uyğun səsdə tətbiqdə yoxdur. “Oh, nice!” və “Oh, thanks!” yalnız Bölmə 5–6-da yüklənən faylda var (tətbiqdə yox).

| # | Səs | Mətn | KB | Tapşırıq |
|---|---|---|---|---|
| 1 | boy | “Do you have a daughter?” | 27.3 | `d8_c11` |
| 2 | boy | “Oh, nice! 😄” | 13.2 | `d2a_c07`, `d2a_c14`, `d2b_c11` (+1) |
| 3 | boy | “This is my brother. His name is Kamal.” | 35.9 | `d8_c07` |
| 4 | friend | “I have a brother and a sister.” | 35.9 | `d5_c12` |
| 5 | friend | “Oh, thanks!” | 13.2 | `d1_c13` |
| 6 | friend | “This is my brother. His name is Elvin. This is his wife. Her name is Lala.” | 68.4 | `d3_drag` |
| 7 | girl | “Are you from Baku?” | 17.3 | `d4_c07` |
| 8 | girl | “OK!” | 9.8 | `d4_c11` |
| 9 | girl | “Oh, nice! 😋” | 13.2 | `d2a_c07`, `d4_c15` |
| 10 | strangerF | “This is my sister. Her name is Sabina.” | 35.9 | `d8_c07` |
| 11 | girl | “Yes, it is.” | 13.2 | `d4_c11` |
| 12 | strangerF | “Great!” | 13.2 | `b4_d5_p1` |
| 13 | strangerF | “Hi, Nigar!” | 13.2 | `d3_c09` |
| 14 | strangerF | “I have a sister.” | 17.3 | `d5_c05`, `d5_c09` |
| 15 | strangerF | “I have a son. And you?” | 27.3 | `d5_c15`, `d5_c16` |
| 16 | strangerF | “No, it isn't. He's my friend.” | 27.3 | `d4_c11` |
| 17 | strangerF | “Oh, OK! Thanks!” | 17.3 | `d4_c11` |
| 18 | strangerF | “This is my brother. His name is Elvin. This is his wife. Her name is Lala.” | 68.4 | `d3_drag` |
| 19 | strangerF | “This is my brother. This is his wife.” | 35.9 | `d3_c14` |
| 20 | strangerF | “This is my sister. Her name is A-N-N-A.” | 35.9 | `d8_c05` |
| 21 | strangerF | “This is my sister. Her name is Nigar. This is her husband. His name is Rauf.” | 68.4 | `d3_drag` |
| 22 | strangerF | “Twenty!” | 13.2 | `d6_c15` |
| 23 | strangerM | “He's sixty.” | 13.2 | `b4_d6_p1`, `d6_c09` |
| 24 | strangerM | “Is this your son? How old is he?” | 35.9 | `d6_c05` |

Cəmi 24 sətir ≈ 670 KB.

Qeyd: `d3_drag`-da eyni cümlə iki dəfə yazılır: əsas variantda `friend` (Tessa), review variantında `strangerF` (qonşu qadın, ad: Nigar/Rauf) — hər biri ayrı fayl. Sətir 10: review-da danışan **İlora deyil**, `u4d8_c07`-dəki “Yeni tanış qadın”dır (strangerF; bacısı Sabina mövcud kartdadır), İloraya bacı verilmir; — “Lina” öyrənənin bacısıdır, “bir ad — bir insan” (Lala Elvinin həyat yoldaşıdır; “Sabina” kod mərhələsində ad təkrarı yoxlanır). Sətir 3 (`Kamal`) Lamirin qardaşıdır; `check-character-facts` Lamirin “qardaşım yoxdur” deməsini qadağan edir, deməli uyğundur.

### 3.2 Tessa səsində var, adsız səs yoxdur (30 sətir; 2-si düzəliş, 28-i qərar)
- **2 sətir** (`d2b_c16` “Hi! This is my son.”, `d6_c13` “Who's she? How old is she?”): situasiyada Tessa özü yazır → səs `friend`, **fayl var, 0 KB**. (`d3_c13` “Is she your sister?”, `d8_c09` “Do you have a son?”, `d7_c05` “She's a teacher.” də qismən Tessadır; aşağıdakı cədvəldə qalıb, çünki həmin sətrin başqa tapşırığı adsız tanışdır.)
- **28 sətir:** CSV danışanı adsız qadın/kişi yazır (qonaq, qonşu, yeni tanış), mətn isə tətbiqdə yalnız `friend`/`narrator`/`boy`/`girl`-də var. İki yol: **(a)** adsız səsdə yeni yazı (aşağıdakı KB), **(b)** hekayə imkan verdikdə danışan Tessa olur (0 KB; situasiya mətni dəyişir). Adlı və adsız səs eyni sətri deyə bilməz (AGENTS 22: səs şəkildəki danışanındır); `narrator` heç vaxt danışan deyil.

| # | CSV səsi | Mətn | KB | Tapşırıq |
|---|---|---|---|---|
| 1 | strangerF | “Hi! This is Anna.” | 17.3 | `d1_c03`, `d1_c09` |
| 2 | strangerF | “This is my friend.” | 17.3 | `d1_c05`, `d1_c09` |
| 3 | strangerF | “Hi! This is my friend.” | 27.3 | `d1_c05`, `d1_c16` |
| 4 | strangerF | “Hello! Welcome!” | 17.3 | `d1_c17` |
| 5 | strangerF | “Hi! This is my family.” | 27.3 | `d2a_c03` |
| 6 | strangerF | “Hi! This is my sister.” | 27.3 | `d2a_c15`, `d2a_c17` |
| 7 | strangerF | “Hello! This is my sister.” | 27.3 | `d2a_c11`, `d2a_c15` |
| 8 | strangerF | “My parents are in London.” | 27.3 | `d2b_c03`, `d2b_c12` |
| 9 | strangerF | “This is my grandmother.” | 27.3 | `d2b_c05`, `d8_c06` |
| 10 | strangerF | “My grandmother is in London. And your grandfather?” | 68.4 | `d2b_c07` |
| 11 | strangerF | “This is my grandfather. This is my son.” | 35.9 | `d2b_drag`, `d6_c11` |
| 12 | strangerF | “This is his family.” | 17.3 | `d3_c03` |
| 13 | strangerF | “This is her family.” | 17.3 | `d3_c03`, `d3_c07` |
| 14 | strangerM | “This is my sister. This is her husband.” | 35.9 | `d3_c14` |
| 15 | strangerF | “Is she your sister?” | 17.3 | `d3_c13`, `d4_c03` |
| 16 | strangerF | “Yes, it is!” | 13.2 | `d4_c11` |
| 17 | strangerF | “Who's she?” | 13.2 | `d4_c12`, `d4_c13` |
| 18 | strangerM | “I have a son. His name is Leo.” | 35.9 | `d5_c03` |
| 19 | strangerF | “Do you have a sister?” | 27.3 | `d5_c11` |
| 20 | strangerF | “My grandfather is old.” | 27.3 | `d6_c03` |
| 21 | strangerF | “Is this your sister? How old is she?” | 35.9 | `d6_c10` |
| 22 | strangerF | “This is my father. He's fifty-five.” | 35.9 | `d6_profile` |
| 23 | strangerF | “She's a teacher.” | 17.3 | `d7_c03`, `d7_c05` |
| 24 | strangerF | “This is my mother. She's fifty. She's a teacher.” | 68.4 | `d7_profile` |
| 25 | strangerF | “Is this your father? What's his job?” | 35.9 | `d8_c03` |
| 26 | strangerF | “Is this your mother? How old is she?” | 35.9 | `d8_c03` |
| 27 | strangerF | “Do you have a son?” | 17.3 | `b4_d5_p1`, `d8_c09` |
| 28 | strangerF | “Do you have a daughter?” | 27.3 | `b4_d5_p1` |

Cəmi 28 sətir ≈ 799 KB.

### 3.3 Cins keçidi — yeni səs yox (13 sətir, 0 KB)
CSV `strangerM` yazır; eyni mətn `strangerF`-də tətbiqdə var. Adsız kişi üzü olmadığından (§1.2) danışan qadın olur. Düzəliş yalnız data: `from`/`voice`.

| CSV səsi | Mətn | Tətbiqdə var | Tapşırıq |
|---|---|---|---|
| strangerM | “Nice!” | friend, strangerF | `d2a_c12`, `d2b_c12`, `d8_c04` |
| strangerM | “Is this your father?” | boy, friend, girl, narrator, strangerF | `d4_c09`, `d7_c13` |
| strangerM | “Oh, sorry!” | strangerF | `d4_c09` |
| strangerM | “Who's he?” | boy, friend, narrator, strangerF | `d4_c13` |
| strangerM | “Hello! I'm thirty.” | strangerF | `d6_c03`, `d6_c16` |
| strangerM | “Hi! I'm thirteen.” | strangerF | `d6_c16` |
| strangerM | “My sister? She's fourteen.” | strangerF | `b4_d6_p1`, `b4_d6_p3`, `d6_c07` |
| strangerM | “My father? He's forty.” | strangerF | `b4_d6_p1`, `d6_c07`, `d6_c09` |
| strangerM | “What's his job?” | friend, girl, narrator, strangerF | `b4_d7_p1`, `d7_c11`, `d7_c13` |
| strangerM | “Really? Nice!” | friend, girl, strangerF | `d7_c11`, `d7_c13` |
| strangerM | “Hello! This is my brother.” | strangerF | `d2a_c17` |
| strangerM | “My daughter? She's seventeen.” | strangerF | `b4_d6_p1` |
| strangerM | “He's a student.” | boy, girl, narrator, strangerF | `b4_d8_p2` |

### 3.4 Qalan 98 sətir
Həmin səsdə tətbiqdə var (yeni iş yoxdur). S2.sec / S2.qeyd / S1.cavab-da çəkilən adsız danışanın hər sətri `lipsync-scene.json`-da olmalıdır (data əlavəsi, səs deyil).

### 3.5 Cəmi — sahib qərarı: tam səs, mövcud səslərdən maksimum

CSV-nin tam siyahısı 52 sətir (≈ 1,47 MB). Maksimum təkrar istifadə (mövcud fayllar):

| Mövcud fayl(lar) | Hansı sətir/tapşırıq | Necə | Qənaət |
|---|---|---|---|
| `strangerF` (13 fayl, §3.3) | CSV-də `strangerM` olan 13 sətir | danışan qadın olur, `voice: 'strangerF'` | 0 KB yeni (≈ 263 KB-lıq yazı lazım olmur) |
| `friend` (2 fayl) | `d2b_c16` “Hi! This is my son.”, `d6_c13` “Who's she? How old is she?” | `speaker`/`from` Tessa | 0 KB yeni |
| `strangerF`: “Oh, OK!” + “Thanks!” | `d4_c11` “Oh, OK! Thanks!” | `heard` iki sətir (data) | 17,3 KB |
| `strangerF`: “Is this your sister?” + “How old is she?” | `d6_c10` | `heard` iki sətir | 35,9 KB |
| `strangerF`: “Is this your father?” + “What's his job?” | `d8_c03` | `heard` iki sətir | 35,9 KB |
| `strangerF`: “Is this your mother?” + “How old is she?” | `d8_c03` | `heard` iki sətir | 35,9 KB |
| 98 sətir | §3.4 | olduğu kimi | — |

Son 4 sətir ancaq iki sətirli `heard` kodda dəstəklənirsə (yeni funksiya deyil, mövcud data forması; kod mərhələsində yoxlanır) — alınmazsa yenidən yazılır. Yoxlama: başqa sətir üçün eyni səsdə, eyni mətnli mövcud fayl **yoxdur** (52 yeni sətirin hamısı tətbiqdə axtarıldı, 0 dəqiq uyğunluq; “Lala” sətri “Lina” olduğundan örtülmür).

| | Sətir | KB | Tətbiqdəki səs |
|---|---|---|---|
| CSV-nin tam siyahısı | 52 | ≈ 1,47 MB | — |
| **Yazılacaq (sahib qərarı: tam, təkrar istifadə ilə)** | **48** | **≈ 1,34 MB** (3.1: 24 sətir 670 KB + 3.2-nin 24-ü ≈ 674 KB) | 56,1 → **≈ 57,4 MB** |

Yazıdan sonra `process-audio.py` ⚠ göstərməməli, `check-voice-identity` yaşıl olmalı, `fix` siyahısı böyüməməlidir (AGENTS 22); yazmazdan əvvəl “kim nə deyir” siyahısını Sonnet agenti hekayə ilə yoxlayır (AGENTS 22.3). Yazı təsdiqi sahibdədir (AGENTS 16); sahib həcmi (~1,47 MB) təsdiqləyib.

**Faza 7 (Bölmə 5) üçün qeyd:** Bölmə 5 səsi yüklənəndir; `u5d1_c08` iki fotosu (MUVEQQETI #1–#2) Bölmə 5-ə aiddir, burada sayılmayıb.

## 4. Sahib qərarları (19 Dek) və qalanlar

Verilib: **Q1 = A məhdud** (portretlər 19, §2.2a; qohum üzləri yalnız fotoda, adsız, səssiz, hekayəsiz), **Q2** = Bölmə 3–4 uzaqdan şəkil, toxunma/cavab şəkilləri tətbiqdə (§2.2b), **Q3** = tam səs (§3.5).
Açıq qalan real sahib qərarı **yoxdur**. Koordinasiya məsələləri (qərar deyil): (a) uzaqdan sistem və onun bölmə limiti başqa agentdə hazır olana qədər F04, F11, F12 və göstərmə portretləri tətbiqdə yox, `ready: false` olur (0,67 MB); (b) Faza 5 Z03/Z04 gec gəlsə `d2b_c03`, `d7_c03` gözləyir; (c) ChatGPT prompt F01–F14 sahibə təqdim olunmalıdır (şəkillər sahibdən gəlir; “bayaqkı şəkillər hazırdır” qeydi koordinatordan gəlib, `docs/ekran-v2/vizual/chatgpt/yeni/`-də Faza 6 adlı (F01–F14) PNG bu sənədin yoxlama anında `chatgpt/yeni/`-də yox idi; orada yalnız Faza 4–5 faylları var).

Qalanı (Tessa Bölmə 4-də, Tural → adsız portret, Lala → Lina (öyrənənin bacısı; Sabina — `u4d8_c07`-dəki tanış qadının bacısı, İloranın yox), kişi → qadın, bayraq SVG, S2 masa pozası, fotoların kompozisiyası, adsız adların mövcud üzlərə bağlanması) §1.2 qaydaları ilə həll olunur.
