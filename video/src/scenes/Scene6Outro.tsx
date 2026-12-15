import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { COLORS, FONT_FAMILY, SPRING_SMOOTH, SPRING_SNAPPY } from '../theme';

const STATS = [
  { value: '11', label: 'Docker Compose Services' },
  { value: '34', label: 'Backend Pytest Passing' },
  { value: '9', label: 'Flutter Tests Passing' },
  { value: '48', label: 'Catalog Food Images' },
];

export const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const hero = spring({ frame, fps, config: SPRING_SMOOTH });
  const cta = spring({ frame: frame - 35, fps, config: SPRING_SNAPPY });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="dark" />
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px 96px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            padding: '8px 20px',
            borderRadius: 999,
            background: 'rgba(16,185,129,0.2)',
            color: COLORS.emerald,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            marginBottom: 22,
            opacity: hero,
          }}
        >
          One-Command Docker Compose Deployment
        </div>

        <div
          style={{
            fontSize: 82,
            fontWeight: 900,
            color: COLORS.white,
            letterSpacing: -2,
            lineHeight: 1.05,
            transform: `translateY(${interpolate(hero, [0, 1], [30, 0])}px)`,
            opacity: hero,
          }}
        >
          Quick<span style={{ color: COLORS.emerald }}>Bite</span>
        </div>

        <div
          style={{
            marginTop: 18,
            fontSize: 28,
            color: COLORS.inkLight,
            maxWidth: 820,
            fontWeight: 500,
            opacity: hero,
          }}
        >
          Production-grade distributed food ordering built with Flutter, FastAPI, PostgreSQL & RabbitMQ.
        </div>

        {/* Stats Grid */}
        <div
          style={{
            display: 'flex',
            gap: 28,
            marginTop: 52,
            width: '100%',
            maxWidth: 1200,
          }}
        >
          {STATS.map((s, i) => {
            const sp = spring({ frame: frame - (16 + i * 7), fps, config: SPRING_SNAPPY });
            return (
              <div
                key={s.label}
                style={{
                  flex: 1,
                  background: 'rgba(255,255,255,0.07)',
                  borderRadius: 22,
                  padding: '28px 20px',
                  border: '1px solid rgba(255,255,255,0.14)',
                  transform: `scale(${interpolate(sp, [0, 1], [0.85, 1])})`,
                  opacity: sp,
                }}
              >
                <div style={{ fontSize: 54, fontWeight: 900, color: COLORS.emerald }}>
                  {s.value}
                </div>
                <div style={{ marginTop: 8, fontSize: 18, fontWeight: 700, color: COLORS.white }}>
                  {s.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Repo Footer */}
        <div
          style={{
            marginTop: 52,
            padding: '16px 34px',
            borderRadius: 999,
            background: COLORS.emerald,
            color: COLORS.ink,
            fontSize: 22,
            fontWeight: 900,
            boxShadow: '0 16px 40px rgba(16,185,129,0.35)',
            transform: `scale(${interpolate(cta, [0, 1], [0.9, 1])})`,
            opacity: cta,
          }}
        >
          github.com/YSawant772005/Quick-bitee
        </div>
      </div>
    </AbsoluteFill>
  );
};
