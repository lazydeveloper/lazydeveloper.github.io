import rss from '@astrojs/rss';
import { getItems, getSite } from '../lib/content';

// Feed of journal entries and research notes.
export async function GET(context) {
	const { profile } = await getSite();
	const items = (await getItems()).filter((item) => item.kind === 'journal' || item.kind === 'research');
	return rss({
		title: profile.name,
		description: profile.bio ?? profile.tagline ?? '',
		site: context.site,
		customData: '<language>en</language>',
		items: items.map((item) => ({
			title: item.title,
			description: item.summary,
			pubDate: item.date,
			link: item.url,
		})),
	});
}
