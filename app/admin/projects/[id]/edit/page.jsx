import { notFound, redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

async function updateProject(id, formData) {
  "use server";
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
        <button
          type="submit"
          className="rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 px-6 py-2 font-semibold text-white"
        >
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
        <textarea
          name={name}
          required={required}
          rows={4}
          defaultValue={defaultValue}
          className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100"
        />
      ) : (
        <input
          name={name}
          required={required}
          defaultValue={defaultValue}
          className="w-full rounded-lg border border-sky-400/20 bg-navy-900 px-3 py-2 text-sm text-slate-100"
        />
      )}
    </div>
  );
}
