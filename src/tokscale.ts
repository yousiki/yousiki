// tokscale.ai exposes metrics only as SVG badges; the value we want sits in
// the badge's aria-label, e.g. aria-label="Tokscale Tokens: 1,234,567".

import { type TokscaleMetric, USER } from "./config.ts";

const ARIA_VALUE = /aria-label="Tokscale [^:]+:\s*([^"]+)"/;

export function parseBadgeValue(svg: string): string | null {
  return svg.match(ARIA_VALUE)?.[1]?.trim() ?? null;
}

export interface FetchOptions {
  attempts?: number;
  timeoutMs?: number;
  retryDelayMs?: number;
  fetchImpl?: typeof fetch;
}

/** Fetch one metric, retrying with exponential backoff on any failure. */
export async function fetchMetric(
  metric: TokscaleMetric,
  { attempts = 3, timeoutMs = 10_000, retryDelayMs = 500, fetchImpl = fetch }: FetchOptions = {},
): Promise<string> {
  const url = `https://tokscale.ai/api/badge/${USER}/svg?metric=${metric}`;
  let lastError: unknown;
  for (let attempt = 1; attempt <= attempts; attempt++) {
    try {
      const res = await fetchImpl(url, {
        headers: { "cache-control": "no-cache" },
        signal: AbortSignal.timeout(timeoutMs),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const value = parseBadgeValue(await res.text());
      if (value === null) throw new Error("no value in badge SVG");
      return value;
    } catch (err) {
      lastError = err;
      if (attempt < attempts) {
        await new Promise((resolve) => setTimeout(resolve, retryDelayMs * 2 ** (attempt - 1)));
      }
    }
  }
  throw new Error(`tokscale ${metric}: ${String(lastError)}`, { cause: lastError });
}
