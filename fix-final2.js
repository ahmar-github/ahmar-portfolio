const fs = require("fs");
const path = require("path");
const root = process.cwd();

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log("  ✓ " + rel);
}

// 1. lib/admin-auth.js
write("lib/admin-auth.js", `import { cookies } from "next/headers";

export const ADMIN_EMAIL = "admin@ahmar.dev";
export const ADMIN_PASSWORD = "Ahmar@2026!";
export const ADMIN_COOKIE_NAME = "admin_auth";
export const ADMIN_COOKIE_VALUE = "ahmar_admin_session_ok_v5";

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  return cookieStore.get(ADMIN_COOKIE_NAME)?.value === ADMIN_COOKIE_VALUE;
}
`);

// 2. middleware.js
write("middleware.js", `import { NextResponse } from "next/server";

export function middleware(request) {
  const token = request.cookies.get("admin_auth")?.value;
  if (request.nextUrl.pathname.startsWith("/admin") && token !== "ahmar_admin_session_ok_v5") {
    return NextResponse.redirect(new URL("/login", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
`);

// 3. app/login/page.jsx (direct check, no API call, no 401 possible)
write("app/login/page.jsx", `"use client";
import { useState } from "react";

const ADMIN_EMAIL = "admin@ahmar.dev";
const ADMIN_PASSWORD = "Ahmar@2026!";
const ADMIN_COOKIE_NAME = "admin_auth";
const ADMIN_COOKIE_VALUE = "ahmar_admin_session_ok_v5";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const emailOk = email.trim().toLowerCase() === ADMIN_EMAIL.toLowerCase();
    const passOk = password === ADMIN_PASSWORD;

    if (emailOk && passOk) {
      document.cookie =
        ADMIN_COOKIE_NAME +
        "=" +
        ADMIN_COOKIE_VALUE +
        "; path=/; max-age=2592000; SameSite=Lax";
      window.location.href = "/admin";
    } else {
      setError("Invalid email or password");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-navy-950 px-4 text-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-2xl border border-sky-400/20 bg-navy-900/80 p-6 sm:p-8"
      >
        <h1 className="text-2xl font-bold text-white">Admin Login</h1>
        {error && <p className="text-sm text-red-400">{error}</p>}
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          className="w-full rounded-lg border border-sky-400/20 bg-navy-950 px-3 py-2 text-sm text-slate-100"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="w-full rounded-lg border border-sky-400/20 bg-navy-950 px-3 py-2 text-sm text-slate-100"
          required
        />
        <button
          type="submit"
          className="w-full rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 py-2 font-semibold text-white"
        >
          Sign in
        </button>
      </form>
    </main>
  );
}
`);

// 4. components/AdminLogout.jsx
write("components/AdminLogout.jsx", `"use client";
import { LogOut } from "lucide-react";

export default function AdminLogout() {
  function handleLogout() {
    document.cookie = "admin_auth=; path=/; max-age=0; SameSite=Lax";
    window.location.href = "/login";
  }

  return (
    <button
      onClick={handleLogout}
      className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-red-400/25 bg-red-500/10 px-3 py-2 text-sm font-medium text-red-300 transition hover:border-red-400/60"
    >
      <LogOut size={15} /> Logout
    </button>
  );
}
`);

// 5. app/admin/layout.jsx
write("app/admin/layout.jsx", `import Link from "next/link";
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
`);

// 6. app/api/site-data/route.js
write("app/api/site-data/route.js", `import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { saveSiteData } from "@/lib/site-data";

export const dynamic = "force-dynamic";

export async function POST(request) {
  const authed = await isAdminAuthenticated();
  if (!authed) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  try {
    const data = await request.json();
    await saveSiteData(data);
    revalidatePath("/", "layout");
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: String(e) }, { status: 500 });
  }
}
`);

// 7. app/admin/projects/page.jsx
write("app/admin/projects/page.jsx", `import Link from "next/link";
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
`);

// 8. app/admin/projects/new/page.jsx
write("app/admin/projects/new/page.jsx", `import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/admin-auth";

async function createProject(formData) {
  "use server";
  if (!(await isAdminAuthenticated())) redirect("/login");
  await prisma.project.create({
    data: {
      title: formData.get("title"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      longDescription: formData.get("longDescription"),
      techStack: formData.get("techStack"),
      githubUrl: formData.get("githubUrl") || null,
      linkedinUrl: formData.get("linkedinUrl") || null,
      certificateUrl: formData.get("certificateUrl") || null,
      liveUrl: formData.get("liveUrl") || null,
      period: formData.get("period") || null,
      category: formData.get("category"),
      featured: formData.get("featured") === "on",
    },
  });
  redirect("/admin/projects");
}

export default function NewProjectPage() {
  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-white">Add Project</h1>
      <form action={createProject} className="space-y-4">
        <Field label="Title" name="title" required />
        <Field label="Slug" name="slug" required />
        <Field label="Period (e.g. July 2026)" name="period" />
        <Field label="Description" name="description" required />
        <Field label="Long Description" name="longDescription" textarea />
        <Field label="Tech Stack (comma-separated)" name="techStack" required />
        <Field label="GitHub Repo URL" name="githubUrl" />
        <Field label="LinkedIn Post URL" name="linkedinUrl" />
        <Field label="Certificate URL" name="certificateUrl" />
        <Field label="Live URL" name="liveUrl" />
        <Field label="Category" name="category" defaultValue="AI/ML" />
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" name="featured" /> Featured
        </label>
        <button type="submit" className="rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-2 font-semibold text-white">
          Create Project
        </button>
      </form>
    </div>
  );
}

function Field({ label, name, required, textarea, defaultValue }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-slate-400">{label}</label>
      {textarea ? (
        <textarea name={name} required={required} rows={4} defaultValue={defaultValue} className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100" />
      ) : (
        <input name={name} required={required} defaultValue={defaultValue} className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100" />
      )}
    </div>
  );
}
`);

// 9. app/admin/projects/[id]/edit/page.jsx
write("app/admin/projects/[id]/edit/page.jsx", `import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";

async function updateProject(id, formData) {
  "use server";
  if (!(await isAdminAuthenticated())) redirect("/login");
  await prisma.project.update({
    where: { id },
    data: {
      title: formData.get("title"),
      slug: formData.get("slug"),
      description: formData.get("description"),
      longDescription: formData.get("longDescription"),
      techStack: formData.get("techStack"),
      githubUrl: formData.get("githubUrl") || null,
      linkedinUrl: formData.get("linkedinUrl") || null,
      certificateUrl: formData.get("certificateUrl") || null,
      liveUrl: formData.get("liveUrl") || null,
      period: formData.get("period") || null,
      category: formData.get("category"),
      featured: formData.get("featured") === "on",
    },
  });
  redirect("/admin/projects");
}

export default async function EditProjectPage({ params }) {
  const { id } = await params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) notFound();
  const update = updateProject.bind(null, id);

  return (
    <div className="max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold text-white">Edit Project</h1>
      <form action={update} className="space-y-4">
        <Field label="Title" name="title" defaultValue={project.title} required />
        <Field label="Slug" name="slug" defaultValue={project.slug} required />
        <Field label="Period" name="period" defaultValue={project.period || ""} />
        <Field label="Description" name="description" defaultValue={project.description} required />
        <Field label="Long Description" name="longDescription" defaultValue={project.longDescription || ""} textarea />
        <Field label="Tech Stack" name="techStack" defaultValue={project.techStack} required />
        <Field label="GitHub Repo URL" name="githubUrl" defaultValue={project.githubUrl || ""} />
        <Field label="LinkedIn Post URL" name="linkedinUrl" defaultValue={project.linkedinUrl || ""} />
        <Field label="Certificate URL" name="certificateUrl" defaultValue={project.certificateUrl || ""} />
        <Field label="Live URL" name="liveUrl" defaultValue={project.liveUrl || ""} />
        <Field label="Category" name="category" defaultValue={project.category} />
        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input type="checkbox" name="featured" defaultChecked={project.featured} /> Featured
        </label>
        <button type="submit" className="rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-2 font-semibold text-white">
          Update Project
        </button>
      </form>
    </div>
  );
}

function Field({ label, name, required, textarea, defaultValue }) {
  return (
    <div>
      <label className="mb-1 block text-sm text-slate-400">{label}</label>
      {textarea ? (
        <textarea name={name} required={required} rows={4} defaultValue={defaultValue} className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100" />
      ) : (
        <input name={name} required={required} defaultValue={defaultValue} className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100" />
      )}
    </div>
  );
}
`);

// 10. Remove old auth API routes
const oldAuth = path.join(root, "app/api/auth");
if (fs.existsSync(oldAuth)) { fs.rmSync(oldAuth, { recursive: true, force: true }); console.log("  ✓ removed app/api/auth"); }
const oldLoginApi = path.join(root, "app/api/admin");
if (fs.existsSync(oldLoginApi)) { fs.rmSync(oldLoginApi, { recursive: true, force: true }); console.log("  ✓ removed app/api/admin"); }

// 11. Clean .next
const nextDir = path.join(root, ".next");
if (fs.existsSync(nextDir)) { fs.rmSync(nextDir, { recursive: true, force: true }); console.log("  ✓ cleared .next"); }

console.log("\nDONE! Now run: npm run dev");
