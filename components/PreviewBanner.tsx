import { site } from "@/data/site";

/** Dải thông báo khi web còn dùng dữ liệu mẫu — tắt bằng `preview: false` trong data/site.ts. */
export function PreviewBanner() {
  if (!site.preview) return null;
  return (
    <p role="note" className="bg-ink px-4 py-2 text-center text-sm font-bold text-cream">
      Bản xem trước: thông tin liên hệ, số liệu, học phí và lịch học là dữ liệu mẫu.
    </p>
  );
}
