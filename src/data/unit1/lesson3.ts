// Bölmə 1 · Dərs 3 — Adını soruş (What's your name? Nice to meet you. You too.). Spiral: I'm…, Bye.
import type { DesignLesson } from '../designLessonTypes';
import { ex, exact, goal, insteadOf, other, pick } from './build';

const intro = goal(['introduce'], ["I'm [ad]", 'My name is [ad]']);
const askName = goal(['askName'], ["What's your name?"]);
const meet = goal(['meet'], ['You too!', 'Nice to meet you too!']);
const bye = goal(['farewell'], ['Bye!', 'Goodbye!']);
// After “Nice to meet you!” people often write “You too! Bye!” (24 Nov 2026 review).
const byeAfterMeet = goal(['farewell'], ['Bye!', 'Goodbye!', 'You too! Bye!', 'You too! Goodbye!']);

export const lesson3: DesignLesson = {
  id: 'a1_en_b1_v2_d3', order: 3, unit: 1, number: 3, title: 'Adını soruş', section: 'İlk tanışlıq',
  notices: {
    soundFailed: 'Səs açılmadı. Yenidən dinlə və ya mətnlə davam et.',
    unknown: 'Cavabı yoxlaya bilmədim. Bir az fərqli yaz və ya yenidən cəhd et.',
    voiceUnknown: 'Səsini aydın eşitmədim. Yenidən de.',
    micFailed: 'Mikrofon açılmadı. Keçə bilərsən.',
    review: 'Səhv etdiyin tapşırıqlara yeni vəziyyətdə qayıdırıq.',
  },
  cards: [
    {
      type: 'intro', id: 'd3_c01', badge: 'İlk tanışlıq', subtitle: 'İndi başqasının adını öyrənirsən.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Başqasının adını soruşa bilirəm.' },
        { icon: 'wave', text: 'Biri “Nice to meet you” deyəndə “You too” ilə cavab verirəm.' },
      ],
    },
    {
      type: 'choice', id: 'd3_c02', number: 2, title: 'Oxu və anla', why: 'I’m [ad] ilə adını deyir.', hint: 'Qız sual verir, yoxsa özü haqqında nəsə deyir?',
      prompt: 'Qız yazır: “Hi! I’m Sara”\nO nə edir?', options: ['Adını soruşur.', 'Adını deyir.', 'Sağollaşır.'], answer: 'Adını deyir.',
      variants: [
        pick('Adını soruşur.', 'Sual yoxdur — o, adını deyir.', ex('Adını deyir.', '“I’m [ad]” — “Mən [ad]-am” deməkdir, bu sual deyil.', 'I’m + ad = adını demək.', 'Hi! I’m [ad]')),
        pick('Sağollaşır.', 'Hi salamdır, sağollaşma deyil.', ex('Adını deyir.', 'Hi görüşü başladır, sonra “I’m [ad]” ilə adını deyir.', 'I’m + ad = adını demək.', 'Hello! My name is [ad]')),
      ],
      review: {
        title: 'Oxu və anla', why: 'My name is [ad] ilə adını deyir.', hint: 'Oğlan sual verir, yoxsa özü haqqında nəsə deyir?', prompt: 'Oğlan yazır: “Hello! My name is Emil”\nO nə edir?',
        options: ['Sağollaşır.', 'Adını soruşur.', 'Adını deyir.'], answer: 'Adını deyir.',
        variants: [other('O, adını deyir.', ex('Adını deyir.', '“My name is [ad]” — “Mənim adım [ad]” deməkdir.', 'My name is + ad = adını demək.', 'Hi! I’m [ad]'))],
      },
    },
    {
      type: 'word', id: 'd3_c03', number: 3, scenes: ['d3/word-whats-your-name'],
      shortForm: { full: "What is", short: "What's" },
      word: "What's your name?", pronunciation: '/wʌts jʊr neɪm/', reading: 'uats yor neym?', az: 'Adın nədir?',
      notes: ["Cavab: I'm [ad] və ya My name is [ad]"],
      example: "Hi! What's your name?", exampleAz: 'Salam! Adın nədir?',
    },
    {
      type: 'write', id: 'd3_c04', number: 4, title: 'Mesajı qur', why: 'Sual düzgün sırada qurulub.',
      prompt: 'Yeni yoldaşının adını bilmirsən.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: 'Yeni yoldaş', from: 'other', lines: [{ from: 'other', text: 'Hello!', voice: 'strangerM' }] },
      tiles: ['your', 'is', "What's", 'name', 'my', '?'], rule: exact("What's your name?"),
      hint: 'Sual “nə” mənasındakı sözlə başlayır.', hintAssists: false,
      variants: [other('Sıra: What’s + your + name?', ex("What's your name?", '“my” — mənim, “your” — sənin; sən onun adını soruşursan.', 'What’s + your + name?', "Hello! What's your name?"))],
      review: {
        title: 'Mesajı qur', why: 'Sual düzgün sırada qurulub.', prompt: 'Kursdakı yeni qız sənə yazır.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: 'Kursdakı yeni qız', from: 'other', lines: [{ from: 'other', text: 'Hi!', voice: 'strangerF' }] },
        tiles: ['name', "What's", 'my', 'your', 'is', '?'], rule: exact("What's your name?"),
        hint: 'Sual “nə” mənasındakı sözlə başlayır.', hintAssists: false,
        variants: [other('Sıra: What’s + your + name?', ex("What's your name?", '“my” — mənim, “your” — sənin; sən onun adını soruşursan.', 'What’s + your + name?', "Hi! What's your name?"))],
      },
    },
    {
      type: 'choice', id: 'd3_c05', number: 5, title: 'Sözü tamamla', why: '“your” — sənin.', hint: 'Oğlan kimin adını soruşur: öz adını, yoxsa qızın?',
      prompt: 'Oğlan qızın adını soruşur.\nHansı söz çatmır?',
      gap: { voice: 'strangerM', before: "What's", after: 'name?' }, options: ['I', 'your', 'my'], answer: 'your',
      variants: [
        pick('I', '“I” — mən; burada “sənin” lazımdır.', ex('your', '“Sənin adın” deyirik, ona görə “your”.', 'What’s your name?', "Hi! What's your name?")),
        pick('my', '“my” — mənim. O, öz adını soruşmur.', ex('your', 'Qarşı tərəfin adını soruşanda “your” deyilir.', 'What’s your name?', "Hello! What's your name?")),
      ],
      review: {
        title: 'Sözü tamamla', why: '“your” — sənin.', hint: 'Qız kimin adını soruşur: öz adını, yoxsa oğlanın?', prompt: 'Qız oğlanın adını soruşur.\nHansı söz çatmır?',
        gap: { voice: 'strangerF', before: "Hi! What's", after: 'name?' }, options: ['my', 'you', 'your'], answer: 'your',
        variants: [other('Burada “sənin” — your lazımdır.', ex('your', 'Qarşı tərəfin adını soruşanda “your” deyilir.', 'What’s your name?', "What's your name?"))],
      },
    },
    {
      type: 'word', id: 'd3_c06', number: 6, scenes: ['d3/word-nice-to-meet'],
      word: 'Nice to meet you.', pronunciation: '/naɪs tə mit ju/', reading: 'nays tu mit yu', az: 'Tanış olduğuma şadam.',
      notes: ['Adları deyəndən sonra deyilir.'],
      example: "I'm [ad]. Nice to meet you!", exampleAz: 'Mən [ad]-am. Tanış olduğuma şadam!',
    },
    {
      type: 'word', id: 'd3_c06b', number: 7, scenes: ['d3/word-you-too'],
      word: 'You too.', pronunciation: '/ju tu/', reading: 'yu tu', az: 'Mən də.',
      notes: ['“Nice to meet you”ya qısa cavabdır.'],
      example: 'Nice to meet you! — You too!', exampleAz: 'Tanış olduğuma şadam! — Mən də!',
    },
    {
      type: 'voice', id: 'd3_c07', number: 7, title: 'Dinlə və təkrarla', why: 'İfadə axıcı səsləndi.',
      prompt: 'İfadəni dinlə, sonra eyni cür de.', audio: 'Nice to meet you.', repeat: { stress: 'meet', note: 'Vurğu “meet” sözünə düşür.', reading: 'nays tu mit yu' },
      rule: exact('Nice to meet you'),
      variants: [other('Bir daha dinlə və yavaş de.', ex('Nice to meet you.', '“to” zəif və qısa deyilir, “meet” güclü.', 'Vurğu “meet” sözünə düşür.', 'Nice to MEET you.'))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Sual axıcı səsləndi.', prompt: 'Sualı dinlə, sonra eyni cür de.', audio: "What's your name?", repeat: { stress: 'name', note: 'Səs sonda bir az enir.', reading: 'uats yor neym?' },
        rule: exact("What's your name"),
        variants: [other('Bir daha dinlə və yavaş de.', ex("What's your name?", '“What’s” bir hecadır: “wats”.', 'Vurğu “name” sözünə düşür.', "What's your NAME?"))],
      },
    },
    {
      type: 'choice', id: 'd3_c08', number: 8, title: 'Dinlə və seç', why: 'You too — “Mən də”.', hint: 'Oğlan tanışlığın xoş sözünü dedi — ona necə cavab verilir?',
      prompt: 'Oğlan adını dedi və sənə deyir.\nNecə cavab verərsən?', audio: 'Nice to meet you!', options: ['Goodbye!', 'You too!', "What's your name?"], answer: 'You too!',
      variants: [
        pick('Goodbye!', 'Tanışlıq yeni başladı, hələ sağollaşmırsan.', ex('You too!', '“Nice to meet you” tanışlığın xoş sözüdür, cavabı “You too!” olur.', 'Nice to meet you → You too!', 'Nice to meet you! — You too!')),
        pick("What's your name?", 'Oğlan sual vermədi, xoş söz dedi.', ex('You too!', 'Oğlan “Nice to meet you!” dedi — buna “You too!” cavabdır.', 'Nice to meet you → You too!', 'Nice to meet you! — You too!')),
      ],
      review: {
        title: 'Dinlə və seç', why: 'You too — “Mən də”.', hint: 'Qız tanışlığın xoş sözünü dedi — ona necə cavab verilir?', prompt: 'Qız adını dedi və sənə deyir.\nNecə cavab verərsən?', audio: 'Nice to meet you!', options: ['You too!', 'My name is [ad]', 'Hi!'], answer: 'You too!',
        variants: [other('Burada “Mən də” deyirsən.', ex('You too!', '“Nice to meet you”ya qısa cavab “You too!”dur.', 'Nice to meet you → You too!', 'Nice to meet you! — You too!'))],
      },
    },
    {
      type: 'write', id: 'd3_c09', number: 9, title: 'Adını yaz', why: 'Sualı başa düşdün və adını dedin.', hint: 'Dərs 2-də adını necə deyirdin, onu xatırla.',
      prompt: 'Qız mesajda adını yazıb soruşur: “Hi! I’m Nina. What’s your name?”\nAdını yaz.', placeholder: 'Cavabını yaz', rule: intro,
      variants: [
        insteadOf('askName', 'O artıq soruşdu — sən cavab verirsən.', ex("I'm [ad] / My name is [ad]", 'Qız artıq soruşdu, sən isə adını deyirsən.', 'What’s your name? → I’m [ad]', "My name is [ad]")),
        other('Adını I’m və ya My name is ilə de.', ex("I'm [ad] / My name is [ad]", '“What’s your name?” sualına cavab adındır.', 'What’s your name? → I’m [ad]', "I'm [ad]")),
      ],
      review: {
        title: 'Adını yaz', why: 'Sualı başa düşdün və adını dedin.', hint: 'Dərs 2-də adını necə deyirdin, onu xatırla.', prompt: 'İdman zalında gördüyün oğlan mesajda soruşur: “Hello! What’s your name?”\nAdını yaz.', placeholder: 'Cavabını yaz', rule: intro,
        variants: [other('Adını I’m və ya My name is ilə de.', ex("I'm [ad] / My name is [ad]", '“What’s your name?” sualına cavab adındır.', 'What’s your name? → My name is [ad]', "I'm [ad]"))],
      },
    },
    {
      type: 'match', id: 'd3_c13', number: 13, title: 'Kim nə dedi?', why: 'Tanışlığın üç cümləsini tanıdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.',
      prompt: 'Tanışlıq söhbəti.\nHər cümləyə mənasını qoş.',
      rows: [{ en: "What's your name?", az: 'Adın nədir?', from: 'other', voice: 'strangerM' }, { en: 'Nice to meet you.', az: 'Tanış olduğuma şadam.' }, { en: 'You too.', az: 'Mən də.', from: 'me' }],
      extra: ['Hələlik!'],
      variants: [other('Bir cümlənin mənası yerində deyil.', ex('What’s your name? — Adın nədir?; Nice to meet you. — Tanış olduğuma şadam.; You too. — Mən də.', 'Əvvəl ad soruşulur, sonra xoş söz deyilir və ona cavab verilir.', 'Nice to meet you. — tanışlığın xoş sözü; You too. — ona cavab.', "What's your name? I'm [ad]. Nice to meet you! — You too!"))],
      review: {
        title: 'Kim nə dedi?', why: 'Tanışlığın cümlələrini tanıdın.', hint: 'Əvvəl ən əmin olduğun cümləni yerinə qoy.', prompt: 'Başqa tanışlıq.\nHər cümləyə mənasını qoş.',
        rows: [{ en: 'Hi!', az: 'Salam!' }, { en: 'My name is [ad]', az: 'Mənim adım [ad]-dır.', from: 'other', voice: 'strangerM' }, { en: 'Nice to meet you.', az: 'Tanış olduğuma şadam.' }],
        extra: ['Mən də.'],
        variants: [other('Bir cümlənin mənası yerində deyil.', ex('Hi! — Salam!; My name is [ad] — Mənim adım [ad]-dır.; Nice to meet you. — Tanış olduğuma şadam.', 'Hi salam verir, My name is adını deyir, Nice to meet you isə xoş sözdür.', 'My name is [ad] — adını demək; Nice to meet you. — xoş söz.', 'Hi! My name is [ad]. Nice to meet you!'))],
      },
    },
    {
      type: 'voice', id: 'd3_c10', number: 10, title: 'Adını soruş', why: 'Adı düzgün soruşdun.', hint: 'Bu dərsin əvvəlində öyrəndiyin ad sualını xatırla.',
      prompt: 'Yeni tanışın deyir: “Hi!”\nOnun adını soruş.', rule: askName, reply: "I'm Mina. Nice to meet you!",
      variants: [other('Adı soruşmaq üçün sual lazımdır.', ex("What's your name?", 'Adını demək yox, onun adını soruşmaq lazımdır.', 'What’s your name?', "Hi! What's your name?"))],
      review: {
        title: 'Adını soruş', why: 'Adı düzgün soruşdun.', hint: 'Bu dərsin əvvəlində öyrəndiyin ad sualını xatırla.', prompt: 'Kursda yeni oğlan var.\nOnun adını soruş.', rule: askName, reply: "I'm Murad. Nice to meet you!",
        variants: [other('Adı soruşmaq üçün sual lazımdır.', ex("What's your name?", 'Sən onun adını öyrənmək istəyirsən.', 'What’s your name?', "Hello! What's your name?"))],
      },
    },
    {
      type: 'voice', id: 'd3_c11', number: 11, title: 'Tanışlığa cavab ver', why: 'Tanışlığa xoş cavab verdin.', hint: 'Xoş sözə “Mən də” mənasında qısa cavab ver.',
      prompt: 'Yeni tanışın adını dedi və deyir: “Nice to meet you!”\nCavab ver.', audio: 'Nice to meet you!', rule: meet,
      variants: [other('Qısa cavab: You too!', ex('You too! / Nice to meet you too!', 'Xoş sözə xoş cavab verilir.', 'Nice to meet you → You too!', 'You too!'))],
      review: {
        title: 'Tanışlığa cavab ver', why: 'Tanışlığa xoş cavab verdin.', hint: 'Xoş sözə “Mən də” mənasında qısa cavab ver.', prompt: 'Yeni yoldaşın adını dedi və deyir: “Nice to meet you!”\nCavab ver.', audio: 'Nice to meet you!', rule: meet,
        variants: [other('Qısa cavab: You too!', ex('You too! / Nice to meet you too!', 'Xoş sözə xoş cavab verilir.', 'Nice to meet you → You too!', 'Nice to meet you too!'))],
      },
    },
    {
      type: 'write', id: 'd3_c12', number: 12, title: 'Söhbəti bitir', why: 'Yazışmanı sağollaşma ilə bitirdin.', hint: 'Dərs 1-in sağollaşma sözlərini xatırla.',
      prompt: 'Yazışma bitir, sən çıxırsan.\nMesajla sağollaş.', placeholder: 'Cavabını yaz',
      chat: { partner: 'Yeni tanış', from: 'other', lines: [{ from: 'other', text: 'Nice to meet you!', voice: 'strangerF' }] }, rule: byeAfterMeet,
      variants: [
        insteadOf('greet', 'Gedirsən — salam yox, sağollaşma.', ex('Bye! / Goodbye!', 'Hello və Hi görüşü başladır, sən isə gedirsən.', 'Ayrılarkən: Bye! / Goodbye!', 'Bye!')),
        other('Sağollaşma ifadəsi yaz.', ex('Bye! / Goodbye!', 'Görüş bitir, sağollaşırsan.', 'Ayrılarkən: Bye! / Goodbye!', 'Goodbye!')),
      ],
      review: {
        title: 'Söhbəti bitir', why: 'Yazışmanı sağollaşma ilə bitirdin.', hint: 'Dərs 1-in sağollaşma sözlərini xatırla.', prompt: 'Dostunla yazışma bitir.\nMesajla sağollaş.', placeholder: 'Cavabını yaz',
        chat: { partner: 'Dostun', from: 'B', lines: [{ from: 'B', text: 'Bye!' }] }, rule: bye,
        variants: [other('Sağollaşma ifadəsi yaz.', ex('Bye! / Goodbye!', 'Görüş bitir, sağollaşırsan.', 'Ayrılarkən: Bye! / Goodbye!', 'Bye!'))],
      },
    },
  ],
  result: {
    done: ['Dərs 3 tamamlandı', 'Artıq adı soruşub tanışlığa cavab verə bilirsən.'],
    incomplete: 'Dərs tam bitmədi. Yoxlanmayan tapşırıqlara sonra qayıda bilərsən.',
    goals: [
      { group: 'Tanıma', text: 'Ad sualını və cavabını tanımaq', tasks: ['d3_c02', 'd3_c05', 'd3_c08'] },
      { group: 'Yazı', text: 'Ad sualını qurmaq və cavab vermək', tasks: ['d3_c04', 'd3_c09', 'd3_c12'] },
      { group: 'Danışıq', text: 'Adı soruşmaq və tanışlığa cavab vermək', tasks: ['d3_c10', 'd3_c11'] },
    ],
    closing: 'Növbəti dərsdə “Necəsən?” soruşacaqsan.', button: 'Ana səhifəyə qayıt',
    technical: 'Səs problemi oldu. Bu hissə yoxlanmadı.', unverified: 'Yoxlanmadı',
  },
  vocabulary: [
    { word: "What's your name?", translation: 'Adın nədir?', example: "Hi! What's your name?", exampleAz: 'Salam! Adın nədir?', usageNote: 'What’s = What is.', pronunciation: '/wʌts jʊr neɪm/', teachCard: 'd3_c03' },
    { word: 'Nice to meet you', translation: 'Tanış olduğuma şadam', example: 'Nice to meet you!', exampleAz: 'Tanış olduğuma şadam!', usageNote: 'Tanış olanda deyilir.', pronunciation: '/naɪs tə mit ju/', teachCard: 'd3_c06' },
    { word: 'You too', translation: 'Mən də', example: 'You too!', exampleAz: 'Mən də!', usageNote: '“Nice to meet you”ya cavab.', pronunciation: '/ju tu/', teachCard: 'd3_c06b' },
  ],
};
