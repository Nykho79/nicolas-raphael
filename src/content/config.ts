import { defineCollection, z } from "astro:content";

const linkSchema = z.object({
  label: z.string(),
  url: z.string().url(),
});

const metricSchema = z.object({
  label: z.string(),
  value: z.string(),
  detail: z.string().optional(),
});

const mediaSchema = z.object({
  src: z.string(),
  alt: z.string(),
});

const caseStudyItemSchema = z.object({
  title: z.string(),
  text: z.string(),
});

const caseStudyProofSchema = z.object({
  title: z.string(),
  type: z.string(),
  description: z.string(),
  media: mediaSchema.optional(),
  linkLabel: z.string().optional(),
  linkUrl: z.string().url().optional(),
});

const caseStudySchema = z.object({
  summaryShort: z.string(),
  context: z.string(),
  initialProblem: z.string(),
  objective: z.string(),
  role: z.string(),
  strategy: z.array(caseStudyItemSchema),
  deliverables: z.array(z.string()),
  tools: z.array(z.string()),
  skills: z.array(z.string()),
  visualProofs: z.array(caseStudyProofSchema),
  results: z.array(metricSchema),
  limitations: z.array(z.string()),
  conclusion: z.string(),
});

const projects = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    year: z.number(),
    role: z.string(),
    status: z.enum(["concept", "prototype", "published", "archived"]),
    featured: z.boolean().default(false),
    cover: mediaSchema,
    logo: mediaSchema.optional(),
    gallery: z.array(mediaSchema).default([]),
    skills: z.array(z.string()),
    tools: z.array(z.string()),
    metrics: z.array(metricSchema),
    proofs: z.array(z.string()),
    externalLinks: z.array(linkSchema).default([]),
    futurePotential: z.array(z.string()),
    caseStudy: caseStudySchema,
  }),
});

const skills = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    deliverables: z.array(z.string()),
    tools: z.array(z.string()),
    relatedProjects: z.array(z.string()),
    proofTypes: z.array(z.string()),
  }),
});

const lab = defineCollection({
  type: "content",
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    type: z.enum(["prompt", "workflow", "automation", "training", "prototype"]),
    tools: z.array(z.string()),
    status: z.enum(["idea", "testing", "documented", "published"]),
    video: z
      .object({
        title: z.string(),
        url: z.string().url(),
        duration: z.string().optional(),
      })
      .optional(),
    screenshots: z.array(mediaSchema).default([]),
    learning: z.string(),
  }),
});

export const collections = { projects, skills, lab };