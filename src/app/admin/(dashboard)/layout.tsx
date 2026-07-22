import type { Metadata } from "next";
import { requireAdmin } from "@/lib/supabase/auth";
import { AdminNav } from "@/components/admin/AdminNav";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

export default async function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Redirects to /admin/login when no staff user is signed in (or Supabase
  // isn't configured, since there can be no session).
  const user = await requireAdmin();

  return (
    <div className="mx-auto max-w-6xl px-5 py-8">
      <AdminNav email={user.email ?? "staff"} />
      <div className="mt-8">{children}</div>
    </div>
  );
}
