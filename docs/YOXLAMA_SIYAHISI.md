# Yoxlama siyahısı — maket, ekran kodu, dərs məzmunu

8 dekabr 2026, istifadəçi: “elə olsun ki, səhvlər gözdən qaçmasın” (limitə qənaət qaydası ilə birlikdə — `docs/BIRTALK.md` §1.18).
Bu siyahı bu günə qədər tapılan **bütün səhv növlərindən** yığılıb. İşi təhvil verməzdən əvvəl **Claude özü** hər bəndi keçir; sonda **bir** agent eyni siyahı ilə yoxlayır; düzəlişdən sonra **eyni agent bütün işi** yenidən yoxlayır (yalnız dəyişən yeri yox). Yeni səhv növü tapılanda bu siyahıya əlavə olunur.

## A. Maket / ekran (hər vəziyyət ayrıca: boş · seçilib · düz · səhv · təkrar)
1. **Koddan:** hər element (ikon, rəng, ölçü, mətn, sıra) koddan götürülüb; koddan olmayan “təxmini” yazılıb. Kodun bu vəziyyətdə göstərmədiyi heç nə yoxdur, göstərdiyi heç nə əskik deyil (Kömək, “İndi … bilmirəm”, “Əvvəlcə səsi dinlə.”, nəticə paneli və onun hissələri, tutqun fon).
2. **Sığma — skriptlə ölçülür**, gözlə yox: 360×640, 375×667, 430×932; kodun hesabı ilə (status zolağı, CONTENT_PAD, FIT_SAFE, iş sahəsinin boşluğu). **Sürüşmə yoxdur.** Vəziyyətlər arasında heç nə sıçramır (seçəndə səhnə kiçilmir, panel açılanda ölçü dəyişmir).
3. **Kəsilmə və örtmə:** heç bir element kənardan kəsilmir; nömrə/nişan çəkilmiş əşyanı örtmür; hansı nömrənin hansı əşyaya aid olduğu birmənalıdır; nömrələr arası ≥52 px (mərkəzdən mərkəzə), toxunma sahəsi ≥44 px.
4. **Rəng rolları:** bənövşəyi = seçim, narıncı = irəli, yaşıl/qırmızı yalnız yoxlamadan sonra; səhnədəki əşyalar bu rənglərlə qarışmır; rəng heç vaxt tək işarə deyil; mətn kontrastı ≥4.5:1.
5. **Seçilən əşyanın rəngi dəyişmir** (üstünə örtük yoxdur — xüsusən cavab rəngin özü olanda).

## B. Tapşırığın məntiqi
6. **3 variant**; yanlışlar real öyrənən qarışıqlığından; iki düz cavab yoxdur.
7. **Cavab təxmin olunmur:** dinləmədən/oxumadan, məntiqlə (“hər ikisi ilə ortaq olan” variant), başlıqdan/vəziyyət sətrindən, dərsin “əsas cavabı” olduğuna görə tapılmır. Təkrar versiyada başqa hədəf.
8. **Vəziyyət ekrana uyğundur** (üz-üzə → danışıq/dinləmə, mesaj → yazı); ssenari özü-özünə zidd deyil (axtarılan əşya əldə görünmür və s.); danışan personaj hekayəyə uyğundur.
9. **Mətn:** öyrədilməmiş ingilis sözü heç yerdə yoxdur (nəticə panelindəki sətirlər də daxil); Azərbaycanca təbiidir; qısa izah seçilən variantın özünə aiddir.
9a. **Hekayə ardıcıllığı** (8 Dek, Bölmə 5 Dərs 1-də tapıldı): dərsi əvvəldən sona **bir hekayə kimi** oxu — öyrənən əvvəl gördüyü/adını dediyi şeyi sonra “bilmirəm” demir; əşya kimdədirsə, ondadır; qonaq ev sahibinin çantasını açmır; eyni əşya ardıcıl tapşırıqlarda təkrar soruşulmur. **Düzəlişdən sonra** dəyişən tapşırıq yenidən hekayədə oxunur.
9b. **Başqa düz cavab:** hər danışıq və yazı tapşırığında soruş: “real adam başqa necə **düz** cavab verərdi?” (her/my/Lamir's, qısa cavab, It is). Ya o cavab qəbul olunur, ya da vəziyyət elə yazılır ki, o cavab çıxmasın (məs. “İloranın açarı” yox, “stolun üstündəki açar”).

## C. Sənəd və iddialar
10. Maketin/hesabatın izahındakı **hər iddia doğrudur** (rəqəmlər ölçülüb, “koddakı kimidir” deyilən yer həqiqətən elədir; yeni olan “yeni” yazılıb).
11. Xəritə, qaydalar və maket bir-biri ilə **uyğundur**; köhnəlmiş yer yenilənib.
12. Qayda istisnası lazımdırsa, açıq deyilir və istifadəçidən soruşulur.

## D. Kod
13. `node scripts/check-all.cjs` yaşıl; yoxlama skriptləri zəiflədilməyib; yeni sahə bütün yoxlama skriptlərində nəzərə alınıb (növ adı, qarışdırma, vurğu).
14. Ortaq element dəyişibsə — bütün ekranlarda eyni.
