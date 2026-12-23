import React from 'react';
import {Composition} from 'remotion';
import {Reel} from './Reel';

export const RemotionRoot=()=> (
  <Composition
    id="NOVYRA_REEL"
    component={Reel}
    durationInFrames={1350}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      headline:'Your website is your first impression.',
      subheadline:'Make it clear. Make it memorable. Make customers trust your business.',
      brand:'NOVYRA DIGITAL STUDIO',
      theme:'luxury',
      audioSrc:'',
      durationSeconds:45
    }}
    calculateMetadata={({props})=>({
      durationInFrames:Math.max(1,Number(props.durationSeconds||45))*30
    })}
  />
);
