// Recorded lesson audio (5 Dec 2026, docs/SESLENDIRME.md): a line that has a file in assets/audio is played from it
// in its character's voice; Bölmə 5+ lines come from the downloaded copy (src/utils/remoteAudio.ts, AGENTS rule 16);
// any other line (the learner's own answer, a line not recorded or not downloaded yet) stays on expo-speech.
import { createAudioPlayer, type AudioPlayer, type AudioSource, type AudioStatus } from 'expo-audio';
import type { VoiceRole } from '../config/voices';
import { AUDIO_FILES } from '../data/audioFiles';
import { remoteAudioFor } from './remoteAudio';
import { audioKey } from './voiceRole';

/** The recording of a line: its speaker's voice, else the narrator's, else any voice that recorded the same text.
 *  The speaker's own voice wins wherever it is: inside the app, then downloaded (Bölmə 5+). Only then the narrator
 *  inside the app, then any downloaded voice, then any voice inside the app. (Before 15 Dec 2026 the narrator inside
 *  the app came before the speaker's downloaded file, so e.g. Tessa's “Thanks!” in Bölmə 5 played the narrator.) */
export function audioFor(text: string, role: VoiceRole = 'narrator'): AudioSource | undefined {
  const voices = AUDIO_FILES[audioKey(text)];
  if (voices?.[role] !== undefined) return voices[role];
  const remoteOwn = remoteAudioFor(text, role, true);
  if (remoteOwn) return remoteOwn;
  if (voices?.narrator !== undefined) return voices.narrator;
  return remoteAudioFor(text, role) ?? (voices ? Object.values(voices)[0] : undefined);
}

// One player for the whole app: a new line replaces the old one, so two lines never sound together.
let player: AudioPlayer | null = null;
let turn = 0;
let now: { turn: number; rate: number; rateSet: boolean; onDone: () => void } | null = null;

function onStatus(status: AudioStatus) {
  const p = now;
  if (!p || !player) return;
  // A rate set before the file loaded may be lost, so it is set again once the file is ready.
  if (status.isLoaded && !p.rateSet) { p.rateSet = true; try { player.setPlaybackRate(p.rate, 'high'); } catch { /* keeps 1x */ } }
  if (status.didJustFinish && p.turn === turn) { now = null; p.onDone(); }
}

/** Plays a recording. `rate` is the speech rate of speak() (0.85 = normal), so the speed pill and “Yavaş” keep working.
 *  Returns false if the file could not be started (the caller then uses expo-speech). */
export function playAudioFile(source: AudioSource, rate: number, onDone: () => void): boolean {
  try {
    const speed = Math.min(2, Math.max(0.5, rate / 0.85));
    turn += 1;
    now = { turn, rate: speed, rateSet: false, onDone };
    if (!player) {
      player = createAudioPlayer(source);
      player.addListener('playbackStatusUpdate', onStatus);
    } else {
      player.pause();
      player.replace(source);
    }
    player.shouldCorrectPitch = true;
    player.setPlaybackRate(speed, 'high');
    player.play();
    return true;
  } catch {
    now = null;
    return false;
  }
}

/** Stops the recording that is playing (a new card, another sound, leaving the screen). */
export function stopAudioFile() {
  turn += 1;
  now = null;
  try { player?.pause(); } catch { /* nothing playing */ }
}
