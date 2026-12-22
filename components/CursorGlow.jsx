"use client";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

export default function CursorGlow() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 180, damping: 22, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: 180, damping: 22, mass: 0.4 });
  const dotX = useSpring(x, { stiffness: 700, damping: 35, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 700, damping: 35, mass: 0.2 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
    };
  }, [x, y, visible]);

  return (
    <div className="cursor-follower" aria-hidden="true" style={{ opacity: visible ? 1 : 0 }}>
      <motion.div className="cursor-follower-ring" style={{ x: ringX, y: ringY }} />
      <motion.div className="cursor-follower-dot" style={{ x: dotX, y: dotY }} />
    </div>
  );
}
