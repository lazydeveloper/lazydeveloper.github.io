// Build-time schemas. These mirror keystatic.config.ts field for field: when a
// field changes there, change it here too.

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import {
	HARDWARE,
	PROJECT_STATUSES,
	QUANTS,
	RESEARCH_STATUSES,
	TOOL_KINDS,
	TOOL_STATUSES,
} from './lib/options';

// Keystatic writes an empty field as '' or null, or leaves it out. Treat all three as "not set".
const text = z
	.string()
	.nullish()
	.transform((value) => (value && value.trim() ? value.trim() : undefined));
const number = z.number().nullish().transform((value) => value ?? undefined);
const flag = z.boolean().nullish().transform((value) => value ?? false);
const strings = z
	.array(z.string().nullable())
	.nullish()
	.transform((value) => (value ?? []).filter((item): item is string => Boolean(item && item.trim())));
const date = z.coerce.date();
const labelled = z
	.array(z.object({ label: text, value: text }))
	.nullish()
	.transform((value) => value ?? []);

const content = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.mdoc' });
const data = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.yaml' });
const single = (file: string) => glob({ base: './src/content/site', pattern: `${file}.yaml` });

const journal = defineCollection({
	loader: content('journal'),
	schema: z.object({
		title: z.string(),
		date,
		draft: flag,
		excerpt: text,
		topics: strings,
		project: text,
		commands: z
			.array(z.object({ label: text, command: text }))
			.nullish()
			.transform((value) => (value ?? []).filter((entry) => entry.command)),
		benchmarks: strings,
	}),
});

const research = defineCollection({
	loader: content('research'),
	schema: z.object({
		title: z.string(),
		question: text,
		status: z.enum(RESEARCH_STATUSES).default('draft'),
		date,
		topics: strings,
		project: text,
		benchmarks: strings,
		repro: text,
	}),
});

const benchmarks = defineCollection({
	loader: data('benchmarks'),
	schema: z.object({
		title: z.string(),
		model: z.string(),
		engine: text,
		quant: z.enum(QUANTS),
		hardware: z.enum(HARDWARE),
		tokPerSec: number,
		ttftMs: number,
		score: number,
		verdict: text,
		method: text,
		runDate: date,
		rawResults: text,
		supersededBy: text,
		project: text,
		draft: flag,
	}),
});

const tools = defineCollection({
	loader: content('tools'),
	schema: z.object({
		title: z.string(),
		summary: text,
		kind: z.enum(TOOL_KINDS).default('tool'),
		status: z.enum(TOOL_STATUSES).default('active'),
		version: text,
		language: text,
		install: text,
		repo: text,
		date,
		topics: strings,
		project: text,
		draft: flag,
	}),
});

const projects = defineCollection({
	loader: data('projects'),
	schema: z.object({
		title: z.string(),
		goal: text,
		status: z.enum(PROJECT_STATUSES).default('active'),
		started: date,
		description: text,
		draft: flag,
	}),
});

// Singletons: one YAML file each, loaded as a one-entry collection.
const profile = defineCollection({
	loader: single('profile'),
	schema: z.object({
		name: z.string(),
		tagline: text,
		bio: text,
		searchDescription: text,
		quote: text,
		since: text,
		email: text,
		facts: labelled,
		links: z
			.array(z.object({ label: text, url: text }))
			.nullish()
			.transform((value) => value ?? []),
	}),
});

const now = defineCollection({
	loader: single('now'),
	schema: z.object({ updated: date.nullish(), items: strings, draft: flag }),
});

const hardwareRig = defineCollection({
	loader: single('hardware-rig'),
	schema: z.object({ items: labelled, note: text, draft: flag }),
});

const cheatSheet = defineCollection({
	loader: single('cheat-sheet'),
	schema: z.object({
		rows: z
			.array(z.object({ useCase: text, startWith: text, memory: text, notes: text }))
			.nullish()
			.transform((value) => value ?? []),
		draft: flag,
	}),
});

const labLog = defineCollection({
	loader: single('lab-log'),
	schema: z.object({
		entries: z
			.array(z.object({ date, text }))
			.nullish()
			.transform((value) => value ?? []),
		draft: flag,
	}),
});

export const collections = {
	journal,
	research,
	benchmarks,
	tools,
	projects,
	profile,
	now,
	hardwareRig,
	cheatSheet,
	labLog,
};
