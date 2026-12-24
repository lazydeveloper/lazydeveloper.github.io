# Decisions

> One entry per decision. Format: **ID · date · status · context · decision ·
> rationale · rejected alternatives**. Indexed from [INDEX.md](INDEX.md).

---

## D-001 Bind llama.cpp servers to `0.0.0.0`

- **Date:** 2026-12-20
- **Status:** decided
- **Context:** All four `start-*.ps1` launch scripts in
  `C:\Users\shiva\tools\llama.cpp\llama-b13171-bin-win-cuda-13.5-x64\` bound
  `--host 127.0.0.1`, so only this PC could reach the models.
- **Decision:** Change `--host` to `0.0.0.0` in all four scripts
  (`start-qwen4.ps1`, `start-qwen4-unbound.ps1`, `start-muse.ps1`,
  `start-muse-1.5.ps1`). Port stays `8080`.
- **Rationale:** Other devices on the LAN should be able to use the models.
- **Rejected:** Binding to a specific LAN IP — `0.0.0.0` covers all interfaces
  and survives DHCP changes.
- **Follow-up:** Windows Firewall may still block inbound `8080` (see Q-002).

## D-002 Bind Basalt to `0.0.0.0` via config

- **Date:** 2026-12-20
- **Status:** decided
- **Context:** Basalt has no `.ps1` launch scripts; it is started with
  `.\bin\basalt.exe serve --config basalt_config.json`. The config had only
  `"server": { "port": 8080 }`, so the default host `127.0.0.1` applied.
- **Decision:** Add `"host": "0.0.0.0"` to the `server` block in
  `C:\Users\shiva\tools\basalt-v0.8.0-windows-x64\basalt_config.json`.
- **Rationale:** Same LAN-access goal as D-001, done through the config file
  rather than a CLI flag so every start uses it.
- **Rejected:** Passing `--host 0.0.0.0` on the command line — easy to forget.
- **Follow-up:** Basalt docs say never expose `0.0.0.0` without `api-key`
  (see Q-001).

## D-003 Session docs in `local/md/`, index-only

- **Date:** 2026-12-21
- **Status:** decided
- **Context:** Work was being done across sessions with no durable record.
  Existing handoff files (`local/PROJECT_BRIEF.md`, `local/IDE_HANDOFF.md`)
  are one-off planning docs, not a living log.
- **Decision:** Create `local/md/` with one primary `INDEX.md` (links +
  one-line summaries only) and one purpose file per concern
  (decisions, session-log, tasks, architecture, content-model, commands,
  models-servers, open-questions, parked, design). Modeled on Neovim config:
  one entry point loading modules, each module owning one concern.
- **Rationale:** Single place to find anything; no duplicated content to drift
  out of sync; each file stays small and focused.
- **Rejected:** One giant changelog file; duplicating entry bodies into the
  index.
- **Note:** `local/` is untracked in git (not ignored) — commit when ready.

## D-004 Journal Commands tile: manual frontmatter, not auto-extraction

- **Date:** 2026-12-21
- **Status:** decided
- **Context:** Journal detail pages should show a right-column tile with
  install/run commands (maraca.dev Install tile pattern), so returning
  visitors can grab a command without scrolling the whole post. Question:
  author the commands manually, or extract them automatically from code
  blocks in the body?
- **Decision:** Manual `commands` frontmatter (`{ label, command }` pairs,
  see C-004). The tile renders only when the list is non-empty.
- **Rationale:** The tile needs structured data, but the body is prose.
  Only the author knows which commands are meant to be promoted, and
  manual entries are copy-paste safe by construction.
- **Rejected:** Build-time extraction of `<pre><code>` blocks — install vs.
  run is ambiguous, example/"don't do this" snippets and placeholder
  commands would land in a prominent tile, and misses are invisible.
  Also rejected: a tagged ```` ```install ```` fence extracted by a custom
  remark plugin — Keystatic's editor may not handle custom fence info
  strings well; revisit only if frontmatter duplication starts to bite.

## D-005 No tabs on journal detail pages

- **Date:** 2026-12-21
- **Status:** decided
- **Context:** maraca.dev detail pages have tabs (Readme, Proofs &
  Verification, Benchmarks, Dependencies, Versions). Considered adding
  similar tabs to journal posts — comments, attachments, versions,
  GitHub links — auto-populated from the post.
- **Decision:** No tabs on journal detail pages. The right column
  (Commands tile, Facts, Topics, Related) stays the quick-access surface.
- **Rationale:** Maraca's tabs are views over structured registry data
  (verification output, manifests, version history) — one package has
  five kinds of data that can't fit one page. A journal post has prose
  plus a right column; tabs would hide content behind clicks for no
  gain. Auto-population only works for frontmatter/collection/embed
  data, never prose (same constraint as D-004).
- **Rejected:** Comments (needs a backend — Giscus/Utterances — a
  separate decision, not a tab); Attachments (ambiguous in prose, and
  links already sit where they're discussed); Versions (a registry
  concept — posts don't version; benchmarks do via `supersededBy`);
  GitHub links (auto-detectable but duplicates links already in the
  prose). A Benchmarks tab on research pages is the only plausible
  future case, computed from `<BenchmarkTable>` embeds — revisit only
  if a post type accumulates data kinds that don't fit the right column.

## D-006 Comments at the end of the post, not in a tab

- **Date:** 2026-12-21
- **Status:** decided
- **Context:** Whether journal posts should have comments, and where —
  a tab (maraca pattern) or at the end of the post.
- **Decision:** Comments go at the end of the post, below the article
  body in the main column (full width), never in a tab and never in the
  right rail. Provider: Giscus (GitHub Discussions). Scope: journal and
  research only, opt-in per post via a `comments` frontmatter flag,
  default off.
- **Rationale:** Comments are conversation, not a data view; tabs hide
  them behind a click (see D-005). End-of-post placement is visible,
  crawlable, and discoverable. Giscus needs no backend and no trackers,
  matching the site's "no trackers" footer; GitHub login friction fits
  the developer audience. Opt-in avoids empty comment sections on
  draft/sample posts.
- **Rejected:** A comments tab; Disqus (trackers/ads); comments in the
  right rail (too narrow); default-on for all posts.

## D-007 Performance summary card instead of a Benchmarks tab

- **Date:** 2026-12-22
- **Status:** decided
- **Context:** maraca.dev's detail pages show a Performance card with
  headline numbers in the Readme tab, and "All benchmarks →" switches
  to the Benchmarks tab in place (no navigation). Journal/research
  pages here show the full "Benchmark records" table only at the
  bottom of the page.
- **Decision:** Adopt the pattern, not the tabs. A compact
  `PerformanceSummary` card (best record by score: model, quant,
  tok/s, TTFT, score, verdict, hardware) renders right after the post
  body, with an anchor link ("All N benchmark records ↓") to the full
  table below, which carries `id="benchmark-records"`. Static, no
  JavaScript, nothing hidden. Renders nothing when the post links no
  benchmark records.
- **Rationale:** Headline numbers are visible without scrolling, and
  the full table is one click away — the same discoverability maraca
  gets from its tab switch, without hiding content behind a click
  (D-005) or adding JS to a static site.
- **Rejected:** A Benchmarks tab (D-005); moving the full table up
  (too heavy for the top of the page); a right-column panel (the
  numbers belong with the story, not the rail).

## D-008 Benchmarks stays a top-level module and nav section

- **Date:** 2026-12-22
- **Status:** decided
- **Context:** Whether Benchmarks should keep its own header nav entry,
  or records should live only inside journal/research posts (Q-003).
  Record pages are thin fact tables without narrative.
- **Decision:** Keep Benchmarks as a top-level module and nav section.
  Standalone records (published without any post) are a first-class
  use case, and the `/benchmarks/` leaderboard is the only place where
  records can be compared across runs. Nav stays organized by content
  type for now. Record pages bridge to narrative via "Used in research
  & journal" (A-004).
- **Rationale:** Records are immutable evidence (C-003); a post can be
  rewritten, a record cannot. Standalone records need a stable home
  that does not depend on a write-up existing. The leaderboard answers
  cross-run comparison questions no single post can.
- **Rejected:** Folding benchmarks into journal/research only;
  demoting Benchmarks from the nav (revisit only if the leaderboard
  stays thin after real records accumulate).

## D-009 All content goes through Keystatic

- **Date:** 2026-12-24
- **Status:** decided
- **Context:** Content was being created by hand-editing `.mdoc` /
  `.yaml` files directly (including the RTX 5090 benchmark set in
  S-043). The user wants every post, record, and singleton to go
  through Keystatic instead.
- **Decision:** All content creation and editing happens in
  Keystatic at `/keystatic/` (`npm run dev` only). Hand-editing
  content files is not done, except to fix a schema/config bug
  that blocks Keystatic itself. When a new field or option is
  needed, add it to `keystatic.config.ts` and
  `src/content.config.ts` first, then create the entry in the UI.
- **Rationale:** One authoring path keeps frontmatter valid by
  construction (no YAML colon quoting, no missing fences), keeps
  slugs and relationships consistent, and makes the workflow
  usable without touching the filesystem.
- **Rejected:** Direct file editing for speed; a hybrid where
  "simple" entries bypass Keystatic.
- **Note:** Keystatic is dev-only (loaded only when `npm run dev`
  runs; production builds ship no admin). Edits write to the repo
  files; commit and push to publish. Verified 2026-12-24: the
  S-043 records round-trip through the editor, including the new
  `engine` field.
