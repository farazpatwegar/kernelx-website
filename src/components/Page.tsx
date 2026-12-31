import Effects from "./Effects";
import Fx from "./Fx";
import Section from "./Section";

export type Card = { title: string; text: string; code?: string };

/** A sub-page: one or more titled grids of cards. */
export default function Page({ blocks }: { blocks: { id: string; title: string; intro?: string; cards: Card[] }[] }) {
  return (
    <>
      {blocks.map((b) => (
        <Section key={b.id} id={b.id} title={b.title} intro={b.intro}>
          <div className="grid gap-4 md:grid-cols-2">
            {b.cards.map((c) => (
              <article key={c.title} className="spot min-w-0 rounded-xl border border-edge bg-panel p-6">
                <h3 className="text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-dim">{c.text}</p>
                {c.code && (
                  <pre className="mt-4 overflow-x-auto rounded-lg bg-page p-4 font-mono text-sm text-volt">{c.code}</pre>
                )}
              </article>
            ))}
          </div>
        </Section>
      ))}
      <Effects />
      <Fx />
    </>
  );
}
