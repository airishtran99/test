/**
 * DỮ LIỆU WIDGET “THỬ 1 CÂU TIẾNG ANH”.
 * - flashcards: từ vựng lật thẻ
 * - sentences: câu mẫu; bọc từ cần nhấn giọng trong *dấu sao*
 */
import type { Tone } from "@/lib/tones";

export type Flashcard = {
  word: string;
  emoji: string;
  ipa: string;
  meaning: string;
  example: string;
  tip: string;
  tone: Tone;
};

export const flashcards: Flashcard[] = [
  {
    word: "butterfly",
    emoji: "🦋",
    ipa: "/ˈbʌt.ɚ.flaɪ/",
    meaning: "con bướm",
    example: "A butterfly is sitting on the flower.",
    tip: "Nhấn mạnh âm đầu: BUT-ter-fly. Âm “t” ở giữa đọc nhẹ, gần giống “đ”.",
    tone: "lilac",
  },
  {
    word: "giraffe",
    emoji: "🦒",
    ipa: "/dʒəˈræf/",
    meaning: "con hươu cao cổ",
    example: "The giraffe has a very long neck.",
    tip: "Nhấn âm thứ hai: gi-RAFFE. Chữ “g” đọc là /dʒ/ như “dj”, không phải “g”.",
    tone: "butter",
  },
  {
    word: "thirsty",
    emoji: "🥤",
    ipa: "/ˈθɝː.sti/",
    meaning: "khát nước",
    example: "I'm so thirsty. Can I have some water?",
    tip: "Âm /θ/: đặt đầu lưỡi giữa hai hàm răng rồi thổi hơi nhẹ — đừng đọc thành “th” hay “s” kiểu Việt nhé.",
    tone: "mint",
  },
  {
    word: "vegetable",
    emoji: "🥦",
    ipa: "/ˈvedʒ.tə.bəl/",
    meaning: "rau củ",
    example: "Eat your vegetables, they make you strong!",
    tip: "Chỉ có 3 âm tiết: VEDJ-tə-bəl. Nhiều bạn đọc thừa thành “ve-ge-ta-bồ”.",
    tone: "peach",
  },
  {
    word: "comfortable",
    emoji: "🛋️",
    ipa: "/ˈkʌmf.tɚ.bəl/",
    meaning: "thoải mái, dễ chịu",
    example: "This sofa is really comfortable.",
    tip: "Đọc gọn 3 âm tiết: KUMF-tər-bəl. Phần “or” gần như bị nuốt đi.",
    tone: "butter",
  },
  {
    word: "delicious",
    emoji: "😋",
    ipa: "/dɪˈlɪʃ.əs/",
    meaning: "ngon tuyệt",
    example: "Mom's pho is delicious!",
    tip: "Nhấn âm thứ hai: de-LI-cious. Cụm “ci” đọc là /ʃ/ như “sh”.",
    tone: "peach",
  },
  {
    word: "umbrella",
    emoji: "☂️",
    ipa: "/ʌmˈbrel.ə/",
    meaning: "cái ô, cái dù",
    example: "Don't forget your umbrella, it's raining.",
    tip: "Nhấn âm thứ hai: um-BREL-la. Âm đầu /ʌ/ ngắn như “ă”.",
    tone: "mint",
  },
  {
    word: "schedule",
    emoji: "📅",
    ipa: "/ˈskedʒ.uːl/",
    meaning: "lịch trình",
    example: "Let me check my schedule for next week.",
    tip: "Giọng Mỹ đọc là SKE-jool. Giọng Anh có thể đọc SHED-yool — cả hai đều đúng!",
    tone: "lilac",
  },
];

export type Sentence = { text: string; meaning: string; tip: string };

export const sentences: Sentence[] = [
  {
    text: "Nice to *meet* you!",
    meaning: "Rất vui được gặp bạn!",
    tip: "Nối âm: “meet you” đọc liền thành “mee-chu” — /t/ gặp /j/ biến thành /tʃ/.",
  },
  {
    text: "Could you *help* me, *please*?",
    meaning: "Bạn có thể giúp mình được không?",
    tip: "“Could you” đọc liền thành “cu-djou”. Lên giọng nhẹ ở cuối câu để nghe lịch sự hơn.",
  },
  {
    text: "What do you *do* for a *living*?",
    meaning: "Bạn làm nghề gì?",
    tip: "Người bản xứ nói nhanh “What do you” thành “wha-da-ya”. Nhấn vào “do” và “living”.",
  },
  {
    text: "Can I *have* a *glass* of *water*?",
    meaning: "Cho mình xin một cốc nước nhé?",
    tip: "“glass of” nối thành “gla-sov”. Giọng Mỹ đọc “water” với âm t bật nhẹ như “wa-đơ”.",
  },
  {
    text: "I'm *looking* *forward* to it!",
    meaning: "Mình rất mong chờ điều đó!",
    tip: "Từ “to” đọc yếu thành /tə/. Nhấn vào “looking” và “forward” để câu có nhịp vui tươi.",
  },
];
