import Section from "./Section";
import CodeBlock from "./CodeBlock";

const steps = [
  {
    title: "Get a build host",
    text: "Use Debian 13 Trixie on ARM64 (physical or virtual) with working Debian mirror access, at least 4 GiB of RAM and 20 GiB of free disk. macOS and x86_64 are not supported build hosts.",
    lines: [] as string[],
  },
  {
    title: "Clone and build",
    text: "build.sh installs missing dependencies, validates the configuration, builds the image and verifies it. Use --fresh after changing package lists.",
    lines: [
      "git clone https://github.com/farazpatwegar/KernalX.git && cd KernalX",
      "sudo ./build.sh --fresh",
    ],
  },
  {
    title: "Verify the image",
    text: "The ISO and a SHA-256 file are written to output/. Check both before you share or boot it.",
    lines: [
      "./build/verify-checksum.sh output/KernelX-OS-1.0.0-arm64.iso output/KernelX-OS-1.0.0-arm64.iso.sha256",
      "./build/validate-iso.sh output/KernelX-OS-1.0.0-arm64.iso",
    ],
  },
  {
    title: "Boot it",
    text: "In UTM on Apple Silicon: choose Virtualize, then Linux, select the ISO, give it 4096 MB of RAM or more and keep UEFI on. For hardware, write a USB drive. This erases the drive.",
    lines: ["sudo ./scripts/write-usb.sh output/KernelX-OS-1.0.0-arm64.iso /dev/sdX"],
  },
];

export default function Build() {
  return (
    <Section
      id="build"
      tone="panel"
      title="Build it yourself"
      intro="There is no prebuilt ISO yet. The image is generated reproducibly from the configuration in the repository."
    >
      <ol className="max-w-[46rem] space-y-10">
        {steps.map((s, i) => (
          <li key={s.title} data-reveal className="step grid min-w-0 gap-4 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-6">
            <span
              aria-hidden="true"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-volt bg-panel font-mono text-sm font-bold text-volt"
            >
              {i + 1}
            </span>
            <div className="min-w-0">
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="mt-2 text-dim">{s.text}</p>
              {s.lines.length > 0 && (
                <div className="mt-4">
                  <CodeBlock lines={s.lines} label={s.title} />
                </div>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
