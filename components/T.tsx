import type { Bi } from "@/lib/i18n";

/**
 * Hiển thị chuỗi song ngữ. Cả hai bản đều có trong HTML (tốt cho SEO),
 * CSS ẩn bản không dùng dựa vào thuộc tính data-lang trên <html>.
 */
export function T({ t }: { t: Bi }) {
  return (
    <>
      <span className="lang-vi" lang="vi">
        {t.vi}
      </span>
      <span className="lang-en" lang="en">
        {t.en}
      </span>
    </>
  );
}
