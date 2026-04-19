import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Tell Next.js that .mdx files are valid pages/imports.
  pageExtensions: ["ts", "tsx", "md", "mdx"],
};

// GitHub-flavored markdown (tables, strikethrough, task lists).
// String-form plugin name is Turbopack-compatible.
const withMDX = createMDX({
  options: {
    remarkPlugins: ["remark-gfm"],
  },
});

export default withMDX(nextConfig);
