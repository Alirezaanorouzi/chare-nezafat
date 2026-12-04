import { getServiceSlugsForContact } from "@/lib/catalog";
import { QuoteForm } from "@/components/seo/QuoteForm";

export async function QuoteFormSection({
  defaultService,
  id,
}: {
  defaultService?: string;
  id?: string;
}) {
  const services = await getServiceSlugsForContact();
  return (
    <QuoteForm
      services={services}
      defaultService={defaultService}
      formId={id ?? "quote-form"}
    />
  );
}