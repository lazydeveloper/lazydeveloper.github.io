// One place that reads the collections, hides drafts, and flattens entries
// into `Item`s for mixed lists (activity feed, topics, related, search).

import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { mergeTopics } from './topics';

// Drafts and hidden panels are visible while developing and left out of the build.
const DEV = import.meta.env.DEV;

export const fmtDate = (date: Date) => date.toISOString().slice(0, 10);
export const shortDate = (date: Date) => date.toISOString().slice(5, 10);
/** Human-readable absolute date, for example "23 Dec 2026". */
export const prettyDate = (date: Date) =>
	date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

const newest = <T>(dateOf: (entry: T) => Date) => (a: T, b: T) =>
	dateOf(b).valueOf() - dateOf(a).valueOf();

export async function getJournal() {
	const entries = await getCollection('journal', ({ data }) => DEV || !data.draft);
	return entries.sort(newest((entry) => entry.data.date));
}

export async function getResearch() {
	const entries = await getCollection('research', ({ data }) => DEV || data.status !== 'draft');
	return entries.sort(newest((entry) => entry.data.date));
}

/** All visible benchmark records, best score first. */
export async function getBenchmarks() {
	const entries = await getCollection('benchmarks', ({ data }) => DEV || !data.draft);
	return entries.sort((a, b) => (b.data.score ?? -1) - (a.data.score ?? -1));
}

/** Records that have not been replaced by a newer run. */
export const current = <T extends { data: { supersededBy?: string } }>(entries: T[]) =>
	entries.filter((entry) => !entry.data.supersededBy);

export async function getTools() {
	const entries = await getCollection('tools', ({ data }) => DEV || !data.draft);
	return entries.sort(newest((entry) => entry.data.date));
}

export async function getProjects() {
	const entries = await getCollection('projects', ({ data }) => DEV || !data.draft);
	return entries.sort(newest((entry) => entry.data.started));
}

export type Kind = 'journal' | 'research' | 'benchmark' | 'tool' | 'project';

export const KIND_PATH: Record<Kind, string> = {
	journal: 'journal',
	research: 'research',
	benchmark: 'benchmarks',
	tool: 'tools',
	project: 'projects',
};

export interface Item {
	kind: Kind;
	id: string;
	url: string;
	title: string;
	summary: string;
	date: Date;
	/** Topic keys: hand-picked plus detected from the text. */
	topics: string[];
	project?: string;
	draft: boolean;
}

const item = (
	kind: Kind,
	id: string,
	fields: Omit<Item, 'kind' | 'id' | 'url' | 'topics'> & { explicit?: string[]; body?: string },
): Item => {
	const { explicit = [], body = '', ...rest } = fields;
	return {
		kind,
		id,
		url: `/${KIND_PATH[kind]}/${id}/`,
		topics: mergeTopics(explicit, `${rest.title}\n${rest.summary}\n${body}`),
		...rest,
	};
};

/** Everything on the site as one list, newest first. */
export async function getItems(): Promise<Item[]> {
	const [journal, research, benchmarks, tools, projects] = await Promise.all([
		getJournal(),
		getResearch(),
		getBenchmarks(),
		getTools(),
		getProjects(),
	]);
	return [
		...journal.map((entry) =>
			item('journal', entry.id, {
				title: entry.data.title,
				summary: entry.data.excerpt ?? '',
				date: entry.data.date,
				project: entry.data.project,
				draft: entry.data.draft,
				explicit: entry.data.topics,
				body: entry.body,
			}),
		),
		...research.map((entry) =>
			item('research', entry.id, {
				title: entry.data.title,
				summary: entry.data.question ?? '',
				date: entry.data.date,
				project: entry.data.project,
				draft: entry.data.status === 'draft',
				explicit: entry.data.topics,
				body: entry.body,
			}),
		),
		...benchmarks.map((entry) =>
			item('benchmark', entry.id, {
				title: entry.data.title,
				summary: [
					entry.data.tokPerSec !== undefined && `${entry.data.tokPerSec} tok/s`,
					entry.data.score !== undefined && `score ${entry.data.score}`,
					entry.data.verdict,
				]
					.filter(Boolean)
					.join(' · '),
				date: entry.data.runDate,
				project: entry.data.project,
				draft: entry.data.draft,
				body: `${entry.data.model} ${entry.data.quant} ${entry.data.hardware} ${entry.data.method ?? ''}`,
			}),
		),
		...tools.map((entry) =>
			item('tool', entry.id, {
				title: entry.data.title,
				summary: entry.data.summary ?? '',
				date: entry.data.date,
				project: entry.data.project,
				draft: entry.data.draft,
				explicit: entry.data.topics,
				body: entry.body,
			}),
		),
		...projects.map((entry) =>
			item('project', entry.id, {
				title: entry.data.title,
				summary: entry.data.goal ?? '',
				date: entry.data.started,
				draft: entry.data.draft,
				body: entry.data.description,
			}),
		),
	].sort(newest((entry) => entry.date));
}

/** Other items connected to `self`: same project, or shared topics. Strongest first. */
export function related(self: Item, all: Item[], limit = 8): Item[] {
	const project = self.kind === 'project' ? self.id : self.project;
	return all
		.filter((other) => !(other.kind === self.kind && other.id === self.id))
		.map((other) => {
			const shared = other.topics.filter((topic) => self.topics.includes(topic)).length;
			const sameProject =
				project !== undefined && (other.project === project || (other.kind === 'project' && other.id === project));
			return { other, weight: shared + (sameProject ? 3 : 0) };
		})
		.filter(({ weight }) => weight > 0)
		.sort((a, b) => b.weight - a.weight || b.other.date.valueOf() - a.other.date.valueOf())
		.slice(0, limit)
		.map(({ other }) => other);
}

export interface TopicCount {
	key: string;
	count: number;
	kinds: Kind[];
}

/** Topics that have at least one item, most used first. */
export function countTopics(items: Item[]): TopicCount[] {
	const counts = new Map<string, TopicCount>();
	for (const entry of items) {
		for (const key of entry.topics) {
			const topic = counts.get(key) ?? { key, count: 0, kinds: [] };
			topic.count += 1;
			if (!topic.kinds.includes(entry.kind)) topic.kinds.push(entry.kind);
			counts.set(key, topic);
		}
	}
	return [...counts.values()].sort((a, b) => b.count - a.count || a.key.localeCompare(b.key));
}

// Used only if src/content/site/profile.yaml is missing.
const emptyProfile: CollectionEntry<'profile'>['data'] = {
	name: 'shiva.dev',
	tagline: undefined,
	bio: undefined,
	searchDescription: undefined,
	quote: undefined,
	since: undefined,
	email: undefined,
	facts: [],
	links: [],
};

/** Home-page singletons. A panel marked "hide on the live site" comes back undefined in a build. */
export async function getSite() {
	const [profile, now, rig, sheet, log] = await Promise.all([
		getEntry('profile', 'profile'),
		getEntry('now', 'now'),
		getEntry('hardwareRig', 'hardware-rig'),
		getEntry('cheatSheet', 'cheat-sheet'),
		getEntry('labLog', 'lab-log'),
	]);
	const shown = <T extends { draft: boolean }>(data: T | undefined) =>
		data && (DEV || !data.draft) ? data : undefined;
	return {
		profile: profile?.data ?? emptyProfile,
		now: shown(now?.data),
		rig: shown(rig?.data),
		sheet: shown(sheet?.data),
		log: shown(log?.data),
	};
}
