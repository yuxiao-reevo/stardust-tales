export const VOICES = {
  warmNarrator: {
    id: 'pNInz6obpgDQGcFmaJgB',
    name: 'Storyteller (Warm)',
    description: 'A warm, gentle male voice perfect for bedtime stories',
  },
  gentleNarrator: {
    id: 'EXAVITQu4vr4xnSDxMaL',
    name: 'Storyteller (Gentle)',
    description: 'A soft, soothing female voice ideal for calming stories',
  },
} as const;

export type VoiceId = (typeof VOICES)[keyof typeof VOICES]['id'];

export const DEFAULT_VOICE = VOICES.gentleNarrator;
