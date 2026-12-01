import { AdminNav } from "@/components/admin/AdminNav";
import { FormHint } from "@/components/admin/FormHint";
import { updateSettings } from "@/lib/admin-actions";
import { getSiteSettings } from "@/lib/settings";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export const metadata = { title: "تنظیمات سایت" };

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">تنظیمات سایت</h1>
      <AdminNav />
      <form action={updateSettings} className="max-w-xl space-y-4 rounded-2xl bg-white p-5">
        <SettingsField
          label="شماره تماس"
          name="phone"
          defaultValue={settings.phone}
          placeholder="02191001234"
          dir="ltr"
          hint="روی دکمه تماس و فوتر نمایش داده می‌شود"
        />
        <SettingsField
          label="واتساپ"
          name="whatsapp"
          defaultValue={settings.whatsapp}
          placeholder="989121234567"
          dir="ltr"
          hint="با کد کشور ایران، بدون +"
        />
        <SettingsField
          label="تلگرام"
          name="telegram"
          defaultValue={settings.telegram}
          placeholder="charenezafat"
          dir="ltr"
          hint="نام کاربری یا لینک تلگرام"
        />
        <SettingsField
          label="آدرس"
          name="address"
          defaultValue={settings.address}
          placeholder="تهران، ..."
        />
        <SettingsField
          label="ساعات کاری"
          name="workingHours"
          defaultValue={settings.workingHours}
          placeholder="شنبه تا پنج‌شنبه، ۸ تا ۲۰"
        />
        <SettingsField
          label="عنوان سایت (سئو)"
          name="metaTitle"
          defaultValue={settings.metaTitle}
          placeholder="چاره نظافت | خدمات نظافت"
        />
        <div>
          <Label htmlFor="metaDescription">توضیح سایت (سئو)</Label>
          <Textarea
            id="metaDescription"
            name="metaDescription"
            defaultValue={settings.metaDescription}
            placeholder="توضیح کوتاه برای موتورهای جستجو"
            rows={3}
          />
          <FormHint>در نتایج گوگل و پیش‌نمایش لینک استفاده می‌شود</FormHint>
        </div>
        <Button type="submit">ذخیره تنظیمات</Button>
      </form>
    </>
  );
}

function SettingsField({
  label,
  name,
  defaultValue,
  placeholder,
  hint,
  dir,
}: {
  label: string;
  name: string;
  defaultValue: string;
  placeholder?: string;
  hint?: string;
  dir?: "ltr";
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required
        dir={dir}
        className={dir === "ltr" ? "text-left" : ""}
      />
      {hint ? <FormHint>{hint}</FormHint> : null}
    </div>
  );
}