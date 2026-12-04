import { prisma } from "@/lib/prisma";
import { AdminNav } from "@/components/admin/AdminNav";
import { markMessageRead } from "@/lib/admin-actions";
import { Button } from "@/components/ui/button";

export const metadata = { title: "پیام‌های تماس" };

export default async function AdminMessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <>
      <h1 className="mb-4 text-2xl font-bold">پیام‌های تماس</h1>
      <AdminNav />
      <div className="space-y-3">
        {messages.length === 0 ? (
          <p className="text-slate-500">پیامی ثبت نشده است.</p>
        ) : (
          messages.map((m) => (
            <article
              key={m.id}
              className={`rounded-2xl border bg-white p-4 ${
                m.read ? "border-slate-100" : "border-brand-green/40"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="font-semibold">{m.name}</p>
                  <p className="text-sm text-slate-600" dir="ltr">
                    {m.phone}
                  </p>
                </div>
                <time className="text-xs text-slate-400">
                  {m.createdAt.toLocaleString("fa-IR")}
                </time>
              </div>
              {m.serviceInterest ? (
                <p className="mt-2 text-sm">
                  <span className="text-slate-500">خدمت: </span>
                  {m.serviceInterest}
                </p>
              ) : null}
              {m.area ? (
                <p className="mt-1 text-sm">
                  <span className="text-slate-500">محله: </span>
                  {m.area}
                </p>
              ) : null}
              {m.preferredDate ? (
                <p className="mt-1 text-sm">
                  <span className="text-slate-500">زمان تقریبی: </span>
                  {m.preferredDate}
                </p>
              ) : null}
              <p className="mt-2 whitespace-pre-wrap text-sm leading-7">{m.message}</p>
              {!m.read ? (
                <form action={markMessageRead.bind(null, m.id, true)} className="mt-3">
                  <Button type="submit" size="sm" variant="secondary">
                    علامت به‌عنوان خوانده‌شده
                  </Button>
                </form>
              ) : (
                <form action={markMessageRead.bind(null, m.id, false)} className="mt-3">
                  <Button type="submit" size="sm" variant="ghost">
                    علامت خوانده‌نشده
                  </Button>
                </form>
              )}
            </article>
          ))
        )}
      </div>
    </>
  );
}