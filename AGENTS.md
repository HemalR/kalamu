# Kalamu

Repo-local, keyboard-first outliner for solo developers and coding agents. **SPEC.md is canonical** — read it before making design decisions; its "Key design decisions" section is settled and must not be relitigated.

## Tracking work

Follow [the Kalamu skill](skills/kalamu/SKILL.md) for deferred work and human-led discussions.
Use the linked CLI or `node packages/cli/dist/index.js`. If it is missing, build it first.
Use the outline for deferred tasks, never TODO files or comments.

## Structure

pnpm monorepo:

- `packages/core` — data model, JSONL I/O, tree, validation, operations. No CLI/UI imports.
- `packages/cli` — `kalamu` binary (Commander) + local Hono server; bundles core via tsup; ships compiled web assets in `dist/web/`.
- `packages/web` — Svelte 5 (runes) + Vite UI. Plain Svelte SPA, NOT SvelteKit — never introduce SvelteKit idioms or dependencies.

## Commands

- `pnpm install` — install workspace deps
- `pnpm test` — Vitest across workspace
- `pnpm build` — builds web, copies assets into cli/dist/web, bundles cli
- `pnpm -F @kalamu/core test` — core tests only

## Conventions

- TypeScript strict everywhere; never `any` (prefer `unknown` + narrowing).
- Priority: p1 = high, p2 = medium, p3 = low; missing = p2. Never write `"priority": 2` or a null/empty `assignee` — omit defaults.
- Tags live inline in node text as `#tokens` (no `tags` field); the tag set is derived from text. Priority stays a field.
- `outline.jsonl` line order IS sibling order; writer emits pre-order traversal; all file writes are temp-file + atomic rename with mtime conflict check.
- Use the svelte-code-writer skill for Svelte work.

## Agent skills

### Issue tracker

Issues live in Kalamu (use the `kalamu` CLI). See `docs/agents/issue-tracker.md` — its "Wayfinding operations" section is what `/wayfinder` consults.
