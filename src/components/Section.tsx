export default function Section({
  id,
  title,
  intro,
  children,
  tone = "base",
}: {
  id: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
  tone?: "base" | "panel";
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`border-t border-edge ${tone === "panel" ? "bg-panel" : ""}`}
    >
      <div className="mx-auto max-w-page px-6 py-20 md:py-28">
        <h2 id={`${id}-title`} data-reveal className="max-w-[34rem] text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
          {title}
        </h2>
        <span aria-hidden="true" data-reveal className="title-bar" />
        {intro && <p data-reveal className="mt-4 max-w-[38rem] text-dim">{intro}</p>}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
