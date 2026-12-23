import Screens from "./Screens";
import Terminal from "./Terminal";
import { environments, shortcuts, site, templates } from "@/data/site";

const stats = [
  { value: environments.length, label: "Opt-in environments" },
  { value: templates.length, label: "Project templates" },
  { value: shortcuts.length, label: "Keyboard shortcuts" },
  { value: 13, label: "Debian release, Trixie" },
];

export default function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="hero-bg absolute inset-0 -z-10">
        <div className="hero-grid" />
        <div className="orb orb-a" />
        <div className="orb orb-b" />
      </div>
      <div className="mx-auto max-w-page px-6 pb-20 pt-14 md:pb-28 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
          <div className="min-w-0">
            <p className="rise inline-flex items-center gap-2 rounded-full border border-edge bg-panel px-3.5 py-1.5 text-sm text-dim">
              <span className="pulse-dot h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
              Release candidate {site.version}. Build it from source.
            </p>
            <h1 className="rise mt-7 text-4xl font-semibold leading-[1.08] tracking-tight [animation-delay:.1s] [text-wrap:balance] sm:text-5xl md:text-6xl">
              A small Debian desktop that <span className="shine">stays out of a developer&apos;s way.</span>
            </h1>
            <p className="rise mt-6 max-w-[38rem] text-lg text-dim [animation-delay:.2s]">
              KernelX OS is a lightweight Debian 13 desktop for ARM64 UEFI computers and Apple Silicon
              virtual machines. You get a fast Xfce desktop, a command palette and a system hub. Compilers
              and SDKs stay off the image until you ask for them.
            </p>
            <div className="rise mt-9 flex flex-wrap gap-3 [animation-delay:.3s]">
              <a href="#build" className="btn btn-volt">
                Build KernelX OS
              </a>
              <a href={site.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line">
                View source on GitHub
              </a>
            </div>
          </div>
          <div className="rise min-w-0 [animation-delay:.4s]">
            <Terminal />
          </div>
        </div>
        <dl className="rise mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-edge bg-edge [animation-delay:.5s] md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="spot flex flex-col-reverse bg-panel p-5">
              <dt className="text-sm text-dim">{s.label}</dt>
              <dd className="font-mono text-3xl font-bold text-volt" data-count={s.value}>
                {s.value}
              </dd>
            </div>
          ))}
        </dl>
        <div className="mt-16" data-reveal>
          <Screens />
        </div>
      </div>
    </section>
  );
}
