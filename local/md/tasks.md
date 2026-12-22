# Tasks

> Work items. Format: **ID · title · status · done when · notes**.
> Indexed from [INDEX.md](INDEX.md).

---

## T-001 Bind llama.cpp launch scripts to `0.0.0.0`

- **Status:** done (2026-12-20)
- **Done when:** All four `start-*.ps1` scripts pass `--host 0.0.0.0`.
- **Notes:** See D-001. Port unchanged (`8080`).

## T-002 Bind Basalt to `0.0.0.0`

- **Status:** done (2026-12-20)
- **Done when:** `basalt_config.json` `server.host` is `0.0.0.0`.
- **Notes:** See D-002. Consider `api-key` before relying on LAN access (Q-001).

## T-003 Start Astro dev server for review

- **Status:** done (2026-12-21)
- **Done when:** `http://localhost:4321/` returns HTTP 200.
- **Notes:** Running detached in the background; restart with
  `npm run dev -- --host 0.0.0.0 --port 4321`.

## T-004 Create `local/md/` documentation system

- **Status:** done (2026-12-21)
- **Done when:** `INDEX.md` + ten purpose files exist, backfilled, and all
  index anchor links resolve.
- **Notes:** See D-003. Verified: all 26 index anchor links resolve.
