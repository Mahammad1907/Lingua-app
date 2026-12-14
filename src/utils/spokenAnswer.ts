import { nameVariants, plainName } from '../config/characters';
import { MASCOT_HEARD } from './mascot';
import { normalizeApostrophes } from './spelling';
export type VoiceIntent = 'greeting' | 'introduce' | 'meet' | 'feeling' | 'repeat' | 'farewell';
export interface SpokenVerdict { correct: boolean; message: string; countAsAttempt?: boolean }

export function normalizeSpeech(text: string): string {
  return normalizeApostrophes(text).toLowerCase().replace(/[‘’]/g, "'")
    .replace(/\bi['’]?m\b/g, 'i am').replace(/\bname['’]s\b/g, 'name is')
    .replace(/[.!?,;:“”"]/g, '').replace(/\s+/g, ' ').trim();
}
export function checkSpokenAnswer(text: string, intent: VoiceIntent, name = ''): SpokenVerdict {
  const input = normalizeSpeech(text);
  if (!input) return { correct: false, countAsAttempt: false, message: 'Səsin mətni alınmadı. Yenidən danış; səhv kimi hesablanmır.' };
  let correct = false;
  const mascots = MASCOT_HEARD.map(normalizeSpeech).filter(Boolean);
  const endName = mascots.find(m => input.endsWith(` ${m}`));
  const withoutMascot = endName ? input.slice(0, -(endName.length + 1)) : input;
  switch (intent) {
    case 'greeting':
      correct = /^(hi|hello|hey|good morning|good afternoon|good evening)$/.test(withoutMascot);
      break;
    case 'introduce': {
      const expected = normalizeSpeech(name);
      const names = expected ? nameVariants(name) : [];
      const greetingPrefix = /^(hi|hello) /.exec(input);
      const afterGreeting = greetingPrefix ? input.slice(greetingPrefix[0].length) : input;
      const startName = mascots.find(m => afterGreeting.startsWith(`${m} `));
      const introduction = startName ? afterGreeting.slice(startName.length + 1) : afterGreeting;
      const said = /^(?:i am|my name is) (.+)$/.exec(introduction);
      correct = Boolean(expected) && Boolean(said) && names.includes(plainName(said![1]));
      if (!correct && /^(i am|my name is) /.test(introduction)) {
        return { correct: false, countAsAttempt: false, message: 'Eşidilən ad yazdığın ada uyğun gəlmədi. Səs tanıma adını səhv eşidə bilər; yoxlayıb yenidən danış.' };
      }
      break;
    }
    case 'meet': correct = /^(nice|pleased) to meet you( too)?$/.test(input); break;
    case 'feeling':
      correct = /^(?:(?:i am|i feel|i am feeling) (?:(?:not|very|a bit) )?)?(fine|good|well|okay|ok|tired|happy|sad|great|hungry)( thank you| thanks)?( and you| how are you)?$/.test(input);
      break;
    case 'repeat':
      correct = /^(again please|please repeat( that)?|can you repeat( that)?( please)?|could you repeat( that)?( please)?|sorry can you repeat( that)?|pardon|sorry)$/.test(input);
      break;
    case 'farewell':
      correct = /^(bye|goodbye|see you( later)?|take care|good night)$/.test(withoutMascot);
      break;
  }
  const messages: Record<VoiceIntent, string> = {
    greeting: 'Burada salam vermək lazımdır. Eşidilən mətni yoxla və yenidən danış.',
    introduce: 'Eşidilən təqdimat yazdığın ada uyğun gəlmədi. Mətni yoxla; I’m və ya My name is ilə adını de.',
    meet: 'Tanış olduğuna şad olduğunu bildir. Eşidilən mətni yoxla və yenidən danış.',
    feeling: 'Bu sual halını soruşur. Eşidilən mətni yoxla və özünü necə hiss etdiyini de.',
    repeat: 'Qarşı tərəfdən deyiləni təkrar etməsini istə.',
    farewell: 'Söhbət bitir. Sağollaşma ifadəsi işlət.',
  };
  return { correct, message: correct ? 'Cavabın bu tapşırığa uyğundur.' : messages[intent] };
}
