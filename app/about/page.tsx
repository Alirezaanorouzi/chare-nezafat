import { SiteShell } from "@/components/site/SiteShell";
import { CheckCircle2, Sparkles } from "lucide-react";

export const metadata = { title: "درباره ما" };

export default function AboutPage() {
  return (
    <SiteShell>
      <h1 className="text-2xl font-bold">درباره چاره نظافت</h1>
      <p className="mt-4 leading-8 text-slate-700">
        چاره نظافت با تمرکز بر نظافت منزل، راه‌پله، محیط‌های اداری و مشاعات
        ساختمان در سراسر ایران فعالیت می‌کند. هدف ما ارائه فضایی تمیز، بهداشتی
        و آرام برای خانواده‌ها و کسب‌وکارهاست — با هماهنگی ساده و تیم قابل
        اعتماد.
      </p>

      <div className="mt-8 rounded-2xl bg-brand-sky/10 p-5">
        <div className="flex items-center gap-2 text-brand-navy">
          <Sparkles className="h-5 w-5 text-brand-green" />
          <h2 className="font-bold">تعهد ما</h2>
        </div>
        <ul className="mt-4 space-y-3 text-sm text-slate-700">
          {[
            "استفاده از مواد شوینده مناسب و ایمن",
            "پایبندی به زمان‌بندی توافق‌شده",
            "احترام به حریم خصوصی منزل و محل کار",
            "پشتیبانی پس از انجام خدمت",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </SiteShell>
  );
}