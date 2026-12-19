# images-remote/shared — tətbiqin içinə qoyulmayan şəkillər

Bölmə 5–6 şəkilləri (sahib, 18 Dek 2026: ~185 KB plan) və Bölmə 3–4-ün yalnız dekor fonları (sahib, 19 Dek 2026; toxunulan/cavab şəkilləri tətbiqdədir, limitlər `docs/ekran-v2/UZAQ_SEKILLER_BOLME_3_4.md`) tətbiqin içinə **qoyulmur**: dərs açılanda yüklənir və keşdə saxlanır
(`src/utils/remoteImages.ts`, ünvan `src/config/remoteImages.ts`, siyahı `src/data/remoteImageFiles.ts`).
Bütün kurs dilləri (ingilis, alman, rus, gələcək) eyni kitabxanadan istifadə edir — şəkildə mətn olmamalıdır.
Yeni şəkil: `<id>.webp` bura → siyahıda `ready: true` → commit → commit-i `REMOTE_IMAGES_BASE`-də yenilə (`check-remote-images`).
