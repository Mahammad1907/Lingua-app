// Tələffüz bazası və standart (docs/telaffuz/STANDART_EN.md, BAZA_VE_YOXLAMA_PLANI.md; sahib 18 Dek 2026 təsdiqlədi).
// Only what can be decided reliably is an error: a shown word/phrase without a base entry, a reading or IPA that breaks the
// standard's format, a stress mark the Dinlə-təkrarla card cannot show, a lesson that does not get the base's reading.
// It does not replace a phonetician: whether a reading is the right sound is checked by people (status in the base).
const fs = require('node:fs');
const ts = require('typescript');
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: 1, target: 9, esModuleInterop: true, resolveJsonModule: true, jsx: 2 } }).outputText, f);
const root = require('node:path').resolve(__dirname, '..');
const base = JSON.parse(fs.readFileSync(root + '/src/data/pronunciation/en.json', 'utf8'));
const { pronKey } = require(root + '/src/data/pronunciation/key.ts');
const { designLessons, rawDesignLessons } = require(root + '/src/data/designLessons.ts');
const { withScreens } = require(root + '/src/data/screens/index.ts');
const { withPronunciation, readingOf } = require(root + '/src/data/pronunciation/index.ts');

const errors = [];
const err = (m) => errors.push(m);

// 1. The base file itself
if (base.lang !== 'en' || base.accent !== 'en-US' || base.standard !== 'docs/telaffuz/STANDART_EN.md') err('en.json: lang/accent/standard en / en-US / docs/telaffuz/STANDART_EN.md olmalıdır');
const LET = /^[abcçdeəfğhxıijkqlmnoöprsştuüvyz]$/;
// Allowed: Azerbaijani letters (no g, x, w, ı outside the marks), capitals of them, - ‿ , ? ! · space, [slots], **th|dh|w|ng**
const SPECIAL = /\*\*(th|dh|w|ng|TH|DH|W|NG)\*\*/g;
function formatProblems(r, isWord) {
  const p = [];
  const bare = r.replace(SPECIAL, '').replace(/\[[^\]]+\]/g, '');
  if (/\*/.test(bare)) p.push('** içində yalnız th, dh, w, ng ola bilər');
  const bad = [...new Set(bare.replace(/[\s\-‿,?!·.–]/g, '').split('').filter(ch => !LET.test(ch.toLocaleLowerCase('az')) || /[gxwı]/.test(ch.toLocaleLowerCase('az'))))];
  if (bare.includes('I')) p.push('latın böyük I (Azərbaycan dilində ı-nın böyüyüdür; olmalıdır İ)');
  if (bad.length) p.push(`icazəsiz hərf: ${bad.join(' ')}`);
  if (isWord) {
    const syl = r.replace(SPECIAL, m => m.slice(2, -2)).split('-');
    const caps = syl.filter(x => /[A-ZÇƏĞİÖŞÜ]/.test(x));
    if (syl.length > 1 && caps.length !== 1) p.push(`çoxhecalı sözdə BÖYÜK heca tam bir olmalıdır (${caps.length})`);
    if (syl.length === 1 && caps.length) p.push('təkhecalı sözdə böyük hərf olmaz');
    if (caps.some(x => x !== x.toLocaleUpperCase('az'))) p.push('vurğulu heca bütöv BÖYÜK yazılmalıdır');
  }
  return p;
}
const NUC = /aɪ|aʊ|ɔɪ|eɪ|oʊ|[aeiouæɑɔəɛɪʊʌɚɝ]/g;
function ipaProblems(ipa) {
  const p = [];
  if (!/^\/[^/]+\/$/.test(ipa)) p.push('IPA /…/ içində yazılmalıdır');
  if (/ː|ɒ|əʊ|ɪə|eə|ʊə|ɜ/.test(ipa)) p.push('UK işarəsi və ya ː (§2a: ɑ, oʊ, ɝ/ɚ, uzunluq işarəsiz)');
  if (/ər|ɜr/.test(ipa)) p.push('§2a: ər yox — vurğusuz ɚ, vurğulu ɝ');
  if (/e(?!ɪ)/.test(ipa)) p.push('§2a: e yox — ɛ (eɪ-dən başqa)');
  if (/g/.test(ipa)) p.push('§2a: ɡ (IPA işarəsi) yazılmalıdır, latın g yox');
  if ((ipa.match(NUC) || []).length === 1 && ipa.includes('ˈ')) p.push('təkhecalı sözdə ˈ yazılmır');
  return p;
}
// Stress position: syllable count of the reading = vowel nuclei of the IPA → the capital syllable must sit on ˈ.
function stressMismatch(ipa, r) {
  const body = ipa.replace(/[/ˌ]/g, ''), syl = r.replace(SPECIAL, m => m.slice(2, -2)).split('-');
  const nuc = [...body.matchAll(NUC)];
  if (nuc.length !== syl.length || syl.length < 2) return null; // counts differ (e.g. -ism, -ble): a person looks
  const p = body.indexOf('ˈ'); if (p < 0) return 'IPA-da əsas vurğu (ˈ) yoxdur';
  const want = nuc.findIndex(m => m.index > p), got = syl.findIndex(x => /[A-ZÇƏĞİÖŞÜ]/.test(x));
  return want === got ? null : `vurğu IPA-da ${want + 1}-ci hecada, oxunuşda ${got + 1}-ci hecada`;
}
const WORD_STATUS = new Set(['dict', 'cmu', 'manual', 'expert']), PHRASE_STATUS = new Set(['checked', 'manual', 'expert']);
for (const [k, w] of Object.entries(base.words)) {
  if (k !== pronKey(k)) err(`söz açarı “${k}” pronKey formasında deyil`);
  if (!WORD_STATUS.has(w.status)) err(`söz “${k}”: status ${w.status} (yoxlanmamış söz dərsə düşə bilməz; ${[...WORD_STATUS].join('/')})`);
  if (w.status !== 'manual' && !w.ipa) err(`söz “${k}”: IPA yoxdur`);
  for (const p of formatProblems(w.reading, true)) err(`söz “${k}” oxunuşu “${w.reading}”: ${p}`);
  for (const a of w.alts || []) for (const p of formatProblems(a, true)) err(`söz “${k}” alternativi “${a}”: ${p}`);
  if (w.ipa) { for (const p of ipaProblems(w.ipa)) err(`söz “${k}” IPA ${w.ipa}: ${p}`); const m = stressMismatch(w.ipa, w.reading); if (m) err(`söz “${k}”: ${m}`); }
  if (w.status === 'dict' && !(w.sources || []).length) err(`söz “${k}”: dict statusu mənbəsizdir`);
}
for (const [k, ph] of Object.entries(base.phrases)) {
  if (k !== pronKey(k)) err(`ifadə açarı “${k}” pronKey formasında deyil`);
  if (!PHRASE_STATUS.has(ph.status)) err(`ifadə “${k}”: status ${ph.status}`);
  for (const p of formatProblems(ph.reading, false)) err(`ifadə “${k}” oxunuşu “${ph.reading}”: ${p}`);
  const capsWords = ph.reading.split(/[\s·]+/).filter(w => /[A-ZÇƏĞİÖŞÜ]{1}/.test(w.replace(SPECIAL, m => m.slice(2, -2)).replace(/\[[^\]]+\]/g, '')));
  const items = ph.reading.split(/\s*[·,]\s*|(?<=[?!.])\s+/).length;
  if (capsWords.length > Math.max(2, items)) err(`ifadə “${k}”: cümlədə ən çoxu 2 vurğu (${capsWords.length})`);
}
for (const [l, r] of Object.entries(base.letters || {})) for (const p of formatProblems(r, true)) err(`hərf ${l} “${r}”: ${p}`);
if (Object.keys(base.letters || {}).length !== 26) err('en.json letters: 26 hərf olmalıdır');

// 2. Every shown word/phrase has an entry, and the built lessons carry the base's reading
const shown = new Map(); // key → where
const note = (text, where) => { const k = pronKey(text); if (k && !shown.has(k)) shown.set(k, where); };
const walk = (v, where, parentAudio) => {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) { v.forEach(x => walk(x, where, parentAudio)); return; }
  if (v.type === 'word' && typeof v.word === 'string') v.word.split(/\s*·\s*/).forEach(w => note(w, `${where} ${v.id}`));
  const audio = typeof v.audio === 'string' ? v.audio : parentAudio;
  if (v.repeat && audio) note(audio, `${where} ${v.id ?? ''} repeat`);
  for (const k of ['cards', 'pool', 'review']) if (v[k]) walk(v[k], where, audio);
};
for (const raw of rawDesignLessons) {
  for (const l of [raw, withScreens(raw, { 1: true, 6: true }, new Set())]) walk(l, l.id);
  for (const v of raw.vocabulary || []) note(v.word, `${raw.id} lüğət`);
}
for (const [k, where] of shown) if (!base.phrases[k] && !base.words[k]) err(`bazada yoxdur: “${k}” (${where}) — STANDART_EN.md §7-yə görə en.json-a əlavə et`);

let checkedCards = 0;
const checkBuilt = (v, where, parentAudio) => {
  if (!v || typeof v !== 'object') return;
  if (Array.isArray(v)) { v.forEach(x => checkBuilt(x, where, parentAudio)); return; }
  if (v.type === 'word' && typeof v.word === 'string') {
    checkedCards++;
    const want = v.word.split(/\s*·\s*/).map(w => readingOf(w) ?? '').join(' · ');
    if (v.reading !== want) err(`${where} ${v.id}: Yeni söz oxunuşu bazadan gəlmir (“${v.reading}” ≠ “${want}”)`);
  }
  const audio = typeof v.audio === 'string' ? v.audio : parentAudio;
  if (v.repeat && audio) {
    checkedCards++;
    if (v.repeat.reading !== readingOf(audio)) err(`${where} ${v.id ?? ''}: Dinlə-təkrarla oxunuşu bazadan gəlmir`);
    // The stress mark must be visible: whole word (any case) or a syllable inside the phrase (Reading.tsx splitStress).
    if (v.repeat.stress && !audio.toLowerCase().includes(v.repeat.stress.toLowerCase())) err(`${where} ${v.id ?? ''}: vurğu “${v.repeat.stress}” cümlədə tapılmır — ekranda görünməz`);
  }
  for (const k of ['cards', 'pool', 'review']) if (v[k]) checkBuilt(v[k], where, audio);
};
for (const l of designLessons) {
  checkBuilt(l, l.id);
  for (const v of l.vocabulary) if (v.reading !== (readingOf(v.word) ?? v.reading)) err(`${l.id} lüğət “${v.word}”: oxunuş bazadan gəlmir`);
}
// with all V2 screens on as well
for (const raw of rawDesignLessons) checkBuilt(withPronunciation(withScreens(raw, { 1: true, 6: true }, new Set())), raw.id + ' (V2)');

// 3. The stress-highlight helper shows every mark (the 22 invisible ones, 18 Dec 2026)
const { splitStress } = require(root + '/src/data/pronunciation/stress.ts');
for (const [t, s] of [['This is my father.', 'fa'], ['It\'s delicious!', 'li'], ['Seven, eight, nine.', 'seven'], ['Thirteen, fourteen, fifteen.', 'teen'], ['She\'s an engineer.', 'an']]) {
  const parts = splitStress(t, s), on = parts.filter(p => p.on);
  if (!on.length || parts.map(p => p.t).join('') !== t) err(`splitStress “${t}” / “${s}”: vurğu göstərilmir və ya mətn dəyişir`);
}
const anParts = splitStress('She\'s an engineer.', 'an').filter(p => p.on);
if (anParts.length !== 1 || anParts[0].t !== 'an') err('splitStress: bütöv söz tapılanda yalnız o söz işarələnməlidir');

// 4. Mutation tests: the checks above really catch what they promise
const mustFail = (what, r, isWord) => { if (!formatProblems(r, isWord).length) err(`yoxlama zəifdir: ${what} (“${r}”) tutulmadı`); };
mustFail('w işarəsiz', 'wats', false); mustFail('ı', 'şuqır', true); mustFail('g', 'əgen', false); mustFail('iki vurğu', 'FEY-VƏ-rit', true);
mustFail('vurğusuz çoxhecalı', 'fey-və-rit', true); mustFail('təkhecada böyük', 'BUK', true); mustFail('latın I', 'TII-çər', true); mustFail('** içində başqa', 'di**li**şəs', true);
if (!ipaProblems('/ˈwɑːlɪt/').length || !ipaProblems('ˈfeɪvərɪt').length || !ipaProblems('/ˌnʌmbər/').length) err('yoxlama zəifdir: IPA formatı');
if (!stressMismatch('/ˈimeɪl/', 'i-MEYL')) err('yoxlama zəifdir: vurğu yeri');

if (errors.length) { console.error(`check-pronunciation: ${errors.length} səhv`); errors.slice(0, 60).forEach(e => console.error(' - ' + e)); process.exit(1); }
console.log(`check-pronunciation: OK — ${Object.keys(base.words).length} söz, ${Object.keys(base.phrases).length} ifadə, 26 hərf; ${shown.size} göstərilən söz/ifadə bazada; ${checkedCards} kart yoxlandı`);
