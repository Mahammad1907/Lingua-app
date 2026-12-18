# Bölmə 2 — 2-9 səssiz yad adam sətirləri (18 Dek 2026)

## Mövcud səslərin yoxlanması
- Yad adam üçün yalnız 2 rol var: strangerF (Gacrux), strangerM (Alnilam). girl/boy/friend/mascot adlı personajlardır — yad adama verilmir; narrator yalnız variant/izah.
- 2-9-dakı səssiz sətirlər üçüncü sətirlərdir: kartda 3 FƏRQLİ yad adam danışır (check-written-quotes: "Kim nə dedi?"/"Cavab cütü"-də hər sətir ayrı adamdır; səssiz 'other' ayrıca adam sayılır). Səs isə kişi/qadın qaydası ilə strangerF düşürdü → 1-ci sətirlə eyni səs, amma başqa adam. İki səslə həll yoxdur (əvvəlki F/M növbələşmə cəhdi check-written-quotes-u qırdı). Heç biri öyrənənin sətri deyil (hamısı eşidilən sual/söz/sayma sırasıdır).
- Qərar: üçüncü yad səs HƏQİQƏTƏN lazımdır → əlavə edildi (sahib təsdiqləyib).

## Üçüncü səs: strangerM2
- Chirp 3 HD **Charon** (en-US-Chirp3-HD-Charon) — heç bir rolda/serialda işlənmir; kişi, Alnilam (strangerM), Iapetus (Lamir), Achird (Bili)-dən daha dərin/sakit. Kişi seçildi: qadın səsi artıq 5 rolda var (girl, friend, narrator, strangerF + Kore), kişi 3 — qarışma riski az. Qulaqla yoxlanmayıb (səs yazılmayıb).
- Yalnız məlumatda açıq yazılanda işləyir (`voice: 'strangerM2'`); kişi/qadın söz qaydası onu heç vaxt seçmir.
- Qoşulma:
  - src/config/voices.ts — VoiceRole tipi + VOICES.strangerM2 (clip boş, cloudVoice 'Charon')
  - src/utils/voiceRole.ts:8 — SV tipi
  - src/data/designLessonTypes.ts:77 — StrangerVoice tipi
  - scripts/build-audio-manifest.cjs:186 — rolun səsi: Qwen clip VƏ YA cloudVoice (əvvəl clip boşdursa xəta verirdi)
  - scripts/check-voice-identity.cjs:79 ROLES, :194 STRANGER — strangerM2 əlavə
  - scripts/check-written-quotes.cjs:17 — şərh (strangerM2 ayrı adam)
  - scripts/tts-generate.py:34 RATE strangerM2 0.92; scripts/process-audio.py:34 TEMPO strangerM2 0.85 (strangerM ilə eyni)

## Kart-kart (hamısında 3-cü sətir səssiz idi → `voice: 'strangerM2'`)
| kart | səssiz sətir | fayl:sətir |
|---|---|---|
| u2d1a_c08 | "Zero, please." | src/data/unit2/lesson1a.ts:84 |
| u2d1a_c08 R | "Two, please. Thank you!" | lesson1a.ts:90 |
| u2d1b_c09 | "Zero, one…" | lesson1b.ts:107 |
| u2d1b_c09 R | "Seven, six…" | lesson1b.ts:113 |
| u2d2_c10 | "Thanks! — You're welcome." | lesson2.ts:160 |
| u2d2_c10 R | "Say that again, please." | lesson2.ts:166 |
| u2d3a_c13 (+R) | "S, M…" | lesson3a.ts:128, :137 |
| u2d3b_c12 | "B, M…" | lesson3b.ts:251 |
| u2d3b_c12 R | "S, M…" | lesson3b.ts:260 |
| u2d4_c16 | "double L" | lesson4.ts:142 |
| u2d4_c16 R | "Can you spell it, please?" | lesson4.ts:148 |
| u2d6_c07 | "Email, please." | lesson6.ts:152 |
| u2d6_c07 R | "What's your phone number?" | lesson6.ts:158 |
| u2d7a_c09 | "Fifteen, sixteen…" | lesson7a.ts:93 |
| u2d7a_c09 R | "Seventeen, sixteen…" | lesson7a.ts:99 |
| u2d8_c07 | "Is that right?" | lesson8.ts:94 |
| u2d8_c07 R | "What's your phone number?" | lesson8.ts:100 |
| b2_d8_p1 | "What's your email?" | pools.ts:115 |
| b2_d8_p1 R | "What's your first name?" | pools.ts:117 |
| u2x_c14 | "What's your last name?" | exam.ts:132 |

- u2x_c16 (Söhbəti sırala, 2 adam): balon 1 və 3 səssiz idi → `voice: 'strangerF'` (exam.ts:145). Üçüncü səs lazım deyil: 2 adam növbə ilə danışır (F/M). Əvvəl də kişi/qadın qaydası ilə strangerF düşürdü → yeni yazı lazım deyil.
- u2x_c11 — artıq düzəlmişdi (strangerF), dəyişmədi.
- "Cavab cütü" (mode reply) kartlarında səhv seçimdə "Sorry?" növbənin səsi ilə gəlir → strangerM2 üçün "Sorry?" də lazımdır.

## Yazılmalı səslər (build-audio-manifest, 19 yeni, hamısı strangerM2)
strangerM2_69cc08e9b1 "B, M" · strangerM2_7da657d109 "Can you spell it, please?" · strangerM2_a874ff1187 "double L" · strangerM2_75742c3136 "Email, please." · strangerM2_4d9dfc7458 "Fifteen, sixteen" · strangerM2_a00e05a747 "Is that right?" · strangerM2_fc0835e150 "S, M" · strangerM2_b61db877db "Say that again, please." · strangerM2_856662738c "Seven, six" · strangerM2_03489c96ae "Seventeen, sixteen" · strangerM2_e4376a042f "Sorry?" · strangerM2_559b0b6e34 "Thanks! — You're welcome." · strangerM2_3e65dd7eef "Two, please. Thank you!" · strangerM2_ddc2a4ba5d "What's your email?" · strangerM2_93a4cf0a5b "What's your first name?" · strangerM2_1ee6744651 "What's your last name?" · strangerM2_9425206f40 "What's your phone number?" · strangerM2_3b6df43ec7 "Zero, one" · strangerM2_a6a3464701 "Zero, please."
- Bölmə 2 tətbiqin içindədir → 19 kiçik fayl tətbiqə əlavə olunacaq (qayda 16: sahibin təsdiqi bu səs üçün var, ölçü kiçikdir).
- Manifestdən çıxan 11 köhnə strangerF faylı (məs. strangerF_93cb328ee3 "Zero, please.") assets/audio-da qalır, audioFiles.ts-də artıq yoxdur (tətbiqə düşmür). Silmədim.

## check-all
"64 keçdi, 3 səhv, 0 paket yoxdur".
- check-remote-audio: Bölmə 2-də 19 sətrin səsi yoxdur — yuxarıdakı 19 yazı (gözlənilən).
- check-voice-identity: 31 `own` — eyni 19 yazı (bəziləri əsas+R-də təkrarlanır) (gözlənilən). voice-identity-known.json-a heç nə əlavə edilmədi.
- check-remote-images: coffee_black.webp — mənim işim deyil (S2/şəkil yükləmə agenti).
- check-written-quotes, check-compile, check-unit2 keçdi.

## Qeyd (dəyişmədim)
- u2d2_c10 "Thanks! — You're welcome." bir sətirdə iki adamın sözüdür, bir səs ikisini də deyir. Məzmun dəyişikliyi tələb edir (rule 13 baxışı ilə) — ayrıca qərar.
- Səs yazılmayıb, qulaqla yoxlanmayıb, telefonda yoxlanmayıb.
