export const meta = {
  name: 'screens-v2-designers',
  description: 'Independent designers for BilTalk screen catalog V2 (each decides all 16 candidates + P1 from one expert angle)',
  phases: [{ title: 'Design', detail: 'independent catalogs, one per angle' }],
}

const CTX = '/tmp/claude-0/s/003599019786/scratchpad/v2/context.md'

const CAND = {
  type: 'object',
  properties: {
    code: { type: 'string', description: 'S1..S6, L1..L3, R1..R3, W1..W3, M1, P1 or NEW-xx for your own idea' },
    name_az: { type: 'string' },
    decision: { type: 'string', enum: ['own_screen', 'mode_of_screen', 'scenario_layer', 'optional_practice', 'drop'] },
    parent: { type: 'string', description: 'if mode_of_screen: which screen; if scenario_layer: which screens it chains' },
    reason: { type: 'string' },
    skill_recorded: { type: 'string', description: 'the ONE skill recorded: speaking / writing / listening / reading (or none for a layer)' },
    modes: { type: 'string', description: 'modes of this screen, each with when to use it' },
    learner_steps: { type: 'string' },
    grading: { type: 'string', description: 'result states: düz / köməklə düz / qismən (Bir hissə qaldı) / natamam / səhv / situasiyaya uyğun deyil / Yoxlanmadı; and how it is checked with rules (no LLM)' },
    komek: { type: 'string' },
    layout_360x640: { type: 'string', description: 'top-to-bottom blocks with rough heights, no scroll' },
    example: { type: 'string', description: 'one concrete example: unit + old task ID it would replace, Azerbaijani situation (max 3 short lines), English lines (ONLY taught in that unit — say where taught), accepted answers' },
    reuse: { type: 'string', description: 'existing components / audio / images reused' },
    new_assets: { type: 'string', description: 'new recordings (count, voice) and art' },
    fits_units: { type: 'string' },
    why_not_duolingo: { type: 'string' },
    risks: { type: 'string' },
  },
  required: ['code', 'name_az', 'decision', 'reason', 'skill_recorded', 'learner_steps', 'grading', 'example', 'new_assets', 'why_not_duolingo', 'risks'],
}

const SCHEMA = {
  type: 'object',
  properties: {
    angle: { type: 'string' },
    core_idea: { type: 'string', description: '5-8 lines: your main idea for V2 and what V1 got wrong' },
    candidates: { type: 'array', items: CAND, description: 'ALL 17 (16 candidates + P1) and then your own new ideas (code NEW-1, NEW-2...)' },
    final_set: { type: 'array', items: { type: 'object', properties: {
      id: { type: 'string' }, name_az: { type: 'string' }, skill: { type: 'string' }, modes: { type: 'string' },
      absorbs: { type: 'string', description: 'which candidates/old subtypes it covers' },
    }, required: ['id', 'name_az', 'skill', 'modes', 'absorbs'] } },
    screen_count: { type: 'number' },
    mode_count: { type: 'number' },
    old_to_new: { type: 'string', description: 'how the old subtypes of inventory.md map onto your final set (group level, with counts from inventory.md); flag what is hard' },
    skill_balance_target: { type: 'string', description: 'target per unit and total (label estimates as təxmin); how written alternatives affect speaking' },
    systems: { type: 'object', properties: {
      information_gap: { type: 'string' }, dialogue_and_intents: { type: 'string' }, continuing_story: { type: 'string' },
      character_memory: { type: 'string' }, free_speaking: { type: 'string' }, result_states_and_scoring: { type: 'string', description: 'map every result state onto the EXISTING scoring without changing points/XP/intervals' },
      komek_rules: { type: 'string' }, long_term_memory: { type: 'string' }, adaptive: { type: 'string' },
      lesson_load: { type: 'string' }, variety_rules: { type: 'string', description: 'rules feasible for parts of 4-15 tasks (35 parts have <=6)' },
      pools_reviews_exams: { type: 'string', description: 'what happens to the 159 pools (128 reading), 555 review versions and 85 exam tasks' },
      audio: { type: 'string' }, architecture: { type: 'string', description: 'override map, components, Expo Go, tests' },
      unit_theme_screens: { type: 'string' },
    }, required: ['information_gap', 'dialogue_and_intents', 'continuing_story', 'character_memory', 'free_speaking', 'result_states_and_scoring', 'komek_rules', 'long_term_memory', 'adaptive', 'lesson_load', 'variety_rules', 'pools_reviews_exams', 'audio', 'architecture'] },
    abc_variants: { type: 'object', properties: { A: { type: 'string' }, B: { type: 'string' }, C: { type: 'string' }, choice: { type: 'string' } }, required: ['A', 'B', 'C', 'choice'] },
    innovations: { type: 'array', description: 'ideas for presentation videos', items: { type: 'object', properties: {
      name: { type: 'string' }, pitch_az: { type: 'string' }, vs_duolingo: { type: 'string' }, video_scene: { type: 'string' },
    }, required: ['name', 'pitch_az', 'vs_duolingo', 'video_scene'] } },
    open_questions: { type: 'string' },
  },
  required: ['angle', 'core_idea', 'candidates', 'final_set', 'screen_count', 'mode_count', 'old_to_new', 'skill_balance_target', 'systems', 'abc_variants', 'innovations', 'open_questions'],
}

const ANGLES = {
  pedagogy: 'LANGUAGE PEDAGOGY expert (CEFR A1, second-language acquisition: output and retrieval practice, spacing, interleaving, task-based learning, noticing, Azerbaijani-speaker typical mistakes). Protect the teaching goal of every old task; maximise free production without overloading a beginner.',
  ux: 'MOBILE UX/UI designer (360x640 without scroll, thumb zones, one action per screen, 2-3 line Azerbaijani text, clear state colours: orange forward/partial, green/red only after answer, low-end Android, adults who are not gamers). Read src/components/design/theme.ts, parts.tsx, DesignLesson.tsx and the G1 mockup to stay inside the existing visual language.',
  dialogue: 'REAL COMMUNICATION and DIALOGUE designer (branching dialogues with intents built from rules, information gap, repair of misunderstandings, opening a conversation, character memory, natural turns with very limited A1 language, Baku settings).',
  game: 'GAMIFICATION and INTERACTIVE LIFE-SIMULATION designer (a life in Baku with İlora, Lamir, Tessa; objects that react; consequences; continuing events and missions; the user forbids changing points/XP/bonuses/skill ring, so motivation must come from the story, the world and the characters).',
  memory: 'MEMORY and ADAPTIVE LEARNING expert (long-term retention, how review versions, pools and exams should use the new screens, spaced review that keeps the existing 1/3/7/14/30 intervals, on-device rule-based adaptivity per docs/AGILLI_OYRENIM.md and src/utils/smartReview.ts, Kömək fading, retention report metrics).',
  arch: 'REACT NATIVE and BILTALK ARCHITECTURE expert (Expo Go only, existing components in src/components/design, task types in src/data/designLessonTypes.ts, override map by task ID, regroup.ts, skills.ts, voiceRole.ts and audio manifest, check-*.cjs test scripts, speech proxy reality; minimise the number of new screen engines by maximising modes and shared parts; cost in code, recordings and art).',
}

const keys = Array.isArray(args) ? args : Object.keys(ANGLES)
log('designers: ' + keys.join(', '))
const results = await parallel(keys.map(k => () => agent(
  `You are an independent designer for BilTalk screen catalog V2. Your angle: ${ANGLES[k]}\n\n` +
  `First read ${CTX} completely, then the brief /home/user/Lingua-app/docs/ekran-v2/00_CHATGPT_TAPSIRIGI.md completely, then what your angle needs from the listed material.\n` +
  `STRICTLY READ-ONLY for the repo: do not create, edit or delete files in /home/user/Lingua-app; no git. Return your answer only.\n\n` +
  `Work independently (you do not see other designers). Think deeply; do not just accept the brief — if a simpler or smarter solution exists, propose it.\n` +
  `Decide for ALL 17 (S1-S6, L1-L3, R1-R3, W1-W3, M1, P1), then add your own new ideas. Keep the number of separate screen engines small: prefer modes and scenario layers when the pedagogical function is the same.\n` +
  `Every example must use ONLY English taught in that unit (verify against docs/BOLME_*_XERITESI.md and the old tasks of that unit) and replace a real old task ID (grep the tasks_u*.json dumps).\n` +
  `Cover all systems in "systems". Variety rules must be achievable in parts of 4-6 tasks. Never change points/XP/bonuses/skill ring/review intervals.\n` +
  `Write Azerbaijani for names/texts meant for the learner and the user; reasoning fields may be English or Azerbaijani, short and concrete.`,
  { label: `design:${k}`, phase: 'Design', schema: SCHEMA }).then(r => r && { ...r, angle_key: k })))
return results.filter(Boolean)
