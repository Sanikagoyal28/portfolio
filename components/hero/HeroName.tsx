"use client";

import { useRef, type MouseEvent } from "react";

/**
 * The big two-line name. Letters rise in on load; as the cursor moves over
 * them, the nearest letters grow heavier (Inter is a variable font, so the
 * weight change is smooth).
 */
export default function HeroName({ first, last }: { first: string; last: string }) {
  const frame = useRef(0);

  const onMove = (e: MouseEvent<HTMLHeadingElement>) => {
    const host = e.currentTarget;
    const x = e.clientX;
    const y = e.clientY;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => {
      const reach = host.getBoundingClientRect().height * 0.55;
      host.querySelectorAll<HTMLElement>(".ltr").forEach((el) => {
        const r = el.getBoundingClientRect();
        const d = Math.hypot(x - (r.left + r.width / 2), y - (r.top + r.height / 2));
        const t = Math.max(0, 1 - d / reach);
        el.style.fontWeight = String(Math.round(300 + t * t * 600));
      });
    });
  };

  const onLeave = (e: MouseEvent<HTMLHeadingElement>) => {
    cancelAnimationFrame(frame.current);
    e.currentTarget.querySelectorAll<HTMLElement>(".ltr").forEach((el) => {
      el.style.fontWeight = "";
    });
  };

  let i = 0;
  const letters = (word: string) =>
    word.split("").map((ch) => {
      const delay = 0.15 + 0.05 * i++;
      return (
        <span key={`${word}-${i}`} className="ltr" style={{ animationDelay: `${delay}s` }}>
          {ch}
        </span>
      );
    });

  const firstLetters = letters(first);
  const lastLetters = letters(last);
  const dotDelay = 0.15 + 0.05 * i;

  return (
    <h1
      aria-label={`${first} ${last}`}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="flex cursor-default flex-col text-[clamp(76px,15.5vw,232px)] leading-[0.88] font-light tracking-[-0.045em] select-none"
    >
      <span aria-hidden="true" className="block whitespace-nowrap">
        {firstLetters}
      </span>
      <span aria-hidden="true" className="block whitespace-nowrap">
        {lastLetters}
        <span className="ltr text-accent" style={{ animationDelay: `${dotDelay}s` }}>
          .
        </span>
      </span>
    </h1>
  );
}
