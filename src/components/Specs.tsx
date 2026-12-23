import Section from "./Section";
import { specs } from "@/data/site";

export default function Specs() {
  return (
    <Section
      id="specs"
      title="What's in the image"
      intro="A curated base on Debian repositories, kept small on purpose."
    >
      <dl className="max-w-[48rem] divide-y divide-edge border-y border-edge">
        {specs.map((s) => (
          <div key={s.term} data-reveal className="spot px-3 grid gap-1 py-4 sm:grid-cols-[9rem_1fr] sm:gap-8">
            <dt className="font-mono text-sm text-dim">{s.term}</dt>
            <dd>{s.detail}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
