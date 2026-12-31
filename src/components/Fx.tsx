"use client";

import { useEffect } from "react";

/** Particle network, scroll progress, 3D card tilt and magnetic buttons. */
export default function Fx() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const cleanups: (() => void)[] = [];
    const listen = (t: EventTarget, type: string, fn: (e: any) => void) => {
      t.addEventListener(type, fn, { passive: true });
      cleanups.push(() => t.removeEventListener(type, fn));
    };

    const bar = document.createElement("div");
    bar.className = "fx-progress";
    document.body.appendChild(bar);
    cleanups.push(() => bar.remove());
    const progress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      bar.style.scale = `${max > 0 ? scrollY / max : 0} 1`;
    };
    listen(window, "scroll", progress);
    progress();

    const host = document.querySelector<HTMLElement>(".hero-bg");
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (host && ctx) {
      canvas.className = "fx-net";
      host.appendChild(canvas);
      let w = 0, h = 0, frame = 0, mx = -999, my = -999;
      let dots: { x: number; y: number; vx: number; vy: number }[] = [];
      const resize = () => {
        const ratio = Math.min(devicePixelRatio, 2);
        w = host.clientWidth;
        h = host.clientHeight;
        canvas.width = w * ratio;
        canvas.height = h * ratio;
        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
        dots = Array.from({ length: Math.min(90, Math.floor(w / 16)) }, () => ({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35,
        }));
      };
      const line = (ax: number, ay: number, bx: number, by: number, reach: number) => {
        const d = Math.hypot(ax - bx, ay - by);
        if (d > reach) return;
        ctx.strokeStyle = `rgba(198,242,78,${0.22 * (1 - d / reach)})`;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(bx, by);
        ctx.stroke();
      };
      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        ctx.fillStyle = "rgba(198,242,78,0.6)";
        dots.forEach((p, i) => {
          p.x = (p.x + p.vx + w) % w;
          p.y = (p.y + p.vy + h) % h;
          ctx.fillRect(p.x, p.y, 2, 2);
          for (let j = i + 1; j < dots.length; j++) line(p.x, p.y, dots[j].x, dots[j].y, 110);
          line(p.x, p.y, mx, my, 170);
        });
        frame = requestAnimationFrame(draw);
      };
      resize();
      listen(window, "resize", resize);
      listen(window, "pointermove", (e: PointerEvent) => {
        const box = canvas.getBoundingClientRect();
        mx = e.clientX - box.left;
        my = e.clientY - box.top;
      });
      // Draw only while the hero is on screen.
      const seen = new IntersectionObserver(([entry]) => {
        cancelAnimationFrame(frame);
        if (entry.isIntersecting) draw();
      });
      seen.observe(host);
      cleanups.push(() => { seen.disconnect(); cancelAnimationFrame(frame); canvas.remove(); });
    }

    if (window.matchMedia("(hover: hover)").matches) {
      document.querySelectorAll<HTMLElement>(".spot, .btn").forEach((el) => {
        const isButton = el.classList.contains("btn");
        listen(el, "pointermove", (e: PointerEvent) => {
          const box = el.getBoundingClientRect();
          const x = (e.clientX - box.left) / box.width - 0.5;
          const y = (e.clientY - box.top) / box.height - 0.5;
          el.style.transform = isButton
            ? `translate(${x * 8}px, ${y * 8}px)`
            : `perspective(700px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg)`;
        });
        listen(el, "pointerleave", () => { el.style.transform = ""; });
      });
    }
    return () => cleanups.forEach((fn) => fn());
  }, []);

  return null;
}
