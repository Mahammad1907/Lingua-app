// Single source of truth for the voices of the app (4 Dec 2026, user): every lesson sentence and every Radio BilTalk
// episode takes its voice from here, and a voice is changed only here — the same way names live in characters.ts.
// Voices are generated once as audio files with Qwen3-TTS (open source, Apache 2.0) in Google Colab, not read by the phone.
// Each role has a "voice passport": one reference clip the user chose by ear (assets/voices/<role>.wav) plus the exact
// text spoken in it. All lines of a role are made with Voice Clone from that clip, so the voice never changes between
// lessons and episodes. The clips are only for generation: the app does not play them (they are not required in code).
// All seven roles have a clip (4 Dec 2026).

export type VoiceRole = 'mascot' | 'girl' | 'boy' | 'friend' | 'narrator' | 'strangerF' | 'strangerM';

export interface VoiceConfig {
  /** Reference clip, path from the project root. Empty = not chosen yet. */
  clip: string;
  /** Exact text spoken in the clip (Voice Clone needs it). */
  clipText: string;
  /** Voice Design description the clip was made from (or will be made from). */
  description: string;
  /** What the voice should sound like (Azerbaijani, for people). */
  wish: string;
}

/** Added to every description: without it the lines come out choppy (4 Dec 2026). */
export const VOICE_STYLE = ' Speaks naturally and fluently, relaxed conversational pace.';

export const VOICES: Record<VoiceRole, VoiceConfig> = {
  // The mascot hosts Radio BilTalk and speaks the most: gender-neutral young adult, warm, always very clear.
  mascot: {
    clip: 'assets/voices/mascot.wav',
    clipText: "Hello! I'm fine, thanks. And you?",
    description:
      'A young adult voice, about 25 years old, gender-neutral, warm and friendly. Calm, confident radio host. Very clear. Not a child.',
    wish: 'cinsi bilinməyən, gənc böyük, isti, çox aydın; uşaq səsi deyil',
  },
  // İlora (girl, 4 Dec 2026): young woman, friendly. The clip still says the old placeholder name — that does not change the voice.
  girl: {
    clip: 'assets/voices/girl.wav',
    clipText: 'Hi! My name is Leyla. Nice to meet you! How are you?',
    description:
      'A young woman, about 20 years old. Friendly, bright and cheerful. Clear American English. Not a child.' + VOICE_STYLE,
    wish: 'gənc qız, mehriban',
  },
  // Luka (boy): young man, energetic.
  boy: {
    clip: 'assets/voices/boy.wav',
    clipText: "Hello! I'm Kanan. How are you? I'm fine, thanks.",
    description:
      'A young man, about 20 years old. Energetic, friendly and a little funny. Clear American English.' + VOICE_STYLE,
    wish: 'gənc oğlan, enerjili',
  },
  // Tessa (friend): the friend from the USA, an adult woman with a natural American accent.
  friend: {
    clip: 'assets/voices/friend.wav',
    clipText: "Hi! I'm Emily. Nice to meet you too! How are you?",
    description: 'An adult woman, about 35 years old. Calm, kind, natural American accent. Very clear.' + VOICE_STYLE,
    wish: 'böyük qadın, təbii Amerika tələffüzü',
  },
  // Lesson sentences and single words that nobody in the story says.
  // Chosen by ear (4 Dec 2026): N1a — adult woman (Voice Design, seed 11).
  narrator: {
    clip: 'assets/voices/narrator.wav',
    clipText: 'Good morning. This is my friend. Coffee, please. Thank you, see you later.',
    description: 'An adult woman, about 30 years old. Calm, clear and neutral. Clear American English.' + VOICE_STYLE,
    wish: 'sakit, aydın, neytral',
  },
  // One-time speakers (a seller, a cook, a new acquaintance …).
  // Chosen by ear (4 Dec 2026): F1a (Voice Design, seed 11).
  strangerF: {
    clip: 'assets/voices/strangerF.wav',
    clipText: 'Hello, what would you like? A small coffee? That is three dollars, please.',
    description: 'An adult woman, about 40 years old. Polite and natural. Clear American English.' + VOICE_STYLE,
    wish: 'birdəfəlik qadın',
  },
  // Chosen by ear (4 Dec 2026): M1a (Voice Design, seed 11).
  strangerM: {
    clip: 'assets/voices/strangerM.wav',
    clipText: 'Hi, I am your new neighbor. Nice to meet you. Where are you from?',
    description: 'An adult man, about 40 years old. Polite and natural. Clear American English.' + VOICE_STYLE,
    wish: 'birdəfəlik kişi',
  },
};
