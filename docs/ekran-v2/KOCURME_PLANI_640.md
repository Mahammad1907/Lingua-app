# 640 tapşırığın V2 ekranlarına köçürülməsi — iş bölgüsü və icra planı (18 Dek 2026)

> **Köçürmə bu planla başlamır.** Sahib (18 Dek): “Köçürməyə ayrıca təsdiqdən sonra başla.” Bu sənəd yalnız plandır; kod və məzmun dəyişməyib. Hər faza ayrıca “başla” ilə açılır.

Mənbələr: `BUTUN_640_TAPSIRIQ_XERITESI.csv` (640 sətir), `POOL_VE_REVIEW_XERITESI.csv` (921), `SES_VE_VIZUAL_EHTIYACLAR.csv` (615), `vizual/MUVEQQETI_VIZUALLAR_18DEK.md`, `S2_HESABAT_18DEK.md`, `TEXNIKI_TETBIQ_PLANI.md` §11, `PILOT_VE_TEST_PLANI.md`, `YENI_EKRANLAR_KATALOQU_V2.md` §9, `src/data/screens/*`, `src/config/screensPilot.ts`, `src/data/designLessonTypes.ts:56`.
**Bütün saylar skriptlə CSV-dən hesablanıb** (python `csv`, 18 Dek). Saatlar/sessiyalar təxmindir və belə göstərilib.

---

## 1. Bugünkü vəziyyət — 6 ekran

Kodda cəmi **7 rejim** var (`ScreenMode`, `designLessonTypes.ts:56`): `S1.cavab`, `S2.hazirla`, `S3.budaq`, `L1.kime`, `R1.kime`, `R1.cavabsiz`, `W1.sesli`. Xəritə **30 rejim** istəyir — **23 rejim hələ yazılmayıb**.

| Ekran | Kod | Tətbiqdə açıq | Override olunan tapşırıq | Müvəqqəti vizual (AGENTS 24) — ekranı “tam” saymağa mane |
|---|---|---|---|---|
| S1 Danış | qurulub (`S1.cavab`) | bəli (U1, U6) | `d4_c10`, `u6d4_c08` | masa kodla (N1); ofis kolleqası silueti (C1); yaxın üz aşağı həll (C4) |
| S2 Soruş və hazırla | qurulub, testli (`askAct.ts`, `S2Act.tsx`) | **xeyr** — `SCREENS_WAITING` | `u6d2_c07` | fincan/süd/şəkər `props_coffee` kəsiklərinə keçir; Tessa masa pozası yoxdur (N2); masa (N1); şəkər kubları (N10, qərar); 4 diktor səsi yazılmayıb |
| S3 Mini dialoq | qurulub (`S3.budaq`) | bəli (U1) | `d4_c12` | ofisiant aşağı həll 1,88 px/pt (C3) |
| L1 Dinlə və et | qurulub (`L1.kime`) | bəli (U1) | `d4_c05` | masa (N1), boşqab kodla (N3) |
| R1 Oxu və et | qurulub (`R1.kime`, `R1.cavabsiz`) | bəli (U1) | `d4_c02`, `d4_c07` | lövhə, qapı+qar, ad kartı, masa üstü+telefon kodla (N4–N8); pin, çəhrayı kağız (C6); qonaqlar və fon aşağı həll (C2, C5) |
| W1 Yaz | qurulub (`W1.sesli`) | bəli (U1) | `d4_c09` | foto kartı boşdur (15 foto, §5 MUVEQQETI) |

Nəticə: **640-dan 8 tapşırıq** override olunub (1-i gözləyir). **Heç bir ekran AGENTS 24-ə görə hələ “tam” deyil** — hamısı ən azı bir şəkil gözləyir.
Şəkil yükləmə (U5–U6): kod var (`src/config/remoteImages.ts`, `src/utils/remoteImages.ts`, `RemoteImage.tsx`, `check-remote-images`), amma hazır şəkil yoxdur (`REMOTE_IMAGES_BASE` hələ səs commit-ini göstərir).

---

## 2. Saylar

### 2.1 Ekran × bölmə (640, imtahan daxil)

| Bölmə | S1 | S2 | S3 | L1 | R1 | W1 | Cəm | o cümlədən imtahan |
|---|---|---|---|---|---|---|---|---|
| 1 | 23 | 3 | 6 | 17 | 16 | 24 | **89** | 14 |
| 2 | 28 | 3 | 4 | 38 | 25 | 29 | **127** | 15 |
| 3 | 27 | 7 | 4 | 31 | 28 | 30 | **127** | 13 |
| 4 | 26 | 6 | 2 | 26 | 23 | 27 | **110** | 14 |
| 5 | 27 | 5 | 3 | 25 | 23 | 25 | **108** | 14 |
| 6 | 23 | 1 | 4 | 16 | 16 | 19 | **79** | 15 |
| **Cəm** | **154** | **25** | **23** | **153** | **131** | **154** | **640** | **85** |

### 2.2 Köhnə tip → yeni ekran

| Köhnə | Cəm | S1 | S2 | S3 | L1 | R1 | W1 |
|---|---|---|---|---|---|---|---|
| choice | 189 | 13 | 4 | – | 91 | 56 | 25 |
| voice | 169 | 131 | 18 | 18 | – | – | 2 |
| write | 151 | 6 | 3 | – | 42 | – | 100 |
| match | 101 | 4 | – | 5 | 14 | 75 | 3 |
| two | 24 | – | – | – | – | – | 24 |
| drag | 3 | – | – | – | 3 | – | – |
| profile | 3 | – | – | – | 3 | – | – |

Bacarıq dəyişir: **121 tapşırıq** (ən çox oxu→dinləmə 37, oxu→yazı 26, oxu→danışıq 23). 519-da bacarıq eyni qalır.

### 2.3 Rejimlər (30) — kodda olan 7 qalın

| Rejim | Say | | Rejim | Say | | Rejim | Say |
|---|---|---|---|---|---|---|---|
| **S1.cavab** | 76 | | **R1.cavabsiz** | 26 | | W1.forma | 9 |
| W1.cavab | 75 | | S1.ozun | 25 | | W1.qaralama | 9 |
| L1.tap | 75 | | S2.sec | 20 | | L1.ferq | 5 |
| **R1.kime** | 50 | | **W1.sesli** | 18 | | S3.baslat | 4 |
| R1.hara | 42 | | W1.ilk | 16 | | S2.qeyd | 4 |
| L1.qeyd | 40 | | W1.iki | 16 | | S3.temir | 3 |
| S1.novbe | 26 | | **S3.budaq** | 16 | | L1.qerar, W1.xeber, S1.otur | 1+1+1 |
| **L1.kime** | 23 | | S1.basla | 15 | | **S2.hazirla** | 1 |
| | | | R1.son 13 · S1.sekil 11 · W1.sekil 10 · L1.hazirla 9 | | | | |

Kodda olan 7 rejim 640-ın **210**-unu örtür; **430** tapşırıq yeni rejim kodu gözləyir.

### 2.4 Pool və review (921 sətir)

| Bölmə | review | review yazılı əkiz | pool | pool yazılı əkiz |
|---|---|---|---|---|
| 1 | 75 | 28 | 24 | 5 |
| 2 | 112 | 31 | 32 | 7 |
| 3 | 114 | 34 | 25 | 4 |
| 4 | 96 | 30 | 25 | 5 |
| 5 | 94 | 30 | 27 | 5 |
| 6 | 64 | 23 | 26 | 5 |

Hər override `review` versiyası ilə yazılır (`index.ts:9-12`, TEX-3) — yəni review işi tapşırıqla eyni fazada gedir, ayrıca deyil.

### 2.5 Səs (CSV-dən sayıldı)

| Nə | Say | Harada |
|---|---|---|
| “Lazım olan yeni səs” dolu sətir | 7 | U1 1, U3 2, U4 1, U5 2, U6 1 |
| Mövcud sətir, faylı yoxdur (hərfli) | 9 | hamısı U2 (rəqəm/hərf sayma: “One, two, three…”) |
| Pool/review yeni səs | 2 | strangerM sətirləri |
| S2 diktor (təsdiqlənib, yazılmayıb) | 4 | U6 (`u6d2_c07`) |
| **Aşağı hədd** | **22** | |

Bu, **aşağı həddir**. CSV yeni override-ın “Nümunə” diktor sətirlərini və dəyişən situasiyaların partnyor sətirlərini tam saymır (S2-də 4 sətir sonradan çıxdı). Dəqiq say hər fazada `build-audio-manifest.cjs` dəyişiklik siyahısından götürülür. Kobud yuxarı hədd: S2 (25) və S3 (23) tapşırıqlarının hər biri üçün ~2 yeni sətir → **+~100** (təxmin).

### 2.6 Vizual

- `SES_VE_VIZUAL_EHTIYACLAR.csv`: 608 vizual sətir; **241-i “kodla”** yazılıb. AGENTS 24 (18 Dek) bunu dəyişib: əşya/personaj/mebel/məkan kodla olmaz. **Hər fazanın 1-ci addımı bu sətirləri yenidən təsnif etməkdir**: interfeys (ikon, düymə, lövhə çərçivəsi) → kod qalır; əşya/məkan/adam → mövcud HD və ya sahibdən yeni şəkil.
- Köhnə kodla çəkilmiş səhnələr `RoomArt`, `TableArt`, `ShelfArt` (`TaskScreens.tsx:594,605,619`): `drawn:` U5 dərs 3, 4, 5, 8, imtahan və U6 `pools.ts` (13 yer). V2-yə keçəndə şəkilsiz qala bilməz.

### 2.7 Pilot ID-ləri — tutuşdurma (18 Dek)

Mənbə: kod — `src/data/screens/unit1.ts`, `src/data/screens/unit6.ts`, `src/config/screensPilot.ts` (`SCREENS_ON` = {1, 6}; `SCREENS_WAITING` = {`u6d2_c07`}) — və `PILOT_VE_TEST_PLANI.md` §1. Status: **aktiv** = override var, bölmənin açarı açıqdır, gözləmədədir; **gözləyir** = `SCREENS_WAITING`-dədir; **Faza 1** = hələ override yoxdur.

| Tapşırıq ID | Bölmə | Kod ekranı (override) | Status | Pilot planı (§1) |
|---|---|---|---|---|
| `d4_c02` | U1 D4 | R1.kime | aktiv | pilot 1 |
| `d4_c05` | U1 D4 | L1.kime | aktiv | pilot 1 |
| `d4_c07` | U1 D4 | R1.cavabsiz | aktiv | pilot 1 |
| `d4_c09` | U1 D4 | W1.sesli | aktiv | pilot 1 |
| `d4_c10` | U1 D4 | S1.cavab | aktiv | pilot 1 |
| `d4_c12` | U1 D4 | S3.budaq | aktiv | pilot 1 |
| `u6d4_c08` | U6 | S1.cavab | aktiv | pilot 3 |
| `u6d2_c07` | U6 | S2.hazirla | **gözləyir** | pilot 2 |
| `d4_c06` | U1 D4 | — (W1.cavab) | Faza 1 | pilot 1 |
| `d4_c08` | U1 D4 | — (S1.novbe) | Faza 1 | pilot 1 |
| `d4_c11` | U1 D4 | — (S1.basla) | Faza 1 | pilot 1 |
| `u6d5_c08` | U6 | — (L1.hazirla) | Faza 1 | pilot 4 |
| `u6d6_c06` | U6 | — (W1.qaralama) | Faza 1 | pilot 5 |

Pool `d4_p1`, `d4_p2`, `d4_p3` (`src/data/unit1/pools.ts`): override yoxdur, Faza 1-də yazılacaq.

**Düzəldilmiş saylar:** pilot əsas tapşırığı **13** (U1 D4: 9; U6: 4) + 3 pool. Override var: **8** = 7 aktiv (U1: 6; U6: 1) + 1 gözləyir. Qalan: **5** (`d4_c06`, `d4_c08`, `d4_c11`, `u6d5_c08`, `u6d6_c06`). Yoxlama: 8 + 5 = 13. Sahibin gözləntisi (7 aktiv, 1 gözləyən, 5 əlavə) koda uyğundur. ID təkrarı və ya əsas/pool qarışığı yoxdur.

**Faza sayları (yoxlanıldı):** U1 89 − 14 imtahan = 75; 75 − 6 (hazır) − 3 (Faza 1) = **66**. U6 79 − 15 = 64; 64 − 1 (u6d4_c08) − 1 (u6d2_c07, Faza 0) − 2 (Faza 1) = **60**. Cəm: 555 + 85 imtahan = 640.

---

## 3. Fazalar

**Sıra məntiqi:** kod rejim-rejim, məzmun bölmə-bölmə. Açar bölmə üzrədir (`SCREENS_ON`), ona görə yayılma bölmə ilə gedir. U1 və U6 açardır: oraya yazılan yeni override dərhal öyrənənə çıxır, ona görə yeni U1/U6 override-ları faza qəbul olunana qədər `SCREENS_WAITING`-də saxlanır. U2–U5 açarı bağlıdır: override yazılır, faza sonunda açar açılır. İmtahanlar ən sonda (kataloq §9).

### Faza 0 — Ön şərtlər (köçürmə deyil)
| | |
|---|---|
| İş | S2 tam bitir və `SCREENS_WAITING`-dən çıxır; 6 ekranın müvəqqəti vizualları əvəzlənir (C1–C6 mövcud şəkildən; N1–N8 sahibdən); 4 S2 diktor səsi; `SES_VE_VIZUAL` 241 “kodla” sətrinin təsnifatı (Haiku) |
| Qəbul | 6 ekranın hər biri AGENTS 24-ə görə “tam”; check-all 0 səhv / 0 paket yoxdur; GitHub fit (5 ölçü) yaşıl |
| Sahib | N1 `table_front_wood`, N2 `table_tessa`, N3 `tray_plate`, N4 `corkboard`, N5 `doorway_night`, N6 `name_tag_blank`, N7 `desk_top_wood`; qərarlar §6 MUVEQQETI (N8 telefon çərçivəsi, N10 şəkər kubu, foto yükü); C1–C6 üçün tətbiq ölçüsü (+≈165 KB) razılığı; **köçürməyə ayrıca təsdiq** |
| Sessiya | 3–6 (şəkillərin gəlmə vaxtından asılı) |

### Faza 1 — Pilotu bitir (5 tapşırıq + 3 pool)
| | |
|---|---|
| ID | U1 D4: `d4_c06` (W1.cavab), `d4_c08` (S1.novbe), `d4_c11` (S1.basla), pool `d4_p1–p3`; U6: `u6d5_c08` (L1.hazirla), `u6d6_c06` (W1.qaralama) — pilot planı §1 |
| Kod | 5 yeni rejim: W1.cavab, S1.novbe, S1.basla, L1.hazirla, W1.qaralama. Hər biri əvvəl maket (AGENTS 8) + Codex müzakirəsi (`CODEX_MUZAKIRE_<ad>.md`) |
| Səs | manifestdən; CSV-də 0 yeni |
| Şəkil | L1.hazirla (U6 kafe sinisi) — mövcud `cut/*`-dan; W1.qaralama — interfeys |
| Yoxlama | `check-screens` hər yeni rejimə budaq + sınıq nüsxə; `screens-switch-test` |
| Agent | Opus (rejim məntiqi, qiymətləndirmə), Sonnet (məzmun `git diff`) |
| Qəbul | §5 aşağıdakı ümumi meyarlar + **sahibin telefonda yoxlaması** (İP-13) və pilot go/no-go (`PILOT_VE_TEST_PLANI.md` §8) |
| Sessiya | 4–7 |

### Faza 2 — Qalan rejim kodu (18 rejim)
Fazaları bloklamasın deyə rejimlər say sırası ilə, ehtiyac olan bölmədən əvvəl yazılır. Hamısı maketlə başlayır.

| Paket | Rejimlər (say) | Mühərrik | Lazım olan ilk bölmə |
|---|---|---|---|
| 2a | L1.tap (75), L1.qeyd (40), R1.hara (42) | ActEngine | U1 |
| 2b | S1.ozun (25), S1.sekil (11), S1.otur (1), W1.ilk (16), W1.iki (16) | TurnEngine | U1 |
| 2c | S2.sec (20), S2.qeyd (4), S3.baslat (4), S3.temir (3) | TurnEngine | U1 |
| 2d | R1.son (13), W1.sekil (10), W1.forma (9), L1.ferq (5), L1.qerar (1), W1.xeber (1) | hər ikisi | U2–U3 |

Hər paket: `ScreenMode`-a əlavə, `check-screens` budağı + sınıq nüsxə, fit 5 ölçü, XP/qiymət testi (S2-dəki `§5.x` nümunəsi kimi). Agent: **Opus** (ortaq ekran kodu). Sessiya: **8–16** (təxmin; S2 təkcə ~4–5 sessiya aldı, sadə rejimlər daha az).

### Faza 3–8 — Bölmə-bölmə məzmun

| Faza | Bölmə | Tapşırıq (imtahansız) | ID aralığı | Ekran: S1/S2/S3/L1/R1/W1 | Dərs | Review + əkiz | Pool + əkiz | Səs (CSV, aşağı hədd) | Şəkil | Sessiya |
|---|---|---|---|---|---|---|---|---|---|---|
| 3 | U1 | 75 (6-sı hazır, Faza 1-də +3) → **66** | `d1_c03` … `d8_c12` | 21/2/5/14/13/20 | 8 | 75 + 28 | 24 + 5 | 1 | U1 kurs səhnəsi, kafe; mövcud `assets/screens/l1` | 4–6 |
| 4 | U2 | **112** | `u2d1a_c03` … `u2d8_c13` | 25/2/4/33/22/26 | 17 | 112 + 31 | 32 + 7 | 9 (yoxdur faylı) | qeydiyyat masası fonu, pasport/vizit kartı, otaq telefonu — **CSV “kodla” 66 sətir** | 6–9 |
| 5 | U3 | **114** | `u3d1_c03` … `u3d8_c14` | 24/6/4/28/25/27 | 18 | 114 + 34 | 25 + 4 | 2 | dil klubu xəritəsi, şəhər açıqcaları, bayraqlar — “kodla” 45 | 6–9 |
| 6 | U4 | **96** | `u4d1_c03` … `u4d8_c14` | 23/5/2/23/20/23 | 16 | 96 + 30 | 25 + 5 | 1 | ailə albomu, **W1 fotoları** (15 foto §5 MUVEQQETI; canon ailə faktları) | 6–9 |
| 7 | U5 | **94** | `u5d1_c03` … `u5d8_c13` | 23/5/2/22/20/22 | 12 | 94 + 30 | 27 + 5 | 2 | **RoomArt/ShelfArt/TableArt əvəzi** (u5d3, d4, d5, d8, imtahan); əşya kartları (açar, qələm, çətir, çanta); şəkillər yüklənən (`images-remote/shared`) | 6–9 |
| 8 | U6 | 64 (`u6d4_c08` hazır; `u6d2_c07` Faza 0; `u6d5_c08`, `u6d6_c06` Faza 1) → **60** | `u6d1_c02` … `u6d8_c13` | 19/1/3/13/13/15 | 8 | 64 + 23 | 26 + 5 | 1 + 4 S2 | süfrə, bazar piştaxtası; `pools.ts` drawn 4; yüklənən | 4–6 |
| 9 | İmtahanlar | **85** | `u1x_*` … `u6x_*` | 19/4/3/20/18/21 | 6 | – | – | manifestdən | bölmə şəkilləri təkrar işlənir | 3–5 |

**Hər bölmə fazasında addımlar (eyni sıra):**
1. Bölmənin vizual sətirlərini təsnif et (Haiku: siyahı) → sahibə şəkil siyahısı (fayl adı, ölçü, ChatGPT promptu, istinad şəkli). Şəkil gələnə qədər həmin tapşırıqlar `SCREENS_WAITING`-də.
2. Override yaz (`src/data/screens/unit<N>.ts`): köhnə kartın id, nömrə, `hintAssists`, məcburi/könüllü statusu qalır; `review` məcburi; pool da override olunur.
3. Məzmun qaydaları: AGENTS 5 (`check-taught`, `check-cities`), 6 (situasiya ↔ ekran), 21 (cavabı vermə, “De: …” yox, ≥2 sərbəst tapşırıq, `kind: 'be'`), 22 (`speaker`/`replyBy`/`from`), 23 (tələffüz bazası).
4. Səs: manifest → “kim nə deyir” siyahısını agent yoxlayır (Sonnet) → `tts-generate.py --only` → `process-audio.py` (⚠ yox) → `check-voice-identity`. U1–U4 səsi tətbiqə girir — **hər yeni fayl üçün sahib razılığı (AGENTS 16)**; U5–U6 `audio-remote`.
5. Açarı aç (U2–U5) və ya `SCREENS_WAITING`-dən çıxar (U1/U6); `build-task-words`, `build-audio-manifest`, `build-lipsync`; `screens-switch-test`.
6. `measure-production.cjs`, `report-old-screens.cjs`; bacarıq balansı (`BACARIQ_BALANSI_V2.md`) yoxlanır.

**Agentlər (AGENTS 17, 20):** fazada **bir** yekun agent: məzmun `git diff` → **Sonnet**; ortaq kod və ya qiymətləndirmə dəyişibsə → **Opus**; mexaniki siyahılar → **Haiku**. Düzəlişdən sonra eyni agentə qısa təkrar yoxlama (AGENTS 19). Agentə yalnız lazım olan fayl + sətir aralığı, `YOXLAMA_SIYAHISI.md` ilə.

### Faza 10 — Bağlama
`check-variety` məcburi olur (İP-18); köhnə kart kodunun silinməsi **ayrıca qərar** (açarla geri qaytarma imkanı itməsin deyə indi silinmir). Sessiya: 1–2.

---

## 4. Ümumi qəbul meyarları (hər faza)

1. `node scripts/check-all.cjs` ilk sətri: **0 səhv, 0 paket yoxdur**; GitHub `check.yml` yaşıl.
2. GitHub `fit.yml` (5 telefon ölçüsü) yaşıl; `fit-known.json` yalnız kiçilir. Dərs ekranı sürüşmür (AGENTS 9).
3. Məzmun rəyi (AGENTS 13) — Sonnet, eyni agentlə yekun təkrar.
4. Axın testi: hər yeni rejimin XP/qiymət testi (məcburi tapşırıq yazılı yolla da tamamlanır, ilk səhv itmir, yoxlanmamış səs səhv sayılmır) — `check-screen-askact` nümunəsi; `V2_QEBUL_SSENARILERI.md` 30 ssenarisi.
5. `screens-switch-test`: açar OFF → ON eyni generasiya faylları.
6. Müvəqqəti vizual yoxdur (AGENTS 24); `check-remote-images` (U5–U6).
7. Sahibin telefon yoxlaması — mən telefonda yoxlamıram; “yoxlanmayıb” açıq yazılır.

---

## 5. Risklər

| Risk | Qoruma |
|---|---|
| **XP / qiymət dəyişməsi** | `withScreens` id/nömrə/`hintAssists`/progress-i köhnə kartdan alır; hər rejimə store-səviyyəli test (S2 §5.8 kimi); bal, XP, intervallar donmuşdur (`TEXNIKI_TETBIQ_PLANI.md` §1) |
| Məcburi ↔ könüllü sürüşməsi | `progress`: köhnə voice → optional, qalan → required; 121 bacarıq dəyişikliyi faza sonunda balansla yoxlanır |
| **Səs kimliyi** | AGENTS 22; `voice-identity-known.json` yalnız kiçilir; yeni partnyor sətirləri adlı personajda heç vaxt təxminə qalmır |
| **Tətbiq ölçüsü (AGENTS 16)** | U1–U4 yeni səs/şəkil yalnız sahib razılığı ilə; U5–U6 hər şey yüklənir; hər fazada KB hesabı əvvəlcədən |
| **Review/pool versiyaları** | 921 sətir; override `review` olmadan yazılmır; review pilləkəni (İP-15) Sual 1 qərarından asılıdır; yazılı əkizlər sahib təsdiqi ilə |
| **Köhnə kodla çəkilmiş səhnələr** (RoomArt, TableArt, ShelfArt; `drawn:` 13 yer) | U5/U6 fazasında şəkillə əvəz; şəkil gəlməyibsə tapşırıq köhnə ekranda qalır (`SCREENS_WAITING`) |
| 241 “kodla” vizual sətri | AGENTS 24 ilə yenidən təsnif; gizlədilmir |
| Şəkil gecikməsi bütün fazanı saxlayır | tapşırıq səviyyəsində `SCREENS_WAITING` — şəkil gözləyən tapşırıq qalır, qalanı keçir |
| Bulud səs tanıması / proxy yoxdur | danışıq hələ yoxlanmır (kataloq §10 şərti); S1/S2/S3 yazılı yolla tamamlanır |
| `REMOTE_AUDIO_BASE` / şəkil commit-i | merge yalnız merge commit (AGENTS 16); `check-remote-audio`, `check-remote-images` |
| Saylar təxminidir | sessiya sayları təxmin; səs sayı aşağı hədd; şəkil sayı təsnifatdan sonra dəqiqləşir |

---

## 6. Sahibdən nə lazımdır (faza üzrə)

| Faza | Şəkillər | Qərarlar |
|---|---|---|
| 0 | N1–N7 (yuxarıda); N2 son Tessa pozası; şərti N8–N10 | §6 MUVEQQETI 3 qərar; C1–C6 ölçü razılığı; **köçürməyə təsdiq** |
| 1 | — (mövcud) | 5 rejimin maketləri; telefon yoxlaması + go/no-go |
| 2 | — | 18 rejimin maketləri (paketlə) |
| 3 U1 | U1 səhnə ehtiyacı təsnifatdan sonra | U1 yeni səs ölçüsü |
| 4 U2 | qeydiyyat masası fonu, kart/pasport, otaq telefonu (adlar təsnifatdan sonra: `assets/art/...`) | 9 U2 sayma səsi (tətbiqə) |
| 5 U3 | klub xəritəsi, şəhər açıqcaları, bayraq nişanları | — |
| 6 U4 | 15 W1 foto `photo_<id>[_review].png` 1280×720 + albom şəkilləri | foto yükü: tətbiqə, yoxsa yüklənən |
| 7 U5 | otaq, rəf, masa səhnələri (RoomArt/ShelfArt/TableArt əvəzi), əşya kartları | — |
| 8 U6 | süfrə, bazar piştaxtası | — |
| 9 | — | imtahan qaydaları (kataloq §9) təsdiqi |
| 10 | — | köhnə kart kodunun silinməsi |

Bütün şəkillər ortaq kitabxanada (`assets/art/` və `images-remote/shared/`), dilsiz, EN/DE/RU üçün eyni (§7 MUVEQQETI).

---

## 7. Paralel iş axınları

| Axın | Nə | Asılılıq |
|---|---|---|
| A — Kod | Faza 2 rejim paketləri | Faza 1 qəbulu |
| B — Məzmun | bölmə override-ları + review/pool | rejimin kodu hazır |
| C — Şəkil | təsnifat → prompt → sahib → kəsik/ixrac → yerləşdirmə | yalnız sahib |
| D — Səs | manifest → yoxlama → yazma, faza sonunda | B |
| E — DE/RU sığma | müstəqil | — |

Məsələn: A 2b-ni yazanda B U1-in 2a tapşırıqlarını yazır, C U2–U3 şəkil siyahısını hazırlayır.

---

## 8. Cəmi (təxmin)

| Faza | Sessiya |
|---|---|
| 0 | 3–6 |
| 1 | 4–7 |
| 2 | 8–16 |
| 3–8 | 32–48 |
| 9 | 3–5 |
| 10 | 1–2 |
| **Cəm** | **≈51–84 sessiya** |

Qeyri-müəyyənlik böyükdür: şəkillərin gəlmə vaxtı, sahibin telefon yoxlamaları və maket müzakirələri kritik yoldadır; kod ilə məzmun paralel getsə yuxarı hədd azalır. Bu saylar ölçülməyib, S2 təcrübəsinə əsaslanan təxmindir.

Sessiya təxmini pilotdan (Faza 1) sonra faktiki iş müddətinə görə yenidən hesablanacaq (sahib, 18 Dek).
