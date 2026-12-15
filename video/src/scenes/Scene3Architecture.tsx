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

const WORKERS = [
  { name: 'Payment Worker', queue: 'payment.queue', key: 'order.created', color: '#2563EB', delay: 65 },
  { name: 'Restaurant Worker', queue: 'restaurant.queue', key: 'order.paid', color: '#059669', delay: 75 },
  { name: 'Delivery Worker', queue: 'delivery.queue', key: 'order.confirmed', color: '#D97706', delay: 85 },
  { name: 'Notification Worker', queue: 'notification.queue', key: 'order.#', color: '#7C3AED', delay: 95 },
];

export const Scene3Architecture: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const box1 = spring({ frame: frame - 10, fps, config: SPRING_SMOOTH });
  const box2 = spring({ frame: frame - 22, fps, config: SPRING_SMOOTH });
  const box3 = spring({ frame: frame - 34, fps, config: SPRING_SMOOTH });
  const box4 = spring({ frame: frame - 46, fps, config: SPRING_SMOOTH });

  // Animated packet position along the pipeline
  const packetProgress = (frame % 90) / 90;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Background variant="dark" />
      <div style={{ padding: '64px 84px', height: '100%', boxSizing: 'border-box' }}>
        <SectionHeader
          eyebrow="System Architecture"
          title="Transactional Outbox & Event-Driven Workers"
          subtitle="Zero lost events: domain state and outbox messages commit in a single PostgreSQL transaction."
          dark
        />

        {/* Pipeline Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginTop: 48,
            position: 'relative',
          }}
        >
          {/* Node 1: Flutter Client */}
          <ArchNode
            progress={box1}
            title="Flutter Client"
            badge="HTTP + JWT"
            lines={['POST /api/v1/orders', 'Idempotency-Key: UUIDv4']}
            accent="#38BDF8"
          />

          <AnimatedArrow progress={packetProgress} />

          {/* Node 2: FastAPI */}
          <ArchNode
            progress={box2}
            title="FastAPI API"
            badge="202 Accepted"
            lines={['Validates & locks price', 'Single DB transaction']}
            accent="#34D399"
          />

          <AnimatedArrow progress={(packetProgress + 0.33) % 1} />

          {/* Node 3: PostgreSQL + Outbox */}
          <ArchNode
            progress={box3}
            title="PostgreSQL 16"
            badge="Transactional Outbox"
            lines={['orders + order_items', '+ outbox_events row']}
            accent="#60A5FA"
          />

          <AnimatedArrow progress={(packetProgress + 0.66) % 1} />

          {/* Node 4: RabbitMQ */}
          <ArchNode
            progress={box4}
            title="RabbitMQ 3.13"
            badge="quickbite.orders"
            lines={['Publisher Confirms', 'Topic Exchange Routing']}
            accent="#FB923C"
          />
        </div>

        {/* Fan-out to 4 Workers */}
        <div
          style={{
            marginTop: 58,
            padding: '28px 32px',
            borderRadius: 24,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid rgba(255,255,255,0.12)',
          }}
        >
          <div
            style={{
              fontSize: 20,
              fontWeight: 800,
              color: COLORS.emerald,
              letterSpacing: 1,
              textTransform: 'uppercase',
              marginBottom: 20,
            }}
          >
            4 Independent Idempotent Consumers (Select ... For Update + Deduplication)
          </div>

          <div style={{ display: 'flex', gap: 22 }}>
            {WORKERS.map((w) => {
              const wp = spring({
                frame: frame - w.delay,
                fps,
                config: SPRING_SNAPPY,
              });
              return (
                <div
                  key={w.name}
                  style={{
                    flex: 1,
                    background: 'rgba(15,23,42,0.85)',
                    borderRadius: 18,
                    padding: '20px 22px',
                    border: `1.5px solid ${w.color}`,
                    transform: `translateY(${interpolate(wp, [0, 1], [30, 0])}px)`,
                    opacity: wp,
                  }}
                >
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '4px 10px',
                      borderRadius: 8,
                      background: `${w.color}25`,
                      color: w.color,
                      fontSize: 14,
                      fontWeight: 800,
                      marginBottom: 10,
                    }}
                  >
                    {w.key}
                  </div>
                  <div style={{ fontSize: 22, fontWeight: 800, color: COLORS.white }}>
                    {w.name}
                  </div>
                  <div
                    style={{
                      marginTop: 6,
                      fontSize: 16,
                      color: COLORS.inkLight,
                      fontFamily: 'monospace',
                    }}
                  >
                    {w.queue}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ArchNode: React.FC<{
  progress: number;
  title: string;
  badge: string;
  lines: string[];
  accent: string;
}> = ({ progress, title, badge, lines, accent }) => (
  <div
    style={{
      width: 340,
      background: 'rgba(255,255,255,0.07)',
      backdropFilter: 'blur(8px)',
      borderRadius: 22,
      padding: '24px 26px',
      border: `1.5px solid ${accent}66`,
      boxShadow: `0 16px 36px rgba(0,0,0,0.3)`,
      transform: `scale(${interpolate(progress, [0, 1], [0.85, 1])})`,
      opacity: progress,
    }}
  >
    <div
      style={{
        display: 'inline-block',
        padding: '4px 12px',
        borderRadius: 999,
        background: `${accent}25`,
        color: accent,
        fontSize: 14,
        fontWeight: 800,
        marginBottom: 12,
      }}
    >
      {badge}
    </div>
    <div style={{ fontSize: 28, fontWeight: 900, color: COLORS.white }}>{title}</div>
    <div style={{ marginTop: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
      {lines.map((l) => (
        <div key={l} style={{ fontSize: 17, color: COLORS.inkLight, fontWeight: 500 }}>
          {l}
        </div>
      ))}
    </div>
  </div>
);

const AnimatedArrow: React.FC<{ progress: number }> = ({ progress }) => (
  <div style={{ width: 64, height: 24, position: 'relative', display: 'flex', alignItems: 'center' }}>
    <div style={{ width: '100%', height: 3, background: 'rgba(255,255,255,0.2)', borderRadius: 2 }} />
    <div
      style={{
        position: 'absolute',
        left: `${progress * 82}%`,
        width: 14,
        height: 14,
        borderRadius: '50%',
        background: COLORS.emerald,
        boxShadow: `0 0 14px ${COLORS.emerald}`,
      }}
    />
  </div>
);
