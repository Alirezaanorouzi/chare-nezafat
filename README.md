# چاره نظافت — وب‌سایت خدمات نظافت

سایت فارسی و راست‌به‌چپ (RTL) برای معرفی خدمات نظافت، جستجو، دسته‌بندی‌ها و تماس. **دو حالت دیپلوی:**

| | **Vercel (آزمایش)** | **لیارا (اصلی)** |
|--|---------------------|------------------|
| داده | `data/site-catalog.json` | Prisma + SQLite روی دیسک |
| پنل `/admin` | غیرفعال (پیام راهنما) | فعال |
| فرم تماس | نمایشی؛ ذخیره نمی‌شود | در دیتابیس |
| env | `DATA_SOURCE=static` | `DATA_SOURCE=database` |

اسکیمای Prisma و `prisma/seed.ts` برای لیارا همان‌طور می‌ماند.

## پیش‌نیاز

- Node.js 20+
- npm

## محلی (لیارا-like)

```bash
cp .env.example .env
npm install
npm run db:push
npm run db:seed
npm run dev
```

## به‌روزرسانی دادهٔ نمایشی Vercel

بعد از تغییر در پنل لوکال:

```bash
npm run catalog:export
```

فایل `data/site-catalog.json` را commit کنید.

## متغیرهای محیطی

### لیارا

```
DATA_SOURCE=database
DATABASE_URL=file:./storage/dev.db   # مسیر دیسک پایدار لیارا
AUTH_SECRET=...
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
NEXT_PUBLIC_SITE_URL=https://...
```

سپس: `npm run build:liara` و `npm start`.

### Vercel

در داشبورد پروژه:

```
DATA_SOURCE=static
NEXT_PUBLIC_STATIC_SITE=true
NEXT_PUBLIC_SITE_URL=https://your-app.vercel.app
```

Build command: `npm run build:vercel` (یا همان `next build`).

**نیاز به `DATABASE_URL` نیست.**

## ورود مدیر (فقط لیارا)

`/admin/login` — `ADMIN_EMAIL` / `ADMIN_PASSWORD`

## ساختار

- صفحات عمومی، جستجو، API تماس
- پنل: دسته‌ها، خدمات، پیام‌ها، تنظیمات
- `lib/catalog.ts` — خواندن از DB یا JSON بسته به `DATA_SOURCE`