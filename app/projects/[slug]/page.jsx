import { notFound } from "next/navigation";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import AnimatedSection from "@/components/AnimatedSection";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import { Github, ExternalLink, ArrowLeft, Award } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project) notFound();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen bg-navy-950 px-6 py-28 text-slate-100 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <AnimatedSection>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-sky-400 hover:text-sky-300"
            >
              <ArrowLeft size={16} /> Back to projects
            </Link>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-sky-300">
                {project.category}
              </span>
              {project.period && (
                <span className="rounded-full border border-sky-400/20 bg-navy-900/70 px-3 py-1 text-xs font-medium text-slate-300">
                  {project.period}
                </span>
              )}
              {project.featured && (
                <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                  ★ Featured Project
                </span>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-5xl">
              {project.title}
            </h1>

            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              {project.longDescription || project.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {project.techStack.split(",").map((t) => (
                <span
                  key={t}
                  className="rounded-md border border-sky-400/15 bg-navy-900/80 px-3 py-1 text-xs text-slate-300"
                >
                  {t.trim()}
                </span>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-lift inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-navy-900/70 px-5 py-2.5 text-sm font-medium text-sky-300 transition hover:border-sky-400/60"
                >
                  <Github size={17} /> GitHub Repository
                </a>
              )}
              {project.certificateUrl && (
                <a
                  href={project.certificateUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-lift inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-navy-900/70 px-5 py-2.5 text-sm font-medium text-amber-300 transition hover:border-amber-400/60"
                >
                  <Award size={17} /> Certificate
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="hover-lift inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white"
                >
                  <ExternalLink size={17} /> Live Demo
                </a>
              )}
            </div>
          </AnimatedSection>
        </div>
      </main>
    </>
  );
}
