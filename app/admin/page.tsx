import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import AdminDashboard from "@/components/admin/AdminDashboard";
import { ADMIN_COOKIE, verifyToken } from "@/lib/admin-auth";
import { menu, restaurant } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  // Server-side authorization (in addition to middleware)
  const token = (await cookies()).get(ADMIN_COOKIE)?.value;
  if (!(await verifyToken(process.env.ADMIN_SESSION_SECRET, token))) redirect("/admin/login");
  return <AdminDashboard initialMenu={menu} initialRestaurant={restaurant} />;
}
