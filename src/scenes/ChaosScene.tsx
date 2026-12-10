import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BRAND } from '../config/brand';
import { CAMPAIGN, ChaosCardItem, SCENE_TIMING } from '../config/campaign';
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

const ChaosCard: React.FC<{
  card: ChaosCardItem;
  index: number;
}> = ({ card, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = springProgress(
    frame,
    fps,
    card.delayFrames,
    SPRING_CONFIG.card
  );

  // Directional entry offsets
  let startX = 0;
  let startY = 0;
  if (card.entryFrom === 'left') {
    startX = -260;
    startY = -20;
  } else if (card.entryFrom === 'right') {
    startX = 260;
    startY = 10;
  } else {
    startX = 0;
    startY = 220;
  }

  // Subtle living tension after settling
  const settleTime = Math.max(0, frame - (card.delayFrames + 18));
  const driftY = Math.sin(settleTime * 0.09 + index * 2.1) * 4;
  const driftRot = Math.cos(settleTime * 0.07 + index * 1.7) * 0.45;

  const translateX = (1 - progress) * startX;
  const translateY = (1 - progress) * startY + driftY;
  const scale = 0.92 + 0.08 * progress;
  const rotation = card.rotationDeg * progress + driftRot;
  const opacity = clampedInterpolate(
    frame,
    [card.delayFrames, card.delayFrames + 10],
    [0, 1],
    EASE.outQuart
  );

  // Horizontal stagger for controlled disorder
  const horizontalOffset = index === 0 ? -24 : index === 1 ? 28 : -14;

  return (
    <div
      style={{
        opacity,
        transform: `translate(${translateX + horizontalOffset}px, ${translateY}px) rotate(${rotation}deg) scale(${scale})`,
        backgroundColor: BRAND.palette.white,
        borderRadius: 24,
        padding: '34px 42px',
        width: '92%',
        alignSelf: 'center',
        boxShadow:
          '0 20px 44px rgba(23, 20, 31, 0.08), 0 4px 12px rgba(23, 20, 31, 0.04)',
        border: `1px solid ${BRAND.palette.borderSubtle}`,
        display: 'flex',
        alignItems: 'center',
        gap: 22,
        willChange: 'transform, opacity',
      }}
    >
      {/* Subtle alert/question indicator dot */}
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: 999,
          flexShrink: 0,
          backgroundColor:
            index === 2
              ? BRAND.palette.primaryRed
              : index === 1
                ? BRAND.palette.accentOrange
                : BRAND.palette.primaryDark,
          opacity: 0.85,
        }}
      />
      <span
        style={{
          fontFamily: BRAND.typography.fontFamily,
          fontWeight: BRAND.typography.weights.semiBold,
          fontSize: 40,
          lineHeight: 1.2,
          letterSpacing: '-0.02em',
          color: BRAND.palette.primaryDark,
        }}
      >
        {card.text}
      </span>
    </div>
  );
};

/**
 * Scene 02 — The daily chaos (3–6s / frames 90–180)
 * Three floating white cards enter sequentially from distinct directions
 * with natural springs and subtle rotation to evoke controlled disorder.
 */
export const ChaosScene: React.FC = () => {
  const frame = useCurrentFrame();
  const exit = useSceneExit(frame, SCENE_TIMING.chaos.duration, 12);

  const containerOpacity = clampedInterpolate(
    frame,
    [0, 12],
    [0, 1],
    EASE.outQuart
  );
  const containerScale = clampedInterpolate(
    frame,
    [0, 16],
    [0.97, 1],
    EASE.outExpo
  );

  return (
    <ReelShell>
      <BrandHeader
        showBadge={false}
        opacity={containerOpacity * exit.opacity}
        translateY={exit.translateY}
      />

      {/* Comparison Surface Container */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          opacity: containerOpacity * exit.opacity,
          transform: `translateY(${exit.translateY}px) scale(${containerScale})`,
        }}
      >
        <div
          style={{
            backgroundColor: BRAND.palette.comparisonBg,
            borderRadius: 36,
            padding: '56px 40px 64px',
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
            border: '1px solid rgba(23, 20, 31, 0.05)',
          }}
        >
          <MaskedText delay={2} duration={14} offsetY={32}>
            <div
              style={{
                fontSize: 26,
                fontWeight: BRAND.typography.weights.bold,
                letterSpacing: '0.14em',
                color: BRAND.palette.mutedText,
                textTransform: 'uppercase',
                textAlign: 'center',
              }}
            >
              {CAMPAIGN.chaos.eyebrow}
            </div>
          </MaskedText>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 28,
              marginTop: 8,
            }}
          >
            {CAMPAIGN.chaos.cards.map((card, idx) => (
              <ChaosCard key={card.id} card={card} index={idx} />
            ))}
          </div>
        </div>
      </div>

      <div style={{ height: 24 }} />
    </ReelShell>
  );
};
