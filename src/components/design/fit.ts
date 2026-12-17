// Fixed lesson screens (user, 23 Nov 2026): when a card does not fit between the header and the footer, the
// pictures shrink first (this factor, 1 → ART_MIN); then compact rows; the page scrolls only as the last resort (no card scale since 29 Nov 2026). Same on iPhone and Android.
import { createContext, useContext, useId } from 'react';
import { PixelRatio, type LayoutChangeEvent } from 'react-native';

export const ART_MIN = 0.4;
/** Pictures shrink only to this size before the compact rows are tried; below it only if compact rows were not enough
 *  (2 Dec 2026, screen check: forms and choices kept 40% pictures although compact rows would have fitted them). */
export const ART_MID = 0.6;
/** A picture stays at least this tall (pt) until the compact rows have been tried (owner, 17 Dec 2026: a picture the task needs must not
 *  shrink too much). The same line the screen audit marks as “too small” (src/app/audit.tsx, user 2 Dec 2026). */
export const PIC_READABLE = 120;
/** Interactive V2 scenes (SCENE_SCREENS) may grow past 1 into free height, up to this (owner, 17 Dec 2026: first trial
 *  limit 1.15–1.20). Pictures never stretch (contain) — they grow only as far as their column allows. */
export const ART_GROW_MAX = 1.2;
/** How many picture pixels a person needs per screen point to stay sharp (visual audit, owner 17 Dec 2026): the phone's
 *  own pixel density, at most 3. A person grows past its art-1 size only while it keeps this; a picture is never made
 *  smaller than at art 1 because of it (Codex: good pictures are not shrunk for a number). */
export const PX_TARGET = Math.min(3, PixelRatio.get());
export const ArtFit = createContext(1);
export const useArtFit = () => useContext(ArtFit);

// Exact picture size (27 Nov 2026, user: the picture stayed small with empty space below). Every picture reports its
// laid-out height; the lesson screen works out the one picture size that fills the free space in a single step.
export const ArtReport = createContext<((key: string, fullHeight: number) => void) | null>(null);
/** onLayout for a picture whose height follows the ArtFit factor. */
export function useArtLayout() {
  const report = useContext(ArtReport); const art = useContext(ArtFit); const key = useId();
  return report ? (e: LayoutChangeEvent) => report(key, e.nativeEvent.layout.height / Math.max(art, 0.01)) : undefined;
}
