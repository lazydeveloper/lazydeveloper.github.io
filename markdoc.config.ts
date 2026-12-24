import { component, defineMarkdocConfig } from '@astrojs/markdoc/config';

// Topic detection still runs at build time (src/lib/topics.ts) and feeds
// the sidebar Topics panel, Related panel and /topics/ pages — but post
// bodies are rendered plain: no <mark> highlights in the prose. The
// highlight transform was removed 2026-12-23; re-add a `text` node
// transform using findTopicMatches() to bring it back.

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
});
