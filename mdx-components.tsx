import type { MDXComponents } from "mdx/types";

/**
 * Global MDX component overrides.
 * These style every .mdx file in /content uniformly.
 * Francis: you don't need to touch this. Write prose in .mdx files,
 * and this file decides how headings, paragraphs, links, etc. look.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="mt-12 mb-4 font-serif text-4xl font-normal tracking-tight text-foreground sm:text-5xl">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="mt-14 mb-3 font-serif text-3xl font-normal tracking-tight text-foreground">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-10 mb-2 text-lg font-semibold tracking-tight text-foreground">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="my-5 text-[17px] leading-[1.7] text-muted">{children}</p>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        className="text-accent underline decoration-accent/40 underline-offset-4 transition-colors hover:text-accent-hover hover:decoration-accent-hover"
      >
        {children}
      </a>
    ),
    ul: ({ children }) => (
      <ul className="my-5 list-disc space-y-2 pl-6 text-[17px] leading-[1.7] text-muted marker:text-subtle">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="my-5 list-decimal space-y-2 pl-6 text-[17px] leading-[1.7] text-muted marker:text-subtle">
        {children}
      </ol>
    ),
    strong: ({ children }) => (
      <strong className="font-semibold text-foreground">{children}</strong>
    ),
    em: ({ children }) => <em className="italic">{children}</em>,
    blockquote: ({ children }) => (
      <blockquote className="my-6 border-l-2 border-accent pl-5 font-serif text-xl italic leading-snug text-foreground">
        {children}
      </blockquote>
    ),
    hr: () => <hr className="my-10 border-border" />,
    ...components,
  };
}
