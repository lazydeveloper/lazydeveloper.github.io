# Design

> Look and feel: layout, density, typography, components. Indexed from
> [INDEX.md](INDEX.md).

---

## G-001 Dense one-screen dashboard

- Reference vibe: maraca.dev / old-school personal homepages / Amazon-style
  density — lots of useful information visible at a glance.
- System fonts, monospace, 1px rules. **No hero sections, no wasted
  whitespace.** The page is a living dashboard.
- Prototype: `local/index.html` — look and feel only; do not copy its
  structure into Astro.

## G-002 Topbar

- The top bar (logo/brand, search, menu items) is called the **topbar** in
  the code — `<header class="topbar">` in `src/layouts/Base.astro`, styled by
  `.topbar*` in `src/styles/global.css`. Use "topbar" in all discussion and
  docs; do not rename it to header/navbar.
- Parts: `.topbar-brand` (brand mark + name + live clock), `.topbar-search`
  (universal search, `/` focuses it), `.topbar-nav` (section links).
- The matching bottom bar is the **footerbar** (`.footerbar`).
- Directly under the topbar sits the **disclaimer bar** (`.disclaimer-bar`),
  modeled exactly on maraca.dev's research-preview bar: cream `#FFF6DF` bar,
  gold monospace badge, 1120px inner container. Badge: `PERSONAL · RESEARCH
  PREVIEW`. Text: "Personal research site — benchmarks and tools are unaudited
  experiments, not production advice." No link. It shows on **every** page,
  including production builds. Use "disclaimer bar" in all discussion and docs.
- The old dev-only **devbar** ("Dev preview: drafts and sample content…",
  `import.meta.env.DEV`-gated) was replaced by the disclaimer bar on
  2026-12-21. Drafts are still hidden in production builds by
  `src/lib/content.ts`; the devbar's warning text is gone.

## G-003 Hero band

- The green band under the disclaimer bar is the **hero band**, rendered by
  the `HeroBand` component (`src/components/HeroBand.astro`, styled by
  `.hero-*` in `src/styles/global.css`). Use "hero band" in all discussion
  and docs.
- **Dynamic by default:** `Base.astro` renders `<HeroBand />` on every page
  unless the page passes `hero={false}`. The default hero is the intro:
  heading `Shiva, AI researcher and Engineer` (from the `profile` singleton's
  `name`), the `bio` paragraph from `src/content/site/profile.yaml`, and
  social hyperlinks (email + `links` from the profile: GitHub, CV, RSS).
  Pages with their own hero pass `heading` / `lead` props or render their own
  `HeroBand`.
- **Home page:** renders its own `HeroBand` with the **quickstart card**
  (`.hero-quickstart-card`) as the right-hand slot — install + run commands
  built from the first tool with an `install` field, plus a footer showing
  the latest benchmark run. The quickstart card is home-only.
- The old home hero (pitch, install block, leaderboard/research/RSS buttons)
  was replaced by the intro hero on 2026-12-21. The install block is
  deferred: the component structure allows adding it back later, but it is
  not rendered today.

## G-004 Detail banner

- Detail pages (journal, research, benchmarks, tools, projects) use the
  **detail banner** instead of the hero band: a green `.pkg-banner` copied
  from maraca.dev's package banner. `Entry.astro` passes `hero={false}` and
  renders the banner through a `banner` slot in `Base.astro`.
- Banner contents, top to bottom: breadcrumb (`Shiva / <Section> / <id>`,
  `.breadcrumb`), title row (mono `.pkg-banner-name`, gold `.pkg-banner-ver`
  — `v<version>` for tools, `model quant` for benchmarks, `since <date>`
  for projects — plus `.banner-proof-badge` labels for kind, draft, and
  status pills), then the description (`.pkg-banner-desc`).
- Journal and research posts do **not** use the gold `ver` slot: a date
  there reads like a version number. Instead they render a muted byline
  (`.pkg-banner-byline`) between the title row and the description:
  "Published <date> · <minutes> min read" (200 words/min). The `byline`
  prop on `Entry.astro` is journal/research only.
- The old in-article header (`.article-head`, `.crumbs`) was removed; the
  article panel now starts directly with the body.

## G-007 Commands tile (journal detail pages)

- The right column of a journal detail page starts with the **Commands
  tile** (`src/components/CommandTile.astro`, a `Panel` titled "Commands"),
  modeled on maraca.dev's Install tile. Use "Commands tile" in all
  discussion and docs.
- One dark `.cmd-bar` per command (label above it, `.cmd-tile-label`), each
  with a copy button using the existing `data-copy` handler in
  `Base.astro`. The tile is hidden entirely when the entry has no
  `commands` frontmatter (see C-004, D-004).
- Named "Commands", not "Install": posts may list run commands, not just
  installs, and nothing is downloaded from the site.

## G-008 No highlights in post bodies

- Post bodies render plain: no `<mark>` highlights, even though topic
  detection still runs (A-003). The yellow first-mention highlights
  were removed 2026-12-23 — they interrupted reading and made the
  prose look auto-generated. Topics surface only in the sidebar
  "Topics · auto-tagged" panel and the Related panel.
- A post with no matching topic (e.g. the Rattle post) shows no
  Topics panel at all.

## G-009 Post-body meta row and Like/Love box

- Journal and research detail pages open with a `.post-meta-row`:
  the green shield Published pill (`.post-meta`, "Published
  <date> · <minutes> min read") on the left and the Like/Love
  reaction box (`.post-stats`) on the right. The same reaction
  box repeats at the end of the post body (`.post-end`,
  right-aligned). Both instances are the `ReactionBox.astro`
  component; the `Base.astro` script groups buttons by kind so
  the two boxes share one counter state and stay in sync.
- The two boxes share one height (24.33px): same padding
  (`4px 10px`), radius (6px), `line-height: 1`, and 15px icons.
  Reaction counts get a 1px downward nudge — digit ink sits on
  the baseline, above the em-box center the icon aligns to.
- Reactions are icon-only (thumbs-up / heart) with counts; no
  "Like"/"Love" text labels, and no view counter (removed —
  it spoiled the simplicity). The box stays horizontal; a
  vertical variant was tried and reverted.
- Counting: Abacus (`shivadev-v3/<kind>-<slug>`) increments
  only, so each browser hits the server at most once per page
  (`counted-v3-*` localStorage flag); unliking/re-liking only
  adjusts the display. See S-038, S-040.

## G-005 Stats ribbon

- The count strip directly under the hero band is the **stats ribbon**
  (`.stats-ribbon` in `src/pages/index.astro`, styled by `.stats-ribbon` in
  `src/styles/global.css`). Same name as maraca.dev's. Use "stats ribbon" in
  all discussion and docs.
- Counts are computed from the collections: journal entries, research
  notes, benchmark records, tools & packages, active projects.
- Counts are **links** to their sections (`.ribbon-item` anchors), like
  maraca.dev. No extra trust items: "best score", "runs with raw results",
  and "latest run" were tried and removed 2026-12-21 — they read as
  meaningless numbers while the records are still draft samples.

## G-006 Home layout

- **Top bar:** name, live clock, contact. Nav: Home / Journal / Research /
  Benchmarks / Tools / Projects + universal search.
- **Left column:** About, Now, Hardware rig, Quick links.
- **Centre:** Latest activity (mixed feed), Research highlights, Benchmark
  leaderboard table (sortable), Local-model cheat sheet.
- **Right column:** Tools & packages (copy-to-install), Projects in progress,
  Topic index, Lab log.
- Detail views (post reader, project timeline, full benchmark record) open in
  place or as routes via `getStaticPaths` — no framework SPA needed.
- Also: RSS (`@astrojs/rss`), sitemap, Astro `<Image />`.
