# Sahibin qərarları — 18 Dek 2026 (Codex `a51b548e`-ni də nəzərdən keçirib)

Yeni söhbət bu fayldan və `mentiq5/DAVAM_ET.md`-dən başlayır. “Əlavə ümumi təsdiq gözləmədən işə davam et.”

## 1. S2 şəkilləri
- Tessanın masa pozası düzgün barmaqlarla, əllər təbii vəziyyətdə yenidən çəkilsin. Sahib ChatGPT-də hazırlayır; prompt `vizual/v3/SEKIL_ANATOMIYA_AUDITI.md` §2-dədir, referanslar aşağıda §Promptlar-da.
- Qəhvə dəsti, süd qabı, şəkər qabı, çaydan və lazım olan digər əşyalar təsdiqlənib. Mövcud yüksək keyfiyyətli materiallardan istifadə edilsin (`chatgpt/props_coffee.webp`-dən kəsiklər, `teapot`).
- Şəkilləri gözləyərkən başqa işlər davam etsin.

## 2. S2 mikrofon və səhnə
- Masa səhnəsi qalır. Danışanda personaja yüngül yaxınlaşma ola bilər, amma masa və əşyalar tam itməsin.
- Üç ekran bir-birindən vizual fərqlənsin: S1 üz-üzə danışıqdır, S2 interaktiv həyat səhnəsidir, S3 təbii dialoqdur.
- Düz sualdan sonra kompakt yaşıl zolaq çıxır; tam nəticə paneli səhnəni bölmür.
- Yumşaq animasiyalar: qəhvəyə süd tökülür, fincan verilir, personaj baxır və təşəkkür edir.
- Düz cavab qabaqcadan vizual olaraq bilinməsin.

## 3. S2 səsləri
4 yeni diktor səsi təsdiqlənib: “Do you like milk?”, “Do you like sugar?”, “Do you like tea?”, “Do you like sugar? — Yes, I do.” Səs kimliyi və həcm qaydaları qorunur.

## 4. S2 təkrarı və ipucu
- İlora, çay, şəkər ssenarisi təsdiqlənib. İloranın şəkər sevməməsi kanondur.
- İpucu: “Belə sualı hansı köməkçi sözlə başlayırıq?” A1 üçün mürəkkəbdirsə, daha sadə Azərbaycan dilində alternativ seçilsin. İpucu hazır ingiliscə cavabı verməsin.
- Gələcək S2 tapşırıqlarında düz hərəkət hər dəfə “heç nə əlavə etməmək” olmasın. Müsbət və mənfi cavablar kanona uyğun paylansın.

## 5. S2 texniki yoxlama (`askAct.ts`, hər biri ayrıca test)
- İlk qiymətli səhv sualın nəticəsi itmir.
- Yoxlanmamış səs qiymətli səhv sayılmır.
- Səhv sual texniki xəta ilə qarışdırılmır.
- Tessa danışarkən səs xətası olsa, istifadəçi cavabı eşitmədən hərəkətə məcbur edilmir. Yenidən dinləmə və uyğun texniki alternativ var.
- Hərəkət səhvi yalnız yerli məşqdir.
- Düz sualın nəticəsi ikinci dəfə yazılmır.
- Məcburi S2 yazılı yolla da tamamlanır.
- U6 D2 dərsinin tamamlanması və XP avtomatik sınaqla yoxlanılır.

## 6. Alman və rus dilləri
- Mətn kəsilmələrinin düzəlişi təsdiqlənib; S2 ilə paralel, müstəqil aparılsın.
- Yoxlanacaqlar: uzun alman sözləri, kiril əlifbası, uzun adlar, düymələr, çiplər, kömək mətnləri.
- Sığdırma konkret cümlələrə bağlanmasın. Oxunaqlılıq və toxunma sahələri qorunsun.

## 7. Bölmə 5–6 şəkilləri
- ~185 KB-lıq plan təsdiqlənib.
- Şəkillər bölmə açılanda yüklənsin və keşdə saxlansın.
- İnternet olmasa tapşırıq həllolunmaz qalmasın; şəkil yüklənməməsi öyrənənin səhvi sayılmasın.
- Yeni paket əlavə edilmir.

## 8. Budaq və sənədlər
- İş `claude/gifted-thompson-fr83ar`-da davam edir. Budaq dəyişmir, yeni budaq açılmır; sistem icazə verməsə, konkret maneə bildirilir. AGENTS.md və BIRTALK.md-də budaq yeniləndi (18 Dek).
- `docs/BIRTALK.md`-nin adı hələlik dəyişmir; ad dəyişikliyi sonrakı sənəd təmizliyinə qalır.

## 9. S3 və digər
- Su stəkanının düzəlişi qəbul edilib.
- S3-də əhval göstəricisi düz cavabı diktə etməsin: öyrənən öz halını sərbəst desin. Emojinin cavabla ziddiyyət yaradıb-yaratmadığı yoxlansın.

## 10. Məntiq auditi
- 5-ci yoxlama tamamlansın, real problemlər düzəlsin (`mentiq5/DAVAM_ET.md`).
- Yeni ciddi səbəb yoxdursa, 6-cı və 7-ci geniş audit başlanmasın. Təkrar yoxlamalar yalnız dəyişən hissələrə yönəlsin.
- Qoruyucular və məcburi yekun yoxlamalar qüvvədə qalır.

## 11. İşin təşkili
- S2-nin şəkillərdən asılı olmayan hissələri indidən qurulsun: komponentlər, mərhələ keçidləri, mikrofon və yazılı cavab, səs idarəsi, animasiya mexanizmi, nəticə paneli, avtomatik testlər.
- Son şəkillər gələnə qədər mövcud materiallarla daxili sınaq aparılsın. Müvəqqəti vizuallar istifadəçiyə açıq versiyada aktivləşdirilməsin.
- DE/RU düzəlişləri, şəkil hazırlığı və müstəqil testlər paralel getsin.
- S2 bitəndə bütün 6 ekranın son görünüşü, əsas vəziyyətləri və animasiyaları birlikdə təqdim edilsin.
- Sonra 640 tapşırığın V2-yə köçürülməsi üçün mərhələli plan hazırlansın. Köçürmə ayrıca təsdiqdən sonra başlayır.

## Promptlar (sahibə 18 Dek verildi)
- **Tessa masa pozası:** prompt `vizual/v3/SEKIL_ANATOMIYA_AUDITI.md` §2-dədir. Referanslar:
  1. `docs/ekran-v2/vizual/chatgpt/sehne/p2_tessa_table.png`
  2. `docs/ekran-v2/vizual/chatgpt/sehne/p2_ilora_table.png`
  3. `docs/ekran-v2/vizual/chatgpt/hd2/09-Tessa-neutral.png`
- **Əşyalar:** yeni şəkil lazım deyil; mövcud `chatgpt/props_coffee.webp` vərəqindən kəsilir.
