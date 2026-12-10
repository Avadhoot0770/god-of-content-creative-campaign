import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../config/brand';
import { CalendarRowItem, CAMPAIGN, SCENE_TIMING } from '../config/campaign';
import {
  clampedInterpolate,
  EASE,
  SPRING_CONFIG,
  springProgress,
  useSceneExit,
} from '../utils/animations';
import { BrandHeader } from '../components/BrandHeader';
import { MaskedText } from '../components/MaskedText';
import { ReelShell } from '../components/ReelShell';

const CalendarRow: React.FC<{ row: CalendarRowItem }> = ({ row }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = springProgress(
    frame,
    fps,
    row.delayFrames,
    SPRING_CONFIG.snappy
  );
  const opacity = clampedInterpolate(
    frame,
    [row.delayFrames, row.delayFrames + 10],
    [0, 1],
    EASE.outQuart
  );
  const translateY = (1 - progress) * 28;
  const tagStyle = BRAND.palette.tags[row.tagVariant];

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${translateY}px)`,
        backgroundColor: BRAND.palette.rowBg,
        borderRadius: 20,
        padding: '28px 30px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 18,
        border: '1px solid rgba(23, 20, 31, 0.04)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        <span
          style={{
            fontSize: 24,
            fontWeight: BRAND.typography.weights.bold,
            letterSpacing: '0.06em',
            color: BRAND.palette.mutedText,
            width: 68,
            flexShrink: 0,
          }}
        >
          {row.day}
        </span>

        <span
          style={{
            fontSize: 32,
            fontWeight: BRAND.typography.weights.semiBold,
            letterSpacing: '-0.015em',
            color: BRAND.palette.primaryDark,
          }}
        >
          {row.topic}
        </span>
      </div>

      <div
        style={{
          backgroundColor: tagStyle.bg,
          color: tagStyle.text,
          borderRadius: 999,
          padding: '10px 22px',
          fontSize: 22,
          fontWeight: BRAND.typography.weights.bold,
          letterSpacing: '0.01em',
          flexShrink: 0,
        }}
      >
        {row.format}
      </div>
    </div>
  );
};

/**
 * Scene 03 — The transformation (6–10s / frames 180–300)
 * Scattered chaos pills converge through a brand-gradient transition
 * into a clean, structured Content Calendar illustration.
 */
export const TransformationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const exit = useSceneExit(frame, SCENE_TIMING.transformation.duration, 12);

  // Phase 1 (0..26): Chaos cards collapse inward
  const collapseProgress = clampedInterpolate(
    frame,
    [4, 24],
    [0, 1],
    EASE.inOutCubic
  );
  const chaosOverlayOpacity = clampedInterpolate(
    frame,
    [14, 26],
    [1, 0],
    EASE.outQuart
  );

  // Phase 2 (10..34): Brand gradient arrow/pill sweeps across
  const arrowScale = springProgress(frame, fps, 6, SPRING_CONFIG.snappy);
  const arrowOpacity =
    clampedInterpolate(frame, [4, 12], [0, 1], EASE.outQuart) *
    clampedInterpolate(frame, [26, 36], [1, 0], EASE.outQuart);

  // Phase 3 (20..120): Calendar card enters and rows reveal sequentially
  const calSpring = springProgress(frame, fps, 20, SPRING_CONFIG.gentle);
  const calOpacity = clampedInterpolate(frame, [18, 30], [0, 1], EASE.outQuart);
  const calScale = 0.9 + 0.1 * calSpring;
  const calY = (1 - calSpring) * 44;

  // Gradient top bar draws across the calendar card
  const barWidthPct = clampedInterpolate(frame, [24, 46], [0, 100], EASE.outExpo);

  return (
    <ReelShell>
      <BrandHeader
        showBadge={false}
        opacity={exit.opacity}
        translateY={exit.translateY}
      />

      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 36,
          opacity: exit.opacity,
          transform: `translateY(${exit.translateY}px)`,
        }}
      >
        {/* Eyebrow & Transformation Heading */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <MaskedText delay={2} duration={14} offsetY={30}>
            <div
              style={{
                fontSize: 24,
                fontWeight: BRAND.typography.weights.bold,
                letterSpacing: '0.13em',
                color: BRAND.palette.primaryRed,
                textTransform: 'uppercase',
              }}
            >
              {CAMPAIGN.transformation.eyebrow}
            </div>
          </MaskedText>

          <MaskedText delay={8} duration={16} offsetY={56}>
            <div
              style={{
                fontSize: 68,
                fontWeight: BRAND.typography.weights.extraBold,
                lineHeight: 1.08,
                letterSpacing: '-0.03em',
                color: BRAND.palette.primaryDark,
              }}
            >
              From chaos to{' '}
              <span style={{ color: BRAND.palette.primaryRed }}>clarity.</span>
            </div>
          </MaskedText>
        </div>

        {/* Transformation Stage */}
        <div
          style={{
            position: 'relative',
            backgroundColor: BRAND.palette.comparisonBg,
            borderRadius: 36,
            padding: 36,
            minHeight: 560,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            border: '1px solid rgba(23, 20, 31, 0.05)',
          }}
        >
          {/* Collapsing Chaos Echo */}
          {chaosOverlayOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                inset: 36,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                gap: 20,
                opacity: chaosOverlayOpacity,
                transform: `scale(${1 - 0.35 * collapseProgress})`,
                pointerEvents: 'none',
              }}
            >
              {CAMPAIGN.chaos.cards.map((card, i) => (
                <div
                  key={card.id}
                  style={{
                    backgroundColor: BRAND.palette.white,
                    borderRadius: 20,
                    padding: '24px 32px',
                    transform: `translateY(${(1 - i) * collapseProgress * 45}px) rotate(${card.rotationDeg * (1 - collapseProgress)}deg)`,
                    boxShadow: '0 12px 28px rgba(23, 20, 31, 0.06)',
                    fontSize: 32,
                    fontWeight: BRAND.typography.weights.semiBold,
                    color: BRAND.palette.primaryDark,
                    textAlign: 'center',
                  }}
                >
                  {card.text}
                </div>
              ))}
            </div>
          )}

          {/* Brand-Gradient Transformation Arrow Orb */}
          {arrowOpacity > 0.01 && (
            <div
              style={{
                position: 'absolute',
                zIndex: 10,
                width: 96,
                height: 96,
                borderRadius: 999,
                background: `linear-gradient(135deg, ${BRAND.palette.accentOrange} 0%, ${BRAND.palette.primaryRed} 100%)`,
                boxShadow: '0 18px 36px rgba(211, 33, 56, 0.32)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                opacity: arrowOpacity,
                transform: `scale(${0.7 + 0.4 * arrowScale})`,
              }}
            >
              <span
                style={{
                  color: BRAND.palette.white,
                  fontSize: 44,
                  fontWeight: BRAND.typography.weights.bold,
                  lineHeight: 1,
                }}
              >
                →
              </span>
            </div>
          )}

          {/* Structured Content Calendar Card */}
          <div
            style={{
              width: '100%',
              backgroundColor: BRAND.palette.white,
              borderRadius: 28,
              overflow: 'hidden',
              opacity: calOpacity,
              transform: `translateY(${calY}px) scale(${calScale})`,
              boxShadow:
                '0 24px 56px rgba(23, 20, 31, 0.10), 0 6px 16px rgba(23, 20, 31, 0.04)',
              border: `1px solid ${BRAND.palette.borderSubtle}`,
            }}
          >
            {/* Orange-to-Red Brand Gradient Top Accent */}
            <div
              style={{
                height: 7,
                width: `${barWidthPct}%`,
                background: `linear-gradient(90deg, ${BRAND.palette.accentOrange} 0%, ${BRAND.palette.primaryRed} 100%)`,
              }}
            />

            <div
              style={{
                padding: '36px 34px 40px',
                display: 'flex',
                flexDirection: 'column',
                gap: 22,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  justifyContent: 'space-between',
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 38,
                    fontWeight: BRAND.typography.weights.bold,
                    letterSpacing: '-0.02em',
                    color: BRAND.palette.primaryDark,
                  }}
                >
                  {CAMPAIGN.transformation.calendarTitle}
                </span>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: BRAND.typography.weights.medium,
                    color: BRAND.palette.mutedText,
                  }}
                >
                  {CAMPAIGN.transformation.conceptualNote}
                </span>
              </div>

              {CAMPAIGN.transformation.rows.map((row) => (
                <CalendarRow key={row.day} row={row} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </ReelShell>
  );
};
