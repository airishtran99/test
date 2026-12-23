import type { Metadata, Viewport } from "next";
import { Baloo_2, Nunito } from "next/font/google";
import { site } from "@/data/site";
import { langBootScript } from "@/lib/i18n";
import "./globals.css";

// Font bo tròn, hỗ trợ tiếng Việt đầy đủ
const baloo = Baloo_2({
  subsets: ["latin", "vietnamese"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-baloo",
  display: "swap",
});
const nunito = Nunito({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: `${site.fullName} | Học tiếng Anh vui, tiến bộ thật`,
  description: site.description,
  ...(site.preview && { robots: { index: false, follow: false } }),
  openGraph: {
    title: site.fullName,
    description: site.description,
    locale: "vi_VN",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#fff8ee",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" data-lang="vi" className={`${baloo.variable} ${nunito.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: langBootScript }} />
      </head>
      <body id="top">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-ink px-4 py-2 font-bold text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Bỏ qua đến nội dung chính
        </a>
        {children}
      </body>
    </html>
  );
}
