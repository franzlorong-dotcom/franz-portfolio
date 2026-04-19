// Change this line if you want to update the "currently booking" label.
const CURRENTLY_BOOKING = "Currently booking projects from June 2026.";

const SERVICES = [
  {
    number: "01",
    title: "Web3 Product Design",
    body: "End-to-end UX for dapps, wallets, DeFi tools. Discovery → flow → high-fidelity. I work in 2-week sprints.",
  },
  {
    number: "02",
    title: "UX Audits",
    body: "I audit your existing product. You get a report with prioritized issues, decision-level fixes, and before/after mockups for the top 5.",
  },
  {
    number: "03",
    title: "Design Systems",
    body: "For teams shipping fast. Tokens, components, documentation. Built so non-designers can use it.",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12">
          <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
            Services
          </p>
          <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
            What I offer.
          </h2>
        </div>

        <div className="grid gap-3 md:grid-cols-3 md:gap-4">
          {SERVICES.map((s) => (
            <div
              key={s.number}
              className="flex flex-col rounded-xl border border-border bg-surface p-6 sm:p-8"
            >
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
                {s.number}
              </span>
              <h3 className="mt-8 font-serif text-2xl leading-tight text-foreground">
                {s.title}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {s.body}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-10 font-mono text-xs uppercase tracking-[0.15em] text-subtle">
          <span className="mr-2 inline-block h-1.5 w-1.5 rounded-full bg-accent align-middle" />
          {CURRENTLY_BOOKING}
        </p>
      </div>
    </section>
  );
}
