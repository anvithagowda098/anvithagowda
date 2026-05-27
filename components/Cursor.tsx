"use client";

import { useEffect, useState } from "react";

export function Cursor() {
  const [mounted, setMounted] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hover, setHover] = useState(false);

  useEffect(() => {
    setMounted(true);
    const move = (e: MouseEvent) => setPos({ x: e.clientX, y: e.clientY });
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      setHover(!!t.closest("a,button,[data-cursor]"));
    };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, []);

  if (!mounted) return null;
  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] hidden md:block">
      <div
        className="absolute h-1.5 w-1.5 rounded-full bg-[var(--amber)] transition-transform"
        style={{
          transform: `translate(${pos.x - 3}px, ${pos.y - 3}px) scale(${hover ? 0 : 1})`,
        }}
      />
      <div
        className="absolute rounded-full border border-[rgba(212,137,58,0.4)] transition-all duration-300"
        style={{
          width: hover ? 56 : 36,
          height: hover ? 56 : 36,
          transform: `translate(${pos.x - (hover ? 28 : 18)}px, ${pos.y - (hover ? 28 : 18)}px)`,
          borderColor: hover ? "var(--amber)" : "rgba(212,137,58,0.4)",
          opacity: hover ? 0.7 : 1,
        }}
      />
    </div>
  );
}
