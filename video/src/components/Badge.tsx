import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONT_FAMILY, SPRING_SMOOTH } from '../theme';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  dark = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({ frame, fps, config: SPRING_SMOOTH });
  const translateY = interpolate(progress, [0, 1], [24, 0]);
  const opacity = interpolate(progress, [0, 1], [0, 1]);

  return (
    <div
      style={{
        transform: `translateY(${translateY}px)`,
        opacity,
        fontFamily: FONT_FAMILY,
        marginBottom: 28,
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 8,
          padding: '6px 16px',
          borderRadius: 999,
          background: dark ? 'rgba(16,185,129,0.18)' : COLORS.emeraldLight,
          color: dark ? COLORS.emerald : COLORS.forest,
          fontSize: 16,
          fontWeight: 800,
          letterSpacing: 1.2,
          textTransform: 'uppercase',
          marginBottom: 12,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: '50%',
            background: dark ? COLORS.emerald : COLORS.forest,
          }}
        />
        {eyebrow}
      </div>
      <div
        style={{
          fontSize: 52,
          fontWeight: 900,
          lineHeight: 1.1,
          color: dark ? COLORS.white : COLORS.ink,
          letterSpacing: -1,
        }}
      >
        {title}
      </div>
      {subtitle && (
        <div
          style={{
            marginTop: 10,
            fontSize: 22,
            color: dark ? COLORS.inkLight : COLORS.inkMuted,
            fontWeight: 500,
            maxWidth: 960,
          }}
        >
          {subtitle}
        </div>
      )}
    </div>
  );
};
