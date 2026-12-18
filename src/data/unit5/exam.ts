// Bölmə 5 imtahanı (exam: true — Kömək və ipucu yoxdur, Təkrar turu yoxdur, keçid ≥70 %).
// docs/BOLME_5_XERITESI.md. Hər xəritə dərsindən (1–7) ən azı bir tapşırıq; dinlə + oxu + yaz + danış; yeni söz yoxdur.
// D1 x02 · D2 x03 · D3 x04, x05 · D4 x06, x07 · D5 x08, x09 · D6 x10, x11, x15 · D7 x12, x13, x14 (x14 qarışıq: D7 + D2 + D5).
import type { DesignLesson, Variant } from '../designLessonTypes';
import { ex, other, pick } from '../unit1/build';
import { notices, resultTexts, said } from '../unit3/shared';

const NAMES = String.raw`(?:{NE:G}|elora|alora|illora|{NE:F}|tesa|tessah|{NE:B}|lameer|lamear|lemir|lamia)`;
const LEAD = String.raw`^(?:(?:hi|hello|oh|sorry|ok(?:ay)?|look|yes|${NAMES})[,!.]?\s*){0,2}`;
const TAIL = String.raw`(?:[,\s]+${NAMES})?\s*[.!]*$`;
/** Without yes: for answers about a place (“Yes, I'm at home.” is not an answer to “Where are you?”). */
const LEAD_PLACE = String.raw`^(?:(?:hi|hello|oh|sorry|ok(?:ay)?|look|${NAMES})[,!.]?\s*){0,2}`;
// Exam stage 1 (owner, 15 Dec 2026): where you are + where his phone is, in one message, in either order.
const AT_HOME = String.raw`(?:(?:i'm|i\s+am)\s+(?:at\s+)?home|at\s+home)`;
const PHONE_AT = String.raw`(?:(?:it's|it\s+is|your\s+phone\s+is)\s+(?:(?:on|in|under)\s+(?:the|my|your)\s+\p{L}+|here|at\s+home)|i\s+have\s+your\s+phone|here\s+it\s+is)`;

/** Small shared mistakes: “What this”, “It's book”, “They is”… — each with its own explanation. */
const v = (pattern: string, short: string, model: string, reason: string, rule: string, example: string, kind: Variant['kind']): Variant =>
  ({ match: { pattern }, short, explain: ex(model, reason, rule, example), kind });

export const exam: DesignLesson = {
  id: 'a1_en_b5_exam', order: 89, unit: 5, exam: true, title: 'Bölmə 5 imtahanı', section: 'Əşyalar və rənglər',
  notices,
  cards: [
    {
      type: 'intro', id: 'u5x_c01', badge: 'Bölmə 5 imtahanı', subtitle: 'Kömək yoxdur. Keçməsən, səhv bacarıqlar təkrara düşür və imtahanı yenidən verə bilərsən.', start: 'İmtahana başla',
      goals: [
        { icon: 'chat', text: 'Əşyanın nə olduğunu, kimin olduğunu, rəngini və yerini anlayıram.' },
        { icon: 'wave', text: 'Əşyanı soruşur, nəzakətlə istəyir, tapanda deyirəm.' },
        { icon: 'bye', text: 'Mesajla harada olduğumu və əşyanın məndə olduğunu yazıram.' },
      ],
    },
    {
      type: 'voice', id: 'u5x_c02', speaker: 'F', number: 2, title: 'Səslə cavab', why: 'Əşyanın adını dedin: It’s a book.',
      prompt: '{F} sənin masandakı kitabı göstərib soruşur.\nCavab ver.', audio: "What's this?", reply: 'Oh, OK!',
      rule: said(String.raw`^(?:(?:oh|${NAMES})[,!.]?\s*)?(?:it(?:'s|\s+is)\s+|this\s+is\s+)?(?:a|my)\s+book${TAIL}`, "It's a book.", "It's my book."),
      variants: [
        v(String.raw`\b(?:it's|it\s+is|this\s+is)\s+book\b`, 'Əşyadan əvvəl a lazımdır: It’s a book.', "It's a book.", 'Bir əşyanın adını deyəndə a gəlir.', "It's a book. — düzdür; It's book. — olmur.", "What's this? — It's a book.", 'article'),
        v(String.raw`\ban\s+book\b`, 'book b səsi ilə başlayır: a book.', "It's a book.", 'an sait səsdən əvvəl gəlir; book b ilə başlayır.', "It's a book. — düzdür; It's an book. — olmur.", "What's this? — It's a book.", 'article'),
        other("It's a book.", ex("It's a book.", 'What’s this? sualına It’s a + əşya ilə cavab verirsən.', "It's a book. — bu kitabdır.", "What's this? — It's a book.")),
      ],
    },
    {
      type: 'write', id: 'u5x_c03', number: 3, title: 'Mesaj yaz', why: 'Dəftər {G:gen}dir: No, it isn’t. It’s {NE:G}’s.',
      prompt: '{F} kafedən dəftərin şəklini göndərir. Bu, sənin yox, {G:gen} dəftəridir.\nCavab yaz.', placeholder: 'Mesajını yaz',
      chat: { partner: '{F}', from: 'F', lines: [{ from: 'F', text: 'Is this your notebook?' }], reply: 'Oh, OK!' },
      rule: said(String.raw`^no[,!.]?\s*(?:(?:it\s+isn't|it\s+is\s+not|it's\s+not)\s*[.!,]?\s*)?it(?:'s|\s+is)\s+(?:{NE:G}|ilora|elora)'s(?:\s+notebook)?\s*[.!]?$`, "No, it isn't. It's {NE:G}'s.", "No, it's {NE:G}'s."),
      variants: [
        v(String.raw`\bit(?:'s|\s+is)\s+(?:{NE:G}|ilora|elora)\s*[.!]?$`, 'Kimin olduğunu ’s deyir: {NE:G}’s.', "No, it isn't. It's {NE:G}'s.", 'Adın sonuna ’s gəlir — “-ın/-in” kimi.', "It's {NE:G}'s. — {G:gen}; It's {NE:G}. — olmur.", "Is this your notebook? — No, it isn't. It's {NE:G}'s.", 'possessive'),
        v(String.raw`\b(?:he's|he\s+is)\s+(?:{NE:G}|ilora|elora)'s\b`, 'Əşya üçün he yox, it deyilir.', "No, it isn't. It's {NE:G}'s.", 'Dəftər əşyadır — it.', "It's {NE:G}'s. — düzdür; He's {NE:G}'s. — olmur.", "Is this your notebook? — No, it isn't. It's {NE:G}'s.", 'pronoun'),
        v(String.raw`^(?:oh[,!.]?\s*)?yes\b`, 'Dəftər sənin deyil — No.', "No, it isn't. It's {NE:G}'s.", 'Sənin deyilsə: No, it isn’t.', "No, it isn't. — mənim deyil; Yes, it is. — mənimdir.", "Is this your notebook? — No, it isn't. It's {NE:G}'s.", 'situation'),
        other("No, it isn't. It's {NE:G}'s.", ex("No, it isn't. It's {NE:G}'s.", 'Sənin deyil, {G:gen}dir: ad + ’s.', "It's {NE:G}'s. — {G:gen}dir.", "Is this your notebook? — No, it isn't. It's {NE:G}'s.")),
      ],
    },
    {
      type: 'choice', id: 'u5x_c04', speaker: 'G', number: 4, title: 'Səhnədə tap', why: 'on the table — masanın üstündə.',
      prompt: '{F} evdə telefonunu axtarır. {G} deyir: “It\'s on the table.”\nTelefon haradadır? Səhnədə toxun.',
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
    {
      type: 'voice', id: 'u5x_c05', speaker: 'B', number: 5, title: 'Səslə cavab', why: 'Çantanın yerini dedin: It’s under the chair.',
      prompt: '{B} çantasını axtarır və səndən soruşur. Sən çantanı görürsən — stulun altındadır.\nCavab ver.', audio: "Where's my bag?", reply: 'Thank you!',
      rule: said(String.raw`${LEAD_PLACE}(?:it(?:'s|\s+is)\s+)?under\s+the\s+chair${TAIL}`, "It's under the chair."),
      variants: [
        v(String.raw`\bunder\s+chair\b`, 'Stuldan əvvəl the lazımdır: under the chair.', "It's under the chair.", 'Gördüyün konkret stuldur — the.', "It's under the chair. — düzdür; It's under chair. — olmur.", "Where's my bag? — It's under the chair.", 'article'),
        v(String.raw`\b(?:on|in)\s+the\s+chair\b`, 'Çanta stulun altındadır — under.', "It's under the chair.", 'under — altında, on — üstündə, in — içində.', "under the chair — stulun altında; on the chair — stulun üstündə.", "Where's my bag? — It's under the chair.", 'preposition'),
        v(String.raw`\b(?:they're|they\s+are)\b`, 'Çanta birdir — It’s.', "It's under the chair.", 'Bir əşya — It’s, çox — They’re.', "It's under the chair. — bir çanta.", "Where's my bag? — It's under the chair.", 'pronoun'),
        other("It's under the chair.", ex("It's under the chair.", 'Yeri It’s + under + the chair ilə deyirsən.', "It's under the chair. — stulun altındadır.", "Where's my bag? — It's under the chair.")),
      ],
    },
    {
      type: 'choice', id: 'u5x_c06', number: 6, title: 'Söhbəti tamamla', why: 'Açarlar çoxdur: They’re on the chair.',
      prompt: '{G} açarlarını axtarır, {B:abl} soruşur. Açarlar stulun üstündədir.\nHansı cavab uyğundur?',
      dialog: [{ from: 'G', text: 'Where are my keys?' }],
      gap: { speaker: 'B', before: '', after: '' },
      options: ["It's on the chair.", "They're on the chair.", 'They on the chair.'], answer: "They're on the chair.",
      variants: [
        pick("It's on the chair.", 'keys çoxdur — They’re.', ex("They're on the chair.", 'Bir əşya — It’s, çox — They’re.', "They're on the chair. — açarlar; It's on the chair. — bir əşya.", "Where are my keys? — They're on the chair."), 'pronoun'),
        pick('They on the chair.', 'are lazımdır: They’re = They are.', ex("They're on the chair.", 'They-dən sonra are gəlir.', "They're on the chair. — düzdür; They on the chair. — olmur.", "Where are my keys? — They're on the chair."), 'be'),
      ],
    },
    {
      type: 'voice', id: 'u5x_c07', speaker: 'F', number: 7, title: 'Tapanda de', why: 'Çox əşyanı tapanda: Here they are!',
      prompt: '{F} ayaqqabılarını axtarır. Sən onları çarpayının altında görürsən və barmağınla göstərirsən.\nNə deyirsən?', audio: 'Where are my shoes?', reply: 'Oh, thanks!',
      rule: said(String.raw`^(?:(?:oh|look|yes|${NAMES})[,!.]?\s*){0,2}(?:here\s+they\s+are|they're\s+here|they\s+are\s+here|(?:they're|they\s+are)\s+under\s+the\s+bed)${TAIL}`, 'Here they are!', "They're under the bed."),
      variants: [
        v(String.raw`\bhere\s+it\s+is\b`, 'Ayaqqabılar çoxdur — Here they are!', 'Here they are!', 'Çox əşyanı tapanda they deyilir.', 'Here they are! — çox; Here it is! — bir.', 'Where are my shoes? — Here they are!', 'pronoun'),
        v(String.raw`\bhere\s+you\s+(?:go|are)\b`, 'Here you go. — verəndə; tapanda Here they are!', 'Here they are!', 'Tapıb göstərəndə: Here they are!', 'Here they are! — tapanda; Here you go. — verəndə.', 'Where are my shoes? — Here they are!', 'reply'),
        other('Here they are!', ex('Here they are!', 'Çox əşyanı tapanda Here they are! deyirsən.', 'Here they are! — budur!', 'Where are my shoes? — Here they are!')),
      ],
    },
    {
      type: 'choice', id: 'u5x_c08', heard: { who: 'B' }, number: 8, title: 'Dinlə və anla', why: '“My bag is black.” — çantam qaradır.',
      prompt: 'Kafedə itmiş əşyalar rəfi var. {B} sənə çantasını təsvir edir.\n{B} nə deyir?', audio: 'My bag is black.',
      options: ['Çantam qaradır.', 'Çantam qəhvəyidir.', 'Çantam yaşıldır.'], answer: 'Çantam qaradır.',
      variants: [
        pick('Çantam qəhvəyidir.', 'Səsdə brown yox, black var.', ex('Çantam qaradır.', 'black — qara, brown — qəhvəyi.', 'My bag is black. — qara; My bag is brown. — qəhvəyi.', 'My bag is black.'), 'hearing'),
        pick('Çantam yaşıldır.', 'Səsdə green yox, black var.', ex('Çantam qaradır.', 'black — qara, green — yaşıl.', 'My bag is black. — qara; My bag is green. — yaşıl.', 'My bag is black.'), 'hearing'),
      ],
    },
    {
      type: 'write', id: 'u5x_c09', number: 9, title: 'Mesaj yaz', why: 'Rəngi yazdın: It’s blue.',
      prompt: '{G} kafedə bir telefon tapıb, sənə yazır. Sənin telefonun göydür.\nCavab ver: telefonun göydür.', placeholder: 'Mesajını yaz',
      chat: { partner: '{G}', from: 'G', lines: [{ from: 'G', text: 'What color is your phone?' }], reply: 'Oh, OK!' },
      rule: said(String.raw`${LEAD}(?:it(?:'s|\s+is)\s+|my\s+phone\s+is\s+)?blue${TAIL}`, "It's blue.", 'My phone is blue.'),
      variants: [
        v(String.raw`\b(?:it's|is)\s+a\s+blue\b`, 'Rəngdən əvvəl a olmur: It’s blue.', "It's blue.", 'Rəng adı tək işlənir.', "It's blue. — düzdür; It's a blue. — olmur.", "What color is your phone? — It's blue.", 'article'),
        v(String.raw`\bblue\s+colou?r\b`, 'color sözü lazım deyil: It’s blue.', "It's blue.", 'Azərbaycancada “göy rəngdədir” deyirik; ingiliscə rəngin adı kifayətdir.', "It's blue. — düzdür; It's blue color. — olmur.", "What color is your phone? — It's blue.", 'literal'),
        v(String.raw`\bmy\s+phone\s+blue\b`, 'is lazımdır: My phone is blue.', 'My phone is blue.', 'İngiliscə is ayrıca gəlir.', 'My phone is blue. — düzdür; My phone blue. — olmur.', "What color is your phone? — It's blue.", 'be'),
        other("It's blue.", ex("It's blue.", 'Rəngi It’s + rəng ilə yazırsan; göy — blue.', "It's blue. — göydür.", "What color is your phone? — It's blue.")),
      ],
    },
    {
      type: 'voice', id: 'u5x_c10', speaker: 'F', number: 10, title: 'Nəzakətlə istə', why: 'Nəzakətlə istədin: Can I have a notebook, please?',
      prompt: 'Dil kafesində dərs başlayır, sənin dəftərin yoxdur. {F:gen} iki dəftəri var.\n{F:abl} nəzakətlə bir dəftər istə.', audio: 'Hi!', reply: 'Sure. Here you go.',
      rule: said(String.raw`^(?:(?:hi|sorry|excuse\s+me|please|${NAMES})[,!.]?\s*){0,2}can\s+i\s+have\s+(?:a|the|your)\s+notebook(?:[,\s]+please)?(?:[,\s]+${NAMES})?\s*[?.!]?$`, 'Can I have a notebook, please?', 'Can I have your notebook, please?'),
      variants: [
        v(String.raw`^(?:\p{L}+[,!.]?\s+){0,2}give\s+me\b`, 'Bu, əmr kimi kobud səslənir: Can I have…?', 'Can I have a notebook, please?', 'Xahiş Can I have…? ilə başlayır.', 'Can I have a notebook, please? — nəzakətli xahiş.', 'Can I have a notebook, please? — Sure. Here you go.', 'polite'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+){0,2}can\s+i\s+have\s+my\b`, 'my — sənin əşyandır; başqasınınkını istəyəndə a və ya your.', 'Can I have a notebook, please?', 'Öz əşyanı istəmirsən: a notebook və ya your notebook.', 'Can I have a notebook? — düzdür; Can I have my notebook? — burada olmur.', 'Can I have a notebook, please? — Sure. Here you go.', 'possessive'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+){0,2}can\s+i\s+(?:a|an|the|your|my)\b`, 'have lazımdır: Can I have…?', 'Can I have a notebook, please?', 'Can I-dən sonra have gəlir.', 'Can I have a notebook? — düzdür; Can I a notebook? — olmur.', 'Can I have a notebook, please? — Sure. Here you go.', 'missing'),
        v(String.raw`\bcan\s+i\s+have\s+notebook\b`, 'Əşyadan əvvəl a lazımdır: a notebook.', 'Can I have a notebook, please?', 'Bir əşyanı istəyəndə a deyilir.', 'Can I have a notebook? — düzdür; Can I have notebook? — olmur.', 'Can I have a notebook, please? — Sure. Here you go.', 'article'),
        other('Can I have a notebook, please?', ex('Can I have a notebook, please?', 'Nəzakətli xahiş Can I have…? ilə olur.', 'Can I have a notebook, please? — bir dəftər olar?', 'Can I have a notebook, please? — Sure. Here you go.')),
      ],
    },
    {
      type: 'choice', id: 'u5x_c11', number: 11, title: 'Söhbəti tamamla', why: '{G:gen} kitabı yanında yoxdur: Sorry, I don\'t have a book.',
      prompt: 'Qatarda {F} {G:abl} kitab istəyir. {G:gen} kitabı evdə qalıb.\nHansı cavab uyğundur?',
      dialog: [{ from: 'F', text: 'Can I have a book, please?' }],
      gap: { speaker: 'G', before: '', after: '' },
      options: ['Sure. Here you go.', "Sorry, I don't have a book.", "No, it isn't."], answer: "Sorry, I don't have a book.",
      variants: [
        pick('Sure. Here you go.', '{G:gen} kitabı yanında deyil — verə bilməz.', ex("Sorry, I don't have a book.", 'Əşya yoxdursa: Sorry, I don’t have…', "Sorry, I don't have a book. — yoxdur; Sure. Here you go. — var.", "Can I have a book, please? — Sorry, I don't have a book."), 'situation'),
        pick("No, it isn't.", 'No, it isn’t. — Is this…? sualının cavabıdır.', ex("Sorry, I don't have a book.", 'Xahişə “yoxdur” deyəndə: Sorry, I don’t have…', "Can I have…? — Sorry, I don't have…; Is this…? — No, it isn't.", "Can I have a book, please? — Sorry, I don't have a book."), 'reply'),
      ],
    },
    {
      type: 'write', id: 'u5x_c12', number: 12, title: 'Mesaj yaz', why: 'Harada olduğunu və telefonun yerini yazdın.',
      prompt: 'Axşamdır, sən evdəsən. {B} telefonunu sizdə unudub, iş yoldaşının telefonundan yazır.\nİki sualına da cavab yaz (telefonun yerini özün seç).', placeholder: 'Mesajını yaz',
      chat: { partner: '{B}', from: 'B', lines: [{ from: 'B', text: "Hi! I'm at work. Where are you?" }, { from: 'B', text: "Where's my phone?" }], reply: 'OK!' },
      rule: said(String.raw`${LEAD_PLACE}(?:${AT_HOME}[,!.]?\s*(?:and\s+)?${PHONE_AT}|${PHONE_AT}[,!.]?\s*(?:and\s+)?${AT_HOME})${TAIL}`, "I'm at home. It's on the table.", "I'm at home. Your phone is here."),
      variants: [
        v(String.raw`\b(?:at|in)\s+(?:the\s+)?(?:work|caf[eé])\b`, 'Sən evdəsən: at home.', "I'm at home.", 'Sən işdə və ya kafedə deyilsən — evdəsən.', "I'm at home. — evdə; I'm at work. — işdə.", "Where are you? — I'm at home.", 'situation'),
        v(String.raw`\bin\s+(?:the\s+)?home\b`, 'Evdə — at: at home.', "I'm at home.", 'Azərbaycancada “-də” şəkilçisi var; ingiliscə at gəlir.', "I'm at home. — düzdür; I'm in home. — olmur.", "Where are you? — I'm at home.", 'preposition'),
        v(String.raw`\bat\s+the\s+home\b`, 'home-dan əvvəl the yoxdur: at home.', "I'm at home.", 'at home, at work — the olmadan.', "I'm at home. — düzdür; I'm at the home. — olmur.", "Where are you? — I'm at home.", 'article'),
        v(String.raw`^(?:\p{L}+[,!.]?\s+){0,2}i\s+at\b`, 'am lazımdır: I’m at home.', "I'm at home.", 'I-dən sonra am gəlir: I’m.', "I'm at home. — düzdür; I at home. — olmur.", "Where are you? — I'm at home.", 'be'),
        v(String.raw`\b(?:on|in|under)\s+(?!the\b|my\b|your\b)\p{L}+`, 'Yerdən əvvəl the: on the table.', "I'm at home. It's on the table.", 'on, in, under-dən sonra the gəlir.', "It's on the table. — düzdür; It's on table. — olmur.", "Where's my phone? — It's on the table.", 'article'),
        v(String.raw`${LEAD_PLACE}(?:yes[,!.]?\s*)?${AT_HOME}${TAIL}`, 'Telefonun yerini də yaz.', "I'm at home. It's on the table.", 'İki sual var: harada olduğun və telefonun harada olduğu.', "I'm at home. — mən; It's on the table. — telefon.", "Where's my phone? — It's on the table.", 'missing'),
        v(String.raw`${LEAD_PLACE}${PHONE_AT}${TAIL}`, 'Harada olduğunu da yaz.', "I'm at home. It's on the table.", 'İki sual var: harada olduğun və telefonun harada olduğu.', "I'm at home. — mən; It's on the table. — telefon.", "Where are you? — I'm at home.", 'missing'),
        other("I'm at home. It's on the table.", ex("I'm at home. It's on the table.", 'Evdə olduğunu I’m at home., telefonun yerini It’s on the table. kimi yazırsan (on, in, under).', "I'm at home. — evdəyəm; It's on the table. — stolun üstündədir.", "Where are you? — I'm at home.")),
      ],
    },
    {
      type: 'voice', id: 'u5x_c13', speaker: 'B', number: 13, title: 'Telefonda cavab', why: 'Pul kisəsinin səndə olduğunu dedin: I have your wallet!',
      prompt: 'Ertəsi gün {B} sənə zəng edir, pul kisəsini axtarır. Pul kisəsini kafedə sən tapmısan — indi səndədir.\nCavab ver.', audio: "Where's my wallet?", reply: 'Oh, thanks!',
      rule: said(String.raw`${LEAD}i\s+have\s+your\s+wallet${TAIL}`, 'I have your wallet!'),
      variants: [
        v(String.raw`\bhave\s+you\s+wallet\b`, '“Sənin” — your: I have your wallet!', 'I have your wallet!', 'you — “sən”, your — “sənin”.', 'I have your wallet! — düzdür; I have you wallet. — olmur.', "Where's my wallet? — I have your wallet!", 'possessive'),
        v(String.raw`\bhave\s+my\s+wallet\b`, 'Pul kisəsi onundur — your.', 'I have your wallet!', 'Əşya onundur, səndə qalıb: your.', 'I have your wallet! — onun; I have my wallet. — sənin öz pul kisən.', "Where's my wallet? — I have your wallet!", 'possessive'),
        v(String.raw`\bhere\s+(?:it\s+is|you\s+go)\b`, 'Telefonda əşyanı göstərə bilmirsən: I have your wallet!', 'I have your wallet!', 'Telefonda deyirsən ki, əşya səndədir.', 'I have your wallet! — səndədir; Here it is! — budur.', "Where's my wallet? — I have your wallet!", 'situation'),
        other('I have your wallet!', ex('I have your wallet!', 'Əşya səndədirsə: I have your + əşya.', 'I have your wallet! — pul kisən məndədir.', "Where's my wallet? — I have your wallet!")),
      ],
    },
    {
      type: 'match', mode: 'reply', id: 'u5x_c14', number: 14, title: 'Mesajlara cavab', why: 'Hər mesaja uyğun cavabı verdin.',
      prompt: 'Axşam kafedəsən. Telefonunda üç mesaj var: {F}, {B} və {G} yazıb.\nHər mesaja uyğun cavabı seç.',
      rows: [{ en: 'Where are you?', az: "I'm at the cafe.", from: 'F' }, { en: 'Is this your phone?', az: 'Yes, it is! Thanks!', from: 'B' }, { en: 'What color is your bag?', az: "It's black.", from: 'G' }],
      extra: ['Here you go.'],
      variants: [other('Bir mesajın cavabı yerində deyil.', ex("Where are you? — I'm at the cafe.; Is this your phone? — Yes, it is! Thanks!; What color is your bag? — It's black.", 'Yeri soruşana at the cafe; “sənindir?” sualına Yes, it is!; rəngi soruşana rəng.', "Where are you? — I'm at the cafe.", "What color is your bag? — It's black."))],
    },
    {
      type: 'match', mode: 'order', id: 'u5x_c15', number: 15, title: 'Söhbəti sırala', why: 'Xahiş, vermək və təşəkkür düz sıradadır.',
      prompt: 'Kafedə sənin qələmin yoxdur. {B:gen} isə var.\nBalonlara toxun, söhbəti sıraya düz.',
      rows: [{ en: '1', az: 'Can I have a pen, please?', from: 'me' }, { en: '2', az: 'Sure. Here you go.', from: 'B' }, { en: '3', az: 'Thank you!', from: 'me' }],
      extra: [],
      variants: [other('Söhbətin sırası düz deyil.', ex('Can I have a pen, please? → Sure. Here you go. → Thank you!', 'Əvvəl xahiş, sonra verir, sonda təşəkkür.', 'Can I have…? — xahiş; Here you go. — verəndə.', 'Can I have a pen, please?'))],
    },
  ],
  result: {
    done: ['Bölmə 5 imtahanı bitdi', 'Əşyaları, kimin olduğunu, yeri, rəngi, xahişi və mesajla yeri bir yerdə yoxladın.'],
    incomplete: resultTexts.incomplete,
    goals: [
      { group: 'Bu nədir? Kimindir?', text: 'Əşyanın adını və kimin olduğunu demək', tasks: ['u5x_c02', 'u5x_c03'] },
      { group: 'Harada?', text: 'Bir və çox əşyanın yerini anlamaq və demək', tasks: ['u5x_c04', 'u5x_c05', 'u5x_c06', 'u5x_c07'] },
      { group: 'Rəng', text: 'Rəngi eşidib anlamaq və yazmaq', tasks: ['u5x_c08', 'u5x_c09'] },
      { group: 'Xahiş', text: 'Nəzakətlə istəmək və vermək', tasks: ['u5x_c10', 'u5x_c11', 'u5x_c15'] },
      { group: 'Mesaj', text: 'Harada olduğunu və əşyanın səndə olduğunu demək', tasks: ['u5x_c12', 'u5x_c13', 'u5x_c14'] },
    ],
    closing: 'Təbriklər! Bölmə 5-in bacarıqlarını yoxladın.', button: resultTexts.button,
    technical: resultTexts.technical, unverified: resultTexts.unverified,
  },
  vocabulary: [],
};
