# Evidence Incremental Development Guide

> Generated alongside Bruno acceptance tests. Do not edit `.evidence/`.
> Run the generated commands from the **project root** (parent of `.evidence/`).
> Requires Node.js and Bruno CLI via npx, not Evidence Desktop or Evidence CLI.

## Execution Loop

1. Read `.evidence/acceptance/plan/index.json` once. Keep its shared `contract`
   and lightweight `queue` in context.
2. Process the queue in order: `T00`, optional `T01`, `S01…SN`, then `G99`.
3. Read only the current task's `file`. If needed, look up its specific operation
   in `.evidence/delivery/release/openapi.json`. Do not load other task files,
   full `projection.json`, or `evidence-acceptance.json`.
4. Implement the task. For a slice, run `bruno.prefixCommand` and each
   `bruno.inPlaceDerived[].command` from the project root. If the prefix does
   not exercise the canonical GET, verify it separately against the POST result.
5. On a Bruno failure, read `.evidence/acceptance/plan/triage.json` on demand.
   Fix and rerun the failing check before advancing to the next task.

## Running Checks

- Keep generated requests in order: later requests consume earlier responses.
- Reset or isolate persistence between independent flows, including reruns and
  individual derived checks. Preserve state within a flow.
- Bruno paths in tasks are relative to `bruno.cwd`; commands already change there.
- For a different test server, add `--env-var host=http://127.0.0.1:<port>`
  inside the generated command's parentheses.
