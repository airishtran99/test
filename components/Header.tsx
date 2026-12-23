"use client";

import { useEffect, useState } from "react";
import { cta, nav } from "@/data/content";
import { Icon } from "./Icon";
import { LangToggle } from "./LangToggle";
import { Logo } from "./Logo";
import { T } from "./T";

export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-[background-color,box-shadow,border-color] duration-300 ${
        scrolled || open ? "border-b-2 border-ink/10 bg-cream/90 shadow-soft backdrop-blur-md" : "border-b-2 border-transparent"
      }`}
    >
      <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
        <Logo />

        <nav aria-label="Điều hướng chính" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-full px-4 py-2 font-bold text-ink-soft transition hover:bg-butter-200 hover:text-ink"
                >
                  <T t={item.label} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <LangToggle />
          <a href="#register" className="btn btn-primary btn-sm hidden sm:inline-flex">
            <T t={cta.trial} />
          </a>
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-full border-2 border-ink bg-ivory lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Đóng menu" : "Mở menu"}</span>
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Điều hướng di động" className="container-x animate-pop-in pb-5 lg:hidden">
          <ul className="grid gap-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-2xl border-2 border-ink/10 bg-ivory px-5 py-3 text-lg font-bold transition hover:border-ink hover:bg-butter-100"
                >
                  <T t={item.label} />
                </a>
              </li>
            ))}
            <li>
              <a href="#register" onClick={() => setOpen(false)} className="btn btn-primary mt-2 w-full">
                <T t={cta.trial} />
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
