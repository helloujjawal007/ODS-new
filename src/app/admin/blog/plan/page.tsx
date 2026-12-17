import { notFound, redirect } from "next/navigation";
import { getAdminSession, isBlogAdminEnabled } from "@/lib/admin-auth";
import { readPlanFromRepo } from "@/lib/admin-github";
import AdminPlanTable from "@/components/admin/AdminPlanTable";

export const dynamic = "force-dynamic";

export default async function AdminBlogPlanPage() {
  if (!isBlogAdminEnabled()) {
    notFound();
  }
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login/");
  }

  const { plan } = await readPlanFromRepo();
  return <AdminPlanTable initialEntries={plan.entries} />;
}
