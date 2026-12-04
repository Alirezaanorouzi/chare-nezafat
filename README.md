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

دیسک لیارا روی پوشهٔ `storage/` سوار می‌شود (`liara.json`). چیدمان پیشنهادی:

| مسیر روی دیسک | محتوا |
|----------------|--------|
| `storage/data/chare-nezafat.db` | SQLite (خدمات، تنظیمات، پیام‌های تماس) |
| `storage/data/.initialized` | نشانگر «seed اولیه انجام شده» (دوباره seed نمی‌شود) |
| `storage/uploads/` | تصاویر/فایل‌های آپلودشده (در آینده؛ URL: `/media/...`) |
| `public/` | لوگو و عکس‌های ثابت داخل گیت (بخش build) |

```
DATA_SOURCE=database
DATABASE_URL=file:./storage/data/chare-nezafat.db
AUTH_SECRET=...
AUTH_URL=https://charenezafat.liara.run
ADMIN_EMAIL=...
ADMIN_PASSWORD=...
NEXT_PUBLIC_SITE_URL=https://charenezafat.liara.run
```

`npm start` فقط **یک‌بار** (اولین بالا آمدن با دیسک خالی) seed می‌زند؛ بعد از آن دادهٔ پنل و پیام‌ها روی دیسک می‌ماند.

```bash
liara deploy --team-id=<LIARA_TEAM_ID> --api-token=<LIARA_API_KEY>
```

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