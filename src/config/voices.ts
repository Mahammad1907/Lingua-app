// Single source of truth for the voices of the app (4 Dec 2026, user): every lesson sentence and every Radio BilTalk
// episode takes its voice from here, and a voice is changed only here — the same way names live in characters.ts.
// Voices are generated once as audio files (Azure Speech, en-US neural voices), not read by the phone.
// While `voice` is empty the voice is not chosen yet; `candidates` are the ones to listen to (names to be confirmed
// against Azure's voice list when the key is set up).

export type VoiceRole = 'mascot' | 'girl' | 'boy' | 'friend' | 'narrator' | 'strangerF' | 'strangerM';

export interface VoiceConfig {
  /** Azure voice name, e.g. 'en-US-JennyNeural'. Empty = not chosen yet. */
  voice: string;
  /** Pitch change, e.g. '+6%'. '0%' = the voice as it is. */
  pitch: string;
  /** Speaking rate at 1x, e.g. '0%' (normal) or '-5%'. The speed button (0.75x, 0.5x) changes playback, not this. */
  rate: string;
  /** Voices to compare before choosing. */
  candidates: string[];
  /** What the voice should sound like. */
  wish: string;
}

export const VOICES: Record<VoiceRole, VoiceConfig> = {
  // The mascot hosts Radio BilTalk and speaks the most: gender-neutral, young and warm, always very clear.
  // Pitch only a little higher (5–8%): more than that blurs the pronunciation.
  mascot: { voice: '', pitch: '+6%', rate: '0%', candidates: ['en-US-AnaNeural', 'en-US-AvaNeural', 'en-US-EmmaNeural'], wish: 'cinsi bilinməyən, gənc, isti, çox aydın' },
  // Leyla (temporary name): young girl, friendly.
  girl: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-JennyNeural', 'en-US-AriaNeural', 'en-US-SaraNeural'], wish: 'gənc qız, mehriban' },
  // Kənan (temporary name): young boy, energetic.
  boy: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-BrandonNeural', 'en-US-AndrewNeural', 'en-US-JacobNeural'], wish: 'gənc oğlan, enerjili' },
  // Emily (temporary name): the friend from the USA, an adult woman with a natural American accent.
  friend: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-MichelleNeural', 'en-US-NancyNeural', 'en-US-AvaNeural'], wish: 'böyük qadın, təbii Amerika tələffüzü' },
  // Lesson sentences and single words that nobody in the story says.
  narrator: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-JennyNeural', 'en-US-GuyNeural', 'en-US-EmmaNeural'], wish: 'sakit, aydın, neytral' },
  // One-time speakers (a seller, a cook, a new acquaintance …).
  strangerF: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-AmberNeural', 'en-US-CoraNeural', 'en-US-MonicaNeural'], wish: 'birdəfəlik qadın' },
  strangerM: { voice: '', pitch: '0%', rate: '0%', candidates: ['en-US-DavisNeural', 'en-US-TonyNeural', 'en-US-ChristopherNeural'], wish: 'birdəfəlik kişi' },
};
