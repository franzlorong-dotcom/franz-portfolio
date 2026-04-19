import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getWritingSlugs } from "@/lib/writing";
import type { PostMeta } from "@/lib/writing";

export function generateStaticParams() {
  return getWritingSlugs().map((slug) => ({ slug }));
}
export const dynamicParams = false;

export default async function WritingPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = await import(`@/content/writing/${slug}.mdx`).catch(() => null);
  if (!mod) notFound();

  const Body = mod.default;
  const meta = mod.metadata as PostMeta;

  return (
    <article className="mx-auto max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
      <Link
        href="/writing"
        className="group inline-flex items-center gap-1.5 text-sm text-subtle transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
        All writing
      </Link>

      <header className="mt-10">
        <time
          dateTime={meta.date}
          className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle"
        >
          {new Date(meta.date).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          })}
        </time>
        <h1 className="mt-5 font-serif text-4xl leading-[1.1] tracking-tight text-foreground sm:text-5xl">
          {meta.title}
        </h1>
      </header>

      <div className="mt-8">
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
  const mod = await import(`@/content/writing/${slug}.mdx`).catch(() => null);
  if (!mod) return {};
  const meta = mod.metadata as PostMeta;
  return { title: `${meta.title} — Franz`, description: meta.summary };
}
