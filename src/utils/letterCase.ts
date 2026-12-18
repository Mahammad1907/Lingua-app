import type { AnswerLanguage } from './wordDatabase';

/**
 * Lower case by the answer's own language (owner, 18 Dec 2026: Azerbaijani and English letter rules must not mix).
 * Azerbaijani: İ → i and I → ı (the dotless pair). Plain `toLowerCase()` turns “İ” into “i̇” (i + a combining dot),
 * so “İran” never equalled “iran”. Other languages keep the standard rule (English I → i).
 * No Intl locale call: Hermes does not promise `toLocaleLowerCase('az')`.
 */
export function lowerFor(text: string, language: AnswerLanguage): string {
  if (language !== 'az') return text.toLowerCase();
  return text.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
}
