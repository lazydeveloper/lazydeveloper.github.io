# Parked

> Ideas deferred on purpose — not forgotten, not active. Promote to
> [tasks.md](tasks.md) when picked up. Indexed from [INDEX.md](INDEX.md).

---

## P-001 Keystatic GitHub mode

- **Status:** parked
- **What:** Switch Keystatic from local mode to GitHub mode so content can be
  edited remotely.
- **Why parked:** Local mode is sufficient while building; GitHub mode adds
  auth/token complexity. Revisit only if remote editing is actually needed.
- **Source:** `local/PROJECT_BRIEF.md` — "GitHub mode only if remote editing
  is needed later."

## P-002 Manual "Related posts" panel on benchmark pages

- **Status:** parked
- **What:** Manual relationship pickers on benchmark records
  (`relatedJournal`, `relatedResearch` in Keystatic) rendered as a separate
  "Related posts" panel below the auto-computed "Used in research & journal"
  panel. Dedupe against the auto list; one-way (benchmark page only — the
  post does not show the benchmark unless it declares `benchmarks:`).
- **Why parked:** The auto link (A-004) covers the evidence case; manual
  picks are editorial ("worth reading next") and only needed once there are
  enough posts that topic-based Related misses something. Design agreed
  2026-12-22, not implemented.
- **Source:** Session discussion, 2026-12-22.

## P-003 Banner byline placement (journal/research)

- **Status:** parked — current placement is provisional
- **What:** Reposition the journal/research banner byline ("Published
  <date> · <minutes> min read", `.pkg-banner-byline` in `Entry.astro`).
  The current spot — between the title row and the description — is not
  liked; find the correct placement later.
- **Why parked:** The date-off-the-gold-`ver` decision itself is settled
  (a date reads like a version number); only the byline's position is
  unresolved. Do not treat the current placement as final.
- **Source:** Session discussion, 2026-12-22 (S-014).

## P-004 Table of contents panel in the right column

- **Status:** parked
- **What:** A "Contents" panel at the top of the right column on journal
  and research detail pages, auto-built from the post's `##` headings
  (Astro `render()` returns a `headings` array with anchor IDs — verified
  `<h2 id="method">` on the research page). Render only when the post has
  2+ headings; hide otherwise. Add, do not replace: Commands, Topics, and
  Related stay.
- **Why parked:** Most current posts are too short to have headings (the
  Qwen3-8B post has none), so the panel would be empty on most pages
  today. Also, the right column does not stick while scrolling, so a TOC
  would scroll away — a sticky aside is a follow-up worth doing with it.
- **Source:** Session discussion, 2026-12-22.
