# V2 maketlər ↔ tətbiq kodu: tutuşdurma (16 dekabr 2026)

6 auditor (ekran başına bir) + 2 yoxlayıcı. 119 fərq: 98 təsdiqləndi, 21 sahibin qərarını gözləyir. Mətnlər agentlərin xam hesabatıdır (ingiliscə). Maketlər hələ düzəldilməyib.


## S1

### 1. KindChip (screen-type label) — high — TƏSDİQ
- Kadrlar: all frames with a chip (01-05, 12-16, 17)
- Maket: Chip sits inline at the start of the situation line. Text is 'DANIŞ', 'ZƏNG' or 'VİDEO · 0:08' with no lesson caption. 13/20 px weight 800, padding 2px 10px 2px 8px, icon 15, gap 5. Frame 16 uses a video-camera icon and puts a call time inside the chip. W1 uses 'DƏRS 4 · YAZI' and S3 uses 'DANIŞ · DİALOQ', so the mockups disagree with each other.
- Kod: parts.tsx:79-85 and 333-334: its own row above the title, text `${LESSON CAPTION} · KIND` ('DƏRS 4 · DANIŞIQ' for d4_c10, which has no `situation` field: DesignLesson.tsx:1542), 14 px extrabold, letterSpacing .6, padding 5/12, icon 16, gap 6. The code never shows a duration in the chip and has no 'Danış' or 'Video' kind. 'Zəng' exists only for listening call tasks (DesignLesson.tsx:1538). The plan (S1_plan.md §e-5) wrongly says the code chip today is 'DƏRS 4 · SİTUASİYA'.
- Yoxlayıcı: kindOf gives 'Danışıq' for d4_c10, which has no situation (lesson4.ts:131). KindChip draws '{caption} · {kind}' at 14 px, padding 5/12, icon 16, gap 6 (parts.tsx:79-85, 333-334). S1 draws 'DANIŞ' at 13 px and puts a time inside the chip. The plan's 'DƏRS 4 · SİTUASİYA' quote is wrong for d4_c10.
- Düzəliş: As proposed: 'DƏRS 4 · DANIŞIQ', 14 px extrabold, letter-spacing .6, padding 5/12, icon 16, gap 6, no time inside the chip. Correct the quote in S1_plan.md §e-5. A shorter label is one owner decision for all six mockups.

### 2. ▶/⏸ in the partner's audio row while the line is playing — medium — TƏSDİQ
- Kadrlar: 01, 15, 17 (play state)
- Maket: The wave animates (the line is playing: frame 01 'İlora danışır', frame 15 speaking, interactive 'play' state), but the round button still shows ▶. The file contains no pause icon at all.
- Kod: parts.tsx:190-191 AudioBar: `Icon name={playing ? 'pause' : 'play'}`. While playing the button shows ⏸ (two 3.5x14 rects, Icons.tsx:15), its label is 'Dinləmə gedir', and paddingLeft 3 applies only when not playing.
- Yoxlayıcı: S1.html contains no pause icon, and frame 01 shows ▶ while the wave plays. AudioBar switches to the pause icon while playing (parts.tsx:190-191).
- Düzəliş: As proposed: draw pause (Icons.tsx:15) at 24 px, white, with no paddingLeft, in the play frames and the interactive play state. Show ▶ when idle.

### 3. GlowLine (wave) — medium — TƏSDİQ
- Kadrlar: 01, 02, 02b, 04 (mini), 05, 06, 08 (mini), 14, 15, 16, 17
- Maket: A sine squiggle stroked at a constant 3 px (path 'M0 11 Q7.5 3 15 11 T…') with the gradient. When idle it is scaled to 0.15 but still shows a coloured purple/orange line. Height 24.
- Kod: GlowLine.tsx:51-73. Idle is a flat 2 px #DDD6FE line (the gradient group has opacity 0). Playing is a closed band that swells in the middle and tapers to thin ends (halo #C4B5FD 22%, glow 45%, gradient core, white highlight). Height 22 in AudioPanel (16 dense), 20 in the CallPanel bar.
- Yoxlayıcı: In GlowLine.tsx the idle state is a 2 px #DDD6FE Rect, and the band group's opacity is driven by amp. The playing state is a tapered halo/glow/core band. The mockup draws a constant 3 px sine wave in colour.
- Düzəliş: As proposed, in base.css .gl so that every mockup changes: idle is a flat 2 px #DDD6FE line; playing is the tapered band with the code's gradient stops. Height 22 (16 dense) in AudioPanel and 20 in the CallPanel bar.

### 4. Speed control '1x' pill and ▶ in the audio row — low — TƏSDİQ
- Kadrlar: 01, 02, 02b, 04, 14, 15, 16, 17
- Maket: The speed control is correctly the '1x' text pill (no turtle anywhere in S1; cycle 1→0.75→0.5→1.25), but .sp is min-height 44, min-width 56, 17 px. ▶ icon is 23 in a 52 circle (46/21 and 44/20 in the mini rows).
- Kod: parts.tsx:187-189 and 389-392: slowPill + slowPillSmall is minHeight 40, minWidth 58, paddingH 10, text 18 extrabold purple, hitSlop 6. ▶ is Icon 24 white in a 52 circle (s.play + s.playSmall); the size is the same in dense mode.
- Yoxlayıcı: S1.html:66 .sp is 44/56/17 px. Code slowPill+slowPillSmall is 40/58, padding 10, 18 px extrabold, the same as base.css .pill.
- Düzəliş: Reuse base.css .pill (40/58/18). ▶ is a 24 px icon in a 52 px circle, also in the mini rows; otherwise mark the mini rows approximate.

### 5. Audio card (AudioPanel / CallPanel AudioBar) replaced by a 'partner line' — medium — SAHİB QƏRARI
- Kadrlar: 01, 02, 02b, 14, 15, 16, 17
- Maket: One row: coloured dot + name 16 px 800, inline GlowLine, 1x, ▶. No avatar, no subtitle, no length '0:02'.
- Kod: parts.tsx:198-220, the shared audio card: 48 px avatar badge, name 18/23 extrabold, sub 15/20 'who · 0:0X', pill + ▶, GlowLine below at full width. Used for the S1 voice line at DesignLesson.tsx:1120-1122.
- Yoxlayıcı: The partner line has no avatar, subtitle or length. That is a real departure from the shared AudioPanel, and it would have to apply on S2, S3 and L1 too.
- Düzəliş: Owner chooses: keep AudioPanel's avatar and length, or adopt the partner line as the shared variant on every speaking screen (AGENTS 8). Write the choice in the plans.

### 6. English partner text before the answer — medium — TƏSDİQ
- Kadrlar: 01-05, 12-16, 17
- Maket: The partner's English line ('How are you?') is hidden until the reaction. The plan lists this as an 'approved decision that does not change'.
- Kod: DesignLesson.tsx:1120-1121: the voice task's AudioPanel always shows the line as `title={<TapText text={audio!} …/>}` (22/28 extrabold, tappable words) before any answer.
- Yoxlayıcı: DesignLesson.tsx:1120-1121 always passes title=<TapText text={audio}>, so the code shows the line before the answer. The plan calls hiding it 'unchanged', but it is a code change.
- Düzəliş: As proposed: list it in S1_plan.md as a code change (hide the AudioPanel title until the reaction; show it if the sound fails).

### 7. 'Your turn' placeholder (WaitBubble) — medium — TƏSDİQ
- Kadrlar: 02, 02b, 17
- Maket: 'Sənin növbən ↓' inside İlora's row: flex 1, radius 20 on all corners, 1.5 dashed #C4B5FD, #F5F3FF, #6B45C8 15/20 weight 700, plus a 16 px arrow-down icon.
- Kod: TaskScreens.tsx:231-233 and 1159-1160: WaitBubble 'Sənin cavabın', minWidth 120, padding 14/7, radius 20 with bottom-right 6 (bubble tail), 1.5 dashed #EDE9FE, #F5F3FF, #6B45C8 15/20 semibold, no icon. Placed left in the Kömək row (DesignLesson.tsx:1157), and only for `situation` tasks.
- Yoxlayıcı: WaitBubble (TaskScreens.tsx:231-233, 1159-1160) says 'Sənin cavabın' with a dashed #EDE9FE border, semibold text, a bottom-right 6 corner and no icon. The mockup's 'Sənin növbən ↓' differs in all of these.
- Düzəliş: As proposed: use WaitBubble's look and text, or record the replacement as an owner decision that also covers S2 and S3.

### 8. Kömək / Yaz entry points — medium — SAHİB QƏRARI
- Kadrlar: 01-03, 12-16, 17
- Maket: Two round 56 px side buttons beside the mic with a label underneath (14/18 weight 700, grey #6B6F82). 'Kömək' has a lavender fill and a 22 px bulb. 'Yaz' has neutral #F8F7FC and a grey edit icon. Both fade to 0.3 while recording.
- Kod: Kömək is Capsule tone soft small (DesignLesson.tsx:1082, 1154-1159; parts.tsx:90-96 and 343-350): pill minHeight 38, bulb 17 in a 28 lavender circle, label 14 semibold PURPLE, right side of the row under the audio card, still active while recording. Typing is the Capsule small 'Yazaraq cavab ver' (edit icon, purple), offered only in the Yoxlanmadı panel of `situation` tasks (DesignLesson.tsx:1278).
- Yoxlayıcı: The round Kömək/Yaz side buttons are a proposal. The owner question (S1_plan 'HoldToTalk variantları') is still open, and the code has a Capsule Kömək with a purple label.
- Düzəliş: Mark them as a proposal until the owner decides. If adopted, use them on every speaking screen and keep the Capsule colours (purple Kömək label).

### 9. Mic orb (HoldToTalk / VoiceOrb) size and halo — medium — TƏSDİQ
- Kadrlar: 01-03, 12-16, 17
- Maket: Orb 92 px, mic icon 38, halo rings at +18 and +32 (110/124), plus an 8 px drop shadow. The plan says 'Orb 92' but also 'mikrofon 100'. The CSS header cites 'ORB 112, rings +26/+56' and then does not use those values.
- Kod: VoiceOrb.tsx:13-14 and 84-89: ORB 112, rings at ORB+26 (138, rgba(196,181,253,.28)) and ORB+56 (168, .16), no shadow. HoldToTalk.tsx:168: mic Icon 40, stroke 2.2. Dense mode scales to 0.78 (87 px).
- Yoxlayıcı: S1.html .orbx/.orb2 is 92 px with a shadow. VoiceOrb is ORB 112 with rings at +26/+56, the icon is 40, and dense mode scales it to 0.78 (≈87, as base.css .orb uses).
- Düzəliş: Orb 112, rings 138/168, icon 40, no drop shadow. If space is short, use the dense scale 0.78 (87 px) and say so.

### 10. Mic waiting pulse (orange outer ring) — low — SAHİB QƏRARI
- Kadrlar: 02, 02b, 12, 13, 17
- Maket: While waiting, the outer ring turns orange (rgba(249,115,22,.16), .26 in 'Sən başla') and pulses.
- Kod: VoiceOrb.tsx:84-85: idle rings are always static lavender. The code has no waiting state.
- Yoxlayıcı: The code has no waiting state, and its idle rings are static lavender. The orange pulse is a new behaviour of a shared part.
- Düzəliş: Owner decides. If kept, show it on the S2 and S3 mic frames as well and list it as a VoiceOrb code change; otherwise drop it.

### 11. 'İndi danışa bilmirəm' while recording — medium — TƏSDİQ
- Kadrlar: 03, 17 (rec)
- Maket: Hidden (visibility:hidden) together with the hint.
- Kod: DesignLesson.tsx:1345: `Capsule tone="ghost" icon="micOff" … disabled={voiceBusy}`, so it stays visible at opacity .5 (parts.tsx:92) during recording. HoldToTalk only hides its own title and sub (HoldToTalk.tsx:159, 171-172).
- Yoxlayıcı: DesignLesson.tsx:1345 keeps the ghost Capsule visible with disabled={voiceBusy}, which gives opacity .5. HoldToTalk hides only its own texts.
- Düzəliş: Show 'İndi danışa bilmirəm' at 50% opacity in frame 03 and the rec state, or list hiding it as a code change.

### 12. HoldToTalk second line — low — TƏSDİQ
- Kadrlar: 01, 02, 02b, 12-16, 17
- Maket: Only 'Basılı saxla və danış' (20 extrabold), with no sub line.
- Kod: HoldToTalk.tsx:158 and 172: under the title, 'Buraxanda cavabın göndəriləcək.' (16 semibold #6B6F82, centred). It is shown unless DenseFit is on and there is no status.
- Yoxlayıcı: HoldToTalk.tsx:172 shows the sub line 'Buraxanda cavabın göndəriləcək.' unless the screen is dense and has no status.
- Düzəliş: Add the 16 px semibold #6B6F82 sub line, or state in the plan that S1 runs in dense mode (orb at 0.78 scale, sub line dropped).

### 13. Learner's answer bubble after checking — medium — TƏSDİQ
- Kadrlar: 05, 17 (react)
- Maket: Lavender #F5F3FF bubble with a 1 px #EDE9FE border, ink text 17 weight 700 and a pencil icon (16, #6B45C8), radius 20/20/6/20.
- Kod: TaskScreens.tsx:221-224 and 1161: SituationTalk `outBubble` is SOLID verdict colour (green #0F6E2A correct, orange #EA580C partial, red #B42318 wrong) with a 2 px border of the same colour, white 17/23 bold text, padding 16/11, minWidth 90, no icon.
- Yoxlayıcı: SituationTalk outBubble is filled with the verdict colour, has white 17/23 bold text and no icon (TaskScreens.tsx:221-224, 1161). The mockup draws a lavender bubble with a pencil. Related open owner question: S2 q1 (finding 40).
- Düzəliş: Draw the solid green bubble with white text for a correct answer and no pencil, unless the owner adopts S2 q1's white bubble for every speaking screen.

### 14. Partner reaction ('I'm OK, thanks!') — medium — TƏSDİQ
- Kadrlar: 05, 06, 08, 17
- Maket: Shown in the partner row as large text (21/28 or 18/24 weight 800) with a 52/44 ▶ button. Above it is a 'İlora: How are you?' recap line (15 px grey).
- Kod: TaskScreens.tsx:225-227 and 1147-1149: reaction is an `inRow`: Avatar 34 + white chat bubble (radius 20, bottom-left 6, 17/23 bold), tap to play, no ▶ button, no recap line. It exists only for `situation` tasks. d4_c10 (lesson4.ts:131-132) has no `reply` or `situation`. 'I'm OK, thanks!' is the `reply` of d4_c11 (lesson4.ts:147). For plain voice tasks a reply is only spoken, never drawn (DesignLesson.tsx:931).
- Yoxlayıcı: The reaction is an inRow (Avatar 34 + white bubble, radius 20 with a bottom-left 6 corner, no ▶, no recap line) and exists only for situation tasks. d4_c10 has no reply. Small correction: d4_c11's reply is "I'm fine, thanks!" (lesson4.ts:141); "I'm OK, thanks!" is d4_c11's review reply (:147).
- Düzəliş: Draw the SituationTalk reaction row and drop the recap line and the big ▶ (or mark them as a proposal). State that d4_c10 needs a reply / situation.replies entry, which is new content needing the rule-13 review.

### 15. Pilot task behaviour (d4_c10 data) — medium — TƏSDİQ
- Kadrlar: 05, 07, 09, 10, 17
- Maket: Frames show situation-only behaviour: 'Bir hissə qaldı!' checklist, reaction, 'Yazaraq yoxlat', retry flow.
- Kod: lesson4.ts:131-132: d4_c10 is a plain voice task (no `situation`). So the code draws chip 'DANIŞIQ', no WaitBubble, no checklist panel (DesignLesson.tsx:1282 requires `task.situation && held.length`; a partial answer gives 'Fikrin aydındır!' at :1319), and no 'Yazaraq cavab ver' (:1278). The wrong panel offers 'Yenidən cəhd et' as a small capsule (:1331).
- Yoxlayıcı: d4_c10 has no situation block (lesson4.ts:131-137). The checklist (needs task.situation), WaitBubble and 'Yazaraq cavab ver' are therefore all unreachable for it.
- Düzəliş: As proposed: S1_plan §b must say d4_c10 needs a situation block, or pick a pilot task that has one. Correct the plan's 'Kod:' line.

### 16. Result panel short line (task.why) — low — TƏSDİQ
- Kadrlar: 06, 08
- Maket: Frame 06 'Əla!' has no short line. Frame 08 shows only the note.
- Kod: DesignLesson.tsx:1314 passes `short={task.why}`, which for d4_c10 is 'Halını dedin və sualı qaytardın.' (lesson4.ts:131). LessonSheets.tsx:76 draws it at 17/24 semibold #475569 under the title.
- Yoxlayıcı: The correct panel passes short={task.why} (DesignLesson.tsx:1314) in both the Əla and the Köməklə case. d4_c10.why = 'Halını dedin və sualı qaytardın.'
- Düzəliş: Add that short line, 17/24 semibold #475569, under the title in frames 06 and 08.

### 17. 'Köməklə' note text — low — TƏSDİQ
- Kadrlar: 08, 17 (assisted)
- Maket: 'Köməklə qeyd olundu: ilk sözü açdın.'
- Kod: LessonSheets.tsx:77: 'Köməklə qeyd olundu.' (14/20 semibold slate), with nothing after it.
- Yoxlayıcı: LessonSheets.tsx:77 writes only 'Köməklə qeyd olundu.' S1.html uses the longer text.
- Düzəliş: Use 'Köməklə qeyd olundu.' or mark the longer text as a proposal.

### 18. Small capsules in the result panel (Qaydaya bax / Mənə başa sal / Yenidən danış / Yazaraq yoxlat) — low — TƏSDİQ
- Kadrlar: 07, 10, 17
- Maket: .cps min-height 44 (.acts padding 0 12), while the 'Davam et' .rpsmall in the same panel is 38. In frame 07 the pills look taller than 'Davam et'.
- Kod: All of them are Capsule `small`: minHeight 38, paddingH 14 (parts.tsx:348; LessonSheets.tsx:63; DesignLesson.tsx:1276-1278).
- Yoxlayıcı: S1.html:168 .cps is min-height 44 and :171 sets padding 0 12. Capsule small is minHeight 38, paddingH 14.
- Düzəliş: .cps min-height 38, padding 0 14 (same as base.css .rpsmall).

### 19. Yoxlanmadı panel action label — low — TƏSDİQ
- Kadrlar: 10, 17 (unverified)
- Maket: 'Yenidən danış' (retry icon).
- Kod: DesignLesson.tsx:1276: Capsule small icon retry, label 'Yenidən cəhd et' ('Yenidən yaz' when typing). ('Yazaraq yoxlat' instead of 'Yazaraq cavab ver' comes from approved T10, so that one is fine.)
- Yoxlayıcı: The unverified panel's retry Capsule says 'Yenidən cəhd et' (DesignLesson.tsx:1276). 'Yenidən danış' exists only in the partial panel, which decision 7 is changing to 'Qalanını de'.
- Düzəliş: Use 'Yenidən cəhd et' with the retry icon.

### 20. Lavender SayChip (Nümunə chip) text colour — low — TƏSDİQ
- Kadrlar: 10, 11
- Maket: .sc.lav: lavender background, but the text keeps #0F172A (dark).
- Kod: LessonSheets.tsx:27-29 and 254: the lavender tone sets the text colour to d.purple #5B21B6 (the background is #EDE9FE with no shadow).
- Yoxlayıcı: SayChip lavender sets the text to d.purple (LessonSheets.tsx:29). S1.html:166 .sc.lav does not set a colour.
- Düzəliş: Add color:#5B21B6 to .sc.lav.

### 21. 'Cavaba bax' reopen pill (collapsed panel) — low — TƏSDİQ
- Kadrlar: 05
- Maket: min-height 44, padding 0 16; the gap to the main button is 6.
- Kod: LessonSheets.tsx:57-59 and 235-236: paddingVertical 8 (about 36 px tall, no minHeight), paddingH 16, gap 10 to the button. Code opens the panel expanded (collapsed=false); collapsed-first is a plan proposal.
- Yoxlayıcı: The reopen style is paddingVertical 8, paddingH 16 with no minHeight, and the collapsed container gap is 10 (LessonSheets.tsx:56, 235). The code opens the panel with collapsed=false.
- Düzəliş: Padding 8px 16px, no min-height, gap 10. Mark 'opens collapsed' as a behaviour change.

### 22. Typing field (Field) and send ↑ — low — TƏSDİQ
- Kadrlar: 04, 17 (typing)
- Maket: Height 58, padding-left 18. Send at right 6, top 5. Disabled send is #E5E4F0 with a WHITE arrow. Placeholder 'İngiliscə yaz…'. No note under the field.
- Kod: parts.tsx:298-305, 398, 408: minHeight 60, paddingH 20 (right 64), send inset 8/8 (44 in a 60 field). Disabled send is #E5E4F0 with a #9A94B3 arrow. The voice-typing field (DesignLesson.tsx:1247-1249) has placeholder 'Cavabını ingiliscə yaz' and the note 'Yazılı cavab danışıq kimi sayılmır.' (14 semibold, centred) under it. The ↑-in-field itself is owner decision 2.
- Yoxlayıcı: Field is minHeight 60, paddingH 20, send inset 8 (parts.tsx:398, 408). The voice typing placeholder is 'Cavabını ingiliscə yaz', with the note under the field (DesignLesson.tsx:1247-1249).
- Düzəliş: As proposed: height 60, padding 20, send at 8/8, grey (#9A94B3) arrow when disabled, the code placeholder, and keep the note line.

### 23. Kömək sheet — medium — TƏSDİQ
- Kadrlar: interactive (17), Kömək sheet
- Maket: .hs: no handle, no backdrop. Title row has a 28 px lavender circle with an 18 px bulb, title 22/28, close 44 lavender with a purple ✕ 18. Hint is 17 semibold #475569. Next step is a Capsule soft with a sparkle icon. First word is shown inline 'İlk söz: I'm …' plus the note 'Köməklə sayılacaq.'
- Kod: DesignLesson.tsx:1365-1389 and 1753-1761, and Sheet in parts.tsx:110-139 and 354-361. It has a handle 40x5 #E2E8F0 and a dim backdrop rgba(15,23,42,.25). Title row: sheetIcon 44 with a 24 px bulb, title 26/32. Right side: a dash strip (22x6) and close 36 #F1F5F9 with a 16 px #64748B ✕. Hint is ds.strong 17 bold ink. Next step is the helpNext box (2 px purple border, #F7F5FF, radius 16, minHeight 52, 17 bold, no icon). First word is the 'İLK SÖZ' label plus a dashed box (20 extrabold) with no '…'. Then the line '▶ Səsi yenidən dinləmək pulsuzdur.'
- Yoxlayıcı: Sheet has a handle 40x5 #E2E8F0, a backdrop rgba(15,23,42,.25), sheetIcon 44 with a 24 px icon, title 26/32, and close 36 #F1F5F9 with a 16 px #64748B ✕ (parts.tsx:110-139, 354-361). The mockup's .hs differs in all of these.
- Düzəliş: As proposed: rebuild .hs from Sheet plus the help code. Write the 'İLK SÖZ' box without '…' (AGENTS 5).

### 24. Turn-chip avatars (Avatar) — low — TƏSDİQ
- Kadrlar: 12
- Maket: 34 px circle on #EDE9FE with cut art, no ring.
- Kod: TaskScreens.tsx:29-40: Avatar G/B/F is a 2 px ring (İlora purple #5B21B6, Lamir orange #F27A12, Tessa #14B8A6) on #FFF1DA, using the app portraits girl/boy/friend.webp.
- Yoxlayıcı: Avatar G/B/F has a 2 px coloured ring on #FFF1DA with the portrait (TaskScreens.tsx:28-38). S1.html .av is #EDE9FE with no ring.
- Düzəliş: Add the 2 px ring (İlora #5B21B6) and the #FFF1DA background. Use the app portrait, or keep the cut art marked 'needs owner OK'.

### 25. Call card (CallPanel) — medium — TƏSDİQ
- Kadrlar: 15
- Maket: Dark #2E3140 card with a 150 px round avatar, white rings, name 24 white, and plain lavender text '📞 Zəng · 0:12', followed by the partner line.
- Kod: parts.tsx:224-254 and 410-419, the shared CallPanel (approved 9 Dec): WHITE card, avatar 76 with a 2 px rgba(142,99,232,.45) halo, name 19 extrabold, a lavender badge pill (phone 11 + label 11.5 extrabold) plus time 13 bold grey, and the audio bar (GlowLine + 1x + ▶) under a hairline.
- Yoxlayıcı: The shared CallPanel is a white card: avatar 76 with a halo, name 19, badge pill, time and AudioBar. The dark full card in frame 15 contradicts it.
- Düzəliş: Base frame 15 on CallPanel, or have the owner decide a restyle of CallPanel everywhere.

### 26. Icons not in Icons.tsx — low — TƏSDİQ
- Kadrlar: 14, 16
- Maket: Frame 16 has a video-camera icon (rect + triangle). Frame 14 has an eye-off icon on 'İlora görmür'.
- Kod: Icons.tsx:4-5: the IconName list has no video or eye-off icon. Every app icon comes from this file.
- Yoxlayıcı: IconName (Icons.tsx:4-5) has neither video nor eye-off.
- Düzəliş: Mark both icons as 'approximate / new icon needed', or use phone / muted.

### 27. Wrong-panel short text — low — TƏSDİQ
- Kadrlar: 07
- Maket: 'am / is / are: “I” ilə “fine” arasında bir söz çatmır.'
- Kod: Not in the data. d4_c10 has only the `other` variant 'Halını de və “And you?” soruş.' (lesson4.ts:132) and no `kind: 'be'` variant. ERROR_KIND_LABEL.be = 'am / is / are' (errorKinds.ts:18).
- Yoxlayıcı: d4_c10 has only the `other` variant, with the short 'Halını de və “And you?” soruş.' There is no be-variant.
- Düzəliş: Use the existing short, or mark the am/is/are text as new content (a `kind: 'be'` variant, AGENTS 21, rule-13 review).

### 28. Header vertical padding — low — TƏSDİQ
- Kadrlar: all
- Maket: .hdr.h3 padding 5px 18px (5 top, 5 bottom).
- Kod: parts.tsx:335: paddingTop 6, paddingBottom 10, paddingH 18, gap 12.
- Yoxlayıcı: S1.html:33 sets padding 5px 18px. Code header is 6 top, 10 bottom, 18 sides (parts.tsx:335).
- Düzəliş: padding:6px 18px 10px.


## S2

### 29. slow control ('Yavaş' turtle capsule) — high — TƏSDİQ
- Kadrlar: S2_08_sehv_bir_de_dinle, S2_18_interaktiv (grey 'Bir də dinlə' panel)
- Maket: Panel row: capsule '▶ Yenidən dinlə' + capsule with turtle icon (Icons 'turtle', 17 px in a 28 px lavender circle) and label 'Yavaş', 44 px high (.cap.k44.sm). In the interactive frame the same button is a text-only 'Yavaş' capsule. Tessa's voice bubble with the 1x pill is not on screen in this state, so the turtle is the only slow control.
- Kod: The app has one speed control: the '1x' pill in AudioBar (parts.tsx:187-189; styles slowPill/slowPillSmall/slowPillText parts.tsx:389-392: min 40 high x 58 wide, #EDE9FE, 18 px ExtraBold #5B21B6, text '{rate}x'). It cycles 1x → 0.75x → 0.5x → 1.25x (DesignLesson.tsx:213) and plays again at the new speed (DesignLesson.tsx:1121). SlowButton with the turtle (TaskScreens.tsx:128-133) is a round 48 px icon-only button with no label, and it never renders: nothing passes onSlow to SayBubble (TaskScreens.tsx:146 is the only use). The turtle icon appears nowhere in the app.
- Yoxlayıcı: The PNG S2_08 shows a 'Yavaş' capsule with a turtle, and the interactive frame a text-only 'Yavaş'. The turtle never renders in the app: no caller passes onSlow. The only speed control is the '1x' pill (cycle via nextOf, which replays).
- Düzəliş: As proposed: remove the turtle/'Yavaş' capsule and give slow listening through the shared '1x' pill (40x58, #EDE9FE, 18 px ExtraBold #5B21B6, cycle 1x→0.75x→0.5x→1.25x, replays on tap) next to 'Yenidən dinlə'. Update S2_plan.md:49.

### 30. audio controls in the voice bubbles (▶ and 1x order and size) — medium — TƏSDİQ
- Kadrlar: S2_04-07, S2_10, S2_11, S2_13 (Tessa bubble), S2_14 (Yoldaş), S2_15 (vrow2), S2_16 (Qonaq), S2_18_interaktiv
- Maket: Order ▶ then '1x'. ▶ is .play.sm 44x44 with a 22 px icon; the pill is .pill.sm, 36 px high, 48 px min width, 16 px text.
- Kod: AudioBar (parts.tsx:182-194), shared by AudioPanel and CallPanel, draws the speed pill first and then ▶ (pill at :187, ▶ at :190). ▶ is s.play + s.playSmall 52x52 with a 24 px icon (parts.tsx:391, 395, :191). The pill is slowPillSmall: min 40 high x 58 wide, 18 px ExtraBold (parts.tsx:390-392). Dense mode does not shrink either control.
- Yoxlayıcı: The S2 markup has the ▶ button first and then the pill.sm (36/48/16 px), with .play.sm at 44. AudioBar draws pill then ▶ 52/24.
- Düzəliş: As proposed: pill first, then ▶, at the code sizes. Make room in the scene, not in the controls.

### 31. ▶/⏸ state while the voice plays — medium — TƏSDİQ
- Kadrlar: S2_04, S2_10, S2_11 (Tessa speaking), S2_18_interaktiv while talking
- Maket: While Tessa talks (bubble .talk.speaking, mouth moving, wave on) the round button still shows ▶.
- Kod: AudioBar switches the icon to pause while playing: Icon name={playing ? 'pause' : 'play'} (parts.tsx:191). The label becomes 'Dinləmə gedir' (parts.tsx:190).
- Yoxlayıcı: Same as finding 1: AudioBar switches to the pause icon while playing.
- Düzəliş: Draw the pause icon while speaking, in the static frames and in talk().

### 32. call audio bar (speed control missing) — medium — TƏSDİQ
- Kadrlar: S2_17_sec_video
- Maket: Callbar: red rec dot, '0:42', grey skeleton bar and a 44 px ▶. There is no speed pill and no avatar/name/kind badge.
- Kod: CallPanel (parts.tsx:224-254) always holds AudioBar, i.e. the '1x' pill plus purple ▶/⏸ 52 px (parts.tsx:245, 250), a phone-icon kind badge (parts.tsx:237-240) and the length. There is no red record dot in the app.
- Yoxlayıcı: CallPanel always holds AudioBar (1x + 52 ▶) and a kind badge. The app has no red record dot.
- Düzəliş: As proposed: add the 1x pill and a 52 px ▶. Drop the red dot or mark it as a new V2 element.

### 33. Yoxlanmadı panel action texts — medium — TƏSDİQ
- Kadrlar: S2_03_yoxlanmadi, S2_18_interaktiv (Yoxlanmadı panel)
- Maket: 'Özünü dinlə' (new V2), 'Yenidən danış', 'Yazaraq soruş'. In the interactive panel 'Yenidən danış' and 'Yazaraq soruş' have no icons.
- Kod: Unverified panel actions (DesignLesson.tsx:1276-1279): Capsule small icon 'retry' label 'Yenidən cəhd et' (not typing), Capsule small icon 'edit' label 'Yazaraq cavab ver'. QERARLAR 6 also makes 'Yenidən cəhd et' the shared retry wording.
- Yoxlayıcı: The unverified actions are 'Yenidən cəhd et' (retry) and 'Yazaraq cavab ver' (edit) (DesignLesson.tsx:1276-1278). S2 uses 'Yenidən danış' (4 times) and 'Yazaraq soruş'.
- Düzəliş: As proposed. Note that QERARLAR 6 is about the wrong panel; the unverified wording comes directly from the code.

### 34. result-panel action capsules (size, icon, row layout) — medium — TƏSDİQ
- Kadrlar: S2_03_yoxlanmadi, S2_08_sehv_bir_de_dinle, S2_18_interaktiv
- Maket: Actions are .cap.k44.sm: 44 px high, 15 px icon in the 28 px circle (capi margin-left -8 px), no 1 px border. They sit in left-aligned .acts rows with a 10 px gap. In 03 they are split over two rows ('Özünü dinlə' + 'Yenidən danış', then 'Yazaraq soruş' alone at the left).
- Kod: ResultPanel actions are Capsule small: minHeight 38, padding 14, 1 px #E2E4EC border, icon 17 in a 28 px purpleSoft circle with no negative margin (parts.tsx:93, 343, 348-349). They sit in one centred wrapping row with an 8 px gap (LessonSheets.tsx:119, style actions :266). S2_plan.md:56 itself says panel buttons are .rpacts/.rpsmall (38 px).
- Yoxlayıcı: Capsule small is 38 px with a 1 px border and a 17 px icon. The actions row is centred, wraps, with gap 8 (LessonSheets.tsx:266). The mockup uses .cap.k44, rows aligned left.
- Düzəliş: Use base.css .rpacts/.rpsmall with 17 px icons in one centred wrapping row, gap 8.

### 35. neutral capsule colour and pill row — medium — TƏSDİQ
- Kadrlar: S2_12_bir_daha_baxaq (Qaydaya bax), S2_06_hazirlanir + interaktiv (Yeni fincan)
- Maket: .cap.neu draws the label in grey #6B6F82, and 'Yeni fincan' also has a grey icon, at 44 px with no border. 'Qaydaya bax' and 'Mənə başa sal' are content-width (136 and 147 px), left-aligned in .acts.
- Kod: Capsule tone 'neutral' only changes the fill to #F8F7FC, border #E6E3F0 and removes the shadow (parts.tsx:345). The text stays purple #5B21B6 (capsuleText parts.tsx:350; only tone 'ghost' turns grey, :94) and so does the icon (:93). The pills are Capsule small align stretch, each in a flex:1 box, so the two share the row equally (LessonSheets.tsx:63, 118, pillRow :257). base.css already has .rppills for this.
- Yoxlayıcı: base.css:61 .cap.neu sets color #6B6F82. Code neutral keeps the purple text and icon (parts.tsx:93-94, 350). The pills share the row via flex:1 (LessonSheets.tsx:118).
- Düzəliş: As proposed: purple text and icon, 1 px #E6E3F0 border, 38 px high, inside .rppills.

### 36. 'İndi danışa bilmirəm' ghost capsule — medium — TƏSDİQ
- Kadrlar: S2_01_sualdan_evvel, S2_02_sual_verilir, S2_18_interaktiv
- Maket: Rendered at 14 px semibold with 14 px side padding. .cap.ghost asks for 16 px, but base.css '.phone button.cap{font-size:14px}' overrides it; measured in Chrome.
- Kod: Capsule tone 'ghost' icon 'micOff' (DesignLesson.tsx:1345), not small: capsuleText 16 px semibold #6B6F82, minHeight 44, paddingHorizontal 18, icon 19 (parts.tsx:93-94, 343-344, 350).
- Yoxlayıcı: base.css:185 '.phone button.cap{font-size:14px}' overrides the non-small ghost capsule. The code ghost is 16 px, padding 18, minHeight 44.
- Düzəliş: '.phone button.cap.ghost{font-size:16px;padding:0 18px;min-height:44px}' with a 19 px icon.

### 37. mic prompt texts — medium — TƏSDİQ
- Kadrlar: S2_01_sualdan_evvel, S2_18_interaktiv
- Maket: In the question bubble: 'Basılı saxla və soruş' (17/22 ExtraBold #0F172A) and the sub line 'Tessaya sualını de' (14/18 semibold #6B6F82).
- Kod: HoldToTalk: title 'Basılı saxla və danış', 20 px ExtraBold #0F172A (HoldToTalk.tsx:171, 181). Sub 'Buraxanda cavabın göndəriləcək.', 16 px semibold #6B6F82 (HoldToTalk.tsx:158, 172, 182). The S3 mockup keeps 'Basılı saxla və danış', and S2's own interactive toast says 'Basılı saxla və danış.'
- Yoxlayıcı: HoldToTalk texts are fixed: 'Basılı saxla və danış' at 20 px and the sub line at 16 px.
- Düzəliş: As proposed. 'soruş' is an owner decision that would change the shared text.

### 38. KindChip label — medium — TƏSDİQ
- Kadrlar: all frames with the chip (01, 02, 04-07, 10, 11, 14-18)
- Maket: 'SORUŞ VƏ ET' (pilot, hazırla mode) or 'SORUŞ VƏ SEÇ' / 'SORUŞ VƏ QEYD ET' (templates), with no 'DƏRS N ·' prefix. The pilot shows the screen name while the templates show mode names.
- Kod: KindChip always writes '{LESSON CAPTION} · {KIND}' in upper case (parts.tsx:79-85; caption from lessonLabel 'Dərs N' at DesignLesson.tsx:1550-1556, provided at :1413). Today's kind for this task is 'Situasiya' with the mic icon (DesignLesson.tsx:1542). S2_plan.md:23 lists KindChip as unchanged. Dropping the prefix is only proposed in S1_plan.md:86.
- Yoxlayıcı: KindChip always adds the lesson caption, and the code kind for this task is 'Situasiya'. The mockup chip has no prefix, and the pilot and templates use mixed rules.
- Düzəliş: As proposed. This is one owner decision on the chip wording for all six mockups (see findings 0 and 58).

### 39. LetterBoard letter keys — medium — TƏSDİQ
- Kadrlar: S2_16_qeyd_vereq
- Maket: Letter keys render at 16 px regular because '.phone button{font:inherit}' beats .lt{font-size:24px;font-weight:800} (measured). Keys are 56x48, radius 14, gap 8; a used key has fill #F6F7FB.
- Kod: LetterBoard letters are 54x54, radius 16, 1.5 px #CBCFDC border, shadow, text 26 px ExtraBold #5B21B6, gap 10. A used key has fill d.surface #FFFFFF, border #E2E4EC and text #9A94B3 (TaskScreens.tsx:1316-1322, styles :1353-1356).
- Yoxlayıcı: The letter style is 54x54, radius 16, 26 px extrabold, gap 10, and a used letter is surface with a border (TaskScreens.tsx:1353-1356). S2.html:209 has .lt at 56x48/14/24, and base.css:51 font:inherit overrides it.
- Düzəliş: As proposed.

### 40. keyboard-open top area (chip, Kömək, situation line 1) — medium — TƏSDİQ
- Kadrlar: S2_09_yazaraq_sual
- Maket: Chip row, Kömək and line 1 'Tessaya qəhvə hazırlayırsan.' are removed. Only line 2 stays above the cut scene, so there is no way to open Kömək while typing.
- Kod: Code keeps KindChip, Kömək and the situation text while typing and only scrolls (DesignLesson.tsx:278-285, 1100-1102). Kömək is hidden only when a result exists (DesignLesson.tsx:1082). QERARLAR 2: 'mətn olduğu kimi qalır'. S1_04 and S3_09 keep Kömək as a lamp beside the field.
- Yoxlayıcı: The code keeps the chip, Kömək and the situation while typing. QERARLAR 2: 'mətn olduğu kimi qalır'.
- Düzəliş: Keep line 1 and a Kömək entry in frame 09, and shrink the scene instead. Use the same Kömək form as decided for findings 63 and S1_04.

### 41. learner's answer bubble with verdict ('mine') — medium — SAHİB QƏRARI
- Kadrlar: S2_04_tessa_cavab_verir, S2_10_sual_duz_zolaq, S2_11_komekle, S2_18_interaktiv
- Maket: White bubble (radius 20, bottom-right 6) holding a 32 px #22C55E circle with ✓ (18 px, stroke 3), the sentence at 17 px ExtraBold #0F172A and a 13 px status line. The neutral version uses a grey #9A94B3 circle with a speaker icon (frame 04) but a bang icon in the interactive frame.
- Kod: SituationTalk draws the learner's answer as a solid bubble filled with the verdict colour: #0F6E2A correct, #B42318 wrong, orange partial, purple neutral. Text is white 17/23 Bold, padding 16/11 (TaskScreens.tsx:221-224, outBubble :1161, bubbleText :1149). The neutral ResultPanel badge icon is 'bang' (LessonSheets.tsx:68).
- Yoxlayıcı: Open owner question S2_plan q1 (compact verdict). The code bubble is solid in the verdict colour. The neutral icon in the code is 'bang'.
- Düzəliş: Owner decides between the solid tone bubble (code) and the white ✓ bubble as the shared look. Use 'bang' for neutral in the static frame either way.

### 42. FormSheet header — low — TƏSDİQ
- Kadrlar: S2_16_qeyd_vereq
- Maket: .fh: 34 px high, padding 6/16, gap 10, doc icon 18 px, title 'Qonaq vərəqi' 16 px ExtraBold, letter-spacing .3.
- Kod: FormSheet formHead: padding 12/16 (dense 8), gap 12, doc icon 22 px white, title 19 px ExtraBold, letter-spacing .5 (TaskScreens.tsx:1332-1335, styles :1358-1359).
- Yoxlayıcı: formHead is gap 12, padding 12/16 (dense 8), with title 19 px, letter-spacing .5 (TaskScreens.tsx:1358-1359). S2.html:201 differs.
- Düzəliş: Icon 22, title 19 px letter-spacing .5, gap 12, padding 8/16 (dense).

### 43. Tessa avatar in the voice row — low — TƏSDİQ
- Kadrlar: S2_15_sec_otaq
- Maket: 44 px circle with the cut Tessa art on #F3F0FB, no ring, followed by skeleton, ▶ and 1x. There is no name or length line.
- Kod: Avatar for Tessa (F): 2 px #14B8A6 ring, #FFF1DA fill, portrait (TaskScreens.tsx:28, 34-38). The AudioPanel avatar is 48 px (parts.tsx:393; DesignLesson.tsx:1121 size 48), with a name/sub line and length (parts.tsx:211-214).
- Yoxlayıcı: The Tessa Avatar has a 2 px #14B8A6 ring on #FFF1DA, and the AudioPanel avatar is 48.
- Düzəliş: As proposed.

### 44. Kömək capsule — low — TƏSDİQ
- Kadrlar: all frames with the chip; S2_01-S2_07, S2_10, S2_11, S2_14-S2_18
- Maket: 44 px high (.cap.k44), icon circle pulled 8 px left (capi margin-left -8 px), no 1 px border ('.phone button{border:0}' beats .cap). S3 draws Kömək at 38 px.
- Kod: Capsule tone soft small icon 'bulb': minHeight 38, padding 14, 1 px #E2E4EC border, 28 px icon circle with no offset (DesignLesson.tsx:1082/1101; parts.tsx:343, 348-349). S2_plan.md:126 names the 44 px as an open owner question.
- Yoxlayıcı: Kömək is Capsule soft small: 38 px with a 1 px border and no icon offset. 44 px is an open owner question (S2_plan.md:126).
- Düzəliş: 38 px with the border and no -8 offset, until the owner decides 44 px for every screen.

### 45. mic inside the question bubble + 'Yaz' key — low — SAHİB QƏRARI
- Kadrlar: S2_01, S2_02, S2_18_interaktiv
- Maket: 56 px orb with one 6 px ring (rgba(196,181,253,.35)), mic icon 28 px. Next to it a 52x56 rounded-square 'Yaz' key; its label renders at 16 px regular, not the intended 13 px 800, because of '.phone button{font:inherit}'.
- Kod: HoldToTalk/VoiceOrb: 112 px orb with two halo rings (ORB+26 at .28, ORB+56 at .16), mic icon 40 px stroke 2.2 (VoiceOrb.tsx:13, 84-85; HoldToTalk.tsx:168). The written path is a Capsule small 'Yazaraq cavab ver' (DesignLesson.tsx:1278). S1 draws 'Yaz' as a round button.
- Yoxlayıcı: The in-bubble mic is a variant of the shared VoiceOrb (open owner question). The 'Yaz' shape also disagrees with S1.
- Düzəliş: Owner decides the variant. In any case, match 'Yaz' to S1's shape and fix the label override ('.phone button.kb{font-size:13px;font-weight:800}').

### 46. live wave in the question bubble while recording — low — TƏSDİQ
- Kadrlar: S2_02_sual_verilir, S2_18_interaktiv (recording)
- Maket: The bubble's texts are replaced by an animated gradient wave. The plan cites HoldToTalk.tsx:158-160 for it.
- Kod: While recording, HoldToTalk only hides its texts (opacity 0, HoldToTalk.tsx:157-159, 171-172). There is no wave; the orb is the only live element (owner detail 1: rings around the mic).
- Yoxlayıcı: HoldToTalk only hides its texts while recording and has no wave. QERARLAR detail 1 puts the live feedback in the rings around the mic.
- Düzəliş: As proposed: empty (texts hidden), or list the wave as a new V2 element. Fix the plan's code reference.

### 47. GlowLine (wave) in the voice bubble — low — TƏSDİQ
- Kadrlar: S2_04-07, S2_10, S2_11, S2_13, S2_02, S2_18_interaktiv
- Maket: A uniform 3 px sine stroke with the purple-orange gradient. At rest it is only squashed (scaleY .15), so the gradient still shows. Height 18 px.
- Kod: GlowLine at rest is a flat 2 px #DDD6FE line. While playing it becomes a band that swells in the middle with thin ends, with a lavender halo and a white core line (GlowLine.tsx:68-73). Height 22 in AudioPanel, 16 when dense (parts.tsx:218).
- Yoxlayıcı: Same as finding 2.
- Düzəliş: Fix it once in base.css .gl: idle flat 2 px #DDD6FE; playing tapered band, 22 px (16 dense).

### 48. 'Yenidən dinlə' capsule icon — low — SAHİB QƏRARI
- Kadrlar: S2_08_sehv_bir_de_dinle, S2_18_interaktiv
- Maket: ▶ (play) icon, 15 px, in the capsule circle.
- Kod: Every 'Yenidən dinlə' capsule in the app uses icon 'retry' (DesignLesson.tsx:1149, :1330), although AGENTS rule 7 says ▶ everywhere for listening.
- Yoxlayıcı: The code uses the retry icon for 'Yenidən dinlə' (DesignLesson.tsx:1149, 1330). AGENTS 7 says ▶ is the listening icon. The rule and the code disagree.
- Düzəliş: Owner decides: ▶ (change the code's two capsules) or retry (as in code). Icon size 17 either way.

### 49. speed pill behaviour — low — TƏSDİQ
- Kadrlar: S2_18_interaktiv
- Maket: Tapping toggles only '1x' and '0.75x' and changes the text without playing again.
- Kod: nextOf cycles 1x → 0.75x → 0.5x → 1.25x (DesignLesson.tsx:213), and onRate plays the line again at the new speed (DesignLesson.tsx:1121).
- Yoxlayıcı: nextOf cycles four speeds, and onRate replays the line (DesignLesson.tsx:213, 1121).
- Düzəliş: Cycle 1x→0.75x→0.5x→1.25x and replay on each tap.

### 50. arrow on the main button — low — TƏSDİQ
- Kadrlar: S2_05, S2_06, S2_14 (Tessaya ver / Kartı ver)
- Maket: Arrow icon 22 px, stroke 2.4.
- Kod: MainButton arrow: Icon 'arrow' 24 px, white, default stroke 2 (parts.tsx:106; Icons.tsx:7-8).
- Yoxlayıcı: The MainButton arrow is Icon 24 with the default stroke 2 (parts.tsx:106).
- Düzəliş: 24 px, stroke 2.

### 51. answer field — low — TƏSDİQ
- Kadrlar: S2_09_yazaraq_sual, S2_18_interaktiv
- Maket: Typed text 20 px Bold, left padding 18. Interactive placeholder 'İngiliscə soruş…' (with an ellipsis).
- Kod: Field: 20 px SemiBold, paddingHorizontal 20, paddingRight 64 with ↑ (parts.tsx:300, 408). The voice-typing placeholder is 'Cavabını ingiliscə yaz' (DesignLesson.tsx:1247).
- Yoxlayıcı: Field is 20 px SemiBold, paddingH 20, and the voice placeholder is 'Cavabını ingiliscə yaz'. The '…' also breaks AGENTS 5.
- Düzəliş: As proposed, with no '…'.

### 52. ResultPanel spacing and diff card — low — TƏSDİQ
- Kadrlar: S2_03, S2_08, S2_12, S2_13
- Maket: Panel has no top padding and the title row is pulled up 6 px (.trow margin-top -6), so the title sits about 12 px higher. Diff card: padding 12/14, gap 8.
- Kod: Panel paddingTop 6, gap 12, title row with no negative margin (LessonSheets.tsx:231, :260). Diff card padding 14, gap 10 (LessonSheets.tsx:240).
- Yoxlayıcı: Code: panel paddingTop 6, no negative margin on the title row, diff card padding 14 and gap 10.
- Düzəliş: As proposed.

### 53. situation lines (no card) — low — TƏSDİQ
- Kadrlar: S2_01-S2_07, S2_10, S2_11, S2_14-S2_18
- Maket: Line 1 16/21 SemiBold #475569, line 2 18/24 ExtraBold #1C1A2E with the orange ① badge, no white card and no doc icon.
- Kod: SituationCard: white card, 1.5 px #DDD6FE frame, 34 px doc icon. Text 17/23 SemiBold #475569, last line 17/23 ExtraBold ink (parts.tsx:258-270, 379-382).
- Yoxlayıcı: The cardless layout follows the brief, but the text sizes should come from SituationCard (17/23).
- Düzəliş: Keep the cardless layout and use 17/23 SemiBold #475569 and 17/23 ExtraBold ink.

### 54. chip row hidden while a panel is open — low — TƏSDİQ
- Kadrlar: S2_03, S2_08, S2_12, S2_13
- Maket: Chip, Kömək and both situation lines disappear when the result panel opens. The plan says the code has a similar rule at DesignLesson.tsx:1109.
- Kod: The code hides only the SituationCard (DesignLesson.tsx:1108-1109). KindChip always stays (DesignLesson.tsx:1101-1102). Kömək hides because a result exists (:1082).
- Yoxlayıcı: The code hides only the SituationCard (DesignLesson.tsx:1108-1109). KindChip always stays. The plan's code reference is misleading.
- Düzəliş: Keep the KindChip in panel frames, or record hiding it as a shared rule for the owner (together with S3, finding 69). Fix the plan reference.


## S3

### 55. Slow / speed control in the partner's speech bubble — high — TƏSDİQ
- Kadrlar: S3_02, S3_03 (not visible), S3_05, S3_09, S3_10, S3_16, S3_17, S3_21, S3_22 (every partner bubble with ▶ before the text is revealed)
- Maket: A 44 px lavender (#EDE9FE) round button with the turtle icon (Icons.tsx 'turtle' path, 22 px, #5B21B6), to the right of ▶ and the ')))' arcs. When pressed (S3_05, S3_17) it turns orange (#FFE3C7 fill, 2 px #F97316 ring) and the line under it reads '🔒 yavaş təkrar'. Plan (c)5 and QERARLAR detail 4 call it '🐢 … 0.75 sürətlə təkrarlayır'.
- Kod: The app has no turtle anywhere. TaskScreens.tsx:128-133 SlowButton (48 px, turtle at size*.55) exists, but no caller passes onSlow (SayBubble TaskScreens.tsx:136/146 is the only user, and DesignLesson.tsx never sets onSlow). The real speed control is the '1x' text pill in AudioBar (parts.tsx:179-190): s.slowPill + s.slowPillSmall (parts.tsx:389-392). It is minHeight 40, minWidth 58, paddingHorizontal 10, pill radius, #EDE9FE fill, text '{rate}x' 18 px Nunito ExtraBold #5B21B6, no icon. Each tap cycles 1x → 0.75x → 0.5x → 1.25x and replays the line (DesignLesson.tsx nextOf/setRate). The same pill is used by AudioPanel, CallPanel and GlossBody. There is no orange 'active' state and no 'yavaş təkrar' label: the slowed state is shown by the pill text '0.75x'.
- Yoxlayıcı: The PNG S3_05 shows the turtle in an orange 'on' state with 'yavaş təkrar'. The turtle never renders in the app, and the only speed control is the shared '1x' pill. QERARLAR detail 4 keeps the '▶/🐢 balonu' for its function (replay and slow replay), but that wording contradicts the code, and the owner has now flagged the turtle.
- Düzəliş: As proposed: replace it with the '1x' pill (40/58, #EDE9FE, 18 px ExtraBold #5B21B6), showing '0.75x' after a tap, with no orange ring and no 'yavaş təkrar'. Update S3_plan (a) and (c)5 and QERARLAR detail 4 to '▶ / 1x'. Remove the ')))' arcs to make room (see finding 71).

### 56. ▶/⏸ in the partner's bubble while the line plays — medium — TƏSDİQ
- Kadrlar: S3_02, S3_05, S3_16, S3_17
- Maket: The 44 px purple round button shows ⏸ (two white bars, 20 px) while the partner speaks.
- Kod: SoundButton/PlayButton (TaskScreens.tsx:116-122), used by SayBubble for the partner's line (DesignLesson.tsx ~1124), always draws the ▶ icon (SoundIcon = Icon 'play'). `playing` only changes the accessibilityLabel to 'Dinləmə gedir'. A ▶/⏸ swap exists only in AudioBar (parts.tsx:186-188, 52 px Pop, icon 24), which always comes with the '1x' pill. AGENTS rule 7: the listening icon is ▶ everywhere (SoundButton).
- Yoxlayıcı: SoundButton never shows pause, while AudioBar does. If the bubble takes the '1x' pill (finding 54), it becomes an AudioBar-style control and ⏸ is consistent, but then the size must be 52 with a 24 px icon.
- Düzəliş: Use the AudioBar pattern in the bubble: '1x' pill + 52 px ▶/⏸ (24 px icon). Do not keep a 44 px SoundButton with a pause icon.

### 57. Mic disabled look and the 'Əvvəl dinlə' gate — medium — TƏSDİQ
- Kadrlar: S3_01, S3_02, S3_05, S3_07, S3_16, S3_17, S3_22 (idle state)
- Maket: Before the partner's line is heard, the mic is a flat grey disc (#E5E4F0, no shadow) with a grey (#9A94B3) mic icon. The dock text reads 'Əvvəl dinlə' / 'Dinlə…' / 'Söhbət bitdi'. Plan (c)1: 'mikrofon bozdur'.
- Kod: VoiceOrb.tsx:71 draws a disabled orb as the same purple gradient (#7C3AED→#5B21B6, VoiceOrb.tsx:88) at opacity .5. The mic icon stays white (HoldToTalk.tsx:168). Speaking tasks are never gated on listening: HoldToTalk is mounted without `disabled` (DesignLesson.tsx:1252), and needsAudio applies only to listening tasks (DesignLesson.tsx:1336). The idle labels are 'Basılı saxla və danış' (20 px ExtraBold #0F172A) and 'Buraxanda cavabın göndəriləcək.' (16 px SemiBold #6B6F82) (HoldToTalk.tsx:171-172, 179-180).
- Yoxlayıcı: A disabled VoiceOrb is the purple gradient at opacity .5 with a white icon. Speaking tasks have no listen gate.
- Düzəliş: As proposed: draw the disabled orb as in code and mark the 'Əvvəl dinlə' gate as new behaviour that needs the owner's OK.

### 58. Mic label while recording — high — TƏSDİQ
- Kadrlar: S3_03, S3_22 (while recording)
- Maket: While recording, the dock reads 'Barmağını burax — göndərilir' (16 px ExtraBold, #5B21B6) under the ringed mic. The scene also shows a 'Danışırsan…' bubble with a red dot.
- Kod: HoldToTalk.tsx:170-172 sets `hide = active ? {opacity:0}`, so both labels are invisible while recording. QERARLAR detail 1 (16 Dec) keeps this: 'yazılar … yazarkən əvvəlki kimi gizli qalır'. The text 'Barmağını burax — göndərilir' does not exist in the code. The idle sub-line is 'Buraxanda cavabın göndəriləcək.' (HoldToTalk.tsx:162).
- Yoxlayıcı: S3.html contains 'Barmağını burax — göndərilir' twice. HoldToTalk hides its texts while recording, and QERARLAR detail 1 keeps them hidden.
- Düzəliş: As proposed: hide the label while recording. Confirm the 'Danışırsan…' bubble with the owner against detail 1.

### 59. Kind chip text — high — TƏSDİQ
- Kadrlar: all with the chip row (1-7, 10, 11, 15-22)
- Maket: 'DANIŞ · DİALOQ' with the 16 px mic icon. The plan calls it the 'ortaq çip'. The other V2 mockups use different formats: S1 'DANIŞ', W1 'DƏRS 4 · YAZI', S2 'SORUŞ VƏ ET', L1 'DİNLƏ VƏ ET', R1 'OXU VƏ ET'.
- Kod: KindChip (parts.tsx:79-85) always prints '{LessonCaption} · {kind}' in upper case. LessonCaption = lessonLabel() → 'Dərs 4' (DesignLesson.tsx:1550-1556, provider at :1413). kindOf() gives 'Danışıq' (mic) for d4_c12, or 'Situasiya' for situation tasks (DesignLesson.tsx:1542). So the app shows 'DƏRS 4 · DANIŞIQ'. 'DİALOQ' and the dropped lesson number are not in the code or QERARLAR.
- Yoxlayıcı: d4_c12 has no situation, so the code chip is 'DƏRS 4 · DANIŞIQ'. 'DİALOQ' appears in neither the code nor QERARLAR.
- Düzəliş: As proposed: one chip rule across all six mockups.

### 60. 'Yoxlanmadı' result panel: actions row — medium — TƏSDİQ
- Kadrlar: S3_08
- Maket: Title badge, text and self-listen card, then only the orange main button 'Davam et'. There is no retry button, although the text says 'Yenidən danışa … bilərsən'.
- Kod: DesignLesson.tsx:1275-1279: the unverified panel always has `actions` with Capsule small icon 'retry' 'Yenidən cəhd et' (plus 'Keç' when there is no recording, and 'Yazaraq cavab ver' with the edit icon for situation tasks). These sit in ResultPanel's centred actions row above the main button (LessonSheets.tsx:120, s.actions). The main button label changes to 'Davam et' per QERARLAR 1.
- Yoxlayıcı: The unverified panel always has the retry Capsule 'Yenidən cəhd et' (DesignLesson.tsx:1276). The panel text even promises a retry.
- Düzəliş: As proposed.

### 61. Wrong-panel diff card: the correct row — medium — TƏSDİQ
- Kadrlar: S3_14, S3_22 (wrong panel)
- Maket: '✓ Növbə 1: düz': the word 'düz' in 17 px ExtraBold, with no ▶ chip.
- Kod: LessonSheets.tsx:98: a correct part shows the learner's own text (p.mine, or the first accepted answer) in s.okText (17 px ExtraBold #0F172A), then a flex spacer and a white SayChip ▶ to replay it. The word 'düz' never appears.
- Yoxlayıcı: The turn rows are new for voice tasks (parts exist only for two/drag tasks), but the shared diff row pattern (LessonSheets.tsx:98) shows the learner's text plus a white SayChip. It never shows the word 'düz'.
- Düzəliş: Show the turn-1 answer text (17 px ExtraBold) with a white ▶ SayChip at the right.

### 62. 'Davam et' + 'İndi danışa bilmirəm' while a part is held — medium — TƏSDİQ
- Kadrlar: S3_10, S3_22 (partial turn)
- Maket: A lavender soft small capsule 'Davam et' (.rpsmall) sits above the ghost 'İndi danışa bilmirəm', and both are shown together.
- Kod: DesignLesson.tsx:1341-1345: while a part is held, the footer shows ONLY a ghost Capsule 'Davam et' (transparent, 16 px SemiBold #6B6F82). It replaces 'İndi danışa bilmirəm' on purpose, because a held part must not turn into 'skipped'.
- Yoxlayıcı: With a part held, the footer shows only a ghost 'Davam et' in place of 'İndi danışa bilmirəm' (DesignLesson.tsx:1341-1345).
- Düzəliş: As proposed.

### 63. 'İndi danışa bilmirəm' link — low — TƏSDİQ
- Kadrlar: all with the dock (1-7, 10, 11, 16-22)
- Maket: .gh: text 15 px SemiBold #6B6F82, micOff icon 18 px, min-height 40.
- Kod: Capsule tone='ghost' (not small) (DesignLesson.tsx:1345, parts.tsx:94-99, 371-377): minHeight 44, paddingHorizontal 18, micOff icon 19 px in #6B6F82, label 16 px SemiBold #6B6F82.
- Yoxlayıcı: S3.html .gh is 15 px, and line 385 sets min-height 40. The code ghost Capsule is 16 px, icon 19, minHeight 44, paddingH 18.
- Düzəliş: 16 px, icon 19, min-height 44.

### 64. Kömək while typing — medium — TƏSDİQ
- Kadrlar: S3_09
- Maket: Kömək is a 44 px icon-only lavender circle with the bulb (20 px) to the left of the field. The chip row with the 'Kömək' capsule is hidden.
- Kod: Kömək is always a labelled Capsule: tone soft, small, bulb icon 17 px, text 'Kömək' 14 px SemiBold, 38 px high (DesignLesson.tsx:1082, 1101; parts.tsx:94-99). There is no icon-only variant.
- Yoxlayıcı: Kömək is always a labelled Capsule small, and the code has no icon-only variant. S1_04 has the same problem.
- Düzəliş: As proposed. The fix must be the same in S1_04, S2_09 and S3_09.

### 65. Typed-answer field and its note — low — TƏSDİQ
- Kadrlar: S3_09
- Maket: Field 58 px high, left padding 16. ↑ send button 44 px at right 5 / top 5, icon 20 px, stroke 2.4. No note under the field.
- Kod: Field (parts.tsx:299-311, 400-401): minHeight 60, radius 18, paddingHorizontal 20, 20 px SemiBold; focus border 2 px #5B21B6 with a #7C3AED glow. The send button is inset 8 px top/bottom/right, i.e. 44 px in a 60 px field, icon 'up' 22 px, stroke 2.4. The voice typing path also shows 'Yazılı cavab danışıq kimi sayılmır.' (14 px SemiBold, centred) under the field (DesignLesson.tsx:1245-1249).
- Yoxlayıcı: Field is 60 high, padding 20, send inset 8 with icon 'up' 22. The voice typing note appears under the field.
- Düzəliş: As proposed.

### 66. 'Belə eşitdim' confirm sheet — medium — TƏSDİQ
- Kadrlar: S3_15
- Maket: After speaking, a white sheet: 'BELƏ EŞİTDİM' label, the heard text, orange 'Bəli, bunu dedim', ghost '↻ Məni səhv eşitdi · Yenidən danış'.
- Kod: The design lesson's mic submits on its own: HoldToTalk.tsx:28 useLessonSpeech({ autoSubmit: true }), with no confirm step. A confirm row exists only in the old PacketLesson.tsx:348, and its wording is 'Belə eşitdik: …' (not 'eşitdim').
- Yoxlayıcı: The design mic submits on its own (autoSubmit: true), and the confirm step exists only in the old PacketLesson as 'Belə eşitdik'.
- Düzəliş: Mark it as a new step that needs code. Use the label 'Belə eşitdik' if it is kept.

### 67. Self-listen card buttons (▶ Sən / ▶ Nümunə) — low — TƏSDİQ
- Kadrlar: S3_08
- Maket: 'Sən' is a white pill holding a 36 px purple round with a 16 px white ▶. 'Nümunə' is a lavender pill with a bare 14 px ▶.
- Kod: The result panel's listen chip is SayChip (LessonSheets.tsx:24-31): a 40 px pill (white with shadow, or lavender) with a bare 14 px ▶ in #5B21B6, and no inner round. ResultPanel has no self-listen card today (new V2 element, brief S1 point 6).
- Yoxlayıcı: The self-listen card is new, but its buttons should reuse SayChip (a 40 px pill with a bare 14 px ▶).
- Düzəliş: As proposed.

### 68. Lavender answer chip and the 'Mənə başa sal' pill in the wrong panel — low — TƏSDİQ
- Kadrlar: S3_14, S3_22 (wrong panel)
- Maket: The lavender chip 'Bye!' (.sc.lav) has #0F172A text. The 'Mənə başa sal' pill (.cps) is 44 px high, with a -6 px icon margin.
- Kod: SayChip tone lavender: text colour #5B21B6 (LessonSheets.tsx:29, s.chipLav). Capsule small: minHeight 38, paddingHorizontal 14, sparkle icon 17 px in a 28 px #EDE9FE circle, no negative margin (parts.tsx:378-379, LessonSheets.tsx:68).
- Yoxlayıcı: S3.html:168 .sc.lav has no colour, and .cps is min-height 44. The code values are #5B21B6 and 38.
- Düzəliş: As proposed.

### 69. Revealed-line ▶ buttons — low — TƏSDİQ
- Kadrlar: S3_07
- Maket: The partner's revealed lines have a 40 px purple ▶ with a 14 px icon (ratio .35). The learner's 'Sən 0:01' bubble has a 40 px WHITE round with a purple ▶ and a shadow.
- Kod: SoundButton draws the icon at size*.46 (40 → ~18 px) with marginLeft size*.06 (TaskScreens.tsx:116-121). It has only two looks: purple with a white ▶, or `soft` lavender #EDE9FE with a purple ▶. There is no white variant.
- Yoxlayıcı: SoundButton draws the icon at size*.46 and has only purple and soft looks (TaskScreens.tsx:116-121).
- Düzəliş: As proposed: an 18 px icon in the 40 px buttons, and a soft lavender round for 'Sən'.

### 70. Kind chip and Kömək row hidden — low — TƏSDİQ
- Kadrlar: S3_08, S3_09, S3_12, S3_13, S3_14
- Maket: When the result panel or the keyboard is up, the whole chip row (KindChip + Kömək) is removed.
- Kod: KindChip is always rendered at the top of the task (DesignLesson.tsx:1101-1102). Only SituationCard is hidden when the panel opens (DesignLesson.tsx:~1111). Kömək disappears with a result because helpButton requires !result (:1082), but the chip stays.
- Yoxlayıcı: KindChip always renders. Only the SituationCard is hidden (DesignLesson.tsx:1108-1109).
- Düzəliş: As proposed, decided together with finding 53 as one rule.

### 71. 'Now' highlight colour — low — TƏSDİQ
- Kadrlar: S3_02, S3_05, S3_07, S3_16, S3_17 + turn track in all frames
- Maket: The active bubble ring, the scene halo and the current turn node use yellow #FCD34D / rgba(253,230,138).
- Kod: theme.ts has d.yellow '#F4C430' and no #FCD34D. The app's 'active' accents are purple/lavender (#C4B5FD rings in VoiceOrb, callHalo rgba(142,99,232,.45) parts.tsx:409).
- Yoxlayıcı: #FCD34D is not in theme.ts (d.yellow is #F4C430). The active rings elsewhere are lavender or purple.
- Düzəliş: As proposed.

### 72. ')))' sound arcs and 🔒 lock in the bubble — low — SAHİB QƏRARI
- Kadrlar: S3_02, S3_05, S3_09, S3_10, S3_16, S3_17, S3_21, S3_22
- Maket: Between ▶ and the speed control: three purple arcs (#8E63E8, 30 px) that animate while playing. Under them: a 13 px grey lock + 'mətn sonda açılır'.
- Kod: The shared playing indicator is GlowLine (parts.tsx:184, 220, 251-252), used by AudioPanel and CallPanel. Icons.tsx has no 'lock' and no arcs icon, so both would be new SVGs.
- Yoxlayıcı: The arcs and the lock are new icons that are not in Icons.tsx. Once the turtle becomes the '1x' pill (finding 54), the bubble may not have room for them anyway.
- Düzəliş: Owner decides: GlowLine (the shared playing indicator) in place of the arcs, or new Icons.tsx entries listed under the plan's 'Yeni kod'.

### 73. Mic size and labels (S3 turn panel) — medium — SAHİB QƏRARI
- Kadrlar: all with the dock
- Maket: 60 px mic (26 px icon, 5 px lavender ring) inside a pill row: Yaz 44 · label 16 px ExtraBold + 'Növbə 1/2' · mic.
- Kod: The shared mic is VoiceOrb 112 px (ORB, VoiceOrb.tsx:13) with two lavender rings (ORB+26 at .28, ORB+56 at .16), mic icon 40 px stroke 2.2. It is scaled 0.78 only in dense mode (HoldToTalk.tsx:14, 165). Labels: 20 px title + 16 px sub. QERARLAR detail 1: the mic is one shared part on every 'Danış' screen.
- Yoxlayıcı: The 60 px mic contradicts the shared VoiceOrb size, and the plan's variant table is still open.
- Düzəliş: Mark it as a proposal until the owner decides.

### 74. 'Yaz' button in the interactive frame — low — TƏSDİQ
- Kadrlar: S3_22
- Maket: In the interactive frame the 'Yaz' pencil has no visible white circle or border: the `.ixp button{border:0}` rule removes the 1 px #E6E3F0 border, and it sits on a white bar. The static frames show the bordered 44 px circle.
- Kod: There is no such round 'Yaz' button in the code. The way to type is Capsule small icon 'edit' 'Yazaraq cavab ver' (DesignLesson.tsx:1278). Within the mockup, the interactive frame and the static frames disagree.
- Yoxlayıcı: The interactive frame loses the border through `.ixp button{border:0}`, so it disagrees with the static frames.
- Düzəliş: Restore the 1 px #E6E3F0 border and the white fill on #ixyaz/.yz. The round 'Yaz' itself waits on the same owner decision as finding 7.


## L1

### 75. speed / slow control (turtle 'Yavaş dinlə' button) — high — TƏSDİQ
- Kadrlar: L1_01-L1_06, L1_09, L1_11-L1_14, L1_20, L1_21, L1_22, L1_23, L1_30_interaktiv
- Maket: Round 48 px (44 px in the voice cards and video) #EDE9FE button with the turtle icon (SlowButton path, 26 px purple); in L1_03 and the interactive it becomes a toggle: filled #5B21B6 with a white turtle, and slow playback is on/off (interactive: st.slow toggles, 1800 ms instead of 1200). In L1_20/22/23 the turtle sits in the voice-message card where the app has its speed pill; in L1_21 it sits beside the video ▶. In L1_24/L1_25/L1_26 there is no speed control at all.
- Kod: The app's only speed control is the text pill "1x" in AudioBar (parts.tsx:187-189; styles slowPill/slowPillSmall/slowPillText parts.tsx:389-392: minHeight 40, minWidth 58, padding 0 10, pill, #EDE9FE, '1x' 18 px extrabold #5B21B6), which cycles 1x → 0.75x → 0.5x → 1.25x on each tap (nextOf, DesignLesson.tsx:1125/1137) and restarts the audio. SlowButton (TaskScreens.tsx:128-133) exists, but nothing passes onSlow to SayBubble (TaskScreens.tsx:136/147), so the turtle never shows in the app, and it has no 'on' state.
- Yoxlayıcı: L1_03 and L1_20 PNGs show the round lavender turtle button, filled purple when 'on' in L1_03. In the app the only speed control is the AudioBar '1x' pill (parts.tsx:187-189, slowPill+slowPillSmall: 40x58, 18 px extrabold purple on #EDE9FE), which cycles 1x/0.75x/0.5x/1.25x and replays the audio (DesignLesson.tsx:1134/1137). SlowButton (TaskScreens.tsx:128) is never shown because nothing passes onSlow. This is the turtle the owner noticed. Side note: S2_plan:49 ('🐢 Yavaş') and QERARLAR detail 4 (S3 '▶/🐢 balonu qalır') carry the same turtle, so S2 and S3 need the same check.
- Düzəliş: Replace every L1 turtle with the AudioBar pill: '1x' text, 18 px extrabold #5B21B6 on #EDE9FE, min 40x58, pill radius, with no on/off look. In the interactive, cycle 1x→0.75x→0.5x→1.25x and restart playback on each tap. Put the pill once in the dock or video corner where the turtle is now, and add it to L1_24/25/26. Apply the same change to the S2/S3 turtles, or ask the owner to bring SlowButton back for all screens (QERARLAR 4 currently keeps the S3 turtle).

### 76. audio card (AudioPanel) layout — high — TƏSDİQ
- Kadrlar: L1_20, L1_22, L1_23 (voice-message card .vmsg)
- Maket: White pill card (radius 22, padding 6): 44 px avatar with no ring; name 16 px 800; a row of two 6-bar SVG waveforms (#C4B5FD) plus '0:06' at 13 px 700; turtle 44 px; ▶ 48 px. No 'Səsli mesaj' subtitle and no Glow Line under the row.
- Kod: AudioPanel (parts.tsx:198-221, styles :375-383): card radius 24, 1 px #EEF0F5 border, padding 14/16/8, shadow; 48 px avatar (Avatar size 48, DesignLesson.tsx:1138); name 18/23 extrabold #1C1A2E; subtitle 'Səsli mesaj · 0:06' (or listenChannel) at 15/20 regular #6B6F82; '1x' pill 40×58; ▶/⏸ 52 px #5B21B6 with a 24 px icon; full-width GlowLine height 22 under the row (16 when dense). Plan §d row J gives 'AudioPanel' as the code basis.
- Yoxlayıcı: The L1_20 PNG shows a pill card with a 44 px avatar, '0:06' beside bar waves, the turtle and ▶. It has no 'Səsli mesaj' subtitle and no Glow Line. Plan §d row J names AudioPanel as the basis. AudioPanel (parts.tsx:198-221, styles :375-383) has radius 24, 1 px #EEF0F5, 48 px avatar, 18 extrabold name, 15 regular subtitle with the length, the 1x pill, a 52 px ▶ and the GlowLine underneath.
- Düzəliş: Draw the .vmsg cards as AudioPanel: 48 px avatar, name 18 extrabold #1C1A2E, subtitle 'Səsli mesaj · 0:06' 15 regular #6B6F82, '1x' pill 40x58, ▶ 52 px #5B21B6 with a 24 px icon, and a full-width GlowLine (idle thin lavender line) under the row. Card: radius 24, 1 px #EEF0F5 border, padding 14/16/8. No bars, no turtle.

### 77. sound wave — medium — TƏSDİQ
- Kadrlar: all pilot frames with sound bubbles (L1_01-L1_06, L1_08, L1_09, L1_11, L1_12, L1_24, L1_26, L1_30), plus .vmsg cards
- Maket: Six vertical rounded bars (SVG 34×20, #C4B5FD; white and bouncing while the bubble plays), drawn like a classic waveform.
- Kod: The app's only sound visual is GlowLine (GlowLine.tsx:1-4, 31ff): idle, a calm thin lavender-grey line; playing, a band that swells in the middle with a purple → orange glow and tapers to thin ends, moving at the playback speed. The app has no bar waveform (Icons 'wave' is a hand icon).
- Yoxlayıcı: L1.html .bars draws six SVG rects (#C4B5FD, white and scaling while playing). The app's only sound visual is GlowLine (GlowLine.tsx:1-3: idle thin line, playing a purple→orange swell, never fills left to right). Brief §4 allows 'dalğa formaları', but rule 8 makes the existing shared visualiser binding.
- Düzəliş: Use a short GlowLine in each bubble and card: an idle thin lavender line, and a purple→orange swell only while that person speaks. Use a static line under reduced motion.

### 78. ▶/⏸ in the person's sound bubble — medium — TƏSDİQ
- Kadrlar: L1_01, L1_03, L1_30_interaktiv (playing bubble)
- Maket: Bubble ▶ = 36 px purple round with an 18 px white ▶ (padding-left 2). While playing, the button inverts to a WHITE round with a purple ⏸ (pause) icon inside a purple bubble.
- Kod: The plan names SoundButton for the bubble (L1_plan §e). SoundButton (TaskScreens.tsx:116-122) is always purple with a white ▶ (icon size*.46, marginLeft size*.06). While playing only the accessibility label changes ('Dinləmə gedir'); it never shows ⏸ and never inverts. ⏸ exists only in AudioBar's 52 px button (parts.tsx:190-192). AGENTS 7: the listening icon is ▶ everywhere (SoundButton).
- Yoxlayıcı: CSS .bb.on .pc turns the round white, and L1_03 shows a ⏸ in a white circle inside a purple bubble. SoundButton (TaskScreens.tsx:116-122) is always purple with a white ▶, and while playing only the accessibility label changes. ⏸ exists only in AudioBar's 52 px button. AGENTS rule 7: the listening icon is ▶ everywhere.
- Düzəliş: Keep the bubble button as SoundButton: purple round, white ▶ at size*.46, also while playing. Show the playing state only through the bubble colour, the glow and the GlowLine. A ⏸ state would be a SoundButton change for every screen and needs the owner's OK.

### 79. KindChip — medium — SAHİB QƏRARI
- Kadrlar: all frames with the chip (L1_01-L1_06, L1_09, L1_11-L1_14, L1_20, L1_22-L1_26, L1_30)
- Maket: 'DİNLƏ VƏ ET' with the speaker icon (Icons 'speaker' path) and no lesson caption.
- Kod: KindChip (parts.tsx:79-84) always shows '<caption> · <kind>', e.g. 'DƏRS 4 · DİNLƏMƏ'. For a listening task kindOf returns { kind: 'Dinləmə', icon: 'play' } (DesignLesson.tsx:1539), so the chip carries the ▶ play icon. The earlier v2 mockup (maketler_v2.html:273) drew it correctly: ▶ + 'DƏRS 4 · DİNLƏMƏ'.
- Yoxlayıcı: Correct about the code: KindChip prefixes 'DƏRS 4 · ', and for listening tasks kindOf returns 'Dinləmə' with the play icon (DesignLesson.tsx:1539). The mockup draws 'DİNLƏ VƏ ET' with a speaker icon and no prefix. But the V2 screen-type names (00_CHATGPT_TAPSIRIGI: 'L1 — DİNLƏ VƏ ET'), and S1_plan Ziddiyyət 5 (drop the 'DƏRS N' prefix), are an open proposal, and the mockups disagree with each other: W1 uses 'DƏRS 4 · YAZI', while L1, R1 and S2 use V2 names without a prefix. Whether the chip text changes is the owner's call. The icon is not.
- Düzəliş: Use the ▶ play icon in any case (rule 7; the speaker icon is not the listening icon). Ask the owner one shared question: either keep the code chip ('DƏRS 4 · DİNLƏMƏ') on every V2 mockup, or adopt the V2 names and/or drop the prefix in kindOf/KindChip for every screen. Until then, draw the code chip.

### 80. result panel: phrase to hear again — medium — TƏSDİQ
- Kadrlar: L1_07, L1_13 (correct), L1_10 (practice grey), L1_30
- Maket: A lavender (#EDE9FE) pill .say, min-height 44, 17 px bold #1C1A2E, with a 32 px purple round holding a white ▶. No surrounding card. L1_10 shows it on the grey practice panel too.
- Kod: ResultPanel correct (LessonSheets.tsx:106-109): a mint card (#ECFDF5, 1 px #A7F3D0, radius 18, padding 14) with the label 'TƏLƏFFÜZÜ DİNLƏ' (13 px extrabold, green text), holding SayChips (LessonSheets.tsx:24-31, styles :252-255): white pill, minHeight 40, padding 14, soft shadow, a bare 14 px purple ▶ (no round), 17 px extrabold #0F172A. Only tone 'correct' shows it. A neutral panel never does.
- Yoxlayıcı: L1.html .say is a lavender pill (min 44, 17/700 #1C1A2E) with a 32 px purple round ▶ and no surrounding card. ResultPanel correct (LessonSheets.tsx:111-114) draws the mint 'TƏLƏFFÜZÜ DİNLƏ' card (#ECFDF5, #A7F3D0, radius 18, padding 14) with white SayChips (min 40, bare 14 px purple ▶, 17 extrabold d.title). Only tone 'correct' shows it.
- Düzəliş: In L1_07 and L1_13, draw the mint 'TƏLƏFFÜZÜ DİNLƏ' card with a white SayChip '▶ I'm not great.' (bare 14 px ▶, 17 px extrabold #0F172A). In the grey practice panel (L1_10), drop the chip, or mark it as a new V2 proposal for the owner.

### 81. Kömək behaviour (help steps) — medium — SAHİB QƏRARI
- Kadrlar: L1_11, L1_12, L1_14, L1_30_interaktiv
- Maket: Tapping Kömək opens no sheet. Each tap jumps one step: the hint appears inline in an orange card under the question (bulb icon, #A84A08 on #FFF4E8); step 2 greys out a person plus a toast; step 3 adds an inline grey note 'Mətn açıqdır: dinləmə yoxlanmayacaq.' The Kömək capsule then turns grey ('used'). The plan calls step 3 'Mətni göstər'.
- Kod: Kömək opens the Sheet titled 'Kömək' with the bulb icon and the step strip (dashes) on the right (DesignLesson.tsx:1366-1389). It shows task.hint, then a 'next step' button ('Variantları azalt' / 'İlk sözü göstər'…), then the SheetOption 'Mətnlə davam et' with the note 'Dinləmə yoxlanmamış qalacaq.', and '▶ Səsi yenidən dinləmək pulsuzdur.' The Kömək Capsule is always tone 'soft' (DesignLesson.tsx:1082/1101) and has no 'used' state.
- Yoxlayıcı: The code facts are right: Kömək is a bottom Sheet with the bulb, the dash strip, the hint, a STEP_LABEL next-step button, SheetOption 'Mətnlə davam et' + note, and '▶ Səsi yenidən dinləmək pulsuzdur.' (DesignLesson.tsx:1366-1390). The Capsule has no 'used' state. The mockup's inline hint card and grey 'used' capsule have no source. However, the V2 step set (hint / reduce targets / show text) is defined in ADAPTIV_OYRENME_PLANI §4.1 (mexanika §2.1). The inline placement is also used in R1 and W1 (W1_plan: 'eyni pillələr, yalnız yerləşmə'), so it is a deliberate cross-screen placement proposal that nobody has approved, not a single L1 slip.
- Düzəliş: Until the owner decides, draw the Kömək sheet as the code does: title 'Kömək' with a 44 px lavender bulb circle, the dash strip, the hint, the next-step button ('Variantları azalt'), 'Mətnlə davam et' + 'Dinləmə yoxlanmamış qalacaq.', and the free-replay line. Keep the Kömək capsule lavender (soft). Put 'inline Kömək on L1/R1/W1' and the 'used' capsule to the owner as one shared question (rule 8).

### 82. neutral result panel surface and flag — low — TƏSDİQ
- Kadrlar: L1_10, L1_30 (practice 'Doğru yer buradır')
- Maket: The whole panel background is grey #F3F2F8. The ⚑ flag is absolutely positioned in the corner (right -14, top -2) so the title fits.
- Kod: ResultPanel is always white #FFFFFF (LessonSheets.tsx:231). The neutral tone only changes the badge colour to #9A94B3 (LessonSheets.tsx:68). The flag is inline at the end of the title row (marginLeft auto, 40×40, LessonSheets.tsx:230).
- Yoxlayıcı: The flag part is a clear mismatch. L1 moves the flag absolutely (right -14, top -2), while the code keeps it inline (40x40, marginLeft auto, titleRow gap 10, LessonSheets.tsx:230/258). R1 solves the same problem differently (30 px flag, gap 8), so the two mockups disagree. The grey #F3F2F8 background is not in code (the panel is always white). But it is the documented V2 practice-panel recipe (S2_plan:49/121 'ResultPanel tone=neutral + boz fon'; BRIEF 'Neytral məşq panelləri boz qalır'), so reverting it to white is not the right fix.
- Düzəliş: Keep the flag inline at 40x40 with gap 10, as the code does, and let 'Doğru yer buradır' wrap or shorten it. Use one recipe for L1, R1 and S2. Keep the grey background only as the shared V2 practice-panel proposal, marked as new and pending the owner's OK (a ResultPanel change). Do not make an L1-only variant.

### 83. phone keypad (PhoneKeypad) — medium — TƏSDİQ
- Kadrlar: L1_20
- Maket: Keys stretch to about 100 px wide × 46 px, white, soft shadow, no border, digits 24 px 800, gap 5/12. The display is centred, with a 2 px PURPLE border, radius 18, label 13 px 700 #6B6F82 and digits 26/30. The erase key is an SVG backspace icon.
- Kod: PhoneKeypad (TaskScreens.tsx:1278-1297, styles :1340-1349): keys 80×52 (40 dense), radius 26, white, 1.5 px #E2E4EC border, no shadow, in a 264 px wide grid with rowGap 10; digits 26 extrabold #1C1A2E. The erase key is the text glyph '⌫' in purple at 22 px on #EDE9FE. The display has radius 20, a 2 px #E2E4EC border (green/red only after checking), padding 18/10, label 14 bold #6B45C8, digits 32/40 extrabold with letterSpacing 2, and an empty value shown as '— — —'.
- Yoxlayıcı: The L1_20 PNG shows wide, low keys with a shadow and no border, a centred display with a purple 2 px border, and an SVG backspace icon. PhoneKeypad (TaskScreens.tsx:1278-1297, n styles :1340-1349): keys 80x52 (40 dense), radius 26, 1.5 px #E2E4EC border, in a 264 px grid with rowGap 10, digits 26 extrabold; '⌫' text glyph in purple at 22 on #EDE9FE; display radius 20, 2 px #E2E4EC border, label 14 bold lavenderText, digits 32/40 letterSpacing 2. The plan names PhoneKeypad as the basis.
- Düzəliş: Copy the PhoneKeypad sizes: keys 80x52 (or 40 dense), radius 26, white with a 1.5 px #E2E4EC border and no shadow, in a 264 px grid, rowGap 10, digits 26 extrabold #1C1A2E. Erase key: '⌫' glyph in #5B21B6 at 22 px on #EDE9FE. Display: radius 20, 2 px #E2E4EC border (green/red only after checking), padding 18/10, label 14 bold #6B45C8, digits 32/40 extrabold, letterSpacing 2.

### 84. 'Hamısı' (play all) button — low — TƏSDİQ
- Kadrlar: L1_01-L1_06, L1_09, L1_11, L1_12, L1_14, L1_30
- Maket: A capsule with a WHITE background, min-height 44, padding 0 14, 15 px text, and a 15 px ▶ inside a 28 px lavender circle.
- Kod: The app has no 'play all' button: one AudioPanel ▶ plays the whole recording. The Capsule look (parts.tsx:90-96, styles :340-350) is soft #EDE9FE with a 1 px #E2E4EC border and soft shadow; regular: min 44, padding 18, 16 px semibold, 19 px icon; small: min 38, padding 14, 14 px, 17 px icon. No variant has a white background or 15 px text.
- Yoxlayıcı: '.cap.all' has a white background and 15 px text. No Capsule tone is white, and the app has no 'play all' control (one AudioPanel ▶ plays the whole recording). The L1 plan lists 'Hamısı' only as an interactive feature, not as a new V2 element.
- Düzəliş: If kept, draw it as Capsule small (soft #EDE9FE, 1 px #E2E4EC, min 38, padding 14, 14 px semibold, 17 px ▶ in the 28 px lavender icon circle) and list it in L1_plan as a new V2 element.

### 85. Capsule size (Kömək, Mənə başa sal) — low — TƏSDİQ
- Kadrlar: all frames with Kömək; L1_08 'Mənə başa sal'
- Maket: Kömək is drawn as .cap.k44 (min-height 44, padding 0 14, 14 px). Its bulb icon has only the bulb path, without the rays. 'Mənə başa sal' is .cap.k44.sm (min-height 44, 15 px text, 15 px sparkle icon).
- Kod: Both use Capsule small (DesignLesson.tsx:1101; LessonSheets.tsx:63): minHeight 38, padding 14, 14 px semibold, 17 px icon. The bulb icon (Icons.tsx:13) also draws the rays path 'M12 0.5v0M3 5l1 1M21 5l-1 1'.
- Yoxlayıcı: L1.html .cap.k44 sets min-height 44, and .cap.sm uses 15 px text. The code uses Capsule small for Kömək (DesignLesson.tsx:1101) and for 'Mənə başa sal' (LessonSheets.tsx:63): min 38, padding 14, 14 px, 17 px icon, as base.css .cap already does. L1.html has 19 bulb paths and none carries the rays path 'M12 0.5v0M3 5l1 1M21 5l-1 1' (R1, W1 and S1 do).
- Düzəliş: Drop .k44 and .sm: min-height 38, 14 px text, 17 px icons. Add the rays path to every L1 bulb.

### 86. task text (title + SituationCard) — low — SAHİB QƏRARI
- Kadrlar: L1_01-L1_06, L1_09, L1_11-L1_14, L1_20, L1_22-L1_26
- Maket: No title and no white SituationCard. Two bare lines: q1 18/24 800 #1C1A2E (the question) and q2 16/22 600 #475569 (the instruction), in that order.
- Kod: Every task screen has the accent title (ds.title 32 px) and a SituationCard (parts.tsx:258-269, styles :370-373): white card, 1.5 px #DDD6FE border, 34 px doc icon tile, all lines 17/23. Earlier lines are slate semibold; the LAST line (what to do) is ink extrabold, so the bold line comes last, the opposite of the mockup.
- Yoxlayıcı: The difference is real: ds.title 32 px + SituationCard (white, 1.5 px #DDD6FE, doc tile, 17/23, ask line last and extrabold) versus the bare q1 18/800 and q2 16/600 with the bold line first. The brief only says not to force a big white situation card. It does not remove the title. W1_plan question 2 (remove the title, move KindChip) is still open and is not in QERARLAR. So 'new-approved' overstates it; this is one shared owner decision for L1, R1, W1 and S1-S3.
- Düzəliş: Raise one shared question with the owner: remove the title and replace SituationCard with two lines on every V2 screen? If yes, define one token set (sizes, colours, order: which line is bold) used by all six mockups and by SituationCard in code. Until then, mark it as a proposal.

### 87. keyboard-open layout: chip, Kömək, field label — low — TƏSDİQ
- Kadrlar: L1_21
- Maket: With the keyboard open the KindChip and Kömək are gone. A new purple label 'SƏNİN ALTYAZIN' (13 px 800) sits above the Field. The Field padding is 0 60 0 18.
- Kod: The app keeps KindChip and Kömək while the keyboard is open (the screen scrolls, DesignLesson.tsx:277-285, :1101). QERARLAR 2 says only the picture shrinks and the text stays. Field (parts.tsx:294-307) has no visible label (label is accessibility only), paddingHorizontal 20, paddingRight 64 with send; the ↑ send is 44 px #5B21B6 with a 22 px 'up' icon at stroke 2.4.
- Yoxlayıcı: The L1_21 PNG shows no chip row and no Kömək, a single merged question line, and a new purple label 'SƏNİN ALTYAZIN'. QERARLAR 2: only the picture/scene shrinks and the text stays. The catalogue (keyboard open) keeps the chip. Field has no visible label, uses paddingHorizontal 20 and paddingRight 64 with send, and a 44 px ↑ with a 22 px 'up' icon at stroke 2.4.
- Düzəliş: Keep the chip + Kömək row and both question lines; shrink only the video. Drop the 'SƏNİN ALTYAZIN' label, or mark it as a new element. Field: padding 20 / right 64, 1 px #E2E4EC (2 px purple when focused), radius 18, ↑ 44 px inside.

### 88. Avatar — low — TƏSDİQ
- Kadrlar: L1_20, L1_22, L1_23 (voice-card avatars), L1_22 tmsg
- Maket: A round avatar with background #F3F0FB, a cropped image (background-size 200%) and no ring.
- Kod: Avatar (TaskScreens.tsx:29-40): named characters (G/B/F) have a 2 px coloured ring (portraitRing) on #FFF1DA. Others are a purpleSoft circle (Mascot head, or a simple person mark).
- Yoxlayıcı: .av: #F3F0FB background, background-size 200%, no ring. Avatar (TaskScreens.tsx:29-48): G/B/F have a 2 px portraitRing (G #5B21B6, B #F27A12, F #14B8A6) on #FFF1DA; anyone else is a purpleSoft circle with a #B9A9E8 person mark.
- Düzəliş: For named characters, draw the 2 px coloured ring on #FFF1DA. For others, draw the purpleSoft circle with the person mark, or note that the cut art is new and approximate until the owner approves the art.


## R1

### 89. Listen-after-correct in the result panel — high — TƏSDİQ
- Kadrlar: R1_06, R1_07, interactive (correct panel)
- Maket: One lavender capsule "Qeydləri dinlə" (.say: #EDE9FE pill, min-height 44, 17px/700 #1C1A2E text, 32px royal-purple circle with a white ▶ inside), left-aligned under the short text. Pressing it plays all notes in turn. The plan (§e) says it reuses the existing `listen` / `onSay`.
- Kod: ResultPanel with tone correct and `listen` draws a mint card instead: #ECFDF5 bg, 1px #A7F3D0 border, radius 18, padding 14, green label "TƏLƏFFÜZÜ DİNLƏ" (13px extrabold, greenText), then one white SayChip per phrase (minHeight 40, pill, purple ▶ SoundIcon 14 with no circle, 17px extrabold d.title text), up to 4 chips (LessonSheets.tsx:111-114 mint/chip styles :244,:247,:250; SayChip :23-30). DesignLesson.tsx:1314 always passes `listen`.
- Yoxlayıcı: R1.html builds '<button class="say">…Qeydləri dinlə</button>' (lavender pill with a 32 px purple round ▶), and the plan claims it reuses listen/onSay. ResultPanel correct with listen draws the mint 'TƏLƏFFÜZÜ DİNLƏ' card with white SayChips (LessonSheets.tsx:111-114).
- Düzəliş: Draw the mint card (#ECFDF5, 1 px #A7F3D0, radius 18, padding 14, label 13 extrabold green) with three white SayChips: ▶ Hello! / ▶ What's your name? / ▶ Nice to meet you. A single 'Qeydləri dinlə' play-all capsule would be a new shared element and needs the owner.

### 90. Playing state of the listen control (⏸ + sound bars) — high — TƏSDİQ
- Kadrlar: R1_07
- Maket: The capsule turns solid #5B21B6 with white text. The icon becomes ⏸ (two rects, 'pause') in a translucent circle, and five animated lavender bars follow the phrase.
- Kod: SayChip has no playing state. Its icon is always the ▶ SoundIcon, and SoundButton changes only the accessibilityLabel while playing (LessonSheets.tsx:23-30, TaskScreens.tsx:116-126). AGENTS rule 7: the listening icon is ▶ everywhere. The interactive frame's own listen() also keeps ▶ (R1.html:409-411), so static and interactive frames disagree.
- Yoxlayıcı: The R1_07 PNG shows a solid purple capsule with ⏸ and lavender bars. SayChip has no playing state, SoundButton changes only its label, and rule 7 requires ▶. The interactive's listen() resets to ▶, so the static and interactive frames disagree.
- Düzəliş: Drop the ⏸ and the bars. Keep the ▶ SayChip unchanged and show the phrase being played only through the note glow on the scene.

### 91. Kömək: where the help opens and how its steps look — high — SAHİB QƏRARI
- Kadrlar: R1_11, R1_12, R1_13, interactive
- Maket: Kömək step 1 is drawn inline under the situation line as an orange box (#FFF4E8, #A84A08, 15px/700, bulb icon without rays). Step 2 places a note by itself. Step 3, the meaning, is an inline lavender line (search icon, "Nice to meet you. — Tanış olduğuma şadam."). No sheet is drawn.
- Kod: Kömək opens a bottom Sheet (white, radius 28, title "Kömək" 26px with a 44px lavender bulb circle, step-dash strip on the right, close button). Inside: task.hint (ds.strong), then a next-step button labelled from STEP_LABEL ('İlk sözü göstər' / 'Variantları azalt' / 'Nümunəni dinlə və təkrarla') (DesignLesson.tsx:1366-1390). A word meaning is not a Kömək step. Tapping a word (lookUp) opens the gloss Sheet with GlossBody: 30px word, ▶ play and the "1x" speed pill (DesignLesson.tsx:1040, 1394-1399).
- Yoxlayıcı: The code facts are right: Kömək is a Sheet with the hint and a STEP_LABEL button, and a word meaning comes from lookUp → the gloss Sheet (GlossBody: word, 1x pill, ▶). But ADAPTIV_OYRENME_PLANI §4.1 makes 'sözün mənası' step 3 of Kömək for Oxu və et, so the meaning step is a V2 mechanic, not an invention. The inline placement is the same open cross-screen proposal as L1 and W1.
- Düzəliş: Draw R1_11/12 as the code's Kömək sheet (bulb title, dash strip, hint, next-step button). Draw R1_13 as the gloss sheet (word 30 px, meaning card, '1x' pill + ▶). Note that a 'meaning' step inside Kömək is a V2 mechanic (ADAPTIV §4.1) that needs code. Put inline Kömək to the owner as one shared L1/R1/W1 question.

### 92. Kind chip text — medium — SAHİB QƏRARI
- Kadrlar: all pilot + mode frames
- Maket: "OXU VƏ ET" only (doc icon 16, 14px extrabold, #EDE9FE pill). W1 mockups draw "DƏRS 4 · YAZI".
- Kod: KindChip always prefixes the lesson caption from LessonCaption: "DƏRS 4 · <KIND>" (parts.tsx:79-85; provider DesignLesson.tsx:1413; lessonLabel :1550-1556).
- Yoxlayıcı: The prefix is missing compared with KindChip, but the kind name 'OXU VƏ ET' is not a code name either. The pilot d4_c02 is type 'match' in code, so kindOf gives 'Uyğunlaşdır' (layers), and match screens get no Kömək at all (DesignLesson.tsx:1082 comment). The suggested 'DƏRS 4 · OXU VƏ ET' mixes code and V2. This is the same open chip-naming question as finding 78.
- Düzəliş: Resolve it together with finding 78: either draw the code chip ('DƏRS 4 · UYĞUNLAŞDIR' with layers until R1 exists in code) or adopt V2 names with or without the prefix on all six mockups by owner decision. Use one recipe across S1-S3, L1, R1 and W1.

### 93. Kömək capsule after it has been used — medium — TƏSDİQ
- Kadrlar: R1_11, R1_12, R1_13 (and interactive after Kömək)
- Maket: The capsule turns neutral grey (.cap.used: #F8F7FC, #E6E3F0 border, #6B6F82 text and icon, no shadow).
- Kod: The Kömək capsule is always tone "soft" (lavender #EDE9FE, purple text and icon, shadow). There is no used state (DesignLesson.tsx:1082, 1101; parts.tsx:93-99).
- Yoxlayıcı: R1.html:30 has .cap.used (grey, no shadow), applied after Kömək. Capsule has no used state; Kömək is always tone soft.
- Düzəliş: Keep the lavender soft Kömək capsule in every frame (progress shows in the sheet's dash strip), or list 'used' as a new Capsule state for the owner (shared across screens).

### 94. Kömək capsule height — low — TƏSDİQ
- Kadrlar: all frames with Kömək
- Maket: .cap.k44 makes the capsule min-height 44px.
- Kod: Capsule small: minHeight 38, paddingHorizontal 14, hitSlop 6 (parts.tsx:93, styles :354 capsuleSmall; DesignLesson.tsx:1101).
- Yoxlayıcı: R1.html:29 .cap.k44 sets min-height 44, while capsuleSmall is minHeight 38 with hitSlop 6 (parts.tsx:93, :346).
- Düzəliş: Remove .k44 so the capsule uses base .cap at 38 px; hitSlop covers the touch area.

### 95. Correct panel with help (Düzgündür) — low — TƏSDİQ
- Kadrlar: R1_14
- Maket: The static frame shows title + short + "Köməklə qeyd olundu." and no listen element. The interactive frame and R1_06 do show it.
- Kod: `listen` goes to every correct ResultPanel, assisted or not (DesignLesson.tsx:1314). The mint listen card shows whenever `say.length` (LessonSheets.tsx:111).
- Yoxlayıcı: The R1_14 PNG shows 'Düzgündür' + short + 'Köməklə qeyd olundu.' with no listen element. ResultPanel shows the mint card whenever say.length, and listen is always passed (DesignLesson.tsx:1314).
- Düzəliş: Add the same mint 'TƏLƏFFÜZÜ DİNLƏ' card with SayChips to R1_14.

### 96. Grey practice panel (Doğru yer buradır): background and ⚑ — medium — TƏSDİQ
- Kadrlar: R1_10
- Maket: Panel bg #F3F2F8. The flag button is narrowed to 30px with an 8px gap so the title fits on one line. L1 draws the same panel with the flag absolutely positioned (right:-14px), so the two mockups differ.
- Kod: ResultPanel is always #FFFFFF (LessonSheets.tsx:227). Flag 40×40, marginLeft auto; titleRow gap 10 (:225, :258-259). Neutral badge #9A94B3 with 'bang' matches.
- Yoxlayıcı: R1.html:140 narrows the flag to 30 px with gap 8 on the grey panel, while code uses a 40x40 flag and gap 10. L1 uses a different hack, so the two mockups differ. The grey background is the documented V2 practice-panel proposal (S2_plan:121), not a code element.
- Düzəliş: Use a 40 px flag and gap 10, and let the title wrap or shorten it. Use one grey-panel recipe for L1, R1 and S2, marked as a new V2 ResultPanel variant pending the owner.

### 97. Chat inside the phone (PhoneOnDesk said to reuse ChatThread) — medium — TƏSDİQ
- Kadrlar: R1_20
- Maket: Header "Kurs · 3 nəfər" with no avatar and no "Onlayn". Bubbles: radius 16/16/16/4, padding 5×11, a coloured sender name above the text, 16px/700 text, no message time, no "Bu gün". Avatars 36px.
- Kod: ChatThread: header with a 44px partner avatar, name, "Onlayn" and Kömək. "Bu gün" pill. inBubble: radius 20 with bottomLeft 6, padding 16×11, text 17px bold, a time beside every message, no per-line sender name (TaskScreens.tsx:174-200; styles :1147-1154).
- Yoxlayıcı: The R1_20 phone chat differs from ChatThread (TaskScreens.tsx:174-200, inBubble radius 20 / bottomLeft 6, padding 16x11, 17 px bold text, a time per line, a header with a 44 px avatar and 'Onlayn', 'Bu gün'), yet the plan says it reuses ChatThread.
- Düzəliş: Take the bubble radius, padding, 17 px text and per-message time from ChatThread. Mark the group header and per-line sender names as a proposed ChatThread extension for the owner.

### 98. Character avatars (İlora, Lamir, Tessa) — medium — TƏSDİQ
- Kadrlar: R1_20, R1_23, R1_25
- Maket: .ava: no ring, #F3F0FB background, cut/ilora_neutral / lamir_neutral / tessa_neutral / bun_neutral art cropped at 190%.
- Kod: Avatar for G/B/F: a 2px coloured ring (İlora #5B21B6, Lamir #F27A12, Tessa #14B8A6), #FFF1DA fill, assets/characters/girl|boy|friend.webp (TaskScreens.tsx:24-40). Anyone else: a lavender circle with a person mark.
- Yoxlayıcı: .ava has no ring, a #F3F0FB background and cut art at 190%. The code Avatar for G/B/F has a 2 px ring in the character colour on #FFF1DA. The plan notes that the cut art is not in the app, but the ring and fill are code facts.
- Düzəliş: Draw the 2 px ring (İlora #5B21B6, Lamir #F27A12, Tessa #14B8A6) on #FFF1DA. State on delivery that the cut art is new and approximate.

### 99. Title + situation area — low — SAHİB QƏRARI
- Kadrlar: all task frames
- Maket: No 32px title and no white SituationCard. Two plain lines: q1 18px/800 #1C1A2E and q2 16px/600 #475569.
- Kod: ds.title 32/38 extrabold d.title (#0F172A) under the chip, then SituationCard (white, radius 18, 1.5px #DDD6FE border, 34px icon tile, 17px text) (DesignLesson.tsx:1103-1115; parts.tsx:321, styles :366-369).
- Yoxlayıcı: This is the same change as finding 85: title and SituationCard replaced by q1/q2. The brief only discourages a forced white card, and W1_plan question 2 (title removal) is still open, so the change is not approved.
- Düzəliş: Fold it into the single shared owner question from finding 85. If approved, use the same q1/q2 tokens on all V2 screens and change SituationCard in code once.


## W1

### 100. Speed control (1x pill) — medium — TƏSDİQ
- Kadrlar: 01, 02, 06, 07, 08, 09, 10, 11, 12, 20 (every frame with the voice-message bubble)
- Maket: Small pill .wsp: height 30, min-width 52, 14 px extrabold, placed under the waveform in a meta row between the length and the clock time, away from the play control. There is no turtle in W1.
- Kod: AudioBar pill (parts.tsx:187-189, styles slowPill + slowPillSmall + slowPillText at parts.tsx:389-392): minHeight 40, minWidth 58, paddingH 10, radius pill, #EDE9FE fill, 18 px Nunito-ExtraBold purple. It always sits directly left of the purple ▶/⏸ in the same row. The same pill appears in AudioPanel, CallPanel and GlossBody (parts.tsx:150).
- Yoxlayıcı: W1.html:115 .wsp is 30 px high, min 52, 14 px, placed in the meta row. The W1_06/08 PNGs show the small pill between the length and the clock. AudioBar pill: min 40x58, 18 px extrabold, directly left of ▶.
- Düzəliş: Pill at 40 px height, min-width 58, 18 px extrabold #5B21B6 on #EDE9FE, placed next to the play control in AudioBar order (wave, pill, ▶). Take the room from the clock time, not from the pill.

### 101. Waveform (GlowLine) — high — TƏSDİQ
- Kadrlar: 01, 02, 06-12, 20
- Maket: 30 SVG bars, #C4B5FD when idle. During playback they fill purple from left to right as progress (frame 02), and progress also shows as a ring around the face.
- Kod: The shared visualiser is GlowLine (GlowLine.tsx:1-3): one swelling band with a purple-to-orange glow, tapering at the ends. Its header comment says it "Never fills left to right". AudioPanel uses it at parts.tsx:218 and AudioBar at :186.
- Yoxlayıcı: W1.html:275 fills the bars purple left to right as progress. GlowLine.tsx:1 says 'Never fills left to right'. The brief allows a waveform, but the shared visualiser rule wins (rule 8).
- Düzəliş: Use GlowLine in the voice bubble (idle thin line, playing swell), with no left-to-right fill and no progress ring. A progress display would need an explicit owner decision against the GlowLine rule.

### 102. ▶ listening button (the face as the play control) — medium — SAHİB QƏRARI
- Kadrlar: 01, 02, 06-12, 20
- Maket: The face (46 px avatar inside a 60 px progress ring) is the play control. A 26 px purple badge with a 14 px ▶ sits on its corner.
- Kod: The play control in AudioBar (parts.tsx:190-191) is a 52 px purple round button with a 24 px white play/pause icon. AGENTS rule 7 requires ▶ through SoundButton everywhere (TaskScreens.tsx:116-122: purple round, icon size*.46).
- Yoxlayıcı: The face acting as the play control with a 26 px ▶ badge is a deliberate W1 plan idea. It departs from SoundButton/AudioBar (rule 7), and the badge is below 44 px.
- Düzəliş: Ask the owner. Default: a visible SoundButton of at least 44 px (or the AudioBar 52 px ▶) next to the avatar. If the face-as-button is kept, record it as a rule-7 exception.

### 103. Kind chip text and icon — high — SAHİB QƏRARI
- Kadrlar: 01, 02, 09, 10, 12, 20 and mode frames 13-16, 18, 19 (every .wsit row)
- Maket: The label "DƏRS 4 · YAZI" with a chat icon, inside the situation row.
- Kod: d4_c09 has `audio`, so listeningTask is true (DesignLesson.tsx:321) and kindOf returns { kind: 'Dinləmə', icon: 'play' } (DesignLesson.tsx:1539). The app therefore shows "DƏRS 4 · DİNLƏMƏ" with ▶. 'Yazı' with a chat icon (:1541) applies only to write tasks without audio.
- Yoxlayıcı: The code chip for d4_c09 is 'DƏRS 4 · DİNLƏMƏ' with ▶ (listeningTask, kindOf :1539). But V2 classifies the voice message as a W1 write mode (mexanika §3.6 'Bacarıq: yazı'), so kindOf may be what should change. This belongs to the shared chip question (findings 78 and 91).
- Düzəliş: Until the owner decides, draw 'DƏRS 4 · DİNLƏMƏ' with the play icon. If V2 keeps 'YAZI' for W1.voiceMsg, write it into the coding plan as a kindOf change.

### 104. KindChip, page title and SituationCard (shared elements merged into one lavender row) — medium — SAHİB QƏRARI
- Kadrlar: 01, 02, 09, 10, 12, 20, 13-16, 18, 19
- Maket: No 32 px title and no KindChip pill. One lavender row: rgba(237,233,254,.94) fill, 1 px #DDD6FE border, radius 16, chat icon in a white 30 px square, a 13 px label, and the task text at 16 px weight 700.
- Kod: KindChip (parts.tsx:79-84; s.kind/kindText at :333-334): purpleSoft pill, padding 12/5, 16 px icon, 14 px extrabold, letter-spacing .6. Title ds.title (32/38 extrabold, :321), "Dinlə və yaz" (DesignLesson.tsx:1103). SituationCard (parts.tsx:258-269, styles :379-382): white card, 1.5 px #DDD6FE border, radius 18, padding 12/14, doc icon 18 px in a 34 px #F3F0FB square with radius 10, last line 17/23 extrabold ink.
- Yoxlayıcı: The merged lavender row replaces KindChip, the title and SituationCard. W1_plan questions 1 and 2 are still open and are not in QERARLAR.
- Düzəliş: Until the owner decides, draw the KindChip pill (12/5 padding, 16 px icon, 14 extrabold) and SituationCard (white, 1.5 px #DDD6FE, radius 18, 34 px doc tile, 17/23 with the last line extrabold). Present the merged row as a proposal together with the title question (finding 85).

### 105. Field and ↑ send button — high — TƏSDİQ
- Kadrlar: 01-05, 09-16, 18-20 (every composer)
- Maket: .wfld: min-height 50, radius 24, #F6F5FB fill, 1.5 px border, padding 11/16. The ↑ is a separate 50 px circle outside the field, with a shadow. On focus: 1.5 px purple border plus a 3 px ring. The CSS comment claims "↑ send 44 → 48", but the button is drawn at 50.
- Kod: Field with onSend (parts.tsx:294-306; styles field/fieldFocus/send at :407-408, :398): minHeight 60, radius 18, 1 px #E2E4EC border, white fill, paddingH 20, paddingRight 64. The ↑ sits INSIDE the field (absolute, right 8, top/bottom 8, so 44 px) with no shadow. Focus: 2 px purple border with a violet glow (opacity .22, radius 10). base.css .field/.send draw the same thing for the other mockups.
- Yoxlayıcı: .wfld (50 px, radius 24, #F6F5FB, 1.5 px) and the separate 50 px .wsend with a shadow differ from Field (60 px, radius 18, white, 1 px #E2E4EC, 44 px ↑ inside with right/top/bottom 8, 2 px purple focus). QERARLAR 2 also says the ↑ goes inside the field.
- Düzəliş: Draw the shared Field: min 60, radius 18, white, 1 px #E2E4EC, 44 px ↑ inside the right edge with no shadow, 2 px purple focus border with a soft violet glow. Multi-line growth can stay as a new multiline prop.

### 106. Field placeholder — medium — TƏSDİQ
- Kadrlar: 01, 02, 03, 12, 20
- Maket: "Cavabını yaz"
- Kod: For a listening write task the placeholder is overridden: `placeholder={listeningTask && !task.tiles ? 'Sözü bura yaz...' : task.placeholder}` (DesignLesson.tsx:1217). d4_c09 is a listening task, so the app shows "Sözü bura yaz...". "Cavabını yaz" is only the data value (lesson4.ts:120).
- Yoxlayıcı: DesignLesson.tsx:1217 overrides the placeholder with 'Sözü bura yaz...' for listening write tasks without tiles. d4_c09 has audio.
- Düzəliş: Draw 'Sözü bura yaz...', or note in the plan that :1217 must stop overriding the placeholder for W1.voiceMsg (a code change).

### 107. "İndi dinləyə bilmirəm" behaviour and look — high — SAHİB QƏRARI
- Kadrlar: 12, 20 (and its absence in 01-05, 09-11)
- Maket: In frames 12 and 20 it is a left-aligned ghost link (15 px) under the bubble. Tapping it reveals the text inside the bubble ("Mətn göstərildi · dinləmə sayılmır") and the learner keeps writing, graded normally. The static frames 01-05 and 09-11 do not show the link at all.
- Kod: Capsule tone="ghost" icon="muted" (parts.tsx:90-95: minHeight 44, 16 px semibold inkSoft, 19 px icon, centred), shown on every listening task before the check (DesignLesson.tsx:1338). cannotListen (DesignLesson.tsx:902-906) records "unverified" and moves to the NEXT task without revealing anything. L1_plan.md:66 keeps it "indiki kimi". Revealing the text is Kömək's "Mətnlə davam et" (DesignLesson.tsx:1385-1386), which leads to the neutral panel "Audio mətnini gördün. Dinləmə yoxlanmadı." (:1293).
- Yoxlayıcı: The look differs (a left-aligned 15 px link instead of the centred ghost Capsule at 16 px with the muted icon), and the static frames 01-05 and 09-11 omit it although the code shows it before every check. The behaviour differs from cannotListen (skip + unverified) and from L1_plan ('indiki kimi'). Mexanika §3.6 supports revealing the text only when the audio cannot play, so W1's reveal is a stretched V2 reading that conflicts with L1.
- Düzəliş: Use the code look in every pre-check frame: centred ghost Capsule 'İndi dinləyə bilmirəm', 16 px #6B6F82, muted icon. The behaviour (skip/unverified as in code and L1, or reveal and grade the writing) is one owner decision for all listening screens.

### 108. Kömək panel (steps) — high — SAHİB QƏRARI
- Kadrlar: 09, 10, 20
- Maket: An inline cream card (#FFFBF5, #FFE3C7 border) with an ORANGE bulb and the header "Kömək · 2/4", 8 px orange dots, a grey "İlk söz" label with the word in a lavender pill, and a white "Daha çox kömək" button. Four steps: hint, first word, word bank, sample.
- Kod: Kömək is a bottom Sheet (DesignLesson.tsx:1368-1390): white sheet titled "Kömək" with a purple bulb in a 44 px lavender circle, step strip of 22×6 dashes that turn purple (helpDash at :1756-1757), label "İLK SÖZ" (13 px extrabold inkSoft, letter-spacing .8) over a dashed purple word box (helpWord, 20 px extrabold), and a next-step button labelled "İlk sözü göstər" / "Nümunəni dinlə və təkrarla" (helpNext: 2 px purple border, radius 16, 52 px high). For a listening write task, helpSteps returns only 'hint', because 'first' needs !listening (designLesson.ts:426). The sheet also offers "Mətnlə davam et" and "▶ Səsi yenidən dinləmək pulsuzdur." The plan claims "eyni pillələr, yalnız yerləşmə".
- Yoxlayıcı: The inline cream card with an orange bulb, orange dots and a white button differs from the Kömək Sheet (purple bulb in a 44 px lavender circle, 22x6 purple dashes, 'İLK SÖZ' dashed helpWord box, helpNext button). helpSteps gives only 'hint' for listening write tasks (utils/designLesson.ts:426), so first word, word bank and sample are new code. The sheet also has 'Mətnlə davam et'. The inline placement is the same open L1/R1/W1 question.
- Düzəliş: Take the look from the code: purple bulb, purple dash strip, 'İLK SÖZ' label over the dashed purple word box, helpNext-style buttons with the code texts ('İlk sözü göstər', 'Nümunəni dinlə və təkrarla'). Keep 'Mətnlə davam et'. Mark first word, word bank (Q20) and sample for W1.voiceMsg as new code. Placement (sheet or inline) goes to the owner.

### 109. Kömək button active state — low — TƏSDİQ
- Kadrlar: 09, 10
- Maket: While help is open the Kömək capsule turns solid purple with white text.
- Kod: Capsule (parts.tsx:90-95) has no active or selected state; the only press feedback is opacity .75.
- Yoxlayıcı: Capsule has no active or selected state (only opacity .75 while pressed). The filled purple Kömək in 09/10 is undocumented.
- Düzəliş: Remove the filled 'on' state, or list it as a new shared Capsule state for the owner.

### 110. "Qaydaya bax" pill — high — TƏSDİQ
- Kadrlar: 08 (and the interactive wrong path)
- Maket: The wrong panel shows "Qaydaya bax" next to "Mənə başa sal".
- Kod: The pill appears only if ruleOfTask(task.id) exists (DesignLesson.tsx:1323, LessonSheets.tsx:63). Rules are built from explain cards (rules.ts:77-89), and src/data/unit1/lesson4.ts has no `type: 'explain'` card, so d4_c09 gets no "Qaydaya bax". This is the same issue that QERARLAR detail 4 already fixed in S3 frame 14.
- Yoxlayıcı: The W1_08 PNG shows 'Qaydaya bax'. onRule exists only when ruleOfTask(task.id) exists, and lesson4.ts has no explain card (no match for 'explain'). This is the same case that QERARLAR detail 4 fixed in S3_14.
- Düzəliş: Remove 'Qaydaya bax' from W1_08 and from the interactive. 'Mənə başa sal' then fills the pill row alone.
- **Correction (later on 16 Dec 2026): this finding was wrong.** lesson4.ts has no explain card, but `withExplains` adds `d4_c04t` after d4_c04 (explainCards.ts:52, :335-347), and rules.ts links it to the tasks that follow (d4_c05 … d4_c12), so `ruleOfTask` exists and DesignLesson.tsx:1325 passes onRule. 'Qaydaya bax' is back in W1_08, S3_14, L1_08 and the interactives.

### 111. Wrong-panel short line — medium — TƏSDİQ
- Kadrlar: 08
- Maket: "Halını deyəndə I-dan sonra nə lazımdır? Bir də yaz."
- Kod: graded.short comes from the task variants (DesignLesson.tsx:1321). For d4_c09 they are "Halını da de." and "Halını de və “And you?” soruş." (lesson4.ts:123-125). The task has no am/be variant, so the mockup text appears nowhere in the code.
- Yoxlayıcı: The d4_c09 variants are only 'Halını da de.' and 'Halını de və “And you?” soruş.' (lesson4.ts:122-123). The W1 interactive (W1.html:386) invents 'Halını deyəndə I-dan sonra nə lazımdır? Bir də yaz.'
- Düzəliş: Use 'Halını de və “And you?” soruş.', or mark the line as new content (a kind:'be' variant to add to d4_c09, reviewed under rule 13).

### 112. Correct panel "TƏLƏFFÜZÜ DİNLƏ" card — medium — SAHİB QƏRARI
- Kadrlar: 06, 11
- Maket: The correct panel has only the badge, the title, the `why` line and the green button. The ▶ moves onto the sent bubble.
- Kod: ResultPanel shows a mint card (#ECFDF5, #A7F3D0 border, label 13 px greenText, SayChips) whenever `listen` has English text (LessonSheets.tsx:112-115). For this listening task listen = [audio], i.e. "Hello! How are you?" (DesignLesson.tsx:1307).
- Yoxlayıcı: The W1_06 PNG has no mint card, but the code shows it with listen=[audio] ('Hello! How are you?'). W1_plan question 4 is still open.
- Düzəliş: Until the owner decides, draw the mint 'TƏLƏFFÜZÜ DİNLƏ' card with a white SayChip '▶ Hello! How are you?'.

### 113. Sent bubble meta (▶, time, ✓/✎, !) — medium — TƏSDİQ
- Kadrlar: 06, 11 (sent bubble after check); 01, 07, 08, 08b (before check / wrong)
- Maket: The ▶ is a 24 px semi-transparent white circle (rgba(255,255,255,.22)) INSIDE the green bubble, next to the time and a #C4B5FD ✓. Unchecked bubbles show ✓. Wrong bubbles have a white "!" inside.
- Kod: ChatTimeline (ChatTimeline.tsx:44-55): the bubble holds only the text. Under it is a meta row with a SoundButton size 28 (purple round, white ▶, only after the check), the time (12 px regular inkSoft) and an Icon 15 px PURPLE: 'check' after the check, 'edit' (✎) before it, because a bubble can be tapped to edit until checked. There is no "!" mark.
- Yoxlayıcı: W1.html .wsay is a 24 px white-alpha ▶ inside the bubble with a #C4B5FD ✓ and a '!' on wrong. ChatTimeline.tsx:44-55 uses a meta row under the bubble: a 28 px SoundButton only after the check, the time, and a purple 15 px check (after) or edit (before). There is no '!'.
- Düzəliş: Put a meta row under the bubble: a 28 px purple SoundButton ▶ (after the check only), the time 12 px #6B6F82, then ✎ before the check and ✓ after it, in #5B21B6. Drop the '!' and the in-bubble ▶.

### 114. Avatars — medium — SAHİB QƏRARI
- Kadrlar: all (header avatar, thread avatars, voice-bubble face; 13 Lamir, 19 İlora)
- Maket: Flat cut/ art (bun, lamir, ilora…) on #FFF1DA, with no coloured ring.
- Kod: Avatar (TaskScreens.tsx:29-48): G/B/F use the 3D portraits girl/boy/friend.webp with a 2 px ring in portraitRing (G #5B21B6, B #F27A12, F #14B8A6). Anyone else, including the unnamed neighbour, is a lavender circle with a #B9A9E8 person silhouette.
- Yoxlayıcı: The code Avatar uses the 3D portraits with coloured rings for G/B/F and the neutral silhouette for others. The mockup uses flat cut art on #FFF1DA with no ring. W1_plan question 1 (art) is open, and new art needs the owner (AGENTS 16).
- Düzəliş: At minimum, give Lamir and İlora the 2 px code rings (B #F27A12, G #5B21B6). Show the neighbour as the neutral silhouette unless the owner approves the bun art.

### 115. Send before listening — medium — TƏSDİQ
- Kadrlar: 20 (interactive)
- Maket: ↑ turns active as soon as there is text, and the message can be sent without ever playing the voice message.
- Kod: For a listening task, Yoxla is disabled while needsAudio = listeningTask && !heard && !textShown && !technical, and the line "Əvvəlcə səsi dinlə." is shown (DesignLesson.tsx:1335, 1343-1344). Field onSubmit has the same guard (:1216).
- Yoxlayıcı: Code blocks the check before listening (needsAudio, DesignLesson.tsx:1336/1345-1346; the onSubmit guard at :1216). The chat onSend path at :1217 lacks this guard and passes no sendDisabled. The coded W1 must add it, so the mockup must not show sending before listening.
- Düzəliş: Keep ↑ disabled (#E5E4F0 with a #9A94B3 icon) until the message has been played, and show 'Əvvəlcə səsi dinlə.' (ds.small, centred) when there is text. In the coding plan, pass sendDisabled={needsAudio} to Field.

### 116. Speed pill tap behaviour — low — TƏSDİQ
- Kadrlar: 20 (interactive)
- Maket: Tapping the pill only changes the label and the length.
- Kod: onRate sets the new rate AND immediately replays at that speed: speak(audio, 0.85, listeningTask) (DesignLesson.tsx:1134).
- Yoxlayıcı: onRate in AudioPanel/CallPanel sets the rate and calls speak() again (DesignLesson.tsx:1134/1137). The interactive only relabels.
- Düzəliş: In the interactive, a pill tap also restarts the playback animation at the new speed.

### 117. "Qaydaya bax" / "Mənə başa sal" pills — low — TƏSDİQ
- Kadrlar: 08
- Maket: .cps min-height 44, 16 px icon. The neutral pill has #6B6F82 text and icon.
- Kod: Capsule small (parts.tsx:93-94, 348): minHeight 38, 17 px icon. Only tone 'ghost' gets inkSoft, so the neutral "Qaydaya bax" draws a PURPLE icon and purple 14 px text on #F8F7FC (capsuleNeutral at :345).
- Yoxlayıcı: W1.html .cps min-height 44 and .cps.neutral colour #6B6F82. Capsule small is 38 px with a 17 px icon, and the neutral tone keeps purple text and icon (only ghost uses inkSoft).
- Düzəliş: Pills at 38 px high with 17 px icons. In the neutral pill, text and icon are #5B21B6 on #F8F7FC with a #E6E3F0 border. Check the shared .cps/.cap.neutral on the other mockups.

### 118. NÜMUNƏ chip (SayChip lavender) — low — TƏSDİQ
- Kadrlar: 08b
- Maket: The chip text is #0F172A and the ▶ is 16 px.
- Kod: SayChip tone 'lavender' (LessonSheets.tsx:24-30, chipLav at :251): text in d.purple, 17 px extrabold, SoundIcon 14 px.
- Yoxlayıcı: W1.html .sc text is #0F172A and .sc.lav changes only the background. SayChip lavender sets the text to d.purple, with a 14 px SoundIcon.
- Düzəliş: In the lavender chip, use #5B21B6 text and a 14 px ▶.

### 119. TypingDots — low — TƏSDİQ
- Kadrlar: 05, 20 (typing bubble)
- Maket: 8 px dots in #C4B5FD.
- Kod: TypingDots (TaskScreens.tsx:244-259) uses s.dot (TaskScreens.tsx:1152): 7 px, d.inkSoft #6B6F82, inside inBubble padding 14.
- Yoxlayıcı: W1.html:122 .wty b is 8 px #C4B5FD. TypingDots uses s.dot, 7 px d.inkSoft (TaskScreens.tsx:1152), inside inBubble with paddingVertical 14.
- Düzəliş: Use 7 px dots in #6B6F82.
