// Pure helper (no React), so scripts/check-pronunciation.cjs can test it; drawn by PhraseCard (TaskScreens.tsx).
/** “Dinlə və təkrarla”: splits the phrase around its stress mark. A whole word (any case) wins; otherwise every place the
 *  syllable occurs (fa in father, teen in fourteen) is marked — before 18 Dec 2026 a syllable or a capital letter never
 *  matched, so 22 of 54 marks were not shown (docs/telaffuz/AUDIT_HESABATI.md §3.7). */
export function splitStress(text: string, stress?: string): { t: string; on: boolean }[] {
  if (!stress) return [{ t: text, on: false }];
  const low = text.toLowerCase(), want = stress.toLowerCase(), letter = /[a-z'’]/i;
  const hits: number[] = [];
  for (let i = low.indexOf(want); i >= 0; i = low.indexOf(want, i + want.length)) hits.push(i);
  const whole = hits.find(i => !letter.test(text[i - 1] ?? '') && !letter.test(text[i + want.length] ?? ''));
  const marks = whole !== undefined ? [whole] : hits;
  const parts: { t: string; on: boolean }[] = [];
  let last = 0;
  for (const i of marks) { if (i > last) parts.push({ t: text.slice(last, i), on: false }); parts.push({ t: text.slice(i, i + want.length), on: true }); last = i + want.length; }
  if (last < text.length) parts.push({ t: text.slice(last), on: false });
  return parts;
}
