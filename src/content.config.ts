import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
	// Every .md or .mdx file in src/content/posts/ is a post.
	// The file name becomes the URL: my-post.md -> /posts/my-post/
	// Files starting with an underscore are ignored.
	loader: glob({ base: './src/content/posts', pattern: '**/[^_]*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			description: z.string(),
			pubDate: z.coerce.date(),
			updatedDate: z.coerce.date().optional(),
			tags: z.array(z.string()).default([]),
			// Drafts show up in `npm run dev` but are left out of the built site.
			draft: z.boolean().default(false),
			// Optional social-share image, relative to the post file.
			cover: image().optional(),
		}),
});

export const collections = { posts };
