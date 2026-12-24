// Fixed choice lists shared by keystatic.config.ts (the admin form) and
// src/content.config.ts (build-time validation). Change them here only.

export const QUANTS = [
	'Q2_K',
	'Q3_K_M',
	'Q4_0',
	'Q4_K_S',
	'Q4_K_M',
	'Q5_K_S',
	'Q5_K_M',
	'Q6_K',
	'Q8_0',
	'F16',
	'NVFP4',
	'other',
] as const;

export const HARDWARE = ['RTX 5090', 'RTX 4090', 'RTX 4070', 'M-series', 'CPU only'] as const;

export const RESEARCH_STATUSES = ['draft', 'active', 'published', 'archived'] as const;
export const PROJECT_STATUSES = ['active', 'paused', 'shipped', 'archived'] as const;
export const TOOL_STATUSES = ['active', 'experimental', 'archived'] as const;
export const TOOL_KINDS = ['tool', 'package'] as const;
