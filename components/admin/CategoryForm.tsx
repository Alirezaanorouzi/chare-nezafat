import { upsertCategory, deleteCategory } from "@/lib/admin-actions";
import { CATEGORY_ICON_OPTIONS } from "@/lib/admin-form";
import { FormHint } from "@/components/admin/FormHint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { Category } from "@prisma/client";

export function CategoryForm({ category }: { category?: Category }) {
  return (
    <>
      <form action={upsertCategory} className="space-y-4 rounded-2xl bg-white p-5">
        {category ? <input type="hidden" name="id" value={category.id} /> : null}
        <FormField
          label="نام دسته"
          name="nameFa"
          defaultValue={category?.nameFa}
          placeholder="مثال: نظافت منزل"
          required
        />
        <FormField
          label="نشانی URL (لاتین)"
          name="slug"
          defaultValue={category?.slug}
          placeholder="مثال: home"
          dir="ltr"
          hint="در آدرس سایت استفاده می‌شود؛ فقط حروف کوچک انگلیسی و خط تیره"
          required
        />
        <div>
          <Label htmlFor="description">توضیح کوتاه</Label>
          <Textarea
            id="description"
            name="description"
            defaultValue={category?.description ?? ""}
            placeholder="توضیحی که روی کارت دسته در سایت نمایش داده می‌شود"
            rows={3}
          />
        </div>
        <div>
          <Label htmlFor="iconKey">نماد دسته</Label>
          <select
            id="iconKey"
            name="iconKey"
            defaultValue={category?.iconKey ?? "home"}
            className="flex h-11 w-full rounded-xl border border-slate-200 px-4 text-sm"
          >
            {CATEGORY_ICON_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <FormHint>نماد کنار نام دسته در صفحه اصلی</FormHint>
        </div>
        <FormField
          label="ترتیب نمایش"
          name="sortOrder"
          type="number"
          defaultValue={String(category?.sortOrder ?? 0)}
          dir="ltr"
          hint="عدد کمتر = بالاتر در لیست"
          required
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            name="published"
            defaultChecked={category?.published ?? true}
          />
          نمایش در سایت (منتشر شده)
        </label>
        <Button type="submit">{category ? "ذخیره تغییرات" : "ایجاد دسته"}</Button>
      </form>
      {category ? (
        <form action={deleteCategory.bind(null, category.id)} className="mt-3">
          <Button type="submit" variant="outline">
            حذف این دسته
          </Button>
        </form>
      ) : null}
    </>
  );
}

function FormField({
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
        required={required}
        defaultValue={defaultValue}
        placeholder={placeholder}
        dir={dir}
        className={dir === "ltr" ? "text-left" : ""}
      />
      {hint ? <FormHint>{hint}</FormHint> : null}
    </div>
  );
}