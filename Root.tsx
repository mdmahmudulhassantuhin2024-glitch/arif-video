import React from 'react';
import {AbsoluteFill, Audio, Composition, Sequence, staticFile} from 'remotion';
import {FPS, H, SCENES, TOTAL, W} from './data';
import {Captions, SceneCtx, fontFamily} from './ui';
import {S1, S2a, S2b, S3, S4a, S4b, S4c, S4d, S5a, S5b, S5c, S5d, S6} from './Scenes';

const MAP: any = {s1: S1, s2a: S2a, s2b: S2b, s3: S3, s4a: S4a, s4b: S4b, s4c: S4c, s4d: S4d, s5a: S5a, s5b: S5b, s5c: S5c, s5d: S5d, s6: S6};

const Video: React.FC = () => (
  <AbsoluteFill style={{background: '#000', fontFamily}}>
    <Audio src={staticFile('voice.mp3')} />
    {SCENES.map((sc) => {
      const from = Math.round(sc.s * FPS);
      const dur = Math.round(sc.e * FPS) - from;
      const C = MAP[sc.id];
      return (
        <Sequence key={sc.id} from={from} durationInFrames={dur}>
          <SceneCtx.Provider value={from / FPS}><C /></SceneCtx.Provider>
        </Sequence>
      );
    })}
    <Captions />
  </AbsoluteFill>
);

export const Root: React.FC = () => <Composition id="Main" component={Video} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />;
