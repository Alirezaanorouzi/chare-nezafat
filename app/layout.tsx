import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title: {
    default: "چاره نظافت | خدمات نظافت حرفه‌ای",
    template: "%s | چاره نظافت",
  },
  description:
    "نظافت منزل، راه‌پله، شرکت و محل کار با تیم حرفه‌ای چاره نظافت در ایران.",
  metadataBase: new URL(siteUrl),
  openGraph: {
    locale: "fa_IR",
    type: "website",
    images: [{ url: "/brand/logo.jpg" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${vazirmatn.variable} h-full`}>
      <body className="flex min-h-full flex-col antialiased text-brand-navy">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}