import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MobileNav } from "@/components/site/MobileNav";
import { FloatingCallButton } from "@/components/site/FloatingCallButton";
import { getSiteSettings } from "@/lib/settings";
import { isStaticPreview } from "@/lib/deploy-mode";
import { PreviewBanner } from "@/components/site/PreviewBanner";

export async function SiteShell({
  children,
  showSearch = true,
  searchUrlPath = "/services",
}: {
  children: React.ReactNode;
  showSearch?: boolean;
  searchUrlPath?: string;
}) {
  const settings = await getSiteSettings();

  const preview = isStaticPreview();

  return (
  <>
    {preview ? <PreviewBanner /> : null}
    <Header
      phone={settings.phone}
      whatsapp={settings.whatsapp}
      telegram={settings.telegram}
      showSearch={showSearch}
      searchUrlPath={searchUrlPath}
    />
    <div className="mx-auto min-h-[60vh] w-full max-w-5xl flex-1 px-4 pb-24 pt-4 md:pb-8">
      {children}
    </div>
    <Footer />
    <MobileNav />
    <FloatingCallButton phone={settings.phone} />
  </>
  );
}