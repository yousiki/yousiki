import assert from "node:assert/strict";
import { mkdtemp, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { writeIfChanged } from "../src/write.ts";

const svg = (stamp: string, body: string) => `<svg><text>updated ${stamp} JST</text>${body}</svg>`;

describe("writeIfChanged", () => {
  it("skips a rewrite when only the timestamp moved", async () => {
    const file = join(await mkdtemp(join(tmpdir(), "profile-")), "nested", "card.svg");

    assert.equal(await writeIfChanged(file, svg("2026-01-01 00:00", "a")), true);
    assert.equal(await writeIfChanged(file, svg("2026-01-01 06:00", "a")), false);
    assert.equal(await readFile(file, "utf8"), svg("2026-01-01 00:00", "a"));

    assert.equal(await writeIfChanged(file, svg("2026-01-01 12:00", "b")), true);
    assert.equal(await readFile(file, "utf8"), svg("2026-01-01 12:00", "b"));
  });
});
