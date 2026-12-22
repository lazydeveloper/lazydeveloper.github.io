# Content Model

> Collections, schemas, singletons, embed patterns. `keystatic.config.ts` is
> the source of truth; `src/content.config.ts` must mirror it exactly.
> Indexed from [INDEX.md](INDEX.md).

---

## C-001 Collections and singletons

**Collections:**

- **benchmarks** — model, quant (select: Q4_K_M, Q5_K_M, Q8_0…), hardware
  (select: RTX 4090, RTX 4070, M-series, CPU only), `tokPerSec`, `ttftMs`,
  `score` (all numeric), method, runDate, rawResults URL. No prose body.
- **research** — title (slug), question, status (draft/active/published/
  archived), topics (fixed taxonomy, checkbox), `project` relationship,
  `benchmarks` relationship array, Markdoc `content` for findings.
- **journal** — title (slug), date, draft flag, excerpt, topics, `project`
  relationship, `commands` (array of `{ label, command }`, optional),
  Markdoc content.
- **tools** — name, repo URL, install command, version, language, status,
  `project` relationship, Markdoc content.
- **projects** — title, goal, status (active/paused/shipped/archived),
  started, description. Members are computed in reverse (filter other
  collections by `project`) — never hand-maintain both directions.

**Singletons:** `profile` (about/links), `now` (current work), `hardwareRig`.

## C-002 Embed live data via Markdoc tags

Benchmarks live in their own records. Posts reference them by ID:

```md
## Results
<BenchmarkTable id="bench-qwen3-q5" />
```

`BenchmarkTable.astro` resolves the ID via `getEntry('benchmarks', id)` at
build time. Editing the record + redeploying updates every embedding post
without touching their prose. Same pattern: `<ToolCard id="localbench" />`.

## C-004 Journal `commands` frontmatter

- `commands` is an optional array of `{ label, command }` pairs on journal
  entries. `label` is a short name ("Run Q5_K_M on port 8080"); `command`
  is the exact one-line command to copy. Entries with no `command` are
  dropped at build time.
- The journal detail page passes `entry.data.commands` to `Entry`, which
  renders the **Commands tile** (`src/components/CommandTile.astro`) at the
  top of the right column. The tile renders nothing when the list is empty.
- Authored manually in frontmatter (or the Keystatic Commands array field),
  never extracted from the body — see D-004. Tools already have a single
  `install` field; the same tile could reuse it later.

## C-005 Linking a journal post to benchmark records

- **Authoring step (the only one):** tick the benchmark records in the
  post's **Benchmarks** field in Keystatic, or add `benchmarks:` (array
  of record IDs) to the frontmatter. Nothing else is needed.
- **What happens automatically:** the post renders a "Benchmark records"
  panel below the body (live leaderboard of the linked records), and
  each linked benchmark page lists the post under "Used in research &
  journal". The benchmark page is never edited by hand — see A-004.
- **Empty means hidden:** no `benchmarks` entries → no panel on either
  side. Same pattern as research notes (C-001, A-005).

## C-003 Never overwrite a published benchmark

Create a new run (`bench-qwen3-q5-v2`) and mark the old one superseded.
Embeds are pinned references; they change only when deliberately re-pointed.
