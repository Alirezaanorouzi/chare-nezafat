import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { CheckCircle2, Sparkles } from "lucide-react";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "درباره چاره نظافت | تیم نظافت تهران",
  description:
    "چاره نظافت؛ خدمات نظافت منزل، ساختمان و اداری در تهران با تیم آموزش‌دیده، مواد استاندارد و پشتیبانی پس از کار.",
  path: "/about",
  titleAbsolute: true,
});

export default function AboutPage() {
  return (
    <SiteShell>
      <h1 className="text-2xl font-bold">درباره چاره نظافت</h1>
      <p className="mt-4 leading-8 text-slate-700">
        چاره نظافت با تمرکز بر تهران فعالیت می‌کند و خدمات نظافت منزل، راه‌پله و
        مشاعات ساختمان، محیط‌های اداری، شیشه‌شویی و پاک‌سازی پس از بازسازی ارائه
        می‌دهد. هدف ما فضایی تمیز و بهداشتی برای خانواده‌ها و کسب‌وکارهاست — با
        هماهنگی ساده و تیم قابل اعتماد.
      </p>
      <p className="mt-4 leading-8 text-slate-700">
        ما کسب‌وکار خدمات در محل هستیم؛ مشتریان در آدرس خودشان پذیرش می‌شوند و
        نیازی به مراجعه به دفتر مرکزی نیست. شماره تماس و واتساپ در سراسر سایت
        یکسان است تا هماهنگی سریع باشد.
      </p>

      <div className="mt-8 rounded-2xl bg-brand-sky/10 p-5">
        <div className="flex items-center gap-2 text-brand-navy">
          <Sparkles className="h-5 w-5 text-brand-green" />
          <h2 className="font-bold">تعهد ما</h2>
        </div>
        <ul className="mt-4 space-y-3 text-sm text-slate-700">
          {[
            "استفاده از مواد شوینده مناسب و ایمن",
            "پایبندی به زمان‌بندی توافق‌شده در تهران",
            "احترام به حریم خصوصی منزل و محل کار",
            "بازبینی کیفیت در صورت اعلام مشتری",
            "شفافیت در برآورد قیمت قبل از شروع",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
              {item}
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-8 text-sm">
        <Link href="/nazafat-manzel-tehran" className="text-brand-sky hover:underline">
          صفحه نظافت منزل تهران
        </Link>
      </p>
    </SiteShell>
  );
}