import React from 'react';
import {Composition} from 'remotion';
import {TestVideo} from './TestVideo';
import {BlogIntro} from './BlogIntro';
import {AiModelsRetiring} from './AiModelsRetiring';

export const Root: React.FC = () => {
  return (
    <>
      <Composition
        id="TestVideo"
        component={TestVideo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="BlogIntro"
        component={BlogIntro}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="AiModelsRetiring"
        component={AiModelsRetiring}
        durationInFrames={900}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
