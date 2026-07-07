import { defineCollection, z } from "astro:content";

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    demoURL: z.string().optional(),
    repoURL: z.string(),
  }),
});

export const collections = { projects };
