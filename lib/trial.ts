/** Kiểu dữ liệu & kiểm tra form đăng ký học thử — dùng chung cho trình duyệt và API. */

export type TrialInput = {
  name: string;
  phone: string;
  email: string;
  audience: string;
  course: string;
  slots: string[];
  note: string;
  /** Ô bẫy spam (ẩn với người dùng thật). */
  website?: string;
};

export type TrialErrors = Partial<Record<keyof TrialInput, string>>;

export const emptyTrial: TrialInput = {
  name: "",
  phone: "",
  email: "",
  audience: "",
  course: "",
  slots: [],
  note: "",
  website: "",
};

export const normalizePhone = (p: string) => p.replace(/[\s.\-()]/g, "");

// Số di động Việt Nam: 0 hoặc +84, theo sau 3/5/7/8/9 và 8 chữ số
const VN_PHONE = /^(0|\+84)(3|5|7|8|9)\d{8}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateTrial(d: TrialInput): TrialErrors {
  const e: TrialErrors = {};
  const name = (d.name ?? "").trim();
  if (name.length < 2) e.name = "Cho cô xin tên của bạn nhé (ít nhất 2 ký tự).";
  else if (name.length > 80) e.name = "Tên hơi dài, bạn rút gọn giúp cô nhé.";

  const phone = normalizePhone(d.phone ?? "");
  if (!phone) e.phone = "Cô cần số điện thoại / Zalo để liên hệ xếp lớp.";
  else if (!VN_PHONE.test(phone)) e.phone = "Số chưa đúng định dạng, ví dụ: 0901 234 567.";

  const email = (d.email ?? "").trim();
  if (email && !EMAIL.test(email)) e.email = "Email chưa đúng, ví dụ: ten@gmail.com.";

  if (!d.audience) e.audience = "Bạn chọn giúp cô đối tượng học nhé.";
  if ((d.note ?? "").length > 500) e.note = "Ghi chú tối đa 500 ký tự.";
  return e;
}
