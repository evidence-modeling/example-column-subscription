<!-- EVIDENCE:START -->

## Evidence

This repository maintains its domain model, OpenAPI contracts, and Bruno acceptance suite under `.evidence/`. Treat it as just-in-time reference context, not required startup reading.

- Do not recursively scan or preload `.evidence/` at task start. Avoid large snapshots (`.evidence/delivery/release/projection.json`, `.evidence/acceptance/evidence-acceptance.json`, `.evidence/cache/`).
- Start at `.evidence/INDEX.md` to find the exact OpenAPI contract, a single slice card (`.evidence/acceptance/index/slices/<sliceKey>.json`), or the triage table (`.evidence/acceptance/index/triage.json`).
- Treat OpenAPI contracts and real Bruno acceptance runs as authoritative over prose or prior notes. When changing endpoints, run only affected slices (C ∪ D) before wider gates.
- Do not hand-edit generated files under `.evidence/delivery/` or `.evidence/acceptance/`; update the model and regenerate with `evidence export`.

<!-- EVIDENCE:END -->
