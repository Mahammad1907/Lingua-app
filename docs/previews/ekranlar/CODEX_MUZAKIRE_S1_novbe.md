# Codex müzakirəsi — S1.novbe “Növbə sənindir” (Faza 1, d4_c08) — 18 Dek 2026

Status: kod yazılıb, kart `SCREENS_WAITING`-dədir (öyrənən görmür). Ekran görüntüləri (real web export, 390×844 və 360×640; 360×740, 375×667, 430×932 sürüşməsiz yoxlandı): `docs/ekran-v2/faza1/ekranlar/S1_novbe_*.png`.

## Nə edir
- Köhnə kart “Dinlə və təkrarla” idi (təcrid olunmuş təkrar). İndi: kursda iki nəfərlik masada İlora Lamirdən halını soruşur (`How are you?`, girl), Lamir cavab verir (`I'm not great.`, boy). Sonra İlora öyrənənə dönür. Öyrənənin əhvalı 😊 — öz halını deyir.
- İki sətir kart açılanda öz-özünə, ardıcıl səslənir (arada 350 ms). ▶ ikisini yenidən çalır. Başqa səs başlayanda ikinci sətir başlamır.
- Hər personajın ağzı **yalnız öz səsi** çalanda tərpənir. Göz qırpma təsadüfidir, nəfəs ikinci adamda 1,1 s gec başlayır (sinxron robot olmasın).
- Düz cavabdan sonra İlora `Great! 😄` deyir (öz səsi). Sətirlərin mətni yoxlamadan sonra və ya “Mətni göstər” ilə açılır.
- Təkrar versiyası: kafe, İlora və Nora (bun sifəti — Dərs 4-də həmişə Nora), Nora `I'm not great.` deyir (strangerF, ağız xətti var).

## Qiymətləndirmə
- Düz: `I'm fine, thanks.`, `I'm OK, thanks.`, `I'm OK.`, `Fine, thanks.`, `I'm good.`, `I am fine.`, “And you?” ilə də.
- `I'm not great.` (eşidilənin təkrarı) — səhv, növ `situation`: “Sənin əhvalın 😊. Lamirin cavabını yox, öz halını de.”
- `I fine` — `be`; `How are you?` (sualla cavab) — `reply`; qalanı — `other`.
- Eşidilən sətir heç vaxt düz cavab sayılmır (check-screens yoxlayır).

## Vəziyyətlər (görüntülər)
`01_sual`, `02_metn` (Mətni göstər), `03_duz` (Great! 😄), `04_sehv` (I'm not great.), `05_yaz` (yazılı cavab), `t_01_sual` / `t_03_duz` (kafe, Nora).

## Qaydalar (check-screens `S1.novbe`)
- `overheard.people` = 2 ayrı adam; hər şəkil öz səsi ilə (`GIVE_ART_VOICE`); stranger sətrinin ağız xətti var; yer `TABLE_PLACE`-dədir.
- İlk danışan = `speaker` (sonra öyrənənə o dönür, reaksiyanı o deyir); `reply` məcburidir; `situation.parts` boşdur (bir cümlə).
- Eşidilən sətir düz cavab olmamalıdır; `audio` / `dialogue` / `act` olmaz; S1 ortaq qaydaları.
- Bir sifət — bir adam (`facePeople`) bu kartın adamlarını da sayır.
- Sınıq nüsxələr: bir nəfər, başqa səs, düz cavabı eşidən, ilk danışan speaker deyil, reaksiyasız, əvvəlcədən audio, naməlum yer, iki eyni adam, cavabı verən mətn, ağız xətti olmayan Nora.
- Məzmun yenidir → `NEW_CONTENT` siyahısına düşür (siyahını W agenti əlavə edir), AGENTS 13 məzmun rəyi lazımdır.

## Yeni səs
- İloranın `Great! 😄` faylı U1-də tətbiqin içinə lazımdır (sahib təsdiqi 18 Dek). Mövcud U6 faylı: `audio-remote/en/unit6/girl_8fcec3ca22.m4a`, **5 882 bayt**, 0,37 s (ölçüldü). Yeni yazı lazım deyil.

## Codex üçün suallar
1. İki sətir avtomatik səslənir, mikrofon yalnız səs çalarkən bağlıdır (sətirlər arası 350 ms-də açıqdır). Kifayətdir?
2. Masa iki nəfərlikdir, pozalar bir nəfərlik masadakı ölçüdədir; 360×640-da hər ikisi kiçilir. Görünüş qəbul olunur?
3. Səs kartında əvvəl “İlora və Lamir · Qarşında”, sonra iki sətir adla. 360-da ad iki sətrə bölünür. Problem varmı?
