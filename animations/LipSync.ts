import type { MouthShape, WordTiming } from '../engine/types';

export interface LipSyncFrameState {
  shape: MouthShape;
  openness: number;
  activeWordIndex: number;
}

const VISEME_CYCLE: MouthShape[] = ['small_open', 'wide_open', 'oh', 'ee', 'small_open', 'fv'];

/**
 * Computes active mouth viseme and subtitle word index for the current frame.
 * Prefers audio RMS amplitude + TTS WordBoundary timings when present, and falls back
 * to deterministic syllable cadence derived from dialogue text.
 */
export function getLipSyncState(params: {
  frame: number;
  fps: number;
  isTalking: boolean;
  dialogue: string;
  wordTimings?: WordTiming[];
  amplitudeEnvelope?: number[];
  envelopeFps?: number;
  audioDelayFrames?: number;
}): LipSyncFrameState {
  const {
    frame,
    fps,
    isTalking,
    dialogue,
    wordTimings,
    amplitudeEnvelope,
    envelopeFps = 30,
    audioDelayFrames = 6,
  } = params;

  const speechFrame = frame - audioDelayFrames;
  const currentTimeMs = (speechFrame / fps) * 1000;

  let activeWordIndex = -1;
  if (wordTimings && wordTimings.length > 0 && speechFrame >= 0) {
    activeWordIndex = wordTimings.findIndex(
      (w) => currentTimeMs >= w.startMs - 40 && currentTimeMs <= w.endMs + 60,
    );
    if (activeWordIndex === -1) {
      // Keep highlighting the most recently started word until the next one starts
      for (let i = wordTimings.length - 1; i >= 0; i--) {
        if (currentTimeMs >= wordTimings[i].startMs) {
          const isLongGap =
            i < wordTimings.length - 1
              ? currentTimeMs > wordTimings[i].endMs + 350
              : currentTimeMs > wordTimings[i].endMs + 220;
          if (!isLongGap) {
            activeWordIndex = i;
          }
          break;
        }
      }
    }
  }

  if (!isTalking || speechFrame < 0) {
    return { shape: 'closed', openness: 0, activeWordIndex };
  }

  if (amplitudeEnvelope && amplitudeEnvelope.length > 0) {
    const envIdx = Math.floor((speechFrame / fps) * envelopeFps);
    if (envIdx < 0 || envIdx >= amplitudeEnvelope.length) {
      return { shape: 'closed', openness: 0, activeWordIndex };
    }
    const amp = amplitudeEnvelope[envIdx];
    if (amp < 0.08) {
      return { shape: 'closed', openness: 0, activeWordIndex };
    }

    const activeWord = activeWordIndex >= 0 && wordTimings ? wordTimings[activeWordIndex]?.word ?? '' : '';
    const charSeed = activeWord.length > 0 ? activeWord.charCodeAt(0) : envIdx;
    const shape = pickShapeFromAmplitude(amp, envIdx + charSeed);
    return {
      shape,
      openness: Math.min(1, amp * 1.15),
      activeWordIndex,
    };
  }

  // Fallback: deterministic simulated lip-sync driven by dialogue syllables
  const cleanLength = Math.max(1, dialogue.trim().length);
  const estimatedSpeechFrames = Math.min(cleanLength * 2.2, fps * 5.5);
  if (speechFrame > estimatedSpeechFrames) {
    return { shape: 'closed', openness: 0, activeWordIndex };
  }

  const pulse = Math.abs(Math.sin(speechFrame * 0.55) * Math.cos(speechFrame * 0.23));
  if (pulse < 0.16) {
    return { shape: 'closed', openness: 0, activeWordIndex };
  }

  const cycleIndex = Math.floor(speechFrame / 3) % VISEME_CYCLE.length;
  return {
    shape: VISEME_CYCLE[cycleIndex],
    openness: Math.min(1, 0.35 + pulse * 0.65),
    activeWordIndex,
  };
}

function pickShapeFromAmplitude(amp: number, seed: number): MouthShape {
  if (amp > 0.62) {
    return seed % 3 === 0 ? 'oh' : 'wide_open';
  }
  if (amp > 0.32) {
    return seed % 2 === 0 ? 'ee' : 'small_open';
  }
  return seed % 4 === 0 ? 'fv' : 'small_open';
}
