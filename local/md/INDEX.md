# Session Documentation — Index

> **Primary entry point.** This file indexes every entry in the purpose-specific
> files under `local/md/`. It contains **links + one-line summaries only** — no
> duplicated content. To find anything, start here; to change anything, edit the
> purpose file it points to.
>
> Modeled on Neovim config structure: one `init` that loads modules, each module
> owning one concern. Here: one index that loads purpose files, each file owning
> one kind of entry.

## How to use

- **New entry?** Add it to the purpose file that owns it, then add a one-line
  row here under the matching section. Never paste the entry body into this file.
- **Looking something up?** Search this index first; follow the link.
- **Status values:** `open` · `in-progress` · `done` · `parked` · `decided` · `superseded`
- **Dates:** ISO `YYYY-MM-DD`. Session entries use the date the work happened.

## Files

| File | Owns |
|---|---|
| [decisions.md](decisions.md) | Decisions made, with rationale and what was rejected |
| [session-log.md](session-log.md) | Chronological record of what happened each session |
| [tasks.md](tasks.md) | Work items: open, in progress, done |
| [architecture.md](architecture.md) | System structure: stack, modules, data flow |
| [content-model.md](content-model.md) | Collections, schemas, singletons, embed patterns |
| [commands.md](commands.md) | Commands that work: dev, build, model servers |
| [models-servers.md](models-servers.md) | Local model servers: scripts, hosts, ports, models |
| [open-questions.md](open-questions.md) | Unanswered questions blocking or shaping work |
| [parked.md](parked.md) | Ideas deferred on purpose — not forgotten, not active |
| [design.md](design.md) | Look and feel: layout, density, typography, components |

---

## Where we are (handoff, 2026-12-23)

Resume here. Everything below is verified unless marked otherwise.

- **Dev server:** running detached at `http://localhost:4321/` (LAN:
  `http://192.168.1.206:4321/`). Restart with
  `npm run dev -- --host 0.0.0.0 --port 4321` (see T-003).
- **Health:** `npm run check` 0 errors, `npm run build` passes
  (26 pages). First real content is published: 3 tools (Rattle,
  llama.cpp, Basalt) and 7 journal entries; the 12 dummy entries
  are deleted (S-036, S-037). Research/benchmark samples are
  still `draft: true`.
- **Git:** last commit `37449c2` (Astro migration, S-022) — **not
  pushed**. Everything since (S-023 → S-040) is uncommitted in the
  working tree. Commit before any risky experiment.
- **Done recently:** fonts settled — Open Sans body, Fantasque Sans
  Mono for banner titles/code (S-023–S-027); home page trimmed and
  leaderboard on top (S-018–S-020); post-body meta row with green
  shield Published pill + Like/Love box at top and end of post,
  once-per-browser counting (S-038–S-040, G-009); code blocks get
  line numbers (2+ lines) and copy buttons; Commands tile copy
  button is an icon.
- **Parked, in order:** P-001 Keystatic GitHub mode · P-002 manual
  "Related posts" panel on benchmarks · P-003 banner byline
  placement · P-004 table-of-contents panel (needs 2+ headings;
  sticky aside).
- **Decided, do not relitigate:** no tabs on detail pages (D-005);
  comments at end of post via Giscus, opt-in (D-006, not
  implemented); Commands tile is manual frontmatter only (D-004);
  relationships are declared once, computed in reverse (A-004);
  no view counter on posts (spoils the simplicity); reaction box
  stays horizontal.
- **Next natural steps:** commit the current work; implement
  Giscus comments (D-006); build the remaining "possible"
  relationships in A-005 (journal → research, benchmark → tool,
  research → tools); un-draft research/benchmark samples.

---

## Decisions

| Date | Entry | Status |
|---|---|---|
| 2026-12-20 | [Bind llama.cpp servers to `0.0.0.0`](decisions.md#d-001-bind-llamacpp-servers-to-0000) | decided |
| 2026-12-20 | [Bind Basalt to `0.0.0.0` via config](decisions.md#d-002-bind-basalt-to-0000-via-config) | decided |
| 2026-12-21 | [Session docs live in `local/md/`, index-only](decisions.md#d-003-session-docs-in-localmd-index-only) | decided |
| 2026-12-21 | [Journal Commands tile: manual frontmatter, not auto-extraction](decisions.md#d-004-journal-commands-tile-manual-frontmatter-not-auto-extraction) | decided |
| 2026-12-21 | [No tabs on journal detail pages](decisions.md#d-005-no-tabs-on-journal-detail-pages) | decided |
| 2026-12-21 | [Comments at the end of the post, not in a tab](decisions.md#d-006-comments-at-the-end-of-the-post-not-in-a-tab) | decided |
| 2026-12-22 | [Performance summary card instead of a Benchmarks tab](decisions.md#d-007-performance-summary-card-instead-of-a-benchmarks-tab) | decided |
| 2026-12-22 | [Benchmarks stays a top-level module and nav section](decisions.md#d-008-benchmarks-stays-a-top-level-module-and-nav-section) | decided |
| 2026-12-24 | [All content goes through Keystatic](decisions.md#d-009-all-content-goes-through-keystatic) | decided |

## Session log

| Date | Entry | Status |
|---|---|---|
| 2026-12-20 | [Host llama.cpp + Basalt on `0.0.0.0`](session-log.md#s-001-2026-12-20-network-hosting-for-local-models) | done |
| 2026-12-21 | [Start Astro dev server](session-log.md#s-002-2026-12-21-astro-dev-server) | done |
| 2026-12-21 | [Create `local/md/` documentation system](session-log.md#s-003-2026-12-21-documentation-system) | done |
| 2026-12-21 | [Disclaimer bar (maraca.dev pattern)](session-log.md#s-004-2026-12-21-disclaimer-bar-maracadev-pattern) | done |
| 2026-12-21 | [Dynamic hero band](session-log.md#s-005-2026-12-21-dynamic-hero-band) | done |
| 2026-12-21 | [Stats ribbon: linked counts](session-log.md#s-006-2026-12-21-stats-ribbon-linked-counts) | done |
| 2026-12-21 | [Rename blog to journal](session-log.md#s-007-2026-12-21-rename-blog-to-journal) | done |
| 2026-12-21 | [Home journal block (maraca.dev Programs pattern)](session-log.md#s-008-2026-12-21-home-journal-block-maracadev-programs-pattern) | done |
| 2026-12-21 | [Detail banner (maraca.dev package banner)](session-log.md#s-009-2026-12-21-detail-banner-maracadev-package-banner) | done |
| 2026-12-21 | [Journal list page (maraca Programs directory)](session-log.md#s-010-2026-12-21-journal-list-page-maraca-programs-directory) | done |
| 2026-12-21 | [Commands tile on journal posts (manual frontmatter)](session-log.md#s-011-2026-12-21-commands-tile-on-journal-posts-manual-frontmatter) | done |
| 2026-12-21 | [Remove Facts panel from detail pages](session-log.md#s-012-2026-12-21-remove-facts-panel-from-detail-pages) | done |
| 2026-12-22 | [Journal → Benchmarks relationship](session-log.md#s-013-2026-12-22-journal-benchmarks-relationship) | done |
| 2026-12-22 | [Banner byline for journal/research](session-log.md#s-014-2026-12-22-banner-byline-for-journalresearch) | done |
| 2026-12-22 | [Performance summary card (maraca pattern, no tabs)](session-log.md#s-015-2026-12-22-performance-summary-card-maraca-pattern-no-tabs) | done |
| 2026-12-22 | [Projects module assessment + handoff](session-log.md#s-016-2026-12-22-projects-module-assessment-handoff) | done |
| 2026-12-22 | [Research card block on the home page](session-log.md#s-017-2026-12-22-research-card-block-on-the-home-page) | done |
| 2026-12-22 | [Trim the home page](session-log.md#s-018-2026-12-22-trim-the-home-page) | done |
| 2026-12-22 | [Leaderboard to the top of the home page](session-log.md#s-019-2026-12-22-leaderboard-to-the-top-of-the-home-page) | done |
| 2026-12-22 | [Uniform leaderboard header on the home page](session-log.md#s-020-2026-12-22-uniform-leaderboard-header-on-the-home-page) | done |
| 2026-12-22 | [Recalled the live-embed feature (C-002)](session-log.md#s-021-2026-12-22-recalled-the-live-embed-feature-c-002) | done |
| 2026-12-22 | [Commit the Astro migration](session-log.md#s-022-2026-12-22-commit-the-astro-migration) | done |
| 2026-12-22 | [Switch --sans to self-hosted Open Sans](session-log.md#s-023-2026-12-22-switch-sans-to-self-hosted-open-sans) | done |
| 2026-12-22 | [Journal row titles to Open Sans](session-log.md#s-024-2026-12-22-journal-row-titles-to-open-sans) | done |
| 2026-12-22 | [Switch --mono to self-hosted Fantasque Sans Mono](session-log.md#s-025-2026-12-22-switch-mono-to-self-hosted-fantasque-sans-mono) | done |
| 2026-12-22 | [Journal row titles back to mono (Fantasque)](session-log.md#s-026-2026-12-22-journal-row-titles-back-to-mono-fantasque) | done |
| 2026-12-22 | [Open Sans for all titles except the banner](session-log.md#s-027-2026-12-22-open-sans-for-all-titles-except-the-banner) | done |
| 2026-12-22 | [Homepage polish: link text, research title color, hover underlines, stat font](session-log.md#s-028-2026-12-22-homepage-polish-link-text-research-title-color-hover-underlines-stat-font) | done |
| 2026-12-22 | [Sort hint to the right of the leaderboard head; nav "Apps" → "Tools"](session-log.md#s-029-2026-12-22-sort-hint-to-the-right-of-the-leaderboard-head-nav-apps-tools) | done |
| 2026-12-22 | [Home journal row stats match /journal/ list; nav order; hero only on home](session-log.md#s-030-2026-12-22-home-journal-row-stats-match-journal-list-nav-order-hero-only-on-home) | done |
| 2026-12-22 | [Topbar: remove brand icon and clock, enlarge the name](session-log.md#s-031-2026-12-22-topbar-remove-brand-icon-and-clock-enlarge-the-name) | done |
| 2026-12-22 | [Brand name changed to "Shiva.dev"](session-log.md#s-032-2026-12-22-brand-name-changed-to-shivadev) | done |
| 2026-12-22 | [Topbar search field halved](session-log.md#s-033-2026-12-22-topbar-search-field-halved) | done |
| 2026-12-22 | [Topbar search centered](session-log.md#s-034-2026-12-22-topbar-search-centered) | done |
| 2026-12-22 | [Home hero heading updated](session-log.md#s-035-2026-12-22-home-hero-heading-updated) | done |
| 2026-12-23 | [First real content: 3 tools + 6 journal entries, old dummies removed](session-log.md#s-036-2026-12-23-first-real-content-3-tools-6-journal-entries-old-dummies-removed) | done |
| 2026-12-23 | [Auto-tagging documented; package-managers post published](session-log.md#s-037-2026-12-23-auto-tagging-documented-package-managers-post-published) | done |
| 2026-12-23 | [Like/Love counts kept inflating on toggle](session-log.md#s-038-2026-12-23-likelove-counts-kept-inflating-on-toggle) | done |
| 2026-12-23 | [Reaction box polish: count alignment, matching pill heights](session-log.md#s-039-2026-12-23-reaction-box-polish-count-alignment-matching-pill-heights) | done |
| 2026-12-23 | [Like/Love box at the end of the post too](session-log.md#s-040-2026-12-23-likelove-box-at-the-end-of-the-post-too) | done |

## Tasks

| ID | Task | Status |
|---|---|---|
| T-001 | [Bind llama.cpp launch scripts to `0.0.0.0`](tasks.md#t-001-bind-llamacpp-launch-scripts-to-0000) | done |
| T-002 | [Bind Basalt to `0.0.0.0`](tasks.md#t-002-bind-basalt-to-0000) | done |
| T-003 | [Start Astro dev server for review](tasks.md#t-003-start-astro-dev-server-for-review) | done |
| T-004 | [Create `local/md/` documentation system](tasks.md#t-004-create-localmd-documentation-system) | done |

## Architecture

| Entry | Status |
|---|---|
| [Stack: Astro 7 + Keystatic, static output](architecture.md#a-001-stack) | decided |
| [Six modules over one content system](architecture.md#a-002-six-modules-over-one-content-system) | decided |
| [Build-time auto-tagging, no DOM scanning](architecture.md#a-003-build-time-auto-tagging-no-dom-scanning) | decided |
| [Links declared once, shown in both directions](architecture.md#a-004-links-are-declared-once-shown-in-both-directions) | decided |
| [Cross-module relationship map](architecture.md#a-005-cross-module-relationship-map) | decided |

## Content model

| Entry | Status |
|---|---|
| [Five collections + three singletons](content-model.md#c-001-collections-and-singletons) | decided |
| [Embed live data via Markdoc tags](content-model.md#c-002-embed-live-data-via-markdoc-tags) | decided |
| [Never overwrite a published benchmark record](content-model.md#c-003-never-overwrite-a-published-benchmark) | decided |
| [Journal `commands` frontmatter](content-model.md#c-004-journal-commands-frontmatter) | decided |
| [Linking a journal post to benchmark records](content-model.md#c-005-linking-a-journal-post-to-benchmark-records) | decided |

## Commands

| Entry | Status |
|---|---|
| [Astro dev / build / preview / check](commands.md#cmd-astro-astro-site) | verified |
| [Start llama.cpp model servers](commands.md#cmd-llamacpp-servers-llamacpp-model-servers) | verified |
| [Start Basalt server](commands.md#cmd-basalt-basalt-server) | verified |

## Models & servers

| Entry | Status |
|---|---|
| [llama.cpp launch scripts (4 models)](models-servers.md#m-001-llamacpp-launch-scripts) | active |
| [Basalt config + server](models-servers.md#m-002-basalt) | active |

## Open questions

| ID | Question | Status |
|---|---|---|
| Q-001 | [Set an API key before exposing Basalt on the network?](open-questions.md#q-001-basalt-api-key) | open |
| Q-002 | [Add Windows Firewall rules for port 8080?](open-questions.md#q-002-firewall-port-8080) | open |
| Q-003 | [Benchmarks as a top-level nav section?](open-questions.md#q-003-benchmarks-as-a-top-level-nav-section) | resolved → D-008 |

## Parked

| Entry | Status |
|---|---|
| [GitHub mode for Keystatic (remote editing)](parked.md#p-001-keystatic-github-mode) | parked |
| [Manual "Related posts" panel on benchmark pages](parked.md#p-002-manual-related-posts-panel-on-benchmark-pages) | parked |
| [Banner byline placement (journal/research)](parked.md#p-003-banner-byline-placement-journalresearch) | parked |
| [Table of contents panel in the right column](parked.md#p-004-table-of-contents-panel-in-the-right-column) | parked |

## Design

| Entry | Status |
|---|---|
| [Dense one-screen dashboard, no hero](design.md#g-001-dense-one-screen-dashboard) | decided |
| [Topbar: the code's name for the top bar](design.md#g-002-topbar) | decided |
| [Hero band: content sources](design.md#g-003-hero-band) | decided |
| [Detail banner: maraca.dev package banner](design.md#g-004-detail-banner) | decided |
| [Stats ribbon: count strip under the hero](design.md#g-005-stats-ribbon) | decided |
| [Home layout: left / centre / right columns](design.md#g-006-home-layout) | decided |
| [Commands tile (journal detail pages)](design.md#g-007-commands-tile-journal-detail-pages) | decided |
| [Auto-tag highlights in post bodies](design.md#g-008-auto-tag-highlights-in-post-bodies) | decided |
