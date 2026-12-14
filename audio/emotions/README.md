# Emosiya kitabxanası (7 dekabr 2026)

Sözsüz reaksiya səsləri: personaj başına bir dəfə Gemini TTS ilə yaradılıb, Chirp ilə oxunan sözlərin arasına qoyulur (serial, zəng). Bax `docs/SESLENDIRME.md` (hibrid qaydası).

- **Tətbiqə qoşulmur.** Bu qovluq `assets/` xaricindədir və heç bir `require()` ona baxmır — tətbiqin ölçüsü artmır (AGENTS.md qayda 16). Serial/zəng yükləmə sistemi qurulanda oradan endirilir.
- Fayl: `<rol>/<ad>.m4a` — rol `src/config/voices.ts`-dəki kimi (`mascot` = Bili, `girl` = İlora, `boy` = Lamir, `friend` = Tessa, `strangerF`, `strangerM`).
- Adlar: `laugh` gülüş · `chuckle` kiçik gülüş · `hmm` · `oh` təəccüb · `oh-sad` kədərli “Oh…” · `mm-hm` razılıq · `gasp` heyrət (nəfəs) · `sigh` ah çəkmə.
- Emal: `scripts/process-audio.py`-nin funksiyası, amma yumşaq kəsmə (-55 dB; -40 dB sakit gülüşləri yarıya qədər kəsirdi) və səs səviyyəsi -18 LUFS (ah/heyrət -20 LUFS — nitqdən bir az sakit olsun). Mono AAC 96 kbps, 44.1 kHz.

## Necə seçildi

50 səsdən 42-si. Üç yoxlama: ölçmə (müddət, səs tonu, səslilik), Whisper (söz varmı), istifadəçinin Gemini Pro-da qarışıq sırada dinlətməsi. “Thank you”, “Okay”, “Oh, my God”, “Mwah”, “warmly” deyən kliplər atıldı.

| Rol | Var | Çatışmır (yenidən yaradılmalı) |
|---|---|---|
| mascot | laugh, hmm, oh-sad, mm-hm, gasp, sigh | chuckle, oh |
| girl | hamısı (8) | — |
| boy | hamısı (8) | — |
| friend | chuckle, hmm, oh, mm-hm, sigh | laugh, oh-sad, gasp |
| strangerF | laugh, chuckle, hmm, oh, oh-sad, mm-hm, gasp | sigh |
| strangerM | hamısı (8); `oh-sad` şübhəli (Gemini onu təəccüb eşidir) | — |
