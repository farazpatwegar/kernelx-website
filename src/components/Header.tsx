import Image from "next/image";
import { site } from "@/data/site";

const links = [
  { href: "#developers", label: "For developers" },
  { href: "#environments", label: "Environments" },
  { href: "#build", label: "Build" },
  { href: "#docs", label: "Docs" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-edge bg-page/90 backdrop-blur">
      <div className="mx-auto flex max-w-page items-center justify-between gap-4 px-6 py-3">
        <a href="#top" className="flex items-center gap-3 no-underline" aria-label="KernelX OS home">
          <Image src="/brand/kernelx-mark.svg" alt="" width={32} height={32} />
          <span className="font-mono text-lg font-bold tracking-tight">
            kernel<span className="text-volt">x</span>
          </span>
        </a>
        <nav aria-label="Primary" className="flex items-center gap-6 text-[0.95rem]">
          <ul className="hidden items-center gap-6 md:flex">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-dim no-underline hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href={site.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line !py-2">
            GitHub
          </a>
        </nav>
      </div>
    </header>
  );
}
