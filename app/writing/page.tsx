import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllWriting } from "@/lib/writing";

export const metadata = {
  title: "Writing — Franz",
  description: "Notes on UX, Web3, and what I've learned building both.",
};

export default async function WritingPage() {
  const posts = await getAllWriting();

  return (
    <section className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
      <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
        Writing
      </p>
      <h1 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
        Notes on what I&rsquo;m learning.
      </h1>

      <ul className="mt-12 divide-y divide-border border-y border-border">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              href={`/writing/${post.slug}`}
              className="group flex items-start justify-between gap-6 py-5 transition-colors hover:text-foreground"
            >
              <div className="min-w-0">
                <h2 className="font-serif text-xl leading-tight text-foreground transition-colors group-hover:text-accent">
                  {post.title}
                </h2>
                <p className="mt-1.5 truncate text-[15px] text-muted">
                  {post.summary}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-3 pt-1">
                <time
                  dateTime={post.date}
                  className="font-mono text-[11px] uppercase tracking-[0.15em] text-subtle"
                >
                  {formatDate(post.date)}
                </time>
                <ArrowUpRight className="h-4 w-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
  });
}
