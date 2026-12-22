"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { Github, ExternalLink, ArrowUpRight, Award } from "lucide-react";

export default function ProjectCard({ project, index = 0 }) {
  const cardRef = useRef(null);
  const rafRef = useRef(0);

  const handleMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = cardRef.current;
    if (!el || rafRef.current) return;
    const cx = e.clientX;
    const cy = e.clientY;
    rafRef.current = requestAnimationFrame(() => {
      rafRef.current = 0;
      const r = el.getBoundingClientRect();
      const px = (cx - r.left) / r.width;
      const py = (cy - r.top) / r.height;
      el.style.setProperty("--rx", ((0.5 - py) * 5).toFixed(2) + "deg");
      el.style.setProperty("--ry", ((px - 0.5) * 5).toFixed(2) + "deg");
      el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
      el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
    });
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  const techs = project.techStack.split(",").map((t) => t.trim());

  return (
    <motion.div
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.45, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        className="project-card group relative flex h-full flex-col overflow-hidden rounded-3xl border border-sky-400/15 bg-navy-900/85 p-5 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-sky-300">
            {project.category}
          </span>
          <div className="flex items-center gap-1.5">
            {project.featured && (
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-300">
                ★ Featured
              </span>
            )}
            {project.period && (
              <span className="text-[10px] font-medium text-slate-500">{project.period}</span>
            )}
          </div>
        </div>

        <Link href={"/projects/" + project.slug} className="block">
          <h3 className="mb-2 text-lg font-bold leading-snug text-white transition group-hover:text-sky-300">
            {project.title}
          </h3>
          <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>
        </Link>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {techs.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-sky-400/15 bg-navy-950/70 px-2 py-0.5 text-[11px] text-slate-300"
            >
              {tech}
            </span>
          ))}
          {techs.length > 4 && (
            <span className="rounded-md border border-sky-400/15 bg-navy-950/70 px-2 py-0.5 text-[11px] text-slate-400">
              +{techs.length - 4}
            </span>
          )}
        </div>

        <div className="mt-auto space-y-3 border-t border-sky-400/10 pt-4">
          <div className="flex flex-wrap items-center gap-1.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/20 bg-navy-850/80 px-2.5 py-1 text-[11px] font-medium text-sky-300 transition hover:border-sky-400/60 hover:bg-sky-500/10"
              >
                <Github size={13} /> GitHub
              </a>
            )}
            {project.certificateUrl && (
              <a
                href={project.certificateUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/25 bg-navy-850/80 px-2.5 py-1 text-[11px] font-medium text-amber-300 transition hover:border-amber-400/60 hover:bg-amber-500/10"
              >
                <Award size={13} /> Certificate
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/20 bg-navy-850/80 px-2.5 py-1 text-[11px] font-medium text-indigo-300 transition hover:border-indigo-400/60 hover:bg-indigo-500/10"
              >
                <ExternalLink size={13} /> Live
              </a>
            )}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[11px] text-slate-500">Click card for details</span>
            <Link
              href={"/projects/" + project.slug}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 transition group-hover:text-sky-300"
            >
              Explore <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
