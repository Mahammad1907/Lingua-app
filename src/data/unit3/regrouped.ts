// Bölmə 3 · Dərs 2 and Dərs 3 (were 4 parts each) → 3 parts (user, 2 Dec 2026: at most 3 parts, then Bacarıq
// yoxlaması). Card order is unchanged; only the part borders move (src/data/regroup.ts). Nothing is removed.
import type { DesignLesson } from '../designLessonTypes';
import { regroup } from '../regroup';

const a = (n: string) => `u3d2a_${n}`;
const b = (n: string) => `u3d2b_${n}`;

export function lesson2Parts(src: DesignLesson[]): DesignLesson[] {
  return [
    regroup(src, {
      id: 'a1_en_b3_d2a', order: 40, part: 1,
      intro: { id: a('c01'), subtitle: 'Hava limanında, qatarda və hosteldə qonşu ölkələrin adlarını eşidirsən: Türkiyə, Gürcüstan, Rusiya.',
        goals: [{ icon: 'chat', text: 'Türkiyə, Gürcüstan və Rusiyanın ingiliscə adını eşidib tanıyıram.' }, { icon: 'wave', text: '“Hansı ölkədənsən?” sualını başa düşürəm.' }] },
      cards: [a('c02'), a('c03'), a('c04'), a('c05'), a('c06'), a('c07'), a('c15'), a('c16'), a('c08'), a('c09')],
      done: ['Dərs 2 · 1-ci hissə tamamlandı', 'Artıq “country” sözünü, Türkiyə, Gürcüstan və Rusiyanın ingiliscə adını tanıyırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Ölkə sualını və ölkə adlarını tanımaq', tasks: [a('c03'), a('c05'), a('c15'), a('c16'), a('c09')] },
        { group: 'Danışıq', text: 'Ölkənin adını düzgün demək', tasks: [a('c07')] },
      ],
      closing: 'Növbəti hissə — İran, Böyük Britaniya və İngiltərə.',
    }),
    regroup(src, {
      id: 'a1_en_b3_d2a_2', order: 41, part: 2,
      intro: { id: a('c20'), subtitle: 'Hostelin resepsiyasında, kurs sinfində və hava limanında İrandan və Böyük Britaniyadan gələnlərlə tanış olursan.',
        goals: [{ icon: 'chat', text: 'İran, Böyük Britaniya və İngiltərənin ingiliscə adını eşidib tanıyıram.' }, { icon: 'wave', text: '“the” sözünü ölkə adının əvvəlində yerində işlədirəm.' }] },
      cards: [a('c10'), a('c17'), a('c14'), a('c11'), a('c12'), a('c13'), b('c02'), b('c03'), b('c04'), b('c05')],
      done: ['Dərs 2 · 2-ci hissə tamamlandı', 'Artıq Rusiya və İranın adını hərf-hərf tutur, Böyük Britaniya və İngiltərənin ingiliscə adını tanıyır, hansı ölkədən olduğunu deyirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Ölkə adlarını və “the”-ni tanımaq', tasks: [a('c17'), a('c14'), a('c11'), b('c03'), b('c05')] },
        { group: 'Yazı', text: 'Ölkənin ingiliscə adını yazmaq', tasks: [a('c12')] },
        { group: 'Danışıq', text: 'Hansı ölkədən olduğunu demək', tasks: [a('c13')] },
      ],
      closing: 'Növbəti hissə — ABŞ, Almaniya və Fransa.',
    }),
    regroup(src, {
      id: 'a1_en_b3_d2b', order: 42, part: 3,
      intro: { id: b('c01'), subtitle: 'Hosteldə, dil klubunda və hava limanında ABŞ, Almaniya və Fransadan gələnlərlə tanış olursan.',
        goals: [{ icon: 'chat', text: 'ABŞ, Almaniya və Fransanın ingiliscə adını eşidib tanıyıram.' }, { icon: 'wave', text: 'Haradan olduğumu deyib qarşı tərəfdən də soruşa bilirəm.' }] },
      cards: [b('c06'), b('c07'), b('c15'), b('c08'), b('c09'), b('c16'), b('c10'), b('c14'), b('c11'), b('c17'), b('c13')],
      pool: [b('c12')],
      done: ['Dərs 2 · 3-cü hissə tamamlandı', 'Artıq uzaq ölkələrin ingiliscə adını tanıyır, “the”-ni yerində işlədir və haradan olduğunu deyib geri soruşa bilirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Ölkə adlarını eşidib tanımaq', tasks: [b('c16'), b('c14'), b('c11'), b('c17')] },
        { group: 'Yazı', text: 'Eşitdiyin ölkəni yazmaq', tasks: [b('c07')] },
        { group: 'Danışıq', text: 'Ölkə adını “the” ilə düz demək, haradan olduğunu deyib geri soruşmaq', tasks: [b('c15'), b('c09'), b('c13')] },
      ],
      closing: 'Növbəti dərs — millət: azərbaycanlı, türk, rus, gürcü.',
    }),
  ];
}

const m = (n: string) => `u3d3a_${n}`;
const n = (x: string) => `u3d3b_${x}`;

export function lesson3Parts(src: DesignLesson[]): DesignLesson[] {
  return [
    regroup(src, {
      id: 'a1_en_b3_d3a', order: 44, part: 1,
      intro: { id: m('c01'), subtitle: 'Pasport nəzarətində və hosteldə millətini deyir, rus qonaqlarla tanış olursan.',
        goals: [{ icon: 'chat', text: 'Azərbaycanlı, türk və rus sözlərini eşidib tanıyıram.' }, { icon: 'wave', text: 'Millətimi deyə bilirəm.' }] },
      cards: [m('c02'), m('c03'), m('c04'), m('c05'), m('c13'), m('c14'), m('c15'), m('c06'), m('c07')],
      done: ['Dərs 3 · 1-ci hissə tamamlandı', 'Artıq ölkə ilə milləti ayırır, azərbaycanlı, türk və rus sözlərini tanıyırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Ölkə ilə milləti eşidib ayırmaq', tasks: [m('c03'), m('c05'), m('c13'), m('c07')] },
        { group: 'Yazı', text: 'Eşitdiyin milləti yazmaq', tasks: [m('c14')] },
        { group: 'Danışıq', text: 'Millət sözünü düzgün demək', tasks: [m('c15')] },
      ],
      closing: 'Növbəti hissə — gürcü, ingilis, amerikalı və alman.',
    }),
    regroup(src, {
      id: 'a1_en_b3_d3a_2', order: 45, part: 2,
      intro: { id: m('c20'), subtitle: 'Hosteldə və dil klubunda gürcü, ingilis, amerikalı və alman qonaqlarla tanış olursan.',
        goals: [{ icon: 'chat', text: 'Gürcü, ingilis, amerikalı və alman sözlərini tanıya bilirəm.' }, { icon: 'wave', text: 'Millətimi deyə və yaza bilirəm.' }] },
      cards: [m('c08'), m('c10'), m('c11'), m('c12'), n('c02'), n('c03'), n('c04'), n('c05'), n('c06'), n('c07'), n('c14'), m('c09')],
      done: ['Dərs 3 · 2-ci hissə tamamlandı', 'Artıq millətini deyir, yazır, gürcü, ingilis, amerikalı və alman sözlərini tanıyırsan.'],
      goals: [
        { group: 'Tanıma', text: 'Millət sözlərini tanımaq', tasks: [m('c12'), n('c03'), n('c05'), n('c14')] },
        { group: 'Yazı', text: 'Millətini yazmaq', tasks: [m('c10'), m('c11')] },
        { group: 'Danışıq', text: 'Millətini və millət sözünü demək', tasks: [m('c09'), n('c07')] },
      ],
      closing: 'Növbəti hissə — fransız və formada millət sahəsi.',
    }),
    regroup(src, {
      id: 'a1_en_b3_d3b', order: 46, part: 3,
      intro: { id: n('c01'), subtitle: 'Hosteldə qeydiyyat vərəqini doldurur, pasport nəzarətində millətini deyirsən.',
        goals: [{ icon: 'chat', text: 'Fransız sözünü və “Nationality” sualını tanıya bilirəm.' }, { icon: 'bye', text: 'Formada millət sahəsini doldura bilirəm.' }, { icon: 'wave', text: 'Millətim soruşulanda cavab verə bilirəm.' }] },
      cards: [n('c15'), n('c16'), n('c08'), n('c09'), n('c17'), n('c10'), n('c11'), n('c12'), n('c13')],
      done: ['Dərs 3 · 3-cü hissə tamamlandı', 'Artıq formada millətini yazır, millətin soruşulanda cavab verirsən.'],
      goals: [
        { group: 'Tanıma', text: 'Fransız və digər millət sözlərini tanımaq', tasks: [n('c15'), n('c09'), n('c17'), n('c13')] },
        { group: 'Yazı', text: 'Eşitdiyin milləti yazmaq, formada millət sahəsini doldurmaq', tasks: [n('c16'), n('c11')] },
        { group: 'Danışıq', text: 'Millətin soruşulanda cavab vermək', tasks: [n('c12')] },
      ],
      closing: 'Növbəti dərs — “Sən Türkiyədənsən?” kimi suallar və qısa cavablar.',
    }),
  ];
}
