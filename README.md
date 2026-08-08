# Portfolio

A Nuxt 3 + Nuxt UI portfolio site: hero, featured projects, skills, about +
résumé, blog, and a contact CTA — each with its own dedicated page. Projects
and blog posts are written in Markdown via `@nuxt/content`, so publishing is
"add a file," not "write a component."

## Stack

- [Nuxt 4](https://nuxt.com) (`app/` directory structure) + [Nuxt UI v4](https://ui.nuxt.com)
- [`@nuxt/content`](https://content.nuxt.com) — Markdown collections for projects & blog
- [`@nuxt/image`](https://image.nuxt.com), [`@nuxt/fonts`](https://fonts.nuxt.com)
- Fully static output (`prerender: true` on every route) → deploys as static
  assets, no server runtime needed

## Getting started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Editing content

**Site info, socials, skills** — all live in one place: `app/app.config.ts`.
No need to hunt through components to change your email or add a skill.

**Add a project** — create `content/projects/your-slug.md`:

```md
---
title: Project Name
summary: One-sentence summary shown on cards.
date: '2026-07-01'
status: shipped        # shipped | in-progress | archived
featured: true          # shows on the homepage
stack: [Django, Vue 3]
links:
  repo: https://github.com/you/project
  live: https://project.example.com
---

Full write-up in Markdown goes here.
```

It automatically appears at `/projects` and, if `featured: true`, on the
homepage. Same pattern for `content/blog/*.md` (uses `tags` instead of
`stack`/`status`, plus a `draft` boolean).

**Résumé** — export a PDF, name it `resume.pdf`, drop it in `public/`. The
"Download résumé" button on `/about` already points there.

**Contact form** — the form on `/contact` posts to whatever URL you set as
`site.formEndpoint` in `app.config.ts`. Since the site is fully static,
that needs to be an external form backend — [Formspree](https://formspree.io)
has a free tier that works with zero backend code. Leave it blank to hide
the form and show direct email/social links only.

## Design system

- Colors, fonts, and the scroll-reveal/status-dot utilities are defined in
  `app/assets/css/main.css` and wired into Nuxt UI via `app/app.config.ts`
  (`ui.colors`).
- `<StatusStrip>` is the small monospace "// section-name" label used as an
  eyebrow above section headers — the one recurring visual motif.
- `<Reveal>` wraps a section to fade/slide it in on scroll — used sparingly
  (section headers and grids), and respects `prefers-reduced-motion`.

## Deploying to Cloudflare Pages (free tier)

1. Push this repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repo and set:
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. Every push to your main branch redeploys automatically.

Because every route is prerendered (`routeRules: { '/**': { prerender: true } }`
in `nuxt.config.ts`), the whole site — including all project and blog
pages — ships as static HTML. No database or server function is required at
runtime, so it stays comfortably within Cloudflare Pages' free tier.

## Project structure

```
app/
  pages/           # index, projects/, blog/, about, contact
  components/      # ProjectCard, PostCard, StatusStrip, Reveal, ...
  composables/      # useInView (scroll-reveal)
  assets/css/       # design tokens + utilities
  app.config.ts     # site info, socials, skills — edit this first
content/
  projects/*.md
  blog/*.md
content.config.ts   # frontmatter schema (zod) for both collections
```
