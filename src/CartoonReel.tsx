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
import { SceneEngine } from '../engine/SceneEngine';
import {
  ENDING_CARD_SEC,
  getSceneDurationFrames,
  loadStoryManifest,
} from '../engine/StoryEngine';
import type { StoryManifest } from '../engine/types';

export interface CartoonReelProps {
  manifest?: StoryManifest;
}

const OpeningHookOverlay: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 150 } });
  const fadeOut = interpolate(frame, [52, 70], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 154,
        opacity: fadeOut,
      }}
    >
      <div
        style={{
          background: 'linear-gradient(135deg, #EF4444 0%, #F59E0B 100%)',
          color: '#FFFFFF',
          border: '4px solid #1E1B2E',
          borderRadius: 28,
          padding: '18px 36px',
          fontSize: 38,
          fontWeight: 900,
          fontFamily: '"Noto Sans Devanagari", "Nirmala UI", "Segoe UI", sans-serif',
          boxShadow: '0 10px 0 #1E1B2E, 0 20px 35px rgba(0,0,0,0.4)',
          transform: `scale(${interpolate(pop, [0, 1], [0.7, 1])})`,
          textAlign: 'center',
          maxWidth: 920,
        }}
      >
        {text}
      </div>
    </AbsoluteFill>
  );
};

const EndingCardOverlay: React.FC<{ text: string; title: string }> = ({ text, title }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 12, stiffness: 125 } });

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at center, #312E81 0%, #0F172A 100%)',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 64,
      }}
    >
      <Audio src={staticFile('audio/sfx/pop.mp3')} volume={0.6} />
      <div
        style={{
          transform: `scale(${interpolate(pop, [0, 1], [0.78, 1])})`,
          backgroundColor: '#FACC15',
          color: '#1E1B2E',
          border: '6px solid #1E1B2E',
          borderRadius: 42,
          padding: '48px 52px',
          boxShadow: '0 18px 0 #1E1B2E',
          textAlign: 'center',
          maxWidth: 920,
        }}
      >
        <div style={{ fontSize: 82, marginBottom: 18 }}>😂💻</div>
        <div
          style={{
            fontSize: 58,
            fontWeight: 900,
            lineHeight: 1.22,
            fontFamily: '"Segoe UI", "Noto Sans Devanagari", sans-serif',
            marginBottom: 20,
          }}
        >
          {text}
        </div>
        <div
          style={{
            fontSize: 34,
            fontWeight: 800,
            color: '#334155',
            fontFamily: '"Noto Sans Devanagari", "Nirmala UI", sans-serif',
          }}
        >
          {title}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const CartoonReel: React.FC<CartoonReelProps> = ({ manifest: propManifest }) => {
  const manifest = propManifest ?? loadStoryManifest();
  let startFrame = 0;

  const sceneSequences = manifest.scenes.map((scene, idx) => {
    const durationInFrames = getSceneDurationFrames(scene, manifest.fps);
    const from = startFrame;
    startFrame += durationInFrames;

    return (
      <Sequence
        key={`scene-${scene.scene}-${idx}`}
        from={from}
        durationInFrames={durationInFrames}
      >
        <SceneEngine
          scene={scene}
          sceneIndex={idx}
          totalScenes={manifest.scenes.length}
          durationInFrames={durationInFrames}
        />
      </Sequence>
    );
  });

  const endingFrames = manifest.endingText
    ? Math.round(ENDING_CARD_SEC * manifest.fps)
    : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: '#0F172A' }}>
      {manifest.bgmSrc && (
        <Audio src={staticFile(manifest.bgmSrc)} volume={0.14} loop />
      )}

      {sceneSequences}

      {manifest.openingHook && (
        <Sequence from={0} durationInFrames={72}>
          <OpeningHookOverlay text={manifest.openingHook} />
        </Sequence>
      )}

      {manifest.endingText && endingFrames > 0 && (
        <Sequence from={startFrame} durationInFrames={endingFrames}>
          <EndingCardOverlay text={manifest.endingText} title={manifest.title} />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};
