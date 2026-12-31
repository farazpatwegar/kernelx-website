"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { site } from "@/data/site";

const links = [
  { href: "/features/", label: "Features" },
  { href: "/download/", label: "Download" },
  { href: "/faq/", label: "FAQ" },
  { href: "/#developers", label: "For developers" },
  { href: "/#environments", label: "Environments" },
  { href: "/#docs", label: "Docs" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);
  const [active, setActive] = useState("");

  useEffect(() => {
    function onScroll() {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
      let current = window.location.pathname;
      for (const l of links) {
        if (!l.href.startsWith("/#")) continue;
        const el = document.querySelector(l.href.slice(1));
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.35) current = l.href;
      }
      setActive(current);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <>
    <header className="sticky top-0 z-40 border-b border-edge bg-page/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-3">
        <a href="/" className="group flex items-center gap-3 no-underline" aria-label="KernelX OS home">
          <Image
            src="/brand/kernelx-mark.svg"
            alt=""
            width={32}
            height={32}
            className="transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
          />
          <span className="font-mono text-lg font-bold tracking-tight">
            kernel<span className="text-volt">x</span>
          </span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-3 text-[0.95rem] md:gap-6">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="nav-link" aria-current={active === l.href ? "true" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={site.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line !py-2">
            GitHub
          </a>
          <button
            type="button"
            className="btn btn-line !px-3 !py-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </div>
      {open && (
        <ul id="mobile-menu" className="rise border-t border-edge px-6 py-2 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-dim no-underline hover:text-volt">
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-0.5 origin-left bg-volt"
        style={{ transform: `scaleX(${progress})` }}
      />
    </header>
      <a
        href="/"
        aria-label="Back to top"
        className={`btn btn-line fixed right-5 bottom-5 z-40 !h-11 !w-11 !p-0 transition-opacity ${
          progress > 0.12 ? "opacity-100" : "invisible opacity-0"
        }`}
      >
        ↑
      </a>
    </>
  );
}
