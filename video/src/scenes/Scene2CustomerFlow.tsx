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

const SCREENS = [
  {
    src: 'assets/02-home.png',
    title: '1. Restaurant Discovery',
    desc: '8 seeded restaurants, 40 dishes, instant search & cuisine catalog.',
    delay: 12,
  },
  {
    src: 'assets/03-menu.png',
    title: '2. Menu & Dish Photos',
    desc: '48 local catalog images, single-restaurant cart guard & live badge.',
    delay: 26,
  },
  {
    src: 'assets/04-cart.png',
    title: '3. Cart & Idempotent Checkout',
    desc: 'Minor-unit integer math + UUID Idempotency-Key retry protection.',
    delay: 40,
  },
];

export const Scene2CustomerFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="light" />
      <div style={{ padding: '64px 84px', height: '100%', boxSizing: 'border-box' }}>
        <SectionHeader
          eyebrow="Customer Journey"
          title="Seamless Ordering from Browse to Checkout"
          subtitle="Built in Flutter for Web & Android with Riverpod state management and GoRouter navigation."
        />

        <div
          style={{
            display: 'flex',
            gap: 36,
            marginTop: 28,
            alignItems: 'stretch',
            justifyContent: 'space-between',
          }}
        >
          {SCREENS.map((screen) => {
            const p = spring({
              frame: frame - screen.delay,
              fps,
              config: SPRING_SMOOTH,
            });
            const y = interpolate(p, [0, 1], [60, 0]);
            return (
              <div
                key={screen.title}
                style={{
                  flex: 1,
                  background: COLORS.white,
                  borderRadius: 24,
                  padding: 18,
                  border: `1.5px solid ${COLORS.border}`,
                  boxShadow: '0 20px 44px rgba(15,23,42,0.08)',
                  transform: `translateY(${y}px)`,
                  opacity: p,
                  display: 'flex',
                  flexDirection: 'column',
                }}
              >
                {/* Browser Frame Header */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    paddingBottom: 12,
                    borderBottom: `1px solid ${COLORS.border}`,
                    marginBottom: 12,
                  }}
                >
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#EF4444' }} />
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#F59E0B' }} />
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: '#10B981' }} />
                  <span
                    style={{
                      marginLeft: 8,
                      fontSize: 13,
                      color: COLORS.inkLight,
                      fontWeight: 600,
                    }}
                  >
                    localhost:8088
                  </span>
                </div>

                {/* Screenshot */}
                <div
                  style={{
                    height: 410,
                    borderRadius: 14,
                    overflow: 'hidden',
                    border: `1px solid ${COLORS.border}`,
                    background: '#F8FAFC',
                  }}
                >
                  <Img
                    src={staticFile(screen.src)}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      objectPosition: 'top center',
                    }}
                  />
                </div>

                {/* Caption */}
                <div style={{ marginTop: 18 }}>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: COLORS.forest,
                    }}
                  >
                    {screen.title}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 18,
                      color: COLORS.inkMuted,
                      lineHeight: 1.4,
                      fontWeight: 500,
                    }}
                  >
                    {screen.desc}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};
