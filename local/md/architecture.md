# Architecture

> System structure: stack, modules, data flow. Decisions here are the
> "why it is shaped this way" record; implementation detail lives in code.
> Indexed from [INDEX.md](INDEX.md).

---

## A-001 Stack

- **Astro 7**, static output. Content Layer API (`defineCollection` + glob
  loader).
- **Keystatic** (`@keystatic/core`, `@keystatic/astro`), **local mode only**:
  edit at `localhost:4321/keystatic`, content files in Git, commit to deploy.
- **React** only for Keystatic's admin UI — keep it out of the public site;
  use vanilla JS islands for sort/search/filter.
- **Markdoc** for content authoring; custom tags embed live data (see C-002).
- Deploy: static hosting (Cloudflare Pages / Netlify / GitHub Pages).
- Content is plain `.mdoc` files in Git — portable, no database, no lock-in.
- Source: `local/PROJECT_BRIEF.md` (decided before this log existed).

## A-002 Six modules over one content system

| Module | Purpose |
|---|---|
| **Home** | Dashboard aggregating everything — computed from collections, never edited directly |
| **Journal** | Narrative: opinions, tutorials, diaries |
| **Research** | Evidence: question → method → findings → reproducibility link |
| **Benchmarks** | Measurement records only: model, quant, hardware, numeric metrics |
| **Tools** | Shippable artifacts: repo, install command, version, status |
| **Projects** | Umbrella containers: goal, status, timeline of filed items |

Key distinction: **journal = story, research = evidence, benchmark = numbers,
tool = artifact, project = umbrella.** Link, don't copy.

### Projects assessment (2026-12-22)

Yes — the module makes sense, and it is the only one that is not a
content type. Journal, research, benchmarks, and tools are things you
*write*; a project is a *container* that groups them. It has no body of
its own: a YAML file with title, goal, status, and start date, plus a
timeline computed from every item that declares `project:`. Verified
2026-12-22: the sample project "Quantization on a single GPU" shows 8
filed members (2 journal, 1 research, 5 benchmarks) in its timeline.

- **Value:** it is the only cross-module view that is not topic-based.
  Topics group by keyword; a project groups by intent ("everything I
  did to answer this question"). It also gives the Related panel a
  second signal (shared project).
- **Risk:** it only earns its place if projects are real, multi-week
  efforts with several filed items. A project with one item is just a
  tag with extra steps. Keep the bar: create a project only when 3+
  items will plausibly file under it.
- **Cost:** near zero — one YAML file per project, one `project:`
  picker on each item. No new page types, no new fields on the project
  side (items declare, the project computes — A-004).
- **Not a duplicate of topics:** topics are auto-tagged keywords;
  project membership is a deliberate editorial choice. Both feed the
  Related panel, but they answer different questions.

## A-003 Build-time auto-tagging, no DOM scanning

- **Taxonomy:** fixed list in one place (`src/lib/topics.ts`, `TOPICS` —
  16 topics, each a key, a label, and regex `patterns`). To add a topic,
  add one entry there; keep patterns specific (a bare "local" matches
  everything and makes the topic useless).
- **Detection:** `detectTopics(text)` / `mergeTopics(explicit, text)` run
  at build time over title + summary + body. Hand-picked topics (Keystatic
  `topics:`) come first, detected ones are merged in, deduped, unknown
  keys dropped. `src/lib/content.ts` applies this to every item, so the
  sidebar "Topics · auto-tagged" panel, the Related panel, and the
  `/topics/` pages all read the same merged set.
- **No in-body highlights:** post bodies render plain. The Markdoc
  `text` transform that wrapped first mentions in `<mark>` was removed
  2026-12-23 (it interrupted reading and made prose look generated);
  detection still runs and feeds the panels above. The `Base.astro`
  script turns a sidebar chip click into the topic filter (highlight
  matching `[data-item]`s, dim the rest, show the topic banner).
- **No DOM scanning:** everything above happens at build time; the
  client script only toggles classes on click.
- **Relationships come from three sources:** explicit relationship
  fields, shared topics, project membership.

## A-004 Links are declared once, shown in both directions

- **The rule:** a link between two pages is written in exactly one place —
  on the page that "owns" the relationship. The other page computes its
  list by scanning for references to itself at build time. Never maintain
  both directions by hand.
- **Research ↔ Benchmarks:** the research note declares `benchmarks:`
  (array of record IDs, picked in Keystatic). The research page renders a
  "Benchmark records" panel from that array. The benchmark page scans all
  research notes for ones listing its ID (or embedding it via
  `<BenchmarkTable>`) and renders "Used in research". Edit a record once;
  both pages update on the next build.
- **Projects:** items declare `project:`; the project page filters all
  items by that field to build its timeline. Same one-way pattern.
- **Related panel:** computed from shared topics and project membership
  (`related()` in `src/lib/content.ts`) — no declaration at all.
- **Why:** one source of truth per link. Hand-maintaining both directions
  drifts: a record gets added to a note but the benchmark page is never
  updated, and the two pages disagree.

## A-005 Cross-module relationship map

Every relationship follows A-004: declared once on the narrative side,
computed in reverse on the record side. The record side never declares.

| Relationship | Declared on | Shown on | Status |
|---|---|---|---|
| Research → Benchmarks | research `benchmarks:` | research "Benchmark records"; benchmark "Used in research & journal" | done |
| Journal → Benchmarks | journal `benchmarks:` (or `<BenchmarkTable>` embed) | journal "Benchmark records"; benchmark "Used in research & journal" | done |
| Any item → Project | item `project:` | project timeline | done |
| Old run → New run | benchmark `supersededBy:` | old "superseded"; new "Replaces:" | done |
| Shared topics / project | — (computed) | Related panel, all detail pages | done |
| Journal → Research | journal `research:` (new field) | journal "Evidence"; research "Covered in journal" | possible |
| Benchmark → Tool | benchmark `tool:` (new field) | benchmark "Run with"; tool "Benchmarks run with this" | possible |
| Research → Tools | research `tools:` or `<ToolCard>` embed | research tools panel; tool "Used in research" | possible |
| Journal → Tools | journal `tools:` or `<ToolCard>` embed | journal tools panel; tool "Mentioned in journal" | possible |

- **Cost per new relationship:** one frontmatter field (schema +
  Keystatic picker) + one reverse scan on the target page + one panel.
  The benchmark page's `citing` scan is the template.
- **Not sensible:** record-side declarations (benchmark → journal,
  tool → project) — the record side computes, never declares; project →
  items (items declare their project); journal → journal series (a
  different feature, not a cross-module link).
