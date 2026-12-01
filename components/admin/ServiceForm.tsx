import { deleteService, upsertService } from "@/lib/admin-actions";
import { FormHint } from "@/components/admin/FormHint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Category, Service } from "@prisma/client";

export function ServiceForm({
  service,
  categories,
}: {
  service?: Service;
  categories: Category[];
}) {
  const tags =
    Array.isArray(service?.tags) && service.tags.every((t) => typeof t === "string")
      ? (service.tags as string[]).join("، ")
      : "";

  return (
    <>
      <form action={upsertService} className="space-y-4 rounded-2xl bg-white p-5">
        {service ? <input type="hidden" name="id" value={service.id} /> : null}
        <div>
          <Label htmlFor="categoryId">دستهٔ خدمت</Label>
          <select
            id="categoryId"
            name="categoryId"
            defaultValue={service?.categoryId ?? categories[0]?.id}
            className="flex h-11 w-full rounded-xl border border-slate-200 px-4 text-sm"
            required
          >
            {categories.length === 0 ? (
              <option value="">ابتدا یک دسته بسازید</option>
            ) : (
              categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.nameFa}
                </option>
              ))
            )}
          </select>
        </div>
        <Field
          label="عنوان خدمت"
          name="titleFa"
          defaultValue={service?.titleFa}
          placeholder="مثال: نظافت عادی منزل"
          required
        />
        <Field
          label="نشانی URL (لاتین)"
          name="slug"
          defaultValue={service?.slug}
          placeholder="مثال: home-regular"
          dir="ltr"
          hint="فقط حروف کوچک انگلیسی، عدد و خط تیره"
          required
        />
        <div>
          <Label htmlFor="summary">خلاصه</Label>
          <Textarea
            id="summary"
            name="summary"
            required
            defaultValue={service?.summary}
            placeholder="یک یا دو جمله برای کارت خدمت در سایت"
            rows={2}
          />
        </div>
        <div>
          <Label htmlFor="body">شرح کامل خدمت</Label>
          <Textarea
            id="body"
            name="body"
            rows={6}
            required
            defaultValue={service?.body}
            placeholder="جزئیات کار، زمان تقریبی، نکات مهم برای مشتری"
          />
        </div>
        <Field
          label="شروع قیمت از (تومان)"
          name="priceFrom"
          type="number"
          defaultValue={service?.priceFrom != null ? String(service.priceFrom) : ""}
          dir="ltr"
          placeholder="850000"
          hint="اختیاری؛ خالی بگذارید اگر قیمت ثابت نیست"
        />
        <Field
          label="واحد قیمت"
          name="priceUnit"
          defaultValue={service?.priceUnit ?? ""}
          placeholder="مثال: تومان / واحد"
        />
        <Field
          label="کلمات کلیدی جستجو"
          name="tags"
          defaultValue={tags}
          placeholder="منزل، آپارتمان، نظافت دوره‌ای"
          hint="با ویرگول یا «،» جدا کنید"
        />
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="featured" defaultChecked={service?.featured} />
          نمایش در بخش «خدمات ویژه»
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="published"
            defaultChecked={service?.published ?? true}
          />
          نمایش در سایت (منتشر شده)
        </label>
        <Button type="submit">{service ? "ذخیره تغییرات" : "ایجاد خدمت"}</Button>
      </form>
      {service ? (
        <form action={deleteService.bind(null, service.id)} className="mt-3">
          <Button type="submit" variant="outline">
            حذف این خدمت
          </Button>
        </form>
      ) : null}
    </>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  hint,
  type = "text",
  dir,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  type?: string;
  dir?: "ltr";
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        dir={dir}
        className={dir === "ltr" ? "text-left" : ""}
        required={required}
      />
      {hint ? <FormHint>{hint}</FormHint> : null}
    </div>
  );
}