"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function LoginForm() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const fd = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: fd.get("email"),
      password: fd.get("password"),
      redirect: false,
    });
    setLoading(false);
    if (res?.error) {
      setError("ایمیل یا رمز عبور نادرست است.");
      return;
    }
    router.replace("/admin");
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mx-auto max-w-sm space-y-4 rounded-2xl bg-white p-6 shadow-sm">
      <h1 className="text-center text-xl font-bold">ورود مدیر</h1>
      <FormField label="ایمیل" name="email" type="email" dir="ltr" />
      <FormField label="رمز عبور" name="password" type="password" dir="ltr" />
      {error ? <p className="text-sm text-red-600">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={loading}>
        {loading ? "در حال ورود…" : "ورود به پنل"}
      </Button>
    </form>
  );
}

function FormField({
  label,
  name,
  type,
  dir,
}: {
  label: string;
  name: string;
  type: string;
  dir?: "ltr" | "rtl";
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input id={name} name={name} type={type} required dir={dir} className={dir === "ltr" ? "text-left" : ""} />
    </div>
  );
}