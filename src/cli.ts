// Render assets/profile.svg and the social badges.
// Usage: pnpm render

import { join } from "node:path";
import { BADGES, PATHS, TOKSCALE_METRICS } from "./config.ts";
import { abbrev, formatCost, formatRank, formatTokyoTimestamp } from "./format.ts";
import { renderBadge } from "./render/badge.ts";
import { type ProfileData, renderProfile } from "./render/profile.ts";
import { extractSnakeBody, readSnake } from "./snake.ts";
import { fetchMetric } from "./tokscale.ts";
import { writeIfChanged } from "./write.ts";

async function main(): Promise<void> {
  const [[tokens = "", cost = "", rank = ""], snakeRaw] = await Promise.all([
    Promise.all(TOKSCALE_METRICS.map((m) => fetchMetric(m))),
    readSnake(PATHS.snake),
  ]);

  const data: ProfileData = {
    tokens: abbrev(tokens),
    cost: formatCost(cost),
    rank: formatRank(rank),
    updatedAt: formatTokyoTimestamp(new Date()),
    snake: extractSnakeBody(snakeRaw),
  };
  console.log(
    `tokens=${data.tokens}  cost=${data.cost}  rank=${data.rank}  snake=${data.snake ? "inlined" : `missing (${PATHS.snake})`}`,
  );

  const outputs: [file: string, svg: string][] = [
    [PATHS.profile, renderProfile(data)],
    ...BADGES.map((b): [string, string] => [join(PATHS.badgeDir, b.file), renderBadge(b)]),
  ];
  for (const [file, svg] of outputs) {
    const written = await writeIfChanged(file, svg);
    console.log(`${written ? "✓ wrote" : "· unchanged"} ${file}`);
  }
}

main().catch((err: unknown) => {
  console.error(err);
  process.exitCode = 1;
});
