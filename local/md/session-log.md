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

## S-023 2026-12-22 Switch --sans to self-hosted Open Sans

- **What happened:** Replaced the system-only `--sans` stack with
  self-hosted Open Sans via `@fontsource/open-sans` (latin subset,
  weights 400/400-italic/600/700/800), imported in `Base.astro`.
  `--sans` now leads with `'Open Sans'` and keeps the system stack
  as fallback. Mono stack unchanged. Every visitor now sees the
  same body font instead of Segoe UI / San Francisco / Roboto.
- **Files changed:**
  - `package.json` / `package-lock.json` � added `@fontsource/open-sans`
  - `src/layouts/Base.astro` � five Fontsource imports
  - `src/styles/global.css` � `--sans` leads with `'Open Sans'`
- **Verified:** `npm run check` 0 errors; dev serves all five
  `@font-face` rules (400, 600, 700, 800 + italic) and the updated
  `--sans` stack.

## S-024 2026-12-22 Journal row titles to Open Sans

- **What happened:** Home journal row titles (`.pkg-name` in
  `JournalRow.astro`) changed from `--mono` to `--sans` (Open Sans),
  keeping weight 700 and 14px. Banner titles stay mono; research
  card titles still mono (pending decision). `.pkg-name` is also
  used by `CompactRow.astro`, so it changes there too.
- **Files changed:** `src/styles/global.css` � `.pkg-name`
  `font-family: var(--sans)`.
- **Verified:** `npm run check` 0 errors; dev home renders journal
  rows and the served CSS shows `.pkg-name` using `--sans`.

## S-025 2026-12-22 Switch --mono to self-hosted Fantasque Sans Mono

- **What happened:** Replaced the system-only `--mono` stack with
  self-hosted Fantasque Sans Mono via `@fontsource/fantasque-sans-mono`
  (latin subset, weights 400/400-italic/700/700-italic), imported in
  `Base.astro`. `--mono` now leads with `'Fantasque Sans Mono'` and
  keeps the system mono stack as fallback. Affects banner titles,
  tables, code, badges, and research card titles.
- **Files changed:**
  - `package.json` / `package-lock.json` � added `@fontsource/fantasque-sans-mono`
  - `src/layouts/Base.astro` � four Fontsource imports
  - `src/styles/global.css` � `--mono` leads with `'Fantasque Sans Mono'`
- **Verified:** `npm run check` 0 errors; dev serves both weights
  (400, 700) and the updated `--mono` stack.

## S-026 2026-12-22 Journal row titles back to mono (Fantasque)

- **What happened:** Reverted S-024: home journal row titles
  (`.pkg-name`) go back to `--mono` (now Fantasque Sans Mono),
  weight 700, 14px. The Open Sans trial for journal rows was
  dropped; Open Sans remains the body/`--sans` font.
- **Files changed:** `src/styles/global.css` � `.pkg-name`
  `font-family: var(--mono)`.
- **Verified:** `npm run check` 0 errors; dev home CSS shows
  `.pkg-name` using `--mono`.

## S-027 2026-12-22 Open Sans for all titles except the banner

- **What happened:** All non-banner titles now use `--sans` (Open
  Sans). Switched `.pkg-name` (journal rows), `.research-card-title`,
  `.pkg-name-lg` (journal directory rows), and `.topic-name` (topic
  tiles) from `--mono` to `--sans`, keeping sizes/weights. Section
  heads (`.dir-panel-title`, incl. Benchmark leaderboard) already
  used `--sans`. The banner title (`.pkg-banner-name`) stays
  `--mono` (Fantasque Sans Mono), as do all data/metadata: tables,
  dates, scores, pills, code.
- **Files changed:** `src/styles/global.css` � four title classes.
- **Verified:** `npm run check` 0 errors; dev CSS shows the four
  classes on `--sans` and `.pkg-banner-name` still on `--mono`.

## S-028 2026-12-22 Homepage polish: link text, research title color, hover underlines, stat font

- **What happened:** Four homepage tweaks. (1) "All topics" →
  "View all topics" in `index.astro`. (2) Research card titles
  `.research-card-title` switched from `var(--ink)` (near-black)
  to `var(--link)` (dark green) to match Journal titles.
  (3) Hover underline: the global `a:hover` already underlines,
  but `.compact-row` suppressed it with `!important`; added
  `.compact-row:hover .pkg-name` and `.topic-tile:hover
  .topic-name` underline rules (research card titles are real
  `<a>`s and already underlined). (4) Journal row right-side
  stats `.row-stat-primary` / `.row-stat-sub` switched from
  `--mono` to `--sans` (Open Sans).
- **Files changed:** `src/pages/index.astro`, `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors; dev HTML shows "View all
  topics" (no bare "All topics") and all four CSS rules in the
  inlined styles.

## S-029 2026-12-22 Sort hint to the right of the leaderboard head; nav "Apps" → "Tools"

- **What happened:** (5) Moved "Click a column header to sort."
  from a standalone paragraph under the Benchmark leaderboard
  head into the head row itself, right-aligned in a new
  `.dir-panel-head-right` flex group beside "View all records →"
  — no empty space between the title and the table. (6) Renamed
  the header nav entry from "Apps" to "Tools" (href `/tools/`
  unchanged), resolving the nav-vs-code naming inconsistency
  flagged earlier.
- **Files changed:** `src/pages/index.astro`, `src/layouts/Base.astro`,
  `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors; dev HTML shows the hint
  as a span inside `.dir-panel-head-right` and the nav rendering
  "Tools" with no "Apps".

## S-030 2026-12-22 Home journal row stats match /journal/ list; nav order; hero only on home

- **What happened:** (7) Home `JournalRow` right-side stats now
  use the `/journal/` list pattern: `.row-stats-stack` /
  `.row-metric` with `<strong>{n}</strong> min read` and
  `<strong>{n}</strong> topics` — bold number, plain text, no
  Read button. `.row-metric strong` stays `--mono` on the list
  page; a `.compact-row-right .row-metric strong` override keeps
  the home numbers in Open Sans. (Nav) Header order changed to
  Journal, Research, Benchmarks, Tools, Projects. (Hero) The
  four section indexes (research, benchmarks, tools, projects)
  render through `List.astro`, which passed no `hero` prop, so
  they got the default hero band; added `hero={false}` in
  `List.astro` — one fix for all four. Home keeps its own hero
  slot; `/journal/` already had `hero={false}`.
- **Files changed:** `src/components/JournalRow.astro`,
  `src/styles/global.css`, `src/layouts/Base.astro`,
  `src/layouts/List.astro`.
- **Verified:** `npm run check` 0 errors; dev HTML shows no
  `<section class="hero-band">` on any of the five section
  pages, nav order Journal > Research > Benchmarks > Tools >
  Projects, and home rows rendering `row-stats-stack` /
  `row-metric` / `<strong>` numbers (dev injects
  `data-astro-source-*` attributes between tags, so naive
  `<strong>\d+</strong>` regexes miss — verified by dumping the
  block directly).

## S-031 2026-12-22 Topbar: remove brand icon and clock, enlarge the name

- **What happened:** Removed the `.brand-mark` SVG icon before
  the site name and the live New York clock (markup, its
  `setInterval` script, and the now-unused `.brand-mark` /
  `.brand-text` CSS). The name (`.brand-word`) grew from 18px
  to 24px so it reads as the topbar's anchor.
- **Files changed:** `src/layouts/Base.astro`, `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors; dev HTML has no
  `brand-mark` or `id="clock"`, and `.brand-word` is 24px.

## S-032 2026-12-22 Brand name changed to "Shiva.dev"

- **What happened:** `profile.name` in `src/content/site/profile.yaml`
  changed from `Shiva` to `Shiva.dev`. The topbar brand renders
  `profile.name`, so the logo text updates everywhere; page
  titles (`{title} · {profile.name}`) follow automatically.
- **Files changed:** `src/content/site/profile.yaml`.
- **Verified:** `npm run check` 0 errors; dev HTML shows
  `Shiva.dev` in `.brand-word` and in the `<title>`.

## S-033 2026-12-22 Topbar search field halved

- **What happened:** `.topbar-search` max-width reduced from
  470px to 235px (flex basis 260px → 200px so it still fits
  comfortably on narrower screens).
- **Files changed:** `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors; dev CSS shows
  `.topbar-search` at `max-width: 235px`.

## S-034 2026-12-22 Topbar search centered

- **What happened:** The topbar row is now brand (left, `flex:
  1 1 0`), search (centered, fixed 235px), nav (right,
  `flex: 1 1 0`, `justify-content: flex-end`). Equal flex
  growth on both sides keeps the search visually centered
  regardless of brand/nav widths. The ≤900px rule still drops
  the search to a full-width row below.
- **Files changed:** `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors; dev CSS shows all
  three flex rules.

## S-035 2026-12-22 Home hero heading updated

- **What happened:** Home hero heading set via the `heading`
  prop on `HeroBand`: "I'm Shiva, a developer building my way
  into AI." (The default profile-derived heading is unchanged
  for any other page using `HeroBand`.)
- **Files changed:** `src/pages/index.astro`.
- **Verified:** `npm run check` 0 errors; dev HTML renders the
  new heading in `.hero-heading` (apostrophe HTML-escaped as
  `&#39;`).

## S-036 2026-12-23 First real content: 3 tools + 6 journal entries, old dummies removed

- **What happened:** Replaced all 12 dummy journal entries with
  six real, published (`draft: false`) posts, written in plain
  first-person English from verified facts (research agent,
  primary sources): (1) What is Rattle, and why does it exist?
  (2) Rattle vs Rust (3) Running a model locally with llama.cpp
  (4) Basalt — the Blackwell-only inference engine (5) llama.cpp
  vs Basalt (6) NVIDIA open models — Cosmos 3 and Nemotron.
  Created three matching tool entries (rattle, llama-cpp,
  basalt) with install commands, embedded via
  `{% tool-card %}` in the posts; posts carry `commands:` tiles.
  Honesty flags baked in: Rattle original is unmaintained
  (Foundation fork has the only prebuilt installers), maraca is
  unofficial, Basalt is Blackwell-only so it cannot run on the
  author's RTX 4090 (Ada), NVIDIA Nemotron licenses unverified
  and the Dec 2026 quote was Kari Briski, not Huang. Hero
  quickstart pinned to `localbench` so the new tools (dated
  today) don't hijack it.
- **Files changed:** 6 new `src/content/journal/*.mdoc`, 3 new
  `src/content/tools/*.mdoc`, 12 dummy journal files deleted,
  `src/pages/index.astro` (heroTool pin).
- **Verified:** `npm run check` 0 errors; `npm run build` 25
  pages; all 6 posts + 3 tools + `/journal/` + home return 200;
  tool-card embeds and commands tiles render; home shows all 6
  rows; old dummies absent from `dist`.
- **Still sample data (not touched):** research notes, benchmark
  records, and the site singletons (hardware-rig, now, etc.) are
  still `draft: true` placeholders — they stay hidden in
  production builds until replaced.

## S-037 2026-12-23 Auto-tagging documented; package-managers post published

- **What happened:** User asked why words like `llama.cpp` and `GGUF`
  are highlighted in post bodies. Traced it to build-time auto-tagging
  (Markdoc `text` transform in `markdoc.config.ts` + `TOPICS` in
  `src/lib/topics.ts`): first mention of each detected topic per
  document becomes a clickable `<mark class="autotag">`, never a link.
  Documented properly: expanded A-003 in `architecture.md` (taxonomy,
  detection/merge, in-body highlights, click-to-filter, no DOM
  scanning) and added G-008 in `design.md` (highlight styling).
  Also published a new journal post, "Package managers on Windows and
  Linux: winget, Scoop, apt, dnf and pacman, explained once"
  (`src/content/journal/package-managers-on-windows-and-linux.mdoc`),
  with a `commands:` tile and a distro comparison table.
- **Files changed:** `local/md/architecture.md`, `local/md/design.md`,
  `local/md/session-log.md`, `local/md/INDEX.md`, new journal `.mdoc`.
- **Verified:** `npm run check` 0 errors; new post returns 200 with
  title and commands tile rendered.

## S-038 2026-12-23 Like/Love counts kept inflating on toggle

- **What happened:** User reported Like/Love numbers kept increasing.
  Root cause: the Abacus counter only increments (no keyless
  decrement), and the handler hit `/hit/` on **every** like, so each
  like → unlike → like cycle added a phantom like to the server
  total; the local "withdrew" compensation only masked it until the
  next reload. Fixed in `Base.astro`: a new `counted-v3-*`
  localStorage flag records that this browser's like is already in
  the server total, so re-likes only adjust the display locally.
  State saved by the previous version is migrated (flag present →
  counted). The view counter was also removed from the box earlier
  in this session (user: it spoils the simplicity).
- **Files changed:** `src/layouts/Base.astro`, `local/md/session-log.md`.
- **Verified:** `npm run check` 0 errors, build 26 pages. Live on the
  llama.cpp post: like 9 → 10, unlike → 9, re-like → 10, reload
  still 10 with the button pressed, unlike after reload → 9.

## S-039 2026-12-23 Reaction box polish: count alignment, matching pill heights

- **What happened:** Two visual fixes on the post-body meta row
  (`.post-meta-row` in `Entry.astro`): (1) the Like/Love counts
  looked top-heavy — bounding boxes were already centered, but
  digit ink sits on the baseline above the em-box center the icon
  aligns to, so `.post-react-count` got `line-height: 1` plus a
  1px `translateY` nudge. (2) The Published pill (`.post-meta`)
  was 28px tall vs the reaction box's 24.3px; aligned the pill to
  the box's metrics (padding `4px 10px`, radius 6px, `line-height:
  1`, shield icon 14px → 15px). A vertical (stacked) variant of
  the reaction box was tried and immediately reverted at the
  user's request — horizontal stays.
- **Files changed:** `src/styles/global.css`.
- **Verified:** live measurements — both boxes 24.33px tall with
  identical centers; count delta exactly 1px below icon center.
  `npm run check` 0 errors.

## S-040 2026-12-23 Like/Love box at the end of the post too

- **What happened:** User wanted the Like/Love box at the end of
  the post as well as at the top. Extracted the box into
  `src/components/ReactionBox.astro` (Like + Love buttons, keyed
  by `data-react` / `data-react-path`) and rendered it twice in
  `Entry.astro`: in the top meta row and in a new `.post-end`
  wrapper (right-aligned, `margin-top: 1.4em`) after the body
  slot. The `Base.astro` handler was restructured to group
  buttons by kind, so both boxes share one fetch, one server
  hit, and one state — clicking either updates both, and the
  once-per-browser counting rule from S-038 still holds.
- **Files changed:** new `src/components/ReactionBox.astro`,
  `src/layouts/Entry.astro`, `src/layouts/Base.astro`,
  `src/styles/global.css`.
- **Verified:** `npm run check` 0 errors, build 26 pages. Live:
  two boxes, both 9 / 13; bottom-box like → both 10 and pressed;
  top-box unlike → both 9; reload still 9 / 13, no inflation.
  Recorded as G-009 in `design.md`.

## S-041 2026-12-23 Inline-code highlight tried, then undone

- **What happened:** User noticed inline code in post bodies
  (e.g. `cmake -B build`, `cmake --build build --config Release`
  on the llama.cpp post) was not getting enough attention and
  asked to highlight it without losing the clean UI. Tried a
  green chip style on `.prose p code` (green-tinted background,
  green border, semibold). User then said "undo it" — reverted
  to the original subtle chip (`#faf9f6` background, `#dfdbd0`
  border, weight 400).
- **Files changed:** `src/styles/global.css` (tried, then
  reverted — net zero).
- **Verified:** computed style on `cmake -B build` back to
  `rgb(250, 249, 246)` / `rgb(223, 219, 208)` / weight 400.

## S-042 2026-12-24 Astro site replaces the Hugo site on shiva.dev

- **What happened:** User decided to replace the existing
  shiva.dev (Hugo/LoveIt on `main`) with the Astro site
  directly, instead of staging under a subpath. The deployment
  plumbing already existed: `site: 'https://shiva.dev'` in
  `astro.config.mjs`, `public/CNAME` = `shiva.dev`, and
  `.github/workflows/deploy.yml` (Actions-based Pages, triggers
  on push to `main`). Committed all uncommitted work on
  `feature/astro-migration` as `8679cde`, fast-forwarded
  `main` to it, and pushed. The push retired `hugo.yml` and
  triggered the Astro deploy.
- **Files changed:** everything in `8679cde` (39 files) plus
  the branch fast-forward; no config changes needed.
- **Verified:** `npm run check` 0 errors, build 26 pages.
  "Deploy Astro site to Pages" run completed with success.
  Live: `https://shiva.dev/`, `/journal/`, a journal post,
  `/tools/`, `/rss.xml`, `/sitemap-index.xml` all 200; home
  HTML shows Astro generator, new hero and nav, no Hugo
  markers. `origin/main` = `8679cde`; working tree clean on
  `main`. The old Hugo site remains recoverable from git
  history (pre-merge `765dc33`).

## S-043 2026-12-24 RTX 5090 benchmark published: 2 records, 3 journal entries, 2 research notes

- **What happened:** User shared a Reddit post (Basalt vs
  llama.cpp on an RTX 5090, Qwen4-35B-A3B) and the
  `local-llm-benchmarks` repo. Reddit was blocked (JS
  challenge / 403), so the repo was used as the authoritative
  mirror: hardware (RTX 5090 32 GB, Ryzen 9 9950X3D, MSI
  MAG X870 TOMAHAWK WIFI, 64 GB DDR5 @ 3600 MT/s, Windows 11
  Pro build 26300, driver 610.88) and one benchmark run
  (llama.cpp b13171 Q4_K_M ~219 tok/s vs Basalt v0.8.0 NVFP4
  ~695 tok/s, 3 runs each, same prompt). Published: 2 real
  benchmark records (first non-draft records; TTFT/score left
  blank — not measured), a journal write-up with both
  `{% benchmark-table %}` embeds and a commands tile, a rig
  journal entry, 2 research notes (why the 3.2x gap; MoE/VRAM
  placement), and updated the "llama.cpp vs Basalt" decision
  guide (no longer "I cannot run Basalt"). Schema: added
  `RTX 5090` to HARDWARE, `NVFP4` to QUANTS, and an optional
  `engine` field on benchmark records (content.config.ts +
  keystatic.config.ts), rendered on the record page,
  leaderboard, and embed. Filled the `hardware-rig` singleton
  from HARDWARE.md (nothing renders it yet — `getSite()` only).
- **Keystatic:** confirmed working locally at `/keystatic/`
  after fixing a broken install — `lodash` (and other
  Keystatic deps) were missing from `node_modules`; `npm
  install` restored them. Dashboard shows Journal 9, Research
  6, Benchmarks 7, Tools 6. Keystatic is dev-only (loaded
  only when `npm run dev`); production builds ship no admin.
- **Files changed:** `src/lib/options.ts`,
  `src/content.config.ts`, `keystatic.config.ts`,
  `src/pages/benchmarks/[id].astro`,
  `src/components/Leaderboard.astro`,
  `src/components/BenchmarkTable.astro`, 2 new benchmark
  YAMLs, 2 new journal entries, 2 new research notes,
  updated decision-guide entry, `src/content/site/hardware-rig.yaml`,
  `package-lock.json`.
- **Verified:** `npm run check` 0 errors, build 35 pages.
  Dev: all 8 new/updated pages 200; journal write-up has 4
  embeds with 695/219 and engine names; leaderboard has the
  Engine column; record page shows Engine row and TTFT dash.

## S-044 2026-12-24 All content goes through Keystatic (D-009)

- **What happened:** User directed that posts must go through
  Keystatic. Recorded as D-009 in `decisions.md` and indexed
  in `INDEX.md`. Verified the S-043 entries round-trip through
  the editor: the Basalt record opens in Keystatic with the
  new `engine` field, NVFP4, RTX 5090, 695 tok/s, method and
  raw-results URL all loaded. From now on, content is created
  and edited in `/keystatic/` only; hand-editing content files
  is reserved for schema/config fixes that block Keystatic.
- **Files changed:** `local/md/decisions.md`,
  `local/md/INDEX.md`, `local/md/session-log.md`.
- **Verified:** Keystatic editor loads the record form with
  all fields populated; no content files changed.
