import React from 'react';
import { useCurrentFrame } from 'remotion';
import { clampedInterpolate, EASE } from '../utils/animations';

interface MaskedTextProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  offsetY?: number;
  style?: React.CSSProperties;
}

/**
 * Editorial masked typography reveal: clips text inside an overflow-hidden
 * container and slides it up with controlled easing.
 */
export const MaskedText: React.FC<MaskedTextProps> = ({
  children,
  delay = 0,
  duration = 16,
  offsetY = 64,
  style,
}) => {
  const frame = useCurrentFrame();
  const progress = clampedInterpolate(
    frame,
    [delay, delay + duration],
    [0, 1],
    EASE.outExpo
  );

  const translateY = (1 - progress) * offsetY;
  const opacity = clampedInterpolate(
    frame,
    [delay, delay + Math.min(8, duration)],
    [0, 1],
    EASE.outQuart
  );

  return (
    <div
      style={{
        overflow: 'hidden',
        paddingBottom: 6,
        marginBottom: -6,
      }}
    >
      <div
        style={{
          ...style,
          opacity,
          transform: `translateY(${translateY}px)`,
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </div>
    </div>
  );
};
