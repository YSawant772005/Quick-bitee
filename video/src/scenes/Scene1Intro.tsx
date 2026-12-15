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
import { COLORS, FONT_FAMILY, SPRING_SMOOTH, SPRING_SNAPPY } from '../theme';

const STACK_PILLS = [
  { label: 'Flutter Web & Mobile', color: '#0284C7', bg: '#E0F2FE' },
  { label: 'FastAPI + Python 3.11', color: '#059669', bg: '#D1FAE5' },
  { label: 'PostgreSQL 16', color: '#2563EB', bg: '#DBEAFE' },
  { label: 'RabbitMQ + Outbox', color: '#EA580C', bg: '#FFEDD5' },
];

const FOOD_CARDS = [
  {
    src: 'assets/dish-chicken-biryani.jpg',
    title: 'Hyderabadi Dum Biryani',
    tag: '₹320',
    x: 1120,
    y: 120,
    rot: -5,
    delay: 10,
  },
  {
    src: 'assets/dish-margherita.jpg',
    title: 'Margherita di Bufala',
    tag: '₹299',
    x: 1460,
    y: 260,
    rot: 6,
    delay: 18,
  },
  {
    src: 'assets/dish-cheeseburger.jpg',
    title: 'Classic Cheeseburger',
    tag: '₹199',
    x: 1180,
    y: 520,
    rot: 4,
    delay: 26,
  },
  {
    src: 'assets/dish-butter-chicken.jpg',
    title: 'Butter Chicken + Naan',
    tag: '₹360',
    x: 1490,
    y: 630,
    rot: -4,
    delay: 34,
  },
];

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoScale = spring({ frame, fps, config: SPRING_SNAPPY });
  const titleProgress = spring({ frame: frame - 8, fps, config: SPRING_SMOOTH });
  const subProgress = spring({ frame: frame - 18, fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="light" />

      <div
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          padding: '80px 96px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        {/* Left Hero Column */}
        <div style={{ maxWidth: 880, zIndex: 2 }}>
          {/* Brand Mark */}
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 16,
              transform: `scale(${logoScale})`,
              transformOrigin: 'left center',
              marginBottom: 28,
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 20,
                background: `linear-gradient(135deg, ${COLORS.forest}, ${COLORS.emerald})`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 16px 32px rgba(0,90,54,0.28)',
              }}
            >
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
                <path
                  d="M11 9H9V2H7v7H5V2H3v7c0 2.12 1.66 3.84 3.75 3.97V22h2.5v-9.03C11.34 12.84 13 11.12 13 9V2h-2v7zm5-3v8h2.5v8H21V2c-2.76 0-5 2.24-5 4z"
                  fill="white"
                />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontSize: 20,
                  fontWeight: 800,
                  color: COLORS.forest,
                  letterSpacing: 1.8,
                  textTransform: 'uppercase',
                }}
              >
                Project Walkthrough
              </div>
              <div style={{ fontSize: 16, color: COLORS.inkMuted, fontWeight: 600 }}>
                Architecture · Reliability · Full-Stack UI
              </div>
            </div>
          </div>

          {/* Main Title */}
          <div
            style={{
              fontSize: 108,
              fontWeight: 900,
              lineHeight: 0.98,
              letterSpacing: -3,
              color: COLORS.ink,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [40, 0])}px)`,
              opacity: titleProgress,
            }}
          >
            Quick<span style={{ color: COLORS.forest }}>Bite</span>
          </div>

          {/* Subtitle */}
          <div
            style={{
              marginTop: 24,
              fontSize: 34,
              lineHeight: 1.35,
              fontWeight: 600,
              color: COLORS.inkMuted,
              maxWidth: 780,
              transform: `translateY(${interpolate(subProgress, [0, 1], [30, 0])}px)`,
              opacity: subProgress,
            }}
          >
            A fault-tolerant, event-driven food delivery platform with{' '}
            <span style={{ color: COLORS.ink, fontWeight: 800 }}>
              transactional outbox
            </span>
            ,{' '}
            <span style={{ color: COLORS.ink, fontWeight: 800 }}>
              idempotent checkout
            </span>
            , and{' '}
            <span style={{ color: COLORS.ink, fontWeight: 800 }}>
              real-time order tracking
            </span>
            .
          </div>

          {/* Tech Stack Pills */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: 14,
              marginTop: 42,
            }}
          >
            {STACK_PILLS.map((pill, idx) => {
              const p = spring({
                frame: frame - (28 + idx * 6),
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={pill.label}
                  style={{
                    padding: '12px 22px',
                    borderRadius: 999,
                    background: pill.bg,
                    color: pill.color,
                    fontSize: 20,
                    fontWeight: 800,
                    border: `1.5px solid ${pill.color}25`,
                    transform: `translateY(${interpolate(p, [0, 1], [20, 0])}px) scale(${interpolate(p, [0, 1], [0.9, 1])})`,
                    opacity: p,
                    boxShadow: '0 6px 16px rgba(15,23,42,0.06)',
                  }}
                >
                  {pill.label}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Floating Food Photography Collage */}
        {FOOD_CARDS.map((card, i) => {
          const cardSpring = spring({
            frame: frame - card.delay,
            fps,
            config: SPRING_SMOOTH,
          });
          const floatY = Math.sin((frame + i * 22) * 0.06) * 8;
          return (
            <div
              key={card.title}
              style={{
                position: 'absolute',
                left: card.x,
                top: card.y + floatY,
                width: 310,
                background: COLORS.white,
                borderRadius: 24,
                padding: 12,
                boxShadow: '0 24px 48px rgba(15,23,42,0.14)',
                border: `1px solid ${COLORS.border}`,
                transform: `rotate(${card.rot}deg) scale(${interpolate(cardSpring, [0, 1], [0.7, 1])})`,
                opacity: cardSpring,
              }}
            >
              <div
                style={{
                  width: '100%',
                  height: 190,
                  borderRadius: 16,
                  overflow: 'hidden',
                  position: 'relative',
                }}
              >
                <Img
                  src={staticFile(card.src)}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <div
                  style={{
                    position: 'absolute',
                    top: 10,
                    right: 10,
                    background: COLORS.forest,
                    color: COLORS.white,
                    padding: '4px 12px',
                    borderRadius: 999,
                    fontSize: 16,
                    fontWeight: 800,
                  }}
                >
                  {card.tag}
                </div>
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 18,
                  fontWeight: 800,
                  color: COLORS.ink,
                  padding: '0 4px',
                }}
              >
                {card.title}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
