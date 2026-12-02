import React from 'react';
import { Composition } from 'remotion';
import { CartoonReel } from './CartoonReel';
import {
  getTotalDurationFrames,
  loadCodingStoryManifest,
  loadMomVsDevManifest,
  loadStoryManifest,
} from '../engine/StoryEngine';

export const RemotionRoot: React.FC = () => {
  const mainManifest = loadStoryManifest();
  const codingManifest = loadCodingStoryManifest();
  const momVsDevManifest = loadMomVsDevManifest();

  return (
    <>
      <Composition
        id="CartoonReel"
        component={CartoonReel}
        durationInFrames={getTotalDurationFrames(mainManifest)}
        fps={mainManifest.fps}
        width={mainManifest.width}
        height={mainManifest.height}
        defaultProps={{ manifest: mainManifest }}
      />
      <Composition
        id="CodingStoryReel"
        component={CartoonReel}
        durationInFrames={getTotalDurationFrames(codingManifest)}
        fps={codingManifest.fps}
        width={codingManifest.width}
        height={codingManifest.height}
        defaultProps={{ manifest: codingManifest }}
      />
      <Composition
        id="MomVsDeveloperReel"
        component={CartoonReel}
        durationInFrames={getTotalDurationFrames(momVsDevManifest)}
        fps={momVsDevManifest.fps}
        width={momVsDevManifest.width}
        height={momVsDevManifest.height}
        defaultProps={{ manifest: momVsDevManifest }}
      />
    </>
  );
};
