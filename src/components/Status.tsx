import Section from "./Section";
import { site } from "@/data/site";

const done = [
  "Live Build configuration for ARM64 and UEFI",
  "Pre-build validator, including ARM64 package checks and APT simulation",
  "Developer Manager acceptance tests (all 16 profile checks pass)",
  "KernelX branding for desktop, login, boot menu and Plymouth",
];

const pending = [
  "A fresh ISO build and checksum check",
  "Boot tests on ARM64 hardware and UTM",
  "Graphical installer to disk, and first boot of the installed system",
  "Persistence and runtime performance",
];

export default function Status() {
  return (
    <Section
      id="status"
      title="Where this release stands"
      intro={`KernelX OS ${site.version} is a release candidate, not a verified stable release. Static validation is not proof that the image boots or installs.`}
    >
      <div className="grid gap-px overflow-hidden rounded-xl border border-edge bg-edge md:grid-cols-2">
        <div data-reveal className="spot bg-panel p-7">
          <h3 className="text-lg font-semibold">In place</h3>
          <ul className="mt-4 space-y-3 text-dim">
            {done.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-volt" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="spot bg-panel p-7">
          <h3 className="text-lg font-semibold">Still to verify</h3>
          <ul className="mt-4 space-y-3 text-dim">
            {pending.map((d) => (
              <li key={d} className="flex gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full border border-dim" aria-hidden="true" />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-6 max-w-[40rem] rounded-lg border border-volt/40 bg-panel p-4 text-[0.95rem]">
        Do not install a release candidate on a disk that holds data you care about. Use a disposable
        virtual machine or a backed-up test device.
      </p>
    </Section>
  );
}
