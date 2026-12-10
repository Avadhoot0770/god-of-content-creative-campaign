import React from 'react';
import { Img, staticFile } from 'remotion';
import { BRAND } from '../config/brand';

interface BrandHeaderProps {
  badgeText?: string;
  opacity?: number;
  translateY?: number;
  showBadge?: boolean;
}

/**
 * Top safe-zone brand header featuring the official God of Content logo
 * and optional audience pill badge matching the Master Final feed ad.
 */
export const BrandHeader: React.FC<BrandHeaderProps> = ({
  badgeText = 'BUILT FOR BUSINESS OWNERS',
  opacity = 1,
  translateY = 0,
  showBadge = true,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          backgroundColor: BRAND.palette.warmBg,
        }}
      >
        <Img
          src={staticFile(BRAND.assets.logoPath)}
          style={{
            height: 106,
            width: 'auto',
            objectFit: 'contain',
            // Clips near-white #F8F5F2 background to pure white, then multiplies with warmBg
            filter: 'brightness(1.035) contrast(1.05)',
            mixBlendMode: 'multiply',
          }}
        />
      </div>

      {showBadge && (
        <div
          style={{
            backgroundColor: BRAND.palette.badgeBg,
            borderRadius: 999,
            padding: '12px 24px',
            border: '1px solid rgba(211, 33, 56, 0.12)',
          }}
        >
          <span
            style={{
              fontFamily: BRAND.typography.fontFamily,
              fontWeight: BRAND.typography.weights.bold,
              fontSize: 19,
              letterSpacing: '0.09em',
              color: BRAND.palette.primaryRed,
              textTransform: 'uppercase',
              whiteSpace: 'nowrap',
            }}
          >
            {badgeText}
          </span>
        </div>
      )}
    </div>
  );
};
