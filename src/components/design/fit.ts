// Fixed lesson screens (user, 23 Nov 2026): when a card does not fit between the header and the footer, the
// pictures shrink first (this factor, 1 → ART_MIN); then compact rows; the page scrolls only as the last resort (no card scale since 29 Nov 2026). Same on iPhone and Android.
import { createContext, useContext, useId } from 'react';
import type { LayoutChangeEvent } from 'react-native';

export const ART_MIN = 0.4;
/** Pictures shrink only to this size before the compact rows are tried; below it only if compact rows were not enough
 *  (2 Dec 2026, screen check: forms and choices kept 40% pictures although compact rows would have fitted them). */
export const ART_MID = 0.6;
/** Interactive V2 scenes (SCENE_SCREENS) may grow past 1 into free height, up to this (owner, 17 Dec 2026: first trial
 *  limit 1.15–1.20). Pictures never stretch (contain) — they grow only as far as their column allows. */
export const ART_GROW_MAX = 1.2;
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
