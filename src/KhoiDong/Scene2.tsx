import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT, MONO, SceneTag, ScreenView, clamp } from "./ui";

export const SCENE2_RATE = 1.35; // tua nhanh nhẹ đoạn gõ code (40,5 giây → 30 giây)

const CODE = [
  'a=input("số bạn tổ 1: ")',
  'b=input("số bạn tổ 2: ")',
  'print("Tổng số bạn đăng ký: ", a+b)',
];

// Mốc thời gian gõ trong video gốc (giây) → tỉ lệ dòng đã gõ xong
const LINE_TIMES: [number, number][] = [
  [0.5, 12],
  [13.5, 24],
  [25.5, 40],
];

const colorize = (line: string) => {
  // tô màu đơn giản: hàm (tím), chuỗi (xanh lá), còn lại (đậm)
  const parts: { t: string; c: string }[] = [];
  const re = /(input|print)|("[^"]*"?)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(line))) {
    if (m.index > last) parts.push({ t: line.slice(last, m.index), c: C.ink });
    parts.push({ t: m[0], c: m[1] ? C.purple : C.green });
    last = m.index + m[0].length;
  }
  if (last < line.length) parts.push({ t: line.slice(last), c: C.ink });
  return parts;
};

/** CẢNH 2 (30 giây): lớp trưởng gõ 3 dòng lệnh */
export const Scene2: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const srcT = (frame / fps) * SCENE2_RATE;
  const blink = Math.floor(frame / 15) % 2 === 0;

  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <SceneTag label="Lớp trưởng viết chương trình Python" />
      <div style={{ position: "absolute", left: 110, top: 120 }}>
        <ScreenView
          width={1700}
          height={330}
          fx={330}
          fy={72}
          scale={2.5}
          video={{ trimBefore: 0, trimAfter: Math.round(41 * fps), playbackRate: SCENE2_RATE }}
        />
      </div>
      {/* bảng code phóng to */}
      <div
        style={{
          position: "absolute",
          left: 110,
          top: 500,
          width: 1700,
          height: 430,
          background: "#fffdf8",
          borderRadius: 24,
          border: `4px dashed ${C.ink}33`,
          padding: "36px 56px",
          boxSizing: "border-box",
        }}
      >
        <div style={{ fontFamily: FONT, fontSize: 30, color: C.accent, fontWeight: 800, marginBottom: 18 }}>
          🔍 Phóng to chương trình
        </div>
        {CODE.map((line, i) => {
          const [t0, t1] = LINE_TIMES[i];
          const chars = Array.from(line);
          const n = Math.round(interpolate(srcT, [t0, t1], [0, chars.length], clamp));
          const typing = srcT >= t0 && srcT < t1 + 0.5;
          let shown = 0;
          return (
            <div
              key={i}
              style={{ fontFamily: MONO, fontSize: 62, lineHeight: 1.5, whiteSpace: "pre", minHeight: 93 }}
            >
              <span style={{ color: "#9aa3b5", marginRight: 30, fontSize: 40 }}>{i + 1}</span>
              {colorize(line).map((p, k) => {
                const pc = Array.from(p.t);
                const take = Math.max(0, Math.min(pc.length, n - shown));
                shown += pc.length;
                return (
                  <span key={k} style={{ color: p.c }}>
                    {pc.slice(0, take).join("")}
                  </span>
                );
              })}
              {typing && blink ? <span style={{ color: C.accent }}>▍</span> : null}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};
