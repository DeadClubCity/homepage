import { defineCollection, z } from "astro:content";

import { glob } from "astro/loaders";

const posts = defineCollection({
	loader: glob({ pattern: "*.md", base: "./posts" }),
	schema: z.object({
		title: z.string(),
		slug: z.string(),
		description: z.string(),
		added: z.union([z.string(), z.date()]),
		updated: z.union([z.string(), z.date()]).optional(),
		tags: z.array(z.string()),
		author: z.string().optional(),
		coAuthor: z.string().optional(),
	}),
});

const authors = defineCollection({
	loader: glob({ pattern: "*.json", base: "./src/authors" }),
	schema: z.object({
		name: z.string(),
		slug: z.string(),
		bio: z.string().optional(),
		avatar: z.string().optional(),
		website: z.string().optional(),
	}),
});

export const collections = { posts, authors };
