// Pictures kept OUTSIDE the app (AGENTS rule 16; owner plan ~185 KB, 18 Dec 2026): Bölmə 5–6 lessons; since 19 Dec 2026
// (owner, decision 5) also Bölmə 3–4 — but only pictures that decorate a scene: what a learner taps, drags or answers from
// stays inside the app (assets/art; check-remote-images rule 8). Size limits per unit: docs/ekran-v2/UZAQ_SEKILLER_BOLME_3_4.md. A unit's `ready`
// pictures are downloaded when a lesson of the unit opens (src/utils/remoteImages.ts) and cached; nothing is require()d,
// so the app does not grow. The file is images-remote/shared/<file>.webp (one library for every course language).
//
// One line per picture (scripts/check-remote-images.cjs reads this by line — keep the shape):
//   id: { units: [..], w, h, maxKB, ready } — `ready: true` only when the file exists in images-remote/shared AND its commit is
//   in REMOTE_IMAGES_BASE. `maxKB` is the size budget the check enforces. `ready: false` = expected, not downloaded, never
//   shown: the screen then uses its picture-less layout (no placeholder art, user rule “müvəqqəti vizual yoxdur”).
// Sources already cut from the approved sheets (not yet approved for shipping): docs/ekran-v2/vizual/cut/*.webp.
// S2 (owner 18 Dec 2026, approved): coffee_black, coffee_milk, milk_jug, sugar_bowl are made by scripts/build-ask-art.py
// from props_coffee.webp (the two cups aligned to one box); table_tessa (+ its mouth and eye layers) and sugar_cube from the
// owner's pictures in docs/ekran-v2/vizual/chatgpt/yeni/. L1 “Hazırla” (Faza 1, u6d5_c08): salad_bowl and sandwich_plate from the
// owner's pictures there (19 Dec 2026), also by scripts/build-ask-art.py; the budget is 300 KB (owner, 18 Dec 2026).
// Bölmə 3 (Faza 5, 19 Dec 2026): bg_passport_control (owner's PNG in chatgpt/yeni/) and bg_hostel_lounge (chatgpt/sehne/
// p3_hostel_night.png), 1024×1536 WebP q80 — backgrounds behind S1/S2/L1.qeyd/W1.forma scenes only, never a tap target.
export type RemoteImageInfo = { units: number[]; w: number; h: number; maxKB: number; ready: boolean };

export const REMOTE_IMAGES: Record<string, RemoteImageInfo> = {
  table_tessa: { units: [6], w: 467, h: 673, maxKB: 36, ready: true },
  table_tessa_talk: { units: [6], w: 60, h: 37, maxKB: 2, ready: true },
  table_tessa_blink: { units: [6], w: 134, h: 40, maxKB: 4, ready: true },
  table_tessa_listen: { units: [6], w: 121, h: 105, maxKB: 4, ready: true },
  table_tessa_listen_eyes: { units: [6], w: 105, h: 40, maxKB: 4, ready: true },
  sugar_cube: { units: [6], w: 96, h: 106, maxKB: 5, ready: true },
  coffee_black: { units: [6], w: 300, h: 260, maxKB: 20, ready: true },
  coffee_milk: { units: [6], w: 300, h: 260, maxKB: 20, ready: true },
  milk_jug: { units: [6], w: 300, h: 283, maxKB: 20, ready: true },
  sugar_bowl: { units: [6], w: 300, h: 302, maxKB: 20, ready: true },
  plate_cheese: { units: [6], w: 320, h: 300, maxKB: 20, ready: false },
  plate_empty: { units: [6], w: 320, h: 300, maxKB: 14, ready: false },
  bg_cafe_table: { units: [6], w: 720, h: 1080, maxKB: 50, ready: false },
  salad_bowl: { units: [6], w: 300, h: 250, maxKB: 20, ready: true },
  sandwich_plate: { units: [6], w: 300, h: 223, maxKB: 20, ready: true },
  bg_passport_control: { units: [3], w: 1024, h: 1536, maxKB: 96, ready: true },
  bg_hostel_lounge: { units: [3], w: 1024, h: 1536, maxKB: 76, ready: true },
};

/** The ready pictures of each unit (what opening a lesson of the unit downloads). */
export const REMOTE_IMAGE_UNITS: Record<number, string[]> = (() => {
  const out: Record<number, string[]> = {};
  for (const [id, info] of Object.entries(REMOTE_IMAGES)) {
    if (!info.ready) continue;
    for (const u of info.units) (out[u] ??= []).push(id);
  }
  return out;
})();
