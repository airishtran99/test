import { headings } from "@/data/content";
import { site } from "@/data/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { VideoPlayer } from "./VideoPlayer";

/** Video lưu trên Cloudflare R2. Chỉ tải khi người xem bấm phát. */
export function VideoDemo() {
  if (!site.demoVideo.src) return null;

  return (
    <section id="video" aria-labelledby="video-title" className="section overflow-hidden">
      <div className="container-x">
        <SectionHeading
          id="video-title"
          eyebrow={headings.video.eyebrow}
          title={headings.video.title}
          desc={headings.video.desc}
        />
        <Reveal className="mx-auto max-w-4xl">
          <VideoPlayer />
        </Reveal>
      </div>
    </section>
  );
}
