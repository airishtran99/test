/**
 * GITHUB_PAGES=true → xuất web tĩnh (thư mục out/) cho GitHub Pages, chạy dưới /<tên repo>.
 * Không đặt biến này → chạy như Next.js bình thường (có API nhận form).
 */
const isPages = process.env.GITHUB_PAGES === "true";
const basePath = isPages ? (process.env.PAGES_BASE_PATH ?? "/test") : "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  ...(isPages && { output: "export", basePath, images: { unoptimized: true } }),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    NEXT_PUBLIC_STATIC_SITE: isPages ? "true" : "",
  },
};

export default nextConfig;
