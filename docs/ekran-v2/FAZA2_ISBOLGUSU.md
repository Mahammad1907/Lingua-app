# Faza 2 — iş bölgüsü və paralel icra planı (19 Dek 2026)

**Vəziyyət:** bu plandır, kod yazılmayıb. Kodlaşdırma sahibin ayrıca təsdiqindən sonra başlayır.
**Mənbələr:**
- `KOCURME_PLANI_640.md` §2.3, §3 Faza 2, §7;
- `BUTUN_640_TAPSIRIQ_XERITESI.csv` (saylar oradan sayıldı);
- Faza 1-in faktiki vaxtı (`FAZA1_PILOT_PLANI.md` §7).

## 1. Nə qalıb

Kodda 12 rejim var: Faza 0-dan 7, Faza 1-dən 5. **18 rejim** qalır, onlar 640 tapşırığın **296**-nı örtür.

| Rejim | Say | Bölmələr (say) | İlk tapşırıq | Lazım olan vizual (CSV) |
|---|---|---|---|---|
| L1.tap — Tap / yerləşdir | 75 | U1 7 · U2 13 · U3 18 · U4 11 · U5 20 · U6 6 | `d3_c05` | yeni 48 · “kodla” 27 |
| R1.hara — Hara / hansı | 42 | U1 2 · U2 9 · U3 11 · U4 6 · U5 10 · U6 4 | `d8_c13` | yeni 22 · “kodla” 20 |
| L1.qeyd — Qeyd et | 40 | U1 1 · U2 20 · U3 9 · U4 9 · U5 1 | `d1_c07b` | yeni 25 · “kodla” 15 |
| S1.ozun — Özün haqqında | 25 | U1 2 · U2 8 · U3 8 · U4 3 · U5 2 · U6 2 | `d2_c08` | yeni 21 · “kodla” 4 |
| S2.sec — Soruş və seç | 20 | U1 3 · U2 1 · U3 6 · U4 5 · U5 5 | `d3_c10` | yeni 17 · “kodla” 3 |
| W1.ilk — İlk mesaj | 16 | hamısında | `d1_c04` | yeni 10 · “kodla” 6 |
| W1.iki — İki mesaj | 16 | hamısında | `d1_c10` | yeni 11 · “kodla” 5 |
| R1.son — Son vəziyyət | 13 | U2 6 · U4 2 · U5 2 · U6 3 | `u2d1b_c08` | yeni 5 · “kodla” 8 |
| S1.sekil — Şəkildən de | 11 | U2 6 · U3 2 · U4 1 · U5 2 | `u2d3a_c04` | yeni 4 · “kodla” 7 |
| W1.sekil — Şəkil altı | 10 | U1 1 · U3 2 · U4 6 · U5 1 | `d2_c03` | yeni 8 · “kodla” 2 |
| W1.forma — Forma | 9 | U2 5 · U3 3 · U4 1 | `u2d5_c05` | yeni 7 · “kodla” 2 |
| L1.ferq — Fərqi eşit | 5 | U2 2 · U4 2 · U5 1 | `u2d3a_c12` | yeni 3 · “kodla” 2 |
| S2.qeyd — Soruş və qeyd et | 4 | U2 2 · U3 1 · U4 1 | `u2d4_c12` | yeni 4 |
| S3.baslat — Sən başlat | 4 | U1 1 · U3 1 · U5 2 | `d1_c11b` | yeni 4 |
| S3.temir — Başa düşmədim | 3 | U1 2 · U2 1 | `d7_c13` | yeni 2 · “kodla” 1 |
| S1.otur, L1.qerar, W1.xeber | 1+1+1 | U3, U2, U3 | `u3d5a_c11`, `u2d1a_c05`, `u3d5a_c10` | yeni |

**“Kodla” sətirləri artıq kodla çəkilmir** (AGENTS 24). CSV-də “kodla” yazılan hər vizual mövcud HD şəkil kitabxanasından götürülür. Uyğun şəkil yoxdursa, sahibdən yeni şəkil istənir.

## 2. Paketlər — ekran ailəsi üzrə

Bölgü bir qaydaya əsaslanır: hər agent bir ekran ailəsinin fayllarına toxunur. Faza 1-də münaqişələr ən çox ortaq faylda çıxdı: `DesignLesson.tsx`, `check-screens.cjs`, `designLessonTypes.ts`, `screensPilot.ts`. Ona görə hər paket:
- öz ekran faylında işləyir (`screens/L1*.tsx`, `R1Boards.tsx`, …);
- `DesignLesson.tsx`-ə yalnız qoşma sətirləri əlavə edir.

| Paket | Agent | Rejimlər | Yeni kod | Səbəb |
|---|---|---|---|---|
| **A — L1** | Opus | L1.tap, L1.qeyd, L1.ferq, L1.qerar | lövhə: tap, qeyd, iki səs | 121 tapşırıq. Ən böyük paketdir, birinci başlayır |
| **B — R1** | Opus | R1.hara, R1.son | xəritə / yer seçimi, son vəziyyət | 55 tapşırıq. `R1Boards`-un davamıdır |
| **C — S1/S3** | Opus | S1.ozun, S1.sekil, S1.otur, S3.baslat, S3.temir | S1 mühərriki (Faza 1-də hazırdır), S3 dialoqunun 2 yeni başlanğıcı | 44 tapşırıq. Əsasən data qaydası, kod azdır |
| **D — W1** | Opus | W1.ilk, W1.iki, W1.sekil, W1.forma, W1.xeber | çatda ilk mesaj, iki mesaj, şəkil altı, forma | 52 tapşırıq. `W1.cavab` / `qaralama` mühərriki hazırdır |
| **E — S2** | Opus | S2.sec, S2.qeyd | S2 mühərriki (hazırdır): seçim və qeyd | 24 tapşırıq. S2-nin şəkil asılılığı var |

**Hər paketin addımları** Faza 1 nümunəsi ilə:
1. Hər rejim üçün ilk tapşırıq və onun review versiyası override kimi yazılır. Hamısı `SCREENS_WAITING`-də qalır.
2. `SCREEN_RULES`-a rejim qaydası və sınıq nüsxə testləri əlavə olunur. `NEW_CONTENT` girişi səbəbi ilə yazılır.
3. Ekran şəkilləri 5 ölçüdə çəkilir, hər vəziyyət ayrıca. Sürüşmə olmamalıdır. Bu şəkillər maket rolunu oynayır.
4. Hər rejimə bir Codex müzakirə faylı yazılır (`CODEX_MUZAKIRE_<rejim>.md`).
5. Səs: mövcud yazılardan istifadə olunur. Yeni sətir lazım olsa, siyahı sahibə gedir (AGENTS 16, 22).

Agentlər öz worktree budaqlarında işləyir. Birləşdirməni mən edirəm, ardıcıllıq: C → D → E → B → A, kiçikdən böyüyə. Beləcə münaqişələr erkən və kiçik çıxır.

## 3. Paralel axınlar

| Axın | Nə edir | Nə vaxt |
|---|---|---|
| Kod (A–E) | 5 agent paralel, hər biri bir paket | sahib Faza 2-ni təsdiqləyəndən dərhal sonra |
| Şəkil siyahısı | Haiku agenti CSV-dən paket üzrə “yeni” və “kodla” sətirlərini siyahıya yığır. Mən mövcud kitabxana ilə tutuşdururam və sahib üçün prompt sənədi hazırlayıram (fayl adı, ölçü, istinad) | kodla eyni vaxtda. Şəkil kritik yoldadır |
| Rəy | qrupun sonunda bir Opus kod rəyi (bütün paketlər birlikdə) və bir Sonnet məzmun rəyi. Düzəlişlərdən sonra eyni agentlər yalnız dəyişən hissələrə baxır | hər birləşdirmə dalğasının sonunda |
| Yoxlama | hər birləşmədən sonra `check-all`. Fazanın sonunda `screens-switch-test`, fit 5 ölçü, ekran şəkilləri | — |

## 4. Vaxt (Faza 1-in ölçüsünə əsaslanır)

Faza 1-də bir rejimin kodu, qaydası və ekran şəkilləri **15–36 dəq** agent vaxtı aldı. 5 rejim **≈1 saat 45 dəq** real vaxtda bitdi.

- **Faza 2 kodu:** 18 rejim 5 paralel paketə bölünür, ən böyüyü L1-dir (4 rejim). Gözlənən vaxt:
  - paketlər paralel ≈ **1,5–2,5 saat** real vaxt;
  - birləşdirmə və rəy ≈ **1 saat**;
  - cəmi ≈ **3–4 saat** real vaxt.
- **Kritik yol kod deyil**, aşağıdakılardır:
  1. şəkillər (yalnız L1.tap üçün təxminən 48 yeni vizual sətir);
  2. maketlərin təsdiqi;
  3. telefon yoxlaması.
- Bu təxmindir. Faza 1-dəki kimi, iş başlayanda hər paketin faktiki vaxtı ölçüləcək.

## 5. Sahibdən lazım olanlar

1. **Faza 2-nin başlanmasına təsdiq.** Kod yalnız bundan sonra yazılır.
2. **Şəkillər:** siyahı və promptlar paket başlayan kimi gəlir. Şəkil gələnə qədər tapşırıqlar `SCREENS_WAITING`-də qalır.
3. **18 rejimin maketləri və Codex faylları:** birlikdə, bir dəfə təqdim olunur.
4. **Faza 3–8:** bölmə-bölmə məzmun köçürülməsi Faza 2 qəbul olunandan sonra ayrıca təsdiqlə başlayır.
