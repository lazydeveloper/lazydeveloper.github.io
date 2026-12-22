// @ts-check
import markdoc from '@astrojs/markdoc';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import { defineConfig } from 'astro/config';

// The Keystatic admin UI (/keystatic) needs server routes, which static
// hosting cannot run. It and React are loaded only by `npm run dev`; the
// production build is fully static and ships no framework JavaScript.
const isDev = process.argv.includes('dev');

// https://astro.build/config
export default defineConfig({
	site: 'https://shiva.dev',
	integrations: [markdoc(), sitemap(), ...(isDev ? [react(), keystatic()] : [])],
	redirects: {
		'/blog/': '/journal/',
	},
});
