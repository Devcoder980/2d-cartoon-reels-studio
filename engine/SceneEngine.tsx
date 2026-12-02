import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { getLipSyncState } from '../animations/LipSync';
import { Home } from '../backgrounds/Home';
import { Office } from '../backgrounds/Office';
import { Street } from '../backgrounds/Street';
import { Boy } from '../characters/Boy';
import { Father } from '../characters/Father';
import { Girl } from '../characters/Girl';
import { Mother } from '../characters/Mother';
import { splitDialogueFallbackWords, VOICE_PROFILES } from './VoiceEngine';
import type { BackgroundId, CameraMove, CharacterId, SceneInput } from './types';

interface SceneEngineProps {
  scene: SceneInput;
  sceneIndex: number;
  totalScenes: number;
  durationInFrames: number;
}

const AUDIO_DELAY_FRAMES = 6;

function renderBackground(id: BackgroundId, frame: number, fps: number) {
  switch (id) {
    case 'office':
      return <Office frame={frame} fps={fps} />;
    case 'street':
      return <Street frame={frame} fps={fps} />;
    case 'home':
    default:
      return <Home frame={frame} fps={fps} />;
  }
}

function renderCharacter(
  id: CharacterId,
  props: React.ComponentProps<typeof Mother>,
) {
  switch (id) {
    case 'mother':
      return <Mother {...props} />;
    case 'father':
      return <Father {...props} />;
    case 'girl':
      return <Girl {...props} />;
    case 'boy':
    default:
      return <Boy {...props} />;
  }
}

function getCameraStyle(
  camera: CameraMove,
  frame: number,
  durationInFrames: number,
  fps: number,
): React.CSSProperties {
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames - 1)));
  let scale = 1.03;
  let tx = 0;
  let ty = 0;

  switch (camera) {
    case 'slow_zoom':
      scale = interpolate(progress, [0, 1], [1.02, 1.11]);
      ty = interpolate(progress, [0, 1], [0, -24]);
      break;
    case 'dramatic_zoom': {
      const punch = spring({
        frame,
        fps,
        config: { damping: 13, stiffness: 105 },
      });
      scale = interpolate(punch, [0, 1], [1.02, 1.18]) + progress * 0.04;
      ty = interpolate(punch, [0, 1], [0, 40]);
      break;
    }
    case 'slow_zoom_out':
      scale = interpolate(progress, [0, 1], [1.14, 1.02]);
      ty = interpolate(progress, [0, 1], [25, 0]);
      break;
    case 'pan_left':
      scale = 1.09;
      tx = interpolate(progress, [0, 1], [32, -32]);
      break;
    case 'pan_right':
      scale = 1.09;
      tx = interpolate(progress, [0, 1], [-32, 32]);
      break;
    case 'handheld':
      scale = 1.06;
      tx = Math.sin(frame * 0.09) * 10;
      ty = Math.cos(frame * 0.12) * 8;
      break;
    case 'static':
    default:
      scale = 1.02;
      break;
  }

  return {
    transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
    transformOrigin: '50% 42%',
  };
}

export const SceneEngine: React.FC<SceneEngineProps> = ({
  scene,
  sceneIndex,
  totalScenes,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isTalking =
    scene.animation === 'talking' ||
    scene.animation === 'celebrating' ||
    (scene.animation === 'walking' && scene.dialogue.trim().length > 0);
  const wordTimings =
    scene.wordTimings && scene.wordTimings.length > 0
      ? scene.wordTimings
      : splitDialogueFallbackWords(scene.dialogue, scene.duration);

  const lipSync = getLipSyncState({
    frame,
    fps,
    isTalking,
    dialogue: scene.dialogue,
    wordTimings,
    amplitudeEnvelope: scene.amplitudeEnvelope,
    envelopeFps: scene.envelopeFps ?? 30,
    audioDelayFrames: AUDIO_DELAY_FRAMES,
  });

  const fadeIn = interpolate(frame, [0, 8], [0, 1], { extrapolateRight: 'clamp' });
  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 8), durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );
  const opacity = Math.min(fadeIn, fadeOut);

  const profile = VOICE_PROFILES[scene.character];
  const speakerLabel = scene.speakerName || profile.displayName;
  const cameraStyle = getCameraStyle(scene.camera, frame, durationInFrames, fps);

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A', opacity }}>
      {/* Audio Track */}
      {scene.audioSrc && (
        <Sequence from={AUDIO_DELAY_FRAMES} layout="none">
          <Audio src={staticFile(scene.audioSrc)} volume={1} />
        </Sequence>
      )}

      {/* Optional Sound Effect */}
      {scene.sfx && (
        <Sequence from={Math.round((scene.sfxDelaySec ?? 0.15) * fps)} layout="none">
          <Audio src={staticFile(`audio/sfx/${scene.sfx}.mp3`)} volume={0.65} />
        </Sequence>
      )}

      {/* Camera Layer: Background + Character */}
      <AbsoluteFill style={cameraStyle}>
        {renderBackground(scene.background, frame, fps)}

        {/* Character Stage */}
        <div
          style={{
            position: 'absolute',
            left: '50%',
            bottom: 240,
            transform: 'translateX(-50%)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'flex-end',
          }}
        >
          {renderCharacter(scene.character, {
            frame,
            fps,
            emotion: scene.emotion,
            animation: scene.animation,
            isTalking,
            lipSync,
            prop: scene.prop,
            scale: 1.56,
          })}
        </div>
      </AbsoluteFill>

      {/* Top HUD: Speaker Pill & Scene Progress */}
      <div
        style={{
          position: 'absolute',
          top: 72,
          left: 48,
          right: 48,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            backgroundColor: 'rgba(15, 23, 42, 0.82)',
            border: '2px solid rgba(255,255,255,0.2)',
            padding: '12px 24px',
            borderRadius: 999,
            boxShadow: '0 10px 25px rgba(0,0,0,0.35)',
          }}
        >
          <span
            style={{
              width: 16,
              height: 16,
              borderRadius: '50%',
              backgroundColor: profile.badgeColor,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              color: '#FFFFFF',
              fontSize: 32,
              fontWeight: 800,
              fontFamily: '"Noto Sans Devanagari", "Nirmala UI", "Segoe UI", sans-serif',
            }}
          >
            {speakerLabel}
          </span>
        </div>

        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.78)',
            border: '2px solid rgba(255,255,255,0.18)',
            color: '#E2E8F0',
            padding: '10px 22px',
            borderRadius: 999,
            fontSize: 26,
            fontWeight: 700,
            fontFamily: '"Segoe UI", sans-serif',
          }}
        >
          {String(sceneIndex + 1).padStart(2, '0')} / {String(totalScenes).padStart(2, '0')}
        </div>
      </div>

      {/* Optional Topic / Callout Pill */}
      {scene.callout && (
        <div
          style={{
            position: 'absolute',
            top: 158,
            left: 48,
            right: 48,
            display: 'flex',
            justifyContent: 'center',
            transform: `translateY(${interpolate(
              spring({ frame, fps, config: { damping: 14, stiffness: 130 } }),
              [0, 1],
              [-20, 0],
            )}px)`,
          }}
        >
          <div
            style={{
              background: 'linear-gradient(135deg, #F59E0B 0%, #FACC15 100%)',
              color: '#1E1B2E',
              border: '3px solid #1E1B2E',
              borderRadius: 999,
              padding: '12px 30px',
              fontSize: 32,
              fontWeight: 900,
              fontFamily: '"Noto Sans Devanagari", "Nirmala UI", "Segoe UI", sans-serif',
              boxShadow: '0 8px 0 #1E1B2E',
            }}
          >
            {scene.callout}
          </div>
        </div>
      )}

      {/* Reels-style Word-Highlighted Subtitles */}
      {scene.subtitles && (
        <div
          style={{
            position: 'absolute',
            left: 56,
            right: 56,
            bottom: 190,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(15, 23, 42, 0.88)',
              border: '3px solid rgba(250, 204, 21, 0.65)',
              borderRadius: 28,
              padding: '24px 34px',
              boxShadow: '0 18px 40px rgba(0,0,0,0.45)',
              textAlign: 'center',
              lineHeight: 1.42,
              maxWidth: 968,
            }}
          >
            {wordTimings.map((item, idx) => {
              const isActive = idx === lipSync.activeWordIndex;
              return (
                <span
                  key={`${idx}-${item.word}`}
                  style={{
                    display: 'inline-block',
                    marginRight: 12,
                    fontSize: 44,
                    fontWeight: 900,
                    fontFamily: '"Noto Sans Devanagari", "Nirmala UI", "Segoe UI", sans-serif',
                    color: isActive ? '#FACC15' : '#FFFFFF',
                    transform: isActive ? 'scale(1.08)' : 'scale(1)',
                    textShadow: isActive
                      ? '0 2px 14px rgba(250, 204, 21, 0.45)'
                      : '0 2px 6px rgba(0, 0, 0, 0.75)',
                  }}
                >
                  {item.word}
                </span>
              );
            })}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
