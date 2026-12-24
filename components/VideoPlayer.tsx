"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import { cta, videoChapters, videoText } from "@/data/content";
import { site } from "@/data/site";
import { tones } from "@/lib/tones";
import { Icon } from "./Icon";
import { CloudSticker, HeartSticker, SparkleSticker, StarSticker } from "./Stickers";
import { T } from "./T";

const SPEEDS = [1, 1.5, 2, 0.75];
const CONFETTI = ["#ffe07f", "#ff8f6e", "#a6e2c9", "#cbb8ff"];

const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const chapterAt = (t: number) => videoChapters.reduce((found, c, i) => (t >= c.at ? i : found), 0);

type Phase = "cover" | "playing" | "paused" | "ended" | "error";

/** Bộ phát video hình chiếc TV: có chương, lời dẫn, tốc độ, toàn màn hình và phím tắt. */
export function VideoPlayer() {
  const { src, width, height, duration: knownDuration } = site.demoVideo;
  const tv = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const range = useRef<HTMLInputElement>(null);
  const playButton = useRef<HTMLButtonElement>(null);
  const pendingSeek = useRef<number | null>(null);

  const [phase, setPhase] = useState<Phase>("cover");
  const [loading, setLoading] = useState(false);
  const [duration, setDuration] = useState<number>(knownDuration);
  const [second, setSecond] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [full, setFull] = useState(false);

  /** Cập nhật thanh tua trực tiếp trên DOM để mượt mà không phải render lại liên tục. */
  const paint = useCallback(
    (t: number) => {
      tv.current?.style.setProperty("--played", `${Math.min(100, (t / duration) * 100)}%`);
      if (range.current) range.current.value = String(t);
      setSecond(Math.floor(t));
      setChapter(chapterAt(t));
    },
    [duration],
  );

  useEffect(() => {
    if (phase !== "playing") return;
    let id = 0;
    const tick = () => {
      if (video.current && pendingSeek.current === null) paint(video.current.currentTime);
      id = requestAnimationFrame(tick);
    };
    id = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(id);
  }, [phase, paint]);

  useEffect(() => {
    const onChange = () => setFull(document.fullscreenElement === tv.current);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const play = () => {
    const v = video.current;
    if (!v) return;
    if (phase === "error") v.load();
    v.playbackRate = speed;
    if (v.readyState < 3) setLoading(true);
    // Lỗi tải được xử lý ở onError; bị trình duyệt chặn thì quay về trạng thái tạm dừng
    v.play().catch(() => {
      setLoading(false);
      setPhase(v.error ? "error" : "paused");
    });
  };

  const start = () => {
    play();
    playButton.current?.focus({ preventScroll: true });
  };

  const toggle = () => {
    if (phase === "playing") video.current?.pause();
    else play();
  };

  const seek = (t: number) => {
    const v = video.current;
    if (!v) return;
    const next = Math.max(0, Math.min(duration - 0.05, t));
    // Chưa tải thông tin video thì ghi nhớ, tải xong mới tua
    if (v.readyState === 0) pendingSeek.current = next;
    else v.currentTime = next;
    paint(next);
    if (phase === "ended") setPhase("paused");
  };

  const jump = (t: number) => {
    seek(t);
    play();
  };

  const cycleSpeed = () => {
    const next = SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length];
    setSpeed(next);
    if (video.current) video.current.playbackRate = next;
  };

  const toggleFull = () => {
    const el = tv.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (el.requestFullscreen) void el.requestFullscreen().catch(() => {});
    // iPhone chỉ cho phóng to chính thẻ video
    else (video.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null)?.webkitEnterFullscreen?.();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const now = pendingSeek.current ?? video.current?.currentTime ?? 0;
    const key = e.key.toLowerCase();
    if (key === "arrowleft") seek(now - 5);
    else if (key === "arrowright") seek(now + 5);
    else if (key === "k" || (key === " " && !(e.target as HTMLElement).closest("button, a"))) toggle();
    else if (key === "f") toggleFull();
    else return;
    e.preventDefault();
  };

  const playing = phase === "playing";
  const current = videoChapters[chapter];

  return (
    <div>
      <div className="relative pt-14 sm:pt-20">
        {/* Ăng-ten */}
        <svg
          viewBox="0 0 200 90"
          className={`absolute top-0 left-1/2 w-32 -translate-x-1/2 sm:w-44 ${playing ? "animate-wiggle" : ""}`}
          style={{ transformOrigin: "50% 100%" }}
          aria-hidden="true"
        >
          <path d="M100 88 48 18M100 88 152 18" stroke="#2b2340" strokeWidth="5" strokeLinecap="round" />
          <circle cx="46" cy="15" r="10" fill="#ff8f6e" stroke="#2b2340" strokeWidth="4" />
          <circle cx="154" cy="15" r="10" fill="#a6e2c9" stroke="#2b2340" strokeWidth="4" />
          <path d="M66 90a34 26 0 0 1 68 0z" fill="#ffe07f" stroke="#2b2340" strokeWidth="4" />
        </svg>

        <div
          ref={tv}
          role="group"
          aria-labelledby="video-title"
          onKeyDown={onKeyDown}
          style={{ "--played": "0%" } as CSSProperties}
          className={`relative border-ink bg-lilac-300 ${
            full
              ? "flex h-full w-full flex-col p-3"
              : "rounded-[2rem] border-[3px] p-3 shadow-pop-lg sm:rounded-[2.75rem] sm:p-5"
          }`}
        >
          {/* Màn hình */}
          <div
            className={`relative isolate overflow-hidden border-[3px] border-ink bg-ink ${
              full ? "min-h-0 flex-1 rounded-2xl" : "rounded-[1.25rem] sm:rounded-[1.75rem]"
            }`}
            style={full ? undefined : { aspectRatio: `${width} / ${height}` }}
          >
            <video
              ref={video}
              src={src}
              playsInline
              preload="none"
              width={width}
              height={height}
              aria-labelledby="video-title"
              className="absolute inset-0 size-full cursor-pointer object-contain"
              onClick={toggle}
              onLoadedMetadata={(e) => {
                const v = e.currentTarget;
                if (Number.isFinite(v.duration)) setDuration(v.duration);
                if (pendingSeek.current !== null) v.currentTime = pendingSeek.current;
                pendingSeek.current = null;
              }}
              onPlay={() => setPhase("playing")}
              onPlaying={() => setLoading(false)}
              onWaiting={() => setLoading(true)}
              onSeeked={() => setLoading(false)}
              onPause={(e) => {
                // Lỗi mạng cũng phát ra sự kiện pause: giữ nguyên màn hình báo lỗi
                const v = e.currentTarget;
                if (!v.ended && !v.error) setPhase("paused");
              }}
              onEnded={() => {
                paint(duration);
                setPhase("ended");
              }}
              onError={() => {
                setLoading(false);
                setPhase("error");
              }}
            />

            {phase === "cover" && (
              <button
                type="button"
                onClick={start}
                className="tv-cover group absolute inset-0 flex size-full cursor-pointer flex-col items-center justify-center gap-3 text-ink sm:gap-5"
              >
                <CloudSticker className="absolute top-[9%] left-[6%] w-[17%] animate-float-slow" />
                <StarSticker className="absolute top-[11%] right-[9%] w-[12%] animate-wiggle" />
                <HeartSticker className="absolute bottom-[12%] left-[11%] w-[9%] animate-float" />
                <SparkleSticker className="absolute right-[12%] bottom-[14%] w-[10%] animate-float-slow" />
                <span className="relative grid size-20 place-items-center rounded-full border-[3px] border-ink bg-peach-500 shadow-pop transition duration-300 group-hover:scale-110 group-hover:-rotate-6 sm:size-32">
                  <span className="tv-ring" aria-hidden="true" />
                  <PlayShape className="relative ml-1 size-9 sm:ml-2 sm:size-14" />
                </span>
                <span className="relative rounded-full border-2 border-ink bg-ivory px-4 py-1.5 font-display text-base font-extrabold sm:px-6 sm:py-2 sm:text-2xl">
                  <T t={videoText.cover} /> · {clock(duration)}
                </span>
              </button>
            )}

            {phase === "paused" && !loading && (
              <span className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/35" aria-hidden="true">
                <span className="grid size-16 animate-pop-in place-items-center rounded-full border-[3px] border-ink bg-butter-300 text-ink sm:size-24">
                  <PlayShape className="ml-1 size-7 sm:size-10" />
                </span>
              </span>
            )}

            {loading && phase !== "error" && (
              <span role="status" className="pointer-events-none absolute inset-0 grid place-items-center bg-ink/40">
                <StarSticker className="w-16 animate-spin sm:w-20" />
                <span className="sr-only">
                  <T t={videoText.loading} />
                </span>
              </span>
            )}

            {phase === "ended" && (
              <div className="tv-cover absolute inset-0 flex flex-col items-center justify-center gap-3 p-3 text-center sm:gap-5">
                <span className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {Array.from({ length: 28 }, (_, i) => (
                    <i
                      key={i}
                      className="tv-confetti"
                      style={{
                        left: `${(i * 37 + 5) % 100}%`,
                        background: CONFETTI[i % CONFETTI.length],
                        animationDelay: `${(i % 7) * 0.12}s`,
                        animationDuration: `${1.8 + (i % 5) * 0.25}s`,
                      }}
                    />
                  ))}
                </span>
                <p className="relative animate-pop-in font-display text-2xl font-extrabold sm:text-5xl">
                  <T t={videoText.endTitle} />
                </p>
                <div className="relative flex flex-wrap justify-center gap-2 sm:gap-3">
                  <button type="button" onClick={() => jump(0)} className="btn btn-secondary btn-sm">
                    <Icon name="refresh" className="size-4" />
                    <T t={videoText.replay} />
                  </button>
                  <a
                    href="#register"
                    className="btn btn-primary btn-sm"
                    onClick={() => document.fullscreenElement && void document.exitFullscreen()}
                  >
                    <T t={cta.trial} />
                  </a>
                </div>
              </div>
            )}

            {phase === "error" && (
              <div role="alert" className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-peach-100 p-4 text-center">
                <p className="font-display text-lg font-bold sm:text-2xl">
                  <T t={videoText.error} />
                </p>
                <button type="button" onClick={play} className="btn btn-primary btn-sm">
                  <Icon name="refresh" className="size-4" />
                  <T t={videoText.retry} />
                </button>
              </div>
            )}
          </div>

          {/* Bảng điều khiển */}
          <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 rounded-[1.25rem] border-[3px] border-ink bg-ivory px-3 py-2 sm:mt-4 sm:flex-nowrap sm:gap-x-4 sm:px-4">
            <button
              ref={playButton}
              type="button"
              onClick={toggle}
              className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-ink bg-peach-500 transition hover:scale-110 active:scale-95"
            >
              {playing ? <PauseShape className="size-5" /> : <PlayShape className="ml-0.5 size-5" />}
              <span className="sr-only">
                <T t={playing ? videoText.pause : videoText.play} />
              </span>
            </button>

            <div className="tv-seek relative order-last mx-2 h-11 w-full sm:order-none sm:mx-3 sm:flex-1">
              <div className="absolute inset-x-0 top-1/2 flex h-4 -translate-y-1/2 gap-1" aria-hidden="true">
                {videoChapters.map((c, i) => {
                  const end = videoChapters[i + 1]?.at ?? duration;
                  return (
                    <span
                      key={c.at}
                      className={`h-full rounded-full border-2 border-ink ${i <= chapter && phase !== "cover" ? tones[c.tone].accent : "bg-cream"}`}
                      style={{ flex: `${end - c.at} 1 0` }}
                    />
                  );
                })}
              </div>
              <StarSticker className="tv-thumb pointer-events-none absolute top-1/2 w-9" />
              <input
                ref={range}
                type="range"
                min={0}
                max={duration}
                step={0.1}
                defaultValue={0}
                aria-label="Tua video / Seek"
                aria-valuetext={`${clock(second)} / ${clock(duration)}`}
                onChange={(e) => seek(Number(e.target.value))}
                className="absolute inset-0 size-full cursor-pointer opacity-0"
              />
            </div>

            <span className="shrink-0 font-display font-bold tabular-nums">
              {clock(second)} <span className="text-ink-soft">/ {clock(duration)}</span>
            </span>

            <span className="ml-auto flex shrink-0 gap-2">
              <button
                type="button"
                onClick={cycleSpeed}
                className="h-11 min-w-14 cursor-pointer rounded-full border-2 border-ink bg-butter-300 px-3 font-display font-extrabold transition hover:-translate-y-0.5"
              >
                <span className="sr-only">
                  <T t={videoText.speed} />{" "}
                </span>
                {speed}×
              </button>
              <button
                type="button"
                onClick={toggleFull}
                className="grid size-11 cursor-pointer place-items-center rounded-full border-2 border-ink bg-mint-300 transition hover:-translate-y-0.5"
              >
                <Icon name={full ? "shrink" : "expand"} />
                <span className="sr-only">
                  <T t={full ? videoText.exitFull : videoText.full} />
                </span>
              </button>
            </span>
          </div>
        </div>

        {/* Chân TV */}
        <div className="flex justify-between px-[16%]" aria-hidden="true">
          <span className="h-6 w-5 -skew-x-12 rounded-b-lg border-[3px] border-t-0 border-ink bg-butter-300 sm:h-8 sm:w-7" />
          <span className="h-6 w-5 skew-x-12 rounded-b-lg border-[3px] border-t-0 border-ink bg-butter-300 sm:h-8 sm:w-7" />
        </div>
      </div>

      {/* Lời dẫn theo cảnh */}
      <div className="mt-6 flex items-center gap-3 sm:gap-4">
        <CloudSticker className="w-20 shrink-0 animate-float sm:w-28" />
        <p
          key={phase === "cover" ? "intro" : chapter}
          className={`tv-bubble relative animate-pop-in rounded-3xl border-2 border-ink px-5 py-3 text-lg font-bold ${tones[current.tone].bg}`}
        >
          <T t={phase === "cover" ? videoText.intro : current.note} />
        </p>
      </div>

      {/* Các cảnh */}
      <ol className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {videoChapters.map((c, i) => {
          const active = phase !== "cover" && i === chapter;
          return (
            <li key={c.at}>
              <button
                type="button"
                onClick={() => jump(c.at)}
                aria-current={active ? "step" : undefined}
                className={`flex h-full w-full cursor-pointer flex-col items-start gap-1 rounded-2xl border-2 p-3 text-left transition hover:-translate-y-1 hover:border-ink sm:p-4 ${
                  active ? `border-ink shadow-pop ${tones[c.tone].accent}` : "border-ink/20 bg-ivory"
                }`}
              >
                <span className="text-sm font-extrabold text-ink-soft tabular-nums">{clock(c.at)}</span>
                <span className="font-display leading-tight font-bold sm:text-lg">
                  <T t={c.title} />
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <noscript>
        <a href={src}>Xem video / Watch the video</a>
      </noscript>
    </div>
  );
}

const PlayShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M6 4.5v15L19.5 12z" fill="currentColor" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
  </svg>
);

const PauseShape = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path d="M8 5v14M16 5v14" stroke="currentColor" strokeWidth="5" strokeLinecap="round" />
  </svg>
);
