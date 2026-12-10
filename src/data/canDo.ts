// “Bacarıram” (CEFR can-do) sentences — one per map lesson (user, 2 Dec 2026). A lesson's Bacarıq yoxlaması proves its
// sentence; the section-end screen shows the section's 8 lessons as tiles (short form) with ✓.
// Wording: what the learner can do, in Azerbaijani, first person, no English words (nothing untaught can appear).
// The app says “CEFR A1 təsvirlərinə əsaslanır” — never “CEFR sertifikatlı” (docs/BIRTALK.md §0).

/** Key: `${unit}-${number}` (map lesson). */
export const CAN_DO: Record<string, string> = {
  '1-1': 'Salamlaşa və sağollaşa bilirəm.',
  '1-2': 'Özümü təqdim edib adımı deyə bilirəm.',
  '1-3': 'Başqasının adını soruşub tanışlığa cavab verə bilirəm.',
  '1-4': 'Halımı soruşub öz halımı deyə bilirəm.',
  '1-5': 'Təşəkkür edə və nəzakətlə xahiş edə bilirəm.',
  '1-6': 'Diqqəti nəzakətlə çəkə və üzr istəyə bilirəm.',
  '1-7': 'Başa düşməyəndə təkrar və yavaş danışmağı xahiş edə bilirəm.',
  '1-8': 'Qısa tanışlıq söhbətini başlayıb nəzakətlə bitirə bilirəm.',
  '2-1': '0–10 rəqəmlərini eşidib tanıya və deyə bilirəm.',
  '2-2': 'Telefon nömrəsini soruşub öz nömrəmi deyə bilirəm.',
  '2-3': 'Hərfləri eşidib tanıya, adımı latın hərfləri ilə yaza bilirəm.',
  '2-4': 'Sözün necə yazıldığını hərf-hərf soruşub deyə bilirəm.',
  '2-5': 'Formada adımı və soyadımı yaza, soyadı soruşa bilirəm.',
  '2-6': 'E-poçt ünvanını soruşub eşitdiyimi yaza bilirəm.',
  '2-7': '11–20 rəqəmlərini, yaşımı deyə və yaşı soruşa bilirəm.',
  '2-8': 'Qeydiyyatda ad, soyad, telefon, e-poçt və yaşımı verə bilirəm.',
  '3-1': 'Haradan olduğumu deyib soruşa bilirəm.',
  '3-2': 'Ölkələrin ingiliscə adını tanıyıb deyə bilirəm.',
  '3-3': 'Millətimi deyə və formada yaza bilirəm.',
  '3-4': '“Sən Türkiyədənsən?” kimi suala qısa cavab verə bilirəm.',
  '3-5': 'Başqasının haradan olduğunu deyə bilirəm.',
  '3-6': 'Harada yaşadığımı deyib soruşa bilirəm.',
  '3-7': 'Hansı dildə danışdığımı deyib soruşa bilirəm.',
  '3-8': 'Yeni tanışla ölkə, şəhər və dillər haqqında danışa bilirəm.',
  '4-1': 'Başqasını təqdim edib kim olduğunu soruşa bilirəm.',
  '4-2': 'Ailə üzvlərimi adlandırıb təqdim edə bilirəm.',
  '4-3': 'Kişinin və qadının adını deyə bilirəm.',
  '4-4': '“Bu sənin anandır?” kimi sual verib qısa cavab verə bilirəm.',
  '4-5': 'Qardaşım, bacım olub-olmadığını deyə bilirəm.',
  '4-6': 'Başqasının yaşını soruşub deyə bilirəm.',
  '4-7': 'Ailə üzvünün peşəsini deyə bilirəm.',
  '4-8': 'Ailəmdəki adamların kim olduğunu, adını, yaşını və peşəsini deyə bilirəm.',
  '5-1': 'Əşyanın nə olduğunu soruşub deyə bilirəm.',
  '5-2': 'Əşyanın kimin olduğunu soruşub deyə bilirəm.',
  '5-3': 'İtən əşyanın harada olduğunu soruşub deyə bilirəm.',
  '5-4': 'Bir neçə əşyanın harada olduğunu soruşub deyə bilirəm.',
  '5-5': 'Əşyanın rəngini soruşub deyə bilirəm.',
  '5-6': 'Nəzakətlə bir şey istəyə, verə və ya “yoxdur” deyə bilirəm.',
  '5-7': 'Mesajla harada olduğumu soruşub deyə, əşyanın məndə olduğunu deyə bilirəm.',
  '5-8': 'Əşyanın kimin olduğunu, rəngini və yerini deyə, nəzakətlə istəyə və mesajla yaza bilirəm.',
};

/** Short form for the section-end tiles (2–4 words): what the learner can do now. The full sentence stays in the lesson
 *  sheet and the Bacarıq yoxlaması result. No level badge anywhere (user, 2 Dec 2026: A1.1/A1.2 is not an official
 *  CEFR split and nothing measures it). */
export const CAN_DO_SHORT: Record<string, string> = {
  '1-1': 'Salamlaşıram', '1-2': 'Özümü təqdim edirəm', '1-3': 'Ad soruşuram', '1-4': 'Halımı deyirəm',
  '1-5': 'Təşəkkür edirəm', '1-6': 'Üzr istəyirəm', '1-7': 'Təkrar xahiş edirəm', '1-8': 'Tanışlıq söhbəti qururam',
  '2-1': '0–10-u deyirəm', '2-2': 'Nömrəmi deyirəm', '2-3': 'Hərfləri tanıyıram', '2-4': 'Hərf-hərf deyirəm',
  '2-5': 'Adımı, soyadımı yazıram', '2-6': 'E-poçtu soruşuram', '2-7': 'Yaşımı deyirəm', '2-8': 'Qeydiyyatdan keçirəm',
  '3-1': 'Haradan olduğumu deyirəm', '3-2': 'Ölkələri deyirəm', '3-3': 'Millətimi deyirəm', '3-4': 'Qısa cavab verirəm',
  '3-5': 'Başqası haqqında deyirəm', '3-6': 'Harada yaşadığımı deyirəm', '3-7': 'Dillərimi deyirəm', '3-8': 'Dil klubunda danışıram',
  '4-1': 'Başqasını təqdim edirəm', '4-2': 'Ailəmi təqdim edirəm', '4-3': 'Onun adını deyirəm', '4-4': 'Kimin olduğunu soruşuram',
  '4-5': 'Qardaş-bacımı deyirəm', '4-6': 'Yaşı soruşuram', '4-7': 'Peşəni deyirəm', '4-8': 'Ailəm haqqında danışıram',
  '5-1': 'Əşyanı soruşuram',
  '5-2': 'Kimin olduğunu deyirəm',
  '5-3': 'Yeri soruşub deyirəm',
  '5-4': 'Çox əşyanı soruşuram',
  '5-5': 'Rəngi deyirəm',
  '5-6': 'Xahiş edirəm',
  '5-7': 'Harada olduğumu deyirəm',
  '5-8': 'Əşyalar haqqında danışıram',
};

export const canDoFor = (unit: number, number: number) => CAN_DO[`${unit}-${number}`];
