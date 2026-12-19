# Codex müzakirəsi — S2.sec “Soruş və seç” (Faza 2, paket E, 19 Dek 2026)

**Pilot:** `d3_c10` (Bölmə 1, Dərs 3 “Adını soruş”) + təkrar versiyası. `SCREENS_WAITING`-dədir, öyrənən görmür.
**Kod:** `src/components/design/screens/S2Ask.tsx` (səhnə), `S2Act.tsx` (`useS2Act` + `S2Footer`, S2.hazirla ilə ortaq), `src/utils/screens/askAct.ts` (dəyişməyib), `src/data/screens/askModes.ts` (data), qayda `scripts/check-screens.cjs` `s2ModeProblems`, layout testi `scripts/check-screen-askact.cjs` (`partnerStage`).

## Ekran nə edir
1. Ziyafət otağı (R1 `d4_c02`-nin otağı), Nora (topuz saç, `strangerF`) ayaq üstə, sinədən yuxarı — S2.hazirla-dakı masa yox; Nora sağda, səs balonu solda.
2. Nora “Hi!” deyir (mətn bağlı), sonra mikrofon açılır. Ekranda o **“Yeni tanış”**dır — adı cavabdır.
3. Öyrənən soruşur (səs / yazı). Nəticə **ilk qiymətləndirilən sualdır**, bir dəfə yazılır (S2.hazirla qaydası). Səhv sual → “Hi!” təkrarı (təkrar xətti: “Sorry?” Dərs 5-dən əvvəl öyrədilmir).
4. Nora “I'm Nora. Nice to meet you!” deyir (mətn bağlı). Sonra 3 kart açılır: Ilora · Nora · Lamir (eyni görünüş).
5. Düz kart → “Thanks!”, mətn açılır, “Davam et” (yaşıl). Səhv kart → boz “Bir də dinlə” (məşq, XP/nəticə dəyişmir).
6. Təkrar versiyası: kursun ilk günü, eyni Nora, kursun zalı, başqa kart sırası.

## Vəziyyətlər (ekran şəkilləri `docs/ekran-v2/faza2/ekranlar/E/sec_*`, `secR_*`, 5 ölçü)
`1sual` · `2komek` · `3sehv` · `4hereket` · `5mesq` · `6dogru`. Sürüşmə yoxdur (64/64 ölçüm).

## Açıq suallar
- **K1.** Kartlar yalnız mövcud adlardır (BIRTALK §16a: Ali/Murad yox, Kafe işçisinin adı yoxdur). İlora və Lamir tanış olduğu üçün seçim asandır — qadın səsi ilə tək sirr Noradır. Qəbul edilirmi?
- **K2.** Təkrar versiyada da Nora: “ilk görüş” iki dəfə olur. Alternativ: eynəkli qadına ad vermək (mövcud səs “I'm Mina. Nice to meet you!” var) — bu yeni adlı personaj deməkdir, sahibin qərarı lazımdır.
- **K3.** Kartlar UI düyməsidir (Capsule); kart Noranın yaxasına keçmir. Boş ad kartı şəkli (`name_tag_blank.webp`) 72×47 px-dir — böyük kart üçün kəskin deyil.
