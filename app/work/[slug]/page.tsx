import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getWorkSlugs } from "@/lib/work";
import type { WorkMeta } from "@/lib/work";

// Pre-render one page per .mdx file at build time.
export function generateStaticParams() {
  return getWorkSlugs().map((slug) => ({ slug }));
}
// If someone hits a slug we don't have an .mdx for, 404 instead of trying to render.
export const dynamicParams = false;

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Dynamic import pulls in the .mdx file for this slug.
  // `default` is the rendered content. `metadata` is the frontmatter-style export.
  const mod = await import(`@/content/work/${slug}.mdx`).catch(() => null);
  if (!mod) notFound();

  const Body = mod.default;
  const meta = mod.metadata as WorkMeta;

  if (meta.status === "coming-soon") {
    // If the file is flagged coming-soon, hide it from the case study route.
    notFound();
  }

  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/#work"
        className="group inline-flex items-center gap-1.5 text-sm text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        All work
      </Link>

      <div className="mt-10">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          {meta.tag}
        </p>

        <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          {meta.title}
        </h1>

        {/* Thesis: the one-sentence summary. Reads like an abstract. */}
        <p className="mt-8 border-l-2 border-accent pl-5 font-serif text-xl leading-snug text-foreground sm:text-2xl">
          {meta.thesis}
        </p>
      </div>

      <div className="mt-12">
        <Body />
      </div>
    </article>
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = await import(`@/content/work/${slug}.mdx`).catch(() => null);
  if (!mod) return {};
  const meta = mod.metadata as WorkMeta;
  return {
    title: `${meta.title} — Franz`,
    description: meta.problem,
  };
}
