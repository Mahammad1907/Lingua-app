// A two-message writing task that is a message (not a form) must be a chat: it needs `thread` (28 Nov 2026, user:
// “this screen was WhatsApp-style” — Bölmə 2–3 message tasks were plain fields because `thread` is optional).
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..', 'src', 'data');
const files = [];
(function walk(dir) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (/\.ts$/.test(f)) files.push(p);
  }
})(root);

const bad = [];
let seen = 0;
for (const file of files) {
  const src = fs.readFileSync(file, 'utf8');
  const re = /type: 'two', id: '([^']+)'[\s\S]*?prompt: '([^']*)'([\s\S]*?)fields: \[/g;
  let m;
  while ((m = re.exec(src))) {
    const [, id, prompt, between] = m;
    const message = /mesaj|yazırsan|yazdı/i.test(prompt) && !/vərəq|forma/i.test(prompt);
    if (!message) continue;
    seen++;
    if (!/thread:/.test(between)) bad.push(`${path.relative(root, file)} ${id}: “${prompt.split('\\n')[0]}” — söhbət (thread) yoxdur`);
  }
}

if (bad.length) {
  console.error(`check-message-chat: ${bad.length} mesaj tapşırığı söhbət tipində deyil:\n  ` + bad.join('\n  '));
  process.exit(1);
}
console.log(`check-message-chat: ${seen} mesaj tapşırığının hamısı söhbət tipindədir.`);
