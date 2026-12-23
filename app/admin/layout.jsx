import Link from "next/link";
import { redirect } from "next/navigation";
import { LayoutDashboard, FolderKanban, User, ExternalLink } from "lucide-react";
import AdminLogout from "@/components/AdminLogout";
import { isAdminAuthenticated, ADMIN_EMAIL } from "@/lib/admin-auth";

export default async function AdminLayout({ children }) {
  const authed = await isAdminAuthenticated();
  if (!authed) redirect("/login");

  return (
    <div className="flex min-h-screen flex-col bg-navy-950 text-slate-100 md:flex-row">
      <aside className="w-full border-b border-sky-400/15 bg-navy-900/70 p-4 md:w-64 md:border-b-0 md:border-r md:p-6">
        <p className="mb-1 text-lg font-extrabold text-white">Admin Panel</p>
        <p className="mb-4 text-xs text-slate-400">{ADMIN_EMAIL}</p>
        <nav className="flex flex-wrap gap-2 md:flex-col md:space-y-2">
          <Link href="/admin" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-sky-500/10 hover:text-sky-300">
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link href="/admin/projects" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-sky-500/10 hover:text-sky-300">
            <FolderKanban size={16} /> Projects
          </Link>
          <Link href="/admin/profile" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-300 hover:bg-sky-500/10 hover:text-sky-300">
            <User size={16} /> Profile &amp; Site
          </Link>
          <Link href="/" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-slate-400 hover:bg-sky-500/10 hover:text-sky-300">
            <ExternalLink size={16} /> View Site
          </Link>
        </nav>
        <AdminLogout />
      </aside>
      <div className="flex-1 p-4 sm:p-6 md:p-8">{children}</div>
    </div>
  );
}
