# Commands

> Commands that work, verified. Run from the repo root unless noted.
> Indexed from [INDEX.md](INDEX.md).

---

## cmd-astro Astro site

```powershell
npm run dev -- --host 0.0.0.0 --port 4321   # dev server (verified 2026-12-21)
npm run build                                # production build to dist/
npm run preview                              # preview the build
npm run check                                # astro check (types)
```

- Dev server: Local `http://localhost:4321/` · Network
  `http://192.168.1.206:4321/` · Keystatic admin `http://localhost:4321/keystatic`
- Note: `local/ai-lab-site/AGENTS.md` suggests `astro dev --background` with
  `astro dev stop/status/logs` — the npm script above is what was actually
  used and verified.

## cmd-llamacpp-servers llama.cpp model servers

Run from `C:\Users\shiva\tools\llama.cpp\llama-b13171-bin-win-cuda-13.5-x64\`:

```powershell
.\start-qwen4.ps1          # Qwen4 35B-A3B, port 8080
.\start-qwen4-unbound.ps1  # Qwen4 35B-A3B Unbound (vision), port 8080
.\start-muse.ps1           # Muse Glimmer 30B, port 8080
.\start-muse-1.5.ps1       # Muse Glimmer 1.5 30B, port 8080
.\start-muse-1.5.ps1 -NoDraft   # no drafter (speed baseline)
.\start-muse-1.5.ps1 -Vision    # adds image input
```

All bind `--host 0.0.0.0` (see D-001). Only one server can use port `8080`
at a time.

## cmd-basalt Basalt server

Run from `C:\Users\shiva\tools\basalt-v0.8.0-windows-x64\`:

```powershell
.\bin\basalt.exe serve --config basalt_config.json
```

Health check: `http://127.0.0.1:8080/health` (look for `"loaded": true`).
Binds `0.0.0.0:8080` via config (see D-002).
