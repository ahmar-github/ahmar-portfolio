const fs = require("fs");
const path = require("path");
const root = process.cwd();

function write(rel, content) {
  const full = path.join(root, rel);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content, "utf8");
  console.log("  ✓ " + rel);
}

// Responsive Hero (no huge empty space, 2-col from md onwards)
write("components/Hero.jsx", `"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, ArrowRight, Code2 } from "lucide-react";
import { siteConfig } from "@/lib/data";
import TextReveal from "./TextReveal";
import MagneticButton from "./MagneticButton";
import RoleRotator from "./RoleRotator";

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-20">
      <div className="absolute inset-0 -z-10 bg-navy-950">
        <div className="absolute inset-0 bg-blueprint opacity-60" />
        <div className="absolute -top-40 -left-32 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.18),transparent_70%)]" />
        <div className="absolute -bottom-40 right-0 h-[460px] w-[460px] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),transparent_70%)]" />
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-8 sm:px-6 md:grid-cols-12 md:gap-8 md:py-12 lg:px-8">
        <div className="md:col-span-7">
          <div className="mb-4 inline-flex max-w-full items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-3 py-1.5 text-[11px] font-medium text-sky-300 sm:px-4 sm:text-xs">
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="truncate">{siteConfig.availability}</span>
          </div>

          <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-sky-400 sm:text-xs sm:tracking-[0.28em]">
            {siteConfig.title}
          </p>

          <h1 className="mb-4 text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-5xl lg:text-6xl">
            <TextReveal text="Hi, I'm" immediate />
            <br />
            <TextReveal text={siteConfig.firstName + "."} className="text-gradient" delay={0.15} immediate />
          </h1>

          <div className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-base text-slate-300 sm:text-lg">
            <Code2 size={18} className="shrink-0 text-sky-400" />
            <span>I build as a</span>
            <RoleRotator roles={siteConfig.roles} />
          </div>

          <p className="mb-6 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base md:text-lg">
            {siteConfig.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <MagneticButton href="#projects" variant="primary">
              View Projects <ArrowRight size={17} />
            </MagneticButton>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a href={siteConfig.github} target="_blank" rel="noreferrer" className="hover-lift inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-navy-850/70 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-white sm:px-4 sm:py-2.5 sm:text-sm">
              <Github size={16} className="shrink-0 text-sky-400" />
              <span>github.com/{siteConfig.githubHandle}</span>
            </a>
            <a href={siteConfig.linkedin} target="_blank" rel="noreferrer" className="hover-lift inline-flex items-center gap-2 rounded-xl border border-sky-400/20 bg-navy-850/70 px-3 py-2 text-xs font-medium text-slate-200 hover:border-sky-400/60 hover:text-white sm:px-4 sm:py-2.5 sm:text-sm">
              <Linkedin size={16} className="shrink-0 text-sky-400" />
              <span>LinkedIn Profile</span>
            </a>
            <a href={"mailto:" + siteConfig.email} className="hover-lift inline-flex h-9 w-9 items-center justify-center rounded-xl border border-sky-400/20 bg-navy-850/70 text-slate-300 hover:border-sky-400/60 hover:text-sky-300 sm:h-10 sm:w-10" aria-label="Email">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="flex flex-col items-center md:col-span-5">
          <div className="relative w-full max-w-[240px] sm:max-w-[280px] md:max-w-[320px]">
            <div className="rounded-[1.6rem] bg-gradient-to-br from-sky-400/60 via-blue-500/35 to-indigo-500/60 p-[2px] shadow-[0_25px_60px_-20px_rgba(2,10,30,0.95)]">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[1.5rem] bg-navy-900">
                <Image src={siteConfig.photo} alt={siteConfig.name} fill sizes="(max-width: 768px) 240px, 320px" className="object-cover object-[50%_18%]" priority />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/10 to-transparent" />
                <div className="absolute inset-x-2.5 bottom-2.5 flex items-center justify-between rounded-xl border border-sky-400/20 bg-navy-950/90 px-3 py-2">
                  <div>
                    <p className="text-xs font-bold text-white sm:text-sm">{siteConfig.fullName}</p>
                    <p className="text-[10px] text-slate-300 sm:text-[11px]">{siteConfig.location}</p>
                  </div>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2 py-0.5 text-[9px] font-semibold text-emerald-300 sm:text-[10px]">Available</span>
                </div>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:mt-4 sm:gap-2">
              <span className="rounded-full border border-sky-400/25 bg-navy-900/80 px-2.5 py-1 text-[10px] font-semibold text-sky-300 sm:px-3 sm:py-1.5 sm:text-[11px]">Focus: AI / Backend</span>
              <span className="rounded-full border border-indigo-400/25 bg-navy-900/80 px-2.5 py-1 text-[10px] font-semibold text-indigo-300 sm:px-3 sm:py-1.5 sm:text-[11px]">Stack: Python · Django</span>
              <span className="rounded-full border border-blue-400/25 bg-navy-900/80 px-2.5 py-1 text-[10px] font-semibold text-blue-300 sm:px-3 sm:py-1.5 sm:text-[11px]">Full Stack · React</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
`);

// CursorGlow disabled on touch (no stuck circles on mobile)
write("components/CursorGlow.jsx", `"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 700, damping: 35, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 700, damping: 35, mass: 0.2 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!mq.matches) return;
    setEnabled(true);

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      x.set(e.clientX);
      y.set(e.clientY);
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onDown = (e) => {
      if (e.pointerType === "touch" || e.pointerType === "pen") setVisible(false);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
    };
  }, [x, y]);

  if (!enabled) return null;

  return (
    <div className="cursor-follower" aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div className="cursor-follower-ring" style={{ x: ringX, y: ringY }} />
      <motion.div className="cursor-follower-dot" style={{ x: dotX, y: dotY }} />
    </div>
  );
}
`);

// Safe debug endpoint (no missing imports)
write("app/api/debug-auth/route.js", `import { NextResponse } from "next/server";
import { ADMIN_EMAIL } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json({
    codeVersion: "hardcoded-admin-v5",
    adminEmail: ADMIN_EMAIL,
  });
}
`);

// Clear .next
const nextDir = path.join(root, ".next");
if (fs.existsSync(nextDir)) fs.rmSync(nextDir, { recursive: true, force: true });

console.log("Responsive + cursor fix applied.");
