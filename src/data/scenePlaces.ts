// “Səhnəyə qoy” (9 Dec 2026, approved mockup): the places of the code-drawn room and the items that can be put there.
// Coordinates are in the scene's 300×194 viewBox (the same room as DrawnScene's RoomArt).
// name = the place for screen readers (never shown); az = “… is here” for the result line.
// ring = the ellipse drawn around the place (cx, cy, rx, ry); at = where a put item stands (its bottom centre).
// The three table/chair rings under the chair and on/under the table are the Dərs 3 rings (lesson3.ts); “on the chair”
// is new: it floats a little above the seat so that every two rings stay ≥52 px apart on a 360 px phone.
export const ROOM_PLACES: Record<string, { ring: [number, number, number, number]; at: [number, number]; name: string; az: string }> = {
  'on the table': { name: 'masanın üstü', ring: [84, 76, 44, 14], at: [84, 88], az: 'masanın üstündədir' },
  'under the table': { name: 'masanın altı', ring: [84, 134, 40, 24], at: [84, 163], az: 'masanın altındadır' },
  'on the chair': { name: 'stulun üstü', ring: [220, 84, 34, 10], at: [220, 106], az: 'stulun üstündədir' },
  'under the chair': { name: 'stulun altı', ring: [220, 142, 30, 22], at: [220, 163], az: 'stulun altındadır' },
};
/** Items with a drawing. The id is the drag task's person id. */
export const SCENE_ITEMS = ['phone', 'key', 'keys', 'glasses'] as const;
export type SceneItem = typeof SCENE_ITEMS[number];
