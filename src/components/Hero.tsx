import Screens from "./Screens";
import { site } from "@/data/site";

export default function Hero() {
  return (
    <section id="top" className="mx-auto max-w-page px-6 pb-20 pt-14 md:pb-28 md:pt-20">
      <p className="inline-flex items-center gap-2 rounded-full border border-edge bg-panel px-3.5 py-1.5 text-sm text-dim">
        <span className="h-2 w-2 rounded-full bg-volt" aria-hidden="true" />
        Release candidate {site.version}. Build it from source.
      </p>
      <h1 className="mt-7 max-w-[46rem] text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl [text-wrap:balance]">
        {site.tagline}
      </h1>
      <p className="mt-6 max-w-[38rem] text-lg text-dim">
        KernelX OS is a lightweight Debian 13 desktop for ARM64 UEFI computers and Apple Silicon
        virtual machines. You get a fast Xfce desktop, a command palette and a system hub. Compilers
        and SDKs stay off the image until you ask for them.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <a href="#build" className="btn btn-volt">
          Build KernelX OS
        </a>
        <a href={site.repo} target="_blank" rel="noopener noreferrer" className="btn btn-line">
          View source on GitHub
        </a>
      </div>
      <div className="mt-16">
        <Screens />
      </div>
    </section>
  );
}
