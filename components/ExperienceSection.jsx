import AnimatedSection from "./AnimatedSection";
import { Briefcase, MapPin, Calendar, Check, Code2 } from "lucide-react";
import { experience } from "@/lib/data";

export default function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <AnimatedSection className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-sky-400">
              Experience
            </p>
            <h2 className="mb-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl lg:text-[2.75rem]">
              Professional Journey
            </h2>
            <p className="mb-6 text-sm leading-relaxed text-slate-400">
              Hands-on backend and AI engineering internship work: Django/FastAPI APIs, OR-Tools constraint scheduling, debugging, dependency maintenance, and service integration.
            </p>

            {experience.map((exp) => (
              <div key={exp.company} className="glass-card rounded-3xl p-6">
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-500/10 text-sky-400">
                  <Briefcase size={20} />
                </div>
                <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                <p className="text-sm font-medium text-sky-300">{exp.company}</p>

                <div className="mt-4 space-y-2.5 text-sm text-slate-300">
                  <p className="flex items-center gap-2">
                    <Calendar size={15} className="text-sky-400" /> {exp.period}
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin size={15} className="text-sky-400" /> {exp.location}
                  </p>
                  <p className="flex items-center gap-2">
                    <Code2 size={15} className="text-sky-400" /> {exp.type || "Internship"}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-sky-400/15 bg-navy-950/70 px-2.5 py-1 text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        <div className="lg:col-span-8 space-y-6">
          {experience.map((exp, idx) => (
            <AnimatedSection key={exp.company + idx} delay={0.1}>
              <div className="relative pl-6 sm:pl-8">
                <div className="absolute bottom-0 left-0 top-0 w-px bg-gradient-to-b from-sky-400 via-indigo-500 to-transparent" />
                <div className="absolute -left-[6.5px] top-7 h-3.5 w-3.5 rounded-full bg-sky-400 shadow-[0_0_12px_rgba(56,189,248,0.75)]" />

                <div className="glass-card rounded-3xl p-6 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-sky-400/10 pb-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                        {exp.type || "Internship"}
                      </p>
                      <h3 className="mt-1 text-xl font-bold text-white">{exp.role}</h3>
                      <p className="text-sm text-slate-400">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <span className="rounded-full border border-sky-400/20 bg-sky-500/10 px-3 py-1 text-xs font-medium text-sky-300">
                      {exp.period}
                    </span>
                  </div>

                  {exp.groups.map((group) => (
                    <div key={group.title} className="mt-6 first:mt-5">
                      <h4 className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
                        {group.title}
                      </h4>
                      <ul className="space-y-2.5 text-sm text-slate-300">
                        {group.items.map((item, i) => (
                          <li key={i} className="flex gap-2.5">
                            <Check size={16} className="mt-0.5 shrink-0 text-sky-400" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
