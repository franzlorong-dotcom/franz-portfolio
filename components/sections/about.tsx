export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          About
        </p>

        <h2 className="font-serif text-3xl leading-snug tracking-tight text-foreground sm:text-4xl">
          I&rsquo;m Franz. I design Web3 products that don&rsquo;t make you
          feel stupid on day one.
        </h2>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-muted">
          Five years in design — graphic, video, NFTs, crypto — now focused
          on UX for products where the user has to make real decisions with
          real money. I think in systems. I cut what doesn&rsquo;t earn its
          place. I write about what I learn →{" "}
          <a
            href="https://linkedin.com/in/franz"
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            LinkedIn
          </a>{" "}
          /{" "}
          <a
            href="https://x.com/franz"
            target="_blank"
            rel="noreferrer"
            className="text-foreground underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            X
          </a>
          .
        </p>
      </div>
    </section>
  );
}
