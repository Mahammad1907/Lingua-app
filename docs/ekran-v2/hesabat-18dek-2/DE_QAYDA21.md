# Qayda 21 — "De:/Yaz:" tapşırıqları (unit1–4)

Ümumi: prompt-un 1-ci sətri (vəziyyət + lazım olan fakt: ad, ölkə, yaş) qalır; 2-ci sətir hazır tərcümə əvəzinə tapşırıq göstərişidir. rule/said/variants/hint dəyişmədi (qəbul olunan cavablar eynidir, heç nə zəiflədilmədi).

| Kart | Köhnə prompt (2-ci sətir) | Yeni | Növ |
|---|---|---|---|
| u3d5a_c08 | De: o, Gürcüstandandır. | Onun haradan olduğunu de. | (a) |
| u3d5a_c08 review | De: o, Rusiyadandır. | Onun haradan olduğunu de. | (a) |
| u3d6_c12 | De: haradansan və harada yaşayırsan. | Ona haradan olduğunu və harada yaşadığını de. | (a) |
| u3d6_c12 review | (eyni) | (eyni) | (a) |
| u4d3_c09 | Şəkildəki bacının adı Nigardır. De: bu, bacımdır, onun adı Nigardır. | Şəkildəki qadın sənin bacındır, adı Nigardır. Onun kim olduğunu və adını de. | (a) |
| u4d3_c09 review | Yanındakı rəfiqənin adı Ayseldir. De: bu, rəfiqəmdir... | Yanındakı qadın sənin rəfiqəndir, adı Ayseldir. Onun kim olduğunu və adını de. | (a) |
| u4d3_c13 (write) | Yaz: bəli, o bacımdır. Bu da onun əridir. | Suala cavab yaz və əri də təqdim et. | (a) |
| u4d3_c13 review | Yaz: bəli, o qardaşımdır. Bu da onun həyat yoldaşıdır. | Suala cavab yaz və həyat yoldaşını da təqdim et. | (a) |
| u4d3_c15 | De: bu, qardaşımdır. Bu da onun həyat yoldaşıdır. | Şəkildəki iki nəfərin kim olduğunu de. | (a) |
| u4d3_c15 review | De: bu, bacımdır. Bu da onun əridir. | Şəkildəki iki nəfərin kim olduğunu de. | (a) |
| u4d2b_c12 | De: ata-anan Bakıdadır. | (1-ci sətir: "... Ata-anan Bakıdadır.") Ona ata-ananın harada olduğunu de. | (a) |
| u4d2b_c12 review | (eyni) | (eyni) | (a) |
| u4d6_c10 | De: o, 30 yaşındadır. | (1-ci sətir sonuna "Bacın 30 yaşındadır.") Ona cavab ver. | (a) |
| u4d6_c10 review | De: o, 62 yaşındadır. | (... "Baban 62 yaşındadır.") Ona cavab ver. | (a) |
| u4d6_c13 (write) | Yaz: o, bacımdır; yaşını da de (uydura bilərsən). | Sualına cavab yaz; bacının yaşını da de (uydura bilərsən). | (a) |
| u4d6_c13 review | Yaz: o, qardaşımdır; yaşını da de ... | Sualına cavab yaz; qardaşının yaşını da de ... | (a) |

Toxunulmadı: u4d5_c13 ("Yaz: qardaşın və bacın var, yoxsa yox?" — sərbəst seçim sualıdır, tərcümə deyil); unit4/lesson2a:283 "attention" ("De: This is my mother." — izahatdır, tapşırıq prompt-u deyil); unit1/unit2 — "De:"/"Yaz:" tərcümə prompt-u yoxdur. (b) tipli (başlığı "tərcümə" olan) kart tapılmadı.
Unit2 üçün siyahıya alınacaq kart: yoxdur.

Qeyd: fakt (ölkə, ad, yaş, qohumluq) 1-ci sətirdə qalır, çünki cavab üçün lazımdır; şəkil/səhnə ilə bağlı məlumat dəyişməyib.

Yoxlama: check-all: 65 keçdi, 2 səhv, 0 paket yoxdur. Səhvlər mənim kartlarımdan deyil: check-remote-audio (Bölmə 2: 19 sətrin səsi yoxdur, məs. “B, M”) və check-voice-identity (31 yeni səs xətası) — başqa agentlərin işi (unit2/səs), toxunulmadı.

## Rework (koordinator rəyindən sonra)

Prinsip: cavabın məzmunu hazır cümlə kimi verilmir. Fakt ya öyrənənin öz həyatından, ya yazılı mənbədən (altyazı/bilet), ya şəkil/etiketdən, ya da qısa etiket formasında (ad, yaş) gəlir.

| Kart | Yeni prompt | Faktın mənbəyi | Yeni səs |
|---|---|---|---|
| u3d5a_c08 | Video zəngdə ekrandakı kişinin altyazısı: “I’m from Georgia.” / {G:dat} onun haradan olduğunu de. | Ekranda yazılı ingiliscə sətir (I→he çevirməsi); Azərbaycanca tərcümə yoxdur | yox (yazılı sitat, səslənmir; sitatda "deyir:" yoxdur ki, voicedLines saymasın) |
| u3d5a_c08 review | Qatarda yanındakı yaşlı kişinin biletindəki yazı: “I’m from Russia.” / {G:dat} onun haradan olduğunu de. | eyni | yox |
| u4d2b_c12 (+review) | {F} / Qonşu sənin ailən haqqında maraqlanır. / Ona ata-ananın harada olduğunu de. | Öyrənənin öz ailəsi (kanon: Bakıdan); qayda hər şəhəri qəbul edir (PLACE), səhv cavab yenə rədd olunur | yox |
| u4d3_c09 | Şəkildəki qadın sənin bacındır (Nigar). / Onun sənə kim olduğunu və adını de. | Şəkil + mötərizədə ad (cümlə yox) | yox |
| u4d3_c09 review | Yanındakı qadın sənin rəfiqəndir (Aysel). / Onun sənə kim olduğunu və adını de. | eyni | yox |
| u4d3_c15 | …qardaşın və yanındakı qadın. / İkisini də təqdim et. | Şəkil (qardaş + yanındakı qadın = həyat yoldaşı, kanon) | yox |
| u4d3_c15 review | …bacın və yanındakı kişi var. / İkisini də təqdim et. | Şəkil (bacı + əri) | yox |
| u4d6_c10 | …bacını soruşur. / Bacının yaşı: 30. Ona cavab ver. | Etiket formasında rəqəm (cümlə yox) | yox |
| u4d6_c10 review | …soruşur. / Babanın yaşı: 62. Ona cavab ver. | eyni | yox |

Dəyişməyənlər (artıq düzgün): u3d6_c12 (+review) "Ona haradan olduğunu və harada yaşadığını de." — öyrənənin öz faktları; u4d3_c13 + review "Suala cavab yaz və əri/həyat yoldaşını da təqdim et"; u4d6_c13 + review.

Əlavə: u3d5a_c08 üçün "I'm from …" deyən (I→he unudulan) cavabı tutan yeni variant `iAm` əlavə olundu (yalnız səhv cavab üçün izah; qəbul olunan cavablar eyni). `src/data/errorKindTags.ts`-ə 2 açar (main/review, "pronoun") əlavə edildi.

Qeyd: səs-lövhəli (heard) variant sınandı və atıldı: voice kartında `audio` həmişə cavab verənin (G) səsi ilə oxunur, yad kişi səsi ayrıca verilə bilmir.

check-all: 64 keçdi, 3 səhv, 0 paket yoxdur. check-error-kinds, check-character-facts, check-voice-identity, check-taught keçir. Qalan səhvlər başqa agentlərin işidir: check-lipsync ("I'm from Georgia." (girl) mouth timeline yoxdur; lipSync 617/618), check-remote-audio (audio_manifest.json köhnədir), check-remote-images (REMOTE_IMAGES_BASE-də 4 fayl yoxdur).
