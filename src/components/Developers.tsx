import Section from "./Section";
import { shortcuts, templates } from "@/data/site";

const features = [
  {
    title: "Command palette",
    text: "One prompt for apps, projects, actions and arithmetic. Type > before a command to run it in a terminal.",
    code: "Super + Space",
  },
  {
    title: "KernelX Hub",
    text: "System overview, environments, projects, appearance, firewall, updates, Git identity and your SSH key in one window.",
    code: "Super + H",
  },
  {
    title: "kx",
    text: `Scaffold a project from a template (${templates.join(", ")}) and get straight to work.`,
    code: "kx new python my-app",
  },
  {
    title: "kernelx-dev",
    text: "Install or remove developer environments. It shows the proposed APT changes and waits for your confirmation.",
    code: "kernelx-dev install node",
  },
];

export default function Developers() {
  return (
    <Section
      id="developers"
      title="Built for the way developers work"
      intro="The base image is a clean desktop. Everything else is a keystroke or one command away."
    >
      <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
        <ul className="divide-y divide-edge border-y border-edge">
          {features.map((f) => (
            <li key={f.title} data-reveal className="spot grid sm:px-4 gap-3 py-6 sm:grid-cols-[1fr_auto] sm:items-start sm:gap-8">
              <div>
                <h3 className="font-mono text-lg font-bold">{f.title}</h3>
                <p className="mt-2 max-w-[34rem] text-dim">{f.text}</p>
              </div>
              <code className="self-start whitespace-nowrap rounded border border-edge bg-panel px-3 py-1.5 font-mono text-sm text-volt">
                {f.code}
              </code>
            </li>
          ))}
        </ul>
        <div>
          <h3 className="text-xl font-semibold">Keyboard shortcuts</h3>
          <dl className="mt-5 divide-y divide-edge border-y border-edge">
            {shortcuts.map((s) => (
              <div key={s.keys} data-reveal className="spot px-2 flex items-center justify-between gap-4 py-3">
                <dt className="text-dim">{s.action}</dt>
                <dd>
                  <span className="kbd">{s.keys}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}
