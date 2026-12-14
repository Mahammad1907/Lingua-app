# Nənənin səsi — nümunələr (12 Dek 2026)

Serialın 6-cı hissəsində Bilinin nənəsi ilk dəfə danışır. Onun səsi hələ `src/config/voices.ts`-də yoxdur — **istifadəçi seçir**. Seçimdən sonra səs `voices.ts`-ə yeni rol kimi yazılır və 6-cı hissə səsləndirilir.

## Necə dinləmək

Fayllar `audio/serial/nene-numune/` qovluğundadır (tətbiqə qoşulmur — qayda 16). Hər biri ~8 saniyədir, eyni mətn:

> Hello! Are you hungry? Soup? Do you like soup? … No tea? OK. Coffee. … More cake?

- **Telefonda:** GitHub-da repozitoriyanı aç → branch `claude/lesson1-new-screens` → `audio/serial/nene-numune/` → faylı aç → “View raw” / yükləmə düyməsi — brauzer çalır.
- **Kompüterdə:** `git pull origin claude/lesson1-new-screens`, sonra faylları istənilən pleyerlə aç.

| Fayl | Chirp 3 HD səsi | Gemini qiyməti (yaş · nənəyə uyğunluq · aydınlıq) |
|---|---|---|
| `Achernar.mp3` | en-US-Chirp3-HD-Achernar | 65–75 yaş · 10/10 · 9/10 |
| `Vindemiatrix.mp3` | en-US-Chirp3-HD-Vindemiatrix | 60–75 yaş · 9/10 · 9/10 |
| `Sulafat.mp3` | en-US-Chirp3-HD-Sulafat | qiymətləndirilmədi (Gemini 503 verdi) |

- Sürət 0.9 (bir az yavaş, A1 üçün). Seçiləndən sonra sürət dəyişə bilər.
- Serialdakı digər qadın səsləri ilə toqquşmur: İlora Laomedeia, Tessa Kore, diktor Despina, birdəfəlik qadın Gacrux.
- Telefonda dinlənməyib; qiymətlər yalnız Gemini-nindir.

## 6-cı hissənin mətbəx fonu — mənbələr

Wikimedia-da tapıldı, lisenziyalar API ilə yoxlandı. **Endirilmədi**: `upload.wikimedia.org` 12 Dek-də 429 (çox sorğu) qaytarır; icazəsiz yolla yüklənmir. Səsləndirmə vaxtı yenidən cəhd olunur.

| Fayl | Lisenziya | Müəllif | Nə üçün |
|---|---|---|---|
| Ambient Kitchen Sounds.wav (5 dəq) | CC0 | Wilfredo Rodríguez (Wilfredor) | mətbəx fonu |
| Boiling lentils.ogg (11 san) | Public domain | hugh | qaynayan qazan |
| Pepper grinder.ogg (15 san) | Public domain | hugh | qəhvə dəyirmanı əvəzinə |

Əlimizdə olan `Kitchen_tidy_up.ogg` (Public domain) qab-qacaq effektləri üçün işlənə bilər. CC BY-SA olanlar (“Kitchen sounds recorded while cooking”, “The Taste of Home”) qaydaya görə götürülmür.
