# Faza 2 pilotları — yekun ekranlar (19 Dek 2026, commit 98a4a2b9)

Hamısı **bağlıdır** (`SCREENS_WAITING`); bu şəkillər üçün ayrıca brauzer quruluşu işlədilib: gözləmə siyahısı boşdur, Bölmə 2 və 3 açıqdır.
`pilotlar_<ölçü>_<0-2>.webp`: 17 pilot, hər biri əsas (M) və təkrar (R) variantda, 390×844 və 360×640 ölçülərində. 68 ekranın heç birində sürüşmə yoxdur.
S2.qeyd (`u2d4_c12`) saxlanılıb: öyrənən köhnə kartı görür, ona görə burada yoxdur.

## Sığma yoxlaması: eyni export üzrə tam və seçmə rejim (`scripts/audit-fit.cjs`)
| Rejim | Nə yoxlanıb | Nəticə | Vaxt |
|---|---|---|---|
| Tam | hər ölçüdə 1447 ekran (öyrənənin gördüyü) + 252 gözləyən pilot ekranı, 5 ölçü | 0 problem | 1403 s (~23 dəq) |
| Seçmə `--only` (53 Faza 2/3 tapşırığı + d4_c08, u6d4_c08) | 14 dərs, hər ölçüdə 292 + 292 gözləyən ekran, 5 ölçü | 0 problem | 221 s |

İki rejim eyni dərslərdə eyni nəticəni verdi. Seçmə rejim d4_c08-in əvvəlki sığma səhvini tutmuşdu: 360×640-da 51% və 57% (C paketinin düzəlişindən əvvəl). Brauzerdə şrift yolu əl ilə düzəldilib (`docs/YOXLAMA_VE_ISLER.md`, “Açıq işlər”).
