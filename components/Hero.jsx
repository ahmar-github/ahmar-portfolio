"use client";
import { motion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { Github, Linkedin, Mail, ArrowRight, Code2 } from "lucide-react";
import { siteConfig } from "@/lib/data";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";
import RoleRotator from "./RoleRotator";

export default function Hero() {
  const photoRef = useRef(null);
  const rafRef = useRef(0);

  const onPhotoMove = (e) => {
    if (e.pointerType !== "mouse") return;
    const el = photoRef.current;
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
    });
  };

  const onPhotoLeave = () => {
    const el = photoRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <section className="relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10 bg-navy-950">
        <div className="absolute inset-0 bg-blueprint opacity-60" />
        <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_70%)]" />
        <div className="absolute -bottom-40 right-0 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),transparent_70%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(14,165,233,0.12),transparent_55%)]" />
      </div>

      <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl grid-cols-1 items-center gap-10 px-6 py-10 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-medium text-sky-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {siteConfig.availability}
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.06 }}
            className="mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-sky-400 sm:text-sm"
          >
            {siteConfig.title}
          </motion.p>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-[4.2rem]">
            <TextReveal text="Hi, I'm" immediate />
            <br />
            <TextReveal text={siteConfig.firstName + "."} className="text-gradient" delay={0.18} immediate />
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.32 }}
            className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-300 sm:text-lg"
          >
            <Code2 size={19} className="shrink-0 text-sky-400" />
            <span>I build as a</span>
            <RoleRotator roles={siteConfig.roles} />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.42 }}
            className="mb-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
          >
            {siteConfig.bio}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.52 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <MagneticButton href="#projects" variant="primary">
              View Projects <ArrowRight size={17} />
            </MagneticButton>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.62 }}
            className="mt-6 flex flex-wrap items-center gap-3"
          >
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="hover-lift inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-navy-850/70 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-sky-400/60 hover:text-white"
            >
              <Github size={17} className="text-sky-400" />
              <span>github.com/{siteConfig.githubHandle}</span>
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover-lift inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-navy-850/70 px-4 py-2.5 text-sm font-medium text-slate-200 hover:border-sky-400/60 hover:text-white"
            >
              <Linkedin size={17} className="text-sky-400" />
              <span>LinkedIn Profile</span>
            </a>
            <a
              href={"mailto:" + siteConfig.email}
              className="hover-lift inline-flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/20 bg-navy-850/70 text-slate-300 hover:border-sky-400/60 hover:text-sky-300"
              aria-label="Email"
            >
              <Mail size={17} />
            </a>
          </motion.div>
        </div>

        <div className="flex flex-col items-center lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[300px] sm:max-w-[330px] lg:max-w-[355px]"
          >
            <div className="rounded-[1.75rem] bg-gradient-to-br from-sky-400/60 via-blue-500/35 to-indigo-500/60 p-[2px] shadow-[0_25px_60px_-20px_rgba(2,10,30,0.95)]">
              <div
                ref={photoRef}
                onPointerMove={onPhotoMove}
                onPointerLeave={onPhotoLeave}
                className="tilt-photo relative aspect-[4/5] max-h-[430px] w-full overflow-hidden rounded-[1.65rem] bg-navy-900"
              >
                <Image
                  src={siteConfig.photo}
                  alt={siteConfig.name}
                  fill
                  sizes="(max-width: 768px) 85vw, 355px"
                  className="object-cover object-[50%_18%]"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-2xl border border-sky-400/20 bg-navy-950/90 px-4 py-2.5">
                  <div>
                    <p className="text-sm font-bold text-white">{siteConfig.fullName}</p>
                    <p className="text-[11px] text-slate-300">{siteConfig.location}</p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-300">
                    Available
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-full border border-sky-400/25 bg-navy-900/80 px-3 py-1.5 text-[11px] font-semibold text-sky-300">
                Focus: AI / Backend
              </span>
              <span className="rounded-full border border-indigo-400/25 bg-navy-900/80 px-3 py-1.5 text-[11px] font-semibold text-indigo-300">
                Stack: Python · Django
              </span>
              <span className="rounded-full border border-blue-400/25 bg-navy-900/80 px-3 py-1.5 text-[11px] font-semibold text-blue-300">
                Full Stack · React
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
