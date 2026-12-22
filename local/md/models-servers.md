# Models & Servers

> Local model servers: launch scripts, hosts, ports, models. Indexed from
> [INDEX.md](INDEX.md).

---

## M-001 llama.cpp launch scripts

Location: `C:\Users\shiva\tools\llama.cpp\llama-b13171-bin-win-cuda-13.5-x64\`
(binary: `llama-server.exe`, CUDA 13.5 build `b13171`).

| Script | Model | Notes |
|---|---|---|
| `start-qwen4.ps1` | Qwen4-35B-A3B Q4_K_M | Daily driver; `-c 65536`, `-np 1`, `-fa on`, `-lv 4` |
| `start-qwen4-unbound.ps1` | Qwen4-35B-A3B Unbound Q4_K_M | Vision via `mmproj-BF16.gguf`; `-c 65536` |
| `start-muse.ps1` | Muse Glimmer 30B UD-Q5_K_XL | Vision off; `-c 65536`, `-lv 3` |
| `start-muse-1.5.ps1` | Muse Glimmer 1.5 30B UD-Q5_K_XL | DFlash-2 drafter by default; `-c 131072`; `-Vision` / `-NoDraft` switches |

All four bind `--host 0.0.0.0 --port 8080` (D-001). Only one can run at a
time on port `8080`.

## M-002 Basalt

Location: `C:\Users\shiva\tools\basalt-v0.8.0-windows-x64\`
(binary: `bin\basalt.exe`, config: `basalt_config.json`).

- Configured model: `models/Qwen4-35B-A3B-NVFP4.basalt`, alias `qwen4`,
  GPU `0`, KV `int8`, max-context `65536`.
- Server: `host 0.0.0.0`, `port 8080` (D-002).
- Start: `.\bin\basalt.exe serve --config basalt_config.json`.
- Health: `http://127.0.0.1:8080/health`.
