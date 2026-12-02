// Bölmə 2 · Dərs 3 (was 5 parts) and Dərs 7 (was 4 parts) → 3 parts each (user, 2 Dec 2026: at most 3 parts, then
// Bacarıq yoxlaması). Card order is unchanged; only the part borders move (src/data/regroup.ts).
// Dərs 3 had 46 screens: 11 practice tasks went to the repeat pool (they come in the daily review — nothing is removed).
import type { DesignLesson } from '../designLessonTypes';
import { regroup } from '../regroup';

const a = (n: string) => `u2d3a_${n}`;
const b = (n: string) => `u2d3b_${n}`;
const c = (n: string) => `u2d3c_${n}`;

export function lesson3Parts(src: DesignLesson[]): DesignLesson[] {
  return [
    regroup(src, {
      id: 'a1_en_b2_d3a', order: 21, part: 1, title: 'Hərflər 1: adın və ilk hərflər',
      intro: { id: a('c01'), subtitle: 'Adını ingiliscə hərflərlə yazmaqdan başlayırıq, sonra hərfləri qulaqla tanıyırsan. Sonda ən çox qarışan cüt: E və I.',
        goals: [{ icon: 'chat', text: 'Adımı latın hərfləri ilə yazıram.' }, { icon: 'wave', text: 'F L M N S X, T V, I D hərflərini tanıyır, E ilə I-ni ayırıram.' }] },
      cards: [a('c02'), a('c03'), a('c04'), a('c05'), a('c06'), a('c07'), a('c08'), a('c13'), a('c09'), a('c12')],
      pool: [a('c15'), a('c10'), a('c16'), a('c14'), a('c11')],
      done: ['Dərs 3 · 1-ci hissə tamamlandı', 'Adını latın hərfləri ilə yazdın, F L M N S X, T V, I D hərflərini tanıyır və E ilə I-ni ayırırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Eşitdiyin hərfi və qısaltmanı tanımaq, E ilə I-ni ayırmaq', tasks: [a('c04'), a('c06'), a('c08'), a('c13'), a('c12')] },
        { group: 'Yazı', text: 'Adını latın hərfləri ilə yazmaq', tasks: [a('c02')] },
      ],
      closing: 'Növbəti hissə — U A, G P, J, C D, B W: USA, GPS, DJ, CD, BMW.',
    }),
    regroup(src, {
      id: 'a1_en_b2_d3b', order: 23, part: 2, title: 'Hərflər 2: USA, GPS, CD, BMW',
      intro: { id: b('c01'), subtitle: 'Hər çətin hərfi tanış qısaltma ilə öyrənirsən: USA, GPS, DJ, CD, BMW.',
        goals: [{ icon: 'chat', text: 'U A, G P, J, C D, B W hərflərini eşidib tanıyıram.' }, { icon: 'wave', text: 'G ilə J-ni qarışdırmıram.' }] },
      cards: [b('c02'), b('c03'), b('c04'), b('c05'), b('c06'), b('c07'), b('c08'), b('c17'), b('c10'), b('c11'), b('c15')],
      pool: [b('c14'), b('c09'), b('c16'), b('c12'), b('c13')],
      done: ['Dərs 3 · 2-ci hissə tamamlandı', 'U A, G P, J, C D, B W hərflərini tanıyırsan, G ilə J-ni ayırırsan.'],
      goals: [{ group: 'Tanıma', text: 'Eşitdiyin hərfi və qısaltmanı tanımaq', tasks: [b('c03'), b('c05'), b('c07'), b('c17'), b('c11'), b('c15')] }],
      closing: 'Növbəti hissə — O K, H, Q R, Y Z və hərfləri özün deyirsən.',
    }),
    regroup(src, {
      id: 'a1_en_b2_d3c', order: 25, part: 3, title: 'Hərflər 3: OK, HD, QR',
      intro: { id: c('c01'), subtitle: 'Son hərflər: O K, H, Q R, Y Z. İndi hərfləri özün deyirsən — adın da daxil.',
        goals: [{ icon: 'chat', text: 'O K, H, Q R, Y Z hərflərini tanıyıram.' }, { icon: 'wave', text: 'Kodu və adımı hərf-hərf deyə bilirəm.' }] },
      cards: ['c02', 'c03', 'c04', 'c05', 'c06', 'c07', 'c08', 'c09', 'c11', 'c12'].map(c),
      pool: [c('c10')],
      done: ['Dərs 3 · 3-cü hissə tamamlandı', 'Bütün hərfləri tanıyırsan, kodu və adını hərf-hərf deyə bilirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Eşitdiyin hərfi və kodu tanımaq', tasks: [c('c05'), c('c09'), c('c12')] },
        { group: 'Danışıq', text: 'Hərfləri, kodu və adını hərf-hərf demək', tasks: [c('c03'), c('c07'), c('c11')] },
      ],
      closing: 'Növbəti dərs — hərf-hərf de: oteldə adını və şəhərini.',
    }),
  ];
}

const s = (n: string) => `u2d7a_${n}`;
const y = (n: string) => `u2d7b_${n}`;

export function lesson7Parts(src: DesignLesson[]): DesignLesson[] {
  return [
    regroup(src, {
      id: 'a1_en_b2_d7a', order: 32, part: 1, title: 'Rəqəmlər 11–20',
      intro: { id: s('c01'), subtitle: 'İdman zalında dolab, kod, Wi-Fi və təkrarlar — hamısı rəqəmdir.',
        goals: [{ icon: 'chat', text: '11–20 rəqəmlərini eşidib tanıyıram.' }, { icon: 'wave', text: '13–19-u düzgün vurğu ilə deyirəm.' }] },
      cards: [s('c02'), s('c03'), s('c04'), s('c05'), s('c06'), s('c07'), s('c08'), s('c09'), s('c14'), s('c15')],
      done: ['Dərs 7 · 1-ci hissə tamamlandı', 'Artıq 11–20 rəqəmlərini tanıyır, sayır və eşitdiyin kodu yığırsan.'],
      goals: [
        { group: 'Tanıma', text: '11–20 rəqəmlərini və hərfləri eşidib tanımaq', tasks: [s('c03'), s('c05'), s('c09'), s('c14'), s('c15')] },
        { group: 'Danışıq', text: '13–19-u vurğu ilə demək', tasks: [s('c07')] },
      ],
      closing: 'Növbəti hissə — zalda dolabın nömrəsi, 30–60 və yaş sualı: How old are you?',
    }),
    regroup(src, {
      id: 'a1_en_b2_d7a_2', order: 33, part: 2, title: 'Zalda rəqəmlər və yaş',
      intro: { id: 'u2d7a_2_c01', subtitle: 'İdman zalında dolabının nömrəsini deyir, qeydiyyatda yaş sualını və 30, 40, 50, 60-ı eşidirsən.',
        goals: [{ icon: 'chat', text: '11–20-ni sözlə yazır, 13 ilə 30-u eşidib ayırıram.' }, { icon: 'wave', text: 'Dolabımın nömrəsini deyir, yaşı soruşa bilirəm.' }] },
      cards: [s('c10'), s('c11'), s('c17'), s('c12'), s('c13'), y('c02'), y('c03'), y('c13'), y('c04'), y('c05'), y('c07')],
      pool: [s('c16')],
      done: ['Dərs 7 · 2-ci hissə tamamlandı', 'Artıq 11–20-ni sözlə yazır, dolabının nömrəsini deyir, yaşı soruşur və 13 ilə 30-u ayırırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Rəqəmləri və yaş sualını eşidib tanımaq', tasks: [s('c11'), s('c17'), s('c12'), y('c03'), y('c05'), y('c07')] },
        { group: 'Yazı', text: 'Rəqəmi sözlə yazmaq, yaşı soruşmaq', tasks: [s('c10'), y('c13')] },
        { group: 'Danışıq', text: 'Dolabının nömrəsini demək', tasks: [s('c13')] },
      ],
      closing: "Növbəti hissə — yaşını demək: I'm twenty-five.",
    }),
    regroup(src, {
      id: 'a1_en_b2_d7b', order: 34, part: 3, title: 'Yaşını de',
      intro: { id: y('c01'), subtitle: 'İdman zalında qeydiyyat: yaşını deyir və yazırsan.',
        goals: [{ icon: 'chat', text: 'Yaşımı deyə və yaza bilirəm.' }, { icon: 'wave', text: '25 kimi rəqəmləri eşidib tanıyıram.' }] },
      cards: [y('c14'), y('c06'), y('c15'), y('c08'), y('c10'), y('c16'), y('c09'), y('c12'), y('c11')],
      done: ['Dərs 7 · 3-cü hissə tamamlandı', 'Artıq yaşını deyir, yazır və formaya yaza bilirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Yaş söhbətini, 25 kimi rəqəmləri və “years old”u anlamaq', tasks: [y('c14'), y('c15'), y('c12')] },
        { group: 'Yazı', text: 'Mesajda və formada yaşını yazmaq', tasks: [y('c16'), y('c11')] },
        { group: 'Danışıq', text: 'Yaşını demək', tasks: [y('c09')] },
      ],
      closing: 'Növbəti dərs — bölmə söhbəti: qeydiyyatda hamısı bir yerdə.',
    }),
  ];
}
