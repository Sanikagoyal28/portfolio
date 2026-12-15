"use client";

import { useEffect, useRef } from "react";

/**
 * The accent line that fills down the experience timeline as you scroll,
 * lighting each entry's dot once the line reaches it. Place it inside the
 * `.xp` container.
 */
export default function TimelineFill() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fill = ref.current;
    const xp = fill?.parentElement;
    if (!fill || !xp) return;

    const update = () => {
      const r = xp.getBoundingClientRect();
      const y = Math.max(0, Math.min(r.height - 80, window.innerHeight * 0.55 - r.top - 40));
      fill.style.height = `${y}px`;
      xp.querySelectorAll<HTMLElement>(".xp-dot").forEach((dot) => {
        const item = dot.parentElement;
        if (item) dot.classList.toggle("lit", item.offsetTop + 4 <= y + 1);
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return <div ref={ref} className="xp-fill" aria-hidden="true" />;
}
