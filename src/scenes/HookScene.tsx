import React from 'react';
import { useCurrentFrame } from 'remotion';
import { BRAND } from '../config/brand';
import { CAMPAIGN, SCENE_TIMING } from '../config/campaign';
import { clampedInterpolate, EASE, useSceneExit } from '../utils/animations';
import { BrandHeader } from '../components/BrandHeader';
import { MaskedText } from '../components/MaskedText';
import { ReelShell } from '../components/ReelShell';

/**
 * Scene 01 — Scroll-stopping hook (0–3s / frames 0–90)
 * Establishes the core message within the first second using
 * oversized editorial typography and staggered masked reveals.
 */
export const HookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const exit = useSceneExit(frame, SCENE_TIMING.hook.duration, 12);

  // Fast, crisp header entrance (no slow logo intro)
  const headerOpacity = clampedInterpolate(frame, [0, 10], [0, 1], EASE.outQuart);
  const headerY = clampedInterpolate(frame, [0, 12], [12, 0], EASE.outExpo);

  // Subtle brand accent rule beneath the headline
  const ruleWidth = clampedInterpolate(frame, [24, 42], [0, 96], EASE.outExpo);
  const ruleOpacity = clampedInterpolate(frame, [24, 34], [0, 1], EASE.outQuart);

  // Subtle ambient scale drift across the 3-second hold for living stillness
  const subtleScale = clampedInterpolate(
    frame,
    [0, SCENE_TIMING.hook.duration],
    [1, 1.015],
    EASE.outQuart
  );

  return (
    <ReelShell>
      {/* Top Safe-Zone Brand Header */}
      <BrandHeader
        badgeText={CAMPAIGN.audienceBadge}
        opacity={headerOpacity * exit.opacity}
        translateY={headerY + exit.translateY}
      />

      {/* Primary Editorial Hook */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingBottom: 60,
          opacity: exit.opacity,
          transform: `translateY(${exit.translateY}px) scale(${subtleScale})`,
          transformOrigin: 'left center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 8,
          }}
        >
          <MaskedText delay={2} duration={15} offsetY={72}>
            <div
              style={{
                fontSize: 94,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.04,
                letterSpacing: '-0.035em',
                color: BRAND.palette.primaryDark,
              }}
            >
              {CAMPAIGN.hook.line1}
            </div>
          </MaskedText>

          <MaskedText delay={10} duration={16} offsetY={80}>
            <div
              style={{
                fontSize: 104,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.02,
                letterSpacing: '-0.038em',
                color: BRAND.palette.primaryRed,
              }}
            >
              {CAMPAIGN.hook.line2}
            </div>
          </MaskedText>

          <MaskedText delay={17} duration={16} offsetY={80}>
            <div
              style={{
                fontSize: 104,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.02,
                letterSpacing: '-0.038em',
                color: BRAND.palette.primaryRed,
              }}
            >
              {CAMPAIGN.hook.line3}
            </div>
          </MaskedText>
        </div>

        {/* Brand gradient accent rule */}
        <div
          style={{
            marginTop: 44,
            height: 7,
            width: ruleWidth,
            opacity: ruleOpacity,
            borderRadius: 999,
            background: `linear-gradient(90deg, ${BRAND.palette.accentOrange} 0%, ${BRAND.palette.primaryRed} 100%)`,
          }}
        />
      </div>

      {/* Bottom spacer for balanced vertical rhythm */}
      <div style={{ height: 24 }} />
    </ReelShell>
  );
};
