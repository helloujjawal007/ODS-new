import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage({
  searchParams
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  if (!isBlogAdminEnabled()) {
    notFound();
  }

  const session = await getAdminSession();
  if (session) {
    redirect("/admin/blog/");
  }

  const { error } = await searchParams;

  return (
    <div className="max-w-md mx-auto mt-16 bg-white border border-[#E2E8F0] rounded-[10px] p-8 shadow-sm">
      <h1 className="font-serif text-2xl text-[#0F172A] mb-2">Blog Admin Sign In</h1>
      <p className="text-sm text-[#475569] mb-6">
        Access is restricted to allowlisted GitHub accounts for managing Cloud Consultancy blog drafts and publishing.
      </p>

      {error === "unauthorized" ? (
        <div className="mb-5 p-3 rounded bg-red-50 border border-red-200 text-sm text-red-800">
          Not authorized
        </div>
      ) : error ? (
        <div className="mb-5 p-3 rounded bg-amber-50 border border-amber-200 text-sm text-amber-900">
          Authentication error: {error}
        </div>
      ) : null}

      {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
      <a
        href="/api/admin/auth/github/"
        className="w-full inline-flex items-center justify-center px-4 py-2.5 rounded-[6px] bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-medium transition-colors"
      >
        Sign in with GitHub
      </a>
    </div>
  );
}
