"use client";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X, Sparkles } from "lucide-react";
import { siteConfig } from "@/lib/data";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Projects" },
  { href: "#references", label: "References" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#about");

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      setScrolled((prev) => {
        const next = y > 30;
        return prev === next ? prev : next;
      });
      const sections = links.map((l) => l.href.slice(1));
      let current = sections[0];
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 170) current = id;
      }
      const nextActive = "#" + current;
      setActive((prev) => (prev === nextActive ? prev : nextActive));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={
        "fixed inset-x-0 top-0 z-50 transition-all duration-300 " +
        (scrolled
          ? "border-b border-sky-400/15 bg-navy-950/90 shadow-[0_8px_30px_rgba(2,8,23,0.6)] backdrop-blur-md"
          : "border-b border-transparent bg-navy-950/50 backdrop-blur-md")
      }
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link href="/" className="group flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/30 bg-gradient-to-br from-sky-500/20 to-indigo-600/20 text-lg font-extrabold text-sky-300 transition group-hover:border-sky-400/60">
            A
          </div>
          <div className="leading-tight">
            <span className="block text-xl font-extrabold tracking-tight text-white">
              {siteConfig.name}
              <span className="text-sky-400">.</span>
            </span>
            <span className="block text-[11px] font-medium uppercase tracking-[0.2em] text-slate-400">
              AI / ML &amp; Backend
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-sky-400/15 bg-navy-900/80 p-1.5 lg:flex">
          {links.map((l) => {
            const isActive = active === l.href;
            return (
              <a
                key={l.href}
                href={l.href}
                className={
                  "relative rounded-full px-4 py-2 text-sm font-medium transition-colors " +
                  (isActive ? "text-white" : "text-slate-300 hover:text-sky-300")
                }
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/25 to-indigo-500/25 ring-1 ring-sky-400/40"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{l.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            href="/projects"
            className="rounded-full border border-sky-400/20 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-sky-400/50 hover:text-white"
          >
            All Projects
          </Link>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:brightness-110"
          >
            <Sparkles size={15} /> Let&apos;s Talk
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-400/20 bg-navy-900/80 text-slate-200 lg:hidden"
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-sky-400/15 bg-navy-950/95 lg:hidden"
          >
            <div className="space-y-1 px-6 py-5">
              {links.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="block rounded-xl px-4 py-3 text-base font-medium text-slate-200 hover:bg-sky-500/10 hover:text-sky-300"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="pt-3">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-sky-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white"
                >
                  <Sparkles size={16} /> Let&apos;s Talk
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
