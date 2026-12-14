// Report only (not part of check-all). Usage: node scripts/audit-tasks.cjs <outDir>
// Stage 1 audit: dump every task (lesson cards, exams, pools) with full content, review, neighbours, skill and audio status.
const fs = require('node:fs'); const ts = require('typescript');
const path = require('node:path'); const R = path.resolve(__dirname, '..');
const OUT = path.resolve(process.argv[2] || require('node:os').tmpdir() + '/biltalk-audit'); fs.mkdirSync(OUT, { recursive: true });
require.extensions['.ts'] = (m, f) => m._compile(ts.transpileModule(fs.readFileSync(f, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true, resolveJsonModule: true } }).outputText, f);
const { designLessons } = require(R + '/src/data/designLessons.ts');
const { skillOf } = require(R + '/src/utils/skills.ts');
const { voicedLines } = require(R + '/src/utils/voiceRole.ts');
const { resolveLesson } = require(R + '/src/utils/designLesson.ts');
const manifest = require(R + '/audio/audio_manifest.json').entries;
const files = fs.readFileSync(R + '/src/data/audioFiles.ts', 'utf8') + fs.readFileSync(R + '/src/data/remoteAudioFiles.ts', 'utf8');
const byKey = new Map(); for (const e of manifest) byKey.set(e.role + '|' + e.text.trim(), e.id);
const audioOf = t => { try { return voicedLines(t).map(l => { const id = byKey.get(l.role + '|' + l.text.trim()); return { role: l.role, text: l.text, file: !!(id && files.includes(id)) }; }); } catch (e) { return [{ error: String(e).slice(0, 80) }]; } };
const TASK = new Set(['choice', 'write', 'two', 'voice', 'match', 'drag', 'profile']);
const slim = t => { const o = { ...t }; delete o.review; if (o.variants) o.variants = o.variants.map(v => ({ kind: v.kind, short: v.short, pattern: v.match && (v.match.pattern || v.match.option || v.match.options) })); return o; };
const unitOf = l => l.unit || 1;
const out = []; const pools = []; const seen = new Map(); const vocabCard = {};
for (const l0 of designLessons) {
  if (l0.reviewOf || l0.skillCheck) continue;
  const l = resolveLesson(l0);
  for (const v of l.vocabulary || []) (vocabCard[v.teachCard] ||= []).push(v.word);
  const cards = l.cards; const tasks = cards.filter(c => TASK.has(c.type));
  cards.forEach((c, pos) => {
    if (!TASK.has(c.type)) return;
    const seq = tasks.indexOf(c);
    const rec = { unit: unitOf(l), lesson: l.id, lessonTitle: l.title, number: l.number ?? l.order, part: l.part ?? 0, exam: !!l.exam,
      pos, seq, nTasks: tasks.length, id: c.id, type: c.type, title: c.title, skill: skillOf(c),
      prev: cards[pos - 1] ? `${cards[pos - 1].id}(${cards[pos - 1].type})` : null, next: cards[pos + 1] ? `${cards[pos + 1].id}(${cards[pos + 1].type})` : null,
      newWords: vocabCard[c.id] || [], audio: audioOf(c), task: slim(c),
      review: c.review ? { ...slim({ ...c, ...c.review }), audioLines: audioOf({ ...c, ...c.review }) } : null };
    if (seen.has(c.id)) rec.duplicateOf = seen.get(c.id); else seen.set(c.id, l.id);
    out.push(rec);
  });
  for (const p of l.pool || []) pools.push({ unit: unitOf(l), lesson: l.id, id: p.id, type: p.type, title: p.title, skill: skillOf(p), audio: audioOf(p), task: slim(p), review: p.review ? slim({ ...p, ...p.review }) : null });
}
fs.writeFileSync(OUT + '/tasks.json', JSON.stringify(out));
fs.writeFileSync(OUT + '/pools.json', JSON.stringify(pools));
for (const u of [1, 2, 3, 4, 5, 6]) fs.writeFileSync(OUT + `/tasks_u${u}.json`, JSON.stringify(out.filter(r => r.unit === u), null, 1));
for (const u of [1, 2, 3, 4, 5, 6]) fs.writeFileSync(OUT + `/pools_u${u}.json`, JSON.stringify(pools.filter(r => r.unit === u), null, 1));
// --- summary numbers ---
const uniq = new Set(out.map(r => r.id)); const dup = out.filter(r => r.duplicateOf);
const S = {}; const add = (k, n = 1) => S[k] = (S[k] || 0) + n;
for (const r of out) { add('tasks'); add(`u${r.unit}`); if (r.exam) add('examTasks'); if (r.review) add('reviews'); add('skill_' + r.skill); add(`u${r.unit}_${r.skill}`); }
for (const p of pools) { add('pool'); if (p.review) add('poolReviews'); add('poolSkill_' + p.skill); }
const poolUniq = new Set(pools.map(p => p.id));
const lessons = [...new Set(out.map(r => r.lesson))];
const missingAudio = out.flatMap(r => r.audio.filter(a => a.file === false).map(a => `${r.id}: ${a.role} "${a.text}"`));
console.log(JSON.stringify({ ...S, uniqueIds: uniq.size, duplicateRows: dup.length, dupSample: dup.slice(0, 5).map(d => d.id + '@' + d.lesson), poolUnique: poolUniq.size, lessonsOrParts: lessons.length, examLessons: [...new Set(out.filter(r => r.exam).map(r => r.lesson))].length, missingAudioLines: missingAudio.length, missingAudioSample: missingAudio.slice(0, 5) }, null, 1));
