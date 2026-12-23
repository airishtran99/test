/**
 * CẢM NHẬN HỌC VIÊN & PHỤ HUYNH.
 * ⚠️ Đây là NỘI DUNG MẪU để dựng giao diện — hãy thay bằng cảm nhận thật
 * (có sự đồng ý của người viết) trước khi đưa website lên mạng.
 */
import type { Tone } from "@/lib/tones";

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  rating: 1 | 2 | 3 | 4 | 5;
  tone: Tone;
};

export const testimonials: Testimonial[] = [
  {
    name: "Chị Thu Hà",
    role: "Mẹ bé Bông · lớp Phonics Vui Nhộn",
    quote: "Bé nhà mình trước sợ tiếng Anh lắm, giờ tối nào cũng đòi hát bài cô dạy. Cô gửi nhận xét sau mỗi buổi nên mình nắm rất rõ con học gì.",
    rating: 5,
    tone: "butter",
  },
  {
    name: "Minh Khoa",
    role: "Học sinh lớp 9 · Lấy Gốc Thần Tốc",
    quote: "Em mất gốc từ lớp 6, học với cô 3 tháng thì điểm kiểm tra từ 4 lên 7.5. Cô giảng dễ hiểu, không bao giờ làm em thấy ngại khi hỏi lại.",
    rating: 5,
    tone: "peach",
  },
  {
    name: "Anh Quốc Bảo",
    role: "Kỹ sư phần mềm · Giao Tiếp Công Sở",
    quote: "Lớp buổi tối rất hợp với người đi làm. Sau khóa học mình đã tự tin small talk và trình bày trong các cuộc họp với khách hàng nước ngoài.",
    rating: 5,
    tone: "mint",
  },
  {
    name: "Chị Ngọc Mai",
    role: "Mẹ bé Su · Little Explorers",
    quote: "Lớp nhỏ nên cô để ý từng bé. Con mình tự tin thuyết trình về con vật yêu thích trước cả lớp — điều mà trước đây mình không dám nghĩ tới.",
    rating: 5,
    tone: "lilac",
  },
  {
    name: "Thanh Trúc",
    role: "Sinh viên · Kèm 1-1",
    quote: "Cô sửa phát âm cực kỳ kỹ, từng âm cuối một. Mình đã vượt qua vòng phỏng vấn tiếng Anh của công ty mơ ước!",
    rating: 5,
    tone: "butter",
  },
  {
    name: "Anh Hoàng Long",
    role: "Bố bé Tin · Phonics Vui Nhộn",
    quote: "Giờ học vui, bé về nhà còn dạy lại cho cả nhà. Lịch học linh hoạt, có lớp bù cuối tuần nên rất tiện cho gia đình.",
    rating: 4,
    tone: "mint",
  },
];
