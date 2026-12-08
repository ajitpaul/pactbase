import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";

const script = resolve("scripts/init-project.mjs");
test("dry run, initialization and repeat guard", () => {
  const cwd = mkdtempSync(join(tmpdir(), "pactbase-init-"));
  try {
    mkdirSync(join(cwd, "src"));
    writeFileSync(join(cwd, "package.json"), '{"name":"pactbase"}');
    for (const path of ["index.html", "src/app.tsx", "src/app.test.tsx"]) {
      writeFileSync(join(cwd, path), "Pactbase");
    }
    const run = (...args) => spawnSync(process.execPath, [script, ...args], { cwd, encoding: "utf8" });
    assert.equal(run("invalid name").status, 1);
    assert.equal(run("my-app", "--dry-run").status, 0);
    assert.equal(JSON.parse(readFileSync(join(cwd, "package.json"), "utf8")).name, "pactbase");
    assert.equal(run("my-app").status, 0);
    assert.equal(JSON.parse(readFileSync(join(cwd, "package.json"), "utf8")).name, "my-app");
    assert.equal(readFileSync(join(cwd, "src/app.test.tsx"), "utf8"), "My App");
    assert.equal(run("another-app").status, 1);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
