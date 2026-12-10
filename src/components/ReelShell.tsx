import React from 'react';
import { AbsoluteFill } from 'remotion';
import { BRAND } from '../config/brand';

interface ReelShellProps {
  children: React.ReactNode;
  backgroundColor?: string;
}

/**
 * Shared 1080x1920 Reel canvas wrapper enforcing conservative
 * Instagram Reels safe zones so no essential text, logo, or CTA
 * sits under platform UI overlays.
 */
export const ReelShell: React.FC<ReelShellProps> = ({
  children,
  backgroundColor = BRAND.palette.warmBg,
}) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor,
        fontFamily: BRAND.typography.fontFamily,
        paddingTop: BRAND.safeZone.top,
        paddingBottom: BRAND.safeZone.bottom,
        paddingLeft: BRAND.safeZone.left,
        paddingRight: BRAND.safeZone.right,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        boxSizing: 'border-box',
        overflow: 'hidden',
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
