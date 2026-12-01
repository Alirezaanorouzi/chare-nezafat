import { LoginForm } from "@/components/admin/LoginForm";

export const metadata = { title: "ورود مدیر" };

export default function AdminLoginPage() {
  return (
    <section className="flex min-h-[70vh] flex-col justify-center py-10">
      <LoginForm />
    </section>
  );
}