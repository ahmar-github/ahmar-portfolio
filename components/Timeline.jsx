"use client";
import { motion } from "framer-motion";

export default function Timeline({ items }) {
  return (
    <div className="relative">
      <div className="absolute left-4 top-0 h-full w-[2px] bg-gradient-to-b from-sky-400 via-indigo-500 to-transparent md:left-1/2 md:-translate-x-1/2" />
      <div className="space-y-12">
        {items.map((item, i) => (
          <motion.div
            key={item.company + i}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            className={`relative flex ${i % 2 === 0 ? "md:justify-start" : "md:justify-end"}`}
          >
            <div className="ml-12 w-full max-w-xl md:ml-0 md:w-[calc(50%-2rem)]">
              <div className="glass-card rounded-2xl p-6">
                <p className="mb-1 text-sm font-medium text-sky-400">{item.period}</p>
                <h3 className="text-lg font-bold text-white">{item.role}</h3>
                <p className="text-slate-400">
                  {item.company} · {item.location}
                </p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {item.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="absolute left-4 top-8 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-sky-400 bg-navy-950 shadow-[0_0_12px_rgba(56,189,248,0.8)] md:left-1/2" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}
