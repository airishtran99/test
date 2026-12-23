"use client";

import { useRef } from "react";
import { headings } from "@/data/content";
import { testimonials } from "@/data/testimonials";
import { tones } from "@/lib/tones";
import { Icon, StarRating } from "./Icon";
import { SectionHeading } from "./SectionHeading";

/** Carousel dùng scroll-snap: vuốt được trên mobile, có nút trước/sau trên desktop. */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const item = el.querySelector("li");
    const step = item ? item.getBoundingClientRect().width + 24 : el.clientWidth;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    const atStart = el.scrollLeft <= 4;
    if (dir === 1 && atEnd) el.scrollTo({ left: 0, behavior: "smooth" });
    else if (dir === -1 && atStart) el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    else el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="section">
      <div className="container-x">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading id="reviews-title" eyebrow={headings.reviews.eyebrow} title={headings.reviews.title} align="left" />
          <div className="mb-10 flex gap-2 sm:mb-14">
            <button type="button" onClick={() => scroll(-1)} className="btn btn-secondary size-12 !p-0">
              <Icon name="left" />
              <span className="sr-only">Cảm nhận trước</span>
            </button>
            <button type="button" onClick={() => scroll(1)} className="btn btn-primary size-12 !p-0">
              <Icon name="right" />
              <span className="sr-only">Cảm nhận tiếp theo</span>
            </button>
          </div>
        </div>

        <ul
          ref={track}
          aria-label="Cảm nhận của học viên và phụ huynh"
          tabIndex={0}
          className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-px-5 px-5 pt-2 pb-6 sm:-mx-8 sm:scroll-px-8 sm:px-8"
        >
          {testimonials.map((t) => (
            <li
              key={t.name}
              className="w-[85%] shrink-0 snap-start sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)]"
            >
              <figure className="card flex h-full flex-col p-6 transition duration-300 hover:-translate-y-1.5 hover:shadow-pop-lg">
                <div className="flex items-center justify-between">
                  <StarRating value={t.rating} />
                  <span aria-hidden="true" className="font-display text-6xl leading-none text-peach-300">
                    “
                  </span>
                </div>
                <blockquote className="mt-2 flex-1 text-lg leading-relaxed">{t.quote}</blockquote>
                <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-dashed border-ink/15 pt-4">
                  <span
                    aria-hidden="true"
                    className={`grid size-12 shrink-0 place-items-center rounded-full border-2 border-ink font-display text-lg font-extrabold ${tones[t.tone].accent}`}
                  >
                    {t.name.split(" ").slice(-1)[0][0]}
                  </span>
                  <span>
                    <span className="block font-display text-lg font-bold">{t.name}</span>
                    <span className="block text-sm font-semibold text-ink-soft">{t.role}</span>
                  </span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
