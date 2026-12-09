import React from 'react';
import {Composition} from 'remotion';
import {Mindset} from './Mindset';

export const Root: React.FC = () => (
  <Composition id="Mindset" component={Mindset} durationInFrames={296} fps={30} width={720} height={1280} />
);
