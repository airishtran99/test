import { headings } from "@/data/content";
import { faqs } from "@/data/faq";
import { site } from "@/data/site";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { CloudSticker } from "./Stickers";

/** Accordion dùng <details>/<summary> gốc: truy cập bằng bàn phím sẵn, không cần JS. */
export function FAQ() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section relative overflow-hidden bg-ivory">
      <CloudSticker className="pointer-events-none absolute top-20 -right-8 hidden w-36 animate-float-slow md:block" />
      <div className="container-x max-w-3xl">
        <SectionHeading id="faq-title" eyebrow={headings.faq.eyebrow} title={headings.faq.title} />

        <Reveal className="grid gap-3">
          {faqs.map((f, i) => (
            <details
              key={f.q}
              name="faq"
              open={i === 0}
              className="group rounded-3xl border-2 border-ink/15 bg-cream transition open:border-ink open:bg-ivory open:shadow-pop"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-ink bg-butter-300 transition-transform duration-300 group-open:rotate-45 group-open:bg-peach-300">
                  <Icon name="plus" className="size-5" strokeWidth={2.6} />
                </span>
              </summary>
              <div className="animate-pop-in px-5 pb-5 leading-relaxed text-ink-soft">{f.a}</div>
            </details>
          ))}
        </Reveal>

        <p className="mt-8 text-center text-ink-soft">
          Chưa thấy câu trả lời?{" "}
          <a href={site.contact.phoneHref} className="font-bold text-peach-700 underline decoration-2 underline-offset-4 hover:text-ink">
            Gọi cô {site.contact.phone}
          </a>{" "}
          hoặc nhắn Zalo nhé!
        </p>
      </div>
    </section>
  );
}
