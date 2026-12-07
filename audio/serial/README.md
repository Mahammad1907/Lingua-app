# Audio-Serial səsləri (7 dekabr 2026)

Tətbiqə qoşulmur (`assets/` xaricində, `require()` yoxdur) — yükləmə sistemi qurulanda oradan endirilir (AGENTS.md qayda 16).

- `hisse-01.mp3` — 1-ci hissə “Yağışlı kafe” (83 san, mono MP3 64 kbps, -16 LUFS). Ssenari `docs/serial/hisse-01.md`; sətirlər `scripts/serial-tts.py` (Chirp), yığma `scripts/serial-hisse-01.py`; vaxtlar `hisse-01.json`.
- `hisse-02.mp3` — 2-ci hissə “Pul çatmır” (111 san, eyni format). Ssenari `docs/serial/hisse-02.md`; sətirlər `python3 scripts/serial-tts.py <iş qovluğu> 2`, yığma `scripts/serial-hisse-02.py`; vaxtlar `hisse-02.json`. Lamir — Chirp Iapetus; emosiyalar: İlora chuckle/laugh, Lamir hmm/oh, Bili sigh. Kodla: damcı, fincan, yaş küçədə qaçan addımlar.
- Sözlər: Chirp 3 HD (Bili Achird, İlora Laomedeia, Lamir Iapetus, ev sahibi Alnilam). Emosiyalar: `audio/emotions/` (Bili sigh, oh-sad; İlora chuckle, laugh).
- Kodla yaradılan səslər (müəllif hüququ yoxdur): addımlar, stul, telefonun melodiyası (öz 4 notlu melodiyamız), qəhvə maşınının buxar fısıltısı.
- Yoxlama: Whisper bütün sətirləri eşidir (İlora qəhvə maşınının altında qəsdən zəifdir); Gemini (səs rejissoru kimi) 2-ci variantı 8.5/10 qiymətləndirdi. İstifadəçi hələ dinləməyib.

## Fon səsləri — Wikimedia Commons (hamısı CC0 / ictimai mülkiyyət)

| Fayl | Lisenziya | Müəllif | Mənbə |
|---|---|---|---|
| Rain against the window.ogg | Public domain | cori | https://commons.wikimedia.org/wiki/File:Rain_against_the_window.ogg |
| Clock (tic tac).ogg | CC0 | Saaabaaato | https://commons.wikimedia.org/wiki/File:Clock_(tic_tac).ogg |
| Windchimes.ogg | Public domain | Esc861 | https://commons.wikimedia.org/wiki/File:Windchimes.ogg |
| Closing an old door.ogg | Public domain | ezwa | https://commons.wikimedia.org/wiki/File:Closing_an_old_door.ogg |
| Kitchen tidy up.ogg | Public domain | starlite | https://commons.wikimedia.org/wiki/File:Kitchen_tidy_up.ogg |
| Espresso machine.ogg | Public domain | hugh | https://commons.wikimedia.org/wiki/File:Espresso_machine.ogg |
| Book paper pages assorted.ogg | Public domain | stephan | https://commons.wikimedia.org/wiki/File:Book_paper_pages_assorted.ogg |
| Coins dropped on wooden floor.ogg | Public domain | ezwa | https://commons.wikimedia.org/wiki/File:Coins_dropped_on_wooden_floor.ogg |
| Shaking coins in palm.ogg | Public domain | ezwa | https://commons.wikimedia.org/wiki/File:Shaking_coins_in_palm.ogg |
| Boiling water being poured into a mug for tea.ogg | Public domain | cori | https://commons.wikimedia.org/wiki/File:Boiling_water_being_poured_into_a_mug_for_tea.ogg |
| Tools Ratchet.ogg | CC0 | CapsLok | https://commons.wikimedia.org/wiki/File:Tools_Ratchet.ogg |
| Pencil scratchings.ogg | Public domain | gypsygirl | https://commons.wikimedia.org/wiki/File:Pencil_scratchings.ogg |

İstifadə (1-ci hissə): yağış (fon), saat (çox sakit), külək zəngləri (qapı zəngi kimi), köhnə qapının bağlanması, mətbəx yazısından fincanın düşməsi (33.6 san) və açarlar (31.6 san), espresso maşınının pompası (sakit, buxarın altında).

2-ci hissə: kitab vərəqləri → əskinas piştaxtaya qoyulur (ən güclü vərəq səsləri avtomatik seçilir), sikkələr (döşəməyə düşən + ovucda), çay süzülür, cırcırlı açar (kranın təmiri), karandaş (nömrə yazılır); yağış, saat, qapı, zəng 1-ci hissədəki kimi.
