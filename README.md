# چاره نظافت — وب‌سایت خدمات نظافت

سایت فارسی و راست‌به‌چپ (RTL) برای معرفی خدمات نظافت، جستجو، دسته‌بندی‌ها، تماس و پنل مدیریت. **استقرار روی لیارا** با Prisma و SQLite روی دیسک پایدار.

## پیش‌نیاز

- Node.js 22+
- npm

## توسعه محلی

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

محلی می‌توانید از `DATABASE_URL="file:./dev.db"` استفاده کنید.

## استقرار لیارا

دیسک (`chare-nezafat-data` → پوشه `storage/`):

| مسیر | محتوا |
|------|--------|
| `storage/data/chare-nezafat.db` | دیتابیس SQLite |
| `storage/uploads/` | فایل‌های آپلود (URL: `/media/...`) |
| `public/` | تصاویر ثابت داخل گیت (لوگو، بنر) |

متغیرهای محیط:

```
DATABASE_URL=file:./storage/data/chare-nezafat.db
AUTH_SECRET=...
AUTH_URL=https://charenezafat.liara.run
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
NEXT_PUBLIC_SITE_URL=https://charenezafat.liara.run
```

```bash
liara deploy --team-id=<LIARA_TEAM_ID> --api-token=<LIARA_API_KEY>
```

فایل `liara.json` دیسک و پلتفرم Next را مشخص می‌کند.

## ورود مدیر

`/admin/login` — `ADMIN_EMAIL` / `ADMIN_PASSWORD`

## ساختار

- صفحات عمومی، جستجو، API تماس
- پنل: دسته‌ها، خدمات، پیام‌ها، تنظیمات
- `lib/catalog.ts` — خواندن از Prisma