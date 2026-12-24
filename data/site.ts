/**
 * THÔNG TIN CHUNG — sửa tên thương hiệu, liên hệ, mạng xã hội tại đây.
 * ⚠️ Các giá trị dưới đây là DỮ LIỆU MẪU, cần thay bằng thông tin thật.
 */
export const site = {
  /**
   * true = web còn dùng dữ liệu mẫu: hiện dải "Bản xem trước", ẩn cảm nhận & điểm đánh giá mẫu,
   * không cho Google lập chỉ mục. Đổi thành false khi đã thay toàn bộ bằng thông tin thật.
   */
  preview: true as boolean,

  brand: "English Corner",
  teacher: "Cô Tâm",
  fullName: "Cô Tâm - English Corner",
  url: "https://airishtran99.github.io/test/", // đổi khi có domain riêng (dùng cho SEO / Open Graph)
  description:
    "Lớp tiếng Anh của cô Tâm: tiếng Anh vui cho trẻ tiểu học, lấy gốc cho học sinh, giao tiếp cho người đi làm. Lớp nhỏ, học thử miễn phí.",

  /** Ảnh cô giáo: đặt file vào /public/images rồi đổi đường dẫn. */
  teacherPhoto: "/images/teacher.svg",
  teacherPhotoAlt: "Cô Tâm đang cầm sách và mỉm cười",

  /** Video lưu trên Cloudflare R2 (bucket công khai english-corner-media). Để src: "" nếu muốn ẩn mục video. */
  demoVideo: {
    src: "https://pub-b181601133bc412fb3634b28c21bf0fd.r2.dev/website-demo.mp4",
    poster: "https://pub-b181601133bc412fb3634b28c21bf0fd.r2.dev/website-demo-poster.jpg",
    width: 2560,
    height: 1528,
  },

  contact: {
    phone: "0901 234 567",
    phoneHref: "tel:+84901234567",
    email: "lienhe@example.com",
    address: "123 Đường Hoa Sữa, Phường 7, Quận 3, TP. Hồ Chí Minh",
    hours: "Thứ 2 – Chủ nhật · 8:00 – 21:00",
  },

  socials: [
    { name: "Zalo", href: "https://zalo.me/0901234567", icon: "zalo" },
    { name: "Facebook", href: "https://facebook.com/", icon: "facebook" },
    { name: "TikTok", href: "https://tiktok.com/", icon: "tiktok" },
    { name: "YouTube", href: "https://youtube.com/", icon: "youtube" },
  ] as const,
};

export type SocialIcon = (typeof site.socials)[number]["icon"];
