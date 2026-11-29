import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extractSnakeBody } from "../src/snake.ts";

describe("extractSnakeBody", () => {
  it("strips the outer <svg> and rescopes :root CSS", () => {
    const raw = '<svg viewBox="0 0 10 10"><style>:root { --c: red }</style><rect/></svg>';
    assert.equal(extractSnakeBody(raw), "<style>.sn-root{ --c: red }</style><rect/>");
  });

  it("returns null for missing or malformed input", () => {
    assert.equal(extractSnakeBody(null), null);
    assert.equal(extractSnakeBody("not svg"), null);
  });
});
