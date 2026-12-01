import Link from "next/link";
import { getSiteSettings } from "@/lib/settings";

export async function Footer() {
  const settings = await getSiteSettings();

  return (
    <footer className="mt-auto border-t border-slate-100 bg-brand-navy text-white">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 py-8 md:grid-cols-2">
        <div>
          <p className="text-lg font-bold">چاره نظافت</p>
          <p className="mt-2 text-sm text-white/80">{settings.metaDescription}</p>
        </div>
        <div className="text-sm">
          <p className="font-medium">تماس</p>
          <p className="mt-1 text-white/80">تلفن: {settings.phone}</p>
          <p className="text-white/80">{settings.address}</p>
          <p className="text-white/80">{settings.workingHours}</p>
        </div>
      </div>
      <nav className="mx-auto flex max-w-5xl flex-wrap gap-4 border-t border-white/10 px-4 py-4 text-sm text-white/80">
        <Link href="/services" className="hover:text-white">
          خدمات
        </Link>
        <Link href="/about" className="hover:text-white">
          درباره ما
        </Link>
        <Link href="/faq" className="hover:text-white">
          سوالات متداول
        </Link>
        <Link href="/contact" className="hover:text-white">
          تماس
        </Link>
      </nav>
      <p className="pb-6 text-center text-xs text-white/60">
        © {new Date().getFullYear()} چاره نظافت
      </p>
    </footer>
  );
}