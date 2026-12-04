import Link from "next/link";
import { SiteShell } from "@/components/site/SiteShell";
import { pageMetadata } from "@/lib/seo/metadata";

export const metadata = pageMetadata({
  title: "حریم خصوصی | چاره نظافت",
  description:
    "نحوه نگهداری اطلاعات فرم تماس و درخواست قیمت در وب‌سایت چاره نظافت.",
  path: "/privacy",
  titleAbsolute: true,
});

export default function PrivacyPage() {
  return (
    <SiteShell showSearch={false}>
      <h1 className="text-2xl font-bold">سیاست حریم خصوصی</h1>
      <PrivacyBody />
      <p className="mt-8 text-sm">
        <Link href="/contact" className="text-brand-sky hover:underline">
          تماس با ما
        </Link>
      </p>
    </SiteShell>
  );
}

function PrivacyBody() {
  return (
    <div className="mt-6 space-y-4 text-sm leading-8 text-slate-700">
      <p>
        اطلاعاتی که در فرم تماس یا درخواست قیمت وارد می‌کنید (نام، شماره تماس،
        محله، نوع خدمت و پیام) فقط برای هماهنگی خدمت نظافت استفاده می‌شود.
      </p>
      <p>
        پیام‌ها در پنل امن چاره نظافت ذخیره و پس از پاسخ‌گویی می‌توان آن‌ها را
        بایگانی کرد. اطلاعات را به اشخاص ثالث برای بازاریابی نمی‌فروشیم.
      </p>
      <p>
        برای حذف اطلاعات تماس خود از سیستم، با همان شماره‌ای که ثبت کرده‌اید به
        ما زنگ بزنید یا در واتساپ درخواست دهید.
      </p>
    </div>
  );
}