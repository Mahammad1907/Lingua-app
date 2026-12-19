// V2 S2 “Soruş və hazırla”: where things stand in the scene (S2Act.tsx S2Stage), as one pure function so the rules can be
// checked without a phone (scripts/check-screen-askact.cjs “S2 layout”). Owner, 18 Dec 2026 (S2 visual fixes):
//  - the voice bubble (name, words, ▶, speed) has its own column on the left and never covers the partner's face, hair
//    or hands (the partner's column starts right of the bubble's tail, with the light zoom's growth counted);
//  - natural camera distance: the partner is drawn at the table poses' own scale (the pose's top square is the talking
//    portrait at the same pixel scale, tableArt.ts / talkingFaces.ts), never as a close-up;
//  - things on the table are sized by the partner's hands (the L1 rule, L1Boards ITEM_W: px per cm measured in the
//    table poses) and stand ON the table: their baseline is below the table's edge, inside the wood.
//
// Without a table pose (Tessa until the owner's picture, askArt ASK_POSE.F) her talking portrait stands in at the same
// scale behind the same table; it ends at the upper chest, so that cut goes under the table's edge (no flat-cut body is
// ever seen) — she sits lower than a pose would, her hands are not seen: the owner's table pose (N2) is still needed.

/** The figure's top, at least (pt); the head room grows with the scene. */
export const FIG_TOP = 6, HEAD_ROOM = 0.04;
/** The table's depth for a table pose, as a share of the scene's height (at least TABLE_MIN pt). */
export const TABLE_SHARE = 0.27, TABLE_MIN = 30;
/** The bubble's column: its width (a share of the scene, between the two limits), the scene's inner margin, the tail. */
export const BUBBLE_SHARE = 0.36, BUBBLE_MIN = 116, BUBBLE_MAX = 140, EDGE = 8, TAIL = 8;
/** The light zoom on the partner while they speak (S2_plan §2); the figure's column keeps room for it. */
export const ZOOM = 1.06;
/** How much of the talking portrait's bottom goes under the raised table edge (its last rows are the cut). */
export const PORTRAIT_UNDER = 0.06;
/** Where the zoom is centred in the figure (its face), as a share of the figure's height: pose / portrait. */
export const FACE_AT = { pose: 0.33, portrait: 0.55 } as const;
/** Things on the table, as a share of the partner picture's width (L1Boards ITEM_W: 21 px/cm in the 1024 px table poses,
 *  divided by how much of its own picture the thing fills): a coffee saucer 14 cm (fills 0.943 of coffee_black) → 0.305;
 *  the tea cup as L1 → 0.31; a small milk jug 11 cm with its handle (fills 0.893) → 0.253; a sugar bowl 11 cm (0.983) → 0.229. */
export const THING_W = { coffee: 0.305, tea: 0.31, milk: 0.253, sugar: 0.229 } as const;
/** The things wait at the table's front (nearer the eye: NEAR times their size at the edge) and the given cup slides to
 *  the partner's edge. Baselines as a share of the table's depth below its edge. */
export const NEAR = 1.15, FRONT = 0.55, GIVEN = 0.12;

export interface AskStage {
  /** The table's edge (y) and depth (pt, TableFront's `top`). */
  edge: number; band: number;
  /** The partner's picture: its box (a pose is figW × figH; the portrait stand-in is square) and its zoom centre. */
  fig: { left: number; top: number; w: number; h: number; originY: number };
  /** The bubble's column (its height follows its content; the tail points at the partner from its right side). */
  bubble: { left: number; top: number; width: number };
  /** The things: their centre x, front baseline (y), the given cup's baseline and the size scale at the edge. */
  things: { cx: number; base: number; given: number; unit: number };
}

/** `ratio`: the table pose's width ÷ height (TABLE_RATIO); `pose`: the partner has a table pose (else the portrait). */
export function askStage(w: number, h: number, ratio: number, pose: boolean): AskStage {
  const band0 = Math.max(TABLE_MIN, Math.round(h * TABLE_SHARE));
  const edge0 = h - band0;
  const width = Math.max(BUBBLE_MIN, Math.min(BUBBLE_MAX, Math.round(w * BUBBLE_SHARE)));
  const colL = EDGE + width + TAIL + 4;
  const room = Math.max(0, w - colL - EDGE);
  const headRoom = Math.max(FIG_TOP, Math.round(h * HEAD_ROOM));
  // The pose from the head room down to the edge (its bottom rows are the fingertips on the edge), narrowed so that it,
  // zoomed, still stays in its column (the camera steps back: more head room, never a wider figure).
  const ph = Math.max(1, Math.min(edge0 + 1 - headRoom, Math.floor(room / (ratio * ZOOM))));
  const pw = Math.round(ph * ratio);
  const top = edge0 + 1 - ph;
  const cx = colL + room / 2;
  // The portrait (pw × pw) sits behind the same table as a pose would (the same depth, so the camera does not change with
  // the partner): its cut just under the edge; only when the scene is too short for that, the edge rises over the cut.
  const portraitTop = Math.max(headRoom, Math.round(edge0 - pw * (1 - PORTRAIT_UNDER)));
  const figTop = pose ? top : portraitTop;
  const edge = pose ? edge0 : Math.round(portraitTop + pw * (1 - PORTRAIT_UNDER));
  const figH = pose ? ph : pw;
  const band = h - edge;
  return {
    edge, band,
    fig: { left: Math.round(cx - pw / 2), top: figTop, w: pw, h: figH, originY: figH * (pose ? FACE_AT.pose : FACE_AT.portrait) },
    bubble: { left: EDGE, top: Math.max(EDGE, figTop), width },
    things: { cx, base: Math.round(edge + band * FRONT), given: Math.round(edge + band * GIVEN), unit: pw },
  };
}

// Faza 2 paket E (S2.sec / S2.qeyd, screens/S2Ask.tsx): the partner STANDS in a place, seen from the chest up (no table):
// the bubble's column on one side, the partner's on the other, the zoom's growth inside it. Checked at every scene size
// by check-screen-askact (“S2.sec / S2.qeyd layout”).
/** The share of the table pose seen (from the top of the hair down to the chest): the belt (~0.85) and the hands (~0.9)
 *  stay below the frame — never a hand resting on nothing (measured on table_bun / table_glasses / table_cafeman). */
export const SEEN = 0.8;
/** `ratio`: the table pose's width ÷ height (TABLE_RATIO); `right`: the partner stands on the right (S2.sec), else left. */
export function partnerStage(w: number, h: number, ratio: number, right: boolean) {
  const width = Math.max(BUBBLE_MIN, Math.min(BUBBLE_MAX, Math.round(w * BUBBLE_SHARE)));
  const room = Math.max(1, w - EDGE * 2 - width - TAIL - 4);
  const headRoom = Math.max(FIG_TOP, Math.round(h * HEAD_ROOM));
  // As tall as the frame allows (SEEN of it in view), as narrow as the column needs with the zoom.
  const ph = Math.max(1, Math.min(Math.round((h - headRoom) / SEEN), Math.floor(room / (ratio * ZOOM))));
  const pw = Math.round(ph * ratio);
  // The cut stays at SEEN: a narrower figure stands lower (more head room), never shows its hands.
  const top = Math.round(h - ph * SEEN);
  const colL = right ? w - EDGE - room : EDGE;
  const cx = colL + room / 2;
  const bubbleLeft = right ? EDGE : w - EDGE - width;
  return { fig: { left: Math.round(cx - pw / 2), top, w: pw, h: ph, cx }, bubble: { left: bubbleLeft, top: Math.max(EDGE, Math.round(top + ph * 0.06)), width }, right };
}
