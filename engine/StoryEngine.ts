import type { StoryManifest, SceneInput } from './types';
import generatedStory from '../src/generated-story.json';
import codingStoryGenerated from '../src/coding-story.generated.json';
import momVsDevGenerated from '../src/mom-vs-developer.generated.json';

export const ENDING_CARD_SEC = 2.2;

export const DEFAULT_STORY: StoryManifest = {
  title: 'Code Se Cartoon Reel',
  subtitle: 'SVG + Remotion + Edge-TTS',
  fps: 30,
  width: 1080,
  height: 1920,
  scenes: [
    {
      scene: 1,
      duration: 5.5,
      background: 'home',
      character: 'boy',
      emotion: 'happy',
      dialogue: 'मम्मी! अब महंगे AI क्रेडिट्स नहीं, मैं खुद के कोड से कार्टून रील्स बनाऊंगा!',
      animation: 'talking',
      camera: 'slow_zoom',
      subtitles: true,
      speakerName: 'रोहन',
    },
  ],
};

export function normalizeManifest(raw: unknown): StoryManifest {
  const candidate = raw as Partial<StoryManifest>;
  if (candidate && Array.isArray(candidate.scenes) && candidate.scenes.length > 0) {
    return {
      title: candidate.title ?? DEFAULT_STORY.title,
      subtitle: candidate.subtitle ?? DEFAULT_STORY.subtitle,
      openingHook: candidate.openingHook,
      endingText: candidate.endingText,
      fps: candidate.fps ?? 30,
      width: candidate.width ?? 1080,
      height: candidate.height ?? 1920,
      bgmSrc: candidate.bgmSrc,
      ttsProvider: candidate.ttsProvider,
      scenes: candidate.scenes as SceneInput[],
    };
  }
  return DEFAULT_STORY;
}

export function loadStoryManifest(): StoryManifest {
  return normalizeManifest(generatedStory);
}

export function loadCodingStoryManifest(): StoryManifest {
  return normalizeManifest(codingStoryGenerated);
}

export function loadMomVsDevManifest(): StoryManifest {
  return normalizeManifest(momVsDevGenerated);
}

export function getSceneDurationFrames(scene: SceneInput, fps: number): number {
  return Math.max(Math.round(scene.duration * fps), fps * 2);
}

export function getTotalDurationFrames(manifest: StoryManifest): number {
  const sceneFrames = manifest.scenes.reduce(
    (sum, s) => sum + getSceneDurationFrames(s, manifest.fps),
    0,
  );
  const endingFrames = manifest.endingText ? Math.round(ENDING_CARD_SEC * manifest.fps) : 0;
  return sceneFrames + endingFrames;
}
