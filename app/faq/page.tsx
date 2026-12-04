import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { FaqPageJsonLd } from "@/components/site/JsonLd";
import { pageMetadata } from "@/lib/seo/metadata";

const faqs = [
  {
    q: "قیمت نظافت منزل در تهران چگونه محاسبه می‌شود؟",
    a: "بر اساس متراژ، تعداد سرویس، نوع نظافت (عادی یا عمیق) و محله. پس از تماس یا فرم، برآورد شفاف اعلام می‌شود. مقاله قیمت در مجله را هم ببینید.",
  },
  {
    q: "برای راه‌پله ساختمان قرارداد دوره‌ای دارید؟",
    a: "بله؛ قرارداد هفتگی یا دو هفته‌ای با گزارش برای مدیر ساختمان در تهران امکان‌پذیر است.",
  },
  {
    q: "مواد شوینده را شما می‌آورید؟",
    a: "بله، تیم مجهز به مواد استاندارد است؛ در صورت حساسیت یا ترجیح خانواده می‌توانید از مواد خودتان استفاده کنید.",
  },
  {
    q: "چطور سریع‌ترین زمان رزرو را بگیرم؟",
    a: "تماس تلفنی یا واتساپ با ذکر نوع خدمت و محله. فرم سایت برای درخواست غیرفوری هم مناسب است.",
  },
  {
    q: "آیا آدرس دفتر دارید؟",
    a: "ما کسب‌وکار اعزامی در تهران هستیم؛ مشتری در محل خودش خدمت می‌گیرد. هماهنگی فقط تلفنی و آنلاین است.",
  },
  {
    q: "تضمین کیفیت چگونه است؟",
    a: "اگر بخشی مطابق توافق انجام نشده باشد، در بازه زمانی مشخص بازبینی می‌کنیم.",
  },
];

export const metadata = pageMetadata({
  title: "سوالات متداول نظافت منزل و ساختمان تهران | چاره نظافت",
  description:
    "پاسخ سوالات رایج درباره قیمت، مواد شوینده، قرارداد ساختمان و رزرو خدمات نظافت چاره نظافت در تهران.",
  path: "/faq",
  titleAbsolute: true,
});

export default function FaqPage() {
  return (
    <>
      <FaqPageJsonLd faqs={faqs} />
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
          {" · "}
          <Link href="/blog" className="text-brand-sky hover:underline">
            مجله
          </Link>
        </p>
      </SiteShell>
    </>
  );
}