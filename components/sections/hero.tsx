"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

// Edit these three strings to change the hero copy.
const NAME = "Franz";
const POSITIONING =
  "UX designer for Web3 products that don't want to feel like Web3.";
const SUBLINE =
  "Working with founders who care more about clarity than clout.";

export function Hero() {
  return (
    <section className="px-5 pt-20 pb-24 sm:px-8 sm:pt-28 sm:pb-32">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="mx-auto max-w-4xl"
      >
        <p className="mb-7 font-mono text-[11px] uppercase tracking-[0.2em] text-subtle">
          {NAME} — Portfolio &rsquo;26
        </p>

        <h1 className="font-serif text-[2.5rem] leading-[1.05] tracking-tight text-foreground sm:text-6xl md:text-7xl">
          {POSITIONING}
        </h1>

        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
          {SUBLINE}
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Link
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-90"
          >
            View work
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center rounded-full border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-border-strong hover:bg-surface"
          >
            Get in touch
          </Link>
        </div>
      </motion.div>
    </section>
  );
}
