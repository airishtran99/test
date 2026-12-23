import { about, method } from "@/data/content";
import { tones } from "@/lib/tones";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { HeartSticker, PencilSticker } from "./Stickers";
import { T } from "./T";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="section relative bg-ivory">
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} align="left" />
            <Reveal className="space-y-4 text-lg leading-relaxed text-ink-soft">
              {about.story.map((p) => (
                <p key={p.vi}>
                  <T t={p} />
                </p>
              ))}
            </Reveal>

            <ul className="mt-8 grid gap-4">
              {about.strengths.map((s, i) => (
                <Reveal
                  as="li"
                  key={s.title.vi}
                  delay={i * 90}
                  className="flex gap-4 rounded-2xl border-2 border-ink/10 bg-cream p-4 hover:border-ink hover:shadow-pop"
                >
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl border-2 border-ink bg-butter-300">
                      <Icon name={s.icon} className="size-6" />
                    </span>
                    <span>
                      <span className="block font-display text-lg font-bold">
                        <T t={s.title} />
                      </span>
                      <span className="block text-ink-soft">
                        <T t={s.desc} />
                      </span>
                    </span>
                </Reveal>
              ))}
            </ul>
          </div>

          {/* Thẻ số liệu */}
          <div className="relative grid content-center gap-5 sm:grid-cols-2">
            <PencilSticker className="absolute -top-8 right-4 w-16 animate-wiggle" />
            {about.stats.map((s, i) => (
              <Reveal key={s.value} delay={i * 100} className={i % 2 === 1 ? "sm:mt-8" : "sm:mb-8"}>
                <div
                  className={`card h-full p-6 transition duration-300 hover:-translate-y-1.5 hover:-rotate-1 hover:shadow-pop-lg ${tones[s.tone].bg}`}
                >
                  <p className="font-display text-5xl font-extrabold tracking-tight">{s.value}</p>
                  <p className="mt-2 font-bold text-ink-soft">
                    <T t={s.label} />
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Phương pháp */}
        <div className="mt-24">
          <SectionHeading eyebrow={method.eyebrow} title={method.title} />
          <div className="relative">
          <HeartSticker className="absolute -top-14 left-2 hidden w-12 animate-float lg:block" />
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {method.steps.map((step, i) => (
              <Reveal as="li" key={step.title.vi} delay={i * 110} className="h-full">
                <div className="card relative h-full p-6 pt-8 transition duration-300 hover:-translate-y-1.5 hover:shadow-pop-lg">
                  <span className="absolute -top-4 left-6 grid size-9 place-items-center rounded-full border-2 border-ink bg-ink font-display text-lg font-extrabold text-cream">
                    {i + 1}
                  </span>
                  <span className={`mb-4 grid size-14 place-items-center rounded-2xl border-2 border-ink ${tones[step.tone].accent}`}>
                    <Icon name={step.icon} className="size-7" />
                  </span>
                  <h3 className="text-xl font-bold">
                    <T t={step.title} />
                  </h3>
                  <p className="mt-2 text-ink-soft">
                    <T t={step.desc} />
                  </p>
                </div>
              </Reveal>
            ))}
          </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
