# audio-remote — tətbiqin içinə qoyulmayan səslər

Bölmə 5-dən etibarən səslər tətbiqin içinə **qoyulmur** (AGENTS.md qayda 16, `docs/BIRTALK.md` §3.7): bölmə açılanda
internetdən yüklənir (`src/utils/remoteAudio.ts`, ünvan `src/config/remoteAudio.ts`). Qovluqlar dilə görə: `en/` — ingilis kursu.
Yeni bölmə səslənəndə: commit + push, sonra `REMOTE_AUDIO_BASE`-dəki commit-i yenilə (`check-remote-audio` xatırladır).

- `en/unit5/` — Bölmə 5 (624 sətir, ~15 MB). `en/unit5/index.json`: id → rol → mətn.
- `en/unit6/` — Bölmə 6 (452 sətir, ~12 MB). `en/unit6/index.json`: id → rol → mətn.
- Bu qovluq kodda heç yerdə `require` olunmur, ona görə tətbiqin ölçüsünə düşmür (`app.json`-da `assetBundlePatterns` yoxdur).
- Telefonda: pulsuz yükləmə Cache qovluğunda (sistem silə bilər, yenidən yüklənir); ödənişli offline üçün ayrıca qovluq (`offline-audio`).
- Yenidən yaratmaq: `docs/SESLENDIRME.md` (tts-generate.py → `AUDIO_TEMPO=1 AUDIO_OUT=audio-remote/en/unit5 python3 scripts/process-audio.py <iş qovluğu>`).
  Diqqət: `tts-generate.py --only` iş qovluğundakı `audio_manifest.json`-u yalnız o sətirlərlə yazır — emaldan əvvəl tam manifesti yenidən köçür.
