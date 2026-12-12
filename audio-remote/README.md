# audio-remote — tətbiqin içinə qoyulmayan səslər

Bölmə 5-dən etibarən səslər tətbiqin içinə **qoyulmur** (AGENTS.md qayda 16, `docs/BIRTALK.md` §3.7): bölmə açılanda
internetdən yüklənəcək. Yükləmə sistemi hələ yoxdur — o qurulanda bu qovluqdakı fayllar buluda köçürülür.

- `unit5/` — Bölmə 5 (624 sətir, ~15 MB). `unit5/index.json`: id → rol → mətn.
- `unit6/` — Bölmə 6 (452 sətir, ~12 MB). `unit6/index.json`: id → rol → mətn.
- Bu qovluq kodda heç yerdə `require` olunmur, ona görə tətbiqin ölçüsünə düşmür (`app.json`-da `assetBundlePatterns` yoxdur).
- Hələlik tətbiq Bölmə 5–6-da ▶ ilə telefonun öz səsini (expo-speech) işlədir.
- Yenidən yaratmaq: `docs/SESLENDIRME.md` (tts-generate.py → `AUDIO_TEMPO=1 AUDIO_OUT=audio-remote/unit5 python3 scripts/process-audio.py <iş qovluğu>`).
  Diqqət: `tts-generate.py --only` iş qovluğundakı `audio_manifest.json`-u yalnız o sətirlərlə yazır — emaldan əvvəl tam manifesti yenidən köçür.
