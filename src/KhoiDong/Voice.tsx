import React from "react";
import { Html5Audio, Sequence, getStaticFiles, staticFile } from "remotion";

/**
 * Lồng tiếng: đặt file mp3 vào thư mục public/voice/ với đúng tên bên dưới,
 * video sẽ tự phát lời thoại tại đúng thời điểm. Thiếu file nào thì bỏ qua file đó.
 *
 *  co1.mp3  – Cô: "Em tổng hợp giúp cô số bạn đăng kí của tổ 1 và tổ 2 nhé."
 *  lt1.mp3  – Lớp trưởng: "Dạ, em viết chương trình Python cho nhanh ạ!"
 *  lt2.mp3  – Lớp trưởng: "Ủa? Lớp mình có hơn 30 bạn thôi mà sao ra 125?"
 *  lt3.mp3  – Lớp trưởng: "Gõ thẳng thì ra 17, đúng mà. Sao nhập từ bàn phím lại sai?"
 *  cau1.mp3 – Cô đọc Câu 1
 *  cau2.mp3 – Cô đọc Câu 2
 */
export type VoiceId = "co1" | "lt1" | "lt2" | "lt3" | "cau1" | "cau2";

export const Voice: React.FC<{ id: VoiceId; from: number; volume?: number }> = ({ id, from, volume = 1 }) => {
  const name = `voice/${id}.mp3`;
  const exists = getStaticFiles().some((f) => f.name === name);
  if (!exists) return null;
  return (
    <Sequence from={from} layout="none" name={`Lồng tiếng ${id}`}>
      <Html5Audio src={staticFile(name)} volume={volume} />
    </Sequence>
  );
};
