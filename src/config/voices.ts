// Single source of truth for the voices of the app (4 Dec 2026, user): every lesson sentence and every BilTalk Audio-Serial
// episode (6 Dec 2026, replaces Radio BilTalk) takes its voice from here, and a voice is changed only here — the same way names live in characters.ts.
// Voices are generated once as audio files with Qwen3-TTS (open source, Apache 2.0) in Google Colab, not read by the phone.
// Each role has a "voice passport": one reference clip the user chose by ear (assets/voices/<role>.wav) plus the exact
// text spoken in it. All lines of a role are made with Voice Clone from that clip, so the voice never changes between
// lessons and episodes. The clips are only for generation: the app does not play them (they are not required in code).
// All seven roles have a clip (4 Dec 2026).

export type VoiceRole = 'mascot' | 'girl' | 'boy' | 'friend' | 'narrator' | 'strangerF' | 'strangerM' | 'strangerM2';

export interface VoiceConfig {
  /** Reference clip, path from the project root. Empty = not chosen yet. */
  clip: string;
  /** Exact text spoken in the clip (Voice Clone needs it). */
  clipText: string;
  /** Voice Design description the clip was made from (or will be made from). */
  description: string;
  /** What the voice should sound like (Azerbaijani, for people). */
  wish: string;
  /** Google voice chosen by ear (6 Dec 2026, user). The same name exists in Chirp 3 HD (`en-US-Chirp3-HD-<name>`, Cloud
   *  Text-to-Speech) and in Gemini TTS, so a character keeps one voice in lessons, the Audio-Serial and the AI call.
   *  Empty = not chosen yet. Used by scripts/tts-generate.py; `clip` above is the older Qwen3 voice. */
  cloudVoice: string;
}

/** Added to every description: without it the lines come out choppy (4 Dec 2026). */
export const VOICE_STYLE = ' Speaks naturally and fluently, relaxed conversational pace.';

export const VOICES: Record<VoiceRole, VoiceConfig> = {
  // Bili (mascot): teacher in lessons, a regular character in the Audio-Serial (no host since 6 Dec 2026).
  // Gender-neutral young adult, warm, always very clear. The description below is the one the clip was made from.
  mascot: {
    clip: 'assets/voices/mascot.wav',
    clipText: "Hello! I'm fine, thanks. And you?",
    description:
      'A young adult voice, about 25 years old, gender-neutral, warm and friendly. Calm, confident radio host. Very clear. Not a child.',
    wish: 'cinsi bilinməyən, gənc böyük, isti, çox aydın; uşaq səsi deyil',
    cloudVoice: 'Achird',
  },
  // İlora (girl). New voice 5 Dec 2026 (user: the old one sounded like a child): G4b — Voice Design, seed 22, CPU; pitch ~230 Hz.
  girl: {
    clip: 'assets/voices/girl.wav',
    clipText: "Hi! Nice to meet you. How are you? I am fine, thank you.",
    description:
      "An adult woman in her late twenties, about 28 years old. Friendly, warm, medium-pitched voice, like a young office worker. Clear American English. An adult voice, NOT a child, NOT a teenager, NOT cartoon-like. Normal speaking pitch for an adult. Speaks naturally and fluently, at a calm, clear pace. Studio-quality microphone, no noise.",
    wish: 'cavan qadın (~28), mehriban, normal böyük insan səsi; uşaq səsi deyil',
    cloudVoice: 'Laomedeia',
  },
  // Lamir (boy). New voice 5 Dec 2026: B4a — Voice Design, seed 11, CPU; pitch ~150 Hz.
  boy: {
    clip: 'assets/voices/boy.wav',
    clipText: "Hello! How are you? I am fine, thanks. This is my friend.",
    description:
      "An adult man in his late twenties, about 28 years old. Friendly, relaxed, medium-pitched voice. Clear American English. An adult voice, NOT a child, NOT a teenager, NOT cartoon-like. Normal speaking pitch for an adult. Speaks naturally and fluently, at a calm, clear pace. Studio-quality microphone, no noise.",
    wish: 'cavan kişi (~28), rahat, mehriban; uşaq səsi deyil',
    cloudVoice: 'Iapetus',
  },
  // Tessa (friend from the USA). New voice 5 Dec 2026: T6c — Voice Design, seed 33, CPU; pitch ~265 Hz.
  friend: {
    clip: 'assets/voices/friend.wav',
    clipText: "Hi! I am from the USA. Nice to see you again. See you later!",
    description:
      "An adult American woman, about 28 years old. Clear, friendly and confident, medium-low pitch. Natural American accent. An adult voice, NOT a child, NOT a teenager, NOT cartoon-like. Normal speaking pitch for an adult. Speaks naturally and fluently, at a calm, clear pace. Studio-quality microphone, no noise.",
    wish: 'cavan amerikalı qadın (~28), aydın, mehriban',
    cloudVoice: 'Kore',
  },
  // Lesson sentences and single words that nobody in the story says.
  // Chosen by ear (4 Dec 2026): N1a — adult woman (Voice Design, seed 11).
  narrator: {
    clip: 'assets/voices/narrator.wav',
    clipText: 'Good morning. This is my friend. Coffee, please. Thank you, see you later.',
    description: 'An adult woman, about 30 years old. Calm, clear and neutral. Clear American English.' + VOICE_STYLE,
    wish: 'sakit, aydın, neytral',
    cloudVoice: 'Despina',
  },
  // One-time speakers (a seller, a cook, a new acquaintance …).
  // Chosen by ear (4 Dec 2026): F1a (Voice Design, seed 11).
  strangerF: {
    clip: 'assets/voices/strangerF.wav',
    clipText: 'Hello, what would you like? A small coffee? That is three dollars, please.',
    description: 'An adult woman, about 40 years old. Polite and natural. Clear American English.' + VOICE_STYLE,
    wish: 'birdəfəlik qadın',
    cloudVoice: 'Gacrux',
  },
  // Chosen by ear (4 Dec 2026): M1a (Voice Design, seed 11).
  strangerM: {
    clip: 'assets/voices/strangerM.wav',
    clipText: 'Hi, I am your new neighbor. Nice to meet you. Where are you from?',
    description: 'An adult man, about 40 years old. Polite and natural. Clear American English.' + VOICE_STYLE,
    wish: 'birdəfəlik kişi',
    cloudVoice: 'Alnilam',
  },
  // A third one-time person (owner, 18 Dec 2026, Bölmə 2 finding 2-9): “Kim nə dedi?” / “Cavab cütü” cards where three
  // different strangers speak — with only strangerF and strangerM the third sounded like the first. Only for such a
  // third person, written in the data (`voice: 'strangerM2'`); never picked by the man/woman word rule. Chirp 3 HD only
  // (no Qwen clip): a deeper man's voice that no other role uses — to be checked by ear after recording.
  strangerM2: {
    clip: '',
    clipText: '',
    description: 'An adult man, about 50 years old, deeper and calmer than strangerM. Polite and natural. Clear American English.' + VOICE_STYLE,
    wish: 'birdəfəlik üçüncü adam (kişi, daha dərin səs)',
    cloudVoice: 'Charon',
  },
};
