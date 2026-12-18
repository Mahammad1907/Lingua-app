// Bölmə 4 · Dərs 2 (was 4 parts) → 3 parts (user, 2 Dec 2026: at most 3 parts, then Bacarıq yoxlaması).
// Card order is unchanged; only the part borders move (src/data/regroup.ts). Nothing is removed.
import type { DesignLesson } from '../designLessonTypes';
import { regroup } from '../regroup';

const a = (n: string) => `u4d2a_${n}`;
const b = (n: string) => `u4d2b_${n}`;

export function lesson2Parts(src: DesignLesson[]): DesignLesson[] {
  return [
    regroup(src, {
      id: 'a1_en_b4_d2a', order: 61, part: 1, title: 'Ailə (1)',
      intro: { id: a('c01'), subtitle: '{F} ailə şəkillərini göstərir. Şəkildəki ailə üzvlərini adlandırırsan.',
        goals: [{ icon: 'chat', text: 'Ailə şəkli haqqında eşitdiyimi başa düşürəm.' }, { icon: 'wave', text: 'Ailə üzvlərini adlandıra bilirəm.' }, { icon: 'bye', text: 'Şəkildəki adamın kim olduğunu deyə bilirəm.' }] },
      cards: [a('c02'), a('c03'), a('c04'), a('c05'), a('c14'), a('c06'), a('c07'), a('c08'), a('c16'), a('c09')],
      done: ['Dərs 2 · 1-ci hissə tamamlandı', 'Artıq ailəni, ananı, atanı və qardaşını təqdim edirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Ailə şəkli haqqında eşitdiyini başa düşmək', tasks: [a('c03'), a('c09')] },
        { group: 'Yazı', text: 'Ananı və qardaşını təqdim edən cümlə qurmaq', tasks: [a('c05'), a('c16')] },
        { group: 'Danışıq', text: 'Ananı və atanı təqdim etmək', tasks: [a('c14'), a('c07')] },
      ],
      closing: 'Növbəti hissə — bacı, ata-ana, nənə və baba.',
    }),
    regroup(src, {
      id: 'a1_en_b4_d2a_2', order: 62, part: 2, title: 'Ailə (2)',
      intro: { id: a('c20'), subtitle: '{F} albomun növbəti şəkillərini göstərir: bacısı, ata-anası, nənəsi və babası.',
        goals: [{ icon: 'chat', text: 'Bacı, ata-ana, nənə və baba sözlərini eşidib tanıyıram.' }, { icon: 'wave', text: 'Bacımı təqdim edə bilirəm.' }, { icon: 'bye', text: 'Şəkil haqqında qısa söhbəti sıralaya bilirəm.' }] },
      cards: [a('c10'), a('c15'), a('c11'), a('c12'), a('c13'), b('c02'), b('c03'), b('c04'), b('c05'), b('c06'), b('c07')],
      pool: [a('c17')],
      done: ['Dərs 2 · 2-ci hissə tamamlandı', 'Artıq bacını təqdim edir, ata-ana, nənə və baba sözlərini tanıyırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Ailə üzvlərini eşidib tanımaq və söhbəti sıralamaq', tasks: [a('c11'), a('c13'), b('c03')] },
        { group: 'Yazı', text: 'Ailə sözlərini yazmaq, babanın harada olduğunu yazmaq', tasks: [a('c15'), b('c05'), b('c07')] },
        { group: 'Danışıq', text: 'Bacını təqdim etmək', tasks: [a('c12')] },
      ],
      closing: 'Növbəti hissə — ailən harada yaşayır; oğul və qız: son, daughter.',
    }),
    regroup(src, {
      id: 'a1_en_b4_d2b', order: 63, part: 3, title: 'Ailə (3)',
      intro: { id: b('c01'), subtitle: '{F} albomun növbəti səhifələrini açır: ailə harada yaşayır, bir də oğul və qız övladları.',
        goals: [{ icon: 'chat', text: 'Oğul və qız sözlərini eşidib tanıyıram.' }, { icon: 'wave', text: 'Ailəmin harada olduğunu deyə bilirəm.' }, { icon: 'bye', text: 'Oğlumu və qızımı təqdim edə bilirəm.' }] },
      cards: [b('c12'), b('c08'), b('c16'), b('c17'), b('drag'), b('c10'), b('c15'), b('c11'), b('c14')],
      done: ['Dərs 2 · 3-cü hissə tamamlandı', 'Artıq ailənin harada olduğunu deyir, oğul və qız övladını da adlandırır, ailəni təqdim edirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Oğul və qız sözlərini eşidib tanımaq və söhbəti sıralamaq', tasks: [b('c16'), b('drag'), b('c14')] },
        { group: 'Yazı', text: 'daughter sözünü düz yazmaq', tasks: [b('c15')] },
        { group: 'Danışıq', text: 'Ata-ananın harada olduğunu demək, oğlunu və qızını təqdim etmək', tasks: [b('c12'), b('c17'), b('c11')] },
      ],
      closing: 'Növbəti dərs — his və her: onun adı nədir?',
    }),
  ];
}
