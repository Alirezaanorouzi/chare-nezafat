import Link from "next/link";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { telLink, whatsappLink } from "@/lib/utils";

type Props = {
  phone: string;
  whatsapp: string;
  compact?: boolean;
};

export function ContactButtons({ phone, whatsapp, compact }: Props) {
  const wa = whatsappLink(
    whatsapp,
    "سلام، می‌خواهم برای نظافت با چاره نظافت هماهنگ کنم."
  );

  if (compact) {
    return (
      <div className="flex items-center gap-2">
        <Button asChild size="icon" variant="accent" className="rounded-full">
          <a href={telLink(phone)} aria-label="تماس">
            <Phone className="h-5 w-5" />
          </a>
        </Button>
        <Button asChild size="icon" variant="secondary" className="rounded-full">
          <a href={wa} target="_blank" rel="noopener noreferrer" aria-label="واتساپ">
            <MessageCircle className="h-5 w-5" />
          </a>
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2 sm:flex-row">
      <Button asChild variant="accent" className="flex-1">
        <a href={telLink(phone)}>
          <Phone className="h-4 w-4" />
          تماس تلفنی
        </a>
      </Button>
      <Button asChild variant="secondary" className="flex-1">
        <a href={wa} target="_blank" rel="noopener noreferrer">
          <MessageCircle className="h-4 w-4" />
          واتساپ
        </a>
      </Button>
      <Button asChild variant="ghost" className="flex-1 sm:hidden">
        <Link href="/contact">فرم تماس</Link>
      </Button>
    </div>
  );
}