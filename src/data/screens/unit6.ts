// V2 screens, Bölmə 6 (owner's S1 task, 17 Dec 2026): u6d4_c08 on the S1 “Danış” screen. The lesson file stays as it
// is (owner, 15 Dec 2026); src/data/screens/index.ts swaps this in by id while the unit's switch is on.
import { lesson4 } from '../unit6/lesson4';
import type { VoiceTask } from '../designLessonTypes';
import type { ScreenOverride } from './index';

/** A V2 speaking screen over an old voice card whose content stays word for word the same: only the screen and the
 *  channel are new (the card is already a Situasiya task: its parts, samples and reactions come with it). */
function speakOver(id: string, channel: VoiceTask['channel'], reviewChannel: VoiceTask['channel']): ScreenOverride {
  const old = lesson4.cards.find(c => c.id === id) as VoiceTask & { review: Omit<VoiceTask, 'id' | 'number' | 'type'> };
  const { id: _id, number: _n, hintAssists: _h, review, ...rest } = old;
  return { ...rest, screen: 'S1.cavab', channel, review: { ...review, screen: 'S1.cavab', channel: reviewChannel } };
}

export const unit6Screens: Record<string, ScreenOverride> = {
  // The café worker (bun, strangerF) at the counter offers “Cheese?”; the review: a colleague at the office, face to face.
  u6d4_c08: speakOver('u6d4_c08', 'face', 'face'),
};
