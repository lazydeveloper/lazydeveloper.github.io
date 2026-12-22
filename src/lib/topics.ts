// The fixed topic taxonomy. This is the only place topics are defined.
//
// Each topic is detected at build time by matching `patterns` against an
// item's title, summary and body. Authors can also tick topics by hand in
// Keystatic; the two sets are merged.
//
// To add a topic, add one entry here. Keep patterns specific: a pattern that
// matches most items (for example a bare "local") makes the topic useless.

export interface Topic {
	key: string;
	label: string;
	patterns: RegExp[];
}

export const TOPICS: Topic[] = [
	{ key: 'quantization', label: 'Quantization', patterns: [/\bquanti[sz](?:ation|ed|e|ing)\b/i, /\bQ[2-8]_(?:K_[SML]|0|1)\b/] },
	{ key: 'gguf', label: 'GGUF', patterns: [/\bGGUF\b/] },
	{ key: 'llama-cpp', label: 'llama.cpp', patterns: [/\bllama\.cpp\b/i] },
	{ key: 'qwen', label: 'Qwen', patterns: [/\bQwen[\w.-]*/i] },
	{ key: 'llama', label: 'Llama', patterns: [/\bLlama[- ]?\d[\w.-]*/i] },
	{ key: 'mistral', label: 'Mistral', patterns: [/\bMistral[\w.-]*/i] },
	{ key: 'phi', label: 'Phi', patterns: [/\bPhi-\d[\w.-]*/i] },
	{ key: 'vram', label: 'VRAM', patterns: [/\bVRAM\b/i] },
	{ key: 'throughput', label: 'Throughput', patterns: [/\btok(?:ens)?\/s\b/i, /\bthroughput\b/i, /\btokens per second\b/i] },
	{ key: 'long-context', label: 'Long context', patterns: [/\blong[- ]context\b/i, /\bKV[- ]cache\b/i, /\bcontext (?:length|window)\b/i] },
	{ key: 'rag', label: 'RAG', patterns: [/\bRAG\b/, /\bretrieval\b/i, /\bembeddings?\b/i] },
	{ key: 'agents', label: 'Agents / tool use', patterns: [/\bagents?\b/i, /\btool[- ](?:use|calling|calls?)\b/i, /\bfunction[- ]calling\b/i] },
	{ key: 'local-inference', label: 'Local inference', patterns: [/\blocal (?:inference|models?|LLMs?)\b/i, /\bon-device\b/i] },
	{ key: 'eval', label: 'Evaluation', patterns: [/\bevals?\b/i, /\bevaluat(?:ion|ed|ing|e)\b/i] },
	{ key: 'cpu', label: 'CPU inference', patterns: [/\bCPU[- ]only\b/i, /\bno GPU\b/i, /\bCPU inference\b/i] },
	{ key: 'apple-silicon', label: 'Apple Silicon', patterns: [/\bApple Silicon\b/i, /\bM-series\b/i, /\bM[1-5] (?:Pro|Max|Ultra)\b/] },
	{ key: 'fine-tuning', label: 'Fine-tuning', patterns: [/\bfine[- ]tun(?:e|ed|ing)\b/i, /\bLoRA\b/] },
];

const byKey = new Map(TOPICS.map((topic) => [topic.key, topic]));

export const getTopic = (key: string) => byKey.get(key);
export const topicLabel = (key: string) => byKey.get(key)?.label ?? key;

/** Keys of every topic whose patterns match the text. */
export function detectTopics(text: string): string[] {
	return TOPICS.filter((topic) => topic.patterns.some((pattern) => pattern.test(text))).map(
		(topic) => topic.key,
	);
}

/** Hand-picked topics first, then detected ones, without duplicates or unknown keys. */
export function mergeTopics(explicit: string[], text: string): string[] {
	return [...new Set([...explicit, ...detectTopics(text)])].filter((key) => byKey.has(key));
}

export interface TopicMatch {
	start: number;
	end: number;
	key: string;
}

/**
 * Where to highlight topics inside one run of text: the first match of each
 * topic not listed in `skip`, never overlapping, in reading order.
 */
export function findTopicMatches(text: string, skip: Set<string> = new Set()): TopicMatch[] {
	const found: TopicMatch[] = [];
	for (const topic of TOPICS) {
		if (skip.has(topic.key)) continue;
		let best: TopicMatch | undefined;
		for (const pattern of topic.patterns) {
			const match = pattern.exec(text);
			if (match && match[0] && (!best || match.index < best.start)) {
				best = { start: match.index, end: match.index + match[0].length, key: topic.key };
			}
		}
		if (best) found.push(best);
	}
	found.sort((a, b) => a.start - b.start || b.end - a.end);
	const kept: TopicMatch[] = [];
	for (const match of found) {
		if (kept.length === 0 || match.start >= kept[kept.length - 1].end) kept.push(match);
	}
	return kept;
}
