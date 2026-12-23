/**
 * DANH SÁCH KHÓA HỌC — thêm / sửa / xóa khóa học tại đây.
 * ⚠️ Học phí, lịch học là DỮ LIỆU MẪU.
 */
import type { Tone } from "@/lib/tones";

export type Audience = "kids" | "teens" | "adults";
export type Level = "starter" | "elementary" | "intermediate";

export const audienceLabels: Record<Audience, string> = {
  kids: "Trẻ em tiểu học",
  teens: "Học sinh mất gốc",
  adults: "Người đi làm",
};

export const levelLabels: Record<Level, string> = {
  starter: "Mới bắt đầu",
  elementary: "Sơ cấp",
  intermediate: "Trung cấp",
};

export type Course = {
  id: string;
  title: string;
  tagline: string;
  audience: Audience;
  level: Level;
  ages: string;
  tone: Tone;
  sticker: "star" | "heart" | "cloud" | "pencil" | "bubble" | "sparkle";
  fee: string;
  duration: string;
  sessionLength: string;
  classSize: string;
  mode: string;
  schedule: { day: string; time: string }[];
  outcomes: string[];
  badge?: string;
};

export const courses: Course[] = [
  {
    id: "phonics-fun",
    title: "Phonics Vui Nhộn",
    tagline: "Đánh vần, đọc to và hát cùng cô — nền móng phát âm chuẩn từ nhỏ.",
    audience: "kids",
    level: "starter",
    ages: "6 – 8 tuổi",
    tone: "butter",
    sticker: "star",
    fee: "1.400.000đ / tháng",
    duration: "3 tháng · 24 buổi",
    sessionLength: "60 phút / buổi",
    classSize: "4 – 6 bé",
    mode: "Tại lớp",
    schedule: [
      { day: "Thứ 3 & Thứ 5", time: "17:30 – 18:30" },
      { day: "Thứ 7", time: "8:30 – 9:30 (lớp bù)" },
    ],
    outcomes: [
      "Nhận diện 44 âm cơ bản trong tiếng Anh",
      "Tự đọc được truyện tranh ngắn",
      "Hát thuộc 10+ bài hát thiếu nhi",
    ],
    badge: "Bán chạy",
  },
  {
    id: "little-explorers",
    title: "Little Explorers",
    tagline: "Khám phá thế giới bằng tiếng Anh qua dự án, trò chơi và kể chuyện.",
    audience: "kids",
    level: "elementary",
    ages: "8 – 11 tuổi",
    tone: "mint",
    sticker: "cloud",
    fee: "1.600.000đ / tháng",
    duration: "4 tháng · 32 buổi",
    sessionLength: "75 phút / buổi",
    classSize: "4 – 6 bé",
    mode: "Tại lớp / Online",
    schedule: [
      { day: "Thứ 2 & Thứ 4", time: "18:00 – 19:15" },
      { day: "Chủ nhật", time: "9:00 – 10:15" },
    ],
    outcomes: [
      "Giới thiệu bản thân, gia đình, sở thích trôi chảy",
      "Làm thuyết trình mini 2 phút",
      "Sẵn sàng cho chứng chỉ Cambridge Movers / Flyers",
    ],
  },
  {
    id: "zero-to-hero",
    title: "Lấy Gốc Thần Tốc",
    tagline: "Hệ thống lại ngữ pháp & từ vựng nền tảng, hết sợ tiếng Anh trên lớp.",
    audience: "teens",
    level: "starter",
    ages: "Lớp 6 – 12",
    tone: "peach",
    sticker: "pencil",
    fee: "1.500.000đ / tháng",
    duration: "3 tháng · 24 buổi",
    sessionLength: "90 phút / buổi",
    classSize: "3 – 6 bạn",
    mode: "Tại lớp / Online",
    schedule: [
      { day: "Thứ 3 & Thứ 6", time: "19:00 – 20:30" },
      { day: "Thứ 7", time: "14:00 – 15:30" },
    ],
    outcomes: [
      "Nắm chắc 12 thì và cấu trúc câu cơ bản",
      "1.000 từ vựng thông dụng theo chủ đề",
      "Cải thiện điểm kiểm tra trên lớp rõ rệt",
    ],
    badge: "Cho bạn mất gốc",
  },
  {
    id: "teen-confidence",
    title: "Teen Speak Up",
    tagline: "Luyện nói, tranh biện nhẹ nhàng và kỹ năng thuyết trình bằng tiếng Anh.",
    audience: "teens",
    level: "intermediate",
    ages: "13 – 17 tuổi",
    tone: "lilac",
    sticker: "bubble",
    fee: "1.800.000đ / tháng",
    duration: "3 tháng · 24 buổi",
    sessionLength: "90 phút / buổi",
    classSize: "4 – 6 bạn",
    mode: "Online",
    schedule: [{ day: "Thứ 4 & Chủ nhật", time: "19:30 – 21:00" }],
    outcomes: [
      "Tự tin thuyết trình 5 phút trước lớp",
      "Diễn đạt quan điểm có lập luận",
      "Làm quen dạng bài Speaking IELTS",
    ],
  },
  {
    id: "office-talk",
    title: "Giao Tiếp Công Sở",
    tagline: "Họp, email, small talk với đồng nghiệp nước ngoài — học xong dùng ngay.",
    audience: "adults",
    level: "elementary",
    ages: "Người đi làm",
    tone: "mint",
    sticker: "heart",
    fee: "2.200.000đ / tháng",
    duration: "2 tháng · 16 buổi",
    sessionLength: "90 phút / buổi",
    classSize: "3 – 5 người",
    mode: "Online buổi tối",
    schedule: [{ day: "Thứ 2 & Thứ 5", time: "20:00 – 21:30" }],
    outcomes: [
      "Tự giới thiệu và small talk tự nhiên",
      "Tham gia họp, trình bày ý kiến ngắn",
      "Viết email công việc rõ ràng, lịch sự",
    ],
  },
  {
    id: "one-on-one",
    title: "Kèm 1-1 Theo Mục Tiêu",
    tagline: "Lộ trình riêng cho phỏng vấn, du lịch, du học hoặc luyện phát âm chuyên sâu.",
    audience: "adults",
    level: "intermediate",
    ages: "Từ 16 tuổi",
    tone: "butter",
    sticker: "sparkle",
    fee: "450.000đ / buổi",
    duration: "Linh hoạt · từ 10 buổi",
    sessionLength: "60 phút / buổi",
    classSize: "1 kèm 1",
    mode: "Online / Tại lớp",
    schedule: [{ day: "Tự chọn", time: "Khung 7:00 – 21:30" }],
    outcomes: [
      "Lộ trình thiết kế riêng sau buổi kiểm tra",
      "Sửa lỗi phát âm từng âm một",
      "Luyện phỏng vấn / thuyết trình theo tình huống thật",
    ],
    badge: "Linh hoạt",
  },
];
