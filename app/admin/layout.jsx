import Link from "next/link";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { LayoutDashboard, FolderKanban, ExternalLink } from "lucide-react";
import AdminLogout from "@/components/AdminLogout";

export default async function AdminLayout({ children }) {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/login");

  return (
    <div className="flex min-h-screen bg-navy-950 text-slate-100">
      <aside className="w-64 border-r border-sky-400/15 bg-navy-900/70 p-6">
        <p className="mb-1 text-lg font-extrabold text-white">Admin Panel</p>
        <p className="mb-6 text-xs text-slate-400">{session.user?.email}</p>
        <nav className="space-y-2">
          <Link
            href="/admin"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-sky-500/10 hover:text-sky-300"
          >
            <LayoutDashboard size={16} /> Dashboard
          </Link>
          <Link
            href="/admin/projects"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-300 transition hover:bg-sky-500/10 hover:text-sky-300"
          >
            <FolderKanban size={16} /> Projects
          </Link>
          <Link
            href="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm text-slate-400 transition hover:bg-sky-500/10 hover:text-sky-300"
          >
            <ExternalLink size={16} /> View Site
          </Link>
        </nav>
        <AdminLogout />
      </aside>
      <div className="flex-1 p-8">{children}</div>
    </div>
  );
}
