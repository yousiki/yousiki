import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { abbrev, formatCost, formatRank, formatTokyoTimestamp } from "../src/format.ts";

describe("abbrev", () => {
  it("scales to K / M / B with precision that shrinks as numbers grow", () => {
    assert.equal(abbrev("999"), "999");
    assert.equal(abbrev("1,234"), "1.23K");
    assert.equal(abbrev("12,345"), "12.3K");
    assert.equal(abbrev("1,234,567"), "1.2M");
    assert.equal(abbrev("12,345,678"), "12M");
    assert.equal(abbrev("1,234,567,890"), "1.2B");
    assert.equal(abbrev("12,345,678,901"), "12B");
  });

  it("falls back to an em dash for non-numbers", () => {
    assert.equal(abbrev("n/a"), "—");
    assert.equal(abbrev(""), "—");
  });
});

describe("formatCost", () => {
  it("formats dollars and thousands", () => {
    assert.equal(formatCost("$12.3"), "$12.30");
    assert.equal(formatCost("$4,321.5"), "$4.32K");
    assert.equal(formatCost("oops"), "—");
  });
});

describe("formatRank", () => {
  it("adds a # prefix once", () => {
    assert.equal(formatRank("42"), "#42");
    assert.equal(formatRank(" #7 "), "#7");
  });
});

describe("formatTokyoTimestamp", () => {
  it("renders in JST with a 24h clock", () => {
    assert.equal(formatTokyoTimestamp(new Date("2026-11-29T15:05:00Z")), "2026-11-30 00:05 JST");
  });
});
