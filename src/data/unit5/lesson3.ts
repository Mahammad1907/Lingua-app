// Bölmə 5 · Dərs 3 — Telefonum haradadır? (Where's my phone? · It's on the table. · It's under the chair. · Here it is!)
// docs/BOLME_5_XERITESI.md. “Tələsik gün”: ertəsi gün səhər İloranın evi — İlora tələsir, Tessa yenə qonaqdır, sən də
// oradasan; Lamir yalnız mesajla yazır.
// Götürür → Əlavə edir: Dərs 1–2-nin əşyaları və “What's that? — It's a …”, Dərs 2-nin pul kisəsi (İlora kafedə götürmüşdü),
// Bölmə 3-ün Where's…? → indi yer: on, under (kartda), in — yeni mənası (içində) 3b-nin izah kartında.
// Kart: 3a — Where's my phone? · It's on the table. · It's under the chair. · 3b — Here it is!
// Vurğu: 3a — table (kartdan əvvəl) · 3b — box · bed. İzah (3b): in / on / under — ingiliscə sözdən əvvəl.
// Tipik səhvlər: “It's in the table” (-da = on/in), “It's on table” (the atılır), “Where my phone?”, “Where is my phone is?”.
import type { DesignLesson, ExplainCard, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const SECTION = 'Əşyalar və rənglər';
/** The characters' names as speech recognition may write them (src/config/characters.ts `heard`). */
const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;

/** Asking where one's thing is: “Where's my phone?” / “Where is my phone?” (also with “Sorry”, “Excuse me” or a name). */
const whereIs = (thing: string) =>
  String.raw`^(?:(?:hi|oh|sorry|excuse\s+me|${NAMES})[,!.]?\s*)?where(?:'s|\s+is)\s+my\s+${thing}(?:[,\s]+${NAMES})?\s*\??$`;
/** Saying where a thing is: “It's on the table.”, “On the table.”, “Your/The key is on the table.”, “Oh, it's on the table, Ilora.” */
const isAt = (prep: 'on' | 'under' | 'in', place: string, thing: string) =>
  String.raw`^(?:(?:oh|look|yes)[,!.]?\s*)?(?:(?:it's|it\s+is|(?:your|the)\s+${thing}\s+is|it's\s+here|it\s+is\s+here)[,\s]+)?${prep}\s+the\s+${place}(?:[,\s]+${NAMES})?\s*[.!]?$`;
/** Handing over a found thing: “Here it is!” (also “It's here!”, “Oh, here it is!”, “Here it is, Ilora!”). */
const HERE = String.raw`^(?:(?:oh|look|yes|${NAMES})[,!.]?\s*)?(?:here\s+it\s+is|it's\s+here|it\s+is\s+here)(?:[,\s]+${NAMES})?\s*[.!]?$`;

const whereMistakes = (thing: string): Variant[] => [
  { match: { pattern: String.raw`^where\s+my\b` }, short: 'Sualda is lazımdır: Where’s my…?',
    explain: ex(`Where's my ${thing}?`, 'Azərbaycancada “haradadır” bir sözdür; ingiliscə is ayrıca gəlir: Where’s = Where is.', `Where's my ${thing}? — düzdür; Where my ${thing}? — olmur.`, `Where's my ${thing}?`), kind: 'question' as const },
  { match: { pattern: String.raw`^where(?:'s|\s+is)\s+my\s+\p{L}+\s+is\b` }, short: 'is bir dəfə deyilir.',
    explain: ex(`Where's my ${thing}?`, 'Where’s-in içində is artıq var; cümlənin sonunda yenə is gəlmir.', `Where's my ${thing}? — düzdür; Where is my ${thing} is? — olmur.`, `Where's my ${thing}?`), kind: 'be' as const },
  { match: { pattern: String.raw`^what(?:'s|\s+is)\b` }, short: 'Yeri Where’s ilə soruşurlar.',
    explain: ex(`Where's my ${thing}?`, 'What’s — nədir; harada olduğunu Where’s ilə soruşursan.', `Where's my ${thing}? — harada; What's this? — nə.`, `Where's my ${thing}?`), kind: 'question' as const },
];
/** Typical mistakes when saying where a thing is (`prep` the right word, `az` its meaning: üstündə / altında / içində). */
const placeMistakes = (prep: 'on' | 'under' | 'in', place: string, model: string, example: string): Variant[] => [
  { match: { pattern: String.raw`\b(?:on|under|in|at)\s+${place}\b` }, short: `${place}-dən əvvəl the lazımdır.`,
    explain: ex(model, `Hər iki tərəfin bildiyi əşyadan əvvəl the gəlir: ${prep} the ${place}.`, `${prep} the ${place} — düzdür; ${prep} ${place} — olmur.`, example), kind: 'article' as const },
  ...(prep !== 'in' ? [{ match: { pattern: String.raw`\bin\s+the\s+${place}\b` }, short: `in — içində; burada ${prep} lazımdır.`,
    explain: ex(model, `Azərbaycancada “-da” həm üstündə, həm içində ola bilir; ingiliscə üstündə — on, altında — under, içində — in.`, `${prep} the ${place} — düzdür; in the ${place} — içində deməkdir.`, example), kind: 'preposition' as const }] : []),
  ...(prep !== 'on' ? [{ match: { pattern: String.raw`\bon\s+the\s+${place}\b` }, short: `on — üstündə; burada ${prep} lazımdır.`,
    explain: ex(model, `on — üstündə deməkdir; əşya ${prep === 'in' ? 'içindədir' : 'altındadır'}.`, `${prep} the ${place} — düzdür; on the ${place} — üstündə deməkdir.`, example), kind: 'preposition' as const }] : []),
  ...(prep !== 'under' ? [{ match: { pattern: String.raw`\bunder\s+the\s+${place}\b` }, short: `under — altında; burada ${prep} lazımdır.`,
    explain: ex(model, `under — altında deməkdir; əşya ${prep === 'in' ? 'içindədir' : 'üstündədir'}.`, `${prep} the ${place} — düzdür; under the ${place} — altında deməkdir.`, example), kind: 'preposition' as const }] : []),
];
const hereMistakes: Variant[] = [
  { match: { pattern: String.raw`^here\s+is\s+it\b|^here\s+is\s*[.!]?$` }, short: 'Sıra belədir: Here it is!',
    explain: ex('Here it is!', 'Tapdığını verəndə əvvəl here, sonra it is gəlir.', 'Here it is! — düzdür; Here is it! — olmur.', "Where's my key? — Here it is!"), kind: 'order' as const },
];

export const lesson3: DesignLesson = {
  id: 'a1_en_b5_d3', order: 80, unit: 5, number: 3, part: 1, title: 'Telefonum haradadır?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d3_c01', badge: SECTION, subtitle: 'Ertəsi gün səhər. {G} işə tələsir, amma telefonunu tapa bilmir. {F} yenə qonaqdır, sən də oradasan — birlikdə axtarırsınız.', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'İtən əşyanın harada olduğunu soruşa bilirəm.' },
        { icon: 'wave', text: 'Əşyanın masanın üstündə və ya stulun altında olduğunu deyə bilirəm.' },
        { icon: 'bye', text: 'Masa və stul sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'choice', id: 'u5d3_c02', speaker: 'G', number: 2, title: 'Sual nə idi?', why: 'It’s a table! — What’s that? sualının cavabıdır.', hint: 'Cavabda əşya var — sual adam, ad, yoxsa əşya haqqında idi?',
      prompt: '{F} küncdəki balaca, qəribə masanı göstərir. {G} gülüb deyir: “It\'s a table!”\n{F} bundan əvvəl nə soruşmuşdu?',
      options: ["What's that?", "Who's that?", "What's your name?"], answer: "What's that?",
      variants: [
        pick("Who's that?", 'Who’s that? adamı soruşur.', ex("What's that?", 'Cavabda əşya var — masa; uzaqdakı əşyanı What’s that? ilə soruşurlar.', "What's that? — It's a table! ; Who's that? — adam.", "What's that? — It's a table!"), 'question'),
        pick("What's your name?", 'Bu, ad sualıdır.', ex("What's that?", 'Ad soruşana I’m… ilə cavab verirlər; It’s a table! əşyanın nə olduğunu deyir.', "What's that? — It's a table! ; What's your name? — I'm Tom.", "What's that? — It's a table!"), 'reply'),
      ],
      review: {
        speaker: 'B', title: 'Sual nə idi?', why: 'It’s my table. — What’s that? sualının cavabıdır.', hint: 'Cavabda əşya var — sual adam, ad, yoxsa əşya haqqında idi?',
        prompt: 'Kafedə {B} pəncərənin yanındakı masanı göstərib deyir: “It\'s my table.”\n{F} bundan əvvəl nə soruşmuşdu?',
        options: ["What's your name?", "What's that?", "Who's that?"], answer: "What's that?",
        variants: [
          pick("Who's that?", 'Who’s that? adamı soruşur.', ex("What's that?", 'Cavabda əşya var — masa; uzaqdakı əşyanı What’s that? ilə soruşurlar.', "What's that? — It's my table. ; Who's that? — adam.", "What's that? — It's my table."), 'question'),
          pick("What's your name?", 'Bu, ad sualıdır.', ex("What's that?", 'Ad soruşana I’m… ilə cavab verirlər; It’s my table. əşyanın kimin olduğunu deyir.', "What's that? — It's my table. ; What's your name? — I'm Tom.", "What's that? — It's my table."), 'reply'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d3_c03', number: 3, scenes: ['mascot/ask'],
      word: "Where's my phone?", pronunciation: '/wɛrz maɪ foʊn/', reading: 'uerz may foun?', az: 'Telefonum haradadır?',
      shortForm: { full: 'Where is', short: "Where's" },
      structure: ["Where's my + əşya?"],
      notes: ['Where’s — haradadır. where w ilə deyilir: “uer”, “ver” yox.'],
      example: "Where's my phone? — It's here.", exampleAz: 'Telefonum haradadır? — Buradadır.',
    },
    {
      type: 'choice', id: 'u5d3_c04', heard: { who: 'G' }, number: 4, title: 'Dinlə və anla', why: 'Where’s my phone? — telefonun harada olduğunu soruşur.', hint: 'Sualın ilk sözünə qulaq as: əşyanın nə olduğu, kimin olduğu, yoxsa yeri soruşulur?',
      prompt: '{G} səndən nəsə soruşur.\nO nə soruşur?', audio: "Where's my phone?",
      options: ['Telefonum haradadır?', 'Bu sənin telefonundur?', 'Bu nədir?'], answer: 'Telefonum haradadır?',
      variants: [
        pick('Bu sənin telefonundur?', 'Səsdə Is this your yoxdur.', ex('Telefonum haradadır?', 'Səsdə Where’s my phone? var — yer soruşulur; “sənindir?” sualı Is this your… ilə başlayır.', "Where's my phone? — harada; Is this your phone? — sənindir?", "Where's my phone?"), 'hearing'),
        pick('Bu nədir?', 'Səsdə What’s yoxdur.', ex('Telefonum haradadır?', 'Səs Where’s ilə başlayır — harada olduğu soruşulur, nə olduğu yox.', "Where's my phone? — harada; What's this? — nə.", "Where's my phone?"), 'hearing'),
      ],
      review: {
        heard: { who: 'B' }, title: 'Dinlə və anla', why: 'Where’s my bag? — çantanın harada olduğunu soruşur.', hint: 'Sualın ilk sözünə qulaq as: əşyanın nə olduğu, kimin olduğu, yoxsa yeri soruşulur?',
        prompt: 'Kafedə {B} səndən nəsə soruşur.\nO nə soruşur?', audio: "Where's my bag?",
        options: ['Bu sənin çantandır?', 'Çantam haradadır?', 'Bu nədir?'], answer: 'Çantam haradadır?',
        variants: [
          pick('Bu sənin çantandır?', 'Səsdə Is this your yoxdur.', ex('Çantam haradadır?', 'Səsdə Where’s my bag? var — yer soruşulur; “sənindir?” sualı Is this your… ilə başlayır.', "Where's my bag? — harada; Is this your bag? — sənindir?", "Where's my bag?"), 'hearing'),
          pick('Bu nədir?', 'Səsdə What’s yoxdur.', ex('Çantam haradadır?', 'Səs Where’s ilə başlayır — harada olduğu soruşulur, nə olduğu yox.', "Where's my bag? — harada; What's this? — nə.", "Where's my bag?"), 'hearing'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d3_c05', number: 5, scenes: ['mascot/point'],
      word: "It's on the table.", pronunciation: '/ɪts ɑn ðə ˈteɪbəl/', reading: 'its on **th**ə teybl', az: 'Masanın üstündədir.',
      structure: ["It's on the + əşya."],
      notes: ['on — üstündə. Azərbaycancada sözün sonunda gəlir (masanın üstündə), ingiliscə sözdən əvvəl: on the table.'],
      example: "Where's my phone? — It's on the table.", exampleAz: 'Telefonum haradadır? — Masanın üstündədir.',
    },
    {
      type: 'choice', id: 'u5d3_c06', number: 6, title: 'Söhbəti tamamla', why: 'Telefon masanın üstündədir: on the table.', hint: 'Telefon masanın üstündədir, içində deyil — “üstündə” hansı sözdür?',
      prompt: '{F} {G:gen} telefonunu masanın üstündə görür.\nHansı söz çatmır?',
      dialog: [{ from: 'G', text: "Where's my phone?" }],
      gap: { speaker: 'F', before: "It's", after: 'the table.' },
      options: ['on', 'in', 'at'], answer: 'on',
      variants: [
        pick('in', 'Masanın üstü üçün on deyilir.', ex('on', 'Əşya masanın üstündədirsə, on the table deyirsən.', "It's on the table. — düzdür; It's in the table. — burada olmur.", "It's on the table."), 'preposition'),
        pick('at', 'Masanın üstü üçün on deyilir.', ex('on', 'Əşya masanın üstündədirsə, on the table deyirsən.', "It's on the table. — düzdür; It's at the table. — burada olmur.", "It's on the table."), 'preposition'),
      ],
      review: {
        title: 'Söhbəti tamamla', why: 'Fincan masanın üstündədir: on the table.', hint: 'Fincan masanın üstündədir, içində deyil — “üstündə” hansı sözdür?',
        prompt: 'Kafedə {G} {B:gen} fincanını masanın üstündə görür.\nHansı söz çatmır?',
        dialog: [{ from: 'B', text: "Where's my cup?" }],
        gap: { speaker: 'G', before: "It's", after: 'the table.' },
        options: ['at', 'on', 'in'], answer: 'on',
        variants: [
          pick('in', 'Masanın üstü üçün on deyilir.', ex('on', 'Əşya masanın üstündədirsə, on the table deyirsən.', "It's on the table. — düzdür; It's in the table. — burada olmur.", "It's on the table."), 'preposition'),
          pick('at', 'Masanın üstü üçün on deyilir.', ex('on', 'Əşya masanın üstündədirsə, on the table deyirsən.', "It's on the table. — düzdür; It's at the table. — burada olmur.", "It's on the table."), 'preposition'),
        ],
      },
    },
    {
      type: 'word', id: 'u5d3_c07', number: 7, scenes: ['mascot/point'],
      word: "It's under the chair.", pronunciation: '/ɪts ˈʌndər ðə tʃɛr/', reading: 'its andır **th**ə çer', az: 'Stulun altındadır.',
      structure: ["It's under the + əşya."],
      notes: ['under — altında, chair — stul. under da sözdən əvvəl gəlir: under the chair.'],
      example: "Where's my bag? — It's under the chair.", exampleAz: 'Çantam haradadır? — Stulun altındadır.',
    },
    {
      type: 'choice', id: 'u5d3_c08', speaker: 'F', number: 8, title: 'Səhnədə tap', why: 'under the chair — stulun altında.', hint: 'Tessanın cümləsində iki söz vacibdir: harada (üstündə/altında) və nəyin (masa/stul).',
      prompt: '{G} indi çantasını axtarır. {F} deyir: “It\'s under the chair.”\nÇanta haradadır? Səhnədə toxun.',
      options: ['masanın üstü', 'stulun altı', 'masanın altı'], answer: 'stulun altı',
      drawn: { scene: 'room', spots: [
        { option: 'masanın üstü', pin: [84, 58], ring: [84, 76, 44, 14] },
        { option: 'stulun altı', pin: [220, 150], ring: [220, 142, 30, 22] },
        { option: 'masanın altı', pin: [84, 140], ring: [84, 134, 40, 24] }] },
      variants: [
        pick('masanın üstü', 'under — altında, on — üstündə.', ex('stulun altı', 'Cümlədə under var — altında; chair — stul.', 'under the chair — stulun altında; on the table — masanın üstündə.', "It's under the chair."), 'preposition'),
        pick('masanın altı', 'chair — stul, table — masa.', ex('stulun altı', 'Cümlədə chair var — stul; under — altında.', 'under the chair — stulun altında; under the table — masanın altında.', "It's under the chair."), 'meaning'),
      ],
      review: {
        speaker: 'G', title: 'Səhnədə tap', why: 'on the table — masanın üstündə.', hint: 'Cümlədə iki söz vacibdir: harada (üstündə/altında) və nəyin (masa/stul).',
        prompt: 'Kafedə {B} açarını axtarır. {G} deyir: “It\'s on the table.”\nAçar haradadır? Səhnədə toxun.',
        options: ['stulun altı', 'masanın altı', 'masanın üstü'], answer: 'masanın üstü',
        drawn: { scene: 'room', spots: [
          { option: 'masanın üstü', pin: [84, 58], ring: [84, 76, 44, 14] },
          { option: 'stulun altı', pin: [220, 150], ring: [220, 142, 30, 22] },
          { option: 'masanın altı', pin: [84, 140], ring: [84, 134, 40, 24] }] },
        variants: [
          pick('stulun altı', 'on — üstündə, table — masa.', ex('masanın üstü', 'Cümlədə on var — üstündə; table — masa.', 'on the table — masanın üstündə; under the chair — stulun altında.', "It's on the table."), 'preposition'),
          pick('masanın altı', 'on — üstündə, under — altında.', ex('masanın üstü', 'Cümlədə on var — üstündə, under yox.', 'on the table — masanın üstündə; under the table — masanın altında.', "It's on the table."), 'preposition'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d3_c09', speaker: 'G', number: 9, title: 'Səslə cavab', why: 'Açarın yerini dedin: It’s on the table.', hint: 'Açar masanın üstündədir: əvvəl “üstündə” sözü, sonra the və masa.',
      prompt: '{G} indi açarını axtarır və səndən soruşur. Sən açarı görürsən — masanın üstündədir.\nCavab ver.', audio: "Where's my key?", reply: 'Thank you!',
      rule: said(isAt('on', 'table', 'key'), "It's on the table."),
      variants: [...placeMistakes('on', 'table', "It's on the table.", "Where's my key? — It's on the table."), other("It's on the table.", ex("It's on the table.", 'Yeri It’s on the + əşya ilə deyirsən.', "It's on the table. — üstündə; It's under the chair. — altında.", "Where's my key? — It's on the table."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Çantanın yerini dedin: It’s under the chair.', hint: 'Çanta stulun altındadır: əvvəl “altında” sözü, sonra the və stul.',
        prompt: 'Kafedə {B} çantasını axtarır və səndən soruşur. Sən çantanı görürsən — stulun altındadır.\nCavab ver.', audio: "Where's my bag?", reply: 'Thanks!',
        rule: said(isAt('under', 'chair', 'bag'), "It's under the chair."),
        variants: [...placeMistakes('under', 'chair', "It's under the chair.", "Where's my bag? — It's under the chair."), other("It's under the chair.", ex("It's under the chair.", 'Yeri It’s under the + əşya ilə deyirsən.', "It's under the chair. — altında; It's on the table. — üstündə.", "Where's my bag? — It's under the chair."))],
      },
    },
    {
      type: 'write', id: 'u5d3_c10', number: 10, title: 'Mesaj yaz', why: 'Çətirinin harada olduğunu soruşdun: Where’s my umbrella?', hint: 'Sual “harada” sözü ilə başlayır, sonra “mənim”.',
      prompt: 'Çətirini tapa bilmirsən. Dünən kafedə {B} ilə idin. {B} sənə yazıb.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: 'Hi!' }], reply: "It's in my bag!" },
      tiles: ["Where's", 'my', 'umbrella', '?', 'What', 'is'], rule: said(whereIs('umbrella'), "Where's my umbrella?", 'Where is my umbrella?'),
      variants: [...whereMistakes('umbrella'), other("Where's my umbrella?", ex("Where's my umbrella?", 'Əvvəl Where’s, sonra my və əşya.', "Where's my umbrella? — harada; What's this? — nə.", "Where's my umbrella?"))],
      review: {
        title: 'Mesaj yaz', why: 'Açarının harada olduğunu soruşdun: Where’s my key?', hint: 'Sual “harada” sözü ilə başlayır, sonra “mənim”.',
        prompt: 'Açarını tapa bilmirsən. Dünən {F} ilə kafedə idin. {F} sənə yazıb.\nSözlərdən sual qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Hi!' }], reply: "It's on the table!" },
        tiles: ['is', 'key', 'my', "Where's", 'What', '?'], rule: said(whereIs('key'), "Where's my key?", 'Where is my key?'),
        variants: [...whereMistakes('key'), other("Where's my key?", ex("Where's my key?", 'Əvvəl Where’s, sonra my və əşya.', "Where's my key? — harada; What's this? — nə.", "Where's my key?"))],
      },
    },
    {
      type: 'voice', id: 'u5d3_c11', replyBy: 'G', number: 11, title: 'Səslə soruş', why: 'Telefonunun harada olduğunu soruşdun: Where’s my phone?', hint: 'Sualı “harada” sözü ilə başla, sonra “mənim telefonum”.',
      prompt: 'İndi sən öz telefonunu tapa bilmirsən. {G} yanındadır.\n{G:abl} telefonunun harada olduğunu soruş.', reply: "It's under the chair!",
      rule: said(whereIs('phone'), "Where's my phone?"),
      variants: [...whereMistakes('phone'), other("Where's my phone?", ex("Where's my phone?", 'Yeri Where’s my + əşya? ilə soruşursan.', "Where's my phone? — harada; Is this your phone? — sənindir?", "Where's my phone?"))],
      review: {
        replyBy: 'F', title: 'Səslə soruş', why: 'Çantanın harada olduğunu soruşdun: Where’s my bag?', hint: 'Sualı “harada” sözü ilə başla, sonra “mənim çantam”.',
        prompt: 'Kafedə öz çantanı tapa bilmirsən. {F} yanındadır.\n{F:abl} çantanın harada olduğunu soruş.', reply: "It's on the chair!",
        rule: said(whereIs('bag'), "Where's my bag?"),
        variants: [...whereMistakes('bag'), other("Where's my bag?", ex("Where's my bag?", 'Yeri Where’s my + əşya? ilə soruşursan.', "Where's my bag? — harada; Is this your bag? — sənindir?", "Where's my bag?"))],
      },
    },
  ],
  result: {
    done: ['Dərs 3 · 1-ci hissə tamamlandı', 'Artıq itən əşyanı soruşur və yerini deyirsən: Where’s my phone? — It’s on the table.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Sualı eşidib başa düşmək, çatışmayan sözü və yeri səhnədə tapmaq', tasks: ['u5d3_c02', 'u5d3_c04', 'u5d3_c06', 'u5d3_c08'] },
      { group: 'Yazı', text: 'Mesajla əşyanın harada olduğunu soruşmaq', tasks: ['u5d3_c10'] },
      { group: 'Danışıq', text: 'Yeri soruşmaq və demək', tasks: ['u5d3_c09', 'u5d3_c11'] },
    ],
    closing: 'Növbəti hissə — içində: qutu, çarpayı və “Budur!”', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'table', translation: 'masa, stol', reading: 'teybl', example: "It's a table!", exampleAz: 'Bu, masadır!', usageNote: 'a table — t səsi ilə başlayır.', pronunciation: '/ˈteɪbəl/', teachCard: 'u5d3_c02' },
    { word: "Where's my phone?", translation: 'Telefonum haradadır?', example: "Where's my phone? — It's here.", exampleAz: 'Telefonum haradadır? — Buradadır.', usageNote: 'where — w ilə: “uer”.', pronunciation: '/wɛrz maɪ foʊn/', teachCard: 'u5d3_c03' },
    { word: "It's on the table.", translation: 'Masanın üstündədir.', example: "Where's my phone? — It's on the table.", exampleAz: 'Telefonum haradadır? — Masanın üstündədir.', usageNote: 'on — üstündə; sözdən əvvəl gəlir, the unudulmur.', pronunciation: '/ɪts ɑn ðə ˈteɪbəl/', teachCard: 'u5d3_c05' },
    { word: "It's under the chair.", translation: 'Stulun altındadır.', example: "Where's my bag? — It's under the chair.", exampleAz: 'Çantam haradadır? — Stulun altındadır.', usageNote: 'under — altında; sözdən əvvəl gəlir.', pronunciation: '/ɪts ˈʌndər ðə tʃɛr/', teachCard: 'u5d3_c07' },
    { word: 'chair', translation: 'stul', example: "It's under the chair.", exampleAz: 'Stulun altındadır.', usageNote: 'ch — “ç”: çer.', pronunciation: '/tʃɛr/', teachCard: 'u5d3_c07' },
  ],
};

export const lesson3_2: DesignLesson = {
  id: 'a1_en_b5_d3_2', order: 81, unit: 5, number: 3, part: 2, title: 'Telefonum haradadır?', section: SECTION,
  notices,
  cards: [
    {
      type: 'intro', id: 'u5d3_c20', badge: SECTION, subtitle: 'Axtarış davam edir: {G} çıxmağa hazırlaşır, amma əşyaları yenə itir. Tapanda verirsən: “Budur!”', start: 'Dərsə başla',
      goals: [
        { icon: 'chat', text: 'Əşyanın bir şeyin içində olduğunu deyə bilirəm.' },
        { icon: 'wave', text: 'Tapdığım əşyanı verəndə “Budur!” deyirəm.' },
        { icon: 'bye', text: 'Qutu və çarpayı sözlərini tanıyıram.' },
      ],
    },
    {
      type: 'voice', id: 'u5d3_c21', speaker: 'G', number: 2, title: 'Səslə cavab', why: 'Qələmin yerini dedin: It’s on the chair.', hint: 'Qələm stulun üstündədir: əvvəl “üstündə”, sonra the və stul.',
      prompt: '{G} qələmini axtarır və səndən soruşur. Sən qələmi görürsən — stulun üstündədir.\nCavab ver.', audio: "Where's my pen?", reply: 'Thanks!',
      rule: said(isAt('on', 'chair', 'pen'), "It's on the chair."),
      variants: [...placeMistakes('on', 'chair', "It's on the chair.", "Where's my pen? — It's on the chair."), other("It's on the chair.", ex("It's on the chair.", 'Yeri It’s on the + əşya ilə deyirsən.', "It's on the chair. — üstündə; It's under the chair. — altında.", "Where's my pen? — It's on the chair."))],
      review: {
        speaker: 'B', title: 'Səslə cavab', why: 'Pul kisəsinin yerini dedin: It’s on the table.', hint: 'Pul kisəsi masanın üstündədir: əvvəl “üstündə”, sonra the və masa.',
        prompt: 'Kafedə {B} pul kisəsini axtarır və səndən soruşur. Sən pul kisəsini görürsən — masanın üstündədir.\nCavab ver.', audio: "Where's my wallet?", reply: 'Oh, thanks!',
        rule: said(isAt('on', 'table', 'wallet'), "It's on the table."),
        variants: [...placeMistakes('on', 'table', "It's on the table.", "Where's my wallet? — It's on the table."), other("It's on the table.", ex("It's on the table.", 'Yeri It’s on the + əşya ilə deyirsən.', "It's on the table. — üstündə; It's under the chair. — altında.", "Where's my wallet? — It's on the table."))],
      },
    },
    {
      type: 'word', id: 'u5d3_c22', number: 3, scenes: ['mascot/point'],
      word: 'Here it is!', pronunciation: '/hɪr ɪt ɪz/', reading: 'hir it iz!', az: 'Budur!',
      structure: ['Here it is!'],
      notes: ['Axtarılan əşyanı tapıb verəndə deyirsən. Sıra: here, sonra it is.'],
      example: "Where's my key? — Here it is!", exampleAz: 'Açarım haradadır? — Budur!',
    },
    {
      type: 'choice', id: 'u5d3_c23', speaker: 'G', number: 4, title: 'Cavabı seç', why: 'Dəftər qutunun içindədir: in the box.', hint: 'Dəftər qutunun içindədir — “içində” hansı sözdür?',
      prompt: '{G} soruşur: “Where\'s my notebook?”\nSən dəftəri qutunun içində görürsən. Nə deyirsən?',
      options: ["It's in the box.", "It's on the box.", "It's under the box."], answer: "It's in the box.",
      variants: [
        pick("It's on the box.", 'on — üstündə; içində — in.', ex("It's in the box.", 'Dəftər qutunun içindədir; içində — in.', "It's in the box. — içində; It's on the box. — üstündə.", "Where's my notebook? — It's in the box."), 'preposition'),
        pick("It's under the box.", 'under — altında; içində — in.', ex("It's in the box.", 'Dəftər qutunun altında deyil, içindədir; içində — in.', "It's in the box. — içində; It's under the box. — altında.", "Where's my notebook? — It's in the box."), 'preposition'),
      ],
      review: {
        speaker: 'B', title: 'Cavabı seç', why: 'Telefon qutunun üstündədir: on the box.', hint: 'Telefon qutunun üstündədir — “üstündə” hansı sözdür?',
        prompt: 'Kafedə {B} soruşur: “Where\'s my phone?”\nSən telefonu qutunun üstündə görürsən. Nə deyirsən?',
        options: ["It's under the box.", "It's in the box.", "It's on the box."], answer: "It's on the box.",
        variants: [
          pick("It's in the box.", 'in — içində; üstündə — on.', ex("It's on the box.", 'Telefon qutunun üstündədir; üstündə — on.', "It's on the box. — üstündə; It's in the box. — içində.", "Where's my phone? — It's on the box."), 'preposition'),
          pick("It's under the box.", 'under — altında; üstündə — on.', ex("It's on the box.", 'Telefon qutunun altında deyil, üstündədir; üstündə — on.', "It's on the box. — üstündə; It's under the box. — altında.", "Where's my phone? — It's on the box."), 'preposition'),
        ],
      },
    },
    {
      type: 'voice', id: 'u5d3_c24', number: 5, title: 'Dinlə və təkrarla', why: 'Cümləni dedin: Here it is!', hint: 'Səsi yavaş dinlə. Sonra ifadəni bir nəfəsə, sevinclə de.',
      prompt: '{F} {G:gen} fincanını tapıb ona verir.\nDinlə, sonra eyni cür de.', audio: 'Here it is!', repeat: { stress: 'Here', note: 'it is birləşir: “hi-ri-tiz”; vurğu here-dədir.', reading: 'hi-ri-tiz' },
      rule: said(HERE, 'Here it is!'),
      variants: [...hereMistakes, other('Here it is!', ex('Here it is!', 'Tapdığını verəndə Here it is! deyirsən.', 'Here it is! — budur; It is here. — buradadır.', "Where's my cup? — Here it is!"))],
      review: {
        title: 'Dinlə və təkrarla', why: 'Cümləni dedin: Here it is!', hint: 'Sürət düyməsi ilə yavaş dinlə, sonra cümləni bir nəfəsdə de.',
        prompt: 'Kafedə {G} {B:gen} açarını stulun altından götürüb ona verir.\nDinlə, sonra eyni cür de.', audio: 'Here it is!', repeat: { stress: 'Here', note: 'it is birləşir: “hi-ri-tiz”; vurğu here-dədir.', reading: 'hi-ri-tiz' },
        rule: said(HERE, 'Here it is!'),
        variants: [...hereMistakes, other('Here it is!', ex('Here it is!', 'Tapdığını verəndə Here it is! deyirsən.', 'Here it is! — budur; It is here. — buradadır.', "Where's my key? — Here it is!"))],
      },
    },
    {
      type: 'choice', id: 'u5d3_c25', speaker: 'F', number: 6, title: 'Sual nə idi?', why: 'It’s under the bed. — Where’s my book? sualının cavabıdır.', hint: 'Cavab yer deyir — hansı sual yer soruşur?',
      prompt: '{F} çarpayının altına baxıb deyir: “It\'s under the bed.”\n{G} bundan əvvəl nə soruşmuşdu?',
      options: ["Where's my book?", "What's that?", 'Is this your book?'], answer: "Where's my book?",
      variants: [
        pick("What's that?", 'What’s that? əşyanın nə olduğunu soruşur.', ex("Where's my book?", 'Cavab yer deyir — under the bed; yeri Where’s ilə soruşurlar.', "Where's my book? — It's under the bed. ; What's that? — It's a book.", "Where's my book? — It's under the bed."), 'question'),
        pick('Is this your book?', 'Bu suala Yes, it is. və ya No, it isn’t. ilə cavab verilir.', ex("Where's my book?", 'Cavab yer deyir — under the bed; “sənindir?” sualına yer demirlər.', "Where's my book? — It's under the bed. ; Is this your book? — Yes, it is.", "Where's my book? — It's under the bed."), 'reply'),
      ],
      review: {
        speaker: 'B', title: 'Sual nə idi?', why: 'It’s on the bed. — Where’s my phone? sualının cavabıdır.', hint: 'Cavab yer deyir — hansı sual yer soruşur?',
        prompt: 'Oteldə {B} çarpayıya baxıb deyir: “It\'s on the bed.”\n{F} bundan əvvəl nə soruşmuşdu?',
        options: ['Is this your phone?', "Where's my phone?", "What's that?"], answer: "Where's my phone?",
        variants: [
          pick("What's that?", 'What’s that? əşyanın nə olduğunu soruşur.', ex("Where's my phone?", 'Cavab yer deyir — on the bed; yeri Where’s ilə soruşurlar.', "Where's my phone? — It's on the bed. ; What's that? — It's a phone.", "Where's my phone? — It's on the bed."), 'question'),
          pick('Is this your phone?', 'Bu suala Yes, it is. və ya No, it isn’t. ilə cavab verilir.', ex("Where's my phone?", 'Cavab yer deyir — on the bed; “sənindir?” sualına yer demirlər.', "Where's my phone? — It's on the bed. ; Is this your phone? — Yes, it is.", "Where's my phone? — It's on the bed."), 'reply'),
        ],
      },
    },
    {
      type: 'match', mode: 'order', id: 'u5d3_c26', number: 7, title: 'Söhbəti sırala', why: 'Sual, təklif, cavab və tapılan əşya düz sıradadır.', hint: 'Əvvəl itən əşya soruşulur, sonra harada ola biləcəyi, axırda tapılır.',
      prompt: '{G} noutbukunu tapa bilmir. {F} kömək edir.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: "Where's my laptop?", from: 'G' }, { en: '2', az: 'Is it in your bag?', from: 'F' }, { en: '3', az: "No, it isn't.", from: 'G' }, { en: '4', az: 'Here it is!', from: 'F' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex("Where's my laptop? → Is it in your bag? → No, it isn't. → Here it is!", 'Əvvəl sual, sonra “çantandadır?”, cavab, axırda tapılan noutbuk.', "Where's my laptop? — sual; Here it is! — tapıldı.", "Where's my laptop? — Here it is!"))],
      review: {
        title: 'Söhbəti sırala', why: 'Sual, təklif, cavab və tapılan əşya düz sıradadır.', hint: 'Əvvəl itən əşya soruşulur, sonra harada ola biləcəyi, axırda tapılır.',
        prompt: 'Kafedə {B} açarını tapa bilmir. {G} kömək edir.\nBalonlara toxun, söhbəti sıraya düz.',
        rows: [{ en: '1', az: "Where's my key?", from: 'B' }, { en: '2', az: 'Is it in your bag?', from: 'G' }, { en: '3', az: "No, it isn't.", from: 'B' }, { en: '4', az: 'Here it is!', from: 'G' }],
        extra: [],
        variants: [other('Söhbətin sırası düz deyil.', ex("Where's my key? → Is it in your bag? → No, it isn't. → Here it is!", 'Əvvəl sual, sonra “çantandadır?”, cavab, axırda tapılan açar.', "Where's my key? — sual; Here it is! — tapıldı.", "Where's my key? — Here it is!"))],
      },
    },
    {
      type: 'write', id: 'u5d3_c27', number: 8, title: 'Mesaj yaz', why: 'Pul kisəsinin yerini yazdın: in {NE:G}’s bag.', hint: 'Pul kisəsi çantanın içindədir — “içində” hansı sözdür? Çanta kimindir?',
      prompt: '{B} sənə yazır. Dünən kafedə qalan pul kisəsini {G} götürüb — indi onun çantasının içindədir.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! Where's my wallet?" }], reply: 'Oh, thank you!' },
      tiles: ["It's", 'in', "{NE:G}'s", 'bag', '.', 'on', '{NE:G}'], rule: said(String.raw`^(?:it's|it\s+is)\s+in\s+{NE:G}'s\s+bag\s*[.!]?$`, "It's in {NE:G}'s bag."),
      variants: [
        { match: { pattern: String.raw`\bon\s+{NE:G}` }, short: 'on — üstündə; içində — in.', explain: ex("It's in {NE:G}'s bag.", 'Pul kisəsi çantanın içindədir; içində — in.', "in the bag — içində; on the bag — üstündə.", "Where's my wallet? — It's in {NE:G}'s bag."), kind: 'preposition' as const },
        { match: { pattern: String.raw`\b{NE:G}\s+bag\b` }, short: 'Çanta kimindir? Adın sonunda ’s.', explain: ex("It's in {NE:G}'s bag.", 'Kimin olduğunu ’s deyir: {NE:G}’s bag — {G:gen} çantası.', "{NE:G}'s bag — düzdür; {NE:G} bag — olmur.", "Where's my wallet? — It's in {NE:G}'s bag."), kind: 'possessive' as const },
        other("It's in {NE:G}'s bag.", ex("It's in {NE:G}'s bag.", 'Əvvəl It’s, sonra in və kimin çantası.', "It's in {NE:G}'s bag. — {G:gen} çantasının içində.", "Where's my wallet? — It's in {NE:G}'s bag."))],
      review: {
        title: 'Mesaj yaz', why: 'Çətirin yerini yazdın: in {NE:F}’s bag.', hint: 'Çətir çantanın içindədir — “içində” hansı sözdür? Çanta kimindir?',
        prompt: '{G} sənə yazır. Onun çətirini {F} götürüb — çətir indi {F:gen} çantasının içindədir.\nSözlərdən cavab qur.', placeholder: 'Sözlərə toxun',
        chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: "Hi! Where's my umbrella?" }], reply: 'Oh, OK! Thanks!' },
        tiles: ['on', "{NE:F}'s", '.', "It's", '{NE:F}', 'bag', 'in'], rule: said(String.raw`^(?:it's|it\s+is)\s+in\s+{NE:F}'s\s+bag\s*[.!]?$`, "It's in {NE:F}'s bag."),
        variants: [
          { match: { pattern: String.raw`\bon\s+{NE:F}` }, short: 'on — üstündə; içində — in.', explain: ex("It's in {NE:F}'s bag.", 'Çətir çantanın içindədir; içində — in.', "in the bag — içində; on the bag — üstündə.", "Where's my umbrella? — It's in {NE:F}'s bag."), kind: 'preposition' as const },
          { match: { pattern: String.raw`\b{NE:F}\s+bag\b` }, short: 'Çanta kimindir? Adın sonunda ’s.', explain: ex("It's in {NE:F}'s bag.", 'Kimin olduğunu ’s deyir: {NE:F}’s bag — {F:gen} çantası.', "{NE:F}'s bag — düzdür; {NE:F} bag — olmur.", "Where's my umbrella? — It's in {NE:F}'s bag."), kind: 'possessive' as const },
          other("It's in {NE:F}'s bag.", ex("It's in {NE:F}'s bag.", 'Əvvəl It’s, sonra in və kimin çantası.', "It's in {NE:F}'s bag. — {F:gen} çantasının içində.", "Where's my umbrella? — It's in {NE:F}'s bag."))],
      },
    },
    {
      type: 'voice', id: 'u5d3_c28', speaker: 'G', number: 9, title: 'Səslə cavab', why: 'Tapdığın çətiri verdin: Here it is!', hint: 'Çətir artıq əlindədir — yerini demə, onu verərkən nə deyirsən?',
      prompt: '{G} qapıdadır və soruşur. Sən onun çətirini tapmısan, əlindədir — ona uzadırsan.\nCavab ver.', audio: "Where's my umbrella?", reply: 'Thank you! Bye!',
      rule: said(HERE, 'Here it is!'),
      variants: [...hereMistakes, other('Here it is!', ex('Here it is!', 'Əşya əlindədirsə, yerini demirsən — verib Here it is! deyirsən.', 'Here it is! — budur; It is under the chair. — yerini deyir.', "Where's my umbrella? — Here it is!"))],
      review: {
        speaker: 'F', title: 'Səslə cavab', why: 'Tapdığın telefonu verdin: Here it is!', hint: 'Telefon artıq əlindədir — yerini demə, onu verərkən nə deyirsən?',
        prompt: 'Kafedə {F} telefonunu axtarır və soruşur. Sən telefonu tapmısan, əlindədir — ona uzadırsan.\nCavab ver.', audio: "Where's my phone?", reply: 'Oh, thank you!',
        rule: said(HERE, 'Here it is!'),
        variants: [...hereMistakes, other('Here it is!', ex('Here it is!', 'Əşya əlindədirsə, yerini demirsən — verib Here it is! deyirsən.', 'Here it is! — budur; It is under the chair. — yerini deyir.', "Where's my phone? — Here it is!"))],
      },
    },
  ],
  result: {
    done: ['Dərs 3 · 2-ci hissə tamamlandı', 'Artıq in, on, under ilə yeri deyirsən və tapanda “Here it is!” deyirsən.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Tanıma', text: 'Yeri seçmək, sualı tanımaq və söhbəti sıralamaq', tasks: ['u5d3_c23', 'u5d3_c25', 'u5d3_c26'] },
      { group: 'Yazı', text: 'Mesajla əşyanın harada olduğunu demək', tasks: ['u5d3_c27'] },
      { group: 'Danışıq', text: 'Yeri demək və tapdığını verəndə “Budur!” demək', tasks: ['u5d3_c21', 'u5d3_c24', 'u5d3_c28'] },
    ],
    closing: 'Növbəti dərs — bir neçə əşya: açarlarım haradadır?', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [
    { word: 'Here it is!', translation: 'Budur!', example: "Where's my key? — Here it is!", exampleAz: 'Açarım haradadır? — Budur!', usageNote: 'Tapdığını verəndə deyilir; Here is it! olmur.', pronunciation: '/hɪr ɪt ɪz/', teachCard: 'u5d3_c22' },
    { word: 'box', translation: 'qutu', reading: 'baks', example: "It's in the box.", exampleAz: 'Qutunun içindədir.', usageNote: 'a box — b səsi ilə başlayır.', pronunciation: '/bɑːks/', teachCard: 'u5d3_c23' },
    { word: 'bed', translation: 'çarpayı', reading: 'bed', example: "It's under the bed.", exampleAz: 'Çarpayının altındadır.', usageNote: 'a bed — b səsi ilə başlayır.', pronunciation: '/bɛd/', teachCard: 'u5d3_c25' },
  ],
};

// Müəllim izahı of the second part: in / on / under come BEFORE the word (Azerbaijani puts the place at the end);
// in = içində (new meaning; “I live in” was taught in Bölmə 3; 3a uses it only as a wrong option, c06). It comes before the first task that needs “in”.
export const explains2: { after: string; card: ExplainCard }[] = [
  { after: 'u5d3_c22', card: {
    type: 'explain', id: 'u5d3_c22t', number: 0,
    lead: 'Harada? in, on, under ingiliscə sözdən əvvəl gəlir — Azərbaycancada isə sözdən sonra.', focus: 'in, on, under',
    sections: [
      { title: 'Üstündə, altında, içində', pairs: [{ en: 'on the table', az: 'masanın üstündə' }, { en: 'under the chair', az: 'stulun altında' }, { en: 'in the bag', az: 'çantanın içində' }] },
      { title: '“-da” iki cür ola bilər', text: 'masada — on the table (üstündə), çantada — in the bag (içində). Əvvəl düşün: üstündə, yoxsa içində?', build: { parts: ["It's in the", 'əşya'], examples: [{ en: "It's in the bag.", az: 'Çantanın içindədir.' }] } },
      { title: 'the unudulmur', text: 'Hər iki tərəfin bildiyi əşyadan əvvəl the gəlir: on the table, under the chair.' },
    ],
    attention: '“It\'s in the table.” (masanın üstü üçün) olmur; “It\'s on table.” (the yoxdur) da olmur.',
  } },
];

export const ruleMeta: Record<string, { title: string; eg: string; topic: 'questions' | 'short' | 'order' | 'polite' | 'sound' | 'numbers' | 'letters' | 'country' }> = {
  u5d3_c22t: { title: 'in, on, under: harada olduğunu necə deyirəm?', eg: 'on the table', topic: 'order' },
};
