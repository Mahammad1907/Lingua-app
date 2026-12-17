# Vizual iş jurnalı (söhbət sıxlaşanda iş itməsin)

Qısa: nə edildi, harada, nə qaldı. Yeni sətir yuxarıya yazılır. Hər yazı tarixli və commit-lidir.

## 17 Dek 2026
- **Sürüşmə mərhələ 2 (sahib: izah A variantı, qalan ekranlar, foto, kəsik mətn):**
  - izah / Yeni söz / Öyrən sığmayanda hissələrə bölünür (`splitExplain`, `PartPill`, “Davam et”);
  - söhbət, mesaj, profil, sırala, boşluq ekranlarının sıx forması; foto oxunaqlı həddə qədər (`PIC_READABLE` 120);
  - kəsik mətn yoxlaması (`audit.tsx` `cutTexts`) + ölçü ilə düzülüş: `FormPairs`, `Segments`, səs kartı uzunluğu, “Nümunə”, “Kim nə dedi?” yeri;
  - Opus yoxlayıcı 2 tapıntı (PickedChips kəsilməsi, boş 2-ci hissə) — düzəldi;
  - səs kartında “Tessa · 0:07” ilk cəhdi 38 ekranı uzatdı → geri alındı, ölçü ilə yenidən quruldu;
  - nəticə və rəqəmlər: `audit/SURUSME_360x640.md` §7.
- **L1 çay hərəkəti hazırdır** (`L1Boards.tsx` `GiveItem`):
  - 300 ms, qövslə; `useReducedMotion`-a əməl edir.
  - Yalnız sahib dəyişəndə hərəkət edir.
- **“Əvvəlcə səsi dinlə.” sıçrayışı düzəldi:** yazının yeri yalnız “Kimə?” ekranında əvvəldən saxlanır.
- **Yolda tapıldı:** 360×640-da 128 dinləmə tapşırığının 75-i sürüşür. Bu, köhnə problemdir; `audit/SURUSME_360x640.md`.
- **Vaxt:** dev serverdə hər səhifə ~11 s açılırdı, sınaq 40 dəqiqə uzandı. `expo export` + kiçik statik server ilə səhifə 1,7 s açılır, 128 tapşırıq 50 s-də yoxlanır. Növbəti dəfə birbaşa bu üsul.
- **L1 HD masa pozaları qoşuldu.**
  - Sahibin qeydi düz idi: Paket 2-də əllər görünür; yalnız tessa-da barmaqlar kəsilib.
  - Kod və skript: `scripts/build-table-art.py` → `tableArt.ts`.
  - “Thanks!” = ağız qatı. Ölçülüb: danışan üzün bazası masa pozasının yuxarı kvadratıdır, fərq ~3/255; P1 bun/cafeman başı masa pozası ilə eynidir.
  - Kiçik ekranda əllər masanın arxasındadır; əşya əllərə görə ölçülür; yoxlamadan sonra adamlar böyümür.
  - Həcm: xalis +88 KB.
  - Brauzer: 5 ölçü, 0 sürüşmə. check-all: 61 keçdi, 0 səhv, 0 paket yoxdur.
  - Masa şəkli sahibdən gözlənilir (prompt söhbətdə verildi). Gəlməsə, SVG masa qalır.
- **Sahib Paket 1, 3, 2-ni yüklədi** (commit 23bd1b96, 3996f310) — `chatgpt/sehne/`. Claude qəbul yoxlaması: hamısı 1024×1536; personajlar şəffaf; bir personajın pozalarında başın yuxarısı ±2 px; masa pozalarında baş neytral pozadakı yerdədir; üz, saç, geyim, rəng 13-Helpers və hd2 istinadları ilə eynidir; fonlarda insan və yazı yoxdur, şəhər yalnız Bakı. WebP: P1 540 KB, P2 272 KB, P3 830 KB. **Qəbul.**
- **Birinci mərhələ (audit və plan) bitdi** — `audit/VIZUAL_AUDIT_VE_PLAN.md`, `audit/VIZUAL_XERITE_640.csv`, `audit/POOL_REVIEW_VIZUAL.csv`, `audit/DERS_KONSEPSIYALARI.md`, `audit/MONOTONLUQ_VIZUAL.md`, maketlər `audit/sekil/` (commit 49709a30).
- **8 sual Codex-ə verildi, sahib qərarları** — `docs/previews/ekranlar/CHATGPT_SUALLAR_VIZUAL.md`; qərarlar `docs/YOXLAMA_VE_ISLER.md` §3 “✅ 17 Dek — Vizual audit”.
- **ChatGPT şəkil tapşırığı yeniləndi** — `docs/previews/ekranlar/CHATGPT_SEHNELER.md`: vahid personaj istinadı (CHARACTER BIBLE), hər şəkil üçün cədvəl, sıra 1 → 3 → 2, Paket 5 əşyalar (commit 8d5e7c1e). Sahib şəkilləri hazırlayır; gələnlər `docs/ekran-v2/vizual/chatgpt/sehne/`.
- **L1 B (kod)** — `screens/L1Boards.tsx` (TableFront, tableAt, əşya masada, solğun nəlbəki), `fit.ts` (PX_TARGET), `designLessonTypes.ts` (SCENE_GROW), `theme.ts` (tableShade, contact, plateGone). Brauzerdə 5 ölçü, 0 sürüşmə. Telefon testi sahibdədir.
- **Paralel hesabatlar (agentlər, Claude yoxladı)** — `audit/T2_SITUASIYA_CAVAB.md` (32 + 10 şübhəli), `audit/TESSA_17_EVEZ.md` (17), `S1_HAZIRLIQ.md`.
- **Gözləyir:** sahibin 4 qərarı (`YOXLAMA_VE_ISLER.md` §3 “17 Dek (2)”), ChatGPT şəkilləri.

- **Sürüşmə 360×640 (17 Dek, sahib: iş sırası dəyişdi — əvvəl sürüşmə, sonra S1):**
  - kök səbəb: başlıq + alt panel + boşluqlar heç vaxt kiçilmirdi;
  - düzəliş: ortaq “sıx” addım (`SnugFit`);
  - dinləmə 75 → 0; bütün tətbiq 360×640 734 → 61;
  - qoruyucu: `scripts/audit-fit.cjs` + GitHub “Ekran sığması”;
  - hesabat `audit/SURUSME_360x640.md`;
  - gözləyir: “Müəllim izahı” qərarı (§3 “17 Dek (3)”), qalan 33 ekranın öz sıx forması.

- **S1 → S3 → S2 (17 Dek, sahibin tam icra tapşırığı):**
  - S1 “Danış”: d4_c10 (`9adbe608`), u6d4_c08 (`faf6063b`);
  - S3 “Mini dialoq” d4_c12 (`7494b9e6` + yoxlayıcı düzəlişləri): səhnə, növbə paneli, bir nəticə (T10), məşq təkrarı; 5 ölçüdə sürüşmə 0;
  - Opus yoxlayıcı 2 əsas səhv tapdı (məşq təkrarında “İndi danışa bilmirəm” səhvi silirdi; “Davam et” 2-ci növbəni keçirirdi) — düzəldi, test əlavə olundu;
  - yoxlayıcının 2-ci baxışı daha 2 səhv tapdı: bağlanış sətri çalarkən köhnə balonun ▶-i söhbəti dondururdu; qızın ağzı diktorun nümunəsində və öyrənənin öz səsində də tərpənirdi. Hər ikisi düzəldi;
  - GitHub-un ölçü yoxlaması (360×640) `faf6063b`-dən bəri qırmızı idi: u6d4_c08-in 2-ci variantında (ofis) kafe səhnəsi çıxırdı və şəkil 57%-ə qədər kiçilirdi. Səbəb: S1 variantı yanlış bayraqdan seçirdi (`reviewing` əvəzinə `swapped`; Bacarıq yoxlamasında `skillCheck.items` versiyası). Düzəldi: ofisdə şəkil yoxdur, 360×640-da 1447 ekranda 0 problem;
  - S2 u6d2_c07 **dayandı**: Tessanın masa pozasında barmaqlar kəsikdir (yeni ChatGPT şəkli lazımdır), şəkil planı sahibin təsdiqini gözləyir; qəhvə dəsti ölçüldü (50.5 KB, `SEKIL_EHTIYACLARI.md`).

## Vaxt (bu mərhələdə nə çox vaxt apardı)
- Bütün tətbiqin auditi (1447 ekran) bir ölçüdə 4 paralel səhifə ilə ~4 dəq çəkir (`audit-fit.cjs`). Köhnə üsul (bir səhifə) ~15 dəq idi.
- Expo veb serveri hər kod dəyişikliyindən sonra ~55 s yenidən açılır (fayl izləmə yoxdur). Təklif: ekran görüntüləri bir dəfədə, bütün düzəlişlərdən sonra.
- Ekran görüntüsü skriptində Yoxla düyməsini veb dev-xəbərdarlığı örtür: klaviatura ilə basılır (skript hazırdır).
- Agentlər paralel işlədi (3 agent ~3–5 dəq), əsas iş dayanmadı.
