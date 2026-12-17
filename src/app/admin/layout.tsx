import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";
import AdminNav from "@/components/admin/AdminNav";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Blog Admin | Cloud Consultancy",
  robots: {
    index: false,
    follow: false,
    nocache: true
  }
};

export default async function AdminLayout({
  children
}: {
  children: React.ReactNode;
}) {
  if (!isBlogAdminEnabled()) {
    notFound();
  }

  const session = await getAdminSession();

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {session ? <AdminNav username={session.username} /> : null}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">{children}</main>
    </div>
  );
}
