// One key per spoken text for the shared pronunciation base (docs/telaffuz/STANDART_EN.md, 18 Dec 2026): lower case,
// straight apostrophes, no punctuation, slots like [ad] kept. Used by the app (index.ts) and by scripts/check-pronunciation.cjs.
export function pronKey(text: string): string {
  return text.toLowerCase().replace(/[’‘]/g, "'").replace(/…|\.\.\./g, ' ').replace(/[!?.,;:“”"()]/g, ' ').replace(/\s+/g, ' ').trim();
}
