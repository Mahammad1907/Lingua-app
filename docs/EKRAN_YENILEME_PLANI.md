# Ekran yeniləmə planı — Duolingo-ya oxşar ekranlardan çıxış

**Qərar (istifadəçi, 18 Dek 2026):** mərhələli plan; sonda Duolingo-ya oxşar ekran qalmır (10% də yox). Köhnə formatda yalnız
**yeni söz ekranı** (word, teach) qalır. Intro (dərsin girişi) və explain (Müəllim izahı) tapşırıq deyil — hələlik saxlanır
(istifadəçi istəsə, onlar da yeni formata keçir).

Toxunulmur: xal, XP, bonuslar, Bacarıq halqasının əmsalları, təkrar intervalları, mövcud irəliləmə sistemi. Yeni ekran
köhnənin bacarıq qeydini (danışıq / yazı / dinləmə) eyni cür verir.

## Ölçü

`node scripts/report-old-screens.cjs` — bölmələr üzrə köhnə formatlı tapşırıqların payı (yalnız hesabat; check-all-a daxil deyil).

| Tarix | Köhnə | Qeyd |
|---|---|---|
| 18 Dek 2026 | 639 / 640 (100%) | Yeni: yalnız Situasiya pilotu (u6d4_c08). İmtahanlar ayrıca sayılacaq. |

## Mərhələlər

**0. Hədəf və ölçü** — bu sənəd + hesabat skripti. ✔

**1. Üç pilot** (hər dərsdə 1 yeni mexanika). Hər biri: maket → istifadəçi və ChatGPT təsdiqi → bir dərsdə tətbiq → avtomatik
yoxlamalar + bir yoxlayıcı agent → telefonda yoxlama.

| Pilot | Mexanika | Bacarıq | Dərs | Əvəz etdiyi | Vəziyyət |
|---|---|---|---|---|---|
| — | Situasiya cavabı | danışıq | B6 D4 | u6d4_c08 | tətbiq olunub (bf376cc), səslər hazır, telefonda yoxlanmayıb |
| G1 | Söhbəti sən başlat | danışıq + dinləmə | B6 D2 | u6d2_c07 (Söhbəti tamamla) | maket: `previews/ekranlar/claude-sohbeti-sen-baslat-maket.html` |
| C2 | Səhvi tap | yazı | B6 D6 | u6d6_c06 (Söhbəti tamamla) | gözləyir |
| G3 | Son qərarı yadda saxla | dinləmə | B6 D5 | u6d5_c08 (Söhbəti tamamla) | gözləyir |

Seçim: 6 ideyanın 10 meyarlı müqayisəsi (ChatGPT: G1–G3, Claude: C1–C3), 18 Dek 2026. G2 (Mənim sifarişim) sonra — yemək
şəkilləri sistemi hazır olanda.

**Yekun ekran kataloqu (18 Dek 2026):** `docs/YENI_EKRANLAR_KATALOQU.md` — 7 ekran (S1, S2, S3, L1, R1, W1, W2), 640 tapşırığın tam xəritəsi, bacarıq balansı, Bölmə 1 override cədvəli, açıq suallar. Təsdiq gözləyir (istifadəçi + ChatGPT). Aşağıdakı cədvəl ilkin variantdır.

**2. Hər köhnə növə əvəz**

| Köhnə | Yeni |
|---|---|
| Dinlə və anla (choice) | Dinlə və et (G3 tipi) |
| Söhbəti tamamla (choice) | Situasiya cavabı / Söhbəti sən başlat |
| Düz cümləni seç (choice) | Səhvi tap |
| Söhbət (match) | Mini dialoq (danışıq) |
| Söhbəti sırala (match / drag) | Mini dialoq və ya Son qərar |
| Mesaj yaz (söz bankı, write) | Real mesaj cavabı (sərbəst yazı, situasiya kimi qiymətləndirilir) |
| Dinlə və təkrarla / Səslə cavab (voice) | Situasiya formatı (partnyor, reaksiya, səbəb) |
| İki sahə / forma (two), profil | Real forma və ya mesaj (sonra müzakirə) |

Bu cədvəldə həlli olmayan hal çıxsa — yenidən ChatGPT ilə müqayisə.

**3. Yayılma** — pilotlar uğurlu olsa bölmə-bölmə: əvvəl B6, sonra B1 → B5, imtahanlar da. Hər bölmə ayrıca commit və
yoxlama. Bir dərsdə eyni vaxtda ən çox 2 yeni mexanika (11–12 tapşırıqdan) — öyrənən yüklənməsin.

## Şərtlər

- Hər yeni ingilis cümləsinə səs yazısı lazımdır — TTS açarı BilTalk mühitindədir.
- Öyrədilməmiş söz yoxdur; 360×640-da sürüşmə yoxdur; üz-üzə danışıq, mesaj yazı.
- Təxmini həcm: ~640 dərs tapşırığı + imtahanlar; mexanikalar hazır olandan sonra gündə 2–3 dərs.
