# Roadless

Source for [roadless.dev](https://roadless.dev), a personal blog built with [Astro](https://astro.build) and served as a static site on Cloudflare Workers.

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
| `npm run dev`     | Local dev server at http://localhost:4321, drafts shown   |
| `npm run build`   | Build the static site into `dist/`                        |
| `npm run preview` | Build, then serve `dist/` with Wrangler as Cloudflare will |
| `npm run check`   | Type-check pages and post frontmatter                     |
| `npm run deploy`  | Build and deploy from your machine (normally not needed)  |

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
wrangler.jsonc         Cloudflare config: static assets + roadless.dev custom domain
```

## Deployment

Cloudflare Workers Builds is connected to this repo. Every push to `main` runs `npm run build` and `npx wrangler deploy`; pull requests get preview URLs. The site is plain HTML in `dist/` served as [Workers static assets](https://developers.cloudflare.com/workers/static-assets/), with no server code.
