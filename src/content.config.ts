import { defineCollection, z } from "astro:content";

const blog = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string(),
    tags: z.array(z.string()).default([]),
    cover: z.string().optional(),
    renderer: z.enum(["legacy", "modern"]),
    scene: z.string(),
    draft: z.boolean().default(false),
    author: z.string().default("Admin")
  })
});

const pages = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string().default(""),
    draft: z.boolean().default(false),
    layout: z.string().default("PageLayout")
  })
});

export const collections = { blog, pages };
