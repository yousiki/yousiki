# CLAUDE.md

This repository powers the GitHub profile for `yousiki`. `README.md` is the profile page itself and only embeds generated
SVGs; keep it minimal. Developer docs live in `DEVELOPMENT.md`.

## Commands

- `pnpm render` regenerates `assets/profile.svg` and `assets/badges/*.svg` (needs network for tokscale.ai).
- `pnpm check` runs typecheck (`tsc --noEmit`), Biome lint/format check, and `node:test` suites.
- `pnpm format` applies Biome fixes.
- Node 22.18+ runs the `.ts` sources directly; there is no build step. Use only erasable TypeScript syntax (no enums,
  namespaces, or parameter properties) and import local files with the `.ts` extension.

## Architecture

- `src/config.ts` holds all profile content (badges, stack cards, toolkit, paths). Content edits go here.
- `src/render/profile.ts` and `src/render/badge.ts` are the SVG layouts; `src/cli.ts` wires fetching, rendering and
  writing together.
- tokscale metrics are scraped from the `aria-label` of `https://tokscale.ai/api/badge/yousiki/svg?metric=...`
  (`src/tokscale.ts`, with timeout and retries).
- The contribution snake is generated in CI by `Platane/snk` into `dist/snake.svg` and inlined; locally it falls back to
  a placeholder when that file is missing.
- `src/write.ts` skips rewriting an asset when only the "updated" timestamp changed, so the scheduled workflow does not
  commit noise.

## Conventions

- Never hand-edit files under `assets/`; change the generator and re-render.
- For layout changes, regenerate and review `git diff -- assets/`.
- Add or update tests under `test/` for behaviour changes.
