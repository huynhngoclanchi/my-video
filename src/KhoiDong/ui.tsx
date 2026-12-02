import React from "react";
import {
  Img,
  OffthreadVideo,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const FONT = "Inter, 'DejaVu Sans', sans-serif";
export const MONO = "'JetBrains Mono', 'DejaVu Sans Mono', monospace";

export const C = {
  bg: "#f4efe6",
  ink: "#1f2a44",
  accent: "#e85d3f",
  blue: "#2f6fde",
  green: "#2e9d5b",
  purple: "#8a3fd1",
  yellow: "#ffcf4a",
  dark: "#0f1729",
};

// Kích thước khung hình gốc của video quay màn hình
export const SRC_W = 836;
export const SRC_H = 880;

export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/** Hiệu ứng xuất hiện bằng spring, trả về giá trị 0 → 1 */
export const useAppear = (delay = 0, damping = 14) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping } });
};

/**
 * Khung "màn hình máy tính" hiển thị video quay màn hình (hoặc ảnh dừng),
 * có thể phóng to vào một điểm (fx, fy) tính theo pixel của video gốc.
 */
export const ScreenView: React.FC<{
  width: number;
  height: number;
  fx: number;
  fy: number;
  scale: number;
  video?: { trimBefore: number; trimAfter?: number; playbackRate?: number };
  image?: string;
  children?: React.ReactNode;
}> = ({ width, height, fx, fy, scale, video, image, children }) => {
  const tx = width / 2 - fx * scale;
  const ty = height / 2 - fy * scale;
  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        borderRadius: 18,
        background: "white",
        border: `10px solid ${C.ink}`,
        boxShadow: "0 30px 60px rgba(20,30,60,0.35)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SRC_W,
          height: SRC_H,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${scale})`,
        }}
      >
        {video ? (
          <OffthreadVideo
            src={staticFile("tinhhuong.mp4")}
            trimBefore={video.trimBefore}
            trimAfter={video.trimAfter}
            playbackRate={video.playbackRate ?? 1}
            volume={0.7}
            style={{ width: SRC_W, height: SRC_H }}
          />
        ) : null}
        {image ? (
          <Img src={staticFile(image)} style={{ width: SRC_W, height: SRC_H }} />
        ) : null}
        {children}
      </div>
    </div>
  );
};

/** Thanh phụ đề lời thoại ở cuối màn hình */
export const Subtitle: React.FC<{
  speaker: string;
  text: string;
  color?: string;
  from: number;
  to: number;
}> = ({ speaker, text, color = C.blue, from, to }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [from, from + 10, to - 10, to], [0, 1, 1, 0], clamp);
  const y = interpolate(frame, [from, from + 12], [30, 0], clamp);
  if (frame < from || frame > to) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: 50,
        display: "flex",
        justifyContent: "center",
        opacity,
        transform: `translateY(${y}px)`,
      }}
    >
      <div
        style={{
          background: "rgba(15,23,41,0.92)",
          color: "white",
          fontFamily: FONT,
          fontSize: 44,
          padding: "20px 40px",
          borderRadius: 20,
          maxWidth: 1600,
          lineHeight: 1.35,
          boxShadow: "0 12px 30px rgba(0,0,0,0.3)",
        }}
      >
        <span style={{ color: C.yellow, fontWeight: 800 }}>{speaker}: </span>
        {text}
      </div>
    </div>
  );
};

/** Nhãn tiêu đề nhỏ góc trên trái mỗi cảnh */
export const SceneTag: React.FC<{ label: string }> = ({ label }) => {
  const p = useAppear(0, 16);
  return (
    <div
      style={{
        position: "absolute",
        top: 36,
        left: 48,
        fontFamily: FONT,
        fontWeight: 800,
        fontSize: 32,
        color: "white",
        background: C.accent,
        padding: "10px 26px",
        borderRadius: 999,
        transform: `translateX(${(1 - p) * -300}px)`,
        boxShadow: "0 8px 20px rgba(232,93,63,0.35)",
      }}
    >
      {label}
    </div>
  );
};

/** Khung bao nổi bật (vẽ theo toạ độ video gốc) */
export const Highlight: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  from: number;
  color?: string;
}> = ({ x, y, w, h, from, color = C.accent }) => {
  const frame = useCurrentFrame();
  const p = interpolate(frame, [from, from + 12], [0, 1], clamp);
  const pulse = 1 + 0.04 * Math.sin((frame - from) / 5);
  if (frame < from) return null;
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        height: h,
        border: `3px solid ${color}`,
        borderRadius: 6,
        opacity: p,
        transform: `scale(${(0.6 + 0.4 * p) * pulse})`,
        boxShadow: `0 0 0 2000px rgba(15,23,41,${0.22 * p})`,
      }}
    />
  );
};
