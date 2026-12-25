// @ts-check
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import { defineConfig } from 'astro/config';
import { readdirSync, readFileSync } from 'node:fs';

// The Keystatic admin UI (/keystatic) needs server routes, which static
// hosting cannot run. It and React are loaded only by `npm run dev`; the
// production build is fully static and ships no framework JavaScript.
const isDev = process.argv.includes('dev');

// Sitemap <lastmod>: each entry's own date, read from its front matter. A
// section index gets its newest entry's date, and the home page the newest
// date overall. Pages without a date (topics) are left without lastmod.
const DATE_FIELD = { journal: 'date', research: 'date', tools: 'date', benchmarks: 'runDate', projects: 'started' };
/** @type {Map<string, string>} */
const lastmod = new Map();
/** @param {string} path @param {string} date */
const bump = (path, date) => {
	const current = lastmod.get(path);
	if (current === undefined || current < date) lastmod.set(path, date);
};
for (const [section, field] of Object.entries(DATE_FIELD)) {
	const dir = new URL(`./src/content/${section}/`, import.meta.url);
	for (const file of readdirSync(dir)) {
		const text = readFileSync(new URL(file, dir), 'utf8');
		// Drafts are not built, so they must not move a section's date.
		if (/^(draft: true|status: draft)\s*$/m.test(text)) continue;
		const match = text.match(new RegExp(`^${field}:\\s*['"]?(\\d{4}-\\d{2}-\\d{2})`, 'm'));
		if (!match) continue;
		bump(`/${section}/${file.replace(/\.(mdoc|yaml)$/, '')}/`, match[1]);
		bump(`/${section}/`, match[1]);
		bump('/', match[1]);
	}
}

// https://astro.build/config
export default defineConfig({
	site: 'https://shiva.dev',
	integrations: [markdoc(), sitemap({
			// The resume site is a submodule served at /cv/, outside Astro's pages.
			customPages: ['https://shiva.dev/cv/'],
			serialize(item) {
				const date = lastmod.get(new URL(item.url).pathname);
				return date ? { ...item, lastmod: new Date(date).toISOString() } : item;
			},
		}),
		...(isDev ? [react(), keystatic()] : [])],
	redirects: {
		'/blog/': '/journal/',
	},
});
