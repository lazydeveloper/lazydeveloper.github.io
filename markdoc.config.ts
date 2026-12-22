import { component, defineMarkdocConfig, Markdoc, nodes } from '@astrojs/markdoc/config';
import { findTopicMatches } from './src/lib/topics';

// Auto-tagging: wrap the first mention of each topic in a <mark>, at build
// time. Marks are never links; the page script turns a click into a filter.
// Text inside links and headings is left alone, and inline/fenced code is a
// different node type, so it is never touched.
const plainChildren = (tag: string) => ({
	transform(node: any, config: any) {
		const inner = { ...config, variables: { ...config.variables, noAutotag: true } };
		return new Markdoc.Tag(tag, node.transformAttributes(config), node.transformChildren(inner));
	},
});

export default defineMarkdocConfig({
	tags: {
		// {% benchmark-table id="record-id" /%}
		'benchmark-table': {
			render: component('./src/components/BenchmarkTable.astro'),
			selfClosing: true,
			attributes: { id: { type: String, required: true } },
		},
		// {% tool-card id="tool-id" /%}
		'tool-card': {
			render: component('./src/components/ToolCard.astro'),
			selfClosing: true,
			attributes: { id: { type: String, required: true } },
		},
	},
	nodes: {
		link: { ...nodes.link, ...plainChildren('a') },
		text: {
			...nodes.text,
			transform(node: any, config: any) {
				const content: string = node.attributes.content;
				if (!config.variables || config.variables.noAutotag) return content;
				// `seen` lives on the per-document variables object, so each topic
				// is marked once per document.
				const seen: Set<string> = (config.variables.autotagSeen ??= new Set());
				const matches = findTopicMatches(content, seen);
				if (matches.length === 0) return content;
				const parts: any[] = [];
				let cursor = 0;
				for (const match of matches) {
					seen.add(match.key);
					if (match.start > cursor) parts.push(content.slice(cursor, match.start));
					parts.push(
						new Markdoc.Tag('mark', { class: 'autotag', 'data-topic': match.key }, [
							content.slice(match.start, match.end),
						]),
					);
					cursor = match.end;
				}
				if (cursor < content.length) parts.push(content.slice(cursor));
				return parts;
			},
		},
	},
});
