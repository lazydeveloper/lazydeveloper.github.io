import { defineCollection, glob } from 'astro:content';
import { z } from 'astro/zod';
import { TOPIC_KEYS } from './lib/topics';

const quantEnum = z.enum(['Q2_K', 'Q3_K_M', 'Q4_K_M', 'Q5_K_M', 'Q6_K', 'Q8_0', 'F16']);
const hardwareEnum = z.enum(['RTX 4090', 'RTX 4070', 'M-series', 'CPU only']);
const topicEnum = z.enum(TOPIC_KEYS as [string, ...string[]]);

const benchmarks = defineCollection({
  loader: glob({ pattern: '**/*.yaml', base: './src/content/benchmarks' }),
  schema: z.object({
    model: z.string(),
    quant: quantEnum,
    hardware: hardwareEnum,
    tokPerSec: z.number(),
    ttftMs: z.number(),
    score: z.number(),
    method: z.string(),
    runDate: z.coerce.date(),
    rawResults: z.url(),
    superseded: z.boolean().default(false),
  }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    question: z.string(),
    status: z.enum(['draft', 'active', 'published', 'archived']),
    topics: z.array(topicEnum).default([]),
    project: z.string().nullable().optional(),
    benchmarks: z.array(z.string()).default([]),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
    excerpt: z.string(),
    topics: z.array(topicEnum).default([]),
    project: z.string().nullable().optional(),
  }),
});

const tools = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/tools' }),
  schema: z.object({
    name: z.string(),
    repo: z.url(),
    install: z.string(),
    version: z.string(),
    language: z.string(),
    status: z.enum(['active', 'paused', 'shipped', 'archived']),
    project: z.string().nullable().optional(),
  }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.mdoc', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    goal: z.string(),
    status: z.enum(['active', 'paused', 'shipped', 'archived']),
    started: z.coerce.date(),
  }),
});

const profile = defineCollection({
  loader: glob({ pattern: 'profile.mdoc', base: './src/content/singletons' }),
  schema: z.object({
    name: z.string(),
    tagline: z.string(),
    github: z.url(),
    x: z.url(),
    huggingface: z.url(),
    email: z.string(),
  }),
});

const now = defineCollection({
  loader: glob({ pattern: 'now.mdoc', base: './src/content/singletons' }),
  schema: z.object({
    items: z.array(z.string()),
    updated: z.coerce.date(),
  }),
});

const hardwareRig = defineCollection({
  loader: glob({ pattern: 'hardware-rig.mdoc', base: './src/content/singletons' }),
  schema: z.object({
    primary: z.string(),
    laptop: z.string(),
    cpu: z.string(),
    runtime: z.string(),
  }),
});

export const collections = { benchmarks, research, blog, tools, projects, profile, now, hardwareRig };
