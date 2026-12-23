import type { SocialIcon as SocialIconName } from "@/data/site";

/** Logo mạng xã hội dạng đơn giản (không dùng ảnh ngoài). */
export function SocialIcon({ name, className = "size-5" }: { name: SocialIconName; className?: string }) {
  const common = { viewBox: "0 0 24 24", className, "aria-hidden": true, focusable: false } as const;
  switch (name) {
    case "facebook":
      return (
        <svg {...common}>
          <path
            fill="currentColor"
            d="M14 8.2h2.6V4.6H14c-2.6 0-4.2 1.7-4.2 4.3V11H7.4v3.6h2.4V21h3.7v-6.4h2.6l.5-3.6h-3.1V9c0-.5.3-.8.5-.8z"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg {...common}>
          <path
            fill="currentColor"
            d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8zM10 15V9l5.2 3z"
          />
        </svg>
      );
    case "tiktok":
      return (
        <svg {...common}>
          <path
            fill="currentColor"
            d="M16.6 3c.3 2.2 1.7 3.7 4 3.9V10a7 7 0 0 1-4-1.3v6.2A5.9 5.9 0 1 1 10.7 9v3.2a2.7 2.7 0 1 0 2.7 2.7V3h3.2z"
          />
        </svg>
      );
    case "zalo":
      return (
        <svg {...common}>
          <text
            x="12"
            y="15.5"
            textAnchor="middle"
            fontSize="9.5"
            fontWeight="900"
            fontFamily="Arial, sans-serif"
            fill="currentColor"
          >
            Zalo
          </text>
        </svg>
      );
  }
}
