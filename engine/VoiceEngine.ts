import type { CharacterId, WordTiming } from './types';

export interface VoiceProfile {
  voice: string;
  rate: string;
  pitch: string;
  displayName: string;
  badgeColor: string;
}

export const VOICE_PROFILES: Record<CharacterId, VoiceProfile> = {
  mother: {
    voice: 'hi-IN-SwaraNeural',
    rate: '+4%',
    pitch: '-3Hz',
    displayName: 'मम्मी',
    badgeColor: '#E11D48',
  },
  father: {
    voice: 'hi-IN-MadhurNeural',
    rate: '+2%',
    pitch: '-7Hz',
    displayName: 'पापा',
    badgeColor: '#0284C7',
  },
  boy: {
    voice: 'hi-IN-MadhurNeural',
    rate: '+10%',
    pitch: '+9Hz',
    displayName: 'रोहन',
    badgeColor: '#D97706',
  },
  girl: {
    voice: 'hi-IN-SwaraNeural',
    rate: '+9%',
    pitch: '+12Hz',
    displayName: 'अनन्या',
    badgeColor: '#DB2777',
  },
};

export function splitDialogueFallbackWords(dialogue: string, durationSec: number): WordTiming[] {
  const words = dialogue.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];
  const totalMs = Math.max(800, (durationSec - 0.6) * 1000);
  const perWord = totalMs / words.length;
  return words.map((word, idx) => ({
    word,
    startMs: Math.round(idx * perWord),
    endMs: Math.round((idx + 1) * perWord - 30),
  }));
}
