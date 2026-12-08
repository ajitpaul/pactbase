import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const checker = resolve("scripts/check-architecture.mjs");
for (const [name, source, expected] of [
  ["allowed shared import", 'import "../../lib/helper";', 0],
  ["forbidden route import", 'import "../../routes/router";', 1],
  ["forbidden feature import", 'export * from "../other/model";', 1],
]) {
  test(name, () => {
    const cwd = mkdtempSync(join(tmpdir(), "pactbase-"));
    try {
      mkdirSync(join(cwd, "src/features/example"), { recursive: true });
      writeFileSync(join(cwd, "src/features/example/model.ts"), source);
      const result = spawnSync(process.execPath, [checker], { cwd, encoding: "utf8" });
      assert.equal(result.status, expected, result.stderr);
      if (expected) assert.match(result.stderr, /forbidden import/);
    } finally {
      rmSync(cwd, { recursive: true, force: true });
    }
  });
}
