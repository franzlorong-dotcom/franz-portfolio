"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import type { Work } from "@/lib/work";
import { cn } from "@/lib/cn";

// Bento layout for 4 cards on a 6-column grid.
// Pattern: wide, narrow, narrow, wide — creates asymmetric rhythm.
// On mobile everything stacks to a single column.
const BENTO_SPANS = [
  "md:col-span-4",
  "md:col-span-2",
  "md:col-span-2",
  "md:col-span-4",
];

export function WorkBento({ work }: { work: Work[] }) {
  return (
    <section
      id="work"
      className="scroll-mt-20 border-t border-border px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
              Work
            </p>
            <h2 className="font-serif text-4xl leading-tight tracking-tight text-foreground sm:text-5xl">
              Selected case studies.
            </h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted sm:block">
            Diagnosis first. Decisions, not process.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-6 md:gap-4">
          {work.map((item, i) => (
            <WorkCard
              key={item.slug}
              work={item}
              className={BENTO_SPANS[i] ?? "md:col-span-3"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkCard({
  work,
  className,
}: {
  work: Work;
  className?: string;
}) {
  const isComingSoon = work.status === "coming-soon";

  const inner = (
    <motion.div
      whileHover={isComingSoon ? undefined : { y: -2 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      className={cn(
        "group relative flex h-full min-h-[240px] flex-col justify-between rounded-xl border border-border bg-surface p-6 transition-colors sm:p-8",
        !isComingSoon && "hover:border-border-strong",
        isComingSoon && "opacity-75",
      )}
    >
      <div className="flex items-start justify-between">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          {isComingSoon ? "Coming · Q2 2026" : work.tag}
        </span>
        {!isComingSoon && (
          <ArrowUpRight className="h-4 w-4 text-subtle transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
        )}
      </div>

      <div className="mt-14">
        <h3 className="font-serif text-2xl leading-tight text-foreground sm:text-[28px]">
          {work.title}
        </h3>
        <p className="mt-3 max-w-md text-[15px] leading-relaxed text-muted">
          {work.problem}
        </p>
      </div>
    </motion.div>
  );

  if (isComingSoon) {
    return <div className={className}>{inner}</div>;
  }
  return (
    <Link href={`/work/${work.slug}`} className={className}>
      {inner}
    </Link>
  );
}
