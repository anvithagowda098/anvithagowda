"use client";

import { useEffect, useState } from "react";

export function ProgressBar() {
  const [w, setW] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const pct = (h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100;
      setW(pct);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div
      className="fixed left-0 top-0 z-[9998] h-px bg-[var(--amber)]"
      style={{ width: `${w}%`, boxShadow: "0 0 6px var(--amber)" }}
    />
  );
}
