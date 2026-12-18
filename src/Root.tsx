import { Composition } from "remotion";
import { Scene } from "./Scene";
import { Brain100 } from "./brain/Brain100";
import { BrainThumb } from "./brain/Thumb";
import { Leaders } from "./leaders/Leaders";
import { LeadersThumb } from "./leaders/Thumb";
import { DURATION as LEADERS_DURATION, FPS as LEADERS_FPS } from "./leaders/timeline";
import { DURATION, FPS } from "./brain/timeline";
import { JetEngine } from "./jet/JetEngine";
import { JetThumb } from "./jet/Thumb";
import { DURATION as JET_DURATION, FPS as JET_FPS } from "./jet/timeline";

export const Root = () => (
  <>
    <Composition
      id="Scene"
      component={Scene}
      durationInFrames={150}
      fps={30}
      width={1920}
      height={1080}
    />
    <Composition
      id="Brain100"
      component={Brain100}
      durationInFrames={Math.round(DURATION * FPS)}
      fps={FPS}
      width={1080}
      height={1920}
    />
    <Composition id="BrainThumb" component={BrainThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="LeadersThumb" component={LeadersThumb} durationInFrames={1} fps={30} width={1080} height={1920} />
    <Composition id="Leaders" component={Leaders} durationInFrames={Math.round(LEADERS_DURATION * LEADERS_FPS)} fps={LEADERS_FPS} width={1080} height={1920} />
    <Composition
      id="JetThumb"
      component={JetThumb}
      durationInFrames={1}
      fps={30}
      width={1080}
      height={1920}
    />
    <Composition
      id="JetEngine"
      component={JetEngine}
      durationInFrames={Math.round(JET_DURATION * JET_FPS)}
      fps={JET_FPS}
      width={1080}
      height={1920}
    />
  </>
);
