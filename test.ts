// Tests for the meme-sprint-3 emitter.
// Run: node --test test.ts
//
// SPDX-License-Identifier: MIT

import { strict as assert } from "node:assert";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { validate, writeEntry } from "./main.ts";

const source = readFileSync(new URL("./entry.png", import.meta.url));

test("the committed meme passes the gate", () => {
  const bytes = source;
  const { width, height } = validate(bytes);
  assert.equal(width, 1024);
  assert.equal(height, 1024);
  assert.ok(bytes.length <= 1_048_576, "must fit the 1 MiB gate");
  assert.ok(bytes.length >= 10_000, "must be a real image, not a stub");
});

test("writeEntry copies the meme byte-identical", () => {
  const dir = mkdtempSync(join(tmpdir(), "meme-sprint-3-test-"));
  const out = join(dir, "entry.png");
  const dims = writeEntry(out);
  assert.equal(dims.width, 1024);
  assert.equal(dims.height, 1024);
  assert.ok(readFileSync(out).equals(source), "output must be byte-identical");
});

test("validate rejects gate violations", () => {
  assert.throws(() => validate(Buffer.alloc(100)), /too small/);
  assert.throws(
    () => validate(Buffer.concat([Buffer.from("not a png"), Buffer.alloc(20000)])),
    /not a valid PNG/,
  );
  const good = source;
  const truncated = good.subarray(0, good.length - 12);
  assert.throws(() => validate(truncated), /truncated/);
  assert.doesNotThrow(() => validate(good));
});
