"use client";

import Image from "next/image";
import { useState } from "react";
import { environments } from "@/data/site";

export default function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div className="border-t border-edge bg-panel/40 py-5">
      {/* Decorative: the full list is in the Environments section. */}
      <div className="marquee overflow-hidden" data-paused={paused} aria-hidden="true">
        <div className="marquee-track flex w-max">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex shrink-0 gap-10 pr-10">
              {environments.map((e) => (
                <li key={e.id} className="flex items-center gap-2.5 whitespace-nowrap text-dim">
                  <Image src={`/env/kernelx-env-${e.id}.svg`} alt="" width={26} height={26} />
                  <span className="font-mono text-sm">{e.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-2 flex max-w-page justify-end px-6 motion-reduce:hidden">
        <button type="button" onClick={() => setPaused((p) => !p)} className="font-mono text-xs text-dim hover:text-fg">
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
