import { readFile } from "node:fs/promises";

export async function readSnake(file: string): Promise<string | null> {
  try {
    return await readFile(file, "utf8");
  } catch {
    return null;
  }
}

/**
 * Return the inner markup of the snake SVG so it can be nested in the card.
 * The snake's CSS binds variables on :root, which would hit the outer <svg>
 * once nested, so it is rewritten to a class we put on the inner <svg>.
 */
export function extractSnakeBody(raw: string | null): string | null {
  if (!raw) return null;
  const body = raw.match(/<svg[^>]*>([\s\S]*)<\/svg>/)?.[1];
  if (body === undefined) return null;
  return body.replace(/:root\s*\{/g, ".sn-root{");
}
