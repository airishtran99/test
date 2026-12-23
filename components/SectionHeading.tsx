import type { Bi } from "@/lib/i18n";
import { T } from "./T";
import { Reveal } from "./Reveal";

export function SectionHeading({
  eyebrow,
  title,
  desc,
  id,
  align = "center",
}: {
  eyebrow: Bi;
  title: Bi;
  desc?: Bi;
  id?: string;
  align?: "center" | "left";
}) {
  const center = align === "center";
  return (
    <Reveal className={`mb-10 sm:mb-14 ${center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}`}>
      <p className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-butter-200 px-4 py-1 text-sm font-extrabold tracking-wide text-ink uppercase">
        <T t={eyebrow} />
      </p>
      <h2 id={id} className="text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
        <T t={title} />
      </h2>
      {desc && (
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">
          <T t={desc} />
        </p>
      )}
    </Reveal>
  );
}
