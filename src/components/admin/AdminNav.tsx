"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function AdminNav({ username }: { username: string }) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  async function handleLogout() {
    setSigningOut(true);
    await fetch("/api/admin/auth/logout/", { method: "POST" });
    router.push("/admin/login/");
    router.refresh();
  }

  return (
    <header className="bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-4">
        <div className="flex items-center gap-6 text-sm font-medium">
          <Link href="/admin/blog/" className="font-semibold text-[#0F172A]">
            Blog Admin
          </Link>
          <Link href="/admin/blog/plan/" className="text-[#475569] hover:text-[#0F172A]">
            Plan
          </Link>
          <Link href="/admin/blog/activity/" className="text-[#475569] hover:text-[#0F172A]">
            Activity
          </Link>
        </div>
        <div className="flex items-center gap-3 text-xs font-mono">
          <span className="text-[#64748B]">@{username}</span>
          <button
            type="button"
            onClick={handleLogout}
            disabled={signingOut}
            className="px-2.5 py-1 rounded border border-[#CBD5E1] bg-white hover:bg-[#F1F5F9] text-[#0F172A]"
          >
            {signingOut ? "Signing out..." : "Sign out"}
          </button>
        </div>
      </div>
    </header>
  );
}
