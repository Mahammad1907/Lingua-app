// MONOTONLUQ_VE_MUXTELIFLIK_AUDITI.md üçün bütün rəqəmlər. Repo yalnız oxunur (heç nə yazılmır).
// Usage: node monotonluq.cjs  → writes monotonluq.json + monotonluq_tables.md next to this script.
// Köhnə: /tmp/.../audit/tasks.json + pools.json (repo-dan çıxarılmış kartlar). Yeni: v2/map/out/*.json (640 + 159 sətir).
const fs = require('node:fs'); const path = require('node:path');
const V2 = '/tmp/claude-0/s/003599019786/scratchpad/v2';
const tasks = require('/tmp/claude-0/s/003599019786/scratchpad/audit/tasks.json');
const pools = require('/tmp/claude-0/s/003599019786/scratchpad/audit/pools.json');
const rows = new Map();
for (const f of fs.readdirSync(V2 + '/map/out')) for (const r of JSON.parse(fs.readFileSync(V2 + '/map/out/' + f, 'utf8'))) rows.set(r.id, { ...r, _f: f });

// ---------- helpers ----------
const lowAz = s => String(s || '').replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase().normalize('NFC');
const STOP = new Set('sən sənə sənin səni səndən ona onun onu ondan bir və ya ki bu o də da ilə üçün nə necə hansı kim cavab ver yaz de dinlə toxun soruş indi sonra əvvəl qısa ingiliscə mesaj olar olur edir deyir yazır'.split(' '));
const stem = w => w.slice(0, 5);
const toks = s => new Set(lowAz(s).split(/[^a-zəığöşüç]+/).filter(w => w.length >= 3 && !STOP.has(w)).map(stem));
const jac = (a, b) => { if (!a.size && !b.size) return 1; let i = 0; for (const x of a) if (b.has(x)) i++; return i / (a.size + b.size - i); };
const normEn = s => String(s || '').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
const enSet = arr => new Set((arr || []).map(x => normEn(typeof x === 'string' ? x : x.text)).filter(Boolean));
const setEq = (a, b) => a.size === b.size && [...a].every(x => b.has(x));
const pct = (a, b) => b ? Math.round(1000 * a / b) / 10 : 0;
const dayKey = t => `U${t.unit}${t.exam ? 'X' : 'D' + t.number}`;
const short = l => l.replace('a1_en_', '');

// ---------- course order ----------
const lessonTasks = tasks.filter(t => rows.has(t.id));
const partOrder = []; const byPart = new Map();
for (const t of lessonTasks) { if (!byPart.has(t.lesson)) { byPart.set(t.lesson, []); partOrder.push(t.lesson); } byPart.get(t.lesson).push(t); }
for (const l of partOrder) byPart.get(l).sort((a, b) => a.pos - b.pos);
const dayOrder = []; const byDay = new Map();
for (const l of partOrder) { const t0 = byPart.get(l)[0]; const k = dayKey(t0); if (!byDay.has(k)) { byDay.set(k, { key: k, unit: t0.unit, exam: t0.exam, parts: [] }); dayOrder.push(k); } byDay.get(k).parts.push(l); }
const dayIdx = new Map(dayOrder.map((k, i) => [k, i]));
const oldKind = t => t.type + '/' + t.skill; // köhnə ekran növü = kart tipi + bacarıq (choice/listening ≠ choice/reading)
const rowOf = t => rows.get(t.id);

// ---------- 1. ardıcıllıq: köhnə vs yeni ----------
const seqStats = { old: { typePairs: [], kindPairs: [], titlePairs: [], run3kind: [] }, new: { modePairs: [], screenPairs: [], screen3: [], mic3: [], kb3: [] } };
const MIC = new Set(['S1', 'S2', 'S3']);
const isKb = r => r.screen === 'W1' || (['L1', 'S2'].includes(r.screen) && /\.qeyd$/.test(r.mode));
for (const l of partOrder) {
  const L = byPart.get(l);
  for (let i = 1; i < L.length; i++) {
    const a = L[i - 1], b = L[i], ra = rowOf(a), rb = rowOf(b);
    const pair = `${a.id}→${b.id}`, direct = b.pos - a.pos === 1;
    if (a.type === b.type) seqStats.old.typePairs.push({ l, pair, v: a.type, direct });
    if (oldKind(a) === oldKind(b)) seqStats.old.kindPairs.push({ l, pair, v: oldKind(a), direct });
    if (a.title === b.title) seqStats.old.titlePairs.push({ l, pair, v: a.title, direct });
    if (i >= 2 && oldKind(L[i - 2]) === oldKind(a) && oldKind(a) === oldKind(b)) seqStats.old.run3kind.push({ l, ids: [L[i - 2].id, a.id, b.id], v: oldKind(b) });
    if (ra.mode === rb.mode) seqStats.new.modePairs.push({ l, pair, v: ra.mode });
    if (ra.screen === rb.screen) seqStats.new.screenPairs.push({ l, pair, v: `${ra.mode}→${rb.mode}`, direct });
    if (i >= 2) { const rc = rowOf(L[i - 2]); if (rc.screen === ra.screen && ra.screen === rb.screen) seqStats.new.screen3.push({ l, ids: [L[i - 2].id, a.id, b.id] });
      if ([rc, ra, rb].every(r => MIC.has(r.screen))) seqStats.new.mic3.push({ l, ids: [L[i - 2].id, a.id, b.id] });
      if ([rc, ra, rb].every(isKb)) seqStats.new.kb3.push({ l, ids: [L[i - 2].id, a.id, b.id] }); }
  }
}
// eyni günün hissə sərhədi (hissə k-nın sonu → hissə k+1-in əvvəli)
const boundary = [];
for (const k of dayOrder) { const P = byDay.get(k).parts; for (let i = 1; i < P.length; i++) { const a = byPart.get(P[i - 1]).at(-1), b = byPart.get(P[i])[0];
  boundary.push({ day: k, pair: `${a.id}→${b.id}`, oldSame: oldKind(a) === oldKind(b), oldV: oldKind(a) + ' / ' + oldKind(b), newSame: rowOf(a).mode === rowOf(b).mode, sameScreen: rowOf(a).screen === rowOf(b).screen, newV: rowOf(a).mode + ' / ' + rowOf(b).mode }); } }

// ---------- 2. müxtəliflik: hissə / gün / bölmə ----------
const distinct = (L, f) => new Set(L.map(f)).size;
const maxShare = (L, f) => { const c = {}; L.forEach(x => c[f(x)] = (c[f(x)] || 0) + 1); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return { k, v, share: pct(v, L.length) }; };
const parts = partOrder.map(l => { const L = byPart.get(l); const R = L.map(rowOf); const t0 = L[0];
  const modeCount = {}; R.forEach(r => modeCount[r.mode] = (modeCount[r.mode] || 0) + 1);
  return { lesson: l, day: dayKey(t0), n: L.length, exam: t0.exam, oldTypes: distinct(L, t => t.type), oldKinds: distinct(L, oldKind), oldTitles: distinct(L, t => t.title),
    screens: distinct(R, r => r.screen), modes: distinct(R, r => r.mode), topOld: maxShare(L, oldKind), topNew: maxShare(R, r => r.screen), topMode: maxShare(R, r => r.mode),
    modeRepeats: Object.entries(modeCount).filter(([, v]) => v >= 2).map(([m, v]) => `${m}×${v}`) }; });
const days = dayOrder.map(k => { const D = byDay.get(k); const L = D.parts.flatMap(l => byPart.get(l)); const R = L.map(rowOf);
  return { day: k, n: L.length, parts: D.parts.length, exam: D.exam, oldTypes: distinct(L, t => t.type), oldKinds: distinct(L, oldKind), screens: distinct(R, r => r.screen), modes: distinct(R, r => r.mode), topMode: maxShare(R, r => r.mode), topOld: maxShare(L, oldKind) }; });
const units = [1, 2, 3, 4, 5, 6].map(u => { const L = lessonTasks.filter(t => t.unit === u); const R = L.map(rowOf);
  const modes = {}; R.forEach(r => modes[r.mode] = (modes[r.mode] || 0) + 1);
  return { unit: u, n: L.length, oldTypes: distinct(L, t => t.type), oldKinds: distinct(L, oldKind), oldTitles: distinct(L, t => t.title), screens: distinct(R, r => r.screen), modes: distinct(R, r => r.mode), topMode: maxShare(R, r => r.mode), topOld: maxShare(L, oldKind), modeList: modes }; });
const ALLMODES = 'S1.cavab S1.basla S1.ozun S1.sekil S1.otur S1.duzelt S1.novbe S2.sec S2.qeyd S2.hazirla S3.budaq S3.baslat S3.temir S3.duzelis L1.tap L1.kime L1.qeyd L1.hazirla L1.qerar L1.ferq R1.kime R1.hara R1.son R1.cavabsiz R1.detektiv W1.cavab W1.ilk W1.sesli W1.iki W1.forma W1.sekil W1.xeber W1.qaralama'.split(' ');
const courseMode = {}; const courseScreen = {}; const courseOld = {};
lessonTasks.forEach(t => { const r = rowOf(t); courseMode[r.mode] = (courseMode[r.mode] || 0) + 1; courseScreen[r.screen] = (courseScreen[r.screen] || 0) + 1; courseOld[oldKind(t)] = (courseOld[oldKind(t)] || 0) + 1; });
const unusedModes = ALLMODES.filter(m => !courseMode[m]);
const rareModes = ALLMODES.filter(m => courseMode[m] && courseMode[m] <= 3).map(m => `${m}×${courseMode[m]}`);
const overMode = Object.entries(courseMode).filter(([, v]) => v / lessonTasks.length > 0.10).map(([m, v]) => ({ m, v, share: pct(v, lessonTasks.length) }));
const overScreen = Object.entries(courseScreen).filter(([, v]) => v / lessonTasks.length > 0.25).map(([m, v]) => ({ m, v, share: pct(v, lessonTasks.length) }));

// ---------- 3. situasiya, yer, səhnə təkrarı ----------
const PLACES = { kafe: /kafe/, hostel: /hostel/, kurs: /kurs(?!or)|sinif|dərs/, ofis: /ofis|iş yer|işdə/, 'hava limanı': /hava liman|pasport növb/, 'qeydiyyat/resepsiya': /qeydiyyat|resepsiya/, ziyafət: /ziyafət|ad gün/, klub: /klub/, 'idman zalı': /idman zal|zalda|zalın/, bazar: /bazar/, mağaza: /mağaza/, 'ev/mətbəx': /\bev(?:də|in|ə|dən)?\b|mətbəx|otaq/, qatar: /qatar/, avtobus: /avtobus|dayanacaq/, park: /\bpark/, restoran: /restoran/ };
const CHAN = { çat: /çat|mesaj (?:yaz|göndər)|yazır|yazıb|yazdı/, 'səsli mesaj': /səsli mesaj/, 'video zəng': /video/, telefon: /telefonda|zəng/ };
const NAMES = { İlora: /ilora/, Lamir: /lamir/, Tessa: /tessa/ };
const placeOf = s => { const x = lowAz(s); return Object.keys(PLACES).filter(p => PLACES[p].test(x)); };
const namesOf = s => { const x = lowAz(s); return Object.keys(NAMES).filter(p => NAMES[p].test(x)); };
const sceneOf = v => { const m = String(v || '').match(/drawnscene\s+([a-z0-9_-]+)|(u\d\/[a-z0-9_-]+)\s*fonu|səhnə[:\s]+([^,|;)]+)/i); return m ? lowAz(m[1] || m[2] || m[3]).trim() : null; };
const items = lessonTasks.map(t => { const r = rowOf(t); return { id: t.id, day: dayKey(t), di: dayIdx.get(dayKey(t)), lesson: t.lesson, exam: t.exam, mode: r.mode, sit: r.situation_az || '', tok: toks(r.situation_az), places: placeOf(r.situation_az), names: namesOf(r.situation_az), scene: sceneOf(r.visual), vis: lowAz(r.visual), acc: enSet(r.accepted), pl: enSet(r.partner_lines), en: enSet(r.shown_english),
  oldSit: [t.task.prompt, t.task.audio].filter(Boolean).join(' '), oldTok: toks(t.task.prompt) }; });
const SIM = 0.5; // eşik (mənim seçimim): stem-Jaccard ≥ 0.5 = situasiya mətni demək olar eynidir
const simPairs = { new: [], old: [] };
for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) {
  const a = items[i], b = items[j]; if (Math.abs(a.di - b.di) > 1) continue; if (a.exam !== b.exam && !(a.exam || b.exam)) continue;
  const sn = jac(a.tok, b.tok), so = jac(a.oldTok, b.oldTok);
  const sameDay = a.di === b.di;
  if (sn >= SIM && a.tok.size >= 3 && b.tok.size >= 3) simPairs.new.push({ a: a.id, b: b.id, sim: Math.round(sn * 100) / 100, sameDay, sameMode: a.mode === b.mode, sameEn: setEq(a.acc, b.acc) && a.acc.size > 0, sa: a.sit.replace(/\n/g, ' / '), sb: b.sit.replace(/\n/g, ' / ') });
  if (so >= SIM && a.oldTok.size >= 3 && b.oldTok.size >= 3) simPairs.old.push({ a: a.id, b: b.id, sim: Math.round(so * 100) / 100, sameDay });
}
// yer: gün üzrə pay və ardıcıl günlərdə üstünlük
const placeDay = dayOrder.map(k => { const I = items.filter(x => x.day === k); const c = {}; I.forEach(x => x.places.forEach(p => c[p] = (c[p] || 0) + 1)); const top = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
  return { day: k, n: I.length, withPlace: I.filter(x => x.places.length).length, top: top ? top[0] : '—', topN: top ? top[1] : 0, topShare: top ? pct(top[1], I.length) : 0, all: c }; });
const placeStreaks = []; // eyni yer ≥3 ardıcıl gündə ≥25% pay ilə
for (const p of Object.keys(PLACES)) { let run = []; const flush = () => { if (run.length >= 3) placeStreaks.push({ place: p, days: run.map(x => x.day), shares: run.map(x => pct(x.all[p], x.n)) }); run = []; };
  for (const d of placeDay) { if (d.day.includes('X')) { flush(); continue; } if ((d.all[p] || 0) / d.n >= 0.25) run.push(d); else flush(); } flush(); }
const placeCourse = {}; items.forEach(x => x.places.forEach(p => placeCourse[p] = (placeCourse[p] || 0) + 1));
const noPlace = items.filter(x => !x.places.length).length;
// səhnə (visual-da adı çəkilən fon/səhnə)
const sceneCount = {}; items.forEach(x => { if (x.scene) sceneCount[x.scene] = (sceneCount[x.scene] || 0) + 1; });
const sceneAdj = []; for (const l of partOrder) { const L = byPart.get(l); for (let i = 1; i < L.length; i++) { const a = items.find(x => x.id === L[i - 1].id), b = items.find(x => x.id === L[i].id); if (a.scene && a.scene === b.scene) sceneAdj.push({ l, pair: `${a.id}→${b.id}`, scene: a.scene }); } }
// ad: Tessa U1–U3-də (characters.ts: "Used from Bölmə 4 on")
const tessaEarly = items.filter(x => x.names.includes('Tessa') && Number(x.day[1]) < 4).map(x => x.id);
const tessaEarlyRole = lessonTasks.filter(t => t.unit < 4 && (rowOf(t).partner_lines || []).some(p => p.role === 'friend')).map(t => t.id);
const tessaEarlyOld = lessonTasks.filter(t => t.unit < 4 && (t.audio || []).some(a => a.role === 'friend')).map(t => t.id);

// ---------- 4. tərəf-müqabil və səslər ----------
const roleCount = (list, get) => { const c = {}; list.forEach(x => get(x).forEach(r => c[r] = (c[r] || 0) + 1)); return c; };
const newRolesOf = r => [...new Set((r.partner_lines || []).map(p => p.role))];
const oldRolesOf = t => [...new Set((t.audio || []).map(a => a.role))];
const roleUnit = [1, 2, 3, 4, 5, 6].map(u => { const L = lessonTasks.filter(t => t.unit === u); return { unit: u, n: L.length, old: roleCount(L, oldRolesOf), new: roleCount(L.map(rowOf), newRolesOf), oldNone: L.filter(t => !oldRolesOf(t).length).length, newNone: L.filter(t => !newRolesOf(rowOf(t)).length).length }; });
// eyni əsas səs (narrator-dan başqa ilk rol) ardıcıl ≥4 tapşırıqda, hissə daxilində
const mainRole = roles => roles.filter(r => r !== 'narrator')[0] || null;
const roleRuns = { old: [], new: [] };
for (const l of partOrder) { const L = byPart.get(l);
  for (const [k, get] of [['old', t => mainRole(oldRolesOf(t))], ['new', t => mainRole(newRolesOf(rowOf(t)))]]) {
    let run = []; const flush = () => { if (run.length >= 4) roleRuns[k].push({ l, role: get(run[0]), ids: run.map(t => t.id) }); run = []; };
    for (const t of L) { const r = get(t); if (r && run.length && get(run[0]) === r) run.push(t); else { flush(); if (r) run = [t]; } } flush(); } }
// adlı personaj situasiya mətnində gün üzrə
const nameDay = dayOrder.map(k => { const I = items.filter(x => x.day === k); const c = {}; I.forEach(x => x.names.forEach(p => c[p] = (c[p] || 0) + 1)); return { day: k, n: I.length, ...c }; });
const nameHeavy = nameDay.filter(d => ['İlora', 'Lamir', 'Tessa'].some(nm => (d[nm] || 0) / d.n > 0.4)).map(d => ({ day: d.day, n: d.n, İlora: d.İlora || 0, Lamir: d.Lamir || 0, Tessa: d.Tessa || 0 }));
// yeni səs sətirləri rol üzrə
const newAudioRole = {}; for (const r of rows.values()) for (const a of [...(r.new_audio || [])]) newAudioRole[a.role] = (newAudioRole[a.role] || 0) + 1;

// ---------- 5. review variantı ----------
const DIMS = { adam: /adam|personaj|→ *(?:i̇?lora|lamir|tessa)|qonşu|ofisiant|tanış/, yer: /yer/, fakt: /fakt/, polyarlıq: /polyar|bəli|xeyr|inkar/, kanal: /kanal|video|zəng|çat|səsli/ };
const reviewNew = []; const reviewOld = [];
for (const t of lessonTasks) { if (t.exam) continue; const r = rowOf(t); const v = r.review_variant; if (!v) { reviewNew.push({ id: t.id, missing: true }); continue; }
  const ch = lowAz(v.change); const dims = Object.keys(DIMS).filter(d => DIMS[d].test(ch));
  const sameAcc = setEq(enSet(r.accepted), enSet(v.accepted)) && enSet(r.accepted).size > 0;
  const mainPl = enSet(r.partner_lines), revPl = enSet(v.partner_lines), mainEn = enSet(r.shown_english), revEn = enSet(v.shown_english);
  const samePl = setEq(mainPl, revPl), sameEn = setEq(mainEn, revEn);
  const anyEnglish = mainPl.size + revPl.size + mainEn.size + revEn.size + enSet(r.accepted).size > 0;
  const sameEnglish = anyEnglish && samePl && sameEn && (sameAcc || (!enSet(r.accepted).size && !enSet(v.accepted).size));
  const sit = jac(toks(r.situation_az), toks(v.situation_az));
  reviewNew.push({ id: t.id, unit: t.unit, mode: r.mode, dims, nd: dims.length, sameEnglish, sameAcc, samePl, sameEn, sit: Math.round(sit * 100) / 100, change: v.change, sa: (r.situation_az || '').replace(/\n/g, ' / '), sb: (v.situation_az || '').replace(/\n/g, ' / ') });
  // köhnə review: eyni səs mətni + eyni cavab
  const o = t.task, rv = t.review; if (!rv) { reviewOld.push({ id: t.id, none: true }); continue; }
  const oa = normEn(o.audio), ra = normEn(rv.audio); const oAns = JSON.stringify(o.rule?.answers || o.answer || o.answers || o.rows || o.fields?.map(f => f.rule?.answers) || ''), rAns = JSON.stringify(rv.rule?.answers || rv.answer || rv.answers || rv.rows || rv.fields?.map(f => f.rule?.answers) || '');
  reviewOld.push({ id: t.id, sameAudio: !!oa && oa === ra, sameAnswer: normEn(oAns) === normEn(rAns), samePrompt: normEn(o.prompt) === normEn(rv.prompt), sit: Math.round(jac(toks(o.prompt), toks(rv.prompt)) * 100) / 100 });
}
const revWeak = reviewNew.filter(x => !x.missing && (x.sameEnglish || x.nd === 0 || (x.nd === 1 && x.sit >= 0.5)));
const revStats = { n: reviewNew.length, missing: reviewNew.filter(x => x.missing).length, sameEnglish: reviewNew.filter(x => x.sameEnglish).length, sameAcc: reviewNew.filter(x => x.sameAcc).length,
  nd0: reviewNew.filter(x => x.nd === 0).length, nd1: reviewNew.filter(x => x.nd === 1).length, nd2p: reviewNew.filter(x => x.nd >= 2).length, sitHigh: reviewNew.filter(x => x.sit >= 0.5).length,
  dimCount: Object.fromEntries(Object.keys(DIMS).map(d => [d, reviewNew.filter(x => x.dims?.includes(d)).length])), weak: revWeak.length };
const revOldStats = { n: reviewOld.length, none: reviewOld.filter(x => x.none).length, sameAnswer: reviewOld.filter(x => x.sameAnswer).length, sameAudio: reviewOld.filter(x => x.sameAudio).length, samePrompt: reviewOld.filter(x => x.samePrompt).length, sameBoth: reviewOld.filter(x => x.sameAnswer && (x.sameAudio || x.samePrompt)).length, sitHigh: reviewOld.filter(x => x.sit >= 0.5).length };

// ---------- 6. pool dərsi təkrarlayır? ----------
const poolNew = []; const poolOld = [];
for (const p of pools) { const r = rows.get(p.id); if (!r) continue; const L = lessonTasks.filter(t => t.lesson === p.lesson);
  let best = null;
  for (const t of L) { const m = rowOf(t); const cands = [['əsas', m], ['review', { ...m.review_variant }]];
    for (const [which, x] of cands) { if (!x) continue;
      const accEq = enSet(r.accepted).size > 0 && setEq(enSet(r.accepted), enSet(x.accepted));
      const plEq = enSet(r.partner_lines).size > 0 && setEq(enSet(r.partner_lines), enSet(x.partner_lines));
      const enEq = enSet(r.shown_english).size > 0 && setEq(enSet(r.shown_english), enSet(x.shown_english));
      const sit = jac(toks(r.situation_az), toks(x.situation_az));
      const score = (accEq ? 1 : 0) + (plEq ? 1 : 0) + (enEq ? 1 : 0) + (sit >= SIM ? 1 : 0) + (r.mode === m.mode ? 0.5 : 0);
      if (!best || score > best.score) best = { score, t: t.id, which, accEq, plEq, enEq, sit: Math.round(sit * 100) / 100, sameMode: r.mode === m.mode }; } }
  const englishCopy = best && (best.accEq || best.plEq || best.enEq) && best.sameMode;
  poolNew.push({ id: p.id, lesson: p.lesson, mode: r.mode, ...best, englishCopy, repeat: best && best.score >= 2 });
  // köhnə: pool səsi / cavabı dərs kartı ilə eyni?
  const pa = normEn(p.task.audio); const pAns = normEn(JSON.stringify(p.task.answer || p.task.rule?.answers || p.task.rows || ''));
  const hit = L.find(t => (pa && (normEn(t.task.audio) === pa || normEn(t.review?.audio) === pa)) || (pAns && pAns.length > 3 && (normEn(JSON.stringify(t.task.answer || t.task.rule?.answers || t.task.rows || '')) === pAns)));
  poolOld.push({ id: p.id, copy: !!hit, of: hit?.id });
}
const poolStats = { n: poolNew.length, repeat: poolNew.filter(x => x.repeat).length, englishCopy: poolNew.filter(x => x.englishCopy).length, oldCopy: poolOld.filter(x => x.copy).length };
// pool daxilində: eyni dərsin pool-unda eyni rejim
const poolModeDup = {}; for (const x of poolNew) { const k = x.lesson + '|' + x.mode; poolModeDup[k] = (poolModeDup[k] || []).concat(x.id); }
const poolModeDupList = Object.entries(poolModeDup).filter(([, v]) => v.length >= 3).map(([k, v]) => ({ lesson: short(k.split('|')[0]), mode: k.split('|')[1], ids: v }));


// ---------- 7. əlavə: brif hədləri, vizual şablon, review sinifləri ----------
// brif §15: 8–10 tapşırıq → ≥5 rejim, ≥4 ekran; 5–7 → ≥4 rejim, ≥3 ekran; ekran ≤~30% (hissə və gün üzrə)
const briefNeed = n => n >= 8 && n <= 10 ? [4, 5] : n >= 5 && n <= 7 ? [3, 4] : null;
const briefPart = parts.filter(p => { const b = briefNeed(p.n); return b && (p.screens < b[0] || p.modes < b[1]); }).map(p => p.lesson);
const share30 = (L) => { const c = {}; L.forEach(r => c[r.screen] = (c[r.screen] || 0) + 1); return Object.entries(c).filter(([, v]) => v / L.length > 0.3).map(([k, v]) => `${k} ${v}/${L.length}`); };
const LETTERS = /^U2D[1-6]$/;
const dayShare = dayOrder.map(k => { const L = byDay.get(k).parts.flatMap(l => byPart.get(l)).map(rowOf); return { day: k, n: L.length, over: share30(L) }; }).filter(d => d.over.length);
const partShare = partOrder.map(l => ({ l, n: byPart.get(l).length, over: share30(byPart.get(l).map(rowOf)) })).filter(p => p.over.length);
// vizual şablon = visual sahəsinin "mövcud:" hissəsində ilk komponent
const tmpl = r => { const m = String(r.visual || '').replace(/^\s*mövcud\s*:\s*/i, '').split(/[|,;(]/)[0].trim().toLowerCase(); return m || '—'; };
const tmplRuns = { new: [], old: [] };
for (const l of partOrder) { const L = byPart.get(l);
  for (const [k, get] of [['new', t => tmpl(rowOf(t))], ['old', t => t.type]]) { let run = [];
    const flush = () => { if (run.length >= 3) tmplRuns[k].push({ l, v: get(run[0]), ids: run.map(t => t.id) }); run = []; };
    for (const t of L) { if (run.length && get(run[0]) === get(t)) run.push(t); else { flush(); run = [t]; } } flush(); } }
const tmplCourse = {}; lessonTasks.forEach(t => { const k = tmpl(rowOf(t)); tmplCourse[k] = (tmplCourse[k] || 0) + 1; });
// review sinifləri
const revA = reviewNew.filter(x => x.sameEnglish).map(x => x.id);               // eyni ingiliscə: əzbər cavab işləyir
const revB = reviewNew.filter(x => !x.missing && !x.sameEnglish && x.sit >= 0.75).map(x => x.id); // situasiya mətni demək olar eyni
const revC = reviewNew.filter(x => x.nd === 1 && !revA.includes(x.id) && !revB.includes(x.id)).map(x => x.id); // yalnız 1 ölçü dəyişir
const nameHeavy60 = nameDay.filter(d => ['İlora', 'Lamir', 'Tessa'].some(nm => (d[nm] || 0) / d.n > 0.6)).map(d => ({ day: d.day, n: d.n, İlora: d.İlora || 0, Lamir: d.Lamir || 0, Tessa: d.Tessa || 0 }));
const simTier = simPairs.new.map(p => ({ ...p, exam: /x_/.test(p.a + p.b), tier: p.sim >= 0.9 && p.sameMode ? 'A' : p.sameMode && p.sim >= 0.6 ? 'B' : p.sameMode ? 'C' : 'D' }));
const extra = { briefPart, dayShare, partShare, tmplRuns: { newN: tmplRuns.new.length, oldN: tmplRuns.old.length, list: tmplRuns.new }, tmplCourse: Object.entries(tmplCourse).sort((a, b) => b[1] - a[1]).slice(0, 8),
  rev: { A: revA, B: revB, C: revC }, nameHeavy60, simTier, oldRolesCourse: roleCount(lessonTasks, oldRolesOf), newRolesCourse: roleCount(lessonTasks.map(rowOf), newRolesOf),
  oldNoneCourse: lessonTasks.filter(t => !oldRolesOf(t).length).length, newNoneCourse: lessonTasks.filter(t => !newRolesOf(rowOf(t)).length).length,
  dayModes: days.map(d => `${d.day}:${d.oldKinds}→${d.modes}`), revWeakIds: revWeak.map(x => x.id) };
fs.writeFileSync(path.join(__dirname, 'monotonluq_extra.json'), JSON.stringify(extra, null, 1));
console.log(JSON.stringify({ briefPart, dayShare, partShare, tmplN: extra.tmplRuns, tmplCourse: extra.tmplCourse, rev: { A: revA.length, B: revB.length, C: revC.length }, nameHeavy60, tiers: simTier.reduce((c, p) => (c[p.tier] = (c[p.tier] || 0) + 1, c), {}), roles: [extra.oldRolesCourse, extra.newRolesCourse, extra.oldNoneCourse, extra.newNoneCourse] }, null, 1));

// ---------- output ----------
const out = { seq: { oldTypePairs: seqStats.old.typePairs.length, oldTypeDirect: seqStats.old.typePairs.filter(x => x.direct).length, oldKindPairs: seqStats.old.kindPairs.length, oldKindDirect: seqStats.old.kindPairs.filter(x => x.direct).length, oldTitlePairs: seqStats.old.titlePairs.length, oldRun3: seqStats.old.run3kind.length,
    newModePairs: seqStats.new.modePairs.length, newScreenPairs: seqStats.new.screenPairs.length, newScreen3: seqStats.new.screen3.length, mic3: seqStats.new.mic3.length, kb3: seqStats.new.kb3.length },
  boundary: { n: boundary.length, oldSame: boundary.filter(b => b.oldSame).length, newSame: boundary.filter(b => b.newSame).length, sameScreen: boundary.filter(b => b.sameScreen).length, list: boundary.filter(b => b.newSame || b.oldSame) },
  course: { n: lessonTasks.length, modes: Object.keys(courseMode).length, unusedModes, rareModes, overMode, overScreen, courseScreen, courseMode, oldKinds: courseOld },
  units, parts, days, simPairs: { newN: simPairs.new.length, newSameDay: simPairs.new.filter(x => x.sameDay).length, newSameMode: simPairs.new.filter(x => x.sameMode).length, newSameEn: simPairs.new.filter(x => x.sameEn).length, oldN: simPairs.old.length, list: simPairs.new },
  place: { course: placeCourse, noPlace, streaks: placeStreaks, perDay: placeDay.map(({ all, ...d }) => d) }, scene: { count: sceneCount, adj: sceneAdj },
  names: { tessaEarly, tessaEarlyRole, tessaEarlyOld, nameHeavy }, roles: { roleUnit, runsOld: roleRuns.old.length, runsNew: roleRuns.new.length, runs: roleRuns.new, newAudioRole },
  review: { stats: revStats, old: revOldStats, weak: revWeak }, pool: { stats: poolStats, list: poolNew.filter(x => x.repeat || x.englishCopy), modeDup: poolModeDupList },
  seqLists: { modePairs: seqStats.new.modePairs, screenPairs: seqStats.new.screenPairs, oldRun3: seqStats.old.run3kind, oldKindPairs: seqStats.old.kindPairs } };
fs.writeFileSync(path.join(__dirname, 'monotonluq.json'), JSON.stringify(out, null, 1));
console.log(JSON.stringify({ seq: out.seq, boundary: { ...out.boundary, list: out.boundary.list.length }, course: { modes: out.course.modes, unusedModes, rareModes, overMode, overScreen }, sim: { ...out.simPairs, list: undefined }, place: { course: placeCourse, noPlace, streaks: placeStreaks }, scene: { n: Object.keys(sceneCount).length, adj: sceneAdj.length },
  names: { tessaEarly: tessaEarly.length, tessaEarlyRole: tessaEarlyRole.length, tessaEarlyOld: tessaEarlyOld.length, nameHeavy: nameHeavy.length }, roles: { runsOld: roleRuns.old.length, runsNew: roleRuns.new.length, newAudioRole }, review: { revStats, revOldStats }, pool: { poolStats, modeDup: poolModeDupList.length } }, null, 1));

// ---------- 8. xülasə cədvəlləri (sənəd üçün) ----------
{
  const avg = (L, f) => Math.round(10 * L.reduce((s, x) => s + f(x), 0) / L.length) / 10;
  const lp = parts.filter(p => !p.exam), xp = parts.filter(p => p.exam);
  const dayCeil = dayOrder.map(k => { const L = byDay.get(k).parts.flatMap(l => byPart.get(l)).map(rowOf); const c = {}; L.forEach(r => c[r.screen] = (c[r.screen] || 0) + 1);
    return { day: k, n: L.length, over: Object.entries(c).filter(([, v]) => v > Math.ceil(0.3 * L.length)).map(([s, v]) => `${s} ${v}/${L.length} (${pct(v, L.length)}%)`) }; }).filter(d => d.over.length);
  const summary = {
    partsAvg: { lessonParts: lp.length, examParts: xp.length, oldTypes: avg(lp, p => p.oldTypes), oldKinds: avg(lp, p => p.oldKinds), screens: avg(lp, p => p.screens), modes: avg(lp, p => p.modes),
      examOldKinds: avg(xp, p => p.oldKinds), examModes: avg(xp, p => p.modes), partsModeRepeat: lp.filter(p => p.modeRepeats.length).length, partsOldTop50: lp.filter(p => p.topOld.share > 50).length, partsNewTop50: lp.filter(p => p.topNew.share > 50).length },
    daysAvg: { n: days.filter(d => !d.exam).length, oldKinds: avg(days.filter(d => !d.exam), d => d.oldKinds), modes: avg(days.filter(d => !d.exam), d => d.modes), minModes: Math.min(...days.filter(d => !d.exam).map(d => d.modes)), minModesDays: days.filter(d => !d.exam && d.modes <= 5).map(d => d.day) },
    unitTable: units.map(u => ({ unit: u.unit, n: u.n, oldTypes: u.oldTypes, oldKinds: u.oldKinds, oldTitles: u.oldTitles, screens: u.screens, modes: u.modes, topMode: `${u.topMode.k} ${u.topMode.v} (${u.topMode.share}%)`, topOld: `${u.topOld.k} ${u.topOld.v} (${u.topOld.share}%)` })),
    dayCeil, courseTop: Object.entries(courseMode).sort((a, b) => b[1] - a[1]).slice(0, 6).map(([m, v]) => `${m} ${v} (${pct(v, lessonTasks.length)}%)`), oldCourseTop: Object.entries(courseOld).sort((a, b) => b[1] - a[1]).slice(0, 4).map(([m, v]) => `${m} ${v} (${pct(v, lessonTasks.length)}%)`),
    modeRepeatParts: lp.filter(p => p.modeRepeats.length).map(p => `${short(p.lesson)}: ${p.modeRepeats.join(', ')}`),
  };
  fs.writeFileSync(path.join(__dirname, 'monotonluq_summary.json'), JSON.stringify(summary, null, 1));
  console.log(JSON.stringify(summary, null, 1));
}

// ---------- 9. pool-da rejimlər (dərsdə işlənməyənlər pool-da varmı?) ----------
{
  const pm = {}; for (const p of pools) { const r = rows.get(p.id); if (r) pm[r.mode] = (pm[r.mode] || 0) + 1; }
  const res = { poolModes: Object.keys(pm).length, unusedInLessonsButPool: unusedModes.map(m => `${m}: pool ${pm[m] || 0}`), poolTop: Object.entries(pm).sort((a, b) => b[1] - a[1]).slice(0, 5).map(([m, v]) => `${m} ${v} (${pct(v, pools.length)}%)`) };
  fs.writeFileSync(path.join(__dirname, 'monotonluq_pool.json'), JSON.stringify(res, null, 1)); console.log(JSON.stringify(res));
}

// ---------- 10. köhnə yer zolaqları (köhnə prompt mətni ilə, eyni qayda) ----------
{
  const pd = dayOrder.map(k => { const L = byDay.get(k).parts.flatMap(l => byPart.get(l)); const c = {}; L.forEach(t => placeOf(t.task.prompt).forEach(p => c[p] = (c[p] || 0) + 1)); return { day: k, n: L.length, all: c }; });
  const st = []; for (const p of Object.keys(PLACES)) { let run = []; const flush = () => { if (run.length >= 3) st.push(`${p}: ${run.map(x => x.day).join(',')}`); run = []; };
    for (const d of pd) { if (d.day.includes('X')) { flush(); continue; } if ((d.all[p] || 0) / d.n >= 0.25) run.push(d); else flush(); } flush(); }
  const oldNoPlace = lessonTasks.filter(t => !placeOf(t.task.prompt).length).length;
  const oldSimSameDay = simPairs.old.filter(x => x.sameDay).length;
  const genericOld = lessonTasks.filter(t => /^(Hər cümləyə mənasını qoş\.|Söhbəti sırala\.?)$/.test(String(t.task.prompt || '').trim())).length;
  const r = { oldStreaks: st, oldNoPlace, newNoPlace: noPlace, oldSimSameDay, genericOld };
  fs.writeFileSync(path.join(__dirname, 'monotonluq_oldplace.json'), JSON.stringify(r, null, 1)); console.log(JSON.stringify(r));
}

// ---------- 11. səs payı: hər bölmədə ən çox işlənən rol / səsli tapşırıqlar ----------
{
  const res = [1, 2, 3, 4, 5, 6].map(u => { const L = lessonTasks.filter(t => t.unit === u);
    const top = (get) => { const voiced = L.filter(t => get(t).length); const c = {}; voiced.forEach(t => get(t).forEach(r => c[r] = (c[r] || 0) + 1)); const [k, v] = Object.entries(c).sort((a, b) => b[1] - a[1])[0]; return `${k} ${v}/${voiced.length} (${pct(v, voiced.length)}%)`; };
    return { unit: u, old: top(oldRolesOf), new: top(t => newRolesOf(rowOf(t)).filter(r => r !== 'narrator')) }; });
  const runsOld = roleRuns.old.map(r => `${short(r.l)} ${r.role} ×${r.ids.length}`);
  fs.writeFileSync(path.join(__dirname, 'monotonluq_roles.json'), JSON.stringify({ res, runsOld }, null, 1)); console.log(JSON.stringify({ res, runsOld }));
}

// ---------- 12. strangerF → strangerM pulsuz dəyişmə namizədləri (U2, U3): bütün sətirlərin strangerM səsi artıq var ----------
{
  const man = require('/home/user/Lingua-app/audio/audio_manifest.json').entries;
  const has = new Set(man.map(e => e.role + '|' + normEn(e.text)));
  const cand = {}; for (const u of [2, 3, 4]) cand['U' + u] = lessonTasks.filter(t => t.unit === u).filter(t => { const pl = rowOf(t).partner_lines || []; return pl.length && pl.every(p => p.role === 'strangerF') && pl.every(p => has.has('strangerM|' + normEn(p.text))); }).map(t => t.id);
  fs.writeFileSync(path.join(__dirname, 'monotonluq_swap.json'), JSON.stringify(cand, null, 1)); console.log(JSON.stringify(Object.fromEntries(Object.entries(cand).map(([k, v]) => [k, v.length + ': ' + v.join(' ')]))));
}

// ---------- 13. U2/U3: strangerF payını ≤70%-ə endirmək üçün neçə tapşırıq və neçə yeni strangerM sətri (ən az sətirli tapşırıqlar seçilir) ----------
{
  const res = {}; for (const u of [2, 3]) { const L = lessonTasks.filter(t => t.unit === u); const voiced = L.filter(t => newRolesOf(rowOf(t)).filter(r => r !== 'narrator').length);
    const sf = voiced.filter(t => newRolesOf(rowOf(t)).includes('strangerF')); const need = Math.max(0, sf.length - Math.floor(0.7 * voiced.length));
    const only = sf.filter(t => newRolesOf(rowOf(t)).every(r => r === 'strangerF')).map(t => ({ id: t.id, lines: new Set((rowOf(t).partner_lines || []).map(p => normEn(p.text))).size })).sort((a, b) => a.lines - b.lines).slice(0, need);
    res['U' + u] = { voiced: voiced.length, strangerF: sf.length, moveTasks: need, newLines: only.reduce((s, x) => s + x.lines, 0), ids: only.map(x => x.id) }; }
  fs.writeFileSync(path.join(__dirname, 'monotonluq_voice70.json'), JSON.stringify(res, null, 1)); console.log(JSON.stringify(res));
}

// ---------- 14. 2–3 gün aralı demək olar eyni situasiya (stem-Jaccard ≥ 0.7, eyni bölmə, imtahan xaric) ----------
{
  const far = []; for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const a = items[i], b = items[j]; const d = Math.abs(a.di - b.di);
    if (d < 2 || d > 3 || a.exam || b.exam || a.day[1] !== b.day[1]) continue; const s = jac(a.tok, b.tok);
    if (s >= 0.7 && a.tok.size >= 3) far.push({ a: a.id, b: b.id, sim: Math.round(s * 100) / 100, sameMode: a.mode === b.mode, sa: a.sit.replace(/\n/g, ' / '), sb: b.sit.replace(/\n/g, ' / ') }); }
  fs.writeFileSync(path.join(__dirname, 'monotonluq_far.json'), JSON.stringify(far, null, 1)); console.log(far.length, JSON.stringify(far.map(x => `${x.a}~${x.b} ${x.sim} ${x.sameMode ? '=mode' : ''}`)));
}

// ---------- 15. eyni ekran yan-yana, fərqli rejim, AMMA eyni əsas idarəetmə (öyrənən fərqi az hiss edir) ----------
{
  const CTRL = m => { const [s, x] = m.split('.'); if (s === 'S1') return 'mic'; if (s === 'W1') return x === 'forma' ? 'form' : 'keyboard';
    return ({ 'L1.tap': 'place', 'L1.kime': 'give', 'L1.qeyd': 'note', 'L1.hazirla': 'tray', 'L1.qerar': 'tap', 'L1.ferq': 'tap', 'R1.kime': 'give', 'R1.hara': 'place', 'R1.son': 'tap', 'R1.cavabsiz': 'tap', 'R1.detektiv': 'give' })[m] || m; };
  const same = seqStats.new.screenPairs.filter(p => { const [a, b] = p.v.split('→'); return CTRL(a) === CTRL(b); });
  const by = {}; same.forEach(p => by[p.v.split('.')[0]] = (by[p.v.split('.')[0]] || 0) + 1);
  fs.writeFileSync(path.join(__dirname, 'monotonluq_ctrl.json'), JSON.stringify({ n: same.length, by, list: same.map(p => `${short(p.l)} ${p.pair} ${p.v}`) }, null, 1));
  console.log(same.length, JSON.stringify(by));
}

// ---------- 16. qonşu günlərdə eyni ingiliscə (partner sətirləri və ya ekrandakı mətn tam eyni) + eyni rejim ----------
{
  const L = []; for (let i = 0; i < items.length; i++) for (let j = i + 1; j < items.length; j++) { const a = items[i], b = items[j];
    if (Math.abs(a.di - b.di) > 1 || a.exam || b.exam || a.mode !== b.mode) continue;
    const pl = a.pl.size && setEq(a.pl, b.pl), en = a.en.size && setEq(a.en, b.en), acc = a.acc.size && setEq(a.acc, b.acc);
    if (pl || en) L.push({ a: a.id, b: b.id, mode: a.mode, sameDay: a.di === b.di, what: [pl && 'səs', en && 'ekran mətni', acc && 'cavab'].filter(Boolean).join('+'), text: [...(pl ? a.pl : a.en)].join(' | ').slice(0, 70) }); }
  fs.writeFileSync(path.join(__dirname, 'monotonluq_sameen.json'), JSON.stringify(L, null, 1)); console.log(L.length); L.forEach(x => console.log(`${x.a}~${x.b} ${x.mode} ${x.sameDay ? 'gün' : 'qonşu'} [${x.what}] ${x.text}`));
}

// ---------- 17. "Who's this?" klasteri U4-də (tərəf-müqabil sətri və ya ekran mətni) ----------
{
  const hit = items.filter(x => x.day.startsWith('U4') && [...x.pl, ...x.en].some(s => s === "who's this")).map(x => `${x.id}(${x.day},${x.mode})`);
  fs.writeFileSync(path.join(__dirname, 'monotonluq_whos.json'), JSON.stringify(hit)); console.log(hit.length, hit.join(' '));
}

// ---------- 18. köhnə review: yalnız istehsal kartları (write/voice/two) üzrə eyni qəbul olunan cavab; yeni: S*/W1 üzrə ----------
{
  const prodOld = lessonTasks.filter(t => !t.exam && ['write', 'voice', 'two'].includes(t.type));
  const ans = x => normEn(JSON.stringify(x?.rule?.answers || x?.fields?.map(f => f.rule?.answers) || ''));
  const oldSame = prodOld.filter(t => t.review && ans(t.task) && ans(t.task) === ans(t.review)).length;
  const prodNew = reviewNew.filter(x => !x.missing && /^(S1|S2|S3|W1)/.test(x.mode));
  const r = { oldProd: prodOld.length, oldSameAns: oldSame, oldPct: pct(oldSame, prodOld.length), newProd: prodNew.length, newSameAcc: prodNew.filter(x => x.sameAcc).length, newPct: pct(prodNew.filter(x => x.sameAcc).length, prodNew.length),
    newSameEnglishAll: revStats.sameEnglish, oldPoolCopyIds: poolOld.filter(x => x.copy).length };
  fs.writeFileSync(path.join(__dirname, 'monotonluq_revprod.json'), JSON.stringify(r)); console.log(JSON.stringify(r));
}

// ---------- 19. səhnə: "room" hansı bölmələrdə, yan-yana cütlər səhnə üzrə ----------
{
  const roomUnits = {}; items.filter(x => x.scene === 'room').forEach(x => roomUnits[x.day.slice(0, 2)] = (roomUnits[x.day.slice(0, 2)] || 0) + 1);
  const adjBy = {}; sceneAdj.forEach(a => adjBy[a.scene] = (adjBy[a.scene] || 0) + 1);
  console.log(JSON.stringify({ roomUnits, adjBy }));
}
