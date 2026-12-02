import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { C, FONT, clamp, useAppear } from "./ui";
import { Voice } from "./Voice";

/** Nhân vật vẽ đơn giản bằng SVG */
const Person: React.FC<{
  shirt: string;
  hair: string;
  longHair?: boolean;
  talking: boolean;
  badge?: string;
  height: number;
}> = ({ shirt, hair, longHair, talking, badge, height }) => {
  const frame = useCurrentFrame();
  const mouth = talking ? 4 + 4 * Math.abs(Math.sin(frame / 3)) : 2;
  const bob = Math.sin(frame / 18) * 3;
  return (
    <svg width={height * 0.6} height={height} viewBox="0 0 240 400">
      <g transform={`translate(0 ${bob})`}>
        {longHair ? <rect x={62} y={60} width={116} height={130} rx={50} fill={hair} /> : null}
        {/* thân */}
        <path d="M40 400 Q40 230 120 220 Q200 230 200 400 Z" fill={shirt} />
        <path d="M100 222 L120 262 L140 222 Z" fill="#fff" opacity={0.9} />
        {/* cổ + đầu */}
        <rect x={106} y={180} width={28} height={40} fill="#f1c7a3" />
        <circle cx={120} cy={120} r={66} fill="#f6d2b1" />
        {/* tóc */}
        <path d="M54 118 Q56 46 120 44 Q186 46 186 118 Q160 80 120 84 Q80 80 54 118 Z" fill={hair} />
        {/* mắt */}
        <circle cx={96} cy={124} r={7} fill={C.ink} />
        <circle cx={144} cy={124} r={7} fill={C.ink} />
        <circle cx={82} cy={146} r={9} fill="#f3a3a3" opacity={0.6} />
        <circle cx={158} cy={146} r={9} fill="#f3a3a3" opacity={0.6} />
        {/* miệng */}
        <ellipse cx={120} cy={158} rx={14} ry={mouth} fill="#b5413a" />
        {badge ? (
          <g>
            <rect x={136} y={280} width={54} height={30} rx={6} fill={C.yellow} />
            <text x={163} y={301} fontSize={16} fontWeight={800} textAnchor="middle" fill={C.ink} fontFamily={FONT}>
              {badge}
            </text>
          </g>
        ) : null}
      </g>
    </svg>
  );
};

const Bubble: React.FC<{
  from: number;
  speaker: string;
  text: string;
  side: "left" | "right";
  color: string;
}> = ({ from, speaker, text, side, color }) => {
  const p = useAppear(from, 12);
  const frame = useCurrentFrame();
  if (frame < from) return null;
  return (
    <div
      style={{
        background: "white",
        borderRadius: 32,
        padding: "28px 38px",
        fontFamily: FONT,
        fontSize: 42,
        lineHeight: 1.35,
        color: C.ink,
        maxWidth: 760,
        border: `5px solid ${color}`,
        boxShadow: "0 18px 40px rgba(31,42,68,0.18)",
        transform: `scale(${p})`,
        transformOrigin: side === "left" ? "0% 100%" : "100% 100%",
        position: "relative",
      }}
    >
      <div style={{ fontWeight: 800, color, fontSize: 32, marginBottom: 6 }}>{speaker}</div>
      {text}
    </div>
  );
};

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const p = useAppear(0, 12);
  const p2 = useAppear(14, 14);
  const out = interpolate(frame, [75, 90], [1, 0], clamp);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 30% 30%, #ffe9b8, ${C.bg})`,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: FONT,
        opacity: out,
      }}
    >
      <div
        style={{
          fontSize: 54,
          fontWeight: 700,
          color: C.accent,
          letterSpacing: 12,
          transform: `translateY(${(1 - p) * 40}px)`,
          opacity: p,
        }}
      >
        TIN HỌC · KHỞI ĐỘNG
      </div>
      <div
        style={{
          fontSize: 120,
          fontWeight: 900,
          color: C.ink,
          marginTop: 20,
          transform: `scale(${0.8 + 0.2 * p2})`,
          opacity: p2,
          textAlign: "center",
          lineHeight: 1.1,
        }}
      >
        Phép cộng “kì lạ”
      </div>
      <div style={{ fontSize: 44, color: C.ink, opacity: p2 * 0.75, marginTop: 30 }}>
        Xem tình huống và tìm ra điều bất thường nhé!
      </div>
    </AbsoluteFill>
  );
};

const Classroom: React.FC = () => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, 15], [0, 1], clamp);
  const teacherTalking = frame > 60 && frame < 220;
  const studentTalking = frame > 270 && frame < 400;
  return (
    <AbsoluteFill style={{ background: "#e9dfcf", opacity: fadeIn }}>
      {/* tường + sàn */}
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 230, background: "#c99f74" }} />
      {/* bảng */}
      <div
        style={{
          position: "absolute",
          left: 360,
          top: 70,
          width: 1200,
          height: 330,
          background: "#24533f",
          border: "18px solid #8a5a32",
          borderRadius: 10,
          color: "#f4f1e8",
          fontFamily: FONT,
          textAlign: "center",
          paddingTop: 40,
        }}
      >
        <div style={{ fontSize: 40, opacity: 0.85 }}>Thứ Sáu — Giờ sinh hoạt lớp</div>
        <div style={{ fontSize: 66, fontWeight: 800, marginTop: 24 }}>HỘI THI VĂN NGHỆ CỦA TRƯỜNG</div>
        <div style={{ fontSize: 44, marginTop: 20, color: C.yellow }}>
          Đăng kí tham gia: Tổ 1 …… Tổ 2 ……
        </div>
      </div>
      {/* nhân vật */}
      <div style={{ position: "absolute", left: 130, bottom: 60 }}>
        <Person shirt="#d94f70" hair="#2b1b17" longHair talking={teacherTalking} height={560} />
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: "center", color: C.ink }}>
          Cô chủ nhiệm
        </div>
      </div>
      <div style={{ position: "absolute", right: 150, bottom: 60 }}>
        <Person shirt="#3a7bd5" hair="#1b1b1b" talking={studentTalking} badge="LT" height={500} />
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 34, textAlign: "center", color: C.ink }}>
          Lớp trưởng
        </div>
      </div>
      <div style={{ position: "absolute", left: 500, top: 420 }}>
        <Bubble
          from={60}
          side="left"
          color="#d94f70"
          speaker="Cô"
          text="Em tổng hợp giúp cô số bạn đăng kí của tổ 1 và tổ 2 nhé."
        />
      </div>
      <div style={{ position: "absolute", right: 480, top: 700 }}>
        <Bubble
          from={270}
          side="right"
          color="#3a7bd5"
          speaker="Lớp trưởng"
          text="Dạ, em viết chương trình Python cho nhanh ạ!"
        />
      </div>
      <Voice id="co1" from={62} />
      <Voice id="lt1" from={272} />
    </AbsoluteFill>
  );
};

/** CẢNH 1 (20 giây): giới thiệu + giờ sinh hoạt lớp */
export const Scene1: React.FC = () => {
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      <Sequence durationInFrames={90}>
        <TitleCard />
      </Sequence>
      <Sequence from={90}>
        <Classroom />
      </Sequence>
    </AbsoluteFill>
  );
};
