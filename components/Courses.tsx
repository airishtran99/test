"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  audienceLabels,
  courses,
  levelLabels,
  type Audience,
  type Course,
  type Level,
} from "@/data/courses";
import { headings } from "@/data/content";
import { tones } from "@/lib/tones";
import { Icon, type IconName } from "./Icon";
import { SectionHeading } from "./SectionHeading";
import { stickerMap } from "./Stickers";

export const SELECT_COURSE_EVENT = "trial:select-course";

type Filter<T extends string> = T | "all";

function FilterGroup<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: Filter<T>;
  options: Record<T, string>;
  onChange: (v: Filter<T>) => void;
}) {
  const entries: [Filter<T>, string][] = [["all", "Tất cả"], ...(Object.entries(options) as [T, string][])];
  return (
    <div role="group" aria-label={label} className="flex flex-wrap items-center gap-2">
      <span className="mr-1 text-sm font-extrabold text-ink-soft">{label}:</span>
      {entries.map(([key, text]) => (
        <button key={key} type="button" className="chip" aria-pressed={value === key} onClick={() => onChange(key)}>
          {text}
        </button>
      ))}
    </div>
  );
}

function Meta({ icon, children }: { icon: IconName; children: React.ReactNode }) {
  return (
    <li className="flex items-center gap-2 text-sm font-bold text-ink-soft">
      <Icon name={icon} className="size-4 shrink-0 text-ink" />
      <span>{children}</span>
    </li>
  );
}

function CourseCard({ course, onOpen }: { course: Course; onOpen: () => void }) {
  const tone = tones[course.tone];
  const Sticker = stickerMap[course.sticker];
  return (
    <article className="card group flex h-full animate-pop-in flex-col overflow-hidden transition duration-300 hover:-translate-y-2 hover:-rotate-[0.6deg] hover:shadow-pop-lg">
      <div className={`relative px-6 pt-6 pb-5 ${tone.bg}`}>
        <Sticker className="absolute top-3 right-4 w-14 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
        <div className="flex flex-wrap gap-2 pr-16">
          <span className="rounded-full border-2 border-ink bg-ivory px-3 py-0.5 text-xs font-extrabold">
            {audienceLabels[course.audience]}
          </span>
          <span className={`rounded-full px-3 py-0.5 text-xs font-extrabold ${tone.accent}`}>{levelLabels[course.level]}</span>
        </div>
        <h3 className="mt-4 text-2xl leading-tight font-extrabold">{course.title}</h3>
        <p className="mt-1 text-sm font-bold text-ink-soft">{course.ages}</p>
        {course.badge && (
          <span className="absolute -bottom-3 left-6 rotate-[-3deg] rounded-full border-2 border-ink bg-peach-500 px-3 py-0.5 text-xs font-extrabold">
            {course.badge}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-4 p-6 pt-6">
        <p className="leading-relaxed text-ink-soft">{course.tagline}</p>
        <ul className="grid gap-2">
          <Meta icon="tag">{course.fee}</Meta>
          <Meta icon="clock">
            {course.duration} · {course.sessionLength}
          </Meta>
          <Meta icon="users">{course.classSize}</Meta>
        </ul>
        <button type="button" onClick={onOpen} className="btn btn-secondary btn-sm mt-auto w-full">
          Xem nhanh lịch học
          <Icon name="arrowRight" className="size-4" />
        </button>
      </div>
    </article>
  );
}

function QuickView({ course, onClose }: { course: Course | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (course && !d.open) d.showModal();
    if (!course && d.open) d.close();
  }, [course]);

  const register = () => {
    if (!course) return;
    window.dispatchEvent(new CustomEvent(SELECT_COURSE_EVENT, { detail: course.id }));
    ref.current?.close();
    document.getElementById("register")?.scrollIntoView({ behavior: "smooth" });
  };

  const tone = course ? tones[course.tone] : null;

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && ref.current?.close()}
      aria-labelledby="quickview-title"
      className="m-auto w-[min(36rem,calc(100%-2rem))] max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-[1.75rem] border-[3px] border-ink bg-ivory p-0 text-ink shadow-pop-lg open:animate-pop-in"
    >
      {course && tone && (
        <div>
          <div className={`flex items-start justify-between gap-4 p-6 ${tone.bg}`}>
            <div>
              <p className="text-sm font-extrabold text-ink-soft">
                {audienceLabels[course.audience]} · {levelLabels[course.level]} · {course.ages}
              </p>
              <h3 id="quickview-title" className="mt-1 text-2xl font-extrabold sm:text-3xl">
                {course.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border-2 border-ink bg-ivory transition hover:rotate-90"
            >
              <Icon name="x" />
              <span className="sr-only">Đóng</span>
            </button>
          </div>

          <div className="grid gap-6 p-6">
            <dl className="grid grid-cols-2 gap-3">
              {[
                ["Học phí", course.fee],
                ["Thời lượng", course.duration],
                ["Mỗi buổi", course.sessionLength],
                ["Sĩ số", course.classSize],
                ["Hình thức", course.mode],
              ].map(([k, v]) => (
                <div key={k} className="rounded-2xl border-2 border-ink/10 bg-cream p-3">
                  <dt className="text-xs font-extrabold tracking-wide text-ink-soft uppercase">{k}</dt>
                  <dd className="mt-0.5 font-bold">{v}</dd>
                </div>
              ))}
            </dl>

            <div>
              <h4 className="mb-2 flex items-center gap-2 text-lg font-bold">
                <Icon name="calendar" /> Lịch học mẫu
              </h4>
              <table className="w-full overflow-hidden rounded-2xl border-2 border-ink text-left">
                <thead className={tone.accent}>
                  <tr>
                    <th scope="col" className="px-4 py-2 text-sm font-extrabold">Ngày</th>
                    <th scope="col" className="px-4 py-2 text-sm font-extrabold">Giờ</th>
                  </tr>
                </thead>
                <tbody>
                  {course.schedule.map((s) => (
                    <tr key={s.day + s.time} className="border-t-2 border-ink/10">
                      <td className="px-4 py-2 font-bold">{s.day}</td>
                      <td className="px-4 py-2">{s.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-2 text-sm text-ink-soft">* Lịch có thể điều chỉnh theo nhóm học viên.</p>
            </div>

            <div>
              <h4 className="mb-2 text-lg font-bold">Sau khóa học, bạn sẽ…</h4>
              <ul className="grid gap-2">
                {course.outcomes.map((o) => (
                  <li key={o} className="flex gap-2">
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-mint-300">
                      <Icon name="check" className="size-3.5" strokeWidth={3} />
                    </span>
                    {o}
                  </li>
                ))}
              </ul>
            </div>

            <button type="button" onClick={register} className="btn btn-primary w-full">
              Đăng ký học thử khóa này
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

export function Courses() {
  const [audience, setAudience] = useState<Filter<Audience>>("all");
  const [level, setLevel] = useState<Filter<Level>>("all");
  const [active, setActive] = useState<Course | null>(null);

  const filtered = useMemo(
    () =>
      courses.filter(
        (c) => (audience === "all" || c.audience === audience) && (level === "all" || c.level === level),
      ),
    [audience, level],
  );

  return (
    <section id="courses" aria-labelledby="courses-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="courses-title"
          eyebrow={headings.courses.eyebrow}
          title={headings.courses.title}
          desc={headings.courses.desc}
        />

        <div className="mb-8 grid gap-3 rounded-[1.75rem] border-2 border-ink/10 bg-ivory p-4 sm:p-5">
          <FilterGroup label="Đối tượng" value={audience} options={audienceLabels} onChange={setAudience} />
          <FilterGroup label="Trình độ" value={level} options={levelLabels} onChange={setLevel} />
        </div>

        <p className="sr-only" aria-live="polite">
          Đang hiển thị {filtered.length} khóa học
        </p>

        {filtered.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <CourseCard key={`${c.id}-${audience}-${level}`} course={c} onOpen={() => setActive(c)} />
            ))}
          </div>
        ) : (
          <div className="card mx-auto max-w-lg animate-pop-in p-8 text-center">
            <p className="text-4xl" aria-hidden="true">🔍</p>
            <p className="mt-3 text-lg font-bold">Chưa có khóa học khớp bộ lọc này.</p>
            <p className="mt-1 text-ink-soft">Đừng lo — cô có thể thiết kế lộ trình riêng cho bạn!</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  setAudience("all");
                  setLevel("all");
                }}
              >
                Xem tất cả
              </button>
              <a href="#register" className="btn btn-primary btn-sm">
                Nhận tư vấn
              </a>
            </div>
          </div>
        )}
      </div>

      <QuickView course={active} onClose={() => setActive(null)} />
    </section>
  );
}
