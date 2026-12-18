# U5–U6 şəkil yükləmə və keş (18 Dek)

## Əvvəl (kodda nə vardı)
- Şəkil yükləmə/keş mexanizmi YOX idi. Bütün V2 şəkilləri tətbiqin içindədir (`require`, assets/screens/l1, r1; S2Act.tsx, tableArt.ts, R1Boards.tsx).
- Yalnız səs sistemi vardı: src/config/remoteAudio.ts, src/utils/remoteAudio.ts (prefetchUnitAudio), DesignLesson.tsx:362, scripts/check-remote-audio.cjs.
- U5–U6 şəkil faylları yoxdur. Kəsilmiş mənbələr var (təsdiqsiz): docs/ekran-v2/vizual/cut/ (coffee_black 16.4 KB, coffee_milk 15.7, milk_jug 14.6, cheese 16.3, bg_cafe_table 50.7, tessa_* 21–26) — images-remote-a KÖÇÜRMƏDİM.

## Qurduğum
- src/config/remoteImages.ts — REMOTE_IMAGES_BASE (raw GitHub, sabit commit; hələlik səs commit-i, şəkil yoxdur). Ortaq kitabxana: `images-remote/shared/<id>.webp`, dilə görə bölünmür (EN/DE/RU/gələcək).
- src/data/remoteImageFiles.ts — siyahı: id → {units, w, h, maxKB, ready}; REMOTE_IMAGE_UNITS yalnız `ready` olanları verir.
- src/utils/remoteImages.ts — Paths.cache/images/shared, “.part” → atomik ad, 4 paralel, 3 uğursuzluqdan sonra dayanır, bölmə başına bir işləyən yükləmə; `prefetchUnitImages(unit)`, `remoteImageUri(id)`, `useRemoteImage(id)` (yükləmə bitəndə yenidən çəkir), `discardRemoteImage`.
- src/components/design/RemoteImage.tsx — expo-image; şəkil yoxdursa/zədəlidirsə `fallback` (default heç nə), onError keşdəki faylı silir.
- DesignLesson.tsx — minimal hunk: 1 import (sətir 17) + sətir 363 effektində `void prefetchUnitImages(lesson.unit)` (audio ilə eyni hook nöqtəsi).
- scripts/check-remote-images.cjs (check-all avtomatik tapır): yalnız Bölmə 5+; büdcə ≤ 215 KB; ready ↔ fayl uyğunluğu (webp, ölçü); images-remote require olunmur; siyahıdakı şəkil assets/-də də olmur; kodda istifadə olunan id siyahıda olmalıdır; DesignLesson prefetch + RemoteImage fallback/onError; commit https, 40 simvol, tarixçədə və ready faylları saxlayır. Mənfi test: naməlum id və ready:false + fayl — hər ikisi düzgün qırıldı.
- images-remote/shared/README.md.

## İnternetsiz davranış
Şəkil telefonda yoxdursa URI undefined, RemoteImage fallback göstərir (şəkilsiz düzülüş, əvəzedici incəsənət YOX). Heç bir xəta öyrənənə çatmır, cavab şəklin varlığına görə qiymətləndirilmir. Növbəti dərs açılışı yenidən cəhd edir. Qayda: tapşırıq mətndən həll olunmalıdır; bunu S2 tərəfi (S2Act) RemoteImage-i istifadə edəndə təmin etməlidir.

## Qalan (gözlənilən fayllar, hamısı ready:false)
table_tessa 467x700 ≤45 KB; coffee_black 300x262 ≤20; coffee_milk 300x262 ≤20 (eyni qutu, opacity keçidi); milk_jug 300x287 ≤20; plate_cheese 320x300 ≤20; plate_empty 320x300 ≤14 (ehtiyat); bg_cafe_table 720x1080 ≤50. Cəmi büdcə 189 KB. Plandakı “2-ci fon” (S3) sahib seçimi gözləyir — siyahıda yoxdur. teapot/sugar_bowl cut-ları plana daxil deyil (S2 agenti qərar versin).
Şəkil hazır olanda: fayl → images-remote/shared, siyahıda ready:true, commit, commit-i REMOTE_IMAGES_BASE-də dəyiş. S2Act hələ RemoteImage istifadə etmir (S2 agentinin işi).

## Yoxlama
- check-remote-images: PASS (7 planda, 189 KB büdcə, hazır yoxdur).
- check-all (NODE_PATH ilə): 65 keçdi, 2 səhv, 0 paket yoxdur. Səhvlər mənim deyil: check-remote-audio (“Bölmə 2: 19 sətrin səsi yoxdur”, unit2 data dəyişir) və check-voice-identity (31 yeni səs xətası). Hər ikisi başqa agentlərin yarımçıq işindən.
- tsc: bu mühitdə node_modules yoxdur, tip yoxlaması işləmədi (yoxlanmadı). Cihazda sınaq edilməyib; yükləmə real internetlə yoxlanmayıb.
- package.json toxunulmadı; commit/stash etmədim.
