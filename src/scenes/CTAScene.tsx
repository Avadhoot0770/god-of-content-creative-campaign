import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../config/brand';
import { CAMPAIGN } from '../config/campaign';
import {
  clampedInterpolate,
  EASE,
  SPRING_CONFIG,
  springProgress,
} from '../utils/animations';
import { BrandHeader } from '../components/BrandHeader';
import { MaskedText } from '../components/MaskedText';
import { ReelShell } from '../components/ReelShell';

/**
 * Scene 04 — Benefit and conversion (10–15s / frames 300–450)
 * Staggers the three core benefits, delivers the final brand headline,
 * and reveals the conversion CTA ("Start for free →") for >2 seconds.
 */
export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = clampedInterpolate(frame, [0, 12], [0, 1], EASE.outQuart);

  // CTA button reveals at frame 62..80, stays fully visible for 70 frames (2.33s)
  const ctaSpring = springProgress(frame, fps, 62, SPRING_CONFIG.snappy);
  const ctaOpacity = clampedInterpolate(frame, [62, 74], [0, 1], EASE.outQuart);
  const ctaScale = 0.92 + 0.08 * ctaSpring;

  // Subtle arrow micro-nudge after CTA settles
  const arrowNudge =
    clampedInterpolate(frame, [96, 108], [0, 6], EASE.outQuart) -
    clampedInterpolate(frame, [108, 122], [0, 6], EASE.inOutCubic);

  const domainOpacity = clampedInterpolate(
    frame,
    [74, 88],
    [0, 1],
    EASE.outQuart
  );

  return (
    <ReelShell>
      {/* Official God of Content Logo in upper safe zone */}
      <BrandHeader
        badgeText={CAMPAIGN.audienceBadge}
        opacity={headerOpacity}
      />

      {/* Middle-to-lower focal block */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 54,
        }}
      >
        {/* Staggered Benefit Statements */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
          }}
        >
          {CAMPAIGN.cta.benefits.map((benefit, idx) => {
            const delay = 6 + idx * 12;
            const dotScale = springProgress(
              frame,
              fps,
              delay,
              SPRING_CONFIG.snappy
            );
            return (
              <div
                key={benefit}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 20,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: 999,
                    background: `linear-gradient(135deg, ${BRAND.palette.accentOrange} 0%, ${BRAND.palette.primaryRed} 100%)`,
                    transform: `scale(${dotScale})`,
                    flexShrink: 0,
                  }}
                />
                <MaskedText delay={delay} duration={14} offsetY={36}>
                  <span
                    style={{
                      fontSize: 38,
                      fontWeight: BRAND.typography.weights.medium,
                      lineHeight: 1.25,
                      letterSpacing: '-0.015em',
                      color: BRAND.palette.supportingText,
                    }}
                  >
                    {benefit}
                  </span>
                </MaskedText>
              </div>
            );
          })}
        </div>

        {/* Final Brand Headline */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          <MaskedText delay={42} duration={16} offsetY={56}>
            <div
              style={{
                fontSize: 70,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: BRAND.palette.primaryDark,
              }}
            >
              {CAMPAIGN.cta.headlinePrimary}
            </div>
          </MaskedText>
          <MaskedText delay={50} duration={16} offsetY={56}>
            <div
              style={{
                fontSize: 70,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: BRAND.palette.primaryRed,
              }}
            >
              {CAMPAIGN.cta.headlineAccent}
            </div>
          </MaskedText>
        </div>

        {/* Conversion CTA Pill + Domain */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: 22,
            marginTop: 8,
          }}
        >
          <div
            style={{
              opacity: ctaOpacity,
              transform: `scale(${ctaScale})`,
              transformOrigin: 'left center',
              backgroundColor: BRAND.palette.primaryDark,
              color: BRAND.palette.white,
              borderRadius: 999,
              padding: '30px 60px',
              boxShadow: '0 22px 48px rgba(23, 20, 31, 0.22)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
            }}
          >
            <span
              style={{
                fontSize: 36,
                fontWeight: BRAND.typography.weights.bold,
                letterSpacing: '-0.01em',
                color: BRAND.palette.white,
              }}
            >
              Start for free
            </span>
            <span
              style={{
                fontSize: 36,
                fontWeight: BRAND.typography.weights.bold,
                color: BRAND.palette.white,
                transform: `translateX(${arrowNudge}px)`,
                display: 'inline-block',
              }}
            >
              →
            </span>
          </div>

          <div
            style={{
              opacity: domainOpacity,
              fontSize: 24,
              fontWeight: BRAND.typography.weights.medium,
              letterSpacing: '0.02em',
              color: BRAND.palette.mutedText,
              paddingLeft: 8,
            }}
          >
            {CAMPAIGN.cta.domainLabel}
          </div>
        </div>
      </div>

      <div style={{ height: 16 }} />
    </ReelShell>
  );
};
