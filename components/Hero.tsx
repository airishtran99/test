import Image from "next/image";
import { hero } from "@/data/content";
import { site } from "@/data/site";
import { Icon, StarRating } from "./Icon";
import { BubbleSticker, CloudSticker, HeartSticker, SparkleSticker, Squiggle, StarSticker } from "./Stickers";
import { T } from "./T";

export function Hero() {
  const isSvg = site.teacherPhoto.endsWith(".svg");
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* nền chấm bi nhẹ */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-50 [background-image:radial-gradient(#2b234012_1.5px,transparent_1.5px)] [background-size:22px_22px]"
      />
      <CloudSticker className="pointer-events-none absolute top-10 -left-6 w-28 animate-float-slow opacity-90 sm:w-36" />

      <div className="container-x relative grid items-center gap-12 pt-8 pb-16 sm:pt-14 lg:grid-cols-[1.1fr_1fr] lg:pb-24">
        <div className="animate-pop-in">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-mint-200 px-4 py-1.5 text-sm font-extrabold">
            <Icon name="sparkles" className="size-4" />
            <T t={hero.badge} />
          </p>

          <h1 id="hero-title" className="text-[2.5rem] leading-[1.08] font-extrabold sm:text-5xl lg:text-[3.6rem]">
            <T t={hero.titleStart} />{" "}
            <span className="relative inline-block whitespace-nowrap text-peach-700">
              <T t={hero.titleHighlight} />
              <Squiggle className="absolute -bottom-2 left-0 h-3 w-full" />
            </span>
            <T t={hero.titleEnd} />
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl">
            <T t={hero.description} />
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#register" className="btn btn-primary text-lg">
              <T t={hero.ctaPrimary} />
              <Icon name="arrowRight" className="size-5" />
            </a>
            <a href="#courses" className="btn btn-secondary text-lg">
              <T t={hero.ctaSecondary} />
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {hero.trust.map((item) => (
              <li key={item.vi} className="inline-flex items-center gap-2 font-bold text-ink-soft">
                <span className="grid size-6 place-items-center rounded-full bg-mint-300 text-ink">
                  <Icon name="check" className="size-4" strokeWidth={3} />
                </span>
                <T t={item} />
              </li>
            ))}
          </ul>
        </div>

        {/* Khu vực ảnh cô giáo */}
        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative aspect-[4/4.4] w-full overflow-hidden rounded-[45%_55%_48%_52%/52%_45%_55%_48%] border-[3px] border-ink bg-butter-200 shadow-pop-lg">
            <Image
              src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${site.teacherPhoto}`}
              alt={site.teacherPhotoAlt}
              fill
              priority
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover object-top"
              unoptimized={isSvg}
            />
          </div>

          <StarSticker className="absolute -top-4 -left-2 w-16 animate-wiggle sm:w-20" />
          <HeartSticker className="absolute top-1/3 -right-3 w-12 animate-float sm:w-14" />
          <SparkleSticker className="absolute -bottom-2 left-1/3 w-10 animate-float-slow" />
          <BubbleSticker className="absolute top-6 right-2 w-20 animate-float sm:w-24" text="Hello!" />

          {!site.preview && (
            <div className="absolute bottom-8 -left-2 animate-float-slow rounded-2xl border-2 border-ink bg-ivory px-4 py-3 shadow-pop sm:-left-8">
              <StarRating value={5} />
              <p className="mt-1 text-sm font-extrabold">
                4.9/5 · <T t={hero.floatCards.rating} />
              </p>
            </div>
          )}
          <div className="absolute -right-1 bottom-24 hidden rounded-2xl border-2 border-ink bg-mint-200 px-4 py-2 text-sm font-extrabold shadow-pop sm:block">
            🎤 <T t={hero.floatCards.speak} />
          </div>
        </div>
      </div>
    </section>
  );
}
