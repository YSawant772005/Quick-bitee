import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { COLORS, FONT_FAMILY } from '../theme';

interface BackgroundProps {
  variant?: 'light' | 'dark';
}

export const Background: React.FC<BackgroundProps> = ({ variant = 'light' }) => {
  const frame = useCurrentFrame();
  const drift1 = interpolate(frame, [0, 300], [0, 40], { extrapolateRight: 'extend' });
  const drift2 = interpolate(frame, [0, 300], [0, -35], { extrapolateRight: 'extend' });

  const isDark = variant === 'dark';

  return (
    <AbsoluteFill
      style={{
        background: isDark
          ? `radial-gradient(circle at 20% 20%, #064E3B 0%, ${COLORS.ink} 65%)`
          : `linear-gradient(135deg, ${COLORS.cream} 0%, #F1F7F4 50%, #FFF7ED 100%)`,
        fontFamily: FONT_FAMILY,
        overflow: 'hidden',
      }}
    >
      {/* Subtle architectural dot grid */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: isDark
            ? 'radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)'
            : 'radial-gradient(rgba(0,90,54,0.08) 1.5px, transparent 1.5px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* Ambient floating gradient orb 1 */}
      <div
        style={{
          position: 'absolute',
          top: -160 + drift1,
          right: -120,
          width: 560,
          height: 560,
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(16,185,129,0) 70%)'
            : 'radial-gradient(circle, rgba(16,185,129,0.16) 0%, rgba(16,185,129,0) 70%)',
        }}
      />

      {/* Ambient floating gradient orb 2 */}
      <div
        style={{
          position: 'absolute',
          bottom: -180 + drift2,
          left: -140,
          width: 620,
          height: 620,
          borderRadius: '50%',
          background: isDark
            ? 'radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(245,158,11,0) 70%)'
            : 'radial-gradient(circle, rgba(245,158,11,0.14) 0%, rgba(245,158,11,0) 70%)',
        }}
      />
    </AbsoluteFill>
  );
};
