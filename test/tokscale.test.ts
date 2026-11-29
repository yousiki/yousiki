import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { fetchMetric, parseBadgeValue } from "../src/tokscale.ts";

const badge = (value: string) => `<svg role="img" aria-label="Tokscale Tokens: ${value}"><text>x</text></svg>`;

describe("parseBadgeValue", () => {
  it("reads the value from the aria-label", () => {
    assert.equal(parseBadgeValue(badge("1,234,567 ")), "1,234,567");
  });

  it("returns null when the badge has no value", () => {
    assert.equal(parseBadgeValue("<svg/>"), null);
  });
});

describe("fetchMetric", () => {
  it("retries transient failures and returns the parsed value", async () => {
    let calls = 0;
    const fetchImpl: typeof fetch = async () => {
      calls++;
      return calls < 3 ? new Response("down", { status: 503 }) : new Response(badge("99"));
    };
    assert.equal(await fetchMetric("tokens", { fetchImpl, retryDelayMs: 0 }), "99");
    assert.equal(calls, 3);
  });

  it("gives up after the last attempt with a descriptive error", async () => {
    const fetchImpl: typeof fetch = async () => new Response("<svg/>");
    await assert.rejects(fetchMetric("rank", { fetchImpl, attempts: 2, retryDelayMs: 0 }), /tokscale rank: .*no value/);
  });
});
