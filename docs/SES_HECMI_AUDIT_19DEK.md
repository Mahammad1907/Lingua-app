# Səs həcmi auditi — 19 Dek 2026 (yalnız hesabat; heç nə silinməyib, heç bir səs/kod dəyişməyib)

> **Tətbiqə həqiqətən giren səs (yoxlanıb, 19 Dek):** tətbiq yalnız `src/data/audioFiles.ts`-də `require()` olunan faylları paketləyir (1339 `require`). §2-dəki 462 istifadəsiz fayl (11,37 MB) **tətbiqə girmir**, yalnız repoda yer tutur. Yəni tətbiqin səsi ≈ **44,7 MB**-dır (56,09 − 11,37); 56,1 MB qovluğun ölçüsüdür. İstifadəsiz faylları silmək tətbiqi kiçiltmir, repo/klonu kiçildir. Tətbiqi kiçildən yeganə yol formatdır (§4).

Ölçü: `assets/audio` = **56 091 358 bayt (56,1 MB = 53,5 MiB)**, 2379 `.m4a`. AGENTS qayda 16 “~44 MB” deyir.

## 1. Niyə böyüdü
- Qayda 16-nın 6 Dek ölçüsü: Chirp commit-i `91b5a2f5` (6 Dek) = **42 025 276 bayt**, 1844 fayl (qeyd: “44” faktiki 42,0 MB idi; 40,1 MiB). Bundan sonra **+14,07 MB, +535 fayl** (hamısı əlavə, heç nə silinməyib, yenidən kodlaşdırma ölçünü dəyişməyib).
- Bütün fayllar eyni formatdadır (AAC-LC, mono, 44,1 kHz, ~105 kbps orta; `process-audio.py` 96k). Yəni artım **yeni sətirlərdən** gəlir, formatdan yox.

| Commit (tarix) | İş | +fayl | +bayt |
|---|---|---|---|
| `f76fbeac` (8 Dek) | Bakı-yalnız / serial: 59 yeni, 60 silinib | +59 −60 | +9 390 (xalis) |
| `aa75b4ba` (15 Dek) | 4 Lina sətri | 4 | 135 388 |
| `a73dcccb`, `6c19a856` (15 Dek) | Səs kimliyi 2–3 (personaj/cavab səsləri) | 44 | 922 401 |
| `a0106de3` (15 Dek) | 124 sakit faylın relevel-i | 0 | −5 867 |
| `306fad08`+`9d48e39f`+`de215501` (15 Dek) | Səs düzəlişi B (hər sətir öz səsində) | 146 | 4 336 255 (+28 219 yenidən yazılan 5) |
| `964aaf07` (15 Dek) | Söhbəti sırala çipləri: 43 diktor səsi | 43 | 1 517 895 |
| `b7fd72cb`, `694695f6` (15 Dek) | Tanış olmayan qadın (strangerF) | 16 | 303 355 |
| **`e390e317` (18 Dek)** | Məntiq yoxlaması: yad adamlar öz səsində (strangerM 124, strangerF 82, narrator 23…) | **239** | **5 966 986** (ən böyük) |
| `3624f968`, `cd79ed59`, `001141dd` (18 Dek) | məntiq düzəlişləri | 24 | 551 685 |
| `a888a7fd` (18 Dek) | strangerM2 (üçüncü yad səs) | 19 | 294 775 |
| `313541f5` (18 Dek) | İlora “Great! 😄” | 1 | 5 882 |

Yəni: Səs düzəlişi B (4,3 MB) + yad adamların öz səsində olması e390e317 (6,0 MB) = **10,3 MB / 14,1 MB**. Kök səbəb: qayda 22 (“hər sətir öz səsində”) hər dəfə **əlavə fayl** yaradır, köhnə fayl isə silinmir (bax §2).

Hazırkı bölgü (rol: fayl / bayt): narrator 1143 / 26,71 MB · strangerF 535 / 14,47 MB · strangerM 208 / 4,56 MB · girl 186 / 3,94 MB · boy 173 / 3,85 MB · friend 115 / 2,26 MB · strangerM2 19 / 0,29 MB.
Bölmə üzrə (faylın ən kiçik mənbə bölməsi): B1 271 / 4,98 MB · B2 648 / 18,09 MB · B3 527 / 11,90 MB · B4 466 / 9,69 MB · B5–6: 5 fayl / 60 473 bayt.

## 2. İstifadəsiz fayllar (heç nə istinad etmir) — **462 fayl, 11 368 246 bayt (11,4 MB, 20 %)**
Üsul: `src/data/audioFiles.ts` (yeganə `require` xəritəsi) ilə `assets/audio` fərqi; `audio/audio_manifest.json`-da da yoxdur (yetim; manifestdə olub xəritədə olmayan 0). Yoxlandı: 1917 istinad olunan fayl, 0 çatışmayan.
- Rol: girl 123 · boy 115 · strangerF 73 · strangerM 53 · narrator 50 · friend 48.
- Haradan gəlib: `6ad1290f` (5 Dek, ilk toplu) **371 fayl / 8,53 MB** (adlandırma/mətn dəyişəndə id (sha1(rol+mətn)) dəyişdi, köhnə fayl qaldı; Chirp 6 Dek-də yalnız manifestdəkiləri yenilədi) · `306fad08` 59 / 1,94 MB (Səs düzəlişi B: SAME_TAKE/yeni id) · b7fd72cb 9 · f76fbeac 6 · e390e317 5 · aa75b4ba 4 · a73dcccb 3 · 694695f6 3 · 6c19a856 2.
- Tam siyahı təkrarlanır: `node` ilə `audioFiles.ts`-dəki `require` adları çıxarılıb `ls assets/audio`-dan çıxılır; saxlanmış nüsxə `/tmp/claude-0/s/522288494180/scratchpad/AUD_un.json` (müvəqqəti). Silməzdən əvvəl: `check-recorded-audio`/`check-remote-audio` yenidən işləməli, sahib təsdiqləməlidir.

## 3. Dublikatlar
- **Eyni baytlar (md5), müxtəlif adlar:** 13 qrup, 31 faylın 18-i artıq; **274 916 bayt (0,27 MB)**. 2 qrup (girl_30188f8bac/76f37afba2, girl_c87b630ff4/20cf2ec4e7; narrator_cfbe2121fb) tam yetimdir; qalanları mətn fərqi yalnız durğu/apostroqdur (“I'm fine, thanks.”/“…!”, “Who's this?”/“Who’s this?”, “Nice to meet you!”/“.”, “Goodbye! — Bye!”/“Goodbye!. Bye!” və s.) — id mətnə görə hash olunduğu üçün 2–3 fayl.
- **Eyni rol + eyni deyilən mətn (durğu/hərf fərqi), bayt fərqli:** 130 qrup, artıq nüsxə ≈ **2,69 MB** (namizəd; hamısı dublikat deyil — “I don't underSTAND.”, “What's your NAME?” məqsədli vurğu variantlarıdır, əl ilə baxılmalıdır). Nümunələr: “Nice to meet you” ×4, “Thank you” ×4, “What's your name?” ×3, “Hi! What's your name?” ×3.
- Eyni (rol, mətn) manifestdə iki dəfə yoxdur (id açarı unikaldır). Yeni səsləndirmə ilə dublikat: `also` mexanizmi artıq 1 girişdə bir faylı iki mətnə bağlayır.

## 4. Format
Hamısı: AAC-LC, mono, 44 100 Hz (397 fayllıq nümunə, hamısı eyni), ~105,5 kbps orta, cəmi 4252,8 san (70,9 dəq) səs. `process-audio.py` 5 Dek-də 64k→96k qaldırıb (“az fısıltı”); Chirp-dən sonra bu səbəb zəifləyə bilər, amma keyfiyyəti əl ilə dinləmək lazımdır.
Test kodlaşdırması (hər 12-ci fayl, 198 fayl, orijinal 4 612 608 bayt; skratç qovluğunda, repoda yox):

| Variant | Nümunə | Nisbət | 56,1 MB-a təxmin | Qənaət |
|---|---|---|---|---|
| AAC 64k | 3 110 258 | 67,4 % | 37,8 MB | −18,3 MB |
| AAC 48k | 2 399 972 | 52,0 % | 29,2 MB | −26,9 MB |
| AAC 48k, 24 kHz | 2 404 007 | 52,1 % | 29,2 MB | −26,9 MB (kHz-in təsiri yoxdur) |
| AAC 32k | 1 697 334 | 36,8 % | 20,6 MB | −35,5 MB |
| Opus 32k (.opus) | 1 497 368 | 32,5 % | 18,2 MB | −37,9 MB |
| Opus 24k (.opus) | 1 151 114 | 25,0 % | 14,0 MB | −42,1 MB |

Qeyd: keyfiyyət dinlənilməyib (yalnız həcm ölçülüb). Opus `.opus/.ogg` konteynerində iOS-da expo-audio ilə dəstəyi yoxlanmayıb — risklidir; AAC `.m4a` iki platformada işləyir. İstifadəsizlərin silinməsi ilə birləşəndə (11,4 MB): AAC 64k ≈ 30,0 MB, AAC 48k ≈ 23,3 MB (təxmini, yalnız canlı fayllar üzrə nisbətlə).

## 5. Bölmə 5+ bundled-dır?
Demək olar yox: yalnız 5 fayl (60 473 bayt) mənbələri yalnız B5–6-dır (boy_ebe5499a8a “Hi! 👋”, girl_1ebee4ff3e, strangerM_ca6e0a2ba3, girl_42e85d0f78, friend_d20999dc18); mənbə siyahısı 5 ilə məhdud olduğundan B1–4-də də işlənə bilər. Ayrıca 7 fayl (68 054 bayt) həm `assets/audio`-da, həm `audio-remote/en/unit5|6`-da var (Hi!, Oh, OK!, No, it isn't, Great! 😄…) — paylaşılan sətirlərdir, manifest bundled variantı seçir. Qayda 16 pozulmur; problem B5+ yox, qayda 22-nin əlavə faylları və yetim yığınıdır.

## Seçimlər (sahib qərarı; heç biri icra olunmayıb)
1. Yetimləri silmək: −11,4 MB (56,1 → ~44,7 MB), keyfiyyət riski yox, əvvəlcə yoxlama.
2. Hash-dublikatlar: −0,27 MB; durğu dublikatları: ≤ −2,7 MB (əl ilə baxış).
3. Formata keçid: AAC 64k −18 MB, 48k −27 MB (dinləmə testi + `process-audio.py`/relevel yenidən).
4. Gələcək artımın qarşısı: yeni səslənmə düzəlişində köhnə id-ni yetim siyahısına yazan yoxlama (`check-recorded-audio` istifadəsiz faylı qırmızı sayır) — yeni funksiya olduğu üçün yalnız təklif.

Heç nə silinməyib, heç bir səs/kod dəyişməyib.
