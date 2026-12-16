# BilTalk V2 ekranları — 3 dizayn sualı (ChatGPT üçün)

Bu mətni ChatGPT-yə yapışdır. Lazım olsa `teqdimat/00_alti_ekran.png` və `teqdimat/06_R1_butun_kadrlar.png` şəkillərini də əlavə et.

---

Salam. Mən BilTalk adlı ingilis dili öyrədən mobil tətbiq hazırlayıram (Expo / React Native, hədəf auditoriya: azərbaycanca danışan böyüklər, A1 səviyyə). 6 yeni ekran növünün maketləri hazırdır və tətbiqin kodu ilə tutuşdurulub. Pilot kodlaşdırılmazdan əvvəl 3 qərar verməliyəm. Sabit qaydalarımız:

- Dərs ekranları sürüşmür (scroll yoxdur); yer çatmayanda əvvəl şəkil kiçilir.
- Ortaq element bir ekranda dəyişsə, bütün ekranlarda dəyişir.
- Dinləmə ikonu hər yerdə eynidir: bənövşəyi dairədə ▶.
- Tətbiqin ölçüsü artmamalıdır; telefon ekranı ~360×640 pt-dən başlayır.

Hər sual üçün seçimləri müqayisə et, istifadəçi təcrübəsi baxımından ən yaxşısını tövsiyə et və səbəbini qısa yaz.

## Sual 1. Düz cavabdan sonra "TƏLƏFFÜZÜ DİNLƏ" kartı çox yer tutur

Öyrənən tapşırığı düz edəndə aşağıdan nəticə paneli çıxır: yaşıl nişan, başlıq ("Əla!"), qısa izah, sonra yaşıl "TƏLƏFFÜZÜ DİNLƏ" kartı — tapşırıqdakı hər ingiliscə cümlə üçün ayrıca ağ düymə (▶ + cümlə), altında "Davam et" düyməsi. R1 ekranında (öyrənən üç qeydi üç qonağa verir) 3 cümlə var, kart ~190 pt olur və panel ekranın ~2/3-ni tutur; arxadakı səhnəyə (personajlar) yer qalmır. Tətbiqin indiki kodunda da eyni problem var.

- A. Cümlələr yan-yana kiçik düymələr olsun (sətrə sığmayanda alt sətrə keçir) — kart təxminən yarıya enir; bütün ekranlarda belə olur.
- B. Yalnız birinci cümlə görünsün, yanında "Hamısı" düyməsi bütün cümlələri ardıcıl oxusun.
- C. Kart dəyişməsin, panelin orta hissəsi sürüşsün.

## Sual 2. Tapşırığın başlığı və situasiyası

İndiki tətbiqdə yuxarıda böyük başlıq (32 pt, məsələn "Səslə cavab"), altında ağ kart içində situasiya ("İlora səndən soruşur. Cavab ver, sonra sualı ona qaytar.") var. Yeni maketlərdə kart yoxdur: iki sətir sadə mətn (birinci sətir — vəziyyət, ikinci qalın sətir — nə etməli), üstündə kiçik etiket ("DƏRS 4 · DANIŞIQ"). Bu, şəkilə ~60–80 pt əlavə yer verir.

- A. Sadə mətn (yeni maketlər kimi), bütün dərs ekranlarında.
- B. Böyük başlıq + ağ kart qalsın (indiki tətbiq kimi).

## Sual 3. Səsli mesaj ekranında personajın üzü ▶ düyməsi olsun?

W1 ekranı mesajlaşma kimidir: qonşu səsli mesaj göndərir, öyrənən dinləyib yazılı cavab verir. Maketdə səsli mesaj balonunda personajın dairəvi üzü özü dinləmə düyməsidir (üzə toxunanda səs oxunur, küncündə kiçik ▶ nişanı). Qalan bütün ekranlarda dinləmə ayrıca bənövşəyi ▶ düyməsidir.

- A. Adi ▶ düyməsi (üz yalnız şəkildir) — qayda pozulmur, hər yerdə eyni.
- B. Üz düymədir (WhatsApp-a bənzər, daha "canlı"), amma ▶ qaydasından istisna olur və kiçik nişan 44 pt toxunma ölçüsündən kiçikdir.

Cavabı belə ver: Sual 1 — seçim + səbəb; Sual 2 — seçim + səbəb; Sual 3 — seçim + səbəb; sonda varsa əlavə təklif.

---

**Claude-un tövsiyəsi (müqayisə üçün):** 1 → A, 2 → A, 3 → A.
