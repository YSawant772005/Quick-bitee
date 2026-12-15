import React from 'react';
import { Composition } from 'remotion';
import { QuickBiteExplainer, TOTAL_DURATION_FRAMES } from './QuickBiteExplainer';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="QuickBiteExplainer"
        component={QuickBiteExplainer}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
