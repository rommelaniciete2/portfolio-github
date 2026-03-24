import { glob } from "astro/loaders";
import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: ({ image }) =>
    z.object({
      slug: z.string().regex(/^[a-z0-9-]+$/),
      title: z.string(),
      tagline: z.string(),
      role: z.string(),
      period: z.string(),
      stack: z.array(z.string()).min(1),
      featured: z.boolean(),
      summary: z.string(),
      links: z
        .array(
          z.object({
            label: z.string(),
            href: z.string().url()
          })
        )
        .min(1),
      coverImage: image()
    })
});

export const collections = { projects };
