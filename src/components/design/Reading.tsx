// Azerbaijani-letter reading of an English word or sentence (docs/telaffuz/STANDART_EN.md §5, approved 18 Dec 2026).
// The stressed syllable is written in capitals and drawn ExtraBold (seen without colour); a sound Azerbaijani has no letter
// for is written **th**, **dh**, **w** or **ng** and drawn orange on a light tint, underlined (seen without colour too).
import { Text } from '../AppText';
import { d, font } from './theme';

const CAPS = /[A-ZÇƏĞİÖŞÜ]/;
/** Reading parts: special sound (**…**), capital run (stressed syllable) or plain text. */
export function readingParts(text: string): { t: string; sound?: boolean; stress?: boolean }[] {
  return text.split(/(\*\*[^*]+\*\*|[A-ZÇƏĞİÖŞÜ]+)/).filter(Boolean).map(p => p.startsWith('**')
    ? { t: p.slice(2, -2), sound: true, stress: CAPS.test(p.slice(2, -2)) } : { t: p, stress: CAPS.test(p) });
}

/** What a screen reader says: the reading without marks, in lower case. */
export const readingLabel = (text: string) => `Oxunuşu: ${text.replace(/\*/g, '').toLocaleLowerCase('az')}`;

export function Reading({ text, left, style }: { text: string; left?: boolean; style?: any }) {
  return <Text style={[{ color: d.purple, fontSize: 17, textAlign: 'center', ...font.semibold }, left && { textAlign: 'left' }, style]} accessibilityLabel={readingLabel(text)}>
    {readingParts(text).map((p, i) => p.sound
      ? <Text key={i} style={{ ...font.extrabold, color: d.orangeText, backgroundColor: d.soundTint, textDecorationLine: 'underline', textDecorationColor: d.orangeText }}>{p.t}</Text>
      : p.stress ? <Text key={i} style={{ ...font.extrabold, letterSpacing: .4 }}>{p.t}</Text> : p.t)}
  </Text>;
}

export { splitStress } from '../../data/pronunciation/stress';
