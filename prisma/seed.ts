import { PrismaClient } from "@prisma/client";
import { seedBlogs } from "./seed-blogs";

const prisma = new PrismaClient();

async function main() {
  await prisma.siteSettings.upsert({
    where: { id: "default" },
    update: {},
    create: {
      id: "default",
      phone: "02191001234",
      whatsapp: "989121234567",
      address: "تهران، ایران (منطقه خدمت)",
      workingHours: "شنبه تا پنج‌شنبه، ۸:۰۰ تا ۲۰:۰۰",
      metaTitle: "چاره نظافت | خدمات نظافت منزل، ساختمان و اداری در تهران",
      metaDescription:
        "چاره نظافت؛ خدمات نظافت منزل، ساختمان، اداری و شیشه‌شویی در تهران. رزرو با تماس، واتساپ یا فرم.",
    },
  });

  const categories = [
    {
      nameFa: "نظافت منزل",
      slug: "home",
      description: "نظافت کامل آپارتمان و واحد مسکونی",
      iconKey: "home",
      sortOrder: 1,
    },
    {
      nameFa: "نظافت راه‌پله",
      slug: "staircase",
      description: "شست‌وشوی مشاعات و پله‌های ساختمان",
      iconKey: "stairs",
      sortOrder: 2,
    },
    {
      nameFa: "نظافت شرکت و محل کار",
      slug: "office",
      description: "محیط اداری تمیز و بهداشتی",
      iconKey: "building",
      sortOrder: 3,
    },
    {
      nameFa: "نظافت مشاعات",
      slug: "common-areas",
      description: "لابی، پارکینگ و فضاهای اشتراکی",
      iconKey: "sparkles",
      sortOrder: 4,
    },
    {
      nameFa: "نظافت پس از بازسازی",
      slug: "post-renovation",
      description: "پاک‌سازی گرد و غبار و نخاله ساختمانی",
      iconKey: "hammer",
      sortOrder: 5,
    },
    {
      nameFa: "شیشه و نما",
      slug: "glass",
      description: "شست‌وشوی پنجره و نمای شیشه‌ای",
      iconKey: "glass",
      sortOrder: 6,
    },
  ];

  for (const cat of categories) {
    await prisma.category.upsert({
      where: { slug: cat.slug },
      update: cat,
      create: cat,
    });
  }

  const cats = await prisma.category.findMany();
  const bySlug = Object.fromEntries(cats.map((c) => [c.slug, c.id]));

  const services = [
    {
      categoryId: bySlug.home,
      titleFa: "نظافت عادی منزل",
      slug: "home-regular",
      summary: "گردگیری، جارو و تی شوی کف، آشپزخانه و سرویس بهداشتی",
      body: "تیم چاره نظافت با مواد بهداشتی استاندارد، تمام فضای واحد مسکونی را به‌صورت منظم و دقیق تمیز می‌کند. مناسب آپارتمان‌های کوچک تا متوسط.",
      priceFrom: 850000,
      priceUnit: "تومان / واحد",
      tags: ["منزل", "آپارتمان", "نظافت دوره‌ای"],
      featured: true,
    },
    {
      categoryId: bySlug.home,
      titleFa: "نظافت عمیق منزل",
      slug: "home-deep",
      summary: "شست‌وشوی عمیق کابینت، وسایل برقی و گوشه‌های دور",
      body: "پکیج ویژه برای منزل‌هایی که مدتی نظافت عمیق نشده یا قبل از جابه‌جایی. شامل جزئیات بیشتر و زمان طولانی‌تر.",
      priceFrom: 1400000,
      priceUnit: "تومان / واحد",
      tags: ["عمقی", "منزل", "بهارانه"],
      featured: true,
    },
    {
      categoryId: bySlug.staircase,
      titleFa: "شست‌وشوی راه‌پله هفتگی",
      slug: "stairs-weekly",
      summary: "کنار پله، کف پله و نیم‌طبقه با قرارداد ثابت",
      body: "قرارداد هفتگی یا دو هفته‌ای برای ساختمان‌های مسکونی. گزارش انجام کار برای مدیر ساختمان.",
      priceFrom: 450000,
      priceUnit: "تومان / طبقه",
      tags: ["راه پله", "ساختمان", "هفتگی"],
      featured: true,
    },
    {
      categoryId: bySlug.office,
      titleFa: "نظافت دفتر اداری",
      slug: "office-daily",
      summary: "میزکارها، سالن جلسات و آشپزخانه اداری",
      body: "برنامه منظم مطابق ساعات کاری شرکت شما؛ رعایت بهداشت و آرامش پرسنل.",
      priceFrom: 1200000,
      priceUnit: "تومان / ماه",
      tags: ["شرکت", "اداری", "محل کار"],
      featured: true,
    },
    {
      categoryId: bySlug.office,
      titleFa: "نظافت فروشگاه و مغازه",
      slug: "retail-clean",
      summary: "ویترین، پارکت و انبار فروش",
      body: "مناسب واحدهای تجاری با تردد بالا؛ تمرکز بر جلوه بصری و بهداشت مشتری.",
      priceFrom: 900000,
      priceUnit: "تومان / بار",
      tags: ["فروشگاه", "تجاری"],
      featured: false,
    },
    {
      categoryId: bySlug["common-areas"],
      titleFa: "نظافت لابی و پارکینگ",
      slug: "lobby-parking",
      summary: "سکو، آسانسور و راهروهای ساختمان",
      body: "پاک‌سازی لکه، گردگیری دستگاه‌ها و کف‌سابی محدود پارکینگ.",
      priceFrom: 700000,
      priceUnit: "تومان / متر مربع",
      tags: ["مشاعات", "لابی", "پارکینگ"],
      featured: false,
    },
    {
      categoryId: bySlug["post-renovation"],
      titleFa: "پاک‌سازی بعد از تعمیرات",
      slug: "post-renovation-clean",
      summary: "گرد و غبار ساختمانی، رنگ و سیمان",
      body: "استفاده از تجهیزات صنعتی سبک برای تحویل منزل یا واحد تجاری بعد از بازسازی.",
      priceFrom: 2500000,
      priceUnit: "تومان / واحد",
      tags: ["بازسازی", "گچ", "رنگ"],
      featured: true,
    },
    {
      categoryId: bySlug.glass,
      titleFa: "شست‌وشوی پنجره و نما",
      slug: "window-glass",
      summary: "شیشه دوجداره، درب بالکن و پارتیشن",
      body: "ایمنی در ارتفاع با تجهیزات مناسب؛ مناسب منازل و مجتمع‌های تجاری.",
      priceFrom: 180000,
      priceUnit: "تومان / متر",
      tags: ["شیشه", "پنجره", "نما"],
      featured: false,
    },
    {
      categoryId: bySlug.home,
      titleFa: "نظافت قبل از اسباب‌کشی",
      slug: "move-in-out",
      summary: "تحویل واحد برای مستأجر یا مالک جدید",
      body: "پکیج کامل نظافت برای کاهش استرس روز جابه‌جایی.",
      priceFrom: 1100000,
      priceUnit: "تومان / واحد",
      tags: ["اسباب کشی", "منزل"],
      featured: false,
    },
    {
      categoryId: bySlug.staircase,
      titleFa: "ضدعفونی مشاعات",
      slug: "disinfect-common",
      summary: "اسپری و گندزدایی سطوح پرتماس",
      body: "به‌ویژه برای ساختمان‌های پرجمعیت یا دوره همه‌گیری.",
      priceFrom: 600000,
      priceUnit: "تومان / بار",
      tags: ["ضدعفونی", "مشاعات"],
      featured: false,
    },
  ];

  for (const svc of services) {
    await prisma.service.upsert({
      where: { slug: svc.slug },
      update: {
        ...svc,
        tags: svc.tags,
      },
      create: {
        ...svc,
        tags: svc.tags,
        published: true,
      },
    });
  }

  await seedBlogs(prisma);
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });