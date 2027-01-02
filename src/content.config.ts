import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.enum(["work", "personal"]),
    skills: z.array(z.string()),
    cover: z.enum(["fleet", "partitions", "steps", "network", "forecast"]),
    repoUrl: z.url().optional(),
    isExercise: z.boolean().default(false),
    // Drafts appear in dev and in "npm run build:drafts", never in production.
    isDraft: z.boolean().default(true),
    order: z.number(),
  }),
});

export const collections = { projects };
