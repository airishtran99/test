import { headings } from "@/data/content";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { T } from "./T";

/** Video lưu trên Cloudflare R2. Chỉ tải khi người xem bấm phát (preload="none"). */
export function VideoDemo() {
  const { src, poster, width, height } = site.demoVideo;
  if (!src) return null;

  return (
    <section id="video" aria-labelledby="video-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="video-title"
          eyebrow={headings.video.eyebrow}
          title={headings.video.title}
          desc={headings.video.desc}
        />
        <Reveal className="mx-auto max-w-4xl">
          <div className="card overflow-hidden shadow-pop-lg">
            <video
              controls
              playsInline
              preload="none"
              poster={poster}
              width={width}
              height={height}
              aria-labelledby="video-title"
              className="block h-auto w-full bg-ink"
            >
              <source src={src} type="video/mp4" />
              <a href={src}>
                <T t={{ vi: "Tải video", en: "Download the video" }} />
              </a>
            </video>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
