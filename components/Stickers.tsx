/** Sticker SVG “vẽ tay” trang trí — luôn aria-hidden, không chặn click. */
type P = { className?: string };
const INK = "#2b2340";
const base = { "aria-hidden": true, focusable: false } as const;

export const StarSticker = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...base}>
    <path
      d="M32 5.5l7.9 16.3 17.7 2.4-12.9 12.4 3.2 17.6L32 45.8l-15.9 8.4 3.2-17.6L6.4 24.2l17.7-2.4z"
      fill="#ffe07f"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="26" cy="31" r="2.2" fill={INK} />
    <circle cx="38" cy="31" r="2.2" fill={INK} />
    <path d="M28 37q4 3.5 8 0" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />
  </svg>
);

export const HeartSticker = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...base}>
    <path
      d="M32 55S8 41 6.5 25C5.6 15.5 12 9 19.5 9c5.6 0 9.6 3.3 12.5 7.6C34.9 12.3 38.9 9 44.5 9 52 9 58.4 15.5 57.5 25 56 41 32 55 32 55z"
      fill="#ffbca3"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path d="M17 20q2-5 7-5" stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" />
  </svg>
);

export const CloudSticker = ({ className }: P) => (
  <svg viewBox="0 0 96 64" className={className} {...base}>
    <path
      d="M24 52h50a15 15 0 0 0 1.5-29.9A21 21 0 0 0 35 17a14 14 0 0 0-12 35z"
      fill="#fffdf8"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <circle cx="44" cy="36" r="2.3" fill={INK} />
    <circle cx="58" cy="36" r="2.3" fill={INK} />
    <ellipse cx="38" cy="42" rx="4" ry="2.5" fill="#ffbca3" />
    <ellipse cx="64" cy="42" rx="4" ry="2.5" fill="#ffbca3" />
    <path d="M48 41q3 3 6 0" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
  </svg>
);

export const SparkleSticker = ({ className }: P) => (
  <svg viewBox="0 0 48 48" className={className} {...base}>
    <path
      d="M24 3c1.8 11 4 13.2 15 15-11 1.8-13.2 4-15 15-1.8-11-4-13.2-15-15 11-1.8 13.2-4 15-15z"
      fill="#a6e2c9"
      stroke={INK}
      strokeWidth="2.6"
      strokeLinejoin="round"
    />
    <path d="M39 33c.7 4 1.5 4.8 5.5 5.5-4 .7-4.8 1.5-5.5 5.5-.7-4-1.5-4.8-5.5-5.5 4-.7 4.8-1.5 5.5-5.5z" fill="#ffe07f" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
  </svg>
);

export const PencilSticker = ({ className }: P) => (
  <svg viewBox="0 0 64 64" className={className} {...base}>
    <g transform="rotate(-35 32 32)">
      <rect x="12" y="24" width="34" height="16" rx="3" fill="#ffe07f" stroke={INK} strokeWidth="3" />
      <rect x="6" y="24" width="9" height="16" rx="3" fill="#ffbca3" stroke={INK} strokeWidth="3" />
      <path d="M46 24l13 8-13 8z" fill="#fbd9c4" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M55 29.5l4 2.5-4 2.5z" fill={INK} />
      <path d="M15 32h31" stroke={INK} strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
    </g>
  </svg>
);

export const BubbleSticker = ({ className, text = "Hi!" }: P & { text?: string }) => (
  <svg viewBox="0 0 80 64" className={className} {...base}>
    <path
      d="M14 6h52a10 10 0 0 1 10 10v22a10 10 0 0 1-10 10H34l-14 11 3-11h-9A10 10 0 0 1 4 38V16A10 10 0 0 1 14 6z"
      fill="#cbb8ff"
      stroke={INK}
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <text
      x="40"
      y="34"
      textAnchor="middle"
      fontFamily="var(--font-baloo), sans-serif"
      fontWeight="800"
      fontSize="20"
      fill={INK}
    >
      {text}
    </text>
  </svg>
);

/** Nét gạch chân nguệch ngoạc dưới chữ nổi bật */
export const Squiggle = ({ className }: P) => (
  <svg viewBox="0 0 200 16" preserveAspectRatio="none" className={className} {...base}>
    <path
      d="M3 11c20-8 30 4 50-3s30 6 50-1 30 5 50-2 26 4 44 0"
      fill="none"
      stroke="#ff8f6e"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

export const stickerMap = {
  star: StarSticker,
  heart: HeartSticker,
  cloud: CloudSticker,
  sparkle: SparkleSticker,
  pencil: PencilSticker,
  bubble: BubbleSticker,
};
