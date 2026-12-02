export type CharacterId = 'mother' | 'father' | 'boy' | 'girl';
export type BackgroundId = 'home' | 'office' | 'street';
export type Emotion =
  | 'idle'
  | 'happy'
  | 'proud'
  | 'confused'
  | 'sad'
  | 'angry'
  | 'surprised'
  | 'talking';
export type AnimationMode = 'talking' | 'walking' | 'idle' | 'celebrating' | 'thinking';
export type CameraMove =
  | 'slow_zoom'
  | 'dramatic_zoom'
  | 'slow_zoom_out'
  | 'pan_left'
  | 'pan_right'
  | 'static'
  | 'handheld';
export type CharacterProp = 'none' | 'phone';
export type SoundEffectId = 'pop' | 'impact' | 'laugh';

export interface WordTiming {
  word: string;
  startMs: number;
  endMs: number;
}

export type MouthShape = 'closed' | 'small_open' | 'wide_open' | 'oh' | 'ee' | 'fv';

export interface SceneInput {
  scene: number;
  duration: number;
  background: BackgroundId;
  character: CharacterId;
  emotion: Emotion;
  dialogue: string;
  animation: AnimationMode;
  camera: CameraMove;
  subtitles: boolean;
  speakerName?: string;
  callout?: string;
  prop?: CharacterProp;
  sfx?: SoundEffectId;
  sfxDelaySec?: number;
  audioSrc?: string;
  wordTimings?: WordTiming[];
  amplitudeEnvelope?: number[];
  envelopeFps?: number;
}

export interface StoryManifest {
  title: string;
  subtitle?: string;
  openingHook?: string;
  endingText?: string;
  fps: number;
  width: number;
  height: number;
  bgmSrc?: string;
  ttsProvider?: string;
  scenes: SceneInput[];
}
