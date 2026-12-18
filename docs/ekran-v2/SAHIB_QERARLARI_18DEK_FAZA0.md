# Sahibin qərarları — Faza 0 (18 Dek 2026, “Başla”)

Daimi qayda kimi: `AGENTS.md` qayda 25, `docs/BIRTALK.md` §5.8. Aşağıda sahibin mətni (qısaldılmadan, mənaca).

## 1. Qəti qərarlar
- Yeni funksiya və yeddinci ekran növü əlavə olunmur.
- Mövcud 6 ekran maksimum keyfiyyətlə tamamlanır.
- Kodla çəkilmiş müvəqqəti personaj, mebel, əşya və dekorasiya qəbul edilmir.
- İnterfeys düymələri, təmas kölgələri və animasiyalar kodla qala bilər.
- 640 tapşırığın kütləvi köçürülməsinə hələ başlanmır.

## 2. Şəkil qərarları
- N1–N7 təsdiqdir.
- N8 telefon çərçivəsi ayrıca şəffaf şəkil olur; içindəki mesajlar dinamik interfeys olaraq qalır.
- N10 şəkər kubu ayrıca şəkil olur; hərəkəti animasiya ilə.
- N9 yeni çay fincanı hələlik lazım deyil.
- S2 fonları `bg_cafe_counter` və `bg_course_lounge` təsdiqdir.
- W1 şəkilləri U1–U4 üçün tətbiqin içində, U5–U6 üçün yüklənən sistemdə; əlavə həcm əvvəlcədən ölçülür.
- İstifadə olunmayan “Do you like sugar? — Yes, I do.” səsi yaradılmır.
- 9 şəklin (N1–N8, N10) promptları, istinadları və fayl adları prioritet sırası ilə; əvvəl S2-ni tamamlayanlar → `docs/ekran-v2/vizual/SEKIL_SORGUSU_FAZA0.md`.

## 3. S2 vizual düzəlişləri
- Düzgün sualdan sonra yaşıl təsdiq əvvəlki tapşırıq mətninin yerində göstərilir (səhnənin üstündə yox).
- Səs idarəetməsi kompakt; personajların üzünü, saçını, əllərini örtmür.
- Tessa masa arxasında təbii oturur, əlləri masa səthinə düzgün toxunur.
- Kamera məsafəsi və bədən nisbətləri təbii.
- Əşyalar masada həqiqətən dayanmış kimi görünür.
- Səhnə boş sahədən daha yaxşı istifadə edir.
- Süd qəhvəni açır; şəkər çayın rəngini dəyişmir.
- Səhv hazırlama və təkrar cəhd əvvəlki qiymətləndirmə qaydalarını pozmur.

## 4. Bütün ekranlar üçün vizual standart
- Anatomiya, oturuş, əllər, barmaqlar, əşyalarla təmas yoxlanır.
- Kamera bucağından ayaqlar görünürsə, təbii görünür.
- Havada qalan, düz kəsilmiş, səthə batmış əşya və bədən hissəsi olmur.
- Boz siluet, foto yer tutucusu və aşağı keyfiyyətli personaj yekun versiyada qalmır.
- Mövcud HD materiallardan maksimum istifadə olunur.
- Hər dərsin öz vizual xarakteri: məkan, kamera bucağı, işıq, personaj düzülüşü, əşyalar. Hər dərs üçün yeni ekran mexanikası yaradılmır.
- Lazım olanda yeni şəkil istənir; hamısı ortaq vizual kitabxanada (EN/DE/RU və gələcək kurslar).

## 5. Yoxlama
- S2-nin real uzaqdan şəkil yükləməsi, keşi və internetsiz vəziyyəti yoxlanır (yerli şəkillərin işləməsi kifayət deyil).
- Şəkil yüklənmədikdə istifadəçi çıxılmaz vəziyyətə düşmür və xal itirmir.
- 6 ekranın mövcud əsas vəziyyətləri yoxlanır (yalnız başlanğıc görüntüsü yox).
- 5 ekran ölçüsü, səs kimliyi, XP və mövcud avtomatik yoxlamalar qorunur.
- Telefonda yoxlanılmayanlar ayrıca qeyd olunur.

## 6. Sürət və iş bölgüsü
Şəkilləri gözləyərkən asılı olmayan işlər paralel: mövcud HD şəkillərin hazırlanması, yerləşmə və boşluqlar, mövcud materiallar, köçürmə planının dəqiqləşdirilməsi, hədəfli avtomatik testlər. Eyni geniş audit səbəbsiz təkrarlanmır; dəyişiklikdə hədəfli, mərhələ sonunda tam yoxlama.

## 7. Köçürmə planı
`KOCURME_PLANI_640.md`-də pilotun sayı ilə sadalanan ID-lər tutuşdurulur: 7 aktiv, 1 gözləyən S2, 5 əlavə əsas tapşırıq. 51–84 sessiya təxmini pilotdan sonra faktiki iş müddətinə görə yenidən hesablanır. Hazırda yalnız Faza 0.
