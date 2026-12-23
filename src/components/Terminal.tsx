"use client";

import { useEffect, useState } from "react";

const script = [
  { cmd: "kx new python my-app", note: "Scaffold a project from a template" },
  { cmd: "kernelx-dev install node", note: "Shows the APT changes and waits for you" },
  { cmd: "sudo ./build.sh --fresh", note: "Build and verify the image" },
];

const total = script.reduce((n, s) => n + s.cmd.length, 0);

export default function Terminal() {
  // Starts complete so the text is there without JavaScript or with reduced motion.
  const [typed, setTyped] = useState(total);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTyped(0);
    setPlaying(true);
  }, []);

  useEffect(() => {
    if (!playing) return;
    let used = 0;
    const lineEnd = script.some((s) => (used += s.cmd.length) === typed);
    const delay = typed >= total ? 4000 : lineEnd ? 900 : 55;
    const timer = setTimeout(() => setTyped(typed >= total ? 0 : typed + 1), delay);
    return () => clearTimeout(timer);
  }, [typed, playing]);

  let before = 0;

  return (
    <div className="glow-card overflow-hidden rounded-xl border border-edge bg-panel/80 backdrop-blur">
      <div className="flex items-center gap-2 border-b border-edge px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-edge" />
        <span className="h-3 w-3 rounded-full bg-edge" />
        <span className="h-3 w-3 rounded-full bg-volt" />
        <span className="ml-2 font-mono text-xs text-dim">kernelx terminal</span>
        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          className="ml-auto font-mono text-xs text-dim hover:text-fg"
        >
          {playing ? "Pause" : "Play"}
        </button>
      </div>
      <p className="sr-only">
        Example commands: {script.map((s) => `${s.cmd} (${s.note})`).join("; ")}
      </p>
      <div aria-hidden="true" className="space-y-4 p-5 font-mono text-[0.85rem] leading-6">
        {script.map((s, i) => {
          const start = before;
          before += s.cmd.length;
          const count = Math.max(0, Math.min(s.cmd.length, typed - start));
          const current = typed >= start && (typed < before || i === script.length - 1);
          return (
            <div key={s.cmd} className={typed >= start ? "" : "invisible"}>
              <p className={`text-dim transition-opacity ${count === s.cmd.length ? "" : "opacity-40"}`}>
                # {s.note}
              </p>
              <p className="break-words">
                <span className="text-volt">$ </span>
                {s.cmd.slice(0, count)}
                {current && <span className="caret" />}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
