# Cô Tâm – English Corner 🌟

Website giới thiệu và đăng ký học thử cho lớp tiếng Anh của cô Tâm.
Stack: **Next.js 15 (App Router) + TypeScript + Tailwind CSS v4**. Không dùng thư viện UI hay animation nặng.

## 1. Chạy trên máy

Cần **Node.js 18.18+** (khuyên dùng bản LTS 20 hoặc 22).

```bash
npm install        # cài thư viện (chỉ lần đầu)
npm run dev        # chạy chế độ phát triển → http://localhost:3000
```

Các lệnh khác:

| Lệnh | Công dụng |
| --- | --- |
| `npm run build` | Build bản production |
| `npm start` | Chạy bản đã build |
| `npm run lint` | Kiểm tra lỗi code (ESLint) |
| `npm run typecheck` | Kiểm tra kiểu TypeScript |

## 2. Cấu trúc thư mục

```
app/
  layout.tsx        Font, SEO, script chọn ngôn ngữ
  page.tsx          Ghép các phần của trang
  globals.css       🎨 BẢNG MÀU, nút, hiệu ứng
  api/trial/        API nhận form đăng ký học thử
components/         Từng phần giao diện (Header, Hero, Courses…)
data/               ✏️ TOÀN BỘ NỘI DUNG — sửa ở đây là chính
  site.ts           Tên, liên hệ, mạng xã hội, ảnh cô giáo
  content.ts        Chữ phần giới thiệu (song ngữ Việt/Anh)
  courses.ts        Danh sách khóa học, học phí, lịch mẫu
  faq.ts            Câu hỏi thường gặp
  testimonials.ts   Cảm nhận học viên
  flashcards.ts     Từ vựng & câu mẫu cho widget “Thử 1 câu”
lib/                Hàm dùng chung (song ngữ, kiểm tra form, màu thẻ)
public/images/      Ảnh
```

## 3. Đổi nội dung

- **Tên, số điện thoại, Zalo, email, địa chỉ, link mạng xã hội** → `data/site.ts`
- **Khóa học**: thêm/sửa một mục trong mảng `courses` ở `data/courses.ts`.
  `tone` chọn màu thẻ (`mint` | `butter` | `peach` | `lilac`), `sticker` chọn hình trang trí.
  Đối tượng và trình độ dùng cho bộ lọc nằm ở `audienceLabels` / `levelLabels`.
- **FAQ** → `data/faq.ts` · **Cảm nhận** → `data/testimonials.ts`
- **Flashcard / câu mẫu** → `data/flashcards.ts`. Trong câu mẫu, bọc từ cần nhấn giọng bằng dấu sao: `Nice to *meet* you!`

### Song ngữ Việt / Anh
Nút **EN/VI** trên thanh menu chuyển ngôn ngữ cho các phần giới thiệu (menu, hero, về cô, phương pháp, tiêu đề các mục).
Mỗi chuỗi trong `data/content.ts` có dạng `{ vi: "...", en: "..." }` — nhớ sửa cả hai.
Danh sách khóa học, FAQ, cảm nhận và form hiện chỉ có tiếng Việt.

### Đổi ảnh cô giáo
1. Chép ảnh (khuyên dùng ảnh dọc, tỉ lệ khoảng 10:11, rộng ≥ 800px) vào `public/images/`, ví dụ `teacher.jpg`.
2. Trong `data/site.ts` đổi `teacherPhoto: "/images/teacher.jpg"` và sửa `teacherPhotoAlt`.

## 4. Đổi màu sắc & font

Mở `app/globals.css`, khối `@theme` ở đầu file:

```css
--color-cream: #fff8ee;   /* nền chính */
--color-ink: #2b2340;     /* chữ chính */
--color-mint-300: ...;    /* xanh mint */
--color-butter-300: ...;  /* vàng bơ */
--color-peach-500: ...;   /* hồng đào – nút chính */
```

Đổi mã màu ở đây thì toàn bộ trang tự cập nhật. Sắc độ `-700` dùng cho chữ trên nền nhạt — nên giữ đủ đậm để dễ đọc.
Font (Baloo 2 cho tiêu đề, Nunito cho nội dung) khai báo trong `app/layout.tsx`.

## 5. Form đăng ký học thử

Form kiểm tra: họ tên, số điện thoại Việt Nam, email (nếu có), đối tượng học; có ô bẫy chống spam.
Dữ liệu gửi tới `app/api/trial/route.ts` — **hiện mới chỉ in ra terminal**, chưa lưu ở đâu.
Cần kết nối một trong các cách: gửi email (Resend, Nodemailer), ghi Google Sheets, CRM, Zalo OA hoặc Telegram bot.

Trên GitHub Pages (web tĩnh) API không chạy, nên form chỉ báo "chưa nhận đăng ký".

### Đưa web lên GitHub Pages
Mỗi lần push lên `main`, GitHub tự build và cập nhật https://airishtran99.github.io/test/ (xem `.github/workflows/pages.yml`).
Khi đã thay hết dữ liệu mẫu, đổi `preview: false` trong `data/site.ts` để bỏ dải thông báo và hiện lại mục cảm nhận.

## 6. Việc cần làm trước khi đưa lên mạng

- [ ] Thay ảnh minh họa `public/images/teacher.svg` bằng ảnh thật
- [ ] Thay thông tin liên hệ & link mạng xã hội trong `data/site.ts` (hiện là dữ liệu mẫu)
- [ ] Thay **cảm nhận học viên** bằng cảm nhận thật (có sự đồng ý của người viết)
- [ ] Kiểm tra lại số liệu (500+ học viên, IELTS 8.0…), học phí, lịch học
- [ ] Kết nối backend cho form (mục 5)
- [ ] Đặt domain thật vào `site.url` (SEO / chia sẻ Facebook)
- [ ] (Tuỳ chọn) Thêm ảnh chia sẻ mạng xã hội `app/opengraph-image.png` (1200×630)

Triển khai dễ nhất: đẩy code lên GitHub rồi import vào [Vercel](https://vercel.com) (miễn phí cho dự án cá nhân).
