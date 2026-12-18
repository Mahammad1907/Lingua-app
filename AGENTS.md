This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md

## BilTalk — read first

**Everything about this project (rules, decisions, code map, open work) is in `docs/BIRTALK.md` (Azerbaijani). Read it before any work.** The old notes are kept for history only: `docs/ARXIV_AGENTS_2026-11-25.md`, `docs/BUTUN_QAYDALAR.md`, `docs/LAYIHE_DEFTERI.md`, `docs/YENI_SOHBET_UCUN.md`.

The most important rules (details in `docs/BIRTALK.md`):

1. Reply in Azerbaijani, short. Say what you will do and wait for “başla”; a question gets only an answer. A bare “Tamam” is not a go.
2. Never claim device testing that did not happen; say what was and was not checked.
3. Do not touch `package.json`, `package-lock.json` or SDK files without permission. Never run `npm run reset-project`.
4. Work only on branch `claude/gifted-thompson-fr83ar` (owner, 18 Dec 2026: do not switch or open a new branch; if the system blocks this, name the exact obstacle). Team (user, 13 Dec 2026): Codex writes screen code on its own `codex/...` branch from a `docs/previews/ekranlar/CODEX_<name>.md` task; mockups are discussed with ChatGPT (`CHATGPT_*.md`); Claude makes mockups and reviews. Exception (user, 15 Dec 2026: "özün düzəlt"): Claude did 4 small fixes itself — the audioFor order, `replyBy`, the listening card channel line, DAN-10. Antigravity is no longer used. **Change (user, 15 Dec 2026: “Codex yox, özün qoşacaqsan, amma ekranları Codex-ə göstərib müzakirə edək”):** from now on Claude writes the screen code itself (the 6 V2 screens S1, S2, S3, L1, R1, W1 and the voice fixes); Codex only discusses and reviews — Claude writes a `docs/previews/ekranlar/CODEX_MUZAKIRE_<ad>.md` file, the user shows it to Codex and brings the answer back, Claude checks every point against the code.
5. No untaught English word in any task, hint or explanation (`check-taught`). No Azerbaijani city except Baku, in lessons or the serial (`check-cities`, user 8 Dec 2026). One phrase per card. No placeholder “…” for learners.
6. The situation must fit the screen: face to face → speak, message → write (`docs/MENTIQ_YOXLAMASI.md`).
7. Forward buttons and the progress bar are mascot orange (`d.action`); after an answer the button is green (correct) / red (wrong). The listening icon is ▶ everywhere (`SoundButton`).
8. A shared element changed on one screen changes on every screen (`KindChip`, `Header`, `ChoiceOption`, `Field`, `Capsule`, …). New screen types: mockup first.
9. Lesson screens do not scroll (same on iPhone and Android): pictures shrink first, then the card scales.
10. Run `node scripts/check-all.cjs` after every change, and never commit unless it is fully green. Never weaken `check-taught` or `check-parts` — fix the content instead. GitHub runs it on every push (`.github/workflows/check.yml`). **Green means the report, not the exit code** (Codex, 15 Dec 2026): check-all exits 0 even when a check could not run because a package is missing — read the first line: “0 səhv” **and** “0 paket yoxdur”. A check listed under “Paket yoxdur” did not run; say so, run it where the packages are (CI, or `NODE_PATH` to a folder outside the repo with `zustand` and `react` at the `package.json` versions and `react-test-renderer` at react's version, as CI does), and look at the GitHub result of the push.
11. **Repeat pool (always remember):** from Bölmə 5 on, every new lesson gets a `pool` of 3–4 extra tasks (same skill, other situation) so a repeated lesson is not the same questions; Bölmə 1–4 get theirs afterwards (`docs/BIRTALK.md` §2).
12. **Read the code before deciding.** Never make an important decision on your own without reading the code it touches. Anything that shows or changes an existing screen, element or logic (mockups included) takes icons, colours, sizes, texts and behaviour from the code — never approximated. **Nothing is approximate** (user, 16 Dec 2026): what the code does not give is measured (e.g. `scripts/measure-faces.py`), taken from the design system (`theme.ts` tokens, shared components — add a shared token, never a one-off colour), or asked; a temporary solution goes on the “Müvəqqəti həllər” list in `docs/YOXLAMA_VE_ISLER.md` and is named on delivery.
13. **Content changes:** after writing or fixing lesson/pool content, an agent reviews the changed lines (`git diff`) for meaning — the explanation belongs to its own task, names and he/she fit, natural Azerbaijani — before the commit. `check-pools` catches part of this automatically; it does not replace the review.
14. **New words from Bölmə 5 on (always remember):** not every new word gets a “Yeni söz” card. Only the lesson's key phrases (usually 2–4) get a card; every other new word is **highlighted inside the task where it first appears** (purple, underlined, small “yeni” mark; tap → meaning + sound). Every new word still goes to “Lüğətim”. `check-taught` counts a highlighted first appearance with its meaning as taught — never weaken it. **How (8 Dec 2026, built):** the word's `vocabulary` entry gets `teachCard` = the **task id**, plus `reading`, and an `example` from that task (`src/data/freshWords.ts`, rules in `scripts/lib/fresh-words.cjs`); tapping it does not make the answer “Köməklə”. Bölmə 1–4 stay as they are (`docs/BIRTALK.md` §2).
15. **Check list (always):** read `docs/YOXLAMA_VE_ISLER.md` at the start of every conversation and update it at the end — what the user must test on the phone, open work, decisions waiting for the user, planned work, and what was finished. A test the user confirms is ticked and moved to “Bitənlər”.
16. **Audio size (always remember):** only the first units' recordings ship inside the app (now Bölmə 1–4, ~44 MB since the Chirp voices, 6 Dec 2026). From Bölmə 5 on, a unit's audio (and the BilTalk Audio-Serial, `docs/SERIAL_HEKAYE.md`) is downloaded when the unit opens and kept on the phone — all 62 units inside the app would be 600 MB+. Build this before Bölmə 5 is voiced (`docs/BIRTALK.md` §3.7). The user (7 Dec 2026): the 44 MB stays for now, but **the app must not keep growing** — every new audio (lessons, serial, call, emotions) is planned so the app size stays about where it is: new units download, nothing new is bundled without the user's OK, and when the download system exists, consider moving Bölmə 2–4 to it too and a smaller format (AAC 64k or Opus) — ask first. **Merging (owner, 16 Dec 2026: “problem olmasın”, the owner does not merge by hand):** whoever merges this work into `main` uses a merge commit (`merge_method=merge`), never squash or rebase, and does not delete the branch first — the downloaded voices are served from the commit in `REMOTE_AUDIO_BASE` (`src/config/remoteAudio.ts`). `check-remote-audio` turns red when that commit is not in the branch's history; then set it to a commit of the current branch that holds `audio-remote`.
17. **🔴 RED RULE — review agents by difficulty (user, 8 Dec 2026: “always”):** when a sub-agent checks or reviews work, pick its model by the job's difficulty — **Opus** for hard logic/code checks (changes that touch every screen, never-weaken checks, complex logic), **Sonnet** for medium work (lesson-content meaning, natural Azerbaijani, the rule-13 `git diff` review), **Haiku** for simple mechanical checks (lists, field searches, duplicates). Tell the user briefly which agent was used for what (`docs/BIRTALK.md` §1.16).
18. **🔴 RED RULE — everyday sentences, chained lessons (user, 8 Dec 2026), Bölmə 5 on:** each lesson is built on real everyday sentences (not textbook word lists); words are taught inside them (rule 14). Lessons are **chained**: every lesson reuses the previous lesson's sentences in a new situation and adds one step, so the unit ends as one whole skill; the unit plan states for each lesson “takes from the previous → adds” (`docs/BIRTALK.md` §2).
19. **Final check after fixes (user, 8 Dec 2026):** after applying a reviewer's fixes, have the **same** reviewer agent re-check the **whole** final document/code against the rules **before** delivering (a short follow-up message, not a new agent) — fixes can create new errors (`docs/BIRTALK.md` §1.17).
20. **🔴 RED RULE — save the usage limit when reviewing (user, 8 Dec 2026):** (1) read the needed code once, carefully, before building; (2) do the measuring yourself (fit, spacing, contrast, screenshots) — it is cheap; (3) only **one** agent reviews at the end; after fixes, send that **same** agent a short follow-up (SendMessage) instead of starting a new agent from scratch; (4) give the agent only the needed parts (file + line ranges), not whole files; (5) so no error slips through: before delivering, go through every item of **`docs/YOXLAMA_SIYAHISI.md`** yourself, give the final agent the same checklist, and after fixes have that agent re-check the whole work (`docs/BIRTALK.md` §1.18).
21. **🔴 RED RULE — free answers and lesson quality (user, 15 Dec 2026), every new lesson:** the situation never hands the learner the answer's content (“you want coffee” → “Coffee, please” is translation, not speaking); each lesson has at least 2 free tasks where the learner chooses (closed list of taught words) and contradiction variants are written; am/is/are-target lessons carry `kind: 'be'` variants (partial depends on it); hints never give the answer; run `measure-production.cjs` after a unit. Full list: `docs/BIRTALK.md` §2 “SƏRBƏST CAVAB VƏ PEDAQOJİ KEYFİYYƏT”.
22. **🔴 RED RULE — the right voice (user, 15 Dec 2026: “this error must never happen again”):** every line plays in its own speaker's voice, and the sound never gives the answer away. (1) When İlora, Lamir, Tessa or a specific person speaks, the data says who: task `speaker` / `replyBy`, `heard.who`, `gap.speaker`, `from` of dialog/chat/thread lines and of Söhbəti sırala rows — never leave a named character to the man/woman word guess (`voiceRole.ts` `MALE`); (2) answer options and teaching texts are read by the narrator; (3) before recording, an agent checks the “who says what” list of the new lines (`build-audio-manifest.cjs`) against the task texts; (4) after a voicing batch, `process-audio.py` shows no ⚠ quiet file (else `relevel-audio.py --below -17 --dry`, then without `--dry`); (5) `check-voice-identity` must pass: a new problem is fixed, never added to `scripts/lib/voice-identity-known.json` — its `fix` list only shrinks; an `ok` entry needs a written reason and the user's or the reviewer's check. Open problems and the fix plan: `docs/ekran-v2/SES_KIMLIYI_AUDIT_3.md`; steps: `docs/SESLENDIRME.md` “Düz səs” (`docs/BIRTALK.md` §3.8).
23. **Pronunciation (owner, 18 Dec 2026):** every reading comes from the shared base `src/data/pronunciation/en.json` (standard `docs/telaffuz/STANDART_EN.md`); lesson files do not write readings — a new word goes into the base first (§7), `check-pronunciation` must pass. In notes/hints write readings as plain text in the same form (no `**`). DE/RU get their own standard.
24. **🔴 RED RULE — no temporary visuals (owner, 18 Dec 2026, permanent):** no lesson screen (all 6 V2 screens and future lessons) shows code-drawn objects, characters, furniture or places. Cups, teapot, milk jug, sugar bowl, phone, keys, table etc. are professional illustrations from existing HD images; if none fits, ask the owner for a new image (ready ChatGPT prompt, reference images, size, file name). Never build a geometric stand-in, never hide the need or swap in a low-quality alternative. Code controls only animation/motion, lighting and contact shadows, placement, dynamic effects (milk pouring), UI elements, icons, buttons. A screen with a temporary visual is not finished. Images live in one shared, language-independent library for EN/DE/RU and future courses (`docs/BIRTALK.md` §5.7).
