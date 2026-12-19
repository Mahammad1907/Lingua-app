# BilTalk — yoxlanmalı və görüləcək işlər

Bu fayl hər söhbətin **əvvəlində oxunur** və **sonunda yenilənir** (AGENTS.md, qayda 15).
Telefonda yoxlananı istifadəçi deyəndə `[x]` edilir və “Bitənlər”ə köçür. Yeni iş çıxanda bura yazılır.
Son yenilənmə: **19 dekabr 2026 (Faza 1 bitdi: 8 pilot tapşırıq açıqdır, `SCREENS_WAITING` boşdur; Faza 2 planı hazırdır, kodlaşdırma sahibin təsdiqini gözləyir)**.

> **⚠ İKİ SÖHBƏT EYNİ VAXTDA İŞLƏYİR (15 Dek 2026, sahib)**
> - **Səs söhbəti** (Claude, branch `claude/gifted-thompson-fr83ar`) bu işləri görür. Sahib dedi: “əvvəl kod düzəlişi et, sonra səsləri yaz”.
>   1. Kod düzəlişi — **edildi** (A-nın 1–3-cü bəndləri, `SES_KIMLIYI_AUDIT_3.md` sonu). Tətbiq artıq başqa personajın səs faylını çalmır. Variant, cavab, qayda və öyrənənin öz mesajı diktorla oxunur. Qalan: “Sorry?” diktorla çalır, zəng reaksiyası və “Söhbəti sırala” sətirləri telefonun səsi ilə (B-də yazılacaq).
>   2. Yeni səslər (B) — **edildi**: 189 səs yazıldı (306fad0, 5-i təkrar 9d48e39) və qoşuldu. `check-voice-identity`-də düzəlməli xəta qalmadı (fix boşdur).
> - **Səs söhbətinin faylları — o biri söhbət bunlara toxunmur:**
>   - `src/utils/voiceRole.ts`, `src/utils/lessonAudio.ts`, `src/config/remoteAudio.ts`;
>   - `DesignLesson.tsx`-in səs hissəsi: `speak`, `say` / `sayN`, hər `onSay=` və cavab taymeri. `check-voice-identity` bunları siyahı ilə yoxlayır. `TaskScreens.tsx`-də `ChatThread` `onSayMine`;
>   - `assets/audio/`, `audio-remote/`, `src/data/audioFiles.ts`, `src/data/remoteAudioFiles.ts`, `audio/`;
>   - `scripts/*audio*`, `scripts/check-voice-identity.cjs`, `scripts/lib/voice-identity-known.json`;
>   - auditdə adı keçən tapşırıqların `speaker` / `heard` / `replyBy` / `from` sahələri.
> - **O biri söhbət** qalan işləri görür. Əvvəl `git pull` edir. Dərs mətni dəyişəndə `check-voice-identity` yeni xəta göstərsə, siyahıya əlavə etmir, səs söhbətinə yazır (AGENTS 22).
> - **Qərar (sahib, 15 Dek):** Bölmə 1–4 üçün yeni səslər **tətbiqin içinə qoyulur** (AGENTS 16 icazəsi). Əvvəl ≈95 səs (≈2.2 MB) təxmin edilmişdi. Hazırlıqdan sonra sahib ≈144 səsə (≈3.3 MB) icazə verdi. Fərqin əsas səbəbi kişi/qadın qaydasının düzəlişidir: adı çəkilməyən 28 adam qadın səsinə keçir.
> - **B-nin hazırlığı:** hər işi ayrı agent görür (sahib: “agentləri çoxaldaq”): “Söhbəti sırala”, adlı personajlar, kişi/qadın qaydası, reaksiyalar. Sonra bir agent “kim nə deyir” siyahısını yoxlayır. Səsləri TTS açarı olan BilTalk mühitindəki köməkçi söhbət yazır.
> - **Yoxlama:** AGENTS 22, `check-voice-identity` və kod düzəlişini bir Opus agenti yoxladı. Onun tapdıqları düzəldildi (aşağıda).

---

## 1. Telefonda yoxlanmalı (istifadəçi)

### 🆕 19 Dek 2026 (Faza 2 pilotları və Faza 3 köçürmələri — hələ bağlıdır; yalnız brauzerdə yoxlanıb, telefonda heç nə yoxlanmayıb)
- [ ] **Pilotlar telefonda (hamısı bağlıdır, təsdiqə qədər öyrənənə açılmır):** S3.temir sürət düymələri və “Sorry?” növbəsi (`d7_c13`); S1.sekil hərflərin danışıq tanınması — “ef”, “eks” (`u2d3a_c04`); L1.tap qatar və lift toxunma sahələri (`d3_c05`, `d5_c02`); S3.baslat kafe qapısı fonu (`d1_c11b`); L1 səs ardıcıllığı və “Hamısı” (`d1_c07b`, `u2d3a_c12`, `u2d1a_c05`); S2.sec Noranın ağzı səslə tərpənir və sual açılış sözü (“Hi!”) bitəndən sonra açılır (`d3_c10`); R1.hara qrup şəkli (`d8_c13`); W1 yeni rejimləri (`d1_c04`, `d1_c10`, `d2_c03`, `u2d5_c05`, `u3d5a_c10`) klaviatura ilə.
- [ ] **🆕 S1.sekil (`u2d3a_c04`) telefonun səs tanıması:** telefonda “F, L, X, N” deyəndə tanıyıcı nə yazır? Qiymətləndirici tək hərfləri və hərf adlarını (ef, el, ex, en, em, es) qəbul edir. Səhv eşidilən hərf (məs. “and”) səhv sayılmır, “Yoxlanmadı” olur. Telefonda yoxlanmayıb.
- [ ] **🆕 W1.ilk / W1.iki / W1.sekil (`d1_c04`, `d1_c10`, `d2_c03`):** çat yazı sahəsinə qədər uzanır; öz şəklin daha böyükdür (390-da 265×210 pt); qrup çatında “3 nəfər” və 👋 göndərənin üzü və adı (İlora / Lamir). Klaviatura açılanda çat görünür qalmalıdır (vebdə yalnız simulyasiya olunub). Telefonda yoxlanmayıb.
- [ ] **🆕 Sahib qərarı — W1 “Yeni tanış” / “Tanışın” (`d1_c04`, `d1_c10`) boz silüet:** təsdiqlənmiş uyğun üz yoxdur (Nora Dərs 3-də tanış olur, eynəkli qadın `d4_c02`-də ad kartı boş qonaqdır). Variant: eynəkli qadın Bölmə 1-də eyni adam sayılsın → hər iki çata `face: 'glasses'` (məlumatda bir sətir). Yoxsa silüet qalır.
- [x] **19 Dek — `d3_c05` iki qadının səsi (sahib qərar verdi):** “Bye!” deyən Alidir (qıvrım saçlı, `curly`, səsi `strangerM2`, hər iki çatda eyni nömrə +994 50 417 23 86); soruşan əsasda Nora, təkrarda eynəkli qadın. Bir yeni sətir “Bye!” (strangerM2). Telefonda yoxlanmayıb.
- [x] **19 Dek — `d3_c10` təkrarında Ali (sahib qərar verdi):** kursun ilk günü Ali (masa pozası `table_curly` + danışan ağız) “Hi!” deyir, öyrənən adını soruşur, “I'm Ali. Nice to meet you!” eşidir və Alinin kartını verir. Yeni səslər (strangerM2): “I'm Ali. Nice to meet you!” və açılış/təkrar “Hi!”. Göz qırpma və dinləmə (qaş + ağız; gözlər pozanın öz gözləri) sahibin şəkillərindən (`p2_curly_table_blink/listen`). Telefonda yoxlanmayıb.
- [ ] **🆕 Sahib qərarı — L1.ferq qatar şəkli:** mövcud şəkil enə görə məhduddur (322×63 → 338×67 pt). Daha böyük üçün: kart tam enə yayılsın (~+19%) və ya yeni, daha hündür qatar şəkli.
- [ ] **🆕 L1.qerar lift düymələri:** toxunma sahəsi 44 pt (vebdə ölçülüb). Telefonda barmaqla qonşu düyməyə düşməməlidir.
- [ ] **Uzaq şəkil internetsiz:** şəkil kitabxanada hələ yoxdursa və ya zədəli fayl atılıbsa, ekran “Yüklənir…”-də qalmır, “Şəkil yüklənmədi.” yazır (19 Dek düzəlişi; vebdə test `check-remote-images`, telefonda yoxlanmayıb).
- [ ] **W1 çat balonu, qısa mesaj:** “Hi! How are you?” (Faza 1, `d4_c06`) və “You too!” (`d3_p2`, cavab halı) brauzerdə dar balonda iki sətrə bölünür. Brauzerdə tətbiqin şrifti yüklənmir (serif görünür), ona görə səbəb bilinmir. Telefonda tətbiqin öz şrifti ilə də bölünürsə, balonun eninə baxılacaq (sahib, 19 Dek 2026: hələlik kod dəyişmir).

### 🆕 19 Dek 2026 (Faza 1 pilotu açıqdır) — telefonda baxılacaq (yalnız vebdə yoxlanıb; telefonda heç nə yoxlanmayıb)
8 tapşırığın hamısı açıqdır (`SCREENS_WAITING` boş). Son ekran şəkilləri: `docs/ekran-v2/faza1/ekranlar/yekun/` (360×640 və 390×844).
- [ ] **S1.basla `d4_c11`:** “Səhər kursun qapısında İloranı görürsən. Söhbəti sən başlat…”; birinci sən danışırsan, İlora cavab verir; başda “Mətni göstər” yoxdur; cavabdan sonra gülümsəmə.
- [ ] **S1.novbe `d4_c08`:** “Günorta fasilədə…”; ▶-ni sən basırsan (avtomatik başlamır); İlora və Lamir (təkrarda Nora) öz səsləri ilə; **iki səs arasında və ikinci səs yüklənərkən mikrofon açılmamalıdır**, yalnız dialoq bitəndə / dayandırılanda / xəta olanda açılır.
- [ ] **W1.cavab `d4_c06`, pool `d4_p1`:** “Hi, Lamir! I'm fine, thanks.” qəbul olunur; səhv ad (“Hi, Nora!” Lamirə) səhvdir; 😊 ilə “I'm not great.” / “I'm tired.” ziddiyyətdir; klaviatura açılanda çat görünür.
- [ ] **W1.qaralama `u6d6_c06`, pool `d4_p2`:** qaralama sənindir; dəyişmədən göndərmək səhvdir; d4_p2-də təkcə “And you?” → “Halını da de.”
- [ ] **L1.hazirla `u6d5_c08`:** salat/sendviç/çay/su təbii ölçüdə; piştaxtada və sinidə kölgə ilə dururlar; siniyə keçid və geri qaytarma; Kafe işçisinin “Sure. Anything else?” səsi (yüklənən). **Şəbəkə:** normal / zəif / internetsiz (vebdə: normal ~1 s; zəif ~4,8 s; internetsiz yalnız etiketlər, tapşırıq bitirilir, 20 s sonra yenidən cəhd).
- [ ] **L1.kime pool `d4_p3`:** kurs lounge, başqa düzülüş.
- [ ] **S2 #185 düzəlişi** (`u6d2_c07`, açıqdır): mikrofonu başlat/dayandır, təkrar cəhd, yazılı rejimə keçid — ekran donmamalıdır (avtomatik test `check-s2-mic` var, real mikrofonla yoxlanmayıb).
- [ ] **Dinləmə pozaları:** başqası danışanda personajın qaşı/ağzı dinləyir; göz qırpma və nəfəs qarışmır; personajlar eyni anda tərpənmir (L1, S3, S1, S2; videolar `docs/ekran-v2/hesabat-18dek-3/video/`).

### 🆕 18 Dek 2026 (Faza 0) — telefonda baxılacaq (hamısı yalnız vebdə yoxlanıb; telefonda heç nə yoxlanmayıb)
- **S2** (`u6d2_c07`, açıqdır): yaşıl təsdiq tapşırıq mətninin yerində; səs balonu solda, üzü/saçı/əlləri örtmür; səhnə mətnin dərhal altında; klaviatura açılıb-bağlananda səhnənin ölçüsü; ▶ və sürət düyməsinin toxunma sahəsi; dodaq hərəkəti.
- **S2 uzaqdan şəkillər:** ilk açılışda yükləmə, tətbiq yenidən açılanda keşdən göstərmə, uçuş rejimində “Şəkil yüklənmədi. Düymələrlə hazırla.” qeydi və kartın sona qədər keçilməsi, dərsin ortasında internet qayıdanda şəklin özü gəlməsi (≤30 s).
- **S1 təkrar `u6d4_c08`:** ofis fonu, eynəkli həmkar (HD), “Milk?” səsi ilə ağzın tərpənməsi; yeni mətn “Ofisdə həmkarın sənə nəsə təklif edir.”
- **S3 `d4_c12`:** ofisiant HD (700×1050), ağız yamağı.
- **İlora və Lamir yaxın üzləri HD (800×800):** göz qırpma, gülüş, ağız formaları (bütün danışan üz ekranları).
- **R1:** HD qonaqlar, yeni fon, pin və çəhrayı kağız şəkil olaraq; `d4_c07`-də Noranın dairəsində öz üzü.

### 18 Dek 2026 (ikinci söhbət) — telefonda baxılacaq
- [ ] **Dərs çipi adaptivdir:** yer çatanda “DƏRS 3 · 1-Cİ HİSSƏ · NÖV”, çatmayanda “DƏRS 3 · NÖV”; “…” yoxdur; VoiceOver/TalkBack tam etiketi oxuyur. Brauzerdə 5 ölçüdə 0 problem; native-də ölçü yoxlanmayıb.
- [ ] **Üçüncü yad adam səsi `strangerM2`** (Chirp3-HD Charon, kişi) — Bölmə 2 “Kim nə dedi?” / “Cavab cütü” 3-cü sətirləri. Qulaqla seçilməyib: dinlə, uyğun deyilsə başqa Chirp səsi.
- [ ] **Azərbaycan cavabında böyük İ/I:** “İran”, “İki”, ingilis klaviaturası ilə “Iki” qəbul olunur (VocabularyTest en→az).
- [ ] **S2 (u6d2_c07)** artıq açıqdır (18 Dek: Tessanın yeni şəkilləri gəldi, `SCREENS_WAITING`-dən çıxdı) — telefonda bax. Hesabat: `docs/ekran-v2/hesabat-18dek-2/S2_YEKUN.md`.

### Qulaqla yoxlanacaq səslər: -17 LUFS ətrafı (sahib, 18 Dek 2026: qulaqla yoxlanmadan yenidən yazılmır)
Hədd -16 LUFS-dir. `relevel-audio.py` bunları ≥1 LU qaldıra bilmir (pik həddi). Sahib dinləyib “sakitdir” desə, yalnız o sətir `tts-generate --only <id> --force` ilə yenidən yazılır.
- [ ] `unit6/strangerF_67d9a2df40` -17.5: “Hello! Coffee or tea?” (u6d8_c04)
- [ ] `unit6/strangerF_79babc597a` -17.7: “Milk?” (b6_d2_p1 təkrar, u6d4_c08 təkrar)
- [ ] `unit6/strangerF_b6737f2080` -17.5: “Great!” (u6d5_c02)
- [ ] `unit6/strangerF_f323c8c940` -17.7: “Coffee?” (b6_d1_p2 təkrar)
- [ ] `unit6/strangerM_0b0d7fa8ee` -17.3: indi heç bir sətir işlətmir (köhnə fayl)
- [ ] `assets/audio/strangerM_4292ea153f` -17.1: “Hi!” (u2d5_c07 təkrar)
- [ ] `unit6/narrator_d9795c4c2c` -17.1: yanlış cavab variantı (diktor)
- [ ] **18 Dek — Məntiq düzəlişləri (2-ci yoxlama, `docs/ekran-v2/MENTIQ_AUDITI_18DEK.md`):** Bölmə 1–3-də İlora və Lamir artıq yad adam rolunu oynamır — müəllim, yeni tanış, başqa ölkədən olan adam adsız qadın/kişi səsidir (dairəvi boz avatar). Qulaqla yoxla: Bölmə 2 və 3-də söhbətlərdə iki yad adam fərqli səslə (qadın/kişi) danışır; “My name is Ivan / Hans / Samir” kişi səsidir. L1 d4_c05: masada Lamir, Nora, İlora (ofisiant çay almır). Bölmə 6: “Çay, yoxsa qəhvə?” kimi tapşırıqlarda hansını seçsən düzdür. Dərs 3, tapşırıq 10: yeni tanış “I'm Mina” deyir (əvvəl Nora idi). Məntiq yoxlaması 5-ci dövrdə qalıb — davamı: `docs/ekran-v2/mentiq5/DAVAM_ET.md`. 6 yeni səs pik səbəbindən normadan 0.1–0.9 LU sakitdir (siyahı: `docs/ekran-v2/MENTIQ_AUDITI_18DEK.md` “Düzəlişlər”) — qulaqla yoxla.
- [ ] **18 Dek — Kafe işçisi (əvvəl “Ofisiant”):** Bölmə 1 Dərs 4 S3 (d4_c12) kafedədir, rol kartında “Kafe işçisi”, danışan önlüklü kişi, səsi kişi səsidir, ağzı səslə tərpənir; Bölmə 6 Dərs 4 “Cheese?” da kişi səsi ilə (ilk dəfə səs yüklənir). Nora: L1 seçimi, W1 başlığı.

### 🆕 18 dekabr — Tələffüz 2-ci mərhələ: ortaq baza və yeni oxunuş görünüşü (yalnız kodla və check-all ilə yoxlanıb; telefonda və brauzerdə baxılmayıb, səs dinlənməyib)
- [ ] Yeni söz kartı (məs. Bölmə 5, umbrella): oxunuş “am-BRE-lə” — vurğulu heca qalın; **th / dh / w / ng** narıncı, açıq fonda, altdan xətt.
- [ ] Böyük **İ**-nin nöqtəsi qalın şriftdə görünür (məs. “Tİİ-çər”, “**th**ər-TİİN”); “TII” kimi görünürsə, de (`STANDART_EN.md` §5).
- [ ] “Dinlə və təkrarla”: əvvəl görünməyən vurğular indi narıncıdır (This is my **fa**ther, It’s de**li**cious, Seven…, -teen).
- [ ] Əlifba lövhəsi (Bölmə 2): W hərfinin “DA-bəl-yuu” yazısı xanaya sığır.
- [ ] Söz pəncərəsi və Lüğətim: oxunuş eyni görünüşdədir.

### 🆕 17 dekabr (8) — Sürüşmə mərhələ 2: izah hissələrə bölünür, kəsik mətn yoxdur (yalnız brauzerdə yoxlanıb, 5 ölçü; hesabat `docs/ekran-v2/vizual/audit/SURUSME_360x640.md` §7)
- [ ] **Müəllim izahı, kiçik telefon** (məs. Bölmə 6 Dərs 7 “What's your favorite food?” izahı): sığmayanda yuxarıda “1/2” görünür, alt düymə “Davam et”; 2-ci hissədə “← 2/2” — oxla geri qayıtmaq olur; “Başa düşdüm” yalnız son hissədədir. Mətnin heç biri itməyib.
- [ ] **Yeni söz kartı, kiçik telefon** (Bölmə 1 Dərs 7 “Sorry? I don't understand.”): 1/2 məna + qısa forma, 2/2 söz-söz hissələri.
- [ ] **Forma kartları** (“My favorite food is cake.”, “Lamir's bag / Tessa's cup / Ilora's key”): sığırsa bir sırada, sığmasa 2 sütun, o da sığmasa alt-alta (▶ mətnin yanında); tam ölçüdə, “…” yoxdur.
- [ ] **“Diqqət” ayrıca hissə** (Bölmə 6 Dərs 2 “Sevirəm / sevmirəm”, kiçik telefon): son hissədə yalnız başlıq və “Diqqət” qutusu — boş görünmür, oxunur.
- [ ] **Söz-söz seqmentləri** (“understand”, “umbrella”, “sualı qurur, ayrıca tərcümə olunmur”): söz kəsilmir, xırdalanmır; uzun söz geniş seqment alır, sığmayanda ikinci sıraya keçir. Toxunanda ağ seçim düzgün sözün üstünə gedir.
- [ ] **Səs kartı:** “Tessa · 0:07” adın yanında, altında “Video zəng”; ad uzundursa (“Dostun”) “Üz-üzə · 0:04” alt sətirdə. Heç yerdə “…” yoxdur.
- [ ] **Söhbət və mesaj ekranları** (kiçik telefon): başlıq bir az alçaqdır, “Onlayn” yazısı görünmür, mesajlar arası boşluq kiçikdir; mətn ölçüsü eynidir.
- [ ] **Foto kartı ekranları:** şəkil 120 pt-dan kiçik deyil, aydın görünür.
- [ ] **“Kim nə dedi?”**: yerə qoyulan uzun cümlə iki sətrə keçir, kəsilmir.

### 🆕 17 dekabr (7) — Sürüşmə 360×640: “sıx” addım (yalnız brauzerdə yoxlanıb; hesabat `docs/ekran-v2/vizual/audit/SURUSME_360x640.md`)
- [ ] **Kiçik telefon** (360×640 və ya iPhone SE): dinləmə tapşırığı (məs. Bölmə 2 “Nömrəni yığ”, Bölmə 3 Dərs 5 “Dinlə və seç”) sürüşmür. Başlıq bir az alçaqdır (geri düyməsi 44 pt), alt düymələr bir az kiçikdir, situasiya kartında sənəd ikonu yoxdur. Mətn ölçüsü eynidir; toxunmaq rahat olmalıdır.
- [ ] **Telefon klaviaturası** (“Nömrəni yığ”): “Daxili nömrə” yazısı nömrənin solundadır, düymələr əvvəlki ölçüdədir.
- [ ] **Yoxla → nəticə paneli:** başlıq panel çıxanda böyüyüb sıçramır, panel və düyməsi tam görünür.
- [ ] **Böyük telefon** (390×844, 430×932): heç nə dəyişməyib (brauzerdə piksel-piksel eynidir).
- [ ] **Böyük şrift (əlçatanlıq):** məzmun kəsilmir; sığmayanda səhifə sürüşür (brauzerdə yoxlanmadı).
- [ ] **Danışıq:** “Dinlə və təkrarla” kiçik ekranda mikrofon dairəsi bir az kiçikdir (76 pt), yazılarla üst-üstə düşmür.
- [ ] **Müəllim izahı:** düsturun hissələri (“Can I have + a əşya + please?”) yan-yana görünür. Veb-də hərf-hərf şaquli düzülürdü, telefonda düz olmalı idi.

### 🆕 17 dekabr (6) — “Kömək” ekrandan çıxmır (yalnız brauzerdə yoxlanıb: 128 dinləmə tapşırığı × 5 ölçü, 0 problem)
- [ ] **Uzun başlıq** (məs. Bölmə 2 “Nömrəni yığ”, “DƏRS 1 · 1-Cİ HİSSƏ · DİNLƏMƏ”): “Kömək” yalnız lampa olan dairə kimi görünür, tam ekrandadır. Toxunanda Kömək açılır.
- [ ] **Qısa başlıq** (məs. “DƏRS 4 · DİNLƏMƏ”): “Kömək” əvvəlki kimi yazı ilə görünür.
- [ ] **Ekran oxuyucu (VoiceOver):** başlıq bir dəfə oxunur, dairəvi düymə “Kömək” kimi oxunur.

### 🆕 17 dekabr (5) — L1: çay hərəkəti (yalnız brauzerdə yoxlanıb: kadr-kadr 390×844, 5 ölçüdə sürüşmə 0)
- [ ] **Çayı ver:** çay boşqabdan seçilən adama 0,3 saniyədə kiçik qövslə keçir və masada dayanır; altında kölgə var.
- [ ] **Başqasına ver:** çay bir adamdan o birinə keçir.
- [ ] **Geri götür:** çay boşqaba qayıdır.
- [ ] **Hərəkəti azalt** (telefonun əlçatanlıq ayarı): çay birbaşa yerində görünür, hərəkət etmir.
- [ ] **Sıçrayış yoxdur:** ilk dəfə verəndə səhnə yerindən oynamır. “Əvvəlcə səsi dinlə.” yazısının yeri bu ekranda əvvəldən saxlanır.

### 🆕 17 dekabr (4) — L1: HD masa pozaları, əllər masada, lounge (yalnız brauzerdə yoxlanıb: 5 ölçü, başlanğıc / verilib / Kömək / yoxlandı, sürüşmə 0)
- [ ] **Əllər:** böyük ekranda (6.1″, 6.7″) üç nəfərin əlləri masanın üstündə görünür, barmaqları yarımçıq kəsilmir.
- [ ] **Kiçik ekran (360×640, 375×667):** personajlar bir az aşağı oturur, əlləri masanın arxasında qalır (yarım əl görünmür). Üzlər əvvəlki qədər böyükdür.
- [ ] **Çayın ölçüsü:** masadakı fincan əllərə uyğundur — nə nəhəng, nə oyuncaq kimi.
- [ ] **Yoxladıqdan sonra:** personajlar böyümür, yalnız masa ilə birlikdə aşağı enir. 360-da səhnə özü böyüyür, bu əvvəl də belə idi.
- [ ] **Düz cavab:** Qadının ağzı “Thanks!” deyəndə açılır, başı yerindən oynamır. Təkrarda Lamirin ağzı da açılır.
- [ ] **Fon:** kurs: lounge, kiçik kafe küncü; təkrar: kafe piştaxtası.

### 🆕 17 dekabr (3) — L1: masa ön planda, çay masanın üstündə (vizual audit B; yalnız brauzerdə yoxlanıb: 5 ölçü, başlanğıc / verilib / Kömək / yoxlandı, sürüşmə 0)
- [ ] **Bel xətti:** üç nəfərin heç birində düz kəsik görünmür, kənardakılarda da; masa onların qarşısındadır, üstündə yumşaq kölgə var.
- [ ] **Çayı ver:** çay seçilən adamın qarşısında masanın üstündə durur, altında kölgə var (ağ halqa yoxdur, havada deyil); boşqab solğun nəlbəki kimi yerində qalır.
- [ ] **Geri götür:** adama yenidən toxunanda çay boşqaba qayıdır.
- [ ] **Uzun ekran (6.1″, 6.7″):** masa çox böyümür; personajlar hələ əvvəlki ölçüdədir (HD köməkçilər gələnə qədər), artan yer divara gedir.
- [ ] **Kiçik ekran (360×640):** səhnə sığır, sürüşmə yoxdur; personajların üzü aydındır.

### 🆕 17 dekabr (2) — L1: “Thanks!” öz balonunda, “Hamısı”, səhnənin ölçüsü (yalnız brauzerdə yoxlanıb: 360×640, 360×740, 375×667, 390×844, 430×932)
- [ ] **Düz cavab:** “Thanks!” Qadının öz balonunda görünür (bənövşəyi), səs bitən kimi “I'm not great.” geri qayıdır. Balonun ölçüsü dəyişmir, Qadın yerindən oynamır; gülən poza səs bitəndə neytrala qayıdır. Sürəti 0.5x edib yoxla: “Thanks!” səs bitənə qədər qalır. ✓ işarəsi dəyişmir.
- [ ] **“▶ Hamısı”** (səhnənin sağ aşağı küncü): üç nəfər soldan sağa, aralarında qısa fasilə ilə danışır; danışanın balonu bənövşəyi olur; sona qədər dinlənən hər sətir ✓ alır. Çalarkən düymə “■ Dayan” olur (ölçüsü dəyişmir), toxunanda dayanır.
- [ ] **Çalarkən bir balona toxun:** ardıcıllıq dayanır, yalnız o adam danışır. **Sürət düyməsi:** danışan adam yeni sürətlə yenidən başlayır və ardıcıllıq davam edir.
- [ ] **Kömək → “Variantları azalt”:** İlora solğunlaşır, amma şəffaf deyil (arxasındakı əşyalar görünmür); boş səs balonu yoxdur. “Hamısı” onu atlayır, iki nəfər bəs edir.
- [ ] **Uzun ekran (məs. 6.1″, 6.7″):** səhnə əvvəlkindən hündürdür, üstdə/altda boşluq azdır; personajlar əvvəlki ölçüdədir (keyfiyyət üçün), artan yer balonların üstündəki divardır. Kiçik ekranda (SE) heç nə dəyişmir, səhifə sürüşmür.
- [ ] **R1 (Dərs 4, tapşırıq 2 və 7):** uzun ekranda lövhə də böyüyür; qeydlər və qonaqlar sığır.

### 🆕 17 dekabr — L1 düzəlişləri və ortaq panellər (sahibin qərarları; yalnız brauzerdə yoxlanıb, 360/375/390/430)
- [ ] **L1, Kömək → “Variantları azalt”:** sönən adamın balonuna toxunanda heç nə çalmır. Sonuncu dinlədiyin o idisə, sürət düyməsi (1x → 0.75x) da onu çalmır. Qalan iki nəfəri dinləmək Yoxla üçün bəs edir.
- [ ] **L1, Kömək → səhv → “Yenidən cəhd et”:** məşqdə də sönən adam sönük qalır.
- [ ] **L1, düz cavabdan sonra “Thanks!” gəlməmiş paneldəki ▶-a tez toxun:** “Thanks!” sənin ▶ səsini kəsmir.
- [ ] **Panel açıq olanda (L1, W1):** yuxarıdakı tapşırıq sətirləri tam gizlənir, yarımçıq görünmür. Paneli aşağı salanda və ya məşqə keçəndə geri gəlir.
- [ ] **Məşqdə düz cavab (məşqi olan V2 ekranları: R1, W1, L1; sonra gələn V2 ekranları da eyni paneli alacaq):** boz panel, başlıq “Bu dəfə düzdür!”, mətn “Bu, məşqdir. Nəticən dəyişmir.” Titrəmə və uğur səsi yoxdur.
- [ ] **“Mətnlə davam et”dən sonra (bütün dinləmə ekranları, köhnələr də):** başlıq “Yoxlanmadı”. L1-də düz: “Çayı düzgün adama verdin. Mətni gördüyün üçün dinləmə yoxlanmadı.” Başqa dinləmə tapşırığında düz: “Cavabın düzdür. Mətni gördüyün üçün dinləmə yoxlanmadı.” Səhv: yalnız “Mətni gördüyün üçün dinləmə yoxlanmadı.” Səs problemi (“İndi dinləyə bilmirəm”) öz köhnə mətni ilə qalır.
- [ ] **“Söhbəti tamamla” (köhnə ekran, məs. Bölmə 2 · Dərs 1):** səhv sözlü sətirdə ▶ yoxdur; düz sətirlərdə ▶ var.

### 🆕 16 dekabr — Yeni V2 ekranı L1 “Dinlə və et — Kimə?” (pilot: Dərs 4, tapşırıq 5 “Çayı ona ver”)
Masa ətrafında üç nəfər. Hər balonun ▶ düyməsi o adamın sətrini **öz səsi ilə** çalır. Çayı özünü yaxşı hiss etməyənə ver. Yalnız brauzerdə yoxlanıb (360/375/390/430).
- [ ] **Dinləmə:** üç balonun hər birinə toxun. Danışanın balonu bənövşəyi olur, sətir bitəndə balonda ✓ çıxır. Səslər: kişi səsi, qadın səsi, İloranın səsi. Üçü də dinlənməyincə Yoxla sönük qalır.
- [ ] **Vermək:** adama toxun, çay onun qabağına keçir. Yenidən toxunanda (və ya boşqaba toxunanda) geri qayıdır. Başqa adama toxunanda çay ona keçir.
- [ ] **Sürət (1x → 0.75x → …):** sonuncu dinlənən sətir yeni sürətlə yenidən çalır.
- [ ] **Düz cavab:** “Əla!”, üç balonda mətn açılır. Qadın öz səsi ilə “Thanks!” deyir. Paneldəki ▶ “I'm not great.” cümləsini diktorla oxuyur. Səhnə panelin üstünə qalxır, çay görünür.
- [ ] **İlk səhv:** “Bir daha baxaq” yalnız seçdiyin adam haqqında danışır. Düz adam deyilmir, mətnlər açılmır. → **Yenidən cəhd et** (MƏŞQ). Məşqdə yenə səhv olanda boz “Doğru yer buradır” çıxır, çay Qadına keçir, onun ətrafında qırıq narıncı xətt olur.
- [ ] **Kömək:** 1) ipucu; 2) “Variantları azalt” → İlora sönür, “Bir nəfər söndü. Səsdə “not” sözü varmı? Diqqətlə dinlə.” İki nəfəri dinləmək bəs edir. Düz cavab “Düzgündür · Köməklə” olur. 3) “Mətnlə davam et” → balonlarda mətn görünür, nəticə “Yoxlanmadı”.
- [ ] **Telefonun səsi bağlı / səs açılmır:** “Yenidən dinlə” sonuncu adamın sətrini təkrar çalır.
- [ ] **Kiçik telefon (SE):** səhnə kiçilir, səhifə sürüşmür, balonlar başları örtmür.
- [ ] **Dərsin sonundakı təkrar** (səhv etmisənsə): kafe, su, hədəf Lamirdir (“I'm not great.” oğlan səsi ilə).

### 🆕 16 dekabr — Nəticə paneli: C variantı (bütün ekranlar; söhbət hissəsi yalnız çatlarda)
- [ ] **Kiçik telefon (iPhone SE kimi):** cavabdan sonra panel daha yığcamdır (başlıq bir az kiçik, boşluqlar az; mətn, ikon və “Davam et” eyni ölçüdə). Söhbət özü yuxarı qalxır: öz cavabın, onun ▶ düyməsi və qonşunun 😊 reaksiyası panelin üstündə tam görünür. Boş “Cavabını yaz” sahəsi gizlənir.
- [ ] **Böyük telefon:** panel əvvəlki rahat boşluqlarla qalır, heç nə dəyişməməlidir.
- [ ] **Bir hissə qaldı → Qalanını yaz:** sahə yenidən açılır, ilk mesaj söhbətdə qalır. **Məşq (Yenidən cəhd et):** sahə qayıdır. **Yoxlanmadı:** sahə yazınla qayıdır.
- [ ] **Köhnə ekranlar kiçik telefonda (360×640) da dəyişib:** panel ortaq olduğu üçün altında 440 pt-dən az yer qalan hər panel yığcamlaşır — imtahan, canlı söhbətdə “Bir daha baxaq”, zəng, “Yoxlanmadı”, köhnə dərslər. Hər birində mətn oxunaqlıdırmı, heç bir düymə yarımçıq deyilmi, panel içində sürüşmə yoxdurmu? Brauzerdə yalnız W1, R1 və Dərs 3-ün köhnə çatı (d3_c12) yoxlandı.
- [ ] **Panel açılarkən** kiçik telefonda böyük → kiçik “atılma” görünməməlidir (ilk ölçü görünmədən alınır).
- [ ] **Klaviatura:** cavab göndərib klaviatura bağlananda söhbət yenə panelin üstünə qalxırmı (yuxarı “atılmır”)?

### 🆕 16 dekabr — W1: yaşıl “TƏLƏFFÜZÜ DİNLƏ” kartı çıxdı (sahibin qərarı; yalnız W1)
Kartın işini çatdakı balonların ▶ düyməsi görür (diktor). R1, canlı söhbət, köhnə çatlar və başqa ekranlarda kart qalır.
- [ ] **Düz cavab:** balonun altındakı ▶ sənin cümləni **diktorla** oxuyur (qonşunun səsi yox). Kiçik telefonda (360–375) qonşunun səsli mesajı artıq tam görünür.
- [ ] **Qəbul edilən yazı səhvi** (məs. “thamks”): ▶ düzəldilmiş cümləni oxuyur (“thanks”). **Partial** (“im fine…”): ▶ “I'm fine…” oxuyur, paneldə düzəliş kartı qalır.
- [ ] **Bir hissə qaldı → Qalanını yaz:** yoxlamadan sonra **hər iki mesajın öz ▶** düyməsi var, hər biri yalnız öz mesajını oxuyur; mesajlar göndərildiyi sırada qalır. Yoxlamadan əvvəl ilk mesajda ▶ yoxdur.
- [ ] **Məşqdə səhv:** boz NÜMUNƏ qutusu və onun ▶ düyməsi yerindədir.
- [ ] **Səhv cavab — bütün çatlarda** (sahibin qərarı, 16 Dek): səhv cavabın (məşqdəki səhv də) balonunun altında ▶ **yoxdur** — diktor səhv cümləni oxumur; vaxt və ✓ qalır. Düzgün forma paneldə öz ▶ ilə var. Düz və partial cavabda ▶ qalır. Bax: W1, köhnə çat (Dərs 3), “İki mesaj yaz” (Dərs 8 — yalnız səhv mesajın ▶ düyməsi yox olur).

### 🆕 16 dekabr — BilTalk loqosu tətbiq ikonu oldu (sahibin seçimi, variant 4)
Mənbə SVG-lər: `docs/brand/loqo/BilTalk-01..06.svg`. İkonların SVG-ləri və önizləmə: `docs/brand/tetbiq_ikonu/`. Profil şəkilləri: `docs/brand/profil/`.
- `assets/images/icon.png` (1024, şəffaflıqsız): tünd #2A1B4A fon, rəngli B. Android adaptiv ikon: foreground (B, təhlükəsiz dairənin içində), background (#2A1B4A), monochrome (ağ B). `favicon.png` (48): tünd yumru kvadrat.
- `app.json`: ad “BirTalk” → **“BilTalk”**, adaptiv `backgroundColor` #2A1B4A, iki icazə mətnində “BirTalk” → “BilTalk”. Splash (`splash-icon.png`, #208AEF) **dəyişməyib** — sahib istəsə ayrıca edilir.
- [ ] **Expo Go ikonu göstərmir.** İkon və ad yalnız ayrıca build-də (EAS / APK) telefonda görünür — o vaxt yoxlanmalı: ana ekranda ikon, Android-də dairə/squircle kəsilməsi, “Themed icons” (monochrome).

### 🆕 16 dekabr — Yeni V2 ekranı W1 “Səsli mesaja yaz” (pilot: Dərs 4, tapşırıq 9), 2-ci raund
Açar R1 ilə eynidir (`SCREENS_ON[1]`). Orijinal dərs faylı dəyişmədi. Codex üçün: `docs/previews/ekranlar/CODEX_MUZAKIRE_W1.md` və `CODEX_MUZAKIRE_W1_2.md`.
- [ ] **Görünüş:** başlıq yoxdur, çip “DƏRS 4 · YAZI”, altında qalın sətir. Çat başlığında qonşunun (bun) üzü dairədə — ağzı bağlı, təbəssümlü (`bun_neutral.webp`), baş ölçülərək mərkəzlənib (saç və çənə tam görünür), “Qonşu · Onlayn”, Kömək başlıqda. Səsli mesaj kartında avatar yoxdur, ▶ ayrıca bənövşəyidir. “Yoxla” yoxdur. Telefonda üz bulanıq görünürmü?
- [ ] **Dinləmədən göndərmək olmur** (↑ boz, klaviaturanın “Göndər”i işləmir, “Əvvəlcə səsi dinlə.”). Səsin yarısında da göndərilmir. ▶ bitəndən sonra ↑ bənövşəyi.
- [ ] **Göndər:** balon söhbətə düşür, sahə dərhal boşalır və göndərmə bitənə qədər yazmaq olmur; ↑-ə iki dəfə tez bas → bir nəticə. Göndərən kimi dərsdən çıx → çökmə və ya ikinci nəticə olmamalıdır.
- [ ] **Düz:** balon yaşıl, 😊, qonşunun mesajının mətni açılır, “Əla!”. Aşağıdakı yaşıl kartda **sənin yazdığın cümlə** var, diktor oxuyur (qonşunun səsi yox). Yazı səhvin varsa, kartda düzəldilmiş forması.
- [ ] **Bir hissə qaldı:** yalnız “I'm fine, thanks.” yaz → narıncı “Bir hissə qaldı!”, ✓ Halını dedin. ○ Onun da halını soruş. “Qalanını yaz” → ilk mesaj söhbətdə qalır, sahə boş (“Qalanını yaz”), “And you?” yaz → “Əla!”, hər iki balon yaşıl. XP bir dəfə artır.
- [ ] **Tərs sıra:** əvvəl “And you?” → ✓ Onun halını soruşdun ○ Öz halını de.; sonra “I'm fine, thanks.” → “Əla!”, kart “I'm fine, thanks. And you?” oxuyur.
- [ ] **Bir hissə qaldı → Davam et:** növbəti tapşırığa keçir, tapşırıq səhv kimi dərsin sonunda yenə gəlir. Klaviatura açıq ikən ilk mesaj, sahə və panel bir-birini örtürmü?
- [ ] **Qrammatika səhvi** (“I fine. And you?”) “Bir hissə qaldı” vermir — adi səhv panelidir.
- [ ] **İlk səhv** (məs. “Bye!”): qırmızı balon, “Bir daha baxaq” + “Öz halını de, sonra onun da halını soruş.” “And you?” heç yerdə görünmür. “Yenidən cəhd et” → “MƏŞQ”. Məşqdə səhv → boz “Belə yaza bilərsən” + NÜMUNƏ ▶. Məşqdə kiçik səhv (məs. “im fine thanks and you”) → boz “Fikrin aydındır!” + “Bu, məşqdir…” + düzəliş, “Sabah” sözü yoxdur, vibrasiya yoxdur. Məşqdə düz → “Düzgündür”. XP, səhv yaddaşı, təkrar növbəsi məşqdən dəyişmir; tapşırıq dərsin sonunda yenə gəlir.
- [ ] **Məşqdə yoxlanmayan mətn** (“asdf”): “Yoxlanmadı”, düymə “Davam et”, qonşu “yazır…” göstərmir, nəticə dəyişmir. (Brauzerdə bu yol yoxlanmadı.)
- [ ] **İndi dinləyə bilmirəm:** tapşırıq keçmir — qonşunun mesajının mətni açılır, “Mətn göstərildi. Dinləmə qiymətləndirilmir.”, yazıb göndərirsən, düz → “Əla!” (Köməklə deyil). Kömək → “Mətnlə davam et” də eyni. Səs texniki səbəbdən açılmayanda da mətnlə davam etmək olur.
- [ ] **Kömək:** ipucu → “İlk sözü göstər” (I'm) → “Nümunəni göstər” (▶ diktor) → “Yazmağa qayıt”. “İlk sözü göstər” və ya nümunədən sonra düz cavab “Köməklə”; tək ipucu ilə “Əla!” qalır.
- [ ] **Təkrar versiyası** (dərsin sonunda): eyni davranış, eyni qısa izahlar.
- [ ] **Statistika:** tapşırıqdan sonra **yazı** bacarığı dəyişir, dinləmə yox.
- [ ] **Köhnə çatlar** (məs. Dərs 3): göndərəndən sonra sahə boşalır; göndərmə vaxtı (~0,6 san) Kömək gizlənir, Yoxla bağlıdır; sahə artıq qırmızı/yaşıl olmur; yaşıl kart yazı səhvi düzəldilmiş cümləni oxuyur; yoxlanmayan cavabda mətn sahəyə qayıdır.
- [ ] **Klaviatura:** sahəyə toxunanda klaviatura səsli mesajı, ilk mesajı və sahəni örtürmü? (Brauzerdə yoxlana bilmir.)
- [ ] **Kiçik ekran:** cavabdan əvvəl sürüşmür (brauzerdə 360×640…430×932). 360 px-də nəticə paneli öz balonunu və ▶-i örtür (köhnə ekranlardakı kimi).

### 🆕 16 dekabr — Yeni V2 ekranı R1 “Oxu və et” (pilot: Dərs 4, tapşırıq 2 və 7)
Açar: `src/config/screensPilot.ts` (`SCREENS_ON[1]`). Orijinal dərs faylı dəyişmədi. Codex üçün: `docs/previews/ekranlar/CODEX_MUZAKIRE_R1.md`.
- [ ] **Tapşırıq 2 “Qeydləri qonaqlara ver”:** böyük başlıq yoxdur, çipdə “DƏRS 4 · OXU”, altında 2 sətir. Yuxarıda 3 qonaq (Ali qapıda, boş ad kartlı qonaq, “I'm Nora.”), aşağıda mantar lövhədə 3 qeyd. Qeydə toxun → qonağa toxun → qeyd qonağın altına asılır; asılmış qeydə toxunanda lövhəyə qayıdır. Hər qonağa qeyd verilənə qədər “Yoxla” bağlıdır.
- [ ] **İlk səhv:** “Bir daha baxaq” — yalnız istiqamət (“Ali qapıdan indicə girir…”). Düz cavab heç yerdə görünmür: qonaqlarda yaşıl/qırmızı çərçivə yoxdur, “Mənə başa sal” yoxdur. Əsas düymə “Yenidən cəhd et”, kiçik düymə “Davam et”. **Düz:** “Əla!”, 3 qeydi diktorla dinləmək olur.
- [ ] **Dərhal məşq (“Yenidən cəhd et”):** qeydlər lövhəyə başqa sırada qayıdır, çipin yanında boz “MƏŞQ” görünür, Kömək düyməsi yoxdur. Məşqdə düz → “Düzgündür” + “Bu, məşqdir. Nəticən dəyişmir.” Məşqdə yenə səhv → boz “Doğru yer buradır”, qeydlər düz qonaqlara keçir, indi “Mənə başa sal” açılır; səhv titrəməsi olmur. Hər iki halda tapşırıq dərsin sonunda yenə gəlməlidir (ilk səhv qeyddə qalır), XP məşqə görə artmamalıdır.
- [ ] **Asılmış qeydi geri götür:** qeydin aşağı hissəsinə toxun — lövhəyə qayıtmalıdır (brauzerdə bu hissə əvvəl işləmirdi, düzəldi). Lövhədən qeyd seçib asılmış qeydə toxunsan, yeni qeyd həmin qonağa keçir.
- [ ] **Kömək 3 pillə (tapşırıq 2):** 1) ipucu; 2) “Bir qeydi ver” — Hello! özü Aliyə keçir, Ali solğun olur, ✓ çıxır, ona başqa qeyd vermək olmur; 3) “Qeydlərin mənasını göstər” — lövhədəki qeydlərin altında bənövşəyi mənası çıxır, səs çalmır. 2-ci və ya 3-cü pillədən sonra düz cavab “Düzgündür” + “Köməklə” olur.
- [ ] **Tapşırıq 7 “Cavabsız qalan sual”:** masadakı telefonda “Kurs” çatı, 3 mesaj. İloranın mesajı düzdür. Kömək → “Variantları azalt” **həmişə Noranın mesajını** söndürür (bir neçə dəfə açıb yoxla), cavab “Köməklə” yazılır. İlk səhvdə də cavab görünmür, məşq tapşırıq 2-dəki kimidir. Heç bir mesaj səsli oxunmur.
- [ ] **Ölçü:** kiçik telefonda (iPhone SE) ekran sürüşmür (brauzerdə 360×640, 375×667, 430×932-də sürüşmədi). Şəkillər bulanıq görünürmü (fiqurlar ~420 px mənbədir; HD poz gələndə dəyişir)?
- [ ] **Təkrar versiyalar** (səhv edəndə dərsin sonunda): “Ziyafət bitir…” (Goodbye! / You too! / I'm fine, thanks.) və “Ziyafət” çatı (Lamir, Nora, İlora; cavabsız qalan Lamirin “Hi, Nora! How are you?” sualı). Burada məşq yoxdur: səhvdə düz cavab dərhal göstərilir. Kömək 2-ci pillədə Goodbye! Aliyə keçir.
- [ ] **Böyük sistem şrifti və kiçik Android:** hər iki tapşırıq, Kömək 3-cü pillə açıq halda da, sürüşmədən sığırmı? (Brauzerdə 360×640, 375×667, 430×932-də cavabdan əvvəlki bütün hallar sürüşmədi; nəticə paneli açılanda arxadakı kart köhnə ekranlardakı kimi sürüşə bilir.)
- [ ] **Danışan üz (d4_c10):** ağız cədvəli yenidən quruldu (qurulma hər dəfə bir az fərqli nəticə verirdi — düzəldi). Ağız əvvəlki kimi səslə gedirmi?

### 🆕 16 dekabr — Danışan üz (pilot: Dərs 4, tapşırıq 10 “Səslə cavab ver”)
- [ ] **Ağız səslə gedirmi:** ▶ bas — İloranın ağzı “How are you?” ilə açılıb-bağlanır, səs bitəndə bağlanır. Gecikmə hiss olunurmu (ağız səsdən qabaq/geri)? 0.5x və 1.25x-də də yoxla.
- [ ] **Göz qırpma və nəfəs:** 2,5–5 saniyədən bir qırpır, bəzən iki dəfə; nəfəs çox az hiss olunur. “Hərəkəti azalt” açıqdırsa üz tam sakit qalmalıdır.
- [ ] **Ölçü:** böyük telefonda üz görünür; kiçik ekranda (iPhone SE kimi) üz göstərilmir, ekran sürüşmür (brauzerdə 360×640 və 375×667-də belə idi).
- [ ] **Düz cavabdan sonra** İlora gülümsəyir (brauzerdə yoxlanmadı — səs tanıma orada yoxdur).

### 🆕 16 dekabr — Açıq qalan 4 səhv bağlandı
- [ ] **Şəkilsiz “Səhnədə tap” (14 tapşırıq, U1 D6/D8, U2 D1b/D3a/D3b/D3c/D7a):** başlıq “Düzünü seç” görünür (şəkil gələndə özü “Səhnədə tap”a qayıdır). U2-nin 8 mətnində “Şəkildə … tap” yerinə “Həmin … seç” yazılıb. Variantlar siyahı kimi düz görünürmü?
- [ ] **U2 Dərs 2 təkrarı (b2_d2_p1):** nömrələr artıq tamdır — “zero five zero, three two one, four five, six seven” və “zero five five, two one nine, zero three, eight eight”. Diktorun mövcud səsi çalır (yeni səs yazılmadı, 2 köhnə qısa səs tətbiqdən çıxdı).

### 🆕 15 dekabr — Tapşırıq 2 icrası (hesabat: `docs/ekran-v2/is/agilli/tapsiriq2/ICRA_HESABATI.md`)
- [ ] **Sıra xəritəsi:** 4 dərsi açın: U2 D1, U3 D3a, U5 D3, U5 imtahanı. Tapşırıq nömrələri 1, 2, 3… ardıcıl getməlidir. Köçürülən tapşırıq düz yerdə olmalıdır (`src/data/lessonOrderMap.json`).
- [ ] **Yarımçıq dərs:** dərsi yarıda bağlayın, yenidən açın. Dərs normal açılmalıdır, irəliləmə və XP itməməlidir.
- [ ] **Tessa yoxdur (U1–U3):** "Kim nə dedi?" ekranlarında 3-cü adam neytral avatarla görünür (Tessanın şəkli yox). Səs adsız qadının səsidir.
  - Baxın: d3_c13 "You too.", d5_c06 "Please.", u2d1a_c08 "Zero, please.", u2d4_c16 "double L".
  - 16 yeni səsə qulaq asın. 3-ü əvvəl sakit idi və düzəldildi: "Thanks! — You're welcome." (u2d2_c10), "B, M…" (u2d3b_c12), "Two, please. Thank you!" (u2d1a_c08 review).
- [ ] **İmtahan mərhələ 1:** U1–U6 imtahanlarında dəyişən 14 tapşırıq.
  - Ekrana sığırmı: 4 sahəli forma u2x_c04, iki sətirli çat u5x_c12 və u6x_c14.
  - Uzun cavabla klaviatura ekranı örtürmü?
  - Natamam cavab yazın, məs. u2x_c11-də yalnız e-poçt. "Nömrəni də yaz." görünməlidir.

### 🆕 15 dekabr — Tətbiqdə 3D şəkil qalmadı (sahibin qərarı)
- [ ] **Bili maskotu:** Ana ekranın başlığında, dərs sonunda (complete), məşqdə (practice), qısa sessiyada və səsli söhbətin başlığında 2D Bili görünməlidir. Tülkü və ya 3D baş olmamalıdır.
- [ ] **Onboarding:** salam, məqsəd və plan səhifələrində Bili var, boş çərçivə yoxdur.
- [ ] **Ana ekran kartları:** modul kartlarında şəkil yoxdur, mətn narıncı xəttə dəymir. Kiçik ekranda da yoxlayın.
- [ ] **Dərs lövhəsi və səhnələr:** lövhə kodla çəkilir. Şəkilsiz səhnələrdə boş kvadrat görünməməlidir.
- Silinənlər: 110 şəkil (11.3 MB) və 2 komponent. Yeni olanlar: `assets/mascot/bili_{normal,happy,sad,head}.webp` (~65 KB).
- Skriptlə yoxlanıb: check-all, tsc (6 köhnə xəta), onboarding testi. Telefonda yoxlanmayıb.

### 🆕 15 dekabr — Codex-in tapdıqları düzəldi (o biri söhbət, səs fayllarına toxunulmayıb)
- [ ] **7-ci dərs bitir (ən vacib):** hər bölmənin 7-ci dərsində, məsələn Bölmə 5 “Çətirin məndədir!” və ya Bölmə 6-nın 7-ci dərsində, bütün tapşırıqlara yazaraq və seçərək cavab verin. Dərs bitməli, XP verilməli, növbəti dərs açılmalıdır.
  - Əvvəl bu dərslərin heç biri bitmirdi: yazılı və seçim cavabları qeyd olunmurdu.
  - Səbəb: köhnə paketin 7-ci dərsi üçün yazılmış “yalnız səslə” qaydası (e75f40c) hər bölmənin 7-ci dərsinə də tətbiq olunurdu.
  - Düzəliş `userStore.recordTask`-dadır: qayda indi yalnız köhnə paketin danışıq kartlarına aiddir. Bal, XP və bonus dəyişməyib.
  - Skriptlə yoxlanıb (`check-progression`, 6 bölmənin 7-ci dərsi), telefonda yox.
- [ ] **Son kartın cavabı itmir:** dərsin son kartında cavab verib dərhal keçin, məsələn “Bir hissə qaldı” → “Belə saxla”. Nəticə ekranı və bacarıq halqası son cavabı da göstərməlidir.
  - `update()` artıq cavabı dərhal yazır. React 19 ilə sınaqla xəta təsdiqləndi və düzəldi (`check-design-lesson`). Telefonda yoxlanmayıb.
- **Açıq qalan (bu gün əlçatan deyil):** son kartda səhvdən dərhal sonra keçid olsa, təkrar (retry) növbəsi boş görünə bilər (`next` `queue`-nu köhnə halda oxuyur). V2-də düzəlməlidir: `docs/ekran-v2/V2_QEBUL_SSENARILERI.md`, ssenari 25.
- **check-all:**
  - GitHub-da bu branch-ın hər push-u qırmızı idi. Səbəb: `check-onboarding-flow`-un saxta react-native modulunda `ScrollView` yox idi. Bu kompüterdə isə yoxlama “paket yoxdur” kimi görünürdü və diqqətdən qaçırdı.
  - Düzəldi. GitHub yenə yaşıldır.
  - AGENTS 10-a qeyd: yaşıl = “0 səhv” **və** “0 paket yoxdur”.
  - ⚠ Bu kompüterdə repo-da `node_modules` yoxdur. 3 yoxlama (`check-progression`, `check-vocabulary-persistence`, `check-onboarding-flow`) burada yalnız paketlər repo-dan kənar qovluğa qurulub `NODE_PATH` ilə veriləndə işləyir. Bu sessiyada belə işlədildi: 55 keçdi, 0 səhv, 0 paket yoxdur.
- **V2 sənədləri:**
  - TEXNIKI §12 və PILOT: kodu Claude yazır, Codex `CODEX_MUZAKIRE_<ad>.md` ilə müzakirə edir.
  - Xəritəyə EKR-3 tətbiq olundu (S3 = 2 qiymətli növbə: u5d8_c06, u6d8_c07, u3d2b_c13).
  - EKR-4c: u5d7_c07 → S1.ozun (sərbəst yer, yazılı əkiz qalır).
  - u6d2_c07: “Milk?” qəbul olunmur, Tessa “Sorry?” deyir (sahib, 15 Dek).
  - Saylar yenidən hesablandı: danışıq 202, yazı 154, U5 35/25/25/23.
  - Yeni sənəd `docs/ekran-v2/V2_QEBUL_SSENARILERI.md`: 30 ssenari və risklər. Codex cavabı `CODEX_MUZAKIRE_6_EKRAN.md`-in sonundadır.
- **Səs söhbətinə (xəritə yoxlaması):** `docs/ekran-v2/is/map/check.cjs` indi repo-dan işləyir: `node docs/ekran-v2/is/map/check.cjs all`. Nəticə 307 xətadır, səs düzəlişi B-dən əvvəl 159 idi.
  - 306-sı xəritədəki “mövcud səs” işarələridir: strangerF/M (304) və girl (2) sətirlərinin faylı artıq başqa səsdədir.
  - Biri u4d6_c13-də öyrədilməmiş “Lina” sözüdür.
  - Xəritə V2-də istifadə olunmazdan əvvəl bu işarələr yeni manifestə görə yenilənməlidir. Bu iş səs söhbətinindir.
- **Yoxlama:** bütün dəyişiklikləri bir Opus agenti yoxladı. Onun tapdıqları da düzəldildi:
  - u6d8_c07-də bağlanış “OK! 😊” oldu;
  - u6d2_c07 review-da “Sorry?” əlavə olundu;
  - u5d7_c07-nin qəbul siyahıları bərabərləşdi;
  - təkrardakı proxy sorğusu 199 → 196 oldu;
  - `check-design-lesson` daha güclü oldu.

### 🆕 15 dekabr — Səs düzəlişi B: hər sətir öz personajının səsi ilə (189 yeni səs)
- **Nə edildi:** 186 yeni səs (144-ü tətbiqin içində, Bölmə 1–4, ≈4.3 MB; 20-si Bölmə 5, 22-si Bölmə 6 — yüklənir) + 3 V2 səsi (`audio/v2-staging/`, tətbiqə qoşulmayıb). Fayllar: 306fad0; 5 pis səs təkrar yazıldı: 9d48e39. `REMOTE_AUDIO_BASE` = 306fad0.
- “Söhbəti sırala”da sətirlər (çiplər) diktorla oxunur; yerinə qoyulmuş sətir öz personajının səsi ilə yalnız **Yoxla**-dan sonra çalır. İmtahanda və Bacarıq yoxlamasında çiplər səssizdir.
- Canlı söhbətdə “Sorry?” tərəfin öz səsi ilə çalır. Adı çəkilməyən adamlar default qadın səsi ilə (kişi olduğu yazılıbsa kişi səsi). 3 kartda “Dostun” yerinə “Yeni tanış”; 6 Tessa söhbətində Tessanın şəkli.
- Whisper ilə yoxlandı (telefonda yox). 5 səs pis idi, təkrar yazıldı (SPOKEN_ID, `build-audio-manifest.cjs`). Biri tam keçmədi: strangerF “Hello! Do you speak Azerbaijani?” (small.en düz, base.en “Azerbaijan”) — **qulaqla dinlə**.
- **Telefonda yoxla:**
  - [ ] Bölmə 2 “E-poçt ünvanı”, “Söhbəti sırala” (u2d6_c13), təkrar variantı: Lamirin “B A K U…” sətri hərf-hərf oxunur (Yoxla-dan sonra).
  - [ ] Bölmə 3 “Dillər”, “Söhbəti sırala” (u3d7_c13): “Do you speak Azerbaijani?” və “A little. I'm Turkish.” qadın səsi, sözlər aydındır.
  - [ ] Bölmə 1 imtahanı, “Söhbəti sırala” (u1x_c14): çiplərə toxunanda səs **yoxdur**; “My name is ___” sətrində uydurma ad deyilmir.
  - [ ] Bölmə 4, Dərs 3 “Söz sürüklə” (u4d3_drag): Tessanın səsi “This is my brother…”.
  - [ ] Bölmə 5–6 dərsini internetlə aç: yeni sətirlər yüklənir və çalır.
- Bölmə 1 imtahanı “Söhbəti sırala” (u1x_c14): sətirlərin şəkli Tessa/adsız adamdan İlora/Lamirə dəyişdi (tapşırıq “iki nəfər” deyir). Bax, düzdürsə saxla.
- u3d5a_c03 (eşidilən İlora) və u3d5b_c04 (cavabı İlora verir) düzəldi: şəkil artıq İlora idi, səs kişi idi. Onların təkrar variantları hələ adsız kişi səsidir (oğlan səsi yazılmayıb) — sonra.
- **86 çip diktorla (sahib, 16 dek: “başla”):** 78 yeni diktor səsi yazıldı (964aaf0: 43 tətbiqdə ≈1.5 MB, 12 Bölmə 5, 23 Bölmə 6), qalan 8-nin səsi var idi. `REMOTE_AUDIO_BASE` = 964aaf0. Whisper: hərf-hərf sətirlər düzdür; “Really? Do you speak Azerbaijani?” (narrator_cbc089f89b) small.en düz, base.en “Azerbaijan” — qulaqla dinlə.
  - [ ] Bölmə 2 “E-poçt ünvanı”, “Söhbəti sırala”: çipə toxun → diktor oxuyur (robot yox). Bölmə 1 Dərs 7 (d7_c09) “Hellohowareyou!” çipi mötərizədəki qeydi oxumur.
- Qeyd: yüklənən səslərin ünvanı commit 306fad0-a bağlıdır. Branch squash-merge edilib silinərsə, ünvanı main-dəki commit-ə dəyiş.

### 🆕 15 dekabr — Başqa personajın səsi artıq çalmır (kod düzəlişi A)
- [ ] **Variantlar diktorla:** Bölmə 5, “Bir qələm olar?” dərsi, 2-ci tapşırıq “Söhbəti tamamla” (u5d6_c06). Bölmə 5-in səsləri telefona yüklənəndən sonra variantlara toxunun. Hər variantı eyni səs (diktor) oxumalıdır; “Sure.” də personajın səsi ilə oxunmamalıdır.
- [ ] **İmtahanda səssiz:** Bölmə 5 imtahanı, 5-ci tapşırıq “Söhbəti tamamla” (u5x_c06). Variantlara toxunanda səs çıxmamalıdır.
- [ ] **Dinləmə təkrarı öz səsi ilə:** Bölmə 2, “Nömrəni yoxla” dərsinin 2-ci hissəsi, 1-ci tapşırıq “Dinlə və anla” (u2d2_c16). Düz cavabdan sonra paneldəki cümləyə toxunun. Yuxarıdakı səs düyməsində eşitdiyiniz adamın səsi gəlməlidir, robot və ya diktor yox.
- Skriptlə yoxlanıb, telefonda yox:
  - Yükləmədən əvvəl başqa personajın faylı çalmır, məsələn u5d6_c13-də Tessanın “Hi! 👋” sözü. Telefonda yoxlamaq üçün Bölmə 5 faylları silinməlidir.
  - Cavab səsi kart dəyişəndə dayanır. Bu, 350 ms ərzində olur, əllə yoxlamaq olmur.
- Bilinən, yeni səslərlə düzələcək:
  - “Söhbəti sırala” sətirləri telefonun səsi ilə çalır: səslər yüklənəndən sonra 95 sətir.
  - u4d5_c05 zəng reaksiyası da telefonun səsi ilə çalır.
  - Canlı söhbətdə “Sorry?” diktorla çalır.

### 🆕 15 dekabr — Sakit səslər düzəldi (124 fayl)
- **Ölçü:** 3100 səs faylının hamısı ölçüldü (ffmpeg ebur128). Median -16.2 LUFS-dur (hədəf -16). 134 fayl -18-dən sakit idi (-18.1…-21.9). 76-sı 6 dekabrın, 50-si 12 dekabrın emalından idi, 8-i başqa günlərin (8 və 15 dek). **Səbəbi tapılmadı:** `process-audio.py` yalnız mənbənin səviyyəsini göstərirdi. İndi hazır faylı da ölçür və -17-dən sakit olanı siyahıda göstərir. Hər səs yazılışından sonra `python3 scripts/relevel-audio.py --dry` işlədilməlidir.
- **Düzəliş:** yeni `scripts/relevel-audio.py`. Orijinal `.wav` faylları saxlanmayıb, ona görə hazır `.m4a`-nın səsi -16-ya doğru qaldırılır.
  - Limiter `process-audio.py`-dakıdır, amma daha yumşaqdır: pikdən təxminən 3 dB götürür (orada 6; AAC piki aşanda 4 dB-ə qədər). Səsin ümumi səviyyəsindən də ən çox 1.5 dB götürür. Bu fayllar limiterdən artıq bir dəfə keçib, güclü limit qısa sözləri (“S, M”, “doctor”) sıxırdı.
  - Fayl yalnız ən azı 1 LU ucalırsa dəyişir. Dəyişən fayla `relevel-audio` işarəsi yazılır, skript onu bir daha emal etmir.
  - Bölmə 5–6 faylları 160 kbps ilə yazıldı. İkinci kodlaşdırma 96 kbps-də öz küyünü əlavə edir (5 faylda siqnal/küy 18–28 dB), 160-da xeyli az (34–50 dB). Bu rəqəmdir, dinləmə deyil. Tətbiqin içindəki fayllar 96 kbps qaldı, çünki tətbiq böyüməməlidir (AGENTS 16).
- **Nəticə:** 124 fayl dəyişdi: 74-ü tətbiqin içində, 50-si Bölmə 5–6-da (30 + 20, yüklənir).
  - İndi -18.3…-15.9 LUFS-dədir, pik ≤ -1.0 dBTP. 12-si -17-dən bir az sakit qaldı: daha uca etmək üçün səsi sıxmaq, ya da AAC-də piki keçmək lazım gəlirdi.
  - 10 fayl dəyişmədi (-18.1…-19.2), çünki ən azı 1 LU ucalmadı.
  - **Hələ də -18-dən sakit olan 12 fayl var:** dəyişməyən 10 fayl, bir də strangerF_53addf66e7 (-18.3) və narrator_568987b46f (-18.2).
  - Bütün 3100 fayl -19.2…-14.5 aralığındadır. 0.4 s-dən qısa 37 fayl 4 dəfə dalbadal çalınaraq ölçüldü.
  - Uzunluq: nümunə sayı eynidir. Sonda ən çox 22 ms boşluq artdı, limiterdən keçən fayllarda səs ≈2 ms gec başlayır.
  - Başqa fayla toxunulmayıb. Tətbiqin ölçüsü dəyişmədi (-6 KB), yüklənən fayllar +0.8 MB oldu. Bölmə 5–6 faylları üçün `REMOTE_AUDIO_BASE` yeni commit-ə dəyişdi.
- **Düzəliş (əvvəlki qeyd):** “14 fayl -18.6…-28.2 LUFS” səhv idi. O rəqəmlər səsin emaldan **əvvəlki** səviyyəsi idi. Hazır faylların 3-ü -18-dən sakit idi, onlar da bu 134-ün içindədir.
- ⚠ Bölmə 5–6 səslərini artıq yükləmiş telefonda köhnə fayl qalır (fayl varsa yenidən yüklənmir). Tətbiqin yaddaşı (cache) təmizlənəndə yenisi gəlir. Pilotdan əvvəl problem deyil.
- **Qərar gözləyir (sahib):** tətbiqin içindəki 74 fayl da 160 kbps ilə yazılsınmı? Keyfiyyət bir az yaxşı olur, tətbiq ≈1.1 MB böyüyür (AGENTS 16). Əmr: `RELEVEL_APP_BITRATE=160k`, HEAD-dən əvvəlki orijinal fayllarla yenidən.
- [ ] **Telefonda dinlə:** səs qonşu sətirlər qədər ucadırmı, xırıltı varmı?
  - Bölmə 5, “Bölmə söhbəti” dərsi, “Mesaj yaz” tapşırığı (dərs təkrar ediləndə): İlora “Hi! I'm at the cafe. Where are you?” (-21.9 → -16.1).
  - Bölmə 4, “Bu kimdir?” dərsinin 2-ci hissəsi, “Dinlə və anla” (təkrarda): iş yoldaşı (qadın) “Hi! Welcome!” (-21.2 → -17.5).
  - Bölmə 2, “Rəqəmlər 6–10” dərsinin 2-ci hissəsi, “Neçə nəfərsiniz?” (təkrarda): kişi “Six. OK!” (-18.7 → -17.2) — yalnız düz cavabdan sonra eşidilir. Limiter ən çox işləyən fayllardan biridir.

### 🆕 15 dekabr — Səs kimliyi yoxlaması 3: başqa adamın səsi harada çalır (kod dəyişməyib)
- Tam siyahı: `docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md`. 3 agent (Opus) yoxladı, bu sessiya ayrıca ölçdü.
- **Yaxşı:** personajın adi sətirləri Bölmə 5–6 yüklənəndən sonra 1892-dən 1892-si öz səsi ilə çalır.
- **Problemlər:**
  - 21 versiyada tapşırıq Tessanı/İloranı/Lamiri adlandırır, amma yad adamın səsi çalır. 6-sında cins əksdir, məsələn Tessa kişi səsi ilə danışır.
  - Kişi/qadın qaydası 48 sətirdə səhv cinsi seçir (“qələmi” → “əmi”).
  - “Söhbəti sırala/tamamla”nın 216 sətri personaj səsi ilə heç yazılmayıb. 15-də başqa personaj çalır.
  - Bölmə 5–6 faylları telefonda deyilsə, 20 sətir başqa personajla çalır.
  - Bütöv cümləli “Sözü tamamla”da düz variant personajın səsi ilə çalır və cavabı verir (25 versiya, imtahanlar da daxil).
- **Qərar gözləyir (sahib):** A — yalnız kod düzəlişi; B — təxminən 195 yeni səs (90-dan çoxu tətbiqin içində, tətbiq böyüyür). Kim edir: Codex, yoxsa Claude?
- **Bu səhv bir daha olmasın (sahib: “bu qaydaları əlavə et”):**
  - Yeni qayda: AGENTS 22 və `docs/SESLENDIRME.md` “Düz səs”. Kim danışırsa, məlumatda yazılır. Variantları diktor oxuyur. Səsləndirmədən əvvəl agent siyahını yoxlayır. Emaldan sonra sakit fayl qalmır.
  - Yeni avtomatik yoxlama: `scripts/check-voice-identity.cjs` (check-all-un içində). Hər yeni səhv commit-i dayandırır.
  - Bugünkü 448 problem `scripts/lib/voice-identity-known.json`-dadır: 436-sı “düzəlməli”. 12-si əl ilə yoxlanıb və düzdür, çünki orada danışan qonşu, işçi və ya yeni tanışdır.
  - Problem düzələndə onun sətri siyahıdan silinir. Siyahı yalnız kiçilir.

### 🆕 15 dekabr — 4 kiçik iş (sahib: "özün düzəlt", Codex-ə verilmədi)
- **Səs sırası** (`lessonAudio.audioFor`, `remoteAudioFor(…, exact)`): personajın öz faylı harada olursa olsun birinci çalınır, əvvəl tətbiqdəki, sonra yüklənən. Diktor ondan sonra gəlir. Əvvəl tətbiqdəki diktor yüklənən dəqiq səsdən öndə idi. Bütün tətbiqdə 7 hissədə 8 sətrin səsi dəyişdi, hamısı öz səsinə keçdi:
  - u5d1_c28: Tessa “What's this?” və “Thanks!” (`speaker: 'F'` yazıldı);
  - u5d6_c12 review;
  - u5d2_c08 və onun review-u;
  - u5d1_c23 review;
  - u6d2_c07 review;
  - u5d8_c08.
  Yüklənən fayl telefonda hələ yoxdursa, tətbiqdəki diktor çalır. Bu, əvvəlki kimidir, bir istisna ilə: u5d1_c28 “Thanks!” əvvəl tətbiqdəki adsız qadın səsi idi, Bölmə 5 yüklənənə qədər indi diktordur.
- **"Səslə cavab"da personajın cavabı:** yeni sahə `replyBy` (yalnız səs; `speaker` kimi təlimatı personajın balonu etmir). 23 hissəyə yazılır: Bölmə 4 və 5, siyahı `SES_KIMLIYI_YENI_SES_LAZIM.md` §2. 4 review-da danışan adsız adamdır, onlara `replyBy: undefined` yazılır.
- **Dinləmə kartında kanal yazısı** (`liveChat.listenChannel`): "Səsli mesaj" əvəzinə tapşırıq mətnindən götürülür: Üz-üzə (276 kart), Elan (11: hava limanı və vağzal), Səsli mesaj (4), Video zəng (3), Telefon (1). `heard.sub` olan 2 kart dəyişmir. Elan kartlarında ad sətri hələ “Dostun”dur (köhnə hal). Qeyd: "Dinlə və təkrarla" kartında nümunə ifadənin altında hələ "Səsli mesaj" yazılır, ayrıca baxmaq lazımdır.
- **DAN-10:** bacarıq yoxlamasında danışıq tapşırığına yazılı cavab ("Yazaraq cavab ver") halqada yazıya sayılır. Bal və keçid qaydası dəyişmir. Nəticə ekranındakı bacarıq siyahısı tapşırığın öz bacarığını göstərməkdə davam edir.
- **19 yeni səs yazıldı və tətbiqə qoyuldu (15 dek):** commit 6c19a85 (19 fayl: 6 tətbiqdə, 13 Bölmə 5-də) və a7d67a1 (data, `REMOTE_AUDIO_BASE` = 6c19a85). Səslər "Səslə cavab"ın 23 hissəsi və əvvəl saxlanan 3 hissə üçündür (u5d1_c09, u5d3_c10 review, u5d4_c08). Bu sessiya yoxladı: 27 hissənin 31 sətrinin hamısı öz personajının faylını çalır, check-all yaşıldır. Whisper 2 sətri rəqəmlə yazdı (“He's 60.”, “20.”), qalanı eynidir. friend “Thank you!” bir az sakitdir (-21.0 LUFS). Telefonda yoxlanmayıb.
- **Telefonda yoxla:**
  - u5d1_c28 — Tessa “Thanks!”;
  - Bölmə 1, d1_c03 — kartda "Üz-üzə" yazılır;
  - u6d7_c04 — "Səsli mesaj" qalır;
  - u4d7_profile — "Video zəng";
  - u4d1_c13 — düzgün cavabdan sonra Tessa “Thank you!” deyir;
  - u5d3_c11 — İlora “It's under the chair!” deyir.

### 🆕 15 dekabr — Səs kimliyi 2: 152 hissəyə personaj səsi (155 yeni səs yazıldı)
- Sahib yeni səslərin yazılmasına icazə verdi (15 dek). Hər sətrin danışanı gözlə yoxlandı. 6 hissə çıxdı:
  - u4d1_c12 və u6d5_c05 review-larında sətri adsız adam deyir;
  - u6d1_c02-nin sətrini V2 xəritəsi dəyişir (ACIQ T6);
  - u5d1_c09, u5d3_c10 review və u5d4_c08-də Tessanın “Thank you!” / “Hi!” sətri `audioFor` xətasına görə yenə diktorla çalardı (aşağıda). Onlar indiki kimi qalır.
- **Tətbiqə qoyuldu (15 dek):** commit a73dccc (155 fayl) və 05f31f9 (data, `REMOTE_AUDIO_BASE` = a73dccc). Bu sessiya yoxladı: 152 hissənin 221 sətrinin hamısı öz personajının faylını çalır (yüklənənlər bölmənin siyahısındadır), check-all yaşıldır. Whisper 15 sətri fərqli yazdı (çoxu OK → okay, bir yerdə “Elora’s”); 3 şübhəli sətir small.en ilə yoxlandı, sözlər yerindədir. ~~14 fayl bir az sakitdir (-18.6…-28.2 LUFS)~~ — səhv ölçü idi, “Sakit səslər düzəldi” bölməsinə bax. Telefonda yoxlanmayıb. Əvvəlki plan: `ses_kimliyi_2.patch` (29 fayl). Patch 152 hissəyə `speaker` və `heard.who` yazır, `chat.from` və `gap.speaker`-i dəyişir. 14 review-a `undefined` yazılır ki, personajın səsi review-a sızmasın. u4d2a_c17 review-da zəng kartı “İş yoldaşın” göstərir (əvvəl “oğlanın” sözünə görə Lamir görünürdü). Səssiz tətbiq olunsa, check-remote-audio səhv verir.
- Tətbiqin kodu ilə ölçüldü: 1850 hissədən yalnız bu 152-nin səsi dəyişir, mətn heç birində dəyişmir. `audioFor` sırası ilə də yoxlandı: səslər yazılandan sonra hər sətir öz personajının faylını çalacaq. Səs id-ləri: `docs/ekran-v2/is/ses_kimliyi_2_ids.sh`. Cəmi 155 səs, ≈2990 simvol: 38-i tətbiqin içində (Bölmə 4), 75-i Bölmə 5-də, 42-si Bölmə 6-da (son ikisi yüklənir).
- **İş BilTalk mühitində görülür** (TTS açarı oradadır). Addımlar:
  1. `git apply docs/ekran-v2/is/ses_kimliyi_2.patch && node scripts/build-audio-manifest.cjs && source docs/ekran-v2/is/ses_kimliyi_2_ids.sh`.
  2. `python3 scripts/tts-generate.py <iş> --only $ALL --verify`.
  3. `AUDIO_TEMPO=1 python3 scripts/process-audio.py <iş> --only $BUNDLED` (→ `assets/audio`). Sonra eyni əmr `AUDIO_OUT=audio-remote/en/unit5` ilə `$UNIT5` üçün, `AUDIO_OUT=audio-remote/en/unit6` ilə `$UNIT6` üçün.
  4. **Commit A**, yalnız yeni `.m4a` faylları: data dəyişikliyi stash edilir, check-all yaşıl olmalıdır.
  5. **Commit B**: stash geri qaytarılır. `src/config/remoteAudio.ts`-də `REMOTE_AUDIO_BASE` commit A-ya dəyişir. Sonra `node scripts/build-audio-manifest.cjs` və `node scripts/check-all.cjs` (yaşıl). Patch və id faylı silinir, push.
  6. Sonra bu sessiya hər dəyişən sətrin telefonda düzgün faylı çalacağını kodla yoxlayır və sənədləri yeniləyir.
- **Telefonda yoxla (yazılandan sonra):** u4d2a_c03 Tessa "Hi! This is my family."; u5d1_c03 review Lamir; u6d4_c05 Tessa "I'm thirsty."; b6_d5_p4 Lamir sifarişi.

### 🆕 15 dekabr — KAN-12: öyrənənin bacısının adı "Lina" oldu (sahib qərarı)
- Səbəb: "Lala" bir neçə adamın adı idi (Elvinin həyat yoldaşı, İloranın bacısı, öyrənənin bacısı). Yeni ad beynəlxalqdır, ə/ü/ç yoxdur, datada işlənmirdi.
- V2 xəritəsi yeniləndi (CSV və `is/map/out` JSON): u4d6_c13, u4d8_c07 (və yazılı əkizi), u4x_c11, b4_d8_p1. Elvinin həyat yoldaşı və İloranın bacısı Lala qalır.
- **Tətbiqdə dəyişdi (commit aa75b4b, 15 dek).** Bölmə 4-də 4 yeni səs yazıldı (tətbiqin içində): girl və narrator “This is my sister. Her name is Lina.”, narrator “This is my sister. His name is Lina.” və “This is my friend. Her name is Lina.” 6 fayl dəyişdi: lesson8, exam, pools, errorKindTags, unit4-mistakes/exam.cjs, check-pools FEMALE siyahısı. `docs/dersler/Bolme4_Ders_8.md` və `Bolme4_Imtahan.md` də yeniləndi.
- Düzəliş: əvvəlki "yeni səs lazım deyil" iddiası tam doğru deyildi (Kömək nümunəsi diktor səsidir).
- **Sahib 4 səsin yazılmasına icazə verdi (15 dek).** Səsləri BilTalk mühitindəki köməkçi sessiya yazdı (Chirp 3 HD, `--verify`), check-all yaşıl idi. **Telefonda yoxlanmayıb.** Whisper 4 sətrin hamısında adı “Lena” kimi yazdı, qalan sözlər eynidir. Adın tələffüzünü telefonda qulaqla yoxla. `narrator_959c7cd578` (“His name is Lina.”) digərlərindən bir az səssizdir (-23.2 LUFS, hədəf -16): telefonda dinlə.

### 🆕 15 dekabr — Səs kimliyi: 38 tapşırıqda 50 hissə düzəldi (yeni səs yazılmadı)
- Problem: adı çəkilən personajın (İlora, Lamir, Tessa) sətri adsız səslə (strangerF/M) oxunurdu, çünki tapşırıqda danışan yazılmamışdı (`voiceRole.ts`). Bütün dərs, pool və review tapşırıqları sistemli yoxlandı.
- Düzəldi: 38 tapşırıqda 50 hissə (27 əsas + 23 review; 5-i 3 pool tapşırığındadır), 64 sətir. `speaker`, `heard.who` əlavə olundu, `chat.from` isə 'other'-dən personaja dəyişdi. Hər sətrin düzgün səsli faylı artıq var idi və telefon onu çalmalıdır (`audioFor` qaydası ilə hesablanıb, telefonda yoxlanmayıb; yüklənən fayl bölmə yükləndikdən sonra çalınır).
- Review-da danışan başqa adamdırsa, review-da öz personajı yazıldı. Əsas tapşırıqdan səhv səs keçməsin deyə 12 review-da sahə `undefined` ilə təmizləndi. Başqa heç bir tapşırığın səsi dəyişmədi (1850 hissə əvvəl/sonra müqayisə olundu).
- `heard.sub` məcburi olmaqdan çıxdı (`designLessonTypes.ts`): yazılmayanda panel əvvəlki kimi "Səsli mesaj" göstərir.
- Manifest yeniləndi: yeni səs sətri 0. İşlənməyən strangerF/M faylları siyahıdan çıxdı, fayllar silinmədi.
- `build-audio-manifest.cjs` düzəldi. Bölmənin yükləmə siyahısı (`REMOTE_AUDIO_UNITS`) əvvəl hər sətrin ilk 5 mənbəyindən qurulurdu, ona görə bəzi fayllar başqa bölmədə istifadə olunanda siyahıya düşmürdü. İndi bütün mənbələr sayılır. Skript düzəlişi və data dəyişikliyi birlikdə Bölmə 5-ə 2, Bölmə 6-ya 3 fayl əlavə etdi; skript düzəlişi olmasaydı, Bölmə 6-dan Lamirin "OK!" faylı düşəcəkdi. Yoxlama: hər bölmənin çaldığı yüklənən faylların hamısı öz siyahısındadır.
- Ekranda: "Dostun/Danışan" əvəzinə personajın şəkli görünür; səs panelində həm də adı (sitat balonunda yalnız şəkil). Zəng tapşırıqları, d1_c03 əsas və iki çat əvvəl də düzgün adamı göstərirdi.
- **Telefonda yoxla (gözlənən səs):**
  - d1_c03 — İlora (qız) "Hi!";
  - u6d1_c06 — İlora "Tea or coffee?", sonra "OK!";
  - u5d7_c03 — Tessa (friend) səsli mesajı "Hi! Where are you?";
  - u5d1_c05 review — Lamir (oğlan) "What's this?";
  - u6d6_c07 review — Lamir "No, thanks. I'm full." (əvvəl kişi yad səsi idi).
  - Review variantı əsas tapşırıqda səhv cavabdan sonra gəlir, ya da tamamlanmış dərs təkrar açılanda (tapşırıqların təxminən yarısında; `DesignLesson.tsx` swapped/retry).
- **Qalan işlər** (siyahı: `docs/ekran-v2/SES_KIMLIYI_YENI_SES_LAZIM.md`):
  - Yeni səs tələb edən hissələr: yuxarıdakı "Səs kimliyi 2" bölməsinə bax (152 hissə, 155 səs, icazə verildi).
  - 23 "Səslə cavab" hissəsi: `replyBy` ilə həll olundu, 19 səs yazıldı və tətbiq olundu (6c19a85 + a7d67a1, yuxarıda).
  - ~~`audioFor` sırası~~ — düzəldi (15 dek, yuxarıda "4 kiçik iş").
  - ~~Üz-üzə dinləmələrdə alt yazı "Səsli mesaj"dır~~ — düzəldi (15 dek, `listenChannel`, yuxarıda).

### 🆕 15 dekabr — Kiçik qərarlar (ACIQ bölmə 2) qəbul olundu
- 98 kiçik sualın tövsiyələri qəbul olundu; sahibə qalan 7 sualın hamısı da cavablandı (`ACIQ_SUALLAR_VE_QERARLAR.md` §2.0). KAN-12: Lina (aşağıda). Qalan 5-i "peşəkar tətbiqlərdə olduğu kimi": SES-1 — 20 kişi səsi V2-dən sonra; DAN-10 — yazılı cavab yazı halqasına; P1-8+PUL-2 — rəqəm yox, 3 pillə + çətin səs; PIL-1 — müşahidə vərəqi + kiçik hesabat ekranı (geniş buraxılışda analitika razılıqla, ayrıca qərar); PIL-5 — 1 zəif Android, 1 orta Android, 1 iPhone (sahibdə iPhone 13 Pro və çox güclü olmayan 1 Android var — zəif Android odur; orta Android sınaq iştirakçısından).
- **TEX-6 cavablandı (15 dek): hesab sistemi.** Telefonda qeydiyyatsız başlayır, 1–2 dərsdən sonra hesab təklifi; hesabda irəliləyiş, xal, təkrar cədvəli, seçimlər və premium saxlanır, başqa telefonda davam edir. Giriş: Google, Apple, e-poçt; hesabı silmək və məxfilik siyasəti. Səs yazıları serverdə saxlanmır. Kod işi Codex-dədir (indi giriş ekranları var, amma axına bağlı deyil, irəliləyiş yalnız telefondadır).
- **Bundan çıxan işlər (hələ edilməyib):**
  - Məzmun: ~~EKR-4c~~ ✅ (15 Dek, xəritədə edildi), KAN-6 (U4D8-də 3–4 situasiyadan Tessa çıxsın), KAN-13 (pool "My cup is blue." rəng kimi), EKR-11 (U3D4-də 3–4 situasiya başqa yerə), P1-4 (U1-də 12 "niyə" mətni), P1-5 (vurğu: u4d7_c13, `lesson7.ts:47`).
  - Kod: P1-13 (`VoiceChatLesson.tsx:121` "AI" mətni), TEX-2 (rejim adı + çevirmə cədvəli), TEX-3 (override öz review-unu gətirsin), `check-canon`, `check-adaptive`.
  - `canon.ts` (T3), 7 səs sətri (T6).

### 🆕 15 dekabr — Qərar: danışığın yoxlanması (T1)
- Səs tanıma ən sonda qoşulur. Pulsuz: 1–2-ci cəhd telefonun öz tanıması, 3-cü cəhd pullu server (gündəlik limitlə). A1 üçün yumşaq yoxlama, əsas sözlər düz olmalıdır. Premium: geniş limit + tələffüz balı.
- Ətraflı: `docs/ekran-v2/ACIQ_SUALLAR_VE_QERARLAR.md` → T1 "QƏRAR". Kod dəyişməyib.
- T2–T10 da qəbul olundu (tövsiyələr). T2 və T5-ə sonra yenidən baxılacaq (səs tanıma / pilot). Maket başlıqları (T11) həll olundu: kataloq §5-ə ümumi "Başlıq qaydası" yazıldı (səhvdə "Bir daha baxaq", boz məşqdə istiqamətləndirici başlıq, qırmızı işarə/səhv səsi/xal itkisi yox). L1 maketi: "Doğru yer buradır" + "Bu, məşqdir. Nəticən dəyişmir."; S2 "Bir də dinlə" qalır. L1-E2-də "çanta" → "Çanta" (böyük hərf); 6 maketdə başqa belə səhv yoxdur.

### 🆕 15 dekabr — Kataloq V2 tamamlandı (kod dəyişməyib)
- Yekun hesabat: `docs/ekran-v2/YEKUN_HESABAT.md` (brif §25-in 20 bəndi + A/B/C, seçim B).
- 640 tapşırıq + 159 pool xəritəsi: `docs/ekran-v2/BUTUN_640_TAPSIRIQ_XERITESI.csv`, `POOL_VE_REVIEW_XERITESI.csv`, `SES_VE_VIZUAL_EHTIYACLAR.csv` (yeni səs: 7 sətir).
- 11 analiz sənədi `docs/ekran-v2/`-də; rəyçi 2 dövrə, sonda hamısı təmiz.
- Maketlər: `docs/ekran-v2/is/maketler/` (6 ekran, 80 kadr, 360×640, kodla tutuşdurulub).
- Telefonda yoxlanacaq heç nə yoxdur (yalnız sənəd və maket).
- Gözləyir: sizin qərarlarınız — `docs/ekran-v2/ACIQ_SUALLAR_VE_QERARLAR.md` (ən vacib 10: T1–T10).

### 🆕 18 dekabr — Ekran yeniləmə planı + G1 maketi (kod dəyişməyib)
- Plan: `docs/EKRAN_YENILEME_PLANI.md` — sonda Duolingo-ya oxşar ekran qalmır, yalnız yeni söz ekranı qalır. Ölçü: `node scripts/report-old-screens.cjs` (bu gün 639/640 köhnə).
- Maket: `docs/previews/ekranlar/claude-sohbeti-sen-baslat-maket.html` (+ `.png`) — “Söhbəti sən başlat”, pilot u6d2_c07. Təsdiq gözləyir (istifadəçi + ChatGPT); 2 açıq sual maketin sonundadır.
- Telefonda yoxlanacaq heç nə yoxdur (yalnız sənəd).
- Yekun ekran kataloqu: `docs/YENI_EKRANLAR_KATALOQU.md` — 6 müstəqil dizayn, 3 hakim, yekun + yoxlama. 7 ekran, 640 tapşırığın xəritəsi. Gözləyir: istifadəçi və ChatGPT təsdiqi, §7-dəki 15 açıq sual.

### 🆕 17 dekabr — Situasiya cavabı pilotu (Bölmə 6 · Dərs 4 · №9)
- [ ] Ekran sığır? Tapşırıqda “Situasiya cavabı”, “Kafe işçisi”, “Cheese? YENİ”, solda “Sənin cavabın”, sağda Kömək. Sürüşmə olmamalıdır. (Ekran yoxlaması ⚙ menyusundan da edilə bilər.)
- [ ] “Yes, please. I'm hungry.” de → yaşıl, işçi “Here you go!” deyir. “No, thanks. I don't like cheese.” → yaşıl, “Oh, OK!”.
- [ ] Yalnız “Yes, please.” de → narıncı “Bir hissə qaldı!” → “Yenidən danış” → yalnız “I'm hungry.” de → düz sayılmalıdır.
- [ ] “Yes, please. I hungry.” → qırmızı, işçi heç nə demir, əsas düymə “Yenidən cəhd et”.
- [ ] Səs tanınmayanda “Yazaraq cavab ver” → yaz → yoxla. Kömək: əvvəl ipucu, sonra iki nümunə (Yes… / No…).
- [ ] Dərsin sonundakı təkrar və 2-ci variant (“Milk?”, “Həmkarın”).
- [ ] “No, thanks. I don't like cheese.” nümunəsi (Kömək → nümunə ▶) yazılmış diktor səsi ilə çalır (telefonun səsi ilə yox). Bölmə 6 açılandan ~1 dəq sonra yoxla (səs yüklənir).

### 🆕 16 dekabr (axşam) — semantik düzəlişlər
- [ ] Bölmə 6 Dərs 2, “Milk?”: “No, thanks. I like milk.” → yaşıl. Yalnız “I like milk.” və ya yalnız “I don't like milk.” → qırmızı, “Əvvəl təklifə cavab ver”.
- [ ] Bölmə 6 Dərs 1, “Tea or coffee?”: situasiyada “Təklif etdiyi iki içkidən birini seç”. “Water, please.” → “Real həyatda başqa içki də istəmək olar…”; “Please, tea.” → “Başa düşüləndir… Tea, please.”
- [ ] Bölmə 5 Dərs 6 və 8: “Can I take a pen?” → “Bu da düzgün ingiliscədir…” (əvvəl “sözbəsöz” deyirdi).

### 🆕 16 dekabr — Sərbəst cavab, ilk sınaq (6 tapşırıq) + məzmun düzəlişləri
- [ ] Bölmə 6 Dərs 1, “Tea or coffee?” (danışıq): situasiyada içki adı yoxdur. “Tea, please.” də, “Coffee, please.” də yaşıl. “Yes, please.” → qırmızı (seçim sualıdır).
- [ ] Həmin tapşırıqda Kömək → “Nümunəni dinlə” → altında “Bu, bir nümunədir. Öz seçimini deyə bilərsən.” Nümunə “Coffee, please.” olsa da, “Tea, please.” de → yaşıl.
- [ ] Bölmə 6 Dərs 2, “Milk?”: “Yes, please. I like milk.” və “No, thanks. I don't like milk.” ikisi də yaşıl; yalnız “No, thanks.” → “Səbəbini də de”; “Yes, please. I don't like milk.” → qırmızı (zidd).
- [ ] Bölmə 6 Dərs 3, “Do you like apples?”: “No, I don't.” yaşıl; “Yes, I don't.” qırmızı. Danışıqda “I like apple” → “Yoxlanmadı” (səhv sayılmır); yazanda “I like apple.” → cəm səhvi.
- [ ] Bölmə 6 Dərs 7, “Mesaj yaz”: “No, I don't. And you?” yaşıl; yalnız “Yes, I do.” → “İndi onu da soruş: And you?”. Tessa artıq cavab yazmır (hər iki seçimə uyğun səsli cavab yoxdur).
- [ ] Bölmə 5 Dərs 5, çantanın rəngi: “It's white.” / “It's red.” yaşıl; danışıqda “It's a red” → “Yoxlanmadı”.
- [ ] Bölmə 5 Dərs 6, qələm/dəftər/kitab istə: “Can I have a book, please?” yaşıl. Təkrar versiyası indi ofisdədir (əvvəl kafedə çay idi — coffee Bölmə 5-də öyrədilməyib).
- [ ] Məzmun: Bölmə 4 Dərs 5 u4d5_c10 situasiyası sualı açmır; Bölmə 5 Dərs 3 u5d3_c24 yeni ipucu; Bölmə 3 təkrar hovuzu b3_d1_p1 (təkrar) və b3_d8_p1 variantları — rəqəm/ad ilə tapılmır.

### 🆕 15 dekabr — Mərhələli Kömək (Qiymətləndirmə mərhələ 2)
- [ ] Bölmə 6 Dərs 4, “Su istə və susadığını de” (danışıq): “Kömək” → ipucu dərhal görünür, sağ yuxarıda 3 zolaq (ipucu, ilk söz, nümunə), birincisi bənövşəyi. Xal yazısı yoxdur.
- [ ] “İlk sözü göstər” → “İLK SÖZ: Water”, ikinci zolaq bənövşəyi. Pəncərəni bağla, yenidən aç → “Water” hələ görünür.
- [ ] “Nümunəni dinlə və təkrarla” → “NÜMUNƏ ▶ Water, please. I'm thirsty.”, “Dinlə, sonra özün təkrar et.”, narıncı “Danışmağa qayıt”. ▶ basanda səs çalır. Ekranda da “Nümunə:” düyməsi çıxır.
- [ ] İlk sözdən sonra yalnız “Water” de → qırmızı, “Yalnız “Water” dedin. Çatışan hissə: please. I'm thirsty.” (və ya sərbəst cavabda “Cümləni sona qədər de.”).
- [ ] Seçim tapşırığı (3+ variant, məs. Bölmə 1 Dərs 1 “Oxu və seç”): Kömək → “Variantları azalt” → ekranda 2 variant qalır (biri düzgün). Nəticə “Köməklə”.
- [ ] Dinləmə tapşırığı: Kömək-də ipucu + “Mətnlə davam et” + “▶ Səsi yenidən dinləmək pulsuzdur.” — mətnlə davam əvvəlki kimi işləyir.
- [ ] Bölmə 6 Dərs 7 “Mesaj yaz” (yazı): Kömək → “İLK SÖZ: My”. Bölmə 1 Dərs 4, salam ver və halını soruş (danışıq, Hi / Hello ikisi də düzdür): “BELƏ BAŞLAYA BİLƏRSƏN: Hi” — tək düzgün cavab kimi göstərilmir.
- [ ] 360×640 (kiçik telefon): Kömək pəncərəsi bütün pillələr açıq olanda sürüşmədən sığır? (ölçülmədi, telefonda bax)
- [ ] İmtahan və Bacarıq yoxlaması: Kömək düyməsi yoxdur (əvvəlki kimi).
- [ ] Dərs nəticəsində partial tapşırıq artıq “Kiçik düzəliş” (narıncı) yazılır, kömək alınıbsa “Köməklə”.
- [ ] Söz mənasına baxmaq və söz kartları əvvəlki kimi işləyir.

### 🆕 14 dekabr — Partial nəticə “Fikrin aydındır!” (Qiymətləndirmə mərhələ 1)
- [ ] Bölmə 5 Dərs 8, yazı tapşırığı: “No, it isnt. My bag is black.” yaz → narıncı ❗ “Fikrin aydındır!”, “isnt → ▶ isn't”, “Qayda: Qısa formada apostrof yazılır”, “Sabah bunu yenidən məşq edəcəyik.”, narıncı “Davam et”. Dərsin sonunda təkrara gəlmir.
- [ ] Bölmə 4 Dərs 1, “Dialoqu tamamla”: “Its Lamir.” → partial (əvvəl səhv idi). “This is Lamir.” → yaşıl “Əla!”.
- [ ] Bölmə 5 Dərs 2, “Is it your wallet?” tipli: “No, it Lamir's.” → partial, “it Lamir's → it's Lamir's”, qayda “it ilə is işlənir.”
- [ ] Am/is/are dərsin öyrətdiyi yerdə səhv qalır: Bölmə 3 Dərs 1 “Me too! I from Baku.” → qırmızı; Bölmə 6 Dərs 4 “Water, please. I thirsty.” → qırmızı.
- [ ] Çat tapşırığında partial olanda qarşı tərəf yenə cavab yazır.
- [ ] Dərs nəticəsində partial tapşırıq “Kiçik düzəliş” görünür (15 Dek dəyişdi); mükəmməl dərs bonusu verilmir.
- [ ] İmtahanda “Its …” əvvəlki kimidir (partial yoxdur).

### 🆕 13 dekabr — Codex yoxlamasından sonra düzəlişlər
- [ ] Bölmə 1 Dərs 6, “Üzrü qəbul et” (səslə): “That's OK.” de → düz sayılır.
- [ ] Bölmə 3 Dərs 7, “Səslə cavab”: ekranda sual artıq tərcümə olunmur; “I do.” / “I don't.” düz sayılır.
- [ ] Bölmə 4 Dərs 1, “Dialoqu tamamla”: “It's Lamir.” düz sayılır.
- [ ] Bölmə 5 Dərs 5, “Səslə cavab”: “It's white.” düz sayılır.
- [ ] Bölmə 6 Dərs 7, “Mesaj yaz”: “My favorite food is phone.” → səhv (“Bu, yemək deyil”); “… is plov.” → düz.

### 🆕 12 dekabr — Bölmə 5–6 səsləri internetdən yüklənir
- [ ] İnternet açıq: Bölmə 5-in (və ya 6-nın) bir dərsini aç, ~1 dəqiqə qal (fon rejimində ~26 MB yüklənir). ▶ basanda personajın yazılmış səsi gəlir? İlk dəqiqədə hələ telefonun səsi ola bilər — normaldır.
- [ ] Dərsdən çıx, yenidən gir: hamısı yazılmış səs ilə?
- [ ] İnterneti söndür, tətbiqi bağla-aç: Bölmə 5 dərsində səs hələ də yazılmış səsdir (telefonda qalıb)?
- [ ] Yeni quraşdırılmış tətbiqdə internet yoxdur: Bölmə 5 dərsi açılır, ▶ telefonun səsi ilə oxuyur, heç nə donmur.
- [ ] iPhone: Ayarlar → Ümumi → iPhone yaddaşı → BilTalk: “Sənədlər və məlumatlar” Bölmə 5 açandan sonra ~26 MB artır (cache), iCloud ehtiyatında BilTalk böyümür.
- [ ] Android-də yükləmə zamanı tətbiqi bağla, yenidən aç: yarımçıq səs çalmır (sonra tam yüklənir).

### 🆕 12 dekabr — Bölmə 6-nın səsləri (dərs açılanda yüklənir)
- [ ] 452 səs yaradıldı → `audio-remote/en/unit6/` (tətbiqin içində deyil, yükləmə sistemi gözlənilir). Qulaqla bir neçə faylı dinlə: adlar, “tea”, “cheese”, “soup”, “cake”, “lemons”; tək sözlük “am.” (Whisper tanımadı). Tətbiqdə Bölmə 6 hələ telefonun öz səsi ilə oxuyur.

### 🆕 11 dekabr — Bölmə 6 “Yemək və içki”: 8 dərs və imtahan (səs yoxdur)
- [ ] **Xəritə:** Bölmə 5 imtahanından sonra Bölmə 6 açılır (test girişi `[1, 2, 3, 4, 5, 6]`): Dərs 1 “Çay, yoxsa qəhvə?”, 2 “Qəhvə sevirəm”, 3 “Bazarda”, 4 “Acmışam”, 5 “Kafedə”, 6 “Çox dadlıdır!”, 7 “Ən sevdiyin yemək”, 8 “Bölmə söhbəti”, sonra **Bölmə 6 imtahanı**. Hamısı bir hissəlidir (giriş ekranından başqa 10–12 ekran). Səs faylı yoxdur — ▶ telefonun öz səsi ilə. Ana səhifədə Bölmə 6-nın şəkli hələ köhnə yer tutucudur (saat) — gözlənilən.
- [ ] **Kartlar və izahlar:** Dərs 1 “Tea or coffee?”, “Coffee, please.”, “No, thanks.” + seçim sualı izahı; Dərs 2 “I like coffee.”, “I don't like milk.”, “Do you like tea?” + izah; Dərs 3 “I like apples.”, “It's an orange.” + izah; Dərs 4 “I'm hungry.”, “I'm thirsty.” + izah; Dərs 5 “Anything else?”, “That's all, thanks.” (izah yoxdur); Dərs 6 “It's delicious!”, “I'm full.” (izah yoxdur); Dərs 7 “What's your favorite food?”, “My favorite drink is tea.” + favorite / favourite izahı; Dərs 8 öyrətmə kartı (6 cümlə). İzah kartları sığır, sürüşmə yoxdur?
- [ ] **Vurğu (yeni söz tapşırığın içində):** Dərs 5 sandwich (c03), salad (c08 dialoqunda); Dərs 6 soup (c02), cake (c08 çatında); Dərs 7 pizza (c06), chocolate (c08). Toxunanda məna pəncərəsi, söz Lüğətim-də?
- [ ] **Danışıq/yazı — qəbul:** “Coffee, please.”, “A coffee, please.”, “No, thank you.”, “Yes, I do.”, “I'm full, thanks.”, “That's it, thanks.”, “My favourite food is cake!” (Britaniya yazılışı da). **Rədd və öz izahı ilə:** “Yes, please.” (seçim sualına), “I not like milk”, “I am like apples”, “I hungry”, “It's all, thanks”, “Can I a salad?”, “I full”, “My favorite food pizza”.
- [ ] **İki mesaj** (Dərs 5 c11, Dərs 7 c08, Dərs 8 c13): iki sahə ayrıca yoxlanır, biri boş qalanda “boş” sayılır?
- [ ] **İmtahan:** 15 tapşırıq, ipucu/Kömək yoxdur; sonda nəticə qrupları (Təklif və seçim, Sevirəm/sevmirəm, Acam/susamışam/doymuşam, Kafedə, Tərif və ən sevdiyin).

### 🆕 10 dekabr — Bölmə 5-in səsləri (tətbiqdə hələ yoxdur)
- [ ] Bölmə 5-in 624 səsi yaradıldı → `audio-remote/en/unit5/` (tətbiqin içində deyil, yükləmə sistemi gözlənilir). Qulaqla bir neçə faylı dinlə (Lamir, İlora, Tessa adları; “cafe”, “work”, “charger”) — kompüterdə açılır. Tətbiqdə Bölmə 5 hələ telefonun öz səsi ilə oxuyur.

### 🆕 10 dekabr — Bölmə 5: Dərs 7, Dərs 8 və Bölmə 5 imtahanı (bölmə tam yazıldı)
- [ ] **Xəritə:** Dərs 6-dan sonra Dərs 7 “Çətirin məndədir!”, Dərs 8 “Bölmə söhbəti”, sonra **Bölmə 5 imtahanı** açılır. Səs faylı yoxdur — ▶ telefonun öz səsi ilə. (Dərs 7 əvvəlki commit-də xəritə siyahısına düşməmişdi — indi `modules.ts`-də var.)
- [ ] **Dərs 7:** kartlar “Where are you?”, “I'm at home.”, “I have your umbrella!”; vurğu **work** (c06 mesajında) və **cafe** (c07 çatında); c07-dən sonra **at home / at the cafe izahı** sığır? c03 **səsli mesaj** (Zəng ekranı), c11 **Canlı söhbət** (3 mesaj).
- [ ] **Dərs 7 danışıq/yazı:** “I'm at home.” / “I'm home.” qəbul; “I'm in home.”, “I'm at the home.”, “I at home.” rədd və öz izahı ilə. c09: “I have your umbrella!” qəbul; “I have you umbrella”, “Here it is!” rədd.
- [ ] **Dərs 8:** öyrətmə kartı (5 cümlə), c05 **rəf səhnəsi** (ağ/qırmızı fincan, qara çanta — sığır, nömrələr kəsilmir?), c06 Canlı söhbət, c11 “Söhbəti sırala”, c13 “İki mesaj”. Yeni söz və izah kartı yoxdur.
- [ ] **İmtahan:** 14 tapşırıq, ipucu/Kömək yoxdur, c04 otaq səhnəsi; sonda nəticə qrupları (Bu nədir?, Harada?, Rəng, Xahiş, Mesaj).

### 🆕 9 dekabr — yeni ekranlar “Canlı söhbət” və “Zəng”
- [ ] **Canlı söhbət (Bölmə 5, Dərs 2, tapşırıq 11 — `u5d2_c11`):** kart başlığı “Söhbət · 1 / 3”, 3 növbə ard-arda gəlir; səhv seçimdə öyrənənin balonu qırmızı və üstündən xətt çəkilmiş olur (səslənmir), qarşı tərəf “Sorry?” (▶) deyir, vərəq söhbəti örtmədən “Yenidən seç” açır; eyni növbədə yenidən seçib bitirəndə tapşırıq yenə səhv sayılır (dərsin sonunda təkrar növbəsinə düşür). 3/3 düz olanda “Əla!” və “TƏLƏFFÜZÜ DİNLƏ” ▶ çipləri görünür. (Bölmə 1 Dərs 5-də “Sorry?” göstərilmir.)
- [ ] **Zəng (Bölmə 4, Dərs 5, tapşırıq 5 — `u4d5_c05`):** başlıq “Zəng”, `KindChip` “DƏRS 5 · ZƏNG” (`phone` ikonu), 76 px İlora avatarı + “Video zəng” + `1x` / ▶ / `GlowLine`; cümlə mətni (“I have a sister.”) yalnız cavabdan sonra açılır; düz cavabda Tessanın “Oh, OK!” (▶) reaksiyası görünür; səhv cavabda “Yenidən dinlə” düyməsi işləyir, səhv cümlə səslənmir.
- [ ] **Kiçik ekran (360×640 / iPhone SE):** həm Canlı söhbət (ən uzun `reply` tapşırıqları daxil), həm də Zəng sürüşmədən sığır, `ResultPanel` söhbəti və zəng kartını örtmür.
- [ ] **Canlı söhbətin 1-ci növbəsi, uzun situasiya (Opus təxmini, ölçülməyib):** ən uzun 11 tapşırıqda (məs. B5 D2 tapşırıq 11 “Kafedə hər kəs bir şey soruşur…”, B5 D4 pool) kiçik telefonda ekran ~20 pt sürüşə bilər. Sürüşürsə de — həll: situasiya cümləsini qısaltmaq (məzmun) və ya kiçik ekranda kartın ikonunu gizlətmək.

- [ ] **Qaydalar (9 Dek):** dərsdə “Başa düşdüm” bas və bir neçə tapşırığa cavab ver, sonra Qaydalar bölməsini aç — əvvəlki ulduzlar, “görüldü” və güc nişanları itməyib. (Səhv növləri hələ ekranda görünmür — yalnız yadda saxlanır.)
- [ ] **Gündəlik təkrar → bacarıq halqası (9 Dek):** təkrarı bitir, sonra o dərsin bacarıq halqası/siqnalı təzələnir (əvvəl yazılmırdı). Ana səhifədə dili/səviyyəni dəyiş — tətbiq çökmür.
- [ ] **Gündəlik təkrar (9 Dek, ağıllı təkrar):** bir neçə dərs bitir, növbəti gün (və ya telefonda tarixi irəli çəkib) ana səhifədən “Gündəlik təkrar”ı aç — tapşırıqlar gəlir, ən çox 10; açılanda bir an boş ekran ola bilər. Səhv etdiyin növdən (məs. he/she) təkrarda tapşırıq gəlir.
- [ ] **Söz yaddaşı (9 Dek):** görünən dəyişiklik yoxdur; Lüğətim testi və “Səhv sözlər” əvvəlki kimi işləyir (pozulmayıb).
- [ ] **Fərdi plan (9 Dek):** dərsdə cavab vermək əvvəlki kimi işləyir, ləngimə yoxdur.
- [ ] **Planım (9 Dek, yeni ekran):** ana səhifədə “Gündəlik təkrar” kartının altında “Bugünkü plan · ~N dəq · 0 / M tapşırıq” sətri var; xəritə kartın altında kəsilmir (kiçik telefonda da). Sətrə (və ya yuxarıdakı qrafik düyməsinə) toxun → “Planım” açılır: “Bu gün” — dəqiqə, tapşırıq sayı, rəngli zolaq, 3 sətir; “Niyə?” izahı açılıb-bağlanır; proqnoz sətri. “Planı başla” → əvvəl təkrar; bitəndə “Plana qayıt” səni Planıma qaytarır, say artıb (məs. 8 / 13), düymə “Davam et” → yeni hissə. Hər ikisi bitəndə “Bugünkü plan bitdi”.
- [ ] **Planım — İrəliləyiş:** “Diqqət istəyir” (səhv etdiyin növ “zəif”), “Sözlər”, “Bu həftə” sütunları (bu günün düz/səhv cavabları görünür), altında köhnə Analiz kartları.
- [ ] **Planı dəyiş:** sağ yuxarı düymə → panel; 5 dəq seç, “Yadda saxla” → plan kiçilir; tətbiqi bağlayıb açanda seçim qalır.
- [ ] **Bir az da məşq:** bir dərs hissəsində (pool-u olan, məs. Bölmə 5) eyni səhvi (məs. am/is/are) 2 dəfə et → nəticə ekranında narıncı “BİR AZ DA MƏŞQ” kartı, “Sən / Düz” nümunəsi; “Məşq et” → 1–2 tapşırıq; “Sabaha saxla” → yaşıl “sabahdan təkrar növbəsindədir”.

### 🆕 9 dekabr — yeni ekran “Səhnəyə qoy” (Dərs 3/4 təkrar hovuzu)
- [ ] **Necə görmək olar:** Dərs 3b və ya 4b-ni bitir, sonra təkrarda / Bacarıq yoxlamasında “SƏHNƏYƏ QOY” çipli tapşırıq çıxır (b5_d3_p4, b5_d4_p4). Yoxla: Kömək düyməsi **yoxdur**; əşyanı barmaqla sürükləyəndə narıncı olub qalxır, ən yaxın halqa bənövşəyi yanır, “Burax — yer seçildi.”; buraxanda əşya yumşaq enib oturur; toxun → yerə toxun da işləyir; yerdəki əşyaya toxunanda geri qayıdır.
- [ ] Yoxla → düz: yaşıl halqa + ✓, paneldə “TƏLƏFFÜZÜ DİNLƏ” cümlələri; səhv: yerdə ✕, əşya qırmızı haşiyə ilə geri, panel hər əşya üçün ✓/✕ sətri + “phone stulun altındadır: under the chair.”
- [ ] Tapşırıq kartında sənəd ikonunun yerində qeydi yazanın dəyirmi üzü görünür (Tessa/İlora/Lamir, öz halqa rəngi ilə).
- [ ] Kiçik telefonda (360×640) sürüşmədən sığır; stulun üstü / stulun altı toxunuşda qarışmır; iPhone və Android-də sürükləmə barmağın altında qalır.

### 🆕 8 dekabr — kodla çəkilmiş “Səhnədə tap”
- [ ] **Bölmə 5-in Dərs 3a (otaq) və Dərs 5a (rəf) tapşırıqları yazılandan sonra yoxla:** səhnə sürüşmədən sığır (kiçik telefonda da); 3 nömrə əşyaların yanında, kəsilmir; toxunanda nömrə bənövşəyi + yerin ətrafında halqa; Yoxla → yaşıl/qırmızı; ekran oxuyucu “2: stulun altı” deyir. Kod: `DrawnScene` (TaskScreens.tsx), yoxlama `check-drawn`.

### 🆕 8 dekabr (gecə) — Bölmə 5, Dərs 6 “Bir qələm olar?” (bir hissə)
- [ ] **Dərs 6 xəritədə açılır** (Dərs 5-dən sonra, bir hissə: 12 ekran + izah). Səs faylı yoxdur — ▶ telefonun öz səsi ilə.
- [ ] Kartlar “Can I have a pen, please?”, “Sure.”, “Here you go.”, sonra **Can I have…? izahı** — sığır? Vurğu **charger** (c09 sitatında).
- [ ] **“Yerləşdir”** (c08, Bölmə 5-də ilk dəfə): Tessa əvvəl Lamirə, sonra İloraya verir → pen / book adların altına sürüşür və toxunaraq da qoyulur? Ad yazıları (Lamir, İlora) görünür?
- [ ] **“İki mesaj”** (c12): Lamirə “Sure.” və “It's on the table.” — çat xətti, ↑ ilə göndər, ✎ ilə düzəlt işləyir?
- [ ] “Söhbəti sırala” (c11: xahiş → İlora “yoxdur” → Tessa verir → Thanks!) və son ekran — söz daşları ilə mesaj (c13: “Can I have your charger, please?”; “my” daşı yanlışdır).
- [ ] Danışıq: “Can I have a pen, please?” / “Can I have a pen?” / “Please, can I have a pen?” (c04), “Sure. Here you go.” / “Here you are.” (c10) tanınır; “Can I have pen?”, “Can I have my pen?”, “Can I take a pen?”, “Here is go.”, “Here it is!” (verəndə) qəbul olunmur.

### 🆕 8 dekabr (gecə) — Bölmə 5, Dərs 5 “Hansı rəngdədir?” (5a, 5b)
- [ ] **Dərs 5 xəritədə açılır** (Dərs 4-dən sonra, iki hissə: 5a 10 ekran, 5b 9 ekran + izah). Səs faylı yoxdur — ▶ telefonun öz səsi ilə.
- [ ] **5a:** kartlar “It's black.”, “What color is it?”; **rəf səhnəsi** (c06, ilk dəfə real dərsdə): Tessa “My bag is white.” → ağ çanta; qara və ağ fincan, ağ çanta rəfdə düz rənglərlə çəkilir? Vurğu **white** (c06 balonu), **red** (c07 variantlarında). “Söhbəti sırala”, söz kartları (“It's white.”).
- [ ] **5b:** əvvəl öz çantanın rəngi (c21 — qara/ağ/qırmızı hamısı qəbul), sonra **rəng izahı** (rəngdədir yoxdur → a black bag → color/colour) — sığır? Vurğu **blue** (c22), **green** (c23 dialoqu), **brown** (c25 balonu). Danışıq: “No, it's white.” / “No, it isn't. It's white.” (c28, rəfdəki ağ telefon — Tessanınkı).
- [ ] Telefon “color”-u necə yazır (colour də qəbul olunur)? “It's black color.”, “It's a black.”, “What color it is?” qəbul olunmur.

### 🆕 8 dekabr (gecə) — Bölmə 5, Dərs 4 “Açarlarım haradadır?” (4a, 4b)
- [ ] **Dərs 4 xəritədə açılır** (Dərs 3-dən sonra, iki hissə: 4a 10 ekran + izah, 4b 10 ekran + izah). Səs faylı yoxdur — ▶ telefonun öz səsi ilə.
- [ ] **4a:** kart “Where are my keys?”, sonra **cəm -s izahı** (key → keys, book → books, pen → pens; Where's / Where are) — sığır? Vurğu **shoes** (c05 variantlarında), **glasses** (c07 dialoqunda “My glasses!”). “Səhnədə tap” (c06): “Under the table.” → masanın altı.
- [ ] **4b:** kart “They're in your bag.”, sonra **It's ↔ They're izahı** (th səsi) — sığır? “Dinlə və təkrarla” (th), vurğu **jacket** (c23 sitatında), kart “Here they are!”, “Cavab cütü”.
- [ ] Danışıq: “Where are my keys?” / “Sorry, where are my keys?” (c04), “Here they are!” / “They're here!” (c26), “They're in your bag.” / “In your bag.” (c29) tanınır; “Where is my keys?”, “Where are my key?”, “Here it is!” (eynək üçün), “It's in your bag.” (açarlar üçün) qəbul olunmur. Telefon “they're”-ni necə yazır (there, their)?

### 🆕 8 dekabr (gecə) — Bölmə 5, Dərs 3 “Telefonum haradadır?” (3a, 3b)
- [ ] **Dərs 3 xəritədə açılır** (Dərs 2-dən sonra, iki hissə: 3a 11 ekran, 3b 9 ekran + izah). Səs faylı yoxdur — ▶ telefonun öz səsi ilə.
- [ ] **3a:** kartlar “Where's my phone?”, “It's on the table.”, “It's under the chair.”; vurğu **table** (c02 sitat balonu “It's a table!”). **Səhnədə tap** (c08, ilk dəfə real dərsdə): Tessa “It's under the chair.” → stulun altı; təkrarda “It's on the table.” → masanın üstü — yuxarıdakı “Səhnədə tap” bəndi ilə birlikdə yoxla.
- [ ] **3b:** kart “Here it is!”, sonra **in / on / under izahı** (3 bölmə: on the table / under the chair / in the bag → “-da” iki cür → the unudulmur) — izah ekranı sığır? Vurğu **box** (c23 variantlarında), **bed** (c25 sitatında). “Söhbəti sırala”, c27 söz kartları (“It's in Ilora's bag.”).
- [ ] Danışıq: “It's on the table.” / “On the table.” / “Your key is on the table.” (c09), “Where's my phone?” / “Ilora, where's my phone?” (c11), “Here it is!” / “It's here!” (c24, c28) tanınır; “It's in the table.”, “It's on table.”, “Where my phone?”, “Here is it!” qəbul olunmur. Telefon “Ilora”-nı necə yazır?

### 🆕 8 dekabr (gec) — Bölmə 5, Dərs 2 “Bu sənindir?”
- [ ] **Dərs 2 xəritədə açılır** (Bölmə 5, Dərs 1-dən sonra, bir hissə, 11 ekran). Səs faylı yoxdur — ▶ telefonun öz səsi ilə.
- [ ] Kartlar “What's that?”, “It's Lamir's.”, sonra **’s izahı** (3 bölmə: Lamir's bag / Tessa's cup / Ilora's key → iki ’s-i qarışdırma → this və that) — izah ekranı sığır? Vurğu **laptop** (c05 variantlarında), **notebook** (c08 dialoqunda), **wallet** (c10 çatında).
- [ ] Danışıq: “What's that?” / “What is it?” / “Excuse me, what's that?” / “Tessa, what's that?” (c04), “No, it isn't. It's Lamir's.” / “It's Lamir's cup.” / “No, that's Lamir's.” (c09) tanınır; “What's this?” (uzaqdakı əşya), “It's Lamir.”, “It's Lamir cup.” qəbul olunmur. Telefon “Lamir's”-i necə yazır (Lamirs, Lamia's)?
- [ ] Yazı: c10 söz kartları (“No, it's Lamir's.”), c12 mesaj “Is this your laptop?” — “Lamir, is this your laptop?” və “Is this your laptop, Lamir?” də qəbul olunur.

### 🆕 8 dekabr (axşam) — Bölmə 5, Dərs 1 “Bu nədir?” (1a, 1b)
- [ ] **Bölmə 5 xəritədə açılır** (test girişi `[1, 2, 3, 4, 5]`): “Əşyalar və rənglər”, Dərs 1-in iki hissəsi. Səs faylı hələ yoxdur — ▶ telefonun öz səsi ilə oxuyur (gözlənilən).
- [ ] **1a:** Tessa “What's this?” oyunu; “It's a pen.” kartı; vurğu **bag** (c05 variantlarında), **key** (c07 dialoqunda). Dialoqlu “Söhbəti tamamla”, şəkilli “Mesaj yaz” (Lamirin şəkli), “Cavab cütü” sığır?
- [ ] **1b:** “It's an umbrella.” kartı, sonra **a / an izahı** (3 bölmə: a doctor / an engineer → a key / an umbrella → yazılışa aldanma) — izah ekranı sığır? Vurğu **cup** (c23 dialoqu), **book** (c24 sitat balonu). “Dinlə və yaz: umbrella”, “Söhbəti sırala”.
- [ ] Danışıq: “It's a phone.” / “It's my phone.” (c09), “It's a bag.” (1b sonu), “What's this?” / “What's that?” (1b əvvəli) tanınır; “It's phone.”, “It's an bag.”, “What this?” qəbul olunmur.

### 🆕 8 dekabr — yeni söz vurğusu
- [ ] **Vurğu — indi Bölmə 5 Dərs 1-də yoxla** (bag, key, cup, book) — yeni söz bənövşəyi, lavanda fonlu, alt xəttli, yanında kiçik “YENİ”; toxunanda məna + səs pəncərəsi (“YENİ SÖZ”, “BU CÜMLƏDƏ”, “Lüğətimə əlavə olundu”); cavab “Köməklə” olmur; variantın içindəki yeni sözə toxunanda variant seçilmir; söz Lüğətim-də var; sonrakı ekranda söz adi (nöqtəli alt xətt). iPhone və Android-də “YENİ” nişanının yeri və alt xəttin rəngi (Android alt xətti mətnin rəngində çəkir).

### 🆕 6–7 dekabr
- [ ] **Şəhərlər dəyişdi (8 Dek):** Bölmə 2–4-də Bakıdan başqa Azərbaycan şəhəri yoxdur — London, İstanbul, Tbilisi, Berlin, Paris; hərf məşqlərində **Riga** (G/J) və **Tokyo** (K/Q) — bəyənirsən? 59 yeni səs (Chirp): telefonda bir neçəsini dinlə, xüsusən “Tbilisi” tək sözü (Whisper tanımadı, cümlə içində tanıdı) və “paris five at mail dot com”. Bölmə 4-də Tessanın valideynləri Londondadır.
- [ ] **Serialın yeni miksi (8 Dek, hər 3 hissə yenidən yığıldı):** fon və effektlər 6 dB aşağı, danışıqda daha da enir, başda yumşaq giriş; hər hissənin fonu fərqlidir (1 — pəncərə yağışı + saat, 2 — gecə çiskini + küçə, 3 — gündüz leysanı + izdiham). İndi sözlər aydındır? Fon həddindən artıq sakit deyil? 3-cü hissədə “Ganja?” çıxdı — turist indi “Hello, Baku!” deyir.
- [ ] **Nənənin səsini seç (12 Dek):** `audio/serial/nene-numune/` — Achernar, Vindemiatrix, Sulafat (hər biri ~8 san). Necə dinləmək: `docs/serial/nene-ses-numuneleri.md`. Seçəndən sonra 6-cı hissə səsləndirilir. Ssenarini də oxu: `docs/serial/hisse-06.md`.
- [ ] **Serial 5-ci hissəni dinlə (12 Dek):** `audio/serial/hisse-05.mp3` (1:44) — Lamir gecikir, açarları, çətir (“Hello, Baku! She's from France! It's her umbrella!” başa düşülür?), dril və işığın sönməsi. Effektlərin çoxu kodla yaradılıb (Wikimedia endirmələri bağlı idi) — süni səslənən varmı? Külək plandan çıxdı. Ssenari: `docs/serial/hisse-05.md`.
- [ ] **Serial 4-cü hissəni dinlə (12 Dek):** `audio/serial/hisse-04.mp3` (1:41) — Tessa (Kore) İlora və Bilidən seçilir? Başdakı süpürgə tanınır (Gemini dalğa/sprey kimi eşitdi)? Qağayılar xoşuna gəlir? Bilinin yeni zəng melodiyası? Sonda nənənin zəngi qarmaq kimi işləyir? Uzunluq (1:41) belə qalır — istifadəçi, 12 Dek. Ssenari: `docs/serial/hisse-04.md`.
- [ ] **Serial 3-cü hissəni dinlə (8 Dek):** `audio/serial/hisse-03.mp3` (71 san) — turist İloradan seçilir? Çamadan, uğultu, çay, pul, təbaşir tanınır? Sonda İloranın fikri (“Hello, France! Hello, Turkey!”) başa düşülür? Ssenari: `docs/serial/hisse-03.md`.
- [ ] **Serial 2-ci hissəni dinlə (7 Dek, axşam; 8 Dek düzəldildi):** `audio/serial/hisse-02.mp3` (113 san) — əskinasların sayılması, qaçan addımlar, damcı və təmir, qələm tanınır? Lamirin “L-A-M-I-R”i və sürətli nömrəsi aydındır? Son (“Fifty. … No.”) kədərlidir? Uzunluq yaxşıdır, yoxsa qısaldım? Ssenari: `docs/serial/hisse-02.md`.
- [ ] **Serial 1-ci hissəni dinlə (7 Dek):** `audio/serial/hisse-01.mp3` — sözlər aydındır, fon səsləri (yağış, qapı zəngi, fincan, qəhvə maşını, telefon, açarlar) tanınır, son kədərli səslənir? Saatın tıqqıltısı mane olmur?
- [ ] **Telefonda sına (6 Dek):** Bölmə 1–4 yeni Chirp səsləri ilə — səs gecikmir, kəsilmir, sürət uyğundur? Şübhəli sətirlər artefaktda: “Bölmə 1–4: yeni səslər” (xüsusən “Azerbaijani”, tək hərflər, səhv cümlələr səhvi “düzəltmədən” oxunurmu). Müqayisə (“Dərs səsləri: köhnə və yeni”) bəyənildi; birdəfəlik kişi — Alnilam.
- [ ] **Yaşlar (6 Dek):** “I'm twenty-five”, “He's fifty-five” bir rəqəm kimi oxunur (əvvəl “twenty, five” — iki rəqəm kimi idi).
- [ ] **Səs dərhal başlayır (6 Dek):** ▶ basanda gecikmə yoxdur (faylların əvvəlindəki nəfəs səsi kəsildi).
- [ ] **Yeni 2D avatarlar (7 Dek):** söhbət tapşırıqlarında İlora, Lamir, Tessanın dəyirmi üzləri yeni 2D şəkillərdir (lavanda saçlı İlora, narıncı kapüşonlu Lamir, qıvrım saçlı Tessa); dairəyə düz sığır, kəsilmir, küncdəki yellənən əl pis görünmür? Bili hələ köhnədir (sonra).

- [ ] **Personaj adları:** dərslərdə və Bölmə 1 imtahanında Leyla/Əli yerinə İlora/Lamir (5 Dek: Luka → Lamir; Lamirin, Lamirə, Lamirəm), sonrakı bölmələrdə Tessa görünür; ingiliscə cümlədə “Ilora”, azərbaycanca “İlora”; şəkilçilər düzdür (Lukanın, Lukaya, İloradır). Səslə “I’m Ilora” deyəndə qəbul olunur.
- [ ] **Maskotun adı “Bili”:** dərslərdə “dostun” yerinə “Bili” görünür, şəkilçilər düzdür (Bilinin, Biliyə, Bilini, Bilidən); səsli cavabda “Hello, Bili” qəbul olunur (telefon “Billy” yazsa da).

Səhv görəndə ekranın şəklini çək, hamısı bitəndə bir dəfədə göndər.

- [ ] **İlora, Lamir, Tessanın yeni səsləri (5 Dek):** böyük insan səsidir (uşaq kimi deyil), aydındır, metal/xışıltı yoxdur? Tessa çox tez danışırmı?
- [ ] **Bili tapşırıqlarda danışmır (5 Dek):** Bölmə 1-də salam/hal/təşəkkür/üzr səsli tapşırıqlarında tərəf-müqabil İlora və ya Lamirdir (şəkli, adı, səsi); Bili yalnız izahda.
- [ ] **Yazılmış səslər dərsdə (5 Dek, telefonda sınanmayıb):** dərsdə ▶ basanda robot səs yox, yeni səslər çalınır; personaj öz səsi ilə danışır (Luka — oğlan, İlora — qız, kafe işçisi — qadın, kişi — kişi); 0.75x / 0.5x yavaşladır; başqa ▶ basanda əvvəlki dayanır; iPhone səssiz rejimdə də eşidilir; öz cavabın hələ telefon səsi ilə oxunur.
- [ ] **Səslər (5 Dek):** `dinle.zip`-dəki 14 riskli faylı dinlə (tək hərflər, am, ten, a, Ms., double B/M) — təbii səslənir? Pis olanın nömrəsini de.

### Ən vacib
- [ ] **Ekran yoxlamasını (audit) yenidən işlət** və nəticəni göndər. Əvvəlki: 21 sığmır (3 Dek 23:36). Düzəlişdən sonra vebdə (390×763) siyahıdakıların hamısı sığır; gözlənti — ən çox B4 D4 “Mesaj yaz” (2-ci variant) qalır. Əvvəl `git pull` və `npx expo start --clear`.

### Axşam yoxla (4 Dek) — ekranın sığması
- [ ] **Söhbəti sırala, qısa söhbət (B1 D7):** balonlar böyükdür (boş yer 40, balon 43 pt), ekran boş qalmır.
- [ ] **B1 D7:** “Hellohowareyou! (çox sürətlə)” görünür; toxunanda yalnız ingiliscə hissə səslənir.
- [ ] **Uzun söhbət (B2 imtahan №16, B3 D3 2-ci hissə №5):** sığır. Ən sıx pillədə “Balonlara toxun…” sətri və balonlardakı ▶ gizlənir, balona toxunanda yenə səslənir — aydındır?
- [ ] **Söhbəti tamamla (B2 D2 2-ci hissə №9) və Sözü tamamla (B4 D5 №4):** sığır; boşluq kapsulu, Dinlə/Kömək düymələri bir az alçaq — gözəl görünür?
- [ ] **İki mesaj yaz (B1 D8):** şəkil yoxdur, ekran sığır, boş görünmür?
- [ ] **Kim nə dedi (B4 D6 №3):** sığır.
- [ ] **B2 D2 “It's zero five zero…”:** sığır; Qısa forma qeydi bir sətirdə: “Mənası eynidir; (') düşən hərfin yeridir.”
- [ ] **B4 D5 izah “Niyə Do?”:** sığır; mətn: “Biz sonda -mı deyirik, ingiliscə əvvələ Do gəlir. Do tərcümə olunmur.”
- [ ] **İmtahan girişi yoxdur:** Bölmə 1–4 imtahanı birbaşa 1-ci tapşırıqla başlayır; sayğac və nəticə düzgündür.

### 3 dekabr (gec)
- [ ] **Tapşırıq şəkli:** yer olan ekranda kart enindədir və sual ilə cavablar arasında ortadadır; sığmayan ekranda köhnə ölçüdə qalır; sürüşmə və ya sıçrama yoxdur. Sonra ekran yoxlamasını (audit) yenidən işlət.
- [ ] **Hərfi oxunuşuna qoş:** hərfin yanında ▶ yoxdur; aşağıdakı oxunuşa basanda həmin hərfin adı ingiliscə səslənir (A, E, I, J, G də düzgün oxunur?).

### 3 dekabr dəyişiklikləri
- [ ] **Yığcam ekranlar** (yalnız sığmayanlarda): boşluq cümləsi 26 pt, seçim düymələri alçaq; Müəllim izahında başlıq 24 pt. Oxunaqlı və gözəl görünür? (“Söhbəti sırala” üçün bax: “Axşam yoxla”.)
- [ ] **Qısaldılmış izahlar:** B3 D5 (She's from), B4 D3 (his/her, her husband), B4 D5 (I have), B4 D6 (How old is she).
- [ ] **Təkrar tapşırıqları (pool), Bölmə 1–4:** bir dərsi bitir → ertəsi gün təkrarda və bacarıq yoxlamasında dərsdə olmayan yeni tapşırıqlar gəlir?
- [ ] **Hərf-hərf səslər** (Bölmə 2 təkrarı): ANNA, SATTAR, ALIYEV aydın, hərf-hərf oxunur?
- [ ] **“I live here.” / “I live in Baku.”** (Bölmə 3): live “yaşamaq” kimi oxunur?

### Audit Dalğa 1A (3 Dek, axşam)
- [ ] **Söhbəti tamamla:** təlimat “Boşluğa toxun, aşağıdan uyğun sözü seç.” (köhnə “Balonlara toxun…” yox).
- [ ] **B1 D3 “Adını soruş”, B1 D6 “Nəzakətlə soruş”:** cavab səsi tam oxunur (“I'm Nora. Nice to meet you!”, “My name is Ali.”).
- [ ] **“Hello Kenan” / “Bye Emily”** yazanda düz sayılır.
- [ ] **Bölmə 4 D5, D6, D8, imtahan:** səhv cavabda “Düzgün cavab” tapşırığın özünə uyğundur (bacın yoxdursa “I don't have a sister.”, ata üçün “How old is he?”).

- [ ] **Söhbəti sırala / tamamla (Dalğa 1B):** iki nəfər növbə ilə; sənin sətirlərin sağda “Sən” ilə, avatarsız; altdakı balonlarda avatar yoxdur; sığır (yığcam rejimdə də).

- [ ] **Dalğa 2:** B2 D7 3-cü hissə yaş kartı ilə başlayır, “Söhbəti sırala” ondan sonra gəlir; B1 D1 təkrarında video zəng sahələri “Zəngdən əvvəl / sonra”; B2 söz kartlarında şəkil işarəsi id yox, təsvir göstərir.

- [ ] **Dalğa 3:** təkrarda (pool) seçim tapşırıqlarında Kömək düyməsi ipucu göstərir; ipucu cavabı açmır. B3 D7 “Do you speak …?” mətnləri; B4 D2 “grandmother” ipucusu; B4 imtahan “babandır, atan deyil”.

### Əvvəlki, hələ yoxlanmamış
- [ ] **Dialoq kartları:** sətrə toxunanda tərcümə açılır; başlıq yoxdur; mətn 16 pt.
- [ ] **“Kim nə dedi?”:** cümlələr bir ağ kartda, aralarında nazik xətt.
- [ ] **Şəkillər:** Seçim, Forma, söz kartında eyni çərçivə (280×156, dairəvi künc). Formada şəkil yuxarıda, başlıq şəklin üstündə.
- [ ] **Kömək düyməsi:** tapşırıq növü yazısının yanında.
- [ ] **Daş ekranı (9 Dek yenidən):** ilk sırada “Başlanğıc” tam görünür (altı kəsilmir, kiçik telefonda da); dalğa xətləri sözlərin üstündən keçmir — yalnız sıraların arasında, solğun.
- [ ] Bacarıq yoxlaması · siqnal kartı · 4 qövslü halqa · maskot əhval-ruhiyyəsi · qarışıq tapşırıqlar.
- [ ] **Yenidən qruplaşdırılmış dərslər:** Bölmə 2 dərs 3, Bölmə 3 dərs 2–3, Bölmə 4 dərs 2.

---

## 2. Açıq işlər (Claude edəcək)
- [ ] **🆕 19 Dek — köhnə ekranda qalan 8 tapşırıq (sahib: “hələlik köhnə ekranda qalsın, sonradan uyğun həll üçün siyahıda saxla”).** Faza 4-də hazır V2 rejimlərinə uyğun gəlmədi:
  - W1 “Sualı qur” kafel kartları (W1.cavab kafel qəbul etmir, K1 sözbəsöz saxlamanı tələb edir): u2d2_c04, u2d5_c07, u2d6_c05, u2d7b_c13;
  - S tapşırıqları: u2d6_c15, u2d1b_c10, u2d1a_c10, u2d5_c17.
  - Eyni səbəbdən Bölmə 3-də: u3d3a_c10, u3d6_c09 (W1 kafel kartları).
- [ ] **🆕 19 Dek — u2d4_c03 (gözləyən) 360×640-da şəkil 57%-ə kiçilir** — açılmadan əvvəl düzəlməlidir.
- [ ] **🆕 19 Dek — sonrakı iş: pool tapşırıqlarının sığma yoxlaması avtomatlaşdırılsın.** `audit-fit` yalnız `lesson.cards`-ı açır (`lessonFlow`), pool tapşırıqlarını yox. Faza 2/3 pool-ları (d1_p2, d3_p2, d5_p1–p3, d6_p3, d8_p1) bu dəfə ekran şəkli ilə əl ilə yoxlandı (360×640, hamısı sığır). Pilot təqdimatını gecikdirməmək üçün sonraya qaldı.
- [x] **19 Dek — web export-da şrift yolu:** səbəb layihələr arasında ortaq Metro keşidir. `expo export --clear` ilə yol düzgündür; CI hər dəfə təmiz quraşdırır. `audit-fit` indi şrift faylı export-da tapılmasa dayanır.
- [x] **🆕 Faza 1 buraxılış addımları (19 Dek edildi):** (1) `check-taught` “d4_c08 və d4_c11 eyni ekran növüdür (situation), dalbadal gəlir” deyəcək — sahibin qərarı lazımdır (aşağıda, §3); (2) `scripts/lib/voice-identity-known.json`: u6d5_c08-in iki “Sure. Anything else?” `ok` girişi strangerF → strangerM (eyni danışan, Kafe işçisi; səs indi datadan), d4_c08@review Noranın “I'm not great.” (strangerF, Nora = bun) üçün `ok` girişi səbəbi ilə — rəyçi razıdır, açılmamış sətir üçün indi yazılmır (AGENTS 22.5); (3) salat/sendviç şəkilləri (`ready:true`) və `REMOTE_IMAGES_BASE`; (4) tam check-all + `screens-switch-test` + fit.
- [x] **🆕 (19 Dek düzəldi, yoxlamalar açara bağlandı, zəiflədilmədi) `screens-switch-test` OFF rejimində 2 köhnə xəta** (Faza 1-dən əvvəl də, 42e9a8e9-da var idi): hamı OFF olanda `check-lipsync` 6 (V2 ekranlarının yad adam sətirləri manifestdə qalmır) və `check-situation-pilot` (u6d4_c08 “Cheese?” pilotun ON olduğunu fərz edir). Yoxlamalar zəiflədilmədən açara bağlı olmalıdır; ON yaşıldır.
- [ ] S2 u6d2_c07 ekranı (`S2Act.tsx`) + DesignLesson qoşulması + tökmə/vermə animasiyası (~4–5 saat, şəkil qərarından sonra). Məlumat, mexanika, səs rolları və `S2.hazirla` yoxlaması hazırdır (18 Dek gecə).

- [ ] **🆕 18 Dek — ortaq səhv panelinin sürüşməsi (sahib: ayrıca iş, indi başlanmır):** S1-də 360×640 / 375×667-də qırmızı panel (“UYĞUN CAVAB”, iki çip, məna sətri, iki düymə, “Yenidən cəhd”) y≈204–255-dən başlayır və öz içində 60–111 pt sürüşür; səhnə arxada ~100 pt qalır. Əvvəldən belə idi (geriləmə deyil). Panel bütün ekranlarda ortaqdır — məzmununa dair qərar lazımdır.
- [x] **18 Dek — S1 nəticə paneli (sahib təsdiqlədi):** nanə “TƏLƏFFÜZÜ DİNLƏ” kartı S1-də qayıtmır; öyrənənin yaşıl balonunun yanında ▶ (qəbul edilmiş cümləni diktor oxuyur), toxunma sahəsi ≥44 pt (ortaq `SoundButton` hitSlop); alternativ düzgün cavabda nümunənin göstərilməsi məcburi deyil. S3 sütunu və R1 d4_c07 düzəlişi təsdiqləndi.

### Müvəqqəti həllər (sahib, 16 Dek 2026: “heç nə təxmini olmasın” — bunlar yekun dizayn deyil)
- [x] **19 Dek — S2.sec `d3_c10` Noranın reaksiyası** (sahib qərarı): kartı alanda səssiz gülümsəyir. Masa pozası artıq yumşaq gülümsəmə ilə çəkilib, ağız tərpənmir. Ayrıca “böyük gülüş” qatı yoxdur.
- [x] ~~S2-də Tessanın ətəyi düz kəsilmişdi~~ → sahibin yeni şəkilləri (`f8960b9b`) qoşuldu (`a78cf5fd`, baza `ee252b04`): ətək əllərin arxasında davam edir; şəkil ölçülmüş barmaq ucu xəttində kəsilir (bu müvəqqəti deyil — masa kənarı oradan keçir). Ağız/göz qatları sahibin şəkillərinə 0,0-da düşür (qatdan kənar fərq = yalnız WebP itkisi).
- [x] **18 Dek — sahib təsdiqlədi:** dinləmə qatları tətbiqə +52 KB (10 webp); uzaq şəkil həddi 215 → 300 KB (Tessanın dinləmə qatı, salat, sendviç bunun içində). S2 tərəfləri: əsas — Tessa, təkrar — İlora (Lamir S2-də yoxdur).
- [ ] **🆕 18 Dek — uzaq şəkil keşi commit-ə bağlıdır** (`remoteImages.ts`, `cache/images/shared/<commit>/`): `REMOTE_IMAGES_BASE` hər dəyişəndə Bölmə 6-nın bütün şəkilləri (~110 KB) yenidən yüklənir; yeni baza telefona internetsiz gəlsə, internet gələnə qədər S2-də portret, W1 U5–U6-da “Şəkil yüklənmədi” (öyrənən dayanmır, XP itmir). Gələcək həll: hər fayla öz versiyası (hash), bütün kitabxana yox.
- [ ] **🆕 18 Dek — S2 Tessa bir addımda görünmə vaxtları** (`S2Act.tsx`): `POSE_WAIT_MS` = 6 s (fayllar gəlməsə portretə keçir), `POSE_DRAW_MS` = 1,5 s (şəkil çəkildi xəbəri gəlməsə göstərir) — agent seçib, koddan gəlmir; sahib təsdiqləməli və ya telefonda ölçülməli.
- [x] **18 Dek — bir ad = bir adam (sahib qərar verdi):** önlüklü kişi (`cafeman`) hər uyğun ekranda **“Kafe işçisi”** (S3 d4_c12 rol kartı və mətni, S1 u6d4_c08, avatar adı), şəxsi ad yoxdur. Səsi şəklindən gəlir (`speakScene.ts` `strangerVoice` → tapşırığın `voice`): “Kafe işçisi”ndə kişi sözü yoxdur, söz təxmini qadın səsi verərdi. Yeni səs yazılmadı (manifest dəyişmədi). Bölmə 6 Dərs 5-in qadın kafe işçisi (dil kafesi, `strangerF`) indi “Dil kafesinin əməkdaşı”dır (sahib, 19 Dek). Başqa ofisiantlara (restoran, Bölmə 1 Dərs 6, Bölmə 2, imtahan) toxunulmadı.
- [ ] **🆕 18 Dek — dinləmə pozası:** mövcud `p1_*_listen` yararsızdır (baş yenidən çəkilib); 6 yeni şəkil gözlənilir (`SEKIL_SORGUSU_FAZA0.md` Əlavə 3). Gələndə qat kimi qoşulacaq.
- [ ] **🔴 18 Dek 2026 — müvəqqəti vizual qadağandır** (AGENTS 24, BIRTALK §5.7). 6 V2 ekranında kodla çəkilmiş və ya aşağı həllli bütün vizualların siyahısı, hazır HD şəkillər və çatışan şəkillər üçün ChatGPT promptları: `docs/ekran-v2/vizual/MUVEQQETI_VIZUALLAR_18DEK.md`. Hamısı əvəzlənməyincə ekran tamamlanmış sayılmır.
- **17 Dek 2026 — `adjustsFontSizeToFit` qalan iki yer** (rəqəm ekranı “Nömrəni yığ”, daşlar): bir sətirlik rəqəm/söz telefonda kiçilir; brauzer auditi kəsik göstərmir, telefonda ən kiçik ölçü yoxlanmayıb. Kəsik mətn yoxlaması (`audit.tsx` `cutTexts`) yalnız vebdə işləyir.
Gözlə seçilmiş və ya hələ dizayn sistemindən gəlməyən hər şey burada durur, təhvildə deyilir; həll olunanda siyahıdan çıxır.
- [ ] **18 Dek 2026 — dərs fayllarındakı köhnə `reading` sahələri** (Yeni söz, lüğət, “Dinlə və təkrarla”): ekranda görünmür, oxunuşu `withPronunciation` bazadan qoyur (`src/data/pronunciation/`). Başqa söhbət dərs fayllarında işlədiyi üçün silinmədi; o iş bitəndə təmizlənəcək.
- [ ] **18 Dek 2026 — Quliyev / Həsənova: oxunuş ilə səs fərqlidir** (qərar sahibindir): sahib vurğunu qu-Lİ-yev, hə-SƏ-no-va seçdi, oxunuş belə yazıldı. Mövcud səslərdə (Gemini ilə yoxlanıb, insan qulağı ilə dinlənməyib) GU-li-yev və ha-sa-NO-va eşidilir: `narrator_03e4988d69`, `strangerF_4ea65af3b0`, `narrator_1f23afe722`, `narrator_3f2c735a83`, `strangerF_18f83c9a7a`, `narrator_4bc62b47ce` (`assets/audio/`). Səs faylları avtomatik dəyişdirilmədi — yenidən səsləndirmək və ya belə saxlamaq sahibin qərarıdır. Lamir (la-MİR) 4 faylda oxunuşla eynidir.
- [ ] **Səsli mesajın müddəti** (“Səsli mesaj · 0:03”, W1/L1): sözlərin sayından hesablanır, səs faylının əsl müddətindən yox (Codex W1 risk 7). Bütün ekranlar üçün birlikdə həll olunacaq.
- [x] ~~Nəticə paneli kiçik telefonda balonu örtürdü~~ → C variantı (sahib, 16 Dek): yığcam panel (yalnız yer çatmayanda) + söhbət yuxarı qalxır + boş sahə gizlənir.
- [ ] **Kiçik telefonda (360–375) qonşunun səsli mesajı** — yaşıl kart W1-dən çıxandan sonra (sahibin qərarı, 16 Dek) brauzerdə ölçüldü, görünən hündürlük / kartın hündürlüyü (52 pt): düz, Köməklə, yazı səhvi, səhv — 360 və 375-də tam (52/52); məşqdə səhv — 360-da 23/52, 375-də tam; partial — 360-da 0/52, 375-də 14/52 (düzəliş kartı və “Sabah…” sətri qalır, panel 306 pt). Öz cavabın, ▶ və reaksiya hər halda tam görünür. Açıq: partial və məşqdə kiçik ekranda səsli mesaj yuxarıda qalır (söhbəti sürüşdürmək olur).
- [ ] **Balonda qısa mesaj (“And you?”) iki sətrə bölünür** (brauzerdə görüldü; `outBubble` `maxWidth: '82%'` + `minWidth: 90` ölçüyə görə qısalan qabın içində). Köhnə üslubdur, bu dəyişiklikdən deyil. Telefonda da belədirmi — baxmaq lazımdır.
- [ ] **`LessonSheets.tsx`-də tokensiz rənglər** (köhnədən): ✓ #10B981, nişan #22C55E / #EF4444, səhv qutusu #FFF9F9 / #FDE2E4, düzəliş qutusu #FFF7ED, mint kart #ECFDF5 / #A7F3D0 və s. `theme.ts`-ə ortaq token kimi köçürülməlidir (görünüş dəyişmədən).
- [ ] **L1 (16 Dek):** avtomatik dinləmə yoxdur (kodda da yoxdur, sahibin sualı). “Hamısı” düyməsi var (17 Dek). Ağız hərəkəti, nəfəs və çayın “oturma” sıçrayışı yoxdur. Sürükləmə yoxdur, yalnız toxun. Uzun ekranda səhnə 1.6-ya qədər böyüyür (`SCENE_GROW`, 17 Dek, sahib: sabit 1.20 yox), amma **3x ekranlarda personajlar art 1 ölçüsündən böyümür** (pozalar ~420 px-dir, 2.5–3 px/pt); 2x ekranlarda (iPhone SE/8, bəzi Android-lər) yer varsa ~1.2 qədər böyüyürlər. Böyümə hamı üçün birdir və yalnız şəkil `PX_TARGET`-i (cihazın sıxlığı, ən çox 3) saxlayanda olur: Paket 1 gələndə özü işə düşür. 430×932-də artan yerin çoxu balonların üstündə divara gedir — telefonda baxılmalı; boş görünərsə Paket 1-ə qədər `SCENE_GROW` aşağı salınır. Fiqurlar ~420 px mənbədir (HD pozalar gələndə dəyişir). Köhnə kartın diktor səsi `narrator_cfbe2121fb.m4a` artıq işlənmir: fayl qalır, açar söndürüləndə yenidən qoşulur.
- [ ] **Vizual audit (17 Dek):** ön plan mebelinin (Paket 4) faylının ölçüsü təxminidir (~25 KB), şəkil gələndə ölçüləcək. Tətbiqdəki 4 fon 720×1080-dir (430 pt-də ~1,8 px/pt, təklif olunan 2 px/pt həddindən aşağı): HD mənbədən yenidən ixrac olunacaq. Bölmələr arasında şəkil həcminin bölgüsü hər faylın işləndiyi bölmə kodda yazılanda hesablanacaq (`VIZUAL_AUDIT_VE_PLAN.md` §6).
- [ ] **Sürüşmə 360×640 (17 Dek):** kök səbəb düzəldi — ortaq “sıx” addım (`SnugFit`). Dinləmə: 75 → 0 (5 ölçünün hamısında 0). Bütün tətbiq: 360×640 734 → 61, 375×667 586 → 33. **Qalan:** (1) 28 “Müəllim izahı” — sahibin qərarı lazımdır (§3); (2) 33 ekran — öz sıx forması olmayan növlər (uzun Yeni söz, söz daşları, Söhbəti sırala/tamamla, Profil kartı) — növbəti addım; (3) foto yeri 60%-ə qədər kiçilir (13 “kiçik şəkil”). Siyahı: `scripts/lib/fit-known.json` (yalnız kiçilir), hesabat `docs/ekran-v2/vizual/audit/SURUSME_360x640.md`. Qoruyucu: `scripts/audit-fit.cjs` + GitHub “Ekran sığması” (`.github/workflows/fit.yml`) — ilk GitHub işi yoxlanmalıdır.
- [ ] **L1 B (17 Dek):** (a) ✅ bağlandı (17 Dek, 4): Paket 2 masa pozaları qoşuldu, əllər masadadır. Kiçik ekranda əllər masanın arxasında qalır (`HANDS` 0.17, `MAX_UNDER` 0.4 — ölçülüb, telefonda baxılmalı); (b) ✅ bağlandı: HD pozalar 700 px-dir, 3x-də də böyüyür; (c) ✅ bağlandı: söndürülən adam divar rəngli örtüklə solğunlaşır (0 KB). Solğun nüsxə faylları lazım olmadı; (d) masanın ölçüləri (TABLE_TOP, DONE_TOP, TABLE_SHARE, TABLE_GROW, TABLE_OVER, TABLE_RY, SINK, SHADE, SHADE_STEPS, ITEM_SINK) brauzer ekran görüntüləri ilə seçilib, telefonda baxılmalıdır; (e) məşqdə səhv cavabdan sonra düz adamın qırıq xətli çərçivəsinin alt tərəfi masanın arxasında qalır — telefonda baxılmalı.
- [x] ~~`SPEECH_DEBUG = true`~~ → bağlandı (`false`, 17 Dek, S1 tapşırığı).
- [ ] **S3 “Mini dialoq” — d4_c12 (17 Dek):** (a) tanış ayaq üstə üçün masa pozası işlənir (`table_bun.webp`, masa və əllər səhnənin altında qalır): ayrıca ayaq üstə poz, göz qırpma və gülüş qatı yoxdur; ölçülər maketdəndir (səhnə 310/320 pt, fiqur 1.2×, pəncərə 148 pt) — HD poz gələndə yenidən ölçülməlidir; (b) “İndi danışa bilmirəm” yalnız o növbəni keçir (söhbət kanonik yolla davam edir); keçilən növbə olsa (səhv və yoxlanmamış növbə yoxdursa) bütün tapşırıq “Keçildi” yazılır (T10 sırası) və “Bye!”-dan sonra kart nəticə panelsiz keçir — sahib baxsın; (c) “Mənə başa sal” səhv növbənin öz izahını açır; (d) səhv panelində hər növbəyə bir nümunə (yerə sığsın deyə; maket S3_14); (e) “Söhbət bağlanır” anı (S3_07) qısadır: “Bye!” bitən kimi nəticə paneli açılır, açılmış mətnlər paneli aşağı çəkəndə səhnədə görünür; (f) ekran oxuyucusu üçün zolağın düyünləri ayrıca oxunmur (yalnız “Növbə x/2”).
- [ ] **S1 “Danış” — d4_c10 (17 Dek, `9adbe608`):** İlora kurs zalında masa arxasında; ilk açılışda sətri özü bir dəfə deyir (450 ms sonra), o danışanda mikrofon bağlıdır, səs bitəndə (və ya xəta olanda) açılır. Mətn cavabdan sonra və ya “Mətni göstər” ilə açılır. Yaz · mikrofon · Kömək bir sırada. Yoxlanmadı panelində ▶ Sən (öz yazın — telefonda çalırmı?), ▶ Nümunə (diktor), Yenidən danış, Yazaraq yoxlat; kart dəyişəndə öz yazın silinirmi? Klaviatura açılanda üz kiçilir (112 pt), yox olmur. Brauzerdə 5 ölçüdə sürüşmə və kəsik yoxdur (audit a15).
- [ ] **S1 “Danış” — u6d4_c08 (17 Dek):** kafe işçisi (bun) piştaxtada, “Cheese?” öz qadın səsi ilə (strangerF), ağzı səsin öz cədvəli ilə açılır-bağlanır (`scripts/lib/lipsync-scene.json`). **Qərar (sahib baxsın):** bu sətir “cheese” sözünü öyrədir (YENİ işarəsi), ona görə S1-in “mətn cavabdan sonra” qaydası burada işləmir — mətn əvvəldən görünür (AGENTS 14). Təkrar versiyası (ofis, həmkar) şəkilsizdir: ofis fonu və həmkar şəkli yoxdur. Reaksiya “Here you go!” zamanı ağız tərpənmir (d4_c10-da da reaksiyada tərpənmir). Brauzerdə yoxlandı: yazı yolu (1 hissə → “Bir hissə qaldı” → qalanı → Əla), səs yolu (Yoxlanmadı paneli), 360×640 / 390×844 / 430×932 sürüşmə 0.
- [ ] **S3 “Mini dialoq” — d4_c12 (17 Dek, Bölmə 1 · Dərs 4 · №12):** kursdakı tanış (bun) ayaq üstə, sağda rol kartı (“Kursdan tanış · Əhvalın: 😊 · Dərsə tələsirsən ⏰”), aşağıda növbə paneli (zolaq · Yaz · “Növbə 1/2” · kiçik mikrofon). Axın: “Nice to meet you! How are you?” → 1-ci növbə (“You too! I'm fine.”; “And you?” deyilsə “OK, thanks!”) → 2-ci növbə (2-ci növbədə ⏰ narıncı yanır; “Bye!”) → “Bye!” → sonda **bir** nəticə. Telefonda baxılacaq: (1) tanışın sətirləri öz qadın səsi ilə, ağzı səsə uyğun açılır; (2) tanış danışanda mikrofon bağlıdır, “1x” və ▶ işləyir, mətn sona qədər bağlıdır; (3) Expo Go: hər növbədə səs yazılır, “yoxlanmadı · davam edir” nişanı, sonda “Yoxlanmadı” paneli — hər növbə üçün ▶ Sən / ▶ Nümunə; (4) yazılı yol: Yaz → cavab → növbə keçir, nəticədə “yazı kimi sayıldı”; (5) 2-ci növbədə səhv (“Hello!”) → boz “Bir də de · bu, məşqdir”, yenə səhv → qırmızı “Bir daha baxaq” (Növbə 1 / Növbə 2 sətirləri), “Yenidən cəhd et” = məşq, nəticə dəyişmir; (6) Kömək: 1-ci basış ipucu, 2-ci “Nümunə” (diktor səsi) → “Düzgündür · Köməklə”; (7) “İndi danışa bilmirəm” yalnız o növbəni keçir, söhbət davam edir. Brauzerdə yoxlandı: 360×640, 360×740, 375×667, 390×844, 430×932 — sürüşmə 0, kəsik mətn yoxdur; səsli, yazılı, “Bir hissə qaldı”, səhv → məşq → səhv, Kömək ×2, məşq təkrarı yolları. Klaviatura açılanda səhnənin 150 pt-yə enməsi yalnız telefonda görünür (brauzerdə klaviatura yoxdur).
- [ ] **R1 fiqurları** ~420 px mənbədir (telefonda bulanıq ola bilər); HD pozalar gələndə dəyişir (`docs/ekran-v2/vizual/v3/R1_plan.md`).
- [x] ~~Bun avatarı gözlə kəsilmişdi~~ → ölçü + standart (`measure-faces.py`, `avatarStandard.ts`, `check-avatars`), ağzı bağlı `bun_neutral.webp`.
- [x] ~~NÜMUNƏ qutusunun gözlə seçilmiş bozu~~ → ortaq `practice` tokeni (`theme.ts`).


- [ ] **Vizual audit tapıntıları (17 Dek, brauzerdə görüldü, telefonda yoxlanmalı):** T3 — 360×640-da 9 köhnə ekran sürüşür, son variant kəsilir (AGENTS 9); T4 — izah kartında “Necə qurulur?” düsturu hərf-hərf şaquli düzülür; T5 — boş təkrar ekranı qara fondadır. Düzəliş ikinci mərhələdə, təsdiqdən sonra (`VIZUAL_AUDIT_VE_PLAN.md` §3, §10).
- [ ] **Ağıllı öyrənim sistemi** (`docs/AGILLI_OYRENIM.md` §6): ~~səhv növləri~~ ✅ → ~~söz yaddaşı~~ ✅ → ~~ağıllı təkrar~~ ✅ → ~~fərdi plan~~ ✅ → ~~ekran~~ ✅ (9 Dek kodda; telefonda yoxlanmalı — §1).
- [ ] **Bulud yaddaşı (istifadəçi, 9 Dek: “sonda edərik”):** irəliləyiş Supabase-də hesaba yazılır, çıxışda telefon təmizlənir, girişdə geri gəlir. Plan: `docs/BULUD_YADDAS.md` (yazılacaq), `user_state` cədvəli + RLS (SQL-i istifadəçi işlədir), `cloudSync.ts`, `check-cloud-sync`. Lazım: Supabase layihəsi və `.env` (URL, açar). Bu işə qədər çıxışda yaddaş silinmir (köhnə vəziyyət).

- [ ] **“Səhnədə tap” (B1 D8, “Goodbye!”):** (a) nömrə dairələri personajların üzünü örtməsin (başın üstünə və ya ayaqların altına); (b) şəkil böyüsün, boşluqlar tarazlansın; (c) oğlanın yeni şəkli (Gemini, prompt yazılacaq): qapıdan çıxır, bədəni bayıra, başını geri çevirib əl edir — indiki şəkildə gələn kimi görünür.
- [ ] B4 D4 “Mesaj yaz” (2-ci variant, 23 pt): veb yoxlamasında sığır, telefonda sığmırdı — yeni telefon nəticəsinə görə baxılacaq.
- [ ] **Açıq cavablı tapşırıqlar (~50)** — yeni ekran növü: əvvəl maket.
- [ ] **Emosiya kitabxanası** — 7 Dek: 42 səs seçilib kəsildi → `audio/emotions/` (676 KB, tətbiqə qoşulmur; `audio/emotions/README.md`). Seçim: ölçmə + Whisper + istifadəçinin Gemini Pro dinləməsi. **Qalıb:** 7 səs yenidən yaradılmalı (Bili chuckle/oh, Tessa laugh/oh-sad/gasp, qadın sigh; kişi oh-sad şübhəli) — Gemini TTS gündəlik limiti ilə.
- [ ] **Tətbiq böyüməsin** (istifadəçi, 7 Dek): səslər 44 MB qalır; yükləmə sistemi qurulanda Bölmə 2–4-ü yükləməyə köçürmək və kiçik format (64k / Opus) təklif et — `docs/BIRTALK.md` §3.7.
- [ ] **2D keçidi** (`docs/IKI_D_KECID.md`, 114 şəkil): Bölmə 1, 2, 3 səhnələri, ana səhifə, onboarding, xəritə, ikon üçün promptlar (köhnə prompt sənədlərindən, toxunulan yerlərin sırası saxlanır); fayl adı və ölçü eyni.
- [ ] **Bili tətbiqdə 2D:** `assets/mascot/hood_*` və köhnə tülkü “BirFox” şəkilləri (`fox_*`, `home/fox.webp`) → yeni Bili (`docs/2d/bili.jpg`-dən, lazım olan pozalar üçün prompt).
- [x] **Serial 1-ci hissə yenidən yığıldı** (7 Dek) — `audio/serial/hisse-01.mp3` (81 san; Chirp + emosiyalar + Wikimedia CC0/ictimai mülkiyyət fon səsləri, `audio/serial/README.md`). Gemini rəyi ilə 2 dəfə düzəldildi (8.5/10). İstifadəçi dinləməlidir.
- [x] **Serial pleyeri maketi** (7 Dek) — artefakt “Serial pleyeri — maket” (https://claude.ai/artifact/VaL1A1rcLR1brxDe3WSERT): əsl 1-ci hissə çalır; səhnə kartı, yağışlı kafe örtüyü (yer tutucu), səs anlarında ikon nişanı (zəng yırğalanır, fincan aşır, telefon titrəyir…), gizli alt yazı (karaoke, toxun → tərcümə, səs/emosiya qeydləri), irəliləmə xəttində səs nöqtələri, 5 san geri, 1×/0.75×, hissələr siyahısı yoxdur (istifadəçi, 7 Dek: “hissələr görsənməsin”), sonda “2-ci hissə Bölmə 2-dən sonra”. Səhnəyə görə işıq (qapı açılanda soyuq, ev sahibi gələndən sonra kafe qaralır), son ekran (“Davamı var…”, eşidilən 4 ifadə ▶ və “Lüğətim”ə +, Yenidən dinlə / Davam et). Kafe örtüyünün promptu `docs/IKI_D_KECID.md`-də — istifadəçi şəkli yaradır. Örtükdə kim danışır: danışanın avatarı böyüyür, öz rəngində döyünən halqa, adı (emosiyada “İlora gülür”), susan solğun — alt yazı gizli olanda da. Vaxtlar `audio/serial/hisse-01.json`-dan (yığma skripti yazır). **İstifadəçi baxmalıdır.** Telefonun titrəməsi və kilid ekranı maketdə yoxdur.
- [ ] ~~Audio-Serial pilotu (Gemini TTS)~~ → 1-ci hissə Chirp ilə hazırdır (6 Dek, fon səsləri müvəqqəti, kodla yaradılıb — real CC0 səslər lazımdır). — hər rol üçün 3 Gemini səs namizədi → istifadəçi seçir → 1-ci hissə (`docs/serial/hisse-01.md`) fon və effektlərlə + Bölmə 1-dən 10 dərs sətri (Qwen ilə müqayisə). API açarı lazımdır; fon/effekt səsləri yalnız CC0/ticari icazəli.
- [ ] **Audio-Serial ssenariləri** — plan `docs/SERIAL_HEKAYE.md`; 1–3 hazırdır, növbəti 4-cü hissə (Bölmə 4, Tessa gəlir). Hər ssenari `node scripts/check-serial.cjs`-dən keçir.
- [ ] **Bölmə 5+**: yeni dərslər; hər dərsə 3–4 təkrar tapşırığı (qayda 11); yeni sözlər tapşırığın içində işarələnir, kart yalnız əsas ifadələrə (qayda 14).
- [ ] Hazırkı ana xəritə (IslandHome) üçün yeni yoxlama skripti (köhnə `check-home-render` köhnəlib).

- [ ] Auditin qalan ~100 orta/təklif bəndi (Dalğa 1–3 bitdi).


- [ ] **13 dekabr · Lamirin sağollaşma pozası.** İlk 2D nümunələrdə (`d1/cafe-door-scene.webp`, `d1/boy-leaving.webp`, `d1/boy-party-leaving.webp`) Lamirin boynu qeyri-təbii dönüb. Üçündə də baş, çiyin və gövdənin dönüşünü birlikdə düzəlt. [Vizual yoxlama siyahısını](YOXLAMA_SIYAHISI.md) hər kadr üçün yenidən keçmədən bu variantları tətbiqə daxil etmə.

### Qiymətləndirmə mərhələ 3 planına yazılanlar (15 Dek, user + ChatGPT)
- Səsli tapşırıqları gündəlik təkrara daxil etmək (indi `registerLesson` voice tapşırıqlarını buraxır).
- Apostrof səhvlərinin (`apostrophe` növü, qrammatikadan ayrıdır) təkrara və mükəmməl dərs bonusuna təsiri — ayrıca müzakirə.
- Kömək səviyyəsi (`TaskRecord.help`, `TaskEvidence.help`: 0 yox, 1 ipucu, 2 ilk söz, 3 variant azaltma, 4 nümunə) indi yalnız saxlanılır — xal və təkrar müddətləri 3-cü mərhələdə.
- Bacarıq halqasında partial hələ “köməklə” kimi yarım sayılır (`skillAnswers`) — 3-cü mərhələdə ayrıca qərar.

## 3. Sənin qərarını gözləyənlər

### 🆕 19 Dek (Faza 2)
- **Faza 2 kodlaşdırması** — plan `docs/ekran-v2/FAZA2_ISBOLGUSU.md` (18 rejim, 296 tapşırıq, 5 paket, birləşdirmə sırası C→D→E→B→A); başlamaq üçün təsdiqin lazımdır.
- **“Şəkil yüklənmədi.” yazısı** şəkil hələ yüklənərkən də görünür (zəif internetdə ~5 s; köhnə davranış) — “Yüklənir…” kimi ayırmaq istəyirsənmi?

### 🆕 18 Dek (Faza 0)
- **9 şəkil** prioritet sırası ilə: `docs/ekran-v2/vizual/SEKIL_SORGUSU_FAZA0.md` (1 `table_tessa` + ağzı açıq variant, 2 `sugar_cube`, 3 `table_front_wood`, 4 `tray_plate`, 5–9 R1).
- ✅ Qərar verildi (sahib, 18 Dek): Ali və Murad üçün şəkil yoxdur — R1 `d4_c07` təkrarı İlora, Lamir və Nora ilə qurulur; ofis həmkarı və Nora mövcud qadın səsində qalır; R1 pini tünd bənövşəyi; HD şəkillərin +229 KB həcmi təsdiq; sahibin yeni şəkilləri (masa, L1 boşqabı, R1 lövhə/qapı/ad kartı/masa üstü/telefon çərçivəsi, 3 göz qırpma qatı) üçün tətbiqə +151 KB (154 536 bayt) təsdiq; mövcud personaj heyəti və Bölmə 7-dən Bili — AGENTS 26, 27.


### 17 Dek (S1 → S3 → S2 tapşırığı)
- [x] **Bir sifət — bir adam (sahib, 18 Dek):** topuzlu qadın Bölmə 1-də hər yerdə **Nora** (R1 məclis, L1, W1); önlüklü kişi **Ofisiant** (sahib, 18 Dek: sonra adı **“Kafe işçisi”** oldu — “bir ad = bir adam” bəndi) — L1 (kafeyə köçdü), S3 d4_c12 (kafedə yeni ofisiant, kişi səsi) və Bölmə 6 u6d4_c08 (tanış ofisiant “Cheese?”). 5 yeni kişi səsi sətri (3 tətbiqdə ~49 KB, 2 yüklənən), ağız hərəkəti ölçüldü; `check-screens` “bir sifət — bir adam” yoxlaması (bir kartın iki variantında təsvir dəyişə bilər). Yeni şəkil yoxdur. `OK, thanks!` (kişi) -17.8 LUFS — normadan 0.8 LU sakit, qulaqla yoxla.
- [ ] **Gecə işi 18 Dek — S2 qərarları** (`docs/ekran-v2/vizual/GECE_HESABAT_18DEK.md` §8): S2 məlumat qatı hazır və açar arxasındadır (`SCREENS_WAITING`); təkrar mətni (İlora/çay/şəkər), yeni ipucu, 4 yeni diktor səsi, mikrofon variantı, DE/RU düzəlişləri, branch adı — sənin cavabını gözləyir.
- [ ] **S2 u6d2_c07 başlaya bilmir — şəkil:** Tessanın masa pozası (`sehne/p2_tessa_table.png`) barmaqları kəsikdir, tətbiqdə webp yoxdur. ChatGPT promptu: `docs/ekran-v2/vizual/v3/SEKIL_EHTIYACLARI.md` §2 (çıxış 467×700 webp ≈ 40 KB). Şəkli göndər, sonra S2-ni qururam.
- [ ] **S2 qəhvə dəsti (ölçüldü):** `coffee_black` 17.0 KB, `coffee_milk` 16.6 KB, `milk_jug` 16.9 KB = 50.5 KB, `props_coffee.webp`-dən kəsilir (ağ porselen üslub, `tea_cup`-dan fərqli). Tətbiqə qoyum (Bölmə 6 → yüklənən hissə, yoxsa tətbiqin içi)? Bütün U5–U6 şəkil planı (~185 KB, plate prompts) eyni sənəddədir.
- [ ] **S3 d4_c12 rol kartı “Əhvalın: 😊”** (təsdiqlənmiş maketdən): öyrənənə “yaxşı” halı göstərir, amma “I'm tired / sad” də qəbul olunur (birinci növbənin qaydası köhnə kartla eyni qalmalıdır — check-screens). Seçim: sətri saxla / çıxar / ziddiyyət variantı əlavə et (köhnə qaydanı dəyişir).

### ✅ 17 Dek (3) — “Müəllim izahı” kartları kiçik ekranda sığmır → cavablandı: **A**
Sahib (17 Dek): yer çatmadıqda məntiqi hissələrə bölünsün, 1/2, 2/2 göstəricisi olsun, mətn itməsin, XP və irəliləmə dəyişməsin. Qalan 33 ekranın sıx görünüşü (səbəbə görə qruplaşdırılıb, ortaq komponentlərdə), foto kiçik görünən 13 ekran (şəkil vacibdirsə həddən artıq kiçilməsin) də düzəlsin. Alman/rus dillərinin uzun mətnləri nəzərə alınsın — sığdırma cümlələrə və tapşırıq ID-lərinə bağlı olmasın. Hədəf: standart şrift, klaviatura bağlı, 5 ölçüdə 0 məcburi sürüşmə, 0 kəsilmiş mətn, oxunaqlı şəkillər.

(köhnə sual) “Müəllim izahı” kartları kiçik ekranda sığmır
- 28 kart 360×640-da sığmır (51–442 pt artıq); 5-i 390×844-də, 1-i 430×932-də də sığmır. Uzun qayda mətnidir; mətni gizlətmədən bir ekrana sığmır, indi sürüşür.
- **Seçim:** (A) uzun izahı iki ekrana bölmək (“Davam et” ilə ikinci hissə) — məzmun eyni qalır, sürüşmə olmur, iş: kartların bölünməsi + yoxlama; (B) yalnız bu oxu kartında sürüşməyə icazə (tapşırıq deyil, oxu kartıdır). Tövsiyə: A — qayda 9-a uyğundur.

### 🆕 17 Dek (2) — vizual audit, ikinci mərhələ: yeni qərarlar (bir yerdə)
1. **Həcm (L1 ilk dilimi, ölçülüb WebP q80):** Paket 1–3 gəldi və qəbul olundu (35 şəkil; hamısı tətbiqə çevrilsə 1,64 MB: P1 540 KB, P2 272 KB, P3 830 KB). L1 üçün indi lazım olan: masa pozaları (kafe işçisi, topuzlu qadın, İlora, Lamir) 152 KB + kursun istirahət otağı 73 KB + 4 solğun nüsxə 123 KB + 2 danışan poza (topuzlu qadın, Lamir — masa pozasının üzü, skriptlə; ~75 KB, hazırlananda ölçülür) ≈ **0,42 MB**; köhnə L1 faylları (~68 KB) çıxır → **xalis ~+0,36 MB**. Tətbiqə daxil edilsinmi? (Əvvəlki “HD İlora +13 KB və 57 KB solğun nüsxə” sualını bu əvəz edir.)
2. **T2 məzmun dəyişikliyi:** 32 tapşırıqda situasiya cavabı verir (`docs/ekran-v2/vizual/audit/T2_SITUASIYA_CAVAB.md`, 10 şübhəli ayrıca). Hamısında şəkil lazımdır; şəkil gəlmədən mətn dəyişməz. Bəzi təkliflər zəifdir (məs. u4d2b_c16: “şəkildəki uşaq” oğul ilə qardaşı ayırmır) — tətbiqdən əvvəl hər biri ayrıca göstəriləcək.
3. **Ekran oxuyucusu:** tövsiyə — şəklə Azərbaycanca təsvir etiketi (vəziyyəti deyir, ingiliscə cavab sözünü yox); oxunması Kömək sayılmır.
4. ✅ **S1 — cavablandı (sahib, 17 Dek):** bax `docs/ekran-v2/vizual/S1_HAZIRLIQ.md` §0 “Sahibin S1 qərarları”.

### ✅ 17 Dek — Vizual audit, birinci mərhələ: cavablandı (sahib, Codex-in rəyi ilə)
B + HD, solğun nüsxə (yalnız lazımi neytral pozalar, həcm əvvəl göstərilir); kursun kiçik kafesi olan istirahət otağı; PixelRatio ilə adaptiv böyütmə, ən çox 3 px/pt; paketlər 1, 3, 2 yüksək, 4 ehtiyaca görə, əşya kitabxanası; U1–U4 içəridə, U5–U6 yüklənir (əlavə həcm ayrıca təsdiq); situasiya cavab verməsin (məzmun dəyişikliyi əvvəl göstərilir); yer hekayədə qalır, hər dərsin öz konsepsiyası; Tessa ilk dəfə U4-də, şəkil səsə uyğun; u5d3_c06: “İlora telefonunu axtarır. Tessa cavab verir. Şəklə bax.”; SVG masa yaxşı alınsa şəkil məcburi deyil; əllər Paket 2-yə qədər müvəqqəti.

### (köhnə sual siyahısı) 17 Dek — Vizual audit və səhnə müxtəlifliyi, birinci mərhələ (`docs/ekran-v2/vizual/audit/VIZUAL_AUDIT_VE_PLAN.md` §9)
1. L1: **B** (dairəvi masa ön planda, belləri örtür) + deaktiv adam üçün “solğun nüsxə”?
2. L1 məkanı: “kursun istirahət otağı” (yeni fon), yoxsa kurs dəhlizində qalıb kafe işçisi başqa personajla əvəzlənsin?
3. Böyütmə: sabit 1.20 yerinə “boş yer + personaj ≥ 3 px/pt” qaydası?
4. ChatGPT paketləri (`docs/previews/ekranlar/CHATGPT_SEHNELER.md`): 1 HD köməkçilər, 2 masada pozalar, 3 on iki məkan, 4 ön plan (istəyə bağlı). Hansıları göndərək?
5. Həcm (~3,0 MB, 4 fonun yenidən ixracı daxil): Bölmə 1–4-ün şəkilləri tətbiqin içində qalsın, Bölmə 5–6-nınkılar yüklənsin?
6. Şəkil gələn tapşırıqlarda cavabı verən situasiya mətni (məsələn, “masanın üstündə”) dəyişsin? Bu məzmun dəyişikliyidir.
7. Mətnə zidd məkan təklifləri (məsələn, U3.d4 hostel → qatar): yer olduğu kimi qalsın?
8. B-teqdə U1–U3-dəki 17 Tessa fiquru yad qadına çevrilsin?

### ✅ 17 Dek — L1 pilotunun sualları cavablandı (sahib, Codex-in rəyindən sonra)
1. Avtomatik dinləmə — **hələlik yox**. 2. Kafe, su, Lamir — **qəbul**. 3. “Hamısını dinlə” — **hə**, əvvəl maket (Codex qaydaları: soldan sağa, 300–500 ms ara, danışan işıqlanır, ✓ yalnız sona qədər dinlənəndə, tək balona toxunmaq ardıcıllığı dayandırır, sönən adam atlanır, sürət hamısına, kart dəyişəndə dayanır, Kömək sayılmır). 4. Ağız hərəkəti — **S1-dən sonra**. 5. Panel açıq olanda sətirlər tam gizlənir — **edildi**. 6. “Thanks!” adamın öz balonunda müvəqqəti görünür, sonra əvvəlki sətir qayıdır, üz və saç örtülmür — **əvvəl maket**. 7. Məşqdə düz cavab: ortaq neytral panel “Bu dəfə düzdür!” / “Bu, məşqdir. Nəticən dəyişmir.” — **edildi**. 8. Dinləmə ekranlarında “Yoxlanmadı” + tapşırığa uyğun mətn — **edildi** (“Cavabın düzdür.” L1-dən başqa tapşırıqlar üçün Claude-un ifadəsidir — sahib baxsın). 9. Böyük telefonda interaktiv səhnə böyüyür, ilk sınaq həddi 1.15–1.20 — **növbədə**. 10. “Sözü tamamla”da səhv cümlə səslənmir — **edildi**.
- Codex riskləri R1–R4 və Q1 düzəldi (17 Dek). R7 (toxunma sahəsi) artıq düz idi: 36 pt + hitSlop 4 = 44 pt. R6 — gələcək məlumat üçün qeyd: təkrar versiyasında `give.people` sırası dəyişəndə `narrowNote` yenidən yoxlanmalıdır.
- **İş sırası:** R1–R4/Q1 ✅ → 5 ✅, 7 ✅, 8 ✅, 10 ✅ → 6 ✅ (kodda) → 3 ✅ (kodda, “■ Dayandır” sığmadı: 102 pt, yer 86 pt → “■ Dayan”) → səhnənin böyüməsi (9) ✅ → telefon yoxlaması → S1.
- **Sonrakı mərhələyə yazıldı (sahib, 17 Dek — unudulmasın):** (a) ✅ edildi (17 Dek, 5): çay seçilən adama yumşaq hərəkətlə keçir, geri götürüləndə yumşaq qayıdır; (b) S1-dən sonra bütün uyğun personajlara səsə uyğun ağız hərəkəti (L1 daxil). “Cavabın düzdür. Mətni gördüyün üçün dinləmə yoxlanmadı.” ifadəsi təsdiqləndi.

### 🆕 15 Dek — V2 maketlər, 2-ci raund (`docs/ekran-v2/vizual/maketler_v3.html`, kod dəyişməyib)
- 6 ekran yenidən quruldu (S1 üz-üzə, S2 əşyalı mətbəx, S3 iki tərəfli dialoq, L1 masa ətrafı, R1 mantar lövhə, W1 mesajlaşma). 3 qiymətləndirici: ciddi səhv yoxdur, orta ~7.2 (köhnə ~5.6). Telefonda yoxlanmayıb.
- Şəkillər: `vizual/v3/teqdimat/*.png`. Hər ekranın planı və sualları: `vizual/v3/<EKRAN>_plan.md`.
- ✅ Sahib qərar verdi (1b 2a 3b 4a 5a 6a, peşəkar yanaşma): `vizual/v3/QERARLAR.md`. Maketlərdə "Yoxlanmadı" düyməsi "Davam et" oldu. HD pozalar: `vizual/SEKIL_PROMPTLARI_2_HD.txt`. Hərəkət pozaları (18 prompt, 16 Dek): `vizual/SEKIL_PROMPTLARI_3_HEREKET.txt` — sahib ChatGPT-də çəkdirəcək, şəkillər gələndə kanonla üst-üstə yoxlanacaq.
- Növbəti iş (yeni söhbət): `docs/ekran-v2/is/agilli/TAPSIRIQ_2_SAHIB_QERARLARI.md`.
- ✅ **16 Dek — sahibin 6 detalı düzəldildi** (`vizual/v3/QERARLAR.md`, “Sahibin 6 detalı”): mikrofon yazarkən ikonla + dalğa halqaları (S1, S2, S3 eyni, `base.css` `.micrec`); S2 mətni “Tessaya qəhvə hazırlayırsan. ① Süd qatmazdan əvvəl onun zövqünü soruş.” (sahibin “Soruş, süd sevir?” variantı tərcümə olduğu üçün yox — istəsən dəyişərəm); S3 sıxlığı azaldı; R1-də qeyd üzü örtmür; səhv panelində əsas düymə hər ekranda “Yenidən cəhd et”, kiçik “Davam et” hər ekranda eyni. Bir Opus yoxlayıcı iki dəfə yoxladı. Telefonda yoxlanmayıb (maketdir). **Növbəti: pilotun kodlaşdırılması** — kodda dəyişəcəklər `QERARLAR.md` 1 və 6-da.
- ✅ **Qərar 7 (16 Dek):** “Bir hissə qaldı!” panelinin əsas düyməsi “Qalanını de” / “Qalanını yaz” (maketlərdə edildi; kodda `DesignLesson.tsx:1285` pilotla dəyişəcək).
- ✅ **16 Dek — maketlər kodla tutuşduruldu** (`vizual/v3/KOD_TUTUSDURMA.md`, 119 fərq): təsdiqlənənlər düzəldi (tısbağa → “1x”, ⏸ oxunarkən, kodun səs xətti, ortaq Kapsul/Field/KindChip, R1 yaşıl dinləmə kartı, dərs 4-də “Qaydaya bax” geri). Sahibin qərarını gözləyən ~21 bənd maketdə dəyişməyib — sual siyahısı verilməlidir. S2_09 klaviatura kadrında səhnə 106 px (bilərəkdən: kod səhifəni sürüşdürür).
- 🔄 **16 Dek — ağız hərəkəti (səsə uyğun dodaq), öz vasitələrimizlə:** plan `vizual/agiz/PLAN.md`. Hazır: ağız cədvəlləri bütün İlora/Lamir/Tessa səsləri üçün (`src/data/lipSync.ts`, 847 səs, `scripts/build-lipsync.py`, yoxlama `check-lipsync`), üz şəkilləri (`assets/characters/talk`, 168 KB, `scripts/build-talking-faces.py`), komponent `TalkingFace.tsx`, pilot yalnız `d4_c10` (`src/config/talkingPilot.ts`). Gözləyir: telefonda yoxlama → sonra başqa tapşırıqlar / V2 S1 ekranı.

### 🆕 15 Dek — Ağıllı dərs sistemi (`docs/ekran-v2/AGILLI_DERS_SISTEMI.md`, kod dəyişməyib)
- 31 sıra qaydası (ekran ritmi, şəkil, bacarıq, çətinlik) + 5 adaptiv qayda. Yeni CI yoxlaması `scripts/check-lesson-rhythm.cjs`: indiki 8 pozuntu qəbul olunub, **yeni pozuntu CI-ı qırmızı edir**.
- 640 tapşırığa şəkil teqi: səhnə 224, yüngül 362, şəkilsiz 54 (`is/agilli/B_vizual_teq.csv`).
- Qərar lazımdır (§5): gün bir oturuşdurmu; səviyyələr; 5 teq + 3 imtahan köçürməsi; U3 açılışları; `u4d5_c12` götürülməsin; Tessa U1–U3-də; imtahanlar dərslərdən asandır; Q3 (SQ3) təkrar cədvəlinə yazsın, ya yalnız məşq olsun.

### 🆕 15 Dek — 3D silindikdən sonra
- **V2 maketləri:** `docs/ekran-v2/vizual/maketler_v2.html`. Qərar lazımdır:
  - B istiqaməti (səhnə + personaj) qəbul olunurmu?
  - Çatışmayan 3 şəkil: kurs səhəri, ziyafət otağı və Bili halları.
  - Tessanın dəri tonu.
  - 4 köməkçi personaj.

### 🆕 15 Dek — Sərbəst cavab namizədləri (Qiymətləndirmə mərhələ 4)
- `docs/SERBEST_CAVAB_NAMIZEDLER.md`: 14 namizəd (8-i Bölmə 6, 4-ü Bölmə 5, 2-si Bölmə 4), sərbəst olmamalı qruplar və 5 sual. Dərs və kod dəyişmədi.
- **16 Dek — ilk sınaq edildi (6 namizəd, əsas + təkrar):** u6d1_c06, u6d2_c05, u6d3_c06, u6d7_c02, u5d5_c21, u5d6_c04. Tapşırıqda `choices` sahəsi (Məhdud seçimli), Kömək nümunəsinin altında “Bu, bir nümunədir…”, nitqdə artikl/cəm səhvi “Yoxlanmadı” (yalnız yazıda yoxlanır, `Variant.written`). Test: `scripts/check-free-answers.cjs`. Ölçmə: B5 Yaddaşdan 38→36, Sərbəst 0→2; B6 Yaddaşdan 25→21, Sərbəst 5→9; köməksiz pay dəyişmədi (28%, 29%).
- **16 Dek (axşam):** semantik düzəlişlər edildi; partnyor reaksiyası və qalan 8 namizəd analiz olundu — `docs/SITUASIYA_VE_REAKSIYA_ANALIZ.md`.
- [ ] **Situasiya cavabı maketi v2** — təsdiq: `docs/previews/ekranlar/claude-situasiya-maket-v2.html` (+ `.png`), 10 kadr. Açıq suallar sənədin §3-dədir.
- [ ] **Partnyor reaksiyası** (`replies`, cavaba görə) — mexanizm təsdiq gözləyir. Səsləri hazırdır (17 Dek): `friend_6aac489f6f` “Oh, OK! I like tea.”, `boy_2b8f018fc3` “Oh, OK! I like coffee.” → `audio-remote/en/unit6/`; hələ heç bir dərsə qoşulmayıb, ona görə `REMOTE_AUDIO_BASE` dəyişmədi — mexanizm qurulanda yenilənməlidir.
- **17 Dek:** Situasiya cavabı pilotu yalnız u6d4_c08-də (əsas + review), son maket v3 — `docs/SITUASIYA_VE_REAKSIYA_ANALIZ.md` §6.
- [ ] Qalan 8 namizəd (tövsiyə: 6 və 2 — Situasiya ekranı ilə), spontan danışıq, Missiya — ayrıca icazə ilə.
- [x] `check-onboarding-flow` köhnəlmişdi: saxta modulda `ScrollView` yox idi. 15 Dek-də əlavə olundu, yoxlama keçir. `TouchableOpacity` lazım olmadı.
- [ ] u6d7_c02: seçimə görə fərqli cavab (Tessa: “Me too!” / “Oh, OK!”) üçün mexanizm və səsləndirmə lazımdır — indi cavab yoxdur.
- Xal sistemi, XP, bonuslar, Bacarıq halqası, təkrar müddətləri hələ dəyişmir (istifadəçi, 15 Dek). Partial və Kömək olduğu kimi qalır.

- [ ] **14 Dek · Qiymətləndirmə + mərhələli kömək — təklif:** `docs/QIYMETLENDIRME_KOMEK.md` §4 (A–D qərarları), maket `docs/previews/ekranlar/claude-komek-maket.png`. Təsdiqdən sonra mərhələ 1 (partial). Sual: 🟠 nəticədə narıncı “Davam et” düyməsi (AGENTS 7-yə istisna) olarmı?

- [ ] **14 Dek · Ölçmə nəticəsi** (`docs/OLCME_ISTEHSAL.md`, `node scripts/measure-production.cjs --write`): köməksiz cavab 28%, spontan 0%. Növbəti addım (pedaqoji rəy, prioritet): 2) mərhələli kömək + 3 nəticəli qiymətləndirmə, 3) Missiya prototipi (Bölmə 6 kafe), 4) Situasiya cavabı, 5) Tərcüməçi ol, 6) bölmələrarası təkrar. Tapılan 7 tapşırıq (dinləmə 2, zəif variant 5) — düzəliş təsdiqini gözləyir.

- [x] **13 Dek · Dərslərin keyfiyyəti — Codex yoxlaması (Bölmə 1–6):** hesabat `codex/ders-yoxlama`; Claude yoxladı, təsdiqlənən bəndlər düzəldildi (aşağıda telefonda yoxla).

- [ ] **13 Dek · Situasiya cavabı maketi — ChatGPT ilə müzakirə:** Claude maketi `docs/previews/ekranlar/claude-situasiya-maket.html` (+ `.png`). ChatGPT-yə `CHATGPT_SITUASIYA_MUZAKIRE.md` mətnini yapışdır, PNG-ni əlavə et, cavabını Claude-a gətir → birləşmiş maket → təsdiq → kodu Codex yazır.

- [ ] **Ödənişli offline qovluğu ehtiyat nüsxədən çıxarılsın (düymədən əvvəl):** `expo-file-system` bunu edə bilmir; kiçik native modul (iOS `isExcludedFromBackup`) və Android backup qaydaları (config plugin) lazımdır — yeni development build tələb edir. Nə vaxt edək? (12 Dek)

- [x] **Canlı söhbət + Zəng maketi təsdiqləndi (9 Dek):** `docs/previews/ekranlar/antigravity-maket.html` — kodu Antigravity yazır (`ANTIGRAVITY_KOD_PROMPT.md`), Claude Opus agentlə yoxlayacaq (`EKRAN_STRATEGIYASI.md` §10).

- [x] **“Planım” maketi təsdiqləndi (9 Dek, v4):** https://claude.ai/artifact/KeivQLjjyrVfXjxKE2kEk6 — kodu yazıldı (9 Dek). Həftə qərarı (istifadəçi, 9 Dek): Bacarıq yoxlaması və imtahan cavabları cavab sayına daxildir, keçilən hissəyə yox.

- [ ] **Ağıllı öyrənim (9 Dek):** `docs/AGILLI_OYRENIM.md` §7 — 3 sual (təkrar yığılanda yeni dərs; “Bir az da məşq” könüllü; səhv növləri siyahısı).

- [ ] **Ekran strategiyası (9 Dek):** `docs/EKRAN_STRATEGIYASI.md` — 17 ekran, 7 növ çıxır, 6 yeni, Missiya, metriklər. Təsdiq et → ilk maket Missiya.

- [ ] “Hərfi oxunuşuna qoş”: artıq variant (pe, xe, ne…) səssizdir — buna görə yanlış olduğu bilinə bilər. Ona da səs verilsin?
- [ ] Faizlər imtahan, Analiz və lüğət testi ekranlarına qayıtsın?
- [ ] Google Cloud: 2-step verification **8 dekabra qədər**.
- [ ] Birbank: Google-un $50 bloku (6 Dek, RRN 634018647527) və 15.48 ₼ ƏDV qayıtdımı (~13 Dek yoxla).
- [ ] **Audio-Serial hekayə xətti — “Bilinin kafesi” (7 Dek, istifadəçi “kafe olsun”):** oxu və təsdiq et / dəyiş (`docs/SERIAL_HEKAYE.md`). 1-ci hissənin ssenarisi uyğunlaşdırıldı (`docs/serial/hisse-01.md`); səsi yenidən yığılmalı.
- [ ] Audio-Serial: ilk 4 hissə (~2–3 MB) tətbiqin içində qalsın? (7 Dek “tətbiq böyüməsin” qaydasına görə məsləhət: yox, hamısı yüklənsin)
- [ ] Heç yerdə işlənməyən Expo şablon şəkilləri (`assets/images/react-logo*`, `expo-*`, `tabIcons/`, `home/approved_*`, `vocab/nice_to_meet_you.png`) silinsin?
- [ ] Maskotun ağız şəkilləri — Gemini üçün prompt yazım?
- [ ] B1 D8 “İki mesaj yaz” hələ sığmasa: söhbət ekranında şəkil qalsın, yoxsa §5.3 qaydası (söhbətdə şəkil yoxdur) tətbiq olunsun?


## 4. Nəzərdə tutulanlar (icazə / hesab lazımdır)

- [ ] **Zəng — sona saxlanır** (istifadəçi, 8 Dek): dərslər və serial ondan asılı deyil; development build, server/yükləmə sistemi və daha çox öyrədilmiş söz hazır olandan sonra qurulur (`docs/AI_ZENG.md`). Ora daxildir: zəng maketi; Bilinin Azərbaycan dilində 3 nümunə cümləsi (Gemini; Cloud TTS-də az-AZ yoxdur, §5) — bu sonuncu istənilən vaxt erkən də edilə bilər.
- [ ] ⚠ **Mütləq (5 Dek, istifadəçi):** Bölmə 5-dən səslər tətbiqin içinə qoyulmur — bölmə açılanda internetdən yüklənir və telefonda qalır (Audio-Serial da). Bölmə 5 səsləndirilməzdən əvvəl qurulmalı (`docs/BIRTALK.md` §3.7).

- [ ] **Növbəti addım (4 Dek axşam):** səsləndirmə — səslərin hamısı seçilib, manifest (`audio/audio_manifest.json`) və Colab faylı (`colab/ses_yarat.ipynb`) hazırdır; 1847 səs hazırdır, yoxlanıb, emal olunub (`assets/audio/`) və dərs ekranına qoşulub (`expo-audio`, 5 Dek; telefonda sınanmalı). Qalan: başqa ekranlar (əlifba, qaydalar, lüğət) və söz-söz oxunuş hələ TTS (`docs/SESLENDIRME.md`). Bulud mühitində Hugging Face ünvanları açılıb (model yükləmək üçün).

- [ ] Sertifikat və paylaşma.
- [ ] `expo-asset` + yeni APK.
- [ ] Sentry (xəta izləmə) və statistika.
- [ ] Həftəlik EAS buildləri.
- [ ] Real səslər (TTS əvəzinə): manifest skripti → Colab (Voice Clone) → emal (kəsim, -16 LUFS, m4a) → `expo-audio` (`docs/SESLENDIRME.md`).

---

## 5. Bitənlər (son)
- **19 Dek 2026 (Codex qeydləri raundu):** L1.ferq qatar kənarı, L1.qerar lift böyüdü + 44 pt toxunma (kiçik kartda düymə kəsilməsin deyə zoom məhdudlaşır); W1.ilk/iki/sekil çat yazı sahəsinə qədər, öz şəklin böyük, qrup çatlarında silüet yerinə “3 nəfər” + İlora/Lamir; d3_c10 səssiz gülüş; R1.son təkrar yeni dialoq; S1.sekil hərf adları qəbul olunur; şrift — Metro keşi (`--clear`, `audit-fit` qoruyucu). Qrup adı rəngi bir ortaq funksiya (`memberNameColor`). Yeni yoxlamalar: qrup çatı, boş thanks, hərf qiymətləndirməsi. check-all yaşıl, fit tam: 1447 + 252 gözləyən, 5 ölçü, 0 problem. Bir Opus kod rəyi + təkrar, bir Sonnet məzmun rəyi. Əvvəl/sonra: `docs/ekran-v2/faza2/ekranlar/yekun/oncesonra/`. Pilotlar bağlıdır.
- **19 Dek 2026:** Faza 1 bitdi — sahibin qərarları (S1.basla mətni, S1.novbe ▶ və mikrofon kilidi, kart sırası c11→c09→c08, W1-də ünvan adı ortaq yoxlayıcıda, 😊 ziddiyyəti, “Halını da de”, L1.hazirla sahə/ölçü, salat və sendviç WebP + uzaqdan kitabxana, “Dil kafesinin əməkdaşı”, 3 səs girişi, switch-test OFF), 8 tapşırıq açıldı; bir Sonnet + bir Opus rəyi və təkrar yoxlama; check-all 68/0/0, switch-test yaşıl. Faza 2 planı: `docs/ekran-v2/FAZA2_ISBOLGUSU.md`.
- **18 Dek 2026 gecə:** Faza 0 bitdi (S1 zolaq, S3 sütun, R1 d4_c07, L1 canlılıq, dinləmə pozaları +52 KB, S2 Tessa bir addımda, #185 kökündən + test, Tessanın yeni şəkilləri, “Kafe işçisi” adı hər yerdə). Faza 1 pilotu: 5 rejim (S1.basla, S1.novbe, W1.cavab, W1.qaralama, L1.hazirla) + d4_p3, 8 tapşırıq, `NEW_CONTENT` siyahısı; bir Sonnet məzmun rəyi, bir Opus kod rəyi, düzəlişlər və təkrar yoxlama; real vaxt ≈ 1 saat 45 dəq (`FAZA1_PILOT_PLANI.md` §7).
- **18 Dek 2026 (ikinci söhbət):** 5-ci məntiq yoxlaması bağlandı (Bölmə 2 + yoxlayıcı); Bölmə 2-də səssiz yad adam sətirləri → `strangerM2`; “De: …” tapşırıqlarına qayda 21 (Bölmə 3–4, 8 kart); Azərbaycan İ/I kiçilməsi + `check-letter-case`; adaptiv dərs çipi; DE/RU mətn sığması; U5–U6 şəkil yükləmə və keş (`check-remote-images`); S2: əşyalar `props_coffee.webp`-dən (yüklənən), südlü qəhvə açılır, şəkər çayın rəngini dəyişmir, real dərs axını testi; qayda 24 (müvəqqəti vizual yoxdur); 640 tapşırığın köçürmə planı `docs/ekran-v2/KOCURME_PLANI_640.md` (köçürmə ayrıca təsdiqlə). Hesabatlar `docs/ekran-v2/hesabat-18dek-2/`.

- **16 Dek:** 4 açıq səhv bağlandı: şəkilsiz “Səhnədə tap” mətni və başlığı, b2_d2_p1 tam nömrə (mövcud səslə); B1 imtahan №14 (artıq 2 danışan) və u5d3_c24 ipucu (artıq cavabı demir) əvvəlcədən düzəlmişdi — siyahıdan silindi.

- [x] **15 dekabr.** Tapşırıq 2 icrası. Hesabat: `docs/ekran-v2/is/agilli/tapsiriq2/ICRA_HESABATI.md`.
  - Sıra xəritəsi işə salındı: must pozuntusu 8 → 0, xəbərdarlıq 136 → 128.
  - 4 vizual teq dəyişdi.
  - U1–U3-də Tessa adsız qadınla əvəzləndi. 16 yeni strangerF səsi yazıldı: 10 + sahibin icazəsi ilə daha 6. U1–U3-də Tessa səsi qalmadı.
  - İmtahan mərhələ 1: 14 tapşırıq, yalnız mətn. Yeni yoxlama: `check-exam-stage1`.
  - Tətbiqə qoşulan səs 334 KB azaldı.
  - Yoxlayan: Opus agenti. Tapdığı 5 səhv düzəldildi, sonra eyni agent yenidən yoxladı.

- [x] **17 dekabr.** Partnyor reaksiyası səsləri: Tessa (Kore) “Oh, OK! I like tea.”, Lamir (Iapetus) “Oh, OK! I like coffee.” → `audio-remote/en/unit6/`. ID `build-audio-manifest` qaydası ilə (rol + sha1), mətn u6d7_c02-yə qoşulanda eyni ID çıxır. Whisper (base.en, small.en) və Gemini Flash düz eşidir (Gemini: OK, ton dostcasına). Qulaqla yoxlanmayıb.

- [x] **17 dekabr.** Yeni diktor səsi “No, thanks. I don't like cheese.” (`narrator_31b2431968`, Chirp Despina) → `audio-remote/en/unit6/`, `REMOTE_AUDIO_BASE` → `de8e9d1`. Whisper (base.en, small.en) və Gemini Flash düz eşidir (Gemini: OK); `check-remote-audio` yaşıl. Qulaqla və telefonda yoxlanmayıb (§1).

- [x] **13 dekabr.** [Dərs səhnələrinin fon qaydası](IKI_D_KECID.md) yazıldı. Videozəng və ad günü səhnələri istinad kimi seçildi. Mövcud fonlar saxlanır, yalnız personajlar 2D görünüşə keçir.

- **12 Dek (axşam):** Serial 6-cı hissənin ssenarisi “Nənənin mətbəxi” (`docs/serial/hisse-06.md`, check-serial, Sonnet agent iki tur); nənə üçün 3 səs nümunəsi; mətbəx fonu üçün CC0/PD mənbələr tapıldı (endirmə 429). Səsləndirmə gözləyir.
- **12 Dek (günorta):** Serial 5-ci hissə “Təmir günü” (Bölmə 5): ssenari (`docs/serial/hisse-05.md`, check-serial, Sonnet agent iki tur), səs (`audio/serial/hisse-05.mp3` + `.json`, 104 san, Whisper OK, Gemini 8.5/10), `scripts/serial-hisse-05.py`. Telefonda yoxlanmayıb.
- 12 Dek: **Səslər Cache-ə, offline qovluğu, dil qovluğu** (istifadəçi qərarı): pulsuz yükləmə `Paths.cache/audio/en/`, ödənişli offline üçün `offline-audio/en/` + `downloadUnitForOffline` (düymə yoxdur), fayllar `audio-remote/en/unitN`, ünvan yeni commit-də. Köhnə `Documents/audio` qovluğu bir dəfə silinir. Telefonda yoxlanmayıb.
- 12 Dek: **Səs yükləmə sistemi** (Bölmə 5–6): `src/utils/remoteAudio.ts`, `src/config/remoteAudio.ts`, `src/data/remoteAudioFiles.ts`, `check-remote-audio`. Opus agent yoxladı, düzəldildi (Android yarımçıq fayl → `.part`, CI-də commit yoxlaması, bir xəta hamısını dayandırmır). Telefonda yoxlanmayıb.

- 12 Dek: **Bölmə 6 səsləndirildi** (Chirp, 452 sətir, ~12 MB) — `audio-remote/en/unit6/`, tətbiqə qoşulmayıb (qayda 16). Whisper yoxlaması: 10 şübhəli sətir yenidən yaradıldı. Qulaqla yoxlanmayıb.
- **12 Dek:** Serial 4-cü hissə “Divardakı şəkil” (Bölmə 4): ssenari (`docs/serial/hisse-04.md`, check-serial, Sonnet agent yoxladı, düzəldildi), səs (`audio/serial/hisse-04.mp3` + `.json`, 101 san, Whisper OK, Gemini 8.5/10), `scripts/serial-hisse-04.py`; `serial-tts.py`-yə Tessa (Kore). Telefonda yoxlanmayıb.
- 10 Dek: **Bölmə 5 səsləndirildi** (Chirp, 624 sətir, ~15 MB) — `audio-remote/en/unit5/`, tətbiqə qoşulmayıb (qayda 16). Whisper yoxlaması: 10 şübhəli sətir yenidən yaradıldı. Qulaqla yoxlanmayıb.
- 10 Dek: istifadəçi **ekran sırasını** (Situasiya cavabı → Boşluq → Mesaj yazısı → Tərcüməçi ol → Missiya → Mesajı düzəlt) və **“hər bölməyə 1 mövzu ekranı”** qaydasını təsdiqlədi — `docs/EKRAN_STRATEGIYASI.md` §11–12.
- 10 Dek: **Bölmə 5 tam yazıldı** — Dərs 7 “Çətirin məndədir!”, Dərs 8 “Bölmə söhbəti”, Bölmə 5 imtahanı (14 tapşırıq); D7 və D8 pool-ları; “Bacarıram” 5-7, 5-8; `check-unit5` D8 (yeni söz yoxdur) qaydası. Məzmunu Sonnet agenti yoxladı (qayda 13), düzəlişlərdən sonra yenidən yoxladı. Telefonda yoxlanmayıb; səs faylları yoxdur.
- 9 Dek: **3 köhnə səhv düzəldildi** (Planım yoxlamasında tapılmışdı): (1) gündəlik təkrarın cavabları bacarıq halqalarına yazılmırdı (açar `::` ilə bölünürdü, düzü `:`); (2) ana səhifədə hook-lar erkən `return`-dən sonra idi (dil/səviyyə dəyişəndə çökə bilərdi); (3) yeni hissənin vaxtı “Nəticə saxlanılır…” zamanı çıxanda itirdi — indi dərs saxlananda yazılır. Telefonda yoxlanmayıb; `check-plan-screen`/`check-personal-plan` bunu qoruyur.
- 9 Dek: **Planım ekranı** (ağıllı öyrənimin 6-cı addımı): Bu gün / İrəliləyiş, Planı dəyiş, ana səhifə plan sətri, “Bir az da məşq”; `check-plan-screen` (`docs/AGILLI_OYRENIM.md` §4.7). Telefonda yoxlanmayıb.
- 9 Dek: **Fərdi plan məntiqi** (ağıllı öyrənimin 5-ci addımı) — gündəlik plan, tapşırıq müddətinin ölçülməsi, məqsəd etiketi, həftəlik baxış (`docs/AGILLI_OYRENIM.md` §4.7). Ekranı yoxdur; telefonda yoxlanmayıb.

- 9 Dek: **Bölmə 1–4-ə səhv növləri** (istifadəçi qərarı): 1311 yanlış variant növlü — cədvəl `src/data/errorKindTags.ts` (əl ilə, izah-izah; Sonnet agenti yoxladı, 9 düzəliş). `check-error-kinds` indi Bölmə 1-dən hamısını tələb edir. Ağıllı təkrar bütün kursda işləyir. Telefonda yoxlanmayıb.
- 9 Dek: **Ağıllı təkrar** (3-cü hissə) və **söz yaddaşı** (2-ci hissə) — kodda, telefonda yoxlanmayıb (`docs/AGILLI_OYRENIM.md` §2–3).
- 9 Dek: **Səhv növləri** (ağıllı öyrənimin 1-ci hissəsi) — 18 növ, Bölmə 5-in 394 yanlış variantı növlü, `mistakeStore`, `check-error-kinds`; Qaydalar yaddaşının üstünə yazılma xətası düzəldi. Telefonda yoxlanmayıb.

- **9 Dek:** “Səhnəyə qoy” — maket peşəkar versiya (https://claude.ai/artifact/UPWUHSzeh8hGrgPUjTTWuU), istifadəçi təsdiqi (Kömək yoxdur), kodda yazıldı: `ScenePlaceBoard` (NewTaskScreens.tsx), `DragTask.scene`, `src/data/scenePlaces.ts`; Dərs 3 və Dərs 4 pool-una bir tapşırıq (b5_d3_p4, b5_d4_p4); yoxlama `check-new-screens`. Agent: Opus — maket, kod və məzmun yoxlaması (iki dəfə, düzəlişdən sonra təkrar). Telefonda yoxlanmayıb.
- **8 Dek (gecə):** Bölmə 5, Dərs 6 “Bir qələm olar?” (bir hissə) xəritəyə görə yazıldı: 3 kart, vurğu charger, Can I have…? izahı, “Yerləşdir” və “İki mesaj” ekranları, öyrənən həm istəyir, həm verir; 3 pool tapşırığı (otel/kafe, ofis/məktəb, cavab cütü). Yeni qayda §1.19 — Duolingo-ya oxşamasın. Agent: Sonnet — məzmun.
- **8 Dek (gecə):** Dərs 5 məntiq düzəlişi: c09 (və təkrarı) — “What color is your umbrella/cup?” → “It's red.” (əvvəl əldəki ağ çətirin rəngi soruşulurdu); c05 — rəngi indi görməyən soruşur; c21 — “hansı rəng olsa” izahı. Agent: Sonnet — məzmun yoxlaması.
- **8 Dek (gecə):** Bölmə 5, Dərs 5 “Hansı rəngdədir?” (5a + 5b) xəritəyə görə yazıldı: 2 kart, 5 vurğu sözü (white, red, blue, green, brown), rəng izahı 5b-də, rəf səhnəsi 5a-da, 3 pool tapşırığı (mağaza, taksi, ofis). Agentlər: Sonnet — məzmun, Opus — cavab qəlibləri və rəf səhnəsi.
- **8 Dek (gecə):** Bölmə 5, Dərs 4 “Açarlarım haradadır?” (4a + 4b) xəritəyə görə yazıldı: 3 kart (Here they are! istifadəçi razılığı ilə əlavə), vurğu shoes / glasses / jacket, iki izah (cəm -s; It's ↔ They're), 3 pool tapşırığı (məktəb, idman zalı, hava limanı). Agentlər: Sonnet — məzmun, Opus — cavab qəlibləri və pool köməkçisi.
- **8 Dek (gecə):** Bölmə 5, Dərs 3 “Telefonum haradadır?” (3a + 3b) xəritəyə görə yazıldı: 4 kart, vurğu table / box / bed, in/on/under izahı 3b-də, 3 pool tapşırığı (maşın, ofis, otel), ilk “Səhnədə tap” tapşırığı (otaq). Lüğətə on, under, chair. Agentlər: Sonnet — məzmun, Opus — check-taught dəyişikliyi və səhnə.
- **8 Dek (gec):** Bölmə 5, Dərs 2 “Bu sənindir?” (bir hissə, 11 ekran) xəritəyə görə yazıldı: kart What's that? və It's Lamir's., vurğu laptop / notebook / wallet, ’s və this/that izahı, 3 pool tapşırığı (idman zalı, avtobus, ofis), `unit5-mistakes/d2.cjs`, `canDo` 5-2, modul 5. `check-taught` pool-u adlar yerinə qoyulmuş halda yoxlayır (ekrandakı kimi; əvvəl `{NE:B}` kimi işarələri oxuyurdu — zəiflətmə deyil). `check-all` 38/38 yaşıl. Telefonda yoxlanmayıb.
- **8 Dek (gec):** Qərar: Müəllim izahı kartı olan hissədə 3 yeni vahid də olar (Bölmə 5 xəritəsi, `check-unit5`); 1b belə qalır. Dərs 1-də hekayə ziddiyyətləri və başqa düz cavablar düzəldildi; yoxlama siyahısına 9a, 9b.
- **8 Dek (axşam):** Bölmə 5, Dərs 1 (1a + 1b, 9 + 10 ekran) xəritəyə görə yazıldı: 3 kart, 4 vurğu sözü, a/an izahı, 3 pool tapşırığı (`src/data/unit5/`), modul 5 və test girişi, `check-unit5.cjs` (xəritədəki kart/vurğu, 4–6 vahid, pool), `unit5-mistakes/d1.cjs`, `canDo` 5-1. `check-all` 38/38 yaşıl. Sonnet agenti yoxladı, düzəlişdən sonra eyni agent yenidən yoxladı. Telefonda yoxlanmayıb.
- **8 Dek (günorta):** Azərbaycan şəhərləri yalnız Bakı (istifadəçi): Bölmə 2–4 məzmunu (agentlər + yoxlama), 59 yeni səs, köhnə 60 səs silindi (`assets/audio` 44 MB), `scripts/check-cities.cjs`, köhnə dərs sənədi ixracları silindi. Serial: `scripts/serial_mix.py` (Gemini rəyi: fon −6 dB, ducking, fade-in; balans ≥20 dB yoxlanır), hər hissəyə fərqli fon və “Səs mənzərəsi” cədvəli, `docs/SERIAL_HEKAYE.md` qayda 10 (müxtəliflik + şəhərlər), 13-cü hissədə Şəki → adsız dağ kəndi. Yeni miksə Gemini: 2-ci hissə 10/10, 3-cü 9/10.
- **8 Dek:** Yeni söz vurğusu (Bölmə 5+): maket → B variantı seçildi; kod (`src/data/freshWords.ts`, `TapText`/`WordMarks`, `ChoiceOption.renderLabel`, `DesignLesson`), `check-taught` + `scripts/lib/fresh-words.cjs`, özünü yoxlama `check-fresh-words`. Yeni vurğulanmış sözə toxunmaq “Köməklə” etmir. Qırmızı qayda: yoxlama agentləri çətinliyə görə (Opus/Sonnet/Haiku). Telefonda yoxlanmayıb.
- **8 Dek:** Serial 3-cü hissə “Yağışdan qaçanlar”: ssenari (`docs/serial/hisse-03.md`; iki agent yoxladı — 4 səs → 3, diktor səsi çıxdı, digər düzəlişlər), səs (`audio/serial/hisse-03.mp3` + `.json`, 74 san, Gemini 9/10). 2-ci hissəyə Gemini rəyi (8.5/10) və iki düzəliş. AI zəng sona saxlandı. Serial tərcümələrində Bye = “Hələlik”, Goodbye = “Görüşənədək” (dərslərdəki kimi; 1–3-cü hissələr).
- **7 Dek (axşam):** Serial 2-ci hissə “Pul çatmır”: ssenari (`docs/serial/hisse-02.md`, agent yoxladı, düzəldildi), səs (`audio/serial/hisse-02.mp3` + `.json`, Chirp + emosiyalar + Wikimedia CC0/PD), skriptlər `serial-hisse-02.py`, `serial-tts.py` indi hissə nömrəsi alır. Yeni yoxlama `scripts/check-serial.cjs` (serial ssenarilərində yalnız öyrədilmiş sözlər). İş birbaşa `claude/lesson1-new-screens`-ə (istifadəçinin icazəsi ilə).
- **7 Dek (günorta):** Emosiya kitabxanası (42 səs, `audio/emotions/`); serial 1-ci hissə yenidən yığıldı (Chirp + emosiyalar + Wikimedia CC0 fon, `audio/serial/`, skriptlər `scripts/serial-tts.py`, `scripts/serial-hisse-01.py`); pleyer maketi (işıq, kim danışır, son ekran); serial planı 64 hissə (2 xüsusi). Mühitə `commons.wikimedia.org`, `upload.wikimedia.org` əlavə edildi.
- **7 Dek:** Serialın hekayəsi **“Bilinin kafesi”** (istifadəçi; sevgi xətti və yeni əsas personaj yoxdur; `docs/SERIAL_HEKAYE.md`), 1-ci hissənin ssenarisi uyğunlaşdırıldı. **Bütün şəkillər 2D** qərarı; üslub “yumşaq düz”.
- [x] **Bili 2D** təsdiqləndi (7 Dek): `docs/2d/bili.jpg` — üslub “yumşaq düz”, indiqo üz, ulduz nişanı.
- [x] **2D personaj kartları** (7 Dek): İlora, Lamir, Tessa — `docs/2d/` (ChatGPT ilə).
- [x] **2D avatarlar tətbiqdə** (7 Dek): `assets/characters/girl|boy|friend.webp` kartlardan kəsildi (256×256, krem fon) — telefonda yoxlanmalı (yuxarıda).
- [x] “Tətbiq böyüməsin” qaydası yazıldı (AGENTS.md 16, BIRTALK §3.7).
- **6 Dek:** Səslər Google-a keçdi: Chirp 3 HD (pulsuz limit), Gemini $30 əvvəlcədən ödəmə istədiyi üçün yalnız emosiyalar üçün. Personaj səsləri seçildi (`voices.ts` → `cloudVoice`; birdəfəlik kişi Alnilam). `scripts/tts-generate.py`. Zəng planı `docs/AI_ZENG.md`.
- [x] **Bölmə 1–4 Chirp ilə yenidən** — 6 Dek hazırdır (1844 sətir, ~44 MB). Telefonda sınanmalıdır (yuxarıda).

- [x] Personaj adları seçildi: **Bili, İlora, Luka, Tessa** (B-İ-L-T, 4 Dek); 5 Dek: Luka → **Lamir**.
- [x] Narrator (N1a, qadın), birdəfəlik qadın (F1a) və kişi (M1a) səsləri seçildi (4 Dek) → `assets/voices/`, `src/config/voices.ts`. Növbəti: manifest skripti.
- [x] Maskot, Leyla, Kənan, Emily səsləri seçildi (Qwen3-TTS, 4 Dek) → `assets/voices/`, `src/config/voices.ts`.

- **3 Dek:** Bölmə 1–4 təkrar tapşırıqları (92 yeni, 3 dəfə agent yoxlaması). Yeni `check-pools` yoxlaması və qayda 13 (məzmun dəyişəndə agent oxuyur). Audit 36 → 32; sonra 3 mərhələ yığcam düzəliş.
- **2 Dek:** Sabit şəkil çərçivəsi 280×156; dialoq kartları; “Kim nə dedi?” bir kartda; Kömək yeri; daş ekranı.
