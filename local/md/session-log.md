# Session Log

> Chronological record. One entry per session (or per distinct chunk of work).
> Format: **ID · date · what happened · files changed · verified how**.
> Indexed from [INDEX.md](INDEX.md).

---

## S-001 2026-12-20 Network hosting for local models

- **What happened:** Changed all local model servers from loopback-only
  (`127.0.0.1`) to all-interfaces (`0.0.0.0`) so other LAN devices can reach
  them.
- **Files changed:**
  - `tools/llama.cpp/.../start-qwen4.ps1` — `--host` → `0.0.0.0`
  - `tools/llama.cpp/.../start-qwen4-unbound.ps1` — `--host` → `0.0.0.0`
  - `tools/llama.cpp/.../start-muse.ps1` — `--host` → `0.0.0.0`
  - `tools/llama.cpp/.../start-muse-1.5.ps1` — `--host` → `0.0.0.0`
  - `tools/basalt-v0.8.0-windows-x64/basalt_config.json` — added
    `"host": "0.0.0.0"` to `server` block
- **Verified:** Grep confirmed no `127.0.0.1` host values remain in the four
  scripts; Basalt config parsed with `ConvertFrom-Json` → host `0.0.0.0`,
  port `8080`.
- **Open follow-ups:** Firewall rule for `8080` (Q-002); Basalt `api-key`
  (Q-001).

## S-002 2026-12-21 Astro dev server

- **What happened:** Started the Astro dev server so the site under
  construction could be reviewed in the browser.
- **Command:** `npm run dev -- --host 0.0.0.0 --port 4321` (detached
  background process).
- **Verified:** Server reported ready; `Invoke-WebRequest` to
  `http://127.0.0.1:4321/` returned HTTP 200 (98,147 bytes).
- **URLs:** Local `http://localhost:4321/` · Network
  `http://192.168.1.206:4321/`.

## S-003 2026-12-21 Documentation system

- **What happened:** Created the `local/md/` documentation system: primary
  `INDEX.md` plus ten purpose files, backfilled with the work from S-001 and
  S-002 and the decisions from `local/PROJECT_BRIEF.md`.
- **Files created:** `local/md/INDEX.md`, `decisions.md`, `session-log.md`,
  `tasks.md`, `architecture.md`, `content-model.md`, `commands.md`,
  `models-servers.md`, `open-questions.md`, `parked.md`, `design.md`.
- **Verified:** All 26 anchor links in `INDEX.md` resolve to headings in
  their target files (checked with a GitHub-slug script).

## S-004 2026-12-21 Disclaimer bar (maraca.dev pattern)

- **What happened:** Replaced the dev-only devbar with maraca.dev's
  research-preview disclaimer bar, using the site's own text. Always visible,
  no link.
- **Files changed:**
  - `src/layouts/Base.astro` — `.disclaimer-bar` markup under the topbar
  - `src/styles/global.css` — `.disclaimer-bar` / `.disclaimer-inner` /
    `.disclaimer-badge` styles copied from maraca.dev's `styles.css`
- **Verified:** Dev server serves the bar (HTTP 200); `npm run build`
  succeeds and `dist/index.html` contains the disclaimer bar and no devbar.

## S-005 2026-12-21 Dynamic hero band

- **What happened:** Made the hero band dynamic. New `HeroBand` component
  renders the intro (heading, bio, social hyperlinks) from the `profile`
  singleton; `Base.astro` shows it on every page by default (`hero={false}`
  opts out). Home renders its own `HeroBand` with the quickstart card as the
  right slot. Replaced the old pitch/install-block hero; install block
  deferred for later.
- **Files changed:**
  - `src/components/HeroBand.astro` (new)
  - `src/layouts/Base.astro` — `hero` prop, default `<HeroBand />`
  - `src/pages/index.astro` — `hero={false}`, quickstart as slot
  - `src/styles/global.css` — `.hero-socials` / `.hero-social`
  - `src/content/site/profile.yaml` — new bio text
- **Verified:** Dev server: `/`, `/blog/`, `/benchmarks/`, and a research
  detail page each return 200 with exactly one hero band; quickstart card
  only on home; 4 social links everywhere. `npm run build` succeeds;
  `npm run check` reports 0 errors.

## S-006 2026-12-21 Stats ribbon: linked counts

- **What happened:** Upgraded the home stats ribbon to the maraca.dev
  pattern: counts are now links to their sections. Extra items ("best
  score", "runs with raw results", "latest run") were added, then removed
  the same day — they read as meaningless numbers while the records are
  still draft samples.
- **Files changed:**
  - `src/pages/index.astro` — ribbon markup: `<a class="ribbon-item">`
    counts only
  - `src/styles/global.css` — `a.ribbon-item` link/hover styles
- **Verified:** Dev server home returns 200 with linked counts and none of
  the three removed items; `npm run build` succeeds; `npm run check`
  reports 0 errors.

## S-007 2026-12-21 Rename blog to journal

- **What happened:** Renamed the blog section to **Journal** everywhere in
  the live site: collection, content folder, routes, nav, ribbon, RSS,
  Keystatic, and webmanifest. `/blog/` redirects to `/journal/`.
- **Files changed:**
  - `src/content/blog/` → `src/content/journal/`,
    `src/pages/blog/` → `src/pages/journal/`
  - `src/content.config.ts`, `src/lib/content.ts` (`getJournal`, `Kind`,
    `KIND_PATH`), `src/layouts/Base.astro`, `src/pages/index.astro`,
    `src/pages/rss.xml.js`, `keystatic.config.ts`, `astro.config.mjs`
    (redirect), `public/site.webmanifest`
- **Verified:** No `blog`/`Blog` references remain in `src/` or
  `keystatic.config.ts`; dev server serves `/journal/` and a journal entry
  with 200, `/blog/` redirects; `npm run build` succeeds; `npm run check`
  reports 0 errors.

## S-008 2026-12-21 Home journal block (maraca.dev Programs pattern)

- **What happened:** Added a full-width Journal block as the first block
  after the stats ribbon, in the maraca.dev "Runnable Rattle Programs"
  style: heading + "View all N →", 6 compact rows (mono title, date,
  draft pill, one-line excerpt, topic keyword pills, right-aligned
  reading time / topic count). Created 10 dummy journal entries (all
  `draft: true`) so the block can be reviewed in dev.
- **Files changed:**
  - `src/components/JournalRow.astro` (new)
  - `src/pages/index.astro` — journal block above the two-column grid
  - `src/styles/global.css` — `.kw-inline-list` / `.kw-pill` (maraca CSS)
  - `src/content/journal/*.mdoc` — 10 dummy entries
- **Verified:** Dev server home returns 200 with 6 rows, 21 topic pills,
  "View all 12 →"; journal list and entry pages return 200; `npm run
  build` succeeds; `npm run check` reports 0 errors. Note: the dev server
  needed a restart after the blog→journal folder rename (stale content
  cache caused `UnknownContentCollectionError` on new entries).

## S-009 2026-12-21 Detail banner (maraca.dev package banner)

- **What happened:** Detail pages now show a maraca.dev-style green
  package banner instead of the hero band: breadcrumb on top, mono title
  with gold version/date and label badges beside it, description below.
  Applied to all five detail types via the shared `Entry` layout.
- **Files changed:**
  - `src/layouts/Entry.astro` — banner markup, `hero={false}`, `ver` prop
  - `src/layouts/Base.astro` — `banner` slot above `<main>`
  - `src/styles/global.css` — `.pkg-banner*` / `.breadcrumb` /
    `.banner-proof-badge` (maraca CSS)
  - `src/pages/{journal,tools,benchmarks,research,projects}/[id].astro`
    — pass `ver`
- **Verified:** Journal, benchmark, and tool detail pages return 200 with
  banner and no hero; list pages keep the hero; `npm run build` succeeds;
  `npm run check` reports 0 errors.

## S-010 2026-12-21 Journal list page (maraca Programs directory)

- **What happened:** Rebuilt `/journal/` in the maraca.dev Programs
  directory layout: header + intro, left filter sidebar (Entry Type,
  Status, Keywords), results bar with sort select, and full list rows.
  No hero band, no banner. Filters and sorting are client-side.
- **Files changed:**
  - `src/pages/journal/index.astro` — rewritten on `Base` with
    `hero={false}`; sidebar, results bar, inline filter/sort script
  - `src/components/JournalListRow.astro` — new full list-row component
  - `src/styles/global.css` — `.dir-*` / `.filter-*` / `.results-*` /
    `.list-row*` (maraca CSS)
- **Verified:** Dev returns 200 with 12 rows, "Showing 12 entries", no
  hero/banner markup; `npm run build` succeeds; `npm run check` reports
  0 errors. Other list pages still use the old `List` layout.

## S-011 2026-12-21 Commands tile on journal posts (manual frontmatter)

- **What happened:** Journal posts can now promote install/run commands
  in a right-column "Commands" tile (maraca Install tile pattern), with
  a copy button per command. Manual frontmatter only — no auto-extraction
  from the body, so only curated, copy-safe commands appear.
- **Files changed:**
  - `src/content.config.ts` — `commands: [{ label, command }]` on journal
  - `keystatic.config.ts` — matching Commands array field
  - `src/components/CommandTile.astro` — new tile, renders nothing when empty
  - `src/layouts/Entry.astro` — `commands` prop, tile first in the aside
  - `src/pages/journal/[id].astro` — passes `entry.data.commands`
  - `src/styles/global.css` — `.cmd-tile-*` / `.cmd-bar-light` styles
  - `src/content/journal/qwen3-8b-q5-vs-q4-on-rtx-4090.mdoc` — demo commands
- **Verified:** Dev 200 with tile + both commands on the demo post; tile
  absent on a post without commands; `npm run build` succeeds;
  `npm run check` reports 0 errors.

## S-012 2026-12-21 Remove Facts panel from detail pages

- **What happened:** Removed the right-column Facts panel (project /
  published / status / version / record id / embed rows) from all five
  detail types. The `facts` slot is gone from `Entry.astro`; the right
  column now starts with the Commands tile, then Topics and Related.
- **Files changed:**
  - `src/layouts/Entry.astro` — removed `facts` slot rendering
  - `src/pages/{journal,tools,benchmarks,research,projects}/[id].astro`
    — removed the `<dl class="kv" slot="facts">` blocks
- **Verified:** Dev 200 on the journal demo post with no Facts panel;
  Commands, Topics, and Related panels still render; `npm run build`
  succeeds; `npm run check` reports 0 errors.

## S-013 2026-12-22 Journal → Benchmarks relationship

- **What happened:** Journal posts can now declare `benchmarks:` (record
  IDs, picked in Keystatic). The journal page renders a "Benchmark
  records" panel below the post; the benchmark page's reverse scan now
  covers journal posts too, under "Used in research & journal". Same
  one-way pattern as research → benchmarks (A-004); full map recorded
  as A-005.
- **Files changed:**
  - `src/content.config.ts` — `benchmarks: strings` on journal
  - `keystatic.config.ts` — Benchmarks relationship array on journal
  - `src/pages/journal/[id].astro` — "Benchmark records" panel
  - `src/pages/benchmarks/[id].astro` — `citing` scan extended to journal
  - `src/content/journal/qwen3-8b-q5-vs-q4-on-rtx-4090.mdoc` — demo links
- **Verified:** Dev 200 both directions: journal shows the records
  panel; benchmark page links back to the journal post; a post without
  `benchmarks` shows no panel; `npm run build` succeeds;
  `npm run check` reports 0 errors.

## S-014 2026-12-22 Banner byline for journal/research

- **What happened:** Moved the date off the gold `ver` slot on journal
  and research banners. They now render a muted byline under the title
  row ("Published <date> · <minutes> min read"); tools, benchmarks, and
  projects keep the gold `ver`.
- **Files changed:**
  - `src/layouts/Entry.astro` — `byline` prop, `.pkg-banner-byline`
  - `src/styles/global.css` — `.pkg-banner-byline` style
  - `src/pages/journal/[id].astro`, `src/pages/research/[id].astro` —
    compute and pass `byline` instead of `ver`
- **Verified:** Dev 200: journal and research show the byline and no
  gold `ver`; benchmark page keeps the gold `ver` and has no byline;
  `npm run build` succeeds; `npm run check` reports 0 errors.

## S-015 2026-12-22 Performance summary card (maraca pattern, no tabs)

- **What happened:** Journal and research pages now show a compact
  "⚡ Performance" card right after the post body — best linked record
  by score (model, quant, tok/s, TTFT, score, verdict, hardware) with
  an anchor link to the full "Benchmark records" table below. Adopts
  maraca.dev's teaser-then-detail pattern without its tabs (D-007).
- **Files changed:**
  - `src/components/PerformanceSummary.astro` — new card component
  - `src/pages/journal/[id].astro`, `src/pages/research/[id].astro` —
    render the card; `id="benchmark-records"` on the table panel
  - `src/styles/global.css` — `.perf-summary*` styles
- **Verified:** Dev 200: journal demo post shows the card with the
  Q5_K_M record (68.4 tok/s) and the anchor link/target; research page
  shows the card; a post without `benchmarks` shows neither;
  `npm run build` succeeds; `npm run check` reports 0 errors.

## S-016 2026-12-22 Projects module assessment + handoff

- **What happened:** Assessed whether the Projects module makes sense.
  Verdict: yes — it is the only container module (not a content type);
  items declare `project:`, the project page computes a timeline.
  Verified the sample project renders 8 filed members. Assessment
  recorded under A-002 in `architecture.md`.
- **Handoff:** End-of-day state documented in `INDEX.md` (see
  "Where we are" section) so the next session can resume without
  re-deriving context. No code changes this session chunk.

## S-017 2026-12-22 Research card block on the home page

- **What happened:** Replaced the thin "Research highlights" compact-row
  panel with a full-width Research block of cards (up to 4), each
  showing the note's key parameters: title, status pill, date, the
  research question, linked benchmark records (count, best score,
  tok/s), project, and topic pills. The left column now holds only the
  benchmark leaderboard.
- **Files changed:**
  - `src/components/ResearchCard.astro` — new card component
  - `src/pages/index.astro` — Research block after Journal; removed
    the "Research highlights" DirectoryPanel
  - `src/styles/global.css` — `.research-grid` / `.research-card*`
- **Verified:** Dev 200: 2 cards render with question, "2 benchmark
  records", best score 82.1, project name; old panel gone; `npm run
  build` succeeds (first attempt hit a transient Windows `dist` file
  lock, retry passed); `npm run check` reports 0 errors.

## S-018 2026-12-22 Trim the home page

- **What happened:** Removed from the home page: Tools & packages
  DirectoryPanel, Projects in progress DirectoryPanel, and the
  Now / Hardware rig / Local-model cheat sheet / Lab log
  home-columns block. The home page now shows only Journal, the full
  sortable Benchmark leaderboard, Research cards, and Browse by
  topic. The singletons (now/rig/sheet/log) and the tools/projects
  list panels are gone from the home page; the stats ribbon still
  links to /tools/ and /projects/, and the hero quickstart still
  uses the first tool with an install command.
- **Files changed:**
  - `src/pages/index.astro` � removed the two DirectoryPanels and
    the home-columns block; dropped now-unused imports/helpers
    (`CompactRow`, `DirectoryPanel`, `getSite`, `getItems` kept for
    TopicTiles, `shortDate`, `members`, `logEntries`, `now`/`rig`/
    `sheet`/`log` destructure)
- **Verified:** `npm run check` 0 errors; `npm run build` passes;
  dev home heading order is Journal ? Benchmark leaderboard � full
  table ? Research ? Browse by topic.

## S-019 2026-12-22 Leaderboard to the top of the home page

- **What happened:** Moved the full sortable "Benchmark leaderboard �
  full table" Panel from under Journal to the top of the home page,
  above Journal. Home order is now: Benchmark leaderboard ? Journal ?
  Research ? Browse by topic.
- **Files changed:** `src/pages/index.astro` � moved the Panel block;
  Journal section gained `margin-top:26px` for spacing.
- **Verified:** `npm run check` 0 errors; dev home heading order
  confirmed.

## S-020 2026-12-22 Uniform leaderboard header on the home page

- **What happened:** The home leaderboard used `Panel` (bordered
  header bar with a muted tag), which looked different from the
  other home blocks. Replaced it with the same `.dir-panel-head`
  pattern as Journal/Research: title left, "View all records ?"
  link right, and the "click a column header to sort" hint as a
  small muted line under the head. The table now sits in a
  `.pkg-list` card with a `.table-scroll` wrapper for horizontal
  scrolling on narrow screens. `Panel` import removed from
  `index.astro` (no longer used there).
- **Files changed:**
  - `src/pages/index.astro` � leaderboard section reworked
  - `src/styles/global.css` � added `.table-scroll`
- **Verified:** `npm run check` 0 errors; dev markup shows
  `dir-panel-title` "Benchmark leaderboard" and no `class="panel"`
  on the home page.

## S-021 2026-12-22 Recalled the live-embed feature (C-002)

- **What happened:** User asked about the earlier discussion of
  dynamically updating post content without editing the post.
  Confirmed from the record: C-002 (Markdoc tags `{% benchmark-table
  id="..." /%}` and `{% tool-card id="..." /%}`), wired in
  `markdoc.config.ts`, implemented in `BenchmarkTable.astro` /
  `ToolCard.astro`, and already used by the quantization research
  note. Also restated the A-004 frontmatter version (benchmarks:
  panel + PerformanceSummary) and the build-time caveat. No code
  changes.

## S-022 2026-12-22 Commit the Astro migration

- **What happened:** Committed the entire migration as one commit on
  `feature/astro-migration`: `810c504` "Migrate site from Hugo to
  Astro (AI research journal)" � 5,329 files changed (Hugo site and
  theme removed; Astro 7 + Markdoc + Keystatic site, deploy workflow,
  and `local/md/` docs added). Working tree clean afterwards.
- **Note:** Commit is local only; not pushed.
