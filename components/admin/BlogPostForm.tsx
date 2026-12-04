import type { BlogPost } from "@prisma/client";
import { deleteBlogPost, upsertBlogPost } from "@/lib/admin-actions";
import { formatBlogSections } from "@/lib/blog-sections";
import type { BlogSection } from "@/lib/blog-types";
import { BLOG_RELATED_LINK_OPTIONS } from "@/lib/blog-related-options";
import { FormHint } from "@/components/admin/FormHint";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function BlogPostForm({ post }: { post?: BlogPost }) {
  const sections = post?.sections as BlogSection[] | undefined;
  const sectionsRaw = sections?.length ? formatBlogSections(sections) : "";

  const publishedDate = post?.publishedAt
    ? post.publishedAt.toISOString().slice(0, 10)
    : new Date().toISOString().slice(0, 10);

  return (
    <>
      <form action={upsertBlogPost} className="max-w-2xl space-y-4 rounded-2xl bg-white p-5">
        {post ? <input type="hidden" name="id" value={post.id} /> : null}
        <Field
          label="عنوان مقاله"
          name="title"
          defaultValue={post?.title}
          placeholder="مثال: قیمت نظافت منزل در تهران"
          required
        />
        {post ? (
          <p className="text-sm text-slate-600">
            نشانی مقاله:{" "}
            <span className="font-mono text-brand-navy" dir="ltr">
              /blog/{post.slug}
            </span>
            <FormHint>نشانی URL هنگام ایجاد به‌صورت خودکار و یکتا ساخته می‌شود و بعداً عوض نمی‌شود.</FormHint>
          </p>
        ) : (
          <FormHint>
            پس از ذخیره، نشانی لاتین یکتا برای /blog/... به‌صورت خودکار ساخته می‌شود (نیازی به وارد کردن دستی نیست).
          </FormHint>
        )}
        <div>
          <Label htmlFor="metaDescription">توضیح سئو (meta description)</Label>
          <Textarea
            id="metaDescription"
            name="metaDescription"
            defaultValue={post?.metaDescription}
            rows={2}
            required
          />
          <FormHint>در گوگل و شبکه‌های اجتماعی نمایش داده می‌شود</FormHint>
        </div>
        <div>
          <Label htmlFor="excerpt">خلاصه (زیر عنوان در صفحه)</Label>
          <Textarea id="excerpt" name="excerpt" defaultValue={post?.excerpt} rows={2} required />
        </div>
        <div>
          <Label htmlFor="sectionsRaw">متن مقاله</Label>
          <Textarea
            id="sectionsRaw"
            name="sectionsRaw"
            defaultValue={sectionsRaw}
            rows={14}
            required
            placeholder={"## عنوان بخش\n\nپاراگراف اول.\n\nپاراگراف دوم.\n\n---\n\nبخش بعدی بدون عنوان."}
          />
          <FormHint>
            هر بخش با خط --- جدا کنید. خط اول بخش اگر با ## شروع شود به‌عنوان عنوان H2
            می‌آید. پارagraphها با یک خط خالی از هم جدا شوند.
          </FormHint>
        </div>
        <RelatedLandingFields post={post} />
        <div>
          <Label htmlFor="publishedAt">تاریخ انتشار</Label>
          <Input
            id="publishedAt"
            name="publishedAt"
            type="date"
            defaultValue={publishedDate}
            required
            dir="ltr"
            className="text-left"
          />
        </div>
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" name="published" defaultChecked={post?.published ?? true} />
          منتشر شده (در مجله و sitemap)
        </label>
        <Button type="submit">ذخیره مقاله</Button>
      </form>
      {post ? (
        <form action={deleteBlogPost.bind(null, post.id)} className="mt-4 max-w-2xl">
          <Button type="submit" variant="outline" className="text-red-600">
            حذف مقاله
          </Button>
        </form>
      ) : null}
    </>
  );
}

function RelatedLandingFields({ post }: { post?: BlogPost }) {
  const defaultHref = post?.relatedLandingHref ?? "";
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div>
        <Label htmlFor="relatedLandingHref">لینک داخلی سئو (اختیاری)</Label>
        <select
          id="relatedLandingHref"
          name="relatedLandingHref"
          defaultValue={defaultHref}
          className="flex h-11 w-full rounded-xl border border-slate-200 px-4 text-sm"
        >
          <option value="">بدون لینک</option>
          {BLOG_RELATED_LINK_OPTIONS.map((o) => (
            <option key={o.href} value={o.href}>
              {o.label}
            </option>
          ))}
        </select>
        <FormHint>در انتهای مقاله «مرحله بعد» برای سئو داخلی</FormHint>
      </div>
      <div>
        <Label htmlFor="relatedLandingLabel">متن لینک</Label>
        <Input
          id="relatedLandingLabel"
          name="relatedLandingLabel"
          defaultValue={post?.relatedLandingLabel ?? ""}
          placeholder="مثال: صفحه نظافت منزل در تهران"
        />
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  defaultValue,
  placeholder,
  hint,
  dir,
  required,
}: {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  hint?: string;
  dir?: "ltr";
  required?: boolean;
}) {
  return (
    <div>
      <Label htmlFor={name}>{label}</Label>
      <Input
        id={name}
        name={name}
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