import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { BADGES, STACK, TOOLKIT } from "../src/config.ts";
import { renderBadge } from "../src/render/badge.ts";
import { type ProfileData, renderProfile } from "../src/render/profile.ts";

const data: ProfileData = {
  tokens: "1.2B",
  cost: "$4.32K",
  rank: "#42",
  updatedAt: "2026-11-29 19:00 JST",
  snake: null,
};

/** Cheap well-formedness check: every opened tag is closed in order. */
function assertBalancedTags(svg: string): void {
  const stack: string[] = [];
  for (const [, closing, name, selfClosing] of svg.matchAll(/<(\/?)([a-zA-Z][\w:-]*)\b[^>]*?(\/?)>/g)) {
    if (selfClosing) continue;
    if (closing) assert.equal(stack.pop(), name, `unexpected </${name}>`);
    else stack.push(name as string);
  }
  assert.deepEqual(stack, [], "unclosed tags");
}

describe("renderProfile", () => {
  it("produces a balanced SVG with the live metrics", () => {
    const svg = renderProfile(data);
    assert.ok(svg.startsWith("<svg "));
    assertBalancedTags(svg);
    for (const value of ["1.2B", "$4.32K", "#42", "updated 2026-11-29 19:00 JST"]) {
      assert.ok(svg.includes(value), `missing ${value}`);
    }
  });

  it("renders every stack card and toolkit item from config", () => {
    const svg = renderProfile(data);
    for (const card of STACK) assert.ok(svg.includes(`>${card.italic}<`), card.italic);
    for (const item of TOOLKIT) assert.ok(svg.includes(`>${item.name}<`), item.name);
    assert.ok(svg.includes(`${STACK.length} · companions`));
  });

  it("shows a placeholder without the snake and nests it when present", () => {
    assert.match(renderProfile(data), /snake generating/);
    const withSnake = renderProfile({ ...data, snake: "<rect/>" });
    assert.match(withSnake, /<svg class="sn-root"[^>]*>\s*<rect\/>/);
    assertBalancedTags(withSnake);
  });

  it("escapes metric values", () => {
    const svg = renderProfile({ ...data, tokens: '<b>&"' });
    assert.ok(svg.includes("&lt;b&gt;&amp;&quot;"));
    assert.ok(!svg.includes("<b>"));
  });
});

describe("renderBadge", () => {
  it("renders each configured badge", () => {
    for (const badge of BADGES) {
      const svg = renderBadge(badge);
      assertBalancedTags(svg);
      assert.ok(svg.includes(`aria-label="${badge.label}: ${badge.value}"`));
    }
  });
});
