// Faza 3 (19 Dec 2026, owner): Bölmə 1 lessons d7–d8 moved onto the existing V2 modes. One file per lesson group so the
// group agents work in parallel; helpers come from ./unit1. Every id here waits in F3_D78 (src/config/screensPilot.ts)
// until the group is checked; then it leaves the list.
import type { ScreenOverride } from './index';

export const unit1D78Screens: Record<string, ScreenOverride> = {
};
