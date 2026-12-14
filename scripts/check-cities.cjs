/* global __dirname */
// No Azerbaijani city except Baku in lessons and in the Audio-Serial (user, 8 Dec 2026: “Azərbaycan şəhərləri işlənməsin
// bu gündən sonra həm dərs, həm də serialda”; Bakı qalır). Places from other countries (London, Istanbul, Tbilisi, Berlin,
// Paris …) are used instead. Looks at every .ts/.tsx under src/ and every episode script in docs/serial/, English and
// Azerbaijani spellings with suffixes (Gəncədən, Lənkəranda …). “Şəkil” (picture) is not Şəki.
// Never weaken this: change the content instead.
const fs = require('node:fs');
const path = require('node:path');

// English and Azerbaijani names of Azerbaijani cities and towns (Baku / Bakı are allowed).
const CITIES = [
  'Ganja', 'Gəncə', 'Gyandzha', 'Sumgait', 'Sumgayit', 'Sumqayıt', 'Mingachevir', 'Mingəçevir', 'Lankaran', 'Lənkəran',
  'Shaki', 'Sheki', 'Şəki', 'Shirvan', 'Şirvan', 'Nakhchivan', 'Nakhichevan', 'Naxçıvan', 'Yevlakh', 'Yevlax',
  'Khankendi', 'Xankəndi', 'Shusha', 'Şuşa', 'Quba', 'Guba', 'Qusar', 'Gusar', 'Gabala', 'Qəbələ', 'Zagatala', 'Zaqatala',
  'Shamakhi', 'Şamaxı', 'Lerik', 'Astara', 'Masally', 'Masallı', 'Agdam', 'Ağdam', 'Barda', 'Bərdə', 'Goychay', 'Göyçay',
  'Ismayilli', 'İsmayıllı', 'Naftalan', 'Khachmaz', 'Xaçmaz', 'Salyan', 'Jalilabad', 'Cəlilabad', 'Tovuz', 'Gazakh', 'Qazax',
  'Aghjabadi', 'Ağcabədi', 'Lachin', 'Laçın', 'Kalbajar', 'Kəlbəcər', 'Fuzuli', 'Füzuli', 'Shamkir', 'Şəmkir', 'Goygol',
  'Göygöl', 'Khirdalan', 'Xırdalan', 'Sabirabad', 'Imishli', 'İmişli', 'Beylagan', 'Beyləqan', 'Aghstafa', 'Ağstafa',
  'Gadabay', 'Gədəbəy', 'Dashkasan', 'Daşkəsən', 'Balakan', 'Balakən', 'Siyazan', 'Siyəzən', 'Shabran', 'Şabran',
  'Hajigabul', 'Hacıqabul', 'Kurdamir', 'Kürdəmir', 'Ujar', 'Ucar', 'Zardab', 'Zərdab', 'Agsu', 'Ağsu', 'Gobustan', 'Qobustan',
  'Yardimli', 'Yardımlı', 'Neftchala', 'Neftçala', 'Bilasuvar', 'Biləsuvar', 'Saatly', 'Saatlı', 'Ordubad', 'Sharur', 'Şərur',
  'Julfa', 'Culfa', 'Khojaly', 'Xocalı', 'Aghdara', 'Ağdərə', 'Zangilan', 'Zəngilan', 'Gubadli', 'Qubadlı', 'Jabrayil', 'Cəbrayıl',
];
// A name, then an Azerbaijani suffix or nothing — but not another letter (Şəkil ≠ Şəki).
const L = 'A-Za-zƏəĞğIıİiÖöÜüŞşÇç';
const SUFFIX = '(?:\'?(?:n?[ıiuüaə]n|d[ae]n?|y?[ae]|d[ıiuü]r|d[ae]d[ıiuü]r(?:lar|lər)?|d[ae]nd[ıiuü]r(?:lar|lər)?|d[ae]n[ıiuüaə]m|d[ae]ns[ıiuüaə]n|y?[ıiuü]m|l[ıiuü]|n?[ıiuü]|da|də))?';
const RE = new RegExp(`(?<![${L}])(${CITIES.join('|')})${SUFFIX}(?![${L}])`, 'g');

const ROOT = path.join(__dirname, '..');
const files = [];
const walk = dir => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.(ts|tsx)$/.test(e.name)) files.push(p);
  }
};
walk(path.join(ROOT, 'src'));
for (const f of fs.readdirSync(path.join(ROOT, 'docs', 'serial'))) if (/^hisse-\d+\.md$/.test(f)) files.push(path.join(ROOT, 'docs', 'serial', f));

const problems = [];
for (const file of files) {
  fs.readFileSync(file, 'utf8').split('\n').forEach((row, i) => {
    for (const m of row.matchAll(RE)) problems.push(`${path.relative(ROOT, file)}:${i + 1}: ${m[0]} — “${row.trim().slice(0, 120)}”`);
  });
}
if (problems.length) {
  console.error(`${problems.length} yerdə Bakıdan başqa Azərbaycan şəhəri (8 Dek qaydası):\n` + problems.join('\n'));
  process.exit(1);
}
console.log(`check-cities: ${files.length} faylda Bakıdan başqa Azərbaycan şəhəri yoxdur.`);
