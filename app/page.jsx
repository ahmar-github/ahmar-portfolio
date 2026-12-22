import { prisma } from "@/lib/prisma";
import { siteConfig, skills, education, stats } from "@/lib/data";
import AnimatedSection from "@/components/AnimatedSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import ProjectCard from "@/components/ProjectCard";
import SkillsMarquee from "@/components/SkillsMarquee";
import StatsGrid from "@/components/StatsGrid";
import ExperienceSection from "@/components/ExperienceSection";
import MagneticButton from "@/components/MagneticButton";
import TextReveal from "@/components/TextReveal";
import {
  Mail, Phone, MapPin, GraduationCap, ArrowRight,
  Github, Linkedin, ExternalLink, Code2, Server, BrainCircuit, Cpu, Award
} from "lucide-react";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const rawProjects = await prisma.project.findMany({
    orderBy: [{ featured: "desc" }, { createdAt: "desc" }],
  });

  const projects = rawProjects.map((p) => ({
    ...p,
    createdAt: p.createdAt.toISOString(),
    updatedAt: p.updatedAt.toISOString(),
  }));

  const featured = projects.slice(0, 6);
  const allSkills = Object.values(skills).flat();

  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main className="relative min-h-screen bg-navy-950 text-slate-100">
        <Hero />

        <section className="mx-auto max-w-7xl px-6 py-10 lg:px-8">
          <StatsGrid stats={stats} />
        </section>

        <section id="about" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <AnimatedSection>
            <div className="mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                  About Me
                </p>
                <h2 className="text-3xl font-extrabold leading-[1.15] text-white sm:text-4xl lg:text-[2.75rem]">
                  <TextReveal text="Software engineer — backend systems, AI/ML & product delivery." />
                </h2>
              </div>
              <div className="lg:col-span-4">
                <p className="text-sm leading-relaxed text-slate-400">
                  Representing my complete profile across AI/ML Engineering, Backend Development, Full Stack, Frontend, and Computer Vision roles — with hands-on internship experience, hackathon builds, and end-to-end project delivery.
                </p>
              </div>
            </div>
          </AnimatedSection>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            <AnimatedSection delay={0.06}>
              <div className="glass-card h-full rounded-3xl p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <Server size={20} />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">Backend &amp; API Engineering</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  Production REST APIs with Django and FastAPI, SQLite/SQL data models, OR-Tools CP-SAT scheduling, debugging existing Django apps, dependency upgrades, and API performance testing.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.12}>
              <div className="glass-card h-full rounded-3xl p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-indigo-400/25 bg-indigo-500/10 text-indigo-400">
                  <BrainCircuit size={20} />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">AI / ML &amp; LLM Systems</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  Multi-agent workflows, prompt pipelines, retrieval-based routing with TF-IDF, cybersecurity threat scoring, prompt-injection detection, and LLM integrations across OpenAI, Gemini, Groq, and Featherless AI APIs.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.18}>
              <div className="glass-card h-full rounded-3xl p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-blue-400/25 bg-blue-500/10 text-blue-400">
                  <Code2 size={20} />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">Full Stack &amp; Frontend</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  React and Next.js interfaces, JavaScript, HTML5, CSS3, Tailwind CSS, and Bootstrap. Responsive booking, live chat, review, and schedule views connected to backend REST APIs.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.24}>
              <div className="glass-card h-full rounded-3xl p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-purple-400/25 bg-purple-500/10 text-purple-400">
                  <Cpu size={20} />
                </div>
                <h3 className="mb-2 text-base font-bold text-white">Computer Vision &amp; Optimization</h3>
                <p className="text-sm leading-relaxed text-slate-400">
                  YOLOv8 object detection, OpenCV, OCR text/currency recognition, GPS guidance, Arduino/Bluetooth sensors, and OR-Tools CP-SAT constraint optimization for conflict-free scheduling.
                </p>
              </div>
            </AnimatedSection>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <AnimatedSection delay={0.08}>
              <div className="glass-card h-full rounded-3xl p-6 sm:p-7">
                <GraduationCap className="mb-4 text-sky-400" size={25} />
                <h3 className="text-lg font-bold text-white">{education.institution}</h3>
                <p className="mt-1 text-slate-300">{education.degree}</p>
                <p className="mt-1 text-sm text-slate-400">
                  GPA {education.gpa} · {education.period}
                </p>
                <div className="mt-5">
                  <p className="mb-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
                    Relevant Coursework
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((c) => (
                      <span
                        key={c}
                        className="rounded-md border border-sky-400/15 bg-navy-950/70 px-2.5 py-1 text-xs text-slate-300"
                      >
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.16}>
              <div className="glass-card h-full rounded-3xl p-6 sm:p-7">
                <p className="mb-4 text-[11px] font-semibold uppercase tracking-widest text-sky-400">
                  Complete CV Coverage
                </p>
                <div className="flex flex-wrap gap-2">
                  {[
                    "AI / ML Engineer",
                    "Backend Developer (Django / FastAPI)",
                    "Full Stack Developer (Django + React)",
                    "Frontend Developer (React / Tailwind)",
                    "Python Developer",
                    "LLM & Multi-Agent Systems",
                    "Computer Vision Engineer",
                  ].map((role) => (
                    <span
                      key={role}
                      className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1.5 text-xs font-medium text-sky-200"
                    >
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>

        <ExperienceSection />

        <section id="skills" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <AnimatedSection>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
              Technical Stack
            </p>
            <h2 className="mb-8 text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
              Tools &amp; technologies I work with
            </h2>
          </AnimatedSection>

          <SkillsMarquee items={allSkills} duration={40} />
          <SkillsMarquee items={[...allSkills].reverse()} reverse duration={46} />

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {Object.entries(skills).map(([category, items], i) => (
              <AnimatedSection key={category} delay={i * 0.05}>
                <div className="glass-card h-full rounded-3xl p-6 transition hover:border-sky-400/40">
                  <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-sky-400">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-sky-400/15 bg-navy-950/70 px-3 py-1 text-xs text-slate-300"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <AnimatedSection>
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                  Portfolio
                </p>
                <h2 className="text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                  Featured Projects
                </h2>
              </div>
              <Link
                href="/projects"
                className="hover-lift inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-navy-900/70 px-5 py-2.5 text-sm font-medium text-sky-300 transition hover:border-sky-400/60 hover:text-white"
              >
                All {projects.length} Projects <ArrowRight size={16} />
              </Link>
            </div>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featured.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </section>

        <section id="references" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <AnimatedSection>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
              Code &amp; References
            </p>
            <h2 className="mb-4 text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
              Verified profiles &amp; project repositories
            </h2>
            <p className="mb-8 max-w-2xl text-slate-400">
              Source code, project updates, and certificates are referenced on my GitHub and LinkedIn profiles.
            </p>
          </AnimatedSection>

          <div className="grid gap-6 md:grid-cols-2">
            <AnimatedSection>
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="hover-lift group block rounded-3xl border border-sky-400/20 bg-gradient-to-br from-navy-850 to-navy-900 p-7 transition hover:border-sky-400/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                    <Github size={27} />
                  </div>
                  <ExternalLink size={18} className="text-slate-500 transition group-hover:text-sky-400" />
                </div>
                <h3 className="text-xl font-bold text-white">GitHub Repositories</h3>
                <p className="mt-1 text-sm text-sky-300">github.com/{siteConfig.githubHandle}</p>
                <p className="mt-3 text-sm text-slate-400">
                  Browse source code for AI/ML workflows, Django/FastAPI backends, scheduling optimization, and computer vision projects.
                </p>
              </a>
            </AnimatedSection>

            <AnimatedSection delay={0.08}>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover-lift group block rounded-3xl border border-blue-400/20 bg-gradient-to-br from-navy-850 to-navy-900 p-7 transition hover:border-blue-400/60"
              >
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/25 bg-blue-500/10 text-blue-400">
                    <Linkedin size={27} />
                  </div>
                  <ExternalLink size={18} className="text-slate-500 transition group-hover:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-white">LinkedIn Profile &amp; Posts</h3>
                <p className="mt-1 text-sm text-blue-300">linkedin.com/in/{siteConfig.linkedinHandle}</p>
                <p className="mt-3 text-sm text-slate-400">
                  Project showcases, hackathon updates, and engineering references across backend and AI/ML work.
                </p>
              </a>
            </AnimatedSection>
          </div>

          <AnimatedSection delay={0.12}>
            <div className="mt-6 glass-card rounded-3xl p-6">
              <p className="mb-4 text-xs font-semibold uppercase tracking-[0.25em] text-sky-400">
                Hackathon Certificates
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="/certificates/archguard-ai.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover-lift inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-navy-850/80 px-4 py-2.5 text-sm font-medium text-amber-300 transition hover:border-amber-400/60"
                >
                  <Award size={16} /> ArchGuard AI — Native.builder Hackathon Certificate
                </a>
                <a
                  href="/certificates/ai-support-triage.html"
                  target="_blank"
                  rel="noreferrer"
                  className="hover-lift inline-flex items-center gap-2 rounded-xl border border-amber-400/25 bg-navy-850/80 px-4 py-2.5 text-sm font-medium text-amber-300 transition hover:border-amber-400/60"
                >
                  <Award size={16} /> AI Support Triage — HackerRank Orchestrate Certificate
                </a>
              </div>
            </div>
          </AnimatedSection>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
          <AnimatedSection>
            <div className="relative overflow-hidden rounded-3xl border border-sky-400/20 bg-gradient-to-br from-navy-850 via-navy-900 to-navy-950 p-10 text-center sm:p-14">
              <div className="pointer-events-none absolute -top-24 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.22),transparent_70%)]" />
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
                Contact
              </p>
              <h2 className="mb-5 text-3xl font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                Let&apos;s build something reliable
              </h2>
              <p className="mx-auto mb-8 max-w-xl text-slate-400">
                Available for Backend Engineering, AI/ML, Full Stack, and Frontend development roles or collaborations.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <MagneticButton href={"mailto:" + siteConfig.email} variant="primary">
                  <Mail size={18} /> Email Me
                </MagneticButton>
                <MagneticButton href={siteConfig.linkedin} variant="secondary">
                  <Linkedin size={18} /> Connect on LinkedIn
                </MagneticButton>
                <MagneticButton href={siteConfig.github} variant="secondary">
                  <Github size={18} /> View GitHub
                </MagneticButton>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
                <a href={"tel:" + siteConfig.phone} className="inline-flex items-center gap-2 hover:text-sky-300">
                  <Phone size={15} /> {siteConfig.phone}
                </a>
                <span className="inline-flex items-center gap-2">
                  <MapPin size={15} className="text-sky-400" /> {siteConfig.location}
                </span>
              </div>
            </div>
          </AnimatedSection>
        </section>

        <footer className="border-t border-sky-400/10 bg-navy-950 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm text-slate-400 md:flex-row lg:px-8">
            <p>
              © {new Date().getFullYear()} {siteConfig.fullName}. Built with Next.js, Prisma &amp; Framer Motion.
            </p>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-sky-400" /> {siteConfig.location}
            </div>
          </div>
        </footer>
      </main>
    </>
  );
}
