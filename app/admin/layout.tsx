import Link from "next/link";
import { isStaticPreview } from "@/lib/deploy-mode";

export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    default: "پنل مدیریت",
    template: "%s | پنل چاره نظافت",
  },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (isStaticPreview()) {
    return (
      <div className="min-h-screen bg-brand-muted">
        <div className="mx-auto max-w-lg px-4 py-16 text-center">
          <h1 className="text-2xl font-bold text-brand-navy">پنل مدیریت</h1>
          <p className="mt-4 leading-7 text-slate-600">
            در نسخه آزمایشی Vercel پنل غیرفعال است. برای ویرایش خدمات و
            دریافت پیام‌ها، نسخهٔ اصلی را روی لیارا با دیتابیس اجرا کنید.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-brand-sky hover:underline"
          >
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-brand-muted">
      <div className="mx-auto max-w-5xl px-4 py-6">{children}</div>
    </div>
  );
}