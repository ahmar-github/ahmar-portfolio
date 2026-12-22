"use client";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";

function Counter({ to, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const mv = useMotionValue(0);
  const spring = useSpring(mv, { stiffness: 60, damping: 20 });

  useEffect(() => {
    if (inView) mv.set(to);
  }, [inView, to, mv]);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      if (ref.current) ref.current.textContent = Math.round(v) + suffix;
    });
    return unsub;
  }, [spring, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function StatsGrid({ stats }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.07 }}
          className="glass-card rounded-2xl p-5 text-center"
        >
          <p className="text-3xl font-extrabold text-sky-400">
            {typeof s.value === "number" ? (
              <Counter to={s.value} suffix={s.suffix || ""} />
            ) : (
              <>
                {s.value}
                <span className="text-lg text-slate-400">{s.suffix}</span>
              </>
            )}
          </p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-widest text-slate-400">
            {s.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}
