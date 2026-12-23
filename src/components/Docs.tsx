import Section from "./Section";
import { docs } from "@/data/site";

export default function Docs() {
  return (
    <Section id="docs" tone="panel" title="Documentation" intro="Guides live next to the code in the repository.">
      <ul className="grid gap-x-12 md:grid-cols-2">
        {docs.map((d) => (
          <li key={d.title} data-reveal className="spot doc px-3 border-b border-edge py-5">
            <a href={d.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-fg">
              {d.title}
            </a>
            <p className="mt-1 text-[0.95rem] text-dim">{d.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
