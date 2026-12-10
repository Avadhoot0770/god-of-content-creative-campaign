import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile } from 'remotion';
import { loadFont } from '@remotion/google-fonts/Inter';
import { BRAND } from './config/brand';
import { SCENE_TIMING } from './config/campaign';
import { HookScene } from './scenes/HookScene';
import { ChaosScene } from './scenes/ChaosScene';
import { TransformationScene } from './scenes/TransformationScene';
import { CTAScene } from './scenes/CTAScene';

// Load Inter with all required weights (Regular, Medium, SemiBold, Bold, ExtraBold)
const { fontFamily } = loadFont('normal', {
  weights: ['400', '500', '600', '700', '800'],
  subsets: ['latin'],
});

export const GodOfContentReel: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.palette.warmBg,
        fontFamily,
      }}
    >
      {/* Synchronized programmatic soundtrack & motion SFX */}
      <Audio src={staticFile(BRAND.assets.audioBedPath)} volume={0.9} />

      <Sequence
        name="01-Hook"
        from={SCENE_TIMING.hook.start}
        durationInFrames={SCENE_TIMING.hook.duration}
      >
        <HookScene />
      </Sequence>

      <Sequence
        name="02-Daily-Chaos"
        from={SCENE_TIMING.chaos.start}
        durationInFrames={SCENE_TIMING.chaos.duration}
      >
        <ChaosScene />
      </Sequence>

      <Sequence
        name="03-Transformation"
        from={SCENE_TIMING.transformation.start}
        durationInFrames={SCENE_TIMING.transformation.duration}
      >
        <TransformationScene />
      </Sequence>

      <Sequence
        name="04-CTA"
        from={SCENE_TIMING.cta.start}
        durationInFrames={SCENE_TIMING.cta.duration}
      >
        <CTAScene />
      </Sequence>
    </AbsoluteFill>
  );
};
