// Light lesson design (user's new style, 23 noyabr 2026): neutral light background (#F8F8FA), pure white cards and fields
// with thin cool-grey borders, brand purple (#5B21B6) only for focus and main actions, soft shadows.
export const d = {
  bg: '#F6F7FB',                 // cool off-white canvas (25 Nov 2026 design system)
  surface: '#FFFFFF',
  surfaceStrong: '#FFFFFF',
  border: '#E2E4EC',
  track: '#E5E7EB',
  borderStrong: '#CBCFDC',
  ink: '#1C1A2E',               // near-black navy, as in the approved mockup
  inkSoft: '#6B6F82',           // cool grey for subtitles and ghost buttons (≥5:1 on white)
  lavender: '#8E63E8',          // decorative only (waveform, borders)
  lavenderText: '#6B45C8',      // readable text on the light background (≥5:1)
  purple: '#5B21B6',
  action: '#EA580C',             // warm orange (25 Nov 2026): progress bar + forward buttons, everywhere
  actionLight: '#F97316',        // top of the orange gradient
  actionHot: '#FF8A1F',          // progress bar during a streak of 3+ correct answers             // mascot orange, darker so white text reads (≥3:1): progress, main Play, active main button
  purpleSoft: '#EDE9FE',
  purpleTint: '#F5F3FF',         // selected option background
  violet: '#6D28D9',
  violetLight: '#7C3AED',
  lavenderMist: '#C4B5FD',
  slate: '#475569',              // task subtitle (≥7:1 on the canvas)
  title: '#0F172A',
  purpleDisabled: '#E5E4F0',
  purpleDisabledText: '#9A94B3',
  orange: '#F27A12',
  orangeSoft: '#FFE3C7',
  soundTint: '#FFF1E6',           // reading: background of a sound Azerbaijani has no letter for (th, dh, w, ng), 18 Dec 2026
  green: '#169A3A',
  greenSoft: '#DDF4E3',
  red: '#DC2626',
  redSoft: '#F8DCE3',
  yellow: '#F4C430',
  // Text versions of the accent colors (WCAG AA ≥4.5:1 on the light backgrounds) — 14 Nov 2026 audit.
  orangeText: '#A84A08',
  greenText: '#0F6E2A',
  redText: '#B42318',
  shadow: '#5B4B9A',
};

/** The neutral practice state (owner, 16 Dec 2026): one colour set for every V2 practice panel (R1, W1 and later screens).
 *  Very light lavender, a thin neutral border, dark readable text, the purple ▶ — never the red of a wrong answer. */
export const practice = { bg: d.purpleTint, border: d.border, soft: d.slate, label: d.inkSoft } as const;
/** Scene pieces drawn over the V2 pictures (approved mockup v3/L1.html: .lsc, .glow): the warm wall behind the picture
 *  and the soft light behind the one who speaks. The table and the plate are the owner's drawings (N1, N3, 18 Dec 2026). */
export const scene = {
  wall: '#F3E9DC',
  light: '#FFF4CD',
  /** L1 mockup (.per.right): the right person's fill. */
  rightFill: 'rgba(255,237,213,0.45)',
  /** Visual audit B (owner, 17 Dec 2026): the soft shade the table casts on the people behind it, and the contact
   *  shadow under an item standing on it (warm browns of the wood, never black). */
  tableShade: '#4A2E14', contact: '#5A3A1E',
  /** S2 effects drawn over the illustrations (owner 18 Dec 2026: code only moves and pours): the milk stream, measured
   *  from the milk in milk_jug.webp; the sugar going in, measured from a cube's top in sugar_bowl.webp. */
  milk: '#FCF3E7', sugar: '#FEF8F1',
  /** The learner's plate once its item is given: the same saucer, faded (not a dashed hole). */
  plateGone: 0.7,
  /** A person Kömək turned off (owner, 17 Dec 2026): the picture's own shape in the wall colour laid over it at this
   *  strength — faded colours, not see-through. */
  offOpacity: 0.62,
  /** R1 doorway (N5 doorway_night): the light level the code keeps — a guest who arrives stands in the dim doorway of
   *  the night (the picture under this shade), one who leaves in the lit hall (the picture as drawn). */
  doorShade: '#1E1B3A', doorInDim: 0.28,
} as const;

/** V2 S3 “Mini dialoq” scene (approved mockup v3/S3.html: .rc, .ntag/.mnote, .sp.p.now): the near-white role card and
 *  notes over the place picture, and the ring of the bubble that is speaking now. The see-through column behind them is
 *  gone (owner, 18 Dec 2026). */
export const talk = {
  card: 'rgba(255,255,255,0.95)',
  ring: d.lavenderMist,
} as const;
/** The dark see-through label over a picture (S1 video call “Video zəng”). */
export const overlay = { label: 'rgba(15,23,42,0.55)' } as const;
export const shadow = { shadowColor: d.shadow, shadowOpacity: 0.08, shadowRadius: 10, shadowOffset: { width: 0, height: 3 }, elevation: 2 } as const;
export const radius = { card: 22, field: 16, pill: 999 };
/** The lesson screen's side margin (DesignLesson s.content / s.footer); a full-width picture card (L1.ferq train) steps out
 *  by it to reach the screen's edges. */
export const layout = { side: 20 } as const;

/**
 * Nunito, loaded once in src/app/_layout.tsx. Each weight is its own file, so styles use the family
 * (not fontWeight) — Android cannot pick weights from one custom family.
 */
export const font = {
  regular: { fontFamily: 'Nunito-Regular' },
  semibold: { fontFamily: 'Nunito-SemiBold' },
  bold: { fontFamily: 'Nunito-Bold' },
  extrabold: { fontFamily: 'Nunito-ExtraBold' },
} as const;
