// Helpers for the filter sidebar of the directory pages (layouts/Directory.astro).

/** Count the values of one field: the options of a facet, most common first. */
export function countValues(values: (string | undefined)[], label: (value: string) => string = (value) => value) {
	const counts = new Map<string, number>();
	for (const value of values) {
		if (value) counts.set(value, (counts.get(value) ?? 0) + 1);
	}
	return [...counts.entries()]
		.sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
		.map(([value, count]) => ({ value, label: label(value), count }));
}

/** Topic keys with the number of rows that carry them, most common first. */
export function countTopicKeys(lists: string[][]): [string, number][] {
	const counts = new Map<string, number>();
	for (const list of lists) {
		for (const topic of list) counts.set(topic, (counts.get(topic) ?? 0) + 1);
	}
	return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

/** "active" -> "Active". */
export const capitalize = (value: string) => value.charAt(0).toUpperCase() + value.slice(1);
