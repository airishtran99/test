/**
 * NỘI DUNG GIỚI THIỆU (song ngữ Việt / Anh).
 * Mỗi chuỗi có dạng { vi: "...", en: "..." } — sửa cả hai bản cho khớp.
 */
import type { Bi } from "@/lib/i18n";
import type { IconName } from "@/components/Icon";
import type { Tone } from "@/lib/tones";
import { site } from "./site";

export const nav: { href: string; label: Bi }[] = [
  { href: "#about", label: { vi: "Về cô", en: "About" } },
  { href: "#courses", label: { vi: "Khóa học", en: "Courses" } },
  { href: "#try", label: { vi: "Thử ngay", en: "Try it" } },
  // Mục cảm nhận ẩn khi web còn dùng dữ liệu mẫu
  ...(site.preview ? [] : [{ href: "#reviews", label: { vi: "Cảm nhận", en: "Reviews" } }]),
  { href: "#faq", label: { vi: "Hỏi đáp", en: "FAQ" } },
];

export const cta = {
  trial: { vi: "Đăng ký học thử", en: "Book a trial" },
};

export const hero = {
  badge: { vi: "Lớp nhỏ · Tối đa 6 bạn/lớp", en: "Small classes · Max 6 per class" },
  titleStart: { vi: "Học tiếng Anh", en: "Learning English" },
  titleHighlight: { vi: "vui như chơi", en: "feels like play" },
  titleEnd: { vi: ", tiến bộ thấy rõ từng tuần!", en: ", with progress you can see every week!" },
  description: {
    vi: "Cô Tâm đồng hành cùng bé tiểu học, các bạn mất gốc và người đi làm — học qua trò chơi, bài hát và tình huống thật, để ai cũng tự tin mở lời.",
    en: "Teacher Tâm guides young learners, students starting from scratch and busy professionals — through games, songs and real-life situations, so everyone speaks up with confidence.",
  },
  ctaPrimary: { vi: "Học thử miễn phí", en: "Free trial class" },
  ctaSecondary: { vi: "Xem lộ trình", en: "See learning paths" },
  trust: [
    { vi: "Buổi học thử 0đ", en: "Free first lesson" },
    { vi: "Online & tại lớp", en: "Online & in-class" },
    { vi: "Báo cáo tiến độ mỗi tháng", en: "Monthly progress reports" },
  ] as Bi[],
  floatCards: {
    rating: { vi: "phụ huynh hài lòng", en: "happy parents" },
    speak: { vi: "Nói ngay từ buổi đầu", en: "Speaking from day one" },
  },
};

export const about = {
  eyebrow: { vi: "Về cô Tâm", en: "Meet Teacher Tâm" },
  title: {
    vi: "Một người bạn đồng hành, không chỉ là người chấm điểm",
    en: "A learning buddy, not just a grader",
  },
  story: [
    {
      vi: "Cô từng là cô bé sợ nói tiếng Anh nhất lớp. Chính vì vậy cô hiểu cảm giác ngại ngùng, sợ sai — và tin rằng ai cũng có thể nói tiếng Anh tự nhiên nếu được học trong một không gian an toàn, vui vẻ.",
      en: "I used to be the shyest English speaker in my class. That's why I understand the fear of making mistakes — and I believe anyone can speak English naturally when they learn in a safe, joyful space.",
    },
    {
      vi: "Sau hơn 8 năm đứng lớp, cô xây dựng phương pháp học “ít học thuộc – nhiều sử dụng”: học viên được nghe, nói và chơi với ngôn ngữ ngay trong buổi học, rồi ôn lại thông minh ở nhà.",
      en: "After 8+ years of teaching, I built a “less memorising, more using” method: students listen, speak and play with the language in every lesson, then review smartly at home.",
    },
  ] as Bi[],
  strengths: [
    {
      icon: "award",
      title: { vi: "IELTS 8.0 · TESOL quốc tế", en: "IELTS 8.0 · TESOL certified" },
      desc: { vi: "Phát âm chuẩn, giáo án bài bản theo khung CEFR.", en: "Clear pronunciation and CEFR-aligned lesson plans." },
    },
    {
      icon: "users",
      title: { vi: "Lớp nhỏ, quan tâm từng bạn", en: "Small classes, personal care" },
      desc: { vi: "Tối đa 6 học viên để ai cũng được nói nhiều.", en: "Max 6 learners so everyone gets talking time." },
    },
    {
      icon: "heart",
      title: { vi: "Kiên nhẫn & tích cực", en: "Patient & encouraging" },
      desc: { vi: "Sai là bình thường — khen đúng lúc, sửa nhẹ nhàng.", en: "Mistakes are welcome — praise often, correct gently." },
    },
  ] as { icon: IconName; title: Bi; desc: Bi }[],
  stats: [
    { value: "500+", label: { vi: "học viên đã đồng hành", en: "learners taught" }, tone: "mint" },
    { value: "8+", label: { vi: "năm kinh nghiệm đứng lớp", en: "years of teaching" }, tone: "butter" },
    { value: "8.0", label: { vi: "IELTS Overall", en: "IELTS Overall" }, tone: "peach" },
    { value: "98%", label: { vi: "phụ huynh giới thiệu bạn bè", en: "parents refer friends" }, tone: "lilac" },
  ] as { value: string; label: Bi; tone: Tone }[],
};

export const method = {
  eyebrow: { vi: "Phương pháp 4 bước", en: "The 4-step method" },
  title: { vi: "Mỗi buổi học là một chuyến phiêu lưu nhỏ", en: "Every lesson is a little adventure" },
  steps: [
    {
      icon: "ear",
      tone: "mint",
      title: { vi: "Nghe thật nhiều", en: "Listen a lot" },
      desc: { vi: "Bài hát, câu chuyện, video ngắn giúp tai quen âm chuẩn.", en: "Songs, stories and short clips tune the ear to real sounds." },
    },
    {
      icon: "chat",
      tone: "butter",
      title: { vi: "Nói ngay lập tức", en: "Speak right away" },
      desc: { vi: "Mẫu câu được dùng ngay qua đóng vai, hỏi – đáp theo cặp.", en: "New patterns are used instantly through role-play and pair talk." },
    },
    {
      icon: "game",
      tone: "peach",
      title: { vi: "Chơi mà học", en: "Learn through play" },
      desc: { vi: "Trò chơi, flashcard, thử thách nhóm giữ năng lượng cả buổi.", en: "Games, flashcards and team challenges keep energy high." },
    },
    {
      icon: "refresh",
      tone: "lilac",
      title: { vi: "Ôn tập thông minh", en: "Review smartly" },
      desc: { vi: "Bài tập 10 phút/ngày + báo cáo tiến độ gửi phụ huynh.", en: "10-minute daily practice + progress reports for parents." },
    },
  ] as { icon: IconName; tone: Tone; title: Bi; desc: Bi }[],
};

/** Các cảnh trong video: `at` = giây bắt đầu. Đổi video thì sửa lại các mốc này. */
export const videoChapters: { at: number; tone: Tone; title: Bi; note: Bi }[] = [
  {
    at: 0,
    tone: "mint",
    title: { vi: "Soát lại thay đổi", en: "Review the changes" },
    note: { vi: "Đầu tiên, xem mỗi lần sửa đã thay đổi những gì.", en: "First, let's see what each edit changed." },
  },
  {
    at: 6,
    tone: "butter",
    title: { vi: "Kiểm tra bản đăng", en: "Check the release" },
    note: { vi: "Bản mới đã lên mạng chưa? Còn việc nào chưa xong không?", en: "Is the new version live? Anything left to do?" },
  },
  {
    at: 15,
    tone: "peach",
    title: { vi: "Gõ cửa website", en: "Knock on the door" },
    note: { vi: "Cốc cốc! Thử xem website có mở được không nè.", en: "Knock knock! Let's see if the website opens." },
  },
  {
    at: 23,
    tone: "lilac",
    title: { vi: "Hoàn thành!", en: "All done!" },
    note: { vi: "Xong rồi! Bạn đang xem chính website đó đấy.", en: "Done! You're looking at that very website now." },
  },
];

export const videoText = {
  cover: { vi: "Bấm để xem", en: "Tap to watch" },
  intro: { vi: "Bật TV lên, mình dẫn bạn đi xem hậu trường nhé!", en: "Turn on the TV and I'll show you around!" },
  play: { vi: "Phát video", en: "Play video" },
  pause: { vi: "Tạm dừng", en: "Pause" },
  loading: { vi: "Đang tải video", en: "Loading video" },
  speed: { vi: "Tốc độ phát", en: "Playback speed" },
  full: { vi: "Toàn màn hình", en: "Full screen" },
  exitFull: { vi: "Thoát toàn màn hình", en: "Exit full screen" },
  endTitle: { vi: "Hết phim rồi!", en: "That's a wrap!" },
  replay: { vi: "Xem lại", en: "Watch again" },
  error: { vi: "Ôi, video chưa tải được.", en: "Oops, the video didn't load." },
  retry: { vi: "Thử lại", en: "Try again" },
};

/** Tiêu đề các mục còn lại */
export const headings = {
  courses: {
    eyebrow: { vi: "Khóa học & lộ trình", en: "Courses & paths" },
    title: { vi: "Chọn lớp vừa vặn với bạn", en: "Find the class that fits you" },
    desc: {
      vi: "Lọc theo đối tượng và trình độ, bấm “Xem nhanh” để xem học phí, thời lượng và lịch học mẫu.",
      en: "Filter by learner and level, then tap “Quick view” for fees, duration and a sample schedule.",
    },
  },
  try: {
    eyebrow: { vi: "Thử 1 câu tiếng Anh", en: "Try a little English" },
    title: { vi: "Chơi thử ngay — không cần đăng ký!", en: "Have a go — no sign-up needed!" },
    desc: {
      vi: "Lật flashcard, bấm nghe phát âm và xem mẹo nhỏ của cô.",
      en: "Flip flashcards, listen to the pronunciation and read the teacher's tips.",
    },
  },
  video: {
    eyebrow: { vi: "Hậu trường", en: "Behind the scenes" },
    title: { vi: "Website này được làm ra thế nào?", en: "How is this website made?" },
    desc: {
      vi: "Video 40 giây quay màn hình lúc website đang được xây dựng cùng trợ lý AI (không có tiếng).",
      en: "A 40-second screen recording of the website being built with an AI assistant (no sound).",
    },
  },
  reviews: {
    eyebrow: { vi: "Học viên & phụ huynh nói gì", en: "What learners & parents say" },
    title: { vi: "Những nụ cười sau mỗi buổi học", en: "Smiles after every lesson" },
  },
  faq: {
    eyebrow: { vi: "Câu hỏi thường gặp", en: "FAQ" },
    title: { vi: "Bạn đang băn khoăn điều gì?", en: "Anything on your mind?" },
  },
  register: {
    eyebrow: { vi: "Học thử miễn phí", en: "Free trial" },
    title: { vi: "Đặt lịch học thử hoặc nhận tư vấn", en: "Book a trial or get advice" },
    desc: {
      vi: "Điền vài thông tin, cô sẽ liên hệ qua điện thoại / Zalo trong vòng 24 giờ để kiểm tra trình độ và xếp lớp phù hợp.",
      en: "Leave a few details and I'll reach out by phone / Zalo within 24 hours to check your level and find the right class.",
    },
  },
};
