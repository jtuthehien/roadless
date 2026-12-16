# Roadless

Source for [roadless.dev](https://roadless.dev), a personal blog built with [Astro](https://astro.build) and served as a static site on Cloudflare Workers, managed with the [`cf` CLI](https://developers.cloudflare.com/cf/).

## Write a post

1. Add a Markdown file to `src/content/posts/`. The file name becomes the URL: `my-post.md` is published at `/posts/my-post/`.
2. Start it with frontmatter:

   ```yaml
   ---
   title: My post
   description: One sentence for the post list, RSS and link previews.
   pubDate: 2026-12-20
   tags: [architecture, payments]
   draft: true # remove (or set false) to publish
   ---
   ```

3. Preview with `npm run dev` (drafts are visible there), then push to `main`. Cloudflare builds and deploys automatically.

Need images? Make the post a folder (`src/content/posts/my-post/index.md`) and put images beside it: `![Diagram](./diagram.png)`. `src/content/posts/writing-guide.mdx` is a draft cheat sheet of every supported format.

## Commands

| Command           | What it does                                              |
| ----------------- | --------------------------------------------------------- |
| `npm install`     | Install dependencies (Node 22.12 or later)                |
| `npm run dev`     | `cf dev`: local server at http://localhost:4321, drafts shown |
| `npm run build`   | `cf build`: build the site into `dist/` and package it in `.cloudflare/output/` |
| `npm run preview` | Serve the last build from `dist/`                         |
| `npm run check`   | Type-check pages and post frontmatter                     |
| `npm run deploy`  | `cf deploy`: build and deploy from your machine (needs `cf auth login`; normally not needed) |

## Where things live

```
src/
  consts.ts            site title, description, nav and footer links
  content/posts/       the posts (Markdown or MDX)
  content.config.ts    frontmatter schema
  pages/               home, post, tags, about, 404, rss.xml, robots.txt
  components/          header, footer, post list, contour map
  styles/global.css    colours, type and prose styles (light + dark)
public/                favicon, share image (og.png), static files
cloudflare.config.ts   Cloudflare config: Worker name, roadless.dev domain, 404 page
public/_headers        edge cache and security headers
```

## Deployment

Cloudflare Workers Builds is connected to this repo. Every push to `main` runs `npx cf build` and then `npx cf deploy --prebuilt`.

The site is plain HTML in `dist/` served as [Workers static assets](https://developers.cloudflare.com/workers/static-assets/) from Cloudflare's edge, with no server code. Fingerprinted files in `/_astro/` are cached for a year (`public/_headers`).

It is currently private: a Cloudflare Access app allows only the owner's email on `roadless.dev` and `www.roadless.dev`, and `workersDev` / `previewUrls` are off in `cloudflare.config.ts` so there is no public back door. To go public, delete the Access app (Zero Trust > Access > Applications > Roadless).

Large media (video, big image sets) should go in an R2 bucket on a subdomain such as `media.roadless.dev` rather than in the repo; static assets are capped at 25 MiB per file.
