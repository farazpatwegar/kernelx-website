"use client";

import { useState } from "react";

export default function CodeBlock({ lines, label }: { lines: string[]; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(lines.join("\n"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="relative rounded-lg border border-edge bg-page">
      <pre
        className="overflow-x-auto p-4 pr-24 font-mono text-[0.88rem] leading-7 text-fg"
        tabIndex={0}
        aria-label={label}
      >
        <code>
          {lines.map((l, i) => (
            <span key={i} className="block">
              {l.startsWith("#") ? (
                <span className="text-dim">{l}</span>
              ) : (
                <>
                  <span className="select-none text-volt">$ </span>
                  {l}
                </>
              )}
            </span>
          ))}
        </code>
      </pre>
      <button
        type="button"
        onClick={copy}
        className="absolute right-3 top-3 rounded border border-edge bg-panel px-2.5 py-1 font-mono text-xs text-dim transition-colors hover:border-volt hover:text-fg"
      >
        {copied ? "Copied" : "Copy"}
      </button>
      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Copied to clipboard" : ""}
      </span>
    </div>
  );
}
