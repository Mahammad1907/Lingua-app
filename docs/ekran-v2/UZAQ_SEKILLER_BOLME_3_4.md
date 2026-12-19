# Yüklənən şəkillər — Bölmə 3–4 (19 Dek 2026)

**Qərar** (sahib, 19 Dek 2026, qərar 5): yüklənən şəkil sistemi Bölmə 3–4-ə genişlənir. Toxunulan, sürüşdürülən və ya cavabı ondan verilən şəkil **tətbiqin içində** qalır (`assets/art`); yalnız səhnəni bəzəyən fon yüklənir (`images-remote/shared`, `src/data/remoteImageFiles.ts`). Bölmə 1–2 hamısı tətbiqdədir.

## 1. Qayda (`scripts/check-remote-images.cjs`)

- Siyahıdakı şəkil yalnız Bölmə 3+ ola bilər; hər bölmənin öz həcm limiti var (`UNIT_BUDGET_KB`). Bölmənin `maxKB` cəmi limiti keçə bilməz; limiti olmayan bölməyə yüklənən şəkil qoyulmur. Bölmə 5–6 üçün sahibin 300 KB ümumi limiti də qalır.
- **Qayda 8:** Bölmə 3–4 şəklinin adı heç bir mexanika faylında olmur (hotspot lövhəsi `L1Spots`, `S1Shown` kodu kartı, `photoArt` W1.sekil fotoları, verilmə/toxunma lövhələri, masa səhnələri və s.). Onu yalnız `SCENE_FILES`-dəki dekor faylı göstərə bilər (indi boşdur; Faza 5 öz fon faylını yoxlayıb əlavə edir). Yüklənən şəkil göstərən yeni ekran faylı iki siyahıdan birinə yazılmalıdır.
- Əvvəlki qaydalar Bölmə 3 üçün də işləyir: fayl hazırdır, tətbiqdə dublikat yoxdur, `images-remote` require olunmur, istifadə olunan hər ad siyahıdadır, internetsiz/zədəli fayl üçün fallback var, `REMOTE_IMAGES_BASE` bu budağın tarixçəsindəki sabit commit-dir.
- **Yükləmə testi** indi şəkli olan **hər bölmə** üçün ayrıca işləyir (Bölmə 3: 2 şəkil, Bölmə 6: 12): ilk dərs hamısını yükləyir (baytlar eyni), növbəti dərs keşdən götürür (sorğu yox), köhnə commit-in keşi silinir, internetsiz xəta atılmır və fayl/`.part` qalmır, yarımçıq yükləmə iz qoymur, zədəli fayl atılır, göstərilən şəkil `RETRY_MS`-dən sonra yenidən yüklənir, başqa bölmənin şəkli yüklənmir.

## 2. Ölçülmüş həcm (bayt, `stat`)

| Bölmə | Yüklənən | Limit (KB) | Tətbiqdə (yeni) |
|---|---|---|---|
| 3 | 160 282 (2 fayl; `maxKB` cəmi 172) | **200** — ölçülənin +25 %-i, bir kiçik dekor fonuna yer; artıq lazım olsa sahibdən | 270 394 (8 fayl, bu iş) + 126 074 (`bg_club_wall_map`, `bg_language_club`, əvvəlki commit) |
| 4 | 0 | **0** — hələ yüklənən şəkil yoxdur; ilk fayl gələndə ölçülüb limit yazılır | — |
| 5 | 0 | 300 (əvvəlki kimi) | — |
| 6 | 12 fayl, `maxKB` cəmi 259 (3 fayl hələ `ready: false`) | 300 (əvvəlki kimi) | — |

## 3. Faza 5 şəkilləri: harada və niyə

| Şəkil | Yer | Bayt | Niyə |
|---|---|---|---|
| `bg_hostel_reception` | tətbiq `places/` | 95 950 | `u3d2a_c09` L1.tap: lövhədəki 4 bayraq yerinə toxunulur (hotspot fonu) |
| `postcard_baku`, `_istanbul`, `_london`, `_berlin`, `_paris` (`city_postcards_5`-dən kəsildi) | tətbiq `props/` | 24 372 · 29 534 · 25 666 · 23 356 · 24 570 | L1.tap `u3d1_c03`, S2.sec `u3d1_c16`, S1.sekil `u3d2b_c15`, W1.sekil `u3d2b_c16`: kart seçilir və ya cavab şəkildən verilir |
| `suitcases_3` | tətbiq `props/` | 30 640 | `u3d2b_c17` R1.kime: çamadanlar sürüşdürülür |
| `tea_glass_turkish` | tətbiq `props/` | 16 306 | `u3d4_c11` W1.ilk: şagird şəkildən soruşur (W1 U1–U4 fotoları tətbiqdədir) |
| `bg_passport_control` | **yüklənən** (`units: [3]`) | 89 896 | yalnız fon: S1.ozun `u3d2a_c13`, S1.novbe `u3d3a_c15`, S1.cavab `u3d3b_c12`; L1.tap `u3d3a_c03`-də toxunulan kartın sahələridir, fon deyil |
| `bg_hostel_lounge` (`sehne/p3_hostel_night.png`) | **yüklənən** (`units: [3]`) | 70 386 | yalnız fon: S2.sec `u3d1_c16` (açıqcalar ayrıca kartdır), pool `b3_d1_p1` |

Çevirmə: fonlar 1024×1536, props şəffaf kənarı kəsilib; hamısı WebP q80. Hamısına baxıldı: yazı, rəqəm, bayraq yoxdur; Big Ben-in siferblatında yalnız xətlər.
**Edilməyən:** `bg_kitchen_table`, `phone`, `envelope` (`vizual/cut/`) — `faza5/EHTIYACLAR.md` §2.1-ə görə istifadədən əvvəl sahib təsdiqi lazımdır.

## 4. `REMOTE_IMAGES_BASE`

Yeni fayllar əvvəl ayrıca commit olundu (`2b1800a5`), sonra `REMOTE_IMAGES_BASE` o commit-ə yönəldi (`check-remote-images` 6: commit budağın tarixçəsindədir və hər `ready` faylı saxlayır). Birləşdirmə **merge commit** ilə olur (squash/rebase yox) — commit `main`-in tarixçəsində qalır və push-dan sonra GitHub-dan yüklənir. Squash olunsa: `images-remote` saxlayan yeni commit-i `REMOTE_IMAGES_BASE`-ə yaz (yoxlama qırmızı olub xatırladır).
Telefonda heç nə yoxlanmayıb; yükləmə testi diskdə işləyən `expo-file-system` əvəzləyicisi ilə gedir. Canlı yoxlama (`--live`) commit push olunandan sonra mümkündür.
