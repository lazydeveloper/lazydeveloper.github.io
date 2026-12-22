export interface Topic {
  key: string;
  label: string;
  patterns: RegExp[];
}

export const TOPICS: Topic[] = [
  { key: 'quantization', label: 'Quantization', patterns: [/\bquant(?:ization|ized|ise|ized)?\b/i, /\bQ[45]_K_M\b/, /\bQ4\b/, /\bQ5\b/] },
  { key: 'gguf', label: 'GGUF', patterns: [/\bGGUF\b/i] },
  { key: 'llama.cpp', label: 'llama.cpp', patterns: [/llama\.cpp/i] },
  { key: 'qwen', label: 'Qwen', patterns: [/\bQwen\b/i] },
  { key: 'llama', label: 'Llama', patterns: [/\bLlama\b/i] },
  { key: 'mistral', label: 'Mistral', patterns: [/\bMistral\b/i] },
  { key: 'phi', label: 'Phi', patterns: [/\bPhi-4\b/i] },
  { key: 'vram', label: 'VRAM', patterns: [/\bVRAM\b/i, /\bGB\b/] },
  { key: 'throughput', label: 'Throughput', patterns: [/tok\/s/i, /\bthroughput\b/i] },
  { key: 'long-context', label: 'Long context', patterns: [/long[- ]context/i, /\b128k\b/i, /\bKV cache\b/i] },
  { key: 'rag', label: 'RAG', patterns: [/\bRAG\b/i, /\bretrieval\b/i, /\bembedding/i] },
  { key: 'agents', label: 'Agents / tool use', patterns: [/\bagents?\b/i, /tool use/i, /function[- ]calling/i] },
  { key: 'local', label: 'Local inference', patterns: [/local/i] },
  { key: 'eval', label: 'Evaluation', patterns: [/benchmark/i, /\beval(?:uation)?\b/i, /measured/i] },
  { key: 'cpu', label: 'CPU inference', patterns: [/\bCPU\b/i, /no GPU/i] },
  { key: 'apple', label: 'Apple Silicon', patterns: [/M-series/i, /Apple Silicon/i] },
];

export const TOPIC_KEYS = TOPICS.map((t) => t.key);

export function topicByKey(key: string): Topic | undefined {
  return TOPICS.find((t) => t.key === key);
}

export function matchesTopic(text: string, topic: Topic): boolean {
  return topic.patterns.some((p) => {
    p.lastIndex = 0;
    return p.test(text);
  });
}

export function topicsFor(text: string): Topic[] {
  return TOPICS.filter((t) => matchesTopic(text, t));
}

export function topicKeysFor(text: string): string[] {
  return topicsFor(text).map((t) => t.key);
}
