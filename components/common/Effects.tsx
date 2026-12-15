"use client";

import { useEffect, useRef } from "react";

/**
 * Page-wide effects, mounted once in the root layout:
 * - background grid with a soft spotlight that follows the cursor
 * - cursor dot + trailing ring, and "magnetic" pull on `.mag` elements
 * - scroll reveal for `.reveal` elements, with count-up for `.count` numbers
 * - thin scroll-progress bar at the top
 *
 * Touch devices and reduced-motion users get the static page: no cursor,
 * no reveal, no magnet.
 */
export default function Effects() {
  const progressRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const tintRef = useRef<HTMLDivElement>(null);
  const hiRef = useRef<HTMLDivElement>(null);

  // Scroll reveal + count-up
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) return;

    const root = document.documentElement;
    root.classList.add("reveal-ready");

    const countUp = (el: HTMLElement) => {
      const to = parseFloat(el.dataset.to ?? "");
      const dec = parseInt(el.dataset.dec ?? "0", 10);
      if (Number.isNaN(to)) return;
      const start = performance.now();
      const dur = 1400;
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - t, 3);
        el.textContent = (to * eased).toFixed(dec);
        if (t < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };

    const show = (el: Element) => {
      if (el.classList.contains("in")) return;
      el.classList.add("in");
      el.querySelectorAll<HTMLElement>(".count").forEach(countUp);
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    const els = document.querySelectorAll(".reveal");
    els.forEach((el) => io.observe(el));
    // Safety net: never leave content hidden.
    const fallback = window.setTimeout(() => els.forEach(show), 4000);

    return () => {
      io.disconnect();
      window.clearTimeout(fallback);
    };
  }, []);

  // Scroll progress bar
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Cursor dot/ring, magnetic elements, grid spotlight
  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dot = dotRef.current;
    const ring = ringRef.current;
    const fields = [tintRef.current, hiRef.current].filter(Boolean) as HTMLDivElement[];
    if (!fine || reduce || !dot || !ring) return;

    let mx = -200;
    let my = -200;
    let rx = mx;
    let ry = my;
    let gx = mx;
    let gy = my;
    let shown = false;
    let frame = 0;
    const pulled = new Set<HTMLElement>();

    const setVisible = (v: boolean) => {
      dot.style.opacity = v ? "1" : "0";
      ring.style.opacity = v ? "1" : "0";
    };

    const magnet = () => {
      document.querySelectorAll<HTMLElement>(".mag").forEach((el) => {
        const r = el.getBoundingClientRect();
        const dx = mx - (r.left + r.width / 2);
        const dy = my - (r.top + r.height / 2);
        // Pull only within a small margin around the element itself, and cap the
        // movement, so wide elements (like the email) don't drift far.
        const near = Math.abs(dx) < r.width / 2 + 24 && Math.abs(dy) < r.height / 2 + 24;
        if (near) {
          const tx = Math.max(-8, Math.min(8, dx * 0.2));
          const ty = Math.max(-6, Math.min(6, dy * 0.3));
          el.style.transform = `translate(${tx.toFixed(1)}px, ${ty.toFixed(1)}px)`;
          pulled.add(el);
        } else if (pulled.has(el)) {
          el.style.transform = "";
          pulled.delete(el);
        }
      });
    };

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!shown) {
        shown = true;
        rx = gx = mx;
        ry = gy = my;
        setVisible(true);
      }
      const target = e.target as Element | null;
      ring.classList.toggle("big", !!target?.closest?.("a, button, input, label"));
      magnet();
    };
    const onDown = () => ring.classList.add("down");
    const onUp = () => ring.classList.remove("down");
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget) return;
      shown = false;
      setVisible(false);
      pulled.forEach((el) => (el.style.transform = ""));
      pulled.clear();
    };

    const tick = () => {
      rx += (mx - rx) * 0.2;
      ry += (my - ry) * 0.2;
      gx += (mx - gx) * 0.12;
      gy += (my - gy) * 0.12;
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
      ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)`;
      fields.forEach((f) => {
        f.style.setProperty("--mx", `${gx.toFixed(1)}px`);
        f.style.setProperty("--my", `${gy.toFixed(1)}px`);
      });
      frame = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mousedown", onDown);
    window.addEventListener("mouseup", onUp);
    document.addEventListener("mouseout", onOut);
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousedown", onDown);
      window.removeEventListener("mouseup", onUp);
      document.removeEventListener("mouseout", onOut);
    };
  }, []);

  return (
    <>
      <div className="field field-grid" aria-hidden="true" />
      <div ref={tintRef} className="field field-tint" aria-hidden="true" />
      <div ref={hiRef} className="field field-hi" aria-hidden="true" />
      <div
        ref={progressRef}
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-40 h-0.5 origin-left scale-x-0 bg-accent"
      />
      <div ref={ringRef} className="cur cur-ring" aria-hidden="true" />
      <div ref={dotRef} className="cur cur-dot" aria-hidden="true" />
    </>
  );
}
