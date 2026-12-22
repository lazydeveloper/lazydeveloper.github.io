# Open Questions

> Unanswered questions blocking or shaping work. Resolve by moving the answer
> into [decisions.md](decisions.md) and marking the question here.
> Indexed from [INDEX.md](INDEX.md).

---

## Q-001 Basalt API key

- **Status:** open
- **Question:** Should an `api-key` be set before relying on Basalt being
  reachable from other LAN devices?
- **Context:** Basalt docs state `0.0.0.0` serves the network and "never
  without `api-key`". The config currently has no key.
- **Blocks:** Safe LAN use of Basalt (D-002).

## Q-002 Firewall port 8080

- **Status:** open
- **Question:** Should Windows Firewall rules be added for inbound TCP `8080`
  (llama.cpp and Basalt) so LAN devices can actually connect?
- **Context:** Binding to `0.0.0.0` only opens the socket; the firewall may
  still block inbound connections.
- **Blocks:** LAN access from other devices (D-001, D-002).

## Q-003 Benchmarks as a top-level nav section?

- **Status:** resolved 2026-12-22 → D-008
- **Question:** Should Benchmarks keep its own header nav entry, or should
  benchmark records live only inside journal/research posts?
- **Answer:** Keep it. Standalone records (no post) are a first-class
  use case; the leaderboard is the only cross-run comparison view; nav
  stays organized by content type. The standalone record template
  already exists (`src/pages/benchmarks/[id].astro`); records link to
  other modules via the reverse "Used in research & journal" scan.
