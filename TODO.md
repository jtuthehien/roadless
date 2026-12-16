# To do

## Later

- [ ] **Cross-post new articles.** When a new post is published on roadless.dev, share it on X (as an X Article or a short post linking back) and on LinkedIn.
  - Start manually; automate later with a GitHub Action that runs after a successful deploy and posts the title + link for posts added in that push.
  - Needs X API keys and a LinkedIn access token (expires every 60 days) as repository secrets.
  - Keep it behind an on/off switch (a repository variable such as `ANNOUNCE=true`) and leave it off while the site is private behind Cloudflare Access, or links will open a sign-in page.
- [ ] **Go public.** Delete the Roadless app in Zero Trust > Access > Applications. Optionally set `workersDev: true` in `cloudflare.config.ts`.
- [ ] Replace the placeholder copy: home intro (`src/pages/index.astro`), `src/pages/about.md`, and the first post `src/content/posts/why-roadless.md`.
