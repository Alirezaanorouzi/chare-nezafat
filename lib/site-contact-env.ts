import type { SiteSettings } from "@/lib/types/site-settings";

function envPhone(): string | undefined {
  return (
    process.env.SITE_PHONE?.trim() ||
    process.env.SITE_NUMBER?.trim() ||
    process.env.PUBLIC_PHONE?.trim() ||
    undefined
  );
}

function envWhatsapp(): string | undefined {
  return process.env.SITE_WHATSAPP?.trim() || undefined;
}

/** Liara/production overrides — header, footer, floating call, schema, CTAs. */
export function applySiteContactEnv(settings: SiteSettings): SiteSettings {
  const phone = envPhone();
  const whatsapp = envWhatsapp();
  if (!phone && !whatsapp) return settings;
  return {
    ...settings,
    ...(phone ? { phone } : {}),
    ...(whatsapp ? { whatsapp } : {}),
  };
}