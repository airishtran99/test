"use client";

import { getLang, setLang } from "@/lib/i18n";
import { Icon } from "./Icon";

/** Nút VI ⇄ EN. Nhãn đổi bằng CSS nên không cần state, không lo lệch khi hydrate. */
export function LangToggle({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={() => setLang(getLang() === "en" ? "vi" : "en")}
      className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border-2 border-ink bg-ivory px-3 py-1.5 text-sm font-extrabold transition hover:-translate-y-0.5 hover:bg-mint-200 active:translate-y-0 ${className}`}
    >
      <Icon name="globe" className="size-4" />
      <span className="lang-vi" lang="en">
        <span className="sr-only">Switch to English</span>
        <span aria-hidden="true">EN</span>
      </span>
      <span className="lang-en" lang="vi">
        <span className="sr-only">Chuyển sang tiếng Việt</span>
        <span aria-hidden="true">VI</span>
      </span>
    </button>
  );
}
