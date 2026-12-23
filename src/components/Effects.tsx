"use client";

import { useEffect } from "react";

/** Page-wide motion: scroll reveals, number count-up and the cursor spotlight on cards. */
export default function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const frames = new Set<number>();

    function countUp(el: HTMLElement) {
      const target = Number(el.dataset.count);
      if (reduce || !Number.isFinite(target)) return;
      const start = performance.now();
      const step = (now: number) => {
        const t = Math.min((now - start) / 1200, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - t, 3))));
        if (t < 1) frames.add(requestAnimationFrame(step));
      };
      frames.add(requestAnimationFrame(step));
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          el.setAttribute("data-seen", "");
          if (el.dataset.count) countUp(el);
          observer.unobserve(el);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal], [data-count]").forEach((el) => observer.observe(el));

    function spotlight(e: PointerEvent) {
      const card = (e.target as Element).closest<HTMLElement>(".spot");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--x", `${e.clientX - box.left}px`);
      card.style.setProperty("--y", `${e.clientY - box.top}px`);
    }
    document.addEventListener("pointermove", spotlight, { passive: true });

    return () => {
      observer.disconnect();
      frames.forEach(cancelAnimationFrame);
      document.removeEventListener("pointermove", spotlight);
    };
  }, []);

  return null;
}
