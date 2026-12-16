# Codex müzakirəsi — W1 “Səsli mesaja yaz” (2-ci raund)

Pilot: Dərs 4, tapşırıq 9 (`d4_c09`). Açar R1 ilə eynidir (`SCREENS_ON[1]`). Orijinal dərs faylı (`src/data/unit1/lesson4.ts`) dəyişmədi, hər şey V2 override-dadır (`src/data/screens/unit1.ts`).
1-ci raund: `CODEX_MUZAKIRE_W1.md`. Codex-in cavabı commit 6866e25e üzərindədir.

Telefonda yoxlanmayıb. Brauzerdə (Expo web, 360–430 px) yoxlanıb. Hər nöqtə kodla tutuşduruldu.

## Codex-in nöqtələri — nə edildi

| Nöqtə | Qərar | Harada |
|---|---|---|
| Q1 dinləmədən göndərmək | Bağlı qalır; “İndi dinləyə bilmirəm” / “Mətnlə davam et” mətni açır, göndərmə açılır, cavab **yazı kimi** yoxlanır | `DesignLesson.tsx` `hearFirst`, `showVoiceText`, `cannotListen` |
| Q2 sahə boşalsın | Bütün çatlarda göndəriləndən sonra sahə boş görünür; mətn yoxlama üçün saxlanır; texniki problemdə (yoxlanmadı) mətn sahəyə qayıdır | Field `value` |
| Q3 məşqdə partial | Boz “Fikrin aydındır!” + “Bu, məşqdir…” + düzəliş; “Sabah” vədi yoxdur, vibrasiya yoxdur | `DesignLesson.tsx` practice partial; `LessonSheets.tsx` fix `neutral` üçün də |
| Q4 ilk söz “I'm” | Saxlandı, Köməklə sayılır, sahəyə avtomatik yazılmır | dəyişmədi |
| Çip | “DƏRS 4 · YAZI” | `listeningTask = hearFirst && !w1` |
| Risk 1 dinləmə kimi işləyir | Üç anlayış ayrıldı: `audio` (səs var), `hearFirst` (göndərmədən əvvəl dinlə), `listeningTask` (dinləmə kimi qiymətləndir — W1-də yox). Partial, `settleUnverified`, statistika yazı yolu ilə gedir | `DesignLesson.tsx` |
| Risk 2 “dinləyə bilmirəm” keçirir | W1-də keçmir: mətn öz balonunda açılır, “Mətn göstərildi. Dinləmə qiymətləndirilmir.”, sahə işləkdir, Köməklə sayılmır. L1-in qaydası dəyişmədi | `cannotListen` |
| Risk 3 650 ms taymer | ↑ və klaviatura eyni kilid (`sendTimer` + `sending`); sahə göndərmə vaxtı bağlıdır; ikinci basış heç nə etmir; kart dəyişəndə, məşq başlayanda, ekran bağlananda taymer ləğv olunur. `check()` göndərmə anındakı mətni qiymətləndirir (sahə bağlı olduğu üçün mətn dəyişə bilmir) | `stopSend`, Field `onSend` |
| Risk 4 qısa izah cavabı açır | Sahibin qərarı (c): səbəbə görə 3 sətir, “And you?” heç birində yoxdur | `unit1.ts` `sameContent` shorts |
| Risk 5 “Bir hissə qaldı” | Sahibin qərarı (d): L1-dən əvvəl edildi (aşağıda) | |
| Risk 6 “yazır…” yoxlanmayanda | Yoxlanmadıda “yazır…” göstərilmir | ChatThread `posted` |
| Risk 7 səs müddəti | Sonraya (bütün ekranlar üçün birlikdə) | — |
| Risk 8 “Mətnlə davam et” Kömək sayı | W1-də `useHelp` çağırılmır | Help sheet |
| Risk 9 məşq siyasəti | Açıq cədvəl: `PRACTICE: Record<ScreenMode, boolean>` — yeni ekran əlavə olunanda tip xətası verir, unudulmur | `screens/practice.ts` |

## Sahibin qərarları

**a) Düz cavabdan sonra tələffüz kartı.** Yaşıl kart qalır. İçində qonşunun səsi yox, **öyrənənin yazdığı düz cümlə** var, diktor oxuyur (TTS, yazı yoxdur). Yazı səhvi düzəldilmiş şəkildə göstərilir (`fixSpelling`), partial-da düzəlişli variant. Başqa düz cavablar da qəbul olunur. Dinləmək nəticəyə təsir etmir.

**b) Bun üzü.** Çat başlığında və qonşunun cavab balonunda. Sahibin 3-cü qərarı ilə (16 Dek): ağzı bağlı, təbəssümlü `assets/screens/r1/bun_neutral.webp` (17,6 KB, mövcud ChatGPT kəsimindən, `docs/ekran-v2/vizual/cut`; sahibin 35 KB icazəsi daxilində). Kəsim gözlə yazılmır: baş şəklin piksellərindən ölçülür (`scripts/measure-faces.py` → `src/data/faceBoxes.json`), vahid avatar standartı ilə yerləşdirilir (`avatarStandard.ts`: baş dairənin 70%-i, yuxarıda 10%), `check-avatars` yoxlayır. Dinləmə ayrıca bənövşəyi ▶-dir. Üz yalnız `chat.face: 'bun'` yazılan çatda görünür — bütün `from:'other'` avtomatik bun olmur.

**c) Qısa izah.** Əsas və təkrar versiyada:
- heç biri yoxdursa (səhv cavab) → “Öz halını de, sonra onun da halını soruş.”
- yalnız hal → “Bir hissə qaldı” paneli, ○ “Onun da halını soruş.”
- yalnız sual → yenə “Bir hissə qaldı” paneli, ○ “Öz halını de.” (səhv kimi sayılmır)

`sameContent` ümumi zəiflədilmədi: `check-screens` yalnız bu 2 təsdiqli mətn fərqini qəbul edir (`APPROVED_SHORTS`), başqa hər fərq qırmızıdır; köhnəlmiş icazə də qırmızıdır.

**d) “Bir hissə qaldı → Qalanını yaz”.** Texniki plan (edildi):
1. Tapşırığın hissələri `parts` ilə yazılır (S1-in `situationParts / joinSituation / isMissingPart`-ı; d4_c09-a bağlı deyil). Hər hissənin `pattern` (düz), `done`, `todo` və `tried` (cəhd edildi, amma səhv) sətri var.
2. Cavab səhvdirsə, ən azı bir hissə tam, biri heç cəhd edilməyibsə → “Bir hissə qaldı!” (narıncı, partial deyil). Qrammatika səhvi (“I fine. And you?”) bu yola düşmür — adi səhvdir.
3. Panel: ✓ Halını dedin. ○ Onun da halını soruş. Əsas düymə “Qalanını yaz”, kiçik “Davam et”.
4. İlk mesaj söhbətdə qalır, sahə boşalır (“Qalanını yaz” yer tutucu). İkinci mesaj birinci ilə birləşir və **bir dəfə** qiymətləndirilir: bir nəticə, bir XP, bir qeyd. Kömək istifadəsi sayılır.
5. İkinci dəfə “Bir hissə qaldı” çıxmır (sonsuz dövr yoxdur): birləşmədən sonra nəticə düz / səhv / partial olur.
6. Tərs sıra (əvvəl “And you?”) da işləyir; tələffüz kartı hissələrin sırası ilə oxuyur.
7. “Davam et” → səhv kimi yazılır (adi kartdakı kimi). Məşqdə → heç nə yazılmır.

Ayrıca HTML maketi çəkilmədi — real ekranın brauzer şəkilləri istifadə olundu.

## Yoxlamalar

- `check-all`: 60 keçdi, 0 səhv, 0 paket yoxdur. `tsc`: 6 köhnə xəta (yeni yox). Lint: yeni xəta yox.
- `check-screens` davranış testləri əsas və təkrar versiya üzrə: missing / missing deyil / iki sıra / eyni hissə iki dəfə / heç bir qısa izahda “And you” yoxdur.
- Brauzer: missing, tərs sıra, “Davam et”, “dinləyə bilmirəm”, ikiqat ↑ (1 nəticə), məşqdə partial, köhnə çat d3_c12 (sahə göndərmə vaxtı bağlı, sonra boş). 360/375/390/430 px-də panel açılmazdan əvvəl sürüşmə yoxdur.
- Brauzerdə yoxlanmadı: məşqdə “Yoxlanmadı” yolu (yalnız kodla); klaviaturanın real davranışı.

## Həll olunanlar və müvəqqəti qalanlar (sahib, 16 Dek: “heç nə təxmini olmasın”)

- Bun avatarı → ölçü + standart (yuxarıda b).
- NÜMUNƏ və məşq düzəlişi qutusu → ortaq `practice` tokeni (`theme.ts`: çox açıq lavanda fon, nazik neytral çərçivə, tünd mətn, bənövşəyi ▶; qırmızı/narıncı yoxdur). R1 və W1 eyni rəngi işlədir.
- “Bir hissə qaldı” yazıları sahib tərəfindən təsdiqləndi: ✓ “Halını dedin.”, ✓ “Onun halını soruşdun.”, ○ “Öz halını de.”, ○ “Onun da halını soruş.”
- **Müvəqqəti (siyahı `YOXLAMA_VE_ISLER.md` “Müvəqqəti həllər”):** 360 px-də nəticə paneli balonu və ▶-i örtür — 3 yerləşmə variantı ölçülüb, sahib seçəndən sonra ortaq panel dəyişəcək; səsli mesajın müddəti sözlərin sayından hesablanır.

## Sonraya

Səsin real müddəti, çoxsətirli sahə, söz bankı, danışan üz / animasiya / divar kağızı (2-ci mərhələ). Sonra L1.
