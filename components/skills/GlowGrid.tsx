"use client";

import type { MouseEvent, ReactNode } from "react";

/** Grid that lights the hovered `.glow-card` softly where the cursor is. */
export default function GlowGrid({ children }: { children: ReactNode }) {
  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = (e.target as Element).closest<HTMLElement>(".glow-card");
    if (!card) return;
    const r = card.getBoundingClientRect();
    card.style.setProperty("--cx", `${e.clientX - r.left}px`);
    card.style.setProperty("--cy", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onMouseMove={onMove}
      className="reveal grid grid-cols-[repeat(auto-fit,minmax(min(400px,100%),1fr))] gap-5"
    >
      {children}
    </div>
  );
}
