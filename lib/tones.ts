/** Bộ màu pastel dùng cho thẻ. Viết đầy đủ tên class để Tailwind nhận diện được. */
export type Tone = "mint" | "butter" | "peach" | "lilac";

export const tones: Record<Tone, { bg: string; soft: string; accent: string; text: string }> = {
  mint: { bg: "bg-mint-100", soft: "bg-mint-200", accent: "bg-mint-300", text: "text-mint-700" },
  butter: { bg: "bg-butter-100", soft: "bg-butter-200", accent: "bg-butter-300", text: "text-butter-700" },
  peach: { bg: "bg-peach-100", soft: "bg-peach-200", accent: "bg-peach-300", text: "text-peach-700" },
  lilac: { bg: "bg-lilac-100", soft: "bg-lilac-100", accent: "bg-lilac-300", text: "text-lilac-700" },
};
