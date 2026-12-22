# Project Brief — Personal AI Research Site (Astro + Keystatic)

> Handoff document generated from the planning conversation. Drop this file in the
> project root and paste the prompt at the bottom into your IDE agent (Cursor /
> Copilot / Claude Code / Windsurf) to start building. `index.html` in the same
> folder is a working prototype of the *look and feel only* — do not copy its
> structure; rebuild it properly in Astro.

## Goal

A dense, one-screen-feeling personal site for sharing AI research, benchmarks,
local-model work, tools and packages. Reference vibe: maraca.dev / old-school
personal homepages / Amazon-style density — lots of useful information visible
at a glance, system fonts, monospace, 1px rules, no hero sections, no wasted
whitespace. Users should not get bored: the page is a living dashboard.

## Modules (six views over ONE content system)

| Module | Purpose |
|---|---|
| **Home** | Dashboard aggregating everything: latest activity feed, research highlights, benchmark leaderboard, active projects, tools, topic index, lab log, "Now" panel. Computed from collections — never edited directly. |
| **Blog** | Narrative: opinions, tutorials, diaries. Links to research/benchmarks, does not duplicate their data. |
| **Research** | Evidence: question → method → findings → reproducibility link. Embeds benchmark records. |
| **Benchmarks** | Measurement records only: model, quant, hardware, numeric metrics, method, run date. Structured data, not prose. |
| **Tools** | Shippable artifacts: repo, install command, version, status. |
| **Projects** | Containers/journeys: goal, status, timeline of the research/benchmarks/tools/blog posts filed under them. |

Key distinction: **blog = story, research = evidence, benchmark = numbers,
tool = artifact, project = umbrella.** Link, don't copy.

## Stack (decided)

- **Astro 5**, static output. Content Layer API (`defineCollection` + glob loader).
- **Keystatic** (`@keystatic/core`, `@keystatic/astro`), **local mode only**
  (edit at `localhost:4321/keystatic`, files in Git, commit to deploy).
  GitHub mode only if remote editing is needed later.
- `astro add react markdoc` (React is only for Keystatic's admin UI — keep it
  out of the public site; use vanilla JS islands for sort/search/filter).
- Deploy: static hosting (Cloudflare Pages / Netlify / GitHub Pages).
- Content is plain `.mdoc` files in Git → portable, no database, no lock-in.

## Content model

Five collections + singletons. `keystatic.config.ts` is the source of truth;
`src/content.config.ts` must mirror it exactly.

- **benchmarks**: model, quant (select: Q4_K_M, Q5_K_M, Q8_0…), hardware
  (select: RTX 4090, RTX 4070, M-series, CPU only), `tokPerSec`, `ttftMs`,
  `score` (all numeric), method, runDate, rawResults URL. No prose body.
- **research**: title (slug), question, status (draft/active/published/archived),
  topics (fixed taxonomy, checkbox), `project` relationship, `benchmarks`
  relationship array, Markdoc `content` for findings.
- **blog**: title (slug), date, draft flag, excerpt, topics, project
  relationship, Markdoc content.
- **tools**: name, repo URL, install command, version, language, status,
  project relationship, Markdoc content.
- **projects**: title, goal, status (active/paused/shipped/archived), started,
  description. Members are computed in reverse (filter other collections by
  `project`) — never hand-maintain both directions.
- **Singletons**: `profile` (about/links), `now` (current work), `hardwareRig`.

## Killer feature: embed live data in posts (Markdoc custom tags)

Benchmarks live in their own records. Posts reference them by ID:

```md
## Results
<BenchmarkTable id="bench-qwen3-q5" />
```

`BenchmarkTable.astro` resolves the ID via `getEntry('benchmarks', id)` at
build time. Editing the record + redeploying updates every embedding post
without touching their prose. Same pattern: `<ToolCard id="localbench" />`.

**Versioning rule:** never overwrite a published benchmark record — create a
new run (`bench-qwen3-q5-v2`) and mark the old one superseded. Embeds are
pinned references; they change only when deliberately re-pointed.

## Auto-tagging & interlinking (decided: build-time, not DOM scanning)

- Fixed topic taxonomy in one place (quantization, GGUF, llama.cpp, Qwen,
  Llama, VRAM, throughput, long-context, RAG, agents, local inference, eval,
  CPU inference, Apple Silicon…).
- A shared `src/lib/topics.ts` detects topics from title + summary + body at
  build time and generates the topic index. Highlighting in rendered text is
  server-side; tags are `<mark>`, **never hyperlinks** — clicking a tag
  filters/highlights related items. Only internal content is scanned; links
  and `<code>` are never rewritten.
- Relationships come from three sources: explicit relationship fields,
  shared topics, project membership.

## Home dashboard layout (keep the prototype's density)

- Top bar: name, live clock, contact. Nav: Home / Blog / Research /
  Benchmarks / Tools / Projects + universal search.
- Left column: About, Now, Hardware rig, Quick links.
- Centre: Latest activity (mixed feed), Research highlights, Benchmark
  leaderboard table (sortable), Local-model cheat sheet.
- Right column: Tools & packages (copy-to-install), Projects in progress,
  Topic index, Lab log.
- Detail views (post reader, project timeline, full benchmark record) open
  in place or as routes via `getStaticPaths` — no framework SPA needed.
- Also add: RSS (`@astrojs/rss`), sitemap, Astro `<Image />`.

## Seed data (from prototype — replace with real data)

Posts: "Quantization is a trade, not a free lunch" (2026-12-12),
"Getting 60+ tok/s locally" (2026-11-28), "Local RAG, evaluated honestly"
(2026-11-09), "Small models, real tool use" (2026-10-21).
Benchmarks: Qwen3-8B Q5_K_M / RTX 4090 / 68.4 tok/s / 82.1;
Qwen3-8B Q4_K_M / 74.9 / 79.6; Llama-3.1-8B Q4_K_M / RTX 4070 / 41.2 / 76.8;
Mistral-7B Q4_K_M / M-series / 38.7 / 71.9; Phi-4 Q4_K_M / CPU / 9.8 / 69.4.
Tools: `localbench` (pip), `@yourhandle/quant-picker` (npx), `tokcalc` (cargo).

## Build order

1. Scaffold Astro + integrations; `keystatic.config.ts` + mirrored `content.config.ts`.
2. Migrate seed posts/benchmarks into Keystatic — validates the schema.
3. Components: `BenchmarkTable`, `ToolCard`, `PostCard`, `TopicIndex`, `Leaderboard`.
4. Home dashboard, then module list/detail routes with `getStaticPaths`.
5. `astro check` in CI; deploy static.

---

## Prompt to paste into your IDE agent

> Read `PROJECT_BRIEF.md` and `index.html` (prototype for look-and-feel only).
> Scaffold an Astro 5 + Keystatic (local mode) project implementing the brief:
> five collections + singletons with mirrored schemas, Markdoc custom tags
> `<BenchmarkTable>` and `<ToolCard>` that resolve records by ID at build
> time, build-time auto-tagging via a fixed topic taxonomy, and a dense
> one-screen home dashboard (left: about/now/rig; centre: latest feed +
> research + sortable benchmark leaderboard; right: tools, projects, topic
> index, lab log). Migrate the seed data listed in the brief. Keep the public
> site dependency-free except Keystatic's admin UI. Run `astro check` and
> report what you built, file by file.
