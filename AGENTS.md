# Agent Instructions

- Before starting any task, read [HANDOFF.md](HANDOFF.md) (and [GLOSSARY.md](GLOSSARY.md) / `docs/adr/` if present), list the files you plan to touch, and confirm with the user when changing code.
- After completing any change, update the relevant sections of [HANDOFF.md](HANDOFF.md) (features, invariants, known bugs, regression checklist, changelog) to reflect what the code actually does.
- Never commit directly to `main` without explicit user permission, and never expose private credentials in frontend code.
