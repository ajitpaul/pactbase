import { readFileSync, writeFileSync } from "node:fs";

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const names = args.filter((arg) => arg !== "--dry-run");
const name = names[0];
if (names.length !== 1 || !/^[a-z0-9][a-z0-9-]{0,62}$/.test(name ?? "")) {
  console.error("Usage: pnpm init:project my-project [--dry-run]");
  process.exit(1);
}
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
if (pkg.name !== "pactbase") {
  console.error("Project already initialized; refusing to overwrite its identity.");
  process.exit(1);
}
const title = name.split("-").filter(Boolean).map((part) => part[0].toUpperCase() + part.slice(1)).join(" ");
pkg.name = name;
const changes = new Map([
  ["package.json", JSON.stringify(pkg, null, 2) + "\n"],
]);
for (const path of ["index.html", "src/app.tsx", "src/app.test.tsx"]) {
  const original = readFileSync(path, "utf8");
  if (!original.includes("Pactbase")) throw new Error("Missing template marker in " + path);
  changes.set(path, original.replaceAll("Pactbase", title));
}
for (const [path, content] of changes) {
  console.log((dryRun ? "Would update " : "Updating ") + path);
  if (!dryRun) writeFileSync(path, content);
}
console.log(dryRun ? "Dry run complete." : "Initialized " + name + ". Run pnpm install and pnpm check.");
