import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "نظرات مشتریان | چاره نظافت",
  description:
    "نظرات واقعی مشتریان چاره نظافت پس از انجام کار جمع‌آوری می‌شود. برای ثبت تجربه یا مطالعه نمونه‌ها با ما تماس بگیرید.",
  path: "/reviews",
  titleAbsolute: true,
});

export default function ReviewsPage() {
  return (
    <SiteShell showSearch={false}>
      <h1 className="text-2xl font-bold">نظرات مشتریان</h1>
      <p className="mt-4 leading-8 text-slate-700">
        اعتماد شما برای ما مهم است. برای حفظ صداقت و رعایت حریم خصوصی، نظرات با
        نام، محله و تاریخ فقط پس از انجام واقعی خدمت و با رضایت مشتری منتشر
        می‌شود — نظر ساختگی در سایت قرار نمی‌دهیم.
      </p>
      <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-6 text-center text-sm text-slate-600">
        <p>
          نمونه نظرات به‌زودی از مشتریان راضی تهران اینجا نمایش داده می‌شود.
        </p>
        <p className="mt-3">
          می‌توانید نظرات گوگل و واتساپ را هم هنگام تماس بپرسید.
        </p>
      </div>
      <p className="mt-8 text-center">
        <Link href="/contact" className="text-brand-sky hover:underline">
          تماس و ثبت بازخورد
        </Link>
      </p>
    </SiteShell>
  );
}