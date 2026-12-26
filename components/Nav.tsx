"use client";

import { useEffect, useState } from "react";

export function Nav() {
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const on = () => setStuck(window.scrollY > 60);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <nav
      className={`fixed left-0 right-0 top-0 z-50 flex items-center justify-between border-b transition-all duration-300 ${
        stuck
          ? "border-[var(--border)] bg-[rgba(14,11,8,0.85)] px-7 py-5 backdrop-blur-xl md:px-14"
          : "border-transparent px-7 py-7 md:px-14"
      }`}
    >
      <a href="/" className="font-serif text-xl tracking-wide text-[var(--cream)] no-underline">
        Anvitha<span className="text-[var(--amber)]">.</span>
      </a>
      <div className="hidden items-center gap-10 md:flex">
        {(
          [
            ["Blog", "/"],
            ["Work", "#work"],
            ["About", "#about"],
            ["Contact", "#contact"],
          ] as [string, string][]
        ).map(([l, h]) => (
          <a
            key={l}
            href={h}
            className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--text-dim)] no-underline transition-colors hover:text-[var(--amber)]"
          >
            {l}
          </a>
        ))}
      </div>
      <a
        href="mailto:anvitha.gowda098@gmail.com"
        className="text-[11px] font-medium uppercase tracking-[0.18em] text-[var(--amber)] no-underline transition-opacity hover:opacity-70"
      >
        Say hi ↗
      </a>
    </nav>
  );
}
