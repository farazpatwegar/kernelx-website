"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { screens } from "@/data/site";

export default function Screens() {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKey(e: React.KeyboardEvent, i: number) {
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % screens.length;
    else if (e.key === "ArrowLeft") next = (i - 1 + screens.length) % screens.length;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  }

  const current = screens[active];

  return (
    <div>
      <div role="tablist" aria-label="Screenshots" className="mb-4 flex flex-wrap gap-2">
        {screens.map((s, i) => (
          <button
            key={s.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${s.id}`}
            aria-selected={active === i}
            aria-controls={`panel-${s.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => onKey(e, i)}
            className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors ${
              active === i
                ? "border-volt bg-volt text-page"
                : "border-edge bg-panel text-dim hover:border-volt hover:text-fg"
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`panel-${current.id}`}
        aria-labelledby={`tab-${current.id}`}
        className="glow-card tilt overflow-hidden rounded-xl border border-edge bg-panel"
      >
        <div aria-hidden="true" className="flex items-center gap-2 border-b border-edge px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-edge" />
          <span className="h-2.5 w-2.5 rounded-full bg-edge" />
          <span className="h-2.5 w-2.5 rounded-full bg-volt" />
          <span className="ml-2 font-mono text-xs text-dim">{current.label}</span>
        </div>
        <Image
          key={current.id}
          src={current.src}
          alt={current.alt}
          width={1600}
          height={900}
          priority
          className="screen-in h-auto w-full"
        />
      </div>
      <p className="mt-4 max-w-[44rem] text-[0.95rem] text-dim">{current.caption}</p>
      <p className="mt-2 max-w-[44rem] text-sm text-dim/80">
        Previews are rendered from the repository&apos;s configuration in a virtual display. The
        final image may look slightly different.
      </p>
    </div>
  );
}
