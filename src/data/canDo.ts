// “Bacarıram” (CEFR can-do) sentences — one per map lesson (user, 2 Dec 2026). A lesson's Bacarıq yoxlaması proves its
// sentence; the section-end screen lists the section's 8 sentences with ✓ and the level badge.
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
};

/** Level badge on the section-end screen. A1 has 10 sections: 1–5 → A1.1, 6–10 → A1.2 (to be confirmed with the mockup). */
export function levelBadge(unit: number): string {
  if (unit <= 5) return 'A1.1';
  if (unit <= 10) return 'A1.2';
  return 'A2';
}

export const canDoFor = (unit: number, number: number) => CAN_DO[`${unit}-${number}`];
