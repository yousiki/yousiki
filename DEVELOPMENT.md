# yousiki/yousiki

The repository behind [github.com/yousiki](https://github.com/yousiki). `README.md` is the profile itself, so it stays
minimal; this file documents how the profile is built.

The profile is one generated SVG card (`assets/profile.svg`) plus four link badges (`assets/badges/*.svg`). A small
TypeScript generator fills the card with live [tokscale](https://tokscale.ai/u/yousiki) numbers and the contribution
snake from [Platane/snk](https://github.com/Platane/snk), and a scheduled workflow commits the result every six hours.

## Layout

```
src/
  cli.ts             entry point: fetch data, render, write assets
  config.ts          everything the card *says*: badges, stack cards, toolkit, paths
  tokscale.ts        fetch a metric badge from tokscale.ai (timeout + retry) and parse it
  snake.ts           read dist/snake.svg and make it nestable
  format.ts          number / cost / rank / timestamp formatting
  write.ts           write a file only when it changed (ignoring the "updated" stamp)
  svg.ts             escaping
  render/profile.ts  the 900×1100 card layout
  render/badge.ts    the link badges
test/                node:test suites for each module
assets/              generated output, committed (do not edit by hand)
```

To change what the card says (stack, toolkit, links), edit `src/config.ts`. To change how it looks, edit
`src/render/`.

## Development

Requires Node.js 22.18+ (runs TypeScript directly, no build step) and pnpm.

```sh
pnpm install
pnpm render      # fetch live data and regenerate assets/
pnpm check       # typecheck + lint + tests
pnpm format      # apply Biome formatting
```

Locally the snake section shows a placeholder unless `dist/snake.svg` exists; CI generates it before rendering.
Review a layout change with `git diff -- assets/`.

## Automation

| Workflow              | When                                                    | What                                                                                   |
| --------------------- | ------------------------------------------------------- | -------------------------------------------------------------------------------------- |
| `ci.yaml`             | pull requests, pushes to `main`                         | typecheck, Biome, tests                                                                |
| `render-profile.yaml` | every 6 hours, manual, pushes to `main` touching `src/` | generate the snake, render, commit `assets/` if anything besides the timestamp changed |

Renovate (configured account-wide in `yousiki/renovate-config`) keeps GitHub Actions and dev dependencies current every
morning and merges each update once `ci.yaml` passes; the merge then triggers `render-profile.yaml` as usual.

## License

Code is [MIT](LICENSE).
