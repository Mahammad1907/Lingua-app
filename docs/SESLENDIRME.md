# Səsləndirmə — qaydalar və yol (4 dekabr 2026)

Dərslərin və BilTalk Audio-Serial hissələrinin ingiliscə səsləri bir dəfə fayl kimi yaradılır və tətbiqə qoyulur. Telefon özü oxumur.

## Sınaq: Google Gemini TTS (6 Dek 2026, istifadəçi seçdi)

- Səbəb: ucuz (bütün kurs + serial təxminən $20–40, qiymət saytda yoxlanmalı), emosiyanı göstərişlə idarə etmək olur, iki nəfərlik dialoq birlikdə yaradılır. Hazır səslər (~30), klonlama yoxdur — ona görə seçilsə dərslər də yenidən yazılır ki, personaj hər yerdə eyni səslənsin.
- Gemini API (Google AI Studio açarı) Google Cloud hesabından fərqlidir; Google Cloud əvvəl kart/$50 bloku səbəbi ilə rədd edilmişdi (yuxarıdakı “Sınanıb, rədd edilib”) — AI Studio-da bu problem olub-olmadığı açar alınanda bilinəcək.
- **Seçilən Gemini səsləri (6 Dek, istifadəçi qulaqla):** Bili `mascot` — **Achird** (M1, oğlan; 4 Dek “cinsi bilinməyən” qərarı əvəzlənir — Gemini-də neytral səs yoxdur), İlora `girl` — **Laomedeia** (G3), Lamir `boy` — **Iapetus** (B3), Tessa `friend` — **Kore** (F1), diktor `narrator` — **Despina** (N2), birdəfəlik qadın `strangerF` — **Gacrux** (SF1); birdəfəlik kişi `strangerM` — namizədlər hələ yaradılmayıb. Model (Gemini-TTS və ya Chirp 3 HD — eyni səs adları) 1-ci hissənin müqayisəsindən sonra seçilir; seçiləndə `voices.ts` yenilənir.
- **Hibrid qaydası (6 Dek, istifadəçi):** sözləri **Chirp 3 HD** oxuyur (Cloud Text-to-Speech, `texttospeech.googleapis.com`, layihə `biltalk-tts`, aylıq 1M simvol pulsuz; sözü dəyişmir — 1-ci hissənin 24 sətri Whisper-də eyni çıxdı). Chirp gülə bilmir (“Ha-ha” pis alındı — istifadəçi; `[laughter]` sözlə oxunur), göstərişlə emosiya yoxdur → **emosiya kitabxanası**: hər personaj üçün bir dəfə Gemini ilə gülüş, kiçik gülüş, ah, “Hmm…”, “Oh!”, təəccüb (AI Studio pulsuz limiti, gündə 10 sorğu), sözlərin arasına qoyulur; serialda da, zəngdə də işlənir. Eyni adlı səsin Gemini və Chirp-də uyğunluğu yoxlanmalı. **7 Dek:** kitabxana hazırdır — `audio/emotions/` (42 səs, tətbiqə qoşulmur; README orada).
- **Skript:** `scripts/tts-generate.py <iş qovluğu>` — `--dry-run` (simvol və xərc, heç nə göndərmir), `--test N`, `--only id,…`, `--verify` (Whisper), təkrar yaratmır (`wav/<id>.json`). Səs `voices.ts` → `cloudVoice`. Sonra `AUDIO_TEMPO=1 python3 scripts/process-audio.py <iş qovluğu>` → `assets/audio/<id>.m4a` (sürət Chirp-in `speakingRate`-i ilə, `RATE` cədvəli). Bölmə 1–4: 1844 sətir, 34 858 simvol (pulsuz limitin 3.5%-i). `mascot`-un dərs sətri yoxdur (Bili tapşırıqlarda danışmır).
- **Yükləmə sistemi (12 Dek):** Bölmə 5–6 səsləri dərs açılanda yüklənir (`src/utils/remoteAudio.ts`, ünvan `src/config/remoteAudio.ts`). Yeni bölmə səslənəndə: `node scripts/build-audio-manifest.cjs`, commit + push, sonra `REMOTE_AUDIO_BASE`-də commit-i yenilə. Fayllar `audio-remote/en/unitN/` (`AUDIO_OUT=audio-remote/en/unitN`) (`check-remote-audio` köhnə commit-də olmayan faylı tutur).
- **Bölmə 6 Chirp ilə (12 Dek):** 452 sətir, 10 066 simvol (pulsuz limitin ~1%-i) → `audio-remote/en/unit6/` (~12 MB), tətbiqin içində deyil. Whisper 37 sətri fərqli eşitdi (adlar, OK → okay, Tea → “T”, qəsdən səhv cümlələr); 10 şübhəli sətir (`I'm at the cafe` → “Matt the cafe”, soup → “suit”, cake → “Okay”, lemons → “limits”, Soup? → “Sue?”, cheese, “I full”) `--force` ilə yenidən yaradıldı; sonra yalnız tək sözlük “am.” fərqli qaldı (Whisper tək sözü zəif tanıyır) — qulaqla yoxlanmalı. Qulaqla yoxlanmayıb.
- **Bölmə 5 Chirp ilə (10 Dek):** 624 sətir, 12 873 simvol (pulsuz limitin ~1.3%-i) → `audio-remote/en/unit5/` (~15 MB), **tətbiqin içində deyil** (qayda 16; yükləmə sistemi qurulanda buluda). Whisper 75 sətri fərqli eşitdi: çoxu adlar (Lamir → “Lemire”, İlora → “Elora”), OK → “okay”, qəsdən səhv cümlələri (“It's an bag”) Whisper özü düzəldir; 10 həqiqi şübhəli sətir (`I'm at work` → “might work”, söz düşmüşdü) `--force` ilə yenidən yaradıldı, sonra hamısı düz eşidildi. 18 sətir Bölmə 1–4-dən onsuz da var idi. Qulaqla yoxlanmayıb.
- **Bölmə 1–4 Chirp ilə (6 Dek, axşam):** 1844 sətrin hamısı yenidən yaradıldı (birdəfəlik kişi Alnilam), `assets/audio` əvəzləndi, ~44 MB (köhnə ~29 MB: Chirp yavaş və fasilələrlə oxuyur). Tapılanlar: (1) Chirp faylının əvvəlində ~0.5 san nəfəs/xışıltı var (-44 dB) — `process-audio.py` artıq səssizliyi 30 ms-lik ortalama ilə (-40 dB) kəsir; (2) `build-audio-manifest.cjs` “twenty-five”-ı “twenty, five” edirdi → Chirp “20. 5” oxuyurdu; indi onluq+təklik birlikdə qalır (28 sətir); (3) Whisper 519 sətri fərqli eşitdi — çoxu adlar (Ganja → “Gondja”), rəqəm/hərf yazılışı; həqiqi səhv 4 idi (söz düşmüşdü), yenidən yaradılıb düzəldi. Chirp hər dəfə bir az fərqli oxuyur: səhv sətir `--only id --force` ilə yenidən. “Azerbaijani”-ni Whisper tez-tez “Azerbaijan” eşidir — qulaqla yoxlanmalı.
- Gemini-ni Cloud-da (`gemini-*-tts` Cloud TTS-də) işlətmək üçün açar service account-a bağlanmalıdır (indiki açarla 403); hələ lazım deyil.
- Sınaqda görülən: göstəriş mətnə qarışanda model onu da oxuyur; model bəzən sözü dəyişir (“Hello” → “Hey”, “Ryan” uydurdu) — göstəriş ayrıca sahədə, hər sətir Whisper ilə yoxlanır. Pulsuz səviyyə: gündə 10 sorğu (model başına). Google hesabı əvvəlcədən ödəmə istəyir ($30) — istifadəçi ödəmir; yol: Google Cloud `biltalk-tts`, Cloud Text-to-Speech API açarı.
- Pilot: hər rol üçün 3 namizəd → istifadəçi seçir → `docs/serial/hisse-01.md` + 10 dərs sətri. Model adı və API sənəddən yoxlanır (yaddaşdan yox).
- Serial üçün emal: hər sətir ayrıca (və ya iki nəfərlik dialoq birlikdə), 3 cəhd + Whisper ilə ən yaxşısı, təbii fasilələr, yüngül otaq əks-sədası, fon ~25 dB aşağı + ducking, sonda -16 LUFS:

```bash
ffmpeg -i dialog.wav -stream_loop -1 -i cafe.wav -filter_complex \
 "[1]volume=-25dB[bg];[bg][0]sidechaincompress=threshold=0.05:ratio=4[duck];\
  [0][duck]amix=inputs=2:duration=first,loudnorm=I=-16:TP=-1.5" -c:a aac -b:a 96k hisse-01.m4a
```

## Model (indiki: Qwen3)

- **Qwen3-TTS** (Alibaba Qwen, açıq mənbə, Apache 2.0 — ticari istifadə olar). 10 dil, o cümlədən ingilis, rus, alman.
- Yaratmaq üçün GPU lazımdır → **Google Colab** (pulsuz T4). Hugging Face demosunun gündəlik limiti azdır, yalnız sınaq üçün.
- Sınanıb, rədd edilib: Azure (Microsoft hesabı açılmadı), Google Cloud (kart, $50 bloku), Kokoro (kəsik-kəsik, ton xoş deyil), Qwen standart ayarlarla (kəsik və səhvli).

## Səs pasportu

- Hər rolun bir **nümunə səsi** var: `assets/voices/<rol>.wav` + içindəki dəqiq mətn — `src/config/voices.ts`.
- İstifadəçi qulaqla seçib (4 Dek): maskot Bili, İlora (`girl`), Luka (`boy`), Tessa (`friend`). `narrator` (N1a, qadın), `strangerF` (F1a), `strangerM` (M1a) də seçildi (4 Dek, `colab/ses_secimi.ipynb`). Yeddi rolun hamısının nümunəsi var.
- Bütün sətirlər **Voice Clone** ilə həmin nümunədən yaradılır (model `Qwen3-TTS-12Hz-1.7B-Base`) — səs heç vaxt dəyişmir.
- Adlar seçilib (4 Dek): Bili, İlora, Luka, Tessa. Nümunə səslərdə köhnə şərti adlar deyilir ("Leyla", "Kanan", "Emily") — bu səsə təsir etmir.

## Vacib ayarlar (bunsuz səs kəsik-kəsik çıxır)

- `non_streaming_mode=True`, `max_new_tokens=2048` — Hugging Face demosunun öz kodundan.
- Hər description-un sonuna `VOICE_STYLE` (`voices.ts`).
- Sürət ayarı yoxdur: temp description-da ("relaxed pace"), yavaş dinləmə tətbiqdəki 1x / 0.75x / 0.5x düyməsi ilə.

## Faylların hazırlanması (Gemini məsləhəti, qəbul edildi)

1. **Mətn:** ekranda necə yazılıbsa elə qalır; modelə gedən mətndə `!` lazım olanda `.` və ya `,` olur (səs həddən artıq qalxmasın). Hər cümlədə qulaqla yoxlanır.
2. **Fasilə:** bir faylda bir neçə cümlə varsa, aralarında 0.3 s.
3. **Kəsim:** əvvəl və sondakı səssizlik kəsilir (ffmpeg `silenceremove`), toxunanda səs gecikməsin.
4. **Səs səviyyəsi:** hamısı -16 LUFS (ffmpeg `loudnorm`) — dərsdən dərsə eyni ucalıq.
5. **Format:** mono, 48–64 kbps `.m4a` (AAC) — `.wav`-dan ~10–15 dəfə kiçik.
6. **Toplu:** dərslərdəki bütün ingiliscə mətnlər danışanı ilə bir `audio_manifest.json`-a çıxarılır → Colab hamısını bir dəfəyə yaradır → zip → burada 3–5-ci addımlar → `assets/`.

## Düz səs — hər səsləndirmədə (15 Dek 2026, AGENTS 22)

İstifadəçi: “bu səhv qəti olmasın”. Hər sətir öz danışanının səsi ilə çalınmalıdır, səs cavabı verməməlidir.

1. **Kim danışır — yazılı olsun.** İlora, Lamir, Tessa və ya konkret adam danışırsa, məlumatda yazılır: `speaker` / `replyBy`, `heard.who`, `gap.speaker`, sətrin `from`-u (Söhbəti sırala sətirləri daxil). Adlı personaj kişi/qadın sözlərinə görə təxmin edilmir.
2. **Variantlar və izahlar** — diktor (narrator).
3. **Yazmadan əvvəl:** yeni sətirlərin “kim nə deyir” siyahısını (`node scripts/build-audio-manifest.cjs`) agent tapşırıq mətnləri ilə tutuşdurur.
4. **Emaldan sonra:** `process-audio.py` ⚠ sakit fayl göstərməməlidir; göstərsə: `python3 scripts/relevel-audio.py --below -17 --dry`, sonra `--dry` olmadan.
5. **Yoxlama:** `node scripts/check-voice-identity.cjs` keçməlidir (check-all-un içindədir). Yeni xəta düzəldilir, `scripts/lib/voice-identity-known.json`-a əlavə edilmir; orada `fix` siyahısı yalnız kiçilir. Bütün xətalar: `--list`. Açıq xətalar və plan: `docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md`.

## Qalan işlər

- [x] Manifest skripti: `node scripts/build-audio-manifest.cjs` → `audio/audio_manifest.json` (4 Dek: 1847 sətir — narrator 1055, strangerF 377, girl 138, boy 134, strangerM 78, friend 65). Hər sətir: `id`, `role`, `text` (ekrandakı), `say` (modelə gedən: `!`→`.`, dırnaq yox, telefon nömrəsi rəqəm-rəqəm, `@`→at), `sources`. `--check` köhnəlibsə xəta verir.
  - Danışan: tapşırıqdakı `heard.who`, söhbət sətrinin `from`-u, “Qız/Oğlan deyir”; maskotun tapşırıqdakı sətri Tessa (`friend`); kimsə adsızdırsa `strangerF`, mətndə kişi/oğlan/ata… varsa `strangerM`; öyrədən kart, söz, nümunə, variantlar — `narrator`.
  - Siyahıda yoxdur: öyrənənin öz cavabı (əvvəlcədən bilinmir) — tətbiq onu `expo-speech` ilə oxuyacaq.
  - “Sözü tamamla” cümləsi `gapPieces` kimi boşluqla birləşir (4 Dek düzəliş: əvvəl “isherhusband” çıxırdı). Vurğu işarəsi (underSTAND) modelə kiçik hərflə gedir. Bilərəkdən qarışıq yazılan mesaj (B1 D8 “Hiwhat'syourname?”) olduğu kimi qalır.
- [x] Colab faylı: `colab/ses_yarat.ipynb` — manifest və nümunələri GitHub-dan götürür, Voice Clone (`Qwen3-TTS-12Hz-1.7B-Base`), fayllar Google Drive-da `BilTalk_ses/wav/<id>.wav` (yarıda qalsa davam edir), əvvəl sınaq (hər səsdən 3 cümlə), sonda `ses.zip`.
- [x] Emal skripti: `python3 scripts/process-audio.py <qovluq>` → `assets/audio/<id>.m4a` (kəsim, -16 LUFS bir sadə gücləndirmə ilə, pik -1 dB; mono AAC 64 kbps). 8 faylda sınandı.
- [x] Yoxlama (5 Dek): 1847 fayl Whisper (`small.en`) ilə mətnə çevrildi və manifestlə tutuşduruldu. 1621-i hərfbəhərf eyni; qalanların çoxu yazılış fərqidir (rəqəm, hərf birləşməsi, ad). Həqiqi problem: tək hərf/qısa söz səssiz və ya qəribə (a, D, E, S, G, M, N, am, ten, four…), bir neçə hərf-hərf yazılışda “double” düşüb, sonu kəsik sözlər (I'm-, He's-), və manifestdə 23 mətn səhvi (emoji, “Hi,.”, ·, →). Cəmi 63 sətir → `audio/redo.json`.
- [x] Yenidən yaratma (5 Dek): Colab GPU limiti bitdiyi üçün bulud mühitində CPU-da edildi (eyni model, eyni nümunələr, fp32). 63 sətir × 5 variant; ən yaxşısı Whisper + səs uzunluğu ilə seçildi. Tək hərflər (E, S, T, N, M, D), “a”, “am”, “ten”, “Ms.” 5 cəhddə də alınmadı → modelə səslənişi ilə gedir (`SPOKEN`: Ee, Ess, Tee, En, Em, Dee, uh, Am, Ten, Miz), ikinci 5 cəhddə alındı. `colab/ses_tekrar.ipynb` GPU üçün qalır.
- [x] Emal (5 Dek): 1847 fayl → `assets/audio/<id>.m4a`, cəmi 27 MB. Səs səviyyəsi: median -16.5 LUFS (çoxu -18…-15; 19 fayl -20…-19, pik səbəbindən), pik ≤ -1 dBFS.
- [x] Sürət (5 Dek, istifadəçi “çox sürətli”): `process-audio.py`-də `TEMPO` (rubberband, ton dəyişmir). 140 söz/dəq çox yavaş göründü → narrator/qadın/kişi ~160 (6–15% yavaş). DNSMOS ölçdü: güclü yavaşlatmada Luka/İlora/Tessa təmizliyini itirir (Luka 2.95 → 2.14) → onlar yalnız 8–10% (istifadəçi seçimi, 1-ci variant): Luka ~205, İlora ~194, Tessa ~221 söz/dəq. Daha yavaş — tətbiqdəki 0.75x.
- [x] Keyfiyyət balı (DNSMOS P.808, 5 Dek): nümunələr 3.6–4.0, yaradılanlar orta 2.85–3.22. Tək sözlərə sistem ədalətsiz aşağı bal verir; uzun cümlələrdən (878) yalnız 9-u < 2.6. Paket: PyPI `speechmos` (modellər içində, internetsiz).
- [ ] İstifadəçi riskli 14 faylı qulaqla yoxlayır (am, E, a, Ms., ten, N, M, D, T, S, E-I, double B, Ms. Hasanov, double M).
- [x] Tətbiqdə faylların oxunması (`expo-audio`, 5 Dek): dərs ekranında (`DesignLesson`) `speak()` əvvəl yazılmış faylı axtarır, tapmasa `expo-speech` oxuyur.
  - Kim deyir: `src/utils/voiceRole.ts` — manifest skripti də, ekran da eyni qaydanı işlədir, ona görə sətir həmişə öz personajının səsi ilə çalınır (eyni mətn bir neçə səsdə varsa, tapşırıqdakı danışanınki seçilir; yoxdursa narrator).
  - Siyahı: `src/data/audioFiles.ts` (mətn → səs → fayl), `node scripts/build-audio-manifest.cjs` yaradır; yalnız `assets/audio/`-da olan fayllar.
  - Oynatma: `src/utils/lessonAudio.ts` — bir pleyer, yeni səs köhnəni dayandırır; sürət düyməsi (0.5x/0.75x/1.25x) və “Yavaş” `setPlaybackRate` ilə (ton dəyişmir).
  - Hələ telefon səsi (TTS) qalanlar: öyrənənin öz cavabı, “Sözü tamamla”-da söz-söz oxunuş, əlifba/qaydalar/lüğət səhifələri, köhnə PacketLesson.
  - Tətbiqə ~29 MB əlavə olunur (1847 m4a). 6 Dek Chirp ilə: ~44 MB.
- [x] **İlora, Lamir, Tessa yeni səslər** (5 Dek, istifadəçi: köhnələr pis/uşaq kimi idi). Kokoro sınandı — yaşlı səsləndi; Qwen Voice Design ilə 36 namizəd, tonu (pyin) böyük insan aralığında olanlar göndərildi (qadın 205–265 Hz, kişi 120–160 Hz): G4b, B4a, T6c seçildi → `assets/voices/`. Bu rolların 338 sətri CPU-da yenidən yaradıldı (`seed 1234`; Whisper ilə 5 pis sətir 3 cəhddən ən yaxşısı ilə əvəzləndi), emal: temp İlora/Lamir 0.9, Tessa 0.85 (DNSMOS 0.85-dən aşağı düşür), AAC 96 kbps. Tessa hələ tezdir (~220 söz/dəq) — yavaş üçün 0.75x.
- [ ] ⚠ **Bölmə 5-dən səslər internetdən** (istifadəçi qərarı, 5 Dek): tətbiqin içində yalnız Bölmə 1–4; sonrakı bölmələrin və serialın səsi bölmə açılanda yüklənir, telefonda saxlanır (62 bölmə hamısı içəridə ~600 MB+ olardı). `docs/BIRTALK.md` §3.7.
- [x] `narrator` və birdəfəlik səslər üçün nümunə seçimi (N1a, F1a, M1a) — dəftər: `colab/ses_secimi.ipynb` (hər rol üçün 3 description × 2 cəhd = 6 namizəd, kodla: N1a…M3b). İstifadəçi kodları deyir → fayl `assets/voices/<rol>.wav`, mətn və description `voices.ts`-ə.
