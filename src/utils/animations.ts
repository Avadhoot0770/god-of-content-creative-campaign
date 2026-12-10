import { Easing, interpolate, spring } from 'remotion';

/**
 * Custom editorial easing curves for crisp, agency-grade SaaS motion.
 * Avoids bouncy or sluggish default curves.
 */
export const EASE = {
  /** Decisive editorial entrance */
  outExpo: Easing.bezier(0.16, 1, 0.3, 1),
  /** Smooth acceleration and deceleration for layout shifts */
  inOutCubic: Easing.bezier(0.65, 0, 0.35, 1),
  /** Subtle deceleration for micro-interactions */
  outQuart: Easing.bezier(0.25, 1, 0.5, 1),
} as const;

/**
 * Controlled spring configs (no excessive bounce).
 */
export const SPRING_CONFIG = {
  snappy: {
    damping: 22,
    mass: 0.85,
    stiffness: 180,
  },
  gentle: {
    damping: 26,
    mass: 1.0,
    stiffness: 130,
  },
  card: {
    damping: 19,
    mass: 0.9,
    stiffness: 155,
  },
} as const;

export function clampedInterpolate(
  frame: number,
  inputRange: [number, number],
  outputRange: [number, number],
  easing: (t: number) => number = EASE.outExpo
): number {
  return interpolate(frame, inputRange, outputRange, {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing,
  });
}

export function springProgress(
  frame: number,
  fps: number,
  delay = 0,
  config: (typeof SPRING_CONFIG)[keyof typeof SPRING_CONFIG] = SPRING_CONFIG.snappy
): number {
  return spring({
    frame: Math.max(0, frame - delay),
    fps,
    config,
  });
}

/**
 * Computes smooth scene exit opacity & vertical drift near the end of a scene.
 */
export function useSceneExit(
  frame: number,
  durationInFrames: number,
  exitFrames = 12
): { opacity: number; translateY: number } {
  const exitStart = durationInFrames - exitFrames;
  const progress = clampedInterpolate(
    frame,
    [exitStart, durationInFrames],
    [0, 1],
    EASE.inOutCubic
  );
  return {
    opacity: 1 - progress,
    translateY: -24 * progress,
  };
}
