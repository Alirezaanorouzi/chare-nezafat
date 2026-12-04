import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import { getSiteUrl } from "@/lib/site-url";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = getSiteUrl();
const defaultTitle = "چاره نظافت | خدمات نظافت منزل، ساختمان و اداری در تهران";
const defaultDescription =
  "چاره نظافت؛ خدمات نظافت منزل، ساختمان، اداری، شیشه‌شویی و نظافت پس از نصب در تهران. رزرو آنلاین، تیم آموزش‌دیده و پشتیبانی سریع.";

export const metadata: Metadata = {
  title: {
    default: defaultTitle,
    template: "%s | چاره نظافت",
  },
  description: defaultDescription,
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    locale: "fa_IR",
    type: "website",
    siteName: "چاره نظافت",
    title: defaultTitle,
    description: defaultDescription,
    images: [{ url: "/brand/logo.jpg" }],
  },
  icons: {
    icon: [{ url: "/brand/logo.jpg", type: "image/jpeg" }],
    apple: [{ url: "/brand/logo.jpg", type: "image/jpeg" }],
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