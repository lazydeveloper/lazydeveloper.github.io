// Keystatic admin configuration: the source of truth for the content model.
// src/content.config.ts mirrors these fields for build-time validation, so a
// field added or renamed here must be changed there too.

import { collection, config, fields, singleton } from '@keystatic/core';
import { block } from '@keystatic/core/content-components';
import {
	HARDWARE,
	PROJECT_STATUSES,
	QUANTS,
	RESEARCH_STATUSES,
	TOOL_KINDS,
	TOOL_STATUSES,
} from './src/lib/options';
import { TOPICS } from './src/lib/topics';

const options = (values: readonly string[]) => values.map((value) => ({ label: value, value }));

const draft = fields.checkbox({
	label: 'Draft',
	description: 'Drafts appear in `npm run dev` only and are never built into the live site.',
	defaultValue: false,
});

const topics = fields.multiselect({
	label: 'Topics',
	description:
		'Optional. Topics are also detected automatically from the text; tick one here to force it.',
	options: TOPICS.map((topic) => ({ label: topic.label, value: topic.key })),
	defaultValue: [],
});

const project = fields.relationship({
	label: 'Project',
	description: 'The project this belongs to, if any.',
	collection: 'projects',
});

// Markdoc body. The two tags embed a record by ID, so editing the record
// updates every post that embeds it.
const content = (imageDir: string) =>
	fields.markdoc({
		label: 'Content',
		options: {
			image: {
				directory: `public/images/${imageDir}`,
				publicPath: `/images/${imageDir}/`,
			},
		},
		components: {
			'benchmark-table': block({
				label: 'Benchmark table',
				description: 'Shows one benchmark record, pulled live from the Benchmarks collection.',
				schema: {
					id: fields.relationship({ label: 'Benchmark', collection: 'benchmarks' }),
				},
			}),
			'tool-card': block({
				label: 'Tool card',
				description: 'Shows one tool or package, pulled live from the Tools collection.',
				schema: {
					id: fields.relationship({ label: 'Tool', collection: 'tools' }),
				},
			}),
		},
	});

const labelledList = (label: string, itemLabel: string) =>
	fields.array(
		fields.object({
			label: fields.text({ label: 'Label' }),
			value: fields.text({ label: 'Value' }),
		}),
		{ label, itemLabel: (props) => props.fields.label.value || itemLabel },
	);

const hideOnLiveSite = fields.checkbox({
	label: 'Hide on the live site',
	description: 'When ticked, this panel shows in `npm run dev` only.',
	defaultValue: false,
});

export default config({
	// Local mode: edits are written to the files in this repo. Commit and push to publish.
	storage: { kind: 'local' },
	ui: {
		brand: { name: 'shiva.dev' },
		navigation: {
			Writing: ['journal', 'research'],
			Records: ['benchmarks', 'tools', 'projects'],
			'Home page': ['profile', 'now', 'hardwareRig', 'cheatSheet', 'labLog'],
		},
	},
	collections: {
		journal: collection({
			label: 'Journal',
			slugField: 'title',
			path: 'src/content/journal/*',
			entryLayout: 'content',
			columns: ['title', 'date'],
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
				date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				draft,
				excerpt: fields.text({
					label: 'Excerpt',
					description: 'One or two sentences shown in lists and link previews.',
					multiline: true,
				}),
				topics,
				project,
				commands: fields.array(
					fields.object({
						label: fields.text({ label: 'Label', description: 'Short name, for example "Install llama.cpp".' }),
						command: fields.text({ label: 'Command', description: 'The exact command to copy, one line.' }),
					}),
					{
						label: 'Commands',
						description:
							'Install/run commands shown in the Commands tile on the right of the post. Only add commands you want promoted; leave empty to hide the tile.',
						itemLabel: (props) => props.fields.label.value || props.fields.command.value || 'Command',
					},
				),
				benchmarks: fields.array(
					fields.relationship({ label: 'Benchmark', collection: 'benchmarks' }),
					{
						label: 'Benchmarks',
						description: 'Benchmark records behind this post. Shown as a panel below the post; the records link back here.',
						itemLabel: (props) => props.value ?? 'Benchmark',
					},
				),
				content: content('journal'),
			},
		}),

		research: collection({
			label: 'Research',
			slugField: 'title',
			path: 'src/content/research/*',
			entryLayout: 'content',
			columns: ['title', 'status', 'date'],
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
				question: fields.text({
					label: 'Question',
					description: 'The question this research answers, in one sentence.',
					multiline: true,
				}),
				status: fields.select({
					label: 'Status',
					description: '"draft" is hidden on the live site.',
					options: options(RESEARCH_STATUSES),
					defaultValue: 'draft',
				}),
				date: fields.date({ label: 'Date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				topics,
				project,
				benchmarks: fields.array(
					fields.relationship({ label: 'Benchmark', collection: 'benchmarks' }),
					{
						label: 'Benchmarks',
						description: 'Benchmark records this research is based on.',
						itemLabel: (props) => props.value ?? 'Benchmark',
					},
				),
				repro: fields.url({
					label: 'Reproducibility link',
					description: 'Repository or scripts that reproduce the findings.',
				}),
				content: content('research'),
			},
		}),

		benchmarks: collection({
			label: 'Benchmarks',
			slugField: 'title',
			path: 'src/content/benchmarks/*',
			columns: ['title', 'runDate'],
			format: { data: 'yaml' },
			schema: {
				title: fields.slug({
					name: {
						label: 'Record name',
						description:
							'For example "Qwen3-8B Q5_K_M on RTX 4090". Never overwrite a published record: create a new run and set "Superseded by" on the old one.',
						validation: { isRequired: true },
					},
				}),
				model: fields.text({ label: 'Model', validation: { isRequired: true } }),
				engine: fields.text({ label: 'Engine', description: 'For example "llama.cpp b13171" or "Basalt v0.8.0".' }),
				quant: fields.select({ label: 'Quantization', options: options(QUANTS), defaultValue: 'Q4_K_M' }),
				hardware: fields.select({ label: 'Hardware', options: options(HARDWARE), defaultValue: HARDWARE[0] }),
				tokPerSec: fields.number({ label: 'Tokens per second', step: 0.1, validation: { min: 0 } }),
				ttftMs: fields.number({ label: 'Time to first token (ms)', step: 1, validation: { min: 0 } }),
				score: fields.number({ label: 'Score', step: 0.1, validation: { min: 0 } }),
				verdict: fields.text({ label: 'Verdict', description: 'A few words, for example "recommended".' }),
				method: fields.text({ label: 'Method', multiline: true }),
				runDate: fields.date({ label: 'Run date', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				rawResults: fields.url({ label: 'Raw results URL' }),
				supersededBy: fields.relationship({
					label: 'Superseded by',
					description: 'The newer run that replaces this record. Superseded records leave the leaderboard.',
					collection: 'benchmarks',
				}),
				project,
				draft,
			},
		}),

		tools: collection({
			label: 'Tools & packages',
			slugField: 'title',
			path: 'src/content/tools/*',
			entryLayout: 'content',
			columns: ['title', 'version'],
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({ name: { label: 'Name', validation: { isRequired: true } } }),
				summary: fields.text({ label: 'Summary', description: 'One line.', multiline: true }),
				kind: fields.select({ label: 'Kind', options: options(TOOL_KINDS), defaultValue: 'tool' }),
				status: fields.select({ label: 'Status', options: options(TOOL_STATUSES), defaultValue: 'active' }),
				version: fields.text({ label: 'Version' }),
				language: fields.text({ label: 'Language' }),
				install: fields.text({ label: 'Install command', description: 'For example "pip install my-package".' }),
				repo: fields.url({ label: 'Repository URL' }),
				date: fields.date({ label: 'Last updated', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				topics,
				project,
				draft,
				content: content('tools'),
			},
		}),

		projects: collection({
			label: 'Projects',
			slugField: 'title',
			path: 'src/content/projects/*',
			columns: ['title', 'status'],
			format: { data: 'yaml' },
			schema: {
				title: fields.slug({ name: { label: 'Title', validation: { isRequired: true } } }),
				goal: fields.text({ label: 'Goal', description: 'One sentence.', multiline: true }),
				status: fields.select({ label: 'Status', options: options(PROJECT_STATUSES), defaultValue: 'active' }),
				started: fields.date({ label: 'Started', defaultValue: { kind: 'today' }, validation: { isRequired: true } }),
				description: fields.text({
					label: 'Description',
					description:
						'Research, benchmarks, tools and posts join a project by picking it in their own "Project" field.',
					multiline: true,
				}),
				draft,
			},
		}),
	},

	singletons: {
		profile: singleton({
			label: 'Profile (About)',
			path: 'src/content/site/profile',
			format: { data: 'yaml' },
			schema: {
				name: fields.text({ label: 'Name', validation: { isRequired: true } }),
				tagline: fields.text({ label: 'Tagline', description: 'Shown next to the name in the top bar.' }),
				bio: fields.text({ label: 'Bio', multiline: true }),
				searchDescription: fields.text({
					label: 'Search description',
					description: 'Home page description for search results. Keep it under 160 characters. Empty means the bio is used.',
					multiline: true,
				}),
				quote: fields.text({ label: 'Quote', description: 'Optional pull quote under the bio.', multiline: true }),
				since: fields.text({ label: 'Since', description: 'For example "est. 2023".' }),
				email: fields.text({ label: 'Contact email' }),
				facts: labelledList('Facts', 'Fact'),
				links: fields.array(
					fields.object({
						label: fields.text({ label: 'Label' }),
						url: fields.text({ label: 'URL' }),
					}),
					{ label: 'Links', itemLabel: (props) => props.fields.label.value || 'Link' },
				),
			},
		}),
		now: singleton({
			label: 'Now',
			path: 'src/content/site/now',
			format: { data: 'yaml' },
			schema: {
				updated: fields.date({ label: 'Updated', defaultValue: { kind: 'today' } }),
				items: fields.array(fields.text({ label: 'Item' }), {
					label: 'What I am working on',
					itemLabel: (props) => props.value || 'Item',
				}),
				draft: hideOnLiveSite,
			},
		}),
		hardwareRig: singleton({
			label: 'Hardware rig',
			path: 'src/content/site/hardware-rig',
			format: { data: 'yaml' },
			schema: {
				items: labelledList('Machines', 'Machine'),
				note: fields.text({ label: 'Note', multiline: true }),
				draft: hideOnLiveSite,
			},
		}),
		cheatSheet: singleton({
			label: 'Local-model cheat sheet',
			path: 'src/content/site/cheat-sheet',
			format: { data: 'yaml' },
			schema: {
				rows: fields.array(
					fields.object({
						useCase: fields.text({ label: 'Use case' }),
						startWith: fields.text({ label: 'Start with' }),
						memory: fields.text({ label: 'VRAM / RAM' }),
						notes: fields.text({ label: 'Notes' }),
					}),
					{ label: 'Rows', itemLabel: (props) => props.fields.useCase.value || 'Row' },
				),
				draft: hideOnLiveSite,
			},
		}),
		labLog: singleton({
			label: 'Lab log',
			path: 'src/content/site/lab-log',
			format: { data: 'yaml' },
			schema: {
				entries: fields.array(
					fields.object({
						date: fields.date({ label: 'Date', defaultValue: { kind: 'today' } }),
						text: fields.text({ label: 'Entry', multiline: true }),
					}),
					{
						label: 'Entries',
						description: 'Terse and dated. Newest entries are shown first.',
						itemLabel: (props) => `${props.fields.date.value ?? ''} ${props.fields.text.value}`.trim() || 'Entry',
					},
				),
				draft: hideOnLiveSite,
			},
		}),
	},
});
