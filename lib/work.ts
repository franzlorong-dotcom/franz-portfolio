import fs from "node:fs";
import path from "node:path";

/**
 * Case study metadata — every file in /content/work must export this.
 * Shape:
 *   export const metadata = {
 *     title: "Project name",
 *     problem: "One-line problem statement shown on the bento card.",
 *     tag: "DeFi",                      // Web3 / DeFi / SaaS / Wallet / …
 *     thesis: "One-sentence summary shown at the top of the case study.",
 *     status: "published" | "coming-soon",
 *     order: 1,                         // lower = earlier in grid
 *   };
 */
export type WorkMeta = {
  title: string;
  problem: string;
  tag: string;
  thesis: string;
  status: "published" | "coming-soon";
  order: number;
};

export type Work = WorkMeta & { slug: string };

const WORK_DIR = path.join(process.cwd(), "content/work");

export function getWorkSlugs(): string[] {
  return fs
    .readdirSync(WORK_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getAllWork(): Promise<Work[]> {
  const slugs = getWorkSlugs();
  const items = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/content/work/${slug}.mdx`);
      return { slug, ...(mod.metadata as WorkMeta) };
    }),
  );
  return items.sort((a, b) => a.order - b.order);
}
