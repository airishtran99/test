"use client";

import { useCallback, useEffect, useState } from "react";
import { flashcards, sentences } from "@/data/flashcards";
import { headings } from "@/data/content";
import { tones } from "@/lib/tones";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { SparkleSticker, StarSticker } from "./Stickers";

/** Đọc to bằng giọng tiếng Anh có sẵn trong trình duyệt (Web Speech API). */
function useSpeech() {
  const [supported, setSupported] = useState(true);

  useEffect(() => {
    const ok = typeof window !== "undefined" && "speechSynthesis" in window;
    setSupported(ok);
    if (!ok) return;
    // Một số trình duyệt tải danh sách giọng không đồng bộ
    window.speechSynthesis.getVoices();
    return () => window.speechSynthesis.cancel();
  }, []);

  const speak = useCallback((text: string, rate = 0.9) => {
    if (!("speechSynthesis" in window)) return;
    const synth = window.speechSynthesis;
    synth.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "en-US";
    u.rate = rate;
    const voice =
      synth.getVoices().find((v) => v.lang === "en-US") ?? synth.getVoices().find((v) => v.lang.startsWith("en"));
    if (voice) u.voice = voice;
    synth.speak(u);
  }, []);

  return { supported, speak };
}

function FlashcardDeck({ speak }: { speak: (t: string, r?: number) => void }) {
  const [order, setOrder] = useState(() => flashcards.map((_, i) => i));
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const card = flashcards[order[pos]];
  const tone = tones[card.tone];

  const go = (delta: number) => {
    setFlipped(false);
    setPos((p) => (p + delta + order.length) % order.length);
  };
  const shuffle = () => {
    const next = [...order];
    for (let i = next.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [next[i], next[j]] = [next[j], next[i]];
    }
    setOrder(next);
    setPos(0);
    setFlipped(false);
  };

  return (
    <div className="grid gap-5">
      <div className="flip mx-auto w-full max-w-sm">
        <button
          type="button"
          onClick={() => setFlipped((f) => !f)}
          className="block w-full cursor-pointer text-left"
          aria-label={flipped ? `Mặt sau thẻ ${card.word}. Bấm để lật lại` : `Thẻ từ ${card.word}. Bấm để xem nghĩa`}
        >
          <span className="flip-inner block h-80" data-flipped={flipped}>
            {/* Mặt trước */}
            <span
              className={`flip-face card flex flex-col items-center justify-center gap-2 p-6 text-center shadow-pop-lg ${tone.bg}`}
              aria-hidden={flipped}
            >
              <span className="text-7xl drop-shadow-sm" aria-hidden="true">
                {card.emoji}
              </span>
              <span className="mt-2 font-display text-4xl font-extrabold">{card.word}</span>
              <span className="font-bold text-ink-soft">{card.ipa}</span>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-ivory/80 px-3 py-1 text-sm font-bold text-ink-soft">
                <Icon name="flip" className="size-4" /> Bấm để lật thẻ
              </span>
            </span>
            {/* Mặt sau */}
            <span
              className="flip-face flip-back card flex flex-col justify-center gap-3 p-6 shadow-pop-lg"
              aria-hidden={!flipped}
            >
              <span className="block text-sm font-extrabold tracking-wide text-ink-soft uppercase">Nghĩa</span>
              <span className="block font-display text-3xl font-extrabold">{card.meaning}</span>
              <span className="block rounded-2xl bg-cream p-3 italic" lang="en">“{card.example}”</span>
              <span className="flex gap-2 rounded-2xl bg-butter-100 p-3 text-sm leading-relaxed">
                <Icon name="bulb" className="size-5 shrink-0 text-butter-700" />
                <span>{card.tip}</span>
              </span>
            </span>
          </span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" onClick={() => go(-1)} className="btn btn-secondary btn-sm size-11 !p-0">
          <Icon name="left" />
          <span className="sr-only">Thẻ trước</span>
        </button>
        <button type="button" onClick={() => speak(card.word, 0.8)} className="btn btn-primary btn-sm">
          <Icon name="volume" className="size-4" /> Nghe từ
        </button>
        <button type="button" onClick={() => speak(card.example, 0.9)} className="btn btn-secondary btn-sm">
          <Icon name="volume" className="size-4" /> Nghe câu ví dụ
        </button>
        <button type="button" onClick={shuffle} className="btn btn-secondary btn-sm size-11 !p-0">
          <Icon name="shuffle" className="size-4" />
          <span className="sr-only">Trộn thẻ</span>
        </button>
        <button type="button" onClick={() => go(1)} className="btn btn-secondary btn-sm size-11 !p-0">
          <Icon name="right" />
          <span className="sr-only">Thẻ tiếp theo</span>
        </button>
      </div>
      <p className="text-center text-sm font-bold text-ink-soft" aria-live="polite">
        Thẻ {pos + 1} / {order.length}
      </p>
    </div>
  );
}

/** Tách *từ nhấn* trong câu mẫu thành phần tử nổi bật */
function StressedText({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*[^*]+\*)/g).map((part, i) =>
        part.startsWith("*") ? (
          <strong key={i} className="rounded-lg bg-butter-300 px-1.5 text-ink">
            {part.slice(1, -1)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        ),
      )}
    </>
  );
}

function SentencePractice({ speak }: { speak: (t: string, r?: number) => void }) {
  const [i, setI] = useState(0);
  const [showTip, setShowTip] = useState(false);
  const s = sentences[i];
  const plain = s.text.replace(/\*/g, "");
  const go = (d: number) => {
    setShowTip(false);
    setI((v) => (v + d + sentences.length) % sentences.length);
  };

  return (
    <div className="card mx-auto grid max-w-xl gap-5 p-6 shadow-pop-lg sm:p-8">
      <p className="text-sm font-extrabold tracking-wide text-ink-soft uppercase">
        Câu số {i + 1} / {sentences.length}
      </p>
      <p className="font-display text-3xl leading-snug font-extrabold sm:text-4xl" lang="en">
        <StressedText text={s.text} />
      </p>
      <p className="text-lg text-ink-soft">{s.meaning}</p>
      <p className="text-sm text-ink-soft">
        <span className="rounded bg-butter-300 px-1.5 font-bold text-ink">Tô vàng</span> = từ cần nhấn giọng
      </p>

      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => speak(plain, 0.95)} className="btn btn-primary btn-sm">
          <Icon name="volume" className="size-4" /> Nghe tốc độ thường
        </button>
        <button type="button" onClick={() => speak(plain, 0.6)} className="btn btn-secondary btn-sm">
          🐢 Nghe chậm
        </button>
        <button
          type="button"
          onClick={() => setShowTip((v) => !v)}
          aria-expanded={showTip}
          aria-controls="sentence-tip"
          className="btn btn-secondary btn-sm"
        >
          <Icon name="bulb" className="size-4" /> {showTip ? "Ẩn mẹo" : "Mẹo phát âm"}
        </button>
      </div>

      {showTip && (
        <p id="sentence-tip" className="flex animate-pop-in gap-3 rounded-2xl border-2 border-ink bg-mint-100 p-4 leading-relaxed">
          <span aria-hidden="true" className="text-2xl">
            💡
          </span>
          <span>{s.tip}</span>
        </p>
      )}

      <div className="flex justify-between gap-2 border-t-2 border-ink/10 pt-4">
        <button type="button" onClick={() => go(-1)} className="btn btn-secondary btn-sm">
          <Icon name="left" className="size-4" /> Câu trước
        </button>
        <button type="button" onClick={() => go(1)} className="btn btn-secondary btn-sm">
          Câu tiếp <Icon name="right" className="size-4" />
        </button>
      </div>
    </div>
  );
}

export function TryEnglish() {
  const [tab, setTab] = useState<"cards" | "sentence">("cards");
  const { supported, speak } = useSpeech();

  return (
    <section id="try" aria-labelledby="try-title" className="section relative overflow-hidden bg-mint-100">
      <StarSticker className="pointer-events-none absolute top-16 right-[6%] hidden w-16 animate-wiggle md:block" />
      <SparkleSticker className="pointer-events-none absolute bottom-16 left-[5%] hidden w-14 animate-float md:block" />
      <div className="container-x">
        <SectionHeading id="try-title" eyebrow={headings.try.eyebrow} title={headings.try.title} desc={headings.try.desc} />

        <Reveal>
          <div role="tablist" aria-label="Chọn trò chơi" className="mx-auto mb-8 flex w-fit gap-1 rounded-full border-2 border-ink bg-ivory p-1">
            {(
              [
                ["cards", "🃏 Lật flashcard"],
                ["sentence", "🗣️ Câu giao tiếp"],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                id={`tab-${key}`}
                aria-selected={tab === key}
                aria-controls={`panel-${key}`}
                onClick={() => setTab(key)}
                className={`cursor-pointer rounded-full px-5 py-2 font-display font-bold transition ${
                  tab === key ? "bg-ink text-cream" : "text-ink-soft hover:bg-butter-200 hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {!supported && (
            <p className="mx-auto mb-6 max-w-md rounded-2xl bg-butter-100 p-3 text-center text-sm font-bold">
              Trình duyệt này chưa hỗ trợ đọc to — bạn vẫn có thể lật thẻ và xem mẹo nhé!
            </p>
          )}

          <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
            {tab === "cards" ? <FlashcardDeck speak={speak} /> : <SentencePractice speak={speak} />}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
