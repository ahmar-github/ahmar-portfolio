import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";

async function deleteProject(formData) {
  "use server";
  if (!(await isAdminAuthenticated())) redirect("/login");
  const id = formData.get("id");
  await prisma.project.delete({ where: { id } });
  revalidatePath("/admin/projects");
  revalidatePath("/");
  revalidatePath("/projects");
}

export default async function AdminProjectsPage() {
  const projects = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold text-white">Projects</h1>
        <Link href="/admin/projects/new" className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2 text-sm font-semibold text-white">
          <Plus size={16} /> Add Project
        </Link>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-sky-400/15">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead className="bg-navy-900 text-slate-400">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Period</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-t border-sky-400/10 hover:bg-navy-900/40">
                <td className="px-4 py-3 font-medium text-slate-100">{p.title}</td>
                <td className="px-4 py-3 text-slate-400">{p.category}</td>
                <td className="px-4 py-3 text-slate-400">{p.period || "—"}</td>
                <td className="px-4 py-3 text-slate-300">{p.featured ? "Yes" : "No"}</td>
                <td className="flex items-center gap-3 px-4 py-3">
                  <Link href={"/admin/projects/" + p.id + "/edit"} className="text-sky-400 hover:text-sky-300">
                    <Pencil size={16} />
                  </Link>
                  <form action={deleteProject}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="text-red-400 hover:text-red-300">
                      <Trash2 size={16} />
                    </button>
                  </form>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
