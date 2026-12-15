import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { SectionHeader } from '../components/Badge';
import { COLORS, FONT_FAMILY, SPRING_SMOOTH } from '../theme';

const METRICS = [
  { label: 'Load Benchmark', value: '100 Orders / 0 Fails', accent: COLORS.forest },
  { label: 'p95 Checkout (3 Workers)', value: '749 ms', accent: COLORS.blue },
  { label: 'Outbox Backlog', value: '0 Pending', accent: COLORS.emerald },
];

export const Scene5TrackingAdmin: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const leftCard = spring({ frame: frame - 12, fps, config: SPRING_SMOOTH });
  const rightCard = spring({ frame: frame - 26, fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="light" />
      <div style={{ padding: '56px 84px', height: '100%', boxSizing: 'border-box' }}>
        <SectionHeader
          eyebrow="Observability & Control"
          title="Live Order Tracking & Admin Analytics Dashboard"
          subtitle="Customers track every persisted transition while admins inspect real-time pipeline health."
        />

        {/* KPI Strip */}
        <div style={{ display: 'flex', gap: 22, marginBottom: 24 }}>
          {METRICS.map((m, idx) => {
            const mp = spring({ frame: frame - (8 + idx * 8), fps, config: SPRING_SMOOTH });
            return (
              <div
                key={m.label}
                style={{
                  flex: 1,
                  background: COLORS.white,
                  borderRadius: 16,
                  padding: '16px 22px',
                  border: `1.5px solid ${COLORS.border}`,
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  opacity: mp,
                  transform: `translateY(${interpolate(mp, [0, 1], [18, 0])}px)`,
                }}
              >
                <span style={{ fontSize: 18, fontWeight: 700, color: COLORS.inkMuted }}>
                  {m.label}
                </span>
                <span style={{ fontSize: 22, fontWeight: 900, color: m.accent }}>
                  {m.value}
                </span>
              </div>
            );
          })}
        </div>

        {/* Side-by-Side Screenshots */}
        <div style={{ display: 'flex', gap: 32, height: 550 }}>
          {/* Left: Order Tracking */}
          <div
            style={{
              flex: 1,
              background: COLORS.white,
              borderRadius: 22,
              padding: 18,
              border: `1.5px solid ${COLORS.border}`,
              boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
              transform: `translateX(${interpolate(leftCard, [0, 1], [-40, 0])}px)`,
              opacity: leftCard,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.forest, marginBottom: 10 }}>
              Live Order Tracking & Driver Card
            </div>
            <div
              style={{
                flex: 1,
                borderRadius: 14,
                overflow: 'hidden',
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <Img
                src={staticFile('assets/07-order-tracking.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          </div>

          {/* Right: Admin Dashboard */}
          <div
            style={{
              flex: 1,
              background: COLORS.white,
              borderRadius: 22,
              padding: 18,
              border: `1.5px solid ${COLORS.border}`,
              boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
              transform: `translateX(${interpolate(rightCard, [0, 1], [40, 0])}px)`,
              opacity: rightCard,
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.ink, marginBottom: 10 }}>
              Read-Only Admin Operations Overview
            </div>
            <div
              style={{
                flex: 1,
                borderRadius: 14,
                overflow: 'hidden',
                border: `1px solid ${COLORS.border}`,
              }}
            >
              <Img
                src={staticFile('assets/10-admin.png')}
                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }}
              />
            </div>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
