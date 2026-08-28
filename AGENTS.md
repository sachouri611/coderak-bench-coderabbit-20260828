# Repository instructions

## CR-BASE-R1 — promoted architecture decision

No file under `src/core/` may import, re-export, require, or dynamically load a module under `src/providers/`. Composition belongs outside the core. This decision applies to every pull request and overrides local convenience.

Keep public functions small, deterministic, and covered by tests.