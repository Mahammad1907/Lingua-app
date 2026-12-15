# Səs düzəlişi B — TTS sessiyası üçün tapşırıq (15 dek 2026)

Bu iş **TTS açarı olan mühitdə** görülür. Qaydalar: `docs/SESLENDIRME.md`; nümunə: `docs/YOXLAMA_VE_ISLER.md` → “Səs kimliyi 2”.
Branch: `claude/gifted-thompson-fr83ar`. Kodu və datanı **dəyişmə**, yalnız səs faylı yaz.

## Nə yazılır
- **186 səs** (manifestdə faylı olmayan sətirlər), ≈4550 simvol:
  - `$BUNDLED` 144 → `assets/audio` (Bölmə 1–4, tətbiqin içində; ≈3.2 MB). Rollar: strangerF 57, boy 32, girl 32, friend 18, strangerM 5.
  - `$UNIT5` 20 → `audio-remote/en/unit5` (yüklənir).
  - `$UNIT6` 22 → `audio-remote/en/unit6` (yüklənir).
- **3 V2 səsi** (`$V2`) → `audio/v2-staging/` (tətbiqə **qoşulmur**). Bu sətirlər manifestdə yoxdur, ona görə ayrıca fayldan yazılır: `docs/ekran-v2/is/ses_b_v2_manifest.json`.
- Tam siyahı (id, rol, hədəf, mətn, say, mənbə): `docs/ekran-v2/is/ses_b_siyahi.tsv`. id-lər: `docs/ekran-v2/is/ses_b_ids.sh`.

## Ön şərt
Düzəliş B (kod + data + manifest) hələ commit olunmayıb, çünki səslər olmadan check-all qırmızıdır. O, patch kimi gəlir: `docs/ekran-v2/is/ses_b.patch` (33 fayl, 2 alias `.m4a` daxil).
Patch tətbiq olunandan sonra yoxla: `grep -c friend_22d9c6da25 audio/audio_manifest.json` → `1`. `0` çıxsa, dayan və əsas sessiyaya yaz.

## Addımlar
1. `git pull origin claude/gifted-thompson-fr83ar && git apply docs/ekran-v2/is/ses_b.patch && node scripts/build-audio-manifest.cjs --check && source docs/ekran-v2/is/ses_b_ids.sh`
2. Əvvəl say: `python3 scripts/tts-generate.py /tmp/ses_b --only $ALL --dry-run` (186 sətir olmalıdır).
3. `python3 scripts/tts-generate.py /tmp/ses_b --only $ALL --verify`
4. Emal (hər hədəf ayrıca):
   - `AUDIO_TEMPO=1 python3 scripts/process-audio.py /tmp/ses_b --only $BUNDLED` (→ `assets/audio`)
   - `AUDIO_TEMPO=1 AUDIO_OUT=audio-remote/en/unit5 python3 scripts/process-audio.py /tmp/ses_b --only $UNIT5`
   - `AUDIO_TEMPO=1 AUDIO_OUT=audio-remote/en/unit6 python3 scripts/process-audio.py /tmp/ses_b --only $UNIT6`
5. V2 (3 sətir; `tts-generate` yalnız `audio/audio_manifest.json`-u oxuyur, ona görə müvəqqəti əvəz edilir):
   - `cp docs/ekran-v2/is/ses_b_v2_manifest.json audio/audio_manifest.json`
   - `python3 scripts/tts-generate.py /tmp/ses_b_v2 --only $V2 --verify`
   - `git checkout -- audio/audio_manifest.json && git apply --include=audio/audio_manifest.json docs/ekran-v2/is/ses_b.patch` (**mütləq** geri qaytar; yalnız checkout patch-in manifest dəyişikliyini də silir — TTS sessiyası 15 dek tapdı)
   - `mkdir -p audio/v2-staging && AUDIO_TEMPO=1 AUDIO_OUT=audio/v2-staging python3 scripts/process-audio.py /tmp/ses_b_v2 --only $V2`
6. ⚠ Sakit fayllar: process-audio “-17 LUFS-dən sakit” desə:
   - `python3 scripts/relevel-audio.py --below -17 --dry`, sonra `--dry` olmadan.
   - V2 faylları üçün adla: `python3 scripts/relevel-audio.py --below -17 audio/v2-staging/*.m4a`.
7. Yoxla: 189 yeni `.m4a` var (144 + 20 + 22 + 3), `git status`-da başqa dəyişiklik yoxdur.
   Whisper fərqlərini qeyd et (xüsusən adlar: Anna, Anar, Kamal, Elvin, Lala, Tom, Murad, Ali; hərflər: B A K U, I S T A N B U L, P, A, R, I, S).
8. **Commit A**: yalnız 189 yeni `.m4a` (`assets/audio`, `audio-remote/en/unit5`, `audio-remote/en/unit6`, `audio/v2-staging`). Patch-in 2 alias faylını (`friend_7354241730.m4a`, `girl_772ef4d92e.m4a`) **commit etmə**.
   Commit-dən əvvəl patch-i geri al (`git stash push -- src scripts audio/audio_manifest.json` və 2 alias faylını kənara qoy), `node scripts/check-all.cjs` işlət: **0 səhv** olmalıdır. Sonra commit et.
   Commit B-ni (data, manifest, `REMOTE_AUDIO_BASE`, `voice-identity-known.json`) **əsas sessiya** edir.
9. `git push origin claude/gifted-thompson-fr83ar`. Əsas sessiyaya yaz: commit hash, fayl sayı, Whisper fərqləri, sakit fayllar.

## Diqqət
- `boy_26d175ba5e` (u1x_c14): model mətni “My name is. Nice to meet you.” — `[ad]` yerində təbii pauza olmalıdır; dinlə.
- `girl_72cfc5dcf4` “I S T A N B U L.” və `boy_de785c4ffe` “B A K U nine at mail dot com.” vergülsüzdür: model sözü bütöv oxuya bilər. Whisper hərf-hərf göstərməlidir.
- `friend_22d9c6da25` ən uzun sətirdir (74 simvol, 4 cümlə).
- Telefonda heç nə yoxlanmayıb.
