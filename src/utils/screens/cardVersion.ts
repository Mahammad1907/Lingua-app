// Which version of a card is on screen: its main one or its second one (`review`). Screens that pick a picture or a
// place by version (S1 `SPEAK_PLACE` / `SPEAK_STRANGER` keys `id@review`) must ask this, never the end-of-lesson
// retry pass alone (17 Dec 2026: the office version of u6d4_c08 showed the café).
//   - a Bacarıq yoxlaması names the version it took for each task (skillCheck.items) — that decides;
//   - in the lesson, a swapped card (`swapped`, a repeated lesson) shows its second version;
//   - in the end-of-lesson retry pass it is the other way round: a swapped card comes back as its main version, any
//     other card as its second one (DesignLesson `retry`);
//   - a card without a second version is always its main one.
export function isSecondVersion(o: { hasReview: boolean; checkVersion?: 'main' | 'review'; reviewing: boolean; swapped: boolean }): boolean {
  if (!o.hasReview) return false;
  if (o.checkVersion) return o.checkVersion === 'review';
  return o.reviewing ? !o.swapped : o.swapped;
}
