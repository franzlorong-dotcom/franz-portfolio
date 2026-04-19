import fs from "node:fs";
import path from "node:path";

/**
 * Writing post metadata — every file in /content/writing must export this.
 *   export const metadata = {
 *     title: "Post title",
 *     summary: "One-line hook shown on the writing index.",
 *     date: "2026-04-19",  // ISO, used for sorting (newest first)
 *   };
 */
export type PostMeta = {
  title: string;
  summary: string;
  date: string;
};

export type Post = PostMeta & { slug: string };

const WRITING_DIR = path.join(process.cwd(), "content/writing");

export function getWritingSlugs(): string[] {
  return fs
    .readdirSync(WRITING_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

export async function getAllWriting(): Promise<Post[]> {
  const slugs = getWritingSlugs();
  const items = await Promise.all(
    slugs.map(async (slug) => {
      const mod = await import(`@/content/writing/${slug}.mdx`);
      return { slug, ...(mod.metadata as PostMeta) };
    }),
  );
  return items.sort((a, b) => b.date.localeCompare(a.date));
}
