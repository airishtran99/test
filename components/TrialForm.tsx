"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { audienceLabels, courses } from "@/data/courses";
import { headings } from "@/data/content";
import { site } from "@/data/site";
import { emptyTrial, validateTrial, type TrialErrors, type TrialInput } from "@/lib/trial";
import { SELECT_COURSE_EVENT } from "./Courses";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { HeartSticker, StarSticker } from "./Stickers";

const SLOTS = ["Sáng", "Chiều", "Tối", "Cuối tuần"];
const FIELD_ORDER: (keyof TrialInput)[] = ["name", "phone", "email", "audience", "course", "note"];

type Status = "idle" | "submitting" | "success" | "error" | "unavailable";

/** Bản web tĩnh (GitHub Pages) không có API nhận form → báo thật, không gửi dữ liệu đi. */
const IS_STATIC = process.env.NEXT_PUBLIC_STATIC_SITE === "true";

function ErrorText({ id, msg }: { id: string; msg?: string }) {
  if (!msg) return null;
  return (
    <p id={id} className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-peach-700">
      <Icon name="x" className="size-4" strokeWidth={3} /> {msg}
    </p>
  );
}

export function TrialForm() {
  const [data, setData] = useState<TrialInput>(emptyTrial);
  const [errors, setErrors] = useState<TrialErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [submittedName, setSubmittedName] = useState("");
  const successRef = useRef<HTMLDivElement>(null);

  // Nhận khóa học được chọn từ popup "Xem nhanh"
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const c = courses.find((x) => x.id === id);
      if (!c) return;
      setData((d) => ({ ...d, course: c.id, audience: c.audience }));
      setStatus((s) => (s === "success" ? "idle" : s));
    };
    window.addEventListener(SELECT_COURSE_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_COURSE_EVENT, onSelect);
  }, []);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const update = <K extends keyof TrialInput>(key: K, value: TrialInput[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const toggleSlot = (slot: string) =>
    update("slots", data.slots.includes(slot) ? data.slots.filter((s) => s !== slot) : [...data.slots, slot]);

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const errs = validateTrial(data);
    setErrors(errs);
    const firstInvalid = FIELD_ORDER.find((k) => errs[k]);
    if (firstInvalid) {
      document.getElementById(`trial-${firstInvalid}`)?.focus();
      return;
    }

    if (IS_STATIC) {
      setStatus("unavailable");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/trial", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSubmittedName(data.name.trim());
      setData(emptyTrial);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const invalid = (k: keyof TrialInput) => (errors[k] ? { "aria-invalid": true, "aria-describedby": `err-${k}` } : {});

  return (
    <section id="register" aria-labelledby="register-title" className="section relative overflow-hidden bg-peach-100">
      <StarSticker className="pointer-events-none absolute top-24 left-[4%] hidden w-16 animate-wiggle lg:block" />
      <HeartSticker className="pointer-events-none absolute right-[5%] bottom-24 hidden w-14 animate-float lg:block" />

      <div className="container-x max-w-3xl">
        <SectionHeading
          id="register-title"
          eyebrow={headings.register.eyebrow}
          title={headings.register.title}
          desc={headings.register.desc}
        />

        <Reveal>
          <div className="card p-6 shadow-pop-lg sm:p-10">
            {status === "success" ? (
              <div ref={successRef} tabIndex={-1} role="status" className="animate-pop-in py-6 text-center outline-none">
                <div className="mx-auto mb-4 flex w-fit items-end gap-1">
                  <HeartSticker className="w-12 animate-float" />
                  <StarSticker className="w-20 animate-wiggle" />
                  <HeartSticker className="w-10 animate-float-slow" />
                </div>
                <h3 className="text-3xl font-extrabold">Yay! Cảm ơn {submittedName || "bạn"} 🎉</h3>
                <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-ink-soft">
                  Cô đã nhận được thông tin rồi nhé. Trong vòng 24 giờ cô sẽ gọi điện hoặc nhắn Zalo để hẹn lịch học thử
                  phù hợp nhất.
                </p>
                <p className="mt-2 text-ink-soft">
                  Cần gấp? Gọi ngay{" "}
                  <a href={site.contact.phoneHref} className="font-bold text-peach-700 underline underline-offset-4">
                    {site.contact.phone}
                  </a>
                </p>
                <button type="button" onClick={() => setStatus("idle")} className="btn btn-secondary mt-6">
                  Đăng ký thêm cho người khác
                </button>
              </div>
            ) : (
              <form noValidate onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
                <p className="text-sm text-ink-soft sm:col-span-2">
                  Mục có dấu <span className="font-bold text-peach-700">*</span> là bắt buộc.
                </p>

                <div className="sm:col-span-2">
                  <label htmlFor="trial-name" className="mb-1.5 block font-bold">
                    Họ tên học viên / phụ huynh <span className="text-peach-700">*</span>
                  </label>
                  <input
                    id="trial-name"
                    className="field"
                    autoComplete="name"
                    placeholder="VD: Nguyễn Thu Hà"
                    value={data.name}
                    onChange={(e) => update("name", e.target.value)}
                    {...invalid("name")}
                  />
                  <ErrorText id="err-name" msg={errors.name} />
                </div>

                <div>
                  <label htmlFor="trial-phone" className="mb-1.5 block font-bold">
                    Số điện thoại / Zalo <span className="text-peach-700">*</span>
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className="field"
                    placeholder="0901 234 567"
                    value={data.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    {...invalid("phone")}
                  />
                  <ErrorText id="err-phone" msg={errors.phone} />
                </div>

                <div>
                  <label htmlFor="trial-email" className="mb-1.5 block font-bold">
                    Email <span className="font-normal text-ink-soft">(không bắt buộc)</span>
                  </label>
                  <input
                    id="trial-email"
                    type="email"
                    autoComplete="email"
                    className="field"
                    placeholder="ten@gmail.com"
                    value={data.email}
                    onChange={(e) => update("email", e.target.value)}
                    {...invalid("email")}
                  />
                  <ErrorText id="err-email" msg={errors.email} />
                </div>

                <div>
                  <label htmlFor="trial-audience" className="mb-1.5 block font-bold">
                    Đối tượng học <span className="text-peach-700">*</span>
                  </label>
                  <select
                    id="trial-audience"
                    className="field cursor-pointer"
                    value={data.audience}
                    onChange={(e) => update("audience", e.target.value)}
                    {...invalid("audience")}
                  >
                    <option value="">— Chọn đối tượng —</option>
                    {Object.entries(audienceLabels).map(([k, v]) => (
                      <option key={k} value={k}>
                        {v}
                      </option>
                    ))}
                  </select>
                  <ErrorText id="err-audience" msg={errors.audience} />
                </div>

                <div>
                  <label htmlFor="trial-course" className="mb-1.5 block font-bold">
                    Khóa học quan tâm
                  </label>
                  <select
                    id="trial-course"
                    className="field cursor-pointer"
                    value={data.course}
                    onChange={(e) => update("course", e.target.value)}
                  >
                    <option value="">Chưa chắc — cần cô tư vấn</option>
                    {courses
                      .filter((c) => !data.audience || c.audience === data.audience)
                      .map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.title} ({c.ages})
                        </option>
                      ))}
                  </select>
                </div>

                <fieldset className="sm:col-span-2">
                  <legend className="mb-2 font-bold">Khung giờ bạn rảnh</legend>
                  <div className="flex flex-wrap gap-2">
                    {SLOTS.map((slot) => (
                      <label key={slot} className="chip">
                        <input
                          type="checkbox"
                          className="sr-only"
                          checked={data.slots.includes(slot)}
                          onChange={() => toggleSlot(slot)}
                        />
                        {data.slots.includes(slot) && <Icon name="check" className="size-4" strokeWidth={3} />}
                        {slot}
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="sm:col-span-2">
                  <label htmlFor="trial-note" className="mb-1.5 block font-bold">
                    Ghi chú cho cô <span className="font-normal text-ink-soft">(không bắt buộc)</span>
                  </label>
                  <textarea
                    id="trial-note"
                    rows={3}
                    maxLength={500}
                    className="field resize-y"
                    placeholder="VD: Bé 7 tuổi, đã học ở trường 1 năm, hơi nhút nhát khi nói…"
                    value={data.note}
                    onChange={(e) => update("note", e.target.value)}
                    {...invalid("note")}
                  />
                  <ErrorText id="err-note" msg={errors.note} />
                </div>

                {/* Ô bẫy spam: người thật không thấy */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 overflow-hidden">
                  <label>
                    Website
                    <input
                      tabIndex={-1}
                      autoComplete="off"
                      value={data.website}
                      onChange={(e) => update("website", e.target.value)}
                    />
                  </label>
                </div>

                {status === "unavailable" && (
                  <p role="alert" className="rounded-2xl border-2 border-peach-700 bg-peach-100 p-4 font-bold text-peach-700 sm:col-span-2">
                    Đây là bản xem trước nên form chưa nhận đăng ký. Thông tin bạn nhập chưa được gửi đi.
                  </p>
                )}

                {status === "error" && (
                  <p role="alert" className="rounded-2xl border-2 border-peach-700 bg-peach-100 p-4 font-bold text-peach-700 sm:col-span-2">
                    Ôi, gửi chưa thành công 😢 Bạn thử lại hoặc gọi cô {site.contact.phone} nhé!
                  </p>
                )}

                <div className="sm:col-span-2">
                  <button type="submit" disabled={status === "submitting"} className="btn btn-primary w-full text-lg">
                    {status === "submitting" ? (
                      <>
                        <span className="size-5 animate-spin rounded-full border-[3px] border-ink border-t-transparent" aria-hidden="true" />
                        Đang gửi…
                      </>
                    ) : (
                      <>
                        Gửi đăng ký học thử
                        <Icon name="arrowRight" />
                      </>
                    )}
                  </button>
                  <p className="mt-3 text-center text-sm text-ink-soft">
                    🔒 Thông tin chỉ dùng để cô liên hệ tư vấn, không chia sẻ cho bên thứ ba.
                  </p>
                </div>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
