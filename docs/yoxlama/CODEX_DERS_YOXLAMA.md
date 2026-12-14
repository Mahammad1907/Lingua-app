# Codex üçün — dərslərin keyfiyyət yoxlaması (Bölmə 1–6)

Budaq: `git fetch origin claude/gifted-thompson-fr83ar && git checkout -b codex/ders-yoxlama origin/claude/gifted-thompson-fr83ar`

**Dərs fayllarını dəyişmə.** Yalnız hesabat yaz: `docs/yoxlama/HESABAT_bolmeN.md`. Hesabatı öz budağına commit və push et. Cavabı azərbaycanca yaz.

## Əvvəlcə oxu
- `AGENTS.md` — qaydalar.
- `docs/BIRTALK.md` — layihə.
- `docs/MENTIQ_YOXLAMASI.md` — situasiya ilə ekran uyğunluğu.

## Necə yoxlanır
- **Bölmələri sıra ilə yoxla:** `src/data/unit1/` … `src/data/unit6/`.
- **Hər bölmədə dərsləri bir-bir yoxla:**
  - `lessonN.ts`;
  - `pools.ts` (təkrar hovuzu);
  - `exam.ts`.
- **Hər tapşırıqda baxılanlar:** `prompt`, `options`, `answer`, `rule.answers`, `hint`, `why`, `variants` (səhv cavab izahları) və `review` (təkrar versiyası).
- **Personajlar:**
  - `{G}` — İlora, qız;
  - `{B}` — Lamir, oğlan;
  - `{F}` — Tessa, ABŞ-dan.
- Bir bölmə bitəndə hesabatı push et, sonra növbəti bölməyə keç.

## Nəyi yoxla
1. **Tək düz cavab:** səhv variantlardan biri situasiyada düz ola bilərmi? Ən vacib yoxlama budur.
2. **İngiliscə:** ingiliscə təbiidir və A1 üçün uyğundur. Səhv variant qəsdən səhvdir, bu normaldır.
3. **İzahlar:** `why`, `short` və `explain` düzdür və öz tapşırığına aiddir.
4. **Azərbaycanca:** mətn təbiidir, şəkilçilər düzdür.
5. **Məntiq:**
   - Kim kimə danışır, aydındır.
   - He/she düzdür.
   - Situasiya ekrana uyğundur: üz-üzə danışırsa, danışır; mesajdırsa, yazır.
6. **Hint:** cavabı birbaşa vermir.
7. **`rule.answers`:** təbii və düz cavab siyahıda yoxdursa, de.
8. **Qaydalar:**
   - Bakıdan başqa Azərbaycan şəhəri yoxdur.
   - Tessa səhv ingiliscə danışmır.
   - Bili yalnız müəllimdir.
   - Öyrənən üçün "…" placeholder yoxdur.

## Hesabatın forması

| Tapşırıq id | Ciddilik | Nə səhvdir | Təklif (dəqiq yeni mətn) |
|---|---|---|---|

- **Ciddilik:**
  - 🔴 — səhv;
  - 🟠 — çaşdırır və ya qeyri-təbiidir;
  - 🟡 — üslub məsələsi.
- **Qaydalar:**
  - Problem yoxdursa, tapşırığı yazma.
  - Əmin deyilsənsə, "əmin deyiləm" yaz.
  - Uydurma.
- Hər dərsin sonunda 1 sətirlik qiymət yaz (1–10).
