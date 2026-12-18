# Learner's-eye logic audit — Bölmə {U}

You review an Azerbaijani app that teaches English, for LOGIC errors only (not grammar or style). The owner has invested a lot and trusts us: find every place where the story, the situation or the facts do not make sense to a learner who goes through the lessons in order.

INPUT: `/tmp/claude-0/s/316845319468/scratchpad/audit2/full{U}.txt` — every card of every lesson of Bölmə {U}, in lesson order (## = lesson). Read ALL of it, line by line (use Read with offset/limit; do not skip parts). Each line: `[card id] type/screen :: field=value ¦ ...`. A `REVIEW` line is the same card's second version (shown on a retry/review — it must be logical on its own and must not contradict the main story). `POOL` = extra tasks for a repeated lesson (also must fit the story). `variants*.short/reason` = feedback shown after a wrong answer; `why` = after a correct answer.
Placeholders: {G} = İlora (girl), {B} = Lamir (boy), {F} = Tessa (the American friend, from Bölmə 4 on), {L} = see context; `:gen/:dat/:abl/:acc` are Azerbaijani case endings. {NE:X} = the English spelling of the name. "Ofisiant" = the café waiter (one man). "Nora" = a woman met in Bölmə 1.
Source files for exact lines: `src/data/` (Bölmə 1–3: `src/data/a1_en_b*` or `src/data/unit{U}/`; overrides for V2 screens: `src/data/screens/unit1.ts`, `src/data/screens/unit6.ts`). Use Grep to give file:line for each finding.

Walk through as a learner. For each lesson keep a running note of WHAT THE LEARNER KNOWS SO FAR (who is who, who likes/has/does what, where they are, what was said). Flag:
1. Facts that contradict earlier cards (likes/dislikes, who has what, who knows whom, names, jobs, family, cities, ages, where someone is from).
2. Someone introduced as new / meeting for the first time after already being met.
3. Situation vs screen: face-to-face must be speech, message must be writing; voice heard must match who speaks; a person who is not present cannot be talked to.
4. Situation vs answer: the accepted answer does not fit the situation, or the situation hands the answer (e.g. "you want coffee" → "Coffee, please").
5. Physically or socially impossible scenes (waiter sitting as guest, giving back something you never had, saying goodbye at the start, answering a question nobody asked, thanking before being given).
6. Explanations (why/reason/hint) that state a fact different from the task, name the wrong person, or give the answer away in a hint.
7. Options in a choice where more than one is correct, or the "correct" one is wrong in this situation.
8. REVIEW and POOL versions that break the story (e.g. a person likes X in the main story but the review says they don't).
9. Time/place jumps that make no sense inside one lesson (the intro says "Saturday morning at home", then a card is "at the office").
Do NOT flag: grammar, style, word choice, untaught words, visual design. Do not invent problems: quote the exact text for every finding.

OUTPUT — write two files with the Write tool (create them; do not edit any repo file):
A) `/tmp/claude-0/s/316845319468/scratchpad/audit2/find{U}.md` — one block per finding:
```
### {U}-N  [A serious | B medium | C small]
card: <id> (main|REVIEW|POOL)   file: <path:line>
quote: "<exact text>"
conflicts with: <card id + quote, or "situation itself">
why illogical (learner's view): <1–2 sentences>
fix: <concrete text change>   needs new audio: yes/no
```
B) `/tmp/claude-0/s/316845319468/scratchpad/audit2/facts{U}.md` — the fact table: one line per fact any card states about a recurring person (İlora, Lamir, Tessa, Nora, the waiter, family members, teacher, neighbour, colleague…): `<person> | <fact> | <card id> | main/REVIEW/POOL`. Include likes/dislikes, possessions (who has whose pen/charger/umbrella…), where from, job, family, who met whom and how, places. This table is used to find contradictions ACROSS units, so be complete.

Your final reply: only "done: N findings (A:x B:y C:z), facts: M lines".
