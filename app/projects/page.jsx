import { prisma } from "@/lib/prisma";
import AnimatedSection from "@/components/AnimatedSection";
import ProjectsExplorer from "@/components/ProjectsExplorer";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import { siteConfig } from "@/lib/data";
import { Github, Linkedin } from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProjectsPage() {
  const raw = await prisma.project.findMany({ orderBy: { createdAt: "desc" } });
  const projects = raw.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="min-h-screen bg-navy-950 px-6 pb-24 pt-32 text-slate-100 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <AnimatedSection>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                  All Work
                </p>
                <h1 className="mb-4 text-4xl font-extrabold text-white sm:text-5xl">
                  Projects &amp; Engineering Work
                </h1>
                <p className="mb-8 max-w-2xl text-slate-400">
                  AI/ML systems, Django/FastAPI backends, computer vision pipelines, full-stack marketplaces, and hackathon builds. Each project links to GitHub and certificates where available.
                </p>
              </div>
              
            </div>

            <div className="mb-10 flex flex-wrap gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="hover-lift inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-navy-900/70 px-4 py-2 text-sm text-sky-300 transition hover:border-sky-400/60"
              >
                <Github size={16} /> github.com/{siteConfig.githubHandle}
              </a>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover-lift inline-flex items-center gap-2 rounded-full border border-blue-400/25 bg-navy-900/70 px-4 py-2 text-sm text-blue-300 transition hover:border-blue-400/60"
              >
                <Linkedin size={16} /> LinkedIn Profile
              </a>
            </div>
          </AnimatedSection>

          <ProjectsExplorer projects={projects} />
        </div>
      </main>
    </>
  );
}
