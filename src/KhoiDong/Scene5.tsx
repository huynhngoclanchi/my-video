import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, clamp, useAppear } from "./ui";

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
        padding: "34px 44px",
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
      <div style={{ fontSize: 50, lineHeight: 1.4, color: "white" }}>{children}</div>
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

/** CẢNH 5 (20 giây): nền tối, 2 câu hỏi — không giải thích */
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
        padding: "80px 130px",
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 30,
          marginBottom: 56,
          opacity: head,
          transform: `translateY(${(1 - head) * -30}px)`,
        }}
      >
        <div style={{ fontSize: 90, transform: `scale(${pulse})` }}>🤔</div>
        <div style={{ fontSize: 64, fontWeight: 900, color: "white" }}>
          Em hãy suy nghĩ và trả lời
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <Question from={40} n={1} color={C.yellow}>
          Chương trình đã dùng lệnh nào để nhận dữ liệu từ bàn phím? Lệnh đó có cú pháp và chức năng như thế nào?
        </Question>
        <Question from={110} n={2} color="#7fd1ff">
          Cùng là 12 và 5, vì sao <Code>print(12 + 5)</Code> ra <b>17</b> mà chương trình lại ra <b>125</b>?
        </Question>
      </div>
    </AbsoluteFill>
  );
};
