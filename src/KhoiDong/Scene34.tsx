import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { Voice } from "./Voice";
import { C, FONT, Highlight, SceneTag, ScreenView, Subtitle, clamp, useAppear } from "./ui";

const Callout: React.FC<{ from: number; text: string; color?: string; x: number; y: number; size?: number }> = ({
  from,
  text,
  color = C.accent,
  x,
  y,
  size = 64,
}) => {
  const frame = useCurrentFrame();
  const p = useAppear(from, 9);
  if (frame < from) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        fontFamily: FONT,
        fontWeight: 900,
        fontSize: size,
        color: "white",
        background: color,
        padding: "14px 34px",
        borderRadius: 20,
        transform: `scale(${p}) rotate(${(1 - p) * -12 - 3}deg)`,
        boxShadow: "0 16px 30px rgba(0,0,0,0.25)",
        whiteSpace: "nowrap",
      }}
    >
      {text}
    </div>
  );
};

const Chip: React.FC<{ from: number; to: number; text: string }> = ({ from, to, text }) => {
  const frame = useCurrentFrame();
  const o = interpolate(frame, [from, from + 8, to - 8, to], [0, 1, 1, 0], clamp);
  if (frame < from || frame > to) return null;
  return (
    <div
      style={{
        position: "absolute",
        right: 140,
        top: 150,
        opacity: o,
        fontFamily: FONT,
        fontSize: 46,
        fontWeight: 800,
        background: C.yellow,
        color: C.ink,
        padding: "14px 30px",
        borderRadius: 16,
        boxShadow: "0 10px 24px rgba(0,0,0,0.2)",
      }}
    >
      ⌨️ {text}
    </div>
  );
};

/** CẢNH 3 (20 giây): chạy chương trình, nhập 12 và 5 → ra 125 */
export const SCENE3_FRAMES = 600;
export const Scene3: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PLAY = 12 * fps; // phát video gốc giây 54 → 66
  // phóng to dần vào dòng kết quả khi dừng hình
  const z = interpolate(frame, [PLAY, PLAY + 30], [0, 1], { ...clamp });
  const scale = 2.0 + z * 1.6;
  const fx = 380 + z * (190 - 380);
  const fy = 190 + z * (268 - 190);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <SceneTag label="Chạy chương trình: nhập 12 rồi 5" />
      <div style={{ position: "absolute", left: 110, top: 120 }}>
        <Sequence durationInFrames={PLAY} layout="none">
          <ScreenView width={1700} height={680} fx={fx} fy={fy} scale={scale} video={{ trimBefore: 54 * fps }} />
        </Sequence>
        <Sequence from={PLAY} layout="none">
          <ScreenView width={1700} height={680} fx={fx} fy={fy} scale={scale} image="ketqua125.png">
            <Highlight x={52} y={265} w={265} h={26} from={30} />
          </ScreenView>
        </Sequence>
      </div>
      <Chip from={Math.round(3.5 * fps)} to={Math.round(6.5 * fps)} text="Nhập: 12" />
      <Chip from={Math.round(7 * fps)} to={Math.round(9.5 * fps)} text="Nhập: 5" />
      <Callout from={PLAY + 50} text="125 ?!" x={1380} y={580} size={110} />
      <Subtitle
        speaker="Lớp trưởng"
        text="Ủa? Lớp mình có hơn 30 bạn thôi mà sao ra 125?"
        from={PLAY + 70}
        to={SCENE3_FRAMES}
      />
      <Voice id="lt2" from={PLAY + 72} />
    </AbsoluteFill>
  );
};

/** CẢNH 4 (22,5 giây): thử print(12 + 5) trong Python Shell → 17 */
export const SCENE4_FRAMES = 675;
export const Scene4: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const PLAY = Math.round(17.5 * fps); // video gốc giây 68 → 85,5
  const z = interpolate(frame, [PLAY, PLAY + 30], [0, 1], clamp);
  const scale = 2.2 + z * 1.2;
  const fx = 330 + z * (200 - 330);
  const fy = 130 + z * (144 - 130);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <SceneTag label="Thử gõ thẳng trong Python Shell" />
      <div style={{ position: "absolute", left: 110, top: 120 }}>
        <Sequence durationInFrames={PLAY} layout="none">
          <ScreenView width={1700} height={680} fx={fx} fy={fy} scale={scale} video={{ trimBefore: 68 * fps }}>
            <Highlight x={40} y={123} w={345} h={22} from={Math.round(13.5 * fps)} color={C.blue} />
          </ScreenView>
        </Sequence>
        <Sequence from={PLAY} layout="none">
          <ScreenView width={1700} height={680} fx={fx} fy={fy} scale={scale} image="ketqua17.png">
            <Highlight x={40} y={143} w={228} h={22} from={20} color={C.green} />
          </ScreenView>
        </Sequence>
      </div>
      <Callout from={PLAY + 30} text="17 ✓" x={1440} y={520} size={110} color={C.green} />
      <Callout from={PLAY + 60} text="Lúc nãy: 125 ✗" x={1300} y={700} size={56} color={C.accent} />
      <Subtitle
        speaker="Lớp trưởng"
        text="Gõ thẳng thì ra 17, đúng mà. Sao nhập từ bàn phím lại sai?"
        from={PLAY + 15}
        to={SCENE4_FRAMES}
      />
      <Voice id="lt3" from={PLAY + 17} />
    </AbsoluteFill>
  );
};
