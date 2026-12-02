import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, clamp, useAppear } from "./ui";
import { Voice } from "./Voice";

/** Thời gian cho học sinh suy nghĩ (giây) – đổi số này để tăng/giảm */
export const THINK_SECONDS = 60;
const INTRO = 16 * 30; // 16 giây đầu: hiện và cô đọc 2 câu hỏi
const OUTRO = 3 * 30; // 3 giây cuối: "Hết giờ"
export const SCENE5_FRAMES = INTRO + THINK_SECONDS * 30 + OUTRO;

const Question: React.FC<{ from: number; n: number; children: React.ReactNode; color: string }> = ({
  from,
  n,
  children,
  color,
}) => {
  const p = useAppear(from, 15);
  return (
    <div
      style={{
        display: "flex",
        gap: 34,
        alignItems: "flex-start",
        background: "rgba(255,255,255,0.06)",
        border: `2px solid ${color}55`,
        borderLeft: `14px solid ${color}`,
        borderRadius: 24,
        padding: "30px 44px",
        opacity: p,
        transform: `translateX(${(1 - p) * 120}px)`,
      }}
    >
      <div
        style={{
          flex: "0 0 auto",
          fontWeight: 900,
          fontSize: 44,
          color: C.dark,
          background: color,
          borderRadius: 14,
          padding: "6px 22px",
        }}
      >
        Câu {n}
      </div>
      <div style={{ fontSize: 48, lineHeight: 1.4, color: "white" }}>{children}</div>
    </div>
  );
};

const Code: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span
    style={{
      fontFamily: "'JetBrains Mono', monospace",
      color: C.yellow,
      background: "rgba(255,207,74,0.12)",
      padding: "0 10px",
      borderRadius: 8,
    }}
  >
    {children}
  </span>
);

/** Đồng hồ đếm ngược thời gian suy nghĩ */
const Countdown: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const total = THINK_SECONDS * fps;
  const t = frame - INTRO;
  const appear = useAppear(INTRO - 20, 15);
  const remain = Math.max(0, Math.ceil((total - t) / fps));
  const progress = interpolate(t, [0, total], [1, 0], clamp);
  const done = t >= total;
  const urgent = remain <= 10 && !done;
  const color = done ? C.green : urgent ? C.accent : "#7fd1ff";
  const R = 62;
  const L = 2 * Math.PI * R;
  const beat = urgent ? 1 + 0.06 * Math.max(0, Math.sin(((t % fps) / fps) * Math.PI)) : 1;
  return (
    <div
      style={{
        position: "absolute",
        left: 130,
        right: 130,
        bottom: 60,
        display: "flex",
        alignItems: "center",
        gap: 36,
        opacity: appear,
        transform: `translateY(${(1 - appear) * 40}px)`,
      }}
    >
      <div style={{ position: "relative", width: 150, height: 150, transform: `scale(${beat})` }}>
        <svg width={150} height={150} viewBox="0 0 150 150">
          <circle cx={75} cy={75} r={R} stroke="rgba(255,255,255,0.15)" strokeWidth={12} fill="none" />
          <circle
            cx={75}
            cy={75}
            r={R}
            stroke={color}
            strokeWidth={12}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={L}
            strokeDashoffset={L * (1 - progress)}
            transform="rotate(-90 75 75)"
          />
        </svg>
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: done ? 60 : 56,
            fontWeight: 900,
            color: "white",
          }}
        >
          {done ? "✓" : remain}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 40, fontWeight: 800, color }}>
          {done ? "Hết giờ! Cùng chia sẻ câu trả lời nhé!" : "Thời gian suy nghĩ"}
        </div>
        <div style={{ fontSize: 30, color: "rgba(255,255,255,0.7)", marginTop: 6 }}>
          {done ? "Mời các nhóm trình bày ý kiến." : "Thảo luận với bạn bên cạnh và ghi câu trả lời vào vở."}
        </div>
        <div style={{ height: 14, background: "rgba(255,255,255,0.12)", borderRadius: 99, marginTop: 18 }}>
          <div style={{ height: 14, width: `${progress * 100}%`, background: color, borderRadius: 99 }} />
        </div>
      </div>
    </div>
  );
};

/** CẢNH 5: nền tối, 2 câu hỏi + đồng hồ đếm ngược — không giải thích */
export const Scene5: React.FC = () => {
  const frame = useCurrentFrame();
  const fade = interpolate(frame, [0, 20], [0, 1], clamp);
  const head = useAppear(10, 14);
  const pulse = 1 + 0.08 * Math.sin(frame / 8);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 0%, #1d2b4f, ${C.dark})`,
        fontFamily: FONT,
        opacity: fade,
        padding: "64px 130px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 30,
          marginBottom: 40,
          opacity: head,
          transform: `translateY(${(1 - head) * -30}px)`,
        }}
      >
        <div style={{ fontSize: 84, transform: `scale(${pulse})` }}>🤔</div>
        <div style={{ fontSize: 60, fontWeight: 900, color: "white" }}>Em hãy suy nghĩ và trả lời</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 36 }}>
        <Question from={30} n={1} color={C.yellow}>
          Chương trình đã dùng lệnh nào để nhận dữ liệu từ bàn phím? Lệnh đó có cú pháp và chức năng như thế nào?
        </Question>
        <Question from={225} n={2} color="#7fd1ff">
          Cùng là 12 và 5, vì sao <Code>print(12 + 5)</Code> ra <b>17</b> mà chương trình lại ra <b>125</b>?
        </Question>
      </div>
      <Countdown />
      <Voice id="cau1" from={30} />
      <Voice id="cau2" from={235} />
    </AbsoluteFill>
  );
};
