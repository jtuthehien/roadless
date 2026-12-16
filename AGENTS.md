# Notes for coding agents

- Astro 7, fully static (`output: 'static'`). Do not add `@astrojs/cloudflare` or server routes unless asked: the site deploys as Workers static assets from `dist/` (see `cloudflare.config.ts`).
- Use the `cf` CLI (`cf dev`, `cf build`, `cf deploy`). There is no Wrangler config; do not add one.
- Posts live in `src/content/posts/*.md(x)`; the schema is in `src/content.config.ts`. Use `getPosts()` from `src/lib/posts.ts` rather than `getCollection` so drafts and sorting stay consistent.
- Styling is plain CSS: tokens and prose styles in `src/styles/global.css`, component styles scoped in each `.astro` file. Light and dark themes switch on `html[data-theme]`. The look follows Jin's design system (jin35ai/jin, `DESIGN.md` and `packages/design-tokens`): earth-and-paper light theme, dawn dark theme, a paper sheet on a sand desk, Times New Roman display headings over system sans, no web fonts, no divider lines between areas, and sunrise orange for artwork only.
- Keep pages free of client JavaScript except the theme toggle.
- Before committing, run `npm run check` and `npm run build`.
