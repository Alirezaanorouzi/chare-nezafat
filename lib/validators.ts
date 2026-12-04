import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(2, "نام را وارد کنید"),
  phone: z
    .string()
    .min(10, "شماره تماس معتبر وارد کنید")
    .max(15)
    .regex(/^[\d۰-۹+\s-]+$/, "شماره تماس معتبر نیست"),
  serviceInterest: z.string().optional(),
  area: z.string().max(120, "نام محله کوتاه‌تر باشد").optional(),
  preferredDate: z.string().max(80, "تاریخ کوتاه‌تر باشد").optional(),
  message: z.string().min(5, "پیام را بنویسید"),
});

export type ContactFormInput = z.infer<typeof contactFormSchema>;

const slugPattern = /^[a-z0-9-]+$/;
const slugError = "فقط حروف کوچک انگلیسی، عدد و خط تیره (-)";

export const categorySchema = z.object({
  nameFa: z.string().min(2, "نام دسته باید حداقل ۲ کاراکتر باشد"),
  slug: z
    .string()
    .min(2, "نشانی URL الزامی است")
    .regex(slugPattern, slugError),
  description: z.string().optional(),
  iconKey: z.string().min(1, "آیکون را انتخاب کنید"),
  sortOrder: z.coerce.number().int("ترتیب باید عدد باشد"),
  published: z.coerce.boolean(),
});

export const serviceSchema = z.object({
  categoryId: z.string().min(1, "دسته را انتخاب کنید"),
  titleFa: z.string().min(2, "عنوان خدمت باید حداقل ۲ کاراکتر باشد"),
  slug: z
    .string()
    .min(2, "نشانی URL الزامی است")
    .regex(slugPattern, slugError),
  summary: z.string().min(5, "خلاصه باید حداقل ۵ کاراکتر باشد"),
  body: z.string().min(10, "متن کامل باید حداقل ۱۰ کاراکتر باشد"),
  priceFrom: z.number().int("قیمت باید عدد صحیح باشد").nullable().optional(),
  priceUnit: z.string().optional().nullable(),
  tags: z.string().optional(),
  featured: z.coerce.boolean(),
  published: z.coerce.boolean(),
});

export const blogPostSchema = z.object({
  title: z.string().min(2, "عنوان مقاله را وارد کنید"),
  slug: z
    .string()
    .min(2, "نشانی URL الزامی است")
    .regex(slugPattern, slugError),
  metaDescription: z.string().min(10, "توضیح سئو (متا) را وارد کنید"),
  excerpt: z.string().min(10, "خلاصه مقاله را وارد کنید"),
  sectionsRaw: z.string().min(10, "متن مقاله را وارد کنید"),
  relatedLandingHref: z.string().optional(),
  relatedLandingLabel: z.string().optional(),
  publishedAt: z.string().min(1, "تاریخ انتشار را وارد کنید"),
  published: z.boolean(),
});

export const settingsSchema = z.object({
  phone: z.string().min(5, "شماره تلفن را وارد کنید"),
  whatsapp: z.string().min(5, "شماره واتساپ را وارد کنید"),
  address: z.string().min(2, "آدرس را وارد کنید"),
  workingHours: z.string().min(2, "ساعات کاری را وارد کنید"),
  metaTitle: z.string().min(2, "عنوان سئو را وارد کنید"),
  metaDescription: z.string().min(5, "توضیح سئو را وارد کنید"),
});