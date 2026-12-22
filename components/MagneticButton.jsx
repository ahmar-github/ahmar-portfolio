"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export default function MagneticButton({ href, children, variant = "primary", download, ...rest }) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16 });
  const sy = useSpring(y, { stiffness: 220, damping: 16 });

  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.22);
    y.set((e.clientY - r.top - r.height / 2) * 0.22);
  };
  const onLeave = () => { x.set(0); y.set(0); };

  const styles =
    variant === "primary"
      ? "bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-600/25 hover:shadow-sky-500/35"
      : "border border-sky-400/25 bg-navy-850/70 text-slate-200 hover:border-sky-400/60 hover:bg-navy-800/80";

  const isExternal =
    href?.startsWith("http") || href?.startsWith("mailto:") || href?.startsWith("tel:");
  const Comp = isExternal ? "a" : Link;
  const extraProps = isExternal ? { target: "_blank", rel: "noreferrer" } : {};
  const dlProps = download ? { download: true } : {};

  return (
    <motion.div
      ref={ref}
      style={{ x: sx, y: sy }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      whileTap={{ scale: 0.97 }}
    >
      <Comp
        href={href}
        {...extraProps}
        {...dlProps}
        className={"hover-lift group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 " + styles}
        {...rest}
      >
        {children}
      </Comp>
    </motion.div>
  );
}
