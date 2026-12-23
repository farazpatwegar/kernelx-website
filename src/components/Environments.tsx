import Image from "next/image";
import Section from "./Section";
import CodeBlock from "./CodeBlock";
import { environments } from "@/data/site";

export default function Environments() {
  return (
    <Section
      id="environments"
      tone="panel"
      title="20 environments. Install only the ones you need."
      intro="Each profile is a plain-text package manifest. kernelx-dev checks Debian's live package index and shows the APT transaction before it changes anything."
    >
      <div className="max-w-[34rem]">
        <CodeBlock
          label="Install an environment"
          lines={["kernelx-dev", "kernelx-dev install python", "kernelx-dev install react-native"]}
        />
      </div>
      <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-edge bg-edge sm:grid-cols-2 lg:grid-cols-4">
        {environments.map((e, i) => (
          <li
            key={e.id}
            data-reveal
            style={{ "--d": `${(i % 4) * 70}ms` } as React.CSSProperties}
            className="spot env flex items-center gap-4 bg-panel p-5"
          >
            <Image src={`/env/kernelx-env-${e.id}.svg`} alt="" width={36} height={36} className="shrink-0" />
            <div className="min-w-0">
              <p className="font-medium">{e.name}</p>
              <p className="truncate text-sm text-dim" title={e.note}>
                {e.note}
              </p>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-[40rem] text-sm text-dim">
        Package availability follows Debian and can change with updates. Android emulator
        performance on ARM64 virtual machines is not promised.
      </p>
    </Section>
  );
}
