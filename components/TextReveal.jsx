"use client";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

export default function TextReveal({ text, className = "", delay = 0, immediate = false }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.05 });
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (inView) setShow(true);
  }, [inView]);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), immediate ? 40 : 700);
    return () => clearTimeout(t);
  }, [immediate]);

  const words = text.split(" ");
  return (
    <span ref={ref} className="inline">
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom pb-[0.12em]">
          <span
            className={"inline-block will-change-transform " + className}
            style={{
              transform: show ? "translateY(0)" : "translateY(110%)",
              opacity: show ? 1 : 0,
              transition:
                "transform 0.55s cubic-bezier(0.22,1,0.36,1) " +
                (delay + i * 0.05) +
                "s, opacity 0.45s ease " +
                (delay + i * 0.05) +
                "s",
            }}
          >
            {word}&nbsp;
          </span>
        </span>
      ))}
    </span>
  );
}
