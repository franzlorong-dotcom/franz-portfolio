# Franz — Portfolio

Personal portfolio site. Dark-default, editorial feel, bento work grid.

**Stack:** Next.js 16 · Tailwind CSS v4 · Motion (Framer Motion) · MDX for content · next-themes for dark/light toggle.

---

## Running it locally

You need [Node.js 20.19+ or 22.13+](https://nodejs.org) installed.

```bash
npm install          # once, or after pulling changes
npm run dev          # start the site on http://localhost:3000
```

That's it. The dev server rebuilds automatically when you save a file.

---

## Where things live

```
content/            ← you edit these. No code.
  work/               one .mdx file per case study
  writing/            one .mdx file per post

app/                ← routes (URLs). One folder = one URL.
  page.tsx            /  — the homepage
  work/[slug]/        /work/<slug> — case study template
  writing/            /writing  + /writing/<slug>
  layout.tsx          site shell (fonts, theme, nav, footer)
  globals.css         all your color tokens live here

components/
  layout/             nav, footer, theme toggle
  sections/           homepage blocks (hero, work-bento, about, services, contact)

lib/                reading helpers — you don't touch these
public/             static files (images, resume.pdf, og.png)
```

---

## Editing content

### Homepage copy

| Want to change… | File to edit |
| --- | --- |
| Hero headline / sub-line / name | `components/sections/hero.tsx` — edit the three constants at the top |
| About paragraphs | `components/sections/about.tsx` |
| Services blocks or "currently booking" date | `components/sections/services.tsx` — edit `SERVICES` or `CURRENTLY_BOOKING` |
| Email, LinkedIn, X links | `components/sections/contact.tsx` (also `components/layout/footer.tsx`) |

### Adding a new case study

1. Create a new file in `content/work/`, e.g. `content/work/my-project.mdx`.
2. Copy the shape from an existing file (e.g. `dex-onboarding.mdx`).
3. Update the `metadata` block at the top:

```mdx
export const metadata = {
  title: "Project name",
  problem: "One-line problem statement for the bento card.",
  tag: "DeFi",                    // Web3 / DeFi / Wallet / NFT / SaaS / etc.
  thesis: "One-sentence summary shown at the top of the case study.",
  status: "published",            // "published" or "coming-soon"
  order: 5,                       // lower number = earlier in the bento
};
```

4. Write the body below in the 8-section format (Context, The problem, Why it mattered, The insight, Approach, Before → After, What didn't work, Principle).
5. Save. The site rebuilds and the card appears.

> **Want the card to show but hide the page?** Set `status: "coming-soon"`. The card renders in a muted style with "Coming Q2 2026" and isn't clickable.

### Adding a new writing post

Same pattern. Drop a `.mdx` file in `content/writing/`:

```mdx
export const metadata = {
  title: "Post title",
  summary: "One-line hook.",
  date: "2026-05-01",   // ISO date. Newer posts show first.
};

Body of the post in Markdown…
```

### Changing colors / fonts

- Colors live in `app/globals.css` under `:root` (light mode) and `.dark` (dark mode). Change a hex value and the whole site updates.
- Fonts are loaded in `app/layout.tsx`. Change the imported font name from `next/font/google` to swap.

---

## Placeholder assets to replace

- `public/resume.pdf` — not yet created. Drop your CV here and link to `/resume.pdf` when ready.
- `public/og.png` — social share image. Generate a 1200×630 image.
- LinkedIn and X links in `about.tsx`, `contact.tsx`, `footer.tsx` are placeholders. Update to your real URLs.

---

## Deploying

Ready for Vercel. From the project folder:

```bash
npx vercel             # follow the prompts, link a new project
```

Or push to GitHub and import the repo on [vercel.com/new](https://vercel.com/new). Free tier is fine. You'll get a `something.vercel.app` URL; add a custom domain later.

---

## Gotchas

- **Everything is type-checked.** If you misspell a metadata field in an `.mdx` file, TypeScript complains when running `npm run dev` or `npm run build`. The errors point to the file and line.
- **Don't delete fields** from a case study's `metadata` block. All of `title`, `problem`, `tag`, `thesis`, `status`, `order` are required.
- **Use quote entities** in copy — `&rsquo;` for `'`, `&ldquo;` / `&rdquo;` for `"` — otherwise React warns about unescaped quotes.
