export const dynamic = "force-dynamic";

export const metadata = {
  title: {
    default: "پنل مدیریت",
    template: "%s | پنل چاره نظافت",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-brand-muted">
      <div className="mx-auto max-w-5xl px-4 py-6">{children}</div>
    </div>
  );
}