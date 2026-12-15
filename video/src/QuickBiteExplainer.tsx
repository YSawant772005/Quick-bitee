import React from 'react';
import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import { TransitionSeries, linearTiming } from '@remotion/transitions';
import { fade } from '@remotion/transitions/fade';
import { slide } from '@remotion/transitions/slide';

import { Scene1Intro } from './scenes/Scene1Intro';
import { Scene2CustomerFlow } from './scenes/Scene2CustomerFlow';
import { Scene3Architecture } from './scenes/Scene3Architecture';
import { Scene4StateMachine } from './scenes/Scene4StateMachine';
import { Scene5TrackingAdmin } from './scenes/Scene5TrackingAdmin';
import { Scene6Outro } from './scenes/Scene6Outro';
import { COLORS } from './theme';

export const TOTAL_DURATION_FRAMES = 1590;

const CHIME_FRAMES = [285, 540, 825, 1080, 1335];

export const QuickBiteExplainer: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const progress = Math.min(1, Math.max(0, frame / durationInFrames));

  return (
    <AbsoluteFill>
      {/* Ambient Background Music */}
      <Audio src={staticFile('audio/bgm.wav')} volume={0.14} />

      {/* Subtle Transition Chimes */}
      {CHIME_FRAMES.map((chimeFrame) => (
        <Sequence key={chimeFrame} from={chimeFrame} durationInFrames={20}>
          <Audio src={staticFile('audio/chime.wav')} volume={0.22} />
        </Sequence>
      ))}

      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={300}>
          <Scene1Intro />
          <Sequence from={12}>
            <Audio src={staticFile('audio/vo-scene1.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={270}>
          <Scene2CustomerFlow />
          <Sequence from={10}>
            <Audio src={staticFile('audio/vo-scene2.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={300}>
          <Scene3Architecture />
          <Sequence from={10}>
            <Audio src={staticFile('audio/vo-scene3.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={270}>
          <Scene4StateMachine />
          <Sequence from={10}>
            <Audio src={staticFile('audio/vo-scene4.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: 'from-right' })}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={270}>
          <Scene5TrackingAdmin />
          <Sequence from={10}>
            <Audio src={staticFile('audio/vo-scene5.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        <TransitionSeries.Sequence durationInFrames={255}>
          <Scene6Outro />
          <Sequence from={10}>
            <Audio src={staticFile('audio/vo-scene6.wav')} volume={0.95} />
          </Sequence>
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Subtle Bottom Progress Bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          height: 6,
          background: 'rgba(15,23,42,0.15)',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${progress * 100}%`,
            background: `linear-gradient(90deg, ${COLORS.forest}, ${COLORS.emerald})`,
          }}
        />
      </div>
    </AbsoluteFill>
  );
};
