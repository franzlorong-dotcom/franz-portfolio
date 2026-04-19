import { ArrowUpRight } from "lucide-react";

// Edit these three lines to change contact details.
const EMAIL = "franzlorong@gmail.com";
const LINKEDIN = "https://linkedin.com/in/franz";
const X = "https://x.com/franz";

export function Contact() {
  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          Contact
        </p>

        <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
          Working on something?
        </h2>

        <a
          href={`mailto:${EMAIL}`}
          className="mt-8 inline-block font-serif text-2xl text-foreground underline decoration-border underline-offset-8 transition-colors hover:text-accent hover:decoration-accent sm:text-3xl"
        >
          {EMAIL}
        </a>

        <div className="mt-10 flex flex-wrap gap-6 text-sm">
          <ContactLink href={LINKEDIN}>LinkedIn</ContactLink>
          <ContactLink href={X}>X</ContactLink>
        </div>
      </div>
    </section>
  );
}

function ContactLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="group inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
    >
      {children}
      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </a>
  );
}
