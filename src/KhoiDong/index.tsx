import React from "react";
import { AbsoluteFill, Series } from "remotion";
import { Scene1 } from "./Scene1";
import { Scene2 } from "./Scene2";
import { SCENE3_FRAMES, SCENE4_FRAMES, Scene3, Scene4 } from "./Scene34";
import { SCENE5_FRAMES, Scene5 } from "./Scene5";

const S1 = 600; // 20 giây
const S2 = 900; // 30 giây

export const KHOI_DONG_FRAMES = S1 + S2 + SCENE3_FRAMES + SCENE4_FRAMES + SCENE5_FRAMES;

/** Video khởi động tiết học: tình huống "phép cộng kì lạ" với lệnh input() */
export const KhoiDong: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: "black" }}>
      <Series>
        <Series.Sequence durationInFrames={S1}>
          <Scene1 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={S2}>
          <Scene2 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE3_FRAMES}>
          <Scene3 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE4_FRAMES}>
          <Scene4 />
        </Series.Sequence>
        <Series.Sequence durationInFrames={SCENE5_FRAMES}>
          <Scene5 />
        </Series.Sequence>
      </Series>
    </AbsoluteFill>
  );
};
