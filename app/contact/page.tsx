import { getServiceSlugsForContact } from "@/lib/catalog";
import { SiteShell } from "@/components/site/SiteShell";
import { ContactForm } from "@/components/site/ContactForm";
import { ContactButtons } from "@/components/site/ContactButtons";
import { getSiteSettings } from "@/lib/settings";

export const metadata = { title: "تماس با ما" };

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const services = await getServiceSlugsForContact();

  return (
    <SiteShell>
      <h1 className="text-2xl font-bold">تماس با چاره نظافت</h1>
      <p className="mt-2 text-slate-600">
        فرم زیر را پر کنید یا مستقیماً با ما در ارتباط باشید.
      </p>

      <section className="mt-6">
        <ContactButtons
          phone={settings.phone}
          whatsapp={settings.whatsapp}
          telegram={settings.telegram}
        />
      </section>

      <section className="mt-8 max-w-lg rounded-2xl bg-white p-5 shadow-sm ring-1 ring-slate-100">
        <h2 className="mb-4 text-lg font-semibold">فرم درخواست</h2>
        <ContactForm services={services} />
      </section>

      <aside className="mt-8 text-sm text-slate-600">
        <p>آدرس: {settings.address}</p>
        <p className="mt-1">ساعات کاری: {settings.workingHours}</p>
      </aside>
    </SiteShell>
  );
}