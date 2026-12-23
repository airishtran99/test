import { site } from "@/data/site";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#top" className={`group inline-flex items-center gap-2.5 ${className}`} aria-label={`${site.fullName} — về đầu trang`}>
      <svg viewBox="0 0 48 48" className="size-10 shrink-0 transition-transform duration-300 group-hover:-rotate-8" aria-hidden="true">
        <path
          d="M10 6h28a8 8 0 0 1 8 8v15a8 8 0 0 1-8 8H24l-9 8 1.5-8H10a8 8 0 0 1-8-8V14a8 8 0 0 1 8-8z"
          fill="#ff8f6e"
          stroke="#2b2340"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <text x="24" y="27.5" textAnchor="middle" fontSize="14" fontWeight="800" fill="#2b2340" fontFamily="var(--font-baloo), sans-serif">
          EC
        </text>
      </svg>
      <span className="leading-none">
        <span className="block font-display text-lg font-extrabold">{site.brand}</span>
        <span className="block text-xs font-bold text-ink-soft">với {site.teacher}</span>
      </span>
    </a>
  );
}
