export const meta = {
  name: 'screens-v2-judge-synth',
  description: 'Three judges score six V2 screen catalogs on 16 criteria; synthesize catalog V2 and the mechanics/modes document',
  phases: [
    { title: 'Judge', detail: '3 judges (pedagogy, UX, technical/cost) x 16 criteria' },
    { title: 'Catalog', detail: 'write YENI_EKRANLAR_KATALOQU_V2.md' },
    { title: 'Mechanics', detail: 'write EKRAN_MEXANIKALARI_VE_REJIMLER.md' },
  ],
}

const S = '/tmp/claude-0/s/003599019786/scratchpad/v2'
const CTX = `${S}/context.md`
const DESIGNS = `${S}/designs.json`
const OUT = `${S}/out`

const CRITERIA = ['real_life_use', 'free_production', 'long_term_memory', 'variety', 'a1_az_fit', 'teaching_goal_kept', 'clarity', 'fits_360x640', 'code_fit', 'reuses_audio_art', 'new_resource_cost', 'grading_reliability', 'future_units', 'not_duolingo', 'monotony_risk', 'cognitive_load']
const CRIT_AZ = 'real_life_use=Real həyatda istifadə, free_production=Sərbəst dil istehsalı, long_term_memory=Uzunmüddətli yaddaş, variety=Müxtəliflik, a1_az_fit=Azərbaycanlı A1 öyrənənə uyğunluq, teaching_goal_kept=Tədris məqsədinin qorunması, clarity=Ekranın anlaşıqlılığı, fits_360x640=360×640 uyğunluğu, code_fit=Mövcud kodla uyğunluq, reuses_audio_art=Mövcud səs və vizualların istifadəsi, new_resource_cost=Yeni resurs maliyyəti (10=ucuz), grading_reliability=Qiymətləndirmə etibarlılığı, future_units=Gələcək bölmələrə genişlənmə, not_duolingo=Duolingo tipli testlərdən fərqlənmə, monotony_risk=Monotonluq riski (10=az risk), cognitive_load=İstifadəçinin düşünmə yükü (10=yüngül)'

const scoreProps = Object.fromEntries(CRITERIA.map(c => [c, { type: 'number' }]))
const JUDGE_SCHEMA = {
  type: 'object',
  properties: {
    lens: { type: 'string' },
    scores: { type: 'array', items: { type: 'object', properties: { angle_key: { type: 'string' }, ...scoreProps, total: { type: 'number' }, reasons: { type: 'string' } }, required: ['angle_key', ...CRITERIA, 'total', 'reasons'] } },
    best_per_candidate: { type: 'array', description: 'for each of the 17 candidates and the strongest new ideas: whose version is best and the recommended decision', items: { type: 'object', properties: {
      code: { type: 'string' }, best_from: { type: 'string' }, recommended_decision: { type: 'string' }, why: { type: 'string' },
    }, required: ['code', 'best_from', 'recommended_decision', 'why'] } },
    recommended_screen_count: { type: 'string' },
    problems: { type: 'string', description: 'concrete errors: untaught English (quote it and the unit), non-existent task IDs, rule violations, wrong facts about the code, infeasible ideas, changes to points/XP/intervals' },
  },
  required: ['lens', 'scores', 'best_per_candidate', 'recommended_screen_count', 'problems'],
}

const LENSES = [
  'PEDAGOGICAL EFFECTIVENESS judge (does it really teach A1 Azerbaijani adults; free production, retrieval, memory, teaching goal kept; check examples for untaught English against docs/BOLME_*_XERITESI.md and the tasks_u*.json dumps)',
  'UX and USABILITY judge (clarity, 360x640 without scroll, 2-3 line text, thumb reach, cognitive load, variety vs. learning a new screen too often; would a non-gamer adult beginner understand it at first sight)',
  'TECHNICAL FIT and COST judge (Expo Go reality, speech proxy not configured -> written path, rule-based grading without LLM, override map by task ID, existing components in src/components/design and data types, number of new screen engines, recordings and art cost; verify claims against the code)',
]

const MODE = (args && args.mode) || 'all'
const PICK = (args && args.judges) || [0, 1, 2]
let judges = []
if (MODE !== 'synth') {
phase('Judge')
judges = (await parallel(PICK.map(i => [LENSES[i], i]).map(([lens, i]) => () => agent(
  `Read ${CTX} completely and the brief /home/user/Lingua-app/docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md (sections 3-4, 15-16, 21).\n` +
  `STRICTLY READ-ONLY: do not change any file; no git.\n\n` +
  `You are judge ${i + 1}: ${lens}. Be independent and critical; verify claims against the repo where cheap (grep task IDs in /tmp/claude-0/s/003599019786/scratchpad/audit/tasks_u*.json, components in src/components/design, audio lines in audio/audio_manifest.json).\n` +
  `Read the 6 independent V2 catalogs: ${S}/design_pedagogy.json, design_ux.json, design_dialogue.json, design_game.json, design_memory.json, design_arch.json (same data as ${DESIGNS}). Read ALL of each (read in chunks; they are long).\n` +
  `Score every catalog 1-10 on each of the 16 criteria (${CRIT_AZ}). total = sum. Then for every candidate pick the best version and recommended decision, and list concrete problems.`,
  { label: `judge:${i + 1}`, phase: 'Judge', schema: JUDGE_SCHEMA })))).filter(Boolean)
if (MODE === 'judge') return judges
}
const JF = MODE === 'synth' ? `(read the file ${S}/judges.json: a JSON array of the 3 judges' results)` : JSON.stringify(judges, null, 1)

const CAT_SCHEMA = {
  type: 'object',
  properties: {
    file_written: { type: 'string' },
    screens: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, name_az: { type: 'string' }, skill: { type: 'string' },
      modes: { type: 'array', items: { type: 'object', properties: { id: { type: 'string' }, name_az: { type: 'string' }, skill: { type: 'string' }, use_for: { type: 'string' } }, required: ['id', 'name_az', 'skill', 'use_for'] } },
    }, required: ['id', 'name_az', 'skill', 'modes'] } },
    decisions: { type: 'array', items: { type: 'object', properties: { code: { type: 'string' }, decision: { type: 'string' }, where: { type: 'string' }, reason: { type: 'string' } }, required: ['code', 'decision', 'where', 'reason'] } },
    innovations: { type: 'array', items: { type: 'object', properties: { name: { type: 'string' }, pitch_az: { type: 'string' }, vs_duolingo: { type: 'string' }, video_scene: { type: 'string' } }, required: ['name', 'pitch_az', 'vs_duolingo', 'video_scene'] } },
    abc: { type: 'string' },
    open_questions: { type: 'array', items: { type: 'string' } },
    summary_for_user_az: { type: 'string', description: '8-12 short plain Azerbaijani lines for a non-technical user' },
  },
  required: ['file_written', 'screens', 'decisions', 'innovations', 'abc', 'open_questions', 'summary_for_user_az'],
}

phase('Catalog')
const cat = await agent(
  `Read ${CTX} completely, the brief /home/user/Lingua-app/docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md completely, the V1 catalog docs/YENI_EKRANLAR_KATALOQU.md, all 6 designs (${S}/design_pedagogy.json, design_ux.json, design_dialogue.json, design_game.json, design_memory.json, design_arch.json — read all, in chunks), and the 3 judges below.\n` +
  `Do not change any file in /home/user/Lingua-app; no git. You MAY write only inside ${OUT}/ (mkdir -p it).\n\n` +
  `SYNTHESIZE the final catalog V2. Start from the decisions the judges agree on, take the best version of each screen, merge what has the same pedagogical function (modes instead of new engines), fix every real problem the judges found. Keep only what has a distinct function and real use. Do not inflate the screen count; do not shrink it so far that lessons become monotonous (parts have 4-15 tasks, 35 parts <=6).\n` +
  `Write ${OUT}/YENI_EKRANLAR_KATALOQU_V2.md in plain short Azerbaijani (English only inside examples; no model or agent names) with these sections:\n` +
  ` 0. Qısa xülasə (≤10 sətir): neçə ekran, neçə rejim, V1-dən nə dəyişdi.\n` +
  ` 1. V1-in zəif tərəfləri (konkret, rəqəmlər yalnız 01_AUDIT.md-dən).\n` +
  ` 2. 17 namizədin qərar cədvəli: kod | ad | qərar (ayrı ekran / rejim / ssenari qatı / könüllü məşq / çıxarıldı) | harada | səbəb (1 sətir).\n` +
  ` 3. Əlavə yeni ideyalar (qəbul edilən və edilməyən, niyə).\n` +
  ` 4. Yekun ekran dəsti: id | ad | bacarıq | rejimlər | hansı köhnə növləri əvəz edir (inventory.md qrupları ilə).\n` +
  ` 5. Hər ekran üçün kart: məqsəd; addımlar; rejimlər (hər rejimin bacarığı); nəticə vəziyyətləri; Kömək pillələri; 360×640 sxemi (yuxarıdan aşağı bloklar); bir real nümunə (köhnə ID, ≤3 sətir situasiya, yalnız həmin bölmədə öyrədilmiş ingiliscə — harada öyrədildiyini yaz); mövcud kod/səs/şəkil; yeni səs/şəkil; Duolingodan fərqi; risklər.\n` +
  ` 6. Sistemlər (qısa; ətraflısı ayrıca sənədlərdə olacaq): gizli məlumat, dialoq və intentlər, davam edən hekayə, personaj yaddaşı, sərbəst danışıq, P1 tələffüz, bölmə mövzu ekranı.\n` +
  ` 7. Müxtəliflik qaydaları (hissənin ölçüsünə görə: 4-6, 7-9, 10-15 tapşırıq).\n` +
  ` 8. Bacarıq balansı hədəfi bölmələr üzrə (təxmin kimi işarələ; dəqiq say Mərhələ 3-də 640 ID xəritəsi ilə).\n` +
  ` 9. Pool (159), review (555) və imtahan (85) üçün qayda.\n` +
  ` 10. A/B/C variantları (A minimum texniki dəyişiklik, B optimal balans, C uzunmüddətli ən güclü versiya): üstünlük, çatışmazlıq, real tətbiq imkanı; və seçim, əsaslandırma.\n` +
  ` 11. Hakim balları cədvəli (6 dizayner × 3 hakim, cəmlər) və hansı dizaynerdən nə götürüldü.\n` +
  ` 12. Açıq suallar (istifadəçi üçün qərar).\n` +
  `Respect every rule in ${CTX}. Examples: only taught English, real old task IDs (verify by grep in /tmp/claude-0/s/003599019786/scratchpad/audit/tasks_u*.json), max 3 short lines of situation text, never hand the answer.\n\nJUDGES:\n${JF}`,
  { label: 'synth:catalog', phase: 'Catalog', schema: CAT_SCHEMA })

const MECH_SCHEMA = { type: 'object', properties: { file_written: { type: 'string' }, notes: { type: 'string' } }, required: ['file_written', 'notes'] }
phase('Mechanics')
const mech = await agent(
  `Read ${CTX} completely, the brief /home/user/Lingua-app/docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md sections 3-15, the final catalog ${OUT}/YENI_EKRANLAR_KATALOQU_V2.md (this is the decision; do not contradict it), and the designs (${S}/design_*.json) for detail.\n` +
  `Do not change any file in /home/user/Lingua-app; no git. Write only ${OUT}/EKRAN_MEXANIKALARI_VE_REJIMLER.md.\n\n` +
  `Write the mechanics and modes specification in plain short Azerbaijani (English only in examples):\n` +
  ` 1. Ümumi nəticə vəziyyətləri cədvəli (müstəqil düz, köməklə düz, dil səhvi, situasiyaya uyğun deyil, natamam / Bir hissə qaldı, səs tanınmadı → Yoxlanmadı, texniki nasazlıq, keçildi, hərəkət mərhələsində məşq səhvi): hər biri mövcud xal/XP/təkrar sisteminə necə yazılır — mövcud sistemi DƏYİŞMƏDƏN (read src/utils/spacedReview.ts, smartReview.ts, src/data/reviewSession.ts and how task results are recorded in DesignLesson.tsx).\n` +
  ` 2. Kömək qaydaları: pillələr, nəticəyə təsiri, dinləmə köməyi əvvəlki müstəqil danışıq nəticəsini dəyişmir.\n` +
  ` 3. Hər ekran və hər rejim üçün: rejim id; nə vaxt işlədilir; hansı bacarığı yazır (yazılı alternativ daxil); addım-addım axın və vəziyyətlər; override xəritəsində lazım olan məlumat sahələri (TypeScript interfeys eskizi, mövcud designLessonTypes.ts sahələrindən istifadə edərək); qiymətləndirmə qaydaları (regex/variant, intent, alt hədəf); review versiyası necə qurulur; mövcud komponentlər / çatışmayan kod; lazım olan check-*.cjs yoxlamaları.\n` +
  ` 4. Ssenari qatları (missiya, davam edən hadisə) və bölmə mövzu ekranı: tapşırıq deyil, necə qoşulur, nəticə necə yazılır.\n` +
  ` 5. Müxtəliflik qaydalarının alqoritmi (ardıcıl eyni ekran/rejim, hissədə pay, bacarıq keçidləri) — Mərhələ 3 xəritəsi bu qaydalarla yoxlanacaq.\n` +
  `Every claim about existing code must be checked in the code (name the file).`,
  { label: 'synth:mechanics', phase: 'Mechanics', schema: MECH_SCHEMA })

return { judges, catalog: cat, mechanics: mech }
