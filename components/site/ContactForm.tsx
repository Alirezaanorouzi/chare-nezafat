"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormInput } from "@/lib/validators";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

export function ContactForm({
  services,
}: {
  services: { slug: string; titleFa: string }[];
}) {
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormInput>({
    resolver: zodResolver(contactFormSchema),
  });

  async function onSubmit(values: ContactFormInput) {
    setServerError(null);
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    if (!res.ok) {
      setServerError("ثبت پیام انجام نشد. دوباره تلاش کنید.");
      return;
    }
    setSent(true);
    reset();
  }

  if (sent) {
    return (
      <div className="rounded-2xl border border-brand-green/30 bg-brand-green/10 p-6 text-center">
        <p className="font-bold text-brand-green">پیام شما ثبت شد</p>
        <p className="mt-2 text-sm text-slate-600">به زودی با شما تماس می‌گیریم.</p>
        <Button
          type="button"
          variant="outline"
          className="mt-4"
          onClick={() => setSent(false)}
        >
          ارسال پیام جدید
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <Label htmlFor="name">نام و نام خانوادگی</Label>
        <Input id="name" autoComplete="name" {...register("name")} />
        {errors.name ? (
          <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="phone">شماره تماس</Label>
        <Input id="phone" type="tel" dir="ltr" className="text-left" {...register("phone")} />
        {errors.phone ? (
          <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="serviceInterest">نوع خدمت (اختیاری)</Label>
        <select
          id="serviceInterest"
          className="flex h-11 w-full rounded-xl border border-slate-200 bg-white px-4 text-sm"
          {...register("serviceInterest")}
        >
          <option value="">انتخاب کنید</option>
          {services.map((s) => (
            <option key={s.slug} value={s.titleFa}>
              {s.titleFa}
            </option>
          ))}
        </select>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="area">محله در تهران (اختیاری)</Label>
          <Input id="area" placeholder="مثلاً پونک" {...register("area")} />
        </div>
        <div>
          <Label htmlFor="preferredDate">تاریخ تقریبی (اختیاری)</Label>
          <Input
            id="preferredDate"
            placeholder="مثلاً یکشنبه صبح"
            {...register("preferredDate")}
          />
        </div>
      </div>

      <div>
        <Label htmlFor="message">پیام شما</Label>
        <Textarea id="message" rows={5} {...register("message")} />
        {errors.message ? (
          <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>
        ) : null}
      </div>

      {serverError ? (
        <p className="text-sm text-red-600">{serverError}</p>
      ) : null}

      <Button type="submit" variant="accent" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "در حال ارسال…" : "ارسال درخواست"}
      </Button>
    </form>
  );
}