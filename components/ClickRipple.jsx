"use client";
import { useEffect, useRef, useState } from "react";

export default function ClickRipple() {
  const [ripples, setRipples] = useState([]);
  const idRef = useRef(0);

  useEffect(() => {
    const onPointerDown = (e) => {
      const id = ++idRef.current;
      const x = e.clientX;
      const y = e.clientY;
      setRipples((prev) => [...prev.slice(-8), { id, x, y }]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 900);
    };
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <>
      {ripples.map((r) => (
        <span key={r.id}>
          <span className="click-ripple" style={{ left: r.x, top: r.y }} />
          <span className="click-ripple-inner" style={{ left: r.x, top: r.y }} />
        </span>
      ))}
    </>
  );
}
