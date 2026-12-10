import React from 'react';
import { Composition } from 'remotion';
import { GodOfContentReel } from './GodOfContentReel';
import { REEL_SPEC } from './config/campaign';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id={REEL_SPEC.id}
      component={GodOfContentReel}
      durationInFrames={REEL_SPEC.durationInFrames}
      fps={REEL_SPEC.fps}
      width={REEL_SPEC.width}
      height={REEL_SPEC.height}
    />
  );
};
