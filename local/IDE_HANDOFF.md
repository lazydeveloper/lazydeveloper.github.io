# IDE Handoff — Build the Website Locally

Everything needed to start building from your local IDE. You do **not** need to
paste this whole chat into your IDE — these files contain all the decisions.

## Files to download from this chat

| File | What it is |
|---|---|
| `PROJECT_BRIEF.md` | The full spec: modules, Astro + Keystatic architecture, schemas, embed-live-data pattern, auto-tagging, home layout, seed data, build order, and a ready-to-paste agent prompt. |
| `index.html` | Working prototype of the dense one-screen look. Reference only — do not copy its structure into Astro. |
| `IDE_HANDOFF.md` | This file — the local setup steps. |

## 1. Prerequisites (install once)

- Node.js 20+ — https://nodejs.org
- pnpm (recommended) — `corepack enable` then `corepack prepare pnpm@latest --activate`
- Git — https://git-scm.com
- VS Code (or Cursor / Windsurf)
- Unsloth running locally with **Muse Glimmer 1.5 30B** loaded
  (endpoint `http://127.0.0.1:8888`, model id
  `unsloth/Muse-Glimmer-1.5-30B-GGUF`, context 150528) — already added
  under the `local` group in your `chatLanguageModels.json`.

## 2. Create the project folder

```powershell
mkdir C:\Users\shiva\ai-lab-site
cd C:\Users\shiva\ai-lab-site
```

Drop `PROJECT_BRIEF.md`, `index.html`, and `IDE_HANDOFF.md` into that folder.
Then open the folder in VS Code:

```powershell
code .
```

## 3. Point the agent at the files

Open Copilot Chat, select **Muse Glimmer 1.5 30B** (under `local`) from
the model picker, then paste the prompt at the bottom of `PROJECT_BRIEF.md`
(it starts: "Read `PROJECT_BRIEF.md` and `index.html` …").

The agent will scaffold Astro + Keystatic, write the mirrored schemas, migrate
the seed data, and build the home dashboard. Review its file-by-file report
before accepting large changes.

## 4. Run it locally

```powershell
pnpm dev
```

- Site: http://localhost:4321
- Keystatic admin: http://localhost:4321/keystatic

## 5. If the local model struggles

- Long, multi-file scaffolding is heavy for a local 30B model. Give it one
  build-order step at a time (scaffold → schemas → seed data → components →
  pages) instead of the whole brief at once.
- If it hallucinates APIs, paste the relevant docs page into chat or switch
  to a cloud model for that one step, then return to the local model.
- Keep Unsloth's model loaded — if you close the Unsloth tab, the endpoint
dies and Copilot will error. Check `chat.agentHost.byokModels.enabled` is on.

## 6. What to do after the first build

1. Open Keystatic, create one test post and one benchmark — verify they show
   up on Home and inside a research post via `<BenchmarkTable>`.
2. Replace all seed data with your real benchmarks.
3. Run `pnpm astro check` before committing.
4. Deploy the static build (Cloudflare Pages / Netlify / GitHub Pages).
