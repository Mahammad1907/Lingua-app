# Yoxlama siyahısı — maket, ekran kodu, dərs məzmunu

8 dekabr 2026, istifadəçi: “elə olsun ki, səhvlər gözdən qaçmasın” (limitə qənaət qaydası ilə birlikdə — `docs/BIRTALK.md` §1.18).
Bu siyahı bu günə qədər tapılan **bütün səhv növlərindən** yığılıb. İşi təhvil verməzdən əvvəl **Claude özü** hər bəndi keçir; sonda **bir** agent eyni siyahı ilə yoxlayır; düzəlişdən sonra **eyni agent bütün işi** yenidən yoxlayır (yalnız dəyişən yeri yox). Yeni səhv növü tapılanda bu siyahıya əlavə olunur.

## A. Maket / ekran (hər vəziyyət ayrıca: boş · seçilib · düz · səhv · təkrar)
1. **Koddan:** hər element (ikon, rəng, ölçü, mətn, sıra) koddan götürülüb; koddan olmayan “təxmini” yazılıb. Kodun bu vəziyyətdə göstərmədiyi heç nə yoxdur, göstərdiyi heç nə əskik deyil (Kömək, “İndi … bilmirəm”, “Əvvəlcə səsi dinlə.”, nəticə paneli və onun hissələri, tutqun fon).
2. **Sığma — skriptlə ölçülür**, gözlə yox: 360×640, 375×667, 430×932; kodun hesabı ilə (status zolağı, CONTENT_PAD, FIT_SAFE, iş sahəsinin boşluğu). **Sürüşmə yoxdur.** Vəziyyətlər arasında heç nə sıçramır (seçəndə səhnə kiçilmir, panel açılanda ölçü dəyişmir).
3. **Kəsilmə və örtmə:** heç bir element kənardan kəsilmir; nömrə/nişan çəkilmiş əşyanı örtmür; hansı nömrənin hansı əşyaya aid olduğu birmənalıdır; nömrələr arası ≥52 px (mərkəzdən mərkəzə), toxunma sahəsi ≥44 px.
4. **Rəng rolları:** bənövşəyi = seçim, narıncı = irəli, yaşıl/qırmızı yalnız yoxlamadan sonra; səhnədəki əşyalar bu rənglərlə qarışmır; rəng heç vaxt tək işarə deyil; mətn kontrastı ≥4.5:1.
5. **Seçilən əşyanın rəngi dəyişmir** (üstünə örtük yoxdur — xüsusən cavab rəngin özü olanda).

### Hər vizualı təqdim etməzdən əvvəl (13 dekabr 2026)

Son şəkli həm tam ölçüdə, həm də telefon ekranındakı ölçüdə nəzərdən keçir. Eyni pozanı başqa səhnəyə köçürməzdən əvvəl bu yoxlamanı apar.

- [ ] Baş, boyun, çiyinlər və gövdə birlikdə təbii görünür? Geri baxanda çiyinlər və gövdə də dönür? Təkcə başı çevirmək boynu qeyri-təbii bura bilər.
- [ ] Bədən proporsiyaları, qollar, əllər, barmaqlar, ayaqlar və addım təbiidir? Ağırlıq dayaq ayağına düşür?
- [ ] Baxış, mimika və jest düzgün adama və ya əşyaya yönəlib? Hərəkət tapşırığın mənasını yazısız da çatdırır?
- [ ] Çanta kürəkdə, qayışlar çiyinlərdə düzgün oturur? Əşyaların yeri, perspektiv, işıq və kölgələr uyğundur?
- [ ] Üz, saç, geyim, rənglər və nisbətlər təsdiqlənmiş personaj kartına və əlaqəli kadrlara uyğundur?
- [ ] Səhv varsa, eyni pozanın işləndiyi bütün kadrları yoxla. Düzəlişdən sonra hər şəkli bütövlükdə yenidən yoxla. Qüsurlu vizualı hazır kimi təqdim etmə.

## B. Tapşırığın məntiqi
6. **3 variant**; yanlışlar real öyrənən qarışıqlığından; iki düz cavab yoxdur.
7. **Cavab təxmin olunmur:** dinləmədən/oxumadan, məntiqlə (“hər ikisi ilə ortaq olan” variant), başlıqdan/vəziyyət sətrindən, dərsin “əsas cavabı” olduğuna görə tapılmır. Təkrar versiyada başqa hədəf.
8. **Vəziyyət ekrana uyğundur** (üz-üzə → danışıq/dinləmə, mesaj → yazı); ssenari özü-özünə zidd deyil (axtarılan əşya əldə görünmür və s.); danışan personaj hekayəyə uyğundur.
9. **Mətn:** öyrədilməmiş ingilis sözü heç yerdə yoxdur (nəticə panelindəki sətirlər də daxil); Azərbaycanca təbiidir; qısa izah seçilən variantın özünə aiddir.
9a. **Hekayə ardıcıllığı** (8 Dek, Bölmə 5 Dərs 1-də tapıldı): dərsi əvvəldən sona **bir hekayə kimi** oxu — öyrənən əvvəl gördüyü/adını dediyi şeyi sonra “bilmirəm” demir; əşya kimdədirsə, ondadır; qonaq ev sahibinin çantasını açmır; eyni əşya ardıcıl tapşırıqlarda təkrar soruşulmur. **Düzəlişdən sonra** dəyişən tapşırıq yenidən hekayədə oxunur.
9b. **Başqa düz cavab:** hər danışıq və yazı tapşırığında soruş: “real adam başqa necə **düz** cavab verərdi?” (her/my/Lamir's, qısa cavab, It is). Ya o cavab qəbul olunur, ya da vəziyyət elə yazılır ki, o cavab çıxmasın (məs. “İloranın açarı” yox, “stolun üstündəki açar”).
9c. **Sahiblik sözləri** (8 Dek, Bölmə 5 Dərs 1 pool-unda tapıldı): my / your / his / her **danışana və əşyanın sahibinə** uyğundur — bacısının çantasından çıxan açar üçün “It's my key.” olmur. Bu yoxlama **pool-da və təkrar (review) versiyalarda da** aparılır, yalnız əsas tapşırıqda yox.
9d. **Bir tapşırığın mətnləri bir-birinə uyğundur** (8 Dek, Dərs 1 c26-da tapıldı): düz cavabdan sonrakı cümlə (why), izah, ipucu, qayda eyni şeyi deyir (“ortada iki l” ↔ “sonda iki l” olmur).
9e. **İpucu variantları həqiqətən ayırır** (8 Dek, Dərs 1 c03): ipucunun göstərdiyi şey (“ilk söz”) düz və yanlış variantlarda fərqlidir; hamısında eyni olan şeyə yönəltmir.

## C. Sənəd və iddialar
10. Maketin/hesabatın izahındakı **hər iddia doğrudur** (rəqəmlər ölçülüb, “koddakı kimidir” deyilən yer həqiqətən elədir; yeni olan “yeni” yazılıb).
11. Xəritə, qaydalar və maket bir-biri ilə **uyğundur**; köhnəlmiş yer yenilənib.
11a. **Düzəlişdən sonra sənəddəki iddialar yenilənir** (8 Dek, Dərs 1-də tapıldı): tapşırığın hədəfi dəyişəndə (məs. “It's a key.” → “It's a phone.”) `YOXLAMA_VE_ISLER.md`-dəki telefon yoxlama cümlələri, xəritə və `BIRTALK.md` qeydləri də dəyişir. Hər düzəlişdən sonra `grep` ilə köhnə ifadə sənədlərdə axtarılır.
12. Qayda istisnası lazımdırsa, açıq deyilir və istifadəçidən soruşulur.

## D. Kod
13. `node scripts/check-all.cjs` yaşıl; yoxlama skriptləri zəiflədilməyib; yeni sahə bütün yoxlama skriptlərində nəzərə alınıb (növ adı, qarışdırma, vurğu).
14. Ortaq element dəyişibsə — bütün ekranlarda eyni.

## E. Son agent necə yoxlayır (8 Dek 2026, istifadəçi: “bu səhvləri tutan agenti də yoxlama dəftərinə yaz”)
Bölmə 5 Dərs 1-də səhvlər agentdən sonra da qalmışdı, çünki agentə ümumi sual (“məna, məntiq, təbiilik”) verilmişdi və yalnız dərs faylı göstərilmişdi. Bundan sonra:
1. **Kim:** dərs məzmunu — **Sonnet** (qayda §1.16); düzəlişdən sonra **eyni agentə** qısa sual (§1.17–1.18).
2. **Nə göstərilir:** dərs faylı (əsas və **review** versiyalar), **pool** faylı, `node scripts/dump-tasks.cjs _bN_` çıxışı, **tipik səhvlər faylı** (`scripts/unitN-mistakes/`) və həmin dərsə aid **sənəd sətirləri** (`YOXLAMA_VE_ISLER.md` telefon bəndi, xəritə, `BIRTALK.md` §7).
3. **Konkret suallar** (ümumi “yoxla” yox) — bu siyahının hər bəndi sual kimi verilir, xüsusən:
   - 9a: dərsi əvvəldən sona hekayə kimi oxu — öyrənən əvvəl gördüyünü “bilmir”mi? Hekayədə olmayan personaj danışırmı? Eyni əşya ard-arda soruşulurmu?
   - 9b: hər danışıq/yazı tapşırığında real adamın başqa **düz** cavabı rədd olunurmu? (qəbul pattern-lərini oxu)
   - 9c: my/your/his/her danışana və sahibə uyğundurmu — **pool və review daxil**?
   - 9d: why, izah, ipucu, qayda bir-birinə ziddirmi?
   - 9e: ipucu variantları həqiqətən ayırırmı?
   - 11a: sənəddəki hər cümlə kodun **son** halına uyğundurmu?
4. **Cavab forması:** kart id + sitat + düzəliş təklifi; “səhv” və “təklif” ayrıca; problem yoxdursa “problem yoxdur”.
5. Claude agentin hər bəndini **kodla yoxlayır** (agent də yanıla bilər — Dərs 1-də bir bənd yanlış idi) və qəbul etmədiyini səbəbi ilə istifadəçiyə deyir.
