import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";

export const metadata = { title: "سوالات متداول" };

const faqs = [
  {
    q: "قیمت نظافت منزل چگونه محاسبه می‌شود؟",
    a: "بسته به متراژ، نوع نظافت (عادی یا عمیق) و تعداد سرویس‌ها متفاوت است. پس از تماس، برآورد دقیق ارائه می‌شود.",
  },
  {
    q: "برای راه‌پله ساختمان قرارداد دوره‌ای دارید؟",
    a: "بله؛ قرارداد هفتگی یا دو هفته‌ای با گزارش انجام کار برای مدیر ساختمان امکان‌پذیر است.",
  },
  {
    q: "مواد شوینده را شما می‌آورید؟",
    a: "بله، تیم مجهز به مواد و تجهیزات استاندارد است؛ در صورت نیاز می‌توانید از مواد خودتان استفاده کنید.",
  },
  {
    q: "چطور رزرو کنم؟",
    a: "از طریق تماس، واتساپ، تلگرام یا فرم تماس در سایت — سریع‌ترین راه تماس تلفنی است.",
  },
];

export default function FaqPage() {
  return (
    <SiteShell>
      <h1 className="text-2xl font-bold">سوالات متداول</h1>
      <ul className="mt-6 space-y-4">
        {faqs.map(({ q, a }) => (
          <li
            key={q}
            className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm"
          >
            <h2 className="font-semibold text-brand-navy">{q}</h2>
            <p className="mt-2 text-sm leading-7 text-slate-600">{a}</p>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-center text-sm">
        <Link href="/contact" className="text-brand-sky hover:underline">
          سوال دیگری دارید؟ با ما تماس بگیرید
        </Link>
      </p>
    </SiteShell>
  );
}