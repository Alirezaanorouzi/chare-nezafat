"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

type Props = {
  services: { slug: string; titleFa: string }[];
  defaultService?: string;
  compact?: boolean;
  formId?: string;
};

export function QuoteForm({
  services,
  defaultService,
  compact = false,
  formId = "quote-form",
}: Props) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      serviceInterest: defaultService ?? "",
      message: compact ? "درخواست قیمت و زمان از طریق فرم کوتاه سایت." : "",
    },
  });

  async function onSubmit(values: ContactFormInput) {
    setServerError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      setServerError("ثبت درخواست انجام نشد. دوباره تلاش کنید یا تماس بگیرید.");
      return;
    }
    setSent(true);
    reset({
      serviceInterest: defaultService ?? "",
      message: compact ? "درخواست قیمت و زمان از طریق فرم کوتاه سایت." : "",
    });
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-brand-green/30 bg-brand-green/10 p-5 text-center">
        <p className="font-bold text-brand-green">درخواست ثبت شد</p>
        <p className="mt-2 text-sm text-slate-600">
          همکاران ما به زودی برای هماهنگی زمان و قیمت تماس می‌گیرند.
        </p>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
          size="sm"
          onClick={() => setSent(false)}
        >
          درخواست جدید
        </Button>
      </div>
    );
  }

  return (
    <form id={formId} onSubmit={handleSubmit(onSubmit)} className="space-y-3">
      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-3"}>
        <div>
          <Label htmlFor={`${formId}-name`}>نام</Label>
          <Input id={`${formId}-name`} autoComplete="name" {...register("name")} />
          {errors.name ? (
            <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor={`${formId}-phone`}>شماره تماس</Label>
          <Input
            id={`${formId}-phone`}
            type="tel"
            dir="ltr"
            className="text-left"
            {...register("phone")}
          />
          {errors.phone ? (
            <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
          ) : null}
        </div>
      </div>

      <div className={compact ? "grid gap-3 sm:grid-cols-2" : "space-y-3"}>
        <div>
          <Label htmlFor={`${formId}-service`}>نوع خدمت</Label>
          <select
            id={`${formId}-service`}
            className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm"
            {...register("serviceInterest")}
          >
            <option value="">انتخاب کنید</option>
            {defaultService ? (
              <option value={defaultService}>{defaultService}</option>
            ) : null}
            {services.map((s) => (
              <option key={s.slug} value={s.titleFa}>
                {s.titleFa}
              </option>
            ))}
          </select>
        </div>
        <div>
          <Label htmlFor={`${formId}-area`}>محله در تهران</Label>
          <Input
            id={`${formId}-area`}
            placeholder="مثلاً سعادت‌آباد"
            {...register("area")}
          />
        </div>
      </div>

      <div>
        <Label htmlFor={`${formId}-date`}>تاریخ تقریبی (اختیاری)</Label>
        <Input
          id={`${formId}-date`}
          placeholder="مثلاً شنبه بعدازظهر"
          {...register("preferredDate")}
        />
      </div>

      {!compact ? (
        <div>
          <Label htmlFor={`${formId}-message`}>توضیحات</Label>
          <Textarea id={`${formId}-message`} rows={4} {...register("message")} />
          {errors.message ? (
            <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
          ) : null}
        </div>
      ) : (
        <input type="hidden" {...register("message")} />
      )}

      {serverError ? <p className="text-sm text-red-600">{serverError}</p> : null}

      <Button type="submit" variant="accent" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "در حال ارسال…" : "دریافت قیمت و رزرو"}
      </Button>
    </form>
  );
}