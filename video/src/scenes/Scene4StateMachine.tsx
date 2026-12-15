import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { Background } from '../components/Background';
import { SectionHeader } from '../components/Badge';
import { COLORS, FONT_FAMILY, SPRING_SMOOTH, SPRING_SNAPPY } from '../theme';

const STATES = [
  { label: 'PENDING', desc: 'Order accepted & saved in DB', color: '#D97706', bg: '#FEF3C7', delay: 12 },
  { label: 'PAID', desc: 'Payment worker captured funds', color: '#2563EB', bg: '#DBEAFE', delay: 26 },
  { label: 'CONFIRMED', desc: 'Restaurant accepted order', color: '#059669', bg: '#D1FAE5', delay: 40 },
  { label: 'DRIVER_ASSIGNED', desc: 'Driver + ETA assigned', color: '#005A36', bg: '#A7F3D0', delay: 54 },
];

const GUARANTEES = [
  {
    title: 'Idempotent Checkout',
    detail: 'Same Idempotency-Key replays stored 202 response; mismatched payload returns 409.',
    icon: 'KEY',
  },
  {
    title: 'Optimistic Version Lock',
    detail: 'Workers lock rows with SELECT ... FOR UPDATE and validate expected order version.',
    icon: 'LOCK',
  },
  {
    title: 'Event Deduplication',
    detail: 'processed_events unique (consumer, event_id) prevents duplicate side effects.',
    icon: 'DEDUPE',
  },
  {
    title: 'Durable Retries & Quarantine',
    detail: 'Exponential backoff (2s, 10s, 30s) before moving exhausted jobs to quarantine.',
    icon: 'RETRY',
  },
];

export const Scene4StateMachine: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const failProgress = spring({ frame: frame - 66, fps, config: SPRING_SMOOTH });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="light" />
      <div style={{ padding: '64px 84px', height: '100%', boxSizing: 'border-box' }}>
        <SectionHeader
          eyebrow="Reliability Engineering"
          title="Strict Order State Machine & Fault Tolerance"
          subtitle="Every transition is atomic, idempotent, and backed by durable retry scheduling."
        />

        {/* Happy Path States */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 28,
            gap: 16,
          }}
        >
          {STATES.map((st, idx) => {
            const p = spring({ frame: frame - st.delay, fps, config: SPRING_SNAPPY });
            return (
              <React.Fragment key={st.label}>
                <div
                  style={{
                    flex: 1,
                    background: COLORS.white,
                    borderRadius: 20,
                    padding: '22px 20px',
                    border: `2px solid ${st.color}`,
                    boxShadow: '0 14px 32px rgba(15,23,42,0.07)',
                    transform: `translateY(${interpolate(p, [0, 1], [30, 0])}px)`,
                    opacity: p,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: st.bg,
                      color: st.color,
                      fontSize: 16,
                      fontWeight: 900,
                    }}
                  >
                    {st.label}
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      fontSize: 18,
                      fontWeight: 600,
                      color: COLORS.inkMuted,
                      lineHeight: 1.35,
                    }}
                  >
                    {st.desc}
                  </div>
                </div>
                {idx < STATES.length - 1 && (
                  <div
                    style={{
                      fontSize: 32,
                      fontWeight: 900,
                      color: COLORS.forest,
                      opacity: p,
                    }}
                  >
                    →
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Failure Branch Pill */}
        <div
          style={{
            marginTop: 20,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
            padding: '10px 20px',
            borderRadius: 14,
            background: COLORS.redLight,
            border: `1.5px solid ${COLORS.red}44`,
            color: COLORS.red,
            fontSize: 18,
            fontWeight: 800,
            opacity: failProgress,
            transform: `translateY(${interpolate(failProgress, [0, 1], [15, 0])}px)`,
          }}
        >
          <span>Terminal Failure States:</span>
          <span>PENDING → PAYMENT_FAILED</span>
          <span>·</span>
          <span>PAID / CONFIRMED → FAILED (Quarantined after retries)</span>
        </div>

        {/* 4 Reliability Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            marginTop: 34,
          }}
        >
          {GUARANTEES.map((g, idx) => {
            const gp = spring({ frame: frame - (75 + idx * 10), fps, config: SPRING_SMOOTH });
            return (
              <div
                key={g.title}
                style={{
                  background: COLORS.white,
                  borderRadius: 20,
                  padding: '24px 28px',
                  border: `1.5px solid ${COLORS.border}`,
                  boxShadow: '0 12px 28px rgba(15,23,42,0.05)',
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 18,
                  transform: `translateY(${interpolate(gp, [0, 1], [24, 0])}px)`,
                  opacity: gp,
                }}
              >
                <div
                  style={{
                    minWidth: 68,
                    height: 44,
                    borderRadius: 12,
                    background: COLORS.forest,
                    color: COLORS.white,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 14,
                    fontWeight: 900,
                    letterSpacing: 0.8,
                  }}
                >
                  {g.icon}
                </div>
                <div>
                  <div style={{ fontSize: 23, fontWeight: 800, color: COLORS.ink }}>
                    {g.title}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 18,
                      color: COLORS.inkMuted,
                      lineHeight: 1.4,
                    }}
                  >
                    {g.detail}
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
