import type { SiteSettings } from "@/lib/types/site-settings";

export function LocalBusinessJsonLd({ settings }: { settings: SiteSettings }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "چاره نظافت",
    description: settings.metaDescription,
    telephone: settings.phone,
    areaServed: "IR",
    address: {
      "@type": "PostalAddress",
      addressLocality: settings.address,
      addressCountry: "IR",
    },
    image: "/brand/logo.jpg",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}